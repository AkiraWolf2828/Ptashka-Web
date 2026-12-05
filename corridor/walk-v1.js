(()=>{var xg={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},Ho=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Dd=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function Ud(i,t,e,n){let s=xg[i];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:d}=e,{x0:g,x1:m,z0:x,z1:_}=t,p=(g+m)/2,f=m-g,A=_-x,y=x+A*s.split,S=s.rear?x+A*s.rear:null,O=S?[S,y]:[y];for(let[P,D]of O.entries()){let T=s.gate.map(b=>({at:p+b*f,half:1.43}));o(g,D,m,D,T,2.7,.67);for(let[b,V]of T.entries())a(i+":division-"+P+"-"+b,s.names[0],V.at,D,"z",1,b===0),r([[V.at,D-6],[V.at,D+6]],1.37,"residential"),d.push({id:i+":crossing-"+P+"-"+b,x:V.at,z:D-4})}let R=[x,...O,_];for(let P=0;P<R.length-1;P++){let D=R[P],T=R[P+1],b=(D+T)/2,V=s.names[R.length-2-P];if(i==="princes"&&P===1){let W=[g,p-f*.115,p+f*.115,m],et=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let ht=0;ht<3;ht++){let[nt,vt]=W.slice(ht,ht+2),rt=(nt+vt)/2;n.push({id:i,room:i+":south-"+ht,name:et[ht]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:Ho(nt,D,vt,T),x:rt,z:b}),d.push({id:i+":south-"+ht,x:rt,z:b}),ht&&(o(nt,D+.5,nt,T-.5,[{at:b,half:1.43}],2.2,.58),a(i+":side-"+ht,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",nt,b,"x",ht===1?1:-1))}}else n.push({id:i,room:i+":yard-"+P,name:V,b:Ho(g,D,m,T),x:p,z:b}),d.push({id:i+":yard-"+P,x:p,z:b});r([[g+9,b],[m-9,b]],1.6,"residential");let q=s.gate.map(W=>p+W*f);for(let W of q)r([[W,D],[W,T]],1.68,"residential");r([[p,D+4],[p,T-4]],1.35,"residential");for(let W of[-1,1]){let et=p+W*(f*.39);c(i+":wing-"+P+"-"+W,Ho(et-3.1,b-8,et+3.1,b-2),s.kind,"s",!1);let ht=p+W*(f*.31);l(Ho(ht-2.7,b+3,ht+2.7,T-5),2),u.push([p+W*3.4,b+2]);let nt=p+W*(f*.44);r([[nt,b+5],[nt,T-4]],1.38,"residential",!0)}if(P===0||s.kind==="royal")for(let W of[-1,1]){let et=p+W*f*.11;c(i+":hall-"+P+"-"+W,Ho(et-3.1,b-12,et+3.1,b-4),s.kind)}}return!0}function Nd(i,t,e){let n=i.find(s=>Dd(s.b,t,e));return n?{id:n.room,zone:n.id,label:n.name}:null}function Fd(i,t,e){if(!i.some(n=>Dd(n.b,t.x,t.z)))return null;for(let n=.5;n<=30;n+=.5){let s=Math.ceil(n*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+n*Math.cos(o),c=t.z+n*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Sc=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),bc=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,_g={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Od(i,t){let e=i.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let n=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Sc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};n.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return n}function Bd(i,t,e){let n=i.find(s=>bc(s.b,t,e));return n?n.h0+(n.h1-n.h0)*(e-n.b.z0)/(n.b.z1-n.b.z0):null}function kd(i,t,e){let n=i.find(r=>bc(r.b,t,e,.22));if(!n)return null;let{b:s}=n;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+n.zone,zone:n.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Vd(i,t,e,n){let s=_g[i];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:d,lanterns:g,keypoints:m}=e,x=(t.x0+t.x1)*.5,_=(t.z0+t.z1)*.5,p=t.z1-t.z0,f=t.x1-t.x0,A=t.z0+p*.615,y=t.z0+p*.49;n.ritual.push({id:i,b:t,x,z:_,split:A,...s}),c(i+":principal",Sc(x-f*.305,t.z0+4.4,x+f*.305,t.z0+Math.min(18,p*.252)),"royal","s",!0);for(let O of[-1,1]){let R=x+O*f*.31,P=x+O*f*.4;if(c(i+":wing:"+O,Sc(R-3.1,t.z1-p*.24,R+3.1,t.z1-3.4),"ritual","n",!1),r([[P,t.z0+p*.41],[P,t.z1-11.2]],1.73,"ceremony",!0),r([[P,y],[x,y]],1.38,"ceremony"),g.push([x+O*5.1,A+3.46],[x+O*5.1,A-5.3]),i!=="ancestral"){let D=x+O*f*.215;l(Sc(D-4.1,y-5.2,D+4.1,y+3.1),0),s.garden==="pine"?u.push({x:D+.12,z:y-2.7,s:.92}):d.push({x:D+.21,z:y-1.6,r:1.55,h:1.33})}else{let D={x:x+O*6.6,z:y-2.4,r:.66};n.ritualObjects.push({...D,kind:"bronze"})}}{let O=i==="ancestral"?Math.max(x-f*.36,291.5):x-f*.36;o(t.x0,A,t.x1,A,[{at:x,half:1.43},{at:O,half:1.43},{at:x+f*.36,half:1.43}],2.24,.46);for(let[R,P]of[[x,"axis"],[O,"west"],[x+f*.36,"east"]])a(i+":inner:"+P,s.back,R,A,"z",1,!1)}r([[x,t.z0+p*.274],[x,t.z1]],2.62,"ceremony");let S=t.z1-Math.min(11,p*.25);return r([[t.x0,S],[x,S],[t.x1,S]],1.46,"ceremony"),m.push({id:i+":ritual-front",x,z:A+7},{id:i+":ritual-back",x,z:y-3.1}),!0}function Gd(i,t,e){let n=i.find(s=>bc(s.b,t,e));return n?{id:n.id+(e<n.split?":inner":":forecourt"),zone:n.id,label:e<n.split?n.back:n.front}:null}function Hd(i,t,e){if(!t||!i.some(n=>bc(n.b,t.x,t.z)))return null;for(let n=.25;n<13;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var El="177";var xp=0,sf=1,_p=2;var rf=1,Tl=2,qi=3,os=0,Hn=1,cn=2,ls=0,rr=1,lo=2,of=3,af=4,vp=5,Ls=100,yp=101,Mp=102,Sp=103,bp=104,wp=200,Ep=201,Tp=202,Ap=203,Yc=204,Zc=205,Cp=206,Rp=207,Ip=208,Pp=209,Lp=210,zp=211,Dp=212,Up=213,Np=214,Al=0,Cl=1,Rl=2,or=3,Il=4,Pl=5,Ll=6,zl=7,cf=0,Fp=1,Op=2,hs=0,Bp=1,kp=2,Vp=3,Dl=4,Gp=5,Hp=6,Wp=7;var lf=300,pr=301,mr=302,ho=303,Ul=304,Pa=306,xi=1e3,Ps=1001,Jc=1002,Kn=1003,Xp=1004;var La=1005;var Li=1006,Nl=1007;var Yi=1008;var Ui=1009,hf=1010,uf=1011,uo=1012,Fl=1013,ks=1014,Ni=1015,fo=1016,Ol=1017,Bl=1018,po=1020,ff=35902,df=1021,pf=1022,yi=1023,Qr=1026,mo=1027,kl=1028,Vl=1029,mf=1030,Gl=1031;var Hl=1033,za=33776,Da=33777,Ua=33778,Na=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Jl=37492,$l=37496,Kl=37808,jl=37809,Ql=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,ch=37819,lh=37820,hh=37821,Fa=36492,uh=36494,fh=36495,gf=36283,dh=36284,ph=36285,mh=36286;var ea=2300,$c=2301,qc=2302,Xu=2400,qu=2401,Yu=2402;var qp=3200,Yp=3201;var xf=0,Zp=1,us="",Ve="srgb",ar="srgb-linear",na="linear",ke="srgb";var sr=7680;var Zu=519,Jp=512,$p=513,Kp=514,_f=515,jp=516,Qp=517,tm=518,em=519,Ju=35044;var vf="300 es",Gi=2e3,ia=2001;var as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,Kc=180/Math.PI;function go(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function vg(i,t){return(i%t+t)%t}function _u(i,t,e){return(1-e)*i+e*t}function Wo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],g=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=g,t[e+1]=m,t[e+2]=x,t[e+3]=_;return}if(d!==_||c!==g||l!==m||u!==x){let p=1-a,f=c*g+l*m+u*x+d*_,A=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let O=Math.sqrt(y),R=Math.atan2(O,f*A);p=Math.sin(p*R)/O,a=Math.sin(a*R)/O}let S=a*A;if(c=c*p+g*S,l=l*p+m*S,u=u*p+x*S,d=d*p+_*S,p===1-a){let O=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=O,l*=O,u*=O,d*=O}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],g=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+u*d+c*m-l*g,t[e+1]=c*x+u*g+l*d-a*m,t[e+2]=l*x+u*m+a*g-c*d,t[e+3]=u*x-a*d-c*g-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),g=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*d+l*m*x,this._y=l*m*d-g*u*x,this._z=l*u*x+g*m*d,this._w=l*u*d-g*m*x;break;case"YXZ":this._x=g*u*d+l*m*x,this._y=l*m*d-g*u*x,this._z=l*u*x-g*m*d,this._w=l*u*d+g*m*x;break;case"ZXY":this._x=g*u*d-l*m*x,this._y=l*m*d+g*u*x,this._z=l*u*x+g*m*d,this._w=l*u*d-g*m*x;break;case"ZYX":this._x=g*u*d-l*m*x,this._y=l*m*d+g*u*x,this._z=l*u*x-g*m*d,this._w=l*u*d+g*m*x;break;case"YZX":this._x=g*u*d+l*m*x,this._y=l*m*d+g*u*x,this._z=l*u*x-g*m*d,this._w=l*u*d-g*m*x;break;case"XZY":this._x=g*u*d-l*m*x,this._y=l*m*d-g*u*x,this._z=l*u*x+g*m*d,this._w=l*u*d+g*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],g=n+a+d;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*d+this._w*g,this._x=n*d+this._x*g,this._y=s*d+this._y*g,this._z=r*d+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vu.copy(this).projectOnVector(t),this.sub(vu)}reflect(t){return this.sub(vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new K,Wd=new cs,be=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],g=n[2],m=n[5],x=n[8],_=s[0],p=s[3],f=s[6],A=s[1],y=s[4],S=s[7],O=s[2],R=s[5],P=s[8];return r[0]=o*_+a*A+c*O,r[3]=o*p+a*y+c*R,r[6]=o*f+a*S+c*P,r[1]=l*_+u*A+d*O,r[4]=l*p+u*y+d*R,r[7]=l*f+u*S+d*P,r[2]=g*_+m*A+x*O,r[5]=g*p+m*y+x*R,r[8]=g*f+m*S+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,g=a*c-u*r,m=l*r-o*c,x=e*d+n*g+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=g*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yu.makeScale(t,e)),this}rotate(t){return this.premultiply(yu.makeRotation(-t)),this}translate(t,e){return this.premultiply(yu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yu=new be;function yf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=to("canvas");return i.style.display="block",i}var Xd={};function cr(i){i in Xd||(Xd[i]=!0,console.warn(i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:t,whitePoint:n,transfer:na,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var Ne=yg();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=to("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mg=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=go(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sg=0,Su=new K,zn=class i extends as{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ps,s=Ps,r=Li,o=Yi,a=yi,c=Ui,l=i.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=go(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=lf;zn.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],g=c[1],m=c[5],x=c[9],_=c[2],p=c[6],f=c[10];if(Math.abs(u-g)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+g)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,S=(m+1)/2,O=(f+1)/2,R=(u+g)/4,P=(d+_)/4,D=(x+p)/4;return y>S&&y>O?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=P/n):S>O?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=D/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=P/r,s=D/r),this.set(n,s,r,e),this}let A=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(p-x)/A,this.y=(d-_)/A,this.z=(g-u)/A,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new zn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new eo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),Ec.subVectors(this.max,Xo),Br.subVectors(t.a,Xo),kr.subVectors(t.b,Xo),Vr.subVectors(t.c,Xo),ws.subVectors(kr,Br),Es.subVectors(Vr,kr),tr.subVectors(Br,Vr);let e=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-tr.z,tr.y,ws.z,0,-ws.x,Es.z,0,-Es.x,tr.z,0,-tr.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-tr.y,tr.x,0];return!bu(e,Br,kr,Vr,Ec)||(e=[1,0,0,0,1,0,0,0,1],!bu(e,Br,kr,Vr,Ec))?!1:(Tc.crossVectors(ws,Es),e=[Tc.x,Tc.y,Tc.z],bu(e,Br,kr,Vr,Ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new K,new K,new K,new K,new K,new K,new K,new K],Ri=new K,wc=new Wi,Br=new K,kr=new K,Vr=new K,ws=new K,Es=new K,tr=new K,Xo=new K,Ec=new K,Tc=new K,er=new K;function bu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=t.dot(er),l=e.dot(er),u=n.dot(er);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var bg=new Wi,qo=new K,wu=new K,zs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let e=qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(wu)),this.expandByPoint(qo.copy(t.center).sub(wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},es=new K,Eu=new K,Ac=new K,Ts=new K,Tu=new K,Cc=new K,Au=new K,el=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eu.copy(t).add(e).multiplyScalar(.5),Ac.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ac),a=Ts.dot(this.direction),c=-Ts.dot(Ac),l=Ts.lengthSq(),u=Math.abs(1-o*o),d,g,m,x;if(u>0)if(d=o*c-a,g=o*a-c,x=r*u,d>=0)if(g>=-x)if(g<=x){let _=1/u;d*=_,g*=_,m=d*(d+o*g+2*a)+g*(o*d+g+2*c)+l}else g=r,d=Math.max(0,-(o*g+a)),m=-d*d+g*(g+2*c)+l;else g=-r,d=Math.max(0,-(o*g+a)),m=-d*d+g*(g+2*c)+l;else g<=-x?(d=Math.max(0,-(-o*r+a)),g=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+g*(g+2*c)+l):g<=x?(d=0,g=Math.min(Math.max(-r,-c),r),m=g*(g+2*c)+l):(d=Math.max(0,-(o*r+a)),g=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+g*(g+2*c)+l);else g=o>0?-r:r,d=Math.max(0,-(o*g+a)),m=-d*d+g*(g+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Eu).addScaledVector(Ac,g),m}intersectSphere(t,e){es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,g=this.origin;return l>=0?(n=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(n=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-g.z)*d,c=(t.max.z-g.z)*d):(a=(t.max.z-g.z)*d,c=(t.min.z-g.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){Tu.subVectors(e,t),Cc.subVectors(n,t),Au.crossVectors(Tu,Cc);let o=this.direction.dot(Au),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,t);let c=a*this.direction.dot(Cc.crossVectors(Ts,Cc));if(c<0)return null;let l=a*this.direction.dot(Tu.cross(Ts));if(l<0||c+l>o)return null;let u=-a*Ts.dot(Au);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,g,m,x,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,g,m,x,_,p)}set(t,e,n,s,r,o,a,c,l,u,d,g,m,x,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=g,f[3]=m,f[7]=x,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let g=o*u,m=o*d,x=a*u,_=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+x*l,e[5]=g-_*l,e[9]=-a*c,e[2]=_-g*l,e[6]=x+m*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,m=c*d,x=l*u,_=l*d;e[0]=g+_*a,e[4]=x*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=m*a-x,e[6]=_+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,m=c*d,x=l*u,_=l*d;e[0]=g-_*a,e[4]=-o*d,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*u,e[9]=_-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,m=o*d,x=a*u,_=a*d;e[0]=c*u,e[4]=x*l-m,e[8]=g*l+_,e[1]=c*d,e[5]=_*l+g,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,m=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-g*d,e[8]=x*d+m,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*d+x,e[10]=g-_*d}else if(t.order==="XZY"){let g=o*c,m=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=g*d+_,e[5]=o*u,e[9]=m*d-x,e[2]=x*d-m,e[6]=a*u,e[10]=_*d+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wg,t,Eg)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),As.crossVectors(n,oi),As.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),As.crossVectors(n,oi)),As.normalize(),Rc.crossVectors(oi,As),s[0]=As.x,s[4]=Rc.x,s[8]=oi.x,s[1]=As.y,s[5]=Rc.y,s[9]=oi.y,s[2]=As.z,s[6]=Rc.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],g=n[9],m=n[13],x=n[2],_=n[6],p=n[10],f=n[14],A=n[3],y=n[7],S=n[11],O=n[15],R=s[0],P=s[4],D=s[8],T=s[12],b=s[1],V=s[5],q=s[9],W=s[13],et=s[2],ht=s[6],nt=s[10],vt=s[14],rt=s[3],xt=s[7],Ct=s[11],Pt=s[15];return r[0]=o*R+a*b+c*et+l*rt,r[4]=o*P+a*V+c*ht+l*xt,r[8]=o*D+a*q+c*nt+l*Ct,r[12]=o*T+a*W+c*vt+l*Pt,r[1]=u*R+d*b+g*et+m*rt,r[5]=u*P+d*V+g*ht+m*xt,r[9]=u*D+d*q+g*nt+m*Ct,r[13]=u*T+d*W+g*vt+m*Pt,r[2]=x*R+_*b+p*et+f*rt,r[6]=x*P+_*V+p*ht+f*xt,r[10]=x*D+_*q+p*nt+f*Ct,r[14]=x*T+_*W+p*vt+f*Pt,r[3]=A*R+y*b+S*et+O*rt,r[7]=A*P+y*V+S*ht+O*xt,r[11]=A*D+y*q+S*nt+O*Ct,r[15]=A*T+y*W+S*vt+O*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],g=t[10],m=t[14],x=t[3],_=t[7],p=t[11],f=t[15];return x*(+r*c*d-s*l*d-r*a*g+n*l*g+s*a*m-n*c*m)+_*(+e*c*m-e*l*g+r*o*g-s*o*m+s*l*u-r*c*u)+p*(+e*l*d-e*a*m-r*o*d+n*o*m+r*a*u-n*l*u)+f*(-s*a*u-e*c*d+e*a*g+s*o*d-n*o*g+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],g=t[10],m=t[11],x=t[12],_=t[13],p=t[14],f=t[15],A=d*p*l-_*g*l+_*c*m-a*p*m-d*c*f+a*g*f,y=x*g*l-u*p*l-x*c*m+o*p*m+u*c*f-o*g*f,S=u*_*l-x*d*l+x*a*m-o*_*m-u*a*f+o*d*f,O=x*d*c-u*_*c-x*a*g+o*_*g+u*a*p-o*d*p,R=e*A+n*y+s*S+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=A*P,t[1]=(_*g*r-d*p*r-_*s*m+n*p*m+d*s*f-n*g*f)*P,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*f+n*c*f)*P,t[3]=(d*c*r-a*g*r-d*s*l+n*g*l+a*s*m-n*c*m)*P,t[4]=y*P,t[5]=(u*p*r-x*g*r+x*s*m-e*p*m-u*s*f+e*g*f)*P,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*f-e*c*f)*P,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*m+e*c*m)*P,t[8]=S*P,t[9]=(x*d*r-u*_*r-x*n*m+e*_*m+u*n*f-e*d*f)*P,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*f+e*a*f)*P,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*m-e*a*m)*P,t[12]=O*P,t[13]=(u*_*s-x*d*s+x*n*g-e*_*g-u*n*p+e*d*p)*P,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*p-e*a*p)*P,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*g+e*a*g)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,g=r*l,m=r*u,x=r*d,_=o*u,p=o*d,f=a*d,A=c*l,y=c*u,S=c*d,O=n.x,R=n.y,P=n.z;return s[0]=(1-(_+f))*O,s[1]=(m+S)*O,s[2]=(x-y)*O,s[3]=0,s[4]=(m-S)*R,s[5]=(1-(g+f))*R,s[6]=(p+A)*R,s[7]=0,s[8]=(x+y)*P,s[9]=(p-A)*P,s[10]=(1-(g+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let l=1/r,u=1/o,d=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,e.setFromRotationMatrix(Ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gi){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),m,x;if(a===Gi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ia)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gi){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),g=(e+t)*l,m=(n+s)*u,x,_;if(a===Gi)x=(o+r)*d,_=-2*d;else if(a===ia)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gr=new K,Ii=new We,wg=new K(0,0,0),Eg=new K(1,1,1),As=new K,Rc=new K,oi=new K,Zd=new We,Jd=new cs,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],g=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,$d=new K,Hr=new cs,ns=new We,Ic=new K,Yo=new K,Ag=new K,Cg=new cs,Kd=new K(1,0,0),jd=new K(0,1,0),Qd=new K(0,0,1),tp={type:"added"},Rg={type:"removed"},Wr={type:"childadded",child:null},Cu={type:"childremoved",child:null},mn=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new zi,n=new cs,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new be}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,e){return $d.copy(t).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ic.copy(t):Ic.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Yo,Ic,this.up):ns.lookAt(Ic,Yo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ns),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tp),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tp),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,Ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),g=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),g.length>0&&(n.skeletons=g),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new K(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new K,is=new K,Ru=new K,ss=new K,Xr=new K,qr=new K,ep=new K,Iu=new K,Pu=new K,Lu=new K,zu=new Be,Du=new Be,Uu=new Be,Is=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),is.subVectors(n,e),Ru.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(is),c=Pi.dot(Ru),l=is.dot(is),u=is.dot(Ru),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let g=1/d,m=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return zu.setScalar(0),Du.setScalar(0),Uu.setScalar(0),zu.fromBufferAttribute(t,e),Du.fromBufferAttribute(t,n),Uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),is.subVectors(t,e),Pi.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Pi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,n),qr.subVectors(r,n),Iu.subVectors(t,n);let c=Xr.dot(Iu),l=qr.dot(Iu);if(c<=0&&l<=0)return e.copy(n);Pu.subVectors(t,s);let u=Xr.dot(Pu),d=qr.dot(Pu);if(u>=0&&d<=u)return e.copy(s);let g=c*d-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Xr,o);Lu.subVectors(t,r);let m=Xr.dot(Lu),x=qr.dot(Lu);if(x>=0&&m<=x)return e.copy(r);let _=m*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(qr,a);let p=u*x-m*d;if(p<=0&&d-u>=0&&m-x>=0)return ep.subVectors(r,s),a=(d-u)/(d-u+(m-x)),e.copy(s).addScaledVector(ep,a);let f=1/(p+_+g);return o=_*f,a=g*f,e.copy(n).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Nu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=vg(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nu(o,r,t+1/3),this.g=Nu(o,r,t),this.b=Nu(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Ne.workingToColorSpace(Pn.copy(this),t),Math.round(Ae(Pn.r*255,0,255))*65536+Math.round(Ae(Pn.g*255,0,255))*256+Math.round(Ae(Pn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Ve){Ne.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Pc);let n=_u(Cs.h,Pc.h,e),s=_u(Cs.s,Pc.s,e),r=_u(Cs.l,Pc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new de;de.NAMES=om;var Ig=0,Ds=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=go(),this.name="",this.type="Material",this.blending=rr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new K,Lc=new Gt,Pg=0,$n=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lc.fromBufferAttribute(this,e),Lc.applyMatrix3(t),this.setXY(e,Lc.x,Lc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array),s=Jn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),n=Jn(n,this.array),s=Jn(s,this.array),r=Jn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ju&&(t.usage=this.usage),t}};var oa=class extends $n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends $n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends $n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lg=0,gi=new We,Fu=new mn,Yr=new K,ai=new Wi,Zo=new Wi,Mn=new K,qe=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?aa:oa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return Fu.lookAt(t),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ai.min,Zo.min),ai.expandByPoint(Mn),Mn.addVectors(ai.max,Zo.max),ai.expandByPoint(Mn)):(ai.expandByPoint(Zo.min),ai.expandByPoint(Zo.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Mn.fromBufferAttribute(a,l),c&&(Yr.fromBufferAttribute(t,l),Mn.add(Yr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $n(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new K,c[D]=new K;let l=new K,u=new K,d=new K,g=new Gt,m=new Gt,x=new Gt,_=new K,p=new K;function f(D,T,b){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,b),g.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,b),u.sub(l),d.sub(l),m.sub(g),x.sub(g);let V=1/(m.x*x.y-x.x*m.y);isFinite(V)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(V),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(V),a[D].add(_),a[T].add(_),a[b].add(_),c[D].add(p),c[T].add(p),c[b].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,T=A.length;D<T;++D){let b=A[D],V=b.start,q=b.count;for(let W=V,et=V+q;W<et;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let y=new K,S=new K,O=new K,R=new K;function P(D){O.fromBufferAttribute(s,D),R.copy(O);let T=a[D];y.copy(T),y.sub(O.multiplyScalar(O.dot(T))).normalize(),S.crossVectors(R,T);let V=S.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,V)}for(let D=0,T=A.length;D<T;++D){let b=A[D],V=b.start,q=b.count;for(let W=V,et=V+q;W<et;W+=3)P(t.getX(W+0)),P(t.getX(W+1)),P(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,m=n.count;g<m;g++)n.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,d=new K;if(t)for(let g=0,m=t.count;g<m;g+=3){let x=t.getX(g+0),_=t.getX(g+1),p=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let g=0,m=e.count;g<m;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,g=new l.constructor(c.length*u),m=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let f=0;f<u;f++)g[x++]=l[m++]}return new $n(g,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let g=l[u],m=t(g,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,g=l.length;d<g;d++){let m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let g=0,m=d.length;g<m;g++)u.push(d[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},np=new We,nr=new el,zc=new zs,ip=new K,Dc=new K,Uc=new K,Nc=new K,Ou=new K,Fc=new K,sp=new K,Oc=new K,Ce=class extends mn{constructor(t=new qe,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ou.fromBufferAttribute(d,t),o?Fc.addScaledVector(Ou,u):Fc.addScaledVector(Ou.sub(e),u))}e.add(Fc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(zc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(zc,ip)===null||nr.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(np.copy(r).invert(),nr.copy(t.ray).applyMatrix4(np),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,g=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=g.length;x<_;x++){let p=g[x],f=o[p.materialIndex],A=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=A,O=y;S<O;S+=3){let R=a.getX(S),P=a.getX(S+1),D=a.getX(S+2);s=Bc(this,f,t,n,l,u,d,R,P,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){let A=a.getX(p),y=a.getX(p+1),S=a.getX(p+2);s=Bc(this,o,t,n,l,u,d,A,y,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=g.length;x<_;x++){let p=g[x],f=o[p.materialIndex],A=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=A,O=y;S<O;S+=3){let R=S,P=S+1,D=S+2;s=Bc(this,f,t,n,l,u,d,R,P,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){let A=p,y=p+1,S=p+2;s=Bc(this,o,t,n,l,u,d,A,y,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function zg(i,t,e,n,s,r,o,a){let c;if(t.side===Hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===os,a),c===null)return null;Oc.copy(a),Oc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Oc);return l<e.near||l>e.far?null:{distance:l,point:Oc.clone(),object:i}}function Bc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Dc),i.getVertexPosition(c,Uc),i.getVertexPosition(l,Nc);let u=zg(i,t,e,n,Dc,Uc,Nc,sp);if(u){let d=new K;Is.getBarycoord(sp,Dc,Uc,Nc,d),s&&(u.uv=Is.getInterpolatedAttribute(s,a,c,l,d,new Gt)),r&&(u.uv1=Is.getInterpolatedAttribute(r,a,c,l,d,new Gt)),o&&(u.normal=Is.getInterpolatedAttribute(o,a,c,l,d,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};Is.getNormal(Dc,Uc,Nc,g.normal),u.face=g,u.barycoord=d}return u}var Us=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],g=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function x(_,p,f,A,y,S,O,R,P,D,T){let b=S/P,V=O/D,q=S/2,W=O/2,et=R/2,ht=P+1,nt=D+1,vt=0,rt=0,xt=new K;for(let Ct=0;Ct<nt;Ct++){let Pt=Ct*V-W;for(let se=0;se<ht;se++){let Ht=se*b-q;xt[_]=Ht*A,xt[p]=Pt*y,xt[f]=et,l.push(xt.x,xt.y,xt.z),xt[_]=0,xt[p]=0,xt[f]=R>0?1:-1,u.push(xt.x,xt.y,xt.z),d.push(se/P),d.push(1-Ct/D),vt+=1}}for(let Ct=0;Ct<D;Ct++)for(let Pt=0;Pt<P;Pt++){let se=g+Pt+ht*Ct,Ht=g+Pt+ht*(Ct+1),lt=g+(Pt+1)+ht*(Ct+1),At=g+(Pt+1)+ht*Ct;c.push(se,Ht,At),c.push(Ht,lt,At),rt+=6}a.addGroup(m,rt,T),m+=rt,g+=vt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let s in n)t[s]=n[s]}return t}function Dg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var am={clone:gr,merge:Dn},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Dg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ca=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new K,rp=new Gt,op=new Gt,An=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,rp,op),e.subVectors(op,rp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zr=-90,Jr=1,nl=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Zr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new An(Zr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new An(Zr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new An(Zr,Jr,t,e);a.layers=this.layers,this.add(a);let c=new An(Zr,Jr,t,e);c.layers=this.layers,this.add(c);let l=new An(Zr,Jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),g=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,g,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},la=class extends zn{constructor(t=[],e=pr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:ls});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Li),new nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ln=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),f=this._getHandJoint(l,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],g=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&g>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ha=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ua=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sl=class extends zn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Kn,u=Kn,d,g){super(null,o,a,c,l,u,s,r,d,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends $n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new We,ap=new We,kc=[],cp=new Wi,Og=new We,Jo=new Ce,$o=new zs,io=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),cp.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),$o.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union($o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),t.ray.intersectsSphere($o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),ap.multiplyMatrices(n,$r),Jo.matrixWorld=ap,Jo.raycast(t,kc);for(let o=0,a=kc.length;o<a;o++){let c=kc[o];c.instanceId=r,c.object=this,e.push(c)}kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(s*this.count),s,this.count,kl,Ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bu=new K,Bg=new K,kg=new be,Vi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bu.subVectors(n,e).cross(Bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kg.getNormalMatrix(t),s=this.coplanarPoint(Bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new zs,Vc=new K,so=class{constructor(t=new Vi,e=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],g=s[7],m=s[8],x=s[9],_=s[10],p=s[11],f=s[12],A=s[13],y=s[14],S=s[15];if(n[0].setComponents(c-r,g-l,p-m,S-f).normalize(),n[1].setComponents(c+r,g+l,p+m,S+f).normalize(),n[2].setComponents(c+o,g+u,p+x,S+A).normalize(),n[3].setComponents(c-o,g-u,p-x,S-A).normalize(),n[4].setComponents(c-a,g-d,p-_,S-y).normalize(),e===Gi)n[5].setComponents(c+a,g+d,p+_,S+y).normalize();else if(e===ia)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vc.x=s.normal.x>0?t.max.x:t.min.x,Vc.y=s.normal.y>0?t.max.y:t.min.y,Vc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vn=class extends zn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends zn{constructor(t,e,n=ks,s,r,o,a=Kn,c=Kn,l,u=Qr,d=1){if(u!==Qr&&u!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:d};super(g,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var pa=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,g=3;d<=e;d++,g+=3){let m=n+d/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gn=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],g=[],m=[],x=0,_=[],p=n/2,f=0;A(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(m,2));function A(){let S=new K,O=new K,R=0,P=(e-t)/n;for(let D=0;D<=r;D++){let T=[],b=D/r,V=b*(e-t)+t;for(let q=0;q<=s;q++){let W=q/s,et=W*c+a,ht=Math.sin(et),nt=Math.cos(et);O.x=V*ht,O.y=-b*n+p,O.z=V*nt,d.push(O.x,O.y,O.z),S.set(ht,P,nt).normalize(),g.push(S.x,S.y,S.z),m.push(W,1-b),T.push(x++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let b=_[T][D],V=_[T+1][D],q=_[T+1][D+1],W=_[T][D+1];(t>0||T!==0)&&(u.push(b,V,W),R+=3),(e>0||T!==r-1)&&(u.push(V,q,W),R+=3)}l.addGroup(f,R,0),f+=R}function y(S){let O=x,R=new Gt,P=new K,D=0,T=S===!0?t:e,b=S===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,p*b,0),g.push(0,b,0),m.push(.5,.5),x++;let V=x;for(let q=0;q<=s;q++){let et=q/s*c+a,ht=Math.cos(et),nt=Math.sin(et);P.x=T*nt,P.y=p*b,P.z=T*ht,d.push(P.x,P.y,P.z),g.push(0,b,0),R.x=ht*.5+.5,R.y=nt*.5*b+.5,m.push(R.x,R.y),x++}for(let q=0;q<s;q++){let W=O+q,et=V+q;S===!0?u.push(et,et+1,W):u.push(et+1,et,W),D+=3}l.addGroup(f,D,S===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rl=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let y=new K,S=new K,O=new K;for(let R=0;R<e.length;R+=3)m(e[R+0],y),m(e[R+1],S),m(e[R+2],O),c(y,S,O,A)}function c(A,y,S,O){let R=O+1,P=[];for(let D=0;D<=R;D++){P[D]=[];let T=A.clone().lerp(S,D/R),b=y.clone().lerp(S,D/R),V=R-D;for(let q=0;q<=V;q++)q===0&&D===R?P[D][q]=T:P[D][q]=T.clone().lerp(b,q/V)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){let b=Math.floor(T/2);T%2===0?(g(P[D][b+1]),g(P[D+1][b]),g(P[D][b])):(g(P[D][b+1]),g(P[D+1][b+1]),g(P[D+1][b]))}}function l(A){let y=new K;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(A),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function u(){let A=new K;for(let y=0;y<r.length;y+=3){A.x=r[y+0],A.y=r[y+1],A.z=r[y+2];let S=p(A)/2/Math.PI+.5,O=f(A)/Math.PI+.5;o.push(S,1-O)}x(),d()}function d(){for(let A=0;A<o.length;A+=6){let y=o[A+0],S=o[A+2],O=o[A+4],R=Math.max(y,S,O),P=Math.min(y,S,O);R>.9&&P<.1&&(y<.2&&(o[A+0]+=1),S<.2&&(o[A+2]+=1),O<.2&&(o[A+4]+=1))}}function g(A){r.push(A.x,A.y,A.z)}function m(A,y){let S=A*3;y.x=t[S+0],y.y=t[S+1],y.z=t[S+2]}function x(){let A=new K,y=new K,S=new K,O=new K,R=new Gt,P=new Gt,D=new Gt;for(let T=0,b=0;T<r.length;T+=9,b+=6){A.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),O.copy(A).add(y).add(S).divideScalar(3);let V=p(O);_(R,b+0,A,V),_(P,b+2,y,V),_(D,b+4,S,V)}}function _(A,y,S,O){O<0&&A.x===1&&(o[y]=A.x-1),S.x===0&&S.z===0&&(o[y]=O/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],g=n[s+1]-u,m=(o-u)/g;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],o=[],a=new K,c=new We;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),g<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ro=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),g=c-this.aX,m=l-this.aY;c=g*u-m*d+this.aX,l=g*d+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends ro{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+d)+(c-a)/d;g*=u,m*=u,s(o,a,g,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Gc=new K,ku=new Sf,Vu=new Sf,Gu=new Sf,al=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Gc.subVectors(s[0],s[1]).add(s[0]),l=Gc);let d=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(g),m),p=Math.pow(g.distanceToSquared(u),m);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),ku.initNonuniformCatmullRom(l.x,d.x,g.x,u.x,x,_,p),Vu.initNonuniformCatmullRom(l.y,d.y,g.y,u.y,x,_,p),Gu.initNonuniformCatmullRom(l.z,d.z,g.z,u.z,x,_,p)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(l.x,d.x,g.x,u.x,this.tension),Vu.initCatmullRom(l.y,d.y,g.y,u.y,this.tension),Gu.initCatmullRom(l.z,d.z,g.z,u.z,this.tension));return n.set(ku.calc(c),Vu.calc(c),Gu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Vg(i,t){let e=1-i;return e*e*t}function Gg(i,t){return 2*(1-i)*i*t}function Hg(i,t){return i*i*t}function Qo(i,t,e,n){return Vg(i,t)+Gg(i,e)+Hg(i,n)}function Wg(i,t){let e=1-i;return e*e*e*t}function Xg(i,t){let e=1-i;return 3*e*e*i*t}function qg(i,t){return 3*(1-i)*i*i*t}function Yg(i,t){return i*i*i*t}function ta(i,t,e,n,s){return Wg(i,t)+Xg(i,e)+qg(i,n)+Yg(i,s)}var ma=class extends ci{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends ci{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends ci{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends ci{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends ci{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends ci{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(lp(a,c.x,l.x,u.x,d.x),lp(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},hp=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:al,CubicBezierCurve:ma,CubicBezierCurve3:cl,EllipseCurve:ro,LineCurve:ga,LineCurve3:ll,QuadraticBezierCurve:xa,QuadraticBezierCurve3:hl,SplineCurve:_a}),ul=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hp[s.type]().fromJSON(s))}return this}},lr=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ga(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xa(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ma(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ro(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oo=class extends lr{constructor(t){super(t),this.uuid=go(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new lr().fromJSON(s))}return this}};function Zg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Qg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let g=e;g<s;g+=e){let m=i[g],x=i[g+1];m<a&&(a=m),x<c&&(c=x),m>u&&(u=m),x>d&&(d=x)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return va(r,o,e,a,c,l,0),o}function cm(i,t,e,n,s){let r;if(s===h1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=up(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=up(o/n|0,i[o],i[o+1],r);return r&&ao(r,r.next)&&(Ma(r),r=r.next),r}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,o){if(!i)return;!o&&r&&s1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?$g(i,n,s,r):Jg(i)){t.push(c.i,i.i,l.i),Ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Kg(hr(i),t),va(i,t,e,n,s,r,2)):o===2&&jg(i,t,e,n,s,r):va(hr(i),t,e,n,s,r,1);break}}}function Jg(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),g=Math.max(s,r,o),m=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=d&&x.y<=m&&jo(s,a,r,c,o,l,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function $g(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,g=o.y,m=Math.min(a,c,l),x=Math.min(u,d,g),_=Math.max(a,c,l),p=Math.max(u,d,g),f=$u(m,x,t,e,n),A=$u(_,p,t,e,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=f&&S&&S.z<=A;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&jo(a,u,c,d,l,g,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=m&&S.x<=_&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&jo(a,u,c,d,l,g,S.x,S.y)&&Qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&jo(a,u,c,d,l,g,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=A;){if(S.x>=m&&S.x<=_&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&jo(a,u,c,d,l,g,S.x,S.y)&&Qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ao(n,s)&&hm(n,e,e.next,s)&&ya(n,s)&&ya(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return hr(e)}function jg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a1(o,a)){let c=um(o,a);o=hr(o,o.next),c=hr(c,c.next),va(o,t,e,n,s,r,0),va(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=cm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(o1(l))}s.sort(t1);for(let r=0;r<s.length;r++)e=e1(s[r],e);return e}function t1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function e1(i,t){let e=n1(i,t);if(!e)return t;let n=um(e,i);return hr(n,n.next),hr(e,e.next)}function n1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ao(i,e))return e;do{if(ao(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&lm(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ya(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&i1(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function i1(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function s1(i,t,e,n){let s=i;do s.z===0&&(s.z=$u(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r1(s)}function r1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $u(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lm(i,t,e,n,s,r,o,a)}function a1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c1(i,t)&&(ya(i,t)&&ya(t,i)&&l1(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||ao(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function hm(i,t,e,n){let s=Wc(Qe(i,t,e)),r=Wc(Qe(i,t,n)),o=Wc(Qe(e,n,i)),a=Wc(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Hc(i,e,t)||r===0&&Hc(i,n,t)||o===0&&Hc(e,i,n)||a===0&&Hc(e,t,n))}function Hc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wc(i){return i>0?1:i<0?-1:0}function c1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ya(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function l1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function um(i,t){let e=Ku(i.i,i.x,i.y),n=Ku(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function up(i,t,e,n){let s=Ku(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ku(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ju=class{static triangulate(t,e,n=2){return Zg(t,e,n)}},jr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fp(t),dp(n,t);let o=t.length;e.forEach(fp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,dp(n,e[c]);let a=ju.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function fp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ns=class i extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var vi=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,g=e/c,m=[],x=[],_=[],p=[];for(let f=0;f<u;f++){let A=f*g-o;for(let y=0;y<l;y++){let S=y*d-r;x.push(S,-A,0),_.push(0,0,1),p.push(y/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let y=A+l*f,S=A+l*(f+1),O=A+1+l*(f+1),R=A+1+l*f;m.push(y,S,R),m.push(S,O,R)}this.setIndex(m),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,g=(e-t)/s,m=new K,x=new Gt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let f=r+p/n*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,u.push(x.x,x.y)}d+=g}for(let _=0;_<s;_++){let p=_*(n+1);for(let f=0;f<n;f++){let A=f+p,y=A,S=A+n+1,O=A+n+2,R=A+1;a.push(y,S,R),a.push(S,O,R)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ba=class i extends qe{constructor(t=new oo([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(u){let d=s.length/3,g=u.extractPoints(e),m=g.shape,x=g.holes;jr.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=x.length;p<f;p++){let A=x[p];jr.isClockWise(A)===!0&&(x[p]=A.reverse())}let _=jr.triangulateShape(m,x);for(let p=0,f=x.length;p<f;p++){let A=x[p];m=m.concat(A)}for(let p=0,f=m.length;p<f;p++){let A=m[p];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let p=0,f=_.length;p<f;p++){let A=_[p],y=A[0]+d,S=A[1]+d,O=A[2]+d;n.push(y,S,O),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function u1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Xi=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new K,g=new K,m=[],x=[],_=[],p=[];for(let f=0;f<=n;f++){let A=[],y=f/n,S=0;f===0&&o===0?S=.5/e:f===n&&c===Math.PI&&(S=-.5/e);for(let O=0;O<=e;O++){let R=O/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),x.push(d.x,d.y,d.z),g.copy(d).normalize(),_.push(g.x,g.y,g.z),p.push(R+S,1-y),A.push(l++)}u.push(A)}for(let f=0;f<n;f++)for(let A=0;A<e;A++){let y=u[f][A+1],S=u[f][A],O=u[f+1][A],R=u[f+1][A+1];(f!==0||o>0)&&m.push(y,S,R),(f!==n-1||c<Math.PI)&&m.push(S,O,R)}this.setIndex(m),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,d=new K,g=new K;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){let _=x/s*r,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(d,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){let _=(s+1)*m+x-1,p=(s+1)*(m-1)+x-1,f=(s+1)*(m-1)+x,A=(s+1)*m+x;o.push(_,p,A),o.push(p,f,A)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ur=class extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fl=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function f1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-n;break;case Yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,c=2*n-e;break;case Yu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),_=x*x,p=_*x,f=-g*p+2*g*_-g*x,A=(1+g)*p+(-1.5-2*g)*_+(-.5+g)*x+1,y=(-1-m)*p+(1.5+m)*_+.5*x,S=m*p-m*_;for(let O=0;O!==a;++O)r[O]=f*o[u+O]+A*o[l+O]+y*o[c+O]+S*o[d+O];return r}},ml=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*d+o[c+g]*u;return r}},gl=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xc(e,this.TimeBufferType),this.values=Xc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xc(t.times,Array),values:Xc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case $c:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&f1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,g=d-n,m=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[g+x]||_!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,g=o*n;for(let m=0;m!==n;++m)e[g+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=$c;var Fs=class extends li{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ea;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="color";var _l=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="number";var vl=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)cs.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ea=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends li{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ea;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="vector";var Qu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,g=l.length;d<g;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}},fm=new Ml,co=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sl=class extends co{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=to("img");function c(){u(),Qu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ta=class extends co{constructor(t){super(t)}load(t,e,n,s){let r=new zn,o=new Sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},dr=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Aa=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hu=new We,pp=new K,mp=new K,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pp.setFromMatrixPosition(t.matrixWorld),e.position.copy(pp),mp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mp),e.updateMatrixWorld(),Hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gp=new We,Ko=new K,Wu=new K,tf=class extends bl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ko.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ko),Wu.copy(n.position),Wu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wu),n.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gp)}},Ca=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ra=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ef=class extends bl{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ia=class extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var wl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bf="\\[\\]\\.:\\/",d1=new RegExp("["+bf+"]","g"),wf="[^"+bf+"]",p1="[^"+bf.replace("\\.","")+"]",m1=/((?:WC+[\/:])*)/.source.replace("WC",wf),g1=/(WCOD+)?/.source.replace("WCOD",p1),x1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),v1=new RegExp("^"+m1+g1+x1+_1+"$"),y1=["material","materials","bones","map"],nf=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(t){let e=v1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=nf;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);function Ef(i,t,e,n){let s=M1(n);switch(e){case df:return i*t;case kl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case mf:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case pf:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case za:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fa:case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gf:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M1(i){switch(i){case Ui:case hf:return{byteLength:1,components:1};case uo:case uf:case fo:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case ks:case Fl:case Ni:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S1(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,x)=>m.start-x.start);let g=0;for(let m=1;m<d.length;m++){let x=d[g],_=d[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++g,d[g]=_)}d.length=g+1;for(let m=0,x=d.length;m<x;m++){let _=d[m];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var b1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,Mx=`struct PhysicalMaterial {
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
}`,Sx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,H_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,J_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,t2=`uniform float rotation;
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
}`,e2=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:b1,alphahash_pars_fragment:w1,alphamap_fragment:E1,alphamap_pars_fragment:T1,alphatest_fragment:A1,alphatest_pars_fragment:C1,aomap_fragment:R1,aomap_pars_fragment:I1,batching_pars_vertex:P1,batching_vertex:L1,begin_vertex:z1,beginnormal_vertex:D1,bsdfs:U1,iridescence_fragment:N1,bumpmap_pars_fragment:F1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:V1,color_fragment:G1,color_pars_fragment:H1,color_pars_vertex:W1,color_vertex:X1,common:q1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:J1,displacementmap_vertex:$1,emissivemap_fragment:K1,emissivemap_pars_fragment:j1,colorspace_fragment:Q1,colorspace_pars_fragment:tx,envmap_fragment:ex,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ox,fog_pars_vertex:ax,fog_fragment:cx,fog_pars_fragment:lx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:fx,lights_lambert_pars_fragment:dx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:Mx,lights_fragment_begin:Sx,lights_fragment_maps:bx,lights_fragment_end:wx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Cx,map_fragment:Rx,map_pars_fragment:Ix,map_particle_fragment:Px,map_particle_pars_fragment:Lx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Ux,morphcolor_vertex:Nx,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:Vx,normal_pars_fragment:Gx,normal_pars_vertex:Hx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:$x,packing:Kx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:t_,dithering_pars_fragment:e_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:o_,shadowmask_pars_fragment:a_,skinbase_vertex:c_,skinning_pars_vertex:l_,skinning_vertex:h_,skinnormal_vertex:u_,specularmap_fragment:f_,specularmap_pars_fragment:d_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:x_,uv_pars_fragment:__,uv_pars_vertex:v_,uv_vertex:y_,worldpos_vertex:M_,background_vert:S_,background_frag:b_,backgroundCube_vert:w_,backgroundCube_frag:E_,cube_vert:T_,cube_frag:A_,depth_vert:C_,depth_frag:R_,distanceRGBA_vert:I_,distanceRGBA_frag:P_,equirect_vert:L_,equirect_frag:z_,linedashed_vert:D_,linedashed_frag:U_,meshbasic_vert:N_,meshbasic_frag:F_,meshlambert_vert:O_,meshlambert_frag:B_,meshmatcap_vert:k_,meshmatcap_frag:V_,meshnormal_vert:G_,meshnormal_frag:H_,meshphong_vert:W_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:$_,points_frag:K_,shadow_vert:j_,shadow_frag:Q_,sprite_vert:t2,sprite_frag:e2},kt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Zi={basic:{uniforms:Dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new de(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Dn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Dn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new de(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Dn([kt.points,kt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Dn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Dn([kt.common,kt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Dn([kt.sprite,kt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Dn([kt.common,kt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Dn([kt.lights,kt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Zi.physical={uniforms:Dn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var gh={r:0,b:0,g:0},xr=new zi,n2=new We;function i2(i,t,e,n,s,r,o){let a=new de(0),c=r===!0?0:1,l,u,d=null,g=0,m=null;function x(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1,O=x(y);O===null?f(a,c):O&&O.isColor&&(f(O,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,S){let O=x(S);O&&(O.isCubeTexture||O.mapping===Pa)?(u===void 0&&(u=new Ce(new Us(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:gr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xr.copy(S.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(n2.makeRotationFromEuler(xr)),u.material.toneMapped=Ne.getTransfer(O.colorSpace)!==ke,(d!==O||g!==O.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=O,g=O.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(l===void 0&&(l=new Ce(new vi(2,2),new Di({name:"BackgroundMaterial",uniforms:gr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=O,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(O.colorSpace)!==ke,O.matrixAutoUpdate===!0&&O.updateMatrix(),l.material.uniforms.uvTransform.value.copy(O.matrix),(d!==O||g!==O.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=O,g=O.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,S){y.getRGB(gh,Mf(i)),n.buffers.color.setClear(gh.r,gh.g,gh.b,S,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:_,addToRenderList:p,dispose:A}}function s2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function a(b,V,q,W,et){let ht=!1,nt=d(W,q,V);r!==nt&&(r=nt,l(r.object)),ht=m(b,W,q,et),ht&&x(b,W,q,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,S(b,V,q,W),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,V,q){let W=q.wireframe===!0,et=n[b.id];et===void 0&&(et={},n[b.id]=et);let ht=et[V.id];ht===void 0&&(ht={},et[V.id]=ht);let nt=ht[W];return nt===void 0&&(nt=g(c()),ht[W]=nt),nt}function g(b){let V=[],q=[],W=[];for(let et=0;et<e;et++)V[et]=0,q[et]=0,W[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:W,object:b,attributes:{},index:null}}function m(b,V,q,W){let et=r.attributes,ht=V.attributes,nt=0,vt=q.getAttributes();for(let rt in vt)if(vt[rt].location>=0){let Ct=et[rt],Pt=ht[rt];if(Pt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor)),Ct===void 0||Ct.attribute!==Pt||Pt&&Ct.data!==Pt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==W}function x(b,V,q,W){let et={},ht=V.attributes,nt=0,vt=q.getAttributes();for(let rt in vt)if(vt[rt].location>=0){let Ct=ht[rt];Ct===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor));let Pt={};Pt.attribute=Ct,Ct&&Ct.data&&(Pt.data=Ct.data),et[rt]=Pt,nt++}r.attributes=et,r.attributesNum=nt,r.index=W}function _(){let b=r.newAttributes;for(let V=0,q=b.length;V<q;V++)b[V]=0}function p(b){f(b,0)}function f(b,V){let q=r.newAttributes,W=r.enabledAttributes,et=r.attributeDivisors;q[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),et[b]!==V&&(i.vertexAttribDivisor(b,V),et[b]=V)}function A(){let b=r.newAttributes,V=r.enabledAttributes;for(let q=0,W=V.length;q<W;q++)V[q]!==b[q]&&(i.disableVertexAttribArray(q),V[q]=0)}function y(b,V,q,W,et,ht,nt){nt===!0?i.vertexAttribIPointer(b,V,q,et,ht):i.vertexAttribPointer(b,V,q,W,et,ht)}function S(b,V,q,W){_();let et=W.attributes,ht=q.getAttributes(),nt=V.defaultAttributeValues;for(let vt in ht){let rt=ht[vt];if(rt.location>=0){let xt=et[vt];if(xt===void 0&&(vt==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),vt==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){let Ct=xt.normalized,Pt=xt.itemSize,se=t.get(xt);if(se===void 0)continue;let Ht=se.buffer,lt=se.type,At=se.bytesPerElement,Yt=lt===i.INT||lt===i.UNSIGNED_INT||xt.gpuType===Fl;if(xt.isInterleavedBufferAttribute){let Ft=xt.data,Wt=Ft.stride,oe=xt.offset;if(Ft.isInstancedInterleavedBuffer){for(let Qt=0;Qt<rt.locationSize;Qt++)f(rt.location+Qt,Ft.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Qt=0;Qt<rt.locationSize;Qt++)p(rt.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Qt=0;Qt<rt.locationSize;Qt++)y(rt.location+Qt,Pt/rt.locationSize,lt,Ct,Wt*At,(oe+Pt/rt.locationSize*Qt)*At,Yt)}else{if(xt.isInstancedBufferAttribute){for(let Ft=0;Ft<rt.locationSize;Ft++)f(rt.location+Ft,xt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<rt.locationSize;Ft++)p(rt.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Ft=0;Ft<rt.locationSize;Ft++)y(rt.location+Ft,Pt/rt.locationSize,lt,Ct,Pt*At,Pt/rt.locationSize*Ft*At,Yt)}}else if(nt!==void 0){let Ct=nt[vt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(rt.location,Ct);break;case 3:i.vertexAttrib3fv(rt.location,Ct);break;case 4:i.vertexAttrib4fv(rt.location,Ct);break;default:i.vertexAttrib1fv(rt.location,Ct)}}}}A()}function O(){D();for(let b in n){let V=n[b];for(let q in V){let W=V[q];for(let et in W)u(W[et].object),delete W[et];delete V[q]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let V=n[b.id];for(let q in V){let W=V[q];for(let et in W)u(W[et].object),delete W[et];delete V[q]}delete n[b.id]}function P(b){for(let V in n){let q=n[V];if(q[b.id]===void 0)continue;let W=q[b.id];for(let et in W)u(W[et].object),delete W[et];delete q[b.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:p,disableUnusedAttributes:A}}function r2(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];e.update(m,n,1)}function c(l,u,d,g){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,g,0,d);let x=0;for(let _=0;_<d;_++)x+=u[_]*g[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==yi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ui&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ni&&!D)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:g,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:O,maxSamples:R}}function a2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vi,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let m=d.length!==0||g||n!==0||s;return s=g,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,g){e=u(d,g,0)},this.setState=function(d,g,m){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let A=r?0:n,y=A*4,S=f.clippingState||null;c.value=S,S=u(x,g,y,m);for(let O=0;O!==y;++O)S[O]=e[O];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,g,m,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let f=m+_*4,A=g.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,S=m;y!==_;++y,S+=4)o.copy(d[y]).applyMatrix4(A,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function c2(i){let t=new WeakMap;function e(o,a){return a===ho?o.mapping=pr:a===Ul&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ho||a===Ul)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _o=4,dm=[.125,.215,.35,.446,.526,.582],yr=20,Tf=new Ra,pm=new de,Af=null,Cf=0,Rf=0,If=!1,vr=(1+Math.sqrt(5))/2,xo=1/vr,mm=[new K(-vr,xo,0),new K(vr,xo,0),new K(-xo,0,vr),new K(xo,0,vr),new K(0,vr,-xo),new K(0,vr,xo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],l2=new K,vh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=l2}=r;Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Af,Cf,Rf),this._renderer.xr.enabled=If,t.scissorTest=!1,xh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:fo,format:yi,colorSpace:ar,depthBuffer:!1},s=gm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h2(r)),this._blurMaterial=u2(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Tf)}_sceneToCubeUV(t,e,n,s,r){let c=new An(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,g=d.autoClear,m=d.toneMapping;d.getClearColor(pm),d.toneMapping=hs,d.autoClear=!1;let x=new _i({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),_=new Ce(new Us,x),p=!1,f=t.background;f?f.isColor&&(x.color.copy(f),t.background=null,p=!0):(x.color.copy(pm),p=!0);for(let A=0;A<6;A++){let y=A%3;y===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[A],r.y,r.z)):y===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[A]));let S=this._cubeSize;xh(s,y*S,A>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(_,c),d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=g,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Tf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mm[(s-r-1)%mm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ce(this._lodPlanes[s],l),g=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*yr-1),_=r/x,p=isFinite(r)?1+Math.floor(u*_):yr;p>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yr}`);let f=[],A=0;for(let P=0;P<yr;++P){let D=P/_,T=Math.exp(-D*D/2);f.push(T),P===0?A+=T:P<p&&(A+=2*T)}for(let P=0;P<f.length;P++)f[P]=f[P]/A;g.envMap.value=t.texture,g.samples.value=p,g.weights.value=f,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:y}=this;g.dTheta.value=x,g.mipInt.value=y-n;let S=this._sizeLods[s],O=3*S*(s>y-_o?s-y+_o:0),R=4*(this._cubeSize-S);xh(e,O,R,3*S,2*S),c.setRenderTarget(e),c.render(d,Tf)}};function h2(i){let t=[],e=[],n=[],s=i,r=i-_o+1+dm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-_o?c=dm[o-i+_o-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,g=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,_=3,p=2,f=1,A=new Float32Array(_*x*m),y=new Float32Array(p*x*m),S=new Float32Array(f*x*m);for(let R=0;R<m;R++){let P=R%3*2/3-1,D=R>2?0:-1,T=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];A.set(T,_*x*R),y.set(g,p*x*R);let b=[R,R,R,R,R,R];S.set(b,f*x*R)}let O=new qe;O.setAttribute("position",new $n(A,_)),O.setAttribute("uv",new $n(y,p)),O.setAttribute("faceIndex",new $n(S,f)),t.push(O),s>_o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gm(i,t,e){let n=new Hi(i,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u2(i,t,e){let n=new Float32Array(yr),s=new K(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function xm(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function _m(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function kf(){return`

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
	`}function f2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ho||c===Ul,u=c===pr||c===mr;if(l||u){let d=t.get(a),g=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new vh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new vh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function d2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p2(i,t,e,n){let s={},r=new WeakMap;function o(d){let g=d.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let m=r.get(g);m&&(t.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(d,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(d){let g=d.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function l(d){let g=[],m=d.index,x=d.attributes.position,_=0;if(m!==null){let A=m.array;_=m.version;for(let y=0,S=A.length;y<S;y+=3){let O=A[y+0],R=A[y+1],P=A[y+2];g.push(O,R,R,P,P,O)}}else if(x!==void 0){let A=x.array;_=x.version;for(let y=0,S=A.length/3-1;y<S;y+=3){let O=y+0,R=y+1,P=y+2;g.push(O,R,R,P,P,O)}}else return;let p=new(yf(g)?aa:oa)(g,1);p.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function u(d){let g=r.get(d);if(g){let m=d.index;m!==null&&g.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function m2(i,t,e){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,m){i.drawElements(n,m,r,g*o),e.update(m,n,1)}function l(g,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,g*o,x),e.update(m,n,x))}function u(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,x);let p=0;for(let f=0;f<x;f++)p+=m[f];e.update(p,n,1)}function d(g,m,x,_){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<g.length;f++)l(g[f]/o,m[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,g,0,_,0,x);let f=0;for(let A=0;A<x;A++)f+=m[A]*_[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function g2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x2(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,g=n.get(a);if(g===void 0||g.count!==d){let T=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",T)};g!==void 0&&g.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],y=0;m===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let S=a.attributes.position.count*y,O=1;S>t.maxTextureSize&&(O=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*O*4*d),P=new sa(R,S,O,d);P.type=Ni,P.needsUpdate=!0;let D=y*4;for(let b=0;b<d;b++){let V=p[b],q=f[b],W=A[b],et=S*O*4*b;for(let ht=0;ht<V.count;ht++){let nt=ht*D;m===!0&&(s.fromBufferAttribute(V,ht),R[et+nt+0]=s.x,R[et+nt+1]=s.y,R[et+nt+2]=s.z,R[et+nt+3]=0),x===!0&&(s.fromBufferAttribute(q,ht),R[et+nt+4]=s.x,R[et+nt+5]=s.y,R[et+nt+6]=s.z,R[et+nt+7]=0),_===!0&&(s.fromBufferAttribute(W,ht),R[et+nt+8]=s.x,R[et+nt+9]=s.y,R[et+nt+10]=s.z,R[et+nt+11]=W.itemSize===4?s.w:1)}}g={count:d,texture:P,size:new Gt(S,O)},n.set(a,g),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function _2(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Fm=new zn,vm=new da(1,1),Om=new sa,Bm=new tl,km=new la,ym=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),wm=new Float32Array(4);function yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mh(i,t){let e=Mm[t];e===void 0&&(e=new Int32Array(t),Mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function b2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;wm.set(n),i.uniformMatrix2fv(this.addr,!1,wm),xn(e,n)}}function w2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;bm.set(n),i.uniformMatrix3fv(this.addr,!1,bm),xn(e,n)}}function E2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),xn(e,n)}}function T2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function C2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function R2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function I2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function L2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function D2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vm.compareFunction=_f,r=vm):r=Fm,e.setTexture2D(t||r,s)}function U2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bm,s)}function N2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||km,s)}function F2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Om,s)}function O2(i){switch(i){case 5126:return v2;case 35664:return y2;case 35665:return M2;case 35666:return S2;case 35674:return b2;case 35675:return w2;case 35676:return E2;case 5124:case 35670:return T2;case 35667:case 35671:return A2;case 35668:case 35672:return C2;case 35669:case 35673:return R2;case 5125:return I2;case 36294:return P2;case 36295:return L2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return F2}}function B2(i,t){i.uniform1fv(this.addr,t)}function k2(i,t){let e=yo(t,this.size,2);i.uniform2fv(this.addr,e)}function V2(i,t){let e=yo(t,this.size,3);i.uniform3fv(this.addr,e)}function G2(i,t){let e=yo(t,this.size,4);i.uniform4fv(this.addr,e)}function H2(i,t){let e=yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W2(i,t){let e=yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X2(i,t){let e=yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q2(i,t){i.uniform1iv(this.addr,t)}function Y2(i,t){i.uniform2iv(this.addr,t)}function Z2(i,t){i.uniform3iv(this.addr,t)}function J2(i,t){i.uniform4iv(this.addr,t)}function $2(i,t){i.uniform1uiv(this.addr,t)}function K2(i,t){i.uniform2uiv(this.addr,t)}function j2(i,t){i.uniform3uiv(this.addr,t)}function Q2(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){let n=this.cache,s=t.length,r=Mh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fm,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=Mh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bm,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=Mh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||km,r[o])}function iv(i,t,e){let n=this.cache,s=t.length,r=Mh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Om,r[o])}function sv(i){switch(i){case 5126:return B2;case 35664:return k2;case 35665:return V2;case 35666:return G2;case 35674:return H2;case 35675:return W2;case 35676:return X2;case 5124:case 35670:return q2;case 35667:case 35671:return Y2;case 35668:case 35672:return Z2;case 35669:case 35673:return J2;case 5125:return $2;case 36294:return K2;case 36295:return j2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O2(e.type)}},zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},Df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function Em(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){let n=i.name,s=n.length;for(Pf.lastIndex=0;;){let r=Pf.exec(n),o=Pf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Em(e,l===void 0?new Lf(a,i,t):new zf(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Df(a),Em(e,d)),e=d}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);rv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ov=37297,av=0;function cv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Am=new be;function lv(i){Ne._getMatrix(Am,Ne.workingColorSpace,i);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cv(i.getShaderSource(t),o)}else return s}function hv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,t){let e;switch(t){case Bp:e="Linear";break;case kp:e="Reinhard";break;case Vp:e="Cineon";break;case Dl:e="ACESFilmic";break;case Hp:e="AgX";break;case Wp:e="Neutral";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _h=new K;function fv(){Ne.getLuminanceCoefficients(_h);let i=_h.x.toFixed(4),t=_h.y.toFixed(4),e=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Oa(i){return i!==""}function Rm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(gv,_v)}var xv=new Map;function _v(i,t){let e=we[t];if(e===void 0){let n=xv.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uf(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(vv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function wv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cf:t="ENVMAP_BLENDING_MULTIPLY";break;case Fp:t="ENVMAP_BLENDING_MIX";break;case Op:t="ENVMAP_BLENDING_ADD";break}return t}function Ev(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Tv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Mv(e),l=Sv(e),u=bv(e),d=wv(e),g=Ev(e),m=dv(e),x=pv(r),_=s.createProgram(),p,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Oa).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Oa).join(`
`),f.length>0&&(f+=`
`)):(p=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),f=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?we.tonemapping_pars_fragment:"",e.toneMapping!==hs?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=Uf(o),o=Rm(o,e),o=Im(o,e),a=Uf(a),a=Rm(a,e),a=Im(a,e),o=Pm(o),a=Pm(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=A+p+o,S=A+f+a,O=Tm(s,s.VERTEX_SHADER,y),R=Tm(s,s.FRAGMENT_SHADER,S);s.attachShader(_,O),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(V){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(O).trim(),et=s.getShaderInfoLog(R).trim(),ht=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ht=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,O,R);else{let vt=Cm(s,O,"vertex"),rt=Cm(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+q+`
`+vt+`
`+rt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||et==="")&&(nt=!1);nt&&(V.diagnostics={runnable:ht,programLog:q,vertexShader:{log:W,prefix:p},fragmentShader:{log:et,prefix:f}})}s.deleteShader(O),s.deleteShader(R),D=new vo(s,_),T=mv(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,ov)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=R,this}var Av=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ff(t),e.set(t,n)),n}},Ff=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Cv(i,t,e,n,s,r,o){let a=new ra,c=new Nf,l=new Set,u=[],d=s.logarithmicDepthBuffer,g=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function p(T,b,V,q,W){let et=q.fog,ht=W.geometry,nt=T.isMeshStandardMaterial?q.environment:null,vt=(T.isMeshStandardMaterial?e:t).get(T.envMap||nt),rt=vt&&vt.mapping===Pa?vt.image.height:null,xt=x[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Ct=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Pt=Ct!==void 0?Ct.length:0,se=0;ht.morphAttributes.position!==void 0&&(se=1),ht.morphAttributes.normal!==void 0&&(se=2),ht.morphAttributes.color!==void 0&&(se=3);let Ht,lt,At,Yt;if(xt){let ge=Zi[xt];Ht=ge.vertexShader,lt=ge.fragmentShader}else Ht=T.vertexShader,lt=T.fragmentShader,c.update(T),At=c.getVertexShaderID(T),Yt=c.getFragmentShaderID(T);let Ft=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),oe=W.isInstancedMesh===!0,Qt=W.isBatchedMesh===!0,Ee=!!T.map,Pe=!!T.matcap,Me=!!vt,$=!!T.aoMap,re=!!T.lightMap,Re=!!T.bumpMap,Te=!!T.normalMap,Jt=!!T.displacementMap,pe=!!T.emissiveMap,te=!!T.metalnessMap,_e=!!T.roughnessMap,Se=T.anisotropy>0,k=T.clearcoat>0,E=T.dispersion>0,st=T.iridescence>0,_t=T.sheen>0,bt=T.transmission>0,dt=Se&&!!T.anisotropyMap,$t=k&&!!T.clearcoatMap,zt=k&&!!T.clearcoatNormalMap,Zt=k&&!!T.clearcoatRoughnessMap,Kt=st&&!!T.iridescenceMap,Et=st&&!!T.iridescenceThicknessMap,Vt=_t&&!!T.sheenColorMap,ae=_t&&!!T.sheenRoughnessMap,ne=!!T.specularMap,Mt=!!T.specularColorMap,Y=!!T.specularIntensityMap,Z=bt&&!!T.transmissionMap,It=bt&&!!T.thicknessMap,pt=!!T.gradientMap,Xt=!!T.alphaMap,Tt=T.alphaTest>0,mt=!!T.alphaHash,Ot=!!T.extensions,ee=hs;T.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Le={shaderID:xt,shaderType:T.type,shaderName:T.name,vertexShader:Ht,fragmentShader:lt,defines:T.defines,customVertexShaderID:At,customFragmentShaderID:Yt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Qt,batchingColor:Qt&&W._colorsTexture!==null,instancing:oe,instancingColor:oe&&W.instanceColor!==null,instancingMorph:oe&&W.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ar,alphaToCoverage:!!T.alphaToCoverage,map:Ee,matcap:Pe,envMap:Me,envMapMode:Me&&vt.mapping,envMapCubeUVHeight:rt,aoMap:$,lightMap:re,bumpMap:Re,normalMap:Te,displacementMap:g&&Jt,emissiveMap:pe,normalMapObjectSpace:Te&&T.normalMapType===Zp,normalMapTangentSpace:Te&&T.normalMapType===xf,metalnessMap:te,roughnessMap:_e,anisotropy:Se,anisotropyMap:dt,clearcoat:k,clearcoatMap:$t,clearcoatNormalMap:zt,clearcoatRoughnessMap:Zt,dispersion:E,iridescence:st,iridescenceMap:Kt,iridescenceThicknessMap:Et,sheen:_t,sheenColorMap:Vt,sheenRoughnessMap:ae,specularMap:ne,specularColorMap:Mt,specularIntensityMap:Y,transmission:bt,transmissionMap:Z,thicknessMap:It,gradientMap:pt,opaque:T.transparent===!1&&T.blending===rr&&T.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Tt,alphaHash:mt,combine:T.combine,mapUv:Ee&&_(T.map.channel),aoMapUv:$&&_(T.aoMap.channel),lightMapUv:re&&_(T.lightMap.channel),bumpMapUv:Re&&_(T.bumpMap.channel),normalMapUv:Te&&_(T.normalMap.channel),displacementMapUv:Jt&&_(T.displacementMap.channel),emissiveMapUv:pe&&_(T.emissiveMap.channel),metalnessMapUv:te&&_(T.metalnessMap.channel),roughnessMapUv:_e&&_(T.roughnessMap.channel),anisotropyMapUv:dt&&_(T.anisotropyMap.channel),clearcoatMapUv:$t&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:zt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ae&&_(T.sheenRoughnessMap.channel),specularMapUv:ne&&_(T.specularMap.channel),specularColorMapUv:Mt&&_(T.specularColorMap.channel),specularIntensityMapUv:Y&&_(T.specularIntensityMap.channel),transmissionMapUv:Z&&_(T.transmissionMap.channel),thicknessMapUv:It&&_(T.thicknessMap.channel),alphaMapUv:Xt&&_(T.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Te||Se),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!ht.attributes.uv&&(Ee||Xt),fog:!!et,useFog:T.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Wt,skinning:W.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:se,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Ee&&T.map.isVideoTexture===!0&&Ne.getTransfer(T.map.colorSpace)===ke,decodeVideoTextureEmissive:pe&&T.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(T.emissiveMap.colorSpace)===ke,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cn,flipSided:T.side===Hn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ot&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&T.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function f(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let V in T.defines)b.push(V),b.push(T.defines[V]);return T.isRawShaderMaterial===!1&&(A(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function A(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let b=x[T.type],V;if(b){let q=Zi[b];V=am.clone(q.uniforms)}else V=T.uniforms;return V}function O(T,b){let V;for(let q=0,W=u.length;q<W;q++){let et=u[q];if(et.cacheKey===b){V=et,++V.usedTimes;break}}return V===void 0&&(V=new Tv(i,b,T,r),u.push(V)),V}function R(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function P(T){c.remove(T)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:O,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:D}}function Rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,g,m,x,_,p){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:g,material:m,groupOrder:x,renderOrder:d.renderOrder,z:_,group:p},i[t]=f):(f.id=d.id,f.object=d,f.geometry=g,f.material=m,f.groupOrder=x,f.renderOrder=d.renderOrder,f.z=_,f.group=p),t++,f}function a(d,g,m,x,_,p){let f=o(d,g,m,x,_,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function c(d,g,m,x,_,p){let f=o(d,g,m,x,_,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,g){e.length>1&&e.sort(d||Iv),n.length>1&&n.sort(g||zm),s.length>1&&s.sort(g||zm)}function u(){for(let d=t,g=i.length;d<g;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dm,i.set(n,[o])):s>=r.length?(o=new Dm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new de};break;case"SpotLight":e={position:new K,direction:new K,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dv=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){let t=new Lv,e=zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new We,o=new We;function a(l){let u=0,d=0,g=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,x=0,_=0,p=0,f=0,A=0,y=0,S=0,O=0,R=0,P=0;l.sort(Uv);for(let T=0,b=l.length;T<b;T++){let V=l[T],q=V.color,W=V.intensity,et=V.distance,ht=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=q.r*W,d+=q.g*W,g+=q.b*W;else if(V.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(V.sh.coefficients[nt],W);P++}else if(V.isDirectionalLight){let nt=t.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let vt=V.shadow,rt=e.get(V);rt.shadowIntensity=vt.intensity,rt.shadowBias=vt.bias,rt.shadowNormalBias=vt.normalBias,rt.shadowRadius=vt.radius,rt.shadowMapSize=vt.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=ht,n.directionalShadowMatrix[m]=V.shadow.matrix,A++}n.directional[m]=nt,m++}else if(V.isSpotLight){let nt=t.get(V);nt.position.setFromMatrixPosition(V.matrixWorld),nt.color.copy(q).multiplyScalar(W),nt.distance=et,nt.coneCos=Math.cos(V.angle),nt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),nt.decay=V.decay,n.spot[_]=nt;let vt=V.shadow;if(V.map&&(n.spotLightMap[O]=V.map,O++,vt.updateMatrices(V),V.castShadow&&R++),n.spotLightMatrix[_]=vt.matrix,V.castShadow){let rt=e.get(V);rt.shadowIntensity=vt.intensity,rt.shadowBias=vt.bias,rt.shadowNormalBias=vt.normalBias,rt.shadowRadius=vt.radius,rt.shadowMapSize=vt.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=ht,S++}_++}else if(V.isRectAreaLight){let nt=t.get(V);nt.color.copy(q).multiplyScalar(W),nt.halfWidth.set(V.width*.5,0,0),nt.halfHeight.set(0,V.height*.5,0),n.rectArea[p]=nt,p++}else if(V.isPointLight){let nt=t.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity),nt.distance=V.distance,nt.decay=V.decay,V.castShadow){let vt=V.shadow,rt=e.get(V);rt.shadowIntensity=vt.intensity,rt.shadowBias=vt.bias,rt.shadowNormalBias=vt.normalBias,rt.shadowRadius=vt.radius,rt.shadowMapSize=vt.mapSize,rt.shadowCameraNear=vt.camera.near,rt.shadowCameraFar=vt.camera.far,n.pointShadow[x]=rt,n.pointShadowMap[x]=ht,n.pointShadowMatrix[x]=V.shadow.matrix,y++}n.point[x]=nt,x++}else if(V.isHemisphereLight){let nt=t.get(V);nt.skyColor.copy(V.color).multiplyScalar(W),nt.groundColor.copy(V.groundColor).multiplyScalar(W),n.hemi[f]=nt,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=g;let D=n.hash;(D.directionalLength!==m||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==p||D.hemiLength!==f||D.numDirectionalShadows!==A||D.numPointShadows!==y||D.numSpotShadows!==S||D.numSpotMaps!==O||D.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,D.directionalLength=m,D.pointLength=x,D.spotLength=_,D.rectAreaLength=p,D.hemiLength=f,D.numDirectionalShadows=A,D.numPointShadows=y,D.numSpotShadows=S,D.numSpotMaps=O,D.numLightProbes=P,n.version=Dv++)}function c(l,u){let d=0,g=0,m=0,x=0,_=0,p=u.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let y=l[f];if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(y.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),g++}else if(y.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Um(i){let t=new Nv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Um(i),t.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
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
}`;function kv(i,t,e){let n=new so,s=new Gt,r=new Gt,o=new Be,a=new fl({depthPacking:Yp}),c=new dl,l={},u=e.maxTextureSize,d={[os]:Hn,[Hn]:os,[cn]:cn},g=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let x=new qe;x.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ce(x,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rf;let f=this.type;this.render=function(R,P,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),q=i.state;q.setBlending(ls),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let W=f!==qi&&this.type===qi,et=f===qi&&this.type!==qi;for(let ht=0,nt=R.length;ht<nt;ht++){let vt=R[ht],rt=vt.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",vt,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let xt=rt.getFrameExtents();if(s.multiply(xt),r.copy(rt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,rt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,rt.mapSize.y=r.y)),rt.map===null||W===!0||et===!0){let Pt=this.type!==qi?{minFilter:Kn,magFilter:Kn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new Hi(s.x,s.y,Pt),rt.map.texture.name=vt.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let Ct=rt.getViewportCount();for(let Pt=0;Pt<Ct;Pt++){let se=rt.getViewport(Pt);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),q.viewport(o),rt.updateMatrices(vt,Pt),n=rt.getFrustum(),S(P,D,rt.camera,vt,this.type)}rt.isPointLightShadow!==!0&&this.type===qi&&A(rt,D),rt.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(T,b,V)};function A(R,P){let D=t.update(_);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Hi(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,D,g,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,D,m,_,null)}function y(R,P,D,T){let b=null,V=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)b=V;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let q=b.uuid,W=P.uuid,et=l[q];et===void 0&&(et={},l[q]=et);let ht=et[W];ht===void 0&&(ht=b.clone(),et[W]=ht,P.addEventListener("dispose",O)),b=ht}if(b.visible=P.visible,b.wireframe=P.wireframe,T===qi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:d[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=i.properties.get(b);q.light=D}return b}function S(R,P,D,T,b){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===qi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let W=t.update(R),et=R.material;if(Array.isArray(et)){let ht=W.groups;for(let nt=0,vt=ht.length;nt<vt;nt++){let rt=ht[nt],xt=et[rt.materialIndex];if(xt&&xt.visible){let Ct=y(R,xt,T,b);R.onBeforeShadow(i,R,P,D,W,Ct,rt),i.renderBufferDirect(D,null,W,Ct,R,rt),R.onAfterShadow(i,R,P,D,W,Ct,rt)}}}else if(et.visible){let ht=y(R,et,T,b);R.onBeforeShadow(i,R,P,D,W,ht,null),i.renderBufferDirect(D,null,W,ht,R,null),R.onAfterShadow(i,R,P,D,W,ht,null)}}let q=R.children;for(let W=0,et=q.length;W<et;W++)S(q[W],P,D,T,b)}function O(R){R.target.removeEventListener("dispose",O);for(let D in l){let T=l[D],b=R.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Vv={[Al]:Cl,[Rl]:Ll,[Il]:zl,[or]:Pl,[Cl]:Al,[Ll]:Rl,[zl]:Il,[Pl]:or};function Gv(i,t){function e(){let Z=!1,It=new Be,pt=null,Xt=new Be(0,0,0,0);return{setMask:function(Tt){pt!==Tt&&!Z&&(i.colorMask(Tt,Tt,Tt,Tt),pt=Tt)},setLocked:function(Tt){Z=Tt},setClear:function(Tt,mt,Ot,ee,Le){Le===!0&&(Tt*=ee,mt*=ee,Ot*=ee),It.set(Tt,mt,Ot,ee),Xt.equals(It)===!1&&(i.clearColor(Tt,mt,Ot,ee),Xt.copy(It))},reset:function(){Z=!1,pt=null,Xt.set(-1,0,0,0)}}}function n(){let Z=!1,It=!1,pt=null,Xt=null,Tt=null;return{setReversed:function(mt){if(It!==mt){let Ot=t.get("EXT_clip_control");mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),It=mt;let ee=Tt;Tt=null,this.setClear(ee)}},getReversed:function(){return It},setTest:function(mt){mt?Ft(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(mt){pt!==mt&&!Z&&(i.depthMask(mt),pt=mt)},setFunc:function(mt){if(It&&(mt=Vv[mt]),Xt!==mt){switch(mt){case Al:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=mt}},setLocked:function(mt){Z=mt},setClear:function(mt){Tt!==mt&&(It&&(mt=1-mt),i.clearDepth(mt),Tt=mt)},reset:function(){Z=!1,pt=null,Xt=null,Tt=null,It=!1}}}function s(){let Z=!1,It=null,pt=null,Xt=null,Tt=null,mt=null,Ot=null,ee=null,Le=null;return{setTest:function(ge){Z||(ge?Ft(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(ge){It!==ge&&!Z&&(i.stencilMask(ge),It=ge)},setFunc:function(ge,Bn,yn){(pt!==ge||Xt!==Bn||Tt!==yn)&&(i.stencilFunc(ge,Bn,yn),pt=ge,Xt=Bn,Tt=yn)},setOp:function(ge,Bn,yn){(mt!==ge||Ot!==Bn||ee!==yn)&&(i.stencilOp(ge,Bn,yn),mt=ge,Ot=Bn,ee=yn)},setLocked:function(ge){Z=ge},setClear:function(ge){Le!==ge&&(i.clearStencil(ge),Le=ge)},reset:function(){Z=!1,It=null,pt=null,Xt=null,Tt=null,mt=null,Ot=null,ee=null,Le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},g=new WeakMap,m=[],x=null,_=!1,p=null,f=null,A=null,y=null,S=null,O=null,R=null,P=new de(0,0,0),D=0,T=!1,b=null,V=null,q=null,W=null,et=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,vt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),nt=vt>=1):rt.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),nt=vt>=2);let xt=null,Ct={},Pt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Ht=new Be().fromArray(Pt),lt=new Be().fromArray(se);function At(Z,It,pt,Xt){let Tt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(Z,mt),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<pt;Ot++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(It+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return mt}let Yt={};Yt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ft(i.DEPTH_TEST),o.setFunc(or),Re(!1),Te(sf),Ft(i.CULL_FACE),$(ls);function Ft(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function Wt(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function oe(Z,It){return d[Z]!==It?(i.bindFramebuffer(Z,It),d[Z]=It,Z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=It),Z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=It),!0):!1}function Qt(Z,It){let pt=m,Xt=!1;if(Z){pt=g.get(It),pt===void 0&&(pt=[],g.set(It,pt));let Tt=Z.textures;if(pt.length!==Tt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ot=Tt.length;mt<Ot;mt++)pt[mt]=i.COLOR_ATTACHMENT0+mt;pt.length=Tt.length,Xt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(pt)}function Ee(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}let Pe={[Ls]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};Pe[Sp]=i.MIN,Pe[bp]=i.MAX;let Me={[wp]:i.ZERO,[Ep]:i.ONE,[Tp]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function $(Z,It,pt,Xt,Tt,mt,Ot,ee,Le,ge){if(Z===ls){_===!0&&(Wt(i.BLEND),_=!1);return}if(_===!1&&(Ft(i.BLEND),_=!0),Z!==vp){if(Z!==p||ge!==T){if((f!==Ls||S!==Ls)&&(i.blendEquation(i.FUNC_ADD),f=Ls,S=Ls),ge)switch(Z){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}A=null,y=null,O=null,R=null,P.set(0,0,0),D=0,p=Z,T=ge}return}Tt=Tt||It,mt=mt||pt,Ot=Ot||Xt,(It!==f||Tt!==S)&&(i.blendEquationSeparate(Pe[It],Pe[Tt]),f=It,S=Tt),(pt!==A||Xt!==y||mt!==O||Ot!==R)&&(i.blendFuncSeparate(Me[pt],Me[Xt],Me[mt],Me[Ot]),A=pt,y=Xt,O=mt,R=Ot),(ee.equals(P)===!1||Le!==D)&&(i.blendColor(ee.r,ee.g,ee.b,Le),P.copy(ee),D=Le),p=Z,T=!1}function re(Z,It){Z.side===cn?Wt(i.CULL_FACE):Ft(i.CULL_FACE);let pt=Z.side===Hn;It&&(pt=!pt),Re(pt),Z.blending===rr&&Z.transparent===!1?$(ls):$(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Xt=Z.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),pe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(Z){b!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),b=Z)}function Te(Z){Z!==xp?(Ft(i.CULL_FACE),Z!==V&&(Z===sf?i.cullFace(i.BACK):Z===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),V=Z}function Jt(Z){Z!==q&&(nt&&i.lineWidth(Z),q=Z)}function pe(Z,It,pt){Z?(Ft(i.POLYGON_OFFSET_FILL),(W!==It||et!==pt)&&(i.polygonOffset(It,pt),W=It,et=pt)):Wt(i.POLYGON_OFFSET_FILL)}function te(Z){Z?Ft(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function _e(Z){Z===void 0&&(Z=i.TEXTURE0+ht-1),xt!==Z&&(i.activeTexture(Z),xt=Z)}function Se(Z,It,pt){pt===void 0&&(xt===null?pt=i.TEXTURE0+ht-1:pt=xt);let Xt=Ct[pt];Xt===void 0&&(Xt={type:void 0,texture:void 0},Ct[pt]=Xt),(Xt.type!==Z||Xt.texture!==It)&&(xt!==pt&&(i.activeTexture(pt),xt=pt),i.bindTexture(Z,It||Yt[Z]),Xt.type=Z,Xt.texture=It)}function k(){let Z=Ct[xt];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function zt(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Zt(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Kt(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Vt(Z){Ht.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),Ht.copy(Z))}function ae(Z){lt.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),lt.copy(Z))}function ne(Z,It){let pt=l.get(It);pt===void 0&&(pt=new WeakMap,l.set(It,pt));let Xt=pt.get(Z);Xt===void 0&&(Xt=i.getUniformBlockIndex(It,Z.name),pt.set(Z,Xt))}function Mt(Z,It){let Xt=l.get(It).get(Z);c.get(It)!==Xt&&(i.uniformBlockBinding(It,Xt,Z.__bindingPointIndex),c.set(It,Xt))}function Y(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xt=null,Ct={},d={},g=new WeakMap,m=[],x=null,_=!1,p=null,f=null,A=null,y=null,S=null,O=null,R=null,P=new de(0,0,0),D=0,T=!1,b=null,V=null,q=null,W=null,et=null,Ht.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ft,disable:Wt,bindFramebuffer:oe,drawBuffers:Qt,useProgram:Ee,setBlending:$,setMaterial:re,setFlipSided:Re,setCullFace:Te,setLineWidth:Jt,setPolygonOffset:pe,setScissorTest:te,activeTexture:_e,bindTexture:Se,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:st,texImage2D:Kt,texImage3D:Et,updateUBOMapping:ne,uniformBlockBinding:Mt,texStorage2D:zt,texStorage3D:Zt,texSubImage2D:_t,texSubImage3D:bt,compressedTexSubImage2D:dt,compressedTexSubImage3D:$t,scissor:Vt,viewport:ae,reset:Y}}function Hv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,d,g=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,E){return m?new OffscreenCanvas(k,E):to("canvas")}function _(k,E,st){let _t=1,bt=Se(k);if((bt.width>st||bt.height>st)&&(_t=st/Math.max(bt.width,bt.height)),_t<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let dt=Math.floor(_t*bt.width),$t=Math.floor(_t*bt.height);d===void 0&&(d=x(dt,$t));let zt=E?x(dt,$t):d;return zt.width=dt,zt.height=$t,zt.getContext("2d").drawImage(k,0,0,dt,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+dt+"x"+$t+")."),zt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),k;return k}function p(k){return k.generateMipmaps}function f(k){i.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(k,E,st,_t,bt=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let dt=E;if(E===i.RED&&(st===i.FLOAT&&(dt=i.R32F),st===i.HALF_FLOAT&&(dt=i.R16F),st===i.UNSIGNED_BYTE&&(dt=i.R8)),E===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.R8UI),st===i.UNSIGNED_SHORT&&(dt=i.R16UI),st===i.UNSIGNED_INT&&(dt=i.R32UI),st===i.BYTE&&(dt=i.R8I),st===i.SHORT&&(dt=i.R16I),st===i.INT&&(dt=i.R32I)),E===i.RG&&(st===i.FLOAT&&(dt=i.RG32F),st===i.HALF_FLOAT&&(dt=i.RG16F),st===i.UNSIGNED_BYTE&&(dt=i.RG8)),E===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.RG8UI),st===i.UNSIGNED_SHORT&&(dt=i.RG16UI),st===i.UNSIGNED_INT&&(dt=i.RG32UI),st===i.BYTE&&(dt=i.RG8I),st===i.SHORT&&(dt=i.RG16I),st===i.INT&&(dt=i.RG32I)),E===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),st===i.UNSIGNED_INT&&(dt=i.RGB32UI),st===i.BYTE&&(dt=i.RGB8I),st===i.SHORT&&(dt=i.RGB16I),st===i.INT&&(dt=i.RGB32I)),E===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),st===i.UNSIGNED_INT&&(dt=i.RGBA32UI),st===i.BYTE&&(dt=i.RGBA8I),st===i.SHORT&&(dt=i.RGBA16I),st===i.INT&&(dt=i.RGBA32I)),E===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),E===i.RGBA){let $t=bt?na:Ne.getTransfer(_t);st===i.FLOAT&&(dt=i.RGBA32F),st===i.HALF_FLOAT&&(dt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(dt=$t===ke?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function S(k,E){let st;return k?E===null||E===ks||E===po?st=i.DEPTH24_STENCIL8:E===Ni?st=i.DEPTH32F_STENCIL8:E===uo&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ks||E===po?st=i.DEPTH_COMPONENT24:E===Ni?st=i.DEPTH_COMPONENT32F:E===uo&&(st=i.DEPTH_COMPONENT16),st}function O(k,E){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==Kn&&k.minFilter!==Li?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function R(k){let E=k.target;E.removeEventListener("dispose",R),D(E),E.isVideoTexture&&u.delete(E)}function P(k){let E=k.target;E.removeEventListener("dispose",P),b(E)}function D(k){let E=n.get(k);if(E.__webglInit===void 0)return;let st=k.source,_t=g.get(st);if(_t){let bt=_t[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&T(k),Object.keys(_t).length===0&&g.delete(st)}n.remove(k)}function T(k){let E=n.get(k);i.deleteTexture(E.__webglTexture);let st=k.source,_t=g.get(st);delete _t[E.__cacheKey],o.memory.textures--}function b(k){let E=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let bt=0;bt<E.__webglFramebuffer[_t].length;bt++)i.deleteFramebuffer(E.__webglFramebuffer[_t][bt]);else i.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[_t]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=k.textures;for(let _t=0,bt=st.length;_t<bt;_t++){let dt=n.get(st[_t]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(st[_t])}n.remove(k)}let V=0;function q(){V=0}function W(){let k=V;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),V+=1,k}function et(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function ht(k,E){let st=n.get(k);if(k.isVideoTexture&&te(k),k.isRenderTargetTexture===!1&&k.version>0&&st.__version!==k.version){let _t=k.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(st,k,E);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+E)}function nt(k,E){let st=n.get(k);if(k.version>0&&st.__version!==k.version){Yt(st,k,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+E)}function vt(k,E){let st=n.get(k);if(k.version>0&&st.__version!==k.version){Yt(st,k,E);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+E)}function rt(k,E){let st=n.get(k);if(k.version>0&&st.__version!==k.version){Ft(st,k,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+E)}let xt={[xi]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},Ct={[Kn]:i.NEAREST,[Xp]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[Li]:i.LINEAR,[Nl]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Pt={[Jp]:i.NEVER,[em]:i.ALWAYS,[$p]:i.LESS,[_f]:i.LEQUAL,[Kp]:i.EQUAL,[tm]:i.GEQUAL,[jp]:i.GREATER,[Qp]:i.NOTEQUAL};function se(k,E){if(E.type===Ni&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Li||E.magFilter===Nl||E.magFilter===La||E.magFilter===Yi||E.minFilter===Li||E.minFilter===Nl||E.minFilter===La||E.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,xt[E.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,xt[E.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,xt[E.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ct[E.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ct[E.minFilter]),E.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kn||E.minFilter!==La&&E.minFilter!==Yi||E.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(k,E){let st=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",R));let _t=E.source,bt=g.get(_t);bt===void 0&&(bt={},g.set(_t,bt));let dt=et(E);if(dt!==k.__cacheKey){bt[dt]===void 0&&(bt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),bt[dt].usedTimes++;let $t=bt[k.__cacheKey];$t!==void 0&&(bt[k.__cacheKey].usedTimes--,$t.usedTimes===0&&T(E)),k.__cacheKey=dt,k.__webglTexture=bt[dt].texture}return st}function lt(k,E,st){return Math.floor(Math.floor(k/st)/E)}function At(k,E,st,_t){let dt=k.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,st,_t,E.data);else{dt.sort((Et,Vt)=>Et.start-Vt.start);let $t=0;for(let Et=1;Et<dt.length;Et++){let Vt=dt[$t],ae=dt[Et],ne=Vt.start+Vt.count,Mt=lt(ae.start,E.width,4),Y=lt(Vt.start,E.width,4);ae.start<=ne+1&&Mt===Y&&lt(ae.start+ae.count-1,E.width,4)===Mt?Vt.count=Math.max(Vt.count,ae.start+ae.count-Vt.start):(++$t,dt[$t]=ae)}dt.length=$t+1;let zt=i.getParameter(i.UNPACK_ROW_LENGTH),Zt=i.getParameter(i.UNPACK_SKIP_PIXELS),Kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Et=0,Vt=dt.length;Et<Vt;Et++){let ae=dt[Et],ne=Math.floor(ae.start/4),Mt=Math.ceil(ae.count/4),Y=ne%E.width,Z=Math.floor(ne/E.width),It=Mt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,Y,Z,It,pt,st,_t,E.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,zt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Kt)}}function Yt(k,E,st){let _t=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=i.TEXTURE_3D);let bt=Ht(k,E),dt=E.source;e.bindTexture(_t,k.__webglTexture,i.TEXTURE0+st);let $t=n.get(dt);if(dt.version!==$t.__version||bt===!0){e.activeTexture(i.TEXTURE0+st);let zt=Ne.getPrimaries(Ne.workingColorSpace),Zt=E.colorSpace===us?null:Ne.getPrimaries(E.colorSpace),Kt=E.colorSpace===us||zt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Et=_(E.image,!1,s.maxTextureSize);Et=_e(E,Et);let Vt=r.convert(E.format,E.colorSpace),ae=r.convert(E.type),ne=y(E.internalFormat,Vt,ae,E.colorSpace,E.isVideoTexture);se(_t,E);let Mt,Y=E.mipmaps,Z=E.isVideoTexture!==!0,It=$t.__version===void 0||bt===!0,pt=dt.dataReady,Xt=O(E,Et);if(E.isDepthTexture)ne=S(E.format===mo,E.type),It&&(Z?e.texStorage2D(i.TEXTURE_2D,1,ne,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,ne,Et.width,Et.height,0,Vt,ae,null));else if(E.isDataTexture)if(Y.length>0){Z&&It&&e.texStorage2D(i.TEXTURE_2D,Xt,ne,Y[0].width,Y[0].height);for(let Tt=0,mt=Y.length;Tt<mt;Tt++)Mt=Y[Tt],Z?pt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,ae,Mt.data):e.texImage2D(i.TEXTURE_2D,Tt,ne,Mt.width,Mt.height,0,Vt,ae,Mt.data);E.generateMipmaps=!1}else Z?(It&&e.texStorage2D(i.TEXTURE_2D,Xt,ne,Et.width,Et.height),pt&&At(E,Et,Vt,ae)):e.texImage2D(i.TEXTURE_2D,0,ne,Et.width,Et.height,0,Vt,ae,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Z&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,ne,Y[0].width,Y[0].height,Et.depth);for(let Tt=0,mt=Y.length;Tt<mt;Tt++)if(Mt=Y[Tt],E.format!==yi)if(Vt!==null)if(Z){if(pt)if(E.layerUpdates.size>0){let Ot=Ef(Mt.width,Mt.height,E.format,E.type);for(let ee of E.layerUpdates){let Le=Mt.data.subarray(ee*Ot/Mt.data.BYTES_PER_ELEMENT,(ee+1)*Ot/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,ee,Mt.width,Mt.height,1,Vt,Le)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,Et.depth,Vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,ne,Mt.width,Mt.height,Et.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,Et.depth,Vt,ae,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,ne,Mt.width,Mt.height,Et.depth,0,Vt,ae,Mt.data)}else{Z&&It&&e.texStorage2D(i.TEXTURE_2D,Xt,ne,Y[0].width,Y[0].height);for(let Tt=0,mt=Y.length;Tt<mt;Tt++)Mt=Y[Tt],E.format!==yi?Vt!==null?Z?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,ne,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?pt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,ae,Mt.data):e.texImage2D(i.TEXTURE_2D,Tt,ne,Mt.width,Mt.height,0,Vt,ae,Mt.data)}else if(E.isDataArrayTexture)if(Z){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,ne,Et.width,Et.height,Et.depth),pt)if(E.layerUpdates.size>0){let Tt=Ef(Et.width,Et.height,E.format,E.type);for(let mt of E.layerUpdates){let Ot=Et.data.subarray(mt*Tt/Et.data.BYTES_PER_ELEMENT,(mt+1)*Tt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,Et.width,Et.height,1,Vt,ae,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Vt,ae,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,Et.width,Et.height,Et.depth,0,Vt,ae,Et.data);else if(E.isData3DTexture)Z?(It&&e.texStorage3D(i.TEXTURE_3D,Xt,ne,Et.width,Et.height,Et.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Vt,ae,Et.data)):e.texImage3D(i.TEXTURE_3D,0,ne,Et.width,Et.height,Et.depth,0,Vt,ae,Et.data);else if(E.isFramebufferTexture){if(It)if(Z)e.texStorage2D(i.TEXTURE_2D,Xt,ne,Et.width,Et.height);else{let Tt=Et.width,mt=Et.height;for(let Ot=0;Ot<Xt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,ne,Tt,mt,0,Vt,ae,null),Tt>>=1,mt>>=1}}else if(Y.length>0){if(Z&&It){let Tt=Se(Y[0]);e.texStorage2D(i.TEXTURE_2D,Xt,ne,Tt.width,Tt.height)}for(let Tt=0,mt=Y.length;Tt<mt;Tt++)Mt=Y[Tt],Z?pt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Vt,ae,Mt):e.texImage2D(i.TEXTURE_2D,Tt,ne,Vt,ae,Mt);E.generateMipmaps=!1}else if(Z){if(It){let Tt=Se(Et);e.texStorage2D(i.TEXTURE_2D,Xt,ne,Tt.width,Tt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,ae,Et)}else e.texImage2D(i.TEXTURE_2D,0,ne,Vt,ae,Et);p(E)&&f(_t),$t.__version=dt.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function Ft(k,E,st){if(E.image.length!==6)return;let _t=Ht(k,E),bt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+st);let dt=n.get(bt);if(bt.version!==dt.__version||_t===!0){e.activeTexture(i.TEXTURE0+st);let $t=Ne.getPrimaries(Ne.workingColorSpace),zt=E.colorSpace===us?null:Ne.getPrimaries(E.colorSpace),Zt=E.colorSpace===us||$t===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,Vt=[];for(let mt=0;mt<6;mt++)!Kt&&!Et?Vt[mt]=_(E.image[mt],!0,s.maxCubemapSize):Vt[mt]=Et?E.image[mt].image:E.image[mt],Vt[mt]=_e(E,Vt[mt]);let ae=Vt[0],ne=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),Y=y(E.internalFormat,ne,Mt,E.colorSpace),Z=E.isVideoTexture!==!0,It=dt.__version===void 0||_t===!0,pt=bt.dataReady,Xt=O(E,ae);se(i.TEXTURE_CUBE_MAP,E);let Tt;if(Kt){Z&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Y,ae.width,ae.height);for(let mt=0;mt<6;mt++){Tt=Vt[mt].mipmaps;for(let Ot=0;Ot<Tt.length;Ot++){let ee=Tt[Ot];E.format!==yi?ne!==null?Z?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,0,0,ee.width,ee.height,ne,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,Y,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,0,0,ee.width,ee.height,ne,Mt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,Y,ee.width,ee.height,0,ne,Mt,ee.data)}}}else{if(Tt=E.mipmaps,Z&&It){Tt.length>0&&Xt++;let mt=Se(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Y,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Et){Z?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Vt[mt].width,Vt[mt].height,ne,Mt,Vt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,Vt[mt].width,Vt[mt].height,0,ne,Mt,Vt[mt].data);for(let Ot=0;Ot<Tt.length;Ot++){let Le=Tt[Ot].image[mt].image;Z?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,0,0,Le.width,Le.height,ne,Mt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,Y,Le.width,Le.height,0,ne,Mt,Le.data)}}else{Z?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ne,Mt,Vt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,ne,Mt,Vt[mt]);for(let Ot=0;Ot<Tt.length;Ot++){let ee=Tt[Ot];Z?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,0,0,ne,Mt,ee.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,Y,ne,Mt,ee.image[mt])}}}p(E)&&f(i.TEXTURE_CUBE_MAP),dt.__version=bt.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function Wt(k,E,st,_t,bt,dt){let $t=r.convert(st.format,st.colorSpace),zt=r.convert(st.type),Zt=y(st.internalFormat,$t,zt,st.colorSpace),Kt=n.get(E),Et=n.get(st);if(Et.__renderTarget=E,!Kt.__hasExternalTextures){let Vt=Math.max(1,E.width>>dt),ae=Math.max(1,E.height>>dt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,dt,Zt,Vt,ae,E.depth,0,$t,zt,null):e.texImage2D(bt,dt,Zt,Vt,ae,0,$t,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,bt,Et.__webglTexture,0,Jt(E)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,bt,Et.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(k,E,st){if(i.bindRenderbuffer(i.RENDERBUFFER,k),E.depthBuffer){let _t=E.depthTexture,bt=_t&&_t.isDepthTexture?_t.type:null,dt=S(E.stencilBuffer,bt),$t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=Jt(E);pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,dt,E.width,E.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,k)}else{let _t=E.textures;for(let bt=0;bt<_t.length;bt++){let dt=_t[bt],$t=r.convert(dt.format,dt.colorSpace),zt=r.convert(dt.type),Zt=y(dt.internalFormat,$t,zt,dt.colorSpace),Kt=Jt(E);st&&pe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Zt,E.width,E.height):pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Zt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Zt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=n.get(E.depthTexture);_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ht(E.depthTexture,0);let bt=_t.__webglTexture,dt=Jt(E);if(E.depthTexture.format===Qr)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0);else if(E.depthTexture.format===mo)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Ee(k){let E=n.get(k),st=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let _t=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){let bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",bt)};_t.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=_t}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");let _t=k.texture.mipmaps;_t&&_t.length>0?Qt(E.__webglFramebuffer[0],k):Qt(E.__webglFramebuffer,k)}else if(st){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=i.createRenderbuffer(),oe(E.__webglDepthbuffer[_t],k,!1);else{let bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,dt)}}else{let _t=k.texture.mipmaps;if(_t&&_t.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),oe(E.__webglDepthbuffer,k,!1);else{let bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,dt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(k,E,st){let _t=n.get(k);E!==void 0&&Wt(_t.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Ee(k)}function Me(k){let E=k.texture,st=n.get(k),_t=n.get(E);k.addEventListener("dispose",P);let bt=k.textures,dt=k.isWebGLCubeRenderTarget===!0,$t=bt.length>1;if($t||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=E.version,o.memory.textures++),dt){st.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer[zt]=[];for(let Zt=0;Zt<E.mipmaps.length;Zt++)st.__webglFramebuffer[zt][Zt]=i.createFramebuffer()}else st.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer=[];for(let zt=0;zt<E.mipmaps.length;zt++)st.__webglFramebuffer[zt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if($t)for(let zt=0,Zt=bt.length;zt<Zt;zt++){let Kt=n.get(bt[zt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&pe(k)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let zt=0;zt<bt.length;zt++){let Zt=bt[zt];st.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[zt]);let Kt=r.convert(Zt.format,Zt.colorSpace),Et=r.convert(Zt.type),Vt=y(Zt.internalFormat,Kt,Et,Zt.colorSpace,k.isXRRenderTarget===!0),ae=Jt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Vt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,st.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(st.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let zt=0;zt<6;zt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)Wt(st.__webglFramebuffer[zt][Zt],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Zt);else Wt(st.__webglFramebuffer[zt],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);p(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let zt=0,Zt=bt.length;zt<Zt;zt++){let Kt=bt[zt],Et=n.get(Kt);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),se(i.TEXTURE_2D,Kt),Wt(st.__webglFramebuffer,k,Kt,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),p(Kt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(zt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,_t.__webglTexture),se(zt,E),E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)Wt(st.__webglFramebuffer[Zt],k,E,i.COLOR_ATTACHMENT0,zt,Zt);else Wt(st.__webglFramebuffer,k,E,i.COLOR_ATTACHMENT0,zt,0);p(E)&&f(zt),e.unbindTexture()}k.depthBuffer&&Ee(k)}function $(k){let E=k.textures;for(let st=0,_t=E.length;st<_t;st++){let bt=E[st];if(p(bt)){let dt=A(k),$t=n.get(bt).__webglTexture;e.bindTexture(dt,$t),f(dt),e.unbindTexture()}}}let re=[],Re=[];function Te(k){if(k.samples>0){if(pe(k)===!1){let E=k.textures,st=k.width,_t=k.height,bt=i.COLOR_BUFFER_BIT,dt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(k),zt=E.length>1;if(zt)for(let Kt=0;Kt<E.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer);let Zt=k.texture.mipmaps;Zt&&Zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Kt=0;Kt<E.length;Kt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Kt]);let Et=n.get(E[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,st,_t,0,0,st,_t,bt,i.NEAREST),c===!0&&(re.length=0,Re.length=0,re.push(i.COLOR_ATTACHMENT0+Kt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(re.push(dt),Re.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Kt=0;Kt<E.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Kt]);let Et=n.get(E[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let E=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Jt(k){return Math.min(s.maxSamples,k.samples)}function pe(k){let E=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function te(k){let E=o.render.frame;u.get(k)!==E&&(u.set(k,E),k.update())}function _e(k,E){let st=k.colorSpace,_t=k.format,bt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||st!==ar&&st!==us&&(Ne.getTransfer(st)===ke?(_t!==yi||bt!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),E}function Se(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=q,this.setTexture2D=ht,this.setTexture2DArray=nt,this.setTexture3D=vt,this.setTextureCube=rt,this.rebindTextures=Pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=pe}function Wv(i,t){function e(n,s=us){let r,o=Ne.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hf)return i.BYTE;if(n===uf)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===Ni)return i.FLOAT;if(n===fo)return i.HALF_FLOAT;if(n===df)return i.ALPHA;if(n===pf)return i.RGB;if(n===yi)return i.RGBA;if(n===Qr)return i.DEPTH_COMPONENT;if(n===mo)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===mf)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===za||n===Da||n===Ua||n===Na)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Jl)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===jl||n===Ql||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===uh||n===fh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fa)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===dh||n===ph||n===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Di({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends as{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,g=null,m=null,x=null,_=new Of,p=e.getContextAttributes(),f=null,A=null,y=[],S=[],O=new Gt,R=null,P=new An;P.viewport=new Be;let D=new An;D.viewport=new Be;let T=[P,D],b=new wl,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let At=y[lt];return At===void 0&&(At=new no,y[lt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(lt){let At=y[lt];return At===void 0&&(At=new no,y[lt]=At),At.getGripSpace()},this.getHand=function(lt){let At=y[lt];return At===void 0&&(At=new no,y[lt]=At),At.getHandSpace()};function W(lt){let At=S.indexOf(lt.inputSource);if(At===-1)return;let Yt=y[At];Yt!==void 0&&(Yt.update(lt.inputSource,lt.frame,l||o),Yt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function et(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",ht);for(let lt=0;lt<y.length;lt++){let At=S[lt];At!==null&&(S[lt]=null,y[lt].disconnect(At))}V=null,q=null,_.reset(),t.setRenderTarget(f),m=null,g=null,d=null,s=null,A=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",et),s.addEventListener("inputsourceschange",ht),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(O),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,Ft=null,Wt=null;p.depth&&(Wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=p.stencil?mo:Qr,Ft=p.stencil?po:ks);let oe={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};d=new XRWebGLBinding(s,e),g=d.createProjectionLayer(oe),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new Hi(g.textureWidth,g.textureHeight,{format:yi,type:Ui,depthTexture:new da(g.textureWidth,g.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new Hi(m.framebufferWidth,m.framebufferHeight,{format:yi,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ht(lt){for(let At=0;At<lt.removed.length;At++){let Yt=lt.removed[At],Ft=S.indexOf(Yt);Ft>=0&&(S[Ft]=null,y[Ft].disconnect(Yt))}for(let At=0;At<lt.added.length;At++){let Yt=lt.added[At],Ft=S.indexOf(Yt);if(Ft===-1){for(let oe=0;oe<y.length;oe++)if(oe>=S.length){S.push(Yt),Ft=oe;break}else if(S[oe]===null){S[oe]=Yt,Ft=oe;break}if(Ft===-1)break}let Wt=y[Ft];Wt&&Wt.connect(Yt)}}let nt=new K,vt=new K;function rt(lt,At,Yt){nt.setFromMatrixPosition(At.matrixWorld),vt.setFromMatrixPosition(Yt.matrixWorld);let Ft=nt.distanceTo(vt),Wt=At.projectionMatrix.elements,oe=Yt.projectionMatrix.elements,Qt=Wt[14]/(Wt[10]-1),Ee=Wt[14]/(Wt[10]+1),Pe=(Wt[9]+1)/Wt[5],Me=(Wt[9]-1)/Wt[5],$=(Wt[8]-1)/Wt[0],re=(oe[8]+1)/oe[0],Re=Qt*$,Te=Qt*re,Jt=Ft/(-$+re),pe=Jt*-$;if(At.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(pe),lt.translateZ(Jt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Wt[10]===-1)lt.projectionMatrix.copy(At.projectionMatrix),lt.projectionMatrixInverse.copy(At.projectionMatrixInverse);else{let te=Qt+Jt,_e=Ee+Jt,Se=Re-pe,k=Te+(Ft-pe),E=Pe*Ee/_e*te,st=Me*Ee/_e*te;lt.projectionMatrix.makePerspective(Se,k,E,st,te,_e),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function xt(lt,At){At===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(At.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let At=lt.near,Yt=lt.far;_.texture!==null&&(_.depthNear>0&&(At=_.depthNear),_.depthFar>0&&(Yt=_.depthFar)),b.near=D.near=P.near=At,b.far=D.far=P.far=Yt,(V!==b.near||q!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),V=b.near,q=b.far),P.layers.mask=lt.layers.mask|2,D.layers.mask=lt.layers.mask|4,b.layers.mask=P.layers.mask|D.layers.mask;let Ft=lt.parent,Wt=b.cameras;xt(b,Ft);for(let oe=0;oe<Wt.length;oe++)xt(Wt[oe],Ft);Wt.length===2?rt(b,P,D):b.projectionMatrix.copy(P.projectionMatrix),Ct(lt,b,Ft)};function Ct(lt,At,Yt){Yt===null?lt.matrix.copy(At.matrixWorld):(lt.matrix.copy(Yt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(At.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(At.projectionMatrix),lt.projectionMatrixInverse.copy(At.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Kc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(g===null&&m===null))return c},this.setFoveation=function(lt){c=lt,g!==null&&(g.fixedFoveation=lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=lt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Pt=null;function se(lt,At){if(u=At.getViewerPose(l||o),x=At,u!==null){let Yt=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Ft=!1;Yt.length!==b.cameras.length&&(b.cameras.length=0,Ft=!0);for(let Qt=0;Qt<Yt.length;Qt++){let Ee=Yt[Qt],Pe=null;if(m!==null)Pe=m.getViewport(Ee);else{let $=d.getViewSubImage(g,Ee);Pe=$.viewport,Qt===0&&(t.setRenderTargetTextures(A,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(A))}let Me=T[Qt];Me===void 0&&(Me=new An,Me.layers.enable(Qt),Me.viewport=new Be,T[Qt]=Me),Me.matrix.fromArray(Ee.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ee.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Qt===0&&(b.matrix.copy(Me.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ft===!0&&b.cameras.push(Me)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Qt=d.getDepthInformation(Yt[0]);Qt&&Qt.isValid&&Qt.texture&&_.init(t,Qt,s.renderState)}}for(let Yt=0;Yt<y.length;Yt++){let Ft=S[Yt],Wt=y[Yt];Ft!==null&&Wt!==void 0&&Wt.update(Ft,At,l||o)}Pt&&Pt(lt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),x=null}let Ht=new Nm;Ht.setAnimationLoop(se),this.setAnimationLoop=function(lt){Pt=lt},this.dispose=function(){}}},_r=new zi,Yv=new We;function Zv(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Mf(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,A,y,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),g(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,A,y):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Hn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Hn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let A=t.get(f),y=A.envMap,S=A.envMapRotation;y&&(p.envMap.value=y,_r.copy(S),_r.x*=-1,_r.y*=-1,_r.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),p.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(_r)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,A,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*A,p.scale.value=y*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function g(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,A){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Hn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let A=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,y){let S=y.program;n.uniformBlockBinding(A,S)}function l(A,y){let S=s[A.id];S===void 0&&(x(A),S=u(A),s[A.id]=S,A.addEventListener("dispose",p));let O=y.program;n.updateUBOMapping(A,O);let R=t.render.frame;r[A.id]!==R&&(g(A),r[A.id]=R)}function u(A){let y=d();A.__bindingPointIndex=y;let S=i.createBuffer(),O=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let y=s[A.id],S=A.uniforms,O=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,P=S.length;R<P;R++){let D=Array.isArray(S[R])?S[R]:[S[R]];for(let T=0,b=D.length;T<b;T++){let V=D[T];if(m(V,R,T,O)===!0){let q=V.__offset,W=Array.isArray(V.value)?V.value:[V.value],et=0;for(let ht=0;ht<W.length;ht++){let nt=W[ht],vt=_(nt);typeof nt=="number"||typeof nt=="boolean"?(V.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,q+et,V.__data)):nt.isMatrix3?(V.__data[0]=nt.elements[0],V.__data[1]=nt.elements[1],V.__data[2]=nt.elements[2],V.__data[3]=0,V.__data[4]=nt.elements[3],V.__data[5]=nt.elements[4],V.__data[6]=nt.elements[5],V.__data[7]=0,V.__data[8]=nt.elements[6],V.__data[9]=nt.elements[7],V.__data[10]=nt.elements[8],V.__data[11]=0):(nt.toArray(V.__data,et),et+=vt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,y,S,O){let R=A.value,P=y+"_"+S;if(O[P]===void 0)return typeof R=="number"||typeof R=="boolean"?O[P]=R:O[P]=R.clone(),!0;{let D=O[P];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return O[P]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(A){let y=A.uniforms,S=0,O=16;for(let P=0,D=y.length;P<D;P++){let T=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,V=T.length;b<V;b++){let q=T[b],W=Array.isArray(q.value)?q.value:[q.value];for(let et=0,ht=W.length;et<ht;et++){let nt=W[et],vt=_(nt),rt=S%O,xt=rt%vt.boundary,Ct=rt+xt;S+=xt,Ct!==0&&O-Ct<vt.storage&&(S+=O-Ct),q.__data=new Float32Array(vt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=vt.storage}}}let R=S%O;return R>0&&(S+=O-R),A.__size=S,A.__cache={},this}function _(A){let y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function p(A){let y=A.target;y.removeEventListener("dispose",p);let S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var yh=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),_=new Int32Array(4),p=null,f=null,A=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,O=!1;this._outputColorSpace=Ve;let R=0,P=0,D=null,T=-1,b=null,V=new Be,q=new Be,W=null,et=new de(0),ht=0,nt=e.width,vt=e.height,rt=1,xt=null,Ct=null,Pt=new Be(0,0,nt,vt),se=new Be(0,0,nt,vt),Ht=!1,lt=new so,At=!1,Yt=!1,Ft=new We,Wt=new We,oe=new K,Qt=new Be,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Me(){return D===null?rt:1}let $=n;function re(M,F){return e.getContext(M,F)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),$===null){let F="webgl2";if($=re(F,M),$===null)throw re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Re,Te,Jt,pe,te,_e,Se,k,E,st,_t,bt,dt,$t,zt,Zt,Kt,Et,Vt,ae,ne,Mt,Y,Z;function It(){Re=new d2($),Re.init(),Mt=new Wv($,Re),Te=new o2($,Re,t,Mt),Jt=new Gv($,Re),Te.reverseDepthBuffer&&g&&Jt.buffers.depth.setReversed(!0),pe=new g2($),te=new Rv,_e=new Hv($,Re,Jt,te,Te,Mt,pe),Se=new c2(S),k=new f2(S),E=new S1($),Y=new s2($,E),st=new p2($,E,pe,Y),_t=new _2($,st,E,pe),Vt=new x2($,Te,_e),Zt=new a2(te),bt=new Cv(S,Se,k,Re,Te,Y,Zt),dt=new Zv(S,te),$t=new Pv,zt=new Fv(Re),Et=new i2(S,Se,k,Jt,_t,m,c),Kt=new kv(S,_t,Te),Z=new Jv($,pe,Te,Jt),ae=new r2($,Re,pe),ne=new m2($,Re,pe),pe.programs=bt.programs,S.capabilities=Te,S.extensions=Re,S.properties=te,S.renderLists=$t,S.shadowMap=Kt,S.state=Jt,S.info=pe}It();let pt=new Bf(S,$);this.xr=pt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(M){M!==void 0&&(rt=M,this.setSize(nt,vt,!1))},this.getSize=function(M){return M.set(nt,vt)},this.setSize=function(M,F,G=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=M,vt=F,e.width=Math.floor(M*rt),e.height=Math.floor(F*rt),G===!0&&(e.style.width=M+"px",e.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(nt*rt,vt*rt).floor()},this.setDrawingBufferSize=function(M,F,G){nt=M,vt=F,rt=G,e.width=Math.floor(M*G),e.height=Math.floor(F*G),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,F,G,J){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,F,G,J),Jt.viewport(V.copy(Pt).multiplyScalar(rt).round())},this.getScissor=function(M){return M.copy(se)},this.setScissor=function(M,F,G,J){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,F,G,J),Jt.scissor(q.copy(se).multiplyScalar(rt).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(M){Jt.setScissorTest(Ht=M)},this.setOpaqueSort=function(M){xt=M},this.setTransparentSort=function(M){Ct=M},this.getClearColor=function(M){return M.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,G=!0){let J=0;if(M){let B=!1;if(D!==null){let tt=D.texture.format;B=tt===Hl||tt===Gl||tt===Vl}if(B){let tt=D.texture.type,at=tt===Ui||tt===ks||tt===uo||tt===po||tt===Ol||tt===Bl,ct=Et.getClearColor(),gt=Et.getClearAlpha(),yt=ct.r,St=ct.g,ft=ct.b;at?(x[0]=yt,x[1]=St,x[2]=ft,x[3]=gt,$.clearBufferuiv($.COLOR,0,x)):(_[0]=yt,_[1]=St,_[2]=ft,_[3]=gt,$.clearBufferiv($.COLOR,0,_))}else J|=$.COLOR_BUFFER_BIT}F&&(J|=$.DEPTH_BUFFER_BIT),G&&(J|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Et.dispose(),$t.dispose(),zt.dispose(),te.dispose(),Se.dispose(),k.dispose(),_t.dispose(),Y.dispose(),Z.dispose(),bt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",wn),pt.removeEventListener("sessionend",ni),nn.stop()};function Xt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let M=pe.autoReset,F=Kt.enabled,G=Kt.autoUpdate,J=Kt.needsUpdate,B=Kt.type;It(),pe.autoReset=M,Kt.enabled=F,Kt.autoUpdate=G,Kt.needsUpdate=J,Kt.type=B}function mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ot(M){let F=M.target;F.removeEventListener("dispose",Ot),ee(F)}function ee(M){Le(M),te.remove(M)}function Le(M){let F=te.get(M).programs;F!==void 0&&(F.forEach(function(G){bt.releaseProgram(G)}),M.isShaderMaterial&&bt.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,G,J,B,tt){F===null&&(F=Ee);let at=B.isMesh&&B.matrixWorld.determinant()<0,ct=vs(M,F,G,J,B);Jt.setMaterial(J,at);let gt=G.index,yt=1;if(J.wireframe===!0){if(gt=st.getWireframeAttribute(G),gt===void 0)return;yt=2}let St=G.drawRange,ft=G.attributes.position,wt=St.start*yt,Lt=(St.start+St.count)*yt;tt!==null&&(wt=Math.max(wt,tt.start*yt),Lt=Math.min(Lt,(tt.start+tt.count)*yt)),gt!==null?(wt=Math.max(wt,0),Lt=Math.min(Lt,gt.count)):ft!=null&&(wt=Math.max(wt,0),Lt=Math.min(Lt,ft.count));let Nt=Lt-wt;if(Nt<0||Nt===1/0)return;Y.setup(B,J,ct,G,gt);let Ut,jt=ae;if(gt!==null&&(Ut=E.get(gt),jt=ne,jt.setIndex(Ut)),B.isMesh)J.wireframe===!0?(Jt.setLineWidth(J.wireframeLinewidth*Me()),jt.setMode($.LINES)):jt.setMode($.TRIANGLES);else if(B.isLine){let qt=J.linewidth;qt===void 0&&(qt=1),Jt.setLineWidth(qt*Me()),B.isLineSegments?jt.setMode($.LINES):B.isLineLoop?jt.setMode($.LINE_LOOP):jt.setMode($.LINE_STRIP)}else B.isPoints?jt.setMode($.POINTS):B.isSprite&&jt.setMode($.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let qt=B._multiDrawStarts,me=B._multiDrawCounts,ce=B._multiDrawCount,Ze=gt?E.get(gt).bytesPerElement:1,Ge=te.get(J).currentProgram.getUniforms();for(let je=0;je<ce;je++)Ge.setValue($,"_gl_DrawID",je),jt.render(qt[je]/Ze,me[je])}else if(B.isInstancedMesh)jt.renderInstances(wt,Nt,B.count);else if(G.isInstancedBufferGeometry){let qt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,me=Math.min(G.instanceCount,qt);jt.renderInstances(wt,Nt,me)}else jt.render(wt,Nt)};function ge(M,F,G){M.transparent===!0&&M.side===cn&&M.forceSinglePass===!1?(M.side=Hn,M.needsUpdate=!0,si(M,F,G),M.side=os,M.needsUpdate=!0,si(M,F,G),M.side=cn):si(M,F,G)}this.compile=function(M,F,G=null){G===null&&(G=M),f=zt.get(G),f.init(F),y.push(f),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),M!==G&&M.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let J=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let tt=B.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){let ct=tt[at];ge(ct,G,B),J.add(ct)}else ge(tt,G,B),J.add(tt)}),f=y.pop(),J},this.compileAsync=function(M,F,G=null){let J=this.compile(M,F,G);return new Promise(B=>{function tt(){if(J.forEach(function(at){te.get(at).currentProgram.isReady()&&J.delete(at)}),J.size===0){B(M);return}setTimeout(tt,10)}Re.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Bn=null;function yn(M){Bn&&Bn(M)}function wn(){nn.stop()}function ni(){nn.start()}let nn=new Nm;nn.setAnimationLoop(yn),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(M){Bn=M,pt.setAnimationLoop(M),M===null?nn.stop():nn.start()},pt.addEventListener("sessionstart",wn),pt.addEventListener("sessionend",ni),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(F),F=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,F,D),f=zt.get(M,y.length),f.init(F),y.push(f),Wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),lt.setFromProjectionMatrix(Wt),Yt=this.localClippingEnabled,At=Zt.init(this.clippingPlanes,Yt),p=$t.get(M,A.length),p.init(),A.push(p),pt.enabled===!0&&pt.isPresenting===!0){let tt=S.xr.getDepthSensingMesh();tt!==null&&ii(tt,F,-1/0,S.sortObjects)}ii(M,F,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(xt,Ct),Pe=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Pe&&Et.addToRenderList(p,M),this.info.render.frame++,At===!0&&Zt.beginShadows();let G=f.state.shadowsArray;Kt.render(G,M,F),At===!0&&Zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,B=p.transmissive;if(f.setupLights(),F.isArrayCamera){let tt=F.cameras;if(B.length>0)for(let at=0,ct=tt.length;at<ct;at++){let gt=tt[at];bi(J,B,M,gt)}Pe&&Et.render(M);for(let at=0,ct=tt.length;at<ct;at++){let gt=tt[at];xs(p,M,gt,gt.viewport)}}else B.length>0&&bi(J,B,M,F),Pe&&Et.render(M),xs(p,M,F);D!==null&&P===0&&(_e.updateMultisampleRenderTarget(D),_e.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(S,M,F),Y.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],At===!0&&Zt.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function ii(M,F,G,J){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||lt.intersectsSprite(M)){J&&Qt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Wt);let at=_t.update(M),ct=M.material;ct.visible&&p.push(M,at,ct,G,Qt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||lt.intersectsObject(M))){let at=_t.update(M),ct=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Qt.copy(M.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Qt.copy(at.boundingSphere.center)),Qt.applyMatrix4(M.matrixWorld).applyMatrix4(Wt)),Array.isArray(ct)){let gt=at.groups;for(let yt=0,St=gt.length;yt<St;yt++){let ft=gt[yt],wt=ct[ft.materialIndex];wt&&wt.visible&&p.push(M,at,wt,G,Qt.z,ft)}}else ct.visible&&p.push(M,at,ct,G,Qt.z,null)}}let tt=M.children;for(let at=0,ct=tt.length;at<ct;at++)ii(tt[at],F,G,J)}function xs(M,F,G,J){let B=M.opaque,tt=M.transmissive,at=M.transparent;f.setupLightsView(G),At===!0&&Zt.setGlobalState(S.clippingPlanes,G),J&&Jt.viewport(V.copy(J)),B.length>0&&wi(B,F,G),tt.length>0&&wi(tt,F,G),at.length>0&&wi(at,F,G),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function bi(M,F,G,J){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Hi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?fo:Ui,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let tt=f.state.transmissionRenderTarget[J.id],at=J.viewport||V;tt.setSize(at.z*S.transmissionResolutionScale,at.w*S.transmissionResolutionScale);let ct=S.getRenderTarget();S.setRenderTarget(tt),S.getClearColor(et),ht=S.getClearAlpha(),ht<1&&S.setClearColor(16777215,.5),S.clear(),Pe&&Et.render(G);let gt=S.toneMapping;S.toneMapping=hs;let yt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),At===!0&&Zt.setGlobalState(S.clippingPlanes,J),wi(M,G,J),_e.updateMultisampleRenderTarget(tt),_e.updateRenderTargetMipmap(tt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ft=0,wt=F.length;ft<wt;ft++){let Lt=F[ft],Nt=Lt.object,Ut=Lt.geometry,jt=Lt.material,qt=Lt.group;if(jt.side===cn&&Nt.layers.test(J.layers)){let me=jt.side;jt.side=Hn,jt.needsUpdate=!0,_s(Nt,G,J,Ut,jt,qt),jt.side=me,jt.needsUpdate=!0,St=!0}}St===!0&&(_e.updateMultisampleRenderTarget(tt),_e.updateRenderTargetMipmap(tt))}S.setRenderTarget(ct),S.setClearColor(et,ht),yt!==void 0&&(J.viewport=yt),S.toneMapping=gt}function wi(M,F,G){let J=F.isScene===!0?F.overrideMaterial:null;for(let B=0,tt=M.length;B<tt;B++){let at=M[B],ct=at.object,gt=at.geometry,yt=at.group,St=at.material;St.allowOverride===!0&&J!==null&&(St=J),ct.layers.test(G.layers)&&_s(ct,F,G,gt,St,yt)}}function _s(M,F,G,J,B,tt){M.onBeforeRender(S,F,G,J,B,tt),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(S,F,G,J,M,tt),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=Hn,B.needsUpdate=!0,S.renderBufferDirect(G,F,J,B,M,tt),B.side=os,B.needsUpdate=!0,S.renderBufferDirect(G,F,J,B,M,tt),B.side=cn):S.renderBufferDirect(G,F,J,B,M,tt),M.onAfterRender(S,F,G,J,B,tt)}function si(M,F,G){F.isScene!==!0&&(F=Ee);let J=te.get(M),B=f.state.lights,tt=f.state.shadowsArray,at=B.state.version,ct=bt.getParameters(M,B.state,tt,F,G),gt=bt.getProgramCacheKey(ct),yt=J.programs;J.environment=M.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(M.isMeshStandardMaterial?k:Se).get(M.envMap||J.environment),J.envMapRotation=J.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,yt===void 0&&(M.addEventListener("dispose",Ot),yt=new Map,J.programs=yt);let St=yt.get(gt);if(St!==void 0){if(J.currentProgram===St&&J.lightsStateVersion===at)return Bi(M,ct),St}else ct.uniforms=bt.getUniforms(M),M.onBeforeCompile(ct,S),St=bt.acquireProgram(ct,gt),yt.set(gt,St),J.uniforms=ct.uniforms;let ft=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ft.clippingPlanes=Zt.uniform),Bi(M,ct),J.needsLights=U(M),J.lightsStateVersion=at,J.needsLights&&(ft.ambientLightColor.value=B.state.ambient,ft.lightProbe.value=B.state.probe,ft.directionalLights.value=B.state.directional,ft.directionalLightShadows.value=B.state.directionalShadow,ft.spotLights.value=B.state.spot,ft.spotLightShadows.value=B.state.spotShadow,ft.rectAreaLights.value=B.state.rectArea,ft.ltc_1.value=B.state.rectAreaLTC1,ft.ltc_2.value=B.state.rectAreaLTC2,ft.pointLights.value=B.state.point,ft.pointLightShadows.value=B.state.pointShadow,ft.hemisphereLights.value=B.state.hemi,ft.directionalShadowMap.value=B.state.directionalShadowMap,ft.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ft.spotShadowMap.value=B.state.spotShadowMap,ft.spotLightMatrix.value=B.state.spotLightMatrix,ft.spotLightMap.value=B.state.spotLightMap,ft.pointShadowMap.value=B.state.pointShadowMap,ft.pointShadowMatrix.value=B.state.pointShadowMatrix),J.currentProgram=St,J.uniformsList=null,St}function Oi(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=vo.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Bi(M,F){let G=te.get(M);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function vs(M,F,G,J,B){F.isScene!==!0&&(F=Ee),_e.resetTextureUnits();let tt=F.fog,at=J.isMeshStandardMaterial?F.environment:null,ct=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ar,gt=(J.isMeshStandardMaterial?k:Se).get(J.envMap||at),yt=J.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,St=!!G.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ft=!!G.morphAttributes.position,wt=!!G.morphAttributes.normal,Lt=!!G.morphAttributes.color,Nt=hs;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Nt=S.toneMapping);let Ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,jt=Ut!==void 0?Ut.length:0,qt=te.get(J),me=f.state.lights;if(At===!0&&(Yt===!0||M!==b)){let sn=M===b&&J.id===T;Zt.setState(J,M,sn)}let ce=!1;J.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==me.state.version||qt.outputColorSpace!==ct||B.isBatchedMesh&&qt.batching===!1||!B.isBatchedMesh&&qt.batching===!0||B.isBatchedMesh&&qt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&qt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&qt.instancing===!1||!B.isInstancedMesh&&qt.instancing===!0||B.isSkinnedMesh&&qt.skinning===!1||!B.isSkinnedMesh&&qt.skinning===!0||B.isInstancedMesh&&qt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&qt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&qt.instancingMorph===!1&&B.morphTexture!==null||qt.envMap!==gt||J.fog===!0&&qt.fog!==tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Zt.numPlanes||qt.numIntersection!==Zt.numIntersection)||qt.vertexAlphas!==yt||qt.vertexTangents!==St||qt.morphTargets!==ft||qt.morphNormals!==wt||qt.morphColors!==Lt||qt.toneMapping!==Nt||qt.morphTargetsCount!==jt)&&(ce=!0):(ce=!0,qt.__version=J.version);let Ze=qt.currentProgram;ce===!0&&(Ze=si(J,F,B));let Ge=!1,je=!1,Ji=!1,ze=Ze.getUniforms(),En=qt.uniforms;if(Jt.useProgram(Ze.program)&&(Ge=!0,je=!0,Ji=!0),J.id!==T&&(T=J.id,je=!0),Ge||b!==M){Jt.buffers.depth.getReversed()?(Ft.copy(M.projectionMatrix),sm(Ft),rm(Ft),ze.setValue($,"projectionMatrix",Ft)):ze.setValue($,"projectionMatrix",M.projectionMatrix),ze.setValue($,"viewMatrix",M.matrixWorldInverse);let Ie=ze.map.cameraPosition;Ie!==void 0&&Ie.setValue($,oe.setFromMatrixPosition(M.matrixWorld)),Te.logarithmicDepthBuffer&&ze.setValue($,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ze.setValue($,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,je=!0,Ji=!0)}if(B.isSkinnedMesh){ze.setOptional($,B,"bindMatrix"),ze.setOptional($,B,"bindMatrixInverse");let sn=B.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),ze.setValue($,"boneTexture",sn.boneTexture,_e))}B.isBatchedMesh&&(ze.setOptional($,B,"batchingTexture"),ze.setValue($,"batchingTexture",B._matricesTexture,_e),ze.setOptional($,B,"batchingIdTexture"),ze.setValue($,"batchingIdTexture",B._indirectTexture,_e),ze.setOptional($,B,"batchingColorTexture"),B._colorsTexture!==null&&ze.setValue($,"batchingColorTexture",B._colorsTexture,_e));let Wn=G.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&Vt.update(B,G,Ze),(je||qt.receiveShadow!==B.receiveShadow)&&(qt.receiveShadow=B.receiveShadow,ze.setValue($,"receiveShadow",B.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(En.envMap.value=gt,En.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),je&&(ze.setValue($,"toneMappingExposure",S.toneMappingExposure),qt.needsLights&&I(En,Ji),tt&&J.fog===!0&&dt.refreshFogUniforms(En,tt),dt.refreshMaterialUniforms(En,J,rt,vt,f.state.transmissionRenderTarget[M.id]),vo.upload($,Oi(qt),En,_e)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vo.upload($,Oi(qt),En,_e),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ze.setValue($,"center",B.center),ze.setValue($,"modelViewMatrix",B.modelViewMatrix),ze.setValue($,"normalMatrix",B.normalMatrix),ze.setValue($,"modelMatrix",B.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let sn=J.uniformsGroups;for(let Ie=0,Ei=sn.length;Ie<Ei;Ie++){let $i=sn[Ie];Z.update($i,Ze),Z.bind($i,Ze)}}return Ze}function I(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function U(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,F,G){let J=te.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),te.get(M.texture).__webglTexture=F,te.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:G,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let G=te.get(M);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let H=$.createFramebuffer();this.setRenderTarget=function(M,F=0,G=0){D=M,R=F,P=G;let J=!0,B=null,tt=!1,at=!1;if(M){let gt=te.get(M);if(gt.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer($.FRAMEBUFFER,null),J=!1;else if(gt.__webglFramebuffer===void 0)_e.setupRenderTarget(M);else if(gt.__hasExternalTextures)_e.rebindTextures(M,te.get(M.texture).__webglTexture,te.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ft=M.depthTexture;if(gt.__boundDepthTexture!==ft){if(ft!==null&&te.has(ft)&&(M.width!==ft.image.width||M.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(M)}}let yt=M.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(at=!0);let St=te.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(St[F])?B=St[F][G]:B=St[F],tt=!0):M.samples>0&&_e.useMultisampledRTT(M)===!1?B=te.get(M).__webglMultisampledFramebuffer:Array.isArray(St)?B=St[G]:B=St,V.copy(M.viewport),q.copy(M.scissor),W=M.scissorTest}else V.copy(Pt).multiplyScalar(rt).floor(),q.copy(se).multiplyScalar(rt).floor(),W=Ht;if(G!==0&&(B=H),Jt.bindFramebuffer($.FRAMEBUFFER,B)&&J&&Jt.drawBuffers(M,B),Jt.viewport(V),Jt.scissor(q),Jt.setScissorTest(W),tt){let gt=te.get(M.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,G)}else if(at){let gt=te.get(M.texture),yt=F;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,gt.__webglTexture,G,yt)}else if(M!==null&&G!==0){let gt=te.get(M.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,gt.__webglTexture,G)}T=-1},this.readRenderTargetPixels=function(M,F,G,J,B,tt,at,ct=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){Jt.bindFramebuffer($.FRAMEBUFFER,gt);try{let yt=M.textures[ct],St=yt.format,ft=yt.type;if(!Te.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-J&&G>=0&&G<=M.height-B&&(M.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ct),$.readPixels(F,G,J,B,Mt.convert(St),Mt.convert(ft),tt))}finally{let yt=D!==null?te.get(D).__webglFramebuffer:null;Jt.bindFramebuffer($.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(M,F,G,J,B,tt,at,ct=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt)if(F>=0&&F<=M.width-J&&G>=0&&G<=M.height-B){Jt.bindFramebuffer($.FRAMEBUFFER,gt);let yt=M.textures[ct],St=yt.format,ft=yt.type;if(!Te.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.bufferData($.PIXEL_PACK_BUFFER,tt.byteLength,$.STREAM_READ),M.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ct),$.readPixels(F,G,J,B,Mt.convert(St),Mt.convert(ft),0);let Lt=D!==null?te.get(D).__webglFramebuffer:null;Jt.bindFramebuffer($.FRAMEBUFFER,Lt);let Nt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await im($,Nt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,tt),$.deleteBuffer(wt),$.deleteSync(Nt),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,G=0){let J=Math.pow(2,-G),B=Math.floor(M.image.width*J),tt=Math.floor(M.image.height*J),at=F!==null?F.x:0,ct=F!==null?F.y:0;_e.setTexture2D(M,0),$.copyTexSubImage2D($.TEXTURE_2D,G,0,0,at,ct,B,tt),Jt.unbindTexture()};let Q=$.createFramebuffer(),it=$.createFramebuffer();this.copyTextureToTexture=function(M,F,G=null,J=null,B=0,tt=null){tt===null&&(B!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let at,ct,gt,yt,St,ft,wt,Lt,Nt,Ut=M.isCompressedTexture?M.mipmaps[tt]:M.image;if(G!==null)at=G.max.x-G.min.x,ct=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,yt=G.min.x,St=G.min.y,ft=G.isBox3?G.min.z:0;else{let Wn=Math.pow(2,-B);at=Math.floor(Ut.width*Wn),ct=Math.floor(Ut.height*Wn),M.isDataArrayTexture?gt=Ut.depth:M.isData3DTexture?gt=Math.floor(Ut.depth*Wn):gt=1,yt=0,St=0,ft=0}J!==null?(wt=J.x,Lt=J.y,Nt=J.z):(wt=0,Lt=0,Nt=0);let jt=Mt.convert(F.format),qt=Mt.convert(F.type),me;F.isData3DTexture?(_e.setTexture3D(F,0),me=$.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(_e.setTexture2DArray(F,0),me=$.TEXTURE_2D_ARRAY):(_e.setTexture2D(F,0),me=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,F.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,F.unpackAlignment);let ce=$.getParameter($.UNPACK_ROW_LENGTH),Ze=$.getParameter($.UNPACK_IMAGE_HEIGHT),Ge=$.getParameter($.UNPACK_SKIP_PIXELS),je=$.getParameter($.UNPACK_SKIP_ROWS),Ji=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ut.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ut.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,yt),$.pixelStorei($.UNPACK_SKIP_ROWS,St),$.pixelStorei($.UNPACK_SKIP_IMAGES,ft);let ze=M.isDataArrayTexture||M.isData3DTexture,En=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let Wn=te.get(M),sn=te.get(F),Ie=te.get(Wn.__renderTarget),Ei=te.get(sn.__renderTarget);Jt.bindFramebuffer($.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let $i=0;$i<gt;$i++)ze&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(M).__webglTexture,B,ft+$i),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(F).__webglTexture,tt,Nt+$i)),$.blitFramebuffer(yt,St,at,ct,wt,Lt,at,ct,$.DEPTH_BUFFER_BIT,$.NEAREST);Jt.bindFramebuffer($.READ_FRAMEBUFFER,null),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||te.has(M)){let Wn=te.get(M),sn=te.get(F);Jt.bindFramebuffer($.READ_FRAMEBUFFER,Q),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,it);for(let Ie=0;Ie<gt;Ie++)ze?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Wn.__webglTexture,B,ft+Ie):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Wn.__webglTexture,B),En?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,sn.__webglTexture,tt,Nt+Ie):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,sn.__webglTexture,tt),B!==0?$.blitFramebuffer(yt,St,at,ct,wt,Lt,at,ct,$.COLOR_BUFFER_BIT,$.NEAREST):En?$.copyTexSubImage3D(me,tt,wt,Lt,Nt+Ie,yt,St,at,ct):$.copyTexSubImage2D(me,tt,wt,Lt,yt,St,at,ct);Jt.bindFramebuffer($.READ_FRAMEBUFFER,null),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else En?M.isDataTexture||M.isData3DTexture?$.texSubImage3D(me,tt,wt,Lt,Nt,at,ct,gt,jt,qt,Ut.data):F.isCompressedArrayTexture?$.compressedTexSubImage3D(me,tt,wt,Lt,Nt,at,ct,gt,jt,Ut.data):$.texSubImage3D(me,tt,wt,Lt,Nt,at,ct,gt,jt,qt,Ut):M.isDataTexture?$.texSubImage2D($.TEXTURE_2D,tt,wt,Lt,at,ct,jt,qt,Ut.data):M.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,tt,wt,Lt,Ut.width,Ut.height,jt,Ut.data):$.texSubImage2D($.TEXTURE_2D,tt,wt,Lt,at,ct,jt,qt,Ut);$.pixelStorei($.UNPACK_ROW_LENGTH,ce),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ze),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),$.pixelStorei($.UNPACK_SKIP_ROWS,je),$.pixelStorei($.UNPACK_SKIP_IMAGES,Ji),tt===0&&F.generateMipmaps&&$.generateMipmap(me),Jt.unbindTexture()},this.copyTextureToTexture3D=function(M,F,G=null,J=null,B=0){return cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,F,G,J,B)},this.initRenderTarget=function(M){te.get(M).__webglFramebuffer===void 0&&_e.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?_e.setTextureCube(M,0):M.isData3DTexture?_e.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?_e.setTexture2DArray(M,0):_e.setTexture2D(M,0),Jt.unbindTexture()},this.resetState=function(){R=0,P=0,D=null,Jt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var $v="#38575b",Sh="#527875",Mr="#cfb286",Vs="#e6d3ac",bh="#b77f6d",Kv="#495975";function Vf(i=!1,t=!1){let e=document.createElement("canvas"),n=i?768:512,s=i?256:512;e.width=n,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Kv:$v,r.fillRect(0,0,n,s);let o=(m,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(m,m,n-m*2,s-m*2)};for(let[m,x,_]of[[4,Vs,3],[11,Mr,5],[19,Sh,10],[28,bh,4],[33,Vs,1.8],[39,Mr,2],[49,Vs,1.2]])o(m,x,_);function a(m,x,_,p,f,A=0){r.beginPath(),r.ellipse(m,x,_,p,0,0,Math.PI*2),r.fillStyle=f,r.fill(),A&&(r.strokeStyle=Mr,r.lineWidth=A,r.stroke())}function c(m,x,_,p,f){r.save(),r.translate(m,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-p*.88,-p*.85,-p*.69,-p*1.72,0,-p*1.97),r.bezierCurveTo(p*.76,-p*1.67,p*.8,-p*.67,0,0),r.fillStyle=f,r.fill(),r.lineWidth=1.5,r.strokeStyle=Mr,r.stroke(),r.beginPath(),r.moveTo(0,-p*.4),r.quadraticCurveTo(p*.13,-p,p*.025,-p*1.65),r.strokeStyle=Vs,r.lineWidth=1,r.stroke(),r.restore()}function l(m,x,_){for(let p=0;p<8;p++)c(m,x,p*Math.PI/4,_,[Vs,Sh,bh,Sh][p%4]);for(let p=0;p<6;p++)c(m,x,p*Math.PI/3+.15,_*.63,p%2?bh:Mr);a(m,x,_*.24,_*.24,Mr,1.7),a(m,x,_*.1,_*.1,Vs)}function u(m,x,_,p=1){r.save(),r.translate(m,x),r.rotate(_),r.scale(p,p),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Mr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,Sh),c(55,4,2.4,10,bh),c(23,23,2.2,10,Vs),r.restore()}let d=(m,x,_,p,f=23)=>{r.beginPath(),r.roundRect(m,x,_,p,[f,f,f,f]),r.strokeStyle=Vs,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(i){d(88,56,n-176,s-112,42),u(136,128,-.18,1.7),u(n-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(n-239,136,Math.PI+.72,.92),l(n/2,s/2,36);for(let m of[70,n-70])for(let x of[81,s-81])l(m,x,9.5)}else{d(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let m=0;m<4;m++){let x=m*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let m of[75,437])for(let x of[75,437])l(m,x,12)}for(let m=0;m<11e3;m++){let x=Math.sin(m*51.41+4.2)*9754.012%1,_=Math.sin(m*13.8+9)*5347.58%1;r.fillStyle=m%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*n,Math.abs(_)*s,m%4*.52+.36,m%3*.65+.55)}let g=new Vn(e);return g.colorSpace=Ve,g.anisotropy=4,g}function jv(){let i=[],t=(r,o,a,c)=>i.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,d=c-o,g=Math.hypot(u,d);if(g<5e-4)return;let m=-d/g,x=u/g,_=5,p=(f,A,y)=>{let S=f*2*Math.PI/_;return[A+m*l*Math.cos(S),y+x*l*Math.cos(S),l*Math.sin(S)]};for(let f=0;f<_;f++)t(p(f,r,o),p(f+1,r,o),p(f,a,c),p(f+1,a,c))},n=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};n([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}n(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}n(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];n([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new qe;return s.setAttribute("position",new fe(i,3)),s.computeVertexNormals(),s}function Vm({box:i,block:t,cyl:e,surface:n,wood:s,stone:r,boxG:o}){let a=Vf(!0),c=Vf(),l=Vf(!1,!0),u=[c,l].map(O=>n("#eadcc4",O,.83,.03,{emissive:"#d6c6ab",emissiveMap:O,emissiveIntensity:.42})),d=n("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=n("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),m=n("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=n("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=n("#b7b7a3",r,.9),p=n("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),f=n("#9f826b",s,.86),A=jv();function y(O,R,P,D,T,b=3.35,{trim:V=!0,steps:q=!0,blush:W=!1}={}){let et=Math.hypot(P-O,D-R);if(et<2.1)return;let ht=Math.atan2(R-D,P-O),nt=Math.cos(ht),vt=Math.sin(ht),rt=(Ht,lt)=>[O+nt*Ht+vt*lt,R-vt*Ht+nt*lt],xt=(Ht,lt,At,Yt,Ft,Wt,oe)=>{let[Qt,Ee]=rt(Ht,At);i(Qt,lt,Ee,Yt,Ft,Wt,oe,ht)},Ct=Math.max(1,Math.ceil(et/2.83)),Pt=et/Ct,se=T*2;for(let Ht=0;Ht<Ct;Ht++){let lt=(Ht+.5)*Pt;xt(lt,b-.032,0,Pt-.062,.053,se-.08,u[Ht%2]),xt(Ht*Pt+.046,b-.13,0,.146,.212,se+.12,x),xt(Ht*Pt+.046,b-.237,0,.093,.037,se+.1,p);for(let At of[-1,1]){let Yt=At*(T-.094),Ft=Math.min(.59,(Pt-.35)*.27);xt(lt,b-.2,Yt,Pt-.17,.225,.07,d);for(let Wt of[-1,1])xt(lt+Wt*(Pt*.5-.176),b-.36,Yt,.103,.38,.2,m),xt(lt+Wt*(Pt*.5-.176),b-.503,Yt,.168,.085,.23,p);if(V)for(let Wt of[-1,0,1]){let[oe,Qt]=rt(lt+Wt*Ft,Yt);t(oe,b-.495,Qt,Ft*.89,.158,.52,p,ht,A)}}}for(let Ht of[-1,1]){let lt=Ht*(T+.006);xt(et/2,b-.087,lt,et-.08,.075,.103,p),xt(et/2,b-.34,lt,et-.1,.076,.112,W?g:x),V&&xt(et/2,b-.598,lt,et-.16,.053,.088,f)}}function S(O,R,P=3.38,D=!1){i(O,.133,R,.39,.244,.39,_),e(O,(P+.24)*.5,R,.124,P-.24,D?m:g),i(O,P-.16,R,.31,.167,.35,x),i(O,P-.035,R,.39,.085,.42,p)}return{segment:y,column:S}}function Gm({block:i,surface:t,stone:e,wood:n}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,p,f)=>s[x].push(..._,...p,...f),o=(x,_,p,f,A)=>{r(x,_,p,f),r(x,f,p,A)},a=Math.PI*2,c=(x,_,p)=>[Math.cos(_)*x,p,Math.sin(_)*x];function l(x,_,p=6,f=Math.PI/6){for(let A=1;A<_.length;A++)for(let y=0;y<p;y++){let S=y*a/p+f,O=(y+1)*a/p+f,[R,P]=_[A-1],[D,T]=_[A];o(x,c(P,S,R),c(T,S,D),c(P,O,R),c(T,O,D))}for(let[A,[y,S]]of _.entries())if(A===0||A===_.length-1)for(let O=0;O<p;O++){let R=c(S,O*a/p+f,y),P=c(S,(O+1)*a/p+f,y);A===0?r(x,[0,y,0],R,P):r(x,[0,y,0],P,R)}}function u(x,_,p,f,A=5){let y=p.map((V,q)=>V-_[q]),S=Math.hypot(...y);if(S<1e-4)return;for(let V=0;V<3;V++)y[V]/=S;let O=Math.abs(y[1])<.9?[0,1,0]:[1,0,0],R=(V,q)=>[V[1]*q[2]-V[2]*q[1],V[2]*q[0]-V[0]*q[2],V[0]*q[1]-V[1]*q[0]],P=R(y,O),D=Math.hypot(...P);for(let V=0;V<3;V++)P[V]/=D;let T=R(y,P),b=(V,q)=>q.map((W,et)=>W+f*(P[et]*Math.cos(V*a/A)+T[et]*Math.sin(V*a/A)));for(let V=0;V<A;V++)o(x,b(V,_),b(V+1,_),b(V,p),b(V+1,p))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let d=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=(x+1)*a/6+Math.PI/6;u("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let f=(A,y)=>{let S=c(d,_,y),O=c(d,p,y),R=S.map((P,D)=>P+(O[D]-P)*A);return R[0]*=1.006,R[2]*=1.006,R};for(let[A,y]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let S=(A+y)/2;u("metal",f(A,2.84),f(S,2.97),.009,4),u("metal",f(S,2.97),f(y,2.84),.009,4),u("metal",f(A,2.84),f(S,2.74),.009,4),u("metal",f(S,2.74),f(y,2.84),.009,4)}for(let[A,y,S]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",f(A,2.24),f(A,S),.009,4),u("metal",f(A,S),f(y,2.24),.009,4);for(let[A,y,S,O]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(S,_,A),c(O,_+.12,y),.049),u("metal",c(S-.014,_,A+.022),c(O-.017,_+.12,y+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let f=1;f<p.length;f++){let[A,y]=p[f],[S,O]=p[f-1];u("gold",c(S,_,O),c(A,_,y),f<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",n,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},m=Object.entries(s).map(([x,_])=>{let p=new qe,f=[];for(let A=0;A<_.length;A+=3)f.push(_[A]+_[A+2],_[A+1]);return p.setAttribute("position",new fe(_,3)),p.setAttribute("uv",new fe(f,2)),p.computeVertexNormals(),[p,g[x]]});return(x,_,p=0)=>{for(let[f,A]of m)i(x,p,_,.86,.86,.86,A,0,f)}}function Hm({block:i,surface:t,wood:e}){let n={frame:[],gilt:[],pane:[],thread:[]},s=(d,g,m,x,_)=>n[d].push(...g,...m,...x,...x,...m,..._),r=(d,g,m)=>[Math.cos(g)*d,m,Math.sin(g)*d],o=Math.PI*2;function a(d,g,m=6,x=Math.PI/6){for(let _=1;_<g.length;_++)for(let p=0;p<m;p++){let f=p*o/m+x,A=(p+1)*o/m+x,[y,S]=g[_-1],[O,R]=g[_];s(d,r(S,f,y),r(R,f,O),r(S,A,y),r(R,A,O))}}function c(d,g,m,x,_=5){let p=m.map((D,T)=>D-g[T]),f=Math.hypot(...p);if(f<1e-4)return;for(let D=0;D<3;D++)p[D]/=f;let A=Math.abs(p[1])<.9?[0,1,0]:[1,0,0],y=(D,T)=>[D[1]*T[2]-D[2]*T[1],D[2]*T[0]-D[0]*T[2],D[0]*T[1]-D[1]*T[0]],S=y(p,A),O=Math.hypot(...S);for(let D=0;D<3;D++)S[D]/=O;let R=y(p,S),P=(D,T)=>T.map((b,V)=>b+x*(S[V]*Math.cos(D*o/_)+R[V]*Math.sin(D*o/_)));for(let D=0;D<_;D++)s(d,P(D,g),P(D+1,g),P(D,m),P(D+1,m))}for(let d=0;d<5;d++)for(let g=0;g<8;g++){let m=g*o/8,x=(g+1)*o/8,_=p=>[d%2?0:Math.cos(p)*.018,-.028-d*.049+Math.sin(p)*.033,d%2?Math.cos(p)*.018:0];c("frame",_(m),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let d=0;d<6;d++){let g=d*o/6+Math.PI/6,m=(d+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(S,O,R=.324)=>{let P=r(R,g,O),D=r(R,m,O);return P.map((T,b)=>T+(D[b]-T)*S)};for(let[S,O]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(S+O)*.5;c("gilt",x(S,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(O,-.345),.006,4),c("gilt",x(S,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(O,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let S=1;S<_.length;S++)c("gilt",r(_[S-1][0],g,_[S-1][1]),r(_[S][0],g,_[S][1]),.015,5);let[p,f,A]=r(.423,g,-.383),y=S=>[p,S,A];c("thread",y(f),y(-1.04),.007,5),c("gilt",y(-.735),y(-.695),.015,6),c("thread",y(-.891),y(-.73),.022,6),c("gilt",y(-1.022),y(-.985),.015,6),c("thread",y(-1.283),y(-1.015),.023,8);for(let S=0;S<5;S++)c("thread",[p+Math.cos(S*o/5)*.021,-1.272,A+Math.sin(S*o/5)*.021],[p+Math.cos(S*o/5)*.024,-1.309,A+Math.sin(S*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(n).map(([d,g])=>{let m=new qe,x=[];for(let _=0;_<g.length;_+=3)x.push(g[_]+g[_+2],g[_+1]);return m.setAttribute("position",new fe(g,3)),m.setAttribute("uv",new fe(x,2)),m.computeVertexNormals(),[m,l[d]]});return(d,g,m=3.98)=>{for(let[x,_]of u)i(d,m,g,.89,.89,.89,_,0,x)}}var wh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Mi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var Wm=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Gf=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?wh(t,r,e,o):wh(r,t,o,e)},Hf=Wm.map(i=>({...i,b:Gf(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),Xm=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:wh(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Ba=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=Wm.find(r=>r.id===i);return{...s,t,id:e,label:n,run:Gf(s,t-1.94,t+1.94,3.74,23.74),landing:Gf(s,t-1.94,t+1.94,1.3,3.76)}}),Qv=wh(193.25,-426.38,501.5,-423.51),Wf={level:8.77,half:1.44,segments:Hf,corners:Xm,stairs:Ba};function fs(i,t){for(let e of Hf)if(Mi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Ba){if(Mi(n,i,t))return 8.77;if(Mi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function qm(i,t){return Mi(Qv,i,t)||Ba.slice(0,2).some(e=>Mi(e.run,i,t)||Mi(e.landing,i,t))}function Ym(i,t){for(let e of Xm)if(Mi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Hf)if(Mi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Ba)if(Mi(e,i,t)||Mi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Xf=(i,t)=>Ba.some(e=>Mi(e.run,i,t)||Mi(e.landing,i,t));var Mo=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Zm=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,ty=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Jm(i,t,e,{wall:n,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:d,rockeries:g,water:m,keypoints:x},_,p){let f=+i.split("-").at(-1),A=i.startsWith("east"),[y,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],O=f%2?"w":"e",R=f%2?"e":"w",P=O==="w"?1:-1,D=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,b=S+.4,V=R==="w"?e.x0:e.x1,q={id:i,name:t,b:e,wing:A?"east-palaces":"west-palaces",frontZ:D,backZ:T,entryX:O==="w"?e.x0:e.x1,wx:V,mid:b,theme:ty[f]};_.push(q);let W=e.x1-e.x0;o(i+":main",Mo(y-W*.255,e.z0+2.68,y+W*.255,e.z0+8.13),"ladies","s",!0),o(i+":chamber",Mo(y+P*W*.13-3.1,e.z1-5,y+P*W*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,b,e.x1,b,[{at:y,half:1.43}],2.19,.42),r(i+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",y,b,"z",1,!1);let et=[[q.entryX,D],[y,D],[y,b],[y,T],[V,T]];a(et,1.34,"residence"),a([[y,e.z0+8.14],[y,T]],1.18,"residence");let ht=y-P*W*.3,nt=b-1.44;a([[ht,e.z0+3.7],[ht,nt]],1.35,"ladies",!0),a([[ht,nt],[y,nt]],.98,"residence");let vt=Mo(y-W*.26,b+.94,y-W*.1,D-1.43),rt=Mo(y+W*.1,b+.94,y+W*.26,D-1.43);for(let se of[vt,rt])se.z1-se.z0>.55&&c(se,0);let xt=y+P*W*.3,Ct=b-2.85,Pt=Mo(xt-3.3,Ct-2.2,xt+3.3,Ct+2);if(c(Pt,0),p.plots.push({x:xt,z:Ct,kind:f===3?"bamboo":f===1?"rock":f===2||f===5?"pond":f===4?"pavilion":"peony",n:f,wing:q.wing}),f===2||f===5){let se=Mo(xt-3.04,Ct-1.84,xt+3.04,Ct+1.57);m.push({id:i+":pond",b:se})}else f===4?d.push({x:xt-2.2,z:Ct,a:xt+2.2,b:Ct,w:1.45,pavilion:!0,carved:!0}):f===1?g.push({x:xt+.7,z:Ct,r:1.32,h:1.27},{x:xt-1.43,z:Ct+.35,r:.61,h:.58}):f===0&&l.push({x:xt+1.8,z:Ct+.68,s:.68});for(let se of[-1,1]){let Ht=y+se*W*.25;p.benches.push({x:Ht,z:e.z1-2,w:1.9,d:.56}),u.push([y+se*2.35,b-1.55],[y+se*2.43,e.z0+8.8])}return x.push({id:i+":forecourt",x:y,z:D},{id:i+":back-garden",x:y,z:T}),q}function $m(i,t,e){let n=i.find(r=>Zm(r.b,t,e));if(!n)return null;let s=e<n.mid;return{id:n.id+(s?":garden":":courtyard"),zone:n.wing,label:n.name+" \xB7 "+(s?n.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Km(i,t,e){if(!t||!i.some(n=>Zm(n.b,t.x,t.z)))return null;for(let n=.25;n<12;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}var Eh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),qf=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,jm={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Qm=Object.keys(jm);function t0(i,t,{hall:e,track:n,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[d,g,m,x]=jm[i],_=t.x1-t.x0,p=t.z1-t.z0,f=(t.x0+t.x1)*.5,A=(t.z0+t.z1)*.5,y=Math.min(11,p*.21),S=Math.min(23,_*.32),O=t.z0+2.9,R=t.z1-2.9,P=f-_*.27,D=f+_*.27;e(i+":store",Eh(P-S*.5,O,P+S*.5,O+y),"service","s",!0),e(i+":work",Eh(D-S*.5,R-y,D+S*.5,R),"service","n",!0);let T=[f,t.z1-6.1],b={id:i,b:t,front:d,back:g,x:f,z:A,entry:T};l.push(b),n([[f,t.z0],[f,t.z1]],Math.min(_*.09,3.8),"service"),n([[t.x0,t.z1-Math.min(11,p*.25)],[t.x1,t.z1-Math.min(11,p*.25)]],1.49,"service");for(let[q,W]of[[P,1],[D,-1]]){let et=q+(q<f?-1:1)*S*.42,ht=W===1?O+y+3.3:t.z0+4,nt=W===1?t.z1-12:R-y-3.3;nt-ht>6.1&&(n([[et,ht],[et,nt]],1.63,"service",!0),n([[et,(ht+nt)/2],[f,(ht+nt)/2]],1.37,"service"))}let V=[[P,A+p*.095,m],[D,A-p*.095,x]];for(let[q,W,et]of V){let ht=Eh(q-3.05,W-2.02,q+3.05,W+2.02);u.push({kind:et,x:q,z:W,b:ht}),a.push([q-3.47,W+2.2],[q+3.47,W-2.23])}if(p>45)for(let q of[-1,1]){let W=f+q*_*.12,et=t.z0+p*.22;r(Eh(W-2.2,et-2.05,W+2.2,et+2.05),0),o.push({x:W,z:et,s:.73})}c.push({id:i+":service-front",x:f,z:t.z1-6.1},{id:i+":service-back",x:f,z:t.z0+6.1})}function e0(i,t,e){let n=i.find(s=>qf(s.b,t,e));return n?{id:n.id+(e<n.z?":back":":front"),label:e<n.z?n.back:n.front,zone:n.id==="east-service-small"?"east-palaces":n.id}:null}function n0(i,t,e){if(!t||!i.some(s=>qf(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let n=i.find(s=>qf(s.b,t.x,t.z));return{...t,x:n.entry[0],z:n.entry[1]}}var Th=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),i0=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],s0=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],ln={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:i0,side:s0,portals:[...i0,...s0],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Th(109,522,215,550),inner:Th(115,464,209,514),bridgeLandings:[Th(124,431,200,440.9),Th(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var r0=[229,432];var a0={x0:-338,x1:633,z0:-541,z1:638},ps=([i,t])=>[i-r0[0],t-r0[1]],Ue=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),wr=(i,t,e,n)=>Ue(i-229,t-432,e-229,n-432),hi=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,Yf=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],ey=(i,t,e,n,s)=>Ue(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var c0=[Ue(-14,-103,119,24),Ue(108,-32,255,-9),Ue(231,-144,286,-18)],Zf=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],br=[],Ha=[],Va=[],l0=[],Ws=[],bo=[],Jf=[],wo=[],Wa=[],Hs=[],Qn=[],So=[],h0=[],Xa=[],Ga=[],$f=[],Fi={},ui=[],qa=[],Kf={plots:[],benches:[]},Ah=[],jf=[],Si={ritual:[],ritualObjects:[],links:[],paving:[]};function tn(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=ey(o,a,c,l,t);Ws.push(u),s.push(u),n&&So.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&h0.push({line:i,kind:e}),s}var Ke=(i,t,e="street",n=!1)=>tn(i.map(ps),t,e,n);function ka(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Ue(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Ue(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));br.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function Sr(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return Ha.push(c),c}function jn(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((d,g)=>d.at-g.at))a?ka(c,t,l-u,t,r,o):ka(i,c,i,l-u,r,o),c=l+u;a?ka(c,t,e,t,r,o):ka(i,c,i,n,r,o)}function ds(i,t,e="residence",n="s",s=!0){let[r,o]=Yf(t),a=t.x1-t.x0,c=t.z1-t.z0;Va.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&l0.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function Gs(i,t=3){Jf.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;Hs.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Ya(i,t,e,n="sn",s="residence"){let r=wr(...e);Fi[i]=t,bo.push({id:i,b:r,style:s});let[o,a]=Yf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,O,R,P,D,T)=>n.includes(S)?(Sr(i+":"+S,t,R,P,D,T,S==="s"),tn(D==="z"?[[R,P-3],[R,P+3]]:[[R-3,P],[R+3,P]],1.37),[{at:O,half:1.43}]):[],d=i==="imperial-garden"?162:o,g=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),m=s==="ladies",x=m&&!n.includes("w")?r.z0+10.2:g,_=m&&!n.includes("e")?r.z0+10.2:g,p=()=>u("w",x,r.x0,x,"x",1),f=()=>u("e",_,r.x1,_,"x",-1);if(m&&(n+="we"),jn(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),jn(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),jn(r.x0,r.z0,r.x0,r.z1,p()),jn(r.x1,r.z0,r.x1,r.z1,f()),m)return Jm(i,t,r,{wall:ka,edge:jn,gate:Sr,hall:ds,track:tn,lawn:Gs,trees:Hs,lanterns:Qn,galleries:So,rockeries:Ga,water:wo,keypoints:ui},qa,Kf),r;if(Qm.includes(i))return t0(i,r,{hall:ds,track:tn,galleries:So,lawn:Gs,trees:Hs,lanterns:Qn,keypoints:ui},Ah,jf),r;if(Vd(i,r,{track:tn,edge:jn,gate:Sr,hall:ds,lawn:Gs,trees:Hs,rockeries:Ga,lanterns:Qn,keypoints:ui},Si)||(ui.push({id:i,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Ud(i,r,{track:tn,edge:jn,gate:Sr,hall:ds,lawn:Gs,lanterns:Qn,keypoints:ui},$f))return r;let A=Math.min(c*.57,45),y=Math.min(l*.25,16);if(ds(i+":main",Ue(o-A/2,r.z0+5,o+A/2,r.z0+5+y),s),c>28&&l>27){let S=Math.min(l*.44,30),O=Math.min(8,c*.17),R=a+1,P=n.includes("w")?4.6:3,D=n.includes("e")?4.6:3;ds(i+":west",Ue(r.x0+P,R-S/2,r.x0+P+O,R+S/2),s,"s",!1),ds(i+":east",Ue(r.x1-D-O,R-S/2,r.x1-D,R+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let O=o+S*c*.23,R=Ue(O-c*.105,r.z1-l*.32,O+c*.105,r.z1-4);Gs(R,3)}return Qn.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function ny(i,t,e=null){wo.push({id:i,b:t,span:e}),e&&(Wa.push({id:i+":bridge",b:e}),Ws.push(e))}function Ch(i,t,e,n="sn",s=!1){let r=Ya(i,t,e,n,"garden"),[o,a]=Yf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",d=u?162:o;tn([[d,r.z0],[d,r.z1]],7*.5,"garden");let m=u?o-c*.13:d+(s?-1:1)*c*.22,x=c*.142,_=l*.18,p=Ue(m-x,a-_,m+x,a+_);ny(i+":pond",p,Ue(p.x0-2,a-1.6,p.x1+2,a+1.6)),tn([[d,a],[m+Math.sign(m-d)*(x+4),a]],1.6,"garden");for(let A of[-1,1]){let y=o+A*c*.24;Gs(Ue(y-c*.16,r.z0+4,y+c*.16,a-_-2),5),Gs(Ue(y-c*.16,a+_+2,y+c*.16,r.z1-4),5),Qn.push([d+A*4.4,a-l*.32],[d+A*4.4,a+l*.32])}let f=u?d+21:d-(s?-1:1)*c*.22;return tn([[d,a],[f,a]],1.5,"garden"),So.push({x:f-3,z:a,a:f+3,b:a,w:2.25,pavilion:!0}),r}var Un=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=wr(Un-n/2,e-s/2,Un+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Ue(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:Ue(Un-229-u,d.z1,Un-229+u,d.z1+l)},{face:"n",b:Ue(Un-229-u,d.z0-l,Un-229+u,d.z0)}];Xa.push({id:i,top:d,ramps:g,h:a}),ds(i,o,"royal","s",!1),Va.at(-1).base=a,Va.at(-1).monument=!0;let m=wr(Un-n/2-14,e-s/2-15,Un+n/2+14,e+s/2+15);bo.push({id:r?"imperial-family":i,b:m,style:"plaza"}),Fi[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,ui.push({id:i,x:Un-229,z:e+s/2+4-432})}Si.links=Od(Xa,162);Si.paving.push(wr(265,478,517,819));for(let[i,t,e]of[[107,298,"west-promenade"],[216,298,"east-promenade"]])tn([[i,295],[i,124]],2.15,"ceremony",!0),ui.push({id:e,x:i,z:t});for(let[i,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Si.ritualObjects.push({x:i,z:t,r:.78,kind:"bronze"});Ya("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=br.length-4;i<br.length;i++)i>=0&&(br[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=ps([Un,t]);Sr(i,e,n,s,"z",-1,!0),jn(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),bo.push({id:i,b:wr(Un-48,t-8,Un+48,t+8),style:"plaza"}),Fi[i]=e,ui.push({id:i,x:n,z:s+3})}Ke([[Un,950],[Un,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])Qn.push(ps([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=ps([i,t]);Hs.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])Qn.push(ps([i,t]));Ke([[Un,44],[Un,9]],5.8,"axis");Ke([[280,728],[280,793]],2.45,"gallery",!0);Ke([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])Ke([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])Ke([[35,i],[714,i]],2.6,"cross");Ke([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])Ke([[i,38],[i,916]],2.25,"cross");var iy=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of iy)Ya(...i);var u0=[[[46,272],[46,309],[162,309],[286,309],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352,10],[352,-4]],[[252,-4],[226,-4],[226,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let i of u0)tn(i,1.81,"ceremony");Si.walks=u0;for(let i of Si.ritual)Si.paving.push(i.b);var f0=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let i of f0)tn(i,2.14,"service-lane");for(let i of Ah)for(let t of Ha.filter(e=>e.id.startsWith(i.id+":")&&e.axis==="x")){let e=t.x<i.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;tn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&So.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var sy=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;Ya("west-palaces-"+i,sy[i],[t,e,t+62,e+35],i%2?"w":"e","ladies")}Ke([[259,166],[259,319]],3.25,"ladies",!0);Ke([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Ke([[259,161],[242,156],[242,112]],1.65,"garden");for(let i of qa.filter(t=>t.wing==="west-palaces"))tn([[i.wx,i.backZ],[i.wx<30?-54:110,i.backZ]],1.32,"residence");var ry=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;Ya("east-palaces-"+i,ry[i],[t,e,t+40,e+30],i%2?"w":"e","ladies")}Ke([[521,163],[521,339]],3.4,"east");Ke([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Ke([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let i of qa.filter(t=>t.wing==="east-palaces"))tn([[i.wx,i.backZ],[i.wx<292?234:347,i.backZ]],1.32,"residence");Ke([[521,338],[521,357],[475,357]],2.1,"cross",!0);Ke([[516,171],[516,265]],1.25,"ladies",!0);Ke([[526,273],[526,335]],1.25,"ladies",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])Qn.push(ps([t,i]));Ch("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=ps([i,t]);Ga.push({x:s,z:r,r:e,h:n})}Ke([[331,61],[331,75],[302,75]],1.5,"garden");Ch("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);Ch("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");Ch("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Ke([[391,143],[391,169]],2.75,"garden");Ke([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Ke([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Cn=(i,t,e=1.8)=>{let n=Ha.find(r=>r.id===i);if(!n)throw Error(i);let s=[[n.x,n.z],...t.map(ps)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(i+" nonorthogonal");tn(s,e,"residential")};Cn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Cn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Cn("queen-mother:w",[[39,433],[39,454],[100,454]]);Cn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Cn("north-east-princes:e",[[607,124],[607,154]]);Cn("qianlong-garden:n",[[665,146],[607,146]]);Cn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Cn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Cn("retirement:s",[[664.5,449],[607,449]]);Cn("retirement:e",[[716,418],[716,611]]);Cn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Cn("princes:e",[[716,554]]);Cn("princes:s",[[653,615],[716,615]]);Cn("queen-mother:e",[[169,433],[169,522],[152,522]]);Cn("cining-garden:e",[[100,522]]);Cn("qianlong-garden:w",[[665,234]]);Cn("qianlong-garden:e",[[665,234]]);Ke([[581,417],[607,417],[607,475]],2.25,"cross",!0);var oy=wr(42,875,711,892);wo.push({id:"bridges",b:oy});for(let i of[362,376.5,391,405.5,420]){let t=i===391?3.72:2.8,e=wr(i-t,872,i+t,895);Wa.push({id:"golden-water-"+i,b:e,axis:"z"}),Ws.push(e)}Ke([[31,870],[721,870]],2.6,"riverbank");Ke([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=ps([t,e]),o=Sr(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,i==="south-gate"&&Object.assign(o,ln.fronts[1],{monument:"umen"}),ui.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}jn(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);jn(-222,521,ln.base.x0,521,[],8.7,4.2);jn(ln.base.x1,521,517,521,[],8.7,4.2);function d0(...i){let t=br.length;jn(...i);for(let e of br.slice(t))e.umen=!0}d0(ln.base.x0,521,ln.base.x1,521,ln.fronts.map(i=>({at:i.x,half:1.43})),8.77,ln.base.d);for(let i of ln.side)d0(i.x,ln.wing.z0,i.x,ln.wing.z1,[{at:i.z,half:1.43}],8.77,ln.wing.d);for(let i of[...ln.fronts.filter(t=>t.id!=="south-gate"),...ln.side]){let t=Sr(i.id,i.label,i.x,i.z,i.axis,i.axis==="x"?i.x<162?-1:1:-1,!0);t.monument="umen",ui.push({id:i.id,x:i.x,z:i.axis==="z"?i.z-8:i.z})}Ws.push(ln.apron,ln.inner,...ln.bridgeLandings);for(let i of ln.bridgeXs){tn([[i,429],[i,443]],1.35,"ceremonial"),tn([[i,460],[i,475]],1.35,"ceremonial");for(let t of[-1,1])Qn.push([i+t*3.14,439.3],[i+t*3.14,463.6])}bo.push({id:"umen-court",b:ln.inner,style:"plaza"},{id:"umen-approach",b:ln.apron,style:"plaza"});Fi["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Fi["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";jn(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);jn(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ds("wall-tower",Ue(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])wo.push({id:"moat",b:Ue(i,t,e,n)});var ay=Ue(-305,-508,600,605),p0=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];tn(p0,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Ue(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ue(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ue(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ue(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Wa.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),Ws.push(r),tn([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Ue(n-10,s-5,n+10,s+5):Ue(n-5,s-10,n+5,s+10);Ws.push(a);for(let c of[-1,1]){let l=c*4.4;Qn.push(o==="z"?[n+l,s-2]:[n-2,s+l]),Qn.push(o==="z"?[n+l,s+2]:[n+2,s+l])}ui.push({id:"embankment-"+i,x:n,z:s})}var m0=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of m0){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,d=t===n?t<0?-5:5:0;Hs.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Gs(Ue(i,t,e,n),5);for(let i of Zf)tn(i.line,1.34,i.id.startsWith("waiting")?"ladies":"original",!0);Fi.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Fi["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of Wf.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);ui.push({id:s,x:o,z:a}),tn([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),Qn.push(r(-3.52,26.5),r(3.52,26.5))}Fi.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Fi["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var g0=br.filter(i=>!i.remove),o0=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,cy=Zf.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Ue(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ue(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),ly=g0.map(i=>i.area).concat(Va.map(i=>i.b),Si.ritualObjects.map(({x:i,z:t,r:e})=>Ue(i-e,t-e,i+e,t+e)),jf.map(i=>i.b),Kf.benches.map(({x:i,z:t,w:e,d:n})=>Ue(i-e/2,t-n/2,i+e/2,t+n/2)),Ga.map(({x:i,z:t,r:e})=>Ue(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function Rh(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var hy=Rh(ly),uy=Rh(Ws),fy=Rh(bo.map(i=>({...i.b,zone:i}))),dy=Rh(Hs.map(i=>({...Ue(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),x0=ay;function Ih(i,t,e=!1,n){let s=n!==!1&&Ym(i,t);if(s)return e?!0:s;if(!hi(x0,i,t)||hy(i,t).some(x=>hi(x,i,t,.14)))return null;for(let x of Xa){let _=x.top;if(!hi(_,i,t,.23))continue;if((i<_.x0+.37||i>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(f=>hi(f.b,i,t,.51)))return null}let r=kd(Si.links,i,t);if(r===!1)return null;if(r)return e?!0:r;let o=cy.some(x=>hi(x,i,t));if(!o&&c0.some(x=>hi(x,i,t))||dy(i,t).some(({t:x})=>Math.hypot(x.x-i,x.z-t)<.38))return null;let a=Wa.find(x=>hi(x.b,i,t));if(!a&&wo.some(x=>hi(x.b,i,t,.22)))return null;if(e)return!0;let c=fy(i,t).find(x=>hi(x,i,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":o0(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Nd($f,i,t)||$m(qa,i,t)||e0(Ah,i,t)||Gd(Si.ritual,i,t);if(l)return{...l,surface:Jf.some(x=>hi(x,i,t))?"grass":"stone"};let u=Ha.find(x=>Math.hypot(x.x-i,x.z-t)<8),d=Math.min(i+222,517-i,t+425,521-t)<16,g=i<-222||i>517||t<-425||t>521,m=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(i-162)<58?"south-gate":d?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:m,zone:m.startsWith("umen-")?"south-gate":o0(m==="east-avenue"?"east-palaces":m),label:Fi[m]??u?.label??(m==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:uy(i,t).some(x=>hi(x,i,t))||c?.style==="plaza"?"stone":"grass"}}function _0(i,t,e){let n=e===!1?null:fs(i,t);if(n!==null)return n;let s=Bd(Si.links,i,t);if(s!==null)return s;for(let r of Xa){if(hi(r.top,i,t))return r.h;for(let o of r.ramps)if(hi(o.b,i,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var ye={umen:ln,patrol:Wf,formal:Si,residential:$f,ladies:qa,ladiesDecor:Kf,service:Ah,serviceProps:jf,serviceLanes:f0,terraces:Xa,rockeries:Ga,reserves:c0,thresholds:Zf,playable:x0,borderWater:m0,outerWalk:p0,paths:Ws,courts:bo,lawns:Jf,water:wo,bridges:Wa,walls:g0,gates:Ha,halls:Va,doors:l0,trees:Hs,lanterns:Qn,galleries:So,branches:h0,keypoints:ui,labels:Fi};function Za(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,g=null;for(let m=1;m<=s.length;m++){let x=(s[m-1]+s[m])/2,_=m<s.length&&i.some(p=>a(x,d,p))&&!t.some(p=>a(x,d,p));_&&g===null&&(g=s[m-1]),!_&&g!==null&&(o.push({x0:g,x1:s[m-1],z0:l,z1:u}),g=null)}}return o}function v0(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:g,door:m,streetLamp:x,galleryLamp:_,ladiesStyle:p,guardModel:f,red:A,plinth:y,pavingMat:S,scene:O,addGardenPondLife:R,fullTrees:P,rockShape:D}=i,T=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),b=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),V=S,q=r("#aa9f89",o,.89),W=r("#d0c3a6",o,.86),et=r("#874e42",o,.96),ht=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),nt=r("#bb674a",a,.76),vt=r("#534731",o,.86),rt=r("#8e7042",a,.72),xt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Ct=r("#8f7045",o,.84),Pt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),se=r("#2d2424",a,.96),Ht=r("#674d3d",a,.92),lt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),At=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Yt=r("#4d4438",a,1),Ft=["#455c45","#54684c","#69765a","#747851"].map(I=>r(I,null,1)),Wt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),oe=(I,U,H,Q)=>{let it=[],M=[];for(let F of Za(I,U)){let G=it.length/3;it.push(F.x0,H,F.z0,F.x0,H,F.z1,F.x1,H,F.z0,F.x1,H,F.z1),M.push(G,G+1,G+2,G+1,G+3,G+2)}it.length&&s(it,M,Q)},Qt=ye.water.map(I=>I.b),Ee=ye.paths.concat(ye.courts.filter(I=>I.style!=="garden").map(I=>I.b)),Pe=[...ye.reserves,...Qt,...ye.lawns],Me=Za(Ee,[...Pe,...ye.formal.paving]),$=r("#696b6c",V.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});oe(Me,[],-.008,V),oe(ye.formal.paving,Pe,-.009,$),oe(ye.thresholds.flatMap(I=>I.line.slice(1).map(([U,H],Q)=>{let[it,M]=I.line[Q];return{x0:Math.min(U,it)-(U===it?1.31:0),x1:Math.max(U,it)+(U===it?1.31:0),z0:Math.min(H,M)-(H===M?1.31:0),z1:Math.max(H,M)+(H===M?1.31:0)}})),[],.001,V),oe(ye.lawns,ye.reserves,-.017,b),oe([a0],[...ye.reserves,...Qt],-.057,T);let re=(I,U,H,Q,it,M,F,G)=>{let J=Math.hypot(H-I,Q-U);J>.005&&t((I+H)/2,F+it/2,(U+Q)/2,J,it,M,G,Math.atan2(U-Q,H-I))};function Re(I){let U=I.h>5,H=I.h,Q=I.d;if(re(I.x,I.z,I.a,I.b,H-.5,Q,.02,et),re(I.x,I.z,I.a,I.b,U?1.16:.65,Q+.18,.02,q),re(I.x,I.z,I.a,I.b,.13,Q+.26,H-.61,Ht),re(I.x,I.z,I.a,I.b,U?.38:.19,Q+.49,H-.45,vt),U){let it=Math.max(1,Math.ceil(Math.hypot(I.a-I.x,I.b-I.z)/18));for(let M=0;M<it;M++){let F=(M+.52)/it,G=I.x+(I.a-I.x)*F,J=I.z+(I.b-I.z)*F;t(G,H-.16,J,.94,.33,.94,et)}}}for(let I of ye.walls)I.umen||Re(I);let Te=ye.reserves,Jt=[...new Set(Te.flatMap(I=>[I.x0,I.x1]))].sort((I,U)=>I-U),pe=[...new Set(Te.flatMap(I=>[I.z0,I.z1]))].sort((I,U)=>I-U),te=(I,U)=>Te.some(H=>I>H.x0&&I<H.x1&&U>H.z0&&U<H.z1);function _e(I,U,H,Q){let it=[];for(let{line:F}of ye.thresholds)for(let G=1;G<F.length;G++){let[J,B]=F[G-1],[tt,at]=F[G];Q&&J===tt&&Math.min(B,at)<=I&&Math.max(B,at)>=I&&it.push(J),!Q&&B===at&&Math.min(J,tt)<=I&&Math.max(J,tt)>=I&&it.push(B)}let M=U;for(let F of it.filter(G=>G>U-1.6&&G<H+1.6).sort((G,J)=>G-J)){let G=Math.min(H,F-1.72);G>M&&(Q?re(M,I,G,I,2.4,.51,0,et):re(I,M,I,G,2.4,.51,0,et)),M=Math.max(M,F+1.72)}H>M&&(Q?(re(M,I,H,I,2.4,.51,0,et),re(M,I,H,I,.17,.73,2.42,vt)):(re(I,M,I,H,2.4,.51,0,et),re(I,M,I,H,.17,.73,2.42,vt)))}for(let I of Jt)for(let U=1;U<pe.length;U++){let H=pe[U-1],Q=pe[U],it=(H+Q)/2;te(I-.01,it)!==te(I+.01,it)&&_e(I,H,Q,!1)}for(let I of pe)for(let U=1;U<Jt.length;U++){let H=Jt[U-1],Q=Jt[U],it=(H+Q)/2;te(it,I-.01)!==te(it,I+.01)&&_e(I,H,Q,!0)}function Se(I,U,H,Q,it,M,F,G=0,J=!1){let B=Q*.5;for(let tt of[-1,1]){let at=B+.67,ct=B*.44,gt=(me,ce)=>[I+Math.sin(G)*tt*me,ce,U+Math.cos(G)*tt*me],[yt,St,ft]=gt((at+ct)/2,it+M*.26),[wt,Lt,Nt]=gt(ct/2,it+M*.76);e(yt,St,ft,H+1.6,.24,Math.hypot(at-ct,M*.52)+.08,F,G,u,tt*Math.atan2(M*.52,at-ct)),e(wt,Lt,Nt,H+.98,.24,Math.hypot(ct,M*.48)+.09,F,G,u,tt*Math.atan2(M*.48,ct));let[Ut,jt,qt]=gt(at-.03,it+.045);if(t(Ut,jt,qt,H+1.63,.18,.17,rt,G),J){let me=Math.max(8,Math.min(96,Math.ceil(H/1.05)));for(let ce=0;ce<me;ce++){let Ze=(ce+.5-me/2)*(H+.7)/me,Ge=Math.cos(G)*Ze,je=-Math.sin(G)*Ze;e(yt+Ge,St+.13,ft+je,.055,.04,Math.hypot(at-ct,M*.52),Ct,G,u,tt*Math.atan2(M*.52,at-ct)),e(wt+Ge,it+M*.76+.13,Nt+je,.055,.04,Math.hypot(ct,M*.48),Ct,G,u,tt*Math.atan2(M*.48,ct))}}for(let me of[-1,1]){let ce=Ut+me*(H+.98)*.5*Math.cos(G),Ze=qt-me*(H+.98)*.5*Math.sin(G);e(ce,it+.225,Ze,.52,.22,.33,rt,G,u,0,.24*me)}}t(I,it+M+.12,U,H+1.12,.24,.25,rt,G)}function k(I,U,H,Q,it){re(I,U,H,Q,.16,.28,it+.71,W),re(I,U,H,Q,.14,.27,it+.1,q);let M=Math.max(1,Math.ceil(Math.hypot(H-I,Q-U)/3.2));for(let F=0;F<=M;F++){let G=F/M,J=I+(H-I)*G,B=U+(Q-U)*G;t(J,it+.43,B,.21,.84,.21,W),t(J,it+.88,B,.28,.14,.28,q)}}for(let I of ye.terraces){let{top:U,h:H,ramps:Q}=I,it=(U.x0+U.x1)/2,M=(U.z0+U.z1)/2,F=U.x1-U.x0,G=U.z1-U.z0,J=I.id.startsWith("outer");for(let B=0;B<3;B++){let tt=(2-B)*(J?1.18:.32),at=(B+.5)*H/3;if(t(it,at,M,F+tt,H/3-.016,G+tt,J||B===1?W:q),J)for(let ct of[-1,1]){let gt=M+ct*(G+tt)*.5,yt=it+ct*(F+tt)*.5;re(it-(F+tt)*.5,gt,it+(F+tt)*.5,gt,.112,.24,at+H/6-.09,q),re(yt,M-(G+tt)*.5,yt,M+(G+tt)*.5,.112,.24,at+H/6-.09,q);for(let St=0;St<Math.floor(F/4.2);St++){let ft=it-F*.47+(St+.5)*4.2;t(ft,at-.08,gt+ct*.021,3.54,.43,.06,W),t(ft,at-.3,gt+ct*.04,3.68,.041,.086,q)}}}oe([U],[],H+.012,V);for(let B of[U.x0+.14,U.x1-.14])k(B,U.z0+.12,B,U.z1-.12,H);for(let{face:B,b:tt}of Q){let at=B==="s"?U.z1-.13:U.z0+.13;k(U.x0+.13,at,tt.x0-.15,at,H),k(tt.x1+.15,at,U.x1-.13,at,H);let ct=tt.z1-tt.z0,gt=Math.ceil(H/.155);for(let St=0;St<gt;St++){let ft=(St+.5)/gt,wt=(St+1)*H/gt,Lt=B==="s"?tt.z1-ft*ct:tt.z0+ft*ct;t(it,wt/2,Lt,tt.x1-tt.x0,wt,ct/gt-.014,W)}for(let St of[tt.x0+.09,tt.x1-.09]){let ft=(B==="s"?1:-1)*Math.atan2(H,ct);e(St,H/2+.63,(tt.z0+tt.z1)/2,.23,.17,Math.hypot(H,ct),W,0,u,ft);for(let wt=0;wt<5;wt++){let Lt=wt/5,Nt=B==="s"?tt.z1-Lt*ct:tt.z0+Lt*ct;t(St,Lt*H+.29,Nt,.21,.6,.21,q)}}let yt=B==="s"?tt.z1+1.5:tt.z0-1.5;f([it,yt,B==="s"?0:Math.PI,1],-1),f([it,yt,B==="s"?0:Math.PI,1],1)}for(let{face:B,b:tt}of I.joins||[]){let at=B==="s"?U.z1-.13:U.z0+.13;k(U.x0+.13,at,tt.x0-.15,at,H),k(tt.x1+.15,at,U.x1-.13,at,H)}}for(let{b:I,h0:U,h1:H}of ye.formal.links){let Q=I.x1-I.x0,it=(I.x0+I.x1)*.5,M=Math.max(1,Math.ceil(Math.abs(H-U)/.145)),F=(I.z1-I.z0)/M;for(let G=0;G<M;G++){let J=U+(H-U)*(G+.5)/M,B=I.z0+(G+.5)*F;t(it,J*.5-.028,B,Q,J+.008,F-.003,W),oe([{x0:I.x0+.09,x1:I.x1-.09,z0:B-F*.5+.002,z1:B+F*.5-.002}],[],J+.012,V)}for(let G of[I.x0+.12,I.x1-.12]){let J=H-U,B=I.z1-I.z0,tt=-Math.atan2(J,B);e(G,(U+H)*.5+.81,(I.z0+I.z1)*.5,.24,.135,Math.hypot(B,J),W,0,u,tt);let at=Math.ceil(B/2.5);for(let ct=0;ct<=at;ct++){let gt=ct/at,yt=I.z0+gt*B,St=U+gt*J;t(G,St+.412,yt,.24,.808,.24,W),t(G,St+.9,yt,.3,.13,.3,q)}}}let{level:E,segments:st,stairs:_t,corners:bt}=ye.patrol,dt=r("#a78369",o,.91),$t=r("#b7a08a",o,.82),zt=(I,U,H,Q,it,M=.31)=>re(I,U,H,Q,.128,M,it,$t),Zt=(I,U,H)=>I.axis==="x"?[U,I.wall+I.inward*H]:[I.wall+I.inward*H,U],Kt=(I,U,H,Q)=>t((I.x0+I.x1)*.5,U,(I.z0+I.z1)*.5,I.x1-I.x0,H,I.z1-I.z0,Q),Et=(I,U,H,Q,it=!1)=>{if(H-U<.08)return;let M=Zt(I,U,Q),F=Zt(I,H,Q);re(...M,...F,it?.68:.76,it?.44:.35,E,et),zt(...M,...F,E+(it?.68:.76),it?.57:.43)};for(let I of st){let{lo:U,hi:H,b:Q}=I;Kt(Q,E-.12,.237,dt),Et(I,U-1.58,H+1.58,-1.55,!0);for(let M=U+1.8;M<H-.6;M+=3.05){let[F,G]=Zt(I,M,-1.55),J=I.axis==="x";t(F,E+.91,G,J?1.26:.51,.46,J?.51:1.26,et),t(F,E+1.16,G,J?1.35:.6,.105,J?.6:1.35,$t)}let it=U+1.56;for(let M of _t.filter(F=>F.wall===I.wall&&F.axis===I.axis).sort((F,G)=>F.t-G.t))Et(I,it,M.t-2.13,1.55),it=M.t+2.13;Et(I,it,H-1.56,1.55);for(let M=U+11;M<H-6;M+=29){let[F,G]=Zt(I,M,1.53);x(F,G,E)}}oe(st.map(I=>I.b),[],E+.012,V);for(let I of _t){let{t:U,axis:H,inward:Q,run:it,landing:M}=I,F=(ft,wt)=>Zt(I,U+ft,wt),G=H==="x";Kt(M,E/2-.022,E,et),oe([M],[...st.map(ft=>ft.b)],E+.012,V);let J=58,B=20/J,tt=E/J;for(let ft=0;ft<J;ft++){let wt=tt*(ft+1),Lt=23.74-(ft+.5)*B,[Nt,Ut]=F(0,Lt),[jt,qt]=F(0,Lt+B*.4);t(Nt,wt*.5-.041,Ut,G?4.25:B-.004,wt+.08,G?B-.004:4.25,dt),t(jt,wt-.022,qt,G?4.255:.059,.059,G?.059:4.255,$t)}for(let ft of[-2.08,2.08]){let[wt,Lt]=F(ft,13.74),Nt=Math.atan2(E,20)*Q,Ut=G?0:Math.PI/2;e(wt,E*.5+.39,Lt,.39,.73,Math.hypot(20,E)+.12,et,Ut,u,Nt),e(wt,E*.5+.78,Lt,.5,.13,Math.hypot(20,E)+.12,$t,Ut,u,Nt);let jt=F(ft,1.31),qt=F(ft,3.75);re(...jt,...qt,.76,.37,E,et),zt(...jt,...qt,E+.76,.47);for(let[me,ce]of[[23.78,0],[3.74,E]]){let[Ze,Ge]=F(ft,me);t(Ze,ce+.54,Ge,.6,1.07,.59,W),t(Ze,ce+1.102,Ge,.7,.136,.69,$t)}}let[at,ct]=F(0,25.25),gt=G?Q>0?0:Math.PI:Q>0?Math.PI/2:-Math.PI/2;f([at,ct,gt,1],-1),f([at,ct,gt,1],1);let[yt,St]=F(0,27.5);oe([{x0:yt-(G?5:3.75),z0:St-(G?3.75:5),x1:yt+(G?5:3.75),z1:St+(G?3.75:5)}],[],.018,V)}for(let{x:I,z:U}of bt){for(let H of[-2.11,2.11])for(let Q of[-2.11,2.11])t(I+H,E+.22,U+Q,.66,.42,.66,W),n(I+H,E+1.85,U+Q,.21,3.37,nt);t(I,E+3.46,U,5.25,.25,5.25,rt),Se(I,U,5.98,5.52,E+3.65,1.33,Pt,0,!0),Se(I,U,4,3.76,E+4.9,1.21,Pt,Math.PI/2)}for(let I of ye.halls){let{x:U,z:H,w:Q,d:it,kind:M}=I,F=M==="royal",G=M==="tower",J=M==="ladies",B=I.base||0,tt=B+(F?1.05:G?3.5:J?.43:.32);if(G){t(U,3.36,H,Q,6.73,it,et),t(U,.45,H,Q+.32,.91,it+.32,q);continue}let at=I.id==="outer-middle",ct=I.id==="outer-north",gt=I.id==="outer-south",yt=at?5.8:ct?7.4:I.monument?9.8:F?5.1:G?5:3.34;t(U,(tt+B)*.5-.04,H,Q+1.56,tt-B,it+1.55,q),t(U,tt+yt*.5,H,Q-.95,yt,it-.95,ht);let St=Math.min(15,Math.max(3,Math.floor(Q/(I.monument?8:F?5.5:3.5)))|1);for(let ft of[-1,1]){let wt=H+ft*it*.497,Lt=(Q-.8)/St;for(let Nt=0;Nt<=St;Nt++){let Ut=U+(Nt-St*.5)*Lt;if(n(Ut,tt+yt*.49,wt,F?.25:.14,yt,nt),t(Ut,tt+.16,wt,.52,.31,.52,W),Nt===St)continue;let jt=Ut+Lt*.5;t(jt,tt+yt*.56,wt-ft*.1,Lt-.47,yt*.59,.16,Ht);for(let qt of[-.25,.25])t(jt+Lt*qt,tt+yt*.56,wt-ft*.194,.057,yt*.56,.045,nt);(I.monument||J)&&Nt%2===0&&(t(jt,tt+yt*.2,wt-ft*.055,Lt-.28,.1,.08,W),t(jt,tt+yt*.86,wt-ft*.035,Lt-.24,.23,.24,rt));for(let qt of[.28,.58,.82])t(jt,tt+yt*qt,wt-ft*.205,Lt-.39,.064,.045,nt)}t(U,tt+yt-.09,wt,Q+.42,.23,.27,rt)}if(I.monument)for(let ft of[-1,1]){let wt=H+ft*(it*.5+.15),Lt=tt+yt-.52;t(U,Lt,wt,Q+.3,.39,.45,lt),t(U,Lt+.22,wt,Q+.36,.088,.47,rt);for(let Nt=0;Nt<St;Nt++){let Ut=U+(Nt-(St-1)*.5)*Q/St;t(Ut,Lt-.24,wt,.52,.33,.62,rt);for(let jt of[-.26,0,.26])t(Ut+jt,Lt+.03,wt+.31*ft,.075,.22,.11,lt);Nt%2===0&&(gt||ct||at?_(Ut,wt+ft*.38,Lt-.36):(n(Ut,Lt-.87,wt+ft*.29,.14,.56,rt),t(Ut,Lt-1.11,wt+ft*.29,.4,.48,.39,At)))}}if(at){let ft=tt+yt+.14,wt=[],Lt=[],Nt=[],Ut=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let jt=1;jt<Ut.length;jt++)for(let qt of[0,1])for(let me of[-1,1]){let ce=Ut[jt-1],Ze=Ut[jt],Ge=wt.length/3,je=(ze,En)=>[U+Q*.5*ze[1]*(qt?me:En),ft+ze[0],H+it*.5*ze[1]*(qt?En:me)];for(let ze of[je(ce,-1),je(ce,1),je(Ze,-1),je(Ze,1)])wt.push(...ze),Nt.push(ze[0]*.15,ze[2]*.15);let Ji=qt?me===1:me===-1;Lt.push(...Ji?[Ge,Ge+2,Ge+1,Ge+1,Ge+2,Ge+3]:[Ge,Ge+1,Ge+2,Ge+1,Ge+3,Ge+2])}s(wt,Lt,Pt,Nt);for(let jt of[-1,1])t(U,ft-.03,H+jt*it*.527,Q*1.065,.16,.28,rt),t(U+jt*Q*.527,ft-.03,H,.28,.16,it*1.065,rt);n(U,ft+4.22,H,.27,.39,rt),n(U,ft+4.49,H,.13,.2,Pt)}else if(Se(U,H,Q,it,tt+yt+.12,ct?3.48:I.monument?4.4:F?2.45:1.55,F||G?Pt:J?lt:vt,0,!!I.monument||J),F||G){let ft=tt+yt+(ct?3.61:I.monument?4.78:F?1.87:1.27);I.monument&&t(U,ft-.92,H,Q*.78,1.85,it*.68,ht),Se(U,H,Q*.82,it*(I.monument?.72:.62),ft,ct?2.57:F?3.25:1.64,Pt,0,!!I.monument)}if(F)for(let ft=0;ft<4;ft++)t(U,B+.105+ft*.198,H+it/2+1.4-ft*.26,Math.min(Q*.31,23),.24+ft*.15,.36,W)}for(let I of ye.galleries){let{x:U,z:H,a:Q,b:it,w:M,pavilion:F,carved:G}=I,J=Math.hypot(Q-U,it-H);if(J<2.2)continue;let B=Math.atan2(H-it,Q-U),tt=(Q+U)/2,at=(it+H)/2;Se(tt,at,J,F?5.3:M*2+.15,3.54,F?1.14:.68,G?lt:vt,B),t(tt,3.43,at,J+.04,.16,M*2+.37,xt,B),G&&p.segment(U,H,Q,it,M,3.35,{blush:U%2>1});for(let gt of[-1,1]){let yt=(M+.11)*gt;t(tt+Math.sin(B)*yt,3.31,at+Math.cos(B)*yt,J+.23,.17,.22,nt,B)}let ct=Math.max(1,Math.ceil(J/(F?2.8:5.7)));for(let gt=0;gt<=ct;gt++){let yt=(gt+.07)/(ct+.14),St=U+(Q-U)*yt,ft=H+(it-H)*yt;if(G||t(St,3.32,ft,.17,.21,M*2+.38,rt,B),gt%2===0&&gt!==ct){let wt=1.77/J;_(St+(Q-U)*wt,ft+(it-H)*wt,3.35)}for(let wt of[-1,1]){let Lt=(M+.11)*wt,Nt=U+(Q-U)*yt+Math.sin(B)*Lt,Ut=H+(it-H)*yt+Math.cos(B)*Lt;G?p.column(Nt,Ut,3.39,H<-175):(n(Nt,1.73,Ut,.112,3.4,nt),t(Nt,.15,Ut,.32,.28,.32,q))}}}let Vt=ye.umen,ae=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),ne=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Mt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Y=r("#c59756",a,.69);for(let I of ye.walls.filter(U=>U.umen))re(I.x,I.z,I.a,I.b,8.52,I.d,0,ae),re(I.x,I.z,I.a,I.b,.64,I.d+.3,-.025,q),re(I.x,I.z,I.a,I.b,.115,I.d+.32,.62,W),re(I.x,I.z,I.a,I.b,.34,I.d+.4,8.43,$t);for(let I of Vt.portals){let U=I.axis==="z",H=U?Vt.base.d:Vt.wing.d,Q=1.43,it=3.54,M=18,F=[],G=[],J=[],B=(at,ct,gt)=>[I.x+(U?at:gt),ct,I.z+(U?gt:at)],tt=(at,ct,gt=!1)=>{let yt=F.length/3;for(let St of at)F.push(...St),J.push(St[U?0:2]/4.24,(gt?St[U?2:0]:St[1])/4.24);G.push(...ct?[yt,yt+2,yt+1,yt+1,yt+2,yt+3]:[yt,yt+1,yt+2,yt+1,yt+3,yt+2])};for(let at=0;at<M;at++){let ct=-Q*Math.cos(Math.PI*at/M),gt=-Q*Math.cos(Math.PI*(at+1)/M),yt=it+Math.sqrt(Math.max(0,Q*Q-ct*ct)),St=it+Math.sqrt(Math.max(0,Q*Q-gt*gt)),ft=H*.5;for(let wt of[-1,1])tt([B(ct,yt,wt*ft),B(gt,St,wt*ft),B(ct,8.77,wt*ft),B(gt,8.77,wt*ft)],wt<0===U);tt([B(ct,yt,-ft),B(gt,St,-ft),B(ct,yt,ft),B(gt,St,ft)],!U,!0)}s(F,G,ae,J);for(let at of[-1,1]){let ct=at*(H*.5+.011);for(let St of[-1,1]){let ft=I.x+(U?St*1.57:ct),wt=I.z+(U?ct:St*1.57);t(ft,1.8,wt,.28,3.54,U?.23:.33,ne),t(ft,3.51,wt,.39,.19,.39,W)}for(let St=0;St<15;St++){let ft=(St+.5)*Math.PI/15,wt=Q+.16,Lt=wt*Math.cos(ft),Nt=it+wt*Math.sin(ft),Ut=I.x+(U?Lt:ct),jt=I.z+(U?ct:Lt);e(Ut,Nt,jt,.312,.329,.205,St===7?W:ne,U?0:-Math.PI/2,u,0,ft)}let gt=I.z+(U?ct*1.027:0),yt=I.x+(U?0:ct*1.03);for(let St of[-2.4,2.4])t(yt+(U?St:0),3.49,gt+(U?0:St),.35,.48,.35,At),t(yt+(U?St:0),3.77,gt+(U?0:St),.46,.079,.46,rt)}m([I.x,I.z,U?0:Math.PI/2],{outer:!0,open:!0})}function Z(I,U,H,Q,it,M=0,F=!1){let G=(tt,at)=>[I+Math.cos(M)*tt+Math.sin(M)*at,U-Math.sin(M)*tt+Math.cos(M)*at],J=F?11:5,B=F?5.3:3.85;t(I,it+.1,U,H+.7,.21,Q+.55,q,M),t(I,it+B+.035,U,H+.57,.21,Q+.52,xt,M);for(let tt of[-1,1])for(let at=0;at<=J;at++){let ct=(at/J-.5)*H,[gt,yt]=G(ct,tt*Q*.44);n(gt,it+B*.5,yt,F?.21:.16,B,Mt),t(gt,it+.17,yt,.66,.29,.66,W,M);let St=tt*Q*.453;if(at===0)for(let[ft,wt]of[[B-.22,lt],[B+.105,Y],[B+.28,rt]]){let[Lt,Nt]=G(0,St);t(Lt,it+ft,Nt,H+.47,.135,.32,wt,M)}for(let ft of[-.22,.22]){let[wt,Lt]=G(ct+ft,tt*(Q*.45+.09));t(wt,it+B-.38,Lt,.185,.34,.52,lt,M)}if(at%2===1&&at!==J||!F&&at===2){let[ft,wt]=G(ct+.77,tt*Q*.44);t(ft,it+B-1.11,wt,.32,.49,.32,At,M),t(ft,it+B-.815,wt,.37,.09,.38,rt,M)}}if(Se(I,U,H,Q,it+B+.31,F?2.36:1.55,Pt,M,!0),F){t(I,it+B+1.66,U,H*.82,1.68,Q*.66,ht,M),Se(I,U,H*.88,Q*.73,it+B+2.42,2.19,Pt,M,!0);let[tt,at]=G(0,Q*.47);t(tt,it+B-.52,at,4,.83,.31,lt,M),t(tt,it+B-.52,at+.17,3.44,.52,.06,Y,M)}}Z(162,521,48.8,12.42,8.79,0,!0);for(let I of[122,202])Z(I,528,19.5,6.45,8.77,Math.PI/2),Z(I,543,12.1,10.48,8.77,0),Se(I,543,10.2,8.8,14.4,1.8,Pt,Math.PI/2,!0);let It=Vt.apron;for(let[I,U,H,Q]of[[It.x0,529,It.x0,It.z1],[It.x1,529,It.x1,It.z1],[It.x0,It.z1,159.55,It.z1],[164.45,It.z1,It.x1,It.z1]])re(I,U,H,Q,.56,.47,-.29,q);for(let I of[442.3,460.7]){let U=124;for(let H of Vt.bridgeXs){let Q=H===162?4.04:3.1;H-Q>U&&k(U,I,H-Q,I,.015),U=H+Q}k(U,I,200,I,.015)}for(let I of[473,484,495,505])for(let U of[132.2,191.8])x(U,I);for(let I of ye.gates){if(I.monument==="umen")continue;let U=I.axis==="x"?Math.PI/2:0;if(g(I.x,I.z,U,I.connected,{id:I.id,label:I.label,requires:I.requires||[]}),I.id==="taihe-gate"||I.id==="inner-gate"){t(I.x,4.52,I.z,23.5,.27,5.6,rt),Se(I.x,I.z,22.9,5,4.68,1.85,Pt);for(let H of[-9,-5,5,9])n(I.x+H,2.24,I.z-1.48,.18,4.43,nt),t(I.x+H,3.55,I.z-1.5,.38,.48,.37,At)}if(I.perimeter){let H=I.axis==="x",Q=H?13:15;Se(I.x,I.z,Q,7.2,12.25,2.1,Pt,U),t(I.x,7.699,I.z,H?5.55:Q-.9,2.1,H?Q-.9:5.55,ht);for(let it of[-1,1])for(let M of[-1,1]){let F=I.x+(H?M*2.83:it*5.28),G=I.z+(H?it*5.28:M*2.83);n(F,E+1.71,G,.22,3.45,nt)}}}for(let{x:I,z:U,face:H}of ye.doors)f([I,U+(H==="s"?.42:-.42),H==="s"?0:Math.PI,1],1);let pt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],Xt=r("#586745",null,.94),Tt=r("#76625a",o,.9);function mt(I,U,H,Q){n(I,H*.5,U,.026,H,Xt);for(let it=0;it<5;it++){let M=it*Math.PI*.4;e(I+Math.cos(M)*Q*.45,H+Math.sin(M)*Q*.2,U+Math.sin(M)*Q*.45,Q*.49,Q*.39,Q*.47,pt[it%3],M,D,.19,.11)}e(I,H,U,Q*.26,Q*.24,Q*.27,W,0,D)}for(let I of ye.ladiesDecor.benches){let{x:U,z:H,w:Q,d:it}=I;t(U,.49,H,Q,.16,it+.18,W);for(let M of[-1,1])t(U+M*(Q*.5-.34),.231,H,.43,.45,it,q)}for(let{x:I,z:U,kind:H,n:Q}of ye.ladiesDecor.plots){if(H==="bamboo")for(let it=0;it<14;it++){let M=2.399*it,F=.21+1.63*Math.sqrt(it/14),G=I+Math.cos(M)*F,J=U+Math.sin(M)*F*.77,B=1.86+it%5*.24;n(G,B*.5,J,.038,B,Xt);for(let tt=0;tt<4;tt++){let at=M+tt*1.73,ct=B*(.51+.115*tt);e(G+Math.cos(at)*.21,ct,J+Math.sin(at)*.21,.56,.052,.18,Xt,at,D,.12,.19)}}else if(H==="peony"||H==="pavilion")for(let it=0;it<10;it++){let M=2.399*it,F=.45+.21*it,G=I+Math.cos(M)*F,J=U+Math.sin(M)*F*.67;e(G,.24,J,.47,.45,.39,Xt,M,D),mt(G,J,.52+it%3*.07,.23)}if(H!=="pond")for(let it of[-1,1]){let M=I+it*2.85,F=U+1.93;n(M,.24,F,.29,.45,Tt),n(M,.45,F,.34,.11,q),mt(M,F,.79,.27)}}for(let[I,U]of ye.rockeries.entries()){let H=I%3===0?W:q;e(U.x,U.h*.42,U.z,U.r,U.h,U.r*.82,H,I*1.12,D,.19,.15);for(let Q=0;Q<3;Q++){let it=I+Q*2.39,M=U.r*(Q*.16+.32);e(U.x+Math.cos(it)*U.r*.48,U.h*(.19+Q*.105),U.z+Math.sin(it)*U.r*.42,M,U.h*(.47+Q*.055),M*.77,H,it,D,.17,-.28)}}for(let[I,U]of ye.trees.entries())if(P.push([U.x,U.z,4.35*U.s+I%5*.24,I]),I%4===0)for(let H=0;H<3;H++){let Q=H*2.39+I,it=.37+H*.29;e(U.x+Math.cos(Q)*1.24,.15+it*.21,U.z+Math.sin(Q)*1.24,it,.29+it*.3,it*.82,q,Q,D,.19,.12)}for(let[I,U]of ye.lanterns)x(I,U);let Ot=r("#99704f",a,.88),ee=r("#624634",a,.93),Le=r("#95654b",o,.9),ge=r("#6c796d",o,.82),Bn=r("#9a8b69",null,.94),yn=r("#665747",null,.92);function wn(I,U,H,Q=.84,it=.6,M=.53){t(I,H+M/2,U,Q,M,it,Ot);for(let F of[-1,1])t(I+F*Q*.383,H+M*.51,U,.09,M+.04,it+.045,ee),t(I,H+M+.018,U+F*it*.37,Q+.04,.047,.096,ee);for(let F of[-1,0,1])t(I+F*Q*.21,H+M*.52,U+it*.501,.014,M*.92,.012,ee)}function ni(I,U,H=1,Q=Le){let it=[.64,.81,.95,1,.95,.77,.48,.52];for(let M=0;M<it.length;M++)n(I,H*(.064+M*.113),U,it[M]*.32*H,.124*H,M===it.length-1?ee:Q);n(I,H*.876,U,.122*H,.025,Ht)}function nn(I,U,H,Q=.76){e(I,Q*.38,U,Q,Q*.8,Q*.8,Bn,H,D,.1,.11),n(I,Q*.71,U,.146*Q,.11,yn)}function ii(I,U,H,Q){t(I,.52,U,H,.16,Q,xs);for(let it of[-1,1])t(I+it*(H*.5-.24),.232,U,.23,.47,Q*.79,ee)}let xs=r("#77543d",a,.81);function bi(I,U){t(I,.6,U,2.1,.19,1.18,Ot),t(I,.45,U,.34,.19,1.68,ee);for(let H of[-1,1]){let Q=U+H*.75;n(I,.44,Q,.49,.14,ee,"z"),n(I,.44,Q+H*.08,.37,.075,Ot,"z");for(let it=0;it<6;it++)e(I,.44,Q+H*.13,.065,.66,.067,ee,0,u,0,it*Math.PI/6);n(I,.44,Q+H*.15,.107,.081,Y,"z"),t(I+.93,.69,U+H*.34,2.85,.075,.09,ee)}wn(I-.62,U,.71,.64,.56,.47)}for(let{kind:I,x:U,z:H}of ye.serviceProps)if(I==="cargo"||I==="food"){wn(U-1.42,H-.59,0,1.17,.82,.62),wn(U-.21,H-.52,0,.98,.79,.51),wn(U-1.45,H-.59,.62,.75,.66,.47);for(let Q=0;Q<3;Q++)nn(U+Q*.56,H+.55,Q*.71,.81-.07*Q);I==="food"&&(ni(U+1.6,H-.61,.91,ge),ni(U+2.25,H-.47,.65),nn(U+1.6,H+.57,1.32,.68))}else if(I==="jar"){let Q=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let it=0;it<Q.length;it++){let[M,F,G]=Q[it];ni(U+M,H+F,G,it%3?Le:ge)}for(let it of[-2.27,2.24])wn(U+it,H+.65,0,.64,.61,.41)}else if(I==="cart")bi(U,H),nn(U-1.68,H+.71,.81,.79),nn(U-2.27,H+.63,.36,.78);else if(I==="records")ii(U,H,3.8,1.01),wn(U-1.13,H,.6,.84,.69,.32),wn(U+.21,H,.6,.91,.72,.28),nn(U+1.18,H,.12,.58),t(U,.5,H-1.18,4.2,.15,.37,ee);else if(I==="timber"){for(let Q=0;Q<8;Q++)t(U+Q%2*.11,.22+Math.floor(Q/2)*.135,H-1.04+Q%2*.26,4.45,.133,.24,Ot);for(let Q of[-1,1])t(U+Q*1.45,.13,H-.88,.22,.21,.77,ee);ii(U,H+.69,3.8,.66)}else if(I==="workbench"){ii(U,H,4.65,.91),t(U-1.3,.65,H-.16,1.75,.083,.32,Ot),wn(U+.82,H,.61,.68,.54,.27);for(let Q of[-2.42,2.32])nn(U+Q,H+.71,Q,.72)}else ii(U-.22,H-.59,4.4,.74),ii(U-.22,H+.51,4.4,.74),wn(U+2.5,H,0,.68,.58,.4);let wi=r("#756345",null,.65,.38);for(let{x:I,z:U,r:H}of ye.formal.ritualObjects){t(I,.133,U,H*1.72,.24,H*1.71,W);for(let Q=0;Q<3;Q++){let it=Q*Math.PI*2/3;n(I+Math.cos(it)*H*.38,.396,U+Math.sin(it)*H*.38,.087,.52,wi)}for(let Q=0;Q<7;Q++){let it=.55+Q*.118,M=H*(.44+.4*Math.sin(Q/6*Math.PI*.66));n(I,it,U,M,.133,wi)}n(I,1.345,U,H*.77,.125,wi),n(I,1.426,U,H*.55,.079,Ht)}let _s=[];for(let I of ye.water){let{b:U,id:H}=I,Q=U.x1-U.x0,it=U.z1-U.z0,M=(U.x0+U.x1)/2,F=(U.z0+U.z1)/2;if(H.endsWith(":pond")){let G=Q/2,J=it/2;oe([U],[],-.57,Wt),_s.push(R(O,{x:M,z:F,rx:G,rz:J,y:-.18,clusters:[[-G*.65,-J*.54,.76,0],[G*.48,J*.5,.69,1]],lanes:[[0,0,G*.57,J*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[B,tt,at,ct]of[[U.x0,U.z0,U.x1,U.z0],[U.x0,U.z1,U.x1,U.z1],[U.x0,U.z0,U.x0,U.z1],[U.x1,U.z0,U.x1,U.z1]])re(B,tt,at,ct,.13,.24,-.05,W)}else if(oe([U],[],-.34,Wt),H==="bridges")for(let G of[U.z0,U.z1])re(U.x0,G,U.x1,G,.38,.32,-.28,q)}for(let[I,U,H,Q]of ye.borderWater){let it=I===H,M=it?183:162;it?(re(I,U,H,M-2.38,.29,.45,-.04,q),re(H,M+2.38,H,Q,.29,.45,-.04,q)):(re(I,U,M-2.38,Q,.29,.45,-.04,q),re(M+2.38,Q,H,Q,.29,.45,-.04,q))}let{x0:si,x1:Oi,z0:Bi,z1:vs}=ye.playable;for(let[I,U,H,Q]of[[si,Bi,Oi,Bi],[Oi,Bi,Oi,vs],[si,vs,Oi,vs],[si,Bi,si,vs]]){re(I,U,H,Q,.47,.59,-.04,q);let it=Math.ceil(Math.hypot(H-I,Q-U)/8);for(let M=0;M<=it;M++){let F=M/it,G=I+(H-I)*F,J=U+(Q-U)*F;t(G,.33,J,.52,.73,.52,W)}re(I,U,H,Q,.095,.24,.68,W)}for(let{b:I,axis:U,overMoat:H,id:Q}of ye.bridges){let it=(I.x0+I.x1)/2,M=(I.z0+I.z1)/2,F=I.x1-I.x0,G=I.z1-I.z0;t(it,-.17,M,F,.36,G,q),oe([I],[],.023,V);for(let J of[-1,1])if(U==="z"){let B=it+J*(F*.5-.14),tt=Q.startsWith("golden-water-");re(B,I.z0,B,I.z1,tt?.145:.12,tt?.24:.17,.57,W),tt&&re(B,I.z0,B,I.z1,.16,.28,.05,ne);let at=H?Math.ceil(G/2.5):tt?11:7;for(let ct=0;ct<at;ct++){let gt=I.z0+(ct+.5)*G/at;t(B,.287,gt,tt?.26:.22,.58,tt?.24:.22,W),tt&&(t(B,.695,gt,.3,.15,.29,W),(ct===0||ct===at-1)&&(t(B,.52,gt,.39,1.05,.4,q),n(B,1.1,gt,.18,.2,W)))}}else{let B=M+J*(G*.5-.13);re(I.x0,B,I.x1,B,.12,.17,.57,W);let tt=H?Math.ceil(F/2.5):7;for(let at=0;at<tt;at++)t(I.x0+(at+.5)*F/tt,.28,B,.22,.57,.22,W)}}return _s}var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),$e=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,py={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},y0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function M0(i,t){if(!$e(hn.bounds,i,t)&&!$e(y0,i,t)||i<10.58&&!$e(y0,i,t)||hn.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=hn.bridges.find(s=>$e(s,i,t));if(e)return{id:e.id,surface:"bridge"};if($e(py,i,t))return null;let n=hn.lawns.find(s=>$e(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Xs(i,t){let e=hn.bridges.find(s=>$e(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var Sn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Ph(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=Sn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var _n=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Lh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=_n;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Er={x:60.39,z:-61.95,r:1.88},en=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Er,columns:Array.from({length:6},(i,t)=>[Er.x+Math.cos(t*Math.PI/3+Math.PI/6)*Er.r,Er.z+Math.sin(t*Math.PI/3+Math.PI/6)*Er.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function Qf(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function zh(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=en;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-Er.x,t-Er.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>Qf(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var S0=en.eastGate,ti=Object.freeze({approach:{x0:64.39,x1:68.35,z0:S0.z-1.11,z1:S0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Eo=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function Dh(i,t){let e=ti,n=e.bridge;if(!Eo(e.bounds,i,t))return Eo(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!Eo(e.approach,e.approach.x1,t))return null;if(Eo(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Eo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>Qf(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Tr(i,t){let e=ti.bridge;if(!Eo(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var my=ti.eastGate,E0=94.46,T0=97.42,td=-82.52,b0=-64.22,w0=(E0+T0)/2,Ar=Object.freeze({entry:my,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:td+.12,z1:b0-.12}],frame:{west:E0,east:T0,north:td,south:b0,center:w0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:w0,z:td,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Uh(i,t){let e=Ar;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Ye=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Nn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),Fn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function qs(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let m=Math.sign(o-l);return Ye(r-n,r+n,Math.min(l-m*u,o+m*d),Math.max(l-m*u,o+m*d))}let g=Math.sign(r-c);return Ye(Math.min(c-g*u,r+g*d),Math.max(c-g*u,r+g*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var Nh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ye(16.7,48.2,-.68,17.92),gates:[Nn("n",26.92),Nn("e",4.25),Nn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Ye(18.14,23.93,1.3,7.85),Ye(35.35,45.55,1.12,3),Ye(33.8,45.55,6.35,9.2)],trees:[Fn(20.3,5.08,1),Fn(38.57,2,2),Fn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Ye(19.2,31.72,10,16.62),door:Nn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Ye(36.03,45.51,11.02,16.53),door:Nn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Ye(9.84,40.02,-43.96,-25.34),gates:[Nn("s",18.25),Nn("e",-36.73),Nn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Ye(11.98,15.92,-32.95,-26.96),Ye(21.05,28.42,-32.67,-27.14),Ye(33,38.67,-34.51,-27.22),Ye(27.5,35.86,-42.42,-38.76)],trees:[Fn(13.71,-29.3,3),Fn(26.45,-29.53,0),Fn(35.29,-31.32,2),Fn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Ye(11.53,25.24,-42.35,-34.62),door:Nn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Ye(68.22,93.49,-49.76,-11.72),gates:[Nn("w",-17.44),Nn("w",-36.73),Nn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Ye(70.14,76.37,-48.12,-39.42),Ye(79.8,91.74,-47.62,-38.86),Ye(69.53,72.19,-32.22,-22.05),Ye(80.04,91.09,-18.96,-13.02)],trees:[Fn(72.57,-44.12,1),Fn(87.87,-43.83,0),Fn(70.69,-27.49,4),Fn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Ye(79.03,91.63,-29.82,-20.3),door:Nn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ye(53.03,100.29,-94.76,-85.35),gates:[Nn("s",54.34),Nn("s",95.94),Nn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Ye(57.28,69.94,-93.47,-90.96),Ye(79.25,92.89,-93.47,-90.96),Ye(61.35,71.22,-88.16,-86.29),Ye(78.81,91.72,-88.16,-86.29)],trees:[Fn(60.32,-92.05,4),Fn(67.59,-92.07,0),Fn(82.57,-92.06,2),Fn(90.03,-92.03,3),Fn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],ed=[qs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),qs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),qs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),qs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),qs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),qs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),qs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),qs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Fh=Object.freeze({courts:Nh,links:ed}),nd=Object.fromEntries([...Nh,...ed,...Nh.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),A0=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),gy=(i,t,e)=>i==="w"||i==="e"?e:t,C0=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(gy(i,e,n)-t.axis)<1.13;function Oh(i,t){for(let e of ed)if(e.arms.some(n=>$e(n,i,t)))return{id:e.id,surface:"stone"};for(let e of Nh){let n=e.bounds;if($e(n,i,t)){if(A0(n,i,t,.32).some(s=>!e.gates.some(r=>C0(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if($e(Ye(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!A0(r,i,t,.21).every(a=>C0(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>$e(s,i,t))?"grass":"stone"}}}return null}var On=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),$a=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Cr=2.16,xy=$a.slice(1).map(([i,t],e)=>{let[n,s]=$a[e],r=e===0?.34:Cr,o=e===$a.length-2?.34:Cr;if(i===n){let c=Math.sign(t-s);return On(i-Cr,i+Cr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return On(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-Cr,t+Cr)}),id=On(240.13,258.53,-104.05,-91.35),_y=On(241.37,257.24,-112.24,-103.98),vy=On(240.94,258.05,-107.08,-103.98),kh=On(252.56,257.86,-112.33,-107.08),Bh=249.34,Ja=254.48,yy=[{id:"juniorRoomWest",x:243.68,bounds:On(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:On(246.43,252.56,-112.33,-107.08)}],ei=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),My=1.51,To=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:My,arms:[On(258.18,275.51,-102.51,-99.49),On(272.49,275.51,-114.34,-99.49)],bounds:On(260,285,-134,-114),lawns:[On(261.12,269.02,-126.44,-115.6),On(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Sy(i,t){let e=To;if(e.arms.some(s=>$e(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!$e(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>$e(s,i,t))?"grass":"stone"}}var Ys=Object.freeze({line:$a,arms:xy,w:Cr,court:id,room:kh,threshold:Ja,gallery:vy,courtyardEntry:Bh,adjacentRooms:yy,lawns:[On(241.66,246.31,-101.98,-94.48),On(252.03,257.07,-102.72,-101.78),On(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ei("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ei("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ei("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ei("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ei("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ei("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ei("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ei("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ei("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ei("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ei("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Bh,id.z0,"z",1),{...ei("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ja,kh.z1,"z",0),portal:"quarters"},ei("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ei("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...$a,[244.7,-95.12],[249.34,-99.7],[Bh,id.z0],[Bh,-105.65],[Ja,-105.65],[Ja,kh.z1]]});function Ka(i,t){let e=Ys;if(e.arms.some(r=>$e(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return $e(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:$e(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-To.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>$e(r,i,t))?"grass":"stone"}:Sy(i,t)}function R0(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!$e(_y,t,e)&&!$e(kh,t,e)?null:!Ka(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ja,z:-105.74,yaw:0,pitch:-.04}:null}function Vh(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function I0(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var ja={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:Sn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:Sn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:_n.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:en.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:en.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Ar.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[Sn.entries.toCourt.x,0,Sn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[_n.entry.x,0,_n.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[en.entry.x,0,en.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[en.eastGate.x,0,en.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Ar.entry.x,0,Ar.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},by=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,sd=M0;var P0=(i,t,e)=>Xs(i,t)+Tr(i,t)+_0(i,t,e);function Zs(i,t,e){return e===!0?fs(i,t)!==null:e===!1&&Xf(i,t)&&(fs(i,t)??0)>.19?!1:!!Ka(i,t)||!!Oh(i,t)||!!Uh(i,t)||!!Dh(i,t)||!!zh(i,t)||!!Lh(i,t)||!!Ph(i,t)||!!sd(i,t)||ja.rooms.gallery.walkable.some(n=>by(n,i,t))||!!Ih(i,t,!0,e)}function L0(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=fs(a,c),u=r?fs(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&Xf(a,c)){i=a,t=c,r=!0;return}Zs(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function z0(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function D0(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var U0={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function N0(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<U0.z0||t>U0.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function wy(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ms=(i,t={})=>new ur({color:i,roughness:.84,...t});function Rr(i,t,e,n){let s=new qe;return s.setIndex(t),s.setAttribute("position",new fe(i,3)),n&&s.setAttribute("color",new fe(n,3)),s.computeVertexNormals(),new Ce(s,e)}function F0(i={}){let t=new Ln,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new de(i.base??"#f4dec2"),c=new de(i.spots??"#e57432"),l=new de("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[p,f,A]=e[x],y=_/o*Math.PI*2;n.push(p,Math.cos(y)*f,Math.sin(y)*A);let S=4;for(let[P,D,T,b]of u){let V=Math.atan2(Math.sin(y-D),Math.cos(y-D));S=Math.min(S,Math.hypot((p-P)/T,V/b)+Math.sin(y*7+p*51)*.066+Math.cos(y*4-p*28)*.06)}let O=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(p*193+Math.sin(y*7)*.49)*Math.sin(y*51+p*66);if(O.multiplyScalar(.98+.053*R),p>.19&&p<.25&&Math.cos(y)>.94&&O.lerp(l,.2),r.push(O.r,O.g,O.b),x){let P=(x-1)*o+_,D=(x-1)*o+(_+1)%o;s.push(P,P+o,D,D,P+o,D+o)}}let d=Rr(n,s,ms("#fff",{vertexColors:!0,side:cn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let g=ms("#d6a177",{side:cn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),m=new Ln;m.position.x=-.37,m.add(Rr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(m);for(let x of[-1,1]){let _=Rr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(_);let p=new Ce(new Xi(.016,10,7),ms("#31211d",{roughness:.57}));p.position.set(.248,.038,x*.081),t.add(p)}return t.add(Rr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:m}}function O0(i,t,e){let n=new Ln,s=[],r=[],o=[],a=.21,c=60,l=10,u=new de(e%2?"#3e623d":"#557747"),d=new de("#87a36e"),g=new de("#7d7250"),m=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let p=x/l,f=t+a+m*_/c,A=i*p*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),y=.004+.012*p*p*Math.sin(_*.25)-.004*p;s.push(Math.cos(f)*A,y,Math.sin(f)*A);let S=u.clone().lerp(g,p**8*.27),O=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+p*.47)),30)*(.4+p*.6);if(S.lerp(d,O*.27+Math.sin(_*.3+p*7)**2*.093),o.push(S.r,S.g,S.b),x&&_){let R=x*(c+1)+_,P=(x-1)*(c+1)+_;r.push(P-1,P,R-1,P,R,R-1)}}return n.add(Rr(s,r,ms("#fff",{vertexColors:!0,side:cn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function B0(i="#d68698"){let t=new Ln,e=new Ln,n=ms("#fff",{vertexColors:!0,side:cn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=ms("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ce(new Xi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),g=new Ce(new Xi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(g)}let o=new de("#f6e5cb"),a=new de(i),c=new de("#e9b69f");for(let[l,u,d,g,m]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],p=[];for(let y=0;y<l;y++){let S=m+y/l*Math.PI*2+.046*Math.sin(y*2.3),O=x.length/3,R=Math.cos(S),P=Math.sin(S),D=1+.088*Math.sin(y*2.41);for(let T=0;T<=12;T++){let b=T/12,V=.025+u*b*D,q=d*(.036+.964*Math.sin(Math.PI*b)**.73);for(let W=0;W<=6;W++){let et=W/6*2-1,ht=.017+g*b**1.18+et*et*.021*Math.sin(b*Math.PI)-.017*Math.pow(b,6);x.push(R*V-P*q*et,ht,P*V+R*q*et);let nt=Math.exp(-et*et*62)*.07,vt=o.clone().lerp(c,(1-b)**3*.52).lerp(a,.06+.4*Math.pow(b,2.1)+Math.abs(et)**3*.25+nt);if(p.push(vt.r,vt.g,vt.b),T&&W){let rt=O+T*7+W,xt=rt-7;_.push(xt-1,xt,rt-1,xt,rt,rt-1)}}}}e.add(Rr(x,_,n,p))}return t.add(e),t}function Ey(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new Vn(n);o.colorSpace=Ve,o.minFilter=Yi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,g],m)=>{let x=new Ce(new vi(d,g),new _i({map:o,color:m%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(m-1.42),x.renderOrder=3,i.add(x),x});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function k0(i,t,e,n,s,r,o){let a=new Ce(t(),ms("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new Ce(t(),ms("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function V0(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;k0(i,()=>new vi(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=Ey(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([m,x,_,p],f)=>{let A=O0(_,p,f);return A.position.set(m,o+.012,x),i.add(A),A}),u=B0();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:g}=F0();return i.add(d),m=>{let x=m===null,_=m??0,p=wy(_,x);d.position.set(p.x,p.y,p.z),d.rotation.y=p.yaw,g.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let f=0;f<l.length;f++)l[f].position.y=o+.013+(x?0:Math.sin(_*.0012+f)*.005);u.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function Gh(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;k0(i,()=>{let R=l?new pa(1,72):new vi(2,2);return R.scale(o,a,1),R},s,r,c,e,n);let m=l?Array.from({length:72},(R,P)=>[o*Math.cos(P*Math.PI/36),a*Math.sin(P*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[R,P]of m)x.push(s+R,c+.012,r+P,s+R,c-.477,r+P);for(let R=0;R<m.length;R++){let P=2*R,D=2*((R+1)%m.length);_.push(P,P+1,D,D,P+1,D+1)}let p=Rr(x,_,ms("#3c4642",{side:cn,emissive:"#122326",emissiveIntensity:.31}));i.add(p);let f=[],A=[],y=[];for(let[R,P]of u.entries()){let[D,T,b,V]=P;for(let[W,et]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ht,nt,vt]=et,rt=O0(vt*b,1.3*(R+W),R+W);rt.position.set(s+D+ht*b,c+.012,r+T+nt*b),i.add(rt),f.push(rt)}let q=B0(V);q.scale.setScalar(b),q.position.set(s+D,c+.035,r+T),i.add(q),A.push(q)}let S=new Sa(.91,1,44);for(let[R,P]of d.entries()){let D=F0(R%2?{base:"#e4b466",spots:"#c75d38"}:{});D.fish.scale.setScalar(P[4]),i.add(D.fish);let T=new Ce(S,new _i({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:cn}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,i.add(T),y.push({...D,lane:P,wake:T})}let O=!1;return(R,P=s,D=r)=>{if(O&&Math.hypot(P-s,D-r)>34)return;O=!0;let T=R===null,b=R??0;for(let[V,{fish:q,tail:W,wake:et,lane:ht}]of y.entries()){let[nt,vt,rt,xt,Ct,Pt,se]=ht,Ht=Pt+b*se,lt=Math.cos(Ht),At=Math.sin(Ht);q.position.set(s+nt+rt*lt,c-.133+Math.sin(Ht*2)*.012,r+vt+xt*At),q.rotation.y=Math.atan2(-xt*lt,-rt*At),W.rotation.y=T?.08:Math.sin(b*.0069+V*1.1)*.29;let Yt=(b*7e-4+V*.37)%1;et.position.x=q.position.x,et.position.z=q.position.z,et.scale.setScalar((.12+.22*Yt)*Ct),et.material.opacity=(1-Yt)*.19}for(let[V,q]of f.entries())q.position.y=c+.013+(T?0:Math.sin(b*.0012+V)*.005);for(let[V,q]of A.entries())q.position.y=c+.035+(T?0:Math.sin(b*.00135+V*.7)*.006)}}var bn=i=>document.getElementById(i),gs=bn("view"),fi=bn("walk"),Ir=bn("guide"),di=bn("stick"),rd=bn("portal"),G0=bn("enter"),Hh=matchMedia("(prefers-reduced-motion: reduce)").matches,vn;try{vn=new yh({canvas:gs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{bn("unsupported").hidden=!1,bn("controls").hidden=!0,bn("help").hidden=!0,di.style.display="none"}if(vn)try{Ty()}catch(i){bn("unsupported").hidden=!1,bn("controls").hidden=!0,bn("help").hidden=!0,di.style.display="none",console.error(i)}function Ty(){let i=new ua;i.background=new de("#425064"),i.fog=new ha("#425064",.0265);let t=new An(65,1,.065,70);t.rotation.order="YXZ",vn.outputColorSpace=Ve,vn.toneMapping=Dl,vn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(vn.shadowMap.enabled=!0,vn.shadowMap.type=Tl);let n=()=>{let h=fi.clientWidth,v=fi.clientHeight;!h||!v||(t.aspect=h/v,t.fov=h<v?74:61,t.updateProjectionMatrix(),vn.setPixelRatio(Math.min(devicePixelRatio,h<v?1.5:1.55)),vn.setSize(h,v,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let v=document.createElement("canvas");v.width=v.height=256;let w=v.getContext("2d");if(h==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let z=0;z<520;z++){let L=s(z)*256,N=s(z+100)*256;w.strokeStyle=z%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+s(z+65)*1.25,w.beginPath(),w.moveTo(L,N),w.bezierCurveTo(L-3,N+50,L+4,N+125,L-1,N+210),w.stroke()}for(let z=0;z<3800;z++)w.fillStyle=z%2?"#25140b0d":"#fff0c20c",w.fillRect(s(z+1e3)*256,s(z+1943)*256,s(z+19)*5+1,s(z+83)*2+1)}else if(h==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let z=0;z<7e3;z++){let L=s(z+583)*.1;w.fillStyle=z%2?"rgba(25,27,34,"+L+")":"rgba(255,235,204,"+L+")";let N=1+s(z+443)*5;w.fillRect(s(z+1e3)*256,s(z+1943)*256,N,N*.77)}for(let z=0;z<14;z++){let L=w.createRadialGradient(s(z+14)*256,s(z+21)*256,0,s(z+14)*256,s(z+21)*256,45);L.addColorStop(0,z%2?"#f7dab821":"#181f2a2a"),L.addColorStop(1,"#71666f00"),w.fillStyle=L,w.fillRect(0,0,256,256)}}else{let z=w.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),z.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),z.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),w.fillStyle=z,w.fillRect(0,0,256,256)}let C=new Vn(v);return C.colorSpace=Ve,C.wrapS=C.wrapT=xi,C.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy()),C}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Ta,d=0;fi.dataset.artCount="0";function g(){e&&(vn.shadowMap.needsUpdate=!0),fi.dataset.artCount=String(++d)}function m(h,v,{bump:w=0,repeatX:C=1,repeatY:z=1}={}){return u.load("textures/"+h,L=>{L.colorSpace=Ve,L.wrapS=L.wrapT=xi,L.repeat.set(C,z),L.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());for(let N of v)N.map=L,w>0&&(N.bumpMap=L,N.bumpScale=w),N.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let v=h.getContext("2d"),w=v.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),v.fillStyle=w,v.fillRect(0,0,128,256);for(let z=0;z<3900;z++)v.fillStyle=z%3?"#5e3a221d":"#fff4d818",v.fillRect(s(z+700)*128,s(z+21)*256,.6+s(z+38)*1.3,1+s(z+447)*5);let C=new Vn(h);return C.colorSpace=Ve,C.wrapS=xi,C}let _=document.createElement("canvas");_.width=1024,_.height=512;let p=_.getContext("2d"),f=p.createLinearGradient(0,0,0,512);for(let[h,v]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])f.addColorStop(h,v);p.fillStyle=f,p.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let v=s(h+518)*1024,w=165+s(h+701)*100,C=12+s(h+629)*84,z=p.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),z.addColorStop(1,"#51596400"),p.save(),p.translate(v,w),p.scale(C,3+s(h+859)*7),p.fillStyle=z,p.fillRect(-1,-1,2,2),p.restore()}let A=new Vn(_);A.colorSpace=Ve,A.mapping=ho,i.background=A;let y=(h,v=null,w=.76,C=0,z={})=>new ur({color:h,map:v,roughness:w,metalness:C,...z}),S=y("#d6b3ab",o,.47),O=y("#e0b7a0",o,.54),R=y("#66504a",o,.57),P=y("#d7b092",o,.49),D=y("#58483b",o,.61),T=y("#91735b",o,.59),b=y("#427575",o,.73),V=y("#3d515e",o),q=y("#748d6a",o,.75),W=y("#cf9849",null,.51,.32),et=y("#5d513d",null,.44,.49),ht=y("#c4bcb0",a,.73),nt=y("#9f9690",a,.74),vt=y("#8e7770",a,.89),rt=document.createElement("canvas");rt.width=rt.height=512;let xt=rt.getContext("2d");xt.fillStyle="#a5a29a",xt.fillRect(0,0,512,512),xt.globalAlpha=.34,xt.drawImage(a.image,0,0,512,512),xt.globalAlpha=1;for(let h=0;h<24;h++){let v=s(h+307)*512,w=s(h+408)*512,C=22+s(h+587)*65,z=xt.createRadialGradient(v,w,0,v,w,C);z.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),z.addColorStop(1,"#00000000"),xt.fillStyle=z,xt.fillRect(v-C,w-C,C*2,C*2)}for(let h=0;h<4;h++){let v=h*128,w=h%2?128:0;for(let C=-1;C<2;C++){let z=C*256+w,L=h*2+(C+2)%2+2e3;xt.fillStyle=s(L)>.5?"#d9d3c712":"#635f5816",xt.fillRect(z,v,256,128),xt.fillStyle="#46423b34",xt.fillRect(z,v,256,2),xt.fillRect(z,v,2,128),xt.fillStyle="#e7ded124",xt.fillRect(z,v+2,256,1),xt.fillRect(z+2,v,1,128)}}let Ct=new Vn(rt);Ct.colorSpace=Ve,Ct.wrapS=Ct.wrapT=xi,Ct.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());let Pt=y("#c6c1b6",Ct,.94),se=y("#bcb7aa",Ct,.92),Ht=[],lt=[];function At(h,v,w=Pt,C=null){let z=new qe,L=C||[];if(!C)for(let j=0;j<h.length;j+=3)L.push(h[j]/4.24,-h[j+2]/4.24);z.setIndex(v),z.setAttribute("position",new fe(h,3)),z.setAttribute("uv",new fe(L,2)),z.computeVertexNormals();let N=new Ce(z,w);N.receiveShadow=e,i.add(N)}function Yt(){let h=[],v=[];for(let w of Za(Ht,lt)){let C=h.length/3,z=.004;h.push(w.x0,z,w.z0,w.x0,z,w.z1,w.x1,z,w.z0,w.x1,z,w.z1),v.push(C,C+1,C+2,C+1,C+3,C+2)}At(h,v)}function Ft(h,v){let w=[],C=[];for(let L=0;L<=32;L++){let N=h.x0+(h.x1-h.x0)*L/32,j=(h.z0+h.z1)/2,X=v(N,j)+.032;if(w.push(N,X,h.z0,N,X,h.z1),L){let ot=L*2;C.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}At(w,C,se)}let Wt=y("#777878",a,.84),oe=y("#777d80",a,.86),Qt=document.createElement("canvas");Qt.width=Qt.height=256;let Ee=Qt.getContext("2d");Ee.fillStyle="#46533b",Ee.fillRect(0,0,256,256);for(let h=0;h<26;h++){let v=s(h+871)*256,w=s(h+187)*256,C=21+s(h+31)*26,z=Ee.createRadialGradient(v,w,0,v,w,C);z.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),z.addColorStop(1,"#0000"),Ee.fillStyle=z,Ee.fillRect(v-C,w-C,C*2,C*2)}for(let h=0;h<3600;h++){let v=s(h+100)*256,w=s(h+1387)*256;Ee.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Ee.lineWidth=.6+s(h+57)*.8,Ee.beginPath(),Ee.moveTo(v,w),Ee.lineTo(v+s(h+11)*3-1.6,w+s(h+576)*3.9),Ee.stroke()}let Pe=new Vn(Qt);Pe.colorSpace=Ve,Pe.wrapS=Pe.wrapT=xi,Pe.repeat.set(3.1,2.4),Pe.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy());let Me=y("#aab78e",Pe,1),$=x(),re=y("#b9a184",$,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:$}),Re=y("#e9c78e",$,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:$}),Te=y("#f3d9b8",null,.52,.09),Jt=y("#f4d0a6",null,.62,.08),pe=y("#e5b97c",null,.53,.13);m("lacquer.webp",[S,O,P],{bump:.02}),m("stone.webp",[ht,nt],{bump:.019}),m("plaster.webp",[vt],{bump:.014}),m("filigree.webp",[Te,pe,Jt],{bump:.01});let te=y("#843a2b",null,.88),_e=y("#813d42",o,.88),Se=y("#af8852",null,.62,.18),k=y("#343e46",null,.83),E=y("#6e6445",null,.79),st=new Us(1,1,1),_t=new Gn(1,1,1,16),bt=new Xi(1,16,10),dt=new vi(1,1),$t=new Gn(.226,.315,1,6),zt=new Gn(.245,.224,1,6),Zt=new Gn(.208,.177,.455,6),Kt=[],Et=[],Vt=[],ae=[],ne=[];function Mt(h,v,w,C,z,L,N,j=0,X=st,ot=0,ut=0){Kt.push({x:h,y:v,z:w,w:C,h:z,d:L,m:N,rot:j,g:X,rx:ot,rz:ut})}function Y(...h){Mt(...h)}function Z(h,v,w,C,z,L,N="y"){Mt(h,v,w,C,z,C,L,0,_t,N==="z"?Math.PI/2:0,N==="x"?Math.PI/2:0)}function It(h,v,w){let[C,z,L]=h;return[C+Math.cos(L)*v+Math.sin(L)*w,z-Math.sin(L)*v+Math.cos(L)*w]}function pt(h,v,w,C,z,L,N,j,X=0){let[ot,ut]=It(h,v,C);Y(ot,w,ut,z,L,N,j,h[2]+X)}function Xt(h,v,w,C,z,L,N=0){let j=new Ce(new wa(C,z,5,20),L);return j.position.set(h,v,w),j.rotation.y=N,i.add(j),j}function Tt(h,v,w,C,z,L=!1,N=1,j=0){let X=new _i({map:z,transparent:!0,opacity:L?.37:.56,color:L?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...L?{blending:lo}:{}}),ot=new Ce(dt,X);ot.position.set(h,v,w),ot.rotation.x=-Math.PI/2,ot.rotation.z=j,ot.scale.set(C*N,C,1),ot.renderOrder=L?2:1,i.add(ot)}function mt(h,v,w=4.03){Y(h,.119,v,.66,.23,.66,nt),Y(h,.255,v,.57,.1,.57,ht),Z(h,.385,v,.268,.17,et),Z(h,2.1,v,.223,3.54,S),Z(h,3.78,v,.238,.14,P),Y(h,3.98,v,.67,.26,.67,O);for(let[C,z,L]of[[.78,4.12,b],[.63,4.23,q],[.87,4.32,R]])Y(h,z,v,C,.12,C,L);Tt(h,.014,v,1.42,l),Z(h,.422,v,.252,.04,W),Z(h,3.719,v,.253,.034,W);for(let C of[.552,3.64]){let z=new Ce(new Gn(.226,.226,.143,23,1,!0),Te);z.position.set(h,C,v),i.add(z)}}function Ot(h,v,w,C,z=!0){let L=Math.min(.072,v*.092,w*.095),N=L*.72;z&&pt(h,0,C+w/2,.055,v,w,.05,re);for(let X of[C,C+w])pt(h,0,X,0,v+L,.072,.097,R),pt(h,0,X,-.054,v-L,.012,.014,pe);for(let X of[-1,1])pt(h,X*v*.5,C+w*.5,0,L,w,.096,P),pt(h,X*v*.5,C+w*.5,-.053,L*.19,w-.07,.014,pe);let j=v>1.75?7:v>1.04?5:3;for(let X=1;X<=j;X++){let ot=v*(X/(j+1)-.5);pt(h,ot,C+w*.5,0,N*.58,w-.066,.059,P)}for(let X of[.205,.795])pt(h,0,C+w*X,-.013,v-L,N*.7,.091,R)}let ee=Hm({block:Mt,surface:y,wood:o}),Le=Vm({box:Y,block:Mt,cyl:Z,surface:y,wood:o,stone:a,boxG:st});function ge(h,v,w){ee(h,v,3.98),Tt(h-.12,.022,v,3.52,c,!0,.86)}function Bn(h,v,w){let z=w*.77;Z(h,3.88,v,.015,.55,et),Mt(h,3.14+.3,v,1,.125,1,R,.26,$t),Mt(h,3.14-.265,v,.91,.086,.91,R,.26,zt);let L=new Ce(Zt,Re.clone());L.position.set(h,3.14,v),L.rotation.y=.26,i.add(L),Et.push([L,z]),Mt(h,3.14+.215,v,1.02,.049,1.02,Se,.26,zt),Mt(h,3.14-.224,v,.87,.037,.87,Se,.26,zt);for(let j=0;j<6;j++){let X=j*Math.PI/3+.26;Z(h+Math.sin(X)*.214,3.14,v+Math.cos(X)*.214,.014,.47,P)}Z(h,3.14+.39,v,.065,.09,Se),Z(h,3.14-.34,v,.052,.09,Se),Z(h,3.14-.43,v,.034,.14,te),Z(h,3.14-.545,v,.031,.13,_e),Z(h,3.14-.625,v,.023,.079,Se);let N=new Ce(new vi(1.09,1.09),new _i({map:c,transparent:!0,opacity:.27,blending:lo,depthWrite:!1}));N.position.set(h,3.14,v),i.add(N),Et.push([N,z,!0]),Tt(h-.12,.022,v,3.72,c,!0,.86)}function yn(h,v,w,C=!1){for(let[z,L,N]of[[3.89,.13,W],[4.01,.26,R],[4.17,.102,b],[4.26,.085,q],[4.39,.2,S]])Y(h,z,v,C?w:L,.1,C?L:w,N);for(let z of[-1,1]){let L=z*.137;Y(h+(C?0:L),4.082,v+(C?L:0),C?w-.16:.035,.194,C?.035:w-.16,Te),Y(h+(C?0:L*1.12),4.225,v+(C?L*1.12:0),C?w-.16:.022,.048,C?.022:w-.16,pe)}}function wn(h,v={}){let{outer:w=!1}=v;ye.thresholds.find(N=>Math.hypot(h[0]-N.x,h[1]-N.z)<.09)&&(v={...v,open:!0});let z=D0(h,v,M(h[0],h[1])),L=w?S:P;for(let N of[-1,1])pt(h,N*1.41,1.77,0,.2,3.54,.34,L),pt(h,N*1.41,.2,0,.37,.31,.39,nt);pt(h,0,3.38,0,3.03,.22,.41,L),pt(h,0,3.54,0,3.26,.145,.49,W),pt(h,0,3.71,0,3.3,.155,.48,b),pt(h,0,.065,0,2.64,.12,.43,T),H(h,z)}Y(0,-.17,-2.61,4.52,.27,24.76,Wt),Y(5.22,-.171,-12.95,10.48,.27,4.57,Wt),Ht.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),Y(-2.27,.005,-2.64,.13,.025,24.5,oe),Y(2.27,.005,-.59,.13,.025,20.56,oe),Y(4.1,.005,-15.19,12.76,.025,.13,oe),Y(6.34,.005,-10.71,8.2,.025,.13,oe);let ni=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of ni)mt(-2.2,h),h>=-9.08&&mt(2.2,h);mt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])mt(h,-15.18),h>2.2&&mt(h,-10.73);for(let h=0;h<ni.length-1;h++){let v=(ni[h]+ni[h+1])/2,w=ni[h]-ni[h+1];if(Y(-2.32,1.88,v,.19,3.7,w,vt),Y(-2.31,4.082,v,.2,.727,w,R),Y(-2.19,.47,v,.11,.73,w-.19,S),Y(-2.15,.85,v,.13,.1,w-.28,P),Ot([-2.16,v,-Math.PI/2],w-.62,1.88,1.04,!0),Y(-2.086,3.112,v,.077,.32,w-.37,Te),Y(-2.082,3.289,v,.067,.039,w-.34,W),Tt(-.65,.018,v+.035,3.1,c,!0,1.06,.08),yn(-2.16,v,w),v>-10.4){yn(2.16,v,w),Y(2.21,.5,v,.22,.11,w-.3,P),Y(2.21,.14,v,.22,.12,w-.28,nt);for(let C=-2;C<=2;C++)Y(2.21,.34,v+C*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let v=h<-14?2.16:2.28,w=10.14;for(let C=0;C<3;C++){let z=v+(w-v)*C/3,L=v+(w-v)*(C+1)/3,N=(z+L)/2,j=L-z;if(yn(N,h,j,!0),h<-14)Y(N,1.9,h,j,3.72,.17,vt),Y(N,.44,h,j-.2,.72,.15,S),Ot([N,h+.17,Math.PI],j-.58,1.78,1.04,!0);else{Y(N,.51,h,j-.24,.12,.24,P),Y(N,.12,h,j-.27,.12,.22,nt);for(let X=-2;X<=2;X++)Y(N+X*.43,.33,h,.083,.32,.083,R)}}}Y(0,1.84,-15.22,4.51,3.68,.22,vt),Ot([0,-14.99,Math.PI],2.65,1.78,1.03,!0),Y(0,4.054,-15.16,4.51,.79,.18,R),Y(0,3.814,-15.03,4.22,.216,.104,Te),Y(0,3.971,-14.99,4.43,.04,.06,W);for(let h of[-1,1])Y(h*1.8,1.67,9.47,.94,3.34,.2,S),Y(h*1.43,1.65,10.1,.19,3.3,1.34,P);Y(0,3.9,9.47,4.51,1.46,.2,R),Y(0,-.074,10.16,2.88,.15,1.52,Wt),Y(0,3.33,10.16,2.88,.17,1.52,P),Y(0,1.64,10.94,2.89,3.31,.16,R),Ot([0,10.79,0],2.42,1.78,1.03,!0);let nn=[],ii=new Map,xs=y("#474954",o,.88),bi=y("#4b2824",o,.79),wi=y("#534a41",null,.59,.16),_s=y("#a7836f",null,.91),si=y("#846650",null,.91),Oi=y("#261d1e",null,.93),Bi=new Gn(.91,.7,1,7),vs=new Gn(.79,1,1,9),I=new Set;function U(h,v){let[w,C]=It(h,v*1.93,h[3]*.71),z=[w,C,h[2]+(h[3]<0?Math.PI:0)],L=(j,X,ot,ut,Rt,Dt,Bt)=>pt(z,j,X,ot,ut,Rt,Dt,Bt),N=(j,X,ot,ut,Rt,Dt,Bt,ue=bt,ve=0,xe=0)=>{let[pn,rn]=It(z,j,ot);Mt(pn,X,rn,ut,Rt,Dt,Bt,z[2],ue,ve,xe)};for(let j of[-1,1])L(j*.105,.042,.032,.136,.075,.237,et),N(j*.105,.114,.055,.076,.092,.139,xs),N(j*.108,.199,-.026,.061,.14,.066,et);L(-.117,.295,0,.123,.064,.148,Se),L(.117,.295,0,.123,.064,.148,Se),N(0,.64,-.006,.288,.68,.193,xs,Bi),N(0,1.08,-.012,.33,.52,.201,bi,Bi);for(let j=0;j<6;j++)for(let X of[-.178,.175]){let ot=.891+j*.068,ut=.266+.012*j;L(0,ot,X,ut,.049,.044,j%2?wi:bi);for(let Rt of[-1,1])L(Rt*ut*.34,ot,X+Math.sign(X)*.027,.023,.024,.016,Se)}for(let j of[-1,1])N(j*.192,1.25,-.004,.113,.139,.151,bi),N(j*.216,1.254,.064,.088,.072,.089,wi),N(j*.202,1.025,.06,.094,.212,.086,xs,bt,0,j*.26),N(j*.109,.848,.178,.043,.066,.059,_s);L(0,.871,.035,.347,.091,.315,bi),L(0,.876,.199,.092,.057,.032,Se),N(0,1.357,.004,.064,.074,.061,si),N(0,1.515,.03,.106,.133,.105,_s),N(0,1.48,.112,.032,.049,.036,si);for(let j of[-1,1])N(j*.107,1.512,.031,.023,.037,.026,si),L(j*.041,1.537,.126,.026,.008,.013,Oi);return N(0,1.616,.023,.116,.112,.114,Oi),N(0,1.658,.025,.129,.125,.125,bi,vs),L(0,1.611,.042,.26,.034,.251,et),N(0,1.733,.024,.047,.065,.044,bi),L(0,1.65,.145,.041,.046,.017,Se),[w,C]}function H(h,v){if(I.has(v.id))return;I.add(v.id);let w=new Ln,C=[],z=[],L=[];w.position.set(v.x,0,v.z),w.rotation.y=h[2];let N=(j,X,ot,ut,Rt,Dt,Bt,ue)=>{let ve=new mn;ve.position.set(X,ot,ut),ve.scale.set(Rt,Dt,Bt),j.add(ve);let xe=ye.gates.some(Zn=>Zn.id===v.id)?Math.floor(v.x/66)+","+Math.floor(v.z/66):"legacy",pn=ue.id+"|"+xe,rn=ii.get(pn);rn||(rn={mat:ue,parts:[],mesh:null},ii.set(pn,rn));let Yn={node:ve,batch:rn,i:rn.parts.length};rn.parts.push(Yn),L.push(Yn)};for(let j of[-1,1]){let X=new Ln;X.position.x=j*1.28,w.add(X),C.push({pivot:X,side:j});let ot=-j*.64;N(X,ot,1.657,0,1.267,2.994,.119,S),v.portal&&j===1&&N(X,-1.279,1.657,0,.061,2.994,.142,P);for(let ut of[-1,1]){let Rt=ut*.068;N(X,ot,1,Rt,1.046,1.015,.026,P),N(X,ot,2.43,Rt,1.046,1.007,.026,P);for(let Dt of[1.5,1.69,2.92])N(X,ot,Dt,Rt,1.206,.047,.081,R);for(let Dt of[-1,1])N(X,ot+Dt*.503,2.43,Rt,.031,1.02,.051,pe),N(X,ot+Dt*.491,1,Rt,.025,.99,.047,T);for(let Dt of[-.31,0,.31])N(X,ot+Dt,2.43,Rt,.031,.896,.051,R);N(X,-j*1.03,1.387,Rt,.126,.163,.052,Se),N(X,-j*1.036,1.347,ut*.107,.059,.071,.047,et)}}if(v.guardSide)for(let j of v.pair?[-1,1]:[1])z.push(U([...h,v.guardSide],j));w.updateMatrixWorld(!0),nn.push({gate:v,group:w,parts:L,angle:h[2],hinges:C,guards:z,open:0,waiting:!1,swing:1,access:"unbuilt"})}function Q(){for(let h of ii.values()){let v=new io(st,h.mat,h.parts.length);for(let w of h.parts)v.setMatrixAt(w.i,w.node.matrixWorld);v.receiveShadow=e,v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),v.boundingSphere.radius+=1.55,h.mesh=v,i.add(v)}}function it(h){for(let{pivot:v,side:w}of h.hinges)v.rotation.y=w*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:v,batch:w,i:C}of h.parts)w.mesh.setMatrixAt(C,v.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0}function M(h,v){return Ys.gates.find(w=>Math.hypot(h-w.x,v-w.z)<.15)||ye.gates.find(w=>Math.hypot(h-w.x,v-w.z)<.1)||ye.thresholds.filter(w=>Math.hypot(h-w.x,v-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function F(h,v,w,C=!1){for(let z of nn){if(!z.open&&!z.waiting&&Math.abs(z.gate.x-h)>4.4&&z.access!=="portal"||!z.open&&!z.waiting&&Math.abs(z.gate.z-v)>4.4&&z.access!=="portal")continue;let L=Vh(h,v,z.gate,z.waiting),N=z.access==="open"&&(L.near||!L.clear&&z.open>.55);if(N&&!z.waiting&&z.open<.02){let X=(h-z.gate.x)*Math.sin(z.angle)+(v-z.gate.z)*Math.cos(z.angle);z.swing=z.gate.id==="cabinet"||X<=0?1:-1}z.waiting=N;let j=I0(z.open,N,w,Hh||C);z.open!==j&&(z.open=j,it(z))}}function G(h,v){return nn.every(w=>{let C=w.gate;if(Math.abs(C.x-h)>3.2||Math.abs(C.z-v)>3.2)return!0;let z=Vh(h,v,C);return(C.id==="cross"||C.id==="screen")&&Math.abs(z.along)<.19&&Math.abs(z.cross)>1.23&&Math.abs(z.cross)<Ys.w+.06?!1:(w.access==="open"&&w.open>=.78||z.clear)&&w.guards.every(([N,j])=>Math.hypot(h-N,v-j)>.27)})}wn([0,9.3,0]),wn([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])ge(-.1,h,h+8);ge(4.3,-12.95,6),ge(8.35,-12.95,7);let J=y("#625e57",o,.86),B=y("#536a69",o,.86);function tt(h,v,w,C,z,L=!1){if(C<.33||z<.44)return;let N=(X,ot,ut,Rt,Dt,Bt,ue=0)=>Y(h+(L?ot:X),w+ue,v+(L?X:ot),L?Dt:Rt,ut,L?Rt:Dt,Bt);N(0,0,.048,z*.64,C,J);for(let X of[-1,1])N(X*z*.33,0,.071,.085,C,B,-.014),N(X*z*.371,0,.094,.035,C,pe,-.022);let j=Math.max(1,Math.floor(C/2.8));for(let X=0;X<j;X++){let ot=(X+.5)*C/j-C*.5;N(0,ot,.088,z*.71,.175,R,-.017),N(0,ot,.096,z*.59,.047,B,-.021)}}Y(0,4.56,-2.66,4.7,.26,24.8,R),Y(6.26,4.56,-12.95,8.1,.26,4.6,R),tt(0,-2.57,4.404,23.72,4.4),tt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let v=9.18-.714*h;Y(0,4.35,v,4.66,.136,.105,h%4===0?b:T),h%4===0&&Y(0,4.22,v,4.68,.07,.25,R)}for(let h=0;h<12;h++){let v=2.24+h*.707;Y(v,4.35,-12.95,.1,.133,4.64,h%4===0?b:T),h%4===0&&Y(v,4.24,-12.95,.19,.09,4.56,R)}let at=y("#737d81",a);m("stone.webp",[at],{bump:.012,repeatX:8,repeatY:8}),Y(6.8,-.52,3.6,8.9,.61,20.5,at),Y(6.77,-.534,-8.7,8.91,.54,4.35,at);let ct=y("#aeaa9b",a,.61),gt=y("#686c6c",a,.8),yt=document.createElement("canvas");yt.width=256,yt.height=128;let St=yt.getContext("2d"),ft=St.createLinearGradient(0,0,256,128);ft.addColorStop(0,"#1c3032"),ft.addColorStop(.52,"#304448"),ft.addColorStop(1,"#243c40"),St.fillStyle=ft,St.fillRect(0,0,256,128);for(let h=0;h<320;h++){let v=s(h+4)*256,w=s(h+25)*128,C=6+s(h+378)*26;St.strokeStyle=h%4?"#99bbc115":"#e7d4a924",St.lineWidth=.25+s(h+51)*.65,St.beginPath(),St.moveTo(v,w),St.quadraticCurveTo(v+C*.6,w+1.6,v+C,w-.47),St.stroke()}let wt=new Vn(yt);wt.colorSpace=Ve,wt.wrapS=wt.wrapT=xi,wt.repeat.set(2.2,1.8);let Lt=(h,v,w,C)=>Y((h.x0+h.x1)*.5,v,(h.z0+h.z1)*.5,h.x1-h.x0,w,h.z1-h.z0,C),Nt=hn.bounds,Ut=hn.pool,jt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...jt,x1:Ut.x0},{...jt,x0:Ut.x1},{x0:Ut.x0,x1:Ut.x1,z0:jt.z0,z1:Ut.z0},{x0:Ut.x0,x1:Ut.x1,z0:Ut.z1,z1:jt.z1}])Lt(h,-.34,.34,at);Ht.push(Nt),lt.push(Ut,...hn.lawns);for(let h of hn.lawns)Lt(h,-.045,.106,Me);let qt=V0(i,Ut,wt,{lit:e}),me=y("#c0b9ab",a,.77),ce=y("#928773",a,.83),Ze=y("#a1865f",a,.71,.13),Ge=y("#8b7c65",a,.89),je=new Gn(.093,.099,1,16),Ji=new Xi(1,8,6);function ze(h,v,w,C){Mt(h,v,w,.99,.029,.99,Ge,0,je,Math.PI/2),Mt(h,v,w+C*.021,.027,.03,.023,Ze,0,bt);for(let z=0;z<5;z++){let L=z*Math.PI*2/5;Mt(h+Math.cos(L)*.045,v+Math.sin(L)*.045,w+C*.022,.028,.015,.016,Ze,0,Ji,0,L)}}let En=new Gn(.071,.109,1,6),Wn=new Gn(.087,.054,1,8);function sn(h,v,w,C,{bridge:z=!1,height:L=.43,finish:N=()=>0}={}){let j=w-h,X=C-v,ot=Math.hypot(j,X);if(ot<.075)return;let ut=-Math.atan2(X,j),Rt=j/ot,Dt=X/ot,Bt=z?.5:.65,ue=Math.max(1,Math.round(ot/Bt)),ve=ot/ue,xe=(L-.119)/.311,pn=rn=>.119+(rn-.119)*xe;for(let rn=0;rn<ue;rn++){let Yn=(rn+.5)*ve,Zn=h+Yn*Rt,Ci=v+Yn*Dt,pu=N(Zn,Ci),mu=z?Math.atan2(N(Zn+.015,Ci)-N(Zn-.015,Ci),.03):0;Mt(Zn,pu+L,Ci,ve+(z?.012:.003),.101,.129,me,ut,st,0,mu),Mt(Zn,pu+L-.067,Ci,ve-.009,.035,.109,ce,ut,st,0,mu),Mt(Zn,pu+.119,Ci,ve-.011,.059,.139,ct,ut,st,0,mu);for(let gg of[-1,1]){let zd=Yn+gg*ve*.24,yc=h+zd*Rt,Mc=v+zd*Dt,gu=N(yc,Mc);Mt(yc,gu+pn(.204),Mc,.98,.131*xe,.98,me,ut,En),Mt(yc,gu+pn(.284),Mc,1,.088*xe,1,ce,ut,Wn),Y(yc,gu+pn(.352),Mc,.111,.075*xe,.111,ct,ut)}}for(let rn of[0,ot]){let Yn=h+rn*Rt,Zn=v+rn*Dt,Ci=N(Yn,Zn);Y(Yn,Ci+.096,Zn,.24,.14,.24,ct,ut),Y(Yn,Ci+L*.56,Zn,.183,L*.76,.183,me,ut),Y(Yn,Ci+L+.032,Zn,.235,.079,.235,ce,ut),Mt(Yn,Ci+L+.113,Zn,.106,.074,.106,me,ut,bt)}}let Ie=hn.bridges[0],Ei=(Ie.z0+Ie.z1)/2,$i=Ie.z1-Ie.z0;for(let h of[Ut.x0,Ut.x1]){let v=(Ut.z0+Ut.z1)/2,w=Ut.z1-Ut.z0,C=h===Ut.x0?.062:-.062;Y(h,-.258,v,.29,.61,w+.13,gt),Y(h,.056,v,.291,.113,w+.18,ct),Y(h,.118,v,.326,.047,w+.18,ce);for(let[z,L]of[[Ut.z0+.2,Ie.z0-.43],[Ie.z1+.39,-10.51],[-9.21,Ut.z1-.21]])sn(h+C,z,h+C,L)}for(let h of[Ut.z0,Ut.z1]){let v=(Ut.x0+Ut.x1)*.5,w=Ut.x1-Ut.x0,C=h===Ut.z0?.073:-.073;Y(v,-.258,h,w,.6,.24,gt),Y(v,.057,h,w-.19,.112,.29,ct),Y(v,.116,h,w-.23,.047,.31,ce),sn(Ut.x0+.24,h+C,Ut.x1-.24,h+C)}Ft(Ie,Xs);let od=21,Qa=(Ie.x1-Ie.x0)/od;for(let h=0;h<od;h++){let v=Ie.x0+(h+.5)*Qa,w=Xs(v,Ei),C=Math.atan2(Xs(v+.01,Ei)-Xs(v-.01,Ei),.02);Mt(v,w-.209,Ei,Qa+.022,.362,$i+.3,gt,0,st,0,C);for(let z of[Ie.z0-.155,Ie.z1+.155])Mt(v,w-.062,z,Qa-.013,.173,.129,h%4?ct:me,0,st,0,C),Mt(v,w+.028,z,Qa+.004,.044,.159,ce,0,st,0,C),h%3===1&&ze(v,w-.033,z+(z>Ei?.071:-.071),z>Ei?1:-1)}for(let h of[Ie.z0-.106,Ie.z1+.106]){let v=C=>Xs(C,Ei),w=[Ie.x0+.05,Ie.x0+1.5,(Ie.x0+Ie.x1)*.5,Ie.x1-1.5,Ie.x1-.05];sn(w[0],h,w.at(-1),h,{bridge:!0,height:.69,finish:v});for(let C of w.slice(1,-1)){let z=v(C);Y(C,z+.379,h,.162,.757,.206,me),Y(C,z+.749,h,.224,.098,.253,ce),Mt(C,z+.831,h,.122,.109,.122,me,0,bt)}}function Xn(h,v,w,C){Y(h,-.05,v,w+.6,.42,C+.75,nt),Y(h,1.53,v,w,2.7,C,vt);let z=v+C/2+.065;for(let N=-Math.floor(w/2);N<=Math.floor(w/2);N+=2)Y(h+N,1.43,z,.15,2.63,.18,S),Ot([h+N+.82,z,Math.PI],1.28,1.71,.76,!0);let L=Math.atan2(1.06,C/2);for(let N of[-1,1])Mt(h,3.34,v+N*C*.26,w+.85,.16,Math.hypot(C/2,1.06)+.65,k,0,st,N*L),Y(h,2.83,v+N*(C/2+.35),w+.94,.16,.17,E);Y(h,3.91,v,w+.46,.17,.15,E)}let tc=document.createElement("canvas");tc.width=512,tc.height=128;let pi=tc.getContext("2d");pi.fillStyle="#938e80",pi.fillRect(0,0,512,128),pi.globalAlpha=.38,pi.drawImage(a.image,0,0,512,128),pi.globalAlpha=1;for(let h=0;h<2;h++){let v=h*64,w=h*64;for(let C=-1;C<4;C++){let z=C*128+w;pi.fillStyle=C%3?"#615b5015":"#e0d7b921",pi.fillRect(z,v,128,64),pi.fillStyle="#504b413e",pi.fillRect(z,v,128,2),pi.fillRect(z,v,2,64),pi.fillStyle="#d5cec01f",pi.fillRect(z+2,v,1,64)}}let Ao=new Vn(tc);Ao.colorSpace=Ve,Ao.wrapS=Ao.wrapT=xi,Ao.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());let H0=y("#ada99e",Ao,.94,0,{side:cn}),ec=[],ad=[],cd=[];function W0(h,v,w,C){for(let z of[-1,1]){let L=z*.218,N=.035,j=.375,X=w*.5,ot=ec.length/3,ut=C?h-X:v-X,Rt=ut+w;C?ec.push(ut,N,v+L,Rt,N,v+L,ut,j,v+L,Rt,j,v+L):ec.push(h+L,N,ut,h+L,N,Rt,h+L,j,ut,h+L,j,Rt),ad.push(ut/2.86,0,Rt/2.86,0,ut/2.86,1,Rt/2.86,1),cd.push(ot,ot+1,ot+2,ot+2,ot+1,ot+3)}}function X0(){let h=new qe;h.setIndex(cd),h.setAttribute("position",new fe(ec,3)),h.setAttribute("uv",new fe(ad,2)),h.computeVertexNormals();let v=new Ce(h,H0);v.receiveShadow=e,i.add(v)}function ld(h,v,w,C){if(w<.08)return;let z=(N,j,X,ot,ut,Rt)=>Y(h+(C?N:0),j,v+(C?0:N),C?X:ut,ot,C?ut:X,Rt);z(0,.202,w,.4,.408,nt),W0(h,v,w,C),z(0,.415,w,.087,.445,ct),z(0,2.38,w,.051,.365,P),z(0,2.528,w+.035,.073,.485,T);for(let N of[-1,1])Y(h+(C?0:N*.255),2.581,v+(C?N*.255:0),C?w+.04:.14,.07,C?.14:w+.04,E);let L=Math.floor(w/3.25);for(let N=1;N<=L;N++)z((N/(L+1)-.5)*w,.21,.115,.38,.451,ct)}function He(h,v,w){let C=(v+w)/2,z=w-v;Y(h,1.18,C,.29,2.52,z,vt),ld(h,C,z,!1),Y(h,2.52,C,.53,.17,z+.12,k),Y(h-.13,2.43,C,.17,.061,z+.1,E)}function Oe(h,v,w){let C=(v+w)/2,z=w-v;Y(C,1.18,h,z,2.52,.29,vt),ld(C,h,z,!0),Y(C,2.52,h,z+.12,.17,.53,k),Y(C,2.42,h+.13,z+.1,.058,.17,E)}let Co=hn.exits.east,Pr=hn.exits.south,Ro=hn.exits.north;He(Nt.x1+.3,Nt.z0,Co.z-1.42),He(Nt.x1+.3,Co.z+1.42,Nt.z1),Oe(Nt.z1-.24,Nt.x0,Pr.x-1.42),Oe(Nt.z1-.24,Pr.x+1.42,Nt.x1+.34),Oe(Nt.z0-.23,Nt.x0,Ro.x-1.42),Oe(Nt.z0-.23,Ro.x+1.42,Nt.x1+.34),He(Nt.x0+.225,Nt.z0,-14.91),He(Nt.x0+.225,-10.97,Nt.z1);function on(h,v,w,C=!1,z={}){let L=[h,v,w];wn(L,{outer:!0,open:C,...z});let N=Math.cos(w),j=-Math.sin(w);for(let X of[-1,1])mt(h+X*1.76*N,v+X*1.76*j,4.03);for(let X=-2;X<=2;X++){let ot=X*.22;pt(L,0,4.512-Math.abs(X)*.123,ot,4.31+Math.abs(X)*.14,.122,.277,k)}pt(L,0,4.67,0,4.48,.082,.15,E),pt(L,0,4.09,0,4.1,.15,.916,b)}on(Nt.x1+.26,Co.z,Math.PI/2,!0),on(Pr.x,Nt.z1-.17,0,Pr.open,{id:"yardSouth",label:Pr.label}),on(Ro.x,Nt.z0-.16,Math.PI,Ro.open,{id:"yardNorth",label:Ro.label});let Ki=[Nt.x1+.26,Co.z,Math.PI/2],nc=y("#a78350",null,.61,.29),q0=y("#4e382c",o,.69);pt(Ki,0,3.98,-.53,2.038,.78,.145,q0),pt(Ki,0,3.982,-.61,1.77,.753,.032,Jt);for(let h of[3.59,4.37])pt(Ki,0,h,-.608,2.11,.039,.096,nc);for(let h of[-1,1]){let v=h*1.196;pt(Ki,v,3.945,-.57,.246,.63,.089,S),pt(Ki,v,4.31,-.567,.332,.07,.155,nc),pt(Ki,h*1.56,4.22,-.427,.294,.13,.28,b),pt(Ki,h*1.56,4.13,-.431,.225,.06,.237,nc),pt(Ki,h*1.57,3.65,-.396,.401,.12,.27,P)}for(let h=0;h<12;h++){let v=(h-5.5)*.291;pt(Ki,v,4.315,-.654,.093,.083,.05,[b,nc,T][h%3])}let Wh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,v,w]of e?Wh:[Wh[0],Wh[3]]){let C=new Ca("#ffbb78",w,5.6,2);C.position.set(h,1.71,v),i.add(C),Tt(h+.38,.012,v,1.24,l,!1,.73,.11)}let Y0=new Ns(1,1),Z0=y("#4e5441",a,.99),J0=y("#5c584c",a,.96);for(let h of hn.trees){for(let v=0;v<7;v++){let w=v*2.399+h.variant*.58,C=.14+s(v+h.variant*27)*.11,z=h.x+Math.cos(w)*C,L=h.z+Math.sin(w)*C;Mt(z,.038,L,.093+s(v+19)*.043,.071+s(v+10)*.055,.084,v%3?J0:Z0,w,Y0,.16,.22)}Tt(h.x,.019,h.z,2.14,l,!1,.67,.34)}let hd=Gm({block:Mt,surface:y,stone:a,wood:o});function ys(h,v){hd(h,v),Tt(h,.028,v,3.63,c,!0,.77)}for(let[h,v]of hn.posts)ys(h,v);let kn=Sn.bounds,Xh=kn.x1+.19,qh=kn.z0-.18,Yh=kn.z1+.18;function Rn(h,v,w,C,z=!1){let L=v===C,N=L?w-h:C-v,j=(h+w)*.5,X=(v+C)*.5;Y(j,1.9,X,L?N:.185,3.8,L?.185:N,vt),Y(j,.49,X,L?N:.214,.78,L?.214:N,R),Y(j,.91,X,L?N:.227,.084,L?.227:N,P);let ot=Math.max(1,Math.floor(N/1.13));if(N>.39)for(let ut=0;ut<ot;ut++)for(let Rt of[-.118,.118]){let Dt=((ut+.5)/ot-.5)*N,Bt=N/ot-.091;Y(j+(L?Dt:Rt),.47,X+(L?Rt:Dt),L?Bt:.043,.47,L?.043:Bt,P),Y(j+(L?Dt:Rt*1.22),.47,X+(L?Rt*1.22:Dt),L?Bt-.068:.018,.36,L?.018:Bt-.068,R)}for(let ut of[3.51,3.65,3.87])Y(j,ut,X,L?N:.22,.075,L?.22:N,ut===3.65?Te:P);if(!z)for(let[ut,Rt]of[[.23,1],[.77,-1]]){let Dt=L?h+N*ut:h,Bt=L?v:v+N*ut,ue=Math.min(1.05,N*.36);Y(Dt,2.035,Bt,L?ue:.226,1.35,L?.226:ue,R);let ve=L?[Dt,Bt+.173,Math.PI]:[Dt+.173,Bt,-Math.PI/2],xe=L?[Dt,Bt-.173,0]:[Dt-.173,Bt,Math.PI/2];Ot(ve,ue-.11,1.29,1.39,!0),Ot(xe,ue-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Rn(...h);function Js(h,v,w,C){let z=j=>Array.from(new Set(h.flatMap(X=>[X[j+"0"],X[j+"1"]]))).sort((X,ot)=>X-ot),L=z("x"),N=z("z");for(let j=1;j<L.length;j++)for(let X=1;X<N.length;X++){let[ot,ut,Rt,Dt]=[L[j-1],L[j],N[X-1],N[X]],Bt=(ot+ut)*.5,ue=(Rt+Dt)*.5;h.some(ve=>$e(ve,Bt,ue))&&Lt({x0:ot,x1:ut,z0:Rt,z1:Dt},v,w,C)}}let ud=Sn.approach.slice(0,4);Ht.push(...Sn.approach),Js(ud,4.14,.28,R),tt(37.22,-12.95,4.017,4.77,2.45,!0),tt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let v=0;v<8;v++){let w=34.55+(h+.5)*1.01,C=-19.12+(v+.5)*1;if(!ud.some(L=>$e(L,w,C)))continue;Y(w,4,C,1.02,.105,.17,(v+h)%4===0?S:T)}for(let[h,v,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])ge(h,v,w);Ht.push(kn),lt.push(...Sn.lawns);for(let h of Sn.lawns)Lt(h,-.045,.106,Me);He(kn.x0-.16,kn.z0,-18.8),He(kn.x0-.16,-16.08,kn.z1),on(kn.x0-.13,Sn.entries.toCourt.z,Math.PI/2,!0);let Io=Sn.exits.east,Po=Sn.exits.north,Lo=Sn.exits.south;He(Xh,kn.z0,Io.z-1.42),He(Xh,Io.z+1.42,kn.z1),Oe(qh,kn.x0,Po.x-1.42),Oe(qh,Po.x+1.42,kn.x1+.19),Oe(Yh,kn.x0,Lo.x-1.42),Oe(Yh,Lo.x+1.42,kn.x1+.19),on(Xh,Io.z,Math.PI/2,Io.open),on(Po.x,qh,Math.PI,Po.open,{id:"residenceNorth",label:Po.label}),on(Lo.x,Yh,0,Lo.open,{id:"residenceSouth",label:Lo.label}),Xn(47.22,-28.54,8.63,3.71),Xn(60.35,-4.75,6.65,3.66);for(let[h,v]of Sn.posts)ys(h,v);let ri=_n.bounds,Lr=_n.northGate,zo=_n.eastGate,Zh=ri.z0-.18,Jh=ri.z1+.18,$h=ri.x1+.18,Kh=ri.x0-.15,Do=54.34,fd=52.92,dd=55.76;Ht.push(..._n.approach),Js(_n.approach,4.18,.24,R),tt(Do,-28.05,4.061,5.27,2.67);for(let h of[fd,dd])Rn(h,-31,h,-24.83);for(let h=0;h<6;h++){let v=-30.61+h*1.03;Y(Do,4.03,v,2.91,.132,.179,h%2?T:b)}ge(Do,-28.16,18),Ht.push(ri),lt.push(..._n.lawns);for(let h of _n.lawns)Lt(h,-.045,.106,Me);Oe(Jh,ri.x0,fd),Oe(Jh,dd,ri.x1),on(Do,Jh,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Oe(Zh,ri.x0,Lr.x-1.42),Oe(Zh,Lr.x+1.42,ri.x1),He($h,ri.z0,zo.z-1.42),He($h,zo.z+1.42,ri.z1),on(Lr.x,Zh,Math.PI,Lr.open,{id:"northCourtNorth",label:Lr.label}),on($h,zo.z,Math.PI/2,zo.open,{id:"northCourtEast",label:zo.label});let Uo=_n.westGate;He(Kh,ri.z0,Uo.z-1.42),He(Kh,Uo.z+1.42,ri.z1),on(Kh,Uo.z,-Math.PI/2,Uo.open,{id:"northCourtWest",label:Uo.label});for(let h=0;h<_n.arcade.length;h++){let v=_n.arcade[h];if(mt(46.1,v,3.81),mt(47.24,v,3.81),_n.arcade[h+1]-v<2.1){let w=v+.98;yn(46.14,w,1.96),Y(46.64,4.35,w,1.73,.27,2,R),Y(46.64,4.52,w,2.06,.17,2.05,k)}}Xn(47.47,-47.33,8.95,3.92),Xn(60.49,-48.16,8.48,3.89);for(let[h,v]of _n.posts)ys(h,v);let Xe=en.bounds,un=en.pond,zr=en.northGate,$s=en.eastGate,ic=en.entry.x,pd=52.88,md=55.8;Ht.push(...en.approach),Js(en.approach,4.23,.23,R),tt(ic,-48.46,4.114,6.37,2.63);for(let h of[pd,md])Rn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let v=-50.94+h*1.03;Y(ic,4.07,v,2.87,.135,.178,h%3?T:b)}ge(ic,-48.23,21),Oe(Xe.z1+.15,Xe.x0,pd),Oe(Xe.z1+.15,md,Xe.x1),on(ic,Xe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Oe(Xe.z0-.18,Xe.x0,zr.x-1.42),Oe(Xe.z0-.18,zr.x+1.42,Xe.x1+.19),He(Xe.x1+.18,Xe.z0,$s.z-1.42),He(Xe.x1+.18,$s.z+1.42,Xe.z1),He(Xe.x0-.16,Xe.z0,Xe.z1),on(zr.x,Xe.z0-.18,Math.PI,zr.open,{id:"gardenNorth",label:zr.label}),on(Xe.x1+.18,$s.z,Math.PI/2,$s.open,{id:"gardenEast",label:$s.label});let Ks=new oo;Ks.moveTo(Xe.x0,-Xe.z0),Ks.lineTo(Xe.x1,-Xe.z0),Ks.lineTo(Xe.x1,-Xe.z1),Ks.lineTo(Xe.x0,-Xe.z1),Ks.closePath();let gd=new lr;gd.absellipse(un.x,-un.z,un.rx+.08,un.rz+.08,0,Math.PI*2,!0),Ks.holes.push(gd);let xd=new ba(Ks,42),sc=xd.attributes.uv;for(let h=0;h<sc.count;h++)sc.setXY(h,sc.getX(h)*.12,sc.getY(h)*.12);let rc=new Ce(xd,Me);rc.rotation.x=-Math.PI*.5,rc.position.y=.008,rc.receiveShadow=e,i.add(rc);let $0=Gh(i,{x:un.x,z:un.z,rx:un.rx+.045,rz:un.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},wt,{lit:e}),K0=new Ns(1,1);for(let[h,v,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let C=un.x+Math.cos(h)*(un.rx-.22),z=un.z+Math.sin(h)*(un.rz-.27);Mt(C,w*.27-.077,z,v,w*.68,v*.81,h>2&&h<3?nt:ct,h,K0,.12,.34)}for(let h=0;h<56;h++){let v=h/56*Math.PI*2,w=(h+1)/56*Math.PI*2,C=un.x+Math.cos(v)*(un.rx+.105),z=un.x+Math.cos(w)*(un.rx+.105),L=un.z+Math.sin(v)*(un.rz+.105),N=un.z+Math.sin(w)*(un.rz+.105),j=Math.hypot(z-C,N-L),X=-Math.atan2(N-L,z-C),ot=(C+z)*.5,ut=(L+N)*.5;Y(ot,-.163,ut,j+.02,.25,.174,nt,X),Y(ot,-.029,ut,j+.009,.132,.197,h%5===0?nt:ct,X),Y(ot,.043,ut,j+.004,.031,.15,me,X)}let j0=y("#c0bcab",Ct,.94,0,{side:cn});function _d(h){for(let v of h.paths){let w=[],C=[],z=[];for(let j=0;j<v.length;j++){let[X,ot]=v[j],[ut,Rt]=v[Math.max(0,j-1)],[Dt,Bt]=v[Math.min(v.length-1,j+1)],ue=Math.hypot(Dt-ut,Bt-Rt),ve=h.pathHalfWidth;for(let xe of[-1,1]){let pn=X+(Bt-Rt)/ue*ve*xe,rn=ot-(Dt-ut)/ue*ve*xe;w.push(pn,.026,rn),C.push(pn/4.24,-rn/4.24)}if(j>0){let xe=j*2;z.push(xe-2,xe-1,xe,xe,xe-1,xe+1)}}let L=new qe;L.setIndex(z),L.setAttribute("position",new fe(w,3)),L.setAttribute("uv",new fe(C,2)),L.computeVertexNormals();let N=new Ce(L,j0);N.receiveShadow=e,i.add(N)}}_d(en);let jh=en.pavilion,Qh=jh.x,tu=jh.z,Ms=(h,v,w,C,z)=>{let L=new Ce(new Gn(v,w,C,6),z);L.rotation.y=Math.PI/6,L.position.set(Qh,h,tu),L.castShadow=e,L.receiveShadow=e,i.add(L)};Ms(-.04,2.38,2.41,.1,ct),Ms(.01,2.35,2.39,.06,nt);for(let[h,v]of jh.columns)mt(h,v);Ms(4.24,2.61,2.62,.16,Te),Ms(4.38,2.86,2.89,.12,E),Ms(4.55,2.98,3.12,.213,k),Ms(4.89,2.35,2.98,.49,k),Ms(5.34,1.08,2.36,.41,k),Ms(5.62,.4,1.08,.22,E),Z(Qh,5.88,tu,.115,.39,W),ge(Qh,tu,26);for(let[h,v]of en.lamps)ys(h,v);let oc=new Ns(1,1);for(let[h,v]of en.rocks.entries())Mt(v.x,v.h*.34,v.z,v.r,v.h*.67,v.r*.77,h%2?nt:ct,h*.86,oc,.19,.28);Xn(48.05,-75.25,8.8,4),Xn(60.16,-75.14,8.9,3.85);let Tn=ti.bounds,Q0=ti.approach,Fe=ti.water,mi=ti.bridge,Dr=Tn.x0-.16,js=Tn.x1+.18,No=$s.z;Ht.push(Q0);for(let h of[No-1.41,No+1.41])Oe(h,$s.x,Dr);He(Dr,Tn.z0,No-1.42),He(Dr,No+1.42,Tn.z1),on(Dr,No,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Oe(Tn.z0-.16,Dr,js),Oe(Tn.z1+.16,Dr,js);let Ti=ti.eastGate;He(js,Tn.z0,Ti.z-1.42),He(js,Ti.z+1.42,Tn.z1);let ac=(h,v,w,C)=>Y((h+v)/2,-.019,(w+C)/2,v-h,.052,C-w,Me);ac(Tn.x0,Fe.x0,Tn.z0,Tn.z1),ac(Fe.x1,Tn.x1,Tn.z0,Tn.z1),ac(Fe.x0,Fe.x1,Tn.z0,Fe.z0),ac(Fe.x0,Fe.x1,Fe.z1,Tn.z1);let tg=Gh(i,{x:(Fe.x0+Fe.x1)*.5,z:(Fe.z0+Fe.z1)*.5,rx:(Fe.x1-Fe.x0)*.5,rz:(Fe.z1-Fe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},wt,{lit:e});for(let h of[Fe.x0,Fe.x1])for(let[v,w]of[[Fe.z0,mi.z0],[mi.z1,Fe.z1]]){let C=Math.ceil((w-v)/.76),z=(w-v)/C,L=h===Fe.x0?1:-1;for(let j=0;j<C;j++){let X=v+(j+.5)*z;Y(h,-.137,X,.22,.21,z+.005,nt),Y(h+L*.025,-.03,X,.215,.164,z-.013,j%4?ct:nt),Y(h+L*.025,.06,X,.235,.034,z-.006,me)}let N=h+L*.09;sn(N,v+.23,N,v+Math.min(1.63,(w-v)*.41),{height:.38}),sn(N,w-Math.min(1.74,(w-v)*.42),N,w-.24,{height:.38})}for(let h of[Fe.z0,Fe.z1]){let v=(Fe.x0+Fe.x1)*.5;Y(v,-.048,h,Fe.x1-Fe.x0,.22,.22,ct),Y(v,.064,h,Fe.x1-Fe.x0+.1,.035,.23,me),sn(Fe.x0+.13,h,Fe.x1-.13,h,{height:.38})}_d(ti),Ft(mi,Tr);let cc=(mi.z0+mi.z1)/2,eg=mi.z1-mi.z0,eu=18,nu=(mi.x1-mi.x0)/eu;for(let h=0;h<eu;h++){let v=mi.x0+(h+.5)*nu,w=Tr(v,cc),C=Math.atan2(Tr(v+.01,cc)-Tr(v-.01,cc),.02);Y(v,w-.18,cc,nu+.016,.31,eg+.21,nt,0,st,0,C);for(let z of[mi.z0-.077,mi.z1+.077])Y(v,w+.27,z,nu+.012,.113,.126,ct,0,st,0,C),(h%4===0||h===eu-1)&&Y(v,w+.143,z,.123,.36,.15,nt)}for(let[h,v]of ti.lamps)ys(h,v);for(let[h,v]of ti.rocks.entries())Mt(v.x,v.h*.39,v.z,v.r,v.h*.71,v.r*.85,h%2?nt:ct,h*.86,oc,.19,.28);let qn=Ar,ie=qn.frame;on(js,Ti.z,Math.PI/2,Ti.open,{id:"eastGardenEast",label:Ti.label}),Ht.push(...qn.arms);let ng=[{x0:Ti.x-.14,x1:ie.west+.02,z0:ie.neckNorth-.18,z1:ie.neckSouth+.2},{x0:ie.west-.18,x1:ie.east+.2,z0:ie.north-.14,z1:ie.south+.17}];Js(ng,4.52,.23,R),Rn(Ti.x,ie.neckNorth,ie.west,ie.neckNorth),Rn(Ti.x,ie.neckSouth,ie.west,ie.neckSouth),Oe(ie.south,ie.west,ie.east),He(ie.east,ie.north,ie.south);let lc=ie.south-ie.north,hc=(ie.north+ie.south)/2;Y(ie.east,3.54,hc,.265,1.96,lc,vt),Y(ie.east-.155,3.94,hc,.128,.21,lc,R),Y(ie.east-.18,3.86,hc,.07,.042,lc,pe),Y(ie.east-.16,2.77,hc,.08,.102,lc,P);for(let h=0;h<qn.bays.length;h++){let v=qn.bays[h];mt(ie.west,v),h&&yn(ie.west,(v+qn.bays[h-1])/2,v-qn.bays[h-1]);let w=[ie.east-.14,v,Math.PI/2];pt(w,0,1.52,.143,1.72,1.79,.154,R),Ot(w,1.58,1.27,1.03,!0)}let uc=ie.west+.03,ig=[[ie.north,ie.neckNorth],[ie.neckSouth,ie.south]];for(let[h,v]of ig){if(v-h<.25)continue;let w=(h+v)*.5,C=v-h;Y(uc,.143,w,.38,.28,C,nt),Y(uc,.8,w,.225,.129,C,P),Y(uc,.34,w,.19,.09,C,R);let z=Math.floor(C/.47);for(let L=0;L<z;L++)Y(uc,.57,h+(L+.5)*C/z,.1,.46,.104,L%5===0?S:P)}for(let h=0;h<15;h++){let v=ie.north+.54+h*1.22;Y(ie.center,4.21,v,3.54,.15,.143,h%3?T:b)}for(let[h,v]of qn.lanterns.entries())ge(ie.center,v,31+h);ge(91.37,Ti.z,30);let iu=ie.south-ie.north+.52,fc=(ie.north+ie.south)/2;for(let h of[-1,1]){let v=ie.center+h*1.03;Mt(v,4.91,fc,2.24,.19,iu,k,0,st,0,-h*.345),Y(ie.center+h*2.087,4.57,fc,.108,.13,iu+.07,E),Y(91.91,4.64,Ti.z+h*1.72,4.95,.15,.16,k)}Y(ie.center,5.25,fc,.198,.16,iu+.2,E),tt(ie.center,fc,4.343,ie.south-ie.north-.49,ie.east-ie.west-.19),Oe(ie.north,ie.west-.05,qn.end.x-1.42),Oe(ie.north,qn.end.x+1.42,ie.east+.05),on(qn.end.x,qn.end.z,Math.PI,qn.end.open,{id:"sideGalleryNorth",label:qn.end.label}),Y(92.1,-.07,-74.7,5.32,.14,14.95,Me),He(js,ie.north,Tn.z0-.16),Oe(ie.north,js,ie.west-.04),Xn(106.6,-86.86,7.4,4.1);function dc(h,v,{room:w=!1,id:C,label:z}={}){for(let[L,N,j,X,ot]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ut=v.filter(Bt=>Bt.side===L).sort((Bt,ue)=>Bt.axis-ue.axis),Rt=(Bt,ue)=>{if(!(ue-Bt<.025))if(w){ot==="z"?Rn(Bt,N,ue,N):Rn(N,Bt,N,ue);let ve=ot==="z",xe=(Bt+ue)*.5;Y(ve?xe:N,3.98,ve?N:xe,ve?ue-Bt:.204,.4,ve?.204:ue-Bt,R),Y(ve?xe:N,4.11,ve?N:xe,ve?ue-Bt:.234,.046,ve?.234:ue-Bt,pe)}else ot==="z"?Oe(N,Bt,ue):He(N,Bt,ue)},Dt=j;for(let Bt of ut){Rt(Dt,Math.max(j,Bt.axis-1.42)),Dt=Bt.axis+1.42;let ue=ot==="z"?Bt.axis:N,ve=ot==="z"?N:Bt.axis,xe=L==="n"?Math.PI:L==="s"?0:L==="e"?Math.PI/2:-Math.PI/2;Bt.skip||on(ue,ve,xe,Bt.open,{id:w?C:C&&`${C}:${L}:${Bt.axis}`,label:Bt.label||z,requires:Bt.requires})}Rt(Dt,X)}}function vd(h,v=!1){Ht.push(...h.arms),Js(h.arms,4.32,.22,R);let w=[...new Set(h.arms.flatMap(X=>[X.x0,X.x1]))].sort((X,ot)=>X-ot),C=[...new Set(h.arms.flatMap(X=>[X.z0,X.z1]))].sort((X,ot)=>X-ot),z=(X,ot)=>h.arms.some(ut=>X>ut.x0&&X<ut.x1&&ot>ut.z0&&ot<ut.z1),L=(X,ot,ut)=>[0,h.line.length-1].some(Rt=>{let[Dt,Bt]=h.line[Rt],[ue,ve]=h.line[Rt?Rt-1:1];return ut==="z"?ue===Dt&&Math.abs(ot-Bt)<.6&&Math.abs(X-Dt)<=h.w:ve===Bt&&Math.abs(X-Dt)<.6&&Math.abs(ot-Bt)<=h.w}),N=(X,ot,ut)=>{if(L((ot+ut)/2,X,"z"))return;let Rt=Math.ceil((ut-ot)/4.3);for(let Dt=0;Dt<Rt;Dt++)Rn(ot+(ut-ot)*Dt/Rt,X,ot+(ut-ot)*(Dt+1)/Rt,X)},j=(X,ot,ut)=>{if(L(X,(ot+ut)/2,"x"))return;let Rt=Math.ceil((ut-ot)/4.3);for(let Dt=0;Dt<Rt;Dt++)Rn(X,ot+(ut-ot)*Dt/Rt,X,ot+(ut-ot)*(Dt+1)/Rt)};for(let X of w)for(let ot=1;ot<C.length;ot++){let ut=C[ot-1],Rt=C[ot],Dt=(ut+Rt)/2;z(X-.008,Dt)!==z(X+.008,Dt)&&j(X,ut,Rt)}for(let X of C)for(let ot=1;ot<w.length;ot++){let ut=w[ot-1],Rt=w[ot],Dt=(ut+Rt)/2;z(Dt,X-.008)!==z(Dt,X+.008)&&N(X,ut,Rt)}for(let X=1;X<h.line.length;X++){let[ot,ut]=h.line[X-1],[Rt,Dt]=h.line[X],Bt=Math.hypot(ot-Rt,ut-Dt),ue=Math.max(1,Math.floor(Bt/1.3));for(let xe=0;xe<ue;xe++){let pn=(xe+.5)/ue,rn=ot+(Rt-ot)*pn,Yn=ut+(Dt-ut)*pn;Y(rn,4.14,Yn,ot===Rt?h.w*2+.12:.17,.14,ot===Rt?.17:h.w*2+.12,xe%3===0?b:T)}v?Le.segment(ot,ut,Rt,Dt,h.w-.08,4.08,{blush:!0}):Bt>1.4&&tt((ot+Rt)/2,(ut+Dt)/2,4.192,Bt-.39,h.w*2-.21,ot!==Rt);let ve=Math.max(1,Math.floor(Bt/5.6));for(let xe=0;xe<ve;xe++){let pn=(xe+.5)/ve;ge(ot+(Rt-ot)*pn,ut+(Dt-ut)*pn,40+X+xe)}}}let yd=y("#53624f",o,.83),Md=y("#765354",o,.87),sg=y("#aa865f",o,.91);function su(h){let{x:v,z:w,w:C,d:z,kind:L}=h;if(L==="bookWall"){Y(v,1.05,w,C,1.98,.081,R);for(let N of[-1,0,1])Y(v+N*(C*.5-.056),1.01,w,.114,2,z+.06,P);for(let N of[.21,.59,1,1.43,1.89])if(Y(v,N,w,C,.071,z+.16,P),N<1.6)for(let j=0;j<11;j++){let X=v-C*.435+j*C*.086,ot=.165+j*7%5*.021;Y(X,N+.04+ot*.5,w+z*.13,.16+j%4*.025,ot,z*.7,[re,q,P,b][(j+Math.round(N*8))%4])}}else if(L==="rack"){Y(v,1.08,w,C,.16,z,R),Y(v,2.01,w,C+.12,.14,z+.1,P);for(let N of[-1,1])Y(v,1.02,w+N*(z-.11)*.5,C,2.03,.12,R);for(let N of[.23,.61,1.05,1.51])Y(v,N,w,C,.072,z,P);for(let N=0;N<8;N++){let j=w-z*.36+N*z*.103;Y(v,.84+N%2*.025,j,C*.68,.32,.115,[re,b,P][N%3]),Y(v,1.27+N%3*.035,j,C*.6,.29,.135,[re,q,P][N%3])}}else if(L==="chest")Y(v,.33,w,C,.64,z,R),Y(v,.68,w,C+.07,.11,z+.07,P),Y(v,.41,w+z*.52,C*.16,.12,.038,W);else if(L==="bed"){Y(v,.23,w,C,.39,z,R),Y(v,.46,w,C-.19,.2,z-.17,yd),Y(v-.55,.6,w+.03,C*.64,.12,z*.83,Md);for(let N of[-1,1])for(let j of[-1,1])Y(v+N*(C*.5-.07),1.25,w+j*(z*.5-.07),.13,2.5,.13,P);Y(v,2.49,w,C+.13,.14,z+.13,P),Y(v-C*.46,1.49,w,.08,1.81,z-.02,te)}else if(L==="screen"){Y(v,.12,w,C+.2,.19,z+.23,R),Y(v,1.06,w,C,1.65,z,P);for(let N=-1;N<=1;N++)Ot([v+N*C/3,w+z*.55,Math.PI],C/3-.17,1.25,.44,!0)}else{let N=L==="bench"?.46:.76;Y(v,N,w,C+.065,.12,z+.065,P);for(let j of[-1,1])for(let X of[-1,1])Y(v+j*C*.37,N*.48,w+X*z*.34,.13,N*.98,.13,R);L==="table"&&(Y(v+.37,N+.086,w+.04,.73,.041,.33,re),Y(v-.67,N+.095,w-.053,.26,.115,.23,et))}}function rg(h){let v=h.bounds,w=(v.x0+v.x1)/2,C=(v.z0+v.z1)/2,z=v.x1-v.x0,L=v.z1-v.z0;dc(v,[h.door],{room:!0,id:h.id,label:h.label}),Y(w,4.28,C,z+.66,.28,L+.51,R),Y(w,4.41,C,z+.98,.16,L+.83,b);for(let N of[-1,1]){let j=(L+1.16)*.5;Mt(w,4.93,C+N*j*.48,z+1.36,.19,j+.24,k,0,st,N*.26,0),Y(w,4.56,C+N*(j+.08),z+1.44,.14,.12,E)}Y(w,5.29,C,z+1.53,.145,.16,E),tt(w,C,4.123,z-.57,L-.4,!0);for(let N=v.x0+.95;N<v.x1-.4;N+=1.36)Y(N,4.03,C,.145,.15,L+.3,T);for(let N of[w-z*.23,w+z*.23])Bn(N,C,Math.round(N)%31);if(h.style!=="guard"){let N=h.style==="private"||h.style==="reading"?yd:Md;Y(w,.004,C,z*.53,.032,L*.54,sg),Y(w,.018,C,z*.53-.2,.022,L*.54-.2,N)}for(let N of h.furniture)su(N)}for(let h of Fh.links)vd(h);for(let h of Fh.courts){let v=h.bounds;Ht.push(v),lt.push(...h.lawns);for(let w of h.lawns)Lt(w,-.045,.106,Me);dc(v,h.gates,{id:h.id});for(let[w,C]of h.lamps)ys(w,C);for(let w of h.rooms)rg(w)}let De=Ys,ru=y("#564739",a,.91),og=y("#6d554b",o,.83);function ag(){Ht.push(...De.arms),Js(De.arms,4.33,.231,R);let h=[];for(let L of De.arms)h.push({x0:L.x0-11.1,x1:L.x1+11.1,z0:L.z0-9.4,z1:L.z1+9.4});Js(h,-.188,.164,ru),Oe(-30.63,120.4,232.3),Oe(-10.35,120.4,234),He(234,-81.4,-30.6),He(255.12,-80.4,-30.4),He(120.41,-29.6,-24.8),Oe(-41.12,97.32,114.3),Xn(132.03,-33.95,9.12,4.85),Xn(154.7,-34.86,12.5,5.1),Xn(187.14,-34.7,11.8,5),Xn(218.83,-7.42,12.1,4.9),Xn(260.96,-58.63,9.5,4.9),Xn(228.4,-69.3,10.3,5.5);let v=[...new Set(De.arms.flatMap(L=>[L.x0,L.x1]))].sort((L,N)=>L-N),w=[...new Set(De.arms.flatMap(L=>[L.z0,L.z1]))].sort((L,N)=>L-N),C=(L,N)=>De.arms.some(j=>L>j.x0&&L<j.x1&&N>j.z0&&N<j.z1);function z(L,N,j,X){let ot=N-L,ut=(L+N)*.5;if(ot<.015||!X&&Math.abs(j-De.line[0][0])<.52&&Math.abs(ut-De.line[0][1])<=De.w||X&&Math.abs(j-De.line.at(-1)[1])<.62&&Math.abs(ut-De.line.at(-1)[0])<=De.w)return;Y(X?ut:j,.68,X?j:ut,X?ot:.2,1.37,X?.2:ot,vt),Y(X?ut:j,.158,X?j:ut,X?ot:.3,.3,X?.3:ot,ru),Y(X?ut:j,1.376,X?j:ut,X?ot:.33,.12,X?.33:ot,me);let Rt=Math.max(1,Math.ceil(ot/3.62)),Dt=ot/Rt;for(let Bt=0;Bt<Rt;Bt++){let ue=L+(Bt+.5)*Dt,ve=X?ue:j,xe=X?j:ue;Y(ve,.21,xe,.34,.34,.35,ct),Z(ve,2.07,xe,.132,3.54,S),Y(ve,3.96,xe,.47,.23,.47,og),Y(ve,4.103,xe,.53,.105,.52,b)}Y(X?ut:j,4.09,X?j:ut,X?ot:.24,.23,X?.24:ot,P),Y(X?ut:j,4.263,X?j:ut,X?ot+.07:.52,.112,X?.52:ot+.07,k)}for(let L of v)for(let N=1;N<w.length;N++){let j=w[N-1],X=w[N],ot=(j+X)*.5;C(L-.008,ot)!==C(L+.008,ot)&&z(j,X,L,!1)}for(let L of w)for(let N=1;N<v.length;N++){let j=v[N-1],X=v[N],ot=(j+X)*.5;C(ot,L-.008)!==C(ot,L+.008)&&z(j,X,L,!0)}for(let L=1;L<De.line.length;L++){let[N,j]=De.line[L-1],[X,ot]=De.line[L],ut=Math.hypot(X-N,ot-j),Rt=Math.max(1,Math.ceil(ut/2.42));for(let Bt=0;Bt<Rt;Bt++){let ue=(Bt+.5)/Rt,ve=N+(X-N)*ue,xe=j+(ot-j)*ue;Y(ve,4.16,xe,N===X?De.w*2+.18:.128,.133,N===X?.128:De.w*2+.18,Bt%3?T:b)}L===De.line.length-1&&Le.segment(N,j,X,ot,De.w-.1,4.09,{blush:!0});let Dt=Math.max(1,Math.round(ut/8.1));for(let Bt=0;Bt<Dt;Bt++){let ue=(Bt+.5)/Dt;ge(N+(X-N)*ue,j+(ot-j)*ue,60+L*7+Bt)}}for(let L of De.gates.filter(N=>N.id==="cross"||N.id==="screen")){L.axis==="x"?(He(L.x,L.z-De.w,L.z-1.42),He(L.x,L.z+1.42,L.z+De.w)):(Oe(L.z,L.x-De.w,L.x-1.42),Oe(L.z,L.x+1.42,L.x+De.w)),on(L.x,L.z,L.axis==="x"?Math.PI/2:Math.PI,!0);let N=[L.x,L.z,L.axis==="x"?Math.PI/2:Math.PI];pt(N,0,3.94,-.49,1.87,.3,.103,R),pt(N,0,3.78,-.56,1.91,.039,.096,pe)}}function cg(){let h=De.court,v=De.room,w=De.gallery,C=De.threshold;Ht.push(h,w),lt.push(...De.lawns);for(let ut of De.lawns)Lt(ut,-.045,.106,Me);dc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:De.courtyardEntry,open:!0},{side:"e",axis:To.line[0][1],open:!0}]);for(let[ut,Rt]of De.posts)ys(ut,Rt);for(let ut of[w.x0,w.x1])Rn(ut,w.z0,ut,h.z0,!0);let z=(w.x0+w.x1)*.5,L=w.x1-w.x0,N=(v.z0+h.z0)*.5,j=h.z0-v.z0;Rn(w.x0,v.z0,w.x1,v.z0,!0),Rn(w.x0,v.z0,w.x0,w.z0,!0),Rn(w.x1,v.z0,w.x1,w.z0,!0);for(let ut of De.adjacentRooms)Rn(ut.bounds.x1,v.z0,ut.bounds.x1,w.z0,!0);let X=[...De.adjacentRooms,{id:"shinRoom",x:C,bounds:v}],ot=w.x0;for(let ut of X){Rn(ot,w.z0,ut.x-1.42,w.z0,!0);let Rt=ut.id==="shinRoom";on(ut.x,w.z0,0,!1,{id:ut.id,label:Rt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ot=ut.x+1.42}Rn(ot,w.z0,w.x1,w.z0,!0);for(let ut of[v.z0,w.z0,h.z0])Y(z,3.97,ut,L+.075,.43,.186,R),Y(z,4.105,ut,L+.11,.051,.23,T);Y(z,4.28,N,L+.45,.251,j+.43,R);for(let ut of[-1,1])Mt(z,4.86,N+ut*j*.26,L+.8,.154,j*.547+.33,k,0,st,ut*.275,0);Y(z,5.25,N,L+.9,.138,.146,E),Le.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ut of[243.68,249.4,254.48])ge(ut,-105.67,Math.round(ut))}function lg(){let h=To,v=h.bounds,[w]=h.line.at(-1);vd(h,!0),Ht.push(v),lt.push(...h.lawns),dc(v,[{side:"s",axis:w,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let L of h.lawns)Lt(L,-.045,.106,Me);for(let[L,N]of h.lamps)ys(L,N);for(let[L,N]of h.pillars)mt(L,N,3.54);let C=h.hall;Le.segment(C.x-C.w/2+.19,C.z,C.x+C.w/2-.19,C.z,C.d*.5-.28,4.045,{blush:!0}),Ht.push({x0:C.x-C.w/2,x1:C.x+C.w/2,z0:C.z-C.d/2,z1:C.z+C.d/2});for(let L of[-1,1]){let N=C.z+L*C.d*.47;yn(C.x,N,C.w,!0),Y(C.x,3.82,N,C.w+.32,.13,.2,Te),Y(C.x,3.93,N,C.w+.45,.094,.24,b),Mt(C.x,4.52,C.z+L*C.d*.245,C.w+.82,.154,C.d*.525,k,0,st,L*.275,0),Y(C.x,4.1,C.z+L*C.d*.515,C.w+.96,.102,.164,E)}Y(C.x,4.99,C.z,C.w+1,.157,.184,E),Y(C.x,4.16,C.z,C.w,.183,C.d,R);for(let[L,N]of[[266.04,-128.88],[274.19,-128.88]])ge(L,N,Math.round(L));for(let L of h.benches)su({...L,kind:"bench"});su({...h.screen,kind:"screen"});for(let[L,N,j,X]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Mt(L,X*.24,N,j,X*.61,j*.74,ct,.72,oc,.18,.24);Xn(265.61,-140.97,7.68,3.89),Lt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,ru)}ag(),cg(),lg(),Yt(),X0();let hg=Kt.length,Sd=[],ug=v0({box:Y,block:Mt,cyl:Z,meshPaving:At,surface:y,stone:a,wood:o,meadowMap:Pe,waterMap:wt,boxG:st,sphere:bt,shutGate:on,door:wn,streetLamp:hd,galleryLamp:ee,ladiesStyle:Le,guardModel:U,red:S,plinth:nt,pavingMat:Pt,scene:i,addGardenPondLife:Gh,fullTrees:Sd,rockShape:oc}),ou=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>y(h,null,1)),fg=new Ns(1,1),bd=D.clone();function Fo(h,v,w){Vt.push([h,v,w]),Z(h,1.2,v,.115,2.64,bd);for(let C=0;C<6;C++){let z=C*2.39+w,L=h+Math.cos(z)*(.75+.43*s(C+10)),N=v+Math.sin(z)*(.59+.45*s(C+117)),j=2.42+s(C+1)*1.25,X=new K(h,1.66+s(C+35)*.7,v),ot=new K(L,j,N),ut=ot.clone().sub(X),Rt=new Ce(_t,D);Rt.position.copy(X.clone().addScaledVector(ut,.5)),Rt.scale.set(.047,ut.length(),.047),Rt.quaternion.setFromUnitVectors(new K(0,1,0),ut.normalize()),i.add(Rt),ae.push(Rt);for(let Dt=0;Dt<20;Dt++){let Bt=Dt*2.39,ue=.22+s(Dt+C*37+w*9)*.58,ve=L+Math.sin(Bt)*ue,xe=N+Math.cos(Bt)*ue,pn=j+s(Dt+72+C*59)*.62-.29;Mt(ve,pn,xe,.22+s(Dt+52)*.28,.16+s(Dt+73)*.2,.26+s(Dt+624)*.16,ou[(w+C+Dt)%ou.length],Bt,fg)}}}Fo(92.11,-73.72,1),Fo(92.04,-79.24,2),Fo(5.54,4.9,0),Fo(5.67,-3,1);for(let h of[...hn.trees,...Sn.trees,..._n.trees,...en.trees,...ti.trees,...Fh.courts.flatMap(v=>v.trees),...Ys.trees,...To.trees])Fo(h.x,h.z,h.variant);for(let[h,v]of[[5.49,-3],[5.54,4.9]])Y(h,-.11,v,1.88,.18,1.63,nt),Y(h,-.016,v,1.6,.07,1.35,q);i.add(new Aa("#b8bfd5","#755641",1.21),new Ia("#c4aa8d",.25));let ji=new Bs("#a3bedf",1.08);if(ji.position.set(5,12,2),ji.target.position.set(0,0,-3),i.add(ji,ji.target),e){ji.castShadow=!0;let h=ji.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,ji.shadow.mapSize.set(1024,1024),ji.shadow.bias=-15e-5,ji.shadow.normalBias=.026,vn.shadowMap.autoUpdate=!1,vn.shadowMap.needsUpdate=!0}let wd=new Bs("#ffc284",1.06);wd.position.set(-5,5,9),i.add(wd);let pc=new Bs("#ebd5af",0);pc.position.set(-5,12,6),i.add(pc);let Ed=new Bs("#ffad62",.53);Ed.position.set(1,2,-14),i.add(Ed);let mc=new Map;for(let h=0;h<Kt.length;h++){let v=Kt[h];v.newGround=h>=hg;let w=v.newGround?Math.floor(v.x/68)+","+Math.floor(v.z/68):"original",C=v.g.id+"-"+v.m.id+"-"+w;mc.has(C)||mc.set(C,[]),mc.get(C).push(v)}let Oo=new mn;for(let h of mc.values()){let v=new io(h[0].g,h[0].m,h.length);h.forEach((w,C)=>{Oo.position.set(w.x,w.y,w.z),Oo.rotation.set(w.rx,w.rot,w.rz,h[0].newGround?"YXZ":"XYZ"),Oo.scale.set(w.w,w.h,w.d),Oo.updateMatrix(),v.setMatrixAt(C,Oo.matrix)}),v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),i.add(v),e&&(v.castShadow=v.material!==at&&v.material!==Wt&&v.material!==Pt,v.receiveShadow=!0),(ou.includes(v.material)||v.material===bd)&&ne.push(v)}let au=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ve,h.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy());let v=new _i({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:cn,toneMapped:!1});for(let[w,C,z]of Vt){let L=3.63+z%3*.22,N=h.image.width/h.image.height,j=new Ce(dt,v);j.position.set(w,L*.5-.045,C),j.scale.set(L*N*(z%2?-1:1),L,1),i.add(j),au.push(j)}for(let[w,C,z,L]of Sd){let N=new Ce(dt,v);N.position.set(w,z*.5-.053,C),N.scale.set(z*(h.image.width/h.image.height)*(L%2?-1:1),z,1),i.add(N),au.push(N)}for(let w of[...ne,...ae])w.visible=!1;g()},void 0,()=>{}),Q(),i.updateMatrixWorld(!0);let{x:he,z:le,yaw:an}=ja.route.spawn,Ss=-.037,Qs=!1,Bo=0,ko=0,Vo=0,ki=null,Ur=null,cu=!1,Td=0,Go=window.PTASHKA_PROGRESS,dn=new URLSearchParams(location.search),lu=Go?.read(),gc=dn.get("preview")==="patrol"||dn.get("preview")==="ring"||dn.get("preview")==="umen"||dn.get("preview")==="ladies"||dn.get("preview")==="service"||dn.get("preview")==="carving"||dn.get("preview")==="formal"||dn.get("preview")==="palace";if(gc&&(he=208,le=-394.5,an=0),dn.get("preview")==="ring"&&(he=20,le=491,an=Math.PI),dn.get("preview")==="umen"&&(he=162,le=567,an=0),dn.get("preview")==="ladies"&&(he=292,le=-138,an=0),dn.get("preview")==="service"&&(an=Math.PI,he=-111.5,le=121),dn.get("preview")==="carving"&&(he=297,le=-128,an=0,Ss=.12),dn.get("preview")==="palace"&&(he=162,le=311,an=0,Ss=.035),dn.get("preview")==="formal"&&(he=162,le=311,an=0,Ss=.035),!gc&&dn.get("start")==="umen"&&(he=162,le=514,an=0),!gc&&dn.get("from")!=="cabinet"&&(dn.get("resume")==="1"||lu?.active==="walk")){let h=lu?.walk,v=!!h&&(h.layer==="wall"||h.layer==null&&qm(h.x,h.z))&&fs(h.x,h.z)!==null,w=h&&(R0(h)||(Zs(h.x,h.z,v)?h:Km(ye.ladies,h,(C,z)=>Zs(C,z,!1))??n0(ye.service,h,(C,z)=>Zs(C,z,!1))??Hd(ye.formal.ritual,h,(C,z)=>Zs(C,z,!1))??Fd(ye.residential,h,(C,z)=>Zs(C,z,!1))??N0(h.x,h.z,Ut)));w&&Zs(w.x,w.z,w===h&&v)&&(he=w.x,le=w.z,Qs=w===h&&v,an=w.yaw??h.yaw,Ss=Math.max(-.62,Math.min(.59,w.pitch??h.pitch)))}let xc=!1,_c=0,Ad="";function Nr(h=!1){if(gc)return;let v={x:+he.toFixed(5),z:+le.toFixed(5),yaw:+Math.atan2(Math.sin(an),Math.cos(an)).toFixed(5),pitch:+Ss.toFixed(5),layer:Qs?"wall":"ground",label:bn("place").textContent},w=JSON.stringify(v);!h&&(!xc||Ad===w)||Go?.save("walk",v,{claim:h})&&(Ad=w,xc=!0)}function hu(h){for(let v of nn)v.access=z0(v.gate,h)}hu(lu),addEventListener("storage",h=>{(h.key===Go?.key||h.key===null)&&hu(Go?.read())}),addEventListener("pageshow",()=>hu(Go?.read())),F(he,le,0,!0),fi.dataset.doorLayout=JSON.stringify(nn.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let dg=1.67,Ai=new Set,uu=new Gt,bs=new Gt,Fr=new Gt,Cd=new Gt,fu=()=>bn("controls").classList.add("faded"),pg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function Rd(){cu&&(Nr(),location.assign(ja.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Nr()),addEventListener("keydown",h=>{Ir.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&Rd(),pg.includes(h.code)&&(h.preventDefault(),Ai.add(h.code),fu()))}),addEventListener("keyup",h=>Ai.delete(h.code));let vc=()=>{Ai.clear(),Fr.set(0,0),ki=null,Ur=null,Bo=ko=0,di.style.setProperty("--jx","0px"),di.style.setProperty("--jy","0px"),gs.classList.remove("grabbing")};addEventListener("blur",()=>{Nr(),vc()}),document.addEventListener("visibilitychange",()=>{Vo=0,document.hidden&&(Nr(),vc())}),gs.addEventListener("pointerdown",h=>{h.button!==0||ki||(ki={id:h.pointerId,x:h.clientX,y:h.clientY},gs.setPointerCapture(h.pointerId),gs.classList.add("grabbing"),fu())}),gs.addEventListener("pointermove",h=>{ki?.id===h.pointerId&&(an-=(h.clientX-ki.x)*.0046,Ss=Math.max(-.62,Math.min(.59,Ss-(h.clientY-ki.y)*.00385)),ki.x=h.clientX,ki.y=h.clientY)});let mg=h=>{ki?.id===h.pointerId&&(ki=null,gs.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])gs.addEventListener(h,mg);function Id(h){let v=di.getBoundingClientRect(),w=v.width*.335,C=(h.clientX-(v.left+v.width*.5))/w,z=(h.clientY-(v.top+v.height*.5))/w,L=Math.hypot(C,z);L>1&&(C/=L,z/=L);let N=.13,j=Math.min(1,L);if(j<N)Bo=ko=0;else{let X=(j-N)/(j*(1-N));Bo=C*X,ko=z*X}di.style.setProperty("--jx",C*w+"px"),di.style.setProperty("--jy",z*w+"px")}di.addEventListener("pointerdown",h=>{Ur===null&&(Ur=h.pointerId,di.setPointerCapture(h.pointerId),Id(h),fu())}),di.addEventListener("pointermove",h=>{Ur===h.pointerId&&Id(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])di.addEventListener(h,v=>{Ur===v.pointerId&&(Ur=null,Bo=ko=0,di.style.setProperty("--jx","0px"),di.style.setProperty("--jy","0px"))});G0.onclick=Rd,bn("help").onclick=()=>{vc(),Ir.showModal()},bn("close").onclick=()=>Ir.close(),Ir.addEventListener("click",h=>{h.target===Ir&&Ir.close()});let du="",Qi=null;function Pd(){let h=ja.portals.cabinetDoor;cu=Math.hypot(he-h.at[0],le-h.at[2])<2.1&&(Math.cos(an)<-.22||le>8.38);let w=Ka(he,le)||Oh(he,le)||(he>89.21?Uh(he,le):null)||(he>64.38?Dh(he,le):null)||(le<-44.28?zh(he,le):null)||(le<-24.62?Lh(he,le):null)||(he>34.54?Ph(he,le):null),C=w||(he>10.23?sd(he,le):null),z=Math.abs(he)<2.06&&le>=-15.15&&le<=9.44||he>=-2.05&&he<=10.25&&le>=-15.05&&le<=-10.95;Qi=!C&&!z?Ih(he,le,!1,Qs):null,Qi&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,pc.intensity=.84):!Qi&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,pc.intensity=0);let L=Qi?.id||(Ys.labels[w?.id]||nd[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":C?.surface==="bridge"?"bridge":C?.surface==="grass"?"lawn":C?"courtyard":he>8.04?"gate":he>1.92||le<-10.9?"turn":le>6.1?"cabinet":"gallery");du!==L&&(du=L,bn("place").textContent=Qi?.label||{...Ys.labels,...nd,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[du]),G0.hidden=!cu;let N=nn.filter(X=>X.access==="open"?Vh(he,le,X.gate,X.waiting).near:Math.hypot(he-X.gate.x,le-X.gate.z)<2.1).sort((X,ot)=>Math.hypot(he-X.gate.x,le-X.gate.z)-Math.hypot(he-ot.gate.x,le-ot.gate.z))[0],j=L==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":N?N.gate.label+(N.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":N.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":N.access==="portal"?"":N.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):L==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":L==="courtyard"&&he>33.37&&Math.abs(le-Co.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":L==="privateCourt"&&le<-43&&Math.abs(he-Lr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":L==="garden"&&le<-70.3&&Math.abs(he-zr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":L==="eastGarden"&&he>88.1&&Math.abs(le-Ti.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":L==="sideGallery"&&le<qn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":L==="residence"&&le<-23.45&&Math.abs(he-Do)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":L==="residence"&&he>60.1&&Math.abs(le-Io.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":L==="courtyard"&&le>-5.68&&Math.abs(he-Pr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";fi.dataset.surface=Qi?.surface||C?.surface||"stone",fi.dataset.district=Qi?.id||(L==="eastGardenBridge"?L:w?.id||""),fi.dataset.groundsZone=Qi?.zone||"",fi.dataset.groundsLabel=Qi?.label||"",fi.dataset.routeDoors=JSON.stringify(nn.map(X=>[X.gate.id,+X.open.toFixed(3),X.guards.length,X.access])),j!==rd.textContent&&(rd.textContent=j,rd.hidden=!j)}function Ld(h){if(requestAnimationFrame(Ld),document.hidden){Vo=0;return}let v=Vo?Math.min((h-Vo)/1e3,.12):0;if(Vo=h,!Ir.open){an+=(Number(Ai.has("ArrowLeft"))-Number(Ai.has("ArrowRight")))*v*1.68;let C=Number(Ai.has("KeyW")||Ai.has("ArrowUp"))-Number(Ai.has("KeyS")||Ai.has("ArrowDown"))-ko,z=Number(Ai.has("KeyD"))-Number(Ai.has("KeyA"))+Bo;bs.set(z,C),bs.lengthSq()>1&&bs.normalize(),uu.set(-Math.sin(an),-Math.cos(an)),Cd.set(uu.x*bs.y+Math.cos(an)*bs.x,uu.y*bs.y-Math.sin(an)*bs.x).multiplyScalar(3),F(he,le,v);let L=Math.max(1,Math.ceil(v/.016)),N=v/L,j=1-Math.exp(-N/(bs.lengthSq()>.001?.085:.05));for(let X=0;X<L;X++){Fr.lerp(Cd,j),Fr.lengthSq()<2e-5&&Fr.set(0,0);let[ot,ut,Rt]=L0(he,le,Fr.x*N,Fr.y*N,G,Qs);he=ot,le=ut,Qs=Rt}if(t.position.set(he,dg+P0(he,le,Qs),le),t.rotation.set(Ss,an,0,"YXZ"),h>Td)if(Td=h+90,Pd(),fi.dataset.position=[he,le,an].map(X=>X.toFixed(3)).join(","),fi.dataset.eyeHeight=t.position.y.toFixed(3),fi.dataset.walkLayer=Qs?"wall":"ground",!xc&&_c===0){if(Nr(!0),_c=h+800,xc&&dn.get("from")==="cabinet"){let X=new URL(location.href);X.searchParams.delete("from"),history.replaceState(null,"",X)}}else h>=_c&&(_c=h+800,Nr())}for(let C of au)C.rotation.y=Math.atan2(t.position.x-C.position.x,t.position.z-C.position.z);for(let[C,z,L]of Et){let N=Hh?0:Math.sin(h*.0029+z)*.01+Math.sin(h*.0057+z)*.005;L?(C.quaternion.copy(t.quaternion),C.material.opacity=.24+N):C.material.emissiveIntensity=1.75+N}let w=Hh?null:h;qt(w),$0(w,he,le),tg(w,he,le);for(let C of ug)C(w,he,le);Hh||(wt.offset.x=h*7e-6%1,wt.offset.y=h*11e-6%1),vn.render(i,t)}gs.addEventListener("webglcontextlost",h=>{h.preventDefault(),vc(),bn("unsupported").hidden=!1},{once:!0}),Pd(),requestAnimationFrame(Ld)}})();
