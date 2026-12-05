(()=>{var bu=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function Tc(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=bu(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function Ac(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(bu(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(bu(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function wu(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function Wd(n){let t=Tc(n),e=n.map(s=>Ac(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,u=s-a.x,f=r-a.z,g=u*c+f*l,p=u*l-f*c;return g>=-(a.trimStart?0:.78)-o&&g<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(p)<=wu(a)+o})}function Xd(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var U1={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},qo=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),qd=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Yd(n,t,e,i){let s=U1[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:f}=e,{x0:g,x1:p,z0:x,z1:v}=t,m=(g+p)/2,d=p-g,A=v-x,M=x+A*s.split,S=s.rear?x+A*s.rear:null,G=S?[S,M]:[M];for(let[L,D]of G.entries()){let T=s.gate.map(b=>({at:m+b*d,half:1.43}));o(g,D,p,D,T,2.7,.67);for(let[b,k]of T.entries())a(n+":division-"+L+"-"+b,s.names[0],k.at,D,"z",1,b===0),r([[k.at,D-6],[k.at,D+6]],1.37,"residential"),f.push({id:n+":crossing-"+L+"-"+b,x:k.at,z:D-4})}let R=[x,...G,v];for(let L=0;L<R.length-1;L++){let D=R[L],T=R[L+1],b=(D+T)/2,k=s.names[R.length-2-L];if(n==="princes"&&L===1){let X=[g,m-d*.115,m+d*.115,p],Q=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let ct=0;ct<3;ct++){let[tt,xt]=X.slice(ct,ct+2),rt=(tt+xt)/2;i.push({id:n,room:n+":south-"+ct,name:Q[ct]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:qo(tt,D,xt,T),x:rt,z:b}),f.push({id:n+":south-"+ct,x:rt,z:b}),ct&&(o(tt,D+.5,tt,T-.5,[{at:b,half:1.43}],2.2,.58),a(n+":side-"+ct,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",tt,b,"x",ct===1?1:-1))}}else i.push({id:n,room:n+":yard-"+L,name:k,b:qo(g,D,p,T),x:m,z:b}),f.push({id:n+":yard-"+L,x:m,z:b});r([[g+9,b],[p-9,b]],1.6,"residential");let Y=s.gate.map(X=>m+X*d);for(let X of Y)r([[X,D],[X,T]],1.68,"residential");r([[m,D+4],[m,T-4]],1.35,"residential");for(let X of[-1,1]){let Q=m+X*(d*.39);c(n+":wing-"+L+"-"+X,qo(Q-3.1,b-8,Q+3.1,b-2),s.kind,"s",!1);let ct=m+X*(d*.31);l(qo(ct-2.7,b+3,ct+2.7,T-5),2),u.push([m+X*3.4,b+2]);let tt=m+X*(d*.44);r([[tt,b+5],[tt,T-4]],1.38,"residential",!0)}if(L===0||s.kind==="royal")for(let X of[-1,1]){let Q=m+X*d*.11;c(n+":hall-"+L+"-"+X,qo(Q-3.1,b-12,Q+3.1,b-4),s.kind)}}return!0}function Zd(n,t,e){let i=n.find(s=>qd(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Jd(n,t,e){if(!n.some(i=>qd(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Cc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Rc=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,N1={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function $d(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Cc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function Kd(n,t,e){let i=n.find(s=>Rc(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function jd(n,t,e){let i=n.find(r=>Rc(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Qd(n,t,e,i){let s=N1[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:f,lanterns:g,keypoints:p,exits:x}=e,v=(t.x0+t.x1)*.5,m=(t.z0+t.z1)*.5,d=t.z1-t.z0,A=t.x1-t.x0,M=t.z0+d*.615,S=t.z0+d*.49,G=n==="ancestral"?Math.max(v-A*.36,291.5):v-A*.36;i.ritual.push({id:n,b:t,x:v,z:m,split:M,...s}),c(n+":principal",Cc(v-A*.305,t.z0+4.4,v+A*.305,t.z0+Math.min(18,d*.252)),"royal","s",!0);for(let D of[-1,1]){let T=v+D*A*.31,b=D<0?G:v+A*.36;if(c(n+":wing:"+D,Cc(T-3.1,t.z1-d*.24,T+3.1,t.z1-3.4),"ritual","n",!1),r([[b,t.z0+d*.41],[b,M-3.3]],1.25,"ceremony",!0),r([[b,M-3.3],[b,M+3.3]],1.23,"ceremony"),r([[b,M+3.3],[b,t.z1-d*.24-1.6]],1.25,"ceremony",!0),r([[b,S],[v,S]],1.29,"ceremony"),g.push([v+D*5.1,M+3.46],[v+D*5.1,M-5.3]),n!=="ancestral"){let k=v+D*A*.215;l(Cc(k-4.1,S-5.2,k+4.1,S+3.1),0),s.garden==="pine"?u.push({x:k+.12,z:S-2.7,s:.92}):f.push({x:k+.21,z:S-1.6,r:1.55,h:1.33})}else{let k={x:v+D*6.6,z:S-2.4,r:.66};i.ritualObjects.push({...k,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:v,half:1.43},{at:G,half:1.43},{at:v+A*.36,half:1.43}],2.24,.46);for(let[D,T]of[[v,"axis"],[G,"west"],[v+A*.36,"east"]])a(n+":inner:"+T,s.back,D,M,"z",1,!1)}r([[v,t.z0+d*.274],[v,t.z1]],2.62,"ceremony");let R=t.z1-(n==="ancestral"?5:Math.min(11,d*.25)),L=t.z1-1.56;for(let D of[-1,1]){if(!x.includes(D<0?"w":"e"))continue;let T=D<0?t.x0:t.x1,b=T-D*2.15;r([[T,R],[b,R],[b,L],[v,L]],1.13,"ceremony")}return p.push({id:n+":ritual-front",x:v,z:M+7},{id:n+":ritual-back",x:v,z:S-3.1}),!0}function tp(n,t,e){let i=n.find(s=>Rc(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function ep(n,t,e){if(!t||!n.some(i=>Rc(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pl="177";var Rp=0,ff=1,Ip=2;var df=1,Ll=2,Wi=3,as=0,Hn=1,cn=2,hs=0,or=1,uo=2,pf=3,mf=4,Pp=5,Ls=100,Lp=101,zp=102,Dp=103,Up=104,Np=200,Fp=201,Op=202,Bp=203,Qc=204,tl=205,kp=206,Gp=207,Vp=208,Hp=209,Wp=210,Xp=211,qp=212,Yp=213,Zp=214,zl=0,Dl=1,Ul=2,ar=3,Nl=4,Fl=5,Ol=6,Bl=7,gf=0,Jp=1,$p=2,us=0,Kp=1,jp=2,Qp=3,kl=4,tm=5,em=6,nm=7;var xf=300,mr=301,gr=302,fo=303,Gl=304,Da=306,mi=1e3,Ps=1001,el=1002,$n=1003,im=1004;var Ua=1005;var Pi=1006,Vl=1007;var Xi=1008;var Di=1009,_f=1010,vf=1011,po=1012,Hl=1013,ks=1014,Ui=1015,mo=1016,Wl=1017,Xl=1018,go=1020,yf=35902,Mf=1021,Sf=1022,_i=1023,eo=1026,xo=1027,ql=1028,Yl=1029,bf=1030,Zl=1031;var Jl=1033,Na=33776,Fa=33777,Oa=33778,Ba=33779,$l=35840,Kl=35841,jl=35842,Ql=35843,th=36196,eh=37492,nh=37496,ih=37808,sh=37809,rh=37810,oh=37811,ah=37812,ch=37813,lh=37814,hh=37815,uh=37816,fh=37817,dh=37818,ph=37819,mh=37820,gh=37821,ka=36492,xh=36494,_h=36495,wf=36283,vh=36284,yh=36285,Mh=36286;var sa=2300,nl=2301,jc=2302,Qu=2400,tf=2401,ef=2402;var sm=3200,rm=3201;var Ef=0,om=1,fs="",Ge="srgb",cr="srgb-linear",ra="linear",Be="srgb";var rr=7680;var nf=519,am=512,cm=513,lm=514,Tf=515,hm=516,um=517,fm=518,dm=519,sf=35044;var Af="300 es",ki=2e3,oa=2001;var cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eu=Math.PI/180,il=180/Math.PI;function _o(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function F1(n,t){return(n%t+t)%t}function Tu(n,t,e){return(1-e)*n+e*t}function Yo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ls=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],g=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=g,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==g||l!==p||u!==x){let m=1-a,d=c*g+l*p+u*x+f*v,A=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let G=Math.sqrt(M),R=Math.atan2(G,d*A);m=Math.sin(m*R)/G,a=Math.sin(a*R)/G}let S=a*A;if(c=c*m+g*S,l=l*m+p*S,u=u*m+x*S,f=f*m+v*S,m===1-a){let G=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=G,l*=G,u*=G,f*=G}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],g=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*p-l*g,t[e+1]=c*x+u*g+l*f-a*p,t[e+2]=l*x+u*p+a*g-c*f,t[e+3]=u*x-a*f-c*g-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),g=c(i/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*f+l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f-g*p*x;break;case"YXZ":this._x=g*u*f+l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f+g*p*x;break;case"ZXY":this._x=g*u*f-l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f-g*p*x;break;case"ZYX":this._x=g*u*f-l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f+g*p*x;break;case"YZX":this._x=g*u*f+l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f-g*p*x;break;case"XZY":this._x=g*u*f-l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f+g*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],g=i+a+f;if(g>0){let p=.5/Math.sqrt(g+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*f+this._w*g,this._x=i*f+this._x*g,this._y=s*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(np.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Au.copy(this).projectOnVector(t),this.sub(Au)}reflect(t){return this.sub(Au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new K,np=new ls,ye=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],g=i[2],p=i[5],x=i[8],v=s[0],m=s[3],d=s[6],A=s[1],M=s[4],S=s[7],G=s[2],R=s[5],L=s[8];return r[0]=o*v+a*A+c*G,r[3]=o*m+a*M+c*R,r[6]=o*d+a*S+c*L,r[1]=l*v+u*A+f*G,r[4]=l*m+u*M+f*R,r[7]=l*d+u*S+f*L,r[2]=g*v+p*A+x*G,r[5]=g*m+p*M+x*R,r[8]=g*d+p*S+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,g=a*c-u*r,p=l*r-o*c,x=e*f+i*g+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=g*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cu.makeScale(t,e)),this}rotate(t){return this.premultiply(Cu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cu=new ye;function Cf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pm(){let n=no("canvas");return n.style.display="block",n}var ip={};function lr(n){n in ip||(ip[n]=!0,console.warn(n))}function mm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function gm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var sp=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O1(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),n}var De=O1();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var kr,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{kr===void 0&&(kr=no("canvas")),kr.width=t.width,kr.height=t.height;let s=kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=kr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(os(e[i]/255)*255):e[i]=os(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B1=0,io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ru(s[o].image)):r.push(Ru(s[o]))}else r=Ru(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var k1=0,Iu=new K,zn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ps,s=Ps,r=Pi,o=Xi,a=_i,c=Di,l=n.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=_o(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Iu).x}get height(){return this.source.getSize(Iu).y}get depth(){return this.source.getSize(Iu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=xf;zn.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],g=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(p+1)/2,G=(d+1)/2,R=(u+g)/4,L=(f+v)/4,D=(x+m)/4;return M>S&&M>G?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):S>G?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=R/s,r=D/s):G<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),i=L/r,s=D/r),this.set(i,s,r,e),this}let A=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(f-v)/A,this.z=(g-u)/A,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new zn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ic.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ic.copy(i.boundingBox)),Ic.applyMatrix4(t.matrixWorld),this.union(Ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zo),Pc.subVectors(this.max,Zo),Gr.subVectors(t.a,Zo),Vr.subVectors(t.b,Zo),Hr.subVectors(t.c,Zo),ws.subVectors(Vr,Gr),Es.subVectors(Hr,Vr),er.subVectors(Gr,Hr);let e=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-er.z,er.y,ws.z,0,-ws.x,Es.z,0,-Es.x,er.z,0,-er.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-er.y,er.x,0];return!Pu(e,Gr,Vr,Hr,Pc)||(e=[1,0,0,0,1,0,0,0,1],!Pu(e,Gr,Vr,Hr,Pc))?!1:(Lc.crossVectors(ws,Es),e=[Lc.x,Lc.y,Lc.z],Pu(e,Gr,Vr,Hr,Pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new K,new K,new K,new K,new K,new K,new K,new K],Ci=new K,Ic=new Vi,Gr=new K,Vr=new K,Hr=new K,ws=new K,Es=new K,er=new K,Zo=new K,Pc=new K,Lc=new K,nr=new K;function Pu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){nr.fromArray(n,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=t.dot(nr),l=e.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var G1=new Vi,Jo=new K,Lu=new K,zs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):G1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);let e=Jo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(Lu)),this.expandByPoint(Jo.copy(t.center).sub(Lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ns=new K,zu=new K,zc=new K,Ts=new K,Du=new K,Dc=new K,Uu=new K,al=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zu.copy(t).add(e).multiplyScalar(.5),zc.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(zu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zc),a=Ts.dot(this.direction),c=-Ts.dot(zc),l=Ts.lengthSq(),u=Math.abs(1-o*o),f,g,p,x;if(u>0)if(f=o*c-a,g=o*a-c,x=r*u,f>=0)if(g>=-x)if(g<=x){let v=1/u;f*=v,g*=v,p=f*(f+o*g+2*a)+g*(o*f+g+2*c)+l}else g=r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;else g=-r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;else g<=-x?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+g*(g+2*c)+l):g<=x?(f=0,g=Math.min(Math.max(-r,-c),r),p=g*(g+2*c)+l):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+g*(g+2*c)+l);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zu).addScaledVector(zc,g),p}intersectSphere(t,e){ns.subVectors(t.center,this.origin);let i=ns.dot(this.direction),s=ns.dot(ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return l>=0?(i=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(i=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-g.z)*f,c=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,c=(t.min.z-g.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,i,s,r){Du.subVectors(e,t),Dc.subVectors(i,t),Uu.crossVectors(Du,Dc);let o=this.direction.dot(Uu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,t);let c=a*this.direction.dot(Dc.crossVectors(Ts,Dc));if(c<0)return null;let l=a*this.direction.dot(Du.cross(Ts));if(l<0||c+l>o)return null;let u=-a*Ts.dot(Uu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m)}set(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=g,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*u,p=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=g-v*l,e[9]=-a*c,e[2]=v-g*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,p=c*f,x=l*u,v=l*f;e[0]=g+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,p=c*f,x=l*u,v=l*f;e[0]=g-v*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,p=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=x*l-p,e[8]=g*l+v,e[1]=c*f,e[5]=v*l+g,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-g*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+x,e[10]=g-v*f}else if(t.order==="XZY"){let g=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=g*f+v,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V1,t,H1)}lookAt(t,e,i){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),As.crossVectors(i,ii),As.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),As.crossVectors(i,ii)),As.normalize(),Uc.crossVectors(ii,As),s[0]=As.x,s[4]=Uc.x,s[8]=ii.x,s[1]=As.y,s[5]=Uc.y,s[9]=ii.y,s[2]=As.z,s[6]=Uc.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],g=i[9],p=i[13],x=i[2],v=i[6],m=i[10],d=i[14],A=i[3],M=i[7],S=i[11],G=i[15],R=s[0],L=s[4],D=s[8],T=s[12],b=s[1],k=s[5],Y=s[9],X=s[13],Q=s[2],ct=s[6],tt=s[10],xt=s[14],rt=s[3],vt=s[7],Rt=s[11],Ot=s[15];return r[0]=o*R+a*b+c*Q+l*rt,r[4]=o*L+a*k+c*ct+l*vt,r[8]=o*D+a*Y+c*tt+l*Rt,r[12]=o*T+a*X+c*xt+l*Ot,r[1]=u*R+f*b+g*Q+p*rt,r[5]=u*L+f*k+g*ct+p*vt,r[9]=u*D+f*Y+g*tt+p*Rt,r[13]=u*T+f*X+g*xt+p*Ot,r[2]=x*R+v*b+m*Q+d*rt,r[6]=x*L+v*k+m*ct+d*vt,r[10]=x*D+v*Y+m*tt+d*Rt,r[14]=x*T+v*X+m*xt+d*Ot,r[3]=A*R+M*b+S*Q+G*rt,r[7]=A*L+M*k+S*ct+G*vt,r[11]=A*D+M*Y+S*tt+G*Rt,r[15]=A*T+M*X+S*xt+G*Ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],g=t[10],p=t[14],x=t[3],v=t[7],m=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*g+i*l*g+s*a*p-i*c*p)+v*(+e*c*p-e*l*g+r*o*g-s*o*p+s*l*u-r*c*u)+m*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*u-i*l*u)+d*(-s*a*u-e*c*f+e*a*g+s*o*f-i*o*g+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],g=t[10],p=t[11],x=t[12],v=t[13],m=t[14],d=t[15],A=f*m*l-v*g*l+v*c*p-a*m*p-f*c*d+a*g*d,M=x*g*l-u*m*l-x*c*p+o*m*p+u*c*d-o*g*d,S=u*v*l-x*f*l+x*a*p-o*v*p-u*a*d+o*f*d,G=x*f*c-u*v*c-x*a*g+o*v*g+u*a*m-o*f*m,R=e*A+i*M+s*S+r*G;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=A*L,t[1]=(v*g*r-f*m*r-v*s*p+i*m*p+f*s*d-i*g*d)*L,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*d+i*c*d)*L,t[3]=(f*c*r-a*g*r-f*s*l+i*g*l+a*s*p-i*c*p)*L,t[4]=M*L,t[5]=(u*m*r-x*g*r+x*s*p-e*m*p-u*s*d+e*g*d)*L,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*L,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*p+e*c*p)*L,t[8]=S*L,t[9]=(x*f*r-u*v*r-x*i*p+e*v*p+u*i*d-e*f*d)*L,t[10]=(o*v*r-x*a*r+x*i*l-e*v*l-o*i*d+e*a*d)*L,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*p-e*a*p)*L,t[12]=G*L,t[13]=(u*v*s-x*f*s+x*i*g-e*v*g-u*i*m+e*f*m)*L,t[14]=(x*a*s-o*v*s-x*i*c+e*v*c+o*i*m-e*a*m)*L,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*g+e*a*g)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,g=r*l,p=r*u,x=r*f,v=o*u,m=o*f,d=a*f,A=c*l,M=c*u,S=c*f,G=i.x,R=i.y,L=i.z;return s[0]=(1-(v+d))*G,s[1]=(p+S)*G,s[2]=(x-M)*G,s[3]=0,s[4]=(p-S)*R,s[5]=(1-(g+d))*R,s[6]=(m+A)*R,s[7]=0,s[8]=(x+M)*L,s[9]=(m-A)*L,s[10]=(1-(g+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),a=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let l=1/r,u=1/o,f=1/a;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ki){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),g=(i+s)/(i-s),p,x;if(a===ki)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki){let c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(o-r),g=(e+t)*l,p=(i+s)*u,x,v;if(a===ki)x=(o+r)*f,v=-2*f;else if(a===oa)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Wr=new K,Ri=new He,V1=new K(0,0,0),H1=new K(1,1,1),As=new K,Uc=new K,ii=new K,op=new He,ap=new ls,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],g=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(op,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ap.setFromEuler(this),this.setFromQuaternion(ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W1=0,cp=new K,Xr=new ls,is=new He,Nc=new K,$o=new K,X1=new K,q1=new ls,lp=new K(1,0,0),hp=new K(0,1,0),up=new K(0,0,1),fp={type:"added"},Y1={type:"removed"},qr={type:"childadded",child:null},Nu={type:"childremoved",child:null},xn=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Li,i=new ls,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new ye}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(lp,t)}rotateY(t){return this.rotateOnAxis(hp,t)}rotateZ(t){return this.rotateOnAxis(up,t)}translateOnAxis(t,e){return cp.copy(t).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lp,t)}translateY(t){return this.translateOnAxis(hp,t)}translateZ(t){return this.translateOnAxis(up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nc.copy(t):Nc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt($o,Nc,this.up):is.lookAt(Nc,$o,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(is),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fp),qr.child=t,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y1),Nu.child=t,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fp),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,X1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,q1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),g=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),g.length>0&&(i.skeletons=g),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new K(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new K,ss=new K,Fu=new K,rs=new K,Yr=new K,Zr=new K,dp=new K,Ou=new K,Bu=new K,ku=new K,Gu=new Oe,Vu=new Oe,Hu=new Oe,Is=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),ss.subVectors(i,e),Fu.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(ss),c=Ii.dot(Fu),l=ss.dot(ss),u=ss.dot(Fu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,p=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Gu.setScalar(0),Vu.setScalar(0),Hu.setScalar(0),Gu.fromBufferAttribute(t,e),Vu.fromBufferAttribute(t,i),Hu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gu,r.x),o.addScaledVector(Vu,r.y),o.addScaledVector(Hu,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),ss.subVectors(t,e),Ii.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ii.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),Zr.subVectors(r,i),Ou.subVectors(t,i);let c=Yr.dot(Ou),l=Zr.dot(Ou);if(c<=0&&l<=0)return e.copy(i);Bu.subVectors(t,s);let u=Yr.dot(Bu),f=Zr.dot(Bu);if(u>=0&&f<=u)return e.copy(s);let g=c*f-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Yr,o);ku.subVectors(t,r);let p=Yr.dot(ku),x=Zr.dot(ku);if(x>=0&&p<=x)return e.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Zr,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return dp.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(dp,a);let d=1/(m+v+g);return o=v*d,a=g*d,e.copy(i).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Fc={h:0,s:0,l:0};function Wu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var de=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=F1(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wu(o,r,t+1/3),this.g=Wu(o,r,t),this.b=Wu(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=_m[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return De.workingToColorSpace(Pn.copy(this),t),Math.round(Te(Pn.r*255,0,255))*65536+Math.round(Te(Pn.g*255,0,255))*256+Math.round(Te(Pn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Pn.copy(this),e);let i=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Ge){De.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,i=Pn.g,s=Pn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Fc);let i=Tu(Cs.h,Fc.h,e),s=Tu(Cs.s,Fc.s,e),r=Tu(Cs.l,Fc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new de;de.NAMES=_m;var Z1=0,Ds=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=or,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=tl,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qc&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gi=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new K,Oc=new Ht,J1=0,Jn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oc.fromBufferAttribute(this,e),Oc.applyMatrix3(t),this.setXY(e,Oc.x,Oc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Zn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),i=Zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),i=Zn(i,this.array),s=Zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),i=Zn(i,this.array),s=Zn(s,this.array),r=Zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sf&&(t.usage=this.usage),t}};var la=class extends Jn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Jn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Jn{constructor(t,e,i){super(new Float32Array(t),e,i)}},$1=0,pi=new He,Xu=new xn,Jr=new K,si=new Vi,Ko=new Vi,Sn=new K,Xe=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cf(t)?ha:la)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return Xu.lookAt(t),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(si.min,Ko.min),si.expandByPoint(Sn),Sn.addVectors(si.max,Ko.max),si.expandByPoint(Sn)):(si.expandByPoint(Ko.min),si.expandByPoint(Ko.max))}si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Sn.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(t,l),Sn.add(Jr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new K,c[D]=new K;let l=new K,u=new K,f=new K,g=new Ht,p=new Ht,x=new Ht,v=new K,m=new K;function d(D,T,b){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,b),g.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,b),u.sub(l),f.sub(l),p.sub(g),x.sub(g);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(k),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),a[D].add(v),a[T].add(v),a[b].add(v),c[D].add(m),c[T].add(m),c[b].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,T=A.length;D<T;++D){let b=A[D],k=b.start,Y=b.count;for(let X=k,Q=k+Y;X<Q;X+=3)d(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new K,S=new K,G=new K,R=new K;function L(D){G.fromBufferAttribute(s,D),R.copy(G);let T=a[D];M.copy(T),M.sub(G.multiplyScalar(G.dot(T))).normalize(),S.crossVectors(R,T);let k=S.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,k)}for(let D=0,T=A.length;D<T;++D){let b=A[D],k=b.start,Y=b.count;for(let X=k,Q=k+Y;X<Q;X+=3)L(t.getX(X+0)),L(t.getX(X+1)),L(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,p=i.count;g<p;g++)i.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let g=0,p=t.count;g<p;g+=3){let x=t.getX(g+0),v=t.getX(g+1),m=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,p=e.count;g<p;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,g=new l.constructor(c.length*u),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)g[x++]=l[p++]}return new Jn(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let g=l[u],p=t(g,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,g=l.length;f<g;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let g=0,p=f.length;g<p;g++)u.push(f[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pp=new He,ir=new al,Bc=new zs,mp=new K,kc=new K,Gc=new K,Vc=new K,qu=new K,Hc=new K,gp=new K,Wc=new K,Ae=class extends xn{constructor(t=new Xe,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(qu.fromBufferAttribute(f,t),o?Hc.addScaledVector(qu,u):Hc.addScaledVector(qu.sub(e),u))}e.add(Hc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Bc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Bc,mp)===null||ir.origin.distanceToSquared(mp)>(t.far-t.near)**2))&&(pp.copy(r).invert(),ir.copy(t.ray).applyMatrix4(pp),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,g=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],d=o[m.materialIndex],A=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,G=M;S<G;S+=3){let R=a.getX(S),L=a.getX(S+1),D=a.getX(S+2);s=Xc(this,d,t,i,l,u,f,R,L,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let A=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=Xc(this,o,t,i,l,u,f,A,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],d=o[m.materialIndex],A=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,G=M;S<G;S+=3){let R=S,L=S+1,D=S+2;s=Xc(this,d,t,i,l,u,f,R,L,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let A=m,M=m+1,S=m+2;s=Xc(this,o,t,i,l,u,f,A,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function K1(n,t,e,i,s,r,o,a){let c;if(t.side===Hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===as,a),c===null)return null;Wc.copy(a),Wc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wc);return l<e.near||l>e.far?null:{distance:l,point:Wc.clone(),object:n}}function Xc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,kc),n.getVertexPosition(c,Gc),n.getVertexPosition(l,Vc);let u=K1(n,t,e,i,kc,Gc,Vc,gp);if(u){let f=new K;Is.getBarycoord(gp,kc,Gc,Vc,f),s&&(u.uv=Is.getInterpolatedAttribute(s,a,c,l,f,new Ht)),r&&(u.uv1=Is.getInterpolatedAttribute(r,a,c,l,f,new Ht)),o&&(u.normal=Is.getInterpolatedAttribute(o,a,c,l,f,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};Is.getNormal(kc,Gc,Vc,g.normal),u.face=g,u.barycoord=f}return u}var Us=class n extends Xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],g=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function x(v,m,d,A,M,S,G,R,L,D,T){let b=S/L,k=G/D,Y=S/2,X=G/2,Q=R/2,ct=L+1,tt=D+1,xt=0,rt=0,vt=new K;for(let Rt=0;Rt<tt;Rt++){let Ot=Rt*k-X;for(let $t=0;$t<ct;$t++){let Kt=$t*b-Y;vt[v]=Kt*A,vt[m]=Ot*M,vt[d]=Q,l.push(vt.x,vt.y,vt.z),vt[v]=0,vt[m]=0,vt[d]=R>0?1:-1,u.push(vt.x,vt.y,vt.z),f.push($t/L),f.push(1-Rt/D),xt+=1}}for(let Rt=0;Rt<D;Rt++)for(let Ot=0;Ot<L;Ot++){let $t=g+Ot+ct*Rt,Kt=g+Ot+ct*(Rt+1),lt=g+(Ot+1)+ct*(Rt+1),Tt=g+(Ot+1)+ct*Rt;c.push($t,Kt,Tt),c.push(Kt,lt,Tt),rt+=6}a.addGroup(p,rt,T),p+=rt,g+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function j1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var vm={clone:xr,merge:Dn},Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new K,xp=new Ht,_p=new Ht,Tn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,xp,_p),e.subVectors(_p,xp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$r=-90,Kr=1,cl=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn($r,Kr,t,e);s.layers=this.layers,this.add(s);let r=new Tn($r,Kr,t,e);r.layers=this.layers,this.add(r);let o=new Tn($r,Kr,t,e);o.layers=this.layers,this.add(o);let a=new Tn($r,Kr,t,e);a.layers=this.layers,this.add(a);let c=new Tn($r,Kr,t,e);c.layers=this.layers,this.add(c);let l=new Tn($r,Kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,g,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},fa=class extends zn{constructor(t=[],e=mr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ll=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:hs});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Pi),new cl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ln=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],g=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&g>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},da=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pa=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hl=class extends zn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=$n,u=$n,f,g){super(null,o,a,c,l,u,s,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ma=class extends Jn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new He,vp=new He,qc=[],yp=new Vi,ng=new He,jo=new Ae,Qo=new zs,ro=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),yp.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(yp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Qo.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),vp.multiplyMatrices(i,jr),jo.matrixWorld=vp,jo.raycast(t,qc);for(let o=0,a=qc.length;o<a;o++){let c=qc[o];c.instanceId=r,c.object=this,e.push(c)}qc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hl(new Float32Array(s*this.count),s,this.count,ql,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yu=new K,ig=new K,sg=new ye,Bi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yu.subVectors(i,e).cross(ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sg.getNormalMatrix(t),s=this.coplanarPoint(Yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new zs,Yc=new K,oo=class{constructor(t=new Bi,e=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],g=s[7],p=s[8],x=s[9],v=s[10],m=s[11],d=s[12],A=s[13],M=s[14],S=s[15];if(i[0].setComponents(c-r,g-l,m-p,S-d).normalize(),i[1].setComponents(c+r,g+l,m+p,S+d).normalize(),i[2].setComponents(c+o,g+u,m+x,S+A).normalize(),i[3].setComponents(c-o,g-u,m-x,S-A).normalize(),i[4].setComponents(c-a,g-f,m-v,S-M).normalize(),e===ki)i[5].setComponents(c+a,g+f,m+v,S+M).normalize();else if(e===oa)i[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yc.x=s.normal.x>0?t.max.x:t.min.x,Yc.y=s.normal.y>0?t.max.y:t.min.y,Yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gn=class extends zn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ga=class extends zn{constructor(t,e,i=ks,s,r,o,a=$n,c=$n,l,u=eo,f=1){if(u!==eo&&u!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var xa=class n extends Xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){let p=i+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class n extends Xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],g=[],p=[],x=0,v=[],m=i/2,d=0;A(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(p,2));function A(){let S=new K,G=new K,R=0,L=(e-t)/i;for(let D=0;D<=r;D++){let T=[],b=D/r,k=b*(e-t)+t;for(let Y=0;Y<=s;Y++){let X=Y/s,Q=X*c+a,ct=Math.sin(Q),tt=Math.cos(Q);G.x=k*ct,G.y=-b*i+m,G.z=k*tt,f.push(G.x,G.y,G.z),S.set(ct,L,tt).normalize(),g.push(S.x,S.y,S.z),p.push(X,1-b),T.push(x++)}v.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let b=v[T][D],k=v[T+1][D],Y=v[T+1][D+1],X=v[T][D+1];(t>0||T!==0)&&(u.push(b,k,X),R+=3),(e>0||T!==r-1)&&(u.push(k,Y,X),R+=3)}l.addGroup(d,R,0),d+=R}function M(S){let G=x,R=new Ht,L=new K,D=0,T=S===!0?t:e,b=S===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,m*b,0),g.push(0,b,0),p.push(.5,.5),x++;let k=x;for(let Y=0;Y<=s;Y++){let Q=Y/s*c+a,ct=Math.cos(Q),tt=Math.sin(Q);L.x=T*tt,L.y=m*b,L.z=T*ct,f.push(L.x,L.y,L.z),g.push(0,b,0),R.x=ct*.5+.5,R.y=tt*.5*b+.5,p.push(R.x,R.y),x++}for(let Y=0;Y<s;Y++){let X=G+Y,Q=k+Y;S===!0?u.push(Q,Q+1,X):u.push(Q+1,Q,X),D+=3}l.addGroup(d,D,S===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ul=class n extends Xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let M=new K,S=new K,G=new K;for(let R=0;R<e.length;R+=3)p(e[R+0],M),p(e[R+1],S),p(e[R+2],G),c(M,S,G,A)}function c(A,M,S,G){let R=G+1,L=[];for(let D=0;D<=R;D++){L[D]=[];let T=A.clone().lerp(S,D/R),b=M.clone().lerp(S,D/R),k=R-D;for(let Y=0;Y<=k;Y++)Y===0&&D===R?L[D][Y]=T:L[D][Y]=T.clone().lerp(b,Y/k)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){let b=Math.floor(T/2);T%2===0?(g(L[D][b+1]),g(L[D+1][b]),g(L[D][b])):(g(L[D][b+1]),g(L[D+1][b+1]),g(L[D+1][b]))}}function l(A){let M=new K;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(A),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let A=new K;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let S=m(A)/2/Math.PI+.5,G=d(A)/Math.PI+.5;o.push(S,1-G)}x(),f()}function f(){for(let A=0;A<o.length;A+=6){let M=o[A+0],S=o[A+2],G=o[A+4],R=Math.max(M,S,G),L=Math.min(M,S,G);R>.9&&L<.1&&(M<.2&&(o[A+0]+=1),S<.2&&(o[A+2]+=1),G<.2&&(o[A+4]+=1))}}function g(A){r.push(A.x,A.y,A.z)}function p(A,M){let S=A*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function x(){let A=new K,M=new K,S=new K,G=new K,R=new Ht,L=new Ht,D=new Ht;for(let T=0,b=0;T<r.length;T+=9,b+=6){A.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),G.copy(A).add(M).add(S).divideScalar(3);let k=m(G);v(R,b+0,A,k),v(L,b+2,M,k),v(D,b+4,S,k)}}function v(A,M,S,G){G<0&&A.x===1&&(o[M]=A.x-1),S.x===0&&S.z===0&&(o[M]=G/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function d(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],g=i[s+1]-u,p=(o-u)/g;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ht:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new K,s=[],r=[],o=[],a=new K,c=new He;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),g<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ao=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=c-this.aX,p=l-this.aY;c=g*u-p*f+this.aX,l=g*f+p*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends ao{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;g*=u,p*=u,s(o,a,g,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Zc=new K,Zu=new If,Ju=new If,$u=new If,dl=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new K){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Zc.subVectors(s[0],s[1]).add(s[0]),l=Zc);let f=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(g),p),m=Math.pow(g.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Zu.initNonuniformCatmullRom(l.x,f.x,g.x,u.x,x,v,m),Ju.initNonuniformCatmullRom(l.y,f.y,g.y,u.y,x,v,m),$u.initNonuniformCatmullRom(l.z,f.z,g.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(l.x,f.x,g.x,u.x,this.tension),Ju.initCatmullRom(l.y,f.y,g.y,u.y,this.tension),$u.initCatmullRom(l.z,f.z,g.z,u.z,this.tension));return i.set(Zu.calc(c),Ju.calc(c),$u.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function rg(n,t){let e=1-n;return e*e*t}function og(n,t){return 2*(1-n)*n*t}function ag(n,t){return n*n*t}function na(n,t,e,i){return rg(n,t)+og(n,e)+ag(n,i)}function cg(n,t){let e=1-n;return e*e*e*t}function lg(n,t){let e=1-n;return 3*e*e*n*t}function hg(n,t){return 3*(1-n)*n*n*t}function ug(n,t){return n*n*n*t}function ia(n,t,e,i,s){return cg(n,t)+lg(n,e)+hg(n,i)+ug(n,s)}var _a=class extends ri{constructor(t=new Ht,e=new Ht,i=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends ri{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends ri{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ri{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends ri{constructor(t=new Ht,e=new Ht,i=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends ri{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Mp(a,c.x,l.x,u.x,f.x),Mp(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Sp=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:dl,CubicBezierCurve:_a,CubicBezierCurve3:pl,EllipseCurve:ao,LineCurve:va,LineCurve3:ml,QuadraticBezierCurve:ya,QuadraticBezierCurve3:gl,SplineCurve:Ma}),xl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sp[s.type]().fromJSON(s))}return this}},hr=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new va(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ya(this.currentPoint.clone(),new Ht(t,e),new Ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new _a(this.currentPoint.clone(),new Ht(t,e),new Ht(i,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ao(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},co=class extends hr{constructor(t){super(t),this.uuid=_o(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new hr().fromJSON(s))}return this}};function fg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ym(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=xg(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let g=e;g<s;g+=e){let p=n[g],x=n[g+1];p<a&&(a=p),x<c&&(c=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Sa(r,o,e,a,c,l,0),o}function ym(n,t,e,i,s){let r;if(s===Cg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=bp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=bp(o/i|0,n[o],n[o+1],r);return r&&lo(r,r.next)&&(wa(r),r=r.next),r}function ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(lo(e,e.next)||tn(e.prev,e,e.next)===0)){if(wa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Sg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?pg(n,i,s,r):dg(n)){t.push(c.i,n.i,l.i),wa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=mg(ur(n),t),Sa(n,t,e,i,s,r,2)):o===2&&gg(n,t,e,i,s,r):Sa(ur(n),t,e,i,s,r,1);break}}}function dg(n){let t=n.prev,e=n,i=n.next;if(tn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),g=Math.max(s,r,o),p=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=f&&x.y<=p&&ea(s,a,r,c,o,l,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function pg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(tn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,g=o.y,p=Math.min(a,c,l),x=Math.min(u,f,g),v=Math.max(a,c,l),m=Math.max(u,f,g),d=rf(p,x,t,e,i),A=rf(v,m,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=d&&S&&S.z<=A;){if(M.x>=p&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ea(a,u,c,f,l,g,M.x,M.y)&&tn(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&ea(a,u,c,f,l,g,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ea(a,u,c,f,l,g,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=A;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&ea(a,u,c,f,l,g,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function mg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!lo(i,s)&&Sm(i,e,e.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,e.i,s.i),wa(e),wa(e.next),e=n=s),e=e.next}while(e!==n);return ur(e)}function gg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Eg(o,a)){let c=bm(o,a);o=ur(o,o.next),c=ur(c,c.next),Sa(o,t,e,i,s,r,0),Sa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=ym(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(wg(l))}s.sort(_g);for(let r=0;r<s.length;r++)e=vg(s[r],e);return e}function _g(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vg(n,t){let e=yg(n,t);if(!e)return t;let i=bm(e,n);return ur(i,i.next),ur(e,e.next)}function yg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(lo(n,e))return e;do{if(lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Mm(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ba(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Mg(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Mg(n,t){return tn(n.prev,n,t.prev)<0&&tn(t.next,n,n.next)<0}function Sg(n,t,e,i){let s=n;do s.z===0&&(s.z=rf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bg(s)}function bg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function rf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ea(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mm(n,t,e,i,s,r,o,a)}function Eg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Tg(n,t)&&(ba(n,t)&&ba(t,n)&&Ag(n,t)&&(tn(n.prev,n,t.prev)||tn(n,t.prev,t))||lo(n,t)&&tn(n.prev,n,n.next)>0&&tn(t.prev,t,t.next)>0)}function tn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function lo(n,t){return n.x===t.x&&n.y===t.y}function Sm(n,t,e,i){let s=$c(tn(n,t,e)),r=$c(tn(n,t,i)),o=$c(tn(e,i,n)),a=$c(tn(e,i,t));return!!(s!==r&&o!==a||s===0&&Jc(n,e,t)||r===0&&Jc(n,i,t)||o===0&&Jc(e,n,i)||a===0&&Jc(e,t,i))}function Jc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $c(n){return n>0?1:n<0?-1:0}function Tg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return tn(n.prev,n,n.next)<0?tn(n,t,n.next)>=0&&tn(n,n.prev,t)>=0:tn(n,t,n.prev)<0||tn(n,n.next,t)<0}function Ag(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bm(n,t){let e=of(n.i,n.x,n.y),i=of(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bp(n,t,e,i){let s=of(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function of(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var af=class{static triangulate(t,e,i=2){return fg(t,e,i)}},to=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wp(t),Ep(i,t);let o=t.length;e.forEach(wp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ep(i,e[c]);let a=af.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ep(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ns=class n extends ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xi=class n extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,g=e/c,p=[],x=[],v=[],m=[];for(let d=0;d<u;d++){let A=d*g-o;for(let M=0;M<l;M++){let S=M*f-r;x.push(S,-A,0),v.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let A=0;A<a;A++){let M=A+l*d,S=A+l*(d+1),G=A+1+l*(d+1),R=A+1+l*d;p.push(M,S,R),p.push(S,G,R)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ea=class n extends Xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,g=(e-t)/s,p=new K,x=new Ht;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=g}for(let v=0;v<s;v++){let m=v*(i+1);for(let d=0;d<i;d++){let A=d+m,M=A,S=A+i+1,G=A+i+2,R=A+1;a.push(M,S,R),a.push(S,G,R)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ta=class n extends Xe{constructor(t=new co([new Ht(0,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(u){let f=s.length/3,g=u.extractPoints(e),p=g.shape,x=g.holes;to.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=x.length;m<d;m++){let A=x[m];to.isClockWise(A)===!0&&(x[m]=A.reverse())}let v=to.triangulateShape(p,x);for(let m=0,d=x.length;m<d;m++){let A=x[m];p=p.concat(A)}for(let m=0,d=p.length;m<d;m++){let A=p[m];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let m=0,d=v.length;m<d;m++){let A=v[m],M=A[0]+f,S=A[1]+f,G=A[2]+f;i.push(M,S,G),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Rg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Hi=class n extends Xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new K,g=new K,p=[],x=[],v=[],m=[];for(let d=0;d<=i;d++){let A=[],M=d/i,S=0;d===0&&o===0?S=.5/e:d===i&&c===Math.PI&&(S=-.5/e);for(let G=0;G<=e;G++){let R=G/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),m.push(R+S,1-M),A.push(l++)}u.push(A)}for(let d=0;d<i;d++)for(let A=0;A<e;A++){let M=u[d][A+1],S=u[d][A],G=u[d+1][A],R=u[d+1][A+1];(d!==0||o>0)&&p.push(M,S,R),(d!==i-1||c<Math.PI)&&p.push(S,G,R)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Aa=class n extends Xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,f=new K,g=new K;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,A=(s+1)*p+x;o.push(v,m,A),o.push(m,d,A)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fr=class extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _l=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:r=t,a=2*e-i;break;case ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=t,c=2*i-e;break;case ef:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,d=-g*m+2*g*v-g*x,A=(1+g)*m+(-1.5-2*g)*v+(-.5+g)*x+1,M=(-1-p)*m+(1.5+p)*v+.5*x,S=p*m-p*v;for(let G=0;G!==a;++G)r[G]=d*o[u+G]+A*o[l+G]+M*o[c+G]+S*o[f+G];return r}},Ml=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*f+o[c+g]*u;return r}},Sl=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kc(e,this.TimeBufferType),this.values=Kc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kc(t.times,Array),values:Kc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ig(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,g=f-i,p=f+i;for(let x=0;x!==i;++x){let v=e[f+x];if(v!==e[g+x]||v!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,g=o*i;for(let p=0;p!==i;++p)e[g+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=nl;var Fs=class extends oi{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=sa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="color";var wl=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="number";var El=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ls.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ca=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends oi{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=sa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="vector";var cf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Al=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=l.length;f<g;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},wm=new Al,ho=class{constructor(t){this.manager=t!==void 0?t:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=class extends ho{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=cf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=no("img");function c(){u(),cf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ra=class extends ho{constructor(t){super(t)}load(t,e,i,s){let r=new zn,o=new Cl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},pr=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ia=class extends pr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ku=new He,Tp=new K,Ap=new K,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ap),e.updateMatrixWorld(),Ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cp=new He,ta=new K,ju=new K,lf=class extends Rl{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Oe(2,1,1,1),new Oe(0,1,1,1),new Oe(3,1,1,1),new Oe(1,1,1,1),new Oe(3,0,1,1),new Oe(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ta.setFromMatrixPosition(t.matrixWorld),i.position.copy(ta),ju.copy(i.position),ju.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ju),i.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),Cp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cp)}},Pa=class extends pr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},La=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hf=class extends Rl{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new hf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},za=class extends pr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Il=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pf="\\[\\]\\.:\\/",Pg=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",Lg="[^"+Pf.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Dg=/(WCOD+)?/.source.replace("WCOD",Lg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),Fg=new RegExp("^"+zg+Dg+Ug+Ng+"$"),Og=["material","materials","bones","map"],uf=class{constructor(t,e,i){let s=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=uf;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);function zf(n,t,e,i){let s=Bg(i);switch(e){case Mf:return n*t;case ql:return n*t/s.components*s.byteLength;case Yl:return n*t/s.components*s.byteLength;case bf:return n*t*2/s.components*s.byteLength;case Zl:return n*t*2/s.components*s.byteLength;case Sf:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case Jl:return n*t*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:case Ql:return Math.max(n,16)*Math.max(t,8)/4;case $l:case jl:return Math.max(n,8)*Math.max(t,8)/2;case th:case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ka:case xh:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wf:case vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yh:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(n){switch(n){case Di:case _f:return{byteLength:1,components:1};case po:case vf:case mo:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ks:case Hl:case Ui:return{byteLength:4,components:1};case yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function kg(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let g=0;for(let p=1;p<f.length;p++){let x=f[g],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++g,f[g]=v)}f.length=g+1;for(let p=0,x=f.length;p<x;p++){let v=f[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tx=`#ifdef USE_IRIDESCENCE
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
#endif`,ex=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`struct PhysicalMaterial {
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
}`,kx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define MATCAP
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
}`,r2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,a2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,l2=`#define PHONG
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
}`,h2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,d2=`#define TOON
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
}`,p2=`uniform float size;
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,_2=`uniform float rotation;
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
}`,v2=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Gg,alphahash_pars_fragment:Vg,alphamap_fragment:Hg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:$g,begin_vertex:Kg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:tx,bumpmap_pars_fragment:ex,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:hx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:_x,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:Mx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:zx,envmap_vertex:bx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Nx,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:kx,lights_fragment_maps:Gx,lights_fragment_end:Vx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:$x,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Qx,morphcolor_vertex:t_,morphnormal_vertex:e_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:c_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:__,dithering_pars_fragment:v_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:b_,shadowmap_vertex:w_,shadowmask_pars_fragment:E_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:C_,skinnormal_vertex:R_,specularmap_fragment:I_,specularmap_pars_fragment:P_,tonemapping_fragment:L_,tonemapping_pars_fragment:z_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:N_,uv_pars_vertex:F_,uv_vertex:O_,worldpos_vertex:B_,background_vert:k_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:H_,cube_vert:W_,cube_frag:X_,depth_vert:q_,depth_frag:Y_,distanceRGBA_vert:Z_,distanceRGBA_frag:J_,equirect_vert:$_,equirect_frag:K_,linedashed_vert:j_,linedashed_frag:Q_,meshbasic_vert:t2,meshbasic_frag:e2,meshlambert_vert:n2,meshlambert_frag:i2,meshmatcap_vert:s2,meshmatcap_frag:r2,meshnormal_vert:o2,meshnormal_frag:a2,meshphong_vert:c2,meshphong_frag:l2,meshphysical_vert:h2,meshphysical_frag:u2,meshtoon_vert:f2,meshtoon_frag:d2,points_vert:p2,points_frag:m2,shadow_vert:g2,shadow_frag:x2,sprite_vert:_2,sprite_frag:v2},Bt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},qi={basic:{uniforms:Dn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Dn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Dn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Dn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Dn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Dn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Dn([Bt.points,Bt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Dn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Dn([Bt.common,Bt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Dn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Dn([Bt.sprite,Bt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Dn([Bt.common,Bt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Dn([Bt.lights,Bt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};qi.physical={uniforms:Dn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Sh={r:0,b:0,g:0},_r=new Li,y2=new He;function M2(n,t,e,i,s,r,o){let a=new de(0),c=r===!0?0:1,l,u,f=null,g=0,p=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1,G=x(M);G===null?d(a,c):G&&G.isColor&&(d(G,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,S){let G=x(S);G&&(G.isCubeTexture||G.mapping===Da)?(u===void 0&&(u=new Ae(new Us(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:xr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_r.copy(S.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(y2.makeRotationFromEuler(_r)),u.material.toneMapped=De.getTransfer(G.colorSpace)!==Be,(f!==G||g!==G.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=G,g=G.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(l===void 0&&(l=new Ae(new xi(2,2),new zi({name:"BackgroundMaterial",uniforms:xr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=G,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=De.getTransfer(G.colorSpace)!==Be,G.matrixAutoUpdate===!0&&G.updateMatrix(),l.material.uniforms.uvTransform.value.copy(G.matrix),(f!==G||g!==G.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=G,g=G.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,S){M.getRGB(Sh,Rf(n)),i.buffers.color.setClear(Sh.r,Sh.g,Sh.b,S,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:m,dispose:A}}function S2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,o=!1;function a(b,k,Y,X,Q){let ct=!1,tt=f(X,Y,k);r!==tt&&(r=tt,l(r.object)),ct=p(b,X,Y,Q),ct&&x(b,X,Y,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,S(b,k,Y,X),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,k,Y){let X=Y.wireframe===!0,Q=i[b.id];Q===void 0&&(Q={},i[b.id]=Q);let ct=Q[k.id];ct===void 0&&(ct={},Q[k.id]=ct);let tt=ct[X];return tt===void 0&&(tt=g(c()),ct[X]=tt),tt}function g(b){let k=[],Y=[],X=[];for(let Q=0;Q<e;Q++)k[Q]=0,Y[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Y,attributeDivisors:X,object:b,attributes:{},index:null}}function p(b,k,Y,X){let Q=r.attributes,ct=k.attributes,tt=0,xt=Y.getAttributes();for(let rt in xt)if(xt[rt].location>=0){let Rt=Q[rt],Ot=ct[rt];if(Ot===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(Ot=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(Ot=b.instanceColor)),Rt===void 0||Rt.attribute!==Ot||Ot&&Rt.data!==Ot.data)return!0;tt++}return r.attributesNum!==tt||r.index!==X}function x(b,k,Y,X){let Q={},ct=k.attributes,tt=0,xt=Y.getAttributes();for(let rt in xt)if(xt[rt].location>=0){let Rt=ct[rt];Rt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor));let Ot={};Ot.attribute=Rt,Rt&&Rt.data&&(Ot.data=Rt.data),Q[rt]=Ot,tt++}r.attributes=Q,r.attributesNum=tt,r.index=X}function v(){let b=r.newAttributes;for(let k=0,Y=b.length;k<Y;k++)b[k]=0}function m(b){d(b,0)}function d(b,k){let Y=r.newAttributes,X=r.enabledAttributes,Q=r.attributeDivisors;Y[b]=1,X[b]===0&&(n.enableVertexAttribArray(b),X[b]=1),Q[b]!==k&&(n.vertexAttribDivisor(b,k),Q[b]=k)}function A(){let b=r.newAttributes,k=r.enabledAttributes;for(let Y=0,X=k.length;Y<X;Y++)k[Y]!==b[Y]&&(n.disableVertexAttribArray(Y),k[Y]=0)}function M(b,k,Y,X,Q,ct,tt){tt===!0?n.vertexAttribIPointer(b,k,Y,Q,ct):n.vertexAttribPointer(b,k,Y,X,Q,ct)}function S(b,k,Y,X){v();let Q=X.attributes,ct=Y.getAttributes(),tt=k.defaultAttributeValues;for(let xt in ct){let rt=ct[xt];if(rt.location>=0){let vt=Q[xt];if(vt===void 0&&(xt==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),xt==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),vt!==void 0){let Rt=vt.normalized,Ot=vt.itemSize,$t=t.get(vt);if($t===void 0)continue;let Kt=$t.buffer,lt=$t.type,Tt=$t.bytesPerElement,qt=lt===n.INT||lt===n.UNSIGNED_INT||vt.gpuType===Hl;if(vt.isInterleavedBufferAttribute){let zt=vt.data,Wt=zt.stride,ne=vt.offset;if(zt.isInstancedInterleavedBuffer){for(let jt=0;jt<rt.locationSize;jt++)d(rt.location+jt,zt.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let jt=0;jt<rt.locationSize;jt++)m(rt.location+jt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let jt=0;jt<rt.locationSize;jt++)M(rt.location+jt,Ot/rt.locationSize,lt,Rt,Wt*Tt,(ne+Ot/rt.locationSize*jt)*Tt,qt)}else{if(vt.isInstancedBufferAttribute){for(let zt=0;zt<rt.locationSize;zt++)d(rt.location+zt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let zt=0;zt<rt.locationSize;zt++)m(rt.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let zt=0;zt<rt.locationSize;zt++)M(rt.location+zt,Ot/rt.locationSize,lt,Rt,Ot*Tt,Ot/rt.locationSize*zt*Tt,qt)}}else if(tt!==void 0){let Rt=tt[xt];if(Rt!==void 0)switch(Rt.length){case 2:n.vertexAttrib2fv(rt.location,Rt);break;case 3:n.vertexAttrib3fv(rt.location,Rt);break;case 4:n.vertexAttrib4fv(rt.location,Rt);break;default:n.vertexAttrib1fv(rt.location,Rt)}}}}A()}function G(){D();for(let b in i){let k=i[b];for(let Y in k){let X=k[Y];for(let Q in X)u(X[Q].object),delete X[Q];delete k[Y]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let k=i[b.id];for(let Y in k){let X=k[Y];for(let Q in X)u(X[Q].object),delete X[Q];delete k[Y]}delete i[b.id]}function L(b){for(let k in i){let Y=i[k];if(Y[b.id]===void 0)continue;let X=Y[b.id];for(let Q in X)u(X[Q].object),delete X[Q];delete Y[b.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:G,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function b2(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,i,1)}function c(l,u,f,g){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,g,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v]*g[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function w2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==_i&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Di&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ui&&!D)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:G,maxSamples:R}}function E2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bi,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let p=f.length!==0||g||i!==0||s;return s=g,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,p){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let A=r?0:i,M=A*4,S=d.clippingState||null;c.value=S,S=u(x,g,M,p);for(let G=0;G!==M;++G)S[G]=e[G];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,g,p,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=p+v*4,A=g.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,S=p;M!==v;++M,S+=4)o.copy(f[M]).applyMatrix4(A,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function T2(n){let t=new WeakMap;function e(o,a){return a===fo?o.mapping=mr:a===Gl&&(o.mapping=gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fo||a===Gl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ll(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var yo=4,Em=[.125,.215,.35,.446,.526,.582],Mr=20,Df=new La,Tm=new de,Uf=null,Nf=0,Ff=0,Of=!1,yr=(1+Math.sqrt(5))/2,vo=1/yr,Am=[new K(-yr,vo,0),new K(yr,vo,0),new K(-vo,0,yr),new K(vo,0,yr),new K(0,yr,-vo),new K(0,yr,vo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],A2=new K,Eh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=A2}=r;Uf=this._renderer.getRenderTarget(),Nf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uf,Nf,Ff),this._renderer.xr.enabled=Of,t.scissorTest=!1,bh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uf=this._renderer.getRenderTarget(),Nf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:mo,format:_i,colorSpace:cr,depthBuffer:!1},s=Cm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C2(r)),this._blurMaterial=R2(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Df)}_sceneToCubeUV(t,e,i,s,r){let c=new Tn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,p=f.toneMapping;f.getClearColor(Tm),f.toneMapping=us,f.autoClear=!1;let x=new gi({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),v=new Ae(new Us,x),m=!1,d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,m=!0):(x.color.copy(Tm),m=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[A],r.y,r.z)):M===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[A]));let S=this._cubeSize;bh(s,M*S,A>2?S:0,S,S),f.setRenderTarget(s),m&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=g,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;bh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Df)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Am[(s-r-1)%Am.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ae(this._lodPlanes[s],l),g=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mr-1),v=r/x,m=isFinite(r)?1+Math.floor(u*v):Mr;m>Mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);let d=[],A=0;for(let L=0;L<Mr;++L){let D=L/v,T=Math.exp(-D*D/2);d.push(T),L===0?A+=T:L<m&&(A+=2*T)}for(let L=0;L<d.length;L++)d[L]=d[L]/A;g.envMap.value=t.texture,g.samples.value=m,g.weights.value=d,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:M}=this;g.dTheta.value=x,g.mipInt.value=M-i;let S=this._sizeLods[s],G=3*S*(s>M-yo?s-M+yo:0),R=4*(this._cubeSize-S);bh(e,G,R,3*S,2*S),c.setRenderTarget(e),c.render(f,Df)}};function C2(n){let t=[],e=[],i=[],s=n,r=n-yo+1+Em.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-yo?c=Em[o-n+yo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,g=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,v=3,m=2,d=1,A=new Float32Array(v*x*p),M=new Float32Array(m*x*p),S=new Float32Array(d*x*p);for(let R=0;R<p;R++){let L=R%3*2/3-1,D=R>2?0:-1,T=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];A.set(T,v*x*R),M.set(g,m*x*R);let b=[R,R,R,R,R,R];S.set(b,d*x*R)}let G=new Xe;G.setAttribute("position",new Jn(A,v)),G.setAttribute("uv",new Jn(M,m)),G.setAttribute("faceIndex",new Jn(S,d)),t.push(G),s>yo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cm(n,t,e){let i=new Gi(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function R2(n,t,e){let i=new Float32Array(Mr),s=new K(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Rm(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Im(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Zf(){return`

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
	`}function I2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===fo||c===Gl,u=c===mr||c===gr;if(l||u){let f=t.get(a),g=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new Eh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Eh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function P2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L2(n,t,e,i){let s={},r=new WeakMap;function o(f){let g=f.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let p=r.get(g);p&&(t.remove(p),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(f,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(f){let g=f.attributes;for(let p in g)t.update(g[p],n.ARRAY_BUFFER)}function l(f){let g=[],p=f.index,x=f.attributes.position,v=0;if(p!==null){let A=p.array;v=p.version;for(let M=0,S=A.length;M<S;M+=3){let G=A[M+0],R=A[M+1],L=A[M+2];g.push(G,R,R,L,L,G)}}else if(x!==void 0){let A=x.array;v=x.version;for(let M=0,S=A.length/3-1;M<S;M+=3){let G=M+0,R=M+1,L=M+2;g.push(G,R,R,L,L,G)}}else return;let m=new(Cf(g)?ha:la)(g,1);m.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let g=r.get(f);if(g){let p=f.index;p!==null&&g.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function z2(n,t,e){let i;function s(g){i=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,p){n.drawElements(i,p,r,g*o),e.update(p,i,1)}function l(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,g*o,x),e.update(p,i,x))}function u(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,i,1)}function f(g,p,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g.length;d++)l(g[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,g,0,v,0,x);let d=0;for(let A=0;A<x;A++)d+=p[A]*v[A];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function D2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U2(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,g=i.get(a);if(g===void 0||g.count!==f){let T=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",T)};g!==void 0&&g.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,G=1;S>t.maxTextureSize&&(G=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*G*4*f),L=new aa(R,S,G,f);L.type=Ui,L.needsUpdate=!0;let D=M*4;for(let b=0;b<f;b++){let k=m[b],Y=d[b],X=A[b],Q=S*G*4*b;for(let ct=0;ct<k.count;ct++){let tt=ct*D;p===!0&&(s.fromBufferAttribute(k,ct),R[Q+tt+0]=s.x,R[Q+tt+1]=s.y,R[Q+tt+2]=s.z,R[Q+tt+3]=0),x===!0&&(s.fromBufferAttribute(Y,ct),R[Q+tt+4]=s.x,R[Q+tt+5]=s.y,R[Q+tt+6]=s.z,R[Q+tt+7]=0),v===!0&&(s.fromBufferAttribute(X,ct),R[Q+tt+8]=s.x,R[Q+tt+9]=s.y,R[Q+tt+10]=s.z,R[Q+tt+11]=X.itemSize===4?s.w:1)}}g={count:f,texture:L,size:new Ht(S,G)},i.set(a,g),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function N2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Jm=new zn,Pm=new ga(1,1),$m=new aa,Km=new ol,jm=new fa,Lm=[],zm=[],Dm=new Float32Array(16),Um=new Float32Array(9),Nm=new Float32Array(4);function So(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ah(n,t){let e=zm[t];e===void 0&&(e=new Int32Array(t),zm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function F2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function B2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function k2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function G2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,i))return;Nm.set(i),n.uniformMatrix2fv(this.addr,!1,Nm),vn(e,i)}}function V2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,i))return;Um.set(i),n.uniformMatrix3fv(this.addr,!1,Um),vn(e,i)}}function H2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,i))return;Dm.set(i),n.uniformMatrix4fv(this.addr,!1,Dm),vn(e,i)}}function W2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function Y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function Z2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function $2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function K2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function j2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pm.compareFunction=Tf,r=Pm):r=Jm,e.setTexture2D(t||r,s)}function Q2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Km,s)}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||jm,s)}function ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$m,s)}function nv(n){switch(n){case 5126:return F2;case 35664:return O2;case 35665:return B2;case 35666:return k2;case 35674:return G2;case 35675:return V2;case 35676:return H2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return Y2;case 5125:return Z2;case 36294:return J2;case 36295:return $2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}function iv(n,t){n.uniform1fv(this.addr,t)}function sv(n,t){let e=So(t,this.size,2);n.uniform2fv(this.addr,e)}function rv(n,t){let e=So(t,this.size,3);n.uniform3fv(this.addr,e)}function ov(n,t){let e=So(t,this.size,4);n.uniform4fv(this.addr,e)}function av(n,t){let e=So(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cv(n,t){let e=So(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lv(n,t){let e=So(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hv(n,t){n.uniform1iv(this.addr,t)}function uv(n,t){n.uniform2iv(this.addr,t)}function fv(n,t){n.uniform3iv(this.addr,t)}function dv(n,t){n.uniform4iv(this.addr,t)}function pv(n,t){n.uniform1uiv(this.addr,t)}function mv(n,t){n.uniform2uiv(this.addr,t)}function gv(n,t){n.uniform3uiv(this.addr,t)}function xv(n,t){n.uniform4uiv(this.addr,t)}function _v(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jm,r[o])}function vv(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Km,r[o])}function yv(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jm,r[o])}function Mv(n,t,e){let i=this.cache,s=t.length,r=Ah(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$m,r[o])}function Sv(n){switch(n){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}var kf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nv(e.type)}},Gf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},Vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function bv(n,t,e){let i=n.name,s=i.length;for(Bf.lastIndex=0;;){let r=Bf.exec(i),o=Bf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fm(e,l===void 0?new kf(a,n,t):new Gf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Vf(a),Fm(e,f)),e=f}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wv=37297,Ev=0;function Tv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bm=new ye;function Av(n){De._getMatrix(Bm,De.workingColorSpace,n);let t=`mat3( ${Bm.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function km(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Tv(n.getShaderSource(t),o)}else return s}function Cv(n,t){let e=Av(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rv(n,t){let e;switch(t){case Kp:e="Linear";break;case jp:e="Reinhard";break;case Qp:e="Cineon";break;case kl:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wh=new K;function Iv(){De.getLuminanceCoefficients(wh);let n=wh.x.toFixed(4),t=wh.y.toFixed(4),e=wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Lv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ga(n){return n!==""}function Gm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(n){return n.replace(Dv,Nv)}var Uv=new Map;function Nv(n,t){let e=be[t];if(e===void 0){let i=Uv.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hf(e)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(n){return n.replace(Fv,Ov)}function Ov(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Bv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===df?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function kv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function Vv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gf:t="ENVMAP_BLENDING_MULTIPLY";break;case Jp:t="ENVMAP_BLENDING_MIX";break;case $p:t="ENVMAP_BLENDING_ADD";break}return t}function Hv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Wv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Bv(e),l=kv(e),u=Gv(e),f=Vv(e),g=Hv(e),p=Pv(e),x=Lv(r),v=s.createProgram(),m,d,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ga).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ga).join(`
`),d.length>0&&(d+=`
`)):(m=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),d=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?be.tonemapping_pars_fragment:"",e.toneMapping!==us?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Hf(o),o=Gm(o,e),o=Vm(o,e),a=Hf(a),a=Gm(a,e),a=Vm(a,e),o=Hm(o),a=Hm(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=A+m+o,S=A+d+a,G=Om(s,s.VERTEX_SHADER,M),R=Om(s,s.FRAGMENT_SHADER,S);s.attachShader(v,G),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(k){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(G).trim(),Q=s.getShaderInfoLog(R).trim(),ct=!0,tt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ct=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,G,R);else{let xt=km(s,G,"vertex"),rt=km(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Y+`
`+xt+`
`+rt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||Q==="")&&(tt=!1);tt&&(k.diagnostics={runnable:ct,programLog:Y,vertexShader:{log:X,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(G),s.deleteShader(R),D=new Mo(s,v),T=zv(s,v)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,wv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=G,this.fragmentShader=R,this}var Xv=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xf(t),e.set(t,i)),i}},Xf=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function qv(n,t,e,i,s,r,o){let a=new ca,c=new Wf,l=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,b,k,Y,X){let Q=Y.fog,ct=X.geometry,tt=T.isMeshStandardMaterial?Y.environment:null,xt=(T.isMeshStandardMaterial?e:t).get(T.envMap||tt),rt=xt&&xt.mapping===Da?xt.image.height:null,vt=x[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Rt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ot=Rt!==void 0?Rt.length:0,$t=0;ct.morphAttributes.position!==void 0&&($t=1),ct.morphAttributes.normal!==void 0&&($t=2),ct.morphAttributes.color!==void 0&&($t=3);let Kt,lt,Tt,qt;if(vt){let oe=qi[vt];Kt=oe.vertexShader,lt=oe.fragmentShader}else Kt=T.vertexShader,lt=T.fragmentShader,c.update(T),Tt=c.getVertexShaderID(T),qt=c.getFragmentShaderID(T);let zt=n.getRenderTarget(),Wt=n.state.buffers.depth.getReversed(),ne=X.isInstancedMesh===!0,jt=X.isBatchedMesh===!0,Me=!!T.map,Ce=!!T.matcap,ve=!!xt,J=!!T.aoMap,re=!!T.lightMap,Re=!!T.bumpMap,we=!!T.normalMap,Yt=!!T.displacementMap,pe=!!T.emissiveMap,Qt=!!T.metalnessMap,xe=!!T.roughnessMap,Se=T.anisotropy>0,V=T.clearcoat>0,E=T.dispersion>0,st=T.iridescence>0,_t=T.sheen>0,St=T.transmission>0,ft=Se&&!!T.anisotropyMap,Zt=V&&!!T.clearcoatMap,Pt=V&&!!T.clearcoatNormalMap,Xt=V&&!!T.clearcoatRoughnessMap,Jt=st&&!!T.iridescenceMap,At=st&&!!T.iridescenceThicknessMap,Vt=_t&&!!T.sheenColorMap,ae=_t&&!!T.sheenRoughnessMap,te=!!T.specularMap,yt=!!T.specularColorMap,Z=!!T.specularIntensityMap,$=St&&!!T.transmissionMap,Dt=St&&!!T.thicknessMap,ut=!!T.gradientMap,Nt=!!T.alphaMap,Ct=T.alphaTest>0,pt=!!T.alphaHash,Gt=!!T.extensions,ue=us;T.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ue=n.toneMapping);let Ee={shaderID:vt,shaderType:T.type,shaderName:T.name,vertexShader:Kt,fragmentShader:lt,defines:T.defines,customVertexShaderID:Tt,customFragmentShaderID:qt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:jt,batchingColor:jt&&X._colorsTexture!==null,instancing:ne,instancingColor:ne&&X.instanceColor!==null,instancingMorph:ne&&X.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:cr,alphaToCoverage:!!T.alphaToCoverage,map:Me,matcap:Ce,envMap:ve,envMapMode:ve&&xt.mapping,envMapCubeUVHeight:rt,aoMap:J,lightMap:re,bumpMap:Re,normalMap:we,displacementMap:g&&Yt,emissiveMap:pe,normalMapObjectSpace:we&&T.normalMapType===om,normalMapTangentSpace:we&&T.normalMapType===Ef,metalnessMap:Qt,roughnessMap:xe,anisotropy:Se,anisotropyMap:ft,clearcoat:V,clearcoatMap:Zt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Xt,dispersion:E,iridescence:st,iridescenceMap:Jt,iridescenceThicknessMap:At,sheen:_t,sheenColorMap:Vt,sheenRoughnessMap:ae,specularMap:te,specularColorMap:yt,specularIntensityMap:Z,transmission:St,transmissionMap:$,thicknessMap:Dt,gradientMap:ut,opaque:T.transparent===!1&&T.blending===or&&T.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Ct,alphaHash:pt,combine:T.combine,mapUv:Me&&v(T.map.channel),aoMapUv:J&&v(T.aoMap.channel),lightMapUv:re&&v(T.lightMap.channel),bumpMapUv:Re&&v(T.bumpMap.channel),normalMapUv:we&&v(T.normalMap.channel),displacementMapUv:Yt&&v(T.displacementMap.channel),emissiveMapUv:pe&&v(T.emissiveMap.channel),metalnessMapUv:Qt&&v(T.metalnessMap.channel),roughnessMapUv:xe&&v(T.roughnessMap.channel),anisotropyMapUv:ft&&v(T.anisotropyMap.channel),clearcoatMapUv:Zt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:ae&&v(T.sheenRoughnessMap.channel),specularMapUv:te&&v(T.specularMap.channel),specularColorMapUv:yt&&v(T.specularColorMap.channel),specularIntensityMapUv:Z&&v(T.specularIntensityMap.channel),transmissionMapUv:$&&v(T.transmissionMap.channel),thicknessMapUv:Dt&&v(T.thicknessMap.channel),alphaMapUv:Nt&&v(T.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(we||Se),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ct.attributes.uv&&(Me||Nt),fog:!!Q,useFog:T.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Wt,skinning:X.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:$t,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Me&&T.map.isVideoTexture===!0&&De.getTransfer(T.map.colorSpace)===Be,decodeVideoTextureEmissive:pe&&T.emissiveMap.isVideoTexture===!0&&De.getTransfer(T.emissiveMap.colorSpace)===Be,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cn,flipSided:T.side===Hn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Gt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&T.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function d(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let k in T.defines)b.push(k),b.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(A(b,T),M(b,T),b.push(n.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function A(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let b=x[T.type],k;if(b){let Y=qi[b];k=vm.clone(Y.uniforms)}else k=T.uniforms;return k}function G(T,b){let k;for(let Y=0,X=u.length;Y<X;Y++){let Q=u[Y];if(Q.cacheKey===b){k=Q,++k.usedTimes;break}}return k===void 0&&(k=new Wv(n,b,T,r),u.push(k)),k}function R(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function L(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:G,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:D}}function Yv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,g,p,x,v,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:g,material:p,groupOrder:x,renderOrder:f.renderOrder,z:v,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=g,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function a(f,g,p,x,v,m){let d=o(f,g,p,x,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,g,p,x,v,m){let d=o(f,g,p,x,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,g){e.length>1&&e.sort(f||Zv),i.length>1&&i.sort(g||Xm),s.length>1&&s.sort(g||Xm)}function u(){for(let f=t,g=n.length;f<g;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Jv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new qm,n.set(i,[o])):s>=r.length?(o=new qm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new de};break;case"SpotLight":e={position:new K,direction:new K,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function Kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jv=0;function Qv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ty(n){let t=new $v,e=Kv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let s=new K,r=new He,o=new He;function a(l){let u=0,f=0,g=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,A=0,M=0,S=0,G=0,R=0,L=0;l.sort(Qv);for(let T=0,b=l.length;T<b;T++){let k=l[T],Y=k.color,X=k.intensity,Q=k.distance,ct=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=Y.r*X,f+=Y.g*X,g+=Y.b*X;else if(k.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(k.sh.coefficients[tt],X);L++}else if(k.isDirectionalLight){let tt=t.get(k);if(tt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let xt=k.shadow,rt=e.get(k);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,i.directionalShadow[p]=rt,i.directionalShadowMap[p]=ct,i.directionalShadowMatrix[p]=k.shadow.matrix,A++}i.directional[p]=tt,p++}else if(k.isSpotLight){let tt=t.get(k);tt.position.setFromMatrixPosition(k.matrixWorld),tt.color.copy(Y).multiplyScalar(X),tt.distance=Q,tt.coneCos=Math.cos(k.angle),tt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),tt.decay=k.decay,i.spot[v]=tt;let xt=k.shadow;if(k.map&&(i.spotLightMap[G]=k.map,G++,xt.updateMatrices(k),k.castShadow&&R++),i.spotLightMatrix[v]=xt.matrix,k.castShadow){let rt=e.get(k);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,i.spotShadow[v]=rt,i.spotShadowMap[v]=ct,S++}v++}else if(k.isRectAreaLight){let tt=t.get(k);tt.color.copy(Y).multiplyScalar(X),tt.halfWidth.set(k.width*.5,0,0),tt.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=tt,m++}else if(k.isPointLight){let tt=t.get(k);if(tt.color.copy(k.color).multiplyScalar(k.intensity),tt.distance=k.distance,tt.decay=k.decay,k.castShadow){let xt=k.shadow,rt=e.get(k);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,rt.shadowCameraNear=xt.camera.near,rt.shadowCameraFar=xt.camera.far,i.pointShadow[x]=rt,i.pointShadowMap[x]=ct,i.pointShadowMatrix[x]=k.shadow.matrix,M++}i.point[x]=tt,x++}else if(k.isHemisphereLight){let tt=t.get(k);tt.skyColor.copy(k.color).multiplyScalar(X),tt.groundColor.copy(k.groundColor).multiplyScalar(X),i.hemi[d]=tt,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let D=i.hash;(D.directionalLength!==p||D.pointLength!==x||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==A||D.numPointShadows!==M||D.numSpotShadows!==S||D.numSpotMaps!==G||D.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+G-R,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,D.directionalLength=p,D.pointLength=x,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=A,D.numPointShadows=M,D.numSpotShadows=S,D.numSpotMaps=G,D.numLightProbes=L,i.version=jv++)}function c(l,u){let f=0,g=0,p=0,x=0,v=0,m=u.matrixWorldInverse;for(let d=0,A=l.length;d<A;d++){let M=l[d];if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Ym(n){let t=new ty(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ey(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ym(n),t.set(s,[a])):r>=o.length?(a=new Ym(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(n,t,e){let i=new oo,s=new Ht,r=new Ht,o=new Oe,a=new _l({depthPacking:rm}),c=new vl,l={},u=e.maxTextureSize,f={[as]:Hn,[Hn]:as,[cn]:cn},g=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),p=g.clone();p.defines.HORIZONTAL_PASS=1;let x=new Xe;x.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(x,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let d=this.type;this.render=function(R,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),b=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(hs),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=d!==Wi&&this.type===Wi,Q=d===Wi&&this.type!==Wi;for(let ct=0,tt=R.length;ct<tt;ct++){let xt=R[ct],rt=xt.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let vt=rt.getFrameExtents();if(s.multiply(vt),r.copy(rt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/vt.x),s.x=r.x*vt.x,rt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/vt.y),s.y=r.y*vt.y,rt.mapSize.y=r.y)),rt.map===null||X===!0||Q===!0){let Ot=this.type!==Wi?{minFilter:$n,magFilter:$n}:{};rt.map!==null&&rt.map.dispose(),rt.map=new Gi(s.x,s.y,Ot),rt.map.texture.name=xt.name+".shadowMap",rt.camera.updateProjectionMatrix()}n.setRenderTarget(rt.map),n.clear();let Rt=rt.getViewportCount();for(let Ot=0;Ot<Rt;Ot++){let $t=rt.getViewport(Ot);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),Y.viewport(o),rt.updateMatrices(xt,Ot),i=rt.getFrustum(),S(L,D,rt.camera,xt,this.type)}rt.isPointLightShadow!==!0&&this.type===Wi&&A(rt,D),rt.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(T,b,k)};function A(R,L){let D=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gi(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,D,g,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,D,p,v,null)}function M(R,L,D,T){let b=null,k=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)b=k;else if(b=D.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let Y=b.uuid,X=L.uuid,Q=l[Y];Q===void 0&&(Q={},l[Y]=Q);let ct=Q[X];ct===void 0&&(ct=b.clone(),Q[X]=ct,L.addEventListener("dispose",G)),b=ct}if(b.visible=L.visible,b.wireframe=L.wireframe,T===Wi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:f[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=n.properties.get(b);Y.light=D}return b}function S(R,L,D,T,b){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Wi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let X=t.update(R),Q=R.material;if(Array.isArray(Q)){let ct=X.groups;for(let tt=0,xt=ct.length;tt<xt;tt++){let rt=ct[tt],vt=Q[rt.materialIndex];if(vt&&vt.visible){let Rt=M(R,vt,T,b);R.onBeforeShadow(n,R,L,D,X,Rt,rt),n.renderBufferDirect(D,null,X,Rt,R,rt),R.onAfterShadow(n,R,L,D,X,Rt,rt)}}}else if(Q.visible){let ct=M(R,Q,T,b);R.onBeforeShadow(n,R,L,D,X,ct,null),n.renderBufferDirect(D,null,X,ct,R,null),R.onAfterShadow(n,R,L,D,X,ct,null)}}let Y=R.children;for(let X=0,Q=Y.length;X<Q;X++)S(Y[X],L,D,T,b)}function G(R){R.target.removeEventListener("dispose",G);for(let D in l){let T=l[D],b=R.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var ry={[zl]:Dl,[Ul]:Ol,[Nl]:Bl,[ar]:Fl,[Dl]:zl,[Ol]:Ul,[Bl]:Nl,[Fl]:ar};function oy(n,t){function e(){let $=!1,Dt=new Oe,ut=null,Nt=new Oe(0,0,0,0);return{setMask:function(Ct){ut!==Ct&&!$&&(n.colorMask(Ct,Ct,Ct,Ct),ut=Ct)},setLocked:function(Ct){$=Ct},setClear:function(Ct,pt,Gt,ue,Ee){Ee===!0&&(Ct*=ue,pt*=ue,Gt*=ue),Dt.set(Ct,pt,Gt,ue),Nt.equals(Dt)===!1&&(n.clearColor(Ct,pt,Gt,ue),Nt.copy(Dt))},reset:function(){$=!1,ut=null,Nt.set(-1,0,0,0)}}}function i(){let $=!1,Dt=!1,ut=null,Nt=null,Ct=null;return{setReversed:function(pt){if(Dt!==pt){let Gt=t.get("EXT_clip_control");pt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Dt=pt;let ue=Ct;Ct=null,this.setClear(ue)}},getReversed:function(){return Dt},setTest:function(pt){pt?zt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(pt){ut!==pt&&!$&&(n.depthMask(pt),ut=pt)},setFunc:function(pt){if(Dt&&(pt=ry[pt]),Nt!==pt){switch(pt){case zl:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=pt}},setLocked:function(pt){$=pt},setClear:function(pt){Ct!==pt&&(Dt&&(pt=1-pt),n.clearDepth(pt),Ct=pt)},reset:function(){$=!1,ut=null,Nt=null,Ct=null,Dt=!1}}}function s(){let $=!1,Dt=null,ut=null,Nt=null,Ct=null,pt=null,Gt=null,ue=null,Ee=null;return{setTest:function(oe){$||(oe?zt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(oe){Dt!==oe&&!$&&(n.stencilMask(oe),Dt=oe)},setFunc:function(oe,Cn,dn){(ut!==oe||Nt!==Cn||Ct!==dn)&&(n.stencilFunc(oe,Cn,dn),ut=oe,Nt=Cn,Ct=dn)},setOp:function(oe,Cn,dn){(pt!==oe||Gt!==Cn||ue!==dn)&&(n.stencilOp(oe,Cn,dn),pt=oe,Gt=Cn,ue=dn)},setLocked:function(oe){$=oe},setClear:function(oe){Ee!==oe&&(n.clearStencil(oe),Ee=oe)},reset:function(){$=!1,Dt=null,ut=null,Nt=null,Ct=null,pt=null,Gt=null,ue=null,Ee=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},g=new WeakMap,p=[],x=null,v=!1,m=null,d=null,A=null,M=null,S=null,G=null,R=null,L=new de(0,0,0),D=0,T=!1,b=null,k=null,Y=null,X=null,Q=null,ct=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,xt=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),tt=xt>=1):rt.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),tt=xt>=2);let vt=null,Rt={},Ot=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),Kt=new Oe().fromArray(Ot),lt=new Oe().fromArray($t);function Tt($,Dt,ut,Nt){let Ct=new Uint8Array(4),pt=n.createTexture();n.bindTexture($,pt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<ut;Gt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Dt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(Dt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return pt}let qt={};qt[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),qt[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qt[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),zt(n.DEPTH_TEST),o.setFunc(ar),Re(!1),we(ff),zt(n.CULL_FACE),J(hs);function zt($){u[$]!==!0&&(n.enable($),u[$]=!0)}function Wt($){u[$]!==!1&&(n.disable($),u[$]=!1)}function ne($,Dt){return f[$]!==Dt?(n.bindFramebuffer($,Dt),f[$]=Dt,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Dt),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Dt),!0):!1}function jt($,Dt){let ut=p,Nt=!1;if($){ut=g.get(Dt),ut===void 0&&(ut=[],g.set(Dt,ut));let Ct=$.textures;if(ut.length!==Ct.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Gt=Ct.length;pt<Gt;pt++)ut[pt]=n.COLOR_ATTACHMENT0+pt;ut.length=Ct.length,Nt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(ut)}function Me($){return x!==$?(n.useProgram($),x=$,!0):!1}let Ce={[Ls]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[zp]:n.FUNC_REVERSE_SUBTRACT};Ce[Dp]=n.MIN,Ce[Up]=n.MAX;let ve={[Np]:n.ZERO,[Fp]:n.ONE,[Op]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Vp]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[Hp]:n.ONE_MINUS_DST_COLOR,[Gp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[qp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[Zp]:n.ONE_MINUS_CONSTANT_ALPHA};function J($,Dt,ut,Nt,Ct,pt,Gt,ue,Ee,oe){if($===hs){v===!0&&(Wt(n.BLEND),v=!1);return}if(v===!1&&(zt(n.BLEND),v=!0),$!==Pp){if($!==m||oe!==T){if((d!==Ls||S!==Ls)&&(n.blendEquation(n.FUNC_ADD),d=Ls,S=Ls),oe)switch($){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFunc(n.ONE,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}A=null,M=null,G=null,R=null,L.set(0,0,0),D=0,m=$,T=oe}return}Ct=Ct||Dt,pt=pt||ut,Gt=Gt||Nt,(Dt!==d||Ct!==S)&&(n.blendEquationSeparate(Ce[Dt],Ce[Ct]),d=Dt,S=Ct),(ut!==A||Nt!==M||pt!==G||Gt!==R)&&(n.blendFuncSeparate(ve[ut],ve[Nt],ve[pt],ve[Gt]),A=ut,M=Nt,G=pt,R=Gt),(ue.equals(L)===!1||Ee!==D)&&(n.blendColor(ue.r,ue.g,ue.b,Ee),L.copy(ue),D=Ee),m=$,T=!1}function re($,Dt){$.side===cn?Wt(n.CULL_FACE):zt(n.CULL_FACE);let ut=$.side===Hn;Dt&&(ut=!ut),Re(ut),$.blending===or&&$.transparent===!1?J(hs):J($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Nt=$.stencilWrite;a.setTest(Nt),Nt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),pe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?zt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function we($){$!==Rp?(zt(n.CULL_FACE),$!==k&&($===ff?n.cullFace(n.BACK):$===Ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),k=$}function Yt($){$!==Y&&(tt&&n.lineWidth($),Y=$)}function pe($,Dt,ut){$?(zt(n.POLYGON_OFFSET_FILL),(X!==Dt||Q!==ut)&&(n.polygonOffset(Dt,ut),X=Dt,Q=ut)):Wt(n.POLYGON_OFFSET_FILL)}function Qt($){$?zt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function xe($){$===void 0&&($=n.TEXTURE0+ct-1),vt!==$&&(n.activeTexture($),vt=$)}function Se($,Dt,ut){ut===void 0&&(vt===null?ut=n.TEXTURE0+ct-1:ut=vt);let Nt=Rt[ut];Nt===void 0&&(Nt={type:void 0,texture:void 0},Rt[ut]=Nt),(Nt.type!==$||Nt.texture!==Dt)&&(vt!==ut&&(n.activeTexture(ut),vt=ut),n.bindTexture($,Dt||qt[$]),Nt.type=$,Nt.texture=Dt)}function V(){let $=Rt[vt];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function st(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Xt(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Jt(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Vt($){Kt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Kt.copy($))}function ae($){lt.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),lt.copy($))}function te($,Dt){let ut=l.get(Dt);ut===void 0&&(ut=new WeakMap,l.set(Dt,ut));let Nt=ut.get($);Nt===void 0&&(Nt=n.getUniformBlockIndex(Dt,$.name),ut.set($,Nt))}function yt($,Dt){let Nt=l.get(Dt).get($);c.get(Dt)!==Nt&&(n.uniformBlockBinding(Dt,Nt,$.__bindingPointIndex),c.set(Dt,Nt))}function Z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},vt=null,Rt={},f={},g=new WeakMap,p=[],x=null,v=!1,m=null,d=null,A=null,M=null,S=null,G=null,R=null,L=new de(0,0,0),D=0,T=!1,b=null,k=null,Y=null,X=null,Q=null,Kt.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:zt,disable:Wt,bindFramebuffer:ne,drawBuffers:jt,useProgram:Me,setBlending:J,setMaterial:re,setFlipSided:Re,setCullFace:we,setLineWidth:Yt,setPolygonOffset:pe,setScissorTest:Qt,activeTexture:xe,bindTexture:Se,unbindTexture:V,compressedTexImage2D:E,compressedTexImage3D:st,texImage2D:Jt,texImage3D:At,updateUBOMapping:te,uniformBlockBinding:yt,texStorage2D:Pt,texStorage3D:Xt,texSubImage2D:_t,texSubImage3D:St,compressedTexSubImage2D:ft,compressedTexSubImage3D:Zt,scissor:Vt,viewport:ae,reset:Z}}function ay(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap,f,g=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(V,E){return p?new OffscreenCanvas(V,E):no("canvas")}function v(V,E,st){let _t=1,St=Se(V);if((St.width>st||St.height>st)&&(_t=st/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ft=Math.floor(_t*St.width),Zt=Math.floor(_t*St.height);f===void 0&&(f=x(ft,Zt));let Pt=E?x(ft,Zt):f;return Pt.width=ft,Pt.height=Zt,Pt.getContext("2d").drawImage(V,0,0,ft,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ft+"x"+Zt+")."),Pt}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),V;return V}function m(V){return V.generateMipmaps}function d(V){n.generateMipmap(V)}function A(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(V,E,st,_t,St=!1){if(V!==null){if(n[V]!==void 0)return n[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ft=E;if(E===n.RED&&(st===n.FLOAT&&(ft=n.R32F),st===n.HALF_FLOAT&&(ft=n.R16F),st===n.UNSIGNED_BYTE&&(ft=n.R8)),E===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.R8UI),st===n.UNSIGNED_SHORT&&(ft=n.R16UI),st===n.UNSIGNED_INT&&(ft=n.R32UI),st===n.BYTE&&(ft=n.R8I),st===n.SHORT&&(ft=n.R16I),st===n.INT&&(ft=n.R32I)),E===n.RG&&(st===n.FLOAT&&(ft=n.RG32F),st===n.HALF_FLOAT&&(ft=n.RG16F),st===n.UNSIGNED_BYTE&&(ft=n.RG8)),E===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RG8UI),st===n.UNSIGNED_SHORT&&(ft=n.RG16UI),st===n.UNSIGNED_INT&&(ft=n.RG32UI),st===n.BYTE&&(ft=n.RG8I),st===n.SHORT&&(ft=n.RG16I),st===n.INT&&(ft=n.RG32I)),E===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),st===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),st===n.UNSIGNED_INT&&(ft=n.RGB32UI),st===n.BYTE&&(ft=n.RGB8I),st===n.SHORT&&(ft=n.RGB16I),st===n.INT&&(ft=n.RGB32I)),E===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),st===n.UNSIGNED_INT&&(ft=n.RGBA32UI),st===n.BYTE&&(ft=n.RGBA8I),st===n.SHORT&&(ft=n.RGBA16I),st===n.INT&&(ft=n.RGBA32I)),E===n.RGB&&st===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),E===n.RGBA){let Zt=St?ra:De.getTransfer(_t);st===n.FLOAT&&(ft=n.RGBA32F),st===n.HALF_FLOAT&&(ft=n.RGBA16F),st===n.UNSIGNED_BYTE&&(ft=Zt===Be?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function S(V,E){let st;return V?E===null||E===ks||E===go?st=n.DEPTH24_STENCIL8:E===Ui?st=n.DEPTH32F_STENCIL8:E===po&&(st=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ks||E===go?st=n.DEPTH_COMPONENT24:E===Ui?st=n.DEPTH_COMPONENT32F:E===po&&(st=n.DEPTH_COMPONENT16),st}function G(V,E){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==$n&&V.minFilter!==Pi?Math.log2(Math.max(E.width,E.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?E.mipmaps.length:1}function R(V){let E=V.target;E.removeEventListener("dispose",R),D(E),E.isVideoTexture&&u.delete(E)}function L(V){let E=V.target;E.removeEventListener("dispose",L),b(E)}function D(V){let E=i.get(V);if(E.__webglInit===void 0)return;let st=V.source,_t=g.get(st);if(_t){let St=_t[E.__cacheKey];St.usedTimes--,St.usedTimes===0&&T(V),Object.keys(_t).length===0&&g.delete(st)}i.remove(V)}function T(V){let E=i.get(V);n.deleteTexture(E.__webglTexture);let st=V.source,_t=g.get(st);delete _t[E.__cacheKey],o.memory.textures--}function b(V){let E=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let St=0;St<E.__webglFramebuffer[_t].length;St++)n.deleteFramebuffer(E.__webglFramebuffer[_t][St]);else n.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)n.deleteFramebuffer(E.__webglFramebuffer[_t]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=V.textures;for(let _t=0,St=st.length;_t<St;_t++){let ft=i.get(st[_t]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),o.memory.textures--),i.remove(st[_t])}i.remove(V)}let k=0;function Y(){k=0}function X(){let V=k;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),k+=1,V}function Q(V){let E=[];return E.push(V.wrapS),E.push(V.wrapT),E.push(V.wrapR||0),E.push(V.magFilter),E.push(V.minFilter),E.push(V.anisotropy),E.push(V.internalFormat),E.push(V.format),E.push(V.type),E.push(V.generateMipmaps),E.push(V.premultiplyAlpha),E.push(V.flipY),E.push(V.unpackAlignment),E.push(V.colorSpace),E.join()}function ct(V,E){let st=i.get(V);if(V.isVideoTexture&&Qt(V),V.isRenderTargetTexture===!1&&V.version>0&&st.__version!==V.version){let _t=V.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{qt(st,V,E);return}}e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+E)}function tt(V,E){let st=i.get(V);if(V.version>0&&st.__version!==V.version){qt(st,V,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+E)}function xt(V,E){let st=i.get(V);if(V.version>0&&st.__version!==V.version){qt(st,V,E);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+E)}function rt(V,E){let st=i.get(V);if(V.version>0&&st.__version!==V.version){zt(st,V,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+E)}let vt={[mi]:n.REPEAT,[Ps]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},Rt={[$n]:n.NEAREST,[im]:n.NEAREST_MIPMAP_NEAREST,[Ua]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[Vl]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Ot={[am]:n.NEVER,[dm]:n.ALWAYS,[cm]:n.LESS,[Tf]:n.LEQUAL,[lm]:n.EQUAL,[fm]:n.GEQUAL,[hm]:n.GREATER,[um]:n.NOTEQUAL};function $t(V,E){if(E.type===Ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pi||E.magFilter===Vl||E.magFilter===Ua||E.magFilter===Xi||E.minFilter===Pi||E.minFilter===Vl||E.minFilter===Ua||E.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,vt[E.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,vt[E.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,vt[E.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,Rt[E.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,Rt[E.minFilter]),E.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,Ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$n||E.minFilter!==Ua&&E.minFilter!==Xi||E.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(V,E){let st=!1;V.__webglInit===void 0&&(V.__webglInit=!0,E.addEventListener("dispose",R));let _t=E.source,St=g.get(_t);St===void 0&&(St={},g.set(_t,St));let ft=Q(E);if(ft!==V.__cacheKey){St[ft]===void 0&&(St[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),St[ft].usedTimes++;let Zt=St[V.__cacheKey];Zt!==void 0&&(St[V.__cacheKey].usedTimes--,Zt.usedTimes===0&&T(E)),V.__cacheKey=ft,V.__webglTexture=St[ft].texture}return st}function lt(V,E,st){return Math.floor(Math.floor(V/st)/E)}function Tt(V,E,st,_t){let ft=V.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,st,_t,E.data);else{ft.sort((At,Vt)=>At.start-Vt.start);let Zt=0;for(let At=1;At<ft.length;At++){let Vt=ft[Zt],ae=ft[At],te=Vt.start+Vt.count,yt=lt(ae.start,E.width,4),Z=lt(Vt.start,E.width,4);ae.start<=te+1&&yt===Z&&lt(ae.start+ae.count-1,E.width,4)===yt?Vt.count=Math.max(Vt.count,ae.start+ae.count-Vt.start):(++Zt,ft[Zt]=ae)}ft.length=Zt+1;let Pt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),Jt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let At=0,Vt=ft.length;At<Vt;At++){let ae=ft[At],te=Math.floor(ae.start/4),yt=Math.ceil(ae.count/4),Z=te%E.width,$=Math.floor(te/E.width),Dt=yt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,Z,$,Dt,ut,st,_t,E.data)}V.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Jt)}}function qt(V,E,st){let _t=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=n.TEXTURE_3D);let St=Kt(V,E),ft=E.source;e.bindTexture(_t,V.__webglTexture,n.TEXTURE0+st);let Zt=i.get(ft);if(ft.version!==Zt.__version||St===!0){e.activeTexture(n.TEXTURE0+st);let Pt=De.getPrimaries(De.workingColorSpace),Xt=E.colorSpace===fs?null:De.getPrimaries(E.colorSpace),Jt=E.colorSpace===fs||Pt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let At=v(E.image,!1,s.maxTextureSize);At=xe(E,At);let Vt=r.convert(E.format,E.colorSpace),ae=r.convert(E.type),te=M(E.internalFormat,Vt,ae,E.colorSpace,E.isVideoTexture);$t(_t,E);let yt,Z=E.mipmaps,$=E.isVideoTexture!==!0,Dt=Zt.__version===void 0||St===!0,ut=ft.dataReady,Nt=G(E,At);if(E.isDepthTexture)te=S(E.format===xo,E.type),Dt&&($?e.texStorage2D(n.TEXTURE_2D,1,te,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,te,At.width,At.height,0,Vt,ae,null));else if(E.isDataTexture)if(Z.length>0){$&&Dt&&e.texStorage2D(n.TEXTURE_2D,Nt,te,Z[0].width,Z[0].height);for(let Ct=0,pt=Z.length;Ct<pt;Ct++)yt=Z[Ct],$?ut&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,yt.width,yt.height,Vt,ae,yt.data):e.texImage2D(n.TEXTURE_2D,Ct,te,yt.width,yt.height,0,Vt,ae,yt.data);E.generateMipmaps=!1}else $?(Dt&&e.texStorage2D(n.TEXTURE_2D,Nt,te,At.width,At.height),ut&&Tt(E,At,Vt,ae)):e.texImage2D(n.TEXTURE_2D,0,te,At.width,At.height,0,Vt,ae,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,te,Z[0].width,Z[0].height,At.depth);for(let Ct=0,pt=Z.length;Ct<pt;Ct++)if(yt=Z[Ct],E.format!==_i)if(Vt!==null)if($){if(ut)if(E.layerUpdates.size>0){let Gt=zf(yt.width,yt.height,E.format,E.type);for(let ue of E.layerUpdates){let Ee=yt.data.subarray(ue*Gt/yt.data.BYTES_PER_ELEMENT,(ue+1)*Gt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,ue,yt.width,yt.height,1,Vt,Ee)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,yt.width,yt.height,At.depth,Vt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,te,yt.width,yt.height,At.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,yt.width,yt.height,At.depth,Vt,ae,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,te,yt.width,yt.height,At.depth,0,Vt,ae,yt.data)}else{$&&Dt&&e.texStorage2D(n.TEXTURE_2D,Nt,te,Z[0].width,Z[0].height);for(let Ct=0,pt=Z.length;Ct<pt;Ct++)yt=Z[Ct],E.format!==_i?Vt!==null?$?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,yt.width,yt.height,Vt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,te,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?ut&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,yt.width,yt.height,Vt,ae,yt.data):e.texImage2D(n.TEXTURE_2D,Ct,te,yt.width,yt.height,0,Vt,ae,yt.data)}else if(E.isDataArrayTexture)if($){if(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,te,At.width,At.height,At.depth),ut)if(E.layerUpdates.size>0){let Ct=zf(At.width,At.height,E.format,E.type);for(let pt of E.layerUpdates){let Gt=At.data.subarray(pt*Ct/At.data.BYTES_PER_ELEMENT,(pt+1)*Ct/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,At.width,At.height,1,Vt,ae,Gt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Vt,ae,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,At.width,At.height,At.depth,0,Vt,ae,At.data);else if(E.isData3DTexture)$?(Dt&&e.texStorage3D(n.TEXTURE_3D,Nt,te,At.width,At.height,At.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Vt,ae,At.data)):e.texImage3D(n.TEXTURE_3D,0,te,At.width,At.height,At.depth,0,Vt,ae,At.data);else if(E.isFramebufferTexture){if(Dt)if($)e.texStorage2D(n.TEXTURE_2D,Nt,te,At.width,At.height);else{let Ct=At.width,pt=At.height;for(let Gt=0;Gt<Nt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,te,Ct,pt,0,Vt,ae,null),Ct>>=1,pt>>=1}}else if(Z.length>0){if($&&Dt){let Ct=Se(Z[0]);e.texStorage2D(n.TEXTURE_2D,Nt,te,Ct.width,Ct.height)}for(let Ct=0,pt=Z.length;Ct<pt;Ct++)yt=Z[Ct],$?ut&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,Vt,ae,yt):e.texImage2D(n.TEXTURE_2D,Ct,te,Vt,ae,yt);E.generateMipmaps=!1}else if($){if(Dt){let Ct=Se(At);e.texStorage2D(n.TEXTURE_2D,Nt,te,Ct.width,Ct.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,ae,At)}else e.texImage2D(n.TEXTURE_2D,0,te,Vt,ae,At);m(E)&&d(_t),Zt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}V.__version=E.version}function zt(V,E,st){if(E.image.length!==6)return;let _t=Kt(V,E),St=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+st);let ft=i.get(St);if(St.version!==ft.__version||_t===!0){e.activeTexture(n.TEXTURE0+st);let Zt=De.getPrimaries(De.workingColorSpace),Pt=E.colorSpace===fs?null:De.getPrimaries(E.colorSpace),Xt=E.colorSpace===fs||Zt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,Vt=[];for(let pt=0;pt<6;pt++)!Jt&&!At?Vt[pt]=v(E.image[pt],!0,s.maxCubemapSize):Vt[pt]=At?E.image[pt].image:E.image[pt],Vt[pt]=xe(E,Vt[pt]);let ae=Vt[0],te=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),Z=M(E.internalFormat,te,yt,E.colorSpace),$=E.isVideoTexture!==!0,Dt=ft.__version===void 0||_t===!0,ut=St.dataReady,Nt=G(E,ae);$t(n.TEXTURE_CUBE_MAP,E);let Ct;if(Jt){$&&Dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Z,ae.width,ae.height);for(let pt=0;pt<6;pt++){Ct=Vt[pt].mipmaps;for(let Gt=0;Gt<Ct.length;Gt++){let ue=Ct[Gt];E.format!==_i?te!==null?$?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,0,0,ue.width,ue.height,te,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,Z,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,0,0,ue.width,ue.height,te,yt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,Z,ue.width,ue.height,0,te,yt,ue.data)}}}else{if(Ct=E.mipmaps,$&&Dt){Ct.length>0&&Nt++;let pt=Se(Vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Z,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(At){$?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Vt[pt].width,Vt[pt].height,te,yt,Vt[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Z,Vt[pt].width,Vt[pt].height,0,te,yt,Vt[pt].data);for(let Gt=0;Gt<Ct.length;Gt++){let Ee=Ct[Gt].image[pt].image;$?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,0,0,Ee.width,Ee.height,te,yt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,Z,Ee.width,Ee.height,0,te,yt,Ee.data)}}else{$?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,te,yt,Vt[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Z,te,yt,Vt[pt]);for(let Gt=0;Gt<Ct.length;Gt++){let ue=Ct[Gt];$?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,0,0,te,yt,ue.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,Z,te,yt,ue.image[pt])}}}m(E)&&d(n.TEXTURE_CUBE_MAP),ft.__version=St.version,E.onUpdate&&E.onUpdate(E)}V.__version=E.version}function Wt(V,E,st,_t,St,ft){let Zt=r.convert(st.format,st.colorSpace),Pt=r.convert(st.type),Xt=M(st.internalFormat,Zt,Pt,st.colorSpace),Jt=i.get(E),At=i.get(st);if(At.__renderTarget=E,!Jt.__hasExternalTextures){let Vt=Math.max(1,E.width>>ft),ae=Math.max(1,E.height>>ft);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,ft,Xt,Vt,ae,E.depth,0,Zt,Pt,null):e.texImage2D(St,ft,Xt,Vt,ae,0,Zt,Pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,St,At.__webglTexture,0,Yt(E)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,St,At.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(V,E,st){if(n.bindRenderbuffer(n.RENDERBUFFER,V),E.depthBuffer){let _t=E.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,ft=S(E.stencilBuffer,St),Zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=Yt(E);pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,ft,E.width,E.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,ft,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ft,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Zt,n.RENDERBUFFER,V)}else{let _t=E.textures;for(let St=0;St<_t.length;St++){let ft=_t[St],Zt=r.convert(ft.format,ft.colorSpace),Pt=r.convert(ft.type),Xt=M(ft.internalFormat,Zt,Pt,ft.colorSpace),Jt=Yt(E);st&&pe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,Xt,E.width,E.height):pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,Xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(V,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=i.get(E.depthTexture);_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ct(E.depthTexture,0);let St=_t.__webglTexture,ft=Yt(E);if(E.depthTexture.format===eo)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0);else if(E.depthTexture.format===xo)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Me(V){let E=i.get(V),st=V.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==V.depthTexture){let _t=V.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){let St=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),E.__depthDisposeCallback=St}E.__boundDepthTexture=_t}if(V.depthTexture&&!E.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");let _t=V.texture.mipmaps;_t&&_t.length>0?jt(E.__webglFramebuffer[0],V):jt(E.__webglFramebuffer,V)}else if(st){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=n.createRenderbuffer(),ne(E.__webglDepthbuffer[_t],V,!1);else{let St=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,ft)}}else{let _t=V.texture.mipmaps;if(_t&&_t.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ne(E.__webglDepthbuffer,V,!1);else{let St=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,ft)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(V,E,st){let _t=i.get(V);E!==void 0&&Wt(_t.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&Me(V)}function ve(V){let E=V.texture,st=i.get(V),_t=i.get(E);V.addEventListener("dispose",L);let St=V.textures,ft=V.isWebGLCubeRenderTarget===!0,Zt=St.length>1;if(Zt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=E.version,o.memory.textures++),ft){st.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer[Pt]=[];for(let Xt=0;Xt<E.mipmaps.length;Xt++)st.__webglFramebuffer[Pt][Xt]=n.createFramebuffer()}else st.__webglFramebuffer[Pt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)st.__webglFramebuffer[Pt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Zt)for(let Pt=0,Xt=St.length;Pt<Xt;Pt++){let Jt=i.get(St[Pt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(V.samples>0&&pe(V)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Pt=0;Pt<St.length;Pt++){let Xt=St[Pt];st.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[Pt]);let Jt=r.convert(Xt.format,Xt.colorSpace),At=r.convert(Xt.type),Vt=M(Xt.internalFormat,Jt,At,Xt.colorSpace,V.isXRRenderTarget===!0),ae=Yt(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Vt,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,st.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(st.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),$t(n.TEXTURE_CUBE_MAP,E);for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)Wt(st.__webglFramebuffer[Pt][Xt],V,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Xt);else Wt(st.__webglFramebuffer[Pt],V,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(E)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Pt=0,Xt=St.length;Pt<Xt;Pt++){let Jt=St[Pt],At=i.get(Jt);e.bindTexture(n.TEXTURE_2D,At.__webglTexture),$t(n.TEXTURE_2D,Jt),Wt(st.__webglFramebuffer,V,Jt,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,0),m(Jt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let Pt=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Pt=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,_t.__webglTexture),$t(Pt,E),E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)Wt(st.__webglFramebuffer[Xt],V,E,n.COLOR_ATTACHMENT0,Pt,Xt);else Wt(st.__webglFramebuffer,V,E,n.COLOR_ATTACHMENT0,Pt,0);m(E)&&d(Pt),e.unbindTexture()}V.depthBuffer&&Me(V)}function J(V){let E=V.textures;for(let st=0,_t=E.length;st<_t;st++){let St=E[st];if(m(St)){let ft=A(V),Zt=i.get(St).__webglTexture;e.bindTexture(ft,Zt),d(ft),e.unbindTexture()}}}let re=[],Re=[];function we(V){if(V.samples>0){if(pe(V)===!1){let E=V.textures,st=V.width,_t=V.height,St=n.COLOR_BUFFER_BIT,ft=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=i.get(V),Pt=E.length>1;if(Pt)for(let Jt=0;Jt<E.length;Jt++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Xt=V.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Jt=0;Jt<E.length;Jt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),Pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Jt]);let At=i.get(E[Jt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,st,_t,0,0,st,_t,St,n.NEAREST),c===!0&&(re.length=0,Re.length=0,re.push(n.COLOR_ATTACHMENT0+Jt),V.depthBuffer&&V.resolveDepthBuffer===!1&&(re.push(ft),Re.push(ft),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let Jt=0;Jt<E.length;Jt++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Jt]);let At=i.get(E[Jt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Jt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let E=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Yt(V){return Math.min(s.maxSamples,V.samples)}function pe(V){let E=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(V){let E=o.render.frame;u.get(V)!==E&&(u.set(V,E),V.update())}function xe(V,E){let st=V.colorSpace,_t=V.format,St=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||st!==cr&&st!==fs&&(De.getTransfer(st)===Be?(_t!==_i||St!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),E}function Se(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=ct,this.setTexture2DArray=tt,this.setTexture3D=xt,this.setTextureCube=rt,this.rebindTextures=Ce,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=pe}function cy(n,t){function e(i,s=fs){let r,o=De.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_f)return n.BYTE;if(i===vf)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===Hl)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===mo)return n.HALF_FLOAT;if(i===Mf)return n.ALPHA;if(i===Sf)return n.RGB;if(i===_i)return n.RGBA;if(i===eo)return n.DEPTH_COMPONENT;if(i===xo)return n.DEPTH_STENCIL;if(i===ql)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===bf)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Na||i===Fa||i===Oa||i===Ba)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Kl||i===jl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===th||i===eh)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ih)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ch)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===xh||i===_h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ka)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wf||i===vh||i===yh||i===Mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zi({vertexShader:ly,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,g=null,p=null,x=null,v=new qf,m=e.getContextAttributes(),d=null,A=null,M=[],S=[],G=new Ht,R=null,L=new Tn;L.viewport=new Oe;let D=new Tn;D.viewport=new Oe;let T=[L,D],b=new Il,k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let Tt=M[lt];return Tt===void 0&&(Tt=new so,M[lt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(lt){let Tt=M[lt];return Tt===void 0&&(Tt=new so,M[lt]=Tt),Tt.getGripSpace()},this.getHand=function(lt){let Tt=M[lt];return Tt===void 0&&(Tt=new so,M[lt]=Tt),Tt.getHandSpace()};function X(lt){let Tt=S.indexOf(lt.inputSource);if(Tt===-1)return;let qt=M[Tt];qt!==void 0&&(qt.update(lt.inputSource,lt.frame,l||o),qt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ct);for(let lt=0;lt<M.length;lt++){let Tt=S[lt];Tt!==null&&(S[lt]=null,M[lt].disconnect(Tt))}k=null,Y=null,v.reset(),t.setRenderTarget(d),p=null,g=null,f=null,s=null,A=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return g!==null?g:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ct),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,zt=null,Wt=null;m.depth&&(Wt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=m.stencil?xo:eo,zt=m.stencil?go:ks);let ne={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(ne),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new Gi(g.textureWidth,g.textureHeight,{format:_i,type:Di,depthTexture:new ga(g.textureWidth,g.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let qt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Gi(p.framebufferWidth,p.framebufferHeight,{format:_i,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ct(lt){for(let Tt=0;Tt<lt.removed.length;Tt++){let qt=lt.removed[Tt],zt=S.indexOf(qt);zt>=0&&(S[zt]=null,M[zt].disconnect(qt))}for(let Tt=0;Tt<lt.added.length;Tt++){let qt=lt.added[Tt],zt=S.indexOf(qt);if(zt===-1){for(let ne=0;ne<M.length;ne++)if(ne>=S.length){S.push(qt),zt=ne;break}else if(S[ne]===null){S[ne]=qt,zt=ne;break}if(zt===-1)break}let Wt=M[zt];Wt&&Wt.connect(qt)}}let tt=new K,xt=new K;function rt(lt,Tt,qt){tt.setFromMatrixPosition(Tt.matrixWorld),xt.setFromMatrixPosition(qt.matrixWorld);let zt=tt.distanceTo(xt),Wt=Tt.projectionMatrix.elements,ne=qt.projectionMatrix.elements,jt=Wt[14]/(Wt[10]-1),Me=Wt[14]/(Wt[10]+1),Ce=(Wt[9]+1)/Wt[5],ve=(Wt[9]-1)/Wt[5],J=(Wt[8]-1)/Wt[0],re=(ne[8]+1)/ne[0],Re=jt*J,we=jt*re,Yt=zt/(-J+re),pe=Yt*-J;if(Tt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(pe),lt.translateZ(Yt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Wt[10]===-1)lt.projectionMatrix.copy(Tt.projectionMatrix),lt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse);else{let Qt=jt+Yt,xe=Me+Yt,Se=Re-pe,V=we+(zt-pe),E=Ce*Me/xe*Qt,st=ve*Me/xe*Qt;lt.projectionMatrix.makePerspective(Se,V,E,st,Qt,xe),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function vt(lt,Tt){Tt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(Tt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let Tt=lt.near,qt=lt.far;v.texture!==null&&(v.depthNear>0&&(Tt=v.depthNear),v.depthFar>0&&(qt=v.depthFar)),b.near=D.near=L.near=Tt,b.far=D.far=L.far=qt,(k!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,Y=b.far),L.layers.mask=lt.layers.mask|2,D.layers.mask=lt.layers.mask|4,b.layers.mask=L.layers.mask|D.layers.mask;let zt=lt.parent,Wt=b.cameras;vt(b,zt);for(let ne=0;ne<Wt.length;ne++)vt(Wt[ne],zt);Wt.length===2?rt(b,L,D):b.projectionMatrix.copy(L.projectionMatrix),Rt(lt,b,zt)};function Rt(lt,Tt,qt){qt===null?lt.matrix.copy(Tt.matrixWorld):(lt.matrix.copy(qt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(Tt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(Tt.projectionMatrix),lt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=il*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(g===null&&p===null))return c},this.setFoveation=function(lt){c=lt,g!==null&&(g.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Ot=null;function $t(lt,Tt){if(u=Tt.getViewerPose(l||o),x=Tt,u!==null){let qt=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let zt=!1;qt.length!==b.cameras.length&&(b.cameras.length=0,zt=!0);for(let jt=0;jt<qt.length;jt++){let Me=qt[jt],Ce=null;if(p!==null)Ce=p.getViewport(Me);else{let J=f.getViewSubImage(g,Me);Ce=J.viewport,jt===0&&(t.setRenderTargetTextures(A,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(A))}let ve=T[jt];ve===void 0&&(ve=new Tn,ve.layers.enable(jt),ve.viewport=new Oe,T[jt]=ve),ve.matrix.fromArray(Me.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Me.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),jt===0&&(b.matrix.copy(ve.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),zt===!0&&b.cameras.push(ve)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let jt=f.getDepthInformation(qt[0]);jt&&jt.isValid&&jt.texture&&v.init(t,jt,s.renderState)}}for(let qt=0;qt<M.length;qt++){let zt=S[qt],Wt=M[qt];zt!==null&&Wt!==void 0&&Wt.update(zt,Tt,l||o)}Ot&&Ot(lt,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),x=null}let Kt=new Zm;Kt.setAnimationLoop($t),this.setAnimationLoop=function(lt){Ot=lt},this.dispose=function(){}}},vr=new Li,uy=new He;function fy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Rf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,A,M,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),g(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,A,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Hn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Hn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let A=t.get(d),M=A.envMap,S=A.envMapRotation;M&&(m.envMap.value=M,vr.copy(S),vr.x*=-1,vr.y*=-1,vr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(vr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,A,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*A,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function g(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,A){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Hn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let A=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let S=M.program;i.uniformBlockBinding(A,S)}function l(A,M){let S=s[A.id];S===void 0&&(x(A),S=u(A),s[A.id]=S,A.addEventListener("dispose",m));let G=M.program;i.updateUBOMapping(A,G);let R=t.render.frame;r[A.id]!==R&&(g(A),r[A.id]=R)}function u(A){let M=f();A.__bindingPointIndex=M;let S=n.createBuffer(),G=A.__size,R=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,G,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let M=s[A.id],S=A.uniforms,G=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=S.length;R<L;R++){let D=Array.isArray(S[R])?S[R]:[S[R]];for(let T=0,b=D.length;T<b;T++){let k=D[T];if(p(k,R,T,G)===!0){let Y=k.__offset,X=Array.isArray(k.value)?k.value:[k.value],Q=0;for(let ct=0;ct<X.length;ct++){let tt=X[ct],xt=v(tt);typeof tt=="number"||typeof tt=="boolean"?(k.__data[0]=tt,n.bufferSubData(n.UNIFORM_BUFFER,Y+Q,k.__data)):tt.isMatrix3?(k.__data[0]=tt.elements[0],k.__data[1]=tt.elements[1],k.__data[2]=tt.elements[2],k.__data[3]=0,k.__data[4]=tt.elements[3],k.__data[5]=tt.elements[4],k.__data[6]=tt.elements[5],k.__data[7]=0,k.__data[8]=tt.elements[6],k.__data[9]=tt.elements[7],k.__data[10]=tt.elements[8],k.__data[11]=0):(tt.toArray(k.__data,Q),Q+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,M,S,G){let R=A.value,L=M+"_"+S;if(G[L]===void 0)return typeof R=="number"||typeof R=="boolean"?G[L]=R:G[L]=R.clone(),!0;{let D=G[L];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return G[L]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(A){let M=A.uniforms,S=0,G=16;for(let L=0,D=M.length;L<D;L++){let T=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,k=T.length;b<k;b++){let Y=T[b],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,ct=X.length;Q<ct;Q++){let tt=X[Q],xt=v(tt),rt=S%G,vt=rt%xt.boundary,Rt=rt+vt;S+=vt,Rt!==0&&G-Rt<xt.storage&&(S+=G-Rt),Y.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=xt.storage}}}let R=S%G;return R>0&&(S+=G-R),A.__size=S,A.__cache={},this}function v(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function m(A){let M=A.target;M.removeEventListener("dispose",m);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Th=class{constructor(t={}){let{canvas:e=pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,G=!1;this._outputColorSpace=Ge;let R=0,L=0,D=null,T=-1,b=null,k=new Oe,Y=new Oe,X=null,Q=new de(0),ct=0,tt=e.width,xt=e.height,rt=1,vt=null,Rt=null,Ot=new Oe(0,0,tt,xt),$t=new Oe(0,0,tt,xt),Kt=!1,lt=new oo,Tt=!1,qt=!1,zt=new He,Wt=new He,ne=new K,jt=new Oe,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function ve(){return D===null?rt:1}let J=i;function re(_,P){return e.getContext(_,P)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",pt,!1),J===null){let P="webgl2";if(J=re(P,_),J===null)throw re(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Re,we,Yt,pe,Qt,xe,Se,V,E,st,_t,St,ft,Zt,Pt,Xt,Jt,At,Vt,ae,te,yt,Z,$;function Dt(){Re=new P2(J),Re.init(),yt=new cy(J,Re),we=new w2(J,Re,t,yt),Yt=new oy(J,Re),we.reverseDepthBuffer&&g&&Yt.buffers.depth.setReversed(!0),pe=new D2(J),Qt=new Yv,xe=new ay(J,Re,Yt,Qt,we,yt,pe),Se=new T2(S),V=new I2(S),E=new kg(J),Z=new S2(J,E),st=new L2(J,E,pe,Z),_t=new N2(J,st,E,pe),Vt=new U2(J,we,xe),Xt=new E2(Qt),St=new qv(S,Se,V,Re,we,Z,Xt),ft=new fy(S,Qt),Zt=new Jv,Pt=new ey(Re),At=new M2(S,Se,V,Yt,_t,p,c),Jt=new sy(S,_t,we),$=new dy(J,pe,we,Yt),ae=new b2(J,Re,pe),te=new z2(J,Re,pe),pe.programs=St.programs,S.capabilities=we,S.extensions=Re,S.properties=Qt,S.renderLists=Zt,S.shadowMap=Jt,S.state=Yt,S.info=pe}Dt();let ut=new Yf(S,J);this.xr=ut,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let _=Re.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Re.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(_){_!==void 0&&(rt=_,this.setSize(tt,xt,!1))},this.getSize=function(_){return _.set(tt,xt)},this.setSize=function(_,P,F=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=_,xt=P,e.width=Math.floor(_*rt),e.height=Math.floor(P*rt),F===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(tt*rt,xt*rt).floor()},this.setDrawingBufferSize=function(_,P,F){tt=_,xt=P,rt=F,e.width=Math.floor(_*F),e.height=Math.floor(P*F),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(k)},this.getViewport=function(_){return _.copy(Ot)},this.setViewport=function(_,P,F,W){_.isVector4?Ot.set(_.x,_.y,_.z,_.w):Ot.set(_,P,F,W),Yt.viewport(k.copy(Ot).multiplyScalar(rt).round())},this.getScissor=function(_){return _.copy($t)},this.setScissor=function(_,P,F,W){_.isVector4?$t.set(_.x,_.y,_.z,_.w):$t.set(_,P,F,W),Yt.scissor(Y.copy($t).multiplyScalar(rt).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(_){Yt.setScissorTest(Kt=_)},this.setOpaqueSort=function(_){vt=_},this.setTransparentSort=function(_){Rt=_},this.getClearColor=function(_){return _.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,F=!0){let W=0;if(_){let O=!1;if(D!==null){let nt=D.texture.format;O=nt===Jl||nt===Zl||nt===Yl}if(O){let nt=D.texture.type,it=nt===Di||nt===ks||nt===po||nt===go||nt===Wl||nt===Xl,et=At.getClearColor(),at=At.getClearAlpha(),mt=et.r,Mt=et.g,gt=et.b;it?(x[0]=mt,x[1]=Mt,x[2]=gt,x[3]=at,J.clearBufferuiv(J.COLOR,0,x)):(v[0]=mt,v[1]=Mt,v[2]=gt,v[3]=at,J.clearBufferiv(J.COLOR,0,v))}else W|=J.COLOR_BUFFER_BIT}P&&(W|=J.DEPTH_BUFFER_BIT),F&&(W|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),At.dispose(),Zt.dispose(),Pt.dispose(),Qt.dispose(),Se.dispose(),V.dispose(),_t.dispose(),Z.dispose(),$.dispose(),St.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Yi),ut.removeEventListener("sessionend",Si),Ye.stop()};function Nt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let _=pe.autoReset,P=Jt.enabled,F=Jt.autoUpdate,W=Jt.needsUpdate,O=Jt.type;Dt(),pe.autoReset=_,Jt.enabled=P,Jt.autoUpdate=F,Jt.needsUpdate=W,Jt.type=O}function pt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Gt(_){let P=_.target;P.removeEventListener("dispose",Gt),ue(P)}function ue(_){Ee(_),Qt.remove(_)}function Ee(_){let P=Qt.get(_).programs;P!==void 0&&(P.forEach(function(F){St.releaseProgram(F)}),_.isShaderMaterial&&St.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,F,W,O,nt){P===null&&(P=Me);let it=O.isMesh&&O.matrixWorld.determinant()<0,et=vs(_,P,F,W,O);Yt.setMaterial(W,it);let at=F.index,mt=1;if(W.wireframe===!0){if(at=st.getWireframeAttribute(F),at===void 0)return;mt=2}let Mt=F.drawRange,gt=F.attributes.position,bt=Mt.start*mt,dt=(Mt.start+Mt.count)*mt;nt!==null&&(bt=Math.max(bt,nt.start*mt),dt=Math.min(dt,(nt.start+nt.count)*mt)),at!==null?(bt=Math.max(bt,0),dt=Math.min(dt,at.count)):gt!=null&&(bt=Math.max(bt,0),dt=Math.min(dt,gt.count));let wt=dt-bt;if(wt<0||wt===1/0)return;Z.setup(O,W,et,F,at);let Et,kt=ae;if(at!==null&&(Et=E.get(at),kt=te,kt.setIndex(Et)),O.isMesh)W.wireframe===!0?(Yt.setLineWidth(W.wireframeLinewidth*ve()),kt.setMode(J.LINES)):kt.setMode(J.TRIANGLES);else if(O.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),Yt.setLineWidth(Ut*ve()),O.isLineSegments?kt.setMode(J.LINES):O.isLineLoop?kt.setMode(J.LINE_LOOP):kt.setMode(J.LINE_STRIP)}else O.isPoints?kt.setMode(J.POINTS):O.isSprite&&kt.setMode(J.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))kt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ut=O._multiDrawStarts,ee=O._multiDrawCounts,ie=O._multiDrawCount,je=at?E.get(at).bytesPerElement:1,Ze=Qt.get(W).currentProgram.getUniforms();for(let Ne=0;Ne<ie;Ne++)Ze.setValue(J,"_gl_DrawID",Ne),kt.render(Ut[Ne]/je,ee[Ne])}else if(O.isInstancedMesh)kt.renderInstances(bt,wt,O.count);else if(F.isInstancedBufferGeometry){let Ut=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ee=Math.min(F.instanceCount,Ut);kt.renderInstances(bt,wt,ee)}else kt.render(bt,wt)};function oe(_,P,F){_.transparent===!0&&_.side===cn&&_.forceSinglePass===!1?(_.side=Hn,_.needsUpdate=!0,ui(_,P,F),_.side=as,_.needsUpdate=!0,ui(_,P,F),_.side=cn):ui(_,P,F)}this.compile=function(_,P,F=null){F===null&&(F=_),d=Pt.get(F),d.init(P),M.push(d),F.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),_!==F&&_.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let W=new Set;return _.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let nt=O.material;if(nt)if(Array.isArray(nt))for(let it=0;it<nt.length;it++){let et=nt[it];oe(et,F,O),W.add(et)}else oe(nt,F,O),W.add(nt)}),d=M.pop(),W},this.compileAsync=function(_,P,F=null){let W=this.compile(_,P,F);return new Promise(O=>{function nt(){if(W.forEach(function(it){Qt.get(it).currentProgram.isReady()&&W.delete(it)}),W.size===0){O(_);return}setTimeout(nt,10)}Re.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Cn=null;function dn(_){Cn&&Cn(_)}function Yi(){Ye.stop()}function Si(){Ye.start()}let Ye=new Zm;Ye.setAnimationLoop(dn),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(_){Cn=_,ut.setAnimationLoop(_),_===null?Ye.stop():Ye.start()},ut.addEventListener("sessionstart",Yi),ut.addEventListener("sessionend",Si),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(P),P=ut.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,P,D),d=Pt.get(_,M.length),d.init(P),M.push(d),Wt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),lt.setFromProjectionMatrix(Wt),qt=this.localClippingEnabled,Tt=Xt.init(this.clippingPlanes,qt),m=Zt.get(_,A.length),m.init(),A.push(m),ut.enabled===!0&&ut.isPresenting===!0){let nt=S.xr.getDepthSensingMesh();nt!==null&&bi(nt,P,-1/0,S.sortObjects)}bi(_,P,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(vt,Rt),Ce=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ce&&At.addToRenderList(m,_),this.info.render.frame++,Tt===!0&&Xt.beginShadows();let F=d.state.shadowsArray;Jt.render(F,_,P),Tt===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(d.setupLights(),P.isArrayCamera){let nt=P.cameras;if(O.length>0)for(let it=0,et=nt.length;it<et;it++){let at=nt[it];Bn(W,O,_,at)}Ce&&At.render(_);for(let it=0,et=nt.length;it<et;it++){let at=nt[it];ei(m,_,at,at.viewport)}}else O.length>0&&Bn(W,O,_,P),Ce&&At.render(_),ei(m,_,P);D!==null&&L===0&&(xe.updateMultisampleRenderTarget(D),xe.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(S,_,P),Z.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(d=M[M.length-1],Tt===!0&&Xt.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function bi(_,P,F,W){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||lt.intersectsSprite(_)){W&&jt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Wt);let it=_t.update(_),et=_.material;et.visible&&m.push(_,it,et,F,jt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||lt.intersectsObject(_))){let it=_t.update(_),et=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),jt.copy(_.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),jt.copy(it.boundingSphere.center)),jt.applyMatrix4(_.matrixWorld).applyMatrix4(Wt)),Array.isArray(et)){let at=it.groups;for(let mt=0,Mt=at.length;mt<Mt;mt++){let gt=at[mt],bt=et[gt.materialIndex];bt&&bt.visible&&m.push(_,it,bt,F,jt.z,gt)}}else et.visible&&m.push(_,it,et,F,jt.z,null)}}let nt=_.children;for(let it=0,et=nt.length;it<et;it++)bi(nt[it],P,F,W)}function ei(_,P,F,W){let O=_.opaque,nt=_.transmissive,it=_.transparent;d.setupLightsView(F),Tt===!0&&Xt.setGlobalState(S.clippingPlanes,F),W&&Yt.viewport(k.copy(W)),O.length>0&&Zi(O,P,F),nt.length>0&&Zi(nt,P,F),it.length>0&&Zi(it,P,F),Yt.buffers.depth.setTest(!0),Yt.buffers.depth.setMask(!0),Yt.buffers.color.setMask(!0),Yt.setPolygonOffset(!1)}function Bn(_,P,F,W){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Gi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?mo:Di,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let nt=d.state.transmissionRenderTarget[W.id],it=W.viewport||k;nt.setSize(it.z*S.transmissionResolutionScale,it.w*S.transmissionResolutionScale);let et=S.getRenderTarget();S.setRenderTarget(nt),S.getClearColor(Q),ct=S.getClearAlpha(),ct<1&&S.setClearColor(16777215,.5),S.clear(),Ce&&At.render(F);let at=S.toneMapping;S.toneMapping=us;let mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),Tt===!0&&Xt.setGlobalState(S.clippingPlanes,W),Zi(_,F,W),xe.updateMultisampleRenderTarget(nt),xe.updateRenderTargetMipmap(nt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let gt=0,bt=P.length;gt<bt;gt++){let dt=P[gt],wt=dt.object,Et=dt.geometry,kt=dt.material,Ut=dt.group;if(kt.side===cn&&wt.layers.test(W.layers)){let ee=kt.side;kt.side=Hn,kt.needsUpdate=!0,Js(wt,F,W,Et,kt,Ut),kt.side=ee,kt.needsUpdate=!0,Mt=!0}}Mt===!0&&(xe.updateMultisampleRenderTarget(nt),xe.updateRenderTargetMipmap(nt))}S.setRenderTarget(et),S.setClearColor(Q,ct),mt!==void 0&&(W.viewport=mt),S.toneMapping=at}function Zi(_,P,F){let W=P.isScene===!0?P.overrideMaterial:null;for(let O=0,nt=_.length;O<nt;O++){let it=_[O],et=it.object,at=it.geometry,mt=it.group,Mt=it.material;Mt.allowOverride===!0&&W!==null&&(Mt=W),et.layers.test(F.layers)&&Js(et,P,F,at,Mt,mt)}}function Js(_,P,F,W,O,nt){_.onBeforeRender(S,P,F,W,O,nt),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),O.onBeforeRender(S,P,F,W,_,nt),O.transparent===!0&&O.side===cn&&O.forceSinglePass===!1?(O.side=Hn,O.needsUpdate=!0,S.renderBufferDirect(F,P,W,O,_,nt),O.side=as,O.needsUpdate=!0,S.renderBufferDirect(F,P,W,O,_,nt),O.side=cn):S.renderBufferDirect(F,P,W,O,_,nt),_.onAfterRender(S,P,F,W,O,nt)}function ui(_,P,F){P.isScene!==!0&&(P=Me);let W=Qt.get(_),O=d.state.lights,nt=d.state.shadowsArray,it=O.state.version,et=St.getParameters(_,O.state,nt,P,F),at=St.getProgramCacheKey(et),mt=W.programs;W.environment=_.isMeshStandardMaterial?P.environment:null,W.fog=P.fog,W.envMap=(_.isMeshStandardMaterial?V:Se).get(_.envMap||W.environment),W.envMapRotation=W.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,mt===void 0&&(_.addEventListener("dispose",Gt),mt=new Map,W.programs=mt);let Mt=mt.get(at);if(Mt!==void 0){if(W.currentProgram===Mt&&W.lightsStateVersion===it)return Fi(_,et),Mt}else et.uniforms=St.getUniforms(_),_.onBeforeCompile(et,S),Mt=St.acquireProgram(et,at),mt.set(at,Mt),W.uniforms=et.uniforms;let gt=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(gt.clippingPlanes=Xt.uniform),Fi(_,et),W.needsLights=$i(_),W.lightsStateVersion=it,W.needsLights&&(gt.ambientLightColor.value=O.state.ambient,gt.lightProbe.value=O.state.probe,gt.directionalLights.value=O.state.directional,gt.directionalLightShadows.value=O.state.directionalShadow,gt.spotLights.value=O.state.spot,gt.spotLightShadows.value=O.state.spotShadow,gt.rectAreaLights.value=O.state.rectArea,gt.ltc_1.value=O.state.rectAreaLTC1,gt.ltc_2.value=O.state.rectAreaLTC2,gt.pointLights.value=O.state.point,gt.pointLightShadows.value=O.state.pointShadow,gt.hemisphereLights.value=O.state.hemi,gt.directionalShadowMap.value=O.state.directionalShadowMap,gt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,gt.spotShadowMap.value=O.state.spotShadowMap,gt.spotLightMatrix.value=O.state.spotLightMatrix,gt.spotLightMap.value=O.state.spotLightMap,gt.pointShadowMap.value=O.state.pointShadowMap,gt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Mt,W.uniformsList=null,Mt}function _s(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=Mo.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function Fi(_,P){let F=Qt.get(_);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function vs(_,P,F,W,O){P.isScene!==!0&&(P=Me),xe.resetTextureUnits();let nt=P.fog,it=W.isMeshStandardMaterial?P.environment:null,et=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:cr,at=(W.isMeshStandardMaterial?V:Se).get(W.envMap||it),mt=W.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Mt=!!F.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),gt=!!F.morphAttributes.position,bt=!!F.morphAttributes.normal,dt=!!F.morphAttributes.color,wt=us;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(wt=S.toneMapping);let Et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,kt=Et!==void 0?Et.length:0,Ut=Qt.get(W),ee=d.state.lights;if(Tt===!0&&(qt===!0||_!==b)){let Je=_===b&&W.id===T;Xt.setState(W,_,Je)}let ie=!1;W.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ee.state.version||Ut.outputColorSpace!==et||O.isBatchedMesh&&Ut.batching===!1||!O.isBatchedMesh&&Ut.batching===!0||O.isBatchedMesh&&Ut.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ut.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ut.instancing===!1||!O.isInstancedMesh&&Ut.instancing===!0||O.isSkinnedMesh&&Ut.skinning===!1||!O.isSkinnedMesh&&Ut.skinning===!0||O.isInstancedMesh&&Ut.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ut.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ut.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ut.instancingMorph===!1&&O.morphTexture!==null||Ut.envMap!==at||W.fog===!0&&Ut.fog!==nt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Xt.numPlanes||Ut.numIntersection!==Xt.numIntersection)||Ut.vertexAlphas!==mt||Ut.vertexTangents!==Mt||Ut.morphTargets!==gt||Ut.morphNormals!==bt||Ut.morphColors!==dt||Ut.toneMapping!==wt||Ut.morphTargetsCount!==kt)&&(ie=!0):(ie=!0,Ut.__version=W.version);let je=Ut.currentProgram;ie===!0&&(je=ui(W,P,O));let Ze=!1,Ne=!1,ke=!1,Pe=je.getUniforms(),pn=Ut.uniforms;if(Yt.useProgram(je.program)&&(Ze=!0,Ne=!0,ke=!0),W.id!==T&&(T=W.id,Ne=!0),Ze||b!==_){Yt.buffers.depth.getReversed()?(zt.copy(_.projectionMatrix),gm(zt),xm(zt),Pe.setValue(J,"projectionMatrix",zt)):Pe.setValue(J,"projectionMatrix",_.projectionMatrix),Pe.setValue(J,"viewMatrix",_.matrixWorldInverse);let Ie=Pe.map.cameraPosition;Ie!==void 0&&Ie.setValue(J,ne.setFromMatrixPosition(_.matrixWorld)),we.logarithmicDepthBuffer&&Pe.setValue(J,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pe.setValue(J,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,Ne=!0,ke=!0)}if(O.isSkinnedMesh){Pe.setOptional(J,O,"bindMatrix"),Pe.setOptional(J,O,"bindMatrixInverse");let Je=O.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Pe.setValue(J,"boneTexture",Je.boneTexture,xe))}O.isBatchedMesh&&(Pe.setOptional(J,O,"batchingTexture"),Pe.setValue(J,"batchingTexture",O._matricesTexture,xe),Pe.setOptional(J,O,"batchingIdTexture"),Pe.setValue(J,"batchingIdTexture",O._indirectTexture,xe),Pe.setOptional(J,O,"batchingColorTexture"),O._colorsTexture!==null&&Pe.setValue(J,"batchingColorTexture",O._colorsTexture,xe));let sn=F.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Vt.update(O,F,je),(Ne||Ut.receiveShadow!==O.receiveShadow)&&(Ut.receiveShadow=O.receiveShadow,Pe.setValue(J,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(pn.envMap.value=at,pn.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&P.environment!==null&&(pn.envMapIntensity.value=P.environmentIntensity),Ne&&(Pe.setValue(J,"toneMappingExposure",S.toneMappingExposure),Ut.needsLights&&Ji(pn,ke),nt&&W.fog===!0&&ft.refreshFogUniforms(pn,nt),ft.refreshMaterialUniforms(pn,W,rt,xt,d.state.transmissionRenderTarget[_.id]),Mo.upload(J,_s(Ut),pn,xe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mo.upload(J,_s(Ut),pn,xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pe.setValue(J,"center",O.center),Pe.setValue(J,"modelViewMatrix",O.modelViewMatrix),Pe.setValue(J,"normalMatrix",O.normalMatrix),Pe.setValue(J,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Je=W.uniformsGroups;for(let Ie=0,wi=Je.length;Ie<wi;Ie++){let Ki=Je[Ie];$.update(Ki,je),$.bind(Ki,je)}}return je}function Ji(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function $i(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,P,F){let W=Qt.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Qt.get(_.texture).__webglTexture=P,Qt.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:F,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let F=Qt.get(_);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0};let I=J.createFramebuffer();this.setRenderTarget=function(_,P=0,F=0){D=_,R=P,L=F;let W=!0,O=null,nt=!1,it=!1;if(_){let at=Qt.get(_);if(at.__useDefaultFramebuffer!==void 0)Yt.bindFramebuffer(J.FRAMEBUFFER,null),W=!1;else if(at.__webglFramebuffer===void 0)xe.setupRenderTarget(_);else if(at.__hasExternalTextures)xe.rebindTextures(_,Qt.get(_.texture).__webglTexture,Qt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let gt=_.depthTexture;if(at.__boundDepthTexture!==gt){if(gt!==null&&Qt.has(gt)&&(_.width!==gt.image.width||_.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(_)}}let mt=_.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(it=!0);let Mt=Qt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Mt[P])?O=Mt[P][F]:O=Mt[P],nt=!0):_.samples>0&&xe.useMultisampledRTT(_)===!1?O=Qt.get(_).__webglMultisampledFramebuffer:Array.isArray(Mt)?O=Mt[F]:O=Mt,k.copy(_.viewport),Y.copy(_.scissor),X=_.scissorTest}else k.copy(Ot).multiplyScalar(rt).floor(),Y.copy($t).multiplyScalar(rt).floor(),X=Kt;if(F!==0&&(O=I),Yt.bindFramebuffer(J.FRAMEBUFFER,O)&&W&&Yt.drawBuffers(_,O),Yt.viewport(k),Yt.scissor(Y),Yt.setScissorTest(X),nt){let at=Qt.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+P,at.__webglTexture,F)}else if(it){let at=Qt.get(_.texture),mt=P;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,at.__webglTexture,F,mt)}else if(_!==null&&F!==0){let at=Qt.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,at.__webglTexture,F)}T=-1},this.readRenderTargetPixels=function(_,P,F,W,O,nt,it,et=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at){Yt.bindFramebuffer(J.FRAMEBUFFER,at);try{let mt=_.textures[et],Mt=mt.format,gt=mt.type;if(!we.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-W&&F>=0&&F<=_.height-O&&(_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+et),J.readPixels(P,F,W,O,yt.convert(Mt),yt.convert(gt),nt))}finally{let mt=D!==null?Qt.get(D).__webglFramebuffer:null;Yt.bindFramebuffer(J.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(_,P,F,W,O,nt,it,et=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at)if(P>=0&&P<=_.width-W&&F>=0&&F<=_.height-O){Yt.bindFramebuffer(J.FRAMEBUFFER,at);let mt=_.textures[et],Mt=mt.format,gt=mt.type;if(!we.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,bt),J.bufferData(J.PIXEL_PACK_BUFFER,nt.byteLength,J.STREAM_READ),_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+et),J.readPixels(P,F,W,O,yt.convert(Mt),yt.convert(gt),0);let dt=D!==null?Qt.get(D).__webglFramebuffer:null;Yt.bindFramebuffer(J.FRAMEBUFFER,dt);let wt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await mm(J,wt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,bt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,nt),J.deleteBuffer(bt),J.deleteSync(wt),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,F=0){let W=Math.pow(2,-F),O=Math.floor(_.image.width*W),nt=Math.floor(_.image.height*W),it=P!==null?P.x:0,et=P!==null?P.y:0;xe.setTexture2D(_,0),J.copyTexSubImage2D(J.TEXTURE_2D,F,0,0,it,et,O,nt),Yt.unbindTexture()};let N=J.createFramebuffer(),H=J.createFramebuffer();this.copyTextureToTexture=function(_,P,F=null,W=null,O=0,nt=null){nt===null&&(O!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let it,et,at,mt,Mt,gt,bt,dt,wt,Et=_.isCompressedTexture?_.mipmaps[nt]:_.image;if(F!==null)it=F.max.x-F.min.x,et=F.max.y-F.min.y,at=F.isBox3?F.max.z-F.min.z:1,mt=F.min.x,Mt=F.min.y,gt=F.isBox3?F.min.z:0;else{let sn=Math.pow(2,-O);it=Math.floor(Et.width*sn),et=Math.floor(Et.height*sn),_.isDataArrayTexture?at=Et.depth:_.isData3DTexture?at=Math.floor(Et.depth*sn):at=1,mt=0,Mt=0,gt=0}W!==null?(bt=W.x,dt=W.y,wt=W.z):(bt=0,dt=0,wt=0);let kt=yt.convert(P.format),Ut=yt.convert(P.type),ee;P.isData3DTexture?(xe.setTexture3D(P,0),ee=J.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(xe.setTexture2DArray(P,0),ee=J.TEXTURE_2D_ARRAY):(xe.setTexture2D(P,0),ee=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment);let ie=J.getParameter(J.UNPACK_ROW_LENGTH),je=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Ze=J.getParameter(J.UNPACK_SKIP_PIXELS),Ne=J.getParameter(J.UNPACK_SKIP_ROWS),ke=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Et.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Et.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,mt),J.pixelStorei(J.UNPACK_SKIP_ROWS,Mt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,gt);let Pe=_.isDataArrayTexture||_.isData3DTexture,pn=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let sn=Qt.get(_),Je=Qt.get(P),Ie=Qt.get(sn.__renderTarget),wi=Qt.get(Je.__renderTarget);Yt.bindFramebuffer(J.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Yt.bindFramebuffer(J.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ki=0;Ki<at;Ki++)Pe&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(_).__webglTexture,O,gt+Ki),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(P).__webglTexture,nt,wt+Ki)),J.blitFramebuffer(mt,Mt,it,et,bt,dt,it,et,J.DEPTH_BUFFER_BIT,J.NEAREST);Yt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(O!==0||_.isRenderTargetTexture||Qt.has(_)){let sn=Qt.get(_),Je=Qt.get(P);Yt.bindFramebuffer(J.READ_FRAMEBUFFER,N),Yt.bindFramebuffer(J.DRAW_FRAMEBUFFER,H);for(let Ie=0;Ie<at;Ie++)Pe?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,sn.__webglTexture,O,gt+Ie):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,sn.__webglTexture,O),pn?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Je.__webglTexture,nt,wt+Ie):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Je.__webglTexture,nt),O!==0?J.blitFramebuffer(mt,Mt,it,et,bt,dt,it,et,J.COLOR_BUFFER_BIT,J.NEAREST):pn?J.copyTexSubImage3D(ee,nt,bt,dt,wt+Ie,mt,Mt,it,et):J.copyTexSubImage2D(ee,nt,bt,dt,mt,Mt,it,et);Yt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else pn?_.isDataTexture||_.isData3DTexture?J.texSubImage3D(ee,nt,bt,dt,wt,it,et,at,kt,Ut,Et.data):P.isCompressedArrayTexture?J.compressedTexSubImage3D(ee,nt,bt,dt,wt,it,et,at,kt,Et.data):J.texSubImage3D(ee,nt,bt,dt,wt,it,et,at,kt,Ut,Et):_.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,nt,bt,dt,it,et,kt,Ut,Et.data):_.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,nt,bt,dt,Et.width,Et.height,kt,Et.data):J.texSubImage2D(J.TEXTURE_2D,nt,bt,dt,it,et,kt,Ut,Et);J.pixelStorei(J.UNPACK_ROW_LENGTH,ie),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,je),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ze),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ne),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ke),nt===0&&P.generateMipmaps&&J.generateMipmap(ee),Yt.unbindTexture()},this.copyTextureToTexture3D=function(_,P,F=null,W=null,O=0){return lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,P,F,W,O)},this.initRenderTarget=function(_){Qt.get(_).__webglFramebuffer===void 0&&xe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?xe.setTextureCube(_,0):_.isData3DTexture?xe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?xe.setTexture2DArray(_,0):xe.setTexture2D(_,0),Yt.unbindTexture()},this.resetState=function(){R=0,L=0,D=null,Yt.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var py="#38575b",Ch="#527875",Sr="#cfb286",Gs="#e6d3ac",Rh="#b77f6d",my="#495975";function Jf(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?my:py,r.fillRect(0,0,i,s);let o=(p,x,v=2)=>{r.strokeStyle=x,r.lineWidth=v,r.strokeRect(p,p,i-p*2,s-p*2)};for(let[p,x,v]of[[4,Gs,3],[11,Sr,5],[19,Ch,10],[28,Rh,4],[33,Gs,1.8],[39,Sr,2],[49,Gs,1.2]])o(p,x,v);function a(p,x,v,m,d,A=0){r.beginPath(),r.ellipse(p,x,v,m,0,0,Math.PI*2),r.fillStyle=d,r.fill(),A&&(r.strokeStyle=Sr,r.lineWidth=A,r.stroke())}function c(p,x,v,m,d){r.save(),r.translate(p,x),r.rotate(v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-m*.88,-m*.85,-m*.69,-m*1.72,0,-m*1.97),r.bezierCurveTo(m*.76,-m*1.67,m*.8,-m*.67,0,0),r.fillStyle=d,r.fill(),r.lineWidth=1.5,r.strokeStyle=Sr,r.stroke(),r.beginPath(),r.moveTo(0,-m*.4),r.quadraticCurveTo(m*.13,-m,m*.025,-m*1.65),r.strokeStyle=Gs,r.lineWidth=1,r.stroke(),r.restore()}function l(p,x,v){for(let m=0;m<8;m++)c(p,x,m*Math.PI/4,v,[Gs,Ch,Rh,Ch][m%4]);for(let m=0;m<6;m++)c(p,x,m*Math.PI/3+.15,v*.63,m%2?Rh:Sr);a(p,x,v*.24,v*.24,Sr,1.7),a(p,x,v*.1,v*.1,Gs)}function u(p,x,v,m=1){r.save(),r.translate(p,x),r.rotate(v),r.scale(m,m),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Sr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,Ch),c(55,4,2.4,10,Rh),c(23,23,2.2,10,Gs),r.restore()}let f=(p,x,v,m,d=23)=>{r.beginPath(),r.roundRect(p,x,v,m,[d,d,d,d]),r.strokeStyle=Gs,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let p of[70,i-70])for(let x of[81,s-81])l(p,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let p=0;p<4;p++){let x=p*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let p of[75,437])for(let x of[75,437])l(p,x,12)}for(let p=0;p<11e3;p++){let x=Math.sin(p*51.41+4.2)*9754.012%1,v=Math.sin(p*13.8+9)*5347.58%1;r.fillStyle=p%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(v)*s,p%4*.52+.36,p%3*.65+.55)}let g=new Gn(e);return g.colorSpace=Ge,g.anisotropy=4,g}function gy(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,f=c-o,g=Math.hypot(u,f);if(g<5e-4)return;let p=-f/g,x=u/g,v=5,m=(d,A,M)=>{let S=d*2*Math.PI/v;return[A+p*l*Math.cos(S),M+x*l*Math.cos(S),l*Math.sin(S)]};for(let d=0;d<v;d++)t(m(d,r,o),m(d+1,r,o),m(d,a,c),m(d+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Xe;return s.setAttribute("position",new fe(n,3)),s.computeVertexNormals(),s}function Qm({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=Jf(!0),c=Jf(),l=Jf(!1,!0),u=[c,l].map(R=>i("#eadcc4",R,.83,.03,{emissive:"#d6c6ab",emissiveMap:R,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),p=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),v=i("#b7b7a3",r,.9),m=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),d=i("#9f826b",s,.86),A=gy();function M(R,L,D,T,b,k=3.35,{trim:Y=!0,steps:X=!0,blush:Q=!1}={}){let ct=Math.hypot(D-R,T-L);if(ct<2.1)return;let tt=Math.atan2(L-T,D-R),xt=Math.cos(tt),rt=Math.sin(tt),vt=(lt,Tt)=>[R+xt*lt+rt*Tt,L-rt*lt+xt*Tt],Rt=(lt,Tt,qt,zt,Wt,ne,jt)=>{let[Me,Ce]=vt(lt,qt);n(Me,Tt,Ce,zt,Wt,ne,jt,tt)},Ot=Math.max(1,Math.ceil(ct/2.83)),$t=ct/Ot,Kt=b*2;for(let lt=0;lt<Ot;lt++){let Tt=(lt+.5)*$t;Rt(Tt,k-.032,0,$t-.062,.053,Kt-.08,u[lt%2]),Rt(lt*$t+.046,k-.13,0,.146,.212,Kt+.12,x),Rt(lt*$t+.046,k-.237,0,.093,.037,Kt+.1,m);for(let qt of[-1,1]){let zt=qt*(b-.094),Wt=Math.min(.59,($t-.35)*.27);Rt(Tt,k-.2,zt,$t-.17,.225,.07,f);for(let ne of[-1,1])Rt(Tt+ne*($t*.5-.176),k-.36,zt,.103,.38,.2,p),Rt(Tt+ne*($t*.5-.176),k-.503,zt,.168,.085,.23,m);if(Y)for(let ne of[-1,0,1]){let[jt,Me]=vt(Tt+ne*Wt,zt);t(jt,k-.495,Me,Wt*.89,.158,.52,m,tt,A)}}}for(let lt of[-1,1]){let Tt=lt*(b+.006);Rt(ct/2,k-.087,Tt,ct-.08,.075,.103,m),Rt(ct/2,k-.34,Tt,ct-.1,.076,.112,Q?g:x),Y&&Rt(ct/2,k-.598,Tt,ct-.16,.053,.088,d)}}function S(R,L,D=3.38,T=!1){n(R,.133,L,.39,.244,.39,v),e(R,(D+.24)*.5,L,.124,D-.24,T?p:g),n(R,D-.16,L,.31,.167,.35,x),n(R,D-.035,L,.39,.085,.42,m)}function G(R,L,D,T,b=3.35){let k=Math.min(D-.21,1.56),Y=2*k;n(R,b-.032,L,Y,.053,Y,u[0]);for(let[X,[Q,ct,tt]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(R+Q*k,b-.084,L+ct*k,Y+.07,.08,.105,m,tt),!T[X]){n(R+Q*(D-.22),b-.18,L+ct*(D-.22),2*D-.43,.22,.11,f,tt);for(let xt of[-1,0,1])t(R+Q*(D-.25)+ct*xt*.67,b-.37,L+ct*(D-.25)-Q*xt*.67,.61,.151,.48,m,tt,A)}}return{segment:M,column:S,corner:G}}function t0({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,m,d)=>s[x].push(...v,...m,...d),o=(x,v,m,d,A)=>{r(x,v,m,d),r(x,d,m,A)},a=Math.PI*2,c=(x,v,m)=>[Math.cos(v)*x,m,Math.sin(v)*x];function l(x,v,m=6,d=Math.PI/6){for(let A=1;A<v.length;A++)for(let M=0;M<m;M++){let S=M*a/m+d,G=(M+1)*a/m+d,[R,L]=v[A-1],[D,T]=v[A];o(x,c(L,S,R),c(T,S,D),c(L,G,R),c(T,G,D))}for(let[A,[M,S]]of v.entries())if(A===0||A===v.length-1)for(let G=0;G<m;G++){let R=c(S,G*a/m+d,M),L=c(S,(G+1)*a/m+d,M);A===0?r(x,[0,M,0],R,L):r(x,[0,M,0],L,R)}}function u(x,v,m,d,A=5){let M=m.map((k,Y)=>k-v[Y]),S=Math.hypot(...M);if(S<1e-4)return;for(let k=0;k<3;k++)M[k]/=S;let G=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(k,Y)=>[k[1]*Y[2]-k[2]*Y[1],k[2]*Y[0]-k[0]*Y[2],k[0]*Y[1]-k[1]*Y[0]],L=R(M,G),D=Math.hypot(...L);for(let k=0;k<3;k++)L[k]/=D;let T=R(M,L),b=(k,Y)=>Y.map((X,Q)=>X+d*(L[Q]*Math.cos(k*a/A)+T[Q]*Math.sin(k*a/A)));for(let k=0;k<A;k++)o(x,b(k,v),b(k+1,v),b(k,m),b(k+1,m))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let d=(A,M)=>{let S=c(f,v,M),G=c(f,m,M),R=S.map((L,D)=>L+(G[D]-L)*A);return R[0]*=1.006,R[2]*=1.006,R};for(let[A,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let S=(A+M)/2;u("metal",d(A,2.84),d(S,2.97),.009,4),u("metal",d(S,2.97),d(M,2.84),.009,4),u("metal",d(A,2.84),d(S,2.74),.009,4),u("metal",d(S,2.74),d(M,2.84),.009,4)}for(let[A,M,S]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",d(A,2.24),d(A,S),.009,4),u("metal",d(A,S),d(M,2.24),.009,4);for(let[A,M,S,G]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(S,v,A),c(G,v+.12,M),.049),u("metal",c(S-.014,v,A+.022),c(G-.017,v+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let d=1;d<m.length;d++){let[A,M]=m[d],[S,G]=m[d-1];u("gold",c(S,v,G),c(A,v,M),d<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},p=Object.entries(s).map(([x,v])=>{let m=new Xe,d=[];for(let A=0;A<v.length;A+=3)d.push(v[A]+v[A+2],v[A+1]);return m.setAttribute("position",new fe(v,3)),m.setAttribute("uv",new fe(d,2)),m.computeVertexNormals(),[m,g[x]]});return(x,v,m=0)=>{for(let[d,A]of p)n(x,m,v,.86,.86,.86,A,0,d)}}function e0({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,g,p,x,v)=>i[f].push(...g,...p,...x,...x,...p,...v),r=(f,g,p)=>[Math.cos(g)*f,p,Math.sin(g)*f],o=Math.PI*2;function a(f,g,p=6,x=Math.PI/6){for(let v=1;v<g.length;v++)for(let m=0;m<p;m++){let d=m*o/p+x,A=(m+1)*o/p+x,[M,S]=g[v-1],[G,R]=g[v];s(f,r(S,d,M),r(R,d,G),r(S,A,M),r(R,A,G))}}function c(f,g,p,x,v=5){let m=p.map((D,T)=>D-g[T]),d=Math.hypot(...m);if(d<1e-4)return;for(let D=0;D<3;D++)m[D]/=d;let A=Math.abs(m[1])<.9?[0,1,0]:[1,0,0],M=(D,T)=>[D[1]*T[2]-D[2]*T[1],D[2]*T[0]-D[0]*T[2],D[0]*T[1]-D[1]*T[0]],S=M(m,A),G=Math.hypot(...S);for(let D=0;D<3;D++)S[D]/=G;let R=M(m,S),L=(D,T)=>T.map((b,k)=>b+x*(S[k]*Math.cos(D*o/v)+R[k]*Math.sin(D*o/v)));for(let D=0;D<v;D++)s(f,L(D,g),L(D+1,g),L(D,p),L(D+1,p))}for(let f=0;f<5;f++)for(let g=0;g<8;g++){let p=g*o/8,x=(g+1)*o/8,v=m=>[f%2?0:Math.cos(m)*.018,-.028-f*.049+Math.sin(m)*.033,f%2?Math.cos(m)*.018:0];c("frame",v(p),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let g=f*o/6+Math.PI/6,p=(f+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(S,G,R=.324)=>{let L=r(R,g,G),D=r(R,p,G);return L.map((T,b)=>T+(D[b]-T)*S)};for(let[S,G]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(S+G)*.5;c("gilt",x(S,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(G,-.345),.006,4),c("gilt",x(S,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(G,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let S=1;S<v.length;S++)c("gilt",r(v[S-1][0],g,v[S-1][1]),r(v[S][0],g,v[S][1]),.015,5);let[m,d,A]=r(.423,g,-.383),M=S=>[m,S,A];c("thread",M(d),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let S=0;S<5;S++)c("thread",[m+Math.cos(S*o/5)*.021,-1.272,A+Math.sin(S*o/5)*.021],[m+Math.cos(S*o/5)*.024,-1.309,A+Math.sin(S*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([f,g])=>{let p=new Xe,x=[];for(let v=0;v<g.length;v+=3)x.push(g[v]+g[v+2],g[v+1]);return p.setAttribute("position",new fe(g,3)),p.setAttribute("uv",new fe(x,2)),p.computeVertexNormals(),[p,l[f]]});return(f,g,p=3.98)=>{for(let[x,v]of u)n(f,p,g,.89,.89,.89,v,0,x)}}var Ih=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),vi=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var n0=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],$f=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?Ih(t,r,e,o):Ih(r,t,o,e)},Kf=n0.map(n=>({...n,b:$f(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),i0=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:Ih(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),Va=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=n0.find(r=>r.id===n);return{...s,t,id:e,label:i,run:$f(s,t-1.94,t+1.94,3.74,23.74),landing:$f(s,t-1.94,t+1.94,1.3,3.76)}}),xy=Ih(193.25,-426.38,501.5,-423.51),jf={level:8.77,half:1.44,segments:Kf,corners:i0,stairs:Va};function ds(n,t){for(let e of Kf)if(vi(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of Va){if(vi(i,n,t))return 8.77;if(vi(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function s0(n,t){return vi(xy,n,t)||Va.slice(0,2).some(e=>vi(e.run,n,t)||vi(e.landing,n,t))}function r0(n,t){for(let e of i0)if(vi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Kf)if(vi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of Va)if(vi(e,n,t)||vi(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Qf=(n,t)=>Va.some(e=>vi(e.run,n,t)||vi(e.landing,n,t));var bo=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),o0=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,_y=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function a0(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:f,rockeries:g,water:p,keypoints:x},v,m){let d=+n.split("-").at(-1),A=n.startsWith("east"),[M,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],G=d%2?"w":"e",R=d%2?"e":"w",L=G==="w"?1:-1,D=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,b=S+.4,k=R==="w"?e.x0:e.x1,Y={id:n,name:t,b:e,wing:A?"east-palaces":"west-palaces",frontZ:D,backZ:T,entryX:G==="w"?e.x0:e.x1,wx:k,mid:b,theme:_y[d]};v.push(Y);let X=e.x1-e.x0;o(n+":main",bo(M-X*.255,e.z0+2.68,M+X*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",bo(M+L*X*.13-3.1,e.z1-5,M+L*X*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,b,e.x1,b,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,b,"z",1,!1);let Q=[[Y.entryX,D],[M,D],[M,b],[M,T],[k,T]];a(Q,1.34,"residence"),a([[M,e.z0+8.14],[M,T]],1.18,"residence");let ct=M-L*X*.3,tt=b-1.44;a([[ct,e.z0+3.7],[ct,tt]],1.35,"ladies",!0),a([[ct,tt],[M,tt]],.98,"residence");let xt=bo(M-X*.26,b+.94,M-X*.1,D-1.43),rt=bo(M+X*.1,b+.94,M+X*.26,D-1.43);for(let $t of[xt,rt])$t.z1-$t.z0>.55&&c($t,0);let vt=M+L*X*.3,Rt=b-2.85,Ot=bo(vt-3.3,Rt-2.2,vt+3.3,Rt+2);if(c(Ot,0),m.plots.push({x:vt,z:Rt,kind:d===3?"bamboo":d===1?"rock":d===2||d===5?"pond":d===4?"pavilion":"peony",n:d,wing:Y.wing}),d===2||d===5){let $t=bo(vt-3.04,Rt-1.84,vt+3.04,Rt+1.57);p.push({id:n+":pond",b:$t})}else d===4?f.push({x:vt-2.2,z:Rt,a:vt+2.2,b:Rt,w:1.45,pavilion:!0,carved:!0}):d===1?g.push({x:vt+.7,z:Rt,r:1.32,h:1.27},{x:vt-1.43,z:Rt+.35,r:.61,h:.58}):d===0&&l.push({x:vt+1.8,z:Rt+.68,s:.68});for(let $t of[-1,1]){let Kt=M+$t*X*.25;m.benches.push({x:Kt,z:e.z1-2,w:1.9,d:.56}),u.push([M+$t*2.35,b-1.55],[M+$t*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z:D},{id:n+":back-garden",x:M,z:T}),Y}function c0(n,t,e){let i=n.find(r=>o0(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function l0(n,t,e){if(!t||!n.some(i=>o0(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Ph=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),td=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,h0={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},u0=Object.keys(h0);function f0(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[f,g,p,x]=h0[n],v=t.x1-t.x0,m=t.z1-t.z0,d=(t.x0+t.x1)*.5,A=(t.z0+t.z1)*.5,M=Math.min(11,m*.21),S=Math.min(23,v*.32),G=t.z0+2.9,R=t.z1-2.9,L=d-v*.27,D=d+v*.27;e(n+":store",Ph(L-S*.5,G,L+S*.5,G+M),"service","s",!0),e(n+":work",Ph(D-S*.5,R-M,D+S*.5,R),"service","n",!0);let T=[d,t.z1-6.1],b={id:n,b:t,front:f,back:g,x:d,z:A,entry:T};l.push(b),i([[d,t.z0],[d,t.z1]],Math.min(v*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[Y,X]of[[L,1],[D,-1]]){let Q=Y+(Y<d?-1:1)*S*.42,ct=X===1?G+M+3.3:t.z0+4,tt=X===1?t.z1-12:R-M-3.3;tt-ct>6.1&&(i([[Q,ct],[Q,tt]],1.63,"service",!0),i([[Q,(ct+tt)/2],[d,(ct+tt)/2]],1.37,"service"))}let k=[[L,A+m*.095,p],[D,A-m*.095,x]];for(let[Y,X,Q]of k){let ct=Ph(Y-3.05,X-2.02,Y+3.05,X+2.02);u.push({kind:Q,x:Y,z:X,b:ct}),a.push([Y-3.47,X+2.2],[Y+3.47,X-2.23])}if(m>45)for(let Y of[-1,1]){let X=d+Y*v*.12,Q=t.z0+m*.22;r(Ph(X-2.2,Q-2.05,X+2.2,Q+2.05),0),o.push({x:X,z:Q,s:.73})}c.push({id:n+":service-front",x:d,z:t.z1-6.1},{id:n+":service-back",x:d,z:t.z0+6.1})}function d0(n,t,e){let i=n.find(s=>td(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function p0(n,t,e){if(!t||!n.some(s=>td(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>td(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var Lh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),m0=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],g0=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],ln={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:m0,side:g0,portals:[...m0,...g0],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Lh(109,522,215,550),inner:Lh(115,464,209,514),bridgeLandings:[Lh(124,431,200,440.9),Lh(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var x0=[229,432];var v0={x0:-338,x1:633,z0:-541,z1:638},ms=([n,t])=>[n-x0[0],t-x0[1]],ze=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Er=(n,t,e,i)=>ze(n-229,t-432,e-229,i-432),ai=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,ed=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],vy=(n,t,e,i,s)=>ze(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var y0=[ze(-14,-103,119,24),ze(108,-32,255,-9),ze(231,-144,286,-18)],nd=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],wr=[],qa=[],Wa=[],M0=[],Ws=[],Eo=[],id=[],To=[],Ya=[],Hs=[],jn=[],wo=[],S0=[],Za=[],Xa=[],sd=[],Ni={},ci=[],Ja=[],rd={plots:[],benches:[]},zh=[],od=[],yi={ritual:[],ritualObjects:[],links:[],paving:[]};function en(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=vy(o,a,c,l,t);Ws.push(u),s.push(u),i&&wo.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&S0.push({line:n,kind:e}),s}var Qe=(n,t,e="street",i=!1)=>en(n.map(ms),t,e,i);function Ha(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?ze(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):ze(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));wr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function br(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return qa.push(c),c}function Kn(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((f,g)=>f.at-g.at))a?Ha(c,t,l-u,t,r,o):Ha(n,c,n,l-u,r,o),c=l+u;a?Ha(c,t,e,t,r,o):Ha(n,c,n,i,r,o)}function ps(n,t,e="residence",i="s",s=!0){let[r,o]=ed(t),a=t.x1-t.x0,c=t.z1-t.z0;Wa.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&M0.push({x:r,z:i==="s"?t.z1:t.z0,face:i})}function Vs(n,t=3){id.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Hs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function $a(n,t,e,i="sn",s="residence"){let r=Er(...e);Ni[n]=t,Eo.push({id:n,b:r,style:s});let[o,a]=ed(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,G,R,L,D,T)=>i.includes(S)?(br(n+":"+S,t,R,L,D,T,S==="s"),en(D==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:G,half:1.43}]):[],f=n==="imperial-garden"?162:o,g=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",x=p&&!i.includes("w")?r.z0+10.2:g,v=p&&!i.includes("e")?r.z0+10.2:g,m=()=>u("w",x,r.x0,x,"x",1),d=()=>u("e",v,r.x1,v,"x",-1);if(p&&(i+="we"),Kn(r.x0,r.z0,r.x1,r.z0,u("n",f,f,r.z0,"z",1)),Kn(r.x0,r.z1,r.x1,r.z1,u("s",f,f,r.z1,"z",-1)),Kn(r.x0,r.z0,r.x0,r.z1,m()),Kn(r.x1,r.z0,r.x1,r.z1,d()),p)return a0(n,t,r,{wall:Ha,edge:Kn,gate:br,hall:ps,track:en,lawn:Vs,trees:Hs,lanterns:jn,galleries:wo,rockeries:Xa,water:To,keypoints:ci},Ja,rd),r;if(u0.includes(n))return f0(n,r,{hall:ps,track:en,galleries:wo,lawn:Vs,trees:Hs,lanterns:jn,keypoints:ci},zh,od),r;if(Qd(n,r,{track:en,edge:Kn,gate:br,hall:ps,lawn:Vs,trees:Hs,rockeries:Xa,lanterns:jn,keypoints:ci,exits:i},yi)||(ci.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Yd(n,r,{track:en,edge:Kn,gate:br,hall:ps,lawn:Vs,lanterns:jn,keypoints:ci},sd))return r;let A=Math.min(c*.57,45),M=Math.min(l*.25,16);if(ps(n+":main",ze(o-A/2,r.z0+5,o+A/2,r.z0+5+M),s),c>28&&l>27){let S=Math.min(l*.44,30),G=Math.min(8,c*.17),R=a+1,L=i.includes("w")?4.6:3,D=i.includes("e")?4.6:3;ps(n+":west",ze(r.x0+L,R-S/2,r.x0+L+G,R+S/2),s,"s",!1),ps(n+":east",ze(r.x1-D-G,R-S/2,r.x1-D,R+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let G=o+S*c*.23,R=ze(G-c*.105,r.z1-l*.32,G+c*.105,r.z1-4);Vs(R,3)}return jn.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function yy(n,t,e=null){To.push({id:n,b:t,span:e}),e&&(Ya.push({id:n+":bridge",b:e}),Ws.push(e))}function Dh(n,t,e,i="sn",s=!1){let r=$a(n,t,e,i,"garden"),[o,a]=ed(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",f=u?162:o;en([[f,r.z0],[f,r.z1]],7*.5,"garden");let p=u?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,v=l*.18,m=ze(p-x,a-v,p+x,a+v);yy(n+":pond",m,ze(m.x0-2,a-1.6,m.x1+2,a+1.6)),en([[f,a],[p+Math.sign(p-f)*(x+4),a]],1.6,"garden");for(let A of[-1,1]){let M=o+A*c*.24;Vs(ze(M-c*.16,r.z0+4,M+c*.16,a-v-2),5),Vs(ze(M-c*.16,a+v+2,M+c*.16,r.z1-4),5),jn.push([f+A*4.4,a-l*.32],[f+A*4.4,a+l*.32])}let d=u?f+21:f-(s?-1:1)*c*.22;return en([[f,a],[d,a]],1.5,"garden"),wo.push({x:d-3,z:a,a:d+3,b:a,w:2.25,pavilion:!0}),r}var Un=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=Er(Un-i/2,e-s/2,Un+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,f=ze(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:ze(Un-229-u,f.z1,Un-229+u,f.z1+l)},{face:"n",b:ze(Un-229-u,f.z0-l,Un-229+u,f.z0)}];Za.push({id:n,top:f,ramps:g,h:a}),ps(n,o,"royal","s",!1),Wa.at(-1).base=a,Wa.at(-1).monument=!0;let p=Er(Un-i/2-14,e-s/2-15,Un+i/2+14,e+s/2+15);Eo.push({id:r?"imperial-family":n,b:p,style:"plaza"}),Ni[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,ci.push({id:n,x:Un-229,z:e+s/2+4-432})}yi.links=$d(Za,162);yi.paving.push(Er(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])en([[n,295],[n,124]],2.15,"ceremony",!0),ci.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])yi.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});$a("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=wr.length-4;n<wr.length;n++)n>=0&&(wr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=ms([Un,t]);br(n,e,i,s,"z",-1,!0),Kn(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),Eo.push({id:n,b:Er(Un-48,t-8,Un+48,t+8),style:"plaza"}),Ni[n]=e,ci.push({id:n,x:i,z:s+3})}Qe([[Un,950],[Un,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])jn.push(ms([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=ms([n,t]);Hs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])jn.push(ms([n,t]));Qe([[Un,44],[Un,9]],5.8,"axis");Qe([[280,728],[280,793]],2.45,"gallery",!0);Qe([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])Qe([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])Qe([[35,n],[714,n]],2.6,"cross");Qe([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])Qe([[n,38],[n,916]],2.25,"cross");var My=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of My)$a(...n);var b0=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of b0)en(n,1.81,"ceremony");yi.walks=b0;for(let n of yi.ritual)yi.paving.push(n.b);var w0=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of w0)en(n,2.14,"service-lane");for(let n of zh)for(let t of qa.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;en([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&wo.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var Sy=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;$a("west-palaces-"+n,Sy[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}Qe([[259,166],[259,319]],3.25,"ladies",!0);Qe([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Qe([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Ja.filter(t=>t.wing==="west-palaces"))en([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var by=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;$a("east-palaces-"+n,by[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}Qe([[521,163],[521,339]],3.4,"east");Qe([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Qe([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Ja.filter(t=>t.wing==="east-palaces"))en([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");Qe([[521,338],[521,357],[475,357]],2.1,"cross",!0);Qe([[516,171],[516,265]],1.25,"ladies",!0);Qe([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])jn.push(ms([t,n]));Dh("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=ms([n,t]);Xa.push({x:s,z:r,r:e,h:i})}Qe([[331,61],[331,75],[302,75]],1.5,"garden");Dh("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);Dh("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");Dh("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Qe([[391,143],[391,169]],2.75,"garden");Qe([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Qe([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var An=(n,t,e=1.8)=>{let i=qa.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(ms)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");en(s,e,"residential")};An("queen-mother:s",[[106.5,454],[100,454],[100,464]]);An("queen-mother:n",[[106.5,304],[168,304],[168,270]]);An("queen-mother:w",[[39,433],[39,454],[100,454]]);An("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);An("north-east-princes:e",[[607,124],[607,154]]);An("qianlong-garden:n",[[665,146],[607,146]]);An("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);An("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);An("retirement:s",[[664.5,449],[607,449]]);An("retirement:e",[[716,418],[716,611]]);An("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);An("princes:e",[[716,554]]);An("princes:s",[[653,615],[716,615]]);An("queen-mother:e",[[169,433],[169,522],[152,522]]);An("cining-garden:e",[[100,522]]);An("qianlong-garden:w",[[665,234]]);An("qianlong-garden:e",[[665,234]]);Qe([[581,417],[607,417],[607,475]],2.25,"cross",!0);var wy=Er(42,875,711,892);To.push({id:"bridges",b:wy});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=Er(n-t,872,n+t,895);Ya.push({id:"golden-water-"+n,b:e,axis:"z"}),Ws.push(e)}Qe([[31,870],[721,870]],2.6,"riverbank");Qe([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=ms([t,e]),o=br(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,ln.fronts[1],{monument:"umen"}),ci.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}Kn(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Kn(-222,521,ln.base.x0,521,[],8.7,4.2);Kn(ln.base.x1,521,517,521,[],8.7,4.2);function E0(...n){let t=wr.length;Kn(...n);for(let e of wr.slice(t))e.umen=!0}E0(ln.base.x0,521,ln.base.x1,521,ln.fronts.map(n=>({at:n.x,half:1.43})),8.77,ln.base.d);for(let n of ln.side)E0(n.x,ln.wing.z0,n.x,ln.wing.z1,[{at:n.z,half:1.43}],8.77,ln.wing.d);for(let n of[...ln.fronts.filter(t=>t.id!=="south-gate"),...ln.side]){let t=br(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",ci.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Ws.push(ln.apron,ln.inner,...ln.bridgeLandings);for(let n of ln.bridgeXs){en([[n,429],[n,443]],1.35,"ceremonial"),en([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])jn.push([n+t*3.14,439.3],[n+t*3.14,463.6])}Eo.push({id:"umen-court",b:ln.inner,style:"plaza"},{id:"umen-approach",b:ln.apron,style:"plaza"});Ni["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Kn(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Kn(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ps("wall-tower",ze(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])To.push({id:"moat",b:ze(n,t,e,i)});var Ey=ze(-305,-508,600,605),T0=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];en(T0,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,ze(159.7,-487,164.3,-429.5)],["south",162,521,162,592,ze(159.7,548.2,164.3,584)],["west",-222,183,-292,183,ze(-284,180.7,-226.5,185.3)],["east",517,183,587,183,ze(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Ya.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Ws.push(r),en([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?ze(i-10,s-5,i+10,s+5):ze(i-5,s-10,i+5,s+10);Ws.push(a);for(let c of[-1,1]){let l=c*4.4;jn.push(o==="z"?[i+l,s-2]:[i-2,s+l]),jn.push(o==="z"?[i+l,s+2]:[i+2,s+l])}ci.push({id:"embankment-"+n,x:i,z:s})}var A0=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of A0){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;Hs.push({x:c+u,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Vs(ze(n,t,e,i),5);for(let n of nd){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;en(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Ni.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ni["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of jf.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);ci.push({id:s,x:o,z:a}),en([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),jn.push(r(-3.52,26.5),r(3.52,26.5))}Ni.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var C0=wr.filter(n=>!n.remove),_0=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,Ty=nd.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?ze(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):ze(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),Ay=C0.map(n=>n.area).concat(Wa.map(n=>n.b),yi.ritualObjects.map(({x:n,z:t,r:e})=>ze(n-e,t-e,n+e,t+e)),od.map(n=>n.b),rd.benches.map(({x:n,z:t,w:e,d:i})=>ze(n-e/2,t-i/2,n+e/2,t+i/2)),Xa.map(({x:n,z:t,r:e})=>ze(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function Uh(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var Cy=Uh(Ay),Ry=Uh(Ws),Iy=Uh(Eo.map(n=>({...n.b,zone:n}))),Py=Uh(Hs.map(n=>({...ze(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),R0=Ey;function Nh(n,t,e=!1,i){let s=i!==!1&&r0(n,t);if(s)return e?!0:s;if(!ai(R0,n,t)||Cy(n,t).some(x=>ai(x,n,t,.14)))return null;for(let x of Za){let v=x.top;if(!ai(v,n,t,.23))continue;if((n<v.x0+.37||n>v.x1-.37||t<v.z0+.37||t>v.z1-.37)&&![...x.ramps,...x.joins||[]].some(d=>ai(d.b,n,t,.51)))return null}let r=jd(yi.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=Ty.some(x=>ai(x,n,t));if(!o&&y0.some(x=>ai(x,n,t))||Py(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=Ya.find(x=>ai(x.b,n,t));if(!a&&To.some(x=>ai(x.b,n,t,.22)))return null;if(e)return!0;let c=Iy(n,t).find(x=>ai(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":_0(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Zd(sd,n,t)||c0(Ja,n,t)||d0(zh,n,t)||tp(yi.ritual,n,t);if(l)return{...l,surface:id.some(x=>ai(x,n,t))?"grass":"stone"};let u=qa.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,g=n<-222||n>517||t<-425||t>521,p=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":_0(p==="east-avenue"?"east-palaces":p),label:Ni[p]??u?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:Ry(n,t).some(x=>ai(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function I0(n,t,e){let i=e===!1?null:ds(n,t);if(i!==null)return i;let s=Kd(yi.links,n,t);if(s!==null)return s;for(let r of Za){if(ai(r.top,n,t))return r.h;for(let o of r.ramps)if(ai(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var ge={umen:ln,patrol:jf,formal:yi,residential:sd,ladies:Ja,ladiesDecor:rd,service:zh,serviceProps:od,serviceLanes:w0,terraces:Za,rockeries:Xa,reserves:y0,thresholds:nd,playable:R0,borderWater:A0,outerWalk:T0,paths:Ws,courts:Eo,lawns:id,water:To,bridges:Ya,walls:C0,gates:qa,halls:Wa,doors:M0,trees:Hs,lanterns:jn,galleries:wo,branches:S0,keypoints:ci,labels:Ni};var Mi=.16,ad=3.54,Ly=n=>n.pavilion?1.14:.68;function L0(n){let t=wu(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=Ly(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function Ao(){return{v:[],idx:[],uv:[]}}function Tr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var P0=([n,t,e])=>[n/2.5,-e/2.5];function z0(n){let t=L0(n),e={top:Ao(),underside:Ao(),fascia:Ao()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,g,p,x=0)=>[r+i*f-s*g,ad+p-x,o+s*f+i*g],u=0;for(let f=1;f<t.length;f++){let[g,p]=t[f-1],[x,v]=t[f],m=u;u+=Math.hypot(x-g,v-p);let d=M=>[l(a,g,p,M),l(a,x,v,M),l(c,x,v,M),l(c,g,p,M)],A=[[a/2.5,m/2.5],[a/2.5,u/2.5],[c/2.5,u/2.5],[c/2.5,m/2.5]];Tr(e.top,d(0),A),Tr(e.underside,d(Mi),A,!0);for(let[M,S,G]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])S||Tr(e.fascia,[l(M,g,p),l(M,x,v),l(M,x,v,Mi),l(M,g,p,Mi)],[[g,p],[x,v],[x,v-Mi],[g,p-Mi]],G)}for(let f of[0,t.length-1]){let[g,p]=t[f];Tr(e.fascia,[l(a,g,p),l(c,g,p),l(c,g,p,Mi),l(a,g,p,Mi)],[[a,0],[c,0],[c,-Mi],[a,-Mi]],f!==0)}return e}function D0({x:n,z:t,r:e,arms:i}){let s={top:Ao(),underside:Ao(),fascia:Ao()},r=[n,ad+.68,t],o=c=>[c[0],c[1]-Mi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,u]]of a.entries()){let f=i[c],g=f?L0({w:f}):[[-e,0],[e,0]];g[0][0]>-e+.001&&g.unshift([-e,0]),g.at(-1)[0]<e-.001&&g.push([e,0]);let p=g.map(([x,v])=>[n+l*e+u*x,ad+v,t+u*e-l*x]);for(let x=1;x<p.length;x++){let v=p[x-1],m=p[x],d=[v,m,r];Tr(s.top,d,d.map(P0)),Tr(s.underside,d.map(o),d.map(P0),!0),(!f||g[x-1][0]<-f-.745||g[x][0]>f+.745)&&Tr(s.fascia,[v,o(v),o(m),m],[[0,0],[0,Mi],[1,Mi],[1,0]])}}return s}function Ka(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],f=(l+u)/2,g=null;for(let p=1;p<=s.length;p++){let x=(s[p-1]+s[p])/2,v=p<s.length&&n.some(m=>a(x,f,m))&&!t.some(m=>a(x,f,m));v&&g===null&&(g=s[p-1]),!v&&g!==null&&(o.push({x0:g,x1:s[p-1],z0:l,z1:u}),g=null)}}return o}function U0(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:f,shutGate:g,door:p,streetLamp:x,galleryLamp:v,ladiesStyle:m,guardModel:d,red:A,plinth:M,pavingMat:S,scene:G,addGardenPondLife:R,fullTrees:L,rockShape:D}=n,T=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),b=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),k=S,Y=r("#aa9f89",o,.89),X=r("#d0c3a6",o,.86),Q=r("#874e42",o,.96),ct=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),tt=r("#bb674a",a,.76),xt=r("#534731",o,.86),rt=r("#8e7042",a,.72),vt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Rt=r("#8f7045",o,.84),Ot=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),$t=r("#2d2424",a,.96),Kt=r("#674d3d",a,.92),lt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),Tt=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),qt=r("#4d4438",a,1),zt=["#455c45","#54684c","#69765a","#747851"].map(I=>r(I,null,1)),Wt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ne=(I,N,H,_)=>{let P=[],F=[];for(let W of Ka(I,N)){let O=P.length/3;P.push(W.x0,H,W.z0,W.x0,H,W.z1,W.x1,H,W.z0,W.x1,H,W.z1),F.push(O,O+1,O+2,O+1,O+3,O+2)}P.length&&s(P,F,_)},jt=ge.water.map(I=>I.b),Me=ge.paths.concat(ge.courts.filter(I=>I.style!=="garden").map(I=>I.b)),Ce=[...ge.reserves,...jt,...ge.lawns],ve=Ka(Me,[...Ce,...ge.formal.paving]),J=r("#696b6c",k.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});ne(ve,[],-.008,k),ne(ge.formal.paving,Ce,-.009,J),ne(ge.thresholds.flatMap(I=>I.line.slice(1).map(([N,H],_)=>{let[P,F]=I.line[_];return{x0:Math.min(N,P)-(N===P?1.31:0),x1:Math.max(N,P)+(N===P?1.31:0),z0:Math.min(H,F)-(H===F?1.31:0),z1:Math.max(H,F)+(H===F?1.31:0)}})),[],.001,k),ne(ge.lawns,ge.reserves,-.017,b),ne([v0],[...ge.reserves,...jt],-.057,T);let re=(I,N,H,_,P,F,W,O)=>{let nt=Math.hypot(H-I,_-N);nt>.005&&t((I+H)/2,W+P/2,(N+_)/2,nt,P,F,O,Math.atan2(N-_,H-I))};function Re(I){let N=I.h>5,H=I.h,_=I.d;if(re(I.x,I.z,I.a,I.b,H-.5,_,.02,Q),re(I.x,I.z,I.a,I.b,N?1.16:.65,_+.18,.02,Y),re(I.x,I.z,I.a,I.b,.13,_+.26,H-.61,Kt),re(I.x,I.z,I.a,I.b,N?.38:.19,_+.49,H-.45,xt),N){let P=Math.max(1,Math.ceil(Math.hypot(I.a-I.x,I.b-I.z)/18));for(let F=0;F<P;F++){let W=(F+.52)/P,O=I.x+(I.a-I.x)*W,nt=I.z+(I.b-I.z)*W;t(O,H-.16,nt,.94,.33,.94,Q)}}}for(let I of ge.walls)I.umen||Re(I);let we=ge.reserves,Yt=[...new Set(we.flatMap(I=>[I.x0,I.x1]))].sort((I,N)=>I-N),pe=[...new Set(we.flatMap(I=>[I.z0,I.z1]))].sort((I,N)=>I-N),Qt=(I,N)=>we.some(H=>I>H.x0&&I<H.x1&&N>H.z0&&N<H.z1);function xe(I,N,H,_){let P=[];for(let{line:W}of ge.thresholds)for(let O=1;O<W.length;O++){let[nt,it]=W[O-1],[et,at]=W[O];_&&nt===et&&Math.min(it,at)<=I&&Math.max(it,at)>=I&&P.push(nt),!_&&it===at&&Math.min(nt,et)<=I&&Math.max(nt,et)>=I&&P.push(it)}let F=N;for(let W of P.filter(O=>O>N-1.6&&O<H+1.6).sort((O,nt)=>O-nt)){let O=Math.min(H,W-1.72);O>F&&(_?re(F,I,O,I,2.4,.51,0,Q):re(I,F,I,O,2.4,.51,0,Q)),F=Math.max(F,W+1.72)}H>F&&(_?(re(F,I,H,I,2.4,.51,0,Q),re(F,I,H,I,.17,.73,2.42,xt)):(re(I,F,I,H,2.4,.51,0,Q),re(I,F,I,H,.17,.73,2.42,xt)))}for(let I of Yt)for(let N=1;N<pe.length;N++){let H=pe[N-1],_=pe[N],P=(H+_)/2;Qt(I-.01,P)!==Qt(I+.01,P)&&xe(I,H,_,!1)}for(let I of pe)for(let N=1;N<Yt.length;N++){let H=Yt[N-1],_=Yt[N],P=(H+_)/2;Qt(P,I-.01)!==Qt(P,I+.01)&&xe(I,H,_,!0)}function Se(I,N,H,_,P,F,W,O=0,nt=!1,it=!1){let et=_*.5;for(let at of[-1,1]){let mt=et+.67,Mt=et*.44,gt=(Ze,Ne)=>[I+Math.sin(O)*at*Ze,Ne,N+Math.cos(O)*at*Ze],[bt,dt,wt]=gt((mt+Mt)/2,P+F*.26),[Et,kt,Ut]=gt(Mt/2,P+F*.76);e(bt,dt,wt,H+1.6,.24,Math.hypot(mt-Mt,F*.52)+.08,W,O,u,at*Math.atan2(F*.52,mt-Mt)),e(Et,kt,Ut,H+.98,.24,Math.hypot(Mt,F*.48)+.09,W,O,u,at*Math.atan2(F*.48,Mt));let[ee,ie,je]=gt(mt-.03,P+.045);if(t(ee,ie,je,H+1.63,.18,.17,rt,O),nt){let Ze=Math.max(8,Math.min(96,Math.ceil(H/1.05)));for(let Ne=0;Ne<Ze;Ne++){let ke=(Ne+.5-Ze/2)*(H+.7)/Ze,Pe=Math.cos(O)*ke,pn=-Math.sin(O)*ke;e(bt+Pe,dt+.13,wt+pn,.055,.04,Math.hypot(mt-Mt,F*.52),Rt,O,u,at*Math.atan2(F*.52,mt-Mt)),e(Et+Pe,P+F*.76+.13,Ut+pn,.055,.04,Math.hypot(Mt,F*.48),Rt,O,u,at*Math.atan2(F*.48,Mt))}}for(let Ze of[-1,1]){let Ne=ee+Ze*(H+.98)*.5*Math.cos(O),ke=je-Ze*(H+.98)*.5*Math.sin(O);e(Ne,P+.225,ke,.52,.22,.33,rt,O,u,0,.24*Ze)}}if(t(I,P+F+.12,N,H+1.12,.24,.25,rt,O),it){let at=Math.cos(O),mt=Math.sin(O);for(let Mt of[-1,1]){let gt=Mt*(H*.5-.045),bt=[],dt=[];for(let[Et,kt]of[[-et,-.17],[et,-.17],[et,.14*F],[et*.44,.52*F],[0,F],[-et*.44,.52*F],[-et,.14*F]])bt.push(I+gt*at+Et*mt,P+kt,N-gt*mt+Et*at),dt.push((Et+et)/3,(kt+.17)/3);let wt=[];for(let Et=1;Et<6;Et++)wt.push(...Mt>0?[0,Et+1,Et]:[0,Et,Et+1]);s(bt,wt,ct,dt)}}}function V(I,N,H,_,P){re(I,N,H,_,.16,.28,P+.71,X),re(I,N,H,_,.14,.27,P+.1,Y);let F=Math.max(1,Math.ceil(Math.hypot(H-I,_-N)/3.2));for(let W=0;W<=F;W++){let O=W/F,nt=I+(H-I)*O,it=N+(_-N)*O;t(nt,P+.43,it,.21,.84,.21,X),t(nt,P+.88,it,.28,.14,.28,Y)}}for(let I of ge.terraces){let{top:N,h:H,ramps:_}=I,P=(N.x0+N.x1)/2,F=(N.z0+N.z1)/2,W=N.x1-N.x0,O=N.z1-N.z0,nt=I.id.startsWith("outer");for(let it=0;it<3;it++){let et=(2-it)*(nt?1.18:.32),at=(it+.5)*H/3;if(t(P,at,F,W+et,H/3-.016,O+et,nt||it===1?X:Y),nt)for(let mt of[-1,1]){let Mt=F+mt*(O+et)*.5,gt=P+mt*(W+et)*.5;re(P-(W+et)*.5,Mt,P+(W+et)*.5,Mt,.112,.24,at+H/6-.09,Y),re(gt,F-(O+et)*.5,gt,F+(O+et)*.5,.112,.24,at+H/6-.09,Y);for(let bt=0;bt<Math.floor(W/4.2);bt++){let dt=P-W*.47+(bt+.5)*4.2;t(dt,at-.08,Mt+mt*.021,3.54,.43,.06,X),t(dt,at-.3,Mt+mt*.04,3.68,.041,.086,Y)}}}ne([N],[],H+.012,k);for(let it of[N.x0+.14,N.x1-.14])V(it,N.z0+.12,it,N.z1-.12,H);for(let{face:it,b:et}of _){let at=it==="s"?N.z1-.13:N.z0+.13;V(N.x0+.13,at,et.x0-.15,at,H),V(et.x1+.15,at,N.x1-.13,at,H);let mt=et.z1-et.z0,Mt=Math.ceil(H/.155);for(let bt=0;bt<Mt;bt++){let dt=(bt+.5)/Mt,wt=(bt+1)*H/Mt,Et=it==="s"?et.z1-dt*mt:et.z0+dt*mt;t(P,wt/2,Et,et.x1-et.x0,wt,mt/Mt-.014,X)}for(let bt of[et.x0+.09,et.x1-.09]){let dt=(it==="s"?1:-1)*Math.atan2(H,mt);e(bt,H/2+.63,(et.z0+et.z1)/2,.23,.17,Math.hypot(H,mt),X,0,u,dt);for(let wt=0;wt<5;wt++){let Et=wt/5,kt=it==="s"?et.z1-Et*mt:et.z0+Et*mt;t(bt,Et*H+.29,kt,.21,.6,.21,Y)}}let gt=it==="s"?et.z1+1.5:et.z0-1.5;d([P,gt,it==="s"?0:Math.PI,1],-1),d([P,gt,it==="s"?0:Math.PI,1],1)}for(let{face:it,b:et}of I.joins||[]){let at=it==="s"?N.z1-.13:N.z0+.13;V(N.x0+.13,at,et.x0-.15,at,H),V(et.x1+.15,at,N.x1-.13,at,H)}}for(let{b:I,h0:N,h1:H}of ge.formal.links){let _=I.x1-I.x0,P=(I.x0+I.x1)*.5,F=Math.max(1,Math.ceil(Math.abs(H-N)/.145)),W=(I.z1-I.z0)/F;for(let O=0;O<F;O++){let nt=N+(H-N)*(O+.5)/F,it=I.z0+(O+.5)*W;t(P,nt*.5-.028,it,_,nt+.008,W-.003,X),ne([{x0:I.x0+.09,x1:I.x1-.09,z0:it-W*.5+.002,z1:it+W*.5-.002}],[],nt+.012,k)}for(let O of[I.x0+.12,I.x1-.12]){let nt=H-N,it=I.z1-I.z0,et=-Math.atan2(nt,it);e(O,(N+H)*.5+.81,(I.z0+I.z1)*.5,.24,.135,Math.hypot(it,nt),X,0,u,et);let at=Math.ceil(it/2.5);for(let mt=0;mt<=at;mt++){let Mt=mt/at,gt=I.z0+Mt*it,bt=N+Mt*nt;t(O,bt+.412,gt,.24,.808,.24,X),t(O,bt+.9,gt,.3,.13,.3,Y)}}}let{level:E,segments:st,stairs:_t,corners:St}=ge.patrol,ft=r("#a78369",o,.91),Zt=r("#b7a08a",o,.82),Pt=(I,N,H,_,P,F=.31)=>re(I,N,H,_,.128,F,P,Zt),Xt=(I,N,H)=>I.axis==="x"?[N,I.wall+I.inward*H]:[I.wall+I.inward*H,N],Jt=(I,N,H,_)=>t((I.x0+I.x1)*.5,N,(I.z0+I.z1)*.5,I.x1-I.x0,H,I.z1-I.z0,_),At=(I,N,H,_,P=!1)=>{if(H-N<.08)return;let F=Xt(I,N,_),W=Xt(I,H,_);re(...F,...W,P?.68:.76,P?.44:.35,E,Q),Pt(...F,...W,E+(P?.68:.76),P?.57:.43)};for(let I of st){let{lo:N,hi:H,b:_}=I;Jt(_,E-.12,.237,ft),At(I,N-1.58,H+1.58,-1.55,!0);for(let F=N+1.8;F<H-.6;F+=3.05){let[W,O]=Xt(I,F,-1.55),nt=I.axis==="x";t(W,E+.91,O,nt?1.26:.51,.46,nt?.51:1.26,Q),t(W,E+1.16,O,nt?1.35:.6,.105,nt?.6:1.35,Zt)}let P=N+1.56;for(let F of _t.filter(W=>W.wall===I.wall&&W.axis===I.axis).sort((W,O)=>W.t-O.t))At(I,P,F.t-2.13,1.55),P=F.t+2.13;At(I,P,H-1.56,1.55);for(let F=N+11;F<H-6;F+=29){let[W,O]=Xt(I,F,1.53);x(W,O,E)}}ne(st.map(I=>I.b),[],E+.012,k);for(let I of _t){let{t:N,axis:H,inward:_,run:P,landing:F}=I,W=(dt,wt)=>Xt(I,N+dt,wt),O=H==="x";Jt(F,E/2-.022,E,Q),ne([F],[...st.map(dt=>dt.b)],E+.012,k);let nt=58,it=20/nt,et=E/nt;for(let dt=0;dt<nt;dt++){let wt=et*(dt+1),Et=23.74-(dt+.5)*it,[kt,Ut]=W(0,Et),[ee,ie]=W(0,Et+it*.4);t(kt,wt*.5-.041,Ut,O?4.25:it-.004,wt+.08,O?it-.004:4.25,ft),t(ee,wt-.022,ie,O?4.255:.059,.059,O?.059:4.255,Zt)}for(let dt of[-2.08,2.08]){let[wt,Et]=W(dt,13.74),kt=Math.atan2(E,20)*_,Ut=O?0:Math.PI/2;e(wt,E*.5+.39,Et,.39,.73,Math.hypot(20,E)+.12,Q,Ut,u,kt),e(wt,E*.5+.78,Et,.5,.13,Math.hypot(20,E)+.12,Zt,Ut,u,kt);let ee=W(dt,1.31),ie=W(dt,3.75);re(...ee,...ie,.76,.37,E,Q),Pt(...ee,...ie,E+.76,.47);for(let[je,Ze]of[[23.78,0],[3.74,E]]){let[Ne,ke]=W(dt,je);t(Ne,Ze+.54,ke,.6,1.07,.59,X),t(Ne,Ze+1.102,ke,.7,.136,.69,Zt)}}let[at,mt]=W(0,25.25),Mt=O?_>0?0:Math.PI:_>0?Math.PI/2:-Math.PI/2;d([at,mt,Mt,1],-1),d([at,mt,Mt,1],1);let[gt,bt]=W(0,27.5);ne([{x0:gt-(O?5:3.75),z0:bt-(O?3.75:5),x1:gt+(O?5:3.75),z1:bt+(O?3.75:5)}],[],.018,k)}for(let{x:I,z:N}of St){for(let H of[-2.11,2.11])for(let _ of[-2.11,2.11])t(I+H,E+.22,N+_,.66,.42,.66,X),i(I+H,E+1.85,N+_,.21,3.37,tt);t(I,E+3.46,N,5.25,.25,5.25,rt),Se(I,N,5.98,5.52,E+3.65,1.33,Ot,0,!0),Se(I,N,4,3.76,E+4.9,1.21,Ot,Math.PI/2)}for(let I of ge.halls){let{x:N,z:H,w:_,d:P,kind:F}=I,W=F==="royal",O=F==="tower",nt=F==="ladies",it=I.base||0,et=it+(W?1.05:O?3.5:nt?.43:.32);if(O){t(N,3.36,H,_,6.73,P,Q),t(N,.45,H,_+.32,.91,P+.32,Y);continue}let at=I.id==="outer-middle",mt=I.id==="outer-north",Mt=I.id==="outer-south",gt=at?5.8:mt?7.4:I.monument?9.8:W?5.1:O?5:3.34;t(N,(et+it)*.5-.04,H,_+1.56,et-it,P+1.55,Y),t(N,et+gt*.5,H,_-.95,gt,P-.95,ct);let bt=Math.min(15,Math.max(3,Math.floor(_/(I.monument?8:W?5.5:3.5)))|1);for(let dt of[-1,1]){let wt=H+dt*P*.497,Et=(_-.8)/bt;for(let kt=0;kt<=bt;kt++){let Ut=N+(kt-bt*.5)*Et;if(i(Ut,et+gt*.49,wt,W?.25:.14,gt,tt),t(Ut,et+.16,wt,.52,.31,.52,X),kt===bt)continue;let ee=Ut+Et*.5;t(ee,et+gt*.56,wt-dt*.1,Et-.47,gt*.59,.16,Kt);for(let ie of[-.25,.25])t(ee+Et*ie,et+gt*.56,wt-dt*.194,.057,gt*.56,.045,tt);(I.monument||nt)&&kt%2===0&&(t(ee,et+gt*.2,wt-dt*.055,Et-.28,.1,.08,X),t(ee,et+gt*.86,wt-dt*.035,Et-.24,.23,.24,rt));for(let ie of[.28,.58,.82])t(ee,et+gt*ie,wt-dt*.205,Et-.39,.064,.045,tt)}t(N,et+gt-.09,wt,_+.42,.23,.27,rt)}if(I.monument)for(let dt of[-1,1]){let wt=H+dt*(P*.5+.15),Et=et+gt-.52;t(N,Et,wt,_+.3,.39,.45,lt),t(N,Et+.22,wt,_+.36,.088,.47,rt);for(let kt=0;kt<bt;kt++){let Ut=N+(kt-(bt-1)*.5)*_/bt;t(Ut,Et-.24,wt,.52,.33,.62,rt);for(let ee of[-.26,0,.26])t(Ut+ee,Et+.03,wt+.31*dt,.075,.22,.11,lt);kt%2===0&&(Mt||mt||at?v(Ut,wt+dt*.38,Et-.36):(i(Ut,Et-.87,wt+dt*.29,.14,.56,rt),t(Ut,Et-1.11,wt+dt*.29,.4,.48,.39,Tt)))}}if(at){let dt=et+gt+.14,wt=[],Et=[],kt=[],Ut=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let ee=1;ee<Ut.length;ee++)for(let ie of[0,1])for(let je of[-1,1]){let Ze=Ut[ee-1],Ne=Ut[ee],ke=wt.length/3,Pe=(sn,Je)=>[N+_*.5*sn[1]*(ie?je:Je),dt+sn[0],H+P*.5*sn[1]*(ie?Je:je)];for(let sn of[Pe(Ze,-1),Pe(Ze,1),Pe(Ne,-1),Pe(Ne,1)])wt.push(...sn),kt.push(sn[0]*.15,sn[2]*.15);let pn=ie?je===1:je===-1;Et.push(...pn?[ke,ke+2,ke+1,ke+1,ke+2,ke+3]:[ke,ke+1,ke+2,ke+1,ke+3,ke+2])}s(wt,Et,Ot,kt);for(let ee of[-1,1])t(N,dt-.03,H+ee*P*.527,_*1.065,.16,.28,rt),t(N+ee*_*.527,dt-.03,H,.28,.16,P*1.065,rt);i(N,dt+4.22,H,.27,.39,rt),i(N,dt+4.49,H,.13,.2,Ot)}else if(Se(N,H,_,P,et+gt+.12,mt?3.48:I.monument?4.4:W?2.45:1.55,W||O?Ot:nt?lt:xt,0,!!I.monument||nt,!0),W||O){let dt=et+gt+(mt?3.61:I.monument?4.78:W?1.87:1.27);I.monument&&t(N,dt-.92,H,_*.78,1.85,P*.68,ct),Se(N,H,_*.82,P*(I.monument?.72:.62),dt,mt?2.57:W?3.25:1.64,Ot,0,!!I.monument)}if(W)for(let dt=0;dt<4;dt++)t(N,it+.105+dt*.198,H+P/2+1.4-dt*.26,Math.min(_*.31,23),.24+dt*.15,.36,X)}let Vt=Tc(ge.galleries),ae=(I,N)=>{for(let[H,_]of Object.entries(I))_.idx.length&&s(_.v,_.idx,H==="top"?N:H==="fascia"?rt:vt,_.uv)};for(let I of Vt.values()){let{x:N,z:H,r:_,carved:P,arms:F}=I;ae(D0(I),P?lt:xt),t(N,3.43,H,2*_,.16,2*_,vt),P&&m.corner(N,H,_,F);for(let[W,O]of[[-1,0],[1,2]])for(let[nt,it]of[[-1,3],[1,1]]){if(F[O]||F[it])continue;let et=N+W*(_-.31),at=H+nt*(_-.31);P?m.column(et,at,3.36,H<-175):(i(et,1.73,at,.112,3.4,tt),t(et,.15,at,.32,.28,.32,Y))}}for(let I of ge.galleries){let{x:N,z:H,a:_,b:P,w:F,pavilion:W,carved:O,L:nt,trimStart:it,trimEnd:et}=Ac(I,Vt);if(nt<.56)continue;let at=Math.atan2(H-P,_-N),mt=(_+N)/2,Mt=(P+H)/2;ae(z0({...I,x:N,z:H,a:_,b:P,L:nt,trimStart:it,trimEnd:et}),O?lt:xt),t(mt,3.43,Mt,nt+(it||et?0:.04),.16,F*2+.37,vt,at),O&&m.segment(N,H,_,P,F,3.35,{blush:N%2>1});for(let bt of[-1,1]){let dt=(F+.11)*bt;t(mt+Math.sin(at)*dt,3.31,Mt+Math.cos(at)*dt,nt+(it||et?0:.23),.17,.22,tt,at)}if(nt<2.1)continue;let gt=Math.max(1,Math.ceil(nt/(W?2.8:5.7)));for(let bt=0;bt<=gt;bt++){let dt=(bt+.07)/(gt+.14),wt=N+(_-N)*dt,Et=H+(P-H)*dt;if(O||t(wt,3.32,Et,.17,.21,F*2+.38,rt,at),bt%2===0&&bt!==gt&&nt>2.2){let kt=1.77/nt;v(wt+(_-N)*kt,Et+(P-H)*kt,3.35)}for(let kt of[-1,1]){let Ut=(F+.11)*kt,ee=N+(_-N)*dt+Math.sin(at)*Ut,ie=H+(P-H)*dt+Math.cos(at)*Ut;O?m.column(ee,ie,3.39,H<-175):(i(ee,1.73,ie,.112,3.4,tt),t(ee,.15,ie,.32,.28,.32,Y))}}}let te=ge.umen,yt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Z=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),$=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Dt=r("#c59756",a,.69);for(let I of ge.walls.filter(N=>N.umen))re(I.x,I.z,I.a,I.b,8.52,I.d,0,yt),re(I.x,I.z,I.a,I.b,.64,I.d+.3,-.025,Y),re(I.x,I.z,I.a,I.b,.115,I.d+.32,.62,X),re(I.x,I.z,I.a,I.b,.34,I.d+.4,8.43,Zt);for(let I of te.portals){let N=I.axis==="z",H=N?te.base.d:te.wing.d,_=1.43,P=3.54,F=18,W=[],O=[],nt=[],it=(at,mt,Mt)=>[I.x+(N?at:Mt),mt,I.z+(N?Mt:at)],et=(at,mt,Mt=!1)=>{let gt=W.length/3;for(let bt of at)W.push(...bt),nt.push(bt[N?0:2]/4.24,(Mt?bt[N?2:0]:bt[1])/4.24);O.push(...mt?[gt,gt+2,gt+1,gt+1,gt+2,gt+3]:[gt,gt+1,gt+2,gt+1,gt+3,gt+2])};for(let at=0;at<F;at++){let mt=-_*Math.cos(Math.PI*at/F),Mt=-_*Math.cos(Math.PI*(at+1)/F),gt=P+Math.sqrt(Math.max(0,_*_-mt*mt)),bt=P+Math.sqrt(Math.max(0,_*_-Mt*Mt)),dt=H*.5;for(let wt of[-1,1])et([it(mt,gt,wt*dt),it(Mt,bt,wt*dt),it(mt,8.77,wt*dt),it(Mt,8.77,wt*dt)],wt<0===N);et([it(mt,gt,-dt),it(Mt,bt,-dt),it(mt,gt,dt),it(Mt,bt,dt)],!N,!0)}s(W,O,yt,nt);for(let at of[-1,1]){let mt=at*(H*.5+.011);for(let bt of[-1,1]){let dt=I.x+(N?bt*1.57:mt),wt=I.z+(N?mt:bt*1.57);t(dt,1.8,wt,.28,3.54,N?.23:.33,Z),t(dt,3.51,wt,.39,.19,.39,X)}for(let bt=0;bt<15;bt++){let dt=(bt+.5)*Math.PI/15,wt=_+.16,Et=wt*Math.cos(dt),kt=P+wt*Math.sin(dt),Ut=I.x+(N?Et:mt),ee=I.z+(N?mt:Et);e(Ut,kt,ee,.312,.329,.205,bt===7?X:Z,N?0:-Math.PI/2,u,0,dt)}let Mt=I.z+(N?mt*1.027:0),gt=I.x+(N?0:mt*1.03);for(let bt of[-2.4,2.4])t(gt+(N?bt:0),3.49,Mt+(N?0:bt),.35,.48,.35,Tt),t(gt+(N?bt:0),3.77,Mt+(N?0:bt),.46,.079,.46,rt)}p([I.x,I.z,N?0:Math.PI/2],{outer:!0,open:!0})}function ut(I,N,H,_,P,F=0,W=!1){let O=(et,at)=>[I+Math.cos(F)*et+Math.sin(F)*at,N-Math.sin(F)*et+Math.cos(F)*at],nt=W?11:5,it=W?5.3:3.85;t(I,P+.1,N,H+.7,.21,_+.55,Y,F),t(I,P+it+.035,N,H+.57,.21,_+.52,vt,F);for(let et of[-1,1])for(let at=0;at<=nt;at++){let mt=(at/nt-.5)*H,[Mt,gt]=O(mt,et*_*.44);i(Mt,P+it*.5,gt,W?.21:.16,it,$),t(Mt,P+.17,gt,.66,.29,.66,X,F);let bt=et*_*.453;if(at===0)for(let[dt,wt]of[[it-.22,lt],[it+.105,Dt],[it+.28,rt]]){let[Et,kt]=O(0,bt);t(Et,P+dt,kt,H+.47,.135,.32,wt,F)}for(let dt of[-.22,.22]){let[wt,Et]=O(mt+dt,et*(_*.45+.09));t(wt,P+it-.38,Et,.185,.34,.52,lt,F)}if(at%2===1&&at!==nt||!W&&at===2){let[dt,wt]=O(mt+.77,et*_*.44);t(dt,P+it-1.11,wt,.32,.49,.32,Tt,F),t(dt,P+it-.815,wt,.37,.09,.38,rt,F)}}if(Se(I,N,H,_,P+it+.31,W?2.36:1.55,Ot,F,!0),W){t(I,P+it+1.66,N,H*.82,1.68,_*.66,ct,F),Se(I,N,H*.88,_*.73,P+it+2.42,2.19,Ot,F,!0);let[et,at]=O(0,_*.47);t(et,P+it-.52,at,4,.83,.31,lt,F),t(et,P+it-.52,at+.17,3.44,.52,.06,Dt,F)}}ut(162,521,48.8,12.42,8.79,0,!0);for(let I of[122,202])ut(I,528,19.5,6.45,8.77,Math.PI/2),ut(I,543,12.1,10.48,8.77,0),Se(I,543,10.2,8.8,14.4,1.8,Ot,Math.PI/2,!0);let Nt=te.apron;for(let[I,N,H,_]of[[Nt.x0,529,Nt.x0,Nt.z1],[Nt.x1,529,Nt.x1,Nt.z1],[Nt.x0,Nt.z1,159.55,Nt.z1],[164.45,Nt.z1,Nt.x1,Nt.z1]])re(I,N,H,_,.56,.47,-.29,Y);for(let I of[442.3,460.7]){let N=124;for(let H of te.bridgeXs){let _=H===162?4.04:3.1;H-_>N&&V(N,I,H-_,I,.015),N=H+_}V(N,I,200,I,.015)}for(let I of[473,484,495,505])for(let N of[132.2,191.8])x(N,I);for(let I of ge.gates){if(I.monument==="umen")continue;let N=I.axis==="x"?Math.PI/2:0;if(g(I.x,I.z,N,I.connected,{id:I.id,label:I.label,requires:I.requires||[]}),I.id==="taihe-gate"||I.id==="inner-gate"){t(I.x,4.52,I.z,23.5,.27,5.6,rt),Se(I.x,I.z,22.9,5,4.68,1.85,Ot);for(let H of[-9,-5,5,9])i(I.x+H,2.24,I.z-1.48,.18,4.43,tt),t(I.x+H,3.55,I.z-1.5,.38,.48,.37,Tt)}if(I.perimeter){let H=I.axis==="x",_=H?13:15;Se(I.x,I.z,_,7.2,12.25,2.1,Ot,N),t(I.x,7.699,I.z,H?5.55:_-.9,2.1,H?_-.9:5.55,ct);for(let P of[-1,1])for(let F of[-1,1]){let W=I.x+(H?F*2.83:P*5.28),O=I.z+(H?P*5.28:F*2.83);i(W,E+1.71,O,.22,3.45,tt)}}}for(let{x:I,z:N,face:H}of ge.doors)d([I,N+(H==="s"?.42:-.42),H==="s"?0:Math.PI,1],1);let Ct=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],pt=r("#586745",null,.94),Gt=r("#76625a",o,.9);function ue(I,N,H,_){i(I,H*.5,N,.026,H,pt);for(let P=0;P<5;P++){let F=P*Math.PI*.4;e(I+Math.cos(F)*_*.45,H+Math.sin(F)*_*.2,N+Math.sin(F)*_*.45,_*.49,_*.39,_*.47,Ct[P%3],F,D,.19,.11)}e(I,H,N,_*.26,_*.24,_*.27,X,0,D)}for(let I of ge.ladiesDecor.benches){let{x:N,z:H,w:_,d:P}=I;t(N,.49,H,_,.16,P+.18,X);for(let F of[-1,1])t(N+F*(_*.5-.34),.231,H,.43,.45,P,Y)}for(let{x:I,z:N,kind:H,n:_}of ge.ladiesDecor.plots){if(H==="bamboo")for(let P=0;P<14;P++){let F=2.399*P,W=.21+1.63*Math.sqrt(P/14),O=I+Math.cos(F)*W,nt=N+Math.sin(F)*W*.77,it=1.86+P%5*.24;i(O,it*.5,nt,.038,it,pt);for(let et=0;et<4;et++){let at=F+et*1.73,mt=it*(.51+.115*et);e(O+Math.cos(at)*.21,mt,nt+Math.sin(at)*.21,.56,.052,.18,pt,at,D,.12,.19)}}else if(H==="peony"||H==="pavilion")for(let P=0;P<10;P++){let F=2.399*P,W=.45+.21*P,O=I+Math.cos(F)*W,nt=N+Math.sin(F)*W*.67;e(O,.24,nt,.47,.45,.39,pt,F,D),ue(O,nt,.52+P%3*.07,.23)}if(H!=="pond")for(let P of[-1,1]){let F=I+P*2.85,W=N+1.93;i(F,.24,W,.29,.45,Gt),i(F,.45,W,.34,.11,Y),ue(F,W,.79,.27)}}for(let[I,N]of ge.rockeries.entries()){let H=I%3===0?X:Y;e(N.x,N.h*.42,N.z,N.r,N.h,N.r*.82,H,I*1.12,D,.19,.15);for(let _=0;_<3;_++){let P=I+_*2.39,F=N.r*(_*.16+.32);e(N.x+Math.cos(P)*N.r*.48,N.h*(.19+_*.105),N.z+Math.sin(P)*N.r*.42,F,N.h*(.47+_*.055),F*.77,H,P,D,.17,-.28)}}for(let[I,N]of ge.trees.entries())if(L.push([N.x,N.z,4.35*N.s+I%5*.24,I]),I%4===0)for(let H=0;H<3;H++){let _=H*2.39+I,P=.37+H*.29;e(N.x+Math.cos(_)*1.24,.15+P*.21,N.z+Math.sin(_)*1.24,P,.29+P*.3,P*.82,Y,_,D,.19,.12)}for(let[I,N]of ge.lanterns)x(I,N);let Ee=r("#99704f",a,.88),oe=r("#624634",a,.93),Cn=r("#95654b",o,.9),dn=r("#6c796d",o,.82),Yi=r("#9a8b69",null,.94),Si=r("#665747",null,.92);function Ye(I,N,H,_=.84,P=.6,F=.53){t(I,H+F/2,N,_,F,P,Ee);for(let W of[-1,1])t(I+W*_*.383,H+F*.51,N,.09,F+.04,P+.045,oe),t(I,H+F+.018,N+W*P*.37,_+.04,.047,.096,oe);for(let W of[-1,0,1])t(I+W*_*.21,H+F*.52,N+P*.501,.014,F*.92,.012,oe)}function bi(I,N,H=1,_=Cn){let P=[.64,.81,.95,1,.95,.77,.48,.52];for(let F=0;F<P.length;F++)i(I,H*(.064+F*.113),N,P[F]*.32*H,.124*H,F===P.length-1?oe:_);i(I,H*.876,N,.122*H,.025,Kt)}function ei(I,N,H,_=.76){e(I,_*.38,N,_,_*.8,_*.8,Yi,H,D,.1,.11),i(I,_*.71,N,.146*_,.11,Si)}function Bn(I,N,H,_){t(I,.52,N,H,.16,_,Zi);for(let P of[-1,1])t(I+P*(H*.5-.24),.232,N,.23,.47,_*.79,oe)}let Zi=r("#77543d",a,.81);function Js(I,N){t(I,.6,N,2.1,.19,1.18,Ee),t(I,.45,N,.34,.19,1.68,oe);for(let H of[-1,1]){let _=N+H*.75;i(I,.44,_,.49,.14,oe,"z"),i(I,.44,_+H*.08,.37,.075,Ee,"z");for(let P=0;P<6;P++)e(I,.44,_+H*.13,.065,.66,.067,oe,0,u,0,P*Math.PI/6);i(I,.44,_+H*.15,.107,.081,Dt,"z"),t(I+.93,.69,N+H*.34,2.85,.075,.09,oe)}Ye(I-.62,N,.71,.64,.56,.47)}for(let{kind:I,x:N,z:H}of ge.serviceProps)if(I==="cargo"||I==="food"){Ye(N-1.42,H-.59,0,1.17,.82,.62),Ye(N-.21,H-.52,0,.98,.79,.51),Ye(N-1.45,H-.59,.62,.75,.66,.47);for(let _=0;_<3;_++)ei(N+_*.56,H+.55,_*.71,.81-.07*_);I==="food"&&(bi(N+1.6,H-.61,.91,dn),bi(N+2.25,H-.47,.65),ei(N+1.6,H+.57,1.32,.68))}else if(I==="jar"){let _=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let P=0;P<_.length;P++){let[F,W,O]=_[P];bi(N+F,H+W,O,P%3?Cn:dn)}for(let P of[-2.27,2.24])Ye(N+P,H+.65,0,.64,.61,.41)}else if(I==="cart")Js(N,H),ei(N-1.68,H+.71,.81,.79),ei(N-2.27,H+.63,.36,.78);else if(I==="records")Bn(N,H,3.8,1.01),Ye(N-1.13,H,.6,.84,.69,.32),Ye(N+.21,H,.6,.91,.72,.28),ei(N+1.18,H,.12,.58),t(N,.5,H-1.18,4.2,.15,.37,oe);else if(I==="timber"){for(let _=0;_<8;_++)t(N+_%2*.11,.22+Math.floor(_/2)*.135,H-1.04+_%2*.26,4.45,.133,.24,Ee);for(let _ of[-1,1])t(N+_*1.45,.13,H-.88,.22,.21,.77,oe);Bn(N,H+.69,3.8,.66)}else if(I==="workbench"){Bn(N,H,4.65,.91),t(N-1.3,.65,H-.16,1.75,.083,.32,Ee),Ye(N+.82,H,.61,.68,.54,.27);for(let _ of[-2.42,2.32])ei(N+_,H+.71,_,.72)}else Bn(N-.22,H-.59,4.4,.74),Bn(N-.22,H+.51,4.4,.74),Ye(N+2.5,H,0,.68,.58,.4);let ui=r("#756345",null,.65,.38);for(let{x:I,z:N,r:H}of ge.formal.ritualObjects){t(I,.133,N,H*1.72,.24,H*1.71,X);for(let _=0;_<3;_++){let P=_*Math.PI*2/3;i(I+Math.cos(P)*H*.38,.396,N+Math.sin(P)*H*.38,.087,.52,ui)}for(let _=0;_<7;_++){let P=.55+_*.118,F=H*(.44+.4*Math.sin(_/6*Math.PI*.66));i(I,P,N,F,.133,ui)}i(I,1.345,N,H*.77,.125,ui),i(I,1.426,N,H*.55,.079,Kt)}let _s=[];for(let I of ge.water){let{b:N,id:H}=I,_=N.x1-N.x0,P=N.z1-N.z0,F=(N.x0+N.x1)/2,W=(N.z0+N.z1)/2;if(H.endsWith(":pond")){let O=_/2,nt=P/2;ne([N],[],-.57,Wt),_s.push(R(G,{x:F,z:W,rx:O,rz:nt,y:-.18,clusters:[[-O*.65,-nt*.54,.76,0],[O*.48,nt*.5,.69,1]],lanes:[[0,0,O*.57,nt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[it,et,at,mt]of[[N.x0,N.z0,N.x1,N.z0],[N.x0,N.z1,N.x1,N.z1],[N.x0,N.z0,N.x0,N.z1],[N.x1,N.z0,N.x1,N.z1]])re(it,et,at,mt,.13,.24,-.05,X)}else if(ne([N],[],-.34,Wt),H==="bridges")for(let O of[N.z0,N.z1])re(N.x0,O,N.x1,O,.38,.32,-.28,Y)}for(let[I,N,H,_]of ge.borderWater){let P=I===H,F=P?183:162;P?(re(I,N,H,F-2.38,.29,.45,-.04,Y),re(H,F+2.38,H,_,.29,.45,-.04,Y)):(re(I,N,F-2.38,_,.29,.45,-.04,Y),re(F+2.38,_,H,_,.29,.45,-.04,Y))}let{x0:Fi,x1:vs,z0:Ji,z1:$i}=ge.playable;for(let[I,N,H,_]of[[Fi,Ji,vs,Ji],[vs,Ji,vs,$i],[Fi,$i,vs,$i],[Fi,Ji,Fi,$i]]){re(I,N,H,_,.47,.59,-.04,Y);let P=Math.ceil(Math.hypot(H-I,_-N)/8);for(let F=0;F<=P;F++){let W=F/P,O=I+(H-I)*W,nt=N+(_-N)*W;t(O,.33,nt,.52,.73,.52,X)}re(I,N,H,_,.095,.24,.68,X)}for(let{b:I,axis:N,overMoat:H,id:_}of ge.bridges){let P=(I.x0+I.x1)/2,F=(I.z0+I.z1)/2,W=I.x1-I.x0,O=I.z1-I.z0;t(P,-.17,F,W,.36,O,Y),ne([I],[],.023,k);for(let nt of[-1,1])if(N==="z"){let it=P+nt*(W*.5-.14),et=_.startsWith("golden-water-");re(it,I.z0,it,I.z1,et?.145:.12,et?.24:.17,.57,X),et&&re(it,I.z0,it,I.z1,.16,.28,.05,Z);let at=H?Math.ceil(O/2.5):et?11:7;for(let mt=0;mt<at;mt++){let Mt=I.z0+(mt+.5)*O/at;t(it,.287,Mt,et?.26:.22,.58,et?.24:.22,X),et&&(t(it,.695,Mt,.3,.15,.29,X),(mt===0||mt===at-1)&&(t(it,.52,Mt,.39,1.05,.4,Y),i(it,1.1,Mt,.18,.2,X)))}}else{let it=F+nt*(O*.5-.13);re(I.x0,it,I.x1,it,.12,.17,.57,X);let et=H?Math.ceil(W/2.5):7;for(let at=0;at<et;at++)t(I.x0+(at+.5)*W/et,.28,it,.22,.57,.22,X)}}return _s}var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),Ke=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,zy={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},N0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function F0(n,t){if(!Ke(hn.bounds,n,t)&&!Ke(N0,n,t)||n<10.58&&!Ke(N0,n,t)||hn.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=hn.bridges.find(s=>Ke(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(Ke(zy,n,t))return null;let i=hn.lawns.find(s=>Ke(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Xs(n,t){let e=hn.bridges.find(s=>Ke(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var bn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Fh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=bn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var yn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Oh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=yn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Ar={x:60.39,z:-61.95,r:1.88},nn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Ar,columns:Array.from({length:6},(n,t)=>[Ar.x+Math.cos(t*Math.PI/3+Math.PI/6)*Ar.r,Ar.z+Math.sin(t*Math.PI/3+Math.PI/6)*Ar.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function cd(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-u*f))}return i}function Bh(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=nn;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-Ar.x,t-Ar.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>cd(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var O0=nn.eastGate,Qn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:O0.z-1.11,z1:O0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Co=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function kh(n,t){let e=Qn,i=e.bridge;if(!Co(e.bounds,n,t))return Co(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!Co(e.approach,e.approach.x1,t))return null;if(Co(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Co({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>cd(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Cr(n,t){let e=Qn.bridge;if(!Co(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var Dy=Qn.eastGate,G0=94.46,V0=97.42,ld=-82.52,B0=-64.22,k0=(G0+V0)/2,Rr=Object.freeze({entry:Dy,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:ld+.12,z1:B0-.12}],frame:{west:G0,east:V0,north:ld,south:B0,center:k0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:k0,z:ld,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Gh(n,t){let e=Rr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var qe=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Nn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Fn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function qs(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let p=Math.sign(o-l);return qe(r-i,r+i,Math.min(l-p*u,o+p*f),Math.max(l-p*u,o+p*f))}let g=Math.sign(r-c);return qe(Math.min(c-g*u,r+g*f),Math.max(c-g*u,r+g*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var Vh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:qe(16.7,48.2,-.68,17.92),gates:[Nn("n",26.92),Nn("e",4.25),Nn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[qe(18.14,23.93,1.3,7.85),qe(35.35,45.55,1.12,3),qe(33.8,45.55,6.35,9.2)],trees:[Fn(20.3,5.08,1),Fn(38.57,2,2),Fn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:qe(19.2,31.72,10,16.62),door:Nn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:qe(36.03,45.51,11.02,16.53),door:Nn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:qe(9.84,40.02,-43.96,-25.34),gates:[Nn("s",18.25),Nn("e",-36.73),Nn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[qe(11.98,15.92,-32.95,-26.96),qe(21.05,28.42,-32.67,-27.14),qe(33,38.67,-34.51,-27.22),qe(27.5,35.86,-42.42,-38.76)],trees:[Fn(13.71,-29.3,3),Fn(26.45,-29.53,0),Fn(35.29,-31.32,2),Fn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:qe(11.53,25.24,-42.35,-34.62),door:Nn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:qe(68.22,93.49,-49.76,-11.72),gates:[Nn("w",-17.44),Nn("w",-36.73),Nn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[qe(70.14,76.37,-48.12,-39.42),qe(79.8,91.74,-47.62,-38.86),qe(69.53,72.19,-32.22,-22.05),qe(80.04,91.09,-18.96,-13.02)],trees:[Fn(72.57,-44.12,1),Fn(87.87,-43.83,0),Fn(70.69,-27.49,4),Fn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:qe(79.03,91.63,-29.82,-20.3),door:Nn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:qe(53.03,100.29,-94.76,-85.35),gates:[Nn("s",54.34),Nn("s",95.94),Nn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[qe(57.28,69.94,-93.47,-90.96),qe(79.25,92.89,-93.47,-90.96),qe(61.35,71.22,-88.16,-86.29),qe(78.81,91.72,-88.16,-86.29)],trees:[Fn(60.32,-92.05,4),Fn(67.59,-92.07,0),Fn(82.57,-92.06,2),Fn(90.03,-92.03,3),Fn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],hd=[qs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),qs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),qs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),qs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),qs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),qs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),qs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),qs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Hh=Object.freeze({courts:Vh,links:hd}),ud=Object.fromEntries([...Vh,...hd,...Vh.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),H0=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),Uy=(n,t,e)=>n==="w"||n==="e"?e:t,W0=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(Uy(n,e,i)-t.axis)<1.13;function Wh(n,t){for(let e of hd)if(e.arms.some(i=>Ke(i,n,t)))return{id:e.id,surface:"stone"};for(let e of Vh){let i=e.bounds;if(Ke(i,n,t)){if(H0(i,n,t,.32).some(s=>!e.gates.some(r=>W0(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(Ke(qe(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!H0(r,n,t,.21).every(a=>W0(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>Ke(s,n,t))?"grass":"stone"}}}return null}var On=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Qa=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Ir=2.16,Ny=Qa.slice(1).map(([n,t],e)=>{let[i,s]=Qa[e],r=e===0?.34:Ir,o=e===Qa.length-2?.34:Ir;if(n===i){let c=Math.sign(t-s);return On(n-Ir,n+Ir,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return On(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-Ir,t+Ir)}),fd=On(240.13,258.53,-104.05,-91.35),Fy=On(241.37,257.24,-112.24,-103.98),Oy=On(240.94,258.05,-107.08,-103.98),qh=On(252.56,257.86,-112.33,-107.08),Xh=249.34,ja=254.48,By=[{id:"juniorRoomWest",x:243.68,bounds:On(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:On(246.43,252.56,-112.33,-107.08)}],ti=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),ky=1.51,Ro=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:ky,arms:[On(258.18,275.51,-102.51,-99.49),On(272.49,275.51,-114.34,-99.49)],bounds:On(260,285,-134,-114),lawns:[On(261.12,269.02,-126.44,-115.6),On(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Gy(n,t){let e=Ro;if(e.arms.some(s=>Ke(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!Ke(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>Ke(s,n,t))?"grass":"stone"}}var Ys=Object.freeze({line:Qa,arms:Ny,w:Ir,court:fd,room:qh,threshold:ja,gallery:Oy,courtyardEntry:Xh,adjacentRooms:By,lawns:[On(241.66,246.31,-101.98,-94.48),On(252.03,257.07,-102.72,-101.78),On(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ti("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ti("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ti("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ti("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ti("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ti("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ti("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ti("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ti("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ti("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ti("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Xh,fd.z0,"z",1),{...ti("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",ja,qh.z1,"z",0),portal:"quarters"},ti("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ti("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Qa,[244.7,-95.12],[249.34,-99.7],[Xh,fd.z0],[Xh,-105.65],[ja,-105.65],[ja,qh.z1]]});function tc(n,t){let e=Ys;if(e.arms.some(r=>Ke(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return Ke(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:Ke(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Ro.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>Ke(r,n,t))?"grass":"stone"}:Gy(n,t)}function X0(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!Ke(Fy,t,e)&&!Ke(qh,t,e)?null:!tc(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:ja,z:-105.74,yaw:0,pitch:-.04}:null}function Yh(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function q0(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var ec={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:bn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:bn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:yn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:nn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:nn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Rr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[bn.entries.toCourt.x,0,bn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[yn.entry.x,0,yn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[nn.entry.x,0,nn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[nn.eastGate.x,0,nn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Rr.entry.x,0,Rr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Vy=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,dd=F0;var Y0=(n,t,e)=>Xs(n,t)+Cr(n,t)+I0(n,t,e);function Zs(n,t,e){return e===!0?ds(n,t)!==null:e===!1&&Qf(n,t)&&(ds(n,t)??0)>.19?!1:!!tc(n,t)||!!Wh(n,t)||!!Gh(n,t)||!!kh(n,t)||!!Bh(n,t)||!!Oh(n,t)||!!Fh(n,t)||!!dd(n,t)||ec.rooms.gallery.walkable.some(i=>Vy(i,n,t))||!!Nh(n,t,!0,e)}function Z0(n,t,e,i,s=()=>!0,r=!1){function o(a,c){let l=ds(a,c),u=r?ds(n,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){n=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&Qf(a,c)){n=a,t=c,r=!0;return}Zs(a,c,!1)&&s(a,c)&&(n=a,t=c,r=!1)}return o(n+e,t),o(n,t+i),[n,t,r]}function J0(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function $0(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var K0={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function j0(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<K0.z0||t>K0.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Hy(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var gs=(n,t={})=>new fr({color:n,roughness:.84,...t});function Pr(n,t,e,i){let s=new Xe;return s.setIndex(t),s.setAttribute("position",new fe(n,3)),i&&s.setAttribute("color",new fe(i,3)),s.computeVertexNormals(),new Ae(s,e)}function Q0(n={}){let t=new Ln,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new de(n.base??"#f4dec2"),c=new de(n.spots??"#e57432"),l=new de("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[m,d,A]=e[x],M=v/o*Math.PI*2;i.push(m,Math.cos(M)*d,Math.sin(M)*A);let S=4;for(let[L,D,T,b]of u){let k=Math.atan2(Math.sin(M-D),Math.cos(M-D));S=Math.min(S,Math.hypot((m-L)/T,k/b)+Math.sin(M*7+m*51)*.066+Math.cos(M*4-m*28)*.06)}let G=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(m*193+Math.sin(M*7)*.49)*Math.sin(M*51+m*66);if(G.multiplyScalar(.98+.053*R),m>.19&&m<.25&&Math.cos(M)>.94&&G.lerp(l,.2),r.push(G.r,G.g,G.b),x){let L=(x-1)*o+v,D=(x-1)*o+(v+1)%o;s.push(L,L+o,D,D,L+o,D+o)}}let f=Pr(i,s,gs("#fff",{vertexColors:!0,side:cn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let g=gs("#d6a177",{side:cn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new Ln;p.position.x=-.37,p.add(Pr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(p);for(let x of[-1,1]){let v=Pr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(v);let m=new Ae(new Hi(.016,10,7),gs("#31211d",{roughness:.57}));m.position.set(.248,.038,x*.081),t.add(m)}return t.add(Pr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:p}}function t1(n,t,e){let i=new Ln,s=[],r=[],o=[],a=.21,c=60,l=10,u=new de(e%2?"#3e623d":"#557747"),f=new de("#87a36e"),g=new de("#7d7250"),p=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let m=x/l,d=t+a+p*v/c,A=n*m*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),M=.004+.012*m*m*Math.sin(v*.25)-.004*m;s.push(Math.cos(d)*A,M,Math.sin(d)*A);let S=u.clone().lerp(g,m**8*.27),G=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+m*.47)),30)*(.4+m*.6);if(S.lerp(f,G*.27+Math.sin(v*.3+m*7)**2*.093),o.push(S.r,S.g,S.b),x&&v){let R=x*(c+1)+v,L=(x-1)*(c+1)+v;r.push(L-1,L,R-1,L,R,R-1)}}return i.add(Pr(s,r,gs("#fff",{vertexColors:!0,side:cn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function e1(n="#d68698"){let t=new Ln,e=new Ln,i=gs("#fff",{vertexColors:!0,side:cn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=gs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ae(new Hi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,f=.018+.009*(l%3),g=new Ae(new Hi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*f,.067+.004*(l%3),Math.cos(u)*f),e.add(g)}let o=new de("#f6e5cb"),a=new de(n),c=new de("#e9b69f");for(let[l,u,f,g,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],m=[];for(let M=0;M<l;M++){let S=p+M/l*Math.PI*2+.046*Math.sin(M*2.3),G=x.length/3,R=Math.cos(S),L=Math.sin(S),D=1+.088*Math.sin(M*2.41);for(let T=0;T<=12;T++){let b=T/12,k=.025+u*b*D,Y=f*(.036+.964*Math.sin(Math.PI*b)**.73);for(let X=0;X<=6;X++){let Q=X/6*2-1,ct=.017+g*b**1.18+Q*Q*.021*Math.sin(b*Math.PI)-.017*Math.pow(b,6);x.push(R*k-L*Y*Q,ct,L*k+R*Y*Q);let tt=Math.exp(-Q*Q*62)*.07,xt=o.clone().lerp(c,(1-b)**3*.52).lerp(a,.06+.4*Math.pow(b,2.1)+Math.abs(Q)**3*.25+tt);if(m.push(xt.r,xt.g,xt.b),T&&X){let rt=G+T*7+X,vt=rt-7;v.push(vt-1,vt,rt-1,vt,rt,rt-1)}}}}e.add(Pr(x,v,i,m))}return t.add(e),t}function Wy(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new Gn(i);o.colorSpace=Ge,o.minFilter=Xi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,f,g],p)=>{let x=new Ae(new xi(f,g),new gi({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(p-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(u?0:Math.sin(l*.00115+f*.79)*.022)}}function n1(n,t,e,i,s,r,o){let a=new Ae(t(),gs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Ae(t(),gs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function i1(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;n1(n,()=>new xi(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=Wy(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,x,v,m],d)=>{let A=t1(v,m,d);return A.position.set(p,o+.012,x),n.add(A),A}),u=e1();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:f,tail:g}=Q0();return n.add(f),p=>{let x=p===null,v=p??0,m=Hy(v,x);f.position.set(m.x,m.y,m.z),f.rotation.y=m.yaw,g.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let d=0;d<l.length;d++)l[d].position.y=o+.013+(x?0:Math.sin(v*.0012+d)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function Zh(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:f}=t;n1(n,()=>{let R=l?new xa(1,72):new xi(2,2);return R.scale(o,a,1),R},s,r,c,e,i);let p=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[R,L]of p)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<p.length;R++){let L=2*R,D=2*((R+1)%p.length);v.push(L,L+1,D,D,L+1,D+1)}let m=Pr(x,v,gs("#3c4642",{side:cn,emissive:"#122326",emissiveIntensity:.31}));n.add(m);let d=[],A=[],M=[];for(let[R,L]of u.entries()){let[D,T,b,k]=L;for(let[X,Q]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ct,tt,xt]=Q,rt=t1(xt*b,1.3*(R+X),R+X);rt.position.set(s+D+ct*b,c+.012,r+T+tt*b),n.add(rt),d.push(rt)}let Y=e1(k);Y.scale.setScalar(b),Y.position.set(s+D,c+.035,r+T),n.add(Y),A.push(Y)}let S=new Ea(.91,1,44);for(let[R,L]of f.entries()){let D=Q0(R%2?{base:"#e4b466",spots:"#c75d38"}:{});D.fish.scale.setScalar(L[4]),n.add(D.fish);let T=new Ae(S,new gi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:cn}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,n.add(T),M.push({...D,lane:L,wake:T})}let G=!1;return(R,L=s,D=r)=>{if(G&&Math.hypot(L-s,D-r)>34)return;G=!0;let T=R===null,b=R??0;for(let[k,{fish:Y,tail:X,wake:Q,lane:ct}]of M.entries()){let[tt,xt,rt,vt,Rt,Ot,$t]=ct,Kt=Ot+b*$t,lt=Math.cos(Kt),Tt=Math.sin(Kt);Y.position.set(s+tt+rt*lt,c-.133+Math.sin(Kt*2)*.012,r+xt+vt*Tt),Y.rotation.y=Math.atan2(-vt*lt,-rt*Tt),X.rotation.y=T?.08:Math.sin(b*.0069+k*1.1)*.29;let qt=(b*7e-4+k*.37)%1;Q.position.x=Y.position.x,Q.position.z=Y.position.z,Q.scale.setScalar((.12+.22*qt)*Rt),Q.material.opacity=(1-qt)*.19}for(let[k,Y]of d.entries())Y.position.y=c+.013+(T?0:Math.sin(b*.0012+k)*.005);for(let[k,Y]of A.entries())Y.position.y=c+.035+(T?0:Math.sin(b*.00135+k*.7)*.006)}}var wn=n=>document.getElementById(n),xs=wn("view"),li=wn("walk"),Lr=wn("guide"),hi=wn("stick"),pd=wn("portal"),s1=wn("enter"),Jh=matchMedia("(prefers-reduced-motion: reduce)").matches,Mn;try{Mn=new Th({canvas:xs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{wn("unsupported").hidden=!1,wn("controls").hidden=!0,wn("help").hidden=!0,hi.style.display="none"}if(Mn)try{Xy()}catch(n){wn("unsupported").hidden=!1,wn("controls").hidden=!0,wn("help").hidden=!0,hi.style.display="none",console.error(n)}function Xy(){let n=new pa;n.background=new de("#425064"),n.fog=new da("#425064",.0265);let t=new Tn(65,1,.065,70);t.rotation.order="YXZ",Mn.outputColorSpace=Ge,Mn.toneMapping=kl,Mn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(Mn.shadowMap.enabled=!0,Mn.shadowMap.type=Ll);let i=()=>{let h=li.clientWidth,y=li.clientHeight;!h||!y||(t.aspect=h/y,t.fov=h<y?74:61,t.updateProjectionMatrix(),Mn.setPixelRatio(Math.min(devicePixelRatio,h<y?1.5:1.55)),Mn.setSize(h,y,!1))};addEventListener("resize",i),i();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let y=document.createElement("canvas");y.width=y.height=256;let w=y.getContext("2d");if(h==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let U=0;U<520;U++){let z=s(U)*256,B=s(U+100)*256;w.strokeStyle=U%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+s(U+65)*1.25,w.beginPath(),w.moveTo(z,B),w.bezierCurveTo(z-3,B+50,z+4,B+125,z-1,B+210),w.stroke()}for(let U=0;U<3800;U++)w.fillStyle=U%2?"#25140b0d":"#fff0c20c",w.fillRect(s(U+1e3)*256,s(U+1943)*256,s(U+19)*5+1,s(U+83)*2+1)}else if(h==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let U=0;U<7e3;U++){let z=s(U+583)*.1;w.fillStyle=U%2?"rgba(25,27,34,"+z+")":"rgba(255,235,204,"+z+")";let B=1+s(U+443)*5;w.fillRect(s(U+1e3)*256,s(U+1943)*256,B,B*.77)}for(let U=0;U<14;U++){let z=w.createRadialGradient(s(U+14)*256,s(U+21)*256,0,s(U+14)*256,s(U+21)*256,45);z.addColorStop(0,U%2?"#f7dab821":"#181f2a2a"),z.addColorStop(1,"#71666f00"),w.fillStyle=z,w.fillRect(0,0,256,256)}}else{let U=w.createRadialGradient(128,128,0,128,128,128);U.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),U.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),U.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),w.fillStyle=U,w.fillRect(0,0,256,256)}let C=new Gn(y);return C.colorSpace=Ge,C.wrapS=C.wrapT=mi,C.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy()),C}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Ra,f=0;li.dataset.artCount="0";function g(){e&&(Mn.shadowMap.needsUpdate=!0),li.dataset.artCount=String(++f)}function p(h,y,{bump:w=0,repeatX:C=1,repeatY:U=1}={}){return u.load("textures/"+h,z=>{z.colorSpace=Ge,z.wrapS=z.wrapT=mi,z.repeat.set(C,U),z.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());for(let B of y)B.map=z,w>0&&(B.bumpMap=z,B.bumpScale=w),B.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let y=h.getContext("2d"),w=y.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),y.fillStyle=w,y.fillRect(0,0,128,256);for(let U=0;U<3900;U++)y.fillStyle=U%3?"#5e3a221d":"#fff4d818",y.fillRect(s(U+700)*128,s(U+21)*256,.6+s(U+38)*1.3,1+s(U+447)*5);let C=new Gn(h);return C.colorSpace=Ge,C.wrapS=mi,C}let v=document.createElement("canvas");v.width=1024,v.height=512;let m=v.getContext("2d"),d=m.createLinearGradient(0,0,0,512);for(let[h,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])d.addColorStop(h,y);m.fillStyle=d,m.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let y=s(h+518)*1024,w=165+s(h+701)*100,C=12+s(h+629)*84,U=m.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),U.addColorStop(1,"#51596400"),m.save(),m.translate(y,w),m.scale(C,3+s(h+859)*7),m.fillStyle=U,m.fillRect(-1,-1,2,2),m.restore()}let A=new Gn(v);A.colorSpace=Ge,A.mapping=fo,n.background=A;let M=(h,y=null,w=.76,C=0,U={})=>new fr({color:h,map:y,roughness:w,metalness:C,...U}),S=M("#d6b3ab",o,.47),G=M("#e0b7a0",o,.54),R=M("#66504a",o,.57),L=M("#d7b092",o,.49),D=M("#58483b",o,.61),T=M("#91735b",o,.59),b=M("#427575",o,.73),k=M("#3d515e",o),Y=M("#748d6a",o,.75),X=M("#cf9849",null,.51,.32),Q=M("#5d513d",null,.44,.49),ct=M("#c4bcb0",a,.73),tt=M("#9f9690",a,.74),xt=M("#8e7770",a,.89),rt=document.createElement("canvas");rt.width=rt.height=512;let vt=rt.getContext("2d");vt.fillStyle="#a5a29a",vt.fillRect(0,0,512,512),vt.globalAlpha=.34,vt.drawImage(a.image,0,0,512,512),vt.globalAlpha=1;for(let h=0;h<24;h++){let y=s(h+307)*512,w=s(h+408)*512,C=22+s(h+587)*65,U=vt.createRadialGradient(y,w,0,y,w,C);U.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),U.addColorStop(1,"#00000000"),vt.fillStyle=U,vt.fillRect(y-C,w-C,C*2,C*2)}for(let h=0;h<4;h++){let y=h*128,w=h%2?128:0;for(let C=-1;C<2;C++){let U=C*256+w,z=h*2+(C+2)%2+2e3;vt.fillStyle=s(z)>.5?"#d9d3c712":"#635f5816",vt.fillRect(U,y,256,128),vt.fillStyle="#46423b34",vt.fillRect(U,y,256,2),vt.fillRect(U,y,2,128),vt.fillStyle="#e7ded124",vt.fillRect(U,y+2,256,1),vt.fillRect(U+2,y,1,128)}}let Rt=new Gn(rt);Rt.colorSpace=Ge,Rt.wrapS=Rt.wrapT=mi,Rt.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());let Ot=M("#c6c1b6",Rt,.94),$t=M("#bcb7aa",Rt,.92),Kt=[],lt=[];function Tt(h,y,w=Ot,C=null){let U=new Xe,z=C||[];if(!C)for(let j=0;j<h.length;j+=3)z.push(h[j]/4.24,-h[j+2]/4.24);U.setIndex(y),U.setAttribute("position",new fe(h,3)),U.setAttribute("uv",new fe(z,2)),U.computeVertexNormals();let B=new Ae(U,w);B.receiveShadow=e,n.add(B)}function qt(){let h=[],y=[];for(let w of Ka(Kt,lt)){let C=h.length/3,U=.004;h.push(w.x0,U,w.z0,w.x0,U,w.z1,w.x1,U,w.z0,w.x1,U,w.z1),y.push(C,C+1,C+2,C+1,C+3,C+2)}Tt(h,y)}function zt(h,y){let w=[],C=[];for(let z=0;z<=32;z++){let B=h.x0+(h.x1-h.x0)*z/32,j=(h.z0+h.z1)/2,q=y(B,j)+.032;if(w.push(B,q,h.z0,B,q,h.z1),z){let ot=z*2;C.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}Tt(w,C,$t)}let Wt=M("#777878",a,.84),ne=M("#777d80",a,.86),jt=document.createElement("canvas");jt.width=jt.height=256;let Me=jt.getContext("2d");Me.fillStyle="#46533b",Me.fillRect(0,0,256,256);for(let h=0;h<26;h++){let y=s(h+871)*256,w=s(h+187)*256,C=21+s(h+31)*26,U=Me.createRadialGradient(y,w,0,y,w,C);U.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),U.addColorStop(1,"#0000"),Me.fillStyle=U,Me.fillRect(y-C,w-C,C*2,C*2)}for(let h=0;h<3600;h++){let y=s(h+100)*256,w=s(h+1387)*256;Me.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Me.lineWidth=.6+s(h+57)*.8,Me.beginPath(),Me.moveTo(y,w),Me.lineTo(y+s(h+11)*3-1.6,w+s(h+576)*3.9),Me.stroke()}let Ce=new Gn(jt);Ce.colorSpace=Ge,Ce.wrapS=Ce.wrapT=mi,Ce.repeat.set(3.1,2.4),Ce.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy());let ve=M("#aab78e",Ce,1),J=x(),re=M("#b9a184",J,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:J}),Re=M("#e9c78e",J,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:J}),we=M("#f3d9b8",null,.52,.09),Yt=M("#f4d0a6",null,.62,.08),pe=M("#e5b97c",null,.53,.13);p("lacquer.webp",[S,G,L],{bump:.02}),p("stone.webp",[ct,tt],{bump:.019}),p("plaster.webp",[xt],{bump:.014}),p("filigree.webp",[we,pe,Yt],{bump:.01});let Qt=M("#843a2b",null,.88),xe=M("#813d42",o,.88),Se=M("#af8852",null,.62,.18),V=M("#343e46",null,.83),E=M("#6e6445",null,.79),st=new Us(1,1,1),_t=new Vn(1,1,1,16),St=new Hi(1,16,10),ft=new xi(1,1),Zt=new Vn(.226,.315,1,6),Pt=new Vn(.245,.224,1,6),Xt=new Vn(.208,.177,.455,6),Jt=[],At=[],Vt=[],ae=[],te=[];function yt(h,y,w,C,U,z,B,j=0,q=st,ot=0,ht=0){Jt.push({x:h,y,z:w,w:C,h:U,d:z,m:B,rot:j,g:q,rx:ot,rz:ht})}function Z(...h){yt(...h)}function $(h,y,w,C,U,z,B="y"){yt(h,y,w,C,U,C,z,0,_t,B==="z"?Math.PI/2:0,B==="x"?Math.PI/2:0)}function Dt(h,y,w){let[C,U,z]=h;return[C+Math.cos(z)*y+Math.sin(z)*w,U-Math.sin(z)*y+Math.cos(z)*w]}function ut(h,y,w,C,U,z,B,j,q=0){let[ot,ht]=Dt(h,y,C);Z(ot,w,ht,U,z,B,j,h[2]+q)}function Nt(h,y,w,C,U,z,B=0){let j=new Ae(new Aa(C,U,5,20),z);return j.position.set(h,y,w),j.rotation.y=B,n.add(j),j}function Ct(h,y,w,C,U,z=!1,B=1,j=0){let q=new gi({map:U,transparent:!0,opacity:z?.37:.56,color:z?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...z?{blending:uo}:{}}),ot=new Ae(ft,q);ot.position.set(h,y,w),ot.rotation.x=-Math.PI/2,ot.rotation.z=j,ot.scale.set(C*B,C,1),ot.renderOrder=z?2:1,n.add(ot)}function pt(h,y,w=4.03){Z(h,.119,y,.66,.23,.66,tt),Z(h,.255,y,.57,.1,.57,ct),$(h,.385,y,.268,.17,Q),$(h,2.1,y,.223,3.54,S),$(h,3.78,y,.238,.14,L),Z(h,3.98,y,.67,.26,.67,G);for(let[C,U,z]of[[.78,4.12,b],[.63,4.23,Y],[.87,4.32,R]])Z(h,U,y,C,.12,C,z);Ct(h,.014,y,1.42,l),$(h,.422,y,.252,.04,X),$(h,3.719,y,.253,.034,X);for(let C of[.552,3.64]){let U=new Ae(new Vn(.226,.226,.143,23,1,!0),we);U.position.set(h,C,y),n.add(U)}}function Gt(h,y,w,C,U=!0){let z=Math.min(.072,y*.092,w*.095),B=z*.72;U&&ut(h,0,C+w/2,.055,y,w,.05,re);for(let q of[C,C+w])ut(h,0,q,0,y+z,.072,.097,R),ut(h,0,q,-.054,y-z,.012,.014,pe);for(let q of[-1,1])ut(h,q*y*.5,C+w*.5,0,z,w,.096,L),ut(h,q*y*.5,C+w*.5,-.053,z*.19,w-.07,.014,pe);let j=y>1.75?7:y>1.04?5:3;for(let q=1;q<=j;q++){let ot=y*(q/(j+1)-.5);ut(h,ot,C+w*.5,0,B*.58,w-.066,.059,L)}for(let q of[.205,.795])ut(h,0,C+w*q,-.013,y-z,B*.7,.091,R)}let ue=e0({block:yt,surface:M,wood:o}),Ee=Qm({box:Z,block:yt,cyl:$,surface:M,wood:o,stone:a,boxG:st});function oe(h,y,w){ue(h,y,3.98),Ct(h-.12,.022,y,3.52,c,!0,.86)}function Cn(h,y,w){let U=w*.77;$(h,3.88,y,.015,.55,Q),yt(h,3.14+.3,y,1,.125,1,R,.26,Zt),yt(h,3.14-.265,y,.91,.086,.91,R,.26,Pt);let z=new Ae(Xt,Re.clone());z.position.set(h,3.14,y),z.rotation.y=.26,n.add(z),At.push([z,U]),yt(h,3.14+.215,y,1.02,.049,1.02,Se,.26,Pt),yt(h,3.14-.224,y,.87,.037,.87,Se,.26,Pt);for(let j=0;j<6;j++){let q=j*Math.PI/3+.26;$(h+Math.sin(q)*.214,3.14,y+Math.cos(q)*.214,.014,.47,L)}$(h,3.14+.39,y,.065,.09,Se),$(h,3.14-.34,y,.052,.09,Se),$(h,3.14-.43,y,.034,.14,Qt),$(h,3.14-.545,y,.031,.13,xe),$(h,3.14-.625,y,.023,.079,Se);let B=new Ae(new xi(1.09,1.09),new gi({map:c,transparent:!0,opacity:.27,blending:uo,depthWrite:!1}));B.position.set(h,3.14,y),n.add(B),At.push([B,U,!0]),Ct(h-.12,.022,y,3.72,c,!0,.86)}function dn(h,y,w,C=!1){for(let[U,z,B]of[[3.89,.13,X],[4.01,.26,R],[4.17,.102,b],[4.26,.085,Y],[4.39,.2,S]])Z(h,U,y,C?w:z,.1,C?z:w,B);for(let U of[-1,1]){let z=U*.137;Z(h+(C?0:z),4.082,y+(C?z:0),C?w-.16:.035,.194,C?.035:w-.16,we),Z(h+(C?0:z*1.12),4.225,y+(C?z*1.12:0),C?w-.16:.022,.048,C?.022:w-.16,pe)}}function Yi(h,y={}){let{outer:w=!1}=y;ge.thresholds.find(B=>Math.hypot(h[0]-B.x,h[1]-B.z)<.09)&&(y={...y,open:!0});let U=$0(h,y,_(h[0],h[1])),z=w?S:L;for(let B of[-1,1])ut(h,B*1.41,1.77,0,.2,3.54,.34,z),ut(h,B*1.41,.2,0,.37,.31,.39,tt);ut(h,0,3.38,0,3.03,.22,.41,z),ut(h,0,3.54,0,3.26,.145,.49,X),ut(h,0,3.71,0,3.3,.155,.48,b),ut(h,0,.065,0,2.64,.12,.43,T),I(h,U)}Z(0,-.17,-2.61,4.52,.27,24.76,Wt),Z(5.22,-.171,-12.95,10.48,.27,4.57,Wt),Kt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),Z(-2.27,.005,-2.64,.13,.025,24.5,ne),Z(2.27,.005,-.59,.13,.025,20.56,ne),Z(4.1,.005,-15.19,12.76,.025,.13,ne),Z(6.34,.005,-10.71,8.2,.025,.13,ne);let Si=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Si)pt(-2.2,h),h>=-9.08&&pt(2.2,h);pt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])pt(h,-15.18),h>2.2&&pt(h,-10.73);for(let h=0;h<Si.length-1;h++){let y=(Si[h]+Si[h+1])/2,w=Si[h]-Si[h+1];if(Z(-2.32,1.88,y,.19,3.7,w,xt),Z(-2.31,4.082,y,.2,.727,w,R),Z(-2.19,.47,y,.11,.73,w-.19,S),Z(-2.15,.85,y,.13,.1,w-.28,L),Gt([-2.16,y,-Math.PI/2],w-.62,1.88,1.04,!0),Z(-2.086,3.112,y,.077,.32,w-.37,we),Z(-2.082,3.289,y,.067,.039,w-.34,X),Ct(-.65,.018,y+.035,3.1,c,!0,1.06,.08),dn(-2.16,y,w),y>-10.4){dn(2.16,y,w),Z(2.21,.5,y,.22,.11,w-.3,L),Z(2.21,.14,y,.22,.12,w-.28,tt);for(let C=-2;C<=2;C++)Z(2.21,.34,y+C*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let y=h<-14?2.16:2.28,w=10.14;for(let C=0;C<3;C++){let U=y+(w-y)*C/3,z=y+(w-y)*(C+1)/3,B=(U+z)/2,j=z-U;if(dn(B,h,j,!0),h<-14)Z(B,1.9,h,j,3.72,.17,xt),Z(B,.44,h,j-.2,.72,.15,S),Gt([B,h+.17,Math.PI],j-.58,1.78,1.04,!0);else{Z(B,.51,h,j-.24,.12,.24,L),Z(B,.12,h,j-.27,.12,.22,tt);for(let q=-2;q<=2;q++)Z(B+q*.43,.33,h,.083,.32,.083,R)}}}Z(0,1.84,-15.22,4.51,3.68,.22,xt),Gt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),Z(0,4.054,-15.16,4.51,.79,.18,R),Z(0,3.814,-15.03,4.22,.216,.104,we),Z(0,3.971,-14.99,4.43,.04,.06,X);for(let h of[-1,1])Z(h*1.8,1.67,9.47,.94,3.34,.2,S),Z(h*1.43,1.65,10.1,.19,3.3,1.34,L);Z(0,3.9,9.47,4.51,1.46,.2,R),Z(0,-.074,10.16,2.88,.15,1.52,Wt),Z(0,3.33,10.16,2.88,.17,1.52,L),Z(0,1.64,10.94,2.89,3.31,.16,R),Gt([0,10.79,0],2.42,1.78,1.03,!0);let Ye=[],bi=new Map,ei=M("#474954",o,.88),Bn=M("#4b2824",o,.79),Zi=M("#534a41",null,.59,.16),Js=M("#a7836f",null,.91),ui=M("#846650",null,.91),_s=M("#261d1e",null,.93),Fi=new Vn(.91,.7,1,7),vs=new Vn(.79,1,1,9),Ji=new Set;function $i(h,y){let[w,C]=Dt(h,y*1.93,h[3]*.71),U=[w,C,h[2]+(h[3]<0?Math.PI:0)],z=(j,q,ot,ht,It,Lt,Ft)=>ut(U,j,q,ot,ht,It,Lt,Ft),B=(j,q,ot,ht,It,Lt,Ft,he=St,_e=0,me=0)=>{let[gn,rn]=Dt(U,j,ot);yt(gn,q,rn,ht,It,Lt,Ft,U[2],he,_e,me)};for(let j of[-1,1])z(j*.105,.042,.032,.136,.075,.237,Q),B(j*.105,.114,.055,.076,.092,.139,ei),B(j*.108,.199,-.026,.061,.14,.066,Q);z(-.117,.295,0,.123,.064,.148,Se),z(.117,.295,0,.123,.064,.148,Se),B(0,.64,-.006,.288,.68,.193,ei,Fi),B(0,1.08,-.012,.33,.52,.201,Bn,Fi);for(let j=0;j<6;j++)for(let q of[-.178,.175]){let ot=.891+j*.068,ht=.266+.012*j;z(0,ot,q,ht,.049,.044,j%2?Zi:Bn);for(let It of[-1,1])z(It*ht*.34,ot,q+Math.sign(q)*.027,.023,.024,.016,Se)}for(let j of[-1,1])B(j*.192,1.25,-.004,.113,.139,.151,Bn),B(j*.216,1.254,.064,.088,.072,.089,Zi),B(j*.202,1.025,.06,.094,.212,.086,ei,St,0,j*.26),B(j*.109,.848,.178,.043,.066,.059,Js);z(0,.871,.035,.347,.091,.315,Bn),z(0,.876,.199,.092,.057,.032,Se),B(0,1.357,.004,.064,.074,.061,ui),B(0,1.515,.03,.106,.133,.105,Js),B(0,1.48,.112,.032,.049,.036,ui);for(let j of[-1,1])B(j*.107,1.512,.031,.023,.037,.026,ui),z(j*.041,1.537,.126,.026,.008,.013,_s);return B(0,1.616,.023,.116,.112,.114,_s),B(0,1.658,.025,.129,.125,.125,Bn,vs),z(0,1.611,.042,.26,.034,.251,Q),B(0,1.733,.024,.047,.065,.044,Bn),z(0,1.65,.145,.041,.046,.017,Se),[w,C]}function I(h,y){if(Ji.has(y.id))return;Ji.add(y.id);let w=new Ln,C=[],U=[],z=[];w.position.set(y.x,0,y.z),w.rotation.y=h[2];let B=(j,q,ot,ht,It,Lt,Ft,he)=>{let _e=new xn;_e.position.set(q,ot,ht),_e.scale.set(It,Lt,Ft),j.add(_e);let me=ge.gates.some(Yn=>Yn.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",gn=he.id+"|"+me,rn=bi.get(gn);rn||(rn={mat:he,parts:[],mesh:null},bi.set(gn,rn));let qn={node:_e,batch:rn,i:rn.parts.length};rn.parts.push(qn),z.push(qn)};for(let j of[-1,1]){let q=new Ln;q.position.x=j*1.28,w.add(q),C.push({pivot:q,side:j});let ot=-j*.64;B(q,ot,1.657,0,1.267,2.994,.119,S),y.portal&&j===1&&B(q,-1.279,1.657,0,.061,2.994,.142,L);for(let ht of[-1,1]){let It=ht*.068;B(q,ot,1,It,1.046,1.015,.026,L),B(q,ot,2.43,It,1.046,1.007,.026,L);for(let Lt of[1.5,1.69,2.92])B(q,ot,Lt,It,1.206,.047,.081,R);for(let Lt of[-1,1])B(q,ot+Lt*.503,2.43,It,.031,1.02,.051,pe),B(q,ot+Lt*.491,1,It,.025,.99,.047,T);for(let Lt of[-.31,0,.31])B(q,ot+Lt,2.43,It,.031,.896,.051,R);B(q,-j*1.03,1.387,It,.126,.163,.052,Se),B(q,-j*1.036,1.347,ht*.107,.059,.071,.047,Q)}}if(y.guardSide)for(let j of y.pair?[-1,1]:[1])U.push($i([...h,y.guardSide],j));w.updateMatrixWorld(!0),Ye.push({gate:y,group:w,parts:z,angle:h[2],hinges:C,guards:U,open:0,waiting:!1,swing:1,access:"unbuilt"})}function N(){for(let h of bi.values()){let y=new ro(st,h.mat,h.parts.length);for(let w of h.parts)y.setMatrixAt(w.i,w.node.matrixWorld);y.receiveShadow=e,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,h.mesh=y,n.add(y)}}function H(h){for(let{pivot:y,side:w}of h.hinges)y.rotation.y=w*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:y,batch:w,i:C}of h.parts)w.mesh.setMatrixAt(C,y.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0}function _(h,y){return Ys.gates.find(w=>Math.hypot(h-w.x,y-w.z)<.15)||ge.gates.find(w=>Math.hypot(h-w.x,y-w.z)<.1)||ge.thresholds.filter(w=>Math.hypot(h-w.x,y-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function P(h,y,w,C=!1){for(let U of Ye){if(!U.open&&!U.waiting&&Math.abs(U.gate.x-h)>4.4&&U.access!=="portal"||!U.open&&!U.waiting&&Math.abs(U.gate.z-y)>4.4&&U.access!=="portal")continue;let z=Yh(h,y,U.gate,U.waiting),B=U.access==="open"&&(z.near||!z.clear&&U.open>.55);if(B&&!U.waiting&&U.open<.02){let q=(h-U.gate.x)*Math.sin(U.angle)+(y-U.gate.z)*Math.cos(U.angle);U.swing=U.gate.id==="cabinet"||q<=0?1:-1}U.waiting=B;let j=q0(U.open,B,w,Jh||C);U.open!==j&&(U.open=j,H(U))}}function F(h,y){return Ye.every(w=>{let C=w.gate;if(Math.abs(C.x-h)>3.2||Math.abs(C.z-y)>3.2)return!0;let U=Yh(h,y,C);return(C.id==="cross"||C.id==="screen")&&Math.abs(U.along)<.19&&Math.abs(U.cross)>1.23&&Math.abs(U.cross)<Ys.w+.06?!1:(w.access==="open"&&w.open>=.78||U.clear)&&w.guards.every(([B,j])=>Math.hypot(h-B,y-j)>.27)})}Yi([0,9.3,0]),Yi([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])oe(-.1,h,h+8);oe(4.3,-12.95,6),oe(8.35,-12.95,7);let W=M("#625e57",o,.86),O=M("#536a69",o,.86);function nt(h,y,w,C,U,z=!1){if(C<.33||U<.44)return;let B=(q,ot,ht,It,Lt,Ft,he=0)=>Z(h+(z?ot:q),w+he,y+(z?q:ot),z?Lt:It,ht,z?It:Lt,Ft);B(0,0,.048,U*.64,C,W);for(let q of[-1,1])B(q*U*.33,0,.071,.085,C,O,-.014),B(q*U*.371,0,.094,.035,C,pe,-.022);let j=Math.max(1,Math.floor(C/2.8));for(let q=0;q<j;q++){let ot=(q+.5)*C/j-C*.5;B(0,ot,.088,U*.71,.175,R,-.017),B(0,ot,.096,U*.59,.047,O,-.021)}}Z(0,4.56,-2.66,4.7,.26,24.8,R),Z(6.26,4.56,-12.95,8.1,.26,4.6,R),nt(0,-2.57,4.404,23.72,4.4),nt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let y=9.18-.714*h;Z(0,4.35,y,4.66,.136,.105,h%4===0?b:T),h%4===0&&Z(0,4.22,y,4.68,.07,.25,R)}for(let h=0;h<12;h++){let y=2.24+h*.707;Z(y,4.35,-12.95,.1,.133,4.64,h%4===0?b:T),h%4===0&&Z(y,4.24,-12.95,.19,.09,4.56,R)}let it=M("#737d81",a);p("stone.webp",[it],{bump:.012,repeatX:8,repeatY:8}),Z(6.8,-.52,3.6,8.9,.61,20.5,it),Z(6.77,-.534,-8.7,8.91,.54,4.35,it);let et=M("#aeaa9b",a,.61),at=M("#686c6c",a,.8),mt=document.createElement("canvas");mt.width=256,mt.height=128;let Mt=mt.getContext("2d"),gt=Mt.createLinearGradient(0,0,256,128);gt.addColorStop(0,"#1c3032"),gt.addColorStop(.52,"#304448"),gt.addColorStop(1,"#243c40"),Mt.fillStyle=gt,Mt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let y=s(h+4)*256,w=s(h+25)*128,C=6+s(h+378)*26;Mt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",Mt.lineWidth=.25+s(h+51)*.65,Mt.beginPath(),Mt.moveTo(y,w),Mt.quadraticCurveTo(y+C*.6,w+1.6,y+C,w-.47),Mt.stroke()}let bt=new Gn(mt);bt.colorSpace=Ge,bt.wrapS=bt.wrapT=mi,bt.repeat.set(2.2,1.8);let dt=(h,y,w,C)=>Z((h.x0+h.x1)*.5,y,(h.z0+h.z1)*.5,h.x1-h.x0,w,h.z1-h.z0,C),wt=hn.bounds,Et=hn.pool,kt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...kt,x1:Et.x0},{...kt,x0:Et.x1},{x0:Et.x0,x1:Et.x1,z0:kt.z0,z1:Et.z0},{x0:Et.x0,x1:Et.x1,z0:Et.z1,z1:kt.z1}])dt(h,-.34,.34,it);Kt.push(wt),lt.push(Et,...hn.lawns);for(let h of hn.lawns)dt(h,-.045,.106,ve);let Ut=i1(n,Et,bt,{lit:e}),ee=M("#c0b9ab",a,.77),ie=M("#928773",a,.83),je=M("#a1865f",a,.71,.13),Ze=M("#8b7c65",a,.89),Ne=new Vn(.093,.099,1,16),ke=new Hi(1,8,6);function Pe(h,y,w,C){yt(h,y,w,.99,.029,.99,Ze,0,Ne,Math.PI/2),yt(h,y,w+C*.021,.027,.03,.023,je,0,St);for(let U=0;U<5;U++){let z=U*Math.PI*2/5;yt(h+Math.cos(z)*.045,y+Math.sin(z)*.045,w+C*.022,.028,.015,.016,je,0,ke,0,z)}}let pn=new Vn(.071,.109,1,6),sn=new Vn(.087,.054,1,8);function Je(h,y,w,C,{bridge:U=!1,height:z=.43,finish:B=()=>0}={}){let j=w-h,q=C-y,ot=Math.hypot(j,q);if(ot<.075)return;let ht=-Math.atan2(q,j),It=j/ot,Lt=q/ot,Ft=U?.5:.65,he=Math.max(1,Math.round(ot/Ft)),_e=ot/he,me=(z-.119)/.311,gn=rn=>.119+(rn-.119)*me;for(let rn=0;rn<he;rn++){let qn=(rn+.5)*_e,Yn=h+qn*It,Ai=y+qn*Lt,yu=B(Yn,Ai),Mu=U?Math.atan2(B(Yn+.015,Ai)-B(Yn-.015,Ai),.03):0;yt(Yn,yu+z,Ai,_e+(U?.012:.003),.101,.129,ee,ht,st,0,Mu),yt(Yn,yu+z-.067,Ai,_e-.009,.035,.109,ie,ht,st,0,Mu),yt(Yn,yu+.119,Ai,_e-.011,.059,.139,et,ht,st,0,Mu);for(let D1 of[-1,1]){let Hd=qn+D1*_e*.24,wc=h+Hd*It,Ec=y+Hd*Lt,Su=B(wc,Ec);yt(wc,Su+gn(.204),Ec,.98,.131*me,.98,ee,ht,pn),yt(wc,Su+gn(.284),Ec,1,.088*me,1,ie,ht,sn),Z(wc,Su+gn(.352),Ec,.111,.075*me,.111,et,ht)}}for(let rn of[0,ot]){let qn=h+rn*It,Yn=y+rn*Lt,Ai=B(qn,Yn);Z(qn,Ai+.096,Yn,.24,.14,.24,et,ht),Z(qn,Ai+z*.56,Yn,.183,z*.76,.183,ee,ht),Z(qn,Ai+z+.032,Yn,.235,.079,.235,ie,ht),yt(qn,Ai+z+.113,Yn,.106,.074,.106,ee,ht,St)}}let Ie=hn.bridges[0],wi=(Ie.z0+Ie.z1)/2,Ki=Ie.z1-Ie.z0;for(let h of[Et.x0,Et.x1]){let y=(Et.z0+Et.z1)/2,w=Et.z1-Et.z0,C=h===Et.x0?.062:-.062;Z(h,-.258,y,.29,.61,w+.13,at),Z(h,.056,y,.291,.113,w+.18,et),Z(h,.118,y,.326,.047,w+.18,ie);for(let[U,z]of[[Et.z0+.2,Ie.z0-.43],[Ie.z1+.39,-10.51],[-9.21,Et.z1-.21]])Je(h+C,U,h+C,z)}for(let h of[Et.z0,Et.z1]){let y=(Et.x0+Et.x1)*.5,w=Et.x1-Et.x0,C=h===Et.z0?.073:-.073;Z(y,-.258,h,w,.6,.24,at),Z(y,.057,h,w-.19,.112,.29,et),Z(y,.116,h,w-.23,.047,.31,ie),Je(Et.x0+.24,h+C,Et.x1-.24,h+C)}zt(Ie,Xs);let md=21,nc=(Ie.x1-Ie.x0)/md;for(let h=0;h<md;h++){let y=Ie.x0+(h+.5)*nc,w=Xs(y,wi),C=Math.atan2(Xs(y+.01,wi)-Xs(y-.01,wi),.02);yt(y,w-.209,wi,nc+.022,.362,Ki+.3,at,0,st,0,C);for(let U of[Ie.z0-.155,Ie.z1+.155])yt(y,w-.062,U,nc-.013,.173,.129,h%4?et:ee,0,st,0,C),yt(y,w+.028,U,nc+.004,.044,.159,ie,0,st,0,C),h%3===1&&Pe(y,w-.033,U+(U>wi?.071:-.071),U>wi?1:-1)}for(let h of[Ie.z0-.106,Ie.z1+.106]){let y=C=>Xs(C,wi),w=[Ie.x0+.05,Ie.x0+1.5,(Ie.x0+Ie.x1)*.5,Ie.x1-1.5,Ie.x1-.05];Je(w[0],h,w.at(-1),h,{bridge:!0,height:.69,finish:y});for(let C of w.slice(1,-1)){let U=y(C);Z(C,U+.379,h,.162,.757,.206,ee),Z(C,U+.749,h,.224,.098,.253,ie),yt(C,U+.831,h,.122,.109,.122,ee,0,St)}}function Wn(h,y,w,C){Z(h,-.05,y,w+.6,.42,C+.75,tt),Z(h,1.53,y,w,2.7,C,xt);let U=y+C/2+.065;for(let B=-Math.floor(w/2);B<=Math.floor(w/2);B+=2)Z(h+B,1.43,U,.15,2.63,.18,S),Gt([h+B+.82,U,Math.PI],1.28,1.71,.76,!0);let z=Math.atan2(1.06,C/2);for(let B of[-1,1])yt(h,3.34,y+B*C*.26,w+.85,.16,Math.hypot(C/2,1.06)+.65,V,0,st,B*z),Z(h,2.83,y+B*(C/2+.35),w+.94,.16,.17,E);Z(h,3.91,y,w+.46,.17,.15,E)}let ic=document.createElement("canvas");ic.width=512,ic.height=128;let fi=ic.getContext("2d");fi.fillStyle="#938e80",fi.fillRect(0,0,512,128),fi.globalAlpha=.38,fi.drawImage(a.image,0,0,512,128),fi.globalAlpha=1;for(let h=0;h<2;h++){let y=h*64,w=h*64;for(let C=-1;C<4;C++){let U=C*128+w;fi.fillStyle=C%3?"#615b5015":"#e0d7b921",fi.fillRect(U,y,128,64),fi.fillStyle="#504b413e",fi.fillRect(U,y,128,2),fi.fillRect(U,y,2,64),fi.fillStyle="#d5cec01f",fi.fillRect(U+2,y,1,64)}}let Io=new Gn(ic);Io.colorSpace=Ge,Io.wrapS=Io.wrapT=mi,Io.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());let r1=M("#ada99e",Io,.94,0,{side:cn}),sc=[],gd=[],xd=[];function o1(h,y,w,C){for(let U of[-1,1]){let z=U*.218,B=.035,j=.375,q=w*.5,ot=sc.length/3,ht=C?h-q:y-q,It=ht+w;C?sc.push(ht,B,y+z,It,B,y+z,ht,j,y+z,It,j,y+z):sc.push(h+z,B,ht,h+z,B,It,h+z,j,ht,h+z,j,It),gd.push(ht/2.86,0,It/2.86,0,ht/2.86,1,It/2.86,1),xd.push(ot,ot+1,ot+2,ot+2,ot+1,ot+3)}}function a1(){let h=new Xe;h.setIndex(xd),h.setAttribute("position",new fe(sc,3)),h.setAttribute("uv",new fe(gd,2)),h.computeVertexNormals();let y=new Ae(h,r1);y.receiveShadow=e,n.add(y)}function _d(h,y,w,C){if(w<.08)return;let U=(B,j,q,ot,ht,It)=>Z(h+(C?B:0),j,y+(C?0:B),C?q:ht,ot,C?ht:q,It);U(0,.202,w,.4,.408,tt),o1(h,y,w,C),U(0,.415,w,.087,.445,et),U(0,2.38,w,.051,.365,L),U(0,2.528,w+.035,.073,.485,T);for(let B of[-1,1])Z(h+(C?0:B*.255),2.581,y+(C?B*.255:0),C?w+.04:.14,.07,C?.14:w+.04,E);let z=Math.floor(w/3.25);for(let B=1;B<=z;B++)U((B/(z+1)-.5)*w,.21,.115,.38,.451,et)}function Ve(h,y,w){let C=(y+w)/2,U=w-y;Z(h,1.18,C,.29,2.52,U,xt),_d(h,C,U,!1),Z(h,2.52,C,.53,.17,U+.12,V),Z(h-.13,2.43,C,.17,.061,U+.1,E)}function Fe(h,y,w){let C=(y+w)/2,U=w-y;Z(C,1.18,h,U,2.52,.29,xt),_d(C,h,U,!0),Z(C,2.52,h,U+.12,.17,.53,V),Z(C,2.42,h+.13,U+.1,.058,.17,E)}let Po=hn.exits.east,zr=hn.exits.south,Lo=hn.exits.north;Ve(wt.x1+.3,wt.z0,Po.z-1.42),Ve(wt.x1+.3,Po.z+1.42,wt.z1),Fe(wt.z1-.24,wt.x0,zr.x-1.42),Fe(wt.z1-.24,zr.x+1.42,wt.x1+.34),Fe(wt.z0-.23,wt.x0,Lo.x-1.42),Fe(wt.z0-.23,Lo.x+1.42,wt.x1+.34),Ve(wt.x0+.225,wt.z0,-14.91),Ve(wt.x0+.225,-10.97,wt.z1);function on(h,y,w,C=!1,U={}){let z=[h,y,w];Yi(z,{outer:!0,open:C,...U});let B=Math.cos(w),j=-Math.sin(w);for(let q of[-1,1])pt(h+q*1.76*B,y+q*1.76*j,4.03);for(let q=-2;q<=2;q++){let ot=q*.22;ut(z,0,4.512-Math.abs(q)*.123,ot,4.31+Math.abs(q)*.14,.122,.277,V)}ut(z,0,4.67,0,4.48,.082,.15,E),ut(z,0,4.09,0,4.1,.15,.916,b)}on(wt.x1+.26,Po.z,Math.PI/2,!0),on(zr.x,wt.z1-.17,0,zr.open,{id:"yardSouth",label:zr.label}),on(Lo.x,wt.z0-.16,Math.PI,Lo.open,{id:"yardNorth",label:Lo.label});let ji=[wt.x1+.26,Po.z,Math.PI/2],rc=M("#a78350",null,.61,.29),c1=M("#4e382c",o,.69);ut(ji,0,3.98,-.53,2.038,.78,.145,c1),ut(ji,0,3.982,-.61,1.77,.753,.032,Yt);for(let h of[3.59,4.37])ut(ji,0,h,-.608,2.11,.039,.096,rc);for(let h of[-1,1]){let y=h*1.196;ut(ji,y,3.945,-.57,.246,.63,.089,S),ut(ji,y,4.31,-.567,.332,.07,.155,rc),ut(ji,h*1.56,4.22,-.427,.294,.13,.28,b),ut(ji,h*1.56,4.13,-.431,.225,.06,.237,rc),ut(ji,h*1.57,3.65,-.396,.401,.12,.27,L)}for(let h=0;h<12;h++){let y=(h-5.5)*.291;ut(ji,y,4.315,-.654,.093,.083,.05,[b,rc,T][h%3])}let $h=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,y,w]of e?$h:[$h[0],$h[3]]){let C=new Pa("#ffbb78",w,5.6,2);C.position.set(h,1.71,y),n.add(C),Ct(h+.38,.012,y,1.24,l,!1,.73,.11)}let l1=new Ns(1,1),h1=M("#4e5441",a,.99),u1=M("#5c584c",a,.96);for(let h of hn.trees){for(let y=0;y<7;y++){let w=y*2.399+h.variant*.58,C=.14+s(y+h.variant*27)*.11,U=h.x+Math.cos(w)*C,z=h.z+Math.sin(w)*C;yt(U,.038,z,.093+s(y+19)*.043,.071+s(y+10)*.055,.084,y%3?u1:h1,w,l1,.16,.22)}Ct(h.x,.019,h.z,2.14,l,!1,.67,.34)}let f1=t0({block:yt,surface:M,stone:a,wood:o}),oc=[],vd=[],d1=Wd(ge.galleries);function yd(h,y,w=0){return w<3&&(d1(h,y,.22)||Xd(oc,h,y))?!1:(f1(h,y,w),!0)}function ys(h,y){vd.push([h,y])}for(let[h,y]of hn.posts)ys(h,y);let kn=bn.bounds,Kh=kn.x1+.19,jh=kn.z0-.18,Qh=kn.z1+.18;function Rn(h,y,w,C,U=!1){let z=y===C,B=z?w-h:C-y,j=(h+w)*.5,q=(y+C)*.5;Z(j,1.9,q,z?B:.185,3.8,z?.185:B,xt),Z(j,.49,q,z?B:.214,.78,z?.214:B,R),Z(j,.91,q,z?B:.227,.084,z?.227:B,L);let ot=Math.max(1,Math.floor(B/1.13));if(B>.39)for(let ht=0;ht<ot;ht++)for(let It of[-.118,.118]){let Lt=((ht+.5)/ot-.5)*B,Ft=B/ot-.091;Z(j+(z?Lt:It),.47,q+(z?It:Lt),z?Ft:.043,.47,z?.043:Ft,L),Z(j+(z?Lt:It*1.22),.47,q+(z?It*1.22:Lt),z?Ft-.068:.018,.36,z?.018:Ft-.068,R)}for(let ht of[3.51,3.65,3.87])Z(j,ht,q,z?B:.22,.075,z?.22:B,ht===3.65?we:L);if(!U)for(let[ht,It]of[[.23,1],[.77,-1]]){let Lt=z?h+B*ht:h,Ft=z?y:y+B*ht,he=Math.min(1.05,B*.36);Z(Lt,2.035,Ft,z?he:.226,1.35,z?.226:he,R);let _e=z?[Lt,Ft+.173,Math.PI]:[Lt+.173,Ft,-Math.PI/2],me=z?[Lt,Ft-.173,0]:[Lt-.173,Ft,Math.PI/2];Gt(_e,he-.11,1.29,1.39,!0),Gt(me,he-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Rn(...h);function $s(h,y,w,C){y>3&&oc.push(...h);let U=j=>Array.from(new Set(h.flatMap(q=>[q[j+"0"],q[j+"1"]]))).sort((q,ot)=>q-ot),z=U("x"),B=U("z");for(let j=1;j<z.length;j++)for(let q=1;q<B.length;q++){let[ot,ht,It,Lt]=[z[j-1],z[j],B[q-1],B[q]],Ft=(ot+ht)*.5,he=(It+Lt)*.5;h.some(_e=>Ke(_e,Ft,he))&&dt({x0:ot,x1:ht,z0:It,z1:Lt},y,w,C)}}let Md=bn.approach.slice(0,4);Kt.push(...bn.approach),$s(Md,4.14,.28,R),nt(37.22,-12.95,4.017,4.77,2.45,!0),nt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let y=0;y<8;y++){let w=34.55+(h+.5)*1.01,C=-19.12+(y+.5)*1;if(!Md.some(z=>Ke(z,w,C)))continue;Z(w,4,C,1.02,.105,.17,(y+h)%4===0?S:T)}for(let[h,y,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])oe(h,y,w);Kt.push(kn),lt.push(...bn.lawns);for(let h of bn.lawns)dt(h,-.045,.106,ve);Ve(kn.x0-.16,kn.z0,-18.8),Ve(kn.x0-.16,-16.08,kn.z1),on(kn.x0-.13,bn.entries.toCourt.z,Math.PI/2,!0);let zo=bn.exits.east,Do=bn.exits.north,Uo=bn.exits.south;Ve(Kh,kn.z0,zo.z-1.42),Ve(Kh,zo.z+1.42,kn.z1),Fe(jh,kn.x0,Do.x-1.42),Fe(jh,Do.x+1.42,kn.x1+.19),Fe(Qh,kn.x0,Uo.x-1.42),Fe(Qh,Uo.x+1.42,kn.x1+.19),on(Kh,zo.z,Math.PI/2,zo.open),on(Do.x,jh,Math.PI,Do.open,{id:"residenceNorth",label:Do.label}),on(Uo.x,Qh,0,Uo.open,{id:"residenceSouth",label:Uo.label}),Wn(47.22,-28.54,8.63,3.71),Wn(60.35,-4.75,6.65,3.66);for(let[h,y]of bn.posts)ys(h,y);let ni=yn.bounds,Dr=yn.northGate,No=yn.eastGate,tu=ni.z0-.18,eu=ni.z1+.18,nu=ni.x1+.18,iu=ni.x0-.15,Fo=54.34,Sd=52.92,bd=55.76;Kt.push(...yn.approach),$s(yn.approach,4.18,.24,R),nt(Fo,-28.05,4.061,5.27,2.67);for(let h of[Sd,bd])Rn(h,-31,h,-24.83);for(let h=0;h<6;h++){let y=-30.61+h*1.03;Z(Fo,4.03,y,2.91,.132,.179,h%2?T:b)}oe(Fo,-28.16,18),Kt.push(ni),lt.push(...yn.lawns);for(let h of yn.lawns)dt(h,-.045,.106,ve);Fe(eu,ni.x0,Sd),Fe(eu,bd,ni.x1),on(Fo,eu,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Fe(tu,ni.x0,Dr.x-1.42),Fe(tu,Dr.x+1.42,ni.x1),Ve(nu,ni.z0,No.z-1.42),Ve(nu,No.z+1.42,ni.z1),on(Dr.x,tu,Math.PI,Dr.open,{id:"northCourtNorth",label:Dr.label}),on(nu,No.z,Math.PI/2,No.open,{id:"northCourtEast",label:No.label});let Oo=yn.westGate;Ve(iu,ni.z0,Oo.z-1.42),Ve(iu,Oo.z+1.42,ni.z1),on(iu,Oo.z,-Math.PI/2,Oo.open,{id:"northCourtWest",label:Oo.label});for(let h=0;h<yn.arcade.length;h++){let y=yn.arcade[h];if(pt(46.1,y,3.81),pt(47.24,y,3.81),yn.arcade[h+1]-y<2.1){let w=y+.98;dn(46.14,w,1.96),Z(46.64,4.35,w,1.73,.27,2,R),Z(46.64,4.52,w,2.06,.17,2.05,V)}}Wn(47.47,-47.33,8.95,3.92),Wn(60.49,-48.16,8.48,3.89);for(let[h,y]of yn.posts)ys(h,y);let We=nn.bounds,un=nn.pond,Ur=nn.northGate,Ks=nn.eastGate,ac=nn.entry.x,wd=52.88,Ed=55.8;Kt.push(...nn.approach),$s(nn.approach,4.23,.23,R),nt(ac,-48.46,4.114,6.37,2.63);for(let h of[wd,Ed])Rn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let y=-50.94+h*1.03;Z(ac,4.07,y,2.87,.135,.178,h%3?T:b)}oe(ac,-48.23,21),Fe(We.z1+.15,We.x0,wd),Fe(We.z1+.15,Ed,We.x1),on(ac,We.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Fe(We.z0-.18,We.x0,Ur.x-1.42),Fe(We.z0-.18,Ur.x+1.42,We.x1+.19),Ve(We.x1+.18,We.z0,Ks.z-1.42),Ve(We.x1+.18,Ks.z+1.42,We.z1),Ve(We.x0-.16,We.z0,We.z1),on(Ur.x,We.z0-.18,Math.PI,Ur.open,{id:"gardenNorth",label:Ur.label}),on(We.x1+.18,Ks.z,Math.PI/2,Ks.open,{id:"gardenEast",label:Ks.label});let js=new co;js.moveTo(We.x0,-We.z0),js.lineTo(We.x1,-We.z0),js.lineTo(We.x1,-We.z1),js.lineTo(We.x0,-We.z1),js.closePath();let Td=new hr;Td.absellipse(un.x,-un.z,un.rx+.08,un.rz+.08,0,Math.PI*2,!0),js.holes.push(Td);let Ad=new Ta(js,42),cc=Ad.attributes.uv;for(let h=0;h<cc.count;h++)cc.setXY(h,cc.getX(h)*.12,cc.getY(h)*.12);let lc=new Ae(Ad,ve);lc.rotation.x=-Math.PI*.5,lc.position.y=.008,lc.receiveShadow=e,n.add(lc);let p1=Zh(n,{x:un.x,z:un.z,rx:un.rx+.045,rz:un.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},bt,{lit:e}),m1=new Ns(1,1);for(let[h,y,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let C=un.x+Math.cos(h)*(un.rx-.22),U=un.z+Math.sin(h)*(un.rz-.27);yt(C,w*.27-.077,U,y,w*.68,y*.81,h>2&&h<3?tt:et,h,m1,.12,.34)}for(let h=0;h<56;h++){let y=h/56*Math.PI*2,w=(h+1)/56*Math.PI*2,C=un.x+Math.cos(y)*(un.rx+.105),U=un.x+Math.cos(w)*(un.rx+.105),z=un.z+Math.sin(y)*(un.rz+.105),B=un.z+Math.sin(w)*(un.rz+.105),j=Math.hypot(U-C,B-z),q=-Math.atan2(B-z,U-C),ot=(C+U)*.5,ht=(z+B)*.5;Z(ot,-.163,ht,j+.02,.25,.174,tt,q),Z(ot,-.029,ht,j+.009,.132,.197,h%5===0?tt:et,q),Z(ot,.043,ht,j+.004,.031,.15,ee,q)}let g1=M("#c0bcab",Rt,.94,0,{side:cn});function Cd(h){for(let y of h.paths){let w=[],C=[],U=[];for(let j=0;j<y.length;j++){let[q,ot]=y[j],[ht,It]=y[Math.max(0,j-1)],[Lt,Ft]=y[Math.min(y.length-1,j+1)],he=Math.hypot(Lt-ht,Ft-It),_e=h.pathHalfWidth;for(let me of[-1,1]){let gn=q+(Ft-It)/he*_e*me,rn=ot-(Lt-ht)/he*_e*me;w.push(gn,.026,rn),C.push(gn/4.24,-rn/4.24)}if(j>0){let me=j*2;U.push(me-2,me-1,me,me,me-1,me+1)}}let z=new Xe;z.setIndex(U),z.setAttribute("position",new fe(w,3)),z.setAttribute("uv",new fe(C,2)),z.computeVertexNormals();let B=new Ae(z,g1);B.receiveShadow=e,n.add(B)}}Cd(nn);let su=nn.pavilion,ru=su.x,ou=su.z,Ms=(h,y,w,C,U)=>{let z=new Ae(new Vn(y,w,C,6),U);z.rotation.y=Math.PI/6,z.position.set(ru,h,ou),z.castShadow=e,z.receiveShadow=e,n.add(z)};Ms(-.04,2.38,2.41,.1,et),Ms(.01,2.35,2.39,.06,tt);for(let[h,y]of su.columns)pt(h,y);Ms(4.24,2.61,2.62,.16,we),Ms(4.38,2.86,2.89,.12,E),Ms(4.55,2.98,3.12,.213,V),Ms(4.89,2.35,2.98,.49,V),Ms(5.34,1.08,2.36,.41,V),Ms(5.62,.4,1.08,.22,E),$(ru,5.88,ou,.115,.39,X),oe(ru,ou,26);for(let[h,y]of nn.lamps)ys(h,y);let hc=new Ns(1,1);for(let[h,y]of nn.rocks.entries())yt(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,h%2?tt:et,h*.86,hc,.19,.28);Wn(48.05,-75.25,8.8,4),Wn(60.16,-75.14,8.9,3.85);let En=Qn.bounds,x1=Qn.approach,Ue=Qn.water,di=Qn.bridge,Nr=En.x0-.16,Qs=En.x1+.18,Bo=Ks.z;Kt.push(x1);for(let h of[Bo-1.41,Bo+1.41])Fe(h,Ks.x,Nr);Ve(Nr,En.z0,Bo-1.42),Ve(Nr,Bo+1.42,En.z1),on(Nr,Bo,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Fe(En.z0-.16,Nr,Qs),Fe(En.z1+.16,Nr,Qs);let Ei=Qn.eastGate;Ve(Qs,En.z0,Ei.z-1.42),Ve(Qs,Ei.z+1.42,En.z1);let uc=(h,y,w,C)=>Z((h+y)/2,-.019,(w+C)/2,y-h,.052,C-w,ve);uc(En.x0,Ue.x0,En.z0,En.z1),uc(Ue.x1,En.x1,En.z0,En.z1),uc(Ue.x0,Ue.x1,En.z0,Ue.z0),uc(Ue.x0,Ue.x1,Ue.z1,En.z1);let _1=Zh(n,{x:(Ue.x0+Ue.x1)*.5,z:(Ue.z0+Ue.z1)*.5,rx:(Ue.x1-Ue.x0)*.5,rz:(Ue.z1-Ue.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},bt,{lit:e});for(let h of[Ue.x0,Ue.x1])for(let[y,w]of[[Ue.z0,di.z0],[di.z1,Ue.z1]]){let C=Math.ceil((w-y)/.76),U=(w-y)/C,z=h===Ue.x0?1:-1;for(let j=0;j<C;j++){let q=y+(j+.5)*U;Z(h,-.137,q,.22,.21,U+.005,tt),Z(h+z*.025,-.03,q,.215,.164,U-.013,j%4?et:tt),Z(h+z*.025,.06,q,.235,.034,U-.006,ee)}let B=h+z*.09;Je(B,y+.23,B,y+Math.min(1.63,(w-y)*.41),{height:.38}),Je(B,w-Math.min(1.74,(w-y)*.42),B,w-.24,{height:.38})}for(let h of[Ue.z0,Ue.z1]){let y=(Ue.x0+Ue.x1)*.5;Z(y,-.048,h,Ue.x1-Ue.x0,.22,.22,et),Z(y,.064,h,Ue.x1-Ue.x0+.1,.035,.23,ee),Je(Ue.x0+.13,h,Ue.x1-.13,h,{height:.38})}Cd(Qn),zt(di,Cr);let fc=(di.z0+di.z1)/2,v1=di.z1-di.z0,au=18,cu=(di.x1-di.x0)/au;for(let h=0;h<au;h++){let y=di.x0+(h+.5)*cu,w=Cr(y,fc),C=Math.atan2(Cr(y+.01,fc)-Cr(y-.01,fc),.02);Z(y,w-.18,fc,cu+.016,.31,v1+.21,tt,0,st,0,C);for(let U of[di.z0-.077,di.z1+.077])Z(y,w+.27,U,cu+.012,.113,.126,et,0,st,0,C),(h%4===0||h===au-1)&&Z(y,w+.143,U,.123,.36,.15,tt)}for(let[h,y]of Qn.lamps)ys(h,y);for(let[h,y]of Qn.rocks.entries())yt(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,h%2?tt:et,h*.86,hc,.19,.28);let Xn=Rr,se=Xn.frame;on(Qs,Ei.z,Math.PI/2,Ei.open,{id:"eastGardenEast",label:Ei.label}),Kt.push(...Xn.arms);let y1=[{x0:Ei.x-.14,x1:se.west+.02,z0:se.neckNorth-.18,z1:se.neckSouth+.2},{x0:se.west-.18,x1:se.east+.2,z0:se.north-.14,z1:se.south+.17}];$s(y1,4.52,.23,R),Rn(Ei.x,se.neckNorth,se.west,se.neckNorth),Rn(Ei.x,se.neckSouth,se.west,se.neckSouth),Fe(se.south,se.west,se.east),Ve(se.east,se.north,se.south);let dc=se.south-se.north,pc=(se.north+se.south)/2;Z(se.east,3.54,pc,.265,1.96,dc,xt),Z(se.east-.155,3.94,pc,.128,.21,dc,R),Z(se.east-.18,3.86,pc,.07,.042,dc,pe),Z(se.east-.16,2.77,pc,.08,.102,dc,L);for(let h=0;h<Xn.bays.length;h++){let y=Xn.bays[h];pt(se.west,y),h&&dn(se.west,(y+Xn.bays[h-1])/2,y-Xn.bays[h-1]);let w=[se.east-.14,y,Math.PI/2];ut(w,0,1.52,.143,1.72,1.79,.154,R),Gt(w,1.58,1.27,1.03,!0)}let mc=se.west+.03,M1=[[se.north,se.neckNorth],[se.neckSouth,se.south]];for(let[h,y]of M1){if(y-h<.25)continue;let w=(h+y)*.5,C=y-h;Z(mc,.143,w,.38,.28,C,tt),Z(mc,.8,w,.225,.129,C,L),Z(mc,.34,w,.19,.09,C,R);let U=Math.floor(C/.47);for(let z=0;z<U;z++)Z(mc,.57,h+(z+.5)*C/U,.1,.46,.104,z%5===0?S:L)}for(let h=0;h<15;h++){let y=se.north+.54+h*1.22;Z(se.center,4.21,y,3.54,.15,.143,h%3?T:b)}for(let[h,y]of Xn.lanterns.entries())oe(se.center,y,31+h);oe(91.37,Ei.z,30);let lu=se.south-se.north+.52,gc=(se.north+se.south)/2;for(let h of[-1,1]){let y=se.center+h*1.03;yt(y,4.91,gc,2.24,.19,lu,V,0,st,0,-h*.345),Z(se.center+h*2.087,4.57,gc,.108,.13,lu+.07,E),Z(91.91,4.64,Ei.z+h*1.72,4.95,.15,.16,V)}Z(se.center,5.25,gc,.198,.16,lu+.2,E),nt(se.center,gc,4.343,se.south-se.north-.49,se.east-se.west-.19),Fe(se.north,se.west-.05,Xn.end.x-1.42),Fe(se.north,Xn.end.x+1.42,se.east+.05),on(Xn.end.x,Xn.end.z,Math.PI,Xn.end.open,{id:"sideGalleryNorth",label:Xn.end.label}),Z(92.1,-.07,-74.7,5.32,.14,14.95,ve),Ve(Qs,se.north,En.z0-.16),Fe(se.north,Qs,se.west-.04),Wn(106.6,-86.86,7.4,4.1);function xc(h,y,{room:w=!1,id:C,label:U}={}){for(let[z,B,j,q,ot]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ht=y.filter(Ft=>Ft.side===z).sort((Ft,he)=>Ft.axis-he.axis),It=(Ft,he)=>{if(!(he-Ft<.025))if(w){ot==="z"?Rn(Ft,B,he,B):Rn(B,Ft,B,he);let _e=ot==="z",me=(Ft+he)*.5;Z(_e?me:B,3.98,_e?B:me,_e?he-Ft:.204,.4,_e?.204:he-Ft,R),Z(_e?me:B,4.11,_e?B:me,_e?he-Ft:.234,.046,_e?.234:he-Ft,pe)}else ot==="z"?Fe(B,Ft,he):Ve(B,Ft,he)},Lt=j;for(let Ft of ht){It(Lt,Math.max(j,Ft.axis-1.42)),Lt=Ft.axis+1.42;let he=ot==="z"?Ft.axis:B,_e=ot==="z"?B:Ft.axis,me=z==="n"?Math.PI:z==="s"?0:z==="e"?Math.PI/2:-Math.PI/2;Ft.skip||on(he,_e,me,Ft.open,{id:w?C:C&&`${C}:${z}:${Ft.axis}`,label:Ft.label||U,requires:Ft.requires})}It(Lt,q)}}function Rd(h,y=!1){Kt.push(...h.arms),$s(h.arms,4.32,.22,R);let w=[...new Set(h.arms.flatMap(q=>[q.x0,q.x1]))].sort((q,ot)=>q-ot),C=[...new Set(h.arms.flatMap(q=>[q.z0,q.z1]))].sort((q,ot)=>q-ot),U=(q,ot)=>h.arms.some(ht=>q>ht.x0&&q<ht.x1&&ot>ht.z0&&ot<ht.z1),z=(q,ot,ht)=>[0,h.line.length-1].some(It=>{let[Lt,Ft]=h.line[It],[he,_e]=h.line[It?It-1:1];return ht==="z"?he===Lt&&Math.abs(ot-Ft)<.6&&Math.abs(q-Lt)<=h.w:_e===Ft&&Math.abs(q-Lt)<.6&&Math.abs(ot-Ft)<=h.w}),B=(q,ot,ht)=>{if(z((ot+ht)/2,q,"z"))return;let It=Math.ceil((ht-ot)/4.3);for(let Lt=0;Lt<It;Lt++)Rn(ot+(ht-ot)*Lt/It,q,ot+(ht-ot)*(Lt+1)/It,q)},j=(q,ot,ht)=>{if(z(q,(ot+ht)/2,"x"))return;let It=Math.ceil((ht-ot)/4.3);for(let Lt=0;Lt<It;Lt++)Rn(q,ot+(ht-ot)*Lt/It,q,ot+(ht-ot)*(Lt+1)/It)};for(let q of w)for(let ot=1;ot<C.length;ot++){let ht=C[ot-1],It=C[ot],Lt=(ht+It)/2;U(q-.008,Lt)!==U(q+.008,Lt)&&j(q,ht,It)}for(let q of C)for(let ot=1;ot<w.length;ot++){let ht=w[ot-1],It=w[ot],Lt=(ht+It)/2;U(Lt,q-.008)!==U(Lt,q+.008)&&B(q,ht,It)}for(let q=1;q<h.line.length;q++){let[ot,ht]=h.line[q-1],[It,Lt]=h.line[q],Ft=Math.hypot(ot-It,ht-Lt),he=Math.max(1,Math.floor(Ft/1.3));for(let me=0;me<he;me++){let gn=(me+.5)/he,rn=ot+(It-ot)*gn,qn=ht+(Lt-ht)*gn;Z(rn,4.14,qn,ot===It?h.w*2+.12:.17,.14,ot===It?.17:h.w*2+.12,me%3===0?b:T)}y?Ee.segment(ot,ht,It,Lt,h.w-.08,4.08,{blush:!0}):Ft>1.4&&nt((ot+It)/2,(ht+Lt)/2,4.192,Ft-.39,h.w*2-.21,ot!==It);let _e=Math.max(1,Math.floor(Ft/5.6));for(let me=0;me<_e;me++){let gn=(me+.5)/_e;oe(ot+(It-ot)*gn,ht+(Lt-ht)*gn,40+q+me)}}}let Id=M("#53624f",o,.83),Pd=M("#765354",o,.87),S1=M("#aa865f",o,.91);function hu(h){let{x:y,z:w,w:C,d:U,kind:z}=h;if(z==="bookWall"){Z(y,1.05,w,C,1.98,.081,R);for(let B of[-1,0,1])Z(y+B*(C*.5-.056),1.01,w,.114,2,U+.06,L);for(let B of[.21,.59,1,1.43,1.89])if(Z(y,B,w,C,.071,U+.16,L),B<1.6)for(let j=0;j<11;j++){let q=y-C*.435+j*C*.086,ot=.165+j*7%5*.021;Z(q,B+.04+ot*.5,w+U*.13,.16+j%4*.025,ot,U*.7,[re,Y,L,b][(j+Math.round(B*8))%4])}}else if(z==="rack"){Z(y,1.08,w,C,.16,U,R),Z(y,2.01,w,C+.12,.14,U+.1,L);for(let B of[-1,1])Z(y,1.02,w+B*(U-.11)*.5,C,2.03,.12,R);for(let B of[.23,.61,1.05,1.51])Z(y,B,w,C,.072,U,L);for(let B=0;B<8;B++){let j=w-U*.36+B*U*.103;Z(y,.84+B%2*.025,j,C*.68,.32,.115,[re,b,L][B%3]),Z(y,1.27+B%3*.035,j,C*.6,.29,.135,[re,Y,L][B%3])}}else if(z==="chest")Z(y,.33,w,C,.64,U,R),Z(y,.68,w,C+.07,.11,U+.07,L),Z(y,.41,w+U*.52,C*.16,.12,.038,X);else if(z==="bed"){Z(y,.23,w,C,.39,U,R),Z(y,.46,w,C-.19,.2,U-.17,Id),Z(y-.55,.6,w+.03,C*.64,.12,U*.83,Pd);for(let B of[-1,1])for(let j of[-1,1])Z(y+B*(C*.5-.07),1.25,w+j*(U*.5-.07),.13,2.5,.13,L);Z(y,2.49,w,C+.13,.14,U+.13,L),Z(y-C*.46,1.49,w,.08,1.81,U-.02,Qt)}else if(z==="screen"){Z(y,.12,w,C+.2,.19,U+.23,R),Z(y,1.06,w,C,1.65,U,L);for(let B=-1;B<=1;B++)Gt([y+B*C/3,w+U*.55,Math.PI],C/3-.17,1.25,.44,!0)}else{let B=z==="bench"?.46:.76;Z(y,B,w,C+.065,.12,U+.065,L);for(let j of[-1,1])for(let q of[-1,1])Z(y+j*C*.37,B*.48,w+q*U*.34,.13,B*.98,.13,R);z==="table"&&(Z(y+.37,B+.086,w+.04,.73,.041,.33,re),Z(y-.67,B+.095,w-.053,.26,.115,.23,Q))}}function b1(h){let y=h.bounds,w=(y.x0+y.x1)/2,C=(y.z0+y.z1)/2,U=y.x1-y.x0,z=y.z1-y.z0;xc(y,[h.door],{room:!0,id:h.id,label:h.label}),Z(w,4.28,C,U+.66,.28,z+.51,R),Z(w,4.41,C,U+.98,.16,z+.83,b);for(let B of[-1,1]){let j=(z+1.16)*.5;yt(w,4.93,C+B*j*.48,U+1.36,.19,j+.24,V,0,st,B*.26,0),Z(w,4.56,C+B*(j+.08),U+1.44,.14,.12,E)}Z(w,5.29,C,U+1.53,.145,.16,E),nt(w,C,4.123,U-.57,z-.4,!0);for(let B=y.x0+.95;B<y.x1-.4;B+=1.36)Z(B,4.03,C,.145,.15,z+.3,T);for(let B of[w-U*.23,w+U*.23])Cn(B,C,Math.round(B)%31);if(h.style!=="guard"){let B=h.style==="private"||h.style==="reading"?Id:Pd;Z(w,.004,C,U*.53,.032,z*.54,S1),Z(w,.018,C,U*.53-.2,.022,z*.54-.2,B)}for(let B of h.furniture)hu(B)}for(let h of Hh.links)Rd(h);for(let h of Hh.courts){let y=h.bounds;Kt.push(y),lt.push(...h.lawns);for(let w of h.lawns)dt(w,-.045,.106,ve);xc(y,h.gates,{id:h.id});for(let[w,C]of h.lamps)ys(w,C);for(let w of h.rooms)b1(w)}let Le=Ys,uu=M("#564739",a,.91),w1=M("#6d554b",o,.83);function E1(){Kt.push(...Le.arms),$s(Le.arms,4.33,.231,R);let h=[];for(let z of Le.arms)h.push({x0:z.x0-11.1,x1:z.x1+11.1,z0:z.z0-9.4,z1:z.z1+9.4});$s(h,-.188,.164,uu),Fe(-30.63,120.4,232.3),Fe(-10.35,120.4,234),Ve(234,-81.4,-30.6),Ve(255.12,-80.4,-30.4),Ve(120.41,-29.6,-24.8),Fe(-41.12,97.32,114.3),Wn(132.03,-33.95,9.12,4.85),Wn(154.7,-34.86,12.5,5.1),Wn(187.14,-34.7,11.8,5),Wn(218.83,-7.42,12.1,4.9),Wn(260.96,-58.63,9.5,4.9),Wn(228.4,-69.3,10.3,5.5);let y=[...new Set(Le.arms.flatMap(z=>[z.x0,z.x1]))].sort((z,B)=>z-B),w=[...new Set(Le.arms.flatMap(z=>[z.z0,z.z1]))].sort((z,B)=>z-B),C=(z,B)=>Le.arms.some(j=>z>j.x0&&z<j.x1&&B>j.z0&&B<j.z1);function U(z,B,j,q){let ot=B-z,ht=(z+B)*.5;if(ot<.015||!q&&Math.abs(j-Le.line[0][0])<.52&&Math.abs(ht-Le.line[0][1])<=Le.w||q&&Math.abs(j-Le.line.at(-1)[1])<.62&&Math.abs(ht-Le.line.at(-1)[0])<=Le.w)return;Z(q?ht:j,.68,q?j:ht,q?ot:.2,1.37,q?.2:ot,xt),Z(q?ht:j,.158,q?j:ht,q?ot:.3,.3,q?.3:ot,uu),Z(q?ht:j,1.376,q?j:ht,q?ot:.33,.12,q?.33:ot,ee);let It=Math.max(1,Math.ceil(ot/3.62)),Lt=ot/It;for(let Ft=0;Ft<It;Ft++){let he=z+(Ft+.5)*Lt,_e=q?he:j,me=q?j:he;Z(_e,.21,me,.34,.34,.35,et),$(_e,2.07,me,.132,3.54,S),Z(_e,3.96,me,.47,.23,.47,w1),Z(_e,4.103,me,.53,.105,.52,b)}Z(q?ht:j,4.09,q?j:ht,q?ot:.24,.23,q?.24:ot,L),Z(q?ht:j,4.263,q?j:ht,q?ot+.07:.52,.112,q?.52:ot+.07,V)}for(let z of y)for(let B=1;B<w.length;B++){let j=w[B-1],q=w[B],ot=(j+q)*.5;C(z-.008,ot)!==C(z+.008,ot)&&U(j,q,z,!1)}for(let z of w)for(let B=1;B<y.length;B++){let j=y[B-1],q=y[B],ot=(j+q)*.5;C(ot,z-.008)!==C(ot,z+.008)&&U(j,q,z,!0)}for(let z=1;z<Le.line.length;z++){let[B,j]=Le.line[z-1],[q,ot]=Le.line[z],ht=Math.hypot(q-B,ot-j),It=Math.max(1,Math.ceil(ht/2.42));for(let Ft=0;Ft<It;Ft++){let he=(Ft+.5)/It,_e=B+(q-B)*he,me=j+(ot-j)*he;Z(_e,4.16,me,B===q?Le.w*2+.18:.128,.133,B===q?.128:Le.w*2+.18,Ft%3?T:b)}z===Le.line.length-1&&Ee.segment(B,j,q,ot,Le.w-.1,4.09,{blush:!0});let Lt=Math.max(1,Math.round(ht/8.1));for(let Ft=0;Ft<Lt;Ft++){let he=(Ft+.5)/Lt;oe(B+(q-B)*he,j+(ot-j)*he,60+z*7+Ft)}}for(let z of Le.gates.filter(B=>B.id==="cross"||B.id==="screen")){z.axis==="x"?(Ve(z.x,z.z-Le.w,z.z-1.42),Ve(z.x,z.z+1.42,z.z+Le.w)):(Fe(z.z,z.x-Le.w,z.x-1.42),Fe(z.z,z.x+1.42,z.x+Le.w)),on(z.x,z.z,z.axis==="x"?Math.PI/2:Math.PI,!0);let B=[z.x,z.z,z.axis==="x"?Math.PI/2:Math.PI];ut(B,0,3.94,-.49,1.87,.3,.103,R),ut(B,0,3.78,-.56,1.91,.039,.096,pe)}}function T1(){let h=Le.court,y=Le.room,w=Le.gallery,C=Le.threshold;Kt.push(h,w),lt.push(...Le.lawns);for(let ht of Le.lawns)dt(ht,-.045,.106,ve);xc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Le.courtyardEntry,open:!0},{side:"e",axis:Ro.line[0][1],open:!0}]);for(let[ht,It]of Le.posts)ys(ht,It);for(let ht of[w.x0,w.x1])Rn(ht,w.z0,ht,h.z0,!0);let U=(w.x0+w.x1)*.5,z=w.x1-w.x0,B=(y.z0+h.z0)*.5,j=h.z0-y.z0;oc.push({x0:w.x0-.4,x1:w.x1+.4,z0:y.z0-.26,z1:h.z0+.26}),Rn(w.x0,y.z0,w.x1,y.z0,!0),Rn(w.x0,y.z0,w.x0,w.z0,!0),Rn(w.x1,y.z0,w.x1,w.z0,!0);for(let ht of Le.adjacentRooms)Rn(ht.bounds.x1,y.z0,ht.bounds.x1,w.z0,!0);let q=[...Le.adjacentRooms,{id:"shinRoom",x:C,bounds:y}],ot=w.x0;for(let ht of q){Rn(ot,w.z0,ht.x-1.42,w.z0,!0);let It=ht.id==="shinRoom";on(ht.x,w.z0,0,!1,{id:ht.id,label:It?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ot=ht.x+1.42}Rn(ot,w.z0,w.x1,w.z0,!0);for(let ht of[y.z0,w.z0,h.z0])Z(U,3.97,ht,z+.075,.43,.186,R),Z(U,4.105,ht,z+.11,.051,.23,T);Z(U,4.28,B,z+.45,.251,j+.43,R);for(let ht of[-1,1])yt(U,4.86,B+ht*j*.26,z+.8,.154,j*.547+.33,V,0,st,ht*.275,0);Z(U,5.25,B,z+.9,.138,.146,E),Ee.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ht of[243.68,249.4,254.48])oe(ht,-105.67,Math.round(ht))}function A1(){let h=Ro,y=h.bounds,[w]=h.line.at(-1);Rd(h,!0),Kt.push(y),lt.push(...h.lawns),xc(y,[{side:"s",axis:w,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let z of h.lawns)dt(z,-.045,.106,ve);for(let[z,B]of h.lamps)ys(z,B);for(let[z,B]of h.pillars)pt(z,B,3.54);let C=h.hall;oc.push({x0:C.x-C.w/2-.48,x1:C.x+C.w/2+.48,z0:C.z-C.d/2-.09,z1:C.z+C.d/2+.09}),Ee.segment(C.x-C.w/2+.19,C.z,C.x+C.w/2-.19,C.z,C.d*.5-.28,4.045,{blush:!0}),Kt.push({x0:C.x-C.w/2,x1:C.x+C.w/2,z0:C.z-C.d/2,z1:C.z+C.d/2});for(let z of[-1,1]){let B=C.z+z*C.d*.47;dn(C.x,B,C.w,!0),Z(C.x,3.82,B,C.w+.32,.13,.2,we),Z(C.x,3.93,B,C.w+.45,.094,.24,b),yt(C.x,4.52,C.z+z*C.d*.245,C.w+.82,.154,C.d*.525,V,0,st,z*.275,0),Z(C.x,4.1,C.z+z*C.d*.515,C.w+.96,.102,.164,E)}Z(C.x,4.99,C.z,C.w+1,.157,.184,E),Z(C.x,4.16,C.z,C.w,.183,C.d,R);for(let[z,B]of[[266.04,-128.88],[274.19,-128.88]])oe(z,B,Math.round(z));for(let z of h.benches)hu({...z,kind:"bench"});hu({...h.screen,kind:"screen"});for(let[z,B,j,q]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])yt(z,q*.24,B,j,q*.61,j*.74,et,.72,hc,.18,.24);Wn(265.61,-140.97,7.68,3.89),dt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,uu)}E1(),T1(),A1();for(let[h,y]of vd)yd(h,y)&&Ct(h,.028,y,3.63,c,!0,.77);qt(),a1();let C1=Jt.length,Ld=[],R1=U0({box:Z,block:yt,cyl:$,meshPaving:Tt,surface:M,stone:a,wood:o,meadowMap:Ce,waterMap:bt,boxG:st,sphere:St,shutGate:on,door:Yi,streetLamp:yd,galleryLamp:ue,ladiesStyle:Ee,guardModel:$i,red:S,plinth:tt,pavingMat:Ot,scene:n,addGardenPondLife:Zh,fullTrees:Ld,rockShape:hc}),fu=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>M(h,null,1)),I1=new Ns(1,1),zd=D.clone();function ko(h,y,w){Vt.push([h,y,w]),$(h,1.2,y,.115,2.64,zd);for(let C=0;C<6;C++){let U=C*2.39+w,z=h+Math.cos(U)*(.75+.43*s(C+10)),B=y+Math.sin(U)*(.59+.45*s(C+117)),j=2.42+s(C+1)*1.25,q=new K(h,1.66+s(C+35)*.7,y),ot=new K(z,j,B),ht=ot.clone().sub(q),It=new Ae(_t,D);It.position.copy(q.clone().addScaledVector(ht,.5)),It.scale.set(.047,ht.length(),.047),It.quaternion.setFromUnitVectors(new K(0,1,0),ht.normalize()),n.add(It),ae.push(It);for(let Lt=0;Lt<20;Lt++){let Ft=Lt*2.39,he=.22+s(Lt+C*37+w*9)*.58,_e=z+Math.sin(Ft)*he,me=B+Math.cos(Ft)*he,gn=j+s(Lt+72+C*59)*.62-.29;yt(_e,gn,me,.22+s(Lt+52)*.28,.16+s(Lt+73)*.2,.26+s(Lt+624)*.16,fu[(w+C+Lt)%fu.length],Ft,I1)}}}ko(92.11,-73.72,1),ko(92.04,-79.24,2),ko(5.54,4.9,0),ko(5.67,-3,1);for(let h of[...hn.trees,...bn.trees,...yn.trees,...nn.trees,...Qn.trees,...Hh.courts.flatMap(y=>y.trees),...Ys.trees,...Ro.trees])ko(h.x,h.z,h.variant);for(let[h,y]of[[5.49,-3],[5.54,4.9]])Z(h,-.11,y,1.88,.18,1.63,tt),Z(h,-.016,y,1.6,.07,1.35,Y);n.add(new Ia("#b8bfd5","#755641",1.21),new za("#c4aa8d",.25));let Qi=new Bs("#a3bedf",1.08);if(Qi.position.set(5,12,2),Qi.target.position.set(0,0,-3),n.add(Qi,Qi.target),e){Qi.castShadow=!0;let h=Qi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Qi.shadow.mapSize.set(1024,1024),Qi.shadow.bias=-15e-5,Qi.shadow.normalBias=.026,Mn.shadowMap.autoUpdate=!1,Mn.shadowMap.needsUpdate=!0}let Dd=new Bs("#ffc284",1.06);Dd.position.set(-5,5,9),n.add(Dd);let _c=new Bs("#ebd5af",0);_c.position.set(-5,12,6),n.add(_c);let Ud=new Bs("#ffad62",.53);Ud.position.set(1,2,-14),n.add(Ud);let vc=new Map;for(let h=0;h<Jt.length;h++){let y=Jt[h];y.newGround=h>=C1;let w=y.newGround?68:32,C=(y.newGround?"grounds:":"original:")+Math.floor(y.x/w)+","+Math.floor(y.z/w),U=y.g.id+"-"+y.m.id+"-"+C;vc.has(U)||vc.set(U,[]),vc.get(U).push(y)}let Go=new xn;for(let h of vc.values()){let y=new ro(h[0].g,h[0].m,h.length);h.forEach((w,C)=>{Go.position.set(w.x,w.y,w.z),Go.rotation.set(w.rx,w.rot,w.rz,h[0].newGround?"YXZ":"XYZ"),Go.scale.set(w.w,w.h,w.d),Go.updateMatrix(),y.setMatrixAt(C,Go.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),e&&(y.castShadow=y.material!==it&&y.material!==Wt&&y.material!==Ot,y.receiveShadow=!0),(fu.includes(y.material)||y.material===zd)&&te.push(y)}let du=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ge,h.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy());let y=new gi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:cn,toneMapped:!1});for(let[w,C,U]of Vt){let z=3.63+U%3*.22,B=h.image.width/h.image.height,j=new Ae(ft,y);j.position.set(w,z*.5-.045,C),j.scale.set(z*B*(U%2?-1:1),z,1),n.add(j),du.push(j)}for(let[w,C,U,z]of Ld){let B=new Ae(ft,y);B.position.set(w,U*.5-.053,C),B.scale.set(U*(h.image.width/h.image.height)*(z%2?-1:1),U,1),n.add(B),du.push(B)}for(let w of[...te,...ae])w.visible=!1;g()},void 0,()=>{}),N(),n.updateMatrixWorld(!0);let{x:le,z:ce,yaw:an}=ec.route.spawn,Ss=-.037,tr=!1,Vo=0,Ho=0,Wo=0,Oi=null,Fr=null,pu=!1,Nd=0,Xo=window.PTASHKA_PROGRESS,mn=new URLSearchParams(location.search),mu=Xo?.read(),yc=mn.get("preview")==="patrol"||mn.get("preview")==="ring"||mn.get("preview")==="umen"||mn.get("preview")==="ladies"||mn.get("preview")==="service"||mn.get("preview")==="carving"||mn.get("preview")==="formal"||mn.get("preview")==="palace";if(yc&&(le=208,ce=-394.5,an=0),mn.get("preview")==="ring"&&(le=20,ce=491,an=Math.PI),mn.get("preview")==="umen"&&(le=162,ce=567,an=0),mn.get("preview")==="ladies"&&(le=292,ce=-138,an=0),mn.get("preview")==="service"&&(an=Math.PI,le=-111.5,ce=121),mn.get("preview")==="carving"&&(le=297,ce=-128,an=0,Ss=.12),mn.get("preview")==="palace"&&(le=162,ce=311,an=0,Ss=.035),mn.get("preview")==="formal"&&(le=162,ce=311,an=0,Ss=.035),!yc&&mn.get("start")==="umen"&&(le=162,ce=514,an=0),!yc&&mn.get("from")!=="cabinet"&&(mn.get("resume")==="1"||mu?.active==="walk")){let h=mu?.walk,y=!!h&&(h.layer==="wall"||h.layer==null&&s0(h.x,h.z))&&ds(h.x,h.z)!==null,w=h&&(X0(h)||(Zs(h.x,h.z,y)?h:l0(ge.ladies,h,(C,U)=>Zs(C,U,!1))??p0(ge.service,h,(C,U)=>Zs(C,U,!1))??ep(ge.formal.ritual,h,(C,U)=>Zs(C,U,!1))??Jd(ge.residential,h,(C,U)=>Zs(C,U,!1))??j0(h.x,h.z,Et)));w&&Zs(w.x,w.z,w===h&&y)&&(le=w.x,ce=w.z,tr=w===h&&y,an=w.yaw??h.yaw,Ss=Math.max(-.62,Math.min(.59,w.pitch??h.pitch)))}let Mc=!1,Sc=0,Fd="";function Or(h=!1){if(yc)return;let y={x:+le.toFixed(5),z:+ce.toFixed(5),yaw:+Math.atan2(Math.sin(an),Math.cos(an)).toFixed(5),pitch:+Ss.toFixed(5),layer:tr?"wall":"ground",label:wn("place").textContent},w=JSON.stringify(y);!h&&(!Mc||Fd===w)||Xo?.save("walk",y,{claim:h})&&(Fd=w,Mc=!0)}function gu(h){for(let y of Ye)y.access=J0(y.gate,h)}gu(mu),addEventListener("storage",h=>{(h.key===Xo?.key||h.key===null)&&gu(Xo?.read())}),addEventListener("pageshow",()=>gu(Xo?.read())),P(le,ce,0,!0),li.dataset.doorLayout=JSON.stringify(Ye.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let P1=1.67,Ti=new Set,xu=new Ht,bs=new Ht,Br=new Ht,Od=new Ht,_u=()=>wn("controls").classList.add("faded"),L1=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function Bd(){pu&&(Or(),location.assign(ec.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Or()),addEventListener("keydown",h=>{Lr.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&Bd(),L1.includes(h.code)&&(h.preventDefault(),Ti.add(h.code),_u()))}),addEventListener("keyup",h=>Ti.delete(h.code));let bc=()=>{Ti.clear(),Br.set(0,0),Oi=null,Fr=null,Vo=Ho=0,hi.style.setProperty("--jx","0px"),hi.style.setProperty("--jy","0px"),xs.classList.remove("grabbing")};addEventListener("blur",()=>{Or(),bc()}),document.addEventListener("visibilitychange",()=>{Wo=0,document.hidden&&(Or(),bc())}),xs.addEventListener("pointerdown",h=>{h.button!==0||Oi||(Oi={id:h.pointerId,x:h.clientX,y:h.clientY},xs.setPointerCapture(h.pointerId),xs.classList.add("grabbing"),_u())}),xs.addEventListener("pointermove",h=>{Oi?.id===h.pointerId&&(an-=(h.clientX-Oi.x)*.0046,Ss=Math.max(-.62,Math.min(.59,Ss-(h.clientY-Oi.y)*.00385)),Oi.x=h.clientX,Oi.y=h.clientY)});let z1=h=>{Oi?.id===h.pointerId&&(Oi=null,xs.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])xs.addEventListener(h,z1);function kd(h){let y=hi.getBoundingClientRect(),w=y.width*.335,C=(h.clientX-(y.left+y.width*.5))/w,U=(h.clientY-(y.top+y.height*.5))/w,z=Math.hypot(C,U);z>1&&(C/=z,U/=z);let B=.13,j=Math.min(1,z);if(j<B)Vo=Ho=0;else{let q=(j-B)/(j*(1-B));Vo=C*q,Ho=U*q}hi.style.setProperty("--jx",C*w+"px"),hi.style.setProperty("--jy",U*w+"px")}hi.addEventListener("pointerdown",h=>{Fr===null&&(Fr=h.pointerId,hi.setPointerCapture(h.pointerId),kd(h),_u())}),hi.addEventListener("pointermove",h=>{Fr===h.pointerId&&kd(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])hi.addEventListener(h,y=>{Fr===y.pointerId&&(Fr=null,Vo=Ho=0,hi.style.setProperty("--jx","0px"),hi.style.setProperty("--jy","0px"))});s1.onclick=Bd,wn("help").onclick=()=>{bc(),Lr.showModal()},wn("close").onclick=()=>Lr.close(),Lr.addEventListener("click",h=>{h.target===Lr&&Lr.close()});let vu="",ts=null;function Gd(){let h=ec.portals.cabinetDoor;pu=Math.hypot(le-h.at[0],ce-h.at[2])<2.1&&(Math.cos(an)<-.22||ce>8.38);let w=tc(le,ce)||Wh(le,ce)||(le>89.21?Gh(le,ce):null)||(le>64.38?kh(le,ce):null)||(ce<-44.28?Bh(le,ce):null)||(ce<-24.62?Oh(le,ce):null)||(le>34.54?Fh(le,ce):null),C=w||(le>10.23?dd(le,ce):null),U=Math.abs(le)<2.06&&ce>=-15.15&&ce<=9.44||le>=-2.05&&le<=10.25&&ce>=-15.05&&ce<=-10.95;ts=!C&&!U?Nh(le,ce,!1,tr):null,ts&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),n.fog.density=.0068,_c.intensity=.84):!ts&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),n.fog.density=.0265,_c.intensity=0);let z=ts?.id||(Ys.labels[w?.id]||ud[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":C?.surface==="bridge"?"bridge":C?.surface==="grass"?"lawn":C?"courtyard":le>8.04?"gate":le>1.92||ce<-10.9?"turn":ce>6.1?"cabinet":"gallery");vu!==z&&(vu=z,wn("place").textContent=ts?.label||{...Ys.labels,...ud,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[vu]),s1.hidden=!pu;let B=Ye.filter(q=>q.access==="open"?Yh(le,ce,q.gate,q.waiting).near:Math.hypot(le-q.gate.x,ce-q.gate.z)<2.1).sort((q,ot)=>Math.hypot(le-q.gate.x,ce-q.gate.z)-Math.hypot(le-ot.gate.x,ce-ot.gate.z))[0],j=z==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":B?B.gate.label+(B.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":B.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":B.access==="portal"?"":B.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):z==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":z==="courtyard"&&le>33.37&&Math.abs(ce-Po.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":z==="privateCourt"&&ce<-43&&Math.abs(le-Dr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":z==="garden"&&ce<-70.3&&Math.abs(le-Ur.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":z==="eastGarden"&&le>88.1&&Math.abs(ce-Ei.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":z==="sideGallery"&&ce<Xn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":z==="residence"&&ce<-23.45&&Math.abs(le-Fo)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":z==="residence"&&le>60.1&&Math.abs(ce-zo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":z==="courtyard"&&ce>-5.68&&Math.abs(le-zr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";li.dataset.surface=ts?.surface||C?.surface||"stone",li.dataset.district=ts?.id||(z==="eastGardenBridge"?z:w?.id||""),li.dataset.groundsZone=ts?.zone||"",li.dataset.groundsLabel=ts?.label||"",li.dataset.routeDoors=JSON.stringify(Ye.map(q=>[q.gate.id,+q.open.toFixed(3),q.guards.length,q.access])),j!==pd.textContent&&(pd.textContent=j,pd.hidden=!j)}function Vd(h){if(requestAnimationFrame(Vd),document.hidden){Wo=0;return}let y=Wo?Math.min((h-Wo)/1e3,.12):0;if(Wo=h,!Lr.open){an+=(Number(Ti.has("ArrowLeft"))-Number(Ti.has("ArrowRight")))*y*1.68;let C=Number(Ti.has("KeyW")||Ti.has("ArrowUp"))-Number(Ti.has("KeyS")||Ti.has("ArrowDown"))-Ho,U=Number(Ti.has("KeyD"))-Number(Ti.has("KeyA"))+Vo;bs.set(U,C),bs.lengthSq()>1&&bs.normalize(),xu.set(-Math.sin(an),-Math.cos(an)),Od.set(xu.x*bs.y+Math.cos(an)*bs.x,xu.y*bs.y-Math.sin(an)*bs.x).multiplyScalar(3),P(le,ce,y);let z=Math.max(1,Math.ceil(y/.016)),B=y/z,j=1-Math.exp(-B/(bs.lengthSq()>.001?.085:.05));for(let q=0;q<z;q++){Br.lerp(Od,j),Br.lengthSq()<2e-5&&Br.set(0,0);let[ot,ht,It]=Z0(le,ce,Br.x*B,Br.y*B,F,tr);le=ot,ce=ht,tr=It}if(t.position.set(le,P1+Y0(le,ce,tr),ce),t.rotation.set(Ss,an,0,"YXZ"),h>Nd)if(Nd=h+90,Gd(),li.dataset.position=[le,ce,an].map(q=>q.toFixed(3)).join(","),li.dataset.eyeHeight=t.position.y.toFixed(3),li.dataset.walkLayer=tr?"wall":"ground",!Mc&&Sc===0){if(Or(!0),Sc=h+800,Mc&&mn.get("from")==="cabinet"){let q=new URL(location.href);q.searchParams.delete("from"),history.replaceState(null,"",q)}}else h>=Sc&&(Sc=h+800,Or())}for(let C of du)C.rotation.y=Math.atan2(t.position.x-C.position.x,t.position.z-C.position.z);for(let[C,U,z]of At){let B=Jh?0:Math.sin(h*.0029+U)*.01+Math.sin(h*.0057+U)*.005;z?(C.quaternion.copy(t.quaternion),C.material.opacity=.24+B):C.material.emissiveIntensity=1.75+B}let w=Jh?null:h;Ut(w),p1(w,le,ce),_1(w,le,ce);for(let C of R1)C(w,le,ce);Jh||(bt.offset.x=h*7e-6%1,bt.offset.y=h*11e-6%1),Mn.render(n,t)}xs.addEventListener("webglcontextlost",h=>{h.preventDefault(),bc(),wn("unsupported").hidden=!1},{once:!0}),Gd(),requestAnimationFrame(Vd)}})();
