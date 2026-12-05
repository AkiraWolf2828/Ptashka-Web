(()=>{var jg={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},ya=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),zp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Lp(n,t,e,i){let s=jg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:h,keypoints:f}=e,{x0:d,x1:g,z0:x,z1:_}=t,p=(d+g)/2,m=g-d,E=_-x,M=x+E*s.split,b=s.rear?x+E*s.rear:null,D=b?[b,M]:[M];for(let[L,I]of D.entries()){let A=s.gate.map(T=>({at:p+T*m,half:1.43}));o(d,I,g,I,A,2.7,.67);for(let[T,B]of A.entries())a(n+":division-"+L+"-"+T,s.names[0],B.at,I,"z",1,T===0),r([[B.at,I-6],[B.at,I+6]],1.37,"residential"),f.push({id:n+":crossing-"+L+"-"+T,x:B.at,z:I-4})}let R=[x,...D,_];for(let L=0;L<R.length-1;L++){let I=R[L],A=R[L+1],T=(I+A)/2,B=s.names[R.length-2-L];if(n==="princes"&&L===1){let k=[d,p-m*.115,p+m*.115,g],Y=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let X=0;X<3;X++){let[Z,ot]=k.slice(X,X+2),K=(Z+ot)/2;i.push({id:n,room:n+":south-"+X,name:Y[X]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:ya(Z,I,ot,A),x:K,z:T}),f.push({id:n+":south-"+X,x:K,z:T}),X&&(o(Z,I+.5,Z,A-.5,[{at:T,half:1.43}],2.2,.58),a(n+":side-"+X,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",Z,T,"x",X===1?1:-1))}}else i.push({id:n,room:n+":yard-"+L,name:B,b:ya(d,I,g,A),x:p,z:T}),f.push({id:n+":yard-"+L,x:p,z:T});r([[d+9,T],[g-9,T]],1.6,"residential");let W=s.gate.map(k=>p+k*m);for(let k of W)r([[k,I],[k,A]],1.68,"residential");r([[p,I+4],[p,A-4]],1.35,"residential");for(let k of[-1,1]){let Y=p+k*(m*.39);c(n+":wing-"+L+"-"+k,ya(Y-3.1,T-8,Y+3.1,T-2),s.kind,"s",!1);let X=p+k*(m*.31);l(ya(X-2.7,T+3,X+2.7,A-5),2),h.push([p+k*3.4,T+2]);let Z=p+k*(m*.44);r([[Z,T+5],[Z,A-4]],1.38,"residential",!0)}if(L===0||s.kind==="royal")for(let k of[-1,1]){let Y=p+k*m*.11;c(n+":hall-"+L+"-"+k,ya(Y-3.1,T-12,Y+3.1,T-4),s.kind)}}return!0}function Dp(n,t,e){let i=n.find(s=>zp(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Up(n,t,e){if(!n.some(i=>zp(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var sl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),rl=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,Qg={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Np(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=sl(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function Fp(n,t,e){let i=n.find(s=>rl(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function Op(n,t,e){let i=n.find(r=>rl(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Bp(n,t,e,i){let s=Qg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:h,rockeries:f,lanterns:d,keypoints:g,exits:x}=e,_=(t.x0+t.x1)*.5,p=(t.z0+t.z1)*.5,m=t.z1-t.z0,E=t.x1-t.x0,M=t.z0+m*.615,b=t.z0+m*.49,D=n==="ancestral"?Math.max(_-E*.36,291.5):_-E*.36;i.ritual.push({id:n,b:t,x:_,z:p,split:M,...s}),c(n+":principal",sl(_-E*.305,t.z0+4.4,_+E*.305,t.z0+Math.min(18,m*.252)),"royal","s",!0);for(let I of[-1,1]){let A=_+I*E*.31,T=I<0?D:_+E*.36;if(c(n+":wing:"+I,sl(A-3.1,t.z1-m*.24,A+3.1,t.z1-3.4),"ritual","n",!1),r([[T,t.z0+m*.41],[T,M-3.3]],1.25,"ceremony",!0),r([[T,M-3.3],[T,M+3.3]],1.23,"ceremony"),r([[T,M+3.3],[T,t.z1-m*.24-1.6]],1.25,"ceremony",!0),r([[T,b],[_,b]],1.29,"ceremony"),d.push([_+I*5.1,M+3.46],[_+I*5.1,M-5.3]),n!=="ancestral"){let B=_+I*E*.215;l(sl(B-4.1,b-5.2,B+4.1,b+3.1),0),s.garden==="pine"?h.push({x:B+.12,z:b-2.7,s:.92}):f.push({x:B+.21,z:b-1.6,r:1.55,h:1.33})}else{let B={x:_+I*6.6,z:b-2.4,r:.66};i.ritualObjects.push({...B,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:_,half:1.43},{at:D,half:1.43},{at:_+E*.36,half:1.43}],2.24,.46);for(let[I,A]of[[_,"axis"],[D,"west"],[_+E*.36,"east"]])a(n+":inner:"+A,s.back,I,M,"z",1,!1)}r([[_,t.z0+m*.274],[_,t.z1]],2.62,"ceremony");let R=t.z1-(n==="ancestral"?5:Math.min(11,m*.25)),L=t.z1-1.56;for(let I of[-1,1]){if(!x.includes(I<0?"w":"e"))continue;let A=I<0?t.x0:t.x1,T=A-I*2.15;r([[A,R],[T,R],[T,L],[_,L]],1.13,"ceremony")}return g.push({id:n+":ritual-front",x:_,z:M+7},{id:n+":ritual-back",x:_,z:b-3.1}),!0}function kp(n,t,e){let i=n.find(s=>rl(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Gp(n,t,e){if(!t||!n.some(i=>rl(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var ol=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),tf=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Vp={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Hp=Object.keys(Vp);function Wp(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,h){let[f,d,g,x]=Vp[n],_=t.x1-t.x0,p=t.z1-t.z0,m=(t.x0+t.x1)*.5,E=(t.z0+t.z1)*.5,M=Math.min(11,p*.21),b=Math.min(23,_*.32),D=t.z0+2.9,R=t.z1-2.9,L=m-_*.27,I=m+_*.27;e(n+":store",ol(L-b*.5,D,L+b*.5,D+M),"service","s",!0),e(n+":work",ol(I-b*.5,R-M,I+b*.5,R),"service","n",!0);let A=[m,t.z1-6.1],T={id:n,b:t,front:f,back:d,x:m,z:E,entry:A};l.push(T),i([[m,t.z0],[m,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,p*.25)],[t.x1,t.z1-Math.min(11,p*.25)]],1.49,"service");for(let[W,k]of[[L,1],[I,-1]]){let Y=W+(W<m?-1:1)*b*.42,X=k===1?D+M+3.3:t.z0+4,Z=k===1?t.z1-12:R-M-3.3;Z-X>6.1&&(i([[Y,X],[Y,Z]],1.63,"service",!0),i([[Y,(X+Z)/2],[m,(X+Z)/2]],1.37,"service"))}let B=[[L,E+p*.095,g],[I,E-p*.095,x]];for(let[W,k,Y]of B){let X=ol(W-3.05,k-2.02,W+3.05,k+2.02);h.push({kind:Y,x:W,z:k,b:X}),a.push([W-3.47,k+2.2],[W+3.47,k-2.23])}if(p>45)for(let W of[-1,1]){let k=m+W*_*.12,Y=t.z0+p*.22;r(ol(k-2.2,Y-2.05,k+2.2,Y+2.05),0),o.push({x:k,z:Y,s:.73})}c.push({id:n+":service-front",x:m,z:t.z1-6.1},{id:n+":service-back",x:m,z:t.z0+6.1})}function Xp(n,t,e){let i=n.find(s=>tf(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function qp(n,t,e){if(!t||!n.some(s=>tf(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>tf(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var uo=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Yp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,tx=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Zp(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:h,galleries:f,rockeries:d,water:g,keypoints:x},_,p){let m=+n.split("-").at(-1),E=n.startsWith("east"),[M,b]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],D=m%2?"w":"e",R=m%2?"e":"w",L=D==="w"?1:-1,I=e.z1-Math.min(11,(e.z1-e.z0)*.25),A=e.z0+10.2,T=b+.4,B=R==="w"?e.x0:e.x1,W={id:n,name:t,b:e,wing:E?"east-palaces":"west-palaces",frontZ:I,backZ:A,entryX:D==="w"?e.x0:e.x1,wx:B,mid:T,theme:tx[m]};_.push(W);let k=e.x1-e.x0;o(n+":main",uo(M-k*.255,e.z0+2.68,M+k*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",uo(M+L*k*.13-3.1,e.z1-5,M+L*k*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,T,e.x1,T,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,T,"z",1,!1);let Y=[[W.entryX,I],[M,I],[M,T],[M,A],[B,A]];a(Y,1.34,"residence"),a([[M,e.z0+8.14],[M,A]],1.18,"residence");let X=M-L*k*.3,Z=T-1.44;a([[X,e.z0+3.7],[X,Z]],1.35,"ladies",!0),a([[X,Z],[M,Z]],.98,"residence");let ot=uo(M-k*.26,T+.94,M-k*.1,I-1.43),K=uo(M+k*.1,T+.94,M+k*.26,I-1.43);for(let Tt of[ot,K])Tt.z1-Tt.z0>.55&&c(Tt,0);let ht=M+L*k*.3,lt=T-2.85,St=uo(ht-3.3,lt-2.2,ht+3.3,lt+2);if(c(St,0),p.plots.push({x:ht,z:lt,kind:m===3?"bamboo":m===1?"rock":m===2||m===5?"pond":m===4?"pavilion":"peony",n:m,wing:W.wing}),m===2||m===5){let Tt=uo(ht-3.04,lt-1.84,ht+3.04,lt+1.57);g.push({id:n+":pond",b:Tt})}else m===4?f.push({x:ht-2.2,z:lt,a:ht+2.2,b:lt,w:1.45,pavilion:!0,carved:!0}):m===1?d.push({x:ht+.7,z:lt,r:1.32,h:1.27},{x:ht-1.43,z:lt+.35,r:.61,h:.58}):m===0&&l.push({x:ht+1.8,z:lt+.68,s:.68});for(let Tt of[-1,1]){let Dt=M+Tt*k*.25;p.benches.push({x:Dt,z:e.z1-2,w:1.9,d:.56}),h.push([M+Tt*2.35,T-1.55],[M+Tt*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z:I},{id:n+":back-garden",x:M,z:A}),W}function Jp(n,t,e){let i=n.find(r=>Yp(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function $p(n,t,e){if(!t||!n.some(i=>Yp(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var al=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Kp=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],jp=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],_n={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:Kp,side:jp,portals:[...Kp,...jp],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:al(109,522,215,550),inner:al(115,464,209,514),bridgeLandings:[al(124,431,200,440.9),al(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var cl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ii=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var Qp=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],ef=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?cl(t,r,e,o):cl(r,t,o,e)},nf=Qp.map(n=>({...n,b:ef(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),tm=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:cl(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),va=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=Qp.find(r=>r.id===n);return{...s,t,id:e,label:i,run:ef(s,t-1.94,t+1.94,3.74,23.74),landing:ef(s,t-1.94,t+1.94,1.3,3.76)}}),ex=cl(193.25,-426.38,501.5,-423.51),sf={level:8.77,half:1.44,segments:nf,corners:tm,stairs:va};function zi(n,t){for(let e of nf)if(Ii(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of va){if(Ii(i,n,t))return 8.77;if(Ii(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function em(n,t){return Ii(ex,n,t)||va.slice(0,2).some(e=>Ii(e.run,n,t)||Ii(e.landing,n,t))}function nm(n,t){for(let e of tm)if(Ii(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of nf)if(Ii(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of va)if(Ii(e,n,t)||Ii(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var rf=(n,t)=>va.some(e=>Ii(e.run,n,t)||Ii(e.landing,n,t));var im=[229,432];var ll={x0:-338,x1:633,z0:-541,z1:638},gs=([n,t])=>[n-im[0],t-im[1]],Be=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),pr=(n,t,e,i)=>Be(n-229,t-432,e-229,i-432),yi=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,of=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],nx=(n,t,e,i,s)=>Be(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var rm=[Be(-14,-103,119,24),Be(108,-32,255,-9),Be(231,-144,286,-18)],af=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],dr=[],wa=[],ba=[],om=[],Fs=[],po=[],cf=[],mo=[],Ea=[],Ns=[],ui=[],fo=[],am=[],Ta=[],Sa=[],lf=[],Hi={},vi=[],Aa=[],hf={plots:[],benches:[]},hl=[],uf=[],Li={ritual:[],ritualObjects:[],links:[],paving:[]};function ln(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],h=nx(o,a,c,l,t);Fs.push(h),s.push(h),i&&fo.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&am.push({line:n,kind:e}),s}var an=(n,t,e="street",i=!1)=>ln(n.map(gs),t,e,i);function Ma(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Be(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Be(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));dr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function fr(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return wa.push(c),c}function hi(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:h}of s.slice().sort((f,d)=>f.at-d.at))a?Ma(c,t,l-h,t,r,o):Ma(n,c,n,l-h,r,o),c=l+h;a?Ma(c,t,e,t,r,o):Ma(n,c,n,i,r,o)}function ms(n,t,e="residence",i="s",s=!0){let[r,o]=of(t),a=t.x1-t.x0,c=t.z1-t.z0;ba.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&om.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function Us(n,t=3){cf.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Ns.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Ca(n,t,e,i="sn",s="residence"){let r=pr(...e);Hi[n]=t,po.push({id:n,b:r,style:s});let[o,a]=of(r),c=r.x1-r.x0,l=r.z1-r.z0,h=(b,D,R,L,I,A)=>i.includes(b)?(fr(n+":"+b,t,R,L,I,A,b==="s"),ln(I==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:D,half:1.43}]):[],f=n==="imperial-garden"?162:o,d=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),g=s==="ladies",x=g&&!i.includes("w")?r.z0+10.2:d,_=g&&!i.includes("e")?r.z0+10.2:d,p=()=>h("w",x,r.x0,x,"x",1),m=()=>h("e",_,r.x1,_,"x",-1);if(g&&(i+="we"),hi(r.x0,r.z0,r.x1,r.z0,h("n",f,f,r.z0,"z",1)),hi(r.x0,r.z1,r.x1,r.z1,h("s",f,f,r.z1,"z",-1)),hi(r.x0,r.z0,r.x0,r.z1,p()),hi(r.x1,r.z0,r.x1,r.z1,m()),g)return Zp(n,t,r,{wall:Ma,edge:hi,gate:fr,hall:ms,track:ln,lawn:Us,trees:Ns,lanterns:ui,galleries:fo,rockeries:Sa,water:mo,keypoints:vi},Aa,hf),r;if(Hp.includes(n))return Wp(n,r,{hall:ms,track:ln,galleries:fo,lawn:Us,trees:Ns,lanterns:ui,keypoints:vi},hl,uf),r;if(Bp(n,r,{track:ln,edge:hi,gate:fr,hall:ms,lawn:Us,trees:Ns,rockeries:Sa,lanterns:ui,keypoints:vi,exits:i},Li)||(vi.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Lp(n,r,{track:ln,edge:hi,gate:fr,hall:ms,lawn:Us,lanterns:ui,keypoints:vi},lf))return r;let E=Math.min(c*.57,45),M=Math.min(l*.25,16);if(ms(n+":main",Be(o-E/2,r.z0+5,o+E/2,r.z0+5+M),s),c>28&&l>27){let b=Math.min(l*.44,30),D=Math.min(8,c*.17),R=a+1,L=i.includes("w")?4.6:3,I=i.includes("e")?4.6:3;ms(n+":west",Be(r.x0+L,R-b/2,r.x0+L+D,R+b/2),s,"s",!1),ms(n+":east",Be(r.x1-I-D,R-b/2,r.x1-I,R+b/2),s,"s",!1)}if(c>38&&l>36)for(let b of[-1,1]){let D=o+b*c*.23,R=Be(D-c*.105,r.z1-l*.32,D+c*.105,r.z1-4);Us(R,3)}return ui.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function ix(n,t,e=null){mo.push({id:n,b:t,span:e}),e&&(Ea.push({id:n+":bridge",b:e}),Fs.push(e))}function ul(n,t,e,i="sn",s=!1){let r=Ca(n,t,e,i,"garden"),[o,a]=of(r),c=r.x1-r.x0,l=r.z1-r.z0,h=n==="imperial-garden",f=h?162:o;ln([[f,r.z0],[f,r.z1]],7*.5,"garden");let g=h?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,_=l*.18,p=Be(g-x,a-_,g+x,a+_);ix(n+":pond",p,Be(p.x0-2,a-1.6,p.x1+2,a+1.6)),ln([[f,a],[g+Math.sign(g-f)*(x+4),a]],1.6,"garden");for(let E of[-1,1]){let M=o+E*c*.24;Us(Be(M-c*.16,r.z0+4,M+c*.16,a-_-2),5),Us(Be(M-c*.16,a+_+2,M+c*.16,r.z1-4),5),ui.push([f+E*4.4,a-l*.32],[f+E*4.4,a+l*.32])}let m=h?f+21:f-(s?-1:1)*c*.22;return ln([[f,a],[m,a]],1.5,"garden"),fo.push({x:m-3,z:a,a:m+3,b:a,w:2.25,pavilion:!0}),r}var Hn=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=pr(Hn-i/2,e-s/2,Hn+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,h=r?5:9.1,f=Be(o.x0-c,o.z0-c,o.x1+c,o.z1+c),d=[{face:"s",b:Be(Hn-229-h,f.z1,Hn-229+h,f.z1+l)},{face:"n",b:Be(Hn-229-h,f.z0-l,Hn-229+h,f.z0)}];Ta.push({id:n,top:f,ramps:d,h:a}),ms(n,o,"royal","s",!1),ba.at(-1).base=a,ba.at(-1).monument=!0;let g=pr(Hn-i/2-14,e-s/2-15,Hn+i/2+14,e+s/2+15);po.push({id:r?"imperial-family":n,b:g,style:"plaza"}),Hi[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,vi.push({id:n,x:Hn-229,z:e+s/2+4-432})}Li.links=Np(Ta,162);Li.paving.push(pr(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])ln([[n,295],[n,124]],2.15,"ceremony",!0),vi.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Li.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});Ca("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=dr.length-4;n<dr.length;n++)n>=0&&(dr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=gs([Hn,t]);fr(n,e,i,s,"z",-1,!0),hi(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),po.push({id:n,b:pr(Hn-48,t-8,Hn+48,t+8),style:"plaza"}),Hi[n]=e,vi.push({id:n,x:i,z:s+3})}an([[Hn,950],[Hn,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])ui.push(gs([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=gs([n,t]);Ns.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])ui.push(gs([n,t]));an([[Hn,44],[Hn,9]],5.8,"axis");an([[280,728],[280,793]],2.45,"gallery",!0);an([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])an([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])an([[35,n],[714,n]],2.6,"cross");an([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])an([[n,38],[n,916]],2.25,"cross");var sx=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of sx)Ca(...n);var cm=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of cm)ln(n,1.81,"ceremony");Li.walks=cm;for(let n of Li.ritual)Li.paving.push(n.b);var lm=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of lm)ln(n,2.14,"service-lane");for(let n of hl)for(let t of wa.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;ln([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&fo.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var rx=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;Ca("west-palaces-"+n,rx[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}an([[259,166],[259,319]],3.25,"ladies",!0);an([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");an([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Aa.filter(t=>t.wing==="west-palaces"))ln([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var ox=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;Ca("east-palaces-"+n,ox[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}an([[521,163],[521,339]],3.4,"east");an([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");an([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Aa.filter(t=>t.wing==="east-palaces"))ln([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");an([[521,338],[521,357],[475,357]],2.1,"cross",!0);an([[516,171],[516,265]],1.25,"ladies",!0);an([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])ui.push(gs([t,n]));ul("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=gs([n,t]);Sa.push({x:s,z:r,r:e,h:i})}an([[331,61],[331,75],[302,75]],1.5,"garden");ul("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);ul("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");ul("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);an([[391,143],[391,169]],2.75,"garden");an([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);an([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Nn=(n,t,e=1.8)=>{let i=wa.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(gs)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");ln(s,e,"residential")};Nn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Nn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Nn("queen-mother:w",[[39,433],[39,454],[100,454]]);Nn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Nn("north-east-princes:e",[[607,124],[607,154]]);Nn("qianlong-garden:n",[[665,146],[607,146]]);Nn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Nn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Nn("retirement:s",[[664.5,449],[607,449]]);Nn("retirement:e",[[716,418],[716,611]]);Nn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Nn("princes:e",[[716,554]]);Nn("princes:s",[[653,615],[716,615]]);Nn("queen-mother:e",[[169,433],[169,522],[152,522]]);Nn("cining-garden:e",[[100,522]]);Nn("qianlong-garden:w",[[665,234]]);Nn("qianlong-garden:e",[[665,234]]);an([[581,417],[607,417],[607,475]],2.25,"cross",!0);var ax=pr(42,875,711,892);mo.push({id:"bridges",b:ax});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=pr(n-t,872,n+t,895);Ea.push({id:"golden-water-"+n,b:e,axis:"z"}),Fs.push(e)}an([[31,870],[721,870]],2.6,"riverbank");an([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=gs([t,e]),o=fr(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,_n.fronts[1],{monument:"umen"}),vi.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}hi(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);hi(-222,521,_n.base.x0,521,[],8.7,4.2);hi(_n.base.x1,521,517,521,[],8.7,4.2);function hm(...n){let t=dr.length;hi(...n);for(let e of dr.slice(t))e.umen=!0}hm(_n.base.x0,521,_n.base.x1,521,_n.fronts.map(n=>({at:n.x,half:1.43})),8.77,_n.base.d);for(let n of _n.side)hm(n.x,_n.wing.z0,n.x,_n.wing.z1,[{at:n.z,half:1.43}],8.77,_n.wing.d);for(let n of[..._n.fronts.filter(t=>t.id!=="south-gate"),..._n.side]){let t=fr(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",vi.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Fs.push(_n.apron,_n.inner,..._n.bridgeLandings);for(let n of _n.bridgeXs){ln([[n,429],[n,443]],1.35,"ceremonial"),ln([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])ui.push([n+t*3.14,439.3],[n+t*3.14,463.6])}po.push({id:"umen-court",b:_n.inner,style:"plaza"},{id:"umen-approach",b:_n.apron,style:"plaza"});Hi["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Hi["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";hi(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);hi(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ms("wall-tower",Be(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])mo.push({id:"moat",b:Be(n,t,e,i)});var cx=Be(-305,-508,600,605),um=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];ln(um,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Be(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Be(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Be(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Be(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Ea.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Fs.push(r),ln([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Be(i-10,s-5,i+10,s+5):Be(i-5,s-10,i+5,s+10);Fs.push(a);for(let c of[-1,1]){let l=c*4.4;ui.push(o==="z"?[i+l,s-2]:[i-2,s+l]),ui.push(o==="z"?[i+l,s+2]:[i+2,s+l])}vi.push({id:"embankment-"+n,x:i,z:s})}var fm=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of fm){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let h=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;Ns.push({x:c+h,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Us(Be(n,t,e,i),5);for(let n of af){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;ln(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Hi.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Hi["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of sf.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);vi.push({id:s,x:o,z:a}),ln([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),ui.push(r(-3.52,26.5),r(3.52,26.5))}Hi.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Hi["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var dm=dr.filter(n=>!n.remove),sm=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,lx=af.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Be(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Be(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),hx=dm.map(n=>n.area).concat(ba.map(n=>n.b),Li.ritualObjects.map(({x:n,z:t,r:e})=>Be(n-e,t-e,n+e,t+e)),uf.map(n=>n.b),hf.benches.map(({x:n,z:t,w:e,d:i})=>Be(n-e/2,t-i/2,n+e/2,t+i/2)),Sa.map(({x:n,z:t,r:e})=>Be(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function fl(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var ux=fl(hx),fx=fl(Fs),dx=fl(po.map(n=>({...n.b,zone:n}))),px=fl(Ns.map(n=>({...Be(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),pm=cx;function dl(n,t,e=!1,i){let s=i!==!1&&nm(n,t);if(s)return e?!0:s;if(!yi(pm,n,t)||ux(n,t).some(x=>yi(x,n,t,.14)))return null;for(let x of Ta){let _=x.top;if(!yi(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(m=>yi(m.b,n,t,.51)))return null}let r=Op(Li.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=lx.some(x=>yi(x,n,t));if(!o&&rm.some(x=>yi(x,n,t))||px(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=Ea.find(x=>yi(x.b,n,t));if(!a&&mo.some(x=>yi(x.b,n,t,.22)))return null;if(e)return!0;let c=dx(n,t).find(x=>yi(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":sm(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Dp(lf,n,t)||Jp(Aa,n,t)||Xp(hl,n,t)||kp(Li.ritual,n,t);if(l)return{...l,surface:cf.some(x=>yi(x,n,t))?"grass":"stone"};let h=wa.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,d=n<-222||n>517||t<-425||t>521,g=c?.id??(d?"embankment":h?.id.includes("-gate")?h.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:g,zone:g.startsWith("umen-")?"south-gate":sm(g==="east-avenue"?"east-palaces":g),label:Hi[g]??h?.label??(g==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:fx(n,t).some(x=>yi(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function mm(n,t,e){let i=e===!1?null:zi(n,t);if(i!==null)return i;let s=Fp(Li.links,n,t);if(s!==null)return s;for(let r of Ta){if(yi(r.top,n,t))return r.h;for(let o of r.ramps)if(yi(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var ce={umen:_n,patrol:sf,formal:Li,residential:lf,ladies:Aa,ladiesDecor:hf,service:hl,serviceProps:uf,serviceLanes:lm,terraces:Ta,rockeries:Sa,reserves:rm,thresholds:af,playable:pm,borderWater:fm,outerWalk:um,paths:Fs,courts:po,lawns:cf,water:mo,bridges:Ea,walls:dm,gates:wa,halls:ba,doors:om,trees:Ns,lanterns:ui,galleries:fo,branches:am,keypoints:vi,labels:Hi};var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),sn=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,mx={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},gm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function xm(n,t){if(!sn(hn.bounds,n,t)&&!sn(gm,n,t)||n<10.58&&!sn(gm,n,t)||hn.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=hn.bridges.find(s=>sn(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(sn(mx,n,t))return null;let i=hn.lawns.find(s=>sn(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Os(n,t){let e=hn.bridges.find(s=>sn(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var zn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function pl(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=zn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var Tn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function ml(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=Tn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var mr={x:60.39,z:-61.95,r:1.88},cn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...mr,columns:Array.from({length:6},(n,t)=>[mr.x+Math.cos(t*Math.PI/3+Math.PI/6)*mr.r,mr.z+Math.sin(t*Math.PI/3+Math.PI/6)*mr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function ff(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,h=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*h)/(l*l+h*h)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-h*f))}return i}function gl(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=cn;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-mr.x,t-mr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>ff(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var _m=cn.eastGate,ni=Object.freeze({approach:{x0:64.39,x1:68.35,z0:_m.z-1.11,z1:_m.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),go=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function xl(n,t){let e=ni,i=e.bridge;if(!go(e.bounds,n,t))return go(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!go(e.approach,e.approach.x1,t))return null;if(go(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return go({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>ff(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function gr(n,t){let e=ni.bridge;if(!go(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var gx=ni.eastGate,Mm=94.46,bm=97.42,df=-82.52,ym=-64.22,vm=(Mm+bm)/2,xr=Object.freeze({entry:gx,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:df+.12,z1:ym-.12}],frame:{west:Mm,east:bm,north:df,south:ym,center:vm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:vm,z:df,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function _l(n,t){let e=xr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var nn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Wn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Xn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function Bs(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],h=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let g=Math.sign(o-l);return nn(r-i,r+i,Math.min(l-g*h,o+g*f),Math.max(l-g*h,o+g*f))}let d=Math.sign(r-c);return nn(Math.min(c-d*h,r+d*f),Math.max(c-d*h,r+d*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var yl=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:nn(16.7,48.2,-.68,17.92),gates:[Wn("n",26.92),Wn("e",4.25),Wn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[nn(18.14,23.93,1.3,7.85),nn(35.35,45.55,1.12,3),nn(33.8,45.55,6.35,9.2)],trees:[Xn(20.3,5.08,1),Xn(38.57,2,2),Xn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:nn(19.2,31.72,10,16.62),door:Wn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:nn(36.03,45.51,11.02,16.53),door:Wn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:nn(9.84,40.02,-43.96,-25.34),gates:[Wn("s",18.25),Wn("e",-36.73),Wn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[nn(11.98,15.92,-32.95,-26.96),nn(21.05,28.42,-32.67,-27.14),nn(33,38.67,-34.51,-27.22),nn(27.5,35.86,-42.42,-38.76)],trees:[Xn(13.71,-29.3,3),Xn(26.45,-29.53,0),Xn(35.29,-31.32,2),Xn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:nn(11.53,25.24,-42.35,-34.62),door:Wn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:nn(68.22,93.49,-49.76,-11.72),gates:[Wn("w",-17.44),Wn("w",-36.73),Wn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[nn(70.14,76.37,-48.12,-39.42),nn(79.8,91.74,-47.62,-38.86),nn(69.53,72.19,-32.22,-22.05),nn(80.04,91.09,-18.96,-13.02)],trees:[Xn(72.57,-44.12,1),Xn(87.87,-43.83,0),Xn(70.69,-27.49,4),Xn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:nn(79.03,91.63,-29.82,-20.3),door:Wn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:nn(53.03,100.29,-94.76,-85.35),gates:[Wn("s",54.34),Wn("s",95.94),Wn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[nn(57.28,69.94,-93.47,-90.96),nn(79.25,92.89,-93.47,-90.96),nn(61.35,71.22,-88.16,-86.29),nn(78.81,91.72,-88.16,-86.29)],trees:[Xn(60.32,-92.05,4),Xn(67.59,-92.07,0),Xn(82.57,-92.06,2),Xn(90.03,-92.03,3),Xn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],pf=[Bs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Bs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Bs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Bs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Bs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Bs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Bs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Bs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],vl=Object.freeze({courts:yl,links:pf}),mf=Object.fromEntries([...yl,...pf,...yl.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),Sm=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),xx=(n,t,e)=>n==="w"||n==="e"?e:t,wm=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(xx(n,e,i)-t.axis)<1.13;function Ml(n,t){for(let e of pf)if(e.arms.some(i=>sn(i,n,t)))return{id:e.id,surface:"stone"};for(let e of yl){let i=e.bounds;if(sn(i,n,t)){if(Sm(i,n,t,.32).some(s=>!e.gates.some(r=>wm(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(sn(nn(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!Sm(r,n,t,.21).every(a=>wm(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>sn(s,n,t))?"grass":"stone"}}}return null}var qn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Pa=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],_r=2.16,_x=Pa.slice(1).map(([n,t],e)=>{let[i,s]=Pa[e],r=e===0?.34:_r,o=e===Pa.length-2?.34:_r;if(n===i){let c=Math.sign(t-s);return qn(n-_r,n+_r,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return qn(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-_r,t+_r)}),gf=qn(240.13,258.53,-104.05,-91.35),yx=qn(241.37,257.24,-112.24,-103.98),vx=qn(240.94,258.05,-107.08,-103.98),Sl=qn(252.56,257.86,-112.33,-107.08),bl=249.34,Ra=254.48,Mx=[{id:"juniorRoomWest",x:243.68,bounds:qn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:qn(246.43,252.56,-112.33,-107.08)}],fi=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),bx=1.51,ks=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:bx,arms:[qn(258.18,275.51,-102.51,-99.49),qn(272.49,275.51,-114.34,-99.49)],bounds:qn(260,285,-134,-114),lawns:[qn(261.12,269.02,-126.44,-115.6),qn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Sx(n,t){let e=ks;if(e.arms.some(s=>sn(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!sn(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>sn(s,n,t))?"grass":"stone"}}var Di=Object.freeze({line:Pa,arms:_x,w:_r,court:gf,room:Sl,threshold:Ra,gallery:vx,courtyardEntry:bl,adjacentRooms:Mx,lawns:[qn(241.66,246.31,-101.98,-94.48),qn(252.03,257.07,-102.72,-101.78),qn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[fi("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),fi("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),fi("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),fi("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),fi("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),fi("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),fi("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),fi("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),fi("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),fi("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),fi("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",bl,gf.z0,"z",1),{...fi("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ra,Sl.z1,"z",0),portal:"quarters"},fi("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),fi("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Pa,[244.7,-95.12],[249.34,-99.7],[bl,gf.z0],[bl,-105.65],[Ra,-105.65],[Ra,Sl.z1]]});function Ia(n,t){let e=Di;if(e.arms.some(r=>sn(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return sn(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:sn(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-ks.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>sn(r,n,t))?"grass":"stone"}:Sx(n,t)}function Em(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!sn(yx,t,e)&&!sn(Sl,t,e)?null:!Ia(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ra,z:-105.74,yaw:0,pitch:-.04}:null}function wl(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Tm(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var za={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:zn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:zn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:Tn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:cn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:cn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:xr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[zn.entries.toCourt.x,0,zn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[Tn.entry.x,0,Tn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[cn.entry.x,0,cn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[cn.eastGate.x,0,cn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[xr.entry.x,0,xr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},wx=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,xf=xm;var xo=(n,t,e)=>Os(n,t)+gr(n,t)+mm(n,t,e);function Mi(n,t,e){return e===!0?zi(n,t)!==null:e===!1&&rf(n,t)&&(zi(n,t)??0)>.19?!1:!!Ia(n,t)||!!Ml(n,t)||!!_l(n,t)||!!xl(n,t)||!!gl(n,t)||!!ml(n,t)||!!pl(n,t)||!!xf(n,t)||za.rooms.gallery.walkable.some(i=>wx(i,n,t))||!!dl(n,t,!0,e)}function Am(n,t,e,i,s=()=>!0,r=!1,o=()=>!0){function a(c,l){let h=zi(c,l),f=r?zi(n,t):null;if(r){if(h!==null&&Math.abs(h-(f??0))<.21){o(c,l,!0,n,t,r)&&(n=c,t=l);return}if((f??0)>.19)return}if(h!==null&&h<.19&&rf(c,l)){o(c,l,!0,n,t,r)&&(n=c,t=l,r=!0);return}Mi(c,l,!1)&&s(c,l)&&o(c,l,!1,n,t,r)&&(n=c,t=l,r=!1)}return a(n+e,t),a(n,t+i),[n,t,r]}function Cm(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function Rm(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,h=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:h,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var La=new Map(ce.keypoints.map(n=>[n.id,n])),Tx=[["north","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F"],["east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F"],["south","\u042E\u0436\u043D\u0430\u044F"],["west","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F"]],Ax={"north-gate":[162,-414,0],"south-gate":[162,534,0],"west-gate":[-210,183,Math.PI/2],"east-gate":[505,183,-Math.PI/2],"north-wall":[208,-424.4,-Math.PI/2,!0],emperor:[0,7.77,Math.PI],"grand-plaza":[162,355,0],"inner-gate":[162,17,0],"taihe-gate":[162,390,Math.PI],bridges:[162,469,Math.PI],"west-palaces":[-14,-234,0],"east-palaces":[254.48,-105.65,0],"imperial-family":[162,-41,0],embankment:[162,592,0]},Cx={northwest:"northwest:service-front","archives-inner":"archives-inner:service-front",kitchen:"kitchen:service-front",workshops:"workshops:service-front","east-service":"east-service:service-front",attendants:"attendants:service-front","guards-west":"guards-west:service-front","west-culture":"west-culture:ritual-front","east-culture":"east-culture:ritual-front",ancestral:"ancestral:ritual-front"},Rx={"north-wall":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434","east-palaces":"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435","west-palaces":"\u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u0446\u043E\u0432",emperor:"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430","imperial-family":"\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u041D\u0435\u0431\u0435\u0441\u043D\u043E\u0439 \u0447\u0438\u0441\u0442\u043E\u0442\u044B",embankment:"\u042E\u0436\u043D\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",bridges:"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043C\u043E\u0441\u0442\u0430\u043C \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B"},Px=[["emperor","emperor:inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440 \u0443 \u043F\u0440\u0443\u0434\u0430",16,-12.95,-Math.PI/2],["emperor","emperor:residence","\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",53.7,-17.44,-Math.PI/2],["emperor","emperor:private","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",56.25,-29.3,0],["emperor","emperor:garden","\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",54.34,-54.39,0],["emperor","emperor:east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",72.58,-66.52,-Math.PI/2],["emperor","emperor:gallery","\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",95.94,-71.7,0],["east-palaces","shin:entrance","\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",244.7,-87.5,0],["east-palaces","shin:waiting","\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-122,0]];function Ix(n,t,e,i){let s=(r,o)=>Mi(r,o,e)&&(!e||zi(r,o)!==null)&&i(r,o,e)&&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([a,c])=>Mi(r+a,o+c,e)&&i(r+a,o+c,e));if(s(n,t))return[n,t];for(let r of[.45,.85,1.3,2,2.7,3.8])for(let o=0;o<16;o++){let a=o*Math.PI/8,c=n+Math.sin(a)*r,l=t+Math.cos(a)*r;if(s(c,l))return[c,l]}return null}function Pm(n,t=()=>!0){if(!!0)return[];let e=new Map(n.map(r=>[r.id,r.title])),i=[];function s(r,o,a,c,l,h=0,f=!1){if(!e.has(r)||![c,l,h].every(Number.isFinite))return;let d=Ix(c,l,f,t);d&&i.push(Object.freeze({id:o,region:r,label:a,x:d[0],z:d[1],yaw:h,wall:f}))}for(let[r,o]of e){let a=La.get(Cx[r]??r),c=Ax[r]??(a&&[a.x,a.z,0]);c&&s(r,r,Rx[r]??o,...c)}for(let r of Px)s(...r);for(let r of ce.ladies){let o=La.get(r.id+":forecourt"),a=La.get(r.id+":back-garden");s(r.wing,r.id+":forecourt",r.name+" \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",o.x,o.z,0),s(r.wing,r.id+":back-garden",r.name+" \xB7 \u0441\u0430\u0434",a.x,a.z,0)}for(let[r,o,a]of[["family-union","\u0414\u0432\u043E\u0440 \u0417\u0430\u043B\u0430 \u0441\u043E\u044E\u0437\u0430",0],["family-empress","\u0414\u0432\u043E\u0440 \u0417\u0435\u043C\u043D\u043E\u0433\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u0438\u044F",0]]){let c=La.get(r);s("imperial-family",r,o,c.x,c.z,a)}for(let[r,o]of Tx){let a=La.get("embankment-"+r);if(r!=="south"&&s("embankment","embankment-"+r,o+" \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",a.x,a.z,r==="north"?Math.PI:r==="east"?Math.PI/2:-Math.PI/2),r==="north")continue;let c=ce.patrol.segments.find(h=>h.id===r),l=c.lo+(c.hi-c.lo)*.52;s("north-wall","wall-"+r,o+" \u0441\u0442\u0435\u043D\u0430",c.axis==="x"?l:c.wall,c.axis==="x"?c.wall:l,c.axis==="x"?-Math.PI/2:Math.PI,!0)}return i}function Im(n,t){let e=Math.max(0,Math.min(1,(t-.84)/.16));return n?5.7:3+2.7*e*e*(3-2*e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Eh="177";var o0=0,nd=1,a0=2;var id=1,Th=2,ls=3,Ss=0,si=1,$e=2,As=0,wr=1,Wo=2,sd=3,rd=4,c0=5,Js=100,l0=101,h0=102,u0=103,f0=104,d0=200,p0=201,m0=202,g0=203,Zl=204,Jl=205,x0=206,_0=207,y0=208,v0=209,M0=210,b0=211,S0=212,w0=213,E0=214,Ah=0,Ch=1,Rh=2,Er=3,Ph=4,Ih=5,zh=6,Lh=7,od=0,T0=1,A0=2,Cs=0,C0=1,R0=2,P0=3,Dh=4,I0=5,z0=6,L0=7;var ad=300,Lr=301,Dr=302,nr=303,Uh=304,Mc=306,Jn=1e3,Zs=1001,$l=1002,pi=1003,D0=1004;var bc=1005;var mi=1006,Nh=1007;var hs=1008;var $i=1009,cd=1010,ld=1011,Xo=1012,Fh=1013,ir=1014,Ki=1015,qo=1016,Oh=1017,Bh=1018,Yo=1020,hd=35902,ud=1021,fd=1022,Fi=1023,Do=1026,Zo=1027,kh=1028,Gh=1029,dd=1030,Vh=1031;var Hh=1033,Sc=33776,wc=33777,Ec=33778,Tc=33779,Wh=35840,Xh=35841,qh=35842,Yh=35843,Zh=36196,Jh=37492,$h=37496,Kh=37808,jh=37809,Qh=37810,tu=37811,eu=37812,nu=37813,iu=37814,su=37815,ru=37816,ou=37817,au=37818,cu=37819,lu=37820,hu=37821,Ac=36492,uu=36494,fu=36495,pd=36283,du=36284,pu=36285,mu=36286;var qa=2300,Kl=2301,Yl=2302,Wf=2400,Xf=2401,qf=2402;var U0=3200,N0=3201;var md=0,F0=1,Rs="",De="srgb",Tr="srgb-linear",Ya="linear",Je="srgb";var Sr=7680;var Yf=519,O0=512,B0=513,k0=514,gd=515,G0=516,V0=517,H0=518,W0=519,Zf=35044;var xd="300 es",rs=2e3,Za=2001;var ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zm=1234567,Va=Math.PI/180,Uo=180/Math.PI;function Ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Ue(n,t,e){return Math.max(t,Math.min(e,n))}function _d(n,t){return(n%t+t)%t}function zx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lx(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function Dx(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function Ux(n,t=1){return t-Math.abs(_d(n,t*2)-t)}function Nx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ox(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bx(n,t){return n+Math.random()*(t-n)}function kx(n){return n*(.5-Math.random())}function Gx(n){n!==void 0&&(zm=n);let t=zm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vx(n){return n*Va}function Hx(n){return n*Uo}function Wx(n){return(n&n-1)===0&&n!==0}function Xx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),g=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*g,a*l);break;case"YXY":n.set(c*g,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*g,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Io(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yd={DEG2RAD:Va,RAD2DEG:Uo,generateUUID:Ur,clamp:Ue,euclideanModulo:_d,mapLinear:zx,inverseLerp:Lx,lerp:Ha,damp:Dx,pingpong:Ux,smoothstep:Nx,smootherstep:Fx,randInt:Ox,randFloat:Bx,randFloatSpread:kx,seededRandom:Gx,degToRad:Vx,radToDeg:Hx,isPowerOfTwo:Wx,ceilPowerOfTwo:Xx,floorPowerOfTwo:qx,setQuaternionFromProperEuler:Yx,normalize:ii,denormalize:Io},jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Es=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=g,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==d||l!==g||h!==x){let p=1-a,m=c*d+l*g+h*x+f*_,E=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let D=Math.sqrt(M),R=Math.atan2(D,m*E);p=Math.sin(p*R)/D,a=Math.sin(a*R)/D}let b=a*E;if(c=c*p+d*b,l=l*p+g*b,h=h*p+x*b,f=f*p+_*b,p===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=D,l*=D,h*=D,f*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*g-l*d,t[e+1]=c*x+h*d+l*f-a*g,t[e+2]=l*x+h*g+a*d-c*f,t[e+3]=h*x-a*f-c*d-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*g*x,this._y=l*g*f-d*h*x,this._z=l*h*x+d*g*f,this._w=l*h*f-d*g*x;break;case"YXZ":this._x=d*h*f+l*g*x,this._y=l*g*f-d*h*x,this._z=l*h*x-d*g*f,this._w=l*h*f+d*g*x;break;case"ZXY":this._x=d*h*f-l*g*x,this._y=l*g*f+d*h*x,this._z=l*h*x+d*g*f,this._w=l*h*f-d*g*x;break;case"ZYX":this._x=d*h*f-l*g*x,this._y=l*g*f+d*h*x,this._z=l*h*x-d*g*f,this._w=l*h*f+d*g*x;break;case"YZX":this._x=d*h*f+l*g*x,this._y=l*g*f+d*h*x,this._z=l*h*x-d*g*f,this._w=l*h*f-d*g*x;break;case"XZY":this._x=d*h*f-l*g*x,this._y=l*g*f-d*h*x,this._z=l*h*x+d*g*f,this._w=l*h*f+d*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*i+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _f.copy(this).projectOnVector(t),this.sub(_f)}reflect(t){return this.sub(_f.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_f=new j,Lm=new Es,Re=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],g=i[5],x=i[8],_=s[0],p=s[3],m=s[6],E=s[1],M=s[4],b=s[7],D=s[2],R=s[5],L=s[8];return r[0]=o*_+a*E+c*D,r[3]=o*p+a*M+c*R,r[6]=o*m+a*b+c*L,r[1]=l*_+h*E+f*D,r[4]=l*p+h*M+f*R,r[7]=l*m+h*b+f*L,r[2]=d*_+g*E+x*D,r[5]=d*p+g*M+x*R,r[8]=d*m+g*b+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,g=l*r-o*c,x=e*f+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=g*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yf.makeScale(t,e)),this}rotate(t){return this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yf=new Re;function vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function X0(){let n=No("canvas");return n.style.display="block",n}var Dm={};function Ar(n){n in Dm||(Dm[n]=!0,console.warn(n))}function q0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Y0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Z0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Um=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zx(){let n={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tr]:{primaries:t,whitePoint:i,transfer:Ya,toXYZ:Um,fromXYZ:Nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:Je,toXYZ:Um,fromXYZ:Nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),n}var ke=Zx();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _o,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_o===void 0&&(_o=No("canvas")),_o.width=t.width,_o.height=t.height;let s=_o.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_o}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bs(e[i]/255)*255):e[i]=bs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jx=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vf(s[o].image)):r.push(vf(s[o]))}else r=vf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $x=0,Mf=new j,$n=class n extends ws{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zs,s=Zs,r=mi,o=hs,a=Fi,c=$i,l=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Ur(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Zs:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Zs:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=ad;$n.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],g=c[5],x=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,b=(g+1)/2,D=(m+1)/2,R=(h+d)/4,L=(f+_)/4,I=(x+p)/4;return M>b&&M>D?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):b>D?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=R/s,r=I/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=L/r,s=I/r),this.set(i,s,r,e),this}let E=Math.sqrt((p-x)*(p-x)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(f-_)/E,this.z=(d-h)/E,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends ws{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new $n(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends Ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ja=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),El.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(t.matrixWorld),this.union(El)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Da),Tl.subVectors(this.max,Da),yo.subVectors(t.a,Da),vo.subVectors(t.b,Da),Mo.subVectors(t.c,Da),Gs.subVectors(vo,yo),Vs.subVectors(Mo,vo),yr.subVectors(yo,Mo);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-yr.z,yr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,yr.z,0,-yr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-yr.y,yr.x,0];return!bf(e,yo,vo,Mo,Tl)||(e=[1,0,0,0,1,0,0,0,1],!bf(e,yo,vo,Mo,Tl))?!1:(Al.crossVectors(Gs,Vs),e=[Al.x,Al.y,Al.z],bf(e,yo,vo,Mo,Tl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new j,new j,new j,new j,new j,new j,new j,new j],Wi=new j,El=new as,yo=new j,vo=new j,Mo=new j,Gs=new j,Vs=new j,yr=new j,Da=new j,Tl=new j,Al=new j,vr=new j;function bf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),c=t.dot(vr),l=e.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kx=new as,Ua=new j,Sf=new j,$s=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(Sf)),this.expandByPoint(Ua.copy(t.center).sub(Sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_s=new j,wf=new j,Cl=new j,Hs=new j,Ef=new j,Rl=new j,Tf=new j,eh=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wf.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Hs.copy(this.origin).sub(wf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),a=Hs.dot(this.direction),c=-Hs.dot(Cl),l=Hs.lengthSq(),h=Math.abs(1-o*o),f,d,g,x;if(h>0)if(f=o*c-a,d=o*a-c,x=r*h,f>=0)if(d>=-x)if(d<=x){let _=1/h;f*=_,d*=_,g=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wf).addScaledVector(Cl,d),g}intersectSphere(t,e){_s.subVectors(t.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,i,s,r){Ef.subVectors(e,t),Rl.subVectors(i,t),Tf.crossVectors(Ef,Rl);let o=this.direction.dot(Tf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hs.subVectors(this.origin,t);let c=a*this.direction.dot(Rl.crossVectors(Hs,Rl));if(c<0)return null;let l=a*this.direction.dot(Ef.cross(Hs));if(l<0||c+l>o)return null;let h=-a*Hs.dot(Tf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,d,g,x,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,g,x,_,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,g,x,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=g,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/bo.setFromMatrixColumn(t,0).length(),r=1/bo.setFromMatrixColumn(t,1).length(),o=1/bo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,g=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=g+x*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,g=c*f,x=l*h,_=l*f;e[0]=d+_*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,g=c*f,x=l*h,_=l*f;e[0]=d-_*a,e[4]=-o*f,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,g=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=x*l-g,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-d*f,e[8]=x*f+g,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*f+x,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*c,g=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=o*h,e[9]=g*f-x,e[2]=x*f-g,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jx,t,Qx)}lookAt(t,e,i){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ws.crossVectors(i,bi),Ws.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ws.crossVectors(i,bi)),Ws.normalize(),Pl.crossVectors(bi,Ws),s[0]=Ws.x,s[4]=Pl.x,s[8]=bi.x,s[1]=Ws.y,s[5]=Pl.y,s[9]=bi.y,s[2]=Ws.z,s[6]=Pl.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],g=i[13],x=i[2],_=i[6],p=i[10],m=i[14],E=i[3],M=i[7],b=i[11],D=i[15],R=s[0],L=s[4],I=s[8],A=s[12],T=s[1],B=s[5],W=s[9],k=s[13],Y=s[2],X=s[6],Z=s[10],ot=s[14],K=s[3],ht=s[7],lt=s[11],St=s[15];return r[0]=o*R+a*T+c*Y+l*K,r[4]=o*L+a*B+c*X+l*ht,r[8]=o*I+a*W+c*Z+l*lt,r[12]=o*A+a*k+c*ot+l*St,r[1]=h*R+f*T+d*Y+g*K,r[5]=h*L+f*B+d*X+g*ht,r[9]=h*I+f*W+d*Z+g*lt,r[13]=h*A+f*k+d*ot+g*St,r[2]=x*R+_*T+p*Y+m*K,r[6]=x*L+_*B+p*X+m*ht,r[10]=x*I+_*W+p*Z+m*lt,r[14]=x*A+_*k+p*ot+m*St,r[3]=E*R+M*T+b*Y+D*K,r[7]=E*L+M*B+b*X+D*ht,r[11]=E*I+M*W+b*Z+D*lt,r[15]=E*A+M*k+b*ot+D*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],g=t[14],x=t[3],_=t[7],p=t[11],m=t[15];return x*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*g-i*c*g)+_*(+e*c*g-e*l*d+r*o*d-s*o*g+s*l*h-r*c*h)+p*(+e*l*f-e*a*g-r*o*f+i*o*g+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],g=t[11],x=t[12],_=t[13],p=t[14],m=t[15],E=f*p*l-_*d*l+_*c*g-a*p*g-f*c*m+a*d*m,M=x*d*l-h*p*l-x*c*g+o*p*g+h*c*m-o*d*m,b=h*_*l-x*f*l+x*a*g-o*_*g-h*a*m+o*f*m,D=x*f*c-h*_*c-x*a*d+o*_*d+h*a*p-o*f*p,R=e*E+i*M+s*b+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=E*L,t[1]=(_*d*r-f*p*r-_*s*g+i*p*g+f*s*m-i*d*m)*L,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*L,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*g-i*c*g)*L,t[4]=M*L,t[5]=(h*p*r-x*d*r+x*s*g-e*p*g-h*s*m+e*d*m)*L,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*m-e*c*m)*L,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*g+e*c*g)*L,t[8]=b*L,t[9]=(x*f*r-h*_*r-x*i*g+e*_*g+h*i*m-e*f*m)*L,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*m+e*a*m)*L,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*g-e*a*g)*L,t[12]=D*L,t[13]=(h*_*s-x*f*s+x*i*d-e*_*d-h*i*p+e*f*p)*L,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*p-e*a*p)*L,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,g=r*h,x=r*f,_=o*h,p=o*f,m=a*f,E=c*l,M=c*h,b=c*f,D=i.x,R=i.y,L=i.z;return s[0]=(1-(_+m))*D,s[1]=(g+b)*D,s[2]=(x-M)*D,s[3]=0,s[4]=(g-b)*R,s[5]=(1-(d+m))*R,s[6]=(p+E)*R,s[7]=0,s[8]=(x+M)*L,s[9]=(p-E)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=bo.set(s[0],s[1],s[2]).length(),o=bo.set(s[4],s[5],s[6]).length(),a=bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xi.copy(this);let l=1/r,h=1/o,f=1/a;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,e.setFromRotationMatrix(Xi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=rs){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(a===rs)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Za)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=rs){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),d=(e+t)*l,g=(i+s)*h,x,_;if(a===rs)x=(o+r)*f,_=-2*f;else if(a===Za)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},bo=new j,Xi=new je,jx=new j(0,0,0),Qx=new j(1,1,1),Ws=new j,Pl=new j,bi=new j,Fm=new je,Om=new Es,Yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Om.setFromEuler(this),this.setFromQuaternion(Om,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t2=0,Bm=new j,So=new Es,ys=new je,Il=new j,Na=new j,e2=new j,n2=new Es,km=new j(1,0,0),Gm=new j(0,1,0),Vm=new j(0,0,1),Hm={type:"added"},i2={type:"removed"},wo={type:"childadded",child:null},Af={type:"childremoved",child:null},pn=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Yi,i=new Es,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Re}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(km,t)}rotateY(t){return this.rotateOnAxis(Gm,t)}rotateZ(t){return this.rotateOnAxis(Vm,t)}translateOnAxis(t,e){return Bm.copy(t).applyQuaternion(this.quaternion),this.position.add(Bm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(km,t)}translateY(t){return this.translateOnAxis(Gm,t)}translateZ(t){return this.translateOnAxis(Vm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Il.copy(t):Il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Na,Il,this.up):ys.lookAt(Il,Na,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),So.setFromRotationMatrix(ys),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hm),wo.child=t,this.dispatchEvent(wo),wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i2),Af.child=t,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hm),wo.child=t,this.dispatchEvent(wo),wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,e2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,n2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new j(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new j,vs=new j,Cf=new j,Ms=new j,Eo=new j,To=new j,Wm=new j,Rf=new j,Pf=new j,If=new j,zf=new Ve,Lf=new Ve,Df=new Ve,Ys=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qi.subVectors(s,e),vs.subVectors(i,e),Cf.subVectors(t,e);let o=qi.dot(qi),a=qi.dot(vs),c=qi.dot(Cf),l=vs.dot(vs),h=vs.dot(Cf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(o,Ms.y),c.addScaledVector(a,Ms.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return zf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),zf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,i),Df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zf,r.x),o.addScaledVector(Lf,r.y),o.addScaledVector(Df,r.z),o}static isFrontFacing(t,e,i,s){return qi.subVectors(i,e),vs.subVectors(t,e),qi.cross(vs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),qi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Eo.subVectors(s,i),To.subVectors(r,i),Rf.subVectors(t,i);let c=Eo.dot(Rf),l=To.dot(Rf);if(c<=0&&l<=0)return e.copy(i);Pf.subVectors(t,s);let h=Eo.dot(Pf),f=To.dot(Pf);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Eo,o);If.subVectors(t,r);let g=Eo.dot(If),x=To.dot(If);if(x>=0&&g<=x)return e.copy(r);let _=g*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(To,a);let p=h*x-g*f;if(p<=0&&f-h>=0&&g-x>=0)return Wm.subVectors(r,s),a=(f-h)/(f-h+(g-x)),e.copy(s).addScaledVector(Wm,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(Eo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Uf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=_d(t,1),e=Ue(e,0,1),i=Ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uf(o,r,t+1/3),this.g=Uf(o,r,t),this.b=Uf(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ke.workingToColorSpace(Zn.copy(this),t),Math.round(Ue(Zn.r*255,0,255))*65536+Math.round(Ue(Zn.g*255,0,255))*256+Math.round(Ue(Zn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=De){ke.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(zl);let i=Ha(Xs.h,zl.h,e),s=Ha(Xs.s,zl.s,e),r=Ha(Xs.l,zl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new Nt;Nt.NAMES=J0;var s2=0,Ks=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=wr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==Js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kn=class extends Ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var En=new j,Ll=new jt,r2=0,di=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Io(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ii(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Io(e,this.array)),e}setX(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Io(e,this.array)),e}setY(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Io(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Io(e,this.array)),e}setW(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),i=ii(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),i=ii(i,this.array),s=ii(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),i=ii(i,this.array),s=ii(s,this.array),r=ii(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zf&&(t.usage=this.usage),t}};var Ka=class extends di{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ja=class extends di{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends di{constructor(t,e,i){super(new Float32Array(t),e,i)}},o2=0,Ui=new je,Nf=new pn,Ao=new j,Si=new as,Fa=new as,Ln=new j,qe=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?ja:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Nf.lookAt(t),Nf.updateMatrix(),this.applyMatrix4(Nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(Si.min,Fa.min),Si.expandByPoint(Ln),Ln.addVectors(Si.max,Fa.max),Si.expandByPoint(Ln)):(Si.expandByPoint(Fa.min),Si.expandByPoint(Fa.max))}Si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ln.fromBufferAttribute(a,l),c&&(Ao.fromBufferAttribute(t,l),Ln.add(Ao)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new j,c[I]=new j;let l=new j,h=new j,f=new j,d=new jt,g=new jt,x=new jt,_=new j,p=new j;function m(I,A,T){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,T),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,T),h.sub(l),f.sub(l),g.sub(d),x.sub(d);let B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(B),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(B),a[I].add(_),a[A].add(_),a[T].add(_),c[I].add(p),c[A].add(p),c[T].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,A=E.length;I<A;++I){let T=E[I],B=T.start,W=T.count;for(let k=B,Y=B+W;k<Y;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new j,b=new j,D=new j,R=new j;function L(I){D.fromBufferAttribute(s,I),R.copy(D);let A=a[I];M.copy(A),M.sub(D.multiplyScalar(D.dot(A))).normalize(),b.crossVectors(R,A);let B=b.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,A=E.length;I<A;++I){let T=E[I],B=T.start,W=T.count;for(let k=B,Y=B+W;k<Y;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new di(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,h=new j,f=new j;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),g=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?g=c[_]*a.data.stride+a.offset:g=c[_]*h;for(let m=0;m<h;m++)d[x++]=l[g++]}return new di(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],g=t(d,i);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let g=l[f];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xm=new je,Mr=new eh,Dl=new $s,qm=new j,Ul=new j,Nl=new j,Fl=new j,Ff=new j,Ol=new j,Ym=new j,Bl=new j,ze=class extends pn{constructor(t=new qe,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ol.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Ff.fromBufferAttribute(f,t),o?Ol.addScaledVector(Ff,h):Ol.addScaledVector(Ff.sub(e),h))}e.add(Ol)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(Dl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Dl,qm)===null||Mr.origin.distanceToSquared(qm)>(t.far-t.near)**2))&&(Xm.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(Xm),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let p=d[x],m=o[p.materialIndex],E=Math.max(p.start,g.start),M=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let b=E,D=M;b<D;b+=3){let R=a.getX(b),L=a.getX(b+1),I=a.getX(b+2);s=kl(this,m,t,i,l,h,f,R,L,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let p=x,m=_;p<m;p+=3){let E=a.getX(p),M=a.getX(p+1),b=a.getX(p+2);s=kl(this,o,t,i,l,h,f,E,M,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let p=d[x],m=o[p.materialIndex],E=Math.max(p.start,g.start),M=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let b=E,D=M;b<D;b+=3){let R=b,L=b+1,I=b+2;s=kl(this,m,t,i,l,h,f,R,L,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let p=x,m=_;p<m;p+=3){let E=p,M=p+1,b=p+2;s=kl(this,o,t,i,l,h,f,E,M,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function a2(n,t,e,i,s,r,o,a){let c;if(t.side===si?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ss,a),c===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Bl);return l<e.near||l>e.far?null:{distance:l,point:Bl.clone(),object:n}}function kl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ul),n.getVertexPosition(c,Nl),n.getVertexPosition(l,Fl);let h=a2(n,t,e,i,Ul,Nl,Fl,Ym);if(h){let f=new j;Ys.getBarycoord(Ym,Ul,Nl,Fl,f),s&&(h.uv=Ys.getInterpolatedAttribute(s,a,c,l,f,new jt)),r&&(h.uv1=Ys.getInterpolatedAttribute(r,a,c,l,f,new jt)),o&&(h.normal=Ys.getInterpolatedAttribute(o,a,c,l,f,new j),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new j,materialIndex:0};Ys.getNormal(Ul,Nl,Fl,d.normal),h.face=d,h.barycoord=f}return h}var js=class n extends qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,g=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2));function x(_,p,m,E,M,b,D,R,L,I,A){let T=b/L,B=D/I,W=b/2,k=D/2,Y=R/2,X=L+1,Z=I+1,ot=0,K=0,ht=new j;for(let lt=0;lt<Z;lt++){let St=lt*B-k;for(let Tt=0;Tt<X;Tt++){let Dt=Tt*T-W;ht[_]=Dt*E,ht[p]=St*M,ht[m]=Y,l.push(ht.x,ht.y,ht.z),ht[_]=0,ht[p]=0,ht[m]=R>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(Tt/L),f.push(1-lt/I),ot+=1}}for(let lt=0;lt<I;lt++)for(let St=0;St<L;St++){let Tt=d+St+X*lt,Dt=d+St+X*(lt+1),ft=d+(St+1)+X*(lt+1),yt=d+(St+1)+X*lt;c.push(Tt,Dt,yt),c.push(Dt,ft,yt),K+=6}a.addGroup(g,K,A),g+=K,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function jn(n){let t={};for(let e=0;e<n.length;e++){let i=Nr(n[e]);for(let s in i)t[s]=i[s]}return t}function c2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Md(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var $0={clone:Nr,merge:jn},l2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends Ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l2,this.fragmentShader=h2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=c2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qs=new j,Zm=new jt,Jm=new jt,Fn=class extends Qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,Zm,Jm),e.subVectors(Jm,Zm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Co=-90,Ro=1,nh=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Co,Ro,t,e);s.layers=this.layers,this.add(s);let r=new Fn(Co,Ro,t,e);r.layers=this.layers,this.add(r);let o=new Fn(Co,Ro,t,e);o.layers=this.layers,this.add(o);let a=new Fn(Co,Ro,t,e);a.layers=this.layers,this.add(a);let c=new Fn(Co,Ro,t,e);c.layers=this.layers,this.add(c);let l=new Fn(Co,Ro,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===rs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},tc=class extends $n{constructor(t=[],e=Lr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ih=class extends os{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:As});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=mi),new nh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},An=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},u2={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,x=.005;l.inputState.pinching&&d>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ec=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nc=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sh=class extends $n{constructor(t=null,e=1,i=1,s,r,o,a,c,l=pi,h=pi,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends di{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Po=new je,$m=new je,Gl=[],Km=new as,f2=new je,Oa=new ze,Ba=new $s,Ts=class extends ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,f2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),Km.copy(t.boundingBox).applyMatrix4(Po),this.boundingBox.union(Km)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),Ba.copy(t.boundingSphere).applyMatrix4(Po),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Po),$m.multiplyMatrices(i,Po),Oa.matrixWorld=$m,Oa.raycast(t,Gl);for(let o=0,a=Gl.length;o<a;o++){let c=Gl[o];c.instanceId=r,c.object=this,e.push(c)}Gl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new sh(new Float32Array(s*this.count),s,this.count,kh,Ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Of=new j,d2=new j,p2=new Re,ss=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Of.subVectors(i,e).cross(d2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Of),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p2.getNormalMatrix(t),s=this.coplanarPoint(Of).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new $s,Vl=new j,Bo=class{constructor(t=new ss,e=new ss,i=new ss,s=new ss,r=new ss,o=new ss){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=rs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],_=s[10],p=s[11],m=s[12],E=s[13],M=s[14],b=s[15];if(i[0].setComponents(c-r,d-l,p-g,b-m).normalize(),i[1].setComponents(c+r,d+l,p+g,b+m).normalize(),i[2].setComponents(c+o,d+h,p+x,b+E).normalize(),i[3].setComponents(c-o,d-h,p-x,b-E).normalize(),i[4].setComponents(c-a,d-f,p-_,b-M).normalize(),e===rs)i[5].setComponents(c+a,d+f,p+_,b+M).normalize();else if(e===Za)i[5].setComponents(a,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){return br.center.set(0,0,0),br.radius=.7071067811865476,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vl.x=s.normal.x>0?t.max.x:t.min.x,Vl.y=s.normal.y>0?t.max.y:t.min.y,Vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fn=class extends $n{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sc=class extends $n{constructor(t,e,i=ir,s,r,o,a=pi,c=pi,l,h=Do,f=1){if(h!==Do&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var rc=class n extends qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,h=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let g=i+f/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class n extends qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],g=[],x=0,_=[],p=i/2,m=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(g,2));function E(){let b=new j,D=new j,R=0,L=(e-t)/i;for(let I=0;I<=r;I++){let A=[],T=I/r,B=T*(e-t)+t;for(let W=0;W<=s;W++){let k=W/s,Y=k*c+a,X=Math.sin(Y),Z=Math.cos(Y);D.x=B*X,D.y=-T*i+p,D.z=B*Z,f.push(D.x,D.y,D.z),b.set(X,L,Z).normalize(),d.push(b.x,b.y,b.z),g.push(k,1-T),A.push(x++)}_.push(A)}for(let I=0;I<s;I++)for(let A=0;A<r;A++){let T=_[A][I],B=_[A+1][I],W=_[A+1][I+1],k=_[A][I+1];(t>0||A!==0)&&(h.push(T,B,k),R+=3),(e>0||A!==r-1)&&(h.push(B,W,k),R+=3)}l.addGroup(m,R,0),m+=R}function M(b){let D=x,R=new jt,L=new j,I=0,A=b===!0?t:e,T=b===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,p*T,0),d.push(0,T,0),g.push(.5,.5),x++;let B=x;for(let W=0;W<=s;W++){let Y=W/s*c+a,X=Math.cos(Y),Z=Math.sin(Y);L.x=A*Z,L.y=p*T,L.z=A*X,f.push(L.x,L.y,L.z),d.push(0,T,0),R.x=X*.5+.5,R.y=Z*.5*T+.5,g.push(R.x,R.y),x++}for(let W=0;W<s;W++){let k=D+W,Y=B+W;b===!0?h.push(Y,Y+1,k):h.push(Y+1,Y,k),I+=3}l.addGroup(m,I,b===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rh=class n extends qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new j,b=new j,D=new j;for(let R=0;R<e.length;R+=3)g(e[R+0],M),g(e[R+1],b),g(e[R+2],D),c(M,b,D,E)}function c(E,M,b,D){let R=D+1,L=[];for(let I=0;I<=R;I++){L[I]=[];let A=E.clone().lerp(b,I/R),T=M.clone().lerp(b,I/R),B=R-I;for(let W=0;W<=B;W++)W===0&&I===R?L[I][W]=A:L[I][W]=A.clone().lerp(T,W/B)}for(let I=0;I<R;I++)for(let A=0;A<2*(R-I)-1;A++){let T=Math.floor(A/2);A%2===0?(d(L[I][T+1]),d(L[I+1][T]),d(L[I][T])):(d(L[I][T+1]),d(L[I+1][T+1]),d(L[I+1][T]))}}function l(E){let M=new j;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(E),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let E=new j;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let b=p(E)/2/Math.PI+.5,D=m(E)/Math.PI+.5;o.push(b,1-D)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){let M=o[E+0],b=o[E+2],D=o[E+4],R=Math.max(M,b,D),L=Math.min(M,b,D);R>.9&&L<.1&&(M<.2&&(o[E+0]+=1),b<.2&&(o[E+2]+=1),D<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function g(E,M){let b=E*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function x(){let E=new j,M=new j,b=new j,D=new j,R=new jt,L=new jt,I=new jt;for(let A=0,T=0;A<r.length;A+=9,T+=6){E.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),R.set(o[T+0],o[T+1]),L.set(o[T+2],o[T+3]),I.set(o[T+4],o[T+5]),D.copy(E).add(M).add(b).divideScalar(3);let B=p(D);_(R,T+0,E,B),_(L,T+2,M,B),_(I,T+4,b,B)}}function _(E,M,b,D){D<0&&E.x===1&&(o[M]=E.x-1),b.x===0&&b.z===0&&(o[M]=D/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,g=(o-h)/d;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new jt:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new j,s=[],r=[],o=[],a=new j,c=new je;for(let g=0;g<=t;g++){let x=g/t;s[g]=this.getTangentAt(x,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ue(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ue(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ko=class extends Ei{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new jt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,g=l-this.aY;c=d*h-g*f+this.aX,l=d*f+g*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oh=class extends ko{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,g=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,g*=h,s(o,a,d,g)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Hl=new j,Bf=new bd,kf=new bd,Gf=new bd,ah=class extends Ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new j){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Hl.subVectors(s[0],s[1]).add(s[0]),l=Hl);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hl),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),g),_=Math.pow(f.distanceToSquared(d),g),p=Math.pow(d.distanceToSquared(h),g);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),Bf.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,x,_,p),kf.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,x,_,p),Gf.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,x,_,p)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),kf.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Gf.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Bf.calc(c),kf.calc(c),Gf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function m2(n,t){let e=1-n;return e*e*t}function g2(n,t){return 2*(1-n)*n*t}function x2(n,t){return n*n*t}function Wa(n,t,e,i){return m2(n,t)+g2(n,e)+x2(n,i)}function _2(n,t){let e=1-n;return e*e*e*t}function y2(n,t){let e=1-n;return 3*e*e*n*t}function v2(n,t){return 3*(1-n)*n*n*t}function M2(n,t){return n*n*n*t}function Xa(n,t,e,i,s){return _2(n,t)+y2(n,e)+v2(n,i)+M2(n,s)}var oc=class extends Ei{constructor(t=new jt,e=new jt,i=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new jt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(t,s.x,r.x,o.x,a.x),Xa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ch=class extends Ei{constructor(t=new j,e=new j,i=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(t,s.x,r.x,o.x,a.x),Xa(t,s.y,r.y,o.y,a.y),Xa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends Ei{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lh=class extends Ei{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Ei{constructor(t=new jt,e=new jt,i=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new jt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hh=class extends Ei{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y),Wa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(jm(a,c.x,l.x,h.x,f.x),jm(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Qm=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:ah,CubicBezierCurve:oc,CubicBezierCurve3:ch,EllipseCurve:ko,LineCurve:ac,LineCurve3:lh,QuadraticBezierCurve:cc,QuadraticBezierCurve3:hh,SplineCurve:lc}),uh=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qm[s.type]().fromJSON(s))}return this}},Cr=class extends uh{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ac(this.currentPoint.clone(),new jt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new cc(this.currentPoint.clone(),new jt(t,e),new jt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new oc(this.currentPoint.clone(),new jt(t,e),new jt(i,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new lc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ko(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Go=class extends Cr{constructor(t){super(t),this.uuid=Ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Cr().fromJSON(s))}return this}};function b2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=K0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=A2(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){let g=n[d],x=n[d+1];g<a&&(a=g),x<c&&(c=x),g>h&&(h=g),x>f&&(f=x)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return hc(r,o,e,a,c,l,0),o}function K0(n,t,e,i,s){let r;if(s===O2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=t0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=t0(o/i|0,n[o],n[o+1],r);return r&&Vo(r,r.next)&&(fc(r),r=r.next),r}function Rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vo(e,e.next)||un(e.prev,e,e.next)===0)){if(fc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function hc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&z2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?w2(n,i,s,r):S2(n)){t.push(c.i,n.i,l.i),fc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=E2(Rr(n),t),hc(n,t,e,i,s,r,2)):o===2&&T2(n,t,e,i,s,r):hc(Rr(n),t,e,i,s,r,1);break}}}function S2(n){let t=n.prev,e=n,i=n.next;if(un(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),g=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=g&&Ga(s,a,r,c,o,l,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function w2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,g=Math.min(a,c,l),x=Math.min(h,f,d),_=Math.max(a,c,l),p=Math.max(h,f,d),m=Jf(g,x,t,e,i),E=Jf(_,p,t,e,i),M=n.prevZ,b=n.nextZ;for(;M&&M.z>=m&&b&&b.z<=E;){if(M.x>=g&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&Ga(a,h,c,f,l,d,M.x,M.y)&&un(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=g&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&Ga(a,h,c,f,l,d,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=g&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&Ga(a,h,c,f,l,d,M.x,M.y)&&un(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=E;){if(b.x>=g&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&Ga(a,h,c,f,l,d,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function E2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Vo(i,s)&&Q0(i,e,e.next,s)&&uc(i,s)&&uc(s,i)&&(t.push(i.i,e.i,s.i),fc(e),fc(e.next),e=n=s),e=e.next}while(e!==n);return Rr(e)}function T2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U2(o,a)){let c=t1(o,a);o=Rr(o,o.next),c=Rr(c,c.next),hc(o,t,e,i,s,r,0),hc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function A2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=K0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(D2(l))}s.sort(C2);for(let r=0;r<s.length;r++)e=R2(s[r],e);return e}function C2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function R2(n,t){let e=P2(n,t);if(!e)return t;let i=t1(e,n);return Rr(i,i.next),Rr(e,e.next)}function P2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Vo(n,e))return e;do{if(Vo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&j0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);uc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&I2(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function I2(n,t){return un(n.prev,n,t.prev)<0&&un(t.next,n,n.next)<0}function z2(n,t,e,i){let s=n;do s.z===0&&(s.z=Jf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L2(s)}function L2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Jf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function D2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function j0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ga(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&j0(n,t,e,i,s,r,o,a)}function U2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!N2(n,t)&&(uc(n,t)&&uc(t,n)&&F2(n,t)&&(un(n.prev,n,t.prev)||un(n,t.prev,t))||Vo(n,t)&&un(n.prev,n,n.next)>0&&un(t.prev,t,t.next)>0)}function un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vo(n,t){return n.x===t.x&&n.y===t.y}function Q0(n,t,e,i){let s=Xl(un(n,t,e)),r=Xl(un(n,t,i)),o=Xl(un(e,i,n)),a=Xl(un(e,i,t));return!!(s!==r&&o!==a||s===0&&Wl(n,e,t)||r===0&&Wl(n,i,t)||o===0&&Wl(e,n,i)||a===0&&Wl(e,t,i))}function Wl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Xl(n){return n>0?1:n<0?-1:0}function N2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Q0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uc(n,t){return un(n.prev,n,n.next)<0?un(n,t,n.next)>=0&&un(n,n.prev,t)>=0:un(n,t,n.prev)<0||un(n,n.next,t)<0}function F2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function t1(n,t){let e=$f(n.i,n.x,n.y),i=$f(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function t0(n,t,e,i){let s=$f(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $f(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Kf=class{static triangulate(t,e,i=2){return b2(t,e,i)}},Lo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];e0(t),n0(i,t);let o=t.length;e.forEach(e0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,n0(i,e[c]);let a=Kf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function e0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function n0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pr=class n extends rh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var On=class n extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,g=[],x=[],_=[],p=[];for(let m=0;m<h;m++){let E=m*d-o;for(let M=0;M<l;M++){let b=M*f-r;x.push(b,-E,0),_.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<a;E++){let M=E+l*m,b=E+l*(m+1),D=E+1+l*(m+1),R=E+1+l*m;g.push(M,b,R),g.push(b,D,R)}this.setIndex(g),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},dc=class n extends qe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/s,g=new j,x=new jt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let m=r+p/i*o;g.x=f*Math.cos(m),g.y=f*Math.sin(m),c.push(g.x,g.y,g.z),l.push(0,0,1),x.x=(g.x/e+1)/2,x.y=(g.y/e+1)/2,h.push(x.x,x.y)}f+=d}for(let _=0;_<s;_++){let p=_*(i+1);for(let m=0;m<i;m++){let E=m+p,M=E,b=E+i+1,D=E+i+2,R=E+1;a.push(M,b,R),a.push(b,D,R)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pc=class n extends qe{constructor(t=new Go([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(o,2));function l(h){let f=s.length/3,d=h.extractPoints(e),g=d.shape,x=d.holes;Lo.isClockWise(g)===!1&&(g=g.reverse());for(let p=0,m=x.length;p<m;p++){let E=x[p];Lo.isClockWise(E)===!0&&(x[p]=E.reverse())}let _=Lo.triangulateShape(g,x);for(let p=0,m=x.length;p<m;p++){let E=x[p];g=g.concat(E)}for(let p=0,m=g.length;p<m;p++){let E=g[p];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let p=0,m=_.length;p<m;p++){let E=_[p],M=E[0]+f,b=E[1]+f,D=E[2]+f;i.push(M,b,D),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return B2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function B2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var cs=class n extends qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new j,d=new j,g=[],x=[],_=[],p=[];for(let m=0;m<=i;m++){let E=[],M=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let D=0;D<=e;D++){let R=D/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(R+b,1-M),E.push(l++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let M=h[m][E+1],b=h[m][E],D=h[m+1][E],R=h[m+1][E+1];(m!==0||o>0)&&g.push(M,b,R),(m!==i-1||c<Math.PI)&&g.push(b,D,R)}this.setIndex(g),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mc=class n extends qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new j,f=new j,d=new j;for(let g=0;g<=i;g++)for(let x=0;x<=s;x++){let _=x/s*r,p=g/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(g/i)}for(let g=1;g<=i;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,p=(s+1)*(g-1)+x-1,m=(s+1)*(g-1)+x,E=(s+1)*g+x;o.push(_,p,E),o.push(p,m,E)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ni=class extends Ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=md,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fh=class extends Ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dh=class extends Ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ql(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function k2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ir=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends Ir{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:r=t,a=2*e-i;break;case qf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xf:o=t,c=2*i-e;break;case qf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),_=x*x,p=_*x,m=-d*p+2*d*_-d*x,E=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*x+1,M=(-1-g)*p+(1.5+g)*_+.5*x,b=g*p-g*_;for(let D=0;D!==a;++D)r[D]=m*o[h+D]+E*o[l+D]+M*o[c+D]+b*o[f+D];return r}},mh=class extends Ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},gh=class extends Ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ql(e,this.TimeBufferType),this.values=ql(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ql(t.times,Array),values:ql(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case Kl:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&k2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,g=f+i;for(let x=0;x!==i;++x){let _=e[f+x];if(_!==e[d+x]||_!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Kl;var Qs=class extends Ti{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=qa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};xh.prototype.ValueTypeName="color";var _h=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};_h.prototype.ValueTypeName="number";var yh=class extends Ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Es.slerpFlat(r,0,o,l-a,o,l,c);return r}},gc=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}};gc.prototype.ValueTypeName="quaternion";gc.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Ti{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=qa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};vh.prototype.ValueTypeName="vector";var jf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Mh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let g=l[f],x=l[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},e1=new Mh,Ho=class{constructor(t){this.manager=t!==void 0?t:e1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var bh=class extends Ho{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=jf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=No("img");function c(){h(),jf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ji=class extends Ho{constructor(t){super(t)}load(t,e,i,s){let r=new $n,o=new bh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},zr=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xc=class extends zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vf=new je,i0=new j,s0=new j,Sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;i0.setFromMatrixPosition(t.matrixWorld),e.position.copy(i0),s0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(s0),e.updateMatrixWorld(),Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var r0=new je,ka=new j,Hf=new j,Qf=class extends Sh{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ka.setFromMatrixPosition(t.matrixWorld),i.position.copy(ka),Hf.copy(i.position),Hf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Hf),i.updateMatrixWorld(),s.makeTranslation(-ka.x,-ka.y,-ka.z),r0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r0)}},_c=class extends zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends Qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},td=class extends Sh{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new td}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},vc=class extends zr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var wh=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Sd="\\[\\]\\.:\\/",G2=new RegExp("["+Sd+"]","g"),wd="[^"+Sd+"]",V2="[^"+Sd.replace("\\.","")+"]",H2=/((?:WC+[\/:])*)/.source.replace("WC",wd),W2=/(WCOD+)?/.source.replace("WCOD",V2),X2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),q2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),Y2=new RegExp("^"+H2+W2+X2+q2+"$"),Z2=["material","materials","bones","map"],ed=class{constructor(t,e,i){let s=i||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},rn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G2,"")}static parseTrackName(t){let e=Y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Z2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=ed;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BS=new Float32Array(1);function Ed(n,t,e,i){let s=J2(i);switch(e){case ud:return n*t;case kh:return n*t/s.components*s.byteLength;case Gh:return n*t/s.components*s.byteLength;case dd:return n*t*2/s.components*s.byteLength;case Vh:return n*t*2/s.components*s.byteLength;case fd:return n*t*3/s.components*s.byteLength;case Fi:return n*t*4/s.components*s.byteLength;case Hh:return n*t*4/s.components*s.byteLength;case Sc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xh:case Yh:return Math.max(n,16)*Math.max(t,8)/4;case Wh:case qh:return Math.max(n,8)*Math.max(t,8)/2;case Zh:case Jh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ac:case uu:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pd:case du:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pu:case mu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J2(n){switch(n){case $i:case cd:return{byteLength:1,components:1};case Xo:case ld:case qo:return{byteLength:2,components:1};case Oh:case Bh:return{byteLength:2,components:4};case ir:case Fh:case Ki:return{byteLength:4,components:1};case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function E1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $2(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((g,x)=>g.start-x.start);let d=0;for(let g=1;g<f.length;g++){let x=f[d],_=f[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,f[d]=_)}f.length=d+1;for(let g=0,x=f.length;g<x;g++){let _=f[g];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var K2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,M_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b_=`vec3 transformedNormal = objectNormal;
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
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A_="gl_FragColor = linearToOutputTexel( gl_FragColor );",C_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O_=`#ifdef USE_GRADIENTMAP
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
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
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
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z_=`PhysicalMaterial material;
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
#endif`,J_=`struct PhysicalMaterial {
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
}`,$_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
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
#endif`,vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:K2,alphahash_pars_fragment:j2,alphamap_fragment:Q2,alphamap_pars_fragment:t_,alphatest_fragment:e_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:r_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:c_,bsdfs:l_,iridescence_fragment:h_,bumpmap_pars_fragment:u_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:d_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:x_,color_pars_vertex:__,color_vertex:y_,common:v_,cube_uv_reflection_fragment:M_,defaultnormal_vertex:b_,displacementmap_pars_vertex:S_,displacementmap_vertex:w_,emissivemap_fragment:E_,emissivemap_pars_fragment:T_,colorspace_fragment:A_,colorspace_pars_fragment:C_,envmap_fragment:R_,envmap_common_pars_fragment:P_,envmap_pars_fragment:I_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:H_,envmap_vertex:L_,fog_vertex:D_,fog_pars_vertex:U_,fog_fragment:N_,fog_pars_fragment:F_,gradientmap_pars_fragment:O_,lightmap_pars_fragment:B_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:G_,lights_pars_begin:V_,lights_toon_fragment:W_,lights_toon_pars_fragment:X_,lights_phong_fragment:q_,lights_phong_pars_fragment:Y_,lights_physical_fragment:Z_,lights_physical_pars_fragment:J_,lights_fragment_begin:$_,lights_fragment_maps:K_,lights_fragment_end:j_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:sy,map_particle_fragment:ry,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:cy,morphinstance_vertex:ly,morphcolor_vertex:hy,morphnormal_vertex:uy,morphtarget_pars_vertex:fy,morphtarget_vertex:dy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:xy,normal_vertex:_y,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:vy,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:by,iridescence_pars_fragment:Sy,opaque_fragment:wy,packing:Ey,premultiplied_alpha_fragment:Ty,project_vertex:Ay,dithering_fragment:Cy,dithering_pars_fragment:Ry,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Ly,shadowmap_vertex:Dy,shadowmask_pars_fragment:Uy,skinbase_vertex:Ny,skinning_pars_vertex:Fy,skinning_vertex:Oy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:Gy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Hy,transmission_fragment:Wy,transmission_pars_fragment:Xy,uv_pars_fragment:qy,uv_pars_vertex:Yy,uv_vertex:Zy,worldpos_vertex:Jy,background_vert:$y,background_frag:Ky,backgroundCube_vert:jy,backgroundCube_frag:Qy,cube_vert:tv,cube_frag:ev,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:sv,distanceRGBA_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:cv,linedashed_frag:lv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:_v,meshphong_frag:yv,meshphysical_vert:vv,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Ev,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Cv,sprite_frag:Rv},Wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},us={basic:{uniforms:jn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:jn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:jn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:jn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:jn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:jn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:jn([Wt.points,Wt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:jn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:jn([Wt.common,Wt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:jn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:jn([Wt.sprite,Wt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:jn([Wt.common,Wt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:jn([Wt.lights,Wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};us.physical={uniforms:jn([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var gu={r:0,b:0,g:0},Fr=new Yi,Pv=new je;function Iv(n,t,e,i,s,r,o){let a=new Nt(0),c=r===!0?0:1,l,h,f=null,d=0,g=null;function x(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function _(M){let b=!1,D=x(M);D===null?m(a,c):D&&D.isColor&&(m(D,1),b=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,b){let D=x(b);D&&(D.isCubeTexture||D.mapping===Mc)?(h===void 0&&(h=new ze(new js(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Nr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fr.copy(b.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Fr)),h.material.toneMapped=ke.getTransfer(D.colorSpace)!==Je,(f!==D||d!==D.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,f=D,d=D.version,g=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new ze(new On(2,2),new Zi({name:"BackgroundMaterial",uniforms:Nr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ke.getTransfer(D.colorSpace)!==Je,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||d!==D.version||g!==n.toneMapping)&&(l.material.needsUpdate=!0,f=D,d=D.version,g=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(gu,Md(n)),i.buffers.color.setClear(gu.r,gu.g,gu.b,b,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:p,dispose:E}}function zv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(T,B,W,k,Y){let X=!1,Z=f(k,W,B);r!==Z&&(r=Z,l(r.object)),X=g(T,k,W,Y),X&&x(T,k,W,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(T,B,W,k),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function f(T,B,W){let k=W.wireframe===!0,Y=i[T.id];Y===void 0&&(Y={},i[T.id]=Y);let X=Y[B.id];X===void 0&&(X={},Y[B.id]=X);let Z=X[k];return Z===void 0&&(Z=d(c()),X[k]=Z),Z}function d(T){let B=[],W=[],k=[];for(let Y=0;Y<e;Y++)B[Y]=0,W[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:k,object:T,attributes:{},index:null}}function g(T,B,W,k){let Y=r.attributes,X=B.attributes,Z=0,ot=W.getAttributes();for(let K in ot)if(ot[K].location>=0){let lt=Y[K],St=X[K];if(St===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(St=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(St=T.instanceColor)),lt===void 0||lt.attribute!==St||St&&lt.data!==St.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function x(T,B,W,k){let Y={},X=B.attributes,Z=0,ot=W.getAttributes();for(let K in ot)if(ot[K].location>=0){let lt=X[K];lt===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(lt=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(lt=T.instanceColor));let St={};St.attribute=lt,lt&&lt.data&&(St.data=lt.data),Y[K]=St,Z++}r.attributes=Y,r.attributesNum=Z,r.index=k}function _(){let T=r.newAttributes;for(let B=0,W=T.length;B<W;B++)T[B]=0}function p(T){m(T,0)}function m(T,B){let W=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;W[T]=1,k[T]===0&&(n.enableVertexAttribArray(T),k[T]=1),Y[T]!==B&&(n.vertexAttribDivisor(T,B),Y[T]=B)}function E(){let T=r.newAttributes,B=r.enabledAttributes;for(let W=0,k=B.length;W<k;W++)B[W]!==T[W]&&(n.disableVertexAttribArray(W),B[W]=0)}function M(T,B,W,k,Y,X,Z){Z===!0?n.vertexAttribIPointer(T,B,W,Y,X):n.vertexAttribPointer(T,B,W,k,Y,X)}function b(T,B,W,k){_();let Y=k.attributes,X=W.getAttributes(),Z=B.defaultAttributeValues;for(let ot in X){let K=X[ot];if(K.location>=0){let ht=Y[ot];if(ht===void 0&&(ot==="instanceMatrix"&&T.instanceMatrix&&(ht=T.instanceMatrix),ot==="instanceColor"&&T.instanceColor&&(ht=T.instanceColor)),ht!==void 0){let lt=ht.normalized,St=ht.itemSize,Tt=t.get(ht);if(Tt===void 0)continue;let Dt=Tt.buffer,ft=Tt.type,yt=Tt.bytesPerElement,Ut=ft===n.INT||ft===n.UNSIGNED_INT||ht.gpuType===Fh;if(ht.isInterleavedBufferAttribute){let at=ht.data,Vt=at.stride,qt=ht.offset;if(at.isInstancedInterleavedBuffer){for(let Yt=0;Yt<K.locationSize;Yt++)m(K.location+Yt,at.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Yt=0;Yt<K.locationSize;Yt++)p(K.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Yt=0;Yt<K.locationSize;Yt++)M(K.location+Yt,St/K.locationSize,ft,lt,Vt*yt,(qt+St/K.locationSize*Yt)*yt,Ut)}else{if(ht.isInstancedBufferAttribute){for(let at=0;at<K.locationSize;at++)m(K.location+at,ht.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let at=0;at<K.locationSize;at++)p(K.location+at);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let at=0;at<K.locationSize;at++)M(K.location+at,St/K.locationSize,ft,lt,St*yt,St/K.locationSize*at*yt,Ut)}}else if(Z!==void 0){let lt=Z[ot];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(K.location,lt);break;case 3:n.vertexAttrib3fv(K.location,lt);break;case 4:n.vertexAttrib4fv(K.location,lt);break;default:n.vertexAttrib1fv(K.location,lt)}}}}E()}function D(){I();for(let T in i){let B=i[T];for(let W in B){let k=B[W];for(let Y in k)h(k[Y].object),delete k[Y];delete B[W]}delete i[T]}}function R(T){if(i[T.id]===void 0)return;let B=i[T.id];for(let W in B){let k=B[W];for(let Y in k)h(k[Y].object),delete k[Y];delete B[W]}delete i[T.id]}function L(T){for(let B in i){let W=i[B];if(W[T.id]===void 0)continue;let k=W[T.id];for(let Y in k)h(k[Y].object),delete k[Y];delete W[T.id]}}function I(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function Lv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];e.update(g,i,1)}function c(l,h,f,d){if(f===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{g.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let x=0;for(let _=0;_<f;_++)x+=h[_]*d[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Fi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let I=L===qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==$i&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ki&&!I)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:D,maxSamples:R}}function Uv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ss,a=new Re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,g){let x=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let E=r?0:i,M=E*4,b=m.clippingState||null;c.value=b,b=h(x,d,M,g);for(let D=0;D!==M;++D)b[D]=e[D];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,g,x){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let m=g+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,b=g;M!==_;++M,b+=4)o.copy(f[M]).applyMatrix4(E,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Nv(n){let t=new WeakMap;function e(o,a){return a===nr?o.mapping=Lr:a===Uh&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nr||a===Uh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ih(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $o=4,n1=[.125,.215,.35,.446,.526,.582],kr=20,Td=new yc,i1=new Nt,Ad=null,Cd=0,Rd=0,Pd=!1,Br=(1+Math.sqrt(5))/2,Jo=1/Br,s1=[new j(-Br,Jo,0),new j(Br,Jo,0),new j(-Jo,0,Br),new j(Jo,0,Br),new j(0,Br,-Jo),new j(0,Br,Jo),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Fv=new j,yu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Fv}=r;Ad=this._renderer.getRenderTarget(),Cd=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ad,Cd,Rd),this._renderer.xr.enabled=Pd,t.scissorTest=!1,xu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ad=this._renderer.getRenderTarget(),Cd=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:qo,format:Fi,colorSpace:Tr,depthBuffer:!1},s=r1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r1(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Bv(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,Td)}_sceneToCubeUV(t,e,i,s,r){let c=new Fn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(i1),f.toneMapping=Cs,f.autoClear=!1;let x=new Kn({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),_=new ze(new js,x),p=!1,m=t.background;m?m.isColor&&(x.color.copy(m),t.background=null,p=!0):(x.color.copy(i1),p=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):M===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let b=this._cubeSize;xu(s,M*b,E>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(_,c),f.render(t,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=g,f.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Lr||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=a1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Td)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=s1[(s-r-1)%s1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ze(this._lodPlanes[s],l),d=l.uniforms,g=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*kr-1),_=r/x,p=isFinite(r)?1+Math.floor(h*_):kr;p>kr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${kr}`);let m=[],E=0;for(let L=0;L<kr;++L){let I=L/_,A=Math.exp(-I*I/2);m.push(A),L===0?E+=A:L<p&&(E+=2*A)}for(let L=0;L<m.length;L++)m[L]=m[L]/E;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let b=this._sizeLods[s],D=3*b*(s>M-$o?s-M+$o:0),R=4*(this._cubeSize-b);xu(e,D,R,3*b,2*b),c.setRenderTarget(e),c.render(f,Td)}};function Ov(n){let t=[],e=[],i=[],s=n,r=n-$o+1+n1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-$o?c=n1[o-n+$o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],g=6,x=6,_=3,p=2,m=1,E=new Float32Array(_*x*g),M=new Float32Array(p*x*g),b=new Float32Array(m*x*g);for(let R=0;R<g;R++){let L=R%3*2/3-1,I=R>2?0:-1,A=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];E.set(A,_*x*R),M.set(d,p*x*R);let T=[R,R,R,R,R,R];b.set(T,m*x*R)}let D=new qe;D.setAttribute("position",new di(E,_)),D.setAttribute("uv",new di(M,p)),D.setAttribute("faceIndex",new di(b,m)),t.push(D),s>$o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function r1(n,t,e){let i=new os(n,t,e);return i.texture.mapping=Mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xu(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bv(n,t,e){let i=new Float32Array(kr),s=new j(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kd(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function o1(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kd(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function a1(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function kd(){return`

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
	`}function kv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===nr||c===Uh,h=c===Lr||c===Dr;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yu(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let g=a.image;return l&&g&&g.height>0||h&&g&&s(g)?(e===null&&(e=new yu(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Gv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vv(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER)}function l(f){let d=[],g=f.index,x=f.attributes.position,_=0;if(g!==null){let E=g.array;_=g.version;for(let M=0,b=E.length;M<b;M+=3){let D=E[M+0],R=E[M+1],L=E[M+2];d.push(D,R,R,L,L,D)}}else if(x!==void 0){let E=x.array;_=x.version;for(let M=0,b=E.length/3-1;M<b;M+=3){let D=M+0,R=M+1,L=M+2;d.push(D,R,R,L,L,D)}}else return;let p=new(vd(d)?ja:Ka)(d,1);p.version=_;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){let d=r.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Hv(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,g){n.drawElements(i,g,r,d*o),e.update(g,i,1)}function l(d,g,x){x!==0&&(n.drawElementsInstanced(i,g,r,d*o,x),e.update(g,i,x))}function h(d,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,d,0,x);let p=0;for(let m=0;m<x;m++)p+=g[m];e.update(p,i,1)}function f(d,g,x,_){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,g[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,g,0,r,d,0,_,0,x);let m=0;for(let E=0;E<x;E++)m+=g[E]*_[E];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let A=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;g===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,D=1;b>t.maxTextureSize&&(D=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*D*4*f),L=new Ja(R,b,D,f);L.type=Ki,L.needsUpdate=!0;let I=M*4;for(let T=0;T<f;T++){let B=p[T],W=m[T],k=E[T],Y=b*D*4*T;for(let X=0;X<B.count;X++){let Z=X*I;g===!0&&(s.fromBufferAttribute(B,X),R[Y+Z+0]=s.x,R[Y+Z+1]=s.y,R[Y+Z+2]=s.z,R[Y+Z+3]=0),x===!0&&(s.fromBufferAttribute(W,X),R[Y+Z+4]=s.x,R[Y+Z+5]=s.y,R[Y+Z+6]=s.z,R[Y+Z+7]=0),_===!0&&(s.fromBufferAttribute(k,X),R[Y+Z+8]=s.x,R[Y+Z+9]=s.y,R[Y+Z+10]=s.z,R[Y+Z+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:L,size:new jt(b,D)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let _=0;_<l.length;_++)g+=l[_];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function qv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var T1=new $n,c1=new sc(1,1),A1=new Ja,C1=new th,R1=new tc,l1=[],h1=[],u1=new Float32Array(16),f1=new Float32Array(9),d1=new Float32Array(4);function jo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=l1[s];if(r===void 0&&(r=new Float32Array(s),l1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mu(n,t){let e=h1[t];e===void 0&&(e=new Int32Array(t),h1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),Rn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),Rn(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),Rn(e,t)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,i))return;d1.set(i),n.uniformMatrix2fv(this.addr,!1,d1),Rn(e,i)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,i))return;f1.set(i),n.uniformMatrix3fv(this.addr,!1,f1),Rn(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,i))return;u1.set(i),n.uniformMatrix4fv(this.addr,!1,u1),Rn(e,i)}}function tM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),Rn(e,t)}}function nM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),Rn(e,t)}}function iM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),Rn(e,t)}}function sM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),Rn(e,t)}}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),Rn(e,t)}}function aM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),Rn(e,t)}}function cM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(c1.compareFunction=gd,r=c1):r=T1,e.setTexture2D(t||r,s)}function lM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||C1,s)}function hM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||R1,s)}function uM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||A1,s)}function fM(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return $v;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(n,t){n.uniform1fv(this.addr,t)}function pM(n,t){let e=jo(t,this.size,2);n.uniform2fv(this.addr,e)}function mM(n,t){let e=jo(t,this.size,3);n.uniform3fv(this.addr,e)}function gM(n,t){let e=jo(t,this.size,4);n.uniform4fv(this.addr,e)}function xM(n,t){let e=jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _M(n,t){let e=jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yM(n,t){let e=jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vM(n,t){n.uniform1iv(this.addr,t)}function MM(n,t){n.uniform2iv(this.addr,t)}function bM(n,t){n.uniform3iv(this.addr,t)}function SM(n,t){n.uniform4iv(this.addr,t)}function wM(n,t){n.uniform1uiv(this.addr,t)}function EM(n,t){n.uniform2uiv(this.addr,t)}function TM(n,t){n.uniform3uiv(this.addr,t)}function AM(n,t){n.uniform4uiv(this.addr,t)}function CM(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||T1,r[o])}function RM(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||C1,r[o])}function PM(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||R1,r[o])}function IM(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||A1,r[o])}function zM(n){switch(n){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return MM;case 35668:case 35672:return bM;case 35669:case 35673:return SM;case 5125:return wM;case 36294:return EM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return IM}}var zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fM(e.type)}},Ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zM(e.type)}},Dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Id=/(\w+)(\])?(\[|\.)?/g;function p1(n,t){n.seq.push(t),n.map[t.id]=t}function LM(n,t,e){let i=n.name,s=i.length;for(Id.lastIndex=0;;){let r=Id.exec(i),o=Id.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){p1(e,l===void 0?new zd(a,n,t):new Ld(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Dd(a),p1(e,f)),e=f}}}var Ko=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);LM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function m1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var DM=37297,UM=0;function NM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var g1=new Re;function FM(n){ke._getMatrix(g1,ke.workingColorSpace,n);let t=`mat3( ${g1.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case Ya:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function x1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+NM(n.getShaderSource(t),o)}else return s}function OM(n,t){let e=FM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function BM(n,t){let e;switch(t){case C0:e="Linear";break;case R0:e="Reinhard";break;case P0:e="Cineon";break;case Dh:e="ACESFilmic";break;case z0:e="AgX";break;case L0:e="Neutral";break;case I0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _u=new j;function kM(){ke.getLuminanceCoefficients(_u);let n=_u.x.toFixed(4),t=_u.y.toFixed(4),e=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function VM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function HM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cc(n){return n!==""}function _1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function y1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(n){return n.replace(WM,qM)}var XM=new Map;function qM(n,t){let e=Le[t];if(e===void 0){let i=XM.get(t);if(i!==void 0)e=Le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ud(e)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(n){return n.replace(YM,ZM)}function ZM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function JM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ls&&(t="SHADOWMAP_TYPE_VSM"),t}function $M(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Dr:t="ENVMAP_TYPE_CUBE";break;case Mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function KM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Dr:t="ENVMAP_MODE_REFRACTION";break}return t}function jM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case od:t="ENVMAP_BLENDING_MULTIPLY";break;case T0:t="ENVMAP_BLENDING_MIX";break;case A0:t="ENVMAP_BLENDING_ADD";break}return t}function QM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function tb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=JM(e),l=$M(e),h=KM(e),f=jM(e),d=QM(e),g=GM(e),x=VM(r),_=s.createProgram(),p,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cc).join(`
`),m.length>0&&(m+=`
`)):(p=[M1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),m=[M1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cs?"#define TONE_MAPPING":"",e.toneMapping!==Cs?Le.tonemapping_pars_fragment:"",e.toneMapping!==Cs?BM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,OM("linearToOutputTexel",e.outputColorSpace),kM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cc).join(`
`)),o=Ud(o),o=_1(o,e),o=y1(o,e),a=Ud(a),a=_1(a,e),a=y1(a,e),o=v1(o),a=v1(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=E+p+o,b=E+m+a,D=m1(s,s.VERTEX_SHADER,M),R=m1(s,s.FRAGMENT_SHADER,b);s.attachShader(_,D),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(B){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(D).trim(),Y=s.getShaderInfoLog(R).trim(),X=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,D,R);else{let ot=x1(s,D,"vertex"),K=x1(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+ot+`
`+K)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||Y==="")&&(Z=!1);Z&&(B.diagnostics={runnable:X,programLog:W,vertexShader:{log:k,prefix:p},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(D),s.deleteShader(R),I=new Ko(s,_),A=HM(s,_)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,DM)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=UM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}var eb=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Fd(t),e.set(t,i)),i}},Fd=class{constructor(t){this.id=eb++,this.code=t,this.usedTimes=0}};function nb(n,t,e,i,s,r,o){let a=new $a,c=new Nd,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,T,B,W,k){let Y=W.fog,X=k.geometry,Z=A.isMeshStandardMaterial?W.environment:null,ot=(A.isMeshStandardMaterial?e:t).get(A.envMap||Z),K=ot&&ot.mapping===Mc?ot.image.height:null,ht=x[A.type];A.precision!==null&&(g=s.getMaxPrecision(A.precision),g!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=lt!==void 0?lt.length:0,Tt=0;X.morphAttributes.position!==void 0&&(Tt=1),X.morphAttributes.normal!==void 0&&(Tt=2),X.morphAttributes.color!==void 0&&(Tt=3);let Dt,ft,yt,Ut;if(ht){let Pe=us[ht];Dt=Pe.vertexShader,ft=Pe.fragmentShader}else Dt=A.vertexShader,ft=A.fragmentShader,c.update(A),yt=c.getVertexShaderID(A),Ut=c.getFragmentShaderID(A);let at=n.getRenderTarget(),Vt=n.state.buffers.depth.getReversed(),qt=k.isInstancedMesh===!0,Yt=k.isBatchedMesh===!0,ae=!!A.map,Ae=!!A.matcap,we=!!ot,J=!!A.aoMap,tn=!!A.lightMap,Me=!!A.bumpMap,Ht=!!A.normalMap,Qt=!!A.displacementMap,ue=!!A.emissiveMap,se=!!A.metalnessMap,pe=!!A.roughnessMap,Ye=A.anisotropy>0,H=A.clearcoat>0,P=A.dispersion>0,rt=A.iridescence>0,dt=A.sheen>0,At=A.transmission>0,xt=Ye&&!!A.anisotropyMap,Xt=H&&!!A.clearcoatMap,Lt=H&&!!A.clearcoatNormalMap,Ft=H&&!!A.clearcoatRoughnessMap,oe=rt&&!!A.iridescenceMap,Et=rt&&!!A.iridescenceThicknessMap,$t=dt&&!!A.sheenColorMap,me=dt&&!!A.sheenRoughnessMap,le=!!A.specularMap,kt=!!A.specularColorMap,fe=!!A.specularIntensityMap,Q=At&&!!A.transmissionMap,Ot=At&&!!A.thicknessMap,Rt=!!A.gradientMap,Zt=!!A.alphaMap,Pt=A.alphaTest>0,vt=!!A.alphaHash,ne=!!A.extensions,ve=Cs;A.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ve=n.toneMapping);let He={shaderID:ht,shaderType:A.type,shaderName:A.name,vertexShader:Dt,fragmentShader:ft,defines:A.defines,customVertexShaderID:yt,customFragmentShaderID:Ut,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:Yt,batchingColor:Yt&&k._colorsTexture!==null,instancing:qt,instancingColor:qt&&k.instanceColor!==null,instancingMorph:qt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Tr,alphaToCoverage:!!A.alphaToCoverage,map:ae,matcap:Ae,envMap:we,envMapMode:we&&ot.mapping,envMapCubeUVHeight:K,aoMap:J,lightMap:tn,bumpMap:Me,normalMap:Ht,displacementMap:d&&Qt,emissiveMap:ue,normalMapObjectSpace:Ht&&A.normalMapType===F0,normalMapTangentSpace:Ht&&A.normalMapType===md,metalnessMap:se,roughnessMap:pe,anisotropy:Ye,anisotropyMap:xt,clearcoat:H,clearcoatMap:Xt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Ft,dispersion:P,iridescence:rt,iridescenceMap:oe,iridescenceThicknessMap:Et,sheen:dt,sheenColorMap:$t,sheenRoughnessMap:me,specularMap:le,specularColorMap:kt,specularIntensityMap:fe,transmission:At,transmissionMap:Q,thicknessMap:Ot,gradientMap:Rt,opaque:A.transparent===!1&&A.blending===wr&&A.alphaToCoverage===!1,alphaMap:Zt,alphaTest:Pt,alphaHash:vt,combine:A.combine,mapUv:ae&&_(A.map.channel),aoMapUv:J&&_(A.aoMap.channel),lightMapUv:tn&&_(A.lightMap.channel),bumpMapUv:Me&&_(A.bumpMap.channel),normalMapUv:Ht&&_(A.normalMap.channel),displacementMapUv:Qt&&_(A.displacementMap.channel),emissiveMapUv:ue&&_(A.emissiveMap.channel),metalnessMapUv:se&&_(A.metalnessMap.channel),roughnessMapUv:pe&&_(A.roughnessMap.channel),anisotropyMapUv:xt&&_(A.anisotropyMap.channel),clearcoatMapUv:Xt&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(A.sheenRoughnessMap.channel),specularMapUv:le&&_(A.specularMap.channel),specularColorMapUv:kt&&_(A.specularColorMap.channel),specularIntensityMapUv:fe&&_(A.specularIntensityMap.channel),transmissionMapUv:Q&&_(A.transmissionMap.channel),thicknessMapUv:Ot&&_(A.thicknessMap.channel),alphaMapUv:Zt&&_(A.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ht||Ye),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(ae||Zt),fog:!!Y,useFog:A.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Vt,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Tt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:ae&&A.map.isVideoTexture===!0&&ke.getTransfer(A.map.colorSpace)===Je,decodeVideoTextureEmissive:ue&&A.emissiveMap.isVideoTexture===!0&&ke.getTransfer(A.emissiveMap.colorSpace)===Je,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===$e,flipSided:A.side===si,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ne&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&A.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function m(A){let T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(let B in A.defines)T.push(B),T.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(E(T,A),M(T,A),T.push(n.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function E(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function M(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function b(A){let T=x[A.type],B;if(T){let W=us[T];B=$0.clone(W.uniforms)}else B=A.uniforms;return B}function D(A,T){let B;for(let W=0,k=h.length;W<k;W++){let Y=h[W];if(Y.cacheKey===T){B=Y,++B.usedTimes;break}}return B===void 0&&(B=new tb(n,T,A,r),h.push(B)),B}function R(A){if(--A.usedTimes===0){let T=h.indexOf(A);h[T]=h[h.length-1],h.pop(),A.destroy()}}function L(A){c.remove(A)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:D,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:I}}function ib(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function sb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function b1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function S1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,g,x,_,p){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:g,groupOrder:x,renderOrder:f.renderOrder,z:_,group:p},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=g,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=_,m.group=p),t++,m}function a(f,d,g,x,_,p){let m=o(f,d,g,x,_,p);g.transmission>0?i.push(m):g.transparent===!0?s.push(m):e.push(m)}function c(f,d,g,x,_,p){let m=o(f,d,g,x,_,p);g.transmission>0?i.unshift(m):g.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||sb),i.length>1&&i.sort(d||b1),s.length>1&&s.sort(d||b1)}function h(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function rb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new S1,n.set(i,[o])):s>=r.length?(o=new S1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ob(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new Nt};break;case"SpotLight":e={position:new j,direction:new j,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function ab(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var cb=0;function lb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hb(n){let t=new ob,e=ab(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new j);let s=new j,r=new je,o=new je;function a(l){let h=0,f=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let g=0,x=0,_=0,p=0,m=0,E=0,M=0,b=0,D=0,R=0,L=0;l.sort(lb);for(let A=0,T=l.length;A<T;A++){let B=l[A],W=B.color,k=B.intensity,Y=B.distance,X=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=W.r*k,f+=W.g*k,d+=W.b*k;else if(B.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(B.sh.coefficients[Z],k);L++}else if(B.isDirectionalLight){let Z=t.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ot=B.shadow,K=e.get(B);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=B.shadow.matrix,E++}i.directional[g]=Z,g++}else if(B.isSpotLight){let Z=t.get(B);Z.position.setFromMatrixPosition(B.matrixWorld),Z.color.copy(W).multiplyScalar(k),Z.distance=Y,Z.coneCos=Math.cos(B.angle),Z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Z.decay=B.decay,i.spot[_]=Z;let ot=B.shadow;if(B.map&&(i.spotLightMap[D]=B.map,D++,ot.updateMatrices(B),B.castShadow&&R++),i.spotLightMatrix[_]=ot.matrix,B.castShadow){let K=e.get(B);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=X,b++}_++}else if(B.isRectAreaLight){let Z=t.get(B);Z.color.copy(W).multiplyScalar(k),Z.halfWidth.set(B.width*.5,0,0),Z.halfHeight.set(0,B.height*.5,0),i.rectArea[p]=Z,p++}else if(B.isPointLight){let Z=t.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),Z.distance=B.distance,Z.decay=B.decay,B.castShadow){let ot=B.shadow,K=e.get(B);K.shadowIntensity=ot.intensity,K.shadowBias=ot.bias,K.shadowNormalBias=ot.normalBias,K.shadowRadius=ot.radius,K.shadowMapSize=ot.mapSize,K.shadowCameraNear=ot.camera.near,K.shadowCameraFar=ot.camera.far,i.pointShadow[x]=K,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=B.shadow.matrix,M++}i.point[x]=Z,x++}else if(B.isHemisphereLight){let Z=t.get(B);Z.skyColor.copy(B.color).multiplyScalar(k),Z.groundColor.copy(B.groundColor).multiplyScalar(k),i.hemi[m]=Z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==g||I.pointLength!==x||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==E||I.numPointShadows!==M||I.numSpotShadows!==b||I.numSpotMaps!==D||I.numLightProbes!==L)&&(i.directional.length=g,i.spot.length=_,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+D-R,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,I.directionalLength=g,I.pointLength=x,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=E,I.numPointShadows=M,I.numSpotShadows=b,I.numSpotMaps=D,I.numLightProbes=L,i.version=cb++)}function c(l,h){let f=0,d=0,g=0,x=0,_=0,p=h.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){let M=l[m];if(M.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(M.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let b=i.hemi[_];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function w1(n){let t=new hb(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ub(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new w1(n),t.set(s,[a])):r>=o.length?(a=new w1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,db=`uniform sampler2D shadow_pass;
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
}`;function pb(n,t,e){let i=new Bo,s=new jt,r=new jt,o=new Ve,a=new fh({depthPacking:N0}),c=new dh,l={},h=e.maxTextureSize,f={[Ss]:si,[si]:Ss,[$e]:$e},d=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:fb,fragmentShader:db}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new qe;x.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let m=this.type;this.render=function(R,L,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let A=n.getRenderTarget(),T=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(As),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=m!==ls&&this.type===ls,Y=m===ls&&this.type!==ls;for(let X=0,Z=R.length;X<Z;X++){let ot=R[X],K=ot.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ht=K.getFrameExtents();if(s.multiply(ht),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,K.mapSize.y=r.y)),K.map===null||k===!0||Y===!0){let St=this.type!==ls?{minFilter:pi,magFilter:pi}:{};K.map!==null&&K.map.dispose(),K.map=new os(s.x,s.y,St),K.map.texture.name=ot.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let lt=K.getViewportCount();for(let St=0;St<lt;St++){let Tt=K.getViewport(St);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),W.viewport(o),K.updateMatrices(ot,St),i=K.getFrustum(),b(L,I,K.camera,ot,this.type)}K.isPointLightShadow!==!0&&this.type===ls&&E(K,I),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,T,B)};function E(R,L){let I=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new os(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,I,d,_,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,I,g,_,null)}function M(R,L,I,A){let T=null,B=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)T=B;else if(T=I.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let W=T.uuid,k=L.uuid,Y=l[W];Y===void 0&&(Y={},l[W]=Y);let X=Y[k];X===void 0&&(X=T.clone(),Y[k]=X,L.addEventListener("dispose",D)),T=X}if(T.visible=L.visible,T.wireframe=L.wireframe,A===ls?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:f[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,I.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let W=n.properties.get(T);W.light=I}return T}function b(R,L,I,A,T){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===ls)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let k=t.update(R),Y=R.material;if(Array.isArray(Y)){let X=k.groups;for(let Z=0,ot=X.length;Z<ot;Z++){let K=X[Z],ht=Y[K.materialIndex];if(ht&&ht.visible){let lt=M(R,ht,A,T);R.onBeforeShadow(n,R,L,I,k,lt,K),n.renderBufferDirect(I,null,k,lt,R,K),R.onAfterShadow(n,R,L,I,k,lt,K)}}}else if(Y.visible){let X=M(R,Y,A,T);R.onBeforeShadow(n,R,L,I,k,X,null),n.renderBufferDirect(I,null,k,X,R,null),R.onAfterShadow(n,R,L,I,k,X,null)}}let W=R.children;for(let k=0,Y=W.length;k<Y;k++)b(W[k],L,I,A,T)}function D(R){R.target.removeEventListener("dispose",D);for(let I in l){let A=l[I],T=R.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}var mb={[Ah]:Ch,[Rh]:zh,[Ph]:Lh,[Er]:Ih,[Ch]:Ah,[zh]:Rh,[Lh]:Ph,[Ih]:Er};function gb(n,t){function e(){let Q=!1,Ot=new Ve,Rt=null,Zt=new Ve(0,0,0,0);return{setMask:function(Pt){Rt!==Pt&&!Q&&(n.colorMask(Pt,Pt,Pt,Pt),Rt=Pt)},setLocked:function(Pt){Q=Pt},setClear:function(Pt,vt,ne,ve,He){He===!0&&(Pt*=ve,vt*=ve,ne*=ve),Ot.set(Pt,vt,ne,ve),Zt.equals(Ot)===!1&&(n.clearColor(Pt,vt,ne,ve),Zt.copy(Ot))},reset:function(){Q=!1,Rt=null,Zt.set(-1,0,0,0)}}}function i(){let Q=!1,Ot=!1,Rt=null,Zt=null,Pt=null;return{setReversed:function(vt){if(Ot!==vt){let ne=t.get("EXT_clip_control");vt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Ot=vt;let ve=Pt;Pt=null,this.setClear(ve)}},getReversed:function(){return Ot},setTest:function(vt){vt?at(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(vt){Rt!==vt&&!Q&&(n.depthMask(vt),Rt=vt)},setFunc:function(vt){if(Ot&&(vt=mb[vt]),Zt!==vt){switch(vt){case Ah:n.depthFunc(n.NEVER);break;case Ch:n.depthFunc(n.ALWAYS);break;case Rh:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Ph:n.depthFunc(n.EQUAL);break;case Ih:n.depthFunc(n.GEQUAL);break;case zh:n.depthFunc(n.GREATER);break;case Lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Zt=vt}},setLocked:function(vt){Q=vt},setClear:function(vt){Pt!==vt&&(Ot&&(vt=1-vt),n.clearDepth(vt),Pt=vt)},reset:function(){Q=!1,Rt=null,Zt=null,Pt=null,Ot=!1}}}function s(){let Q=!1,Ot=null,Rt=null,Zt=null,Pt=null,vt=null,ne=null,ve=null,He=null;return{setTest:function(Pe){Q||(Pe?at(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Pe){Ot!==Pe&&!Q&&(n.stencilMask(Pe),Ot=Pe)},setFunc:function(Pe,Dn,be){(Rt!==Pe||Zt!==Dn||Pt!==be)&&(n.stencilFunc(Pe,Dn,be),Rt=Pe,Zt=Dn,Pt=be)},setOp:function(Pe,Dn,be){(vt!==Pe||ne!==Dn||ve!==be)&&(n.stencilOp(Pe,Dn,be),vt=Pe,ne=Dn,ve=be)},setLocked:function(Pe){Q=Pe},setClear:function(Pe){He!==Pe&&(n.clearStencil(Pe),He=Pe)},reset:function(){Q=!1,Ot=null,Rt=null,Zt=null,Pt=null,vt=null,ne=null,ve=null,He=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,g=[],x=null,_=!1,p=null,m=null,E=null,M=null,b=null,D=null,R=null,L=new Nt(0,0,0),I=0,A=!1,T=null,B=null,W=null,k=null,Y=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ot=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=ot>=1):K.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=ot>=2);let ht=null,lt={},St=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Dt=new Ve().fromArray(St),ft=new Ve().fromArray(Tt);function yt(Q,Ot,Rt,Zt){let Pt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(Q,vt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<Rt;ne++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,Zt,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(Ot+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return vt}let Ut={};Ut[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(Er),Me(!1),Ht(nd),at(n.CULL_FACE),J(As);function at(Q){h[Q]!==!0&&(n.enable(Q),h[Q]=!0)}function Vt(Q){h[Q]!==!1&&(n.disable(Q),h[Q]=!1)}function qt(Q,Ot){return f[Q]!==Ot?(n.bindFramebuffer(Q,Ot),f[Q]=Ot,Q===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ot),Q===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Yt(Q,Ot){let Rt=g,Zt=!1;if(Q){Rt=d.get(Ot),Rt===void 0&&(Rt=[],d.set(Ot,Rt));let Pt=Q.textures;if(Rt.length!==Pt.length||Rt[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,ne=Pt.length;vt<ne;vt++)Rt[vt]=n.COLOR_ATTACHMENT0+vt;Rt.length=Pt.length,Zt=!0}}else Rt[0]!==n.BACK&&(Rt[0]=n.BACK,Zt=!0);Zt&&n.drawBuffers(Rt)}function ae(Q){return x!==Q?(n.useProgram(Q),x=Q,!0):!1}let Ae={[Js]:n.FUNC_ADD,[l0]:n.FUNC_SUBTRACT,[h0]:n.FUNC_REVERSE_SUBTRACT};Ae[u0]=n.MIN,Ae[f0]=n.MAX;let we={[d0]:n.ZERO,[p0]:n.ONE,[m0]:n.SRC_COLOR,[Zl]:n.SRC_ALPHA,[M0]:n.SRC_ALPHA_SATURATE,[y0]:n.DST_COLOR,[x0]:n.DST_ALPHA,[g0]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[v0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[b0]:n.CONSTANT_COLOR,[S0]:n.ONE_MINUS_CONSTANT_COLOR,[w0]:n.CONSTANT_ALPHA,[E0]:n.ONE_MINUS_CONSTANT_ALPHA};function J(Q,Ot,Rt,Zt,Pt,vt,ne,ve,He,Pe){if(Q===As){_===!0&&(Vt(n.BLEND),_=!1);return}if(_===!1&&(at(n.BLEND),_=!0),Q!==c0){if(Q!==p||Pe!==A){if((m!==Js||b!==Js)&&(n.blendEquation(n.FUNC_ADD),m=Js,b=Js),Pe)switch(Q){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wo:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}E=null,M=null,D=null,R=null,L.set(0,0,0),I=0,p=Q,A=Pe}return}Pt=Pt||Ot,vt=vt||Rt,ne=ne||Zt,(Ot!==m||Pt!==b)&&(n.blendEquationSeparate(Ae[Ot],Ae[Pt]),m=Ot,b=Pt),(Rt!==E||Zt!==M||vt!==D||ne!==R)&&(n.blendFuncSeparate(we[Rt],we[Zt],we[vt],we[ne]),E=Rt,M=Zt,D=vt,R=ne),(ve.equals(L)===!1||He!==I)&&(n.blendColor(ve.r,ve.g,ve.b,He),L.copy(ve),I=He),p=Q,A=!1}function tn(Q,Ot){Q.side===$e?Vt(n.CULL_FACE):at(n.CULL_FACE);let Rt=Q.side===si;Ot&&(Rt=!Rt),Me(Rt),Q.blending===wr&&Q.transparent===!1?J(As):J(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Zt=Q.stencilWrite;a.setTest(Zt),Zt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ue(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(Q){T!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),T=Q)}function Ht(Q){Q!==o0?(at(n.CULL_FACE),Q!==B&&(Q===nd?n.cullFace(n.BACK):Q===a0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),B=Q}function Qt(Q){Q!==W&&(Z&&n.lineWidth(Q),W=Q)}function ue(Q,Ot,Rt){Q?(at(n.POLYGON_OFFSET_FILL),(k!==Ot||Y!==Rt)&&(n.polygonOffset(Ot,Rt),k=Ot,Y=Rt)):Vt(n.POLYGON_OFFSET_FILL)}function se(Q){Q?at(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function pe(Q){Q===void 0&&(Q=n.TEXTURE0+X-1),ht!==Q&&(n.activeTexture(Q),ht=Q)}function Ye(Q,Ot,Rt){Rt===void 0&&(ht===null?Rt=n.TEXTURE0+X-1:Rt=ht);let Zt=lt[Rt];Zt===void 0&&(Zt={type:void 0,texture:void 0},lt[Rt]=Zt),(Zt.type!==Q||Zt.texture!==Ot)&&(ht!==Rt&&(n.activeTexture(Rt),ht=Rt),n.bindTexture(Q,Ot||Ut[Q]),Zt.type=Q,Zt.texture=Ot)}function H(){let Q=lt[ht];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function dt(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Lt(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ft(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function oe(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Et(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $t(Q){Dt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),Dt.copy(Q))}function me(Q){ft.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),ft.copy(Q))}function le(Q,Ot){let Rt=l.get(Ot);Rt===void 0&&(Rt=new WeakMap,l.set(Ot,Rt));let Zt=Rt.get(Q);Zt===void 0&&(Zt=n.getUniformBlockIndex(Ot,Q.name),Rt.set(Q,Zt))}function kt(Q,Ot){let Zt=l.get(Ot).get(Q);c.get(Ot)!==Zt&&(n.uniformBlockBinding(Ot,Zt,Q.__bindingPointIndex),c.set(Ot,Zt))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,lt={},f={},d=new WeakMap,g=[],x=null,_=!1,p=null,m=null,E=null,M=null,b=null,D=null,R=null,L=new Nt(0,0,0),I=0,A=!1,T=null,B=null,W=null,k=null,Y=null,Dt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Vt,bindFramebuffer:qt,drawBuffers:Yt,useProgram:ae,setBlending:J,setMaterial:tn,setFlipSided:Me,setCullFace:Ht,setLineWidth:Qt,setPolygonOffset:ue,setScissorTest:se,activeTexture:pe,bindTexture:Ye,unbindTexture:H,compressedTexImage2D:P,compressedTexImage3D:rt,texImage2D:oe,texImage3D:Et,updateUBOMapping:le,uniformBlockBinding:kt,texStorage2D:Lt,texStorage3D:Ft,texSubImage2D:dt,texSubImage3D:At,compressedTexSubImage2D:xt,compressedTexSubImage3D:Xt,scissor:$t,viewport:me,reset:fe}}function xb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(H,P){return g?new OffscreenCanvas(H,P):No("canvas")}function _(H,P,rt){let dt=1,At=Ye(H);if((At.width>rt||At.height>rt)&&(dt=rt/Math.max(At.width,At.height)),dt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let xt=Math.floor(dt*At.width),Xt=Math.floor(dt*At.height);f===void 0&&(f=x(xt,Xt));let Lt=P?x(xt,Xt):f;return Lt.width=xt,Lt.height=Xt,Lt.getContext("2d").drawImage(H,0,0,xt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+xt+"x"+Xt+")."),Lt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),H;return H}function p(H){return H.generateMipmaps}function m(H){n.generateMipmap(H)}function E(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(H,P,rt,dt,At=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let xt=P;if(P===n.RED&&(rt===n.FLOAT&&(xt=n.R32F),rt===n.HALF_FLOAT&&(xt=n.R16F),rt===n.UNSIGNED_BYTE&&(xt=n.R8)),P===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(xt=n.R8UI),rt===n.UNSIGNED_SHORT&&(xt=n.R16UI),rt===n.UNSIGNED_INT&&(xt=n.R32UI),rt===n.BYTE&&(xt=n.R8I),rt===n.SHORT&&(xt=n.R16I),rt===n.INT&&(xt=n.R32I)),P===n.RG&&(rt===n.FLOAT&&(xt=n.RG32F),rt===n.HALF_FLOAT&&(xt=n.RG16F),rt===n.UNSIGNED_BYTE&&(xt=n.RG8)),P===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(xt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(xt=n.RG16UI),rt===n.UNSIGNED_INT&&(xt=n.RG32UI),rt===n.BYTE&&(xt=n.RG8I),rt===n.SHORT&&(xt=n.RG16I),rt===n.INT&&(xt=n.RG32I)),P===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),rt===n.UNSIGNED_INT&&(xt=n.RGB32UI),rt===n.BYTE&&(xt=n.RGB8I),rt===n.SHORT&&(xt=n.RGB16I),rt===n.INT&&(xt=n.RGB32I)),P===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(xt=n.RGBA32UI),rt===n.BYTE&&(xt=n.RGBA8I),rt===n.SHORT&&(xt=n.RGBA16I),rt===n.INT&&(xt=n.RGBA32I)),P===n.RGB&&rt===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),P===n.RGBA){let Xt=At?Ya:ke.getTransfer(dt);rt===n.FLOAT&&(xt=n.RGBA32F),rt===n.HALF_FLOAT&&(xt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(xt=Xt===Je?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function b(H,P){let rt;return H?P===null||P===ir||P===Yo?rt=n.DEPTH24_STENCIL8:P===Ki?rt=n.DEPTH32F_STENCIL8:P===Xo&&(rt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ir||P===Yo?rt=n.DEPTH_COMPONENT24:P===Ki?rt=n.DEPTH_COMPONENT32F:P===Xo&&(rt=n.DEPTH_COMPONENT16),rt}function D(H,P){return p(H)===!0||H.isFramebufferTexture&&H.minFilter!==pi&&H.minFilter!==mi?Math.log2(Math.max(P.width,P.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?P.mipmaps.length:1}function R(H){let P=H.target;P.removeEventListener("dispose",R),I(P),P.isVideoTexture&&h.delete(P)}function L(H){let P=H.target;P.removeEventListener("dispose",L),T(P)}function I(H){let P=i.get(H);if(P.__webglInit===void 0)return;let rt=H.source,dt=d.get(rt);if(dt){let At=dt[P.__cacheKey];At.usedTimes--,At.usedTimes===0&&A(H),Object.keys(dt).length===0&&d.delete(rt)}i.remove(H)}function A(H){let P=i.get(H);n.deleteTexture(P.__webglTexture);let rt=H.source,dt=d.get(rt);delete dt[P.__cacheKey],o.memory.textures--}function T(H){let P=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(P.__webglFramebuffer[dt]))for(let At=0;At<P.__webglFramebuffer[dt].length;At++)n.deleteFramebuffer(P.__webglFramebuffer[dt][At]);else n.deleteFramebuffer(P.__webglFramebuffer[dt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[dt])}else{if(Array.isArray(P.__webglFramebuffer))for(let dt=0;dt<P.__webglFramebuffer.length;dt++)n.deleteFramebuffer(P.__webglFramebuffer[dt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let dt=0;dt<P.__webglColorRenderbuffer.length;dt++)P.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[dt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let rt=H.textures;for(let dt=0,At=rt.length;dt<At;dt++){let xt=i.get(rt[dt]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(rt[dt])}i.remove(H)}let B=0;function W(){B=0}function k(){let H=B;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),B+=1,H}function Y(H){let P=[];return P.push(H.wrapS),P.push(H.wrapT),P.push(H.wrapR||0),P.push(H.magFilter),P.push(H.minFilter),P.push(H.anisotropy),P.push(H.internalFormat),P.push(H.format),P.push(H.type),P.push(H.generateMipmaps),P.push(H.premultiplyAlpha),P.push(H.flipY),P.push(H.unpackAlignment),P.push(H.colorSpace),P.join()}function X(H,P){let rt=i.get(H);if(H.isVideoTexture&&se(H),H.isRenderTargetTexture===!1&&H.version>0&&rt.__version!==H.version){let dt=H.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(rt,H,P);return}}e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+P)}function Z(H,P){let rt=i.get(H);if(H.version>0&&rt.__version!==H.version){Ut(rt,H,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+P)}function ot(H,P){let rt=i.get(H);if(H.version>0&&rt.__version!==H.version){Ut(rt,H,P);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+P)}function K(H,P){let rt=i.get(H);if(H.version>0&&rt.__version!==H.version){at(rt,H,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+P)}let ht={[Jn]:n.REPEAT,[Zs]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},lt={[pi]:n.NEAREST,[D0]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[Nh]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},St={[O0]:n.NEVER,[W0]:n.ALWAYS,[B0]:n.LESS,[gd]:n.LEQUAL,[k0]:n.EQUAL,[H0]:n.GEQUAL,[G0]:n.GREATER,[V0]:n.NOTEQUAL};function Tt(H,P){if(P.type===Ki&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===mi||P.magFilter===Nh||P.magFilter===bc||P.magFilter===hs||P.minFilter===mi||P.minFilter===Nh||P.minFilter===bc||P.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,ht[P.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,ht[P.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,ht[P.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,lt[P.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,lt[P.minFilter]),P.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,St[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===pi||P.minFilter!==bc&&P.minFilter!==hs||P.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Dt(H,P){let rt=!1;H.__webglInit===void 0&&(H.__webglInit=!0,P.addEventListener("dispose",R));let dt=P.source,At=d.get(dt);At===void 0&&(At={},d.set(dt,At));let xt=Y(P);if(xt!==H.__cacheKey){At[xt]===void 0&&(At[xt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),At[xt].usedTimes++;let Xt=At[H.__cacheKey];Xt!==void 0&&(At[H.__cacheKey].usedTimes--,Xt.usedTimes===0&&A(P)),H.__cacheKey=xt,H.__webglTexture=At[xt].texture}return rt}function ft(H,P,rt){return Math.floor(Math.floor(H/rt)/P)}function yt(H,P,rt,dt){let xt=H.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,rt,dt,P.data);else{xt.sort((Et,$t)=>Et.start-$t.start);let Xt=0;for(let Et=1;Et<xt.length;Et++){let $t=xt[Xt],me=xt[Et],le=$t.start+$t.count,kt=ft(me.start,P.width,4),fe=ft($t.start,P.width,4);me.start<=le+1&&kt===fe&&ft(me.start+me.count-1,P.width,4)===kt?$t.count=Math.max($t.count,me.start+me.count-$t.start):(++Xt,xt[Xt]=me)}xt.length=Xt+1;let Lt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Et=0,$t=xt.length;Et<$t;Et++){let me=xt[Et],le=Math.floor(me.start/4),kt=Math.ceil(me.count/4),fe=le%P.width,Q=Math.floor(le/P.width),Ot=kt,Rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,fe,Q,Ot,Rt,rt,dt,P.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function Ut(H,P,rt){let dt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(dt=n.TEXTURE_3D);let At=Dt(H,P),xt=P.source;e.bindTexture(dt,H.__webglTexture,n.TEXTURE0+rt);let Xt=i.get(xt);if(xt.version!==Xt.__version||At===!0){e.activeTexture(n.TEXTURE0+rt);let Lt=ke.getPrimaries(ke.workingColorSpace),Ft=P.colorSpace===Rs?null:ke.getPrimaries(P.colorSpace),oe=P.colorSpace===Rs||Lt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Et=_(P.image,!1,s.maxTextureSize);Et=pe(P,Et);let $t=r.convert(P.format,P.colorSpace),me=r.convert(P.type),le=M(P.internalFormat,$t,me,P.colorSpace,P.isVideoTexture);Tt(dt,P);let kt,fe=P.mipmaps,Q=P.isVideoTexture!==!0,Ot=Xt.__version===void 0||At===!0,Rt=xt.dataReady,Zt=D(P,Et);if(P.isDepthTexture)le=b(P.format===Zo,P.type),Ot&&(Q?e.texStorage2D(n.TEXTURE_2D,1,le,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,le,Et.width,Et.height,0,$t,me,null));else if(P.isDataTexture)if(fe.length>0){Q&&Ot&&e.texStorage2D(n.TEXTURE_2D,Zt,le,fe[0].width,fe[0].height);for(let Pt=0,vt=fe.length;Pt<vt;Pt++)kt=fe[Pt],Q?Rt&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,kt.width,kt.height,$t,me,kt.data):e.texImage2D(n.TEXTURE_2D,Pt,le,kt.width,kt.height,0,$t,me,kt.data);P.generateMipmaps=!1}else Q?(Ot&&e.texStorage2D(n.TEXTURE_2D,Zt,le,Et.width,Et.height),Rt&&yt(P,Et,$t,me)):e.texImage2D(n.TEXTURE_2D,0,le,Et.width,Et.height,0,$t,me,Et.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Q&&Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,le,fe[0].width,fe[0].height,Et.depth);for(let Pt=0,vt=fe.length;Pt<vt;Pt++)if(kt=fe[Pt],P.format!==Fi)if($t!==null)if(Q){if(Rt)if(P.layerUpdates.size>0){let ne=Ed(kt.width,kt.height,P.format,P.type);for(let ve of P.layerUpdates){let He=kt.data.subarray(ve*ne/kt.data.BYTES_PER_ELEMENT,(ve+1)*ne/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,ve,kt.width,kt.height,1,$t,He)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,kt.width,kt.height,Et.depth,$t,kt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pt,le,kt.width,kt.height,Et.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,kt.width,kt.height,Et.depth,$t,me,kt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Pt,le,kt.width,kt.height,Et.depth,0,$t,me,kt.data)}else{Q&&Ot&&e.texStorage2D(n.TEXTURE_2D,Zt,le,fe[0].width,fe[0].height);for(let Pt=0,vt=fe.length;Pt<vt;Pt++)kt=fe[Pt],P.format!==Fi?$t!==null?Q?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Pt,0,0,kt.width,kt.height,$t,kt.data):e.compressedTexImage2D(n.TEXTURE_2D,Pt,le,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Rt&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,kt.width,kt.height,$t,me,kt.data):e.texImage2D(n.TEXTURE_2D,Pt,le,kt.width,kt.height,0,$t,me,kt.data)}else if(P.isDataArrayTexture)if(Q){if(Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,le,Et.width,Et.height,Et.depth),Rt)if(P.layerUpdates.size>0){let Pt=Ed(Et.width,Et.height,P.format,P.type);for(let vt of P.layerUpdates){let ne=Et.data.subarray(vt*Pt/Et.data.BYTES_PER_ELEMENT,(vt+1)*Pt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,$t,me,ne)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,$t,me,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,le,Et.width,Et.height,Et.depth,0,$t,me,Et.data);else if(P.isData3DTexture)Q?(Ot&&e.texStorage3D(n.TEXTURE_3D,Zt,le,Et.width,Et.height,Et.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,$t,me,Et.data)):e.texImage3D(n.TEXTURE_3D,0,le,Et.width,Et.height,Et.depth,0,$t,me,Et.data);else if(P.isFramebufferTexture){if(Ot)if(Q)e.texStorage2D(n.TEXTURE_2D,Zt,le,Et.width,Et.height);else{let Pt=Et.width,vt=Et.height;for(let ne=0;ne<Zt;ne++)e.texImage2D(n.TEXTURE_2D,ne,le,Pt,vt,0,$t,me,null),Pt>>=1,vt>>=1}}else if(fe.length>0){if(Q&&Ot){let Pt=Ye(fe[0]);e.texStorage2D(n.TEXTURE_2D,Zt,le,Pt.width,Pt.height)}for(let Pt=0,vt=fe.length;Pt<vt;Pt++)kt=fe[Pt],Q?Rt&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,$t,me,kt):e.texImage2D(n.TEXTURE_2D,Pt,le,$t,me,kt);P.generateMipmaps=!1}else if(Q){if(Ot){let Pt=Ye(Et);e.texStorage2D(n.TEXTURE_2D,Zt,le,Pt.width,Pt.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$t,me,Et)}else e.texImage2D(n.TEXTURE_2D,0,le,$t,me,Et);p(P)&&m(dt),Xt.__version=xt.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function at(H,P,rt){if(P.image.length!==6)return;let dt=Dt(H,P),At=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+rt);let xt=i.get(At);if(At.version!==xt.__version||dt===!0){e.activeTexture(n.TEXTURE0+rt);let Xt=ke.getPrimaries(ke.workingColorSpace),Lt=P.colorSpace===Rs?null:ke.getPrimaries(P.colorSpace),Ft=P.colorSpace===Rs||Xt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let oe=P.isCompressedTexture||P.image[0].isCompressedTexture,Et=P.image[0]&&P.image[0].isDataTexture,$t=[];for(let vt=0;vt<6;vt++)!oe&&!Et?$t[vt]=_(P.image[vt],!0,s.maxCubemapSize):$t[vt]=Et?P.image[vt].image:P.image[vt],$t[vt]=pe(P,$t[vt]);let me=$t[0],le=r.convert(P.format,P.colorSpace),kt=r.convert(P.type),fe=M(P.internalFormat,le,kt,P.colorSpace),Q=P.isVideoTexture!==!0,Ot=xt.__version===void 0||dt===!0,Rt=At.dataReady,Zt=D(P,me);Tt(n.TEXTURE_CUBE_MAP,P);let Pt;if(oe){Q&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,fe,me.width,me.height);for(let vt=0;vt<6;vt++){Pt=$t[vt].mipmaps;for(let ne=0;ne<Pt.length;ne++){let ve=Pt[ne];P.format!==Fi?le!==null?Q?Rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,0,0,ve.width,ve.height,le,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,fe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,0,0,ve.width,ve.height,le,kt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,fe,ve.width,ve.height,0,le,kt,ve.data)}}}else{if(Pt=P.mipmaps,Q&&Ot){Pt.length>0&&Zt++;let vt=Ye($t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,fe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){Q?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,$t[vt].width,$t[vt].height,le,kt,$t[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,fe,$t[vt].width,$t[vt].height,0,le,kt,$t[vt].data);for(let ne=0;ne<Pt.length;ne++){let He=Pt[ne].image[vt].image;Q?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,0,0,He.width,He.height,le,kt,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,fe,He.width,He.height,0,le,kt,He.data)}}else{Q?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,le,kt,$t[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,fe,le,kt,$t[vt]);for(let ne=0;ne<Pt.length;ne++){let ve=Pt[ne];Q?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,0,0,le,kt,ve.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,fe,le,kt,ve.image[vt])}}}p(P)&&m(n.TEXTURE_CUBE_MAP),xt.__version=At.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function Vt(H,P,rt,dt,At,xt){let Xt=r.convert(rt.format,rt.colorSpace),Lt=r.convert(rt.type),Ft=M(rt.internalFormat,Xt,Lt,rt.colorSpace),oe=i.get(P),Et=i.get(rt);if(Et.__renderTarget=P,!oe.__hasExternalTextures){let $t=Math.max(1,P.width>>xt),me=Math.max(1,P.height>>xt);At===n.TEXTURE_3D||At===n.TEXTURE_2D_ARRAY?e.texImage3D(At,xt,Ft,$t,me,P.depth,0,Xt,Lt,null):e.texImage2D(At,xt,Ft,$t,me,0,Xt,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),ue(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,At,Et.__webglTexture,0,Qt(P)):(At===n.TEXTURE_2D||At>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,At,Et.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(H,P,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,H),P.depthBuffer){let dt=P.depthTexture,At=dt&&dt.isDepthTexture?dt.type:null,xt=b(P.stencilBuffer,At),Xt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=Qt(P);ue(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,xt,P.width,P.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,xt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,xt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xt,n.RENDERBUFFER,H)}else{let dt=P.textures;for(let At=0;At<dt.length;At++){let xt=dt[At],Xt=r.convert(xt.format,xt.colorSpace),Lt=r.convert(xt.type),Ft=M(xt.internalFormat,Xt,Lt,xt.colorSpace),oe=Qt(P);rt&&ue(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Ft,P.width,P.height):ue(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Ft,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(H,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=i.get(P.depthTexture);dt.__renderTarget=P,(!dt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),X(P.depthTexture,0);let At=dt.__webglTexture,xt=Qt(P);if(P.depthTexture.format===Do)ue(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,At,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,At,0);else if(P.depthTexture.format===Zo)ue(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,At,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function ae(H){let P=i.get(H),rt=H.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==H.depthTexture){let dt=H.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),dt){let At=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,dt.removeEventListener("dispose",At)};dt.addEventListener("dispose",At),P.__depthDisposeCallback=At}P.__boundDepthTexture=dt}if(H.depthTexture&&!P.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");let dt=H.texture.mipmaps;dt&&dt.length>0?Yt(P.__webglFramebuffer[0],H):Yt(P.__webglFramebuffer,H)}else if(rt){P.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[dt]),P.__webglDepthbuffer[dt]===void 0)P.__webglDepthbuffer[dt]=n.createRenderbuffer(),qt(P.__webglDepthbuffer[dt],H,!1);else{let At=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=P.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,xt)}}else{let dt=H.texture.mipmaps;if(dt&&dt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),qt(P.__webglDepthbuffer,H,!1);else{let At=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,xt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(H,P,rt){let dt=i.get(H);P!==void 0&&Vt(dt.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&ae(H)}function we(H){let P=H.texture,rt=i.get(H),dt=i.get(P);H.addEventListener("dispose",L);let At=H.textures,xt=H.isWebGLCubeRenderTarget===!0,Xt=At.length>1;if(Xt||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=P.version,o.memory.textures++),xt){rt.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(P.mipmaps&&P.mipmaps.length>0){rt.__webglFramebuffer[Lt]=[];for(let Ft=0;Ft<P.mipmaps.length;Ft++)rt.__webglFramebuffer[Lt][Ft]=n.createFramebuffer()}else rt.__webglFramebuffer[Lt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Lt=0;Lt<P.mipmaps.length;Lt++)rt.__webglFramebuffer[Lt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(Xt)for(let Lt=0,Ft=At.length;Lt<Ft;Lt++){let oe=i.get(At[Lt]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&ue(H)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Lt=0;Lt<At.length;Lt++){let Ft=At[Lt];rt.__webglColorRenderbuffer[Lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[Lt]);let oe=r.convert(Ft.format,Ft.colorSpace),Et=r.convert(Ft.type),$t=M(Ft.internalFormat,oe,Et,Ft.colorSpace,H.isXRRenderTarget===!0),me=Qt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,$t,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[Lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(rt.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,P);for(let Lt=0;Lt<6;Lt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ft=0;Ft<P.mipmaps.length;Ft++)Vt(rt.__webglFramebuffer[Lt][Ft],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ft);else Vt(rt.__webglFramebuffer[Lt],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);p(P)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let Lt=0,Ft=At.length;Lt<Ft;Lt++){let oe=At[Lt],Et=i.get(oe);e.bindTexture(n.TEXTURE_2D,Et.__webglTexture),Tt(n.TEXTURE_2D,oe),Vt(rt.__webglFramebuffer,H,oe,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,0),p(oe)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let Lt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Lt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,dt.__webglTexture),Tt(Lt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ft=0;Ft<P.mipmaps.length;Ft++)Vt(rt.__webglFramebuffer[Ft],H,P,n.COLOR_ATTACHMENT0,Lt,Ft);else Vt(rt.__webglFramebuffer,H,P,n.COLOR_ATTACHMENT0,Lt,0);p(P)&&m(Lt),e.unbindTexture()}H.depthBuffer&&ae(H)}function J(H){let P=H.textures;for(let rt=0,dt=P.length;rt<dt;rt++){let At=P[rt];if(p(At)){let xt=E(H),Xt=i.get(At).__webglTexture;e.bindTexture(xt,Xt),m(xt),e.unbindTexture()}}}let tn=[],Me=[];function Ht(H){if(H.samples>0){if(ue(H)===!1){let P=H.textures,rt=H.width,dt=H.height,At=n.COLOR_BUFFER_BIT,xt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xt=i.get(H),Lt=P.length>1;if(Lt)for(let oe=0;oe<P.length;oe++)e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);let Ft=H.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let oe=0;oe<P.length;oe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(At|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(At|=n.STENCIL_BUFFER_BIT)),Lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xt.__webglColorRenderbuffer[oe]);let Et=i.get(P[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,rt,dt,0,0,rt,dt,At,n.NEAREST),c===!0&&(tn.length=0,Me.length=0,tn.push(n.COLOR_ATTACHMENT0+oe),H.depthBuffer&&H.resolveDepthBuffer===!1&&(tn.push(xt),Me.push(xt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Lt)for(let oe=0;oe<P.length;oe++){e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Xt.__webglColorRenderbuffer[oe]);let Et=i.get(P[oe]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let P=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Qt(H){return Math.min(s.maxSamples,H.samples)}function ue(H){let P=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function se(H){let P=o.render.frame;h.get(H)!==P&&(h.set(H,P),H.update())}function pe(H,P){let rt=H.colorSpace,dt=H.format,At=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||rt!==Tr&&rt!==Rs&&(ke.getTransfer(rt)===Je?(dt!==Fi||At!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),P}function Ye(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=W,this.setTexture2D=X,this.setTexture2DArray=Z,this.setTexture3D=ot,this.setTextureCube=K,this.rebindTextures=Ae,this.setupRenderTarget=we,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=ue}function _b(n,t){function e(i,s=Rs){let r,o=ke.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===Oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cd)return n.BYTE;if(i===ld)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===Fh)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===qo)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===fd)return n.RGB;if(i===Fi)return n.RGBA;if(i===Do)return n.DEPTH_COMPONENT;if(i===Zo)return n.DEPTH_STENCIL;if(i===kh)return n.RED;if(i===Gh)return n.RED_INTEGER;if(i===dd)return n.RG;if(i===Vh)return n.RG_INTEGER;if(i===Hh)return n.RGBA_INTEGER;if(i===Sc||i===wc||i===Ec||i===Tc)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wh||i===Xh||i===qh||i===Yh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zh||i===Jh||i===$h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zh||i===Jh)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$h)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===cu||i===lu||i===hu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===su)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ru)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ou)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===au)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hu)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===uu||i===fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pd||i===du||i===pu||i===mu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new $n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zi({vertexShader:yb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends ws{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,g=null,x=null,_=new Od,p=e.getContextAttributes(),m=null,E=null,M=[],b=[],D=new jt,R=null,L=new Fn;L.viewport=new Ve;let I=new Fn;I.viewport=new Ve;let A=[L,I],T=new wh,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let yt=M[ft];return yt===void 0&&(yt=new Oo,M[ft]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ft){let yt=M[ft];return yt===void 0&&(yt=new Oo,M[ft]=yt),yt.getGripSpace()},this.getHand=function(ft){let yt=M[ft];return yt===void 0&&(yt=new Oo,M[ft]=yt),yt.getHandSpace()};function k(ft){let yt=b.indexOf(ft.inputSource);if(yt===-1)return;let Ut=M[yt];Ut!==void 0&&(Ut.update(ft.inputSource,ft.frame,l||o),Ut.dispatchEvent({type:ft.type,data:ft.inputSource}))}function Y(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",X);for(let ft=0;ft<M.length;ft++){let yt=b[ft];yt!==null&&(b[ft]=null,M[ft].disconnect(yt))}B=null,W=null,_.reset(),t.setRenderTarget(m),g=null,d=null,f=null,s=null,E=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){a=ft,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ft){l=ft},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,at=null,Vt=null;p.depth&&(Vt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=p.stencil?Zo:Do,at=p.stencil?Yo:ir);let qt={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new os(d.textureWidth,d.textureHeight,{format:Fi,type:$i,depthTexture:new sc(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ut={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new os(g.framebufferWidth,g.framebufferHeight,{format:Fi,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(ft){for(let yt=0;yt<ft.removed.length;yt++){let Ut=ft.removed[yt],at=b.indexOf(Ut);at>=0&&(b[at]=null,M[at].disconnect(Ut))}for(let yt=0;yt<ft.added.length;yt++){let Ut=ft.added[yt],at=b.indexOf(Ut);if(at===-1){for(let qt=0;qt<M.length;qt++)if(qt>=b.length){b.push(Ut),at=qt;break}else if(b[qt]===null){b[qt]=Ut,at=qt;break}if(at===-1)break}let Vt=M[at];Vt&&Vt.connect(Ut)}}let Z=new j,ot=new j;function K(ft,yt,Ut){Z.setFromMatrixPosition(yt.matrixWorld),ot.setFromMatrixPosition(Ut.matrixWorld);let at=Z.distanceTo(ot),Vt=yt.projectionMatrix.elements,qt=Ut.projectionMatrix.elements,Yt=Vt[14]/(Vt[10]-1),ae=Vt[14]/(Vt[10]+1),Ae=(Vt[9]+1)/Vt[5],we=(Vt[9]-1)/Vt[5],J=(Vt[8]-1)/Vt[0],tn=(qt[8]+1)/qt[0],Me=Yt*J,Ht=Yt*tn,Qt=at/(-J+tn),ue=Qt*-J;if(yt.matrixWorld.decompose(ft.position,ft.quaternion,ft.scale),ft.translateX(ue),ft.translateZ(Qt),ft.matrixWorld.compose(ft.position,ft.quaternion,ft.scale),ft.matrixWorldInverse.copy(ft.matrixWorld).invert(),Vt[10]===-1)ft.projectionMatrix.copy(yt.projectionMatrix),ft.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let se=Yt+Qt,pe=ae+Qt,Ye=Me-ue,H=Ht+(at-ue),P=Ae*ae/pe*se,rt=we*ae/pe*se;ft.projectionMatrix.makePerspective(Ye,H,P,rt,se,pe),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert()}}function ht(ft,yt){yt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(yt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let yt=ft.near,Ut=ft.far;_.texture!==null&&(_.depthNear>0&&(yt=_.depthNear),_.depthFar>0&&(Ut=_.depthFar)),T.near=I.near=L.near=yt,T.far=I.far=L.far=Ut,(B!==T.near||W!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),B=T.near,W=T.far),L.layers.mask=ft.layers.mask|2,I.layers.mask=ft.layers.mask|4,T.layers.mask=L.layers.mask|I.layers.mask;let at=ft.parent,Vt=T.cameras;ht(T,at);for(let qt=0;qt<Vt.length;qt++)ht(Vt[qt],at);Vt.length===2?K(T,L,I):T.projectionMatrix.copy(L.projectionMatrix),lt(ft,T,at)};function lt(ft,yt,Ut){Ut===null?ft.matrix.copy(yt.matrixWorld):(ft.matrix.copy(Ut.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(yt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(yt.projectionMatrix),ft.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=Uo*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(ft){c=ft,d!==null&&(d.fixedFoveation=ft),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ft)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let St=null;function Tt(ft,yt){if(h=yt.getViewerPose(l||o),x=yt,h!==null){let Ut=h.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let at=!1;Ut.length!==T.cameras.length&&(T.cameras.length=0,at=!0);for(let Yt=0;Yt<Ut.length;Yt++){let ae=Ut[Yt],Ae=null;if(g!==null)Ae=g.getViewport(ae);else{let J=f.getViewSubImage(d,ae);Ae=J.viewport,Yt===0&&(t.setRenderTargetTextures(E,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(E))}let we=A[Yt];we===void 0&&(we=new Fn,we.layers.enable(Yt),we.viewport=new Ve,A[Yt]=we),we.matrix.fromArray(ae.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(ae.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Yt===0&&(T.matrix.copy(we.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),at===!0&&T.cameras.push(we)}let Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Yt=f.getDepthInformation(Ut[0]);Yt&&Yt.isValid&&Yt.texture&&_.init(t,Yt,s.renderState)}}for(let Ut=0;Ut<M.length;Ut++){let at=b[Ut],Vt=M[Ut];at!==null&&Vt!==void 0&&Vt.update(at,yt,l||o)}St&&St(ft,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),x=null}let Dt=new E1;Dt.setAnimationLoop(Tt),this.setAnimationLoop=function(ft){St=ft},this.dispose=function(){}}},Or=new Yi,Mb=new je;function bb(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Md(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,E,M,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&g(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,E,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===si&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===si&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=t.get(m),M=E.envMap,b=E.envMapRotation;M&&(p.envMap.value=M,Or.copy(b),Or.x*=-1,Or.y*=-1,Or.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),p.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(Or)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,E,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,E){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let E=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){let b=M.program;i.uniformBlockBinding(E,b)}function l(E,M){let b=s[E.id];b===void 0&&(x(E),b=h(E),s[E.id]=b,E.addEventListener("dispose",p));let D=M.program;i.updateUBOMapping(E,D);let R=t.render.frame;r[E.id]!==R&&(d(E),r[E.id]=R)}function h(E){let M=f();E.__bindingPointIndex=M;let b=n.createBuffer(),D=E.__size,R=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,D,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let M=s[E.id],b=E.uniforms,D=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=b.length;R<L;R++){let I=Array.isArray(b[R])?b[R]:[b[R]];for(let A=0,T=I.length;A<T;A++){let B=I[A];if(g(B,R,A,D)===!0){let W=B.__offset,k=Array.isArray(B.value)?B.value:[B.value],Y=0;for(let X=0;X<k.length;X++){let Z=k[X],ot=_(Z);typeof Z=="number"||typeof Z=="boolean"?(B.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,W+Y,B.__data)):Z.isMatrix3?(B.__data[0]=Z.elements[0],B.__data[1]=Z.elements[1],B.__data[2]=Z.elements[2],B.__data[3]=0,B.__data[4]=Z.elements[3],B.__data[5]=Z.elements[4],B.__data[6]=Z.elements[5],B.__data[7]=0,B.__data[8]=Z.elements[6],B.__data[9]=Z.elements[7],B.__data[10]=Z.elements[8],B.__data[11]=0):(Z.toArray(B.__data,Y),Y+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(E,M,b,D){let R=E.value,L=M+"_"+b;if(D[L]===void 0)return typeof R=="number"||typeof R=="boolean"?D[L]=R:D[L]=R.clone(),!0;{let I=D[L];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return D[L]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function x(E){let M=E.uniforms,b=0,D=16;for(let L=0,I=M.length;L<I;L++){let A=Array.isArray(M[L])?M[L]:[M[L]];for(let T=0,B=A.length;T<B;T++){let W=A[T],k=Array.isArray(W.value)?W.value:[W.value];for(let Y=0,X=k.length;Y<X;Y++){let Z=k[Y],ot=_(Z),K=b%D,ht=K%ot.boundary,lt=K+ht;b+=ht,lt!==0&&D-lt<ot.storage&&(b+=D-lt),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=ot.storage}}}let R=b%D;return R>0&&(b+=D-R),E.__size=b,E.__cache={},this}function _(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function p(E){let M=E.target;M.removeEventListener("dispose",p);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var vu=class{constructor(t={}){let{canvas:e=X0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,D=!1;this._outputColorSpace=De;let R=0,L=0,I=null,A=-1,T=null,B=new Ve,W=new Ve,k=null,Y=new Nt(0),X=0,Z=e.width,ot=e.height,K=1,ht=null,lt=null,St=new Ve(0,0,Z,ot),Tt=new Ve(0,0,Z,ot),Dt=!1,ft=new Bo,yt=!1,Ut=!1,at=new je,Vt=new je,qt=new j,Yt=new Ve,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function we(){return I===null?K:1}let J=i;function tn(F,et){return e.getContext(F,et)}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Eh}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),J===null){let et="webgl2";if(J=tn(et,F),J===null)throw tn(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Me,Ht,Qt,ue,se,pe,Ye,H,P,rt,dt,At,xt,Xt,Lt,Ft,oe,Et,$t,me,le,kt,fe,Q;function Ot(){Me=new Gv(J),Me.init(),kt=new _b(J,Me),Ht=new Dv(J,Me,t,kt),Qt=new gb(J,Me),Ht.reverseDepthBuffer&&d&&Qt.buffers.depth.setReversed(!0),ue=new Wv(J),se=new ib,pe=new xb(J,Me,Qt,se,Ht,kt,ue),Ye=new Nv(b),H=new kv(b),P=new $2(J),fe=new zv(J,P),rt=new Vv(J,P,ue,fe),dt=new qv(J,rt,P,ue),$t=new Xv(J,Ht,pe),Ft=new Uv(se),At=new nb(b,Ye,H,Me,Ht,fe,Ft),xt=new bb(b,se),Xt=new rb,Lt=new ub(Me),Et=new Iv(b,Ye,H,Qt,dt,g,c),oe=new pb(b,dt,Ht),Q=new Sb(J,ue,Ht,Qt),me=new Lv(J,Me,ue),le=new Hv(J,Me,ue),ue.programs=At.programs,b.capabilities=Ht,b.extensions=Me,b.properties=se,b.renderLists=Xt,b.shadowMap=oe,b.state=Qt,b.info=ue}Ot();let Rt=new Bd(b,J);this.xr=Rt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let F=Me.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Me.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(F){F!==void 0&&(K=F,this.setSize(Z,ot,!1))},this.getSize=function(F){return F.set(Z,ot)},this.setSize=function(F,et,ut=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=F,ot=et,e.width=Math.floor(F*K),e.height=Math.floor(et*K),ut===!0&&(e.style.width=F+"px",e.style.height=et+"px"),this.setViewport(0,0,F,et)},this.getDrawingBufferSize=function(F){return F.set(Z*K,ot*K).floor()},this.setDrawingBufferSize=function(F,et,ut){Z=F,ot=et,K=ut,e.width=Math.floor(F*ut),e.height=Math.floor(et*ut),this.setViewport(0,0,F,et)},this.getCurrentViewport=function(F){return F.copy(B)},this.getViewport=function(F){return F.copy(St)},this.setViewport=function(F,et,ut,v){F.isVector4?St.set(F.x,F.y,F.z,F.w):St.set(F,et,ut,v),Qt.viewport(B.copy(St).multiplyScalar(K).round())},this.getScissor=function(F){return F.copy(Tt)},this.setScissor=function(F,et,ut,v){F.isVector4?Tt.set(F.x,F.y,F.z,F.w):Tt.set(F,et,ut,v),Qt.scissor(W.copy(Tt).multiplyScalar(K).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(F){Qt.setScissorTest(Dt=F)},this.setOpaqueSort=function(F){ht=F},this.setTransparentSort=function(F){lt=F},this.getClearColor=function(F){return F.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(F=!0,et=!0,ut=!0){let v=0;if(F){let S=!1;if(I!==null){let z=I.texture.format;S=z===Hh||z===Vh||z===Gh}if(S){let z=I.texture.type,O=z===$i||z===ir||z===Xo||z===Yo||z===Oh||z===Bh,V=Et.getClearColor(),q=Et.getClearAlpha(),nt=V.r,tt=V.g,pt=V.b;O?(x[0]=nt,x[1]=tt,x[2]=pt,x[3]=q,J.clearBufferuiv(J.COLOR,0,x)):(_[0]=nt,_[1]=tt,_[2]=pt,_[3]=q,J.clearBufferiv(J.COLOR,0,_))}else v|=J.COLOR_BUFFER_BIT}et&&(v|=J.DEPTH_BUFFER_BIT),ut&&(v|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Et.dispose(),Xt.dispose(),Lt.dispose(),se.dispose(),Ye.dispose(),H.dispose(),dt.dispose(),fe.dispose(),Q.dispose(),At.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",it),Rt.removeEventListener("sessionend",mn),Bn.stop()};function Zt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let F=ue.autoReset,et=oe.enabled,ut=oe.autoUpdate,v=oe.needsUpdate,S=oe.type;Ot(),ue.autoReset=F,oe.enabled=et,oe.autoUpdate=ut,oe.needsUpdate=v,oe.type=S}function vt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ne(F){let et=F.target;et.removeEventListener("dispose",ne),ve(et)}function ve(F){He(F),se.remove(F)}function He(F){let et=se.get(F).programs;et!==void 0&&(et.forEach(function(ut){At.releaseProgram(ut)}),F.isShaderMaterial&&At.releaseShaderCache(F))}this.renderBufferDirect=function(F,et,ut,v,S,z){et===null&&(et=ae);let O=S.isMesh&&S.matrixWorld.determinant()<0,V=gn(F,et,ut,v,S);Qt.setMaterial(v,O);let q=ut.index,nt=1;if(v.wireframe===!0){if(q=rt.getWireframeAttribute(ut),q===void 0)return;nt=2}let tt=ut.drawRange,pt=ut.attributes.position,mt=tt.start*nt,gt=(tt.start+tt.count)*nt;z!==null&&(mt=Math.max(mt,z.start*nt),gt=Math.min(gt,(z.start+z.count)*nt)),q!==null?(mt=Math.max(mt,0),gt=Math.min(gt,q.count)):pt!=null&&(mt=Math.max(mt,0),gt=Math.min(gt,pt.count));let wt=gt-mt;if(wt<0||wt===1/0)return;fe.setup(S,v,V,ut,q);let zt,It=me;if(q!==null&&(zt=P.get(q),It=le,It.setIndex(zt)),S.isMesh)v.wireframe===!0?(Qt.setLineWidth(v.wireframeLinewidth*we()),It.setMode(J.LINES)):It.setMode(J.TRIANGLES);else if(S.isLine){let bt=v.linewidth;bt===void 0&&(bt=1),Qt.setLineWidth(bt*we()),S.isLineSegments?It.setMode(J.LINES):S.isLineLoop?It.setMode(J.LINE_LOOP):It.setMode(J.LINE_STRIP)}else S.isPoints?It.setMode(J.POINTS):S.isSprite&&It.setMode(J.TRIANGLES);if(S.isBatchedMesh)if(S._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(S._multiDrawStarts,S._multiDrawCounts,S._multiDrawCount,S._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))It.renderMultiDraw(S._multiDrawStarts,S._multiDrawCounts,S._multiDrawCount);else{let bt=S._multiDrawStarts,Ct=S._multiDrawCounts,Mt=S._multiDrawCount,Bt=q?P.get(q).bytesPerElement:1,Jt=se.get(v).currentProgram.getUniforms();for(let de=0;de<Mt;de++)Jt.setValue(J,"_gl_DrawID",de),It.render(bt[de]/Bt,Ct[de])}else if(S.isInstancedMesh)It.renderInstances(mt,wt,S.count);else if(ut.isInstancedBufferGeometry){let bt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Ct=Math.min(ut.instanceCount,bt);It.renderInstances(mt,wt,Ct)}else It.render(mt,wt)};function Pe(F,et,ut){F.transparent===!0&&F.side===$e&&F.forceSinglePass===!1?(F.side=si,F.needsUpdate=!0,kn(F,et,ut),F.side=Ss,F.needsUpdate=!0,kn(F,et,ut),F.side=$e):kn(F,et,ut)}this.compile=function(F,et,ut=null){ut===null&&(ut=F),m=Lt.get(ut),m.init(et),M.push(m),ut.traverseVisible(function(S){S.isLight&&S.layers.test(et.layers)&&(m.pushLight(S),S.castShadow&&m.pushShadow(S))}),F!==ut&&F.traverseVisible(function(S){S.isLight&&S.layers.test(et.layers)&&(m.pushLight(S),S.castShadow&&m.pushShadow(S))}),m.setupLights();let v=new Set;return F.traverse(function(S){if(!(S.isMesh||S.isPoints||S.isLine||S.isSprite))return;let z=S.material;if(z)if(Array.isArray(z))for(let O=0;O<z.length;O++){let V=z[O];Pe(V,ut,S),v.add(V)}else Pe(z,ut,S),v.add(z)}),m=M.pop(),v},this.compileAsync=function(F,et,ut=null){let v=this.compile(F,et,ut);return new Promise(S=>{function z(){if(v.forEach(function(O){se.get(O).currentProgram.isReady()&&v.delete(O)}),v.size===0){S(F);return}setTimeout(z,10)}Me.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Dn=null;function be(F){Dn&&Dn(F)}function it(){Bn.stop()}function mn(){Bn.start()}let Bn=new E1;Bn.setAnimationLoop(be),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(F){Dn=F,Rt.setAnimationLoop(F),F===null?Bn.stop():Bn.start()},Rt.addEventListener("sessionstart",it),Rt.addEventListener("sessionend",mn),this.render=function(F,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(et),et=Rt.getCamera()),F.isScene===!0&&F.onBeforeRender(b,F,et,I),m=Lt.get(F,M.length),m.init(et),M.push(m),Vt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),ft.setFromProjectionMatrix(Vt),Ut=this.localClippingEnabled,yt=Ft.init(this.clippingPlanes,Ut),p=Xt.get(F,E.length),p.init(),E.push(p),Rt.enabled===!0&&Rt.isPresenting===!0){let z=b.xr.getDepthSensingMesh();z!==null&&Ee(z,et,-1/0,b.sortObjects)}Ee(F,et,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(ht,lt),Ae=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Ae&&Et.addToRenderList(p,F),this.info.render.frame++,yt===!0&&Ft.beginShadows();let ut=m.state.shadowsArray;oe.render(ut,F,et),yt===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=p.opaque,S=p.transmissive;if(m.setupLights(),et.isArrayCamera){let z=et.cameras;if(S.length>0)for(let O=0,V=z.length;O<V;O++){let q=z[O];gi(v,S,F,q)}Ae&&Et.render(F);for(let O=0,V=z.length;O<V;O++){let q=z[O];jr(p,F,q,q.viewport)}}else S.length>0&&gi(v,S,F,et),Ae&&Et.render(F),jr(p,F,et);I!==null&&L===0&&(pe.updateMultisampleRenderTarget(I),pe.updateRenderTargetMipmap(I)),F.isScene===!0&&F.onAfterRender(b,F,et),fe.resetDefaultState(),A=-1,T=null,M.pop(),M.length>0?(m=M[M.length-1],yt===!0&&Ft.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function Ee(F,et,ut,v){if(F.visible===!1)return;if(F.layers.test(et.layers)){if(F.isGroup)ut=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(et);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ft.intersectsSprite(F)){v&&Yt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Vt);let O=dt.update(F),V=F.material;V.visible&&p.push(F,O,V,ut,Yt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ft.intersectsObject(F))){let O=dt.update(F),V=F.material;if(v&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Yt.copy(F.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),Yt.copy(O.boundingSphere.center)),Yt.applyMatrix4(F.matrixWorld).applyMatrix4(Vt)),Array.isArray(V)){let q=O.groups;for(let nt=0,tt=q.length;nt<tt;nt++){let pt=q[nt],mt=V[pt.materialIndex];mt&&mt.visible&&p.push(F,O,mt,ut,Yt.z,pt)}}else V.visible&&p.push(F,O,V,ut,Yt.z,null)}}let z=F.children;for(let O=0,V=z.length;O<V;O++)Ee(z[O],et,ut,v)}function jr(F,et,ut,v){let S=F.opaque,z=F.transmissive,O=F.transparent;m.setupLightsView(ut),yt===!0&&Ft.setGlobalState(b.clippingPlanes,ut),v&&Qt.viewport(B.copy(v)),S.length>0&&Pn(S,et,ut),z.length>0&&Pn(z,et,ut),O.length>0&&Pn(O,et,ut),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function gi(F,et,ut,v){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[v.id]===void 0&&(m.state.transmissionRenderTarget[v.id]=new os(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?qo:$i,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let z=m.state.transmissionRenderTarget[v.id],O=v.viewport||B;z.setSize(O.z*b.transmissionResolutionScale,O.w*b.transmissionResolutionScale);let V=b.getRenderTarget();b.setRenderTarget(z),b.getClearColor(Y),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),Ae&&Et.render(ut);let q=b.toneMapping;b.toneMapping=Cs;let nt=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),m.setupLightsView(v),yt===!0&&Ft.setGlobalState(b.clippingPlanes,v),Pn(F,ut,v),pe.updateMultisampleRenderTarget(z),pe.updateRenderTargetMipmap(z),Me.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,mt=et.length;pt<mt;pt++){let gt=et[pt],wt=gt.object,zt=gt.geometry,It=gt.material,bt=gt.group;if(It.side===$e&&wt.layers.test(v.layers)){let Ct=It.side;It.side=si,It.needsUpdate=!0,ri(wt,ut,v,zt,It,bt),It.side=Ct,It.needsUpdate=!0,tt=!0}}tt===!0&&(pe.updateMultisampleRenderTarget(z),pe.updateRenderTargetMipmap(z))}b.setRenderTarget(V),b.setClearColor(Y,X),nt!==void 0&&(v.viewport=nt),b.toneMapping=q}function Pn(F,et,ut){let v=et.isScene===!0?et.overrideMaterial:null;for(let S=0,z=F.length;S<z;S++){let O=F[S],V=O.object,q=O.geometry,nt=O.group,tt=O.material;tt.allowOverride===!0&&v!==null&&(tt=v),V.layers.test(ut.layers)&&ri(V,et,ut,q,tt,nt)}}function ri(F,et,ut,v,S,z){F.onBeforeRender(b,et,ut,v,S,z),F.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),S.onBeforeRender(b,et,ut,v,F,z),S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=si,S.needsUpdate=!0,b.renderBufferDirect(ut,et,v,S,F,z),S.side=Ss,S.needsUpdate=!0,b.renderBufferDirect(ut,et,v,S,F,z),S.side=$e):b.renderBufferDirect(ut,et,v,S,F,z),F.onAfterRender(b,et,ut,v,S,z)}function kn(F,et,ut){et.isScene!==!0&&(et=ae);let v=se.get(F),S=m.state.lights,z=m.state.shadowsArray,O=S.state.version,V=At.getParameters(F,S.state,z,et,ut),q=At.getProgramCacheKey(V),nt=v.programs;v.environment=F.isMeshStandardMaterial?et.environment:null,v.fog=et.fog,v.envMap=(F.isMeshStandardMaterial?H:Ye).get(F.envMap||v.environment),v.envMapRotation=v.environment!==null&&F.envMap===null?et.environmentRotation:F.envMapRotation,nt===void 0&&(F.addEventListener("dispose",ne),nt=new Map,v.programs=nt);let tt=nt.get(q);if(tt!==void 0){if(v.currentProgram===tt&&v.lightsStateVersion===O)return Mn(F,V),tt}else V.uniforms=At.getUniforms(F),F.onBeforeCompile(V,b),tt=At.acquireProgram(V,q),nt.set(q,tt),v.uniforms=V.uniforms;let pt=v.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(pt.clippingPlanes=Ft.uniform),Mn(F,V),v.needsLights=Qi(F),v.lightsStateVersion=O,v.needsLights&&(pt.ambientLightColor.value=S.state.ambient,pt.lightProbe.value=S.state.probe,pt.directionalLights.value=S.state.directional,pt.directionalLightShadows.value=S.state.directionalShadow,pt.spotLights.value=S.state.spot,pt.spotLightShadows.value=S.state.spotShadow,pt.rectAreaLights.value=S.state.rectArea,pt.ltc_1.value=S.state.rectAreaLTC1,pt.ltc_2.value=S.state.rectAreaLTC2,pt.pointLights.value=S.state.point,pt.pointLightShadows.value=S.state.pointShadow,pt.hemisphereLights.value=S.state.hemi,pt.directionalShadowMap.value=S.state.directionalShadowMap,pt.directionalShadowMatrix.value=S.state.directionalShadowMatrix,pt.spotShadowMap.value=S.state.spotShadowMap,pt.spotLightMatrix.value=S.state.spotLightMatrix,pt.spotLightMap.value=S.state.spotLightMap,pt.pointShadowMap.value=S.state.pointShadowMap,pt.pointShadowMatrix.value=S.state.pointShadowMatrix),v.currentProgram=tt,v.uniformsList=null,tt}function fs(F){if(F.uniformsList===null){let et=F.currentProgram.getUniforms();F.uniformsList=Ko.seqWithValue(et.seq,F.uniforms)}return F.uniformsList}function Mn(F,et){let ut=se.get(F);ut.outputColorSpace=et.outputColorSpace,ut.batching=et.batching,ut.batchingColor=et.batchingColor,ut.instancing=et.instancing,ut.instancingColor=et.instancingColor,ut.instancingMorph=et.instancingMorph,ut.skinning=et.skinning,ut.morphTargets=et.morphTargets,ut.morphNormals=et.morphNormals,ut.morphColors=et.morphColors,ut.morphTargetsCount=et.morphTargetsCount,ut.numClippingPlanes=et.numClippingPlanes,ut.numIntersection=et.numClipIntersection,ut.vertexAlphas=et.vertexAlphas,ut.vertexTangents=et.vertexTangents,ut.toneMapping=et.toneMapping}function gn(F,et,ut,v,S){et.isScene!==!0&&(et=ae),pe.resetTextureUnits();let z=et.fog,O=v.isMeshStandardMaterial?et.environment:null,V=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Tr,q=(v.isMeshStandardMaterial?H:Ye).get(v.envMap||O),nt=v.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,tt=!!ut.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),pt=!!ut.morphAttributes.position,mt=!!ut.morphAttributes.normal,gt=!!ut.morphAttributes.color,wt=Cs;v.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(wt=b.toneMapping);let zt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,It=zt!==void 0?zt.length:0,bt=se.get(v),Ct=m.state.lights;if(yt===!0&&(Ut===!0||F!==T)){let Ne=F===T&&v.id===A;Ft.setState(v,F,Ne)}let Mt=!1;v.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Ct.state.version||bt.outputColorSpace!==V||S.isBatchedMesh&&bt.batching===!1||!S.isBatchedMesh&&bt.batching===!0||S.isBatchedMesh&&bt.batchingColor===!0&&S.colorTexture===null||S.isBatchedMesh&&bt.batchingColor===!1&&S.colorTexture!==null||S.isInstancedMesh&&bt.instancing===!1||!S.isInstancedMesh&&bt.instancing===!0||S.isSkinnedMesh&&bt.skinning===!1||!S.isSkinnedMesh&&bt.skinning===!0||S.isInstancedMesh&&bt.instancingColor===!0&&S.instanceColor===null||S.isInstancedMesh&&bt.instancingColor===!1&&S.instanceColor!==null||S.isInstancedMesh&&bt.instancingMorph===!0&&S.morphTexture===null||S.isInstancedMesh&&bt.instancingMorph===!1&&S.morphTexture!==null||bt.envMap!==q||v.fog===!0&&bt.fog!==z||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Ft.numPlanes||bt.numIntersection!==Ft.numIntersection)||bt.vertexAlphas!==nt||bt.vertexTangents!==tt||bt.morphTargets!==pt||bt.morphNormals!==mt||bt.morphColors!==gt||bt.toneMapping!==wt||bt.morphTargetsCount!==It)&&(Mt=!0):(Mt=!0,bt.__version=v.version);let Bt=bt.currentProgram;Mt===!0&&(Bt=kn(v,et,S));let Jt=!1,de=!1,Te=!1,re=Bt.getUniforms(),xe=bt.uniforms;if(Qt.useProgram(Bt.program)&&(Jt=!0,de=!0,Te=!0),v.id!==A&&(A=v.id,de=!0),Jt||T!==F){Qt.buffers.depth.getReversed()?(at.copy(F.projectionMatrix),Y0(at),Z0(at),re.setValue(J,"projectionMatrix",at)):re.setValue(J,"projectionMatrix",F.projectionMatrix),re.setValue(J,"viewMatrix",F.matrixWorldInverse);let We=re.map.cameraPosition;We!==void 0&&We.setValue(J,qt.setFromMatrixPosition(F.matrixWorld)),Ht.logarithmicDepthBuffer&&re.setValue(J,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&re.setValue(J,"isOrthographic",F.isOrthographicCamera===!0),T!==F&&(T=F,de=!0,Te=!0)}if(S.isSkinnedMesh){re.setOptional(J,S,"bindMatrix"),re.setOptional(J,S,"bindMatrixInverse");let Ne=S.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),re.setValue(J,"boneTexture",Ne.boneTexture,pe))}S.isBatchedMesh&&(re.setOptional(J,S,"batchingTexture"),re.setValue(J,"batchingTexture",S._matricesTexture,pe),re.setOptional(J,S,"batchingIdTexture"),re.setValue(J,"batchingIdTexture",S._indirectTexture,pe),re.setOptional(J,S,"batchingColorTexture"),S._colorsTexture!==null&&re.setValue(J,"batchingColorTexture",S._colorsTexture,pe));let ye=ut.morphAttributes;if((ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)&&$t.update(S,ut,Bt),(de||bt.receiveShadow!==S.receiveShadow)&&(bt.receiveShadow=S.receiveShadow,re.setValue(J,"receiveShadow",S.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(xe.envMap.value=q,xe.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&et.environment!==null&&(xe.envMapIntensity.value=et.environmentIntensity),de&&(re.setValue(J,"toneMappingExposure",b.toneMappingExposure),bt.needsLights&&ia(xe,Te),z&&v.fog===!0&&xt.refreshFogUniforms(xe,z),xt.refreshMaterialUniforms(xe,v,K,ot,m.state.transmissionRenderTarget[F.id]),Ko.upload(J,fs(bt),xe,pe)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(Ko.upload(J,fs(bt),xe,pe),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&re.setValue(J,"center",S.center),re.setValue(J,"modelViewMatrix",S.modelViewMatrix),re.setValue(J,"normalMatrix",S.normalMatrix),re.setValue(J,"modelMatrix",S.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let Ne=v.uniformsGroups;for(let We=0,Fe=Ne.length;We<Fe;We++){let on=Ne[We];Q.update(on,Bt),Q.bind(on,Bt)}}return Bt}function ia(F,et){F.ambientLightColor.needsUpdate=et,F.lightProbe.needsUpdate=et,F.directionalLights.needsUpdate=et,F.directionalLightShadows.needsUpdate=et,F.pointLights.needsUpdate=et,F.pointLightShadows.needsUpdate=et,F.spotLights.needsUpdate=et,F.spotLightShadows.needsUpdate=et,F.rectAreaLights.needsUpdate=et,F.hemisphereLights.needsUpdate=et}function Qi(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(F,et,ut){let v=se.get(F);v.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1&&(v.__useRenderToTexture=!1),se.get(F.texture).__webglTexture=et,se.get(F.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:ut,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,et){let ut=se.get(F);ut.__webglFramebuffer=et,ut.__useDefaultFramebuffer=et===void 0};let ts=J.createFramebuffer();this.setRenderTarget=function(F,et=0,ut=0){I=F,R=et,L=ut;let v=!0,S=null,z=!1,O=!1;if(F){let q=se.get(F);if(q.__useDefaultFramebuffer!==void 0)Qt.bindFramebuffer(J.FRAMEBUFFER,null),v=!1;else if(q.__webglFramebuffer===void 0)pe.setupRenderTarget(F);else if(q.__hasExternalTextures)pe.rebindTextures(F,se.get(F.texture).__webglTexture,se.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let pt=F.depthTexture;if(q.__boundDepthTexture!==pt){if(pt!==null&&se.has(pt)&&(F.width!==pt.image.width||F.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(F)}}let nt=F.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(O=!0);let tt=se.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(tt[et])?S=tt[et][ut]:S=tt[et],z=!0):F.samples>0&&pe.useMultisampledRTT(F)===!1?S=se.get(F).__webglMultisampledFramebuffer:Array.isArray(tt)?S=tt[ut]:S=tt,B.copy(F.viewport),W.copy(F.scissor),k=F.scissorTest}else B.copy(St).multiplyScalar(K).floor(),W.copy(Tt).multiplyScalar(K).floor(),k=Dt;if(ut!==0&&(S=ts),Qt.bindFramebuffer(J.FRAMEBUFFER,S)&&v&&Qt.drawBuffers(F,S),Qt.viewport(B),Qt.scissor(W),Qt.setScissorTest(k),z){let q=se.get(F.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+et,q.__webglTexture,ut)}else if(O){let q=se.get(F.texture),nt=et;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,q.__webglTexture,ut,nt)}else if(F!==null&&ut!==0){let q=se.get(F.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,q.__webglTexture,ut)}A=-1},this.readRenderTargetPixels=function(F,et,ut,v,S,z,O,V=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=se.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&O!==void 0&&(q=q[O]),q){Qt.bindFramebuffer(J.FRAMEBUFFER,q);try{let nt=F.textures[V],tt=nt.format,pt=nt.type;if(!Ht.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=F.width-v&&ut>=0&&ut<=F.height-S&&(F.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+V),J.readPixels(et,ut,v,S,kt.convert(tt),kt.convert(pt),z))}finally{let nt=I!==null?se.get(I).__webglFramebuffer:null;Qt.bindFramebuffer(J.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(F,et,ut,v,S,z,O,V=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=se.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&O!==void 0&&(q=q[O]),q)if(et>=0&&et<=F.width-v&&ut>=0&&ut<=F.height-S){Qt.bindFramebuffer(J.FRAMEBUFFER,q);let nt=F.textures[V],tt=nt.format,pt=nt.type;if(!Ht.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,mt),J.bufferData(J.PIXEL_PACK_BUFFER,z.byteLength,J.STREAM_READ),F.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+V),J.readPixels(et,ut,v,S,kt.convert(tt),kt.convert(pt),0);let gt=I!==null?se.get(I).__webglFramebuffer:null;Qt.bindFramebuffer(J.FRAMEBUFFER,gt);let wt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await q0(J,wt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,mt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,z),J.deleteBuffer(mt),J.deleteSync(wt),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,et=null,ut=0){let v=Math.pow(2,-ut),S=Math.floor(F.image.width*v),z=Math.floor(F.image.height*v),O=et!==null?et.x:0,V=et!==null?et.y:0;pe.setTexture2D(F,0),J.copyTexSubImage2D(J.TEXTURE_2D,ut,0,0,O,V,S,z),Qt.unbindTexture()};let ki=J.createFramebuffer(),Qn=J.createFramebuffer();this.copyTextureToTexture=function(F,et,ut=null,v=null,S=0,z=null){z===null&&(S!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),z=S,S=0):z=0);let O,V,q,nt,tt,pt,mt,gt,wt,zt=F.isCompressedTexture?F.mipmaps[z]:F.image;if(ut!==null)O=ut.max.x-ut.min.x,V=ut.max.y-ut.min.y,q=ut.isBox3?ut.max.z-ut.min.z:1,nt=ut.min.x,tt=ut.min.y,pt=ut.isBox3?ut.min.z:0;else{let ye=Math.pow(2,-S);O=Math.floor(zt.width*ye),V=Math.floor(zt.height*ye),F.isDataArrayTexture?q=zt.depth:F.isData3DTexture?q=Math.floor(zt.depth*ye):q=1,nt=0,tt=0,pt=0}v!==null?(mt=v.x,gt=v.y,wt=v.z):(mt=0,gt=0,wt=0);let It=kt.convert(et.format),bt=kt.convert(et.type),Ct;et.isData3DTexture?(pe.setTexture3D(et,0),Ct=J.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(pe.setTexture2DArray(et,0),Ct=J.TEXTURE_2D_ARRAY):(pe.setTexture2D(et,0),Ct=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,et.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,et.unpackAlignment);let Mt=J.getParameter(J.UNPACK_ROW_LENGTH),Bt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Jt=J.getParameter(J.UNPACK_SKIP_PIXELS),de=J.getParameter(J.UNPACK_SKIP_ROWS),Te=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,zt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,zt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,nt),J.pixelStorei(J.UNPACK_SKIP_ROWS,tt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,pt);let re=F.isDataArrayTexture||F.isData3DTexture,xe=et.isDataArrayTexture||et.isData3DTexture;if(F.isDepthTexture){let ye=se.get(F),Ne=se.get(et),We=se.get(ye.__renderTarget),Fe=se.get(Ne.__renderTarget);Qt.bindFramebuffer(J.READ_FRAMEBUFFER,We.__webglFramebuffer),Qt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let on=0;on<q;on++)re&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,se.get(F).__webglTexture,S,pt+on),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,se.get(et).__webglTexture,z,wt+on)),J.blitFramebuffer(nt,tt,O,V,mt,gt,O,V,J.DEPTH_BUFFER_BIT,J.NEAREST);Qt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(S!==0||F.isRenderTargetTexture||se.has(F)){let ye=se.get(F),Ne=se.get(et);Qt.bindFramebuffer(J.READ_FRAMEBUFFER,ki),Qt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Qn);for(let We=0;We<q;We++)re?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ye.__webglTexture,S,pt+We):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ye.__webglTexture,S),xe?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ne.__webglTexture,z,wt+We):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ne.__webglTexture,z),S!==0?J.blitFramebuffer(nt,tt,O,V,mt,gt,O,V,J.COLOR_BUFFER_BIT,J.NEAREST):xe?J.copyTexSubImage3D(Ct,z,mt,gt,wt+We,nt,tt,O,V):J.copyTexSubImage2D(Ct,z,mt,gt,nt,tt,O,V);Qt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else xe?F.isDataTexture||F.isData3DTexture?J.texSubImage3D(Ct,z,mt,gt,wt,O,V,q,It,bt,zt.data):et.isCompressedArrayTexture?J.compressedTexSubImage3D(Ct,z,mt,gt,wt,O,V,q,It,zt.data):J.texSubImage3D(Ct,z,mt,gt,wt,O,V,q,It,bt,zt):F.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,z,mt,gt,O,V,It,bt,zt.data):F.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,z,mt,gt,zt.width,zt.height,It,zt.data):J.texSubImage2D(J.TEXTURE_2D,z,mt,gt,O,V,It,bt,zt);J.pixelStorei(J.UNPACK_ROW_LENGTH,Mt),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Bt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Jt),J.pixelStorei(J.UNPACK_SKIP_ROWS,de),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Te),z===0&&et.generateMipmaps&&J.generateMipmap(Ct),Qt.unbindTexture()},this.copyTextureToTexture3D=function(F,et,ut=null,v=null,S=0){return Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,et,ut,v,S)},this.initRenderTarget=function(F){se.get(F).__webglFramebuffer===void 0&&pe.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?pe.setTextureCube(F,0):F.isData3DTexture?pe.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?pe.setTexture2DArray(F,0):pe.setTexture2D(F,0),Qt.unbindTexture()},this.resetState=function(){R=0,L=0,I=null,Qt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var Gd=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function P1(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function I1(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%Gd.length}function Vd(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}var Gr=1.5399999999999998;var z1=(n,t)=>{let e=t?n>>2:n%2?2:n/2%2,i=t?4:e===2?8:4,s=t?1:2,r=t?n%4:Math.floor(e===2?n/2:n/4),o=r%i/i,a=(s-1-Math.floor(r/i))/s,c=t?2:1,l=.75/(i*228),h=.75/(s*528);return Object.freeze({page:e,cols:i,rows:s,scale:c,val:r,left:o+l,right:o+1/i-l,bottom:a+h,top:a+1/s-h})},L1=Object.freeze(Array.from({length:32},(n,t)=>z1(t,!1))),Hd=Object.freeze(Array.from({length:32},(n,t)=>z1(t,!0)));var Rc=n=>`./textures/character-close-v2/${n}/`,Wd=Object.freeze({boundary:Rc("boundary"),cabinet:Rc("cabinet"),court:Rc("court"),gate:Rc("gate"),patrol:Rc("patrol"),escort:"./textures/escort-close-v1/"}),D1=2.55,U1=2.9;function N1(n,t,e){let i=new Map,s=[],r=new Set,o=new Ji,a=document.getElementById("escort-detail-toggle"),c=new URLSearchParams(location.search),l=!!a&&c.get("preview")==="guard-temple"&&c.get("detail")==="1",h=new Map,f=matchMedia("(any-pointer:coarse)").matches,d=f?3:4,g=f?2:3,x=!0,_=0,p=0;l&&(a.hidden=!1,a.onclick=()=>{x=!x,a.setAttribute("aria-pressed",String(x)),a.textContent=x?"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0434\u0440":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u0434\u0440"});function m(k,Y,X){let Z=k+":"+Y,ot=Wd[k];if(!ot)return null;let K=h.get(Z);if(!K){if(p>=2)return null;if(h.size>=d){let ht=[...h.entries()].filter(([lt,St])=>!X.has(lt)&&!St.pending&&St.touched<_-1).sort((lt,St)=>lt[1].touched-St[1].touched)[0];if(!ht)return null;ht[1].t?.dispose(),h.delete(ht[0])}K={t:null,error:!1,pending:!0,touched:_},h.set(Z,K),p++,I(ot+Y+".webp").then(ht=>K.t=ht,()=>K.error=!0).finally(()=>{K.pending=!1,p--})}return K.touched=_,K}let E=document.createElement("canvas");E.width=E.height=64;let M=E.getContext("2d"),b=M.createRadialGradient(32,32,1,32,32,31);b.addColorStop(0,"#241b17bb"),b.addColorStop(.4,"#241b1768"),b.addColorStop(1,"#241b1700"),M.fillStyle=b,M.fillRect(0,0,64,64);let D=new fn(E);D.colorSpace=De;let R=new On(.8,.56).rotateX(-Math.PI/2),L=new Kn({map:D,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),I=k=>o.loadAsync(k).then(Y=>(Y.colorSpace=De,Y));function A(k,Y){let X=k+":"+Y;if(!i.has(X)){let Z={t:null,error:!1};i.set(X,Z);let ht=k==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][Y]:"./textures/palace-guards-v1/"+k+"-"+Y+".webp";I(ht).then(lt=>Z.t=lt,()=>{Z.error=!0})}return i.get(X)}function T(k,Y,X,Z,ot,K,ht){if(!ot)return!1;let lt=[k.toFixed(2),Y.toFixed(2),X.toFixed(2)].join(":");if(r.has(lt))return!1;r.add(lt);let St=I1(K,ht),Tt=Gd[St],Dt=ot==="boundary"?18:24,ft=510,yt=528,Ut=228,at=Tt.height/(ft-Dt),Vt=yt*at,qt=new On(Ut*at*Tt.width,Vt);qt.translate(0,(ft-yt/2)*at,0);let Yt=new Kn({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new Nt(1,1,1)}),ae=new ze(qt,Yt);ae.position.set(k,Y+.012,X),ae.visible=!1;let Ae=new ze(R,L);return Ae.position.set(k,Y+.028,X),Ae.rotation.y=Z,Ae.visible=!1,n.add(ae,Ae),s.push({x:k,y:Y,z:X,heading:Z,kit:ot,index:St,p:Tt,g:qt,m:Yt,sprite:ae,shadow:Ae,frame:-1,atlas:-1,detailPost:l&&K==="ancestral:principal",high:!1}),!0}function B(k=null){let Y=0,X=0,Z=0,ot=null,K=1/0,ht=!1;_++;let lt=Math.min(t.far,55),St=-Math.sin(t.rotation.y),Tt=-Math.cos(t.rotation.y),Dt=[];for(let at of s){if(!Wd[at.kit]||l&&!x&&at.detailPost)continue;let Vt=t.position.x-at.x,qt=t.position.z-at.z,Yt=Vt*Vt+qt*qt,ae=at.high?U1:D1;if(Yt>=ae*ae||Math.abs(t.position.y-Gr-at.y)>.75||-Vt*St-qt*Tt<-.12)continue;let Ae=Vd(at.heading-Math.atan2(Vt,qt),at.frame),we=Hd[Ae].page;Dt.push({a:at,d2:Yt,f:Ae,group:we,key:at.kit+":"+we,tex:null})}Dt.sort((at,Vt)=>at.d2-Vt.d2),Dt.length=Math.min(Dt.length,g);let ft=new Set(Dt.map(at=>at.key)),yt=new Map;for(let at of Dt)at.tex=m(at.a.kit,at.group,ft),yt.set(at.a,at);for(let at of Dt)at.tex?.t&&at.f%4===0?m(at.a.kit,(at.group+7)%8,ft):at.tex?.t&&at.f%4===3&&m(at.a.kit,(at.group+1)%8,ft);let Ut=new Set;for(let at of s){let Vt=t.position.x-at.x,qt=t.position.z-at.z,Yt=t.position.y-Gr-at.y,ae=Vt*Vt+qt*qt;if(ae>=lt*lt||Math.abs(Yt)>4.4||-Vt*St-qt*Tt<-2){at.sprite.visible=!1,at.shadow.visible=!1,at.high=!1;continue}if(Y++,Y<=35&&ae<625)for(let ue=0;ue<3;ue++)A(at.kit,ue);let Ae=Math.atan2(Vt,qt),we=Vd(at.heading-Ae,at.frame),J=L1[we],tn=J.page,Me=A(at.kit,tn);if(Me.error&&(Me=A("boundary",tn),Z++),!Me.t){at.sprite.visible=!1,at.shadow.visible=!1,at.high=!1;continue}let Ht=yt.get(at);if(at.high=!!Ht?.tex?.t,at.high&&(Me=Ht.tex,J=Hd[we],Ut.add(at.kit),at.detailPost&&(ht=!0)),at.sprite.rotation.y=Ae,at.sprite.visible=!0,at.shadow.visible=!0,X++,ae<K&&(K=ae,ot=at.kit+"-"+at.index+":"+we),at.frame!==we||at.m.map!==Me.t){at.m.map||(at.m.needsUpdate=!0),at.m.map=Me.t;let{left:ue,right:se,top:pe,bottom:Ye}=J,H=at.g.attributes.uv;H.setXY(0,ue,pe),H.setXY(1,se,pe),H.setXY(2,ue,Ye),H.setXY(3,se,Ye),H.needsUpdate=!0,at.frame=we,at.atlas=J.page}let Qt=typeof k=="function"?k(at.x,at.z):k??[.84,.81,.82];at.m.color.setRGB(...at.p.shade.map((ue,se)=>yd.clamp(ue*Qt[se],0,1.4)))}l&&(e.dataset.guardDetail=ht?"high":"base"),e.dataset.guardDetailKinds=[...Ut].join(","),e.dataset.guardVisible=String(X),e.dataset.guardNearest=ot||"",e.dataset.guardFailed=String(Z)}function W(){let k={};for(let Y of s)k[Y.kit]=(k[Y.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(k)}return{add:T,tick:B,mount:W,posts:s}}var wb=new Map([["cabinet/-1/-1.93/8.52",[-1.48,8.52]],["cabinet/1/1.93/8.52",[1.48,8.52]],["yard/1/10.93/-14.88",[12.28,-14.88]],["southCourt:s:33.1/-1/31.17/18.70",[31.17,16.1]],["southCourt:s:33.1/1/35.03/18.70",[35.03,16.1]],["archiveCourt:n:31.1/-1/33.03/-44.74",[33.03,-42.64]],["archiveCourt:n:31.1/1/29.17/-44.74",[29.17,-42.64]],["chamberCourt/1/67.44/-15.51",[67.44,-17.61]],["upperCourt:n:75.24/-1/77.17/-95.54",[77.17,-92.94]],["upperCourt:n:75.24/1/73.31/-95.54",[73.31,-92.94]],["cross/1/139.04/-22.33",[138.51,-21.8]],["screen/1/242.77/-53.90",[243.3,-54.43]],["shinCourt/-1/242.77/-90.57",[243.3,-90.04]],["shinCourt/1/246.63/-90.57",[246.1,-90.04]],["waitingGarden:e:-131.2/-1/285.78/-129.27",[288.38,-129.27]],["waitingGarden:e:-131.2/1/285.78/-133.13",[288.38,-133.13]],["waitingCourt:e:-124/-1/285.78/-122.07",[287.13,-122.07]],["waitingCourt:e:-124/1/285.78/-125.93",[287.13,-125.93]],["formal-162:-32.900000000000006/-1/160.07/-32.12",[161.55,-33.6]],["formal-162:-32.900000000000006/1/163.93/-32.12",[165.41,-33.6]],["inner-gate/-1/160.07/7.22",[160.07,6.47]],["inner-gate/1/163.93/7.22",[163.93,6.47]],["taihe-gate/-1/160.07/397.22",[160.07,396.47]],["taihe-gate/1/163.93/397.22",[163.93,396.47]],["princes:side-1/1/412.59/111.15",[413.34,111.15]],["princes:side-2/1/435.41/111.15",[434.66,111.15]]]);function F1(n,t,e,i){return wb.get(`${n}/${t}/${e.toFixed(2)}/${i.toFixed(2)}`)??[e,i]}function O1(n,t){return(e,i,s,r,o,a)=>{let c;for(let[l,h,f]of n){let d=e-l,g=i-f;if(Math.abs(d)>=.9||Math.abs(g)>=.9)continue;let x=d*d+g*g;if(!(x>=.81)&&(c??=t(e,i,s),!(Math.abs(h-c)>=.55))){if(a===s&&Number.isFinite(r)&&Number.isFinite(o)){let _=r-l,p=o-f,m=_*_+p*p;if(m<.81&&x>=m&&Math.abs(h-t(r,o,s))<.55)continue}return!1}}return!0}}var Xd=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function Qo(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Xd(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function ta(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Xd(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Xd(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Pc(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function B1(n){let t=Qo(n),e=n.map(s=>ta(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,h=s-a.x,f=r-a.z,d=h*c+f*l,g=h*l-f*c;return d>=-(a.trimStart?0:.78)-o&&d<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(g)<=Pc(a)+o})}function k1(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var Eb="#38575b",bu="#527875",Vr="#cfb286",sr="#e6d3ac",Su="#b77f6d",Tb="#495975";function qd(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Tb:Eb,r.fillRect(0,0,i,s);let o=(g,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(g,g,i-g*2,s-g*2)};for(let[g,x,_]of[[4,sr,3],[11,Vr,5],[19,bu,10],[28,Su,4],[33,sr,1.8],[39,Vr,2],[49,sr,1.2]])o(g,x,_);function a(g,x,_,p,m,E=0){r.beginPath(),r.ellipse(g,x,_,p,0,0,Math.PI*2),r.fillStyle=m,r.fill(),E&&(r.strokeStyle=Vr,r.lineWidth=E,r.stroke())}function c(g,x,_,p,m){r.save(),r.translate(g,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-p*.88,-p*.85,-p*.69,-p*1.72,0,-p*1.97),r.bezierCurveTo(p*.76,-p*1.67,p*.8,-p*.67,0,0),r.fillStyle=m,r.fill(),r.lineWidth=1.5,r.strokeStyle=Vr,r.stroke(),r.beginPath(),r.moveTo(0,-p*.4),r.quadraticCurveTo(p*.13,-p,p*.025,-p*1.65),r.strokeStyle=sr,r.lineWidth=1,r.stroke(),r.restore()}function l(g,x,_){for(let p=0;p<8;p++)c(g,x,p*Math.PI/4,_,[sr,bu,Su,bu][p%4]);for(let p=0;p<6;p++)c(g,x,p*Math.PI/3+.15,_*.63,p%2?Su:Vr);a(g,x,_*.24,_*.24,Vr,1.7),a(g,x,_*.1,_*.1,sr)}function h(g,x,_,p=1){r.save(),r.translate(g,x),r.rotate(_),r.scale(p,p),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Vr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,bu),c(55,4,2.4,10,Su),c(23,23,2.2,10,sr),r.restore()}let f=(g,x,_,p,m=23)=>{r.beginPath(),r.roundRect(g,x,_,p,[m,m,m,m]),r.strokeStyle=sr,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),h(136,128,-.18,1.7),h(i-136,128,Math.PI+.18,1.7),h(239,120,.72,.92),h(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let g of[70,i-70])for(let x of[81,s-81])l(g,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let g=0;g<4;g++){let x=g*Math.PI/2;h(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let g of[75,437])for(let x of[75,437])l(g,x,12)}for(let g=0;g<11e3;g++){let x=Math.sin(g*51.41+4.2)*9754.012%1,_=Math.sin(g*13.8+9)*5347.58%1;r.fillStyle=g%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(_)*s,g%4*.52+.36,g%3*.65+.55)}let d=new fn(e);return d.colorSpace=De,d.anisotropy=4,d}function Ab(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let h=a-r,f=c-o,d=Math.hypot(h,f);if(d<5e-4)return;let g=-f/d,x=h/d,_=5,p=(m,E,M)=>{let b=m*2*Math.PI/_;return[E+g*l*Math.cos(b),M+x*l*Math.cos(b),l*Math.sin(b)]};for(let m=0;m<_;m++)t(p(m,r,o),p(m+1,r,o),p(m,a,c),p(m+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let h=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(h)),a*.14+.153*Math.sin(h)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new qe;return s.setAttribute("position",new ge(n,3)),s.computeVertexNormals(),s}function G1({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=qd(!0),c=qd(),l=qd(!1,!0),h=[c,l].map(R=>i("#eadcc4",R,.83,.03,{emissive:"#d6c6ab",emissiveMap:R,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),d=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),g=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=i("#b7b7a3",r,.9),p=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),m=i("#9f826b",s,.86),E=Ab();function M(R,L,I,A,T,B=3.35,{trim:W=!0,steps:k=!0,blush:Y=!1}={}){let X=Math.hypot(I-R,A-L);if(X<2.1)return;let Z=Math.atan2(L-A,I-R),ot=Math.cos(Z),K=Math.sin(Z),ht=(ft,yt)=>[R+ot*ft+K*yt,L-K*ft+ot*yt],lt=(ft,yt,Ut,at,Vt,qt,Yt)=>{let[ae,Ae]=ht(ft,Ut);n(ae,yt,Ae,at,Vt,qt,Yt,Z)},St=Math.max(1,Math.ceil(X/2.83)),Tt=X/St,Dt=T*2;for(let ft=0;ft<St;ft++){let yt=(ft+.5)*Tt;lt(yt,B-.032,0,Tt-.062,.053,Dt-.08,h[ft%2]),lt(ft*Tt+.046,B-.13,0,.146,.212,Dt+.12,x),lt(ft*Tt+.046,B-.237,0,.093,.037,Dt+.1,p);for(let Ut of[-1,1]){let at=Ut*(T-.094),Vt=Math.min(.59,(Tt-.35)*.27);lt(yt,B-.2,at,Tt-.17,.225,.07,f);for(let qt of[-1,1])lt(yt+qt*(Tt*.5-.176),B-.36,at,.103,.38,.2,g),lt(yt+qt*(Tt*.5-.176),B-.503,at,.168,.085,.23,p);if(W)for(let qt of[-1,0,1]){let[Yt,ae]=ht(yt+qt*Vt,at);t(Yt,B-.495,ae,Vt*.89,.158,.52,p,Z,E)}}}for(let ft of[-1,1]){let yt=ft*(T+.006);lt(X/2,B-.087,yt,X-.08,.075,.103,p),lt(X/2,B-.34,yt,X-.1,.076,.112,Y?d:x),W&&lt(X/2,B-.598,yt,X-.16,.053,.088,m)}}function b(R,L,I=3.38,A=!1){n(R,.133,L,.39,.244,.39,_),e(R,(I+.24)*.5,L,.124,I-.24,A?g:d),n(R,I-.16,L,.31,.167,.35,x),n(R,I-.035,L,.39,.085,.42,p)}function D(R,L,I,A,T=3.35){let B=Math.min(I-.21,1.56),W=2*B;n(R,T-.032,L,W,.053,W,h[0]);for(let[k,[Y,X,Z]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(R+Y*B,T-.084,L+X*B,W+.07,.08,.105,p,Z),!A[k]){n(R+Y*(I-.22),T-.18,L+X*(I-.22),2*I-.43,.22,.11,f,Z);for(let ot of[-1,0,1])t(R+Y*(I-.25)+X*ot*.67,T-.37,L+X*(I-.25)-Y*ot*.67,.61,.151,.48,p,Z,E)}}return{segment:M,column:b,corner:D,finish:{stone:[_],red:[d],wood:[m],cool:[g,x],paint:[...h,f,p]}}}function V1({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,p,m)=>s[x].push(..._,...p,...m),o=(x,_,p,m,E)=>{r(x,_,p,m),r(x,m,p,E)},a=Math.PI*2,c=(x,_,p)=>[Math.cos(_)*x,p,Math.sin(_)*x];function l(x,_,p=6,m=Math.PI/6){for(let E=1;E<_.length;E++)for(let M=0;M<p;M++){let b=M*a/p+m,D=(M+1)*a/p+m,[R,L]=_[E-1],[I,A]=_[E];o(x,c(L,b,R),c(A,b,I),c(L,D,R),c(A,D,I))}for(let[E,[M,b]]of _.entries())if(E===0||E===_.length-1)for(let D=0;D<p;D++){let R=c(b,D*a/p+m,M),L=c(b,(D+1)*a/p+m,M);E===0?r(x,[0,M,0],R,L):r(x,[0,M,0],L,R)}}function h(x,_,p,m,E=5){let M=p.map((B,W)=>B-_[W]),b=Math.hypot(...M);if(b<1e-4)return;for(let B=0;B<3;B++)M[B]/=b;let D=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(B,W)=>[B[1]*W[2]-B[2]*W[1],B[2]*W[0]-B[0]*W[2],B[0]*W[1]-B[1]*W[0]],L=R(M,D),I=Math.hypot(...L);for(let B=0;B<3;B++)L[B]/=I;let A=R(M,L),T=(B,W)=>W.map((k,Y)=>k+m*(L[Y]*Math.cos(B*a/E)+A[Y]*Math.sin(B*a/E)));for(let B=0;B<E;B++)o(x,T(B,_),T(B+1,_),T(B,p),T(B+1,p))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=(x+1)*a/6+Math.PI/6;h("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let m=(E,M)=>{let b=c(f,_,M),D=c(f,p,M),R=b.map((L,I)=>L+(D[I]-L)*E);return R[0]*=1.006,R[2]*=1.006,R};for(let[E,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let b=(E+M)/2;h("metal",m(E,2.84),m(b,2.97),.009,4),h("metal",m(b,2.97),m(M,2.84),.009,4),h("metal",m(E,2.84),m(b,2.74),.009,4),h("metal",m(b,2.74),m(M,2.84),.009,4)}for(let[E,M,b]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])h("metal",m(E,2.24),m(E,b),.009,4),h("metal",m(E,b),m(M,2.24),.009,4);for(let[E,M,b,D]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])h("gold",c(b,_,E),c(D,_+.12,M),.049),h("metal",c(b-.014,_,E+.022),c(D-.017,_+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let m=1;m<p.length;m++){let[E,M]=p[m],[b,D]=p[m-1];h("gold",c(b,_,D),c(E,_,M),m<4?.031:.034,6)}}let d={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},g=Object.entries(s).map(([x,_])=>{let p=new qe,m=[];for(let E=0;E<_.length;E+=3)m.push(_[E]+_[E+2],_[E+1]);return p.setAttribute("position",new ge(_,3)),p.setAttribute("uv",new ge(m,2)),p.computeVertexNormals(),[p,d[x]]});return(x,_,p=0)=>{for(let[m,E]of g)n(x,p,_,.86,.86,.86,E,0,m)}}function H1({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,d,g,x,_)=>i[f].push(...d,...g,...x,...x,...g,..._),r=(f,d,g)=>[Math.cos(d)*f,g,Math.sin(d)*f],o=Math.PI*2;function a(f,d,g=6,x=Math.PI/6){for(let _=1;_<d.length;_++)for(let p=0;p<g;p++){let m=p*o/g+x,E=(p+1)*o/g+x,[M,b]=d[_-1],[D,R]=d[_];s(f,r(b,m,M),r(R,m,D),r(b,E,M),r(R,E,D))}}function c(f,d,g,x,_=5){let p=g.map((I,A)=>I-d[A]),m=Math.hypot(...p);if(m<1e-4)return;for(let I=0;I<3;I++)p[I]/=m;let E=Math.abs(p[1])<.9?[0,1,0]:[1,0,0],M=(I,A)=>[I[1]*A[2]-I[2]*A[1],I[2]*A[0]-I[0]*A[2],I[0]*A[1]-I[1]*A[0]],b=M(p,E),D=Math.hypot(...b);for(let I=0;I<3;I++)b[I]/=D;let R=M(p,b),L=(I,A)=>A.map((T,B)=>T+x*(b[B]*Math.cos(I*o/_)+R[B]*Math.sin(I*o/_)));for(let I=0;I<_;I++)s(f,L(I,d),L(I+1,d),L(I,g),L(I+1,g))}for(let f=0;f<5;f++)for(let d=0;d<8;d++){let g=d*o/8,x=(d+1)*o/8,_=p=>[f%2?0:Math.cos(p)*.018,-.028-f*.049+Math.sin(p)*.033,f%2?Math.cos(p)*.018:0];c("frame",_(g),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let d=f*o/6+Math.PI/6,g=(f+1)*o/6+Math.PI/6;c("frame",r(.289,d,-.967),r(.324,d,-.353),.023),c("gilt",r(.313,d,-.94),r(.345,d,-.389),.0085);let x=(b,D,R=.324)=>{let L=r(R,d,D),I=r(R,g,D);return L.map((A,T)=>A+(I[T]-A)*b)};for(let[b,D]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(b+D)*.5;c("gilt",x(b,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(D,-.345),.006,4),c("gilt",x(b,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(D,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let b=1;b<_.length;b++)c("gilt",r(_[b-1][0],d,_[b-1][1]),r(_[b][0],d,_[b][1]),.015,5);let[p,m,E]=r(.423,d,-.383),M=b=>[p,b,E];c("thread",M(m),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let b=0;b<5;b++)c("thread",[p+Math.cos(b*o/5)*.021,-1.272,E+Math.sin(b*o/5)*.021],[p+Math.cos(b*o/5)*.024,-1.309,E+Math.sin(b*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},h=Object.entries(i).map(([f,d])=>{let g=new qe,x=[];for(let _=0;_<d.length;_+=3)x.push(d[_]+d[_+2],d[_+1]);return g.setAttribute("position",new ge(d,3)),g.setAttribute("uv",new ge(x,2)),g.computeVertexNormals(),[g,l[f]]});return(f,d,g=3.98)=>{for(let[x,_]of h)n(f,g,d,.89,.89,.89,_,0,x)}}var Cb={paving:["paving","#b0a695","#898478",.59,.88,4.9],stone:["stone","#b1a08a","#938f87",.47,.84,2.1],plaster:["limewash","#c6b7a3","#b29e8a",.67,.95,3.8],oxide:["limewash","#a46b55","#b29e8a",.42,.9,3.8],lacquer:["lacquer","#946057","#876a58",.46,.75,2.7],timber:["lacquer","#745e4c","#876a58",.41,.84,3.1],coolWood:["lacquer","#657974","#876a58",.24,.84,2.5],slate:["ceramic","#66706e","#707d7c",.48,.76,2.9],glazed:["ceramic","#bb914e","#707d7c",.3,.65,2.5]},W1={day:{sky:["#8e9db0","#b1b8bd","#d3c5ae","#a19588","#686878"],fog:"#adb0b3",hemi:"#eee5d8",ground:"#938270",sun:"#fff0cd",ambient:"#e9d4bf",power:1.75,hemiPower:1.43,ambientPower:.26,near:.58,exposure:1.12,lamp:.18,guard:[.96,.935,.912],sunAt:[-15,24,12],plant:"#b9b6a4"},dusk:{sky:["#626a8a","#8d8193","#e5b29a","#9b7c88","#53566d"],fog:"#8c8190",hemi:"#ddd0d6",ground:"#76636e",sun:"#ffc58e",ambient:"#b8a7b9",power:1.28,hemiPower:1.13,ambientPower:.22,near:.47,exposure:1.12,lamp:.59,guard:[.87,.8,.83],sunAt:[-17,12,8],plant:"#9892a2"},night:{sky:["#233251","#3a4965","#68708b","#4a4b67","#353950"],fog:"#475670",hemi:"#aab9da",ground:"#675f72",sun:"#a0afd2",ambient:"#c0b9d1",power:.56,hemiPower:.87,ambientPower:.21,near:.38,exposure:1.16,lamp:1,guard:[.7,.74,.85],sunAt:[-12,21,10],plant:"#777e99"}},Rb={plaza:1,royal:.9,ladies:.54,residence:.48,garden:.27,service:0},Oi=1024,Pb=Math.PI*2,Hr=(n,t)=>(n-t.x0)*Oi/(t.x1-t.x0),Wr=(n,t)=>(n-t.z0)*Oi/(t.z1-t.z0);function Yd(n,t,e,i,s=0){n.fillStyle=i,n.fillRect(Hr(e.x0-s,t),Wr(e.z0-s,t),Hr(e.x1+s,t)-Hr(e.x0-s,t),Wr(e.z1+s,t)-Wr(e.z0-s,t))}function Ib({bounds:n,grounds:t,legacyCover:e=[],extra:i=[],lamps:s=[]}){let r=document.createElement("canvas");r.width=r.height=Oi;let o=r.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,0,85)",o.fillRect(0,0,Oi,Oi);for(let f of[...i,...t.courts]){let d=Math.round((Rb[f.style]??.36)*255);Yd(o,n,f.b,`rgb(0,0,${d})`,1.5)}o.globalCompositeOperation="lighter";let a=Qo(t.galleries);for(let f of a.values())Yd(o,n,{x0:f.x-f.r,z0:f.z-f.r,x1:f.x+f.r,z1:f.z+f.r},"rgb(187,0,0)");for(let f of t.galleries){let d=ta(f,a);if(d.L<.56)continue;let g=(d.a-d.x)/d.L,x=(d.b-d.z)/d.L,_=Pc(d),p=d.trimStart?0:.73,m=d.trimEnd?0:.73,E=[[d.x-g*p-x*_,d.z-x*p+g*_],[d.a+g*m-x*_,d.b+x*m+g*_],[d.a+g*m+x*_,d.b+x*m-g*_],[d.x-g*p+x*_,d.z-x*p-g*_]];o.fillStyle="rgb(187,0,0)",o.beginPath();for(let[M,[b,D]]of E.entries())o[M?"lineTo":"moveTo"](Hr(b,n),Wr(D,n));o.closePath(),o.fill()}for(let f of e)Yd(o,n,f,"rgb(173,0,0)");for(let[f,d,g,x=1]of s){let _=Hr(f,n),p=Wr(d,n),m=Hr(f+g,n)-_,E=Wr(d+g,n)-p;o.save(),o.translate(_,p),o.scale(m,E);let M=o.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,`rgba(0,239,0,${x})`),M.addColorStop(.38,`rgba(0,168,0,${x*.72})`),M.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=M,o.beginPath(),o.arc(0,0,1,0,Pb),o.fill(),o.restore()}let c=o.getImageData(0,0,Oi,Oi).data,l=new fn(r);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=mi,l.magFilter=mi;function h(f,d){let g=Math.max(0,Math.min(Oi-1.00001,Hr(f,n)-.5)),x=Math.max(0,Math.min(Oi-1.00001,Wr(d,n)-.5)),_=Math.floor(g),p=Math.floor(x),m=g-_,E=x-p,M=(p*Oi+_)*4;return[0,1,2].map(b=>((c[M+b]*(1-m)+c[M+4+b]*m)*(1-E)+(c[M+Oi*4+b]*(1-m)+c[M+Oi*4+4+b]*m)*E)/255)}return{texture:l,sample:h}}function zb(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);for(let[a,c]of[0,.28,.49,.59,1].entries())i.addColorStop(c,n.sky[a]);e.fillStyle=i,e.fillRect(0,0,512,256);let s=174,r=()=>(s=1664525*s+1013904223>>>0)/4294967296;for(let a=0;a<130;a++){let c=r()*512,l=56+r()*74,h=16+r()*53,f=e.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,a%5?"#fff3df08":"#75839c13"),f.addColorStop(1,"#ffffff00"),e.save(),e.translate(c,l),e.scale(h,2+r()*7),e.fillStyle=f,e.fillRect(-1,-1,2,2),e.restore()}let o=new fn(t);return o.colorSpace=De,o.mapping=nr,o}function X1(n,t,e,i,{phase:s="day",enabled:r=!0}={}){let o=W1[s]??W1.day,a={value:0},c={value:o.lamp},l={value:null},h={value:new Ve},f=new Map,d=[],g=e.querySelector("#finish-compare"),x=r,_=!1,p=null,m=null,E=null,M=null,b=[.84,.81,.82],D=new Map;function R(X,Z){for(let ot of Z.flat().filter(Boolean))f.has(ot)||f.set(ot,X)}function L(X){X&&!d.some(Z=>Z[0]===X)&&d.push([X,X.emissiveIntensity])}function I(X,Z,ot){let K=Cb[Z],ht=K??["paving","#ffffff","#898478",0,.86,5],lt=X.onBeforeCompile;X.onBeforeCompile=function(St,Tt){lt&&lt.call(X,St,Tt),Object.assign(St.uniforms,{courtActive:a,courtLampPower:c,courtField:l,courtBounds:h,courtColor:{value:new Nt(ht[1])},courtReference:{value:new Nt(ht[2])},courtDetail:{value:ot[ht[0]]},courtValues:{value:new j(ht[3],ht[4],1/ht[5])},courtRole:{value:Z==="plaster"||Z==="oxide"?1:Z==="paving"?2:Z==="grass"?3:0}}),St.vertexShader=`varying vec3 vCourtWorld;
`+St.vertexShader.replace("#include <project_vertex>",`
    vec4 cw = vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      cw = instanceMatrix*cw;
    #endif
    vCourtWorld=(modelMatrix*cw).xyz;
    #include <project_vertex>`),St.fragmentShader=`varying vec3 vCourtWorld; uniform float courtActive,courtLampPower,courtRole; uniform vec4 courtBounds; uniform vec3 courtColor,courtReference,courtValues; uniform sampler2D courtDetail,courtField; vec3 courtFieldValue;
`+St.fragmentShader,St.fragmentShader=St.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    courtFieldValue=vec3(0.0);
    if(courtActive>0.5){
     courtFieldValue=texture2D(courtField,(vCourtWorld.xz-courtBounds.xy)*courtBounds.zw).rgb;
     if(courtValues.x>0.001){
      vec3 nearN=abs(normalize(cross(dFdx(vCourtWorld),dFdy(vCourtWorld))));
      vec3 p=vCourtWorld*courtValues.z;
      vec2 uv=nearN.y>.58?p.xz:vec2(mix(p.x,p.z,smoothstep(.35,.65,nearN.x)),p.y);
      vec3 tone=clamp(texture2D(courtDetail,uv).rgb/courtReference,vec3(.69),vec3(1.34));
      vec3 tint=courtColor;
      float area=courtFieldValue.b;
      tint*=mix(vec3(.94,.955,.92),vec3(1.065,1.018,.965),area);
      if(courtRole>0.5&&courtRole<1.5)tint*=mix(vec3(.72,.74,.72),vec3(1.),smoothstep(.0,.68,vCourtWorld.y));
      if(courtRole>1.5&&courtRole<2.5)tint*=.959+.041*sin(vCourtWorld.x*.33+sin(vCourtWorld.z*.41));
      diffuseColor.rgb=mix(diffuseColor.rgb,tint*tone,courtValues.x);
     }
     if(courtRole>2.5){
      float moss=.89+.06*sin(vCourtWorld.x*.62+sin(vCourtWorld.z*.43))+.05*cos(vCourtWorld.z*.71);
      diffuseColor.rgb*=vec3(moss,.99*moss,.94*moss);
     }
    }`),St.fragmentShader=St.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    if(courtActive>0.5&&courtValues.x>0.001)roughnessFactor=mix(roughnessFactor,courtValues.y,courtValues.x);`),St.fragmentShader=St.fragmentShader.replace("#include <opaque_fragment>",`
    if(courtActive>0.5){
      float shade=courtFieldValue.r*(1.0-smoothstep(2.4,4.4,vCourtWorld.y));
      float hearth=courtFieldValue.g*courtLampPower;
      outgoingLight*=mix(vec3(1.),vec3(.73,.76,.80),shade);
      outgoingLight+=diffuseColor.rgb*vec3(.32,.20,.095)*hearth;
    }
    #include <opaque_fragment>`)},X.customProgramCacheKey=()=>"palace-finish-registered-v1",X.needsUpdate=!0}function A(){if(!m||!_)return;a.value=x?1:0,e.dataset.palaceFinish=x?"ready":"original",g&&(g.setAttribute("aria-pressed",String(x)),g.textContent=x?"\u041D\u043E\u0432\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435":"\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435");let{hemi:X,ambient:Z,moon:ot,interior:K,warm:ht,outdoor:lt}=m,St=o;if(x){t.background=M,t.fog.color.set(St.fog),n.toneMappingExposure=St.exposure,X.color.set(St.hemi),X.groundColor.set(St.ground),X.intensity=St.hemiPower,Z.color.set(St.ambient),Z.intensity=St.ambientPower,ot.color.set(St.sun),ot.intensity=St.power,K.intensity=St.near,ht.intensity=St.near*.69,lt.intensity=0;for(let[Tt,Dt]of d)Tt.emissiveIntensity=Dt*(.25+.85*St.lamp)}else{t.background=E.bg,t.fog.color.copy(E.fog),n.toneMappingExposure=E.exposure;for(let[Dt,{color:ft,ground:yt,power:Ut}]of Object.entries(E.lights)){let at=m[Dt];at.color.copy(ft),yt&&at.groundColor.copy(yt),at.intensity=Ut}lt.intensity=e.dataset.groundsZone?.84:0,ot.position.copy(E.sunPosition),ot.target.position.copy(E.sunTarget);let Tt=ot.shadow.camera;Object.assign(Tt,E.shadow),Tt.updateProjectionMatrix(),ot.target.updateMatrixWorld(!0),n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0);for(let[Dt,ft]of d)Dt.emissiveIntensity=ft}B=null}async function T(X,Z){m=Z,E={bg:t.background,fog:t.fog.color.clone(),exposure:n.toneMappingExposure,sunPosition:m.moon.position.clone(),sunTarget:m.moon.target.position.clone(),shadow:Object.fromEntries(["left","right","bottom","top","near","far"].map(ot=>[ot,m.moon.shadow.camera[ot]])),lights:Object.fromEntries(Object.entries(m).map(([ot,K])=>[ot,{color:K.color.clone(),ground:K.groundColor?.clone(),power:K.intensity}]))},e.dataset.palaceFinish="loading";try{let ot=Object.fromEntries(await Promise.all(["paving","stone","limewash","lacquer","ceramic"].map(async ht=>{let lt=await i.loadAsync("./textures/guard-pilot/"+ht+".webp");return lt.colorSpace=De,lt.wrapS=lt.wrapT=Jn,lt.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),[ht,lt]})));p=Ib(X),l.value=p.texture;let K=X.bounds;h.value.set(K.x0,K.z0,1/(K.x1-K.x0),1/(K.z1-K.z0));for(let[ht,lt]of f)I(ht,lt,ot);M=zb(o),_=!0,A(),e.dataset.palaceMaterialCount=String(f.size),e.dataset.palaceLightPhase=s,g&&new URLSearchParams(location.search).get("preview")==="finish"&&(g.hidden=!1,g.onclick=()=>{x=!x,A()})}catch(ot){e.dataset.palaceFinish="fallback",console.warn("Palace surfaces kept in their original finish.",ot)}}let B=null;function W(X,Z){if(!_||!x)return;let ot=m.moon,K=Math.round(X/10)*10,ht=Math.round(Z/10)*10;if(B?.[0]===K&&B?.[1]===ht)return;B=[K,ht];let[lt,St,Tt]=o.sunAt;if(ot.position.set(K+lt,St,ht+Tt),ot.target.position.set(K,0,ht),ot.target.updateMatrixWorld(!0),n.shadowMap.enabled){let Dt=ot.shadow.camera;Dt.left=-17,Dt.right=17,Dt.bottom=-17,Dt.top=17,Dt.near=.5,Dt.far=57,Dt.updateProjectionMatrix(),n.shadowMap.needsUpdate=!0}}function k(X,Z){if(!_||!x)return b;let ot=X+":"+Z;if(D.has(ot))return D.get(ot);let[K,ht]=p.sample(X,Z),lt=ht*o.lamp,St=o.guard.map((Tt,Dt)=>Math.min(1.15,Tt*(1-K*[.235,.218,.193][Dt])+lt*[.26,.15,.06][Dt]));return D.set(ot,St),St}function Y(){return _&&x?o.plant:"#b7bcc5"}return{register:R,fixture:L,start:T,update:W,tone:k,plantColor:Y,isActive:()=>_&&x}}var Xr=Math.PI*2,qr=2.399963,Lb=[new Nt("#736451"),new Nt("#7e6a56"),new Nt("#6d5f50"),new Nt("#80705f")],Db=[new Nt("#364c34"),new Nt("#516645"),new Nt("#627250"),new Nt("#455940"),new Nt("#344632"),new Nt("#757c52")],aT=[new Nt("#374f46"),new Nt("#4c6250"),new Nt("#536c56"),new Nt("#3c5647"),new Nt("#30473d")],q1=[new Nt("#4b6141"),new Nt("#697b48"),new Nt("#566a44"),new Nt("#768455")],Ub=[new Nt("#a96375"),new Nt("#c78191"),new Nt("#e0b0af"),new Nt("#c77b8b")],Nb=[new Nt("#606c50"),new Nt("#738258"),new Nt("#57684c"),new Nt("#8c8d60")],_e=(n,t,e)=>new j(n,t,e),Fb=(n,t,e)=>n+(t-n)*e,Zd=(n,t,e)=>n.clone().lerp(t,e);function ji(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function Zr(n){let t=n|0;return()=>ji(++t)}var Y1=[0,0],Z1=[0,1],J1=[1,0],Ob=[1,1],Yr=class{constructor(){this.p=[],this.c=[],this.uv=[]}tri(t,e,i,s=Db[0],r=1,o=Y1,a=Z1,c=J1){this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z),this.uv.push(...o,...a,...c);for(let l=0;l<3;l++)this.c.push(s.r*r,s.g*r,s.b*r)}quad(t,e,i,s,r,o=1,a=Y1,c=Z1,l=J1,h=Ob){this.tri(t,e,i,r,o,a,c,l),this.tri(i,e,s,r,o,l,c,h)}geom(t=!1){let e=new qe;if(e.setAttribute("position",new ge(this.p,3)),e.setAttribute("color",new ge(this.c,3)),e.setAttribute("uv",new ge(this.uv,2)),e.computeVertexNormals(),t){let i=e.getAttribute("normal"),s=new Map,r=[];for(let o=0;o<i.count;o++){let a=this.p.slice(3*o,3*o+3).map(c=>Math.round(c*1e5)).join(",");s.has(a)||s.set(a,_e(0,0,0)),s.get(a).add(_e(i.getX(o),i.getY(o),i.getZ(o))),r.push(a)}for(let o=0;o<i.count;o++){let a=s.get(r[o]).clone().normalize().multiplyScalar(.82);a.addScaledVector(_e(i.getX(o),i.getY(o),i.getZ(o)),.18).normalize(),i.setXYZ(o,a.x,a.y,a.z)}i.needsUpdate=!0}return e.computeBoundingBox(),e.computeBoundingSphere(),e}};function Bb(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=Zr(321);t.lineCap="round";for(let s=0;s<39;s++){let r=(s+.6)/40,o=229-193*r,a=s%3*.74;for(let c of[-1,1]){let l=(29+25*Math.sin(r*Math.PI)-r*18)*(.68+.44*e()),h=64+c*(7+e()*l),f=o-6-e()*(22+22*r),d=Math.floor(192+60*e());t.strokeStyle=`rgba(${d},${d},${Math.round(d*.94)},${.42+e()*.56})`,t.lineWidth=1.36+e()*1.5,t.beginPath(),t.moveTo(64+c*e()*4,o+a),t.quadraticCurveTo(64+c*l*.62,o-4,h,f),t.stroke()}}t.strokeStyle="rgba(151,141,108,.94)",t.lineWidth=1.6,t.beginPath(),t.moveTo(64,239),t.quadraticCurveTo(67,132,64,27),t.stroke();let i=new fn(n);return i.colorSpace=De,i.anisotropy=4,i}function $1(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=Zr(333);t.fillStyle="#eee6d4",t.fillRect(0,0,n.width,n.height);for(let s=0;s<360;s++){let r=e()*128,o=e()*256,a=8+e()*46;t.strokeStyle=s%4?"#5e4d3852":"#fff9e88a",t.lineWidth=.25+e()*1.55,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+(e()-.5)*5,o+a*.32,r+(e()-.5)*5,o+a*.73,r+(e()-.5)*4,o+a),t.stroke()}let i=new fn(n);return i.colorSpace=De,i.wrapS=i.wrapT=Jn,i.anisotropy=4,i}function Ic(n,t,e,i,s,r=Lb){let o=t.at(-1).clone().sub(t[0]).normalize(),a=Math.abs(o.y)>.8?_e(0,0,1):_e(0,1,0),c=[];for(let l=0;l<t.length;l++){let h=t[Math.min(t.length-1,l+1)].clone().sub(t[Math.max(0,l-1)]).normalize(),f=h.clone().cross(a).normalize(),d=h.clone().cross(f).normalize();c.push(Array.from({length:i},(g,x)=>{let _=x*Xr/i,p=e[l]*(.86+.25*ji(s*17+x*11+(l?s:0)));return t[l].clone().addScaledVector(f,p*Math.cos(_)).addScaledVector(d,p*Math.sin(_))}))}for(let l=0;l<c.length-1;l++)for(let h=0;h<i;h++){let f=(h+1)%i,d=r[(s+h*3)%r.length],g=.83+.24*ji(s+h*5),x=h/i,_=(h+1)/i,p=t[l].y*.53,m=t[l+1].y*.53;n.quad(c[l][h],c[l][f],c[l+1][h],c[l+1][f],d,.96+.1*(g-.85),[x,p],[_,p],[x,m],[_,m])}for(let l=0;l<i;l++)n.tri(c.at(-1)[l],c.at(-1)[(l+1)%i],t.at(-1),r[0],.78)}function K1(n,t,e,i,s,r,o,a,c=!1){let l=a?6:3;for(let h=0;h<l;h++){let f=i+h*qr+.41*o(),d=Math.cos(f),g=Math.sin(f),x=e*(.48+o()*.68),_=x*(.12+o()*.18),p=t.x+(o()-.5)*e*.35,m=t.y+(o()-.56)*e*.3,E=t.z+(o()-.5)*e*.35,M=x*(.13+o()*.29),b=s[Math.floor(o()*s.length)],D=_e(p-d*x*.21,m-M*.28,E-g*x*.21),R=_e(p+d*x*.38,m+M*.32,E+g*x*.38),L=_e(p+d*x,m+M,E+g*x);if(c){let I=_*1.46,A=(o()-.5)*I*.93,T=_e(D.x-g*I*.44,D.y+A*.3,D.z+d*I*.44),B=_e(D.x+g*I*.44,D.y-A*.3,D.z-d*I*.44),W=_e(R.x-g*I,R.y+A,R.z+d*I),k=_e(R.x+g*I,R.y-A,R.z-d*I),Y=_e(L.x-g*I*.63,L.y+A*.4,L.z+d*I*.63),X=_e(L.x+g*I*.63,L.y-A*.4,L.z-d*I*.63);n.quad(T,B,W,k,b,r,[0,0],[1,0],[0,.49],[1,.49]),n.quad(W,k,Y,X,b,r,[0,.49],[1,.49],[0,1],[1,1])}else n.quad(D,_e(R.x-g*_,R.y-.032,R.z+d*_),_e(R.x+g*_,R.y+.018,R.z-d*_),L,b,r),a&&n.tri(D,_e(R.x-g*_*.16,R.y+_*.93,R.z+d*_*.16),L,b,r*1.1)}}function kb(n,t,e,i,s,r,o,a,c=!1){let l=Zr(o),h=a?c?28:25:c?11:10;for(let f=0;f<h;f++){let d=f*qr+l()*.7,g=2*l()-1,x=Math.pow(l(),.33),_=Math.sqrt(1-g*g)*x,p=_e(t.x+e*Math.cos(d)*_,t.y+i*g*x,t.z+s*Math.sin(d)*_),m=(.155+.25*l())*Math.sqrt(e*s)*1.5;K1(n,p,m,d,r,.82+.31*((g+1)*.5),l,a,c)}}function Jd(n,t,e,i,s,r,o,a=!1){let c=Zr(r),l=o?8:5,h=new Nt(a?"#c3d6c6":"#d7dbc5"),f=new Nt("#e5dfc9");for(let d=0;d<l;d++){let g=d*qr+c()*.8,x=Math.cos(g),_=Math.sin(g),p=d===0?0:Math.sqrt(d/l)*(.69+c()*.24),m=t.x+e*x*p,E=t.y+(c()-.53)*i*1.14,M=t.z+s*_*p,b=e*(.51+c()*.32),D=(a?.74:.61)*s*(.52+c()*.51),R=.4+c()*.49,L=-_,I=x,A=i*(.23+c()*.28),T=4,B=3,W=h.clone().lerp(f,.15+.46*c()),k=[];for(let Y=0;Y<=B;Y++){let X=Y/B,Z=X*2-1;for(let ot=0;ot<=T;ot++){let K=ot/T,ht=K*2-1,lt=(1-ht*ht)*A+Math.sin(ot*1.77+d*3.1)*.025;k.push([_e(m+x*b*ht+L*D*Z*Math.cos(R),E+D*Z*Math.sin(R)+lt,M+_*b*ht+I*D*Z*Math.cos(R)),[d%2?K:1-K,X]])}}for(let Y=0;Y<B;Y++)for(let X=0;X<T;X++){let Z=Y*(T+1)+X,[ot,K]=k[Z],[ht,lt]=k[Z+1],[St,Tt]=k[Z+T+1],[Dt,ft]=k[Z+T+2];n.quad(ot,ht,St,Dt,W,.85+.14*Math.sin(d+r),K,lt,Tt,ft)}}}function j1(n){let t=Zr(n),e=(t()<.5?-1:1)*(.35+t()*.43),i=(t()-.5)*.51,s=[_e(0,-.074,0),_e(.07*e,.37,.025),_e(.25*e,1.1,.18*i),_e(-.22*e,1.83,-.27*i),_e(.42*e,2.5,i*.56),_e(.91*e,3.1,i*.9),_e(.65*e,3.62,i),_e(.58*e,3.84,i*.76)],r=[],o=[];for(let a=0;a<9;a++){let c=2+Math.min(4,Math.floor(a*.62)),l=s[c].clone(),h=a*qr+n*.061+(t()-.5)*.55,f=Math.cos(h),d=Math.sin(h),g=Fb(2.07,.75,a/8)*(.74+t()*.36),x=.29+t()*.54,_=_e(l.x+f*g*.33,l.y+.13,l.z+d*g*.26),p=_e(l.x+f*g*.75,l.y+x*.54,l.z+d*g*.68),m=_e(l.x+f*g,l.y+x,l.z+d*g);r.push({pts:[l,_,p,m],r:[.105-a*.0075,.074-a*.005,.037,.009]});for(let E=0;E<4;E++){let M=Zd(_,m,.3+E*.17),b=h+(E%2?1:-1)*(.42+t()*.98),D=.27+t()*.54,R=_e(M.x+Math.cos(b)*D,M.y+.14+t()*.25,M.z+Math.sin(b)*D);E%2===0&&r.push({pts:[M,Zd(M,R,.56),R],r:[.031,.02,.005]}),o.push({p:R,rx:.41+t()*.31,ry:.15+t()*.19,rz:.35+t()*.26})}}return o.push({p:_e(.56*e,3.94,i),rx:.63,ry:.27,rz:.6}),{pts:s,arms:r,caps:o}}function Q1(n,t){let e=new Yr,i=new Yr,s=j1(n);Ic(e,s.pts,[.255,.204,.167,.136,.111,.075,.042,.016],t?9:5,n);for(let r=0;r<5;r++){let o=r*Xr/5+ji(n)*Xr,a=.43+ji(r+n)*.35,c=_e(Math.cos(o)*a,-.025,Math.sin(o)*a);Ic(e,[_e(0,.27,0),Zd(_e(0,.28,0),c,.58),c],[.14,.074,.012],t?6:3,n+r)}for(let[r,o]of s.arms.entries())(t||r%3===0)&&Ic(e,o.pts,o.r,t?6:4,n+r);for(let[r,o]of s.caps.entries())Jd(i,o.p,o.rx,o.ry,o.rz,n*81+r*19,t);return[e.geom(t),i.geom()]}function Gb(n,t){let e=new Yr,i=new Yr,s=Zr(n),r=(s()-.5)*.49,o=[_e(0,-.055,0),_e(.045,.76,0),_e(r*.53,1.8,.09),_e(r*.97,3.14,-.07),_e(r,4.35,-.1)];Ic(e,o,[.2,.16,.115,.07,.009],t?8:5,n);for(let a=0;a<9;a++){let c=1.05+a*.36,l=Math.pow(1-a/9,.69),h=a<6?4:3;for(let f=0;f<h;f++){let d=a*qr+f*Xr/h+n*.06,g=(.26+s()*.27)*l,x=Math.cos(d),_=Math.sin(d),p=_e(r*(.3+a*.08)+g*x,c+(s()-.5)*.22,g*_);Ic(e,[_e(r*(.3+a*.08),c-.22,0),p],[.045*l+.014,.008],4,n+f+a),Jd(i,p,.32+.44*l,.37+.17*l,.27+.36*l,n*92+a*77+f*23,t,!0)}}return Jd(i,_e(r,4.23,-.1),.28,.34,.28,n*65,t,!0),[e.geom(t),i.geom()]}function Vb(n,t){let e=new Yr,i=Zr(t);if(n==="shrub")for(let s=0;s<7;s++){let r=s*qr,o=s*.058;kb(e,_e(Math.cos(r)*o,.23+i()*.22,Math.sin(r)*o),.22,.19,.24,q1,s*98+t,!0)}else{let s=n==="flower";for(let r=0;r<(s?7:11);r++){let o=r*qr,a=.055+.2*i(),c=Math.cos(o)*a,l=Math.sin(o)*a,h=(s?.32:.126)+i()*(s?.32:.16),f=Math.cos(o),d=Math.sin(o),g=.012+i()*.013,x=_e(c,0,l),_=_e(c+f*h*.26,h*.56,l+d*h*.26),p=_e(c+f*h*.48,h,l+d*h*.48);if(e.quad(x,_e(_.x-d*g,_.y,_.z+f*g),_e(_.x+d*g,_.y,_.z-f*g),p,Nb[r%4]),s){K1(e,_,.14,o,q1,.91,i,!1);for(let m=0;m<6;m++){let E=m*Xr/6+o,M=.035+i()*.025,b=E-.44,D=E+.44,R=_e(p.x+Math.cos(b)*M,p.y+.022,p.z+Math.sin(b)*M),L=_e(p.x+Math.cos(D)*M,p.y+.021,p.z+Math.sin(D)*M),I=_e(p.x+Math.cos(E)*M*1.15,p.y+.031,p.z+Math.sin(E)*M*1.15);e.quad(p,R,L,I,Ub[(t+r+m)%4])}}}}return e.geom()}function $d(n,t,e){let i=new Ni({vertexColors:!0,side:$e,roughness:.93}),s=new Ni({map:Bb(),alphaTest:.27,vertexColors:!0,side:$e,roughness:.96}),r=new Ji().loadAsync("./textures/planting-v1/pine-spray.webp").then(p=>(p.colorSpace=De,p.anisotropy=4,s.map.dispose(),s.map=p,s.needsUpdate=!0,!0)).catch(()=>!1),o=new Ni({map:$1(),vertexColors:!0,roughness:.96});t.register("plain",[i,s,o]);let a=new Map,c=new Map,l=[],h=e?25:19,f=h*h,d=(h+6)**2;function g(p,m,E,M,b){let D=p==="pine"?4:3,R=Math.abs(b|0)%D,L=p+"|"+R+"|"+Math.floor(m/24)+","+Math.floor(E/24);a.has(L)||a.set(L,{kind:p,form:R,spots:[]}),a.get(L).spots.push({x:m,z:E,height:M,index:b})}function x(){let p=new pn,m={pine:0,cypress:0,grass:0,shrub:0,flower:0};for(let{kind:E,form:M,spots:b}of a.values()){let D=E+"|"+M,R=E==="pine"||E==="cypress";if(!c.has(D)){let k=E==="pine"?Q1:Gb;c.set(D,R?[k(M*127+13,!0),k(M*127+13,!1)]:[[Vb(E,M*127+11)]])}let L=c.get(D),I=[];for(let[k,Y]of L.entries()){let X=[];for(let[Z,ot]of Y.entries()){let K=new Ts(ot,R?Z===0?o:Z===1?s:i:i,b.length);for(let[ht,lt]of b.entries()){let St=lt.index*733+Math.round(lt.x*23+lt.z*43),Tt=R?lt.height/(E==="pine"?4.27:4.49):lt.height;p.position.set(lt.x,R?-.055:.014,lt.z),p.rotation.set(0,ji(St)*Xr,0),p.scale.set(Tt*(.88+.2*ji(St+18)),Tt,Tt*(.86+.21*ji(St+61))),p.updateMatrix(),K.setMatrixAt(ht,p.matrix)}K.instanceMatrix.needsUpdate=!0,K.computeBoundingSphere(),K.castShadow=e&&R&&(Z===0||k===0),K.receiveShadow=e,K.visible=!R||k===1,n.add(K),X.push(K)}I.push(X)}m[E]+=b.length;let A=Math.min(...b.map(k=>k.x)),T=Math.max(...b.map(k=>k.x)),B=Math.min(...b.map(k=>k.z)),W=Math.max(...b.map(k=>k.z));l.push({x0:A,x1:T,z0:B,z1:W,list:I,tree:R,near:!1})}return m}function _(p,m,E){for(let M of l){let b=Math.max(M.x0-p,0,p-M.x1),D=Math.max(M.z0-m,0,m-M.z1),R=b*b+D*D;if(M.tree){let L=R<(M.near?d:f);M.near=L;for(let I of M.list[0])I.visible=L;for(let I of M.list[1])I.visible=!L&&R<(E+13)**2}else{let L=R<(e?53:37)**2;for(let I of M.list[0])I.visible=L}}}return{record:g,mount:x,tick:_,ready:r}}function tg(n,t,e,i,s,r){let o=Math.abs(r|0)%4,a=o*127+13,c=r*733+Math.round(e*23+i*43),l=s/4.27,h=new Ni({map:$1(),vertexColors:!0,roughness:.96});t.register("plain",[h]);let[f]=Q1(a,!0),d=new Ts(f,h,1),g=new pn;g.position.set(e,-.055,i),g.rotation.set(0,ji(c)*Xr,0),g.scale.set(l*(.88+.2*ji(c+18)),l,l*(.86+.21*ji(c+61))),g.updateMatrix(),d.setMatrixAt(0,g.matrix),d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),d.castShadow=!0,d.receiveShadow=!0,n.add(d);let x=j1(a),_=x.caps.filter((E,M)=>M%4===1||M%4===3||M===36).map(E=>({...E,p:E.p.clone(),terminal:!1})),p=x.arms.map(E=>{let M=E.pts.length===4,b=E.pts.at(-1),D=b.clone().sub(E.pts.at(-2)).normalize();return{p:b.clone().addScaledVector(D,.035).add(_e(0,.044,0)),tip:b.clone(),rx:M?.48:.35,ry:M?.25:.19,rz:M?.42:.31,terminal:!0}});return{clusters:[..._,...p].map(E=>({...E,p:E.p.applyMatrix4(g.matrix),tip:E.tip?.applyMatrix4(g.matrix)})),scale:l,terminals:p.length}}var yn=Object.freeze({x:243.38,z:-98.59,height:3.94,index:1,views:16}),Kd=Math.PI/8,Hb=n=>Math.atan2(Math.sin(n),Math.cos(n));function Wb(n,t=-1){return t>=0&&Math.abs(Hb(n-t*Kd))<=Kd*.5+.013?t:(Math.round(n/Kd)%16+16)%16}function eg(n,t){let e=new On(n,t,4,3),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=r/n*2,c=o/t*2;i.setZ(s,t*(.17*(1-a*a)-.079*c*c)),i.setY(s,o+t*.055*Math.sin(a*2.88))}return e.computeVertexNormals(),e}function ng(n,t,e){let i=new An,s=new Ji,r=[],o=[];n.add(i),i.visible=!1;let a=new Map,c=384,l=224;function h(p){if(a.has(p))return a.get(p);let m=p%8,E=.75/(c*4),M=.75/(l*2),b=m%4*.25,D=(1-Math.floor(m/4))*.5,R={x:b+E,y:D+M,w:.25-2*E,h:.5-2*M};return a.set(p,R),R}let f=tg(i,t,yn.x,yn.z,yn.height,yn.index);for(let p of f.clusters){let m=r.length,E=new Nt(m%3===0?"#e4e6d3":m%3===1?"#f4efd6":"#efeedc"),M=new Kn({color:E.clone(),toneMapped:!1,alphaTest:.29,side:$e}),b=M.clone(),D=(p.terminal?p.rx*1.74+p.rz*.37:p.rx*2.88+p.rz*.54)*f.scale,R=(p.terminal?p.ry*.73+.37:p.ry*1.01+.72)*f.scale,L=new ze(eg(D,R),M);L.position.copy(p.p),L.receiveShadow=!0,i.add(L);let I=new ze(eg(D*.88,R*.94),b);I.position.copy(p.p).add(new j(0,-R*.19,0)),I.rotation.order="YXZ",I.rotation.set(-1.25,m*.26,-.1*Math.sin(m)),I.receiveShadow=!0,i.add(I),r.push({front:L,bottom:I,mat:M,under:b,pigment:E,n:m,uvFront:L.geometry.attributes.uv.array.slice(),uvBottom:I.geometry.attributes.uv.array.slice(),frame:-1})}let d=Promise.all([0,1].map(p=>s.loadAsync("./textures/pine-trial-v1/needles-"+p+".webp").then(m=>{m.colorSpace=De,m.anisotropy=4,o[p]=m}))).then(()=>!0).catch(()=>!1);function g(p,m,E){let M=p.geometry.attributes.uv;for(let b=0;b<M.count;b++)M.setXY(b,E.x+m[b*2]*E.w,E.y+m[b*2+1]*E.h);M.needsUpdate=!0}let x=-1;function _(p){if(!i.visible||!o[1]||!o[0])return;let m=p.position.x,E=p.position.z,M=Math.atan2(m-yn.x,E-yn.z),b=Wb(M,x);x=b,e.dataset.pineAngle=String(b);for(let D of r){let R=D.front.position,L=m-R.x,I=E-R.z,A=Math.hypot(L,I),T=Math.atan2(p.position.y-R.y,Math.max(.7,A));D.front.rotation.order="YXZ",D.front.rotation.set(-Math.max(-.49,Math.min(.49,T))+.05*Math.sin(D.n),Math.atan2(L,I),.07*Math.sin(D.n*1.83));let B=t.tone(R.x,R.z);D.mat.color.setRGB(D.pigment.r*B[0],D.pigment.g*B[1],D.pigment.b*B[2]),D.under.color.copy(D.mat.color).multiplyScalar(.82);let W=(b+D.n%5*3)%16;if(D.frame===W)continue;D.mat.map||(D.mat.needsUpdate=!0,D.under.needsUpdate=!0),D.mat.map=D.under.map=o[W>>3];let k=h(W);g(D.front,D.uvFront,k),g(D.bottom,D.uvBottom,k),D.frame=W}}return{group:i,ready:d,tick:_,layers:r.length,terminals:f.terminals}}var Bi=.16,jd=3.54,Xb=n=>n.pavilion?1.14:.68;function sg(n){let t=Pc(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=Xb(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function ea(){return{v:[],idx:[],uv:[]}}function Jr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var ig=([n,t,e])=>[n/2.5,-e/2.5];function rg(n){let t=sg(n),e={top:ea(),underside:ea(),fascia:ea()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,d,g,x=0)=>[r+i*f-s*d,jd+g-x,o+s*f+i*d],h=0;for(let f=1;f<t.length;f++){let[d,g]=t[f-1],[x,_]=t[f],p=h;h+=Math.hypot(x-d,_-g);let m=M=>[l(a,d,g,M),l(a,x,_,M),l(c,x,_,M),l(c,d,g,M)],E=[[a/2.5,p/2.5],[a/2.5,h/2.5],[c/2.5,h/2.5],[c/2.5,p/2.5]];Jr(e.top,m(0),E),Jr(e.underside,m(Bi),E,!0);for(let[M,b,D]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])b||Jr(e.fascia,[l(M,d,g),l(M,x,_),l(M,x,_,Bi),l(M,d,g,Bi)],[[d,g],[x,_],[x,_-Bi],[d,g-Bi]],D)}for(let f of[0,t.length-1]){let[d,g]=t[f];Jr(e.fascia,[l(a,d,g),l(c,d,g),l(c,d,g,Bi),l(a,d,g,Bi)],[[a,0],[c,0],[c,-Bi],[a,-Bi]],f!==0)}return e}function og({x:n,z:t,r:e,arms:i}){let s={top:ea(),underside:ea(),fascia:ea()},r=[n,jd+.68,t],o=c=>[c[0],c[1]-Bi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,h]]of a.entries()){let f=i[c],d=f?sg({w:f}):[[-e,0],[e,0]];d[0][0]>-e+.001&&d.unshift([-e,0]),d.at(-1)[0]<e-.001&&d.push([e,0]);let g=d.map(([x,_])=>[n+l*e+h*x,jd+_,t+h*e-l*x]);for(let x=1;x<g.length;x++){let _=g[x-1],p=g[x],m=[_,p,r];Jr(s.top,m,m.map(ig)),Jr(s.underside,m.map(o),m.map(ig),!0),(!f||d[x-1][0]<-f-.745||d[x][0]>f+.745)&&Jr(s.fascia,[_,o(_),o(p),p],[[0,0],[0,Bi],[1,Bi],[1,0]])}}return s}function zc(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,h)=>l-h),s=i("x"),r=i("z"),o=[],a=(c,l,h)=>h.x0<c&&c<h.x1&&h.z0<l&&l<h.z1;for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],f=(l+h)/2,d=null;for(let g=1;g<=s.length;g++){let x=(s[g-1]+s[g])/2,_=g<s.length&&n.some(p=>a(x,f,p))&&!t.some(p=>a(x,f,p));_&&d===null&&(d=s[g-1]),!_&&d!==null&&(o.push({x0:d,x1:s[g-1],z0:l,z1:h}),d=null)}}return o}function ag(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:h,sphere:f,shutGate:d,door:g,streetLamp:x,galleryLamp:_,ladiesStyle:p,guardModel:m,red:E,plinth:M,pavingMat:b,scene:D,addGardenPondLife:R,fullTrees:L,rockShape:I,finish:A,planting:T}=n,B=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),W=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),k=b,Y=r("#aa9f89",o,.89),X=r("#d0c3a6",o,.86),Z=r("#874e42",o,.96),ot=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),K=r("#bb674a",a,.76),ht=r("#534731",o,.86),lt=r("#8e7042",a,.72),St=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Tt=r("#8f7045",o,.84),Dt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),ft=r("#2d2424",a,.96),yt=r("#674d3d",a,.92),Ut=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),at=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Vt=r("#4d4438",a,1),qt=["#455c45","#54684c","#69765a","#747851"].map(v=>r(v,null,1)),Yt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ae=(v,S,z,O)=>{let V=[],q=[];for(let nt of zc(v,S)){let tt=V.length/3;V.push(nt.x0,z,nt.z0,nt.x0,z,nt.z1,nt.x1,z,nt.z0,nt.x1,z,nt.z1),q.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2)}V.length&&s(V,q,O)},Ae=ce.water.map(v=>v.b),we=ce.paths.concat(ce.courts.filter(v=>v.style!=="garden").map(v=>v.b)),J=[...ce.reserves,...Ae,...ce.lawns],tn=zc(we,[...J,...ce.formal.paving]),Me=r("#696b6c",k.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});if(A){let v={paving:[Me],stone:[Y,X],oxide:[Z],lacquer:[ot,K],timber:[yt,St,lt,ft,Vt],coolWood:[Ut],slate:[ht,Tt],glazed:[Dt],grass:[B,W],plain:[...qt,Yt]};for(let[S,z]of Object.entries(v))A.register(S,z);A.fixture(at)}ae(tn,[],-.008,k),ae(ce.formal.paving,J,-.009,Me),ae(ce.thresholds.flatMap(v=>v.line.slice(1).map(([S,z],O)=>{let[V,q]=v.line[O];return{x0:Math.min(S,V)-(S===V?1.31:0),x1:Math.max(S,V)+(S===V?1.31:0),z0:Math.min(z,q)-(z===q?1.31:0),z1:Math.max(z,q)+(z===q?1.31:0)}})),[],.001,k),ae(ce.lawns,ce.reserves,-.017,W),ae([ll],[...ce.reserves,...Ae],-.057,B);let Ht=(v,S,z,O,V,q,nt,tt)=>{let pt=Math.hypot(z-v,O-S);pt>.005&&t((v+z)/2,nt+V/2,(S+O)/2,pt,V,q,tt,Math.atan2(S-O,z-v))};function Qt(v){let S=v.h>5,z=v.h,O=v.d;if(Ht(v.x,v.z,v.a,v.b,z-.5,O,.02,Z),Ht(v.x,v.z,v.a,v.b,S?1.16:.65,O+.18,.02,Y),Ht(v.x,v.z,v.a,v.b,.13,O+.26,z-.61,yt),Ht(v.x,v.z,v.a,v.b,S?.38:.19,O+.49,z-.45,ht),S){let V=Math.max(1,Math.ceil(Math.hypot(v.a-v.x,v.b-v.z)/18));for(let q=0;q<V;q++){let nt=(q+.52)/V,tt=v.x+(v.a-v.x)*nt,pt=v.z+(v.b-v.z)*nt;t(tt,z-.16,pt,.94,.33,.94,Z)}}}for(let v of ce.walls)v.umen||Qt(v);let ue=ce.reserves,se=[...new Set(ue.flatMap(v=>[v.x0,v.x1]))].sort((v,S)=>v-S),pe=[...new Set(ue.flatMap(v=>[v.z0,v.z1]))].sort((v,S)=>v-S),Ye=(v,S)=>ue.some(z=>v>z.x0&&v<z.x1&&S>z.z0&&S<z.z1);function H(v,S,z,O){let V=[];for(let{line:nt}of ce.thresholds)for(let tt=1;tt<nt.length;tt++){let[pt,mt]=nt[tt-1],[gt,wt]=nt[tt];O&&pt===gt&&Math.min(mt,wt)<=v&&Math.max(mt,wt)>=v&&V.push(pt),!O&&mt===wt&&Math.min(pt,gt)<=v&&Math.max(pt,gt)>=v&&V.push(mt)}let q=S;for(let nt of V.filter(tt=>tt>S-1.6&&tt<z+1.6).sort((tt,pt)=>tt-pt)){let tt=Math.min(z,nt-1.72);tt>q&&(O?Ht(q,v,tt,v,2.4,.51,0,Z):Ht(v,q,v,tt,2.4,.51,0,Z)),q=Math.max(q,nt+1.72)}z>q&&(O?(Ht(q,v,z,v,2.4,.51,0,Z),Ht(q,v,z,v,.17,.73,2.42,ht)):(Ht(v,q,v,z,2.4,.51,0,Z),Ht(v,q,v,z,.17,.73,2.42,ht)))}for(let v of se)for(let S=1;S<pe.length;S++){let z=pe[S-1],O=pe[S],V=(z+O)/2;Ye(v-.01,V)!==Ye(v+.01,V)&&H(v,z,O,!1)}for(let v of pe)for(let S=1;S<se.length;S++){let z=se[S-1],O=se[S],V=(z+O)/2;Ye(V,v-.01)!==Ye(V,v+.01)&&H(v,z,O,!0)}function P(v,S,z,O,V,q,nt,tt=0,pt=!1,mt=!1){let gt=O*.5;for(let wt of[-1,1]){let zt=gt+.67,It=gt*.44,bt=(Ne,We)=>[v+Math.sin(tt)*wt*Ne,We,S+Math.cos(tt)*wt*Ne],[Ct,Mt,Bt]=bt((zt+It)/2,V+q*.26),[Jt,de,Te]=bt(It/2,V+q*.76);e(Ct,Mt,Bt,z+1.6,.24,Math.hypot(zt-It,q*.52)+.08,nt,tt,h,wt*Math.atan2(q*.52,zt-It)),e(Jt,de,Te,z+.98,.24,Math.hypot(It,q*.48)+.09,nt,tt,h,wt*Math.atan2(q*.48,It));let[re,xe,ye]=bt(zt-.03,V+.045);if(t(re,xe,ye,z+1.63,.18,.17,lt,tt),pt){let Ne=Math.max(8,Math.min(96,Math.ceil(z/1.05)));for(let We=0;We<Ne;We++){let Fe=(We+.5-Ne/2)*(z+.7)/Ne,on=Math.cos(tt)*Fe,rr=-Math.sin(tt)*Fe;e(Ct+on,Mt+.13,Bt+rr,.055,.04,Math.hypot(zt-It,q*.52),Tt,tt,h,wt*Math.atan2(q*.52,zt-It)),e(Jt+on,V+q*.76+.13,Te+rr,.055,.04,Math.hypot(It,q*.48),Tt,tt,h,wt*Math.atan2(q*.48,It))}}for(let Ne of[-1,1]){let We=re+Ne*(z+.98)*.5*Math.cos(tt),Fe=ye-Ne*(z+.98)*.5*Math.sin(tt);e(We,V+.225,Fe,.52,.22,.33,lt,tt,h,0,.24*Ne)}}if(t(v,V+q+.12,S,z+1.12,.24,.25,lt,tt),mt){let wt=Math.cos(tt),zt=Math.sin(tt);for(let It of[-1,1]){let bt=It*(z*.5-.045),Ct=[],Mt=[];for(let[Jt,de]of[[-gt,-.17],[gt,-.17],[gt,.14*q],[gt*.44,.52*q],[0,q],[-gt*.44,.52*q],[-gt,.14*q]])Ct.push(v+bt*wt+Jt*zt,V+de,S-bt*zt+Jt*wt),Mt.push((Jt+gt)/3,(de+.17)/3);let Bt=[];for(let Jt=1;Jt<6;Jt++)Bt.push(...It>0?[0,Jt+1,Jt]:[0,Jt,Jt+1]);s(Ct,Bt,ot,Mt)}}}function rt(v,S,z,O,V){Ht(v,S,z,O,.16,.28,V+.71,X),Ht(v,S,z,O,.14,.27,V+.1,Y);let q=Math.max(1,Math.ceil(Math.hypot(z-v,O-S)/3.2));for(let nt=0;nt<=q;nt++){let tt=nt/q,pt=v+(z-v)*tt,mt=S+(O-S)*tt;t(pt,V+.43,mt,.21,.84,.21,X),t(pt,V+.88,mt,.28,.14,.28,Y)}}for(let v of ce.terraces){let{top:S,h:z,ramps:O}=v,V=(S.x0+S.x1)/2,q=(S.z0+S.z1)/2,nt=S.x1-S.x0,tt=S.z1-S.z0,pt=v.id.startsWith("outer");for(let mt=0;mt<3;mt++){let gt=(2-mt)*(pt?1.18:.32),wt=(mt+.5)*z/3;if(t(V,wt,q,nt+gt,z/3-.016,tt+gt,pt||mt===1?X:Y),pt)for(let zt of[-1,1]){let It=q+zt*(tt+gt)*.5,bt=V+zt*(nt+gt)*.5;Ht(V-(nt+gt)*.5,It,V+(nt+gt)*.5,It,.112,.24,wt+z/6-.09,Y),Ht(bt,q-(tt+gt)*.5,bt,q+(tt+gt)*.5,.112,.24,wt+z/6-.09,Y);for(let Ct=0;Ct<Math.floor(nt/4.2);Ct++){let Mt=V-nt*.47+(Ct+.5)*4.2;t(Mt,wt-.08,It+zt*.021,3.54,.43,.06,X),t(Mt,wt-.3,It+zt*.04,3.68,.041,.086,Y)}}}ae([S],[],z+.012,k);for(let mt of[S.x0+.14,S.x1-.14])rt(mt,S.z0+.12,mt,S.z1-.12,z);for(let{face:mt,b:gt}of O){let wt=mt==="s"?S.z1-.13:S.z0+.13;rt(S.x0+.13,wt,gt.x0-.15,wt,z),rt(gt.x1+.15,wt,S.x1-.13,wt,z);let zt=gt.z1-gt.z0,It=Math.ceil(z/.155);for(let Ct=0;Ct<It;Ct++){let Mt=(Ct+.5)/It,Bt=(Ct+1)*z/It,Jt=mt==="s"?gt.z1-Mt*zt:gt.z0+Mt*zt;t(V,Bt/2,Jt,gt.x1-gt.x0,Bt,zt/It-.014,X)}for(let Ct of[gt.x0+.09,gt.x1-.09]){let Mt=(mt==="s"?1:-1)*Math.atan2(z,zt);e(Ct,z/2+.63,(gt.z0+gt.z1)/2,.23,.17,Math.hypot(z,zt),X,0,h,Mt);for(let Bt=0;Bt<5;Bt++){let Jt=Bt/5,de=mt==="s"?gt.z1-Jt*zt:gt.z0+Jt*zt;t(Ct,Jt*z+.29,de,.21,.6,.21,Y)}}let bt=mt==="s"?gt.z1+1.5:gt.z0-1.5;for(let Ct of[-1,1])m([V,bt,mt==="s"?0:Math.PI,1],Ct,{id:"formal-"+V+":"+bt})}for(let{face:mt,b:gt}of v.joins||[]){let wt=mt==="s"?S.z1-.13:S.z0+.13;rt(S.x0+.13,wt,gt.x0-.15,wt,z),rt(gt.x1+.15,wt,S.x1-.13,wt,z)}}for(let{b:v,h0:S,h1:z}of ce.formal.links){let O=v.x1-v.x0,V=(v.x0+v.x1)*.5,q=Math.max(1,Math.ceil(Math.abs(z-S)/.145)),nt=(v.z1-v.z0)/q;for(let tt=0;tt<q;tt++){let pt=S+(z-S)*(tt+.5)/q,mt=v.z0+(tt+.5)*nt;t(V,pt*.5-.028,mt,O,pt+.008,nt-.003,X),ae([{x0:v.x0+.09,x1:v.x1-.09,z0:mt-nt*.5+.002,z1:mt+nt*.5-.002}],[],pt+.012,k)}for(let tt of[v.x0+.12,v.x1-.12]){let pt=z-S,mt=v.z1-v.z0,gt=-Math.atan2(pt,mt);e(tt,(S+z)*.5+.81,(v.z0+v.z1)*.5,.24,.135,Math.hypot(mt,pt),X,0,h,gt);let wt=Math.ceil(mt/2.5);for(let zt=0;zt<=wt;zt++){let It=zt/wt,bt=v.z0+It*mt,Ct=S+It*pt;t(tt,Ct+.412,bt,.24,.808,.24,X),t(tt,Ct+.9,bt,.3,.13,.3,Y)}}}let{level:dt,segments:At,stairs:xt,corners:Xt}=ce.patrol,Lt=r("#a78369",o,.91),Ft=r("#b7a08a",o,.82),oe=(v,S,z,O,V,q=.31)=>Ht(v,S,z,O,.128,q,V,Ft),Et=(v,S,z)=>v.axis==="x"?[S,v.wall+v.inward*z]:[v.wall+v.inward*z,S],$t=(v,S,z,O)=>t((v.x0+v.x1)*.5,S,(v.z0+v.z1)*.5,v.x1-v.x0,z,v.z1-v.z0,O),me=(v,S,z,O,V=!1)=>{if(z-S<.08)return;let q=Et(v,S,O),nt=Et(v,z,O);Ht(...q,...nt,V?.68:.76,V?.44:.35,dt,Z),oe(...q,...nt,dt+(V?.68:.76),V?.57:.43)};for(let v of At){let{lo:S,hi:z,b:O}=v;$t(O,dt-.12,.237,Lt),me(v,S-1.58,z+1.58,-1.55,!0);for(let q=S+1.8;q<z-.6;q+=3.05){let[nt,tt]=Et(v,q,-1.55),pt=v.axis==="x";t(nt,dt+.91,tt,pt?1.26:.51,.46,pt?.51:1.26,Z),t(nt,dt+1.16,tt,pt?1.35:.6,.105,pt?.6:1.35,Ft)}let V=S+1.56;for(let q of xt.filter(nt=>nt.wall===v.wall&&nt.axis===v.axis).sort((nt,tt)=>nt.t-tt.t))me(v,V,q.t-2.13,1.55),V=q.t+2.13;me(v,V,z-1.56,1.55);for(let q=S+11;q<z-6;q+=29){let[nt,tt]=Et(v,q,1.53);x(nt,tt,dt)}}ae(At.map(v=>v.b),[],dt+.012,k);for(let v of xt){let{t:S,axis:z,inward:O,run:V,landing:q}=v,nt=(Mt,Bt)=>Et(v,S+Mt,Bt),tt=z==="x";$t(q,dt/2-.022,dt,Z),ae([q],[...At.map(Mt=>Mt.b)],dt+.012,k);let pt=58,mt=20/pt,gt=dt/pt;for(let Mt=0;Mt<pt;Mt++){let Bt=gt*(Mt+1),Jt=23.74-(Mt+.5)*mt,[de,Te]=nt(0,Jt),[re,xe]=nt(0,Jt+mt*.4);t(de,Bt*.5-.041,Te,tt?4.25:mt-.004,Bt+.08,tt?mt-.004:4.25,Lt),t(re,Bt-.022,xe,tt?4.255:.059,.059,tt?.059:4.255,Ft)}for(let Mt of[-2.08,2.08]){let[Bt,Jt]=nt(Mt,13.74),de=Math.atan2(dt,20)*O,Te=tt?0:Math.PI/2;e(Bt,dt*.5+.39,Jt,.39,.73,Math.hypot(20,dt)+.12,Z,Te,h,de),e(Bt,dt*.5+.78,Jt,.5,.13,Math.hypot(20,dt)+.12,Ft,Te,h,de);let re=nt(Mt,1.31),xe=nt(Mt,3.75);Ht(...re,...xe,.76,.37,dt,Z),oe(...re,...xe,dt+.76,.47);for(let[ye,Ne]of[[23.78,0],[3.74,dt]]){let[We,Fe]=nt(Mt,ye);t(We,Ne+.54,Fe,.6,1.07,.59,X),t(We,Ne+1.102,Fe,.7,.136,.69,Ft)}}let[wt,zt]=nt(0,25.25),It=tt?O>0?0:Math.PI:O>0?Math.PI/2:-Math.PI/2;for(let Mt of[-1,1])m([wt,zt,It,1],Mt,{id:"wall-"+v.id});let[bt,Ct]=nt(0,27.5);ae([{x0:bt-(tt?5:3.75),z0:Ct-(tt?3.75:5),x1:bt+(tt?5:3.75),z1:Ct+(tt?3.75:5)}],[],.018,k)}for(let{x:v,z:S}of Xt){for(let z of[-2.11,2.11])for(let O of[-2.11,2.11])t(v+z,dt+.22,S+O,.66,.42,.66,X),i(v+z,dt+1.85,S+O,.21,3.37,K);t(v,dt+3.46,S,5.25,.25,5.25,lt),P(v,S,5.98,5.52,dt+3.65,1.33,Dt,0,!0),P(v,S,4,3.76,dt+4.9,1.21,Dt,Math.PI/2)}for(let v of ce.halls){let{x:S,z,w:O,d:V,kind:q}=v,nt=q==="royal",tt=q==="tower",pt=q==="ladies",mt=v.base||0,gt=mt+(nt?1.05:tt?3.5:pt?.43:.32);if(tt){t(S,3.36,z,O,6.73,V,Z),t(S,.45,z,O+.32,.91,V+.32,Y);continue}let wt=v.id==="outer-middle",zt=v.id==="outer-north",It=v.id==="outer-south",bt=wt?5.8:zt?7.4:v.monument?9.8:nt?5.1:tt?5:3.34;t(S,(gt+mt)*.5-.04,z,O+1.56,gt-mt,V+1.55,Y),t(S,gt+bt*.5,z,O-.95,bt,V-.95,ot);let Ct=Math.min(15,Math.max(3,Math.floor(O/(v.monument?8:nt?5.5:3.5)))|1);for(let Mt of[-1,1]){let Bt=z+Mt*V*.497,Jt=(O-.8)/Ct;for(let de=0;de<=Ct;de++){let Te=S+(de-Ct*.5)*Jt;if(i(Te,gt+bt*.49,Bt,nt?.25:.14,bt,K),t(Te,gt+.16,Bt,.52,.31,.52,X),de===Ct)continue;let re=Te+Jt*.5;t(re,gt+bt*.56,Bt-Mt*.1,Jt-.47,bt*.59,.16,yt);for(let xe of[-.25,.25])t(re+Jt*xe,gt+bt*.56,Bt-Mt*.194,.057,bt*.56,.045,K);(v.monument||pt)&&de%2===0&&(t(re,gt+bt*.2,Bt-Mt*.055,Jt-.28,.1,.08,X),t(re,gt+bt*.86,Bt-Mt*.035,Jt-.24,.23,.24,lt));for(let xe of[.28,.58,.82])t(re,gt+bt*xe,Bt-Mt*.205,Jt-.39,.064,.045,K)}t(S,gt+bt-.09,Bt,O+.42,.23,.27,lt)}if(v.monument)for(let Mt of[-1,1]){let Bt=z+Mt*(V*.5+.15),Jt=gt+bt-.52;t(S,Jt,Bt,O+.3,.39,.45,Ut),t(S,Jt+.22,Bt,O+.36,.088,.47,lt);for(let de=0;de<Ct;de++){let Te=S+(de-(Ct-1)*.5)*O/Ct;t(Te,Jt-.24,Bt,.52,.33,.62,lt);for(let re of[-.26,0,.26])t(Te+re,Jt+.03,Bt+.31*Mt,.075,.22,.11,Ut);de%2===0&&(It||zt||wt?_(Te,Bt+Mt*.38,Jt-.36):(i(Te,Jt-.87,Bt+Mt*.29,.14,.56,lt),t(Te,Jt-1.11,Bt+Mt*.29,.4,.48,.39,at)))}}if(wt){let Mt=gt+bt+.14,Bt=[],Jt=[],de=[],Te=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let re=1;re<Te.length;re++)for(let xe of[0,1])for(let ye of[-1,1]){let Ne=Te[re-1],We=Te[re],Fe=Bt.length/3,on=(es,Lc)=>[S+O*.5*es[1]*(xe?ye:Lc),Mt+es[0],z+V*.5*es[1]*(xe?Lc:ye)];for(let es of[on(Ne,-1),on(Ne,1),on(We,-1),on(We,1)])Bt.push(...es),de.push(es[0]*.15,es[2]*.15);let rr=xe?ye===1:ye===-1;Jt.push(...rr?[Fe,Fe+2,Fe+1,Fe+1,Fe+2,Fe+3]:[Fe,Fe+1,Fe+2,Fe+1,Fe+3,Fe+2])}s(Bt,Jt,Dt,de);for(let re of[-1,1])t(S,Mt-.03,z+re*V*.527,O*1.065,.16,.28,lt),t(S+re*O*.527,Mt-.03,z,.28,.16,V*1.065,lt);i(S,Mt+4.22,z,.27,.39,lt),i(S,Mt+4.49,z,.13,.2,Dt)}else if(P(S,z,O,V,gt+bt+.12,zt?3.48:v.monument?4.4:nt?2.45:1.55,nt||tt?Dt:pt?Ut:ht,0,!!v.monument||pt,!0),nt||tt){let Mt=gt+bt+(zt?3.61:v.monument?4.78:nt?1.87:1.27);v.monument&&t(S,Mt-.92,z,O*.78,1.85,V*.68,ot),P(S,z,O*.82,V*(v.monument?.72:.62),Mt,zt?2.57:nt?3.25:1.64,Dt,0,!!v.monument)}if(nt)for(let Mt=0;Mt<4;Mt++)t(S,mt+.105+Mt*.198,z+V/2+1.4-Mt*.26,Math.min(O*.31,23),.24+Mt*.15,.36,X)}let le=Qo(ce.galleries),kt=(v,S)=>{for(let[z,O]of Object.entries(v))O.idx.length&&s(O.v,O.idx,z==="top"?S:z==="fascia"?lt:St,O.uv)};for(let v of le.values()){let{x:S,z,r:O,carved:V,arms:q}=v;kt(og(v),V?Ut:ht),t(S,3.43,z,2*O,.16,2*O,St),V&&p.corner(S,z,O,q);for(let[nt,tt]of[[-1,0],[1,2]])for(let[pt,mt]of[[-1,3],[1,1]]){if(q[tt]||q[mt])continue;let gt=S+nt*(O-.31),wt=z+pt*(O-.31);V?p.column(gt,wt,3.36,z<-175):(i(gt,1.73,wt,.112,3.4,K),t(gt,.15,wt,.32,.28,.32,Y))}}for(let v of ce.galleries){let{x:S,z,a:O,b:V,w:q,pavilion:nt,carved:tt,L:pt,trimStart:mt,trimEnd:gt}=ta(v,le);if(pt<.56)continue;let wt=Math.atan2(z-V,O-S),zt=(O+S)/2,It=(V+z)/2;kt(rg({...v,x:S,z,a:O,b:V,L:pt,trimStart:mt,trimEnd:gt}),tt?Ut:ht),t(zt,3.43,It,pt+(mt||gt?0:.04),.16,q*2+.37,St,wt),tt&&p.segment(S,z,O,V,q,3.35,{blush:S%2>1});for(let Ct of[-1,1]){let Mt=(q+.11)*Ct;t(zt+Math.sin(wt)*Mt,3.31,It+Math.cos(wt)*Mt,pt+(mt||gt?0:.23),.17,.22,K,wt)}if(pt<2.1)continue;let bt=Math.max(1,Math.ceil(pt/(nt?2.8:5.7)));for(let Ct=0;Ct<=bt;Ct++){let Mt=(Ct+.07)/(bt+.14),Bt=S+(O-S)*Mt,Jt=z+(V-z)*Mt;if(tt||t(Bt,3.32,Jt,.17,.21,q*2+.38,lt,wt),Ct%2===0&&Ct!==bt&&pt>2.2){let de=1.77/pt;_(Bt+(O-S)*de,Jt+(V-z)*de,3.35)}for(let de of[-1,1]){let Te=(q+.11)*de,re=S+(O-S)*Mt+Math.sin(wt)*Te,xe=z+(V-z)*Mt+Math.cos(wt)*Te;tt?p.column(re,xe,3.39,z<-175):(i(re,1.73,xe,.112,3.4,K),t(re,.15,xe,.32,.28,.32,Y))}}}let fe=ce.umen,Q=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Ot=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Rt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Zt=r("#c59756",a,.69);for(let v of ce.walls.filter(S=>S.umen))Ht(v.x,v.z,v.a,v.b,8.52,v.d,0,Q),Ht(v.x,v.z,v.a,v.b,.64,v.d+.3,-.025,Y),Ht(v.x,v.z,v.a,v.b,.115,v.d+.32,.62,X),Ht(v.x,v.z,v.a,v.b,.34,v.d+.4,8.43,Ft);for(let v of fe.portals){let S=v.axis==="z",z=S?fe.base.d:fe.wing.d,O=1.43,V=3.54,q=18,nt=[],tt=[],pt=[],mt=(wt,zt,It)=>[v.x+(S?wt:It),zt,v.z+(S?It:wt)],gt=(wt,zt,It=!1)=>{let bt=nt.length/3;for(let Ct of wt)nt.push(...Ct),pt.push(Ct[S?0:2]/4.24,(It?Ct[S?2:0]:Ct[1])/4.24);tt.push(...zt?[bt,bt+2,bt+1,bt+1,bt+2,bt+3]:[bt,bt+1,bt+2,bt+1,bt+3,bt+2])};for(let wt=0;wt<q;wt++){let zt=-O*Math.cos(Math.PI*wt/q),It=-O*Math.cos(Math.PI*(wt+1)/q),bt=V+Math.sqrt(Math.max(0,O*O-zt*zt)),Ct=V+Math.sqrt(Math.max(0,O*O-It*It)),Mt=z*.5;for(let Bt of[-1,1])gt([mt(zt,bt,Bt*Mt),mt(It,Ct,Bt*Mt),mt(zt,8.77,Bt*Mt),mt(It,8.77,Bt*Mt)],Bt<0===S);gt([mt(zt,bt,-Mt),mt(It,Ct,-Mt),mt(zt,bt,Mt),mt(It,Ct,Mt)],!S,!0)}s(nt,tt,Q,pt);for(let wt of[-1,1]){let zt=wt*(z*.5+.011);for(let Ct of[-1,1]){let Mt=v.x+(S?Ct*1.57:zt),Bt=v.z+(S?zt:Ct*1.57);t(Mt,1.8,Bt,.28,3.54,S?.23:.33,Ot),t(Mt,3.51,Bt,.39,.19,.39,X)}for(let Ct=0;Ct<15;Ct++){let Mt=(Ct+.5)*Math.PI/15,Bt=O+.16,Jt=Bt*Math.cos(Mt),de=V+Bt*Math.sin(Mt),Te=v.x+(S?Jt:zt),re=v.z+(S?zt:Jt);e(Te,de,re,.312,.329,.205,Ct===7?X:Ot,S?0:-Math.PI/2,h,0,Mt)}let It=v.z+(S?zt*1.027:0),bt=v.x+(S?0:zt*1.03);for(let Ct of[-2.4,2.4])t(bt+(S?Ct:0),3.49,It+(S?0:Ct),.35,.48,.35,at),t(bt+(S?Ct:0),3.77,It+(S?0:Ct),.46,.079,.46,lt)}g([v.x,v.z,S?0:Math.PI/2],{outer:!0,open:!0})}function Pt(v,S,z,O,V,q=0,nt=!1){let tt=(gt,wt)=>[v+Math.cos(q)*gt+Math.sin(q)*wt,S-Math.sin(q)*gt+Math.cos(q)*wt],pt=nt?11:5,mt=nt?5.3:3.85;t(v,V+.1,S,z+.7,.21,O+.55,Y,q),t(v,V+mt+.035,S,z+.57,.21,O+.52,St,q);for(let gt of[-1,1])for(let wt=0;wt<=pt;wt++){let zt=(wt/pt-.5)*z,[It,bt]=tt(zt,gt*O*.44);i(It,V+mt*.5,bt,nt?.21:.16,mt,Rt),t(It,V+.17,bt,.66,.29,.66,X,q);let Ct=gt*O*.453;if(wt===0)for(let[Mt,Bt]of[[mt-.22,Ut],[mt+.105,Zt],[mt+.28,lt]]){let[Jt,de]=tt(0,Ct);t(Jt,V+Mt,de,z+.47,.135,.32,Bt,q)}for(let Mt of[-.22,.22]){let[Bt,Jt]=tt(zt+Mt,gt*(O*.45+.09));t(Bt,V+mt-.38,Jt,.185,.34,.52,Ut,q)}if(wt%2===1&&wt!==pt||!nt&&wt===2){let[Mt,Bt]=tt(zt+.77,gt*O*.44);t(Mt,V+mt-1.11,Bt,.32,.49,.32,at,q),t(Mt,V+mt-.815,Bt,.37,.09,.38,lt,q)}}if(P(v,S,z,O,V+mt+.31,nt?2.36:1.55,Dt,q,!0),nt){t(v,V+mt+1.66,S,z*.82,1.68,O*.66,ot,q),P(v,S,z*.88,O*.73,V+mt+2.42,2.19,Dt,q,!0);let[gt,wt]=tt(0,O*.47);t(gt,V+mt-.52,wt,4,.83,.31,Ut,q),t(gt,V+mt-.52,wt+.17,3.44,.52,.06,Zt,q)}}Pt(162,521,48.8,12.42,8.79,0,!0);for(let v of[122,202])Pt(v,528,19.5,6.45,8.77,Math.PI/2),Pt(v,543,12.1,10.48,8.77,0),P(v,543,10.2,8.8,14.4,1.8,Dt,Math.PI/2,!0);let vt=fe.apron;for(let[v,S,z,O]of[[vt.x0,529,vt.x0,vt.z1],[vt.x1,529,vt.x1,vt.z1],[vt.x0,vt.z1,159.55,vt.z1],[164.45,vt.z1,vt.x1,vt.z1]])Ht(v,S,z,O,.56,.47,-.29,Y);for(let v of[442.3,460.7]){let S=124;for(let z of fe.bridgeXs){let O=z===162?4.04:3.1;z-O>S&&rt(S,v,z-O,v,.015),S=z+O}rt(S,v,200,v,.015)}for(let v of[473,484,495,505])for(let S of[132.2,191.8])x(S,v);for(let v of ce.gates){if(v.monument==="umen"){let z=v.axis==="x"?Math.PI/2:0;for(let O of[-1,1])for(let V of[-1,1])m([v.x,v.z,z,V],O,{...v,distance:v.axis==="x"?3.69:7.7});continue}let S=v.axis==="x"?Math.PI/2:0;if(d(v.x,v.z,S,v.connected,{id:v.id,label:v.label,requires:v.requires||[]}),v.id==="taihe-gate"||v.id==="inner-gate"){t(v.x,4.52,v.z,23.5,.27,5.6,lt),P(v.x,v.z,22.9,5,4.68,1.85,Dt);for(let z of[-9,-5,5,9])i(v.x+z,2.24,v.z-1.48,.18,4.43,K),t(v.x+z,3.55,v.z-1.5,.38,.48,.37,at)}if(v.perimeter){let z=v.axis==="x",O=z?13:15;P(v.x,v.z,O,7.2,12.25,2.1,Dt,S),t(v.x,7.699,v.z,z?5.55:O-.9,2.1,z?O-.9:5.55,ot);for(let V of[-1,1])for(let q of[-1,1]){let nt=v.x+(z?q*2.83:V*5.28),tt=v.z+(z?V*5.28:q*2.83);i(nt,dt+1.71,tt,.22,3.45,K)}}}for(let{x:v,z:S,face:z,id:O,kind:V}of ce.doors){let q=V==="royal"&&z==="s"&&O.endsWith(":principal")?{lateral:4.15,distance:2.05}:{};m([v,S+(z==="s"?.42:-.42),z==="s"?0:Math.PI,1],1,{id:O,...q,privateFacade:V==="ladies"||O?.startsWith("queen-mother")})}let ne=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],ve=r("#586745",null,.94),He=r("#76625a",o,.9);function Pe(v,S,z,O){i(v,z*.5,S,.026,z,ve);for(let V=0;V<5;V++){let q=V*Math.PI*.4;e(v+Math.cos(q)*O*.45,z+Math.sin(q)*O*.2,S+Math.sin(q)*O*.45,O*.49,O*.39,O*.47,ne[V%3],q,I,.19,.11)}e(v,z,S,O*.26,O*.24,O*.27,X,0,I)}for(let v of ce.ladiesDecor.benches){let{x:S,z,w:O,d:V}=v;t(S,.49,z,O,.16,V+.18,X);for(let q of[-1,1])t(S+q*(O*.5-.34),.231,z,.43,.45,V,Y)}for(let{x:v,z:S,kind:z,n:O}of ce.ladiesDecor.plots){if(z==="bamboo")for(let V=0;V<14;V++){let q=2.399*V,nt=.21+1.63*Math.sqrt(V/14),tt=v+Math.cos(q)*nt,pt=S+Math.sin(q)*nt*.77,mt=1.86+V%5*.24;i(tt,mt*.5,pt,.038,mt,ve);for(let gt=0;gt<4;gt++){let wt=q+gt*1.73,zt=mt*(.51+.115*gt);e(tt+Math.cos(wt)*.21,zt,pt+Math.sin(wt)*.21,.56,.052,.18,ve,wt,I,.12,.19)}}else if(z==="peony"||z==="pavilion")for(let V=0;V<9;V++){let q=2.399*V,nt=.38+.21*V,tt=v+Math.cos(q)*nt,pt=S+Math.sin(q)*nt*.67;T?(T.record("shrub",tt,pt,.73+V%3*.12,3*O+V),T.record("flower",tt,pt,.91+V%3*.09,O+V)):(e(tt,.24,pt,.47,.45,.39,ve,q,I),Pe(tt,pt,.52+V%3*.07,.23))}if(z==="bamboo"&&T)for(let V of[-1,1])T.record("grass",v+V*1.12,S+.66,.94,O+(V>0?1:0)),T.record("shrub",v+V*.76,S-.83,.65,O+(V>0?3:2));if(z!=="pond")for(let V of[-1,1]){let q=v+V*2.85,nt=S+1.93;i(q,.24,nt,.29,.45,He),i(q,.45,nt,.34,.11,Y),Pe(q,nt,.79,.27)}}let Dn=[r("#55694c",null,.94,0,{side:$e}),r("#707c51",null,.94,0,{side:$e})],be=[];for(let v=0;v<9;v++){let S=v*2.39996,z=Math.cos(S),O=Math.sin(S),V=.245+v%4*.047,q=.045+v%3*.008,nt=-O*q,tt=z*q,pt=z*.17,mt=O*.17;be.push(z*.075-nt,0,O*.075-tt,z*.075+nt,0,O*.075+tt,pt+nt*.57,V*.6,mt+tt*.57,z*.075-nt,0,O*.075-tt,pt+nt*.57,V*.6,mt+tt*.57,pt-nt*.5,V*.59,mt-tt*.5,pt-nt*.5,V*.59,mt-tt*.5,pt+nt*.57,V*.6,mt+tt*.57,pt+z*.085,V,mt+O*.085)}let it=new qe;it.setAttribute("position",new ge(be,3)),it.computeVertexNormals(),A?.register("plain",Dn);let mn=ce.courts.filter(v=>v.style==="garden"||v.style==="ladies").map(v=>v.b);for(let[v,S]of ce.rockeries.entries()){let z=v%3===0?X:Y;e(S.x,S.h*.42,S.z,S.r,S.h,S.r*.82,z,v*1.12,I,.19,.15);for(let O=0;O<3;O++){let V=v+O*2.39,q=S.r*(O*.16+.32);e(S.x+Math.cos(V)*S.r*.48,S.h*(.19+O*.105),S.z+Math.sin(V)*S.r*.42,q,S.h*(.47+O*.055),q*.77,z,V,I,.17,-.28)}if(mn.some(O=>S.x>O.x0&&S.x<O.x1&&S.z>O.z0&&S.z<O.z1))for(let O=0;O<7;O++){let V=v*.61+O*.78,q=.41+(v+O*3)%7*.069,nt=S.r*(.5+O%3*.095);e(S.x+Math.cos(V)*nt,.012,S.z+Math.sin(V)*nt,q,q,q,Dn[(v+O)%2],V,it)}}for(let[v,S]of ce.trees.entries())if(L.push([S.x,S.z,4.35*S.s+v%5*.24,v]),v%4===0)for(let z=0;z<3;z++){let O=z*2.39+v,V=.37+z*.29;e(S.x+Math.cos(O)*1.24,.15+V*.21,S.z+Math.sin(O)*1.24,V,.29+V*.3,V*.82,Y,O,I,.19,.12)}for(let[v,S]of ce.lanterns)x(v,S);let Bn=r("#99704f",a,.88),Ee=r("#624634",a,.93),jr=r("#95654b",o,.9),gi=r("#6c796d",o,.82),Pn=r("#9a8b69",null,.94),ri=r("#665747",null,.92);function kn(v,S,z,O=.84,V=.6,q=.53){t(v,z+q/2,S,O,q,V,Bn);for(let nt of[-1,1])t(v+nt*O*.383,z+q*.51,S,.09,q+.04,V+.045,Ee),t(v,z+q+.018,S+nt*V*.37,O+.04,.047,.096,Ee);for(let nt of[-1,0,1])t(v+nt*O*.21,z+q*.52,S+V*.501,.014,q*.92,.012,Ee)}function fs(v,S,z=1,O=jr){let V=[.64,.81,.95,1,.95,.77,.48,.52];for(let q=0;q<V.length;q++)i(v,z*(.064+q*.113),S,V[q]*.32*z,.124*z,q===V.length-1?Ee:O);i(v,z*.876,S,.122*z,.025,yt)}function Mn(v,S,z,O=.76){e(v,O*.38,S,O,O*.8,O*.8,Pn,z,I,.1,.11),i(v,O*.71,S,.146*O,.11,ri)}function gn(v,S,z,O){t(v,.52,S,z,.16,O,ia);for(let V of[-1,1])t(v+V*(z*.5-.24),.232,S,.23,.47,O*.79,Ee)}let ia=r("#77543d",a,.81);function Qi(v,S){t(v,.6,S,2.1,.19,1.18,Bn),t(v,.45,S,.34,.19,1.68,Ee);for(let z of[-1,1]){let O=S+z*.75;i(v,.44,O,.49,.14,Ee,"z"),i(v,.44,O+z*.08,.37,.075,Bn,"z");for(let V=0;V<6;V++)e(v,.44,O+z*.13,.065,.66,.067,Ee,0,h,0,V*Math.PI/6);i(v,.44,O+z*.15,.107,.081,Zt,"z"),t(v+.93,.69,S+z*.34,2.85,.075,.09,Ee)}kn(v-.62,S,.71,.64,.56,.47)}for(let{kind:v,x:S,z}of ce.serviceProps)if(v==="cargo"||v==="food"){kn(S-1.42,z-.59,0,1.17,.82,.62),kn(S-.21,z-.52,0,.98,.79,.51),kn(S-1.45,z-.59,.62,.75,.66,.47);for(let O=0;O<3;O++)Mn(S+O*.56,z+.55,O*.71,.81-.07*O);v==="food"&&(fs(S+1.6,z-.61,.91,gi),fs(S+2.25,z-.47,.65),Mn(S+1.6,z+.57,1.32,.68))}else if(v==="jar"){let O=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let V=0;V<O.length;V++){let[q,nt,tt]=O[V];fs(S+q,z+nt,tt,V%3?jr:gi)}for(let V of[-2.27,2.24])kn(S+V,z+.65,0,.64,.61,.41)}else if(v==="cart")Qi(S,z),Mn(S-1.68,z+.71,.81,.79),Mn(S-2.27,z+.63,.36,.78);else if(v==="records")gn(S,z,3.8,1.01),kn(S-1.13,z,.6,.84,.69,.32),kn(S+.21,z,.6,.91,.72,.28),Mn(S+1.18,z,.12,.58),t(S,.5,z-1.18,4.2,.15,.37,Ee);else if(v==="timber"){for(let O=0;O<8;O++)t(S+O%2*.11,.22+Math.floor(O/2)*.135,z-1.04+O%2*.26,4.45,.133,.24,Bn);for(let O of[-1,1])t(S+O*1.45,.13,z-.88,.22,.21,.77,Ee);gn(S,z+.69,3.8,.66)}else if(v==="workbench"){gn(S,z,4.65,.91),t(S-1.3,.65,z-.16,1.75,.083,.32,Bn),kn(S+.82,z,.61,.68,.54,.27);for(let O of[-2.42,2.32])Mn(S+O,z+.71,O,.72)}else gn(S-.22,z-.59,4.4,.74),gn(S-.22,z+.51,4.4,.74),kn(S+2.5,z,0,.68,.58,.4);let ts=r("#756345",null,.65,.38);for(let{x:v,z:S,r:z}of ce.formal.ritualObjects){t(v,.133,S,z*1.72,.24,z*1.71,X);for(let O=0;O<3;O++){let V=O*Math.PI*2/3;i(v+Math.cos(V)*z*.38,.396,S+Math.sin(V)*z*.38,.087,.52,ts)}for(let O=0;O<7;O++){let V=.55+O*.118,q=z*(.44+.4*Math.sin(O/6*Math.PI*.66));i(v,V,S,q,.133,ts)}i(v,1.345,S,z*.77,.125,ts),i(v,1.426,S,z*.55,.079,yt)}let ki=[];for(let v of ce.water){let{b:S,id:z}=v,O=S.x1-S.x0,V=S.z1-S.z0,q=(S.x0+S.x1)/2,nt=(S.z0+S.z1)/2;if(z.endsWith(":pond")){let tt=O/2,pt=V/2;ae([S],[],-.57,Yt),ki.push(R(D,{x:q,z:nt,rx:tt,rz:pt,y:-.18,clusters:[[-tt*.65,-pt*.54,.76,0],[tt*.48,pt*.5,.69,1]],lanes:[[0,0,tt*.57,pt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[mt,gt,wt,zt]of[[S.x0,S.z0,S.x1,S.z0],[S.x0,S.z1,S.x1,S.z1],[S.x0,S.z0,S.x0,S.z1],[S.x1,S.z0,S.x1,S.z1]])Ht(mt,gt,wt,zt,.13,.24,-.05,X)}else if(ae([S],[],-.34,Yt),z==="bridges")for(let tt of[S.z0,S.z1])Ht(S.x0,tt,S.x1,tt,.38,.32,-.28,Y)}for(let[v,S,z,O]of ce.borderWater){let V=v===z,q=V?183:162;V?(Ht(v,S,z,q-2.38,.29,.45,-.04,Y),Ht(z,q+2.38,z,O,.29,.45,-.04,Y)):(Ht(v,S,q-2.38,O,.29,.45,-.04,Y),Ht(q+2.38,O,z,O,.29,.45,-.04,Y))}let{x0:Qn,x1:F,z0:et,z1:ut}=ce.playable;for(let[v,S,z,O]of[[Qn,et,F,et],[F,et,F,ut],[Qn,ut,F,ut],[Qn,et,Qn,ut]]){Ht(v,S,z,O,.47,.59,-.04,Y);let V=Math.ceil(Math.hypot(z-v,O-S)/8);for(let q=0;q<=V;q++){let nt=q/V,tt=v+(z-v)*nt,pt=S+(O-S)*nt;t(tt,.33,pt,.52,.73,.52,X)}Ht(v,S,z,O,.095,.24,.68,X)}for(let{b:v,axis:S,overMoat:z,id:O}of ce.bridges){let V=(v.x0+v.x1)/2,q=(v.z0+v.z1)/2,nt=v.x1-v.x0,tt=v.z1-v.z0;t(V,-.17,q,nt,.36,tt,Y),ae([v],[],.023,k);for(let pt of[-1,1])if(S==="z"){let mt=V+pt*(nt*.5-.14),gt=O.startsWith("golden-water-");Ht(mt,v.z0,mt,v.z1,gt?.145:.12,gt?.24:.17,.57,X),gt&&Ht(mt,v.z0,mt,v.z1,.16,.28,.05,Ot);let wt=z?Math.ceil(tt/2.5):gt?11:7;for(let zt=0;zt<wt;zt++){let It=v.z0+(zt+.5)*tt/wt;t(mt,.287,It,gt?.26:.22,.58,gt?.24:.22,X),gt&&(t(mt,.695,It,.3,.15,.29,X),(zt===0||zt===wt-1)&&(t(mt,.52,It,.39,1.05,.4,Y),i(mt,1.1,It,.18,.2,X)))}}else{let mt=q+pt*(tt*.5-.13);Ht(v.x0,mt,v.x1,mt,.12,.17,.57,X);let gt=z?Math.ceil(nt/2.5):7;for(let wt=0;wt<gt;wt++)t(v.x0+(wt+.5)*nt/gt,.28,mt,.22,.57,.22,X)}}return ki}var cg={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function lg(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<cg.z0||t>cg.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function qb(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var Ps=(n,t={})=>new Ni({color:n,roughness:.84,...t});function $r(n,t,e,i){let s=new qe;return s.setIndex(t),s.setAttribute("position",new ge(n,3)),i&&s.setAttribute("color",new ge(i,3)),s.computeVertexNormals(),new ze(s,e)}function hg(n={}){let t=new An,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new Nt(n.base??"#f4dec2"),c=new Nt(n.spots??"#e57432"),l=new Nt("#7f301d"),h=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[p,m,E]=e[x],M=_/o*Math.PI*2;i.push(p,Math.cos(M)*m,Math.sin(M)*E);let b=4;for(let[L,I,A,T]of h){let B=Math.atan2(Math.sin(M-I),Math.cos(M-I));b=Math.min(b,Math.hypot((p-L)/A,B/T)+Math.sin(M*7+p*51)*.066+Math.cos(M*4-p*28)*.06)}let D=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-b)*8))),R=Math.sin(p*193+Math.sin(M*7)*.49)*Math.sin(M*51+p*66);if(D.multiplyScalar(.98+.053*R),p>.19&&p<.25&&Math.cos(M)>.94&&D.lerp(l,.2),r.push(D.r,D.g,D.b),x){let L=(x-1)*o+_,I=(x-1)*o+(_+1)%o;s.push(L,L+o,I,I,L+o,I+o)}}let f=$r(i,s,Ps("#fff",{vertexColors:!0,side:$e,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let d=Ps("#d6a177",{side:$e,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),g=new An;g.position.x=-.37,g.add($r([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],d)),t.add(g);for(let x of[-1,1]){let _=$r([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],d);t.add(_);let p=new ze(new cs(.016,10,7),Ps("#31211d",{roughness:.57}));p.position.set(.248,.038,x*.081),t.add(p)}return t.add($r([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],d)),{fish:t,tail:g}}function ug(n,t,e){let i=new An,s=[],r=[],o=[],a=.21,c=60,l=10,h=new Nt(e%2?"#3e623d":"#557747"),f=new Nt("#87a36e"),d=new Nt("#7d7250"),g=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let p=x/l,m=t+a+g*_/c,E=n*p*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),M=.004+.012*p*p*Math.sin(_*.25)-.004*p;s.push(Math.cos(m)*E,M,Math.sin(m)*E);let b=h.clone().lerp(d,p**8*.27),D=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+p*.47)),30)*(.4+p*.6);if(b.lerp(f,D*.27+Math.sin(_*.3+p*7)**2*.093),o.push(b.r,b.g,b.b),x&&_){let R=x*(c+1)+_,L=(x-1)*(c+1)+_;r.push(L-1,L,R-1,L,R,R-1)}}return i.add($r(s,r,Ps("#fff",{vertexColors:!0,side:$e,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function fg(n="#d68698"){let t=new An,e=new An,i=Ps("#fff",{vertexColors:!0,side:$e,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=Ps("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new ze(new cs(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let h=l*2.39996,f=.018+.009*(l%3),d=new ze(new cs(.0037,7,5),s);d.scale.y=1.38,d.position.set(Math.sin(h)*f,.067+.004*(l%3),Math.cos(h)*f),e.add(d)}let o=new Nt("#f6e5cb"),a=new Nt(n),c=new Nt("#e9b69f");for(let[l,h,f,d,g]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],p=[];for(let M=0;M<l;M++){let b=g+M/l*Math.PI*2+.046*Math.sin(M*2.3),D=x.length/3,R=Math.cos(b),L=Math.sin(b),I=1+.088*Math.sin(M*2.41);for(let A=0;A<=12;A++){let T=A/12,B=.025+h*T*I,W=f*(.036+.964*Math.sin(Math.PI*T)**.73);for(let k=0;k<=6;k++){let Y=k/6*2-1,X=.017+d*T**1.18+Y*Y*.021*Math.sin(T*Math.PI)-.017*Math.pow(T,6);x.push(R*B-L*W*Y,X,L*B+R*W*Y);let Z=Math.exp(-Y*Y*62)*.07,ot=o.clone().lerp(c,(1-T)**3*.52).lerp(a,.06+.4*Math.pow(T,2.1)+Math.abs(Y)**3*.25+Z);if(p.push(ot.r,ot.g,ot.b),A&&k){let K=D+A*7+k,ht=K-7;_.push(ht-1,ht,K-1,ht,K,K-1)}}}}e.add($r(x,_,i,p))}return t.add(e),t}function Yb(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let h=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+h+")",s.fillRect(0,l*4,128,4)}let o=new fn(i);o.colorSpace=De,o.minFilter=hs;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,h,f,d],g)=>{let x=new ze(new On(f,d),new Kn({map:o,color:g%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,h),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(g-1.42),x.renderOrder=3,n.add(x),x});return(l,h)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(h?0:Math.sin(l*.00115+f*.79)*.022)}}function dg(n,t,e,i,s,r,o){let a=new ze(t(),Ps("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new ze(t(),Ps("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function pg(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;dg(n,()=>new On(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=Yb(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([g,x,_,p],m)=>{let E=ug(_,p,m);return E.position.set(g,o+.012,x),n.add(E),E}),h=fg();h.position.set(20.24,o+.025,-10.14),n.add(h);let{fish:f,tail:d}=hg();return n.add(f),g=>{let x=g===null,_=g??0,p=qb(_,x);f.position.set(p.x,p.y,p.z),f.rotation.y=p.yaw,d.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let m=0;m<l.length;m++)l[m].position.y=o+.013+(x?0:Math.sin(_*.0012+m)*.005);h.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function wu(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:h,lanes:f}=t;dg(n,()=>{let R=l?new rc(1,72):new On(2,2);return R.scale(o,a,1),R},s,r,c,e,i);let g=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[R,L]of g)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<g.length;R++){let L=2*R,I=2*((R+1)%g.length);_.push(L,L+1,I,I,L+1,I+1)}let p=$r(x,_,Ps("#3c4642",{side:$e,emissive:"#122326",emissiveIntensity:.31}));n.add(p);let m=[],E=[],M=[];for(let[R,L]of h.entries()){let[I,A,T,B]=L;for(let[k,Y]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[X,Z,ot]=Y,K=ug(ot*T,1.3*(R+k),R+k);K.position.set(s+I+X*T,c+.012,r+A+Z*T),n.add(K),m.push(K)}let W=fg(B);W.scale.setScalar(T),W.position.set(s+I,c+.035,r+A),n.add(W),E.push(W)}let b=new dc(.91,1,44);for(let[R,L]of f.entries()){let I=hg(R%2?{base:"#e4b466",spots:"#c75d38"}:{});I.fish.scale.setScalar(L[4]),n.add(I.fish);let A=new ze(b,new Kn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:$e}));A.rotation.x=-Math.PI*.5,A.position.y=c+.005,A.renderOrder=2,n.add(A),M.push({...I,lane:L,wake:A})}let D=!1;return(R,L=s,I=r)=>{if(D&&Math.hypot(L-s,I-r)>34)return;D=!0;let A=R===null,T=R??0;for(let[B,{fish:W,tail:k,wake:Y,lane:X}]of M.entries()){let[Z,ot,K,ht,lt,St,Tt]=X,Dt=St+T*Tt,ft=Math.cos(Dt),yt=Math.sin(Dt);W.position.set(s+Z+K*ft,c-.133+Math.sin(Dt*2)*.012,r+ot+ht*yt),W.rotation.y=Math.atan2(-ht*ft,-K*yt),k.rotation.y=A?.08:Math.sin(T*.0069+B*1.1)*.29;let Ut=(T*7e-4+B*.37)%1;Y.position.x=W.position.x,Y.position.z=W.position.z,Y.scale.setScalar((.12+.22*Ut)*lt),Y.material.opacity=(1-Ut)*.19}for(let[B,W]of m.entries())W.position.y=c+.013+(A?0:Math.sin(T*.0012+B)*.005);for(let[B,W]of E.entries())W.position.y=c+.035+(A?0:Math.sin(T*.00135+B*.7)*.006)}}var dn=n=>document.getElementById(n),Is=dn("view"),Qe=dn("walk"),Kr=dn("guide"),Ai=dn("stick"),Qd=dn("portal"),mg=dn("enter"),na=matchMedia("(prefers-reduced-motion: reduce)").matches,vn;try{vn=new vu({canvas:Is,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{dn("unsupported").hidden=!1,dn("controls").hidden=!0,dn("help").hidden=!0,Ai.style.display="none"}if(vn)try{Zb()}catch(n){dn("unsupported").hidden=!1,dn("controls").hidden=!0,dn("help").hidden=!0,Ai.style.display="none",console.error(n)}function Zb(){let n=new nc;n.background=new Nt("#425064"),n.fog=new ec("#425064",.0265);let t=new URLSearchParams(location.search),e=t.get("preview")==="finish",i=e&&["day","dusk","night"].includes(t.get("light"))?t.get("light"):"day",s=new Fn(65,1,.065,70);s.rotation.order="YXZ",vn.outputColorSpace=De,vn.toneMapping=Dh,vn.toneMappingExposure=1.31;let r=!matchMedia("(any-pointer:coarse)").matches;r&&(vn.shadowMap.enabled=!0,vn.shadowMap.type=Th);let o=()=>{let u=Qe.clientWidth,y=Qe.clientHeight;!u||!y||(s.aspect=u/y,s.fov=u<y?74:61,s.updateProjectionMatrix(),vn.setPixelRatio(Math.min(devicePixelRatio,u<y?1.5:1.55)),vn.setSize(u,y,!1))};addEventListener("resize",o),o();let a=u=>Math.sin(u*113.8+3.1)*9123.891%1*.5+.5;function c(u){let y=document.createElement("canvas");y.width=y.height=256;let w=y.getContext("2d");if(u==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let N=0;N<520;N++){let U=a(N)*256,G=a(N+100)*256;w.strokeStyle=N%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+a(N+65)*1.25,w.beginPath(),w.moveTo(U,G),w.bezierCurveTo(U-3,G+50,U+4,G+125,U-1,G+210),w.stroke()}for(let N=0;N<3800;N++)w.fillStyle=N%2?"#25140b0d":"#fff0c20c",w.fillRect(a(N+1e3)*256,a(N+1943)*256,a(N+19)*5+1,a(N+83)*2+1)}else if(u==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let N=0;N<7e3;N++){let U=a(N+583)*.1;w.fillStyle=N%2?"rgba(25,27,34,"+U+")":"rgba(255,235,204,"+U+")";let G=1+a(N+443)*5;w.fillRect(a(N+1e3)*256,a(N+1943)*256,G,G*.77)}for(let N=0;N<14;N++){let U=w.createRadialGradient(a(N+14)*256,a(N+21)*256,0,a(N+14)*256,a(N+21)*256,45);U.addColorStop(0,N%2?"#f7dab821":"#181f2a2a"),U.addColorStop(1,"#71666f00"),w.fillStyle=U,w.fillRect(0,0,256,256)}}else{let N=w.createRadialGradient(128,128,0,128,128,128);N.addColorStop(0,u==="glow"?"#ffb65cba":"#05090dc9"),N.addColorStop(.33,u==="glow"?"#ed89363f":"#08060a80"),N.addColorStop(1,u==="glow"?"#ce610600":"#00000000"),w.fillStyle=N,w.fillRect(0,0,256,256)}let C=new fn(y);return C.colorSpace=De,C.wrapS=C.wrapT=Jn,C.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy()),C}let l=c("wood"),h=c("stone"),f=c("glow"),d=c("shadow"),g=new Ji,x=X1(vn,n,Qe,g,{phase:i,enabled:!e||t.get("coat")!=="before"}),_=[],p=(...u)=>{let y=A(...u);return u[4]?.emissiveIntensity>=.5&&x.fixture(y),y},m=0;Qe.dataset.artCount="0";function E(){r&&(vn.shadowMap.needsUpdate=!0),Qe.dataset.artCount=String(++m)}function M(u,y,{bump:w=0,repeatX:C=1,repeatY:N=1}={}){return g.load("textures/"+u,U=>{U.colorSpace=De,U.wrapS=U.wrapT=Jn,U.repeat.set(C,N),U.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());for(let G of y)G.map=U,w>0&&(G.bumpMap=U,G.bumpScale=w),G.needsUpdate=!0;E()},void 0,()=>{})}function b(){let u=document.createElement("canvas");u.width=128,u.height=256;let y=u.getContext("2d"),w=y.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),y.fillStyle=w,y.fillRect(0,0,128,256);for(let N=0;N<3900;N++)y.fillStyle=N%3?"#5e3a221d":"#fff4d818",y.fillRect(a(N+700)*128,a(N+21)*256,.6+a(N+38)*1.3,1+a(N+447)*5);let C=new fn(u);return C.colorSpace=De,C.wrapS=Jn,C}let D=document.createElement("canvas");D.width=1024,D.height=512;let R=D.getContext("2d"),L=R.createLinearGradient(0,0,0,512);for(let[u,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])L.addColorStop(u,y);R.fillStyle=L,R.fillRect(0,0,1024,512);for(let u=0;u<330;u++){let y=a(u+518)*1024,w=165+a(u+701)*100,C=12+a(u+629)*84,N=R.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,u%3?"#aab0be0b":"#161f360c"),N.addColorStop(1,"#51596400"),R.save(),R.translate(y,w),R.scale(C,3+a(u+859)*7),R.fillStyle=N,R.fillRect(-1,-1,2,2),R.restore()}let I=new fn(D);I.colorSpace=De,I.mapping=nr,n.background=I;let A=(u,y=null,w=.76,C=0,N={})=>new Ni({color:u,map:y,roughness:w,metalness:C,...N}),T=A("#d6b3ab",l,.47),B=A("#e0b7a0",l,.54),W=A("#66504a",l,.57),k=A("#d7b092",l,.49),Y=A("#58483b",l,.61),X=A("#91735b",l,.59),Z=A("#427575",l,.73),ot=A("#3d515e",l),K=A("#748d6a",l,.75),ht=A("#cf9849",null,.51,.32),lt=A("#5d513d",null,.44,.49),St=A("#c4bcb0",h,.73),Tt=A("#9f9690",h,.74),Dt=A("#8e7770",h,.89),ft=document.createElement("canvas");ft.width=ft.height=512;let yt=ft.getContext("2d");yt.fillStyle="#a5a29a",yt.fillRect(0,0,512,512),yt.globalAlpha=.34,yt.drawImage(h.image,0,0,512,512),yt.globalAlpha=1;for(let u=0;u<24;u++){let y=a(u+307)*512,w=a(u+408)*512,C=22+a(u+587)*65,N=yt.createRadialGradient(y,w,0,y,w,C);N.addColorStop(0,u%3?"#ece0bd1f":"#6d6c641b"),N.addColorStop(1,"#00000000"),yt.fillStyle=N,yt.fillRect(y-C,w-C,C*2,C*2)}for(let u=0;u<4;u++){let y=u*128,w=u%2?128:0;for(let C=-1;C<2;C++){let N=C*256+w,U=u*2+(C+2)%2+2e3;yt.fillStyle=a(U)>.5?"#d9d3c712":"#635f5816",yt.fillRect(N,y,256,128),yt.fillStyle="#46423b34",yt.fillRect(N,y,256,2),yt.fillRect(N,y,2,128),yt.fillStyle="#e7ded124",yt.fillRect(N,y+2,256,1),yt.fillRect(N+2,y,1,128)}}let Ut=new fn(ft);Ut.colorSpace=De,Ut.wrapS=Ut.wrapT=Jn,Ut.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());let at=A("#c6c1b6",Ut,.94),Vt=A("#bcb7aa",Ut,.92),qt=[],Yt=[];function ae(u,y,w=at,C=null){let N=new qe,U=C||[];if(!C)for(let st=0;st<u.length;st+=3)U.push(u[st]/4.24,-u[st+2]/4.24);N.setIndex(y),N.setAttribute("position",new ge(u,3)),N.setAttribute("uv",new ge(U,2)),N.computeVertexNormals();let G=new ze(N,w);G.receiveShadow=r,n.add(G)}function Ae(){let u=[],y=[];for(let w of zc(qt,Yt)){let C=u.length/3,N=.004;u.push(w.x0,N,w.z0,w.x0,N,w.z1,w.x1,N,w.z0,w.x1,N,w.z1),y.push(C,C+1,C+2,C+1,C+3,C+2)}ae(u,y)}function we(u,y){let w=[],C=[];for(let U=0;U<=32;U++){let G=u.x0+(u.x1-u.x0)*U/32,st=(u.z0+u.z1)/2,$=y(G,st)+.032;if(w.push(G,$,u.z0,G,$,u.z1),U){let ct=U*2;C.push(ct-2,ct-1,ct,ct-1,ct+1,ct)}}ae(w,C,Vt)}let J=A("#777878",h,.84),tn=A("#777d80",h,.86),Me=document.createElement("canvas");Me.width=Me.height=256;let Ht=Me.getContext("2d");Ht.fillStyle="#46533b",Ht.fillRect(0,0,256,256);for(let u=0;u<26;u++){let y=a(u+871)*256,w=a(u+187)*256,C=21+a(u+31)*26,N=Ht.createRadialGradient(y,w,0,y,w,C);N.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][u%4]),N.addColorStop(1,"#0000"),Ht.fillStyle=N,Ht.fillRect(y-C,w-C,C*2,C*2)}for(let u=0;u<3600;u++){let y=a(u+100)*256,w=a(u+1387)*256;Ht.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][u%4],Ht.lineWidth=.6+a(u+57)*.8,Ht.beginPath(),Ht.moveTo(y,w),Ht.lineTo(y+a(u+11)*3-1.6,w+a(u+576)*3.9),Ht.stroke()}let Qt=new fn(Me);Qt.colorSpace=De,Qt.wrapS=Qt.wrapT=Jn,Qt.repeat.set(3.1,2.4),Qt.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy());let ue=A("#aab78e",Qt,1),se=b(),pe=A("#b9a184",se,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:se}),Ye=A("#e9c78e",se,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:se}),H=A("#f3d9b8",null,.52,.09),P=A("#f4d0a6",null,.62,.08),rt=A("#e5b97c",null,.53,.13);M("lacquer.webp",[T,B,k],{bump:.02}),M("stone.webp",[St,Tt],{bump:.019}),M("plaster.webp",[Dt],{bump:.014}),M("filigree.webp",[H,rt,P],{bump:.01});let dt=A("#843a2b",null,.88),At=A("#813d42",l,.88),xt=A("#af8852",null,.62,.18),Xt=A("#343e46",null,.83),Lt=A("#6e6445",null,.79),Ft=new js(1,1,1),oe=new wi(1,1,1,16),Et=new cs(1,16,10),$t=new On(1,1),me=new wi(.226,.315,1,6),le=new wi(.245,.224,1,6),kt=new wi(.208,.177,.455,6),fe=[],Q=[],Ot=$d(n,x,r),Rt=new An;n.add(Rt);let Zt=$d(Rt,x,r);Zt.record("pine",yn.x,yn.z,yn.height,yn.index),Zt.mount();let Pt=ng(n,x,Qe),vt=dn("pine-orbit"),ne=dn("pine-compare"),ve=dn("pine-status"),He=!1,Pe=null;function Dn(u){He=u,Pt.group.visible=u,Rt.visible=!u,Qe.dataset.pineMode=u?"layered":"spatial",ne.textContent=u?"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441\u043E \u0441\u0442\u0430\u0440\u043E\u0439":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0438\u0441\u043E\u0432\u0430\u043D\u043D\u0443\u044E",ne.setAttribute("aria-pressed",String(u)),r&&(vn.shadowMap.needsUpdate=!0)}Pt.ready.then(u=>{Qe.dataset.pineTrial=u?"ready":"fallback",Qe.dataset.pineLayers=String(Pt.layers),Qe.dataset.pineTips=String(Pt.terminals),u?(ne.disabled=!1,Dn(!0),ve.hidden=!0):ve.textContent="\u0420\u0438\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0441\u043B\u043E\u0438 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430 \u043F\u0440\u0435\u0436\u043D\u044F\u044F \u0441\u043E\u0441\u043D\u0430."});function be(u,y,w,C,N,U,G,st=0,$=Ft,ct=0,_t=0){fe.push({x:u,y,z:w,w:C,h:N,d:U,m:G,rot:st,g:$,rx:ct,rz:_t})}function it(...u){be(...u)}function mn(u,y,w,C,N,U,G="y"){be(u,y,w,C,N,C,U,0,oe,G==="z"?Math.PI/2:0,G==="x"?Math.PI/2:0)}function Bn(u,y,w){let[C,N,U]=u;return[C+Math.cos(U)*y+Math.sin(U)*w,N-Math.sin(U)*y+Math.cos(U)*w]}function Ee(u,y,w,C,N,U,G,st,$=0){let[ct,_t]=Bn(u,y,C);it(ct,w,_t,N,U,G,st,u[2]+$)}function jr(u,y,w,C,N,U,G=0){let st=new ze(new mc(C,N,5,20),U);return st.position.set(u,y,w),st.rotation.y=G,n.add(st),st}function gi(u,y,w,C,N,U=!1,G=1,st=0){let $=new Kn({map:N,transparent:!0,opacity:U?.37:.56,color:U?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...U?{blending:Wo}:{}}),ct=new ze($t,$);ct.position.set(u,y,w),ct.rotation.x=-Math.PI/2,ct.rotation.z=st,ct.scale.set(C*G,C,1),ct.renderOrder=U?2:1,n.add(ct)}function Pn(u,y,w=4.03){it(u,.119,y,.66,.23,.66,Tt),it(u,.255,y,.57,.1,.57,St),mn(u,.385,y,.268,.17,lt),mn(u,2.1,y,.223,3.54,T),mn(u,3.78,y,.238,.14,k),it(u,3.98,y,.67,.26,.67,B);for(let[C,N,U]of[[.78,4.12,Z],[.63,4.23,K],[.87,4.32,W]])it(u,N,y,C,.12,C,U);gi(u,.014,y,1.42,d),mn(u,.422,y,.252,.04,ht),mn(u,3.719,y,.253,.034,ht);for(let C of[.552,3.64]){let N=new ze(new wi(.226,.226,.143,23,1,!0),H);N.position.set(u,C,y),n.add(N)}}function ri(u,y,w,C,N=!0){let U=Math.min(.072,y*.092,w*.095),G=U*.72;N&&Ee(u,0,C+w/2,.055,y,w,.05,pe);for(let $ of[C,C+w])Ee(u,0,$,0,y+U,.072,.097,W),Ee(u,0,$,-.054,y-U,.012,.014,rt);for(let $ of[-1,1])Ee(u,$*y*.5,C+w*.5,0,U,w,.096,k),Ee(u,$*y*.5,C+w*.5,-.053,U*.19,w-.07,.014,rt);let st=y>1.75?7:y>1.04?5:3;for(let $=1;$<=st;$++){let ct=y*($/(st+1)-.5);Ee(u,ct,C+w*.5,0,G*.58,w-.066,.059,k)}for(let $ of[.205,.795])Ee(u,0,C+w*$,-.013,y-U,G*.7,.091,W)}let kn=H1({block:be,surface:p,wood:l});function fs(u,y,w){_.push([u,y,3.8,.87]),kn(u,y,w)}let Mn=G1({box:it,block:be,cyl:mn,surface:A,wood:l,stone:h,boxG:Ft});function gn(u,y,w){fs(u,y,3.98),gi(u-.12,.022,y,3.52,f,!0,.86)}function ia(u,y,w){let N=w*.77;mn(u,3.88,y,.015,.55,lt),be(u,3.14+.3,y,1,.125,1,W,.26,me),be(u,3.14-.265,y,.91,.086,.91,W,.26,le);let U=new ze(kt,Ye.clone());U.position.set(u,3.14,y),U.rotation.y=.26,n.add(U),Q.push([U,N]),_.push([u,y,3.5,.76]),be(u,3.14+.215,y,1.02,.049,1.02,xt,.26,le),be(u,3.14-.224,y,.87,.037,.87,xt,.26,le);for(let st=0;st<6;st++){let $=st*Math.PI/3+.26;mn(u+Math.sin($)*.214,3.14,y+Math.cos($)*.214,.014,.47,k)}mn(u,3.14+.39,y,.065,.09,xt),mn(u,3.14-.34,y,.052,.09,xt),mn(u,3.14-.43,y,.034,.14,dt),mn(u,3.14-.545,y,.031,.13,At),mn(u,3.14-.625,y,.023,.079,xt);let G=new ze(new On(1.09,1.09),new Kn({map:f,transparent:!0,opacity:.27,blending:Wo,depthWrite:!1}));G.position.set(u,3.14,y),n.add(G),Q.push([G,N,!0]),gi(u-.12,.022,y,3.72,f,!0,.86)}function Qi(u,y,w,C=!1){for(let[N,U,G]of[[3.89,.13,ht],[4.01,.26,W],[4.17,.102,Z],[4.26,.085,K],[4.39,.2,T]])it(u,N,y,C?w:U,.1,C?U:w,G);for(let N of[-1,1]){let U=N*.137;it(u+(C?0:U),4.082,y+(C?U:0),C?w-.16:.035,.194,C?.035:w-.16,H),it(u+(C?0:U*1.12),4.225,y+(C?U*1.12:0),C?w-.16:.022,.048,C?.022:w-.16,rt)}}function ts(u,y={}){let{outer:w=!1}=y;ce.thresholds.find(G=>Math.hypot(u[0]-G.x,u[1]-G.z)<.09)&&(y={...y,open:!0});let N=Rm(u,y,pt(u[0],u[1])),U=w?T:k;for(let G of[-1,1])Ee(u,G*1.41,1.77,0,.2,3.54,.34,U),Ee(u,G*1.41,.2,0,.37,.31,.39,Tt);Ee(u,0,3.38,0,3.03,.22,.41,U),Ee(u,0,3.54,0,3.26,.145,.49,ht),Ee(u,0,3.71,0,3.3,.155,.48,Z),Ee(u,0,.065,0,2.64,.12,.43,X),q(u,N)}it(0,-.17,-2.61,4.52,.27,24.76,J),it(5.22,-.171,-12.95,10.48,.27,4.57,J),qt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),it(-2.27,.005,-2.64,.13,.025,24.5,tn),it(2.27,.005,-.59,.13,.025,20.56,tn),it(4.1,.005,-15.19,12.76,.025,.13,tn),it(6.34,.005,-10.71,8.2,.025,.13,tn);let ki=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let u of ki)Pn(-2.2,u),u>=-9.08&&Pn(2.2,u);Pn(2.2,-10.75);for(let u of[2.2,4.9,7.6,10.17])Pn(u,-15.18),u>2.2&&Pn(u,-10.73);for(let u=0;u<ki.length-1;u++){let y=(ki[u]+ki[u+1])/2,w=ki[u]-ki[u+1];if(it(-2.32,1.88,y,.19,3.7,w,Dt),it(-2.31,4.082,y,.2,.727,w,W),it(-2.19,.47,y,.11,.73,w-.19,T),it(-2.15,.85,y,.13,.1,w-.28,k),ri([-2.16,y,-Math.PI/2],w-.62,1.88,1.04,!0),it(-2.086,3.112,y,.077,.32,w-.37,H),it(-2.082,3.289,y,.067,.039,w-.34,ht),gi(-.65,.018,y+.035,3.1,f,!0,1.06,.08),Qi(-2.16,y,w),y>-10.4){Qi(2.16,y,w),it(2.21,.5,y,.22,.11,w-.3,k),it(2.21,.14,y,.22,.12,w-.28,Tt);for(let C=-2;C<=2;C++)it(2.21,.34,y+C*.44,.078,.34,.085,W)}}for(let u of[-15.21,-10.73]){let y=u<-14?2.16:2.28,w=10.14;for(let C=0;C<3;C++){let N=y+(w-y)*C/3,U=y+(w-y)*(C+1)/3,G=(N+U)/2,st=U-N;if(Qi(G,u,st,!0),u<-14)it(G,1.9,u,st,3.72,.17,Dt),it(G,.44,u,st-.2,.72,.15,T),ri([G,u+.17,Math.PI],st-.58,1.78,1.04,!0);else{it(G,.51,u,st-.24,.12,.24,k),it(G,.12,u,st-.27,.12,.22,Tt);for(let $=-2;$<=2;$++)it(G+$*.43,.33,u,.083,.32,.083,W)}}}it(0,1.84,-15.22,4.51,3.68,.22,Dt),ri([0,-14.99,Math.PI],2.65,1.78,1.03,!0),it(0,4.054,-15.16,4.51,.79,.18,W),it(0,3.814,-15.03,4.22,.216,.104,H),it(0,3.971,-14.99,4.43,.04,.06,ht);for(let u of[-1,1])it(u*1.8,1.67,9.47,.94,3.34,.2,T),it(u*1.43,1.65,10.1,.19,3.3,1.34,k);it(0,3.9,9.47,4.51,1.46,.2,W),it(0,-.074,10.16,2.88,.15,1.52,J),it(0,3.33,10.16,2.88,.17,1.52,k),it(0,1.64,10.94,2.89,3.31,.16,W),ri([0,10.79,0],2.42,1.78,1.03,!0);let Qn=[],F=new Map,et=new Set,ut=N1(n,s,Qe),v=[],S=O1(v,xo);function z(u,y){let w=Di.court;return u>w.x0+.1&&u<w.x1-.1&&y>w.z0+.1&&y<w.z1-.1||ce.ladies.some(({b:C})=>u>C.x0+.1&&u<C.x1-.1&&y>C.z0+.1&&y<C.z1-.1)||ce.courts.some(({id:C,b:N})=>C==="queen-mother"&&u>N.x0+.1&&u<N.x1-.1&&y>N.z0+.1&&y<N.z1-.1)}function O(u,y,w,C,N,U,G){return y<3&&z(u,w)||!ut.add(u,y,w,C,N,U,G)?null:(v.push([u,y,w]),[u,w])}function V(u,y,w={}){let C=P1(w);if(!C)return null;let N=C==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(w.id||"")?-u[3]:u[3],U=String(w.id||u.slice(0,2).join(",")),[G,st]=Bn(u,y*(w.lateral??1.93),N*(w.distance??(w.perimeter?3.15:.78))),[$,ct]=F1(U,y,G,st);return O($,w.y??xo($,ct,!1),ct,u[2]+(N<0?Math.PI:0),C,U,y)}function q(u,y){if(et.has(y.id))return;et.add(y.id);let w=new An,C=[],N=[],U=[];w.position.set(y.x,0,y.z),w.rotation.y=u[2];let G=(st,$,ct,_t,Gt,ie,ee,Se)=>{let Ie=new pn;Ie.position.set($,ct,_t),Ie.scale.set(Gt,ie,ee),st.add(Ie);let Ce=ce.gates.some(li=>li.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",ei=Se.id+"|"+Ce,wn=F.get(ei);wn||(wn={mat:Se,parts:[],mesh:null},F.set(ei,wn));let ci={node:Ie,batch:wn,i:wn.parts.length};wn.parts.push(ci),U.push(ci)};for(let st of[-1,1]){let $=new An;$.position.x=st*1.28,w.add($),C.push({pivot:$,side:st});let ct=-st*.64;G($,ct,1.657,0,1.267,2.994,.119,T),y.portal&&st===1&&G($,-1.279,1.657,0,.061,2.994,.142,k);for(let _t of[-1,1]){let Gt=_t*.068;G($,ct,1,Gt,1.046,1.015,.026,k),G($,ct,2.43,Gt,1.046,1.007,.026,k);for(let ie of[1.5,1.69,2.92])G($,ct,ie,Gt,1.206,.047,.081,W);for(let ie of[-1,1])G($,ct+ie*.503,2.43,Gt,.031,1.02,.051,rt),G($,ct+ie*.491,1,Gt,.025,.99,.047,X);for(let ie of[-.31,0,.31])G($,ct+ie,2.43,Gt,.031,.896,.051,W);G($,-st*1.03,1.387,Gt,.126,.163,.052,xt),G($,-st*1.036,1.347,_t*.107,.059,.071,.047,lt)}}if(y.guardSide&&y.monument!=="umen")for(let st of y.pair?[-1,1]:[1]){let $=V([...u,y.guardSide],st,y);$&&N.push($)}w.updateMatrixWorld(!0),Qn.push({gate:y,group:w,parts:U,angle:u[2],hinges:C,guards:N,open:0,waiting:!1,swing:1,access:"unbuilt"})}function nt(){for(let u of F.values()){let y=new Ts(Ft,u.mat,u.parts.length);for(let w of u.parts)y.setMatrixAt(w.i,w.node.matrixWorld);y.receiveShadow=r,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,u.mesh=y,n.add(y)}}function tt(u){for(let{pivot:y,side:w}of u.hinges)y.rotation.y=w*u.swing*u.open*Math.PI*.5;u.group.updateMatrixWorld(!0);for(let{node:y,batch:w,i:C}of u.parts)w.mesh.setMatrixAt(C,y.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0}function pt(u,y){return Di.gates.find(w=>Math.hypot(u-w.x,y-w.z)<.15)||ce.gates.find(w=>Math.hypot(u-w.x,y-w.z)<.1)||ce.thresholds.filter(w=>Math.hypot(u-w.x,y-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function mt(u,y,w,C=!1){for(let N of Qn){if(!N.open&&!N.waiting&&Math.abs(N.gate.x-u)>4.4&&N.access!=="portal"||!N.open&&!N.waiting&&Math.abs(N.gate.z-y)>4.4&&N.access!=="portal")continue;let U=wl(u,y,N.gate,N.waiting),G=N.access==="open"&&(U.near||!U.clear&&N.open>.55);if(G&&!N.waiting&&N.open<.02){let $=(u-N.gate.x)*Math.sin(N.angle)+(y-N.gate.z)*Math.cos(N.angle);N.swing=N.gate.id==="cabinet"||$<=0?1:-1}N.waiting=G;let st=Tm(N.open,G,w,na||C);N.open!==st&&(N.open=st,tt(N))}}function gt(u,y){return Qn.every(w=>{let C=w.gate;if(Math.abs(C.x-u)>3.2||Math.abs(C.z-y)>3.2)return!0;let N=wl(u,y,C);return(C.id==="cross"||C.id==="screen")&&Math.abs(N.along)<.19&&Math.abs(N.cross)>1.23&&Math.abs(N.cross)<Di.w+.06?!1:w.access==="open"&&w.open>=.78||N.clear})}ts([0,9.3,0]),ts([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let u of[-2.4,-7.2,-12.4,4.25])gn(-.1,u,u+8);gn(4.3,-12.95,6),gn(8.35,-12.95,7);let wt=A("#625e57",l,.86),zt=A("#536a69",l,.86);function It(u,y,w,C,N,U=!1){if(C<.33||N<.44)return;let G=($,ct,_t,Gt,ie,ee,Se=0)=>it(u+(U?ct:$),w+Se,y+(U?$:ct),U?ie:Gt,_t,U?Gt:ie,ee);G(0,0,.048,N*.64,C,wt);for(let $ of[-1,1])G($*N*.33,0,.071,.085,C,zt,-.014),G($*N*.371,0,.094,.035,C,rt,-.022);let st=Math.max(1,Math.floor(C/2.8));for(let $=0;$<st;$++){let ct=($+.5)*C/st-C*.5;G(0,ct,.088,N*.71,.175,W,-.017),G(0,ct,.096,N*.59,.047,zt,-.021)}}it(0,4.56,-2.66,4.7,.26,24.8,W),it(6.26,4.56,-12.95,8.1,.26,4.6,W),It(0,-2.57,4.404,23.72,4.4),It(6.36,-12.95,4.396,7.66,4.31,!0);for(let u=0;u<34;u++){let y=9.18-.714*u;it(0,4.35,y,4.66,.136,.105,u%4===0?Z:X),u%4===0&&it(0,4.22,y,4.68,.07,.25,W)}for(let u=0;u<12;u++){let y=2.24+u*.707;it(y,4.35,-12.95,.1,.133,4.64,u%4===0?Z:X),u%4===0&&it(y,4.24,-12.95,.19,.09,4.56,W)}let bt=A("#737d81",h);M("stone.webp",[bt],{bump:.012,repeatX:8,repeatY:8}),it(6.8,-.52,3.6,8.9,.61,20.5,bt),it(6.77,-.534,-8.7,8.91,.54,4.35,bt);let Ct=A("#aeaa9b",h,.61),Mt=A("#686c6c",h,.8),Bt=document.createElement("canvas");Bt.width=256,Bt.height=128;let Jt=Bt.getContext("2d"),de=Jt.createLinearGradient(0,0,256,128);de.addColorStop(0,"#1c3032"),de.addColorStop(.52,"#304448"),de.addColorStop(1,"#243c40"),Jt.fillStyle=de,Jt.fillRect(0,0,256,128);for(let u=0;u<320;u++){let y=a(u+4)*256,w=a(u+25)*128,C=6+a(u+378)*26;Jt.strokeStyle=u%4?"#99bbc115":"#e7d4a924",Jt.lineWidth=.25+a(u+51)*.65,Jt.beginPath(),Jt.moveTo(y,w),Jt.quadraticCurveTo(y+C*.6,w+1.6,y+C,w-.47),Jt.stroke()}let Te=new fn(Bt);Te.colorSpace=De,Te.wrapS=Te.wrapT=Jn,Te.repeat.set(2.2,1.8);let re=(u,y,w,C)=>it((u.x0+u.x1)*.5,y,(u.z0+u.z1)*.5,u.x1-u.x0,w,u.z1-u.z0,C),xe=hn.bounds,ye=hn.pool,Ne={x0:6,x1:30,z0:-26.5,z1:4.5};for(let u of[{...Ne,x1:ye.x0},{...Ne,x0:ye.x1},{x0:ye.x0,x1:ye.x1,z0:Ne.z0,z1:ye.z0},{x0:ye.x0,x1:ye.x1,z0:ye.z1,z1:Ne.z1}])re(u,-.34,.34,bt);qt.push(xe),Yt.push(ye,...hn.lawns);for(let u of hn.lawns)re(u,-.045,.106,ue);let We=pg(n,ye,Te,{lit:r}),Fe=A("#c0b9ab",h,.77),on=A("#928773",h,.83),rr=A("#a1865f",h,.71,.13),es=A("#8b7c65",h,.89),Lc=new wi(.093,.099,1,16),gg=new cs(1,8,6);function xg(u,y,w,C){be(u,y,w,.99,.029,.99,es,0,Lc,Math.PI/2),be(u,y,w+C*.021,.027,.03,.023,rr,0,Et);for(let N=0;N<5;N++){let U=N*Math.PI*2/5;be(u+Math.cos(U)*.045,y+Math.sin(U)*.045,w+C*.022,.028,.015,.016,rr,0,gg,0,U)}}let _g=new wi(.071,.109,1,6),yg=new wi(.087,.054,1,8);function Qr(u,y,w,C,{bridge:N=!1,height:U=.43,finish:G=()=>0}={}){let st=w-u,$=C-y,ct=Math.hypot(st,$);if(ct<.075)return;let _t=-Math.atan2($,st),Gt=st/ct,ie=$/ct,ee=N?.5:.65,Se=Math.max(1,Math.round(ct/ee)),Ie=ct/Se,Ce=(U-.119)/.311,ei=wn=>.119+(wn-.119)*Ce;for(let wn=0;wn<Se;wn++){let ci=(wn+.5)*Ie,li=u+ci*Gt,Vi=y+ci*ie,Ku=G(li,Vi),ju=N?Math.atan2(G(li+.015,Vi)-G(li-.015,Vi),.03):0;be(li,Ku+U,Vi,Ie+(N?.012:.003),.101,.129,Fe,_t,Ft,0,ju),be(li,Ku+U-.067,Vi,Ie-.009,.035,.109,on,_t,Ft,0,ju),be(li,Ku+.119,Vi,Ie-.011,.059,.139,Ct,_t,Ft,0,ju);for(let Kg of[-1,1]){let Ip=ci+Kg*Ie*.24,nl=u+Ip*Gt,il=y+Ip*ie,Qu=G(nl,il);be(nl,Qu+ei(.204),il,.98,.131*Ce,.98,Fe,_t,_g),be(nl,Qu+ei(.284),il,1,.088*Ce,1,on,_t,yg),it(nl,Qu+ei(.352),il,.111,.075*Ce,.111,Ct,_t)}}for(let wn of[0,ct]){let ci=u+wn*Gt,li=y+wn*ie,Vi=G(ci,li);it(ci,Vi+.096,li,.24,.14,.24,Ct,_t),it(ci,Vi+U*.56,li,.183,U*.76,.183,Fe,_t),it(ci,Vi+U+.032,li,.235,.079,.235,on,_t),be(ci,Vi+U+.113,li,.106,.074,.106,Fe,_t,Et)}}let bn=hn.bridges[0],or=(bn.z0+bn.z1)/2,vg=bn.z1-bn.z0;for(let u of[ye.x0,ye.x1]){let y=(ye.z0+ye.z1)/2,w=ye.z1-ye.z0,C=u===ye.x0?.062:-.062;it(u,-.258,y,.29,.61,w+.13,Mt),it(u,.056,y,.291,.113,w+.18,Ct),it(u,.118,y,.326,.047,w+.18,on);for(let[N,U]of[[ye.z0+.2,bn.z0-.43],[bn.z1+.39,-10.51],[-9.21,ye.z1-.21]])Qr(u+C,N,u+C,U)}for(let u of[ye.z0,ye.z1]){let y=(ye.x0+ye.x1)*.5,w=ye.x1-ye.x0,C=u===ye.z0?.073:-.073;it(y,-.258,u,w,.6,.24,Mt),it(y,.057,u,w-.19,.112,.29,Ct),it(y,.116,u,w-.23,.047,.31,on),Qr(ye.x0+.24,u+C,ye.x1-.24,u+C)}we(bn,Os);let tp=21,Dc=(bn.x1-bn.x0)/tp;for(let u=0;u<tp;u++){let y=bn.x0+(u+.5)*Dc,w=Os(y,or),C=Math.atan2(Os(y+.01,or)-Os(y-.01,or),.02);be(y,w-.209,or,Dc+.022,.362,vg+.3,Mt,0,Ft,0,C);for(let N of[bn.z0-.155,bn.z1+.155])be(y,w-.062,N,Dc-.013,.173,.129,u%4?Ct:Fe,0,Ft,0,C),be(y,w+.028,N,Dc+.004,.044,.159,on,0,Ft,0,C),u%3===1&&xg(y,w-.033,N+(N>or?.071:-.071),N>or?1:-1)}for(let u of[bn.z0-.106,bn.z1+.106]){let y=C=>Os(C,or),w=[bn.x0+.05,bn.x0+1.5,(bn.x0+bn.x1)*.5,bn.x1-1.5,bn.x1-.05];Qr(w[0],u,w.at(-1),u,{bridge:!0,height:.69,finish:y});for(let C of w.slice(1,-1)){let N=y(C);it(C,N+.379,u,.162,.757,.206,Fe),it(C,N+.749,u,.224,.098,.253,on),be(C,N+.831,u,.122,.109,.122,Fe,0,Et)}}function oi(u,y,w,C){it(u,-.05,y,w+.6,.42,C+.75,Tt),it(u,1.53,y,w,2.7,C,Dt);let N=y+C/2+.065;for(let G=-Math.floor(w/2);G<=Math.floor(w/2);G+=2)it(u+G,1.43,N,.15,2.63,.18,T),ri([u+G+.82,N,Math.PI],1.28,1.71,.76,!0);let U=Math.atan2(1.06,C/2);for(let G of[-1,1])be(u,3.34,y+G*C*.26,w+.85,.16,Math.hypot(C/2,1.06)+.65,Xt,0,Ft,G*U),it(u,2.83,y+G*(C/2+.35),w+.94,.16,.17,Lt);it(u,3.91,y,w+.46,.17,.15,Lt)}let Uc=document.createElement("canvas");Uc.width=512,Uc.height=128;let Ci=Uc.getContext("2d");Ci.fillStyle="#938e80",Ci.fillRect(0,0,512,128),Ci.globalAlpha=.38,Ci.drawImage(h.image,0,0,512,128),Ci.globalAlpha=1;for(let u=0;u<2;u++){let y=u*64,w=u*64;for(let C=-1;C<4;C++){let N=C*128+w;Ci.fillStyle=C%3?"#615b5015":"#e0d7b921",Ci.fillRect(N,y,128,64),Ci.fillStyle="#504b413e",Ci.fillRect(N,y,128,2),Ci.fillRect(N,y,2,64),Ci.fillStyle="#d5cec01f",Ci.fillRect(N+2,y,1,64)}}let sa=new fn(Uc);sa.colorSpace=De,sa.wrapS=sa.wrapT=Jn,sa.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());let Mg=A("#ada99e",sa,.94,0,{side:$e}),Nc=[],ep=[],np=[];function bg(u,y,w,C){for(let N of[-1,1]){let U=N*.218,G=.035,st=.375,$=w*.5,ct=Nc.length/3,_t=C?u-$:y-$,Gt=_t+w;C?Nc.push(_t,G,y+U,Gt,G,y+U,_t,st,y+U,Gt,st,y+U):Nc.push(u+U,G,_t,u+U,G,Gt,u+U,st,_t,u+U,st,Gt),ep.push(_t/2.86,0,Gt/2.86,0,_t/2.86,1,Gt/2.86,1),np.push(ct,ct+1,ct+2,ct+2,ct+1,ct+3)}}function Sg(){let u=new qe;u.setIndex(np),u.setAttribute("position",new ge(Nc,3)),u.setAttribute("uv",new ge(ep,2)),u.computeVertexNormals();let y=new ze(u,Mg);y.receiveShadow=r,n.add(y)}function ip(u,y,w,C){if(w<.08)return;let N=(G,st,$,ct,_t,Gt)=>it(u+(C?G:0),st,y+(C?0:G),C?$:_t,ct,C?_t:$,Gt);N(0,.202,w,.4,.408,Tt),bg(u,y,w,C),N(0,.415,w,.087,.445,Ct),N(0,2.38,w,.051,.365,k),N(0,2.528,w+.035,.073,.485,X);for(let G of[-1,1])it(u+(C?0:G*.255),2.581,y+(C?G*.255:0),C?w+.04:.14,.07,C?.14:w+.04,Lt);let U=Math.floor(w/3.25);for(let G=1;G<=U;G++)N((G/(U+1)-.5)*w,.21,.115,.38,.451,Ct)}function Ke(u,y,w){let C=(y+w)/2,N=w-y;it(u,1.18,C,.29,2.52,N,Dt),ip(u,C,N,!1),it(u,2.52,C,.53,.17,N+.12,Xt),it(u-.13,2.43,C,.17,.061,N+.1,Lt)}function Ze(u,y,w){let C=(y+w)/2,N=w-y;it(C,1.18,u,N,2.52,.29,Dt),ip(C,u,N,!0),it(C,2.52,u,N+.12,.17,.53,Xt),it(C,2.42,u+.13,N+.1,.058,.17,Lt)}let ra=hn.exits.east,to=hn.exits.south,oa=hn.exits.north;Ke(xe.x1+.3,xe.z0,ra.z-1.42),Ke(xe.x1+.3,ra.z+1.42,xe.z1),Ze(xe.z1-.24,xe.x0,to.x-1.42),Ze(xe.z1-.24,to.x+1.42,xe.x1+.34),Ze(xe.z0-.23,xe.x0,oa.x-1.42),Ze(xe.z0-.23,oa.x+1.42,xe.x1+.34),Ke(xe.x0+.225,xe.z0,-14.91),Ke(xe.x0+.225,-10.97,xe.z1);function xn(u,y,w,C=!1,N={}){let U=[u,y,w];ts(U,{outer:!0,open:C,...N});let G=Math.cos(w),st=-Math.sin(w);for(let $ of[-1,1])Pn(u+$*1.76*G,y+$*1.76*st,4.03);for(let $=-2;$<=2;$++){let ct=$*.22;Ee(U,0,4.512-Math.abs($)*.123,ct,4.31+Math.abs($)*.14,.122,.277,Xt)}Ee(U,0,4.67,0,4.48,.082,.15,Lt),Ee(U,0,4.09,0,4.1,.15,.916,Z)}xn(xe.x1+.26,ra.z,Math.PI/2,!0),xn(to.x,xe.z1-.17,0,to.open,{id:"yardSouth",label:to.label}),xn(oa.x,xe.z0-.16,Math.PI,oa.open,{id:"yardNorth",label:oa.label});let ds=[xe.x1+.26,ra.z,Math.PI/2],Fc=A("#a78350",null,.61,.29),wg=A("#4e382c",l,.69);Ee(ds,0,3.98,-.53,2.038,.78,.145,wg),Ee(ds,0,3.982,-.61,1.77,.753,.032,P);for(let u of[3.59,4.37])Ee(ds,0,u,-.608,2.11,.039,.096,Fc);for(let u of[-1,1]){let y=u*1.196;Ee(ds,y,3.945,-.57,.246,.63,.089,T),Ee(ds,y,4.31,-.567,.332,.07,.155,Fc),Ee(ds,u*1.56,4.22,-.427,.294,.13,.28,Z),Ee(ds,u*1.56,4.13,-.431,.225,.06,.237,Fc),Ee(ds,u*1.57,3.65,-.396,.401,.12,.27,k)}for(let u=0;u<12;u++){let y=(u-5.5)*.291;Ee(ds,y,4.315,-.654,.093,.083,.05,[Z,Fc,X][u%3])}let Eu=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[u,y,w]of r?Eu:[Eu[0],Eu[3]]){let C=new _c("#ffbb78",w,5.6,2);C.position.set(u,1.71,y),n.add(C),gi(u+.38,.012,y,1.24,d,!1,.73,.11)}let Eg=new Pr(1,1),sp=A("#4e5441",h,.99),rp=A("#5c584c",h,.96);for(let u of hn.trees){for(let y=0;y<7;y++){let w=y*2.399+u.variant*.58,C=.14+a(y+u.variant*27)*.11,N=u.x+Math.cos(w)*C,U=u.z+Math.sin(w)*C;be(N,.038,U,.093+a(y+19)*.043,.071+a(y+10)*.055,.084,y%3?rp:sp,w,Eg,.16,.22)}gi(u.x,.019,u.z,2.14,d,!1,.67,.34)}let Tg=V1({block:be,surface:p,stone:h,wood:l}),aa=[],op=[],Ag=B1(ce.galleries);function ap(u,y,w=0){return w<3&&(Ag(u,y,.22)||k1(aa,u,y))?!1:(w<3&&_.push([u,y,4,.76]),Tg(u,y,w),!0)}function zs(u,y){op.push([u,y])}for(let[u,y]of hn.posts)zs(u,y);let ti=zn.bounds,Tu=ti.x1+.19,Au=ti.z0-.18,Cu=ti.z1+.18;function Gn(u,y,w,C,N=!1){let U=y===C,G=U?w-u:C-y,st=(u+w)*.5,$=(y+C)*.5;it(st,1.9,$,U?G:.185,3.8,U?.185:G,Dt),it(st,.49,$,U?G:.214,.78,U?.214:G,W),it(st,.91,$,U?G:.227,.084,U?.227:G,k);let ct=Math.max(1,Math.floor(G/1.13));if(G>.39)for(let _t=0;_t<ct;_t++)for(let Gt of[-.118,.118]){let ie=((_t+.5)/ct-.5)*G,ee=G/ct-.091;it(st+(U?ie:Gt),.47,$+(U?Gt:ie),U?ee:.043,.47,U?.043:ee,k),it(st+(U?ie:Gt*1.22),.47,$+(U?Gt*1.22:ie),U?ee-.068:.018,.36,U?.018:ee-.068,W)}for(let _t of[3.51,3.65,3.87])it(st,_t,$,U?G:.22,.075,U?.22:G,_t===3.65?H:k);if(!N)for(let[_t,Gt]of[[.23,1],[.77,-1]]){let ie=U?u+G*_t:u,ee=U?y:y+G*_t,Se=Math.min(1.05,G*.36);it(ie,2.035,ee,U?Se:.226,1.35,U?.226:Se,W);let Ie=U?[ie,ee+.173,Math.PI]:[ie+.173,ee,-Math.PI/2],Ce=U?[ie,ee-.173,0]:[ie-.173,ee,Math.PI/2];ri(Ie,Se-.11,1.29,1.39,!0),ri(Ce,Se-.11,1.29,1.39,!0)}}for(let u of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Gn(...u);function ar(u,y,w,C){y>3&&aa.push(...u);let N=st=>Array.from(new Set(u.flatMap($=>[$[st+"0"],$[st+"1"]]))).sort(($,ct)=>$-ct),U=N("x"),G=N("z");for(let st=1;st<U.length;st++)for(let $=1;$<G.length;$++){let[ct,_t,Gt,ie]=[U[st-1],U[st],G[$-1],G[$]],ee=(ct+_t)*.5,Se=(Gt+ie)*.5;u.some(Ie=>sn(Ie,ee,Se))&&re({x0:ct,x1:_t,z0:Gt,z1:ie},y,w,C)}}let cp=zn.approach.slice(0,4);qt.push(...zn.approach),ar(cp,4.14,.28,W),It(37.22,-12.95,4.017,4.77,2.45,!0),It(40.74,-16.35,4.019,4.3,2.62);for(let u=0;u<10;u++)for(let y=0;y<8;y++){let w=34.55+(u+.5)*1.01,C=-19.12+(y+.5)*1;if(!cp.some(U=>sn(U,w,C)))continue;it(w,4,C,1.02,.105,.17,(y+u)%4===0?T:X)}for(let[u,y,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])gn(u,y,w);qt.push(ti),Yt.push(...zn.lawns);for(let u of zn.lawns)re(u,-.045,.106,ue);Ke(ti.x0-.16,ti.z0,-18.8),Ke(ti.x0-.16,-16.08,ti.z1),xn(ti.x0-.13,zn.entries.toCourt.z,Math.PI/2,!0);let ca=zn.exits.east,la=zn.exits.north,ha=zn.exits.south;Ke(Tu,ti.z0,ca.z-1.42),Ke(Tu,ca.z+1.42,ti.z1),Ze(Au,ti.x0,la.x-1.42),Ze(Au,la.x+1.42,ti.x1+.19),Ze(Cu,ti.x0,ha.x-1.42),Ze(Cu,ha.x+1.42,ti.x1+.19),xn(Tu,ca.z,Math.PI/2,ca.open),xn(la.x,Au,Math.PI,la.open,{id:"residenceNorth",label:la.label}),xn(ha.x,Cu,0,ha.open,{id:"residenceSouth",label:ha.label}),oi(47.22,-28.54,8.63,3.71),oi(60.35,-4.75,6.65,3.66);for(let[u,y]of zn.posts)zs(u,y);let xi=Tn.bounds,eo=Tn.northGate,ua=Tn.eastGate,Ru=xi.z0-.18,Pu=xi.z1+.18,Iu=xi.x1+.18,zu=xi.x0-.15,fa=54.34,lp=52.92,hp=55.76;qt.push(...Tn.approach),ar(Tn.approach,4.18,.24,W),It(fa,-28.05,4.061,5.27,2.67);for(let u of[lp,hp])Gn(u,-31,u,-24.83);for(let u=0;u<6;u++){let y=-30.61+u*1.03;it(fa,4.03,y,2.91,.132,.179,u%2?X:Z)}gn(fa,-28.16,18),qt.push(xi),Yt.push(...Tn.lawns);for(let u of Tn.lawns)re(u,-.045,.106,ue);Ze(Pu,xi.x0,lp),Ze(Pu,hp,xi.x1),xn(fa,Pu,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Ze(Ru,xi.x0,eo.x-1.42),Ze(Ru,eo.x+1.42,xi.x1),Ke(Iu,xi.z0,ua.z-1.42),Ke(Iu,ua.z+1.42,xi.z1),xn(eo.x,Ru,Math.PI,eo.open,{id:"northCourtNorth",label:eo.label}),xn(Iu,ua.z,Math.PI/2,ua.open,{id:"northCourtEast",label:ua.label});let da=Tn.westGate;Ke(zu,xi.z0,da.z-1.42),Ke(zu,da.z+1.42,xi.z1),xn(zu,da.z,-Math.PI/2,da.open,{id:"northCourtWest",label:da.label});for(let u=0;u<Tn.arcade.length;u++){let y=Tn.arcade[u];if(Pn(46.1,y,3.81),Pn(47.24,y,3.81),Tn.arcade[u+1]-y<2.1){let w=y+.98;Qi(46.14,w,1.96),it(46.64,4.35,w,1.73,.27,2,W),it(46.64,4.52,w,2.06,.17,2.05,Xt)}}oi(47.47,-47.33,8.95,3.92),oi(60.49,-48.16,8.48,3.89);for(let[u,y]of Tn.posts)zs(u,y);let en=cn.bounds,Sn=cn.pond,no=cn.northGate,cr=cn.eastGate,Oc=cn.entry.x,up=52.88,fp=55.8;qt.push(...cn.approach),ar(cn.approach,4.23,.23,W),It(Oc,-48.46,4.114,6.37,2.63);for(let u of[up,fp])Gn(u,-51.32,u,-44.5);for(let u=0;u<7;u++){let y=-50.94+u*1.03;it(Oc,4.07,y,2.87,.135,.178,u%3?X:Z)}gn(Oc,-48.23,21),Ze(en.z1+.15,en.x0,up),Ze(en.z1+.15,fp,en.x1),xn(Oc,en.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Ze(en.z0-.18,en.x0,no.x-1.42),Ze(en.z0-.18,no.x+1.42,en.x1+.19),Ke(en.x1+.18,en.z0,cr.z-1.42),Ke(en.x1+.18,cr.z+1.42,en.z1),Ke(en.x0-.16,en.z0,en.z1),xn(no.x,en.z0-.18,Math.PI,no.open,{id:"gardenNorth",label:no.label}),xn(en.x1+.18,cr.z,Math.PI/2,cr.open,{id:"gardenEast",label:cr.label});let lr=new Go;lr.moveTo(en.x0,-en.z0),lr.lineTo(en.x1,-en.z0),lr.lineTo(en.x1,-en.z1),lr.lineTo(en.x0,-en.z1),lr.closePath();let dp=new Cr;dp.absellipse(Sn.x,-Sn.z,Sn.rx+.08,Sn.rz+.08,0,Math.PI*2,!0),lr.holes.push(dp);let pp=new pc(lr,42),Bc=pp.attributes.uv;for(let u=0;u<Bc.count;u++)Bc.setXY(u,Bc.getX(u)*.12,Bc.getY(u)*.12);let kc=new ze(pp,ue);kc.rotation.x=-Math.PI*.5,kc.position.y=.008,kc.receiveShadow=r,n.add(kc);let Cg=wu(n,{x:Sn.x,z:Sn.z,rx:Sn.rx+.045,rz:Sn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},Te,{lit:r}),Rg=new Pr(1,1);for(let[u,y,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let C=Sn.x+Math.cos(u)*(Sn.rx-.22),N=Sn.z+Math.sin(u)*(Sn.rz-.27);be(C,w*.27-.077,N,y,w*.68,y*.81,u>2&&u<3?Tt:Ct,u,Rg,.12,.34)}for(let u=0;u<56;u++){let y=u/56*Math.PI*2,w=(u+1)/56*Math.PI*2,C=Sn.x+Math.cos(y)*(Sn.rx+.105),N=Sn.x+Math.cos(w)*(Sn.rx+.105),U=Sn.z+Math.sin(y)*(Sn.rz+.105),G=Sn.z+Math.sin(w)*(Sn.rz+.105),st=Math.hypot(N-C,G-U),$=-Math.atan2(G-U,N-C),ct=(C+N)*.5,_t=(U+G)*.5;it(ct,-.163,_t,st+.02,.25,.174,Tt,$),it(ct,-.029,_t,st+.009,.132,.197,u%5===0?Tt:Ct,$),it(ct,.043,_t,st+.004,.031,.15,Fe,$)}let Pg=A("#c0bcab",Ut,.94,0,{side:$e});function mp(u){for(let y of u.paths){let w=[],C=[],N=[];for(let st=0;st<y.length;st++){let[$,ct]=y[st],[_t,Gt]=y[Math.max(0,st-1)],[ie,ee]=y[Math.min(y.length-1,st+1)],Se=Math.hypot(ie-_t,ee-Gt),Ie=u.pathHalfWidth;for(let Ce of[-1,1]){let ei=$+(ee-Gt)/Se*Ie*Ce,wn=ct-(ie-_t)/Se*Ie*Ce;w.push(ei,.026,wn),C.push(ei/4.24,-wn/4.24)}if(st>0){let Ce=st*2;N.push(Ce-2,Ce-1,Ce,Ce,Ce-1,Ce+1)}}let U=new qe;U.setIndex(N),U.setAttribute("position",new ge(w,3)),U.setAttribute("uv",new ge(C,2)),U.computeVertexNormals();let G=new ze(U,Pg);G.receiveShadow=r,n.add(G)}}mp(cn);let Lu=cn.pavilion,Du=Lu.x,Uu=Lu.z,Ls=(u,y,w,C,N)=>{let U=new ze(new wi(y,w,C,6),N);U.rotation.y=Math.PI/6,U.position.set(Du,u,Uu),U.castShadow=r,U.receiveShadow=r,n.add(U)};Ls(-.04,2.38,2.41,.1,Ct),Ls(.01,2.35,2.39,.06,Tt);for(let[u,y]of Lu.columns)Pn(u,y);Ls(4.24,2.61,2.62,.16,H),Ls(4.38,2.86,2.89,.12,Lt),Ls(4.55,2.98,3.12,.213,Xt),Ls(4.89,2.35,2.98,.49,Xt),Ls(5.34,1.08,2.36,.41,Xt),Ls(5.62,.4,1.08,.22,Lt),mn(Du,5.88,Uu,.115,.39,ht),gn(Du,Uu,26);for(let[u,y]of cn.lamps)zs(u,y);let Gc=new Pr(1,1);for(let[u,y]of cn.rocks.entries())be(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,u%2?Tt:Ct,u*.86,Gc,.19,.28);oi(48.05,-75.25,8.8,4),oi(60.16,-75.14,8.9,3.85);let Un=ni.bounds,Ig=ni.approach,Ge=ni.water,Ri=ni.bridge,io=Un.x0-.16,hr=Un.x1+.18,pa=cr.z;qt.push(Ig);for(let u of[pa-1.41,pa+1.41])Ze(u,cr.x,io);Ke(io,Un.z0,pa-1.42),Ke(io,pa+1.42,Un.z1),xn(io,pa,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Ze(Un.z0-.16,io,hr),Ze(Un.z1+.16,io,hr);let Gi=ni.eastGate;Ke(hr,Un.z0,Gi.z-1.42),Ke(hr,Gi.z+1.42,Un.z1);let Vc=(u,y,w,C)=>it((u+y)/2,-.019,(w+C)/2,y-u,.052,C-w,ue);Vc(Un.x0,Ge.x0,Un.z0,Un.z1),Vc(Ge.x1,Un.x1,Un.z0,Un.z1),Vc(Ge.x0,Ge.x1,Un.z0,Ge.z0),Vc(Ge.x0,Ge.x1,Ge.z1,Un.z1);let zg=wu(n,{x:(Ge.x0+Ge.x1)*.5,z:(Ge.z0+Ge.z1)*.5,rx:(Ge.x1-Ge.x0)*.5,rz:(Ge.z1-Ge.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},Te,{lit:r});for(let u of[Ge.x0,Ge.x1])for(let[y,w]of[[Ge.z0,Ri.z0],[Ri.z1,Ge.z1]]){let C=Math.ceil((w-y)/.76),N=(w-y)/C,U=u===Ge.x0?1:-1;for(let st=0;st<C;st++){let $=y+(st+.5)*N;it(u,-.137,$,.22,.21,N+.005,Tt),it(u+U*.025,-.03,$,.215,.164,N-.013,st%4?Ct:Tt),it(u+U*.025,.06,$,.235,.034,N-.006,Fe)}let G=u+U*.09;Qr(G,y+.23,G,y+Math.min(1.63,(w-y)*.41),{height:.38}),Qr(G,w-Math.min(1.74,(w-y)*.42),G,w-.24,{height:.38})}for(let u of[Ge.z0,Ge.z1]){let y=(Ge.x0+Ge.x1)*.5;it(y,-.048,u,Ge.x1-Ge.x0,.22,.22,Ct),it(y,.064,u,Ge.x1-Ge.x0+.1,.035,.23,Fe),Qr(Ge.x0+.13,u,Ge.x1-.13,u,{height:.38})}mp(ni),we(Ri,gr);let Hc=(Ri.z0+Ri.z1)/2,Lg=Ri.z1-Ri.z0,Nu=18,Fu=(Ri.x1-Ri.x0)/Nu;for(let u=0;u<Nu;u++){let y=Ri.x0+(u+.5)*Fu,w=gr(y,Hc),C=Math.atan2(gr(y+.01,Hc)-gr(y-.01,Hc),.02);it(y,w-.18,Hc,Fu+.016,.31,Lg+.21,Tt,0,Ft,0,C);for(let N of[Ri.z0-.077,Ri.z1+.077])it(y,w+.27,N,Fu+.012,.113,.126,Ct,0,Ft,0,C),(u%4===0||u===Nu-1)&&it(y,w+.143,N,.123,.36,.15,Tt)}for(let[u,y]of ni.lamps)zs(u,y);for(let[u,y]of ni.rocks.entries())be(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,u%2?Tt:Ct,u*.86,Gc,.19,.28);let ai=xr,he=ai.frame;xn(hr,Gi.z,Math.PI/2,Gi.open,{id:"eastGardenEast",label:Gi.label}),qt.push(...ai.arms);let Dg=[{x0:Gi.x-.14,x1:he.west+.02,z0:he.neckNorth-.18,z1:he.neckSouth+.2},{x0:he.west-.18,x1:he.east+.2,z0:he.north-.14,z1:he.south+.17}];ar(Dg,4.52,.23,W),Gn(Gi.x,he.neckNorth,he.west,he.neckNorth),Gn(Gi.x,he.neckSouth,he.west,he.neckSouth),Ze(he.south,he.west,he.east),Ke(he.east,he.north,he.south);let Wc=he.south-he.north,Xc=(he.north+he.south)/2;it(he.east,3.54,Xc,.265,1.96,Wc,Dt),it(he.east-.155,3.94,Xc,.128,.21,Wc,W),it(he.east-.18,3.86,Xc,.07,.042,Wc,rt),it(he.east-.16,2.77,Xc,.08,.102,Wc,k);for(let u=0;u<ai.bays.length;u++){let y=ai.bays[u];Pn(he.west,y),u&&Qi(he.west,(y+ai.bays[u-1])/2,y-ai.bays[u-1]);let w=[he.east-.14,y,Math.PI/2];Ee(w,0,1.52,.143,1.72,1.79,.154,W),ri(w,1.58,1.27,1.03,!0)}let qc=he.west+.03,Ug=[[he.north,he.neckNorth],[he.neckSouth,he.south]];for(let[u,y]of Ug){if(y-u<.25)continue;let w=(u+y)*.5,C=y-u;it(qc,.143,w,.38,.28,C,Tt),it(qc,.8,w,.225,.129,C,k),it(qc,.34,w,.19,.09,C,W);let N=Math.floor(C/.47);for(let U=0;U<N;U++)it(qc,.57,u+(U+.5)*C/N,.1,.46,.104,U%5===0?T:k)}for(let u=0;u<15;u++){let y=he.north+.54+u*1.22;it(he.center,4.21,y,3.54,.15,.143,u%3?X:Z)}for(let[u,y]of ai.lanterns.entries())gn(he.center,y,31+u);gn(91.37,Gi.z,30);let Ou=he.south-he.north+.52,Yc=(he.north+he.south)/2;for(let u of[-1,1]){let y=he.center+u*1.03;be(y,4.91,Yc,2.24,.19,Ou,Xt,0,Ft,0,-u*.345),it(he.center+u*2.087,4.57,Yc,.108,.13,Ou+.07,Lt),it(91.91,4.64,Gi.z+u*1.72,4.95,.15,.16,Xt)}it(he.center,5.25,Yc,.198,.16,Ou+.2,Lt),It(he.center,Yc,4.343,he.south-he.north-.49,he.east-he.west-.19),Ze(he.north,he.west-.05,ai.end.x-1.42),Ze(he.north,ai.end.x+1.42,he.east+.05),xn(ai.end.x,ai.end.z,Math.PI,ai.end.open,{id:"sideGalleryNorth",label:ai.end.label}),it(92.1,-.07,-74.7,5.32,.14,14.95,ue),Ke(hr,he.north,Un.z0-.16),Ze(he.north,hr,he.west-.04),oi(106.6,-86.86,7.4,4.1);function Zc(u,y,{room:w=!1,id:C,label:N}={}){for(let[U,G,st,$,ct]of[["n",u.z0,u.x0,u.x1,"z"],["s",u.z1,u.x0,u.x1,"z"],["w",u.x0,u.z0,u.z1,"x"],["e",u.x1,u.z0,u.z1,"x"]]){let _t=y.filter(ee=>ee.side===U).sort((ee,Se)=>ee.axis-Se.axis),Gt=(ee,Se)=>{if(!(Se-ee<.025))if(w){ct==="z"?Gn(ee,G,Se,G):Gn(G,ee,G,Se);let Ie=ct==="z",Ce=(ee+Se)*.5;it(Ie?Ce:G,3.98,Ie?G:Ce,Ie?Se-ee:.204,.4,Ie?.204:Se-ee,W),it(Ie?Ce:G,4.11,Ie?G:Ce,Ie?Se-ee:.234,.046,Ie?.234:Se-ee,rt)}else ct==="z"?Ze(G,ee,Se):Ke(G,ee,Se)},ie=st;for(let ee of _t){Gt(ie,Math.max(st,ee.axis-1.42)),ie=ee.axis+1.42;let Se=ct==="z"?ee.axis:G,Ie=ct==="z"?G:ee.axis,Ce=U==="n"?Math.PI:U==="s"?0:U==="e"?Math.PI/2:-Math.PI/2;ee.skip||xn(Se,Ie,Ce,ee.open,{id:w?C:C&&`${C}:${U}:${ee.axis}`,label:ee.label||N,requires:ee.requires})}Gt(ie,$)}}function gp(u,y=!1){qt.push(...u.arms),ar(u.arms,4.32,.22,W);let w=[...new Set(u.arms.flatMap($=>[$.x0,$.x1]))].sort(($,ct)=>$-ct),C=[...new Set(u.arms.flatMap($=>[$.z0,$.z1]))].sort(($,ct)=>$-ct),N=($,ct)=>u.arms.some(_t=>$>_t.x0&&$<_t.x1&&ct>_t.z0&&ct<_t.z1),U=($,ct,_t)=>[0,u.line.length-1].some(Gt=>{let[ie,ee]=u.line[Gt],[Se,Ie]=u.line[Gt?Gt-1:1];return _t==="z"?Se===ie&&Math.abs(ct-ee)<.6&&Math.abs($-ie)<=u.w:Ie===ee&&Math.abs($-ie)<.6&&Math.abs(ct-ee)<=u.w}),G=($,ct,_t)=>{if(U((ct+_t)/2,$,"z"))return;let Gt=Math.ceil((_t-ct)/4.3);for(let ie=0;ie<Gt;ie++)Gn(ct+(_t-ct)*ie/Gt,$,ct+(_t-ct)*(ie+1)/Gt,$)},st=($,ct,_t)=>{if(U($,(ct+_t)/2,"x"))return;let Gt=Math.ceil((_t-ct)/4.3);for(let ie=0;ie<Gt;ie++)Gn($,ct+(_t-ct)*ie/Gt,$,ct+(_t-ct)*(ie+1)/Gt)};for(let $ of w)for(let ct=1;ct<C.length;ct++){let _t=C[ct-1],Gt=C[ct],ie=(_t+Gt)/2;N($-.008,ie)!==N($+.008,ie)&&st($,_t,Gt)}for(let $ of C)for(let ct=1;ct<w.length;ct++){let _t=w[ct-1],Gt=w[ct],ie=(_t+Gt)/2;N(ie,$-.008)!==N(ie,$+.008)&&G($,_t,Gt)}for(let $=1;$<u.line.length;$++){let[ct,_t]=u.line[$-1],[Gt,ie]=u.line[$],ee=Math.hypot(ct-Gt,_t-ie),Se=Math.max(1,Math.floor(ee/1.3));for(let Ce=0;Ce<Se;Ce++){let ei=(Ce+.5)/Se,wn=ct+(Gt-ct)*ei,ci=_t+(ie-_t)*ei;it(wn,4.14,ci,ct===Gt?u.w*2+.12:.17,.14,ct===Gt?.17:u.w*2+.12,Ce%3===0?Z:X)}y?Mn.segment(ct,_t,Gt,ie,u.w-.08,4.08,{blush:!0}):ee>1.4&&It((ct+Gt)/2,(_t+ie)/2,4.192,ee-.39,u.w*2-.21,ct!==Gt);let Ie=Math.max(1,Math.floor(ee/5.6));for(let Ce=0;Ce<Ie;Ce++){let ei=(Ce+.5)/Ie;gn(ct+(Gt-ct)*ei,_t+(ie-_t)*ei,40+$+Ce)}}}let xp=A("#53624f",l,.83),_p=A("#765354",l,.87),Ng=A("#aa865f",l,.91);function Bu(u){let{x:y,z:w,w:C,d:N,kind:U}=u;if(U==="bookWall"){it(y,1.05,w,C,1.98,.081,W);for(let G of[-1,0,1])it(y+G*(C*.5-.056),1.01,w,.114,2,N+.06,k);for(let G of[.21,.59,1,1.43,1.89])if(it(y,G,w,C,.071,N+.16,k),G<1.6)for(let st=0;st<11;st++){let $=y-C*.435+st*C*.086,ct=.165+st*7%5*.021;it($,G+.04+ct*.5,w+N*.13,.16+st%4*.025,ct,N*.7,[pe,K,k,Z][(st+Math.round(G*8))%4])}}else if(U==="rack"){it(y,1.08,w,C,.16,N,W),it(y,2.01,w,C+.12,.14,N+.1,k);for(let G of[-1,1])it(y,1.02,w+G*(N-.11)*.5,C,2.03,.12,W);for(let G of[.23,.61,1.05,1.51])it(y,G,w,C,.072,N,k);for(let G=0;G<8;G++){let st=w-N*.36+G*N*.103;it(y,.84+G%2*.025,st,C*.68,.32,.115,[pe,Z,k][G%3]),it(y,1.27+G%3*.035,st,C*.6,.29,.135,[pe,K,k][G%3])}}else if(U==="chest")it(y,.33,w,C,.64,N,W),it(y,.68,w,C+.07,.11,N+.07,k),it(y,.41,w+N*.52,C*.16,.12,.038,ht);else if(U==="bed"){it(y,.23,w,C,.39,N,W),it(y,.46,w,C-.19,.2,N-.17,xp),it(y-.55,.6,w+.03,C*.64,.12,N*.83,_p);for(let G of[-1,1])for(let st of[-1,1])it(y+G*(C*.5-.07),1.25,w+st*(N*.5-.07),.13,2.5,.13,k);it(y,2.49,w,C+.13,.14,N+.13,k),it(y-C*.46,1.49,w,.08,1.81,N-.02,dt)}else if(U==="screen"){it(y,.12,w,C+.2,.19,N+.23,W),it(y,1.06,w,C,1.65,N,k);for(let G=-1;G<=1;G++)ri([y+G*C/3,w+N*.55,Math.PI],C/3-.17,1.25,.44,!0)}else{let G=U==="bench"?.46:.76;it(y,G,w,C+.065,.12,N+.065,k);for(let st of[-1,1])for(let $ of[-1,1])it(y+st*C*.37,G*.48,w+$*N*.34,.13,G*.98,.13,W);U==="table"&&(it(y+.37,G+.086,w+.04,.73,.041,.33,pe),it(y-.67,G+.095,w-.053,.26,.115,.23,lt))}}function Fg(u){let y=u.bounds,w=(y.x0+y.x1)/2,C=(y.z0+y.z1)/2,N=y.x1-y.x0,U=y.z1-y.z0;Zc(y,[u.door],{room:!0,id:u.id,label:u.label}),it(w,4.28,C,N+.66,.28,U+.51,W),it(w,4.41,C,N+.98,.16,U+.83,Z);for(let G of[-1,1]){let st=(U+1.16)*.5;be(w,4.93,C+G*st*.48,N+1.36,.19,st+.24,Xt,0,Ft,G*.26,0),it(w,4.56,C+G*(st+.08),N+1.44,.14,.12,Lt)}it(w,5.29,C,N+1.53,.145,.16,Lt),It(w,C,4.123,N-.57,U-.4,!0);for(let G=y.x0+.95;G<y.x1-.4;G+=1.36)it(G,4.03,C,.145,.15,U+.3,X);for(let G of[w-N*.23,w+N*.23])ia(G,C,Math.round(G)%31);if(u.style!=="guard"){let G=u.style==="private"||u.style==="reading"?xp:_p;it(w,.004,C,N*.53,.032,U*.54,Ng),it(w,.018,C,N*.53-.2,.022,U*.54-.2,G)}for(let G of u.furniture)Bu(G)}for(let u of vl.links)gp(u);for(let u of vl.courts){let y=u.bounds;qt.push(y),Yt.push(...u.lawns);for(let w of u.lawns)re(w,-.045,.106,ue);Zc(y,u.gates,{id:u.id});for(let[w,C]of u.lamps)zs(w,C);for(let w of u.rooms)Fg(w)}let Oe=Di,ku=A("#564739",h,.91),Og=A("#6d554b",l,.83);function Bg(){qt.push(...Oe.arms),ar(Oe.arms,4.33,.231,W);let u=[];for(let U of Oe.arms)u.push({x0:U.x0-11.1,x1:U.x1+11.1,z0:U.z0-9.4,z1:U.z1+9.4});ar(u,-.188,.164,ku),Ze(-30.63,120.4,232.3),Ze(-10.35,120.4,234),Ke(234,-81.4,-30.6),Ke(255.12,-80.4,-30.4),Ke(120.41,-29.6,-24.8),Ze(-41.12,97.32,114.3),oi(132.03,-33.95,9.12,4.85),oi(154.7,-34.86,12.5,5.1),oi(187.14,-34.7,11.8,5),oi(218.83,-7.42,12.1,4.9),oi(260.96,-58.63,9.5,4.9),oi(228.4,-69.3,10.3,5.5);let y=[...new Set(Oe.arms.flatMap(U=>[U.x0,U.x1]))].sort((U,G)=>U-G),w=[...new Set(Oe.arms.flatMap(U=>[U.z0,U.z1]))].sort((U,G)=>U-G),C=(U,G)=>Oe.arms.some(st=>U>st.x0&&U<st.x1&&G>st.z0&&G<st.z1);function N(U,G,st,$){let ct=G-U,_t=(U+G)*.5;if(ct<.015||!$&&Math.abs(st-Oe.line[0][0])<.52&&Math.abs(_t-Oe.line[0][1])<=Oe.w||$&&Math.abs(st-Oe.line.at(-1)[1])<.62&&Math.abs(_t-Oe.line.at(-1)[0])<=Oe.w)return;it($?_t:st,.68,$?st:_t,$?ct:.2,1.37,$?.2:ct,Dt),it($?_t:st,.158,$?st:_t,$?ct:.3,.3,$?.3:ct,ku),it($?_t:st,1.376,$?st:_t,$?ct:.33,.12,$?.33:ct,Fe);let Gt=Math.max(1,Math.ceil(ct/3.62)),ie=ct/Gt;for(let ee=0;ee<Gt;ee++){let Se=U+(ee+.5)*ie,Ie=$?Se:st,Ce=$?st:Se;it(Ie,.21,Ce,.34,.34,.35,Ct),mn(Ie,2.07,Ce,.132,3.54,T),it(Ie,3.96,Ce,.47,.23,.47,Og),it(Ie,4.103,Ce,.53,.105,.52,Z)}it($?_t:st,4.09,$?st:_t,$?ct:.24,.23,$?.24:ct,k),it($?_t:st,4.263,$?st:_t,$?ct+.07:.52,.112,$?.52:ct+.07,Xt)}for(let U of y)for(let G=1;G<w.length;G++){let st=w[G-1],$=w[G],ct=(st+$)*.5;C(U-.008,ct)!==C(U+.008,ct)&&N(st,$,U,!1)}for(let U of w)for(let G=1;G<y.length;G++){let st=y[G-1],$=y[G],ct=(st+$)*.5;C(ct,U-.008)!==C(ct,U+.008)&&N(st,$,U,!0)}for(let U=1;U<Oe.line.length;U++){let[G,st]=Oe.line[U-1],[$,ct]=Oe.line[U],_t=Math.hypot($-G,ct-st),Gt=Math.max(1,Math.ceil(_t/2.42));for(let ee=0;ee<Gt;ee++){let Se=(ee+.5)/Gt,Ie=G+($-G)*Se,Ce=st+(ct-st)*Se;it(Ie,4.16,Ce,G===$?Oe.w*2+.18:.128,.133,G===$?.128:Oe.w*2+.18,ee%3?X:Z)}U===Oe.line.length-1&&Mn.segment(G,st,$,ct,Oe.w-.1,4.09,{blush:!0});let ie=Math.max(1,Math.round(_t/8.1));for(let ee=0;ee<ie;ee++){let Se=(ee+.5)/ie;gn(G+($-G)*Se,st+(ct-st)*Se,60+U*7+ee)}}for(let U of Oe.gates.filter(G=>G.id==="cross"||G.id==="screen")){U.axis==="x"?(Ke(U.x,U.z-Oe.w,U.z-1.42),Ke(U.x,U.z+1.42,U.z+Oe.w)):(Ze(U.z,U.x-Oe.w,U.x-1.42),Ze(U.z,U.x+1.42,U.x+Oe.w)),xn(U.x,U.z,U.axis==="x"?Math.PI/2:Math.PI,!0);let G=[U.x,U.z,U.axis==="x"?Math.PI/2:Math.PI];Ee(G,0,3.94,-.49,1.87,.3,.103,W),Ee(G,0,3.78,-.56,1.91,.039,.096,rt)}}function kg(){let u=Oe.court,y=Oe.room,w=Oe.gallery,C=Oe.threshold;qt.push(u,w),Yt.push(...Oe.lawns);for(let _t of Oe.lawns)re(_t,-.045,.106,ue);Zc(u,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Oe.courtyardEntry,open:!0},{side:"e",axis:ks.line[0][1],open:!0}]);for(let[_t,Gt]of Oe.posts)zs(_t,Gt);for(let _t of[w.x0,w.x1])Gn(_t,w.z0,_t,u.z0,!0);let N=(w.x0+w.x1)*.5,U=w.x1-w.x0,G=(y.z0+u.z0)*.5,st=u.z0-y.z0;aa.push({x0:w.x0-.4,x1:w.x1+.4,z0:y.z0-.26,z1:u.z0+.26}),Gn(w.x0,y.z0,w.x1,y.z0,!0),Gn(w.x0,y.z0,w.x0,w.z0,!0),Gn(w.x1,y.z0,w.x1,w.z0,!0);for(let _t of Oe.adjacentRooms)Gn(_t.bounds.x1,y.z0,_t.bounds.x1,w.z0,!0);let $=[...Oe.adjacentRooms,{id:"shinRoom",x:C,bounds:y}],ct=w.x0;for(let _t of $){Gn(ct,w.z0,_t.x-1.42,w.z0,!0);let Gt=_t.id==="shinRoom";xn(_t.x,w.z0,0,!1,{id:_t.id,label:Gt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ct=_t.x+1.42}Gn(ct,w.z0,w.x1,w.z0,!0);for(let _t of[y.z0,w.z0,u.z0])it(N,3.97,_t,U+.075,.43,.186,W),it(N,4.105,_t,U+.11,.051,.23,X);it(N,4.28,G,U+.45,.251,st+.43,W);for(let _t of[-1,1])be(N,4.86,G+_t*st*.26,U+.8,.154,st*.547+.33,Xt,0,Ft,_t*.275,0);it(N,5.25,G,U+.9,.138,.146,Lt),Mn.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let _t of[243.68,249.4,254.48])gn(_t,-105.67,Math.round(_t))}function Gg(){let u=ks,y=u.bounds,[w]=u.line.at(-1);gp(u,!0),qt.push(y),Yt.push(...u.lawns),Zc(y,[{side:"s",axis:w,open:!0},{side:"e",axis:u.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let U of u.lawns)re(U,-.045,.106,ue);for(let[U,G]of u.lamps)zs(U,G);for(let[U,G]of u.pillars)Pn(U,G,3.54);let C=u.hall;aa.push({x0:C.x-C.w/2-.48,x1:C.x+C.w/2+.48,z0:C.z-C.d/2-.09,z1:C.z+C.d/2+.09}),Mn.segment(C.x-C.w/2+.19,C.z,C.x+C.w/2-.19,C.z,C.d*.5-.28,4.045,{blush:!0}),qt.push({x0:C.x-C.w/2,x1:C.x+C.w/2,z0:C.z-C.d/2,z1:C.z+C.d/2});for(let U of[-1,1]){let G=C.z+U*C.d*.47;Qi(C.x,G,C.w,!0),it(C.x,3.82,G,C.w+.32,.13,.2,H),it(C.x,3.93,G,C.w+.45,.094,.24,Z),be(C.x,4.52,C.z+U*C.d*.245,C.w+.82,.154,C.d*.525,Xt,0,Ft,U*.275,0),it(C.x,4.1,C.z+U*C.d*.515,C.w+.96,.102,.164,Lt)}it(C.x,4.99,C.z,C.w+1,.157,.184,Lt),it(C.x,4.16,C.z,C.w,.183,C.d,W);for(let[U,G]of[[266.04,-128.88],[274.19,-128.88]])gn(U,G,Math.round(U));for(let U of u.benches)Bu({...U,kind:"bench"});Bu({...u.screen,kind:"screen"});for(let[U,G,st,$]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])be(U,$*.24,G,st,$*.61,st*.74,Ct,.72,Gc,.18,.24);oi(265.61,-140.97,7.68,3.89),re({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,ku)}Bg(),kg(),Gg();for(let[u,y]of op)ap(u,y)&&gi(u,.028,y,3.63,f,!0,.77);Ae(),Sg();let Vg=fe.length,yp=[],Hg=ag({box:it,block:be,cyl:mn,meshPaving:ae,surface:A,stone:h,wood:l,meadowMap:Qt,waterMap:Te,boxG:Ft,sphere:Et,shutGate:xn,door:ts,streetLamp:ap,galleryLamp:fs,ladiesStyle:Mn,guardModel:V,red:T,plinth:Tt,pavingMat:at,scene:n,addGardenPondLife:wu,fullTrees:yp,rockShape:Gc,finish:x,planting:Ot});for(let u of ce.patrol.segments){let y=[u.lo+34,u.hi-37,u.lo+(u.hi-u.lo)*.36,u.lo+(u.hi-u.lo)*.67];for(let[w,C]of y.entries()){let N=u.axis==="x",U=N?C:u.wall+u.inward*.93,G=N?u.wall+u.inward*.93:C;zi(U,G)===ce.patrol.level&&O(U,ce.patrol.level,G,N?u.inward===1?Math.PI:0:u.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+u.id+w,w%2?1:-1)}}ut.mount();let vp=new Set;function so(u,y,w,C=null,N=!1){let U=u.toFixed(2)+","+y.toFixed(2);vp.has(U)||(vp.add(U),Math.hypot(u-yn.x,y-yn.z)>.03&&Ot.record(N?"cypress":"pine",u,y,C??3.72+w%3*.22,w))}so(92.11,-73.72,1),so(92.04,-79.24,2,4.14,!0),so(5.54,4.9,0),so(5.67,-3,1);for(let u of[...hn.trees,...zn.trees,...Tn.trees,...cn.trees,...ni.trees,...vl.courts.flatMap(y=>y.trees),...Di.trees,...ks.trees])so(u.x,u.z,u.variant??0);for(let[u,y,w,C]of yp){let N=y>170&&u>62&&u<264,U=y<-278&&u>14&&u<230;so(u,y,C,w,N||U?C%3!==0:C%7===1)}let Wg=[...ce.lawns,...hn.lawns,...Di.lawns,...ks.lawns];for(let[u,y]of Wg.entries()){let w=y.x1-y.x0,C=y.z1-y.z0;if(w<1||C<1)continue;let N=Math.max(2,Math.min(14,Math.ceil(w*C/95)));for(let U=0;U<N;U++){let G=u*197+U*13,st=.14+.72*a(G+142),$=.1+.8*a(G+575),ct=y.x0+w*st,_t=y.z0+C*$;Ot.record("grass",ct,_t,.6+.61*a(G+386),G)}u%3===0&&w>2.65&&C>3.1&&Ot.record("shrub",y.x0+w*.17,y.z0+C*.75,.9+u%5*.055,u)}Qe.dataset.planting=JSON.stringify(Ot.mount()),Qe.dataset.treeMode="fixed-3d",E(),Ot.ready.then(u=>{Qe.dataset.treeDetail=u?"ready":"fallback",r&&(vn.shadowMap.needsUpdate=!0)});for(let[u,y]of[[5.49,-3],[5.54,4.9]])it(u,-.11,y,1.88,.18,1.63,Tt),it(u,-.016,y,1.6,.07,1.35,K);let Mp=new xc("#b8bfd5","#755641",1.21),bp=new vc("#c4aa8d",.25);n.add(Mp,bp);let ns=new er("#a3bedf",1.08);if(ns.position.set(5,12,2),ns.target.position.set(0,0,-3),n.add(ns,ns.target),r){ns.castShadow=!0;let u=ns.shadow.camera;u.left=-14,u.right=14,u.top=18,u.bottom=-18,u.near=.5,u.far=31,ns.shadow.mapSize.set(1024,1024),ns.shadow.bias=-15e-5,ns.shadow.normalBias=.026,vn.shadowMap.autoUpdate=!1,vn.shadowMap.needsUpdate=!0}let Gu=new er("#ffc284",1.06);Gu.position.set(-5,5,9),n.add(Gu);let ma=new er("#ebd5af",0);ma.position.set(-5,12,6),n.add(ma);let Vu=new er("#ffad62",.53);Vu.position.set(1,2,-14),n.add(Vu);let Xg={paving:[at,Vt,bt],stone:[St,Tt,J,tn,Fe,on,es,Ct,Mt,rp,Mn.finish?.stone],plaster:[Dt],lacquer:[T,B,k,Mn.finish?.red],timber:[W,Y,X,Mn.finish?.wood],coolWood:[Z,ot,K,Mn.finish?.cool],slate:[Xt,Lt],grass:[ue,sp],plain:[Mn.finish?.paint]};for(let[u,y]of Object.entries(Xg))x.register(u,y.flat().filter(Boolean));let Jc=new Map;for(let u=0;u<fe.length;u++){let y=fe[u];y.newGround=u>=Vg;let w=y.newGround?68:32,C=(y.newGround?"grounds:":"original:")+Math.floor(y.x/w)+","+Math.floor(y.z/w),N=y.g.id+"-"+y.m.id+"-"+C;Jc.has(N)||Jc.set(N,[]),Jc.get(N).push(y)}let ga=new pn;for(let u of Jc.values()){let y=new Ts(u[0].g,u[0].m,u.length);u.forEach((w,C)=>{ga.position.set(w.x,w.y,w.z),ga.rotation.set(w.rx,w.rot,w.rz,u[0].newGround?"YXZ":"XYZ"),ga.scale.set(w.w,w.h,w.d),ga.updateMatrix(),y.setMatrixAt(C,ga.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),r&&(y.castShadow=y.material!==bt&&y.material!==J&&y.material!==at,y.receiveShadow=!0)}nt(),n.updateMatrixWorld(!0);let{x:te,z:Kt,yaw:Xe}=za.route.spawn,Vn=-.037,Pi=!1,ro=0,oo=0,ao=0,is=null,co=null,Hu=!1,$c=0,xa=window.PTASHKA_PROGRESS,In=new URLSearchParams(location.search),Wu=xa?.read(),qg=In.get("preview")?.startsWith("guard-"),Yg=In.get("preview")==="planting",Kc=!0;if(Kc&&(te=208,Kt=-394.5,Xe=0),qg){let u={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1],"guard-temple":[307.05,-37.4,.32,!1]};u[In.get("preview")]&&([te,Kt,Xe,Pi]=u[In.get("preview")]),In.get("preview")==="guard-temple"&&In.get("detail")==="1"&&(te=306.15,Kt=-38.15,Xe=0,Vn=.12)}In.get("preview")==="ring"&&(te=20,Kt=491,Xe=Math.PI),In.get("preview")==="umen"&&(te=162,Kt=567,Xe=0),In.get("preview")==="ladies"&&(te=292,Kt=-138,Xe=0),In.get("preview")==="service"&&(Xe=Math.PI,te=-111.5,Kt=121),In.get("preview")==="carving"&&(te=297,Kt=-128,Xe=0,Vn=.12),In.get("preview")==="palace"&&(te=162,Kt=311,Xe=0,Vn=.035),In.get("preview")==="formal"&&(te=162,Kt=311,Xe=0,Vn=.035),Yg&&(te=247.34,Kt=-94.89,Xe=.819,Vn=.11),te=247.34,Kt=-94.89,Xe=.819,Vn=.11,Pi=!1;let jc=()=>{Pe=null,s.fov=Qe.clientWidth<Qe.clientHeight?74:61,s.updateProjectionMatrix(),vt.textContent="\u041E\u0431\u043E\u0439\u0442\u0438 \u0441\u043E\u0441\u043D\u0443",vt.setAttribute("aria-pressed","false")};if(vt.onclick=()=>{if(ho(),Pe){jc();return}Math.hypot(te-yn.x,Kt-yn.z)>12&&(te=247.34,Kt=-94.89),Pe={start:performance.now(),angle:Math.atan2(te-yn.x,Kt-yn.z)},s.fov=82,s.updateProjectionMatrix(),vt.textContent="\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u0437\u043E\u0440",vt.setAttribute("aria-pressed","true")},ne.onclick=()=>Dn(!He),addEventListener("keydown",u=>{Pe&&(u.code==="Escape"||/^(Key[WASD]|Arrow)/.test(u.code))&&jc()}),e){let u={room:[249.36,-97.45,0,.03],gallery:[244.7,-88.5,0,.022],pond:[17.57,-13.02,2.96,-.065],formal:[162,311,0,.035],service:[-111.5,121,Math.PI,.018],garden:[162,-367,Math.PI,.025],temple:[307.05,-37.4,.32,.035]};[te,Kt,Xe,Vn]=u[In.get("part")]??u.room}if(!Kc&&In.get("start")==="umen"&&(te=162,Kt=514,Xe=0),!Kc&&In.get("from")!=="cabinet"&&(In.get("resume")==="1"||Wu?.active==="walk")){let u=Wu?.walk,y=!!u&&(u.layer==="wall"||u.layer==null&&em(u.x,u.z))&&zi(u.x,u.z)!==null,w=u&&(Em(u)||(Mi(u.x,u.z,y)?u:$p(ce.ladies,u,(C,N)=>Mi(C,N,!1))??qp(ce.service,u,(C,N)=>Mi(C,N,!1))??Gp(ce.formal.ritual,u,(C,N)=>Mi(C,N,!1))??Up(ce.residential,u,(C,N)=>Mi(C,N,!1))??lg(u.x,u.z,ye)));w&&Mi(w.x,w.z,w===u&&y)&&(te=w.x,Kt=w.z,Pi=w===u&&y,Xe=w.yaw??u.yaw,Vn=Math.max(-.62,Math.min(.59,w.pitch??u.pitch)))}let Qc=!1,tl=0,Sp="";function ur(u=!1){if(Kc)return;let y={x:+te.toFixed(5),z:+Kt.toFixed(5),yaw:+Math.atan2(Math.sin(Xe),Math.cos(Xe)).toFixed(5),pitch:+Vn.toFixed(5),layer:Pi?"wall":"ground",label:dn("place").textContent},w=JSON.stringify(y);!u&&(!Qc||Sp===w)||xa?.save("walk",y,{claim:u})&&(Sp=w,Qc=!0)}function Xu(u){for(let y of Qn)y.access=Cm(y.gate,u)}Xu(Wu),addEventListener("storage",u=>{(u.key===xa?.key||u.key===null)&&Xu(xa?.read())}),addEventListener("pageshow",()=>Xu(xa?.read())),mt(te,Kt,0,!0),Qe.dataset.doorLayout=JSON.stringify(Qn.map(({gate:u})=>[u.id,u.x,u.z,u.axis,u.connected]));let _i=new Set,qu=new jt,Ds=new jt,lo=new jt,wp=new jt,Yu=()=>dn("controls").classList.add("faded"),Zg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];function Ep(){Hu&&(ur(),location.assign(za.portals.cabinetDoor.href))}addEventListener("pagehide",()=>ur()),addEventListener("keydown",u=>{Kr.open||_a||window.PTPalaceMap?.isOpen||u.altKey||u.ctrlKey||u.metaKey||(u.code==="KeyE"&&!u.repeat&&Ep(),Zg.includes(u.code)&&(u.preventDefault(),_i.add(u.code),Yu()))}),addEventListener("keyup",u=>_i.delete(u.code));let ho=()=>{_i.clear(),lo.set(0,0),is=null,co=null,ro=oo=0,Ai.style.setProperty("--jx","0px"),Ai.style.setProperty("--jy","0px"),Is.classList.remove("grabbing")};addEventListener("blur",()=>{ur(),ho()}),document.addEventListener("visibilitychange",()=>{ao=0,document.hidden&&(ur(),ho())}),Is.addEventListener("pointerdown",u=>{u.button!==0||is||(is={id:u.pointerId,x:u.clientX,y:u.clientY},Is.setPointerCapture(u.pointerId),Is.classList.add("grabbing"),Yu())}),Is.addEventListener("pointermove",u=>{is?.id===u.pointerId&&(Xe-=(u.clientX-is.x)*.0046,Vn=Math.max(-.62,Math.min(.59,Vn-(u.clientY-is.y)*.00385)),is.x=u.clientX,is.y=u.clientY)});let Jg=u=>{is?.id===u.pointerId&&(is=null,Is.classList.remove("grabbing"))};for(let u of["pointerup","pointercancel","lostpointercapture"])Is.addEventListener(u,Jg);function Tp(u){let y=Ai.getBoundingClientRect(),w=y.width*.335,C=(u.clientX-(y.left+y.width*.5))/w,N=(u.clientY-(y.top+y.height*.5))/w,U=Math.hypot(C,N);U>1&&(C/=U,N/=U);let G=.13,st=Math.min(1,U);if(st<G)ro=oo=0;else{let $=(st-G)/(st*(1-G));ro=C*$,oo=N*$}Ai.style.setProperty("--jx",C*w+"px"),Ai.style.setProperty("--jy",N*w+"px")}Ai.addEventListener("pointerdown",u=>{co===null&&(co=u.pointerId,Ai.setPointerCapture(u.pointerId),Tp(u),Yu())}),Ai.addEventListener("pointermove",u=>{co===u.pointerId&&Tp(u)});for(let u of["pointerup","pointercancel","lostpointercapture"])Ai.addEventListener(u,y=>{co===y.pointerId&&(co=null,ro=oo=0,Ai.style.setProperty("--jx","0px"),Ai.style.setProperty("--jy","0px"))});mg.onclick=Ep,dn("help").onclick=()=>{ho(),Kr.showModal()},dn("close").onclick=()=>Kr.close(),Kr.addEventListener("click",u=>{u.target===Kr&&Kr.close()});let Zu="",ps=null;function el(){let u=za.portals.cabinetDoor;Hu=Math.hypot(te-u.at[0],Kt-u.at[2])<2.1&&(Math.cos(Xe)<-.22||Kt>8.38);let w=Ia(te,Kt)||Ml(te,Kt)||(te>89.21?_l(te,Kt):null)||(te>64.38?xl(te,Kt):null)||(Kt<-44.28?gl(te,Kt):null)||(Kt<-24.62?ml(te,Kt):null)||(te>34.54?pl(te,Kt):null),C=w||(te>10.23?xf(te,Kt):null),N=Math.abs(te)<2.06&&Kt>=-15.15&&Kt<=9.44||te>=-2.05&&te<=10.25&&Kt>=-15.05&&Kt<=-10.95;ps=!C&&!N?dl(te,Kt,!1,Pi):null,ps&&s.far!==170?(s.far=170,s.updateProjectionMatrix(),n.fog.density=.0068,ma.intensity=x.isActive()?0:.84):!ps&&s.far!==70&&(s.far=70,s.updateProjectionMatrix(),n.fog.density=.0265,ma.intensity=0);let U=ps?.id||(Di.labels[w?.id]||mf[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":C?.surface==="bridge"?"bridge":C?.surface==="grass"?"lawn":C?"courtyard":te>8.04?"gate":te>1.92||Kt<-10.9?"turn":Kt>6.1?"cabinet":"gallery");Zu!==U&&(Zu=U,dn("place").textContent=ps?.label||{...Di.labels,...mf,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Zu]),mg.hidden=!Hu;let G=Qn.filter($=>$.access==="open"?wl(te,Kt,$.gate,$.waiting).near:Math.hypot(te-$.gate.x,Kt-$.gate.z)<2.1).sort(($,ct)=>Math.hypot(te-$.gate.x,Kt-$.gate.z)-Math.hypot(te-ct.gate.x,Kt-ct.gate.z))[0],st=U==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":G?G.gate.label+(G.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":G.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":G.access==="portal"?"":G.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):U==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":U==="courtyard"&&te>33.37&&Math.abs(Kt-ra.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":U==="privateCourt"&&Kt<-43&&Math.abs(te-eo.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":U==="garden"&&Kt<-70.3&&Math.abs(te-no.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":U==="eastGarden"&&te>88.1&&Math.abs(Kt-Gi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":U==="sideGallery"&&Kt<ai.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":U==="residence"&&Kt<-23.45&&Math.abs(te-fa)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":U==="residence"&&te>60.1&&Math.abs(Kt-ca.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":U==="courtyard"&&Kt>-5.68&&Math.abs(te-to.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";Qe.dataset.surface=ps?.surface||C?.surface||"stone",Qe.dataset.district=ps?.id||(U==="eastGardenBridge"?U:w?.id||""),Qe.dataset.groundsZone=ps?.zone||"",Qe.dataset.groundsLabel=ps?.label||"",Qe.dataset.routeDoors=JSON.stringify(Qn.map($=>[$.gate.id,+$.open.toFixed(3),$.guards.length,$.access])),st!==Qd.textContent&&(Qd.textContent=st,Qd.hidden=!st)}function Ju(){Qe.dataset.position=[te,Kt,Xe].map(u=>u.toFixed(3)).join(","),Qe.dataset.eyeHeight=s.position.y.toFixed(3),Qe.dataset.walkLayer=Pi?"wall":"ground"}let _a=!1,Ap=(u,y,w)=>S(u,y,w)?w||!Qn.some(({gate:C})=>Math.hypot(u-C.x,y-C.z)<.65):!1,$u=Pm(window.PT_PALACE_PLAN?.zones||[],Ap),Cp=dn("travel-veil"),Rp=dn("travel-message");window.PTFastTravel=Object.freeze({options:u=>$u.filter(y=>y.region===u).map(({id:y,label:w,x:C,z:N})=>({id:y,label:w,x:C,z:N})),async go(u,y){let w=$u.find(C=>C.region===u&&C.id===y);if(!w||_a||!Mi(w.x,w.z,w.wall)||!Ap(w.x,w.z,w.wall))return!1;_a=!0,ho(),Rp.textContent="";try{return Cp?.classList.add("crossing"),na||await new Promise(C=>setTimeout(C,150)),te=w.x,Kt=w.z,Xe=w.yaw,Vn=-.037,Pi=w.wall,ao=0,s.position.set(te,Gr+xo(te,Kt,Pi),Kt),s.rotation.set(Vn,Xe,0,"YXZ"),mt(te,Kt,0,!0),el(),Ju(),ur(!0),Qe.dataset.arrived=w.id,Rp.textContent="\u0412\u044B \u0437\u0434\u0435\u0441\u044C: "+w.label,na||await new Promise(C=>setTimeout(C,90)),!0}finally{_a=!1,Cp?.classList.remove("crossing")}}}),Qe.dataset.travelDestinations=String($u.length);function Pp(u){if(requestAnimationFrame(Pp),document.hidden){ao=0;return}let y=ao?Math.min((u-ao)/1e3,.12):0;if(ao=u,Pe&&window.PTPalaceMap?.isOpen&&jc(),Pe){let C=Math.min(1,(u-Pe.start)/11200),N=Pe.angle+C*2*Math.PI,U=2.83;for(;U>1.67&&!Mi(yn.x+Math.sin(N)*U,yn.z+Math.cos(N)*U,!1);)U-=.1;te=yn.x+Math.sin(N)*U,Kt=yn.z+Math.cos(N)*U,Xe=N,Vn=.16,Pi=!1,s.position.set(te,Gr+xo(te,Kt,!1),Kt),s.rotation.set(Vn,Xe,0,"YXZ"),u>$c&&($c=u+90,el(),Ju()),C>=1&&jc()}else if(!Kr.open&&!_a&&!window.PTPalaceMap?.isOpen){Xe+=(Number(_i.has("ArrowLeft"))-Number(_i.has("ArrowRight")))*y*1.68;let C=Number(_i.has("KeyW")||_i.has("ArrowUp"))-Number(_i.has("KeyS")||_i.has("ArrowDown"))-oo,N=Number(_i.has("KeyD"))-Number(_i.has("KeyA"))+ro;Ds.set(N,C),Ds.lengthSq()>1&&Ds.normalize(),qu.set(-Math.sin(Xe),-Math.cos(Xe)),wp.set(qu.x*Ds.y+Math.cos(Xe)*Ds.x,qu.y*Ds.y-Math.sin(Xe)*Ds.x).multiplyScalar(Im(_i.has("ShiftLeft")||_i.has("ShiftRight"),Math.hypot(ro,oo))),mt(te,Kt,y);let U=Math.max(1,Math.ceil(y/.016)),G=y/U,st=1-Math.exp(-G/(Ds.lengthSq()>.001?.085:.05));for(let $=0;$<U;$++){lo.lerp(wp,st),lo.lengthSq()<2e-5&&lo.set(0,0);let[ct,_t,Gt]=Am(te,Kt,lo.x*G,lo.y*G,gt,Pi,S);te=ct,Kt=_t,Pi=Gt}if(s.position.set(te,Gr+xo(te,Kt,Pi),Kt),s.rotation.set(Vn,Xe,0,"YXZ"),u>$c)if($c=u+90,el(),Ju(),!Qc&&tl===0){if(ur(!0),tl=u+800,Qc&&In.get("from")==="cabinet"){let $=new URL(location.href);$.searchParams.delete("from"),history.replaceState(null,"",$)}}else u>=tl&&(tl=u+800,ur())}Ot.tick(te,Kt,s.far),Rt.visible&&Zt.tick(te,Kt,s.far);for(let[C,N,U]of Q){let G=na?0:Math.sin(u*.0029+N)*.01+Math.sin(u*.0057+N)*.005;U?(C.quaternion.copy(s.quaternion),C.material.opacity=.24+G):C.material.emissiveIntensity=1.75+G}let w=na?null:u;We(w),Cg(w,te,Kt),zg(w,te,Kt);for(let C of Hg)C(w,te,Kt);na||(Te.offset.x=u*7e-6%1,Te.offset.y=u*11e-6%1),x.update(te,Kt),ut.tick(x.tone),Pt.tick(s),vn.render(n,s)}Is.addEventListener("webglcontextlost",u=>{u.preventDefault(),ho(),dn("unsupported").hidden=!1},{once:!0});let $g=[...[hn.bounds,cn.bounds,ni.bounds].filter(Boolean).map(u=>({b:u,style:"garden"})),{b:Di.court,style:"ladies"},{b:Di.gallery,style:"ladies"},{b:ks.bounds,style:"residence"}];x.start({bounds:ll,grounds:ce,legacyCover:aa,extra:$g,lamps:_},{hemi:Mp,ambient:bp,moon:ns,interior:Gu,warm:Vu,outdoor:ma}),el(),requestAnimationFrame(Pp)}})();
