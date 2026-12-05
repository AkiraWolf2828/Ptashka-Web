(()=>{var wg={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},la=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Mp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function bp(n,t,e,i){let s=wg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:f}=e,{x0:m,x1:p,z0:x,z1:_}=t,g=(m+p)/2,d=p-m,C=_-x,w=x+C*s.split,M=s.rear?x+C*s.rear:null,G=M?[M,w]:[w];for(let[F,D]of G.entries()){let T=s.gate.map(A=>({at:g+A*d,half:1.43}));o(m,D,p,D,T,2.7,.67);for(let[A,O]of T.entries())a(n+":division-"+F+"-"+A,s.names[0],O.at,D,"z",1,A===0),r([[O.at,D-6],[O.at,D+6]],1.37,"residential"),f.push({id:n+":crossing-"+F+"-"+A,x:O.at,z:D-4})}let I=[x,...G,_];for(let F=0;F<I.length-1;F++){let D=I[F],T=I[F+1],A=(D+T)/2,O=s.names[I.length-2-F];if(n==="princes"&&F===1){let B=[m,g-d*.115,g+d*.115,p],Y=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let $=0;$<3;$++){let[K,lt]=B.slice($,$+2),tt=(K+lt)/2;i.push({id:n,room:n+":south-"+$,name:Y[$]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:la(K,D,lt,T),x:tt,z:A}),f.push({id:n+":south-"+$,x:tt,z:A}),$&&(o(K,D+.5,K,T-.5,[{at:A,half:1.43}],2.2,.58),a(n+":side-"+$,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",K,A,"x",$===1?1:-1))}}else i.push({id:n,room:n+":yard-"+F,name:O,b:la(m,D,p,T),x:g,z:A}),f.push({id:n+":yard-"+F,x:g,z:A});r([[m+9,A],[p-9,A]],1.6,"residential");let X=s.gate.map(B=>g+B*d);for(let B of X)r([[B,D],[B,T]],1.68,"residential");r([[g,D+4],[g,T-4]],1.35,"residential");for(let B of[-1,1]){let Y=g+B*(d*.39);c(n+":wing-"+F+"-"+B,la(Y-3.1,A-8,Y+3.1,A-2),s.kind,"s",!1);let $=g+B*(d*.31);l(la($-2.7,A+3,$+2.7,T-5),2),u.push([g+B*3.4,A+2]);let K=g+B*(d*.44);r([[K,A+5],[K,T-4]],1.38,"residential",!0)}if(F===0||s.kind==="royal")for(let B of[-1,1]){let Y=g+B*d*.11;c(n+":hall-"+F+"-"+B,la(Y-3.1,A-12,Y+3.1,A-4),s.kind)}}return!0}function Sp(n,t,e){let i=n.find(s=>Mp(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function wp(n,t,e){if(!n.some(i=>Mp(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Xc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),qc=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,Eg={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Ep(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Xc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function Tp(n,t,e){let i=n.find(s=>qc(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function Ap(n,t,e){let i=n.find(r=>qc(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Cp(n,t,e,i){let s=Eg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:f,lanterns:m,keypoints:p,exits:x}=e,_=(t.x0+t.x1)*.5,g=(t.z0+t.z1)*.5,d=t.z1-t.z0,C=t.x1-t.x0,w=t.z0+d*.615,M=t.z0+d*.49,G=n==="ancestral"?Math.max(_-C*.36,291.5):_-C*.36;i.ritual.push({id:n,b:t,x:_,z:g,split:w,...s}),c(n+":principal",Xc(_-C*.305,t.z0+4.4,_+C*.305,t.z0+Math.min(18,d*.252)),"royal","s",!0);for(let D of[-1,1]){let T=_+D*C*.31,A=D<0?G:_+C*.36;if(c(n+":wing:"+D,Xc(T-3.1,t.z1-d*.24,T+3.1,t.z1-3.4),"ritual","n",!1),r([[A,t.z0+d*.41],[A,w-3.3]],1.25,"ceremony",!0),r([[A,w-3.3],[A,w+3.3]],1.23,"ceremony"),r([[A,w+3.3],[A,t.z1-d*.24-1.6]],1.25,"ceremony",!0),r([[A,M],[_,M]],1.29,"ceremony"),m.push([_+D*5.1,w+3.46],[_+D*5.1,w-5.3]),n!=="ancestral"){let O=_+D*C*.215;l(Xc(O-4.1,M-5.2,O+4.1,M+3.1),0),s.garden==="pine"?u.push({x:O+.12,z:M-2.7,s:.92}):f.push({x:O+.21,z:M-1.6,r:1.55,h:1.33})}else{let O={x:_+D*6.6,z:M-2.4,r:.66};i.ritualObjects.push({...O,kind:"bronze"})}}{o(t.x0,w,t.x1,w,[{at:_,half:1.43},{at:G,half:1.43},{at:_+C*.36,half:1.43}],2.24,.46);for(let[D,T]of[[_,"axis"],[G,"west"],[_+C*.36,"east"]])a(n+":inner:"+T,s.back,D,w,"z",1,!1)}r([[_,t.z0+d*.274],[_,t.z1]],2.62,"ceremony");let I=t.z1-(n==="ancestral"?5:Math.min(11,d*.25)),F=t.z1-1.56;for(let D of[-1,1]){if(!x.includes(D<0?"w":"e"))continue;let T=D<0?t.x0:t.x1,A=T-D*2.15;r([[T,I],[A,I],[A,F],[_,F]],1.13,"ceremony")}return p.push({id:n+":ritual-front",x:_,z:w+7},{id:n+":ritual-back",x:_,z:M-3.1}),!0}function Rp(n,t,e){let i=n.find(s=>qc(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Pp(n,t,e){if(!t||!n.some(i=>qc(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Yc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Xu=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Ip={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Lp=Object.keys(Ip);function zp(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[f,m,p,x]=Ip[n],_=t.x1-t.x0,g=t.z1-t.z0,d=(t.x0+t.x1)*.5,C=(t.z0+t.z1)*.5,w=Math.min(11,g*.21),M=Math.min(23,_*.32),G=t.z0+2.9,I=t.z1-2.9,F=d-_*.27,D=d+_*.27;e(n+":store",Yc(F-M*.5,G,F+M*.5,G+w),"service","s",!0),e(n+":work",Yc(D-M*.5,I-w,D+M*.5,I),"service","n",!0);let T=[d,t.z1-6.1],A={id:n,b:t,front:f,back:m,x:d,z:C,entry:T};l.push(A),i([[d,t.z0],[d,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,g*.25)],[t.x1,t.z1-Math.min(11,g*.25)]],1.49,"service");for(let[X,B]of[[F,1],[D,-1]]){let Y=X+(X<d?-1:1)*M*.42,$=B===1?G+w+3.3:t.z0+4,K=B===1?t.z1-12:I-w-3.3;K-$>6.1&&(i([[Y,$],[Y,K]],1.63,"service",!0),i([[Y,($+K)/2],[d,($+K)/2]],1.37,"service"))}let O=[[F,C+g*.095,p],[D,C-g*.095,x]];for(let[X,B,Y]of O){let $=Yc(X-3.05,B-2.02,X+3.05,B+2.02);u.push({kind:Y,x:X,z:B,b:$}),a.push([X-3.47,B+2.2],[X+3.47,B-2.23])}if(g>45)for(let X of[-1,1]){let B=d+X*_*.12,Y=t.z0+g*.22;r(Yc(B-2.2,Y-2.05,B+2.2,Y+2.05),0),o.push({x:B,z:Y,s:.73})}c.push({id:n+":service-front",x:d,z:t.z1-6.1},{id:n+":service-back",x:d,z:t.z0+6.1})}function Dp(n,t,e){let i=n.find(s=>Xu(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function Up(n,t,e){if(!t||!n.some(s=>Xu(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>Xu(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var Qr=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Np=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Tg=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Fp(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:f,rockeries:m,water:p,keypoints:x},_,g){let d=+n.split("-").at(-1),C=n.startsWith("east"),[w,M]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],G=d%2?"w":"e",I=d%2?"e":"w",F=G==="w"?1:-1,D=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,A=M+.4,O=I==="w"?e.x0:e.x1,X={id:n,name:t,b:e,wing:C?"east-palaces":"west-palaces",frontZ:D,backZ:T,entryX:G==="w"?e.x0:e.x1,wx:O,mid:A,theme:Tg[d]};_.push(X);let B=e.x1-e.x0;o(n+":main",Qr(w-B*.255,e.z0+2.68,w+B*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",Qr(w+F*B*.13-3.1,e.z1-5,w+F*B*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,A,e.x1,A,[{at:w,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",w,A,"z",1,!1);let Y=[[X.entryX,D],[w,D],[w,A],[w,T],[O,T]];a(Y,1.34,"residence"),a([[w,e.z0+8.14],[w,T]],1.18,"residence");let $=w-F*B*.3,K=A-1.44;a([[$,e.z0+3.7],[$,K]],1.35,"ladies",!0),a([[$,K],[w,K]],.98,"residence");let lt=Qr(w-B*.26,A+.94,w-B*.1,D-1.43),tt=Qr(w+B*.1,A+.94,w+B*.26,D-1.43);for(let wt of[lt,tt])wt.z1-wt.z0>.55&&c(wt,0);let ht=w+F*B*.3,_t=A-2.85,Et=Qr(ht-3.3,_t-2.2,ht+3.3,_t+2);if(c(Et,0),g.plots.push({x:ht,z:_t,kind:d===3?"bamboo":d===1?"rock":d===2||d===5?"pond":d===4?"pavilion":"peony",n:d,wing:X.wing}),d===2||d===5){let wt=Qr(ht-3.04,_t-1.84,ht+3.04,_t+1.57);p.push({id:n+":pond",b:wt})}else d===4?f.push({x:ht-2.2,z:_t,a:ht+2.2,b:_t,w:1.45,pavilion:!0,carved:!0}):d===1?m.push({x:ht+.7,z:_t,r:1.32,h:1.27},{x:ht-1.43,z:_t+.35,r:.61,h:.58}):d===0&&l.push({x:ht+1.8,z:_t+.68,s:.68});for(let wt of[-1,1]){let Bt=w+wt*B*.25;g.benches.push({x:Bt,z:e.z1-2,w:1.9,d:.56}),u.push([w+wt*2.35,A-1.55],[w+wt*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:w,z:D},{id:n+":back-garden",x:w,z:T}),X}function Op(n,t,e){let i=n.find(r=>Np(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Bp(n,t,e){if(!t||!n.some(i=>Np(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Zc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),kp=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],Gp=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],un={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:kp,side:Gp,portals:[...kp,...Gp],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Zc(109,522,215,550),inner:Zc(115,464,209,514),bridgeLandings:[Zc(124,431,200,440.9),Zc(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var Jc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ti=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var Vp=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],qu=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?Jc(t,r,e,o):Jc(r,t,o,e)},Yu=Vp.map(n=>({...n,b:qu(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),Hp=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:Jc(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),ha=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=Vp.find(r=>r.id===n);return{...s,t,id:e,label:i,run:qu(s,t-1.94,t+1.94,3.74,23.74),landing:qu(s,t-1.94,t+1.94,1.3,3.76)}}),Ag=Jc(193.25,-426.38,501.5,-423.51),Zu={level:8.77,half:1.44,segments:Yu,corners:Hp,stairs:ha};function Ai(n,t){for(let e of Yu)if(Ti(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of ha){if(Ti(i,n,t))return 8.77;if(Ti(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function Wp(n,t){return Ti(Ag,n,t)||ha.slice(0,2).some(e=>Ti(e.run,n,t)||Ti(e.landing,n,t))}function Xp(n,t){for(let e of Hp)if(Ti(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Yu)if(Ti(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of ha)if(Ti(e,n,t)||Ti(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Ju=(n,t)=>ha.some(e=>Ti(e.run,n,t)||Ti(e.landing,n,t));var qp=[229,432];var $c={x0:-338,x1:633,z0:-541,z1:638},as=([n,t])=>[n-qp[0],t-qp[1]],Ie=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),ar=(n,t,e,i)=>Ie(n-229,t-432,e-229,i-432),pi=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,$u=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],Cg=(n,t,e,i,s)=>Ie(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var Zp=[Ie(-14,-103,119,24),Ie(108,-32,255,-9),Ie(231,-144,286,-18)],Ku=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],or=[],pa=[],fa=[],Jp=[],Rs=[],eo=[],ju=[],no=[],ma=[],Cs=[],si=[],to=[],$p=[],ga=[],da=[],Qu=[],Ni={},mi=[],xa=[],tf={plots:[],benches:[]},Kc=[],ef=[],Ci={ritual:[],ritualObjects:[],links:[],paving:[]};function rn(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=Cg(o,a,c,l,t);Rs.push(u),s.push(u),i&&to.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&$p.push({line:n,kind:e}),s}var tn=(n,t,e="street",i=!1)=>rn(n.map(as),t,e,i);function ua(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Ie(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Ie(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));or.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function rr(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return pa.push(c),c}function ii(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((f,m)=>f.at-m.at))a?ua(c,t,l-u,t,r,o):ua(n,c,n,l-u,r,o),c=l+u;a?ua(c,t,e,t,r,o):ua(n,c,n,i,r,o)}function os(n,t,e="residence",i="s",s=!0){let[r,o]=$u(t),a=t.x1-t.x0,c=t.z1-t.z0;fa.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&Jp.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function As(n,t=3){ju.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Cs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function _a(n,t,e,i="sn",s="residence"){let r=ar(...e);Ni[n]=t,eo.push({id:n,b:r,style:s});let[o,a]=$u(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(M,G,I,F,D,T)=>i.includes(M)?(rr(n+":"+M,t,I,F,D,T,M==="s"),rn(D==="z"?[[I,F-3],[I,F+3]]:[[I-3,F],[I+3,F]],1.37),[{at:G,half:1.43}]):[],f=n==="imperial-garden"?162:o,m=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",x=p&&!i.includes("w")?r.z0+10.2:m,_=p&&!i.includes("e")?r.z0+10.2:m,g=()=>u("w",x,r.x0,x,"x",1),d=()=>u("e",_,r.x1,_,"x",-1);if(p&&(i+="we"),ii(r.x0,r.z0,r.x1,r.z0,u("n",f,f,r.z0,"z",1)),ii(r.x0,r.z1,r.x1,r.z1,u("s",f,f,r.z1,"z",-1)),ii(r.x0,r.z0,r.x0,r.z1,g()),ii(r.x1,r.z0,r.x1,r.z1,d()),p)return Fp(n,t,r,{wall:ua,edge:ii,gate:rr,hall:os,track:rn,lawn:As,trees:Cs,lanterns:si,galleries:to,rockeries:da,water:no,keypoints:mi},xa,tf),r;if(Lp.includes(n))return zp(n,r,{hall:os,track:rn,galleries:to,lawn:As,trees:Cs,lanterns:si,keypoints:mi},Kc,ef),r;if(Cp(n,r,{track:rn,edge:ii,gate:rr,hall:os,lawn:As,trees:Cs,rockeries:da,lanterns:si,keypoints:mi,exits:i},Ci)||(mi.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||bp(n,r,{track:rn,edge:ii,gate:rr,hall:os,lawn:As,lanterns:si,keypoints:mi},Qu))return r;let C=Math.min(c*.57,45),w=Math.min(l*.25,16);if(os(n+":main",Ie(o-C/2,r.z0+5,o+C/2,r.z0+5+w),s),c>28&&l>27){let M=Math.min(l*.44,30),G=Math.min(8,c*.17),I=a+1,F=i.includes("w")?4.6:3,D=i.includes("e")?4.6:3;os(n+":west",Ie(r.x0+F,I-M/2,r.x0+F+G,I+M/2),s,"s",!1),os(n+":east",Ie(r.x1-D-G,I-M/2,r.x1-D,I+M/2),s,"s",!1)}if(c>38&&l>36)for(let M of[-1,1]){let G=o+M*c*.23,I=Ie(G-c*.105,r.z1-l*.32,G+c*.105,r.z1-4);As(I,3)}return si.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function Rg(n,t,e=null){no.push({id:n,b:t,span:e}),e&&(ma.push({id:n+":bridge",b:e}),Rs.push(e))}function jc(n,t,e,i="sn",s=!1){let r=_a(n,t,e,i,"garden"),[o,a]=$u(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",f=u?162:o;rn([[f,r.z0],[f,r.z1]],7*.5,"garden");let p=u?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,_=l*.18,g=Ie(p-x,a-_,p+x,a+_);Rg(n+":pond",g,Ie(g.x0-2,a-1.6,g.x1+2,a+1.6)),rn([[f,a],[p+Math.sign(p-f)*(x+4),a]],1.6,"garden");for(let C of[-1,1]){let w=o+C*c*.24;As(Ie(w-c*.16,r.z0+4,w+c*.16,a-_-2),5),As(Ie(w-c*.16,a+_+2,w+c*.16,r.z1-4),5),si.push([f+C*4.4,a-l*.32],[f+C*4.4,a+l*.32])}let d=u?f+21:f-(s?-1:1)*c*.22;return rn([[f,a],[d,a]],1.5,"garden"),to.push({x:d-3,z:a,a:d+3,b:a,w:2.25,pavilion:!0}),r}var Dn=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=ar(Dn-i/2,e-s/2,Dn+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,f=Ie(o.x0-c,o.z0-c,o.x1+c,o.z1+c),m=[{face:"s",b:Ie(Dn-229-u,f.z1,Dn-229+u,f.z1+l)},{face:"n",b:Ie(Dn-229-u,f.z0-l,Dn-229+u,f.z0)}];ga.push({id:n,top:f,ramps:m,h:a}),os(n,o,"royal","s",!1),fa.at(-1).base=a,fa.at(-1).monument=!0;let p=ar(Dn-i/2-14,e-s/2-15,Dn+i/2+14,e+s/2+15);eo.push({id:r?"imperial-family":n,b:p,style:"plaza"}),Ni[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,mi.push({id:n,x:Dn-229,z:e+s/2+4-432})}Ci.links=Ep(ga,162);Ci.paving.push(ar(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])rn([[n,295],[n,124]],2.15,"ceremony",!0),mi.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Ci.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});_a("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=or.length-4;n<or.length;n++)n>=0&&(or[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=as([Dn,t]);rr(n,e,i,s,"z",-1,!0),ii(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),eo.push({id:n,b:ar(Dn-48,t-8,Dn+48,t+8),style:"plaza"}),Ni[n]=e,mi.push({id:n,x:i,z:s+3})}tn([[Dn,950],[Dn,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])si.push(as([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=as([n,t]);Cs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])si.push(as([n,t]));tn([[Dn,44],[Dn,9]],5.8,"axis");tn([[280,728],[280,793]],2.45,"gallery",!0);tn([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])tn([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])tn([[35,n],[714,n]],2.6,"cross");tn([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])tn([[n,38],[n,916]],2.25,"cross");var Pg=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of Pg)_a(...n);var Kp=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of Kp)rn(n,1.81,"ceremony");Ci.walks=Kp;for(let n of Ci.ritual)Ci.paving.push(n.b);var jp=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of jp)rn(n,2.14,"service-lane");for(let n of Kc)for(let t of pa.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;rn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&to.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var Ig=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;_a("west-palaces-"+n,Ig[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}tn([[259,166],[259,319]],3.25,"ladies",!0);tn([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");tn([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of xa.filter(t=>t.wing==="west-palaces"))rn([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var Lg=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;_a("east-palaces-"+n,Lg[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}tn([[521,163],[521,339]],3.4,"east");tn([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");tn([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of xa.filter(t=>t.wing==="east-palaces"))rn([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");tn([[521,338],[521,357],[475,357]],2.1,"cross",!0);tn([[516,171],[516,265]],1.25,"ladies",!0);tn([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])si.push(as([t,n]));jc("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=as([n,t]);da.push({x:s,z:r,r:e,h:i})}tn([[331,61],[331,75],[302,75]],1.5,"garden");jc("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);jc("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");jc("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);tn([[391,143],[391,169]],2.75,"garden");tn([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);tn([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Pn=(n,t,e=1.8)=>{let i=pa.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(as)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");rn(s,e,"residential")};Pn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Pn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Pn("queen-mother:w",[[39,433],[39,454],[100,454]]);Pn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Pn("north-east-princes:e",[[607,124],[607,154]]);Pn("qianlong-garden:n",[[665,146],[607,146]]);Pn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Pn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Pn("retirement:s",[[664.5,449],[607,449]]);Pn("retirement:e",[[716,418],[716,611]]);Pn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Pn("princes:e",[[716,554]]);Pn("princes:s",[[653,615],[716,615]]);Pn("queen-mother:e",[[169,433],[169,522],[152,522]]);Pn("cining-garden:e",[[100,522]]);Pn("qianlong-garden:w",[[665,234]]);Pn("qianlong-garden:e",[[665,234]]);tn([[581,417],[607,417],[607,475]],2.25,"cross",!0);var zg=ar(42,875,711,892);no.push({id:"bridges",b:zg});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=ar(n-t,872,n+t,895);ma.push({id:"golden-water-"+n,b:e,axis:"z"}),Rs.push(e)}tn([[31,870],[721,870]],2.6,"riverbank");tn([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=as([t,e]),o=rr(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,un.fronts[1],{monument:"umen"}),mi.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}ii(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);ii(-222,521,un.base.x0,521,[],8.7,4.2);ii(un.base.x1,521,517,521,[],8.7,4.2);function Qp(...n){let t=or.length;ii(...n);for(let e of or.slice(t))e.umen=!0}Qp(un.base.x0,521,un.base.x1,521,un.fronts.map(n=>({at:n.x,half:1.43})),8.77,un.base.d);for(let n of un.side)Qp(n.x,un.wing.z0,n.x,un.wing.z1,[{at:n.z,half:1.43}],8.77,un.wing.d);for(let n of[...un.fronts.filter(t=>t.id!=="south-gate"),...un.side]){let t=rr(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",mi.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Rs.push(un.apron,un.inner,...un.bridgeLandings);for(let n of un.bridgeXs){rn([[n,429],[n,443]],1.35,"ceremonial"),rn([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])si.push([n+t*3.14,439.3],[n+t*3.14,463.6])}eo.push({id:"umen-court",b:un.inner,style:"plaza"},{id:"umen-approach",b:un.apron,style:"plaza"});Ni["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";ii(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);ii(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])os("wall-tower",Ie(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])no.push({id:"moat",b:Ie(n,t,e,i)});var Dg=Ie(-305,-508,600,605),tm=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];rn(tm,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Ie(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ie(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ie(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ie(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";ma.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Rs.push(r),rn([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Ie(i-10,s-5,i+10,s+5):Ie(i-5,s-10,i+5,s+10);Rs.push(a);for(let c of[-1,1]){let l=c*4.4;si.push(o==="z"?[i+l,s-2]:[i-2,s+l]),si.push(o==="z"?[i+l,s+2]:[i+2,s+l])}mi.push({id:"embankment-"+n,x:i,z:s})}var em=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of em){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;Cs.push({x:c+u,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])As(Ie(n,t,e,i),5);for(let n of Ku){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;rn(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Ni.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ni["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of Zu.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);mi.push({id:s,x:o,z:a}),rn([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),si.push(r(-3.52,26.5),r(3.52,26.5))}Ni.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var nm=or.filter(n=>!n.remove),Yp=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,Ug=Ku.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Ie(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ie(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),Ng=nm.map(n=>n.area).concat(fa.map(n=>n.b),Ci.ritualObjects.map(({x:n,z:t,r:e})=>Ie(n-e,t-e,n+e,t+e)),ef.map(n=>n.b),tf.benches.map(({x:n,z:t,w:e,d:i})=>Ie(n-e/2,t-i/2,n+e/2,t+i/2)),da.map(({x:n,z:t,r:e})=>Ie(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function Qc(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var Fg=Qc(Ng),Og=Qc(Rs),Bg=Qc(eo.map(n=>({...n.b,zone:n}))),kg=Qc(Cs.map(n=>({...Ie(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),im=Dg;function tl(n,t,e=!1,i){let s=i!==!1&&Xp(n,t);if(s)return e?!0:s;if(!pi(im,n,t)||Fg(n,t).some(x=>pi(x,n,t,.14)))return null;for(let x of ga){let _=x.top;if(!pi(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(d=>pi(d.b,n,t,.51)))return null}let r=Ap(Ci.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=Ug.some(x=>pi(x,n,t));if(!o&&Zp.some(x=>pi(x,n,t))||kg(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=ma.find(x=>pi(x.b,n,t));if(!a&&no.some(x=>pi(x.b,n,t,.22)))return null;if(e)return!0;let c=Bg(n,t).find(x=>pi(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":Yp(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Sp(Qu,n,t)||Op(xa,n,t)||Dp(Kc,n,t)||Rp(Ci.ritual,n,t);if(l)return{...l,surface:ju.some(x=>pi(x,n,t))?"grass":"stone"};let u=pa.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,m=n<-222||n>517||t<-425||t>521,p=c?.id??(m?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":Yp(p==="east-avenue"?"east-palaces":p),label:Ni[p]??u?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:Og(n,t).some(x=>pi(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function sm(n,t,e){let i=e===!1?null:Ai(n,t);if(i!==null)return i;let s=Tp(Ci.links,n,t);if(s!==null)return s;for(let r of ga){if(pi(r.top,n,t))return r.h;for(let o of r.ramps)if(pi(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var ae={umen:un,patrol:Zu,formal:Ci,residential:Qu,ladies:xa,ladiesDecor:tf,service:Kc,serviceProps:ef,serviceLanes:jp,terraces:ga,rockeries:da,reserves:Zp,thresholds:Ku,playable:im,borderWater:em,outerWalk:tm,paths:Rs,courts:eo,lawns:ju,water:no,bridges:ma,walls:nm,gates:pa,halls:fa,doors:Jp,trees:Cs,lanterns:si,galleries:to,branches:$p,keypoints:mi,labels:Ni};var ln=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),je=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Gg={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},rm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function om(n,t){if(!je(ln.bounds,n,t)&&!je(rm,n,t)||n<10.58&&!je(rm,n,t)||ln.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||ln.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=ln.bridges.find(s=>je(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(je(Gg,n,t))return null;let i=ln.lawns.find(s=>je(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Ps(n,t){let e=ln.bridges.find(s=>je(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var wn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function el(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=wn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var vn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function nl(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=vn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var cr={x:60.39,z:-61.95,r:1.88},en=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...cr,columns:Array.from({length:6},(n,t)=>[cr.x+Math.cos(t*Math.PI/3+Math.PI/6)*cr.r,cr.z+Math.sin(t*Math.PI/3+Math.PI/6)*cr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function nf(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-u*f))}return i}function il(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=en;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-cr.x,t-cr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>nf(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var am=en.eastGate,Xn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:am.z-1.11,z1:am.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),io=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function sl(n,t){let e=Xn,i=e.bridge;if(!io(e.bounds,n,t))return io(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!io(e.approach,e.approach.x1,t))return null;if(io(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return io({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>nf(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function lr(n,t){let e=Xn.bridge;if(!io(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var Vg=Xn.eastGate,hm=94.46,um=97.42,sf=-82.52,cm=-64.22,lm=(hm+um)/2,hr=Object.freeze({entry:Vg,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:sf+.12,z1:cm-.12}],frame:{west:hm,east:um,north:sf,south:cm,center:lm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:lm,z:sf,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function rl(n,t){let e=hr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Ze=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Un=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Nn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function Is(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let p=Math.sign(o-l);return Ze(r-i,r+i,Math.min(l-p*u,o+p*f),Math.max(l-p*u,o+p*f))}let m=Math.sign(r-c);return Ze(Math.min(c-m*u,r+m*f),Math.max(c-m*u,r+m*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var ol=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(16.7,48.2,-.68,17.92),gates:[Un("n",26.92),Un("e",4.25),Un("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Ze(18.14,23.93,1.3,7.85),Ze(35.35,45.55,1.12,3),Ze(33.8,45.55,6.35,9.2)],trees:[Nn(20.3,5.08,1),Nn(38.57,2,2),Nn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Ze(19.2,31.72,10,16.62),door:Un("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Ze(36.03,45.51,11.02,16.53),door:Un("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Ze(9.84,40.02,-43.96,-25.34),gates:[Un("s",18.25),Un("e",-36.73),Un("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Ze(11.98,15.92,-32.95,-26.96),Ze(21.05,28.42,-32.67,-27.14),Ze(33,38.67,-34.51,-27.22),Ze(27.5,35.86,-42.42,-38.76)],trees:[Nn(13.71,-29.3,3),Nn(26.45,-29.53,0),Nn(35.29,-31.32,2),Nn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Ze(11.53,25.24,-42.35,-34.62),door:Un("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Ze(68.22,93.49,-49.76,-11.72),gates:[Un("w",-17.44),Un("w",-36.73),Un("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Ze(70.14,76.37,-48.12,-39.42),Ze(79.8,91.74,-47.62,-38.86),Ze(69.53,72.19,-32.22,-22.05),Ze(80.04,91.09,-18.96,-13.02)],trees:[Nn(72.57,-44.12,1),Nn(87.87,-43.83,0),Nn(70.69,-27.49,4),Nn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Ze(79.03,91.63,-29.82,-20.3),door:Un("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(53.03,100.29,-94.76,-85.35),gates:[Un("s",54.34),Un("s",95.94),Un("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Ze(57.28,69.94,-93.47,-90.96),Ze(79.25,92.89,-93.47,-90.96),Ze(61.35,71.22,-88.16,-86.29),Ze(78.81,91.72,-88.16,-86.29)],trees:[Nn(60.32,-92.05,4),Nn(67.59,-92.07,0),Nn(82.57,-92.06,2),Nn(90.03,-92.03,3),Nn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],rf=[Is("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Is("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Is("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Is("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Is("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Is("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Is("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Is("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],al=Object.freeze({courts:ol,links:rf}),of=Object.fromEntries([...ol,...rf,...ol.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),fm=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),Hg=(n,t,e)=>n==="w"||n==="e"?e:t,dm=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(Hg(n,e,i)-t.axis)<1.13;function cl(n,t){for(let e of rf)if(e.arms.some(i=>je(i,n,t)))return{id:e.id,surface:"stone"};for(let e of ol){let i=e.bounds;if(je(i,n,t)){if(fm(i,n,t,.32).some(s=>!e.gates.some(r=>dm(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(je(Ze(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!fm(r,n,t,.21).every(a=>dm(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>je(s,n,t))?"grass":"stone"}}}return null}var Fn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),ya=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],ur=2.16,Wg=ya.slice(1).map(([n,t],e)=>{let[i,s]=ya[e],r=e===0?.34:ur,o=e===ya.length-2?.34:ur;if(n===i){let c=Math.sign(t-s);return Fn(n-ur,n+ur,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Fn(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-ur,t+ur)}),af=Fn(240.13,258.53,-104.05,-91.35),Xg=Fn(241.37,257.24,-112.24,-103.98),qg=Fn(240.94,258.05,-107.08,-103.98),hl=Fn(252.56,257.86,-112.33,-107.08),ll=249.34,va=254.48,Yg=[{id:"juniorRoomWest",x:243.68,bounds:Fn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Fn(246.43,252.56,-112.33,-107.08)}],ri=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),Zg=1.51,fr=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Zg,arms:[Fn(258.18,275.51,-102.51,-99.49),Fn(272.49,275.51,-114.34,-99.49)],bounds:Fn(260,285,-134,-114),lawns:[Fn(261.12,269.02,-126.44,-115.6),Fn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Jg(n,t){let e=fr;if(e.arms.some(s=>je(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!je(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>je(s,n,t))?"grass":"stone"}}var Fi=Object.freeze({line:ya,arms:Wg,w:ur,court:af,room:hl,threshold:va,gallery:qg,courtyardEntry:ll,adjacentRooms:Yg,lawns:[Fn(241.66,246.31,-101.98,-94.48),Fn(252.03,257.07,-102.72,-101.78),Fn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ri("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ri("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ri("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ri("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ri("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ri("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ri("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ri("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ri("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ri("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ri("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",ll,af.z0,"z",1),{...ri("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",va,hl.z1,"z",0),portal:"quarters"},ri("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ri("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...ya,[244.7,-95.12],[249.34,-99.7],[ll,af.z0],[ll,-105.65],[va,-105.65],[va,hl.z1]]});function Ma(n,t){let e=Fi;if(e.arms.some(r=>je(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return je(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:je(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-fr.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>je(r,n,t))?"grass":"stone"}:Jg(n,t)}function pm(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!je(Xg,t,e)&&!je(hl,t,e)?null:!Ma(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:va,z:-105.74,yaw:0,pitch:-.04}:null}function ul(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function mm(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var ba={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:wn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:wn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:vn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:en.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:en.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:hr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[ln.exits.east.x,0,ln.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[wn.entries.toCourt.x,0,wn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[vn.entry.x,0,vn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[en.entry.x,0,en.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[en.eastGate.x,0,en.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[hr.entry.x,0,hr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},$g=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,cf=om;var Sa=(n,t,e)=>Ps(n,t)+lr(n,t)+sm(n,t,e);function Ri(n,t,e){return e===!0?Ai(n,t)!==null:e===!1&&Ju(n,t)&&(Ai(n,t)??0)>.19?!1:!!Ma(n,t)||!!cl(n,t)||!!rl(n,t)||!!sl(n,t)||!!il(n,t)||!!nl(n,t)||!!el(n,t)||!!cf(n,t)||ba.rooms.gallery.walkable.some(i=>$g(i,n,t))||!!tl(n,t,!0,e)}function gm(n,t,e,i,s=()=>!0,r=!1,o=()=>!0){function a(c,l){let u=Ai(c,l),f=r?Ai(n,t):null;if(r){if(u!==null&&Math.abs(u-(f??0))<.21){o(c,l,!0,n,t,r)&&(n=c,t=l);return}if((f??0)>.19)return}if(u!==null&&u<.19&&Ju(c,l)){o(c,l,!0,n,t,r)&&(n=c,t=l,r=!0);return}Ri(c,l,!1)&&s(c,l)&&o(c,l,!1,n,t,r)&&(n=c,t=l,r=!1)}return a(n+e,t),a(n,t+i),[n,t,r]}function xm(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function _m(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var wa=new Map(ae.keypoints.map(n=>[n.id,n])),jg=[["north","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F"],["east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F"],["south","\u042E\u0436\u043D\u0430\u044F"],["west","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F"]],Qg={"north-gate":[162,-414,0],"south-gate":[162,534,0],"west-gate":[-210,183,Math.PI/2],"east-gate":[505,183,-Math.PI/2],"north-wall":[208,-424.4,-Math.PI/2,!0],emperor:[0,7.77,Math.PI],"grand-plaza":[162,355,0],"inner-gate":[162,17,0],"taihe-gate":[162,390,Math.PI],bridges:[162,469,Math.PI],"west-palaces":[-14,-234,0],"east-palaces":[254.48,-105.65,0],"imperial-family":[162,-41,0],embankment:[162,592,0]},tx={northwest:"northwest:service-front","archives-inner":"archives-inner:service-front",kitchen:"kitchen:service-front",workshops:"workshops:service-front","east-service":"east-service:service-front",attendants:"attendants:service-front","guards-west":"guards-west:service-front","west-culture":"west-culture:ritual-front","east-culture":"east-culture:ritual-front",ancestral:"ancestral:ritual-front"},ex={"north-wall":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434","east-palaces":"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435","west-palaces":"\u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u0446\u043E\u0432",emperor:"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430","imperial-family":"\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u041D\u0435\u0431\u0435\u0441\u043D\u043E\u0439 \u0447\u0438\u0441\u0442\u043E\u0442\u044B",embankment:"\u042E\u0436\u043D\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",bridges:"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043C\u043E\u0441\u0442\u0430\u043C \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B"},nx=[["emperor","emperor:inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440 \u0443 \u043F\u0440\u0443\u0434\u0430",16,-12.95,-Math.PI/2],["emperor","emperor:residence","\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",53.7,-17.44,-Math.PI/2],["emperor","emperor:private","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",56.25,-29.3,0],["emperor","emperor:garden","\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",54.34,-54.39,0],["emperor","emperor:east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",72.58,-66.52,-Math.PI/2],["emperor","emperor:gallery","\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",95.94,-71.7,0],["east-palaces","shin:entrance","\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",244.7,-87.5,0],["east-palaces","shin:waiting","\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-122,0]];function ix(n,t,e,i){let s=(r,o)=>Ri(r,o,e)&&(!e||Ai(r,o)!==null)&&i(r,o,e)&&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([a,c])=>Ri(r+a,o+c,e)&&i(r+a,o+c,e));if(s(n,t))return[n,t];for(let r of[.45,.85,1.3,2,2.7,3.8])for(let o=0;o<16;o++){let a=o*Math.PI/8,c=n+Math.sin(a)*r,l=t+Math.cos(a)*r;if(s(c,l))return[c,l]}return null}function vm(n,t=()=>!0){if(!!0)return[];let e=new Map(n.map(r=>[r.id,r.title])),i=[];function s(r,o,a,c,l,u=0,f=!1){if(!e.has(r)||![c,l,u].every(Number.isFinite))return;let m=ix(c,l,f,t);m&&i.push(Object.freeze({id:o,region:r,label:a,x:m[0],z:m[1],yaw:u,wall:f}))}for(let[r,o]of e){let a=wa.get(tx[r]??r),c=Qg[r]??(a&&[a.x,a.z,0]);c&&s(r,r,ex[r]??o,...c)}for(let r of nx)s(...r);for(let r of ae.ladies){let o=wa.get(r.id+":forecourt"),a=wa.get(r.id+":back-garden");s(r.wing,r.id+":forecourt",r.name+" \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",o.x,o.z,0),s(r.wing,r.id+":back-garden",r.name+" \xB7 \u0441\u0430\u0434",a.x,a.z,0)}for(let[r,o,a]of[["family-union","\u0414\u0432\u043E\u0440 \u0417\u0430\u043B\u0430 \u0441\u043E\u044E\u0437\u0430",0],["family-empress","\u0414\u0432\u043E\u0440 \u0417\u0435\u043C\u043D\u043E\u0433\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u0438\u044F",0]]){let c=wa.get(r);s("imperial-family",r,o,c.x,c.z,a)}for(let[r,o]of jg){let a=wa.get("embankment-"+r);if(r!=="south"&&s("embankment","embankment-"+r,o+" \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",a.x,a.z,r==="north"?Math.PI:r==="east"?Math.PI/2:-Math.PI/2),r==="north")continue;let c=ae.patrol.segments.find(u=>u.id===r),l=c.lo+(c.hi-c.lo)*.52;s("north-wall","wall-"+r,o+" \u0441\u0442\u0435\u043D\u0430",c.axis==="x"?l:c.wall,c.axis==="x"?c.wall:l,c.axis==="x"?-Math.PI/2:Math.PI,!0)}return i}function ym(n,t){let e=Math.max(0,Math.min(1,(t-.84)/.16));return n?5.7:3+2.7*e*e*(3-2*e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fh="177";var Jm=0,Yf=1,$m=2;var Zf=1,dh=2,ts=3,ps=0,Jn=1,nn=2,xs=0,_r=1,Lo=2,Jf=3,$f=4,Km=5,ks=100,jm=101,Qm=102,t0=103,e0=104,n0=200,i0=201,s0=202,r0=203,Ul=204,Nl=205,o0=206,a0=207,c0=208,l0=209,h0=210,u0=211,f0=212,d0=213,p0=214,ph=0,mh=1,gh=2,vr=3,xh=4,_h=5,vh=6,yh=7,Kf=0,m0=1,g0=2,_s=0,x0=1,_0=2,v0=3,Mh=4,y0=5,M0=6,b0=7;var jf=300,Cr=301,Rr=302,Zs=303,bh=304,fc=306,ai=1e3,Bs=1001,Fl=1002,ci=1003,S0=1004;var dc=1005;var li=1006,Sh=1007;var es=1008;var Hi=1009,Qf=1010,td=1011,zo=1012,wh=1013,Js=1014,Wi=1015,Do=1016,Eh=1017,Th=1018,Uo=1020,ed=35902,nd=1021,id=1022,Ii=1023,Mo=1026,No=1027,Ah=1028,Ch=1029,sd=1030,Rh=1031;var Ph=1033,pc=33776,mc=33777,gc=33778,xc=33779,Ih=35840,Lh=35841,zh=35842,Dh=35843,Uh=36196,Nh=37492,Fh=37496,Oh=37808,Bh=37809,kh=37810,Gh=37811,Vh=37812,Hh=37813,Wh=37814,Xh=37815,qh=37816,Yh=37817,Zh=37818,Jh=37819,$h=37820,Kh=37821,_c=36492,jh=36494,Qh=36495,rd=36283,tu=36284,eu=36285,nu=36286;var Fa=2300,Ol=2301,Dl=2302,Uf=2400,Nf=2401,Ff=2402;var w0=3200,E0=3201;var od=0,T0=1,vs="",Le="srgb",yr="srgb-linear",Oa="linear",ke="srgb";var xr=7680;var Of=519,A0=512,C0=513,R0=514,ad=515,P0=516,I0=517,L0=518,z0=519,Bf=35044;var cd="300 es",$i=2e3,Ba=2001;var ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mm=1234567,za=Math.PI/180,bo=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function ld(n,t){return(n%t+t)%t}function sx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function rx(n,t,e){return n!==t?(e-n)/(t-n):0}function Da(n,t,e){return(1-e)*n+e*t}function ox(n,t,e,i){return Da(n,t,1-Math.exp(-e*i))}function ax(n,t=1){return t-Math.abs(ld(n,t*2)-t)}function cx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function lx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function hx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ux(n,t){return n+Math.random()*(t-n)}function fx(n){return n*(.5-Math.random())}function dx(n){n!==void 0&&(Mm=n);let t=Mm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function px(n){return n*za}function mx(n){return n*bo}function gx(n){return(n&n-1)===0&&n!==0}function xx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _x(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),m=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*m,a*l);break;case"YZY":n.set(c*m,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*m,a*u,a*l);break;case"XZX":n.set(a*u,c*x,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*x,a*l);break;case"ZYZ":n.set(c*x,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _o(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var hd={DEG2RAD:za,RAD2DEG:bo,generateUUID:Pr,clamp:Ce,euclideanModulo:ld,mapLinear:sx,inverseLerp:rx,lerp:Da,damp:ox,pingpong:ax,smoothstep:cx,smootherstep:lx,randInt:hx,randFloat:ux,randFloatSpread:fx,seededRandom:dx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:_x,setQuaternionFromProperEuler:vx,normalize:qn,denormalize:_o},jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],m=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=m,t[e+1]=p,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==m||l!==p||u!==x){let g=1-a,d=c*m+l*p+u*x+f*_,C=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let G=Math.sqrt(w),I=Math.atan2(G,d*C);g=Math.sin(g*I)/G,a=Math.sin(a*I)/G}let M=a*C;if(c=c*g+m*M,l=l*g+p*M,u=u*g+x*M,f=f*g+_*M,g===1-a){let G=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=G,l*=G,u*=G,f*=G}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],m=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*p-l*m,t[e+1]=c*x+u*m+l*f-a*p,t[e+2]=l*x+u*p+a*m-c*f,t[e+3]=u*x-a*f-c*m-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),m=c(i/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*u*f+l*p*x,this._y=l*p*f-m*u*x,this._z=l*u*x+m*p*f,this._w=l*u*f-m*p*x;break;case"YXZ":this._x=m*u*f+l*p*x,this._y=l*p*f-m*u*x,this._z=l*u*x-m*p*f,this._w=l*u*f+m*p*x;break;case"ZXY":this._x=m*u*f-l*p*x,this._y=l*p*f+m*u*x,this._z=l*u*x+m*p*f,this._w=l*u*f-m*p*x;break;case"ZYX":this._x=m*u*f-l*p*x,this._y=l*p*f+m*u*x,this._z=l*u*x-m*p*f,this._w=l*u*f+m*p*x;break;case"YZX":this._x=m*u*f+l*p*x,this._y=l*p*f+m*u*x,this._z=l*u*x-m*p*f,this._w=l*u*f-m*p*x;break;case"XZY":this._x=m*u*f-l*p*x,this._y=l*p*f-m*u*x,this._z=l*u*x+m*p*f,this._w=l*u*f+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],m=i+a+f;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,m=Math.sin(e*u)/l;return this._w=o*f+this._w*m,this._x=i*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lf.copy(this).projectOnVector(t),this.sub(lf)}reflect(t){return this.sub(lf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lf=new j,bm=new gs,we=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],m=i[2],p=i[5],x=i[8],_=s[0],g=s[3],d=s[6],C=s[1],w=s[4],M=s[7],G=s[2],I=s[5],F=s[8];return r[0]=o*_+a*C+c*G,r[3]=o*g+a*w+c*I,r[6]=o*d+a*M+c*F,r[1]=l*_+u*C+f*G,r[4]=l*g+u*w+f*I,r[7]=l*d+u*M+f*F,r[2]=m*_+p*C+x*G,r[5]=m*g+p*w+x*I,r[8]=m*d+p*M+x*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,m=a*c-u*r,p=l*r-o*c,x=e*f+i*m+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hf.makeScale(t,e)),this}rotate(t){return this.premultiply(hf.makeRotation(-t)),this}translate(t,e){return this.premultiply(hf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hf=new we;function ud(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function D0(){let n=So("canvas");return n.style.display="block",n}var Sm={};function Mr(n){n in Sm||(Sm[n]=!0,console.warn(n))}function U0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function N0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function F0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var wm=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let n={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yr]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}var De=yx();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var so,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{so===void 0&&(so=So("canvas")),so.width=t.width,so.height=t.height;let s=so.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=so}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mx=0,wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uf(s[o].image)):r.push(uf(s[o]))}else r=uf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bx=0,ff=new j,Gn=class n extends ms{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bs,s=Bs,r=li,o=es,a=Ii,c=Hi,l=n.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Pr(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ff).x}get height(){return this.source.getSize(ff).y}get depth(){return this.source.getSize(ff).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=jf;Gn.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],m=c[1],p=c[5],x=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(u-m)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(p+1)/2,G=(d+1)/2,I=(u+m)/4,F=(f+_)/4,D=(x+g)/4;return w>M&&w>G?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=I/i,r=F/i):M>G?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=I/s,r=D/s):G<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),i=F/r,s=D/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(m-u)*(m-u));return Math.abs(C)<.001&&(C=1),this.x=(g-x)/C,this.y=(f-_)/C,this.z=(m-u)/C,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends ms{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Gn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ka=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fl.copy(i.boundingBox)),fl.applyMatrix4(t.matrixWorld),this.union(fl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),dl.subVectors(this.max,Ea),ro.subVectors(t.a,Ea),oo.subVectors(t.b,Ea),ao.subVectors(t.c,Ea),Ls.subVectors(oo,ro),zs.subVectors(ao,oo),dr.subVectors(ro,ao);let e=[0,-Ls.z,Ls.y,0,-zs.z,zs.y,0,-dr.z,dr.y,Ls.z,0,-Ls.x,zs.z,0,-zs.x,dr.z,0,-dr.x,-Ls.y,Ls.x,0,-zs.y,zs.x,0,-dr.y,dr.x,0];return!df(e,ro,oo,ao,dl)||(e=[1,0,0,0,1,0,0,0,1],!df(e,ro,oo,ao,dl))?!1:(pl.crossVectors(Ls,zs),e=[pl.x,pl.y,pl.z],df(e,ro,oo,ao,dl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new j,new j,new j,new j,new j,new j,new j,new j],Oi=new j,fl=new ji,ro=new j,oo=new j,ao=new j,Ls=new j,zs=new j,dr=new j,Ea=new j,dl=new j,pl=new j,pr=new j;function df(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pr.fromArray(n,r);let a=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),c=t.dot(pr),l=e.dot(pr),u=i.dot(pr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Sx=new ji,Ta=new j,pf=new j,Gs=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(pf)),this.expandByPoint(Ta.copy(t.center).sub(pf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ls=new j,mf=new j,ml=new j,Ds=new j,gf=new j,gl=new j,xf=new j,Vl=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mf.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),Ds.copy(this.origin).sub(mf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),a=Ds.dot(this.direction),c=-Ds.dot(ml),l=Ds.lengthSq(),u=Math.abs(1-o*o),f,m,p,x;if(u>0)if(f=o*c-a,m=o*a-c,x=r*u,f>=0)if(m>=-x)if(m<=x){let _=1/u;f*=_,m*=_,p=f*(f+o*m+2*a)+m*(o*f+m+2*c)+l}else m=r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*c)+l;else m=-r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*c)+l;else m<=-x?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+m*(m+2*c)+l):m<=x?(f=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+l):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+m*(m+2*c)+l);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mf).addScaledVector(ml,m),p}intersectSphere(t,e){ls.subVectors(t.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return l>=0?(i=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(i=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-m.z)*f,c=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,c=(t.min.z-m.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,i,s,r){gf.subVectors(e,t),gl.subVectors(i,t),xf.crossVectors(gf,gl);let o=this.direction.dot(xf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ds.subVectors(this.origin,t);let c=a*this.direction.dot(gl.crossVectors(Ds,gl));if(c<0)return null;let l=a*this.direction.dot(gf.cross(Ds));if(l<0||c+l>o)return null;let u=-a*Ds.dot(xf);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,m,p,x,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,m,p,x,_,g)}set(t,e,i,s,r,o,a,c,l,u,f,m,p,x,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=m,d[3]=p,d[7]=x,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),r=1/co.setFromMatrixColumn(t,1).length(),o=1/co.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=o*u,p=o*f,x=a*u,_=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=m-_*l,e[9]=-a*c,e[2]=_-m*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*u,p=c*f,x=l*u,_=l*f;e[0]=m+_*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=_+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*u,p=c*f,x=l*u,_=l*f;e[0]=m-_*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*u,p=o*f,x=a*u,_=a*f;e[0]=c*u,e[4]=x*l-p,e[8]=m*l+_,e[1]=c*f,e[5]=_*l+m,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,p=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-m*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+x,e[10]=m-_*f}else if(t.order==="XZY"){let m=o*c,p=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=m*f+_,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=_*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wx,t,Ex)}lookAt(t,e,i){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Us.crossVectors(i,gi),Us.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Us.crossVectors(i,gi)),Us.normalize(),xl.crossVectors(gi,Us),s[0]=Us.x,s[4]=xl.x,s[8]=gi.x,s[1]=Us.y,s[5]=xl.y,s[9]=gi.y,s[2]=Us.z,s[6]=xl.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],m=i[9],p=i[13],x=i[2],_=i[6],g=i[10],d=i[14],C=i[3],w=i[7],M=i[11],G=i[15],I=s[0],F=s[4],D=s[8],T=s[12],A=s[1],O=s[5],X=s[9],B=s[13],Y=s[2],$=s[6],K=s[10],lt=s[14],tt=s[3],ht=s[7],_t=s[11],Et=s[15];return r[0]=o*I+a*A+c*Y+l*tt,r[4]=o*F+a*O+c*$+l*ht,r[8]=o*D+a*X+c*K+l*_t,r[12]=o*T+a*B+c*lt+l*Et,r[1]=u*I+f*A+m*Y+p*tt,r[5]=u*F+f*O+m*$+p*ht,r[9]=u*D+f*X+m*K+p*_t,r[13]=u*T+f*B+m*lt+p*Et,r[2]=x*I+_*A+g*Y+d*tt,r[6]=x*F+_*O+g*$+d*ht,r[10]=x*D+_*X+g*K+d*_t,r[14]=x*T+_*B+g*lt+d*Et,r[3]=C*I+w*A+M*Y+G*tt,r[7]=C*F+w*O+M*$+G*ht,r[11]=C*D+w*X+M*K+G*_t,r[15]=C*T+w*B+M*lt+G*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],m=t[10],p=t[14],x=t[3],_=t[7],g=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*m+i*l*m+s*a*p-i*c*p)+_*(+e*c*p-e*l*m+r*o*m-s*o*p+s*l*u-r*c*u)+g*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*u-i*l*u)+d*(-s*a*u-e*c*f+e*a*m+s*o*f-i*o*m+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],m=t[10],p=t[11],x=t[12],_=t[13],g=t[14],d=t[15],C=f*g*l-_*m*l+_*c*p-a*g*p-f*c*d+a*m*d,w=x*m*l-u*g*l-x*c*p+o*g*p+u*c*d-o*m*d,M=u*_*l-x*f*l+x*a*p-o*_*p-u*a*d+o*f*d,G=x*f*c-u*_*c-x*a*m+o*_*m+u*a*g-o*f*g,I=e*C+i*w+s*M+r*G;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=C*F,t[1]=(_*m*r-f*g*r-_*s*p+i*g*p+f*s*d-i*m*d)*F,t[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*d+i*c*d)*F,t[3]=(f*c*r-a*m*r-f*s*l+i*m*l+a*s*p-i*c*p)*F,t[4]=w*F,t[5]=(u*g*r-x*m*r+x*s*p-e*g*p-u*s*d+e*m*d)*F,t[6]=(x*c*r-o*g*r-x*s*l+e*g*l+o*s*d-e*c*d)*F,t[7]=(o*m*r-u*c*r+u*s*l-e*m*l-o*s*p+e*c*p)*F,t[8]=M*F,t[9]=(x*f*r-u*_*r-x*i*p+e*_*p+u*i*d-e*f*d)*F,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*d+e*a*d)*F,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*p-e*a*p)*F,t[12]=G*F,t[13]=(u*_*s-x*f*s+x*i*m-e*_*m-u*i*g+e*f*g)*F,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*g-e*a*g)*F,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*m+e*a*m)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,m=r*l,p=r*u,x=r*f,_=o*u,g=o*f,d=a*f,C=c*l,w=c*u,M=c*f,G=i.x,I=i.y,F=i.z;return s[0]=(1-(_+d))*G,s[1]=(p+M)*G,s[2]=(x-w)*G,s[3]=0,s[4]=(p-M)*I,s[5]=(1-(m+d))*I,s[6]=(g+C)*I,s[7]=0,s[8]=(x+w)*F,s[9]=(g-C)*F,s[10]=(1-(m+_))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=co.set(s[0],s[1],s[2]).length(),o=co.set(s[4],s[5],s[6]).length(),a=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bi.copy(this);let l=1/r,u=1/o,f=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,e.setFromRotationMatrix(Bi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=$i){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),p,x;if(a===$i)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ba)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$i){let c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(o-r),m=(e+t)*l,p=(i+s)*u,x,_;if(a===$i)x=(o+r)*f,_=-2*f;else if(a===Ba)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},co=new j,Bi=new Xe,wx=new j(0,0,0),Ex=new j(1,1,1),Us=new j,xl=new j,gi=new j,Tm=new Xe,Am=new gs,Gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Am.setFromEuler(this),this.setFromQuaternion(Am,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tx=0,Cm=new j,lo=new gs,hs=new Xe,_l=new j,Aa=new j,Ax=new j,Cx=new gs,Rm=new j(1,0,0),Pm=new j(0,1,0),Im=new j(0,0,1),Lm={type:"added"},Rx={type:"removed"},ho={type:"childadded",child:null},_f={type:"childremoved",child:null},yn=class n extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Gi,i=new gs,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new we}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Rm,t)}rotateY(t){return this.rotateOnAxis(Pm,t)}rotateZ(t){return this.rotateOnAxis(Im,t)}translateOnAxis(t,e){return Cm.copy(t).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rm,t)}translateY(t){return this.translateOnAxis(Pm,t)}translateZ(t){return this.translateOnAxis(Im,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_l.copy(t):_l.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Aa,_l,this.up):hs.lookAt(_l,Aa,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(hs),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lm),ho.child=t,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rx),_f.child=t,this.dispatchEvent(_f),_f.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lm),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,Ax),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),m=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};yn.DEFAULT_UP=new j(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new j,us=new j,vf=new j,fs=new j,uo=new j,fo=new j,zm=new j,yf=new j,Mf=new j,bf=new j,Sf=new Oe,wf=new Oe,Ef=new Oe,Os=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ki.subVectors(s,e),us.subVectors(i,e),vf.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(us),c=ki.dot(vf),l=us.dot(us),u=us.dot(vf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,p=(l*c-a*u)*m,x=(o*u-a*c)*m;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Sf.setScalar(0),wf.setScalar(0),Ef.setScalar(0),Sf.fromBufferAttribute(t,e),wf.fromBufferAttribute(t,i),Ef.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sf,r.x),o.addScaledVector(wf,r.y),o.addScaledVector(Ef,r.z),o}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),us.subVectors(t,e),ki.cross(us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),us.subVectors(this.a,this.b),ki.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,i),fo.subVectors(r,i),yf.subVectors(t,i);let c=uo.dot(yf),l=fo.dot(yf);if(c<=0&&l<=0)return e.copy(i);Mf.subVectors(t,s);let u=uo.dot(Mf),f=fo.dot(Mf);if(u>=0&&f<=u)return e.copy(s);let m=c*f-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(uo,o);bf.subVectors(t,r);let p=uo.dot(bf),x=fo.dot(bf);if(x>=0&&p<=x)return e.copy(r);let _=p*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(fo,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return zm.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(zm,a);let d=1/(g+_+m);return o=_*d,a=m*d,e.copy(i).addScaledVector(uo,o).addScaledVector(fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},vl={h:0,s:0,l:0};function Tf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=ld(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tf(o,r,t+1/3),this.g=Tf(o,r,t),this.b=Tf(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=O0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return De.workingToColorSpace(Bn.copy(this),t),Math.round(Ce(Bn.r*255,0,255))*65536+Math.round(Ce(Bn.g*255,0,255))*256+Math.round(Ce(Bn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Bn.copy(this),e);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Le){De.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,i=Bn.g,s=Bn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(vl);let i=Da(Ns.h,vl.h,e),s=Da(Ns.s,vl.s,e),r=Da(Ns.l,vl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new ue;ue.NAMES=O0;var Px=0,Vs=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=_r,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ul&&(i.blendSrc=this.blendSrc),this.blendDst!==Nl&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yn=class extends Vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pn=new j,yl=new jt,Ix=0,oi=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_o(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_o(e,this.array)),e}setX(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_o(e,this.array)),e}setY(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_o(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_o(e,this.array)),e}setW(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),i=qn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),i=qn(i,this.array),s=qn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),i=qn(i,this.array),s=qn(s,this.array),r=qn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bf&&(t.usage=this.usage),t}};var Va=class extends oi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends oi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends oi{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lx=0,Pi=new Xe,Af=new yn,po=new j,xi=new ji,Ca=new ji,En=new j,Ge=class n extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new we().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return Af.lookAt(t),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(xi.min,Ca.min),xi.expandByPoint(En),En.addVectors(xi.max,Ca.max),xi.expandByPoint(En)):(xi.expandByPoint(Ca.min),xi.expandByPoint(Ca.max))}xi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)En.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(t,l),En.add(po)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new j,c[D]=new j;let l=new j,u=new j,f=new j,m=new jt,p=new jt,x=new jt,_=new j,g=new j;function d(D,T,A){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),m.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),u.sub(l),f.sub(l),p.sub(m),x.sub(m);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),a[D].add(_),a[T].add(_),a[A].add(_),c[D].add(g),c[T].add(g),c[A].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,T=C.length;D<T;++D){let A=C[D],O=A.start,X=A.count;for(let B=O,Y=O+X;B<Y;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new j,M=new j,G=new j,I=new j;function F(D){G.fromBufferAttribute(s,D),I.copy(G);let T=a[D];w.copy(T),w.sub(G.multiplyScalar(G.dot(T))).normalize(),M.crossVectors(I,T);let O=M.dot(c[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,O)}for(let D=0,T=C.length;D<T;++D){let A=C[D],O=A.start,X=A.count;for(let B=O,Y=O+X;B<Y;B+=3)F(t.getX(B+0)),F(t.getX(B+1)),F(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,u=new j,f=new j;if(t)for(let m=0,p=t.count;m<p;m+=3){let x=t.getX(m+0),_=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,m=new l.constructor(c.length*u),p=0,x=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let d=0;d<u;d++)m[x++]=l[p++]}return new oi(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let m=l[u],p=t(m,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,m=l.length;f<m;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let m=0,p=f.length;m<p;m++)u.push(f[m].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dm=new Xe,mr=new Vl,Ml=new Gs,Um=new j,bl=new j,Sl=new j,wl=new j,Cf=new j,El=new j,Nm=new j,Tl=new j,Te=class extends yn{constructor(t=new Ge,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Cf.fromBufferAttribute(f,t),o?El.addScaledVector(Cf,u):El.addScaledVector(Cf.sub(e),u))}e.add(El)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),mr.copy(t.ray).recast(t.near),!(Ml.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Ml,Um)===null||mr.origin.distanceToSquared(Um)>(t.far-t.near)**2))&&(Dm.copy(r).invert(),mr.copy(t.ray).applyMatrix4(Dm),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let g=m[x],d=o[g.materialIndex],C=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=C,G=w;M<G;M+=3){let I=a.getX(M),F=a.getX(M+1),D=a.getX(M+2);s=Al(this,d,t,i,l,u,f,I,F,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=x,d=_;g<d;g+=3){let C=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);s=Al(this,o,t,i,l,u,f,C,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let g=m[x],d=o[g.materialIndex],C=Math.max(g.start,p.start),w=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=C,G=w;M<G;M+=3){let I=M,F=M+1,D=M+2;s=Al(this,d,t,i,l,u,f,I,F,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=x,d=_;g<d;g+=3){let C=g,w=g+1,M=g+2;s=Al(this,o,t,i,l,u,f,C,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zx(n,t,e,i,s,r,o,a){let c;if(t.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ps,a),c===null)return null;Tl.copy(a),Tl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Tl);return l<e.near||l>e.far?null:{distance:l,point:Tl.clone(),object:n}}function Al(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,bl),n.getVertexPosition(c,Sl),n.getVertexPosition(l,wl);let u=zx(n,t,e,i,bl,Sl,wl,Nm);if(u){let f=new j;Os.getBarycoord(Nm,bl,Sl,wl,f),s&&(u.uv=Os.getInterpolatedAttribute(s,a,c,l,f,new jt)),r&&(u.uv1=Os.getInterpolatedAttribute(r,a,c,l,f,new jt)),o&&(u.normal=Os.getInterpolatedAttribute(o,a,c,l,f,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new j,materialIndex:0};Os.getNormal(bl,Sl,wl,m.normal),u.face=m,u.barycoord=f}return u}var Hs=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],m=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function x(_,g,d,C,w,M,G,I,F,D,T){let A=M/F,O=G/D,X=M/2,B=G/2,Y=I/2,$=F+1,K=D+1,lt=0,tt=0,ht=new j;for(let _t=0;_t<K;_t++){let Et=_t*O-B;for(let wt=0;wt<$;wt++){let Bt=wt*A-X;ht[_]=Bt*C,ht[g]=Et*w,ht[d]=Y,l.push(ht.x,ht.y,ht.z),ht[_]=0,ht[g]=0,ht[d]=I>0?1:-1,u.push(ht.x,ht.y,ht.z),f.push(wt/F),f.push(1-_t/D),lt+=1}}for(let _t=0;_t<D;_t++)for(let Et=0;Et<F;Et++){let wt=m+Et+$*_t,Bt=m+Et+$*(_t+1),ut=m+(Et+1)+$*(_t+1),mt=m+(Et+1)+$*_t;c.push(wt,Bt,mt),c.push(Bt,ut,mt),tt+=6}a.addGroup(p,tt,T),p+=tt,m+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=Ir(n[e]);for(let s in i)t[s]=i[s]}return t}function Dx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var B0={clone:Ir,merge:Vn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Dx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wa=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new j,Fm=new jt,Om=new jt,In=class extends Wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Fm,Om),e.subVectors(Om,Fm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mo=-90,go=1,Hl=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(mo,go,t,e);s.layers=this.layers,this.add(s);let r=new In(mo,go,t,e);r.layers=this.layers,this.add(r);let o=new In(mo,go,t,e);o.layers=this.layers,this.add(o);let a=new In(mo,go,t,e);a.layers=this.layers,this.add(a);let c=new In(mo,go,t,e);c.layers=this.layers,this.add(c);let l=new In(mo,go,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,m,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Xa=class extends Gn{constructor(t=[],e=Cr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wl=class extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hs(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:xs});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===es&&(e.minFilter=li),new Hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},kn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],m=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&m>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ya=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xl=class extends Gn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ci,u=ci,f,m){super(null,o,a,c,l,u,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends oi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xo=new Xe,Bm=new Xe,Cl=[],km=new ji,Ox=new Xe,Ra=new Te,Pa=new Gs,To=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xo),km.copy(t.boundingBox).applyMatrix4(xo),this.boundingBox.union(km)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xo),Pa.copy(t.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),t.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),Bm.multiplyMatrices(i,xo),Ra.matrixWorld=Bm,Ra.raycast(t,Cl);for(let o=0,a=Cl.length;o<a;o++){let c=Cl[o];c.instanceId=r,c.object=this,e.push(c)}Cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xl(new Float32Array(s*this.count),s,this.count,Ah,Wi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rf=new j,Bx=new j,kx=new we,Ji=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rf.subVectors(i,e).cross(Bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kx.getNormalMatrix(t),s=this.coplanarPoint(Rf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new Gs,Rl=new j,Ao=class{constructor(t=new Ji,e=new Ji,i=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],m=s[7],p=s[8],x=s[9],_=s[10],g=s[11],d=s[12],C=s[13],w=s[14],M=s[15];if(i[0].setComponents(c-r,m-l,g-p,M-d).normalize(),i[1].setComponents(c+r,m+l,g+p,M+d).normalize(),i[2].setComponents(c+o,m+u,g+x,M+C).normalize(),i[3].setComponents(c-o,m-u,g-x,M-C).normalize(),i[4].setComponents(c-a,m-f,g-_,M-w).normalize(),e===$i)i[5].setComponents(c+a,m+f,g+_,M+w).normalize();else if(e===Ba)i[5].setComponents(a,f,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){return gr.center.set(0,0,0),gr.radius=.7071067811865476,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mn=class extends Gn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends Gn{constructor(t,e,i=Js,s,r,o,a=ci,c=ci,l,u=Mo,f=1){if(u!==Mo&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var $a=class n extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,u=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,m=3;f<=e;f++,m+=3){let p=i+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/t+1)/2,u.y=(o[m+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_i=class n extends Ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],m=[],p=[],x=0,_=[],g=i/2,d=0;C(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(m,3)),this.setAttribute("uv",new de(p,2));function C(){let M=new j,G=new j,I=0,F=(e-t)/i;for(let D=0;D<=r;D++){let T=[],A=D/r,O=A*(e-t)+t;for(let X=0;X<=s;X++){let B=X/s,Y=B*c+a,$=Math.sin(Y),K=Math.cos(Y);G.x=O*$,G.y=-A*i+g,G.z=O*K,f.push(G.x,G.y,G.z),M.set($,F,K).normalize(),m.push(M.x,M.y,M.z),p.push(B,1-A),T.push(x++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let A=_[T][D],O=_[T+1][D],X=_[T+1][D+1],B=_[T][D+1];(t>0||T!==0)&&(u.push(A,O,B),I+=3),(e>0||T!==r-1)&&(u.push(O,X,B),I+=3)}l.addGroup(d,I,0),d+=I}function w(M){let G=x,I=new jt,F=new j,D=0,T=M===!0?t:e,A=M===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*A,0),m.push(0,A,0),p.push(.5,.5),x++;let O=x;for(let X=0;X<=s;X++){let Y=X/s*c+a,$=Math.cos(Y),K=Math.sin(Y);F.x=T*K,F.y=g*A,F.z=T*$,f.push(F.x,F.y,F.z),m.push(0,A,0),I.x=$*.5+.5,I.y=K*.5*A+.5,p.push(I.x,I.y),x++}for(let X=0;X<s;X++){let B=G+X,Y=O+X;M===!0?u.push(Y,Y+1,B):u.push(Y+1,Y,B),D+=3}l.addGroup(d,D,M===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ql=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let w=new j,M=new j,G=new j;for(let I=0;I<e.length;I+=3)p(e[I+0],w),p(e[I+1],M),p(e[I+2],G),c(w,M,G,C)}function c(C,w,M,G){let I=G+1,F=[];for(let D=0;D<=I;D++){F[D]=[];let T=C.clone().lerp(M,D/I),A=w.clone().lerp(M,D/I),O=I-D;for(let X=0;X<=O;X++)X===0&&D===I?F[D][X]=T:F[D][X]=T.clone().lerp(A,X/O)}for(let D=0;D<I;D++)for(let T=0;T<2*(I-D)-1;T++){let A=Math.floor(T/2);T%2===0?(m(F[D][A+1]),m(F[D+1][A]),m(F[D][A])):(m(F[D][A+1]),m(F[D+1][A+1]),m(F[D+1][A]))}}function l(C){let w=new j;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(C),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let C=new j;for(let w=0;w<r.length;w+=3){C.x=r[w+0],C.y=r[w+1],C.z=r[w+2];let M=g(C)/2/Math.PI+.5,G=d(C)/Math.PI+.5;o.push(M,1-G)}x(),f()}function f(){for(let C=0;C<o.length;C+=6){let w=o[C+0],M=o[C+2],G=o[C+4],I=Math.max(w,M,G),F=Math.min(w,M,G);I>.9&&F<.1&&(w<.2&&(o[C+0]+=1),M<.2&&(o[C+2]+=1),G<.2&&(o[C+4]+=1))}}function m(C){r.push(C.x,C.y,C.z)}function p(C,w){let M=C*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function x(){let C=new j,w=new j,M=new j,G=new j,I=new jt,F=new jt,D=new jt;for(let T=0,A=0;T<r.length;T+=9,A+=6){C.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),I.set(o[A+0],o[A+1]),F.set(o[A+2],o[A+3]),D.set(o[A+4],o[A+5]),G.copy(C).add(w).add(M).divideScalar(3);let O=g(G);_(I,A+0,C,O),_(F,A+2,w,O),_(D,A+4,M,O)}}function _(C,w,M,G){G<0&&C.x===1&&(o[w]=C.x-1),M.x===0&&M.z===0&&(o[w]=G/2/Math.PI+.5)}function g(C){return Math.atan2(C.z,-C.x)}function d(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,p=(o-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new jt:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new j,s=[],r=[],o=[],a=new j,c=new Xe;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Co=class extends vi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new jt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*u-p*f+this.aX,l=m*f+p*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends Co{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;m*=u,p*=u,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Pl=new j,Pf=new dd,If=new dd,Lf=new dd,Zl=class extends vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new j){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Pl.subVectors(s[0],s[1]).add(s[0]),l=Pl);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Pl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(u),p);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Pf.initNonuniformCatmullRom(l.x,f.x,m.x,u.x,x,_,g),If.initNonuniformCatmullRom(l.y,f.y,m.y,u.y,x,_,g),Lf.initNonuniformCatmullRom(l.z,f.z,m.z,u.z,x,_,g)}else this.curveType==="catmullrom"&&(Pf.initCatmullRom(l.x,f.x,m.x,u.x,this.tension),If.initCatmullRom(l.y,f.y,m.y,u.y,this.tension),Lf.initCatmullRom(l.z,f.z,m.z,u.z,this.tension));return i.set(Pf.calc(c),If.calc(c),Lf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Gx(n,t){let e=1-n;return e*e*t}function Vx(n,t){return 2*(1-n)*n*t}function Hx(n,t){return n*n*t}function Ua(n,t,e,i){return Gx(n,t)+Vx(n,e)+Hx(n,i)}function Wx(n,t){let e=1-n;return e*e*e*t}function Xx(n,t){let e=1-n;return 3*e*e*n*t}function qx(n,t){return 3*(1-n)*n*n*t}function Yx(n,t){return n*n*n*t}function Na(n,t,e,i,s){return Wx(n,t)+Xx(n,e)+qx(n,i)+Yx(n,s)}var Ka=class extends vi{constructor(t=new jt,e=new jt,i=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new jt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends vi{constructor(t=new j,e=new j,i=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y),Na(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends vi{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends vi{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends vi{constructor(t=new jt,e=new jt,i=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new jt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends vi{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y),Ua(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Gm(a,c.x,l.x,u.x,f.x),Gm(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Vm=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Zl,CubicBezierCurve:Ka,CubicBezierCurve3:Jl,EllipseCurve:Co,LineCurve:ja,LineCurve3:$l,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:Kl,SplineCurve:tc}),jl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Vm[s.type]().fromJSON(s))}return this}},br=class extends jl{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ja(this.currentPoint.clone(),new jt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Qa(this.currentPoint.clone(),new jt(t,e),new jt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ka(this.currentPoint.clone(),new jt(t,e),new jt(i,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new tc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Co(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ro=class extends br{constructor(t){super(t),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new br().fromJSON(s))}return this}};function Zx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=k0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Qx(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let m=e;m<s;m+=e){let p=n[m],x=n[m+1];p<a&&(a=p),x<c&&(c=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return ec(r,o,e,a,c,l,0),o}function k0(n,t,e,i,s){let r;if(s===h_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Hm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Hm(o/i|0,n[o],n[o+1],r);return r&&Po(r,r.next)&&(ic(r),r=r.next),r}function Sr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Po(e,e.next)||on(e.prev,e,e.next)===0)){if(ic(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ec(n,t,e,i,s,r,o){if(!n)return;!o&&r&&s_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?$x(n,i,s,r):Jx(n)){t.push(c.i,n.i,l.i),ic(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Kx(Sr(n),t),ec(n,t,e,i,s,r,2)):o===2&&jx(n,t,e,i,s,r):ec(Sr(n),t,e,i,s,r,1);break}}}function Jx(n){let t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),m=Math.max(s,r,o),p=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=m&&x.y>=f&&x.y<=p&&La(s,a,r,c,o,l,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function $x(n,t,e,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,m=o.y,p=Math.min(a,c,l),x=Math.min(u,f,m),_=Math.max(a,c,l),g=Math.max(u,f,m),d=kf(p,x,t,e,i),C=kf(_,g,t,e,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=d&&M&&M.z<=C;){if(w.x>=p&&w.x<=_&&w.y>=x&&w.y<=g&&w!==s&&w!==o&&La(a,u,c,f,l,m,w.x,w.y)&&on(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=p&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&La(a,u,c,f,l,m,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=d;){if(w.x>=p&&w.x<=_&&w.y>=x&&w.y<=g&&w!==s&&w!==o&&La(a,u,c,f,l,m,w.x,w.y)&&on(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=C;){if(M.x>=p&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&La(a,u,c,f,l,m,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Kx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Po(i,s)&&V0(i,e,e.next,s)&&nc(i,s)&&nc(s,i)&&(t.push(i.i,e.i,s.i),ic(e),ic(e.next),e=n=s),e=e.next}while(e!==n);return Sr(e)}function jx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a_(o,a)){let c=H0(o,a);o=Sr(o,o.next),c=Sr(c,c.next),ec(o,t,e,i,s,r,0),ec(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Qx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=k0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(o_(l))}s.sort(t_);for(let r=0;r<s.length;r++)e=e_(s[r],e);return e}function t_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function e_(n,t){let e=n_(n,t);if(!e)return t;let i=H0(e,n);return Sr(i,i.next),Sr(e,e.next)}function n_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Po(n,e))return e;do{if(Po(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&G0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);nc(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&i_(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function i_(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function s_(n,t,e,i){let s=n;do s.z===0&&(s.z=kf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function kf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function o_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function G0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function La(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&G0(n,t,e,i,s,r,o,a)}function a_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!c_(n,t)&&(nc(n,t)&&nc(t,n)&&l_(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||Po(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Po(n,t){return n.x===t.x&&n.y===t.y}function V0(n,t,e,i){let s=Ll(on(n,t,e)),r=Ll(on(n,t,i)),o=Ll(on(e,i,n)),a=Ll(on(e,i,t));return!!(s!==r&&o!==a||s===0&&Il(n,e,t)||r===0&&Il(n,i,t)||o===0&&Il(e,n,i)||a===0&&Il(e,t,i))}function Il(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ll(n){return n>0?1:n<0?-1:0}function c_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&V0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function nc(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function l_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function H0(n,t){let e=Gf(n.i,n.x,n.y),i=Gf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hm(n,t,e,i){let s=Gf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ic(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vf=class{static triangulate(t,e,i=2){return Zx(t,e,i)}},yo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wm(t),Xm(i,t);let o=t.length;e.forEach(Wm);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Xm(i,e[c]);let a=Vf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ws=class n extends ql{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Zn=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,m=e/c,p=[],x=[],_=[],g=[];for(let d=0;d<u;d++){let C=d*m-o;for(let w=0;w<l;w++){let M=w*f-r;x.push(M,-C,0),_.push(0,0,1),g.push(w/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let C=0;C<a;C++){let w=C+l*d,M=C+l*(d+1),G=C+1+l*(d+1),I=C+1+l*d;p.push(w,M,I),p.push(M,G,I)}this.setIndex(p),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sc=class n extends Ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,m=(e-t)/s,p=new j,x=new jt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let d=r+g/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=m}for(let _=0;_<s;_++){let g=_*(i+1);for(let d=0;d<i;d++){let C=d+g,w=C,M=C+i+1,G=C+i+2,I=C+1;a.push(w,M,I),a.push(M,G,I)}}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rc=class n extends Ge{constructor(t=new Ro([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function l(u){let f=s.length/3,m=u.extractPoints(e),p=m.shape,x=m.holes;yo.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=x.length;g<d;g++){let C=x[g];yo.isClockWise(C)===!0&&(x[g]=C.reverse())}let _=yo.triangulateShape(p,x);for(let g=0,d=x.length;g<d;g++){let C=x[g];p=p.concat(C)}for(let g=0,d=p.length;g<d;g++){let C=p[g];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let g=0,d=_.length;g<d;g++){let C=_[g],w=C[0]+f,M=C[1]+f,G=C[2]+f;i.push(w,M,G),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function u_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Qi=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new j,m=new j,p=[],x=[],_=[],g=[];for(let d=0;d<=i;d++){let C=[],w=d/i,M=0;d===0&&o===0?M=.5/e:d===i&&c===Math.PI&&(M=-.5/e);for(let G=0;G<=e;G++){let I=G/e;f.x=-t*Math.cos(s+I*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+I*r)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),m.copy(f).normalize(),_.push(m.x,m.y,m.z),g.push(I+M,1-w),C.push(l++)}u.push(C)}for(let d=0;d<i;d++)for(let C=0;C<e;C++){let w=u[d][C+1],M=u[d][C],G=u[d+1][C],I=u[d+1][C+1];(d!==0||o>0)&&p.push(w,M,I),(d!==i-1||c<Math.PI)&&p.push(M,G,I)}this.setIndex(p),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oc=class n extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new j,f=new j,m=new j;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let _=x/s*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(f,u).normalize(),c.push(m.x,m.y,m.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let _=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,C=(s+1)*p+x;o.push(_,g,C),o.push(g,d,C)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wr=class extends Vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ql=class extends Vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},th=class extends Vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function f_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eh=class extends Er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uf,endingEnd:Uf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nf:r=t,a=2*e-i;break;case Ff:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nf:o=t,c=2*i-e;break;case Ff:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),_=x*x,g=_*x,d=-m*g+2*m*_-m*x,C=(1+m)*g+(-1.5-2*m)*_+(-.5+m)*x+1,w=(-1-p)*g+(1.5+p)*_+.5*x,M=p*g-p*_;for(let G=0;G!==a;++G)r[G]=d*o[u+G]+C*o[l+G]+w*o[c+G]+M*o[f+G];return r}},nh=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*f+o[c+m]*u;return r}},ih=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zl(e,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zl(t.times,Array),values:zl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&f_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,m=f-i,p=f+i;for(let x=0;x!==i;++x){let _=e[f+x];if(_!==e[m+x]||_!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,m=o*i;for(let p=0;p!==i;++p)e[m+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ol;var Xs=class extends yi{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Fa;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};sh.prototype.ValueTypeName="color";var rh=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};rh.prototype.ValueTypeName="number";var oh=class extends Er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)gs.slerpFlat(r,0,o,l-a,o,l,c);return r}},ac=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}};ac.prototype.ValueTypeName="quaternion";ac.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends yi{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Fa;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};ah.prototype.ValueTypeName="vector";var Hf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ch=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=l.length;f<m;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},W0=new ch,Io=class{constructor(t){this.manager=t!==void 0?t:W0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var lh=class extends Io{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Hf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=So("img");function c(){u(),Hf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Tr=class extends Io{constructor(t){super(t)}load(t,e,i,s){let r=new Gn,o=new lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ar=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cc=class extends Ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zf=new Xe,qm=new j,Ym=new j,hh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qm.setFromMatrixPosition(t.matrixWorld),e.position.copy(qm),Ym.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ym),e.updateMatrixWorld(),zf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zm=new Xe,Ia=new j,Df=new j,Wf=class extends hh{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new Oe(2,1,1,1),new Oe(0,1,1,1),new Oe(3,1,1,1),new Oe(1,1,1,1),new Oe(3,0,1,1),new Oe(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ia.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ia),Df.copy(i.position),Df.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Df),i.updateMatrixWorld(),s.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Zm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zm)}},lc=class extends Ar{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hc=class extends Wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xf=class extends hh{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},uc=class extends Ar{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var uh=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var pd="\\[\\]\\.:\\/",d_=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",p_="[^"+pd.replace("\\.","")+"]",m_=/((?:WC+[\/:])*)/.source.replace("WC",md),g_=/(WCOD+)?/.source.replace("WCOD",p_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),__=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),v_=new RegExp("^"+m_+g_+x_+__+"$"),y_=["material","materials","bones","map"],qf=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d_,"")}static parseTrackName(t){let e=v_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);y_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=qf;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qb=new Float32Array(1);function gd(n,t,e,i){let s=M_(i);switch(e){case nd:return n*t;case Ah:return n*t/s.components*s.byteLength;case Ch:return n*t/s.components*s.byteLength;case sd:return n*t*2/s.components*s.byteLength;case Rh:return n*t*2/s.components*s.byteLength;case id:return n*t*3/s.components*s.byteLength;case Ii:return n*t*4/s.components*s.byteLength;case Ph:return n*t*4/s.components*s.byteLength;case pc:case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lh:case Dh:return Math.max(n,16)*Math.max(t,8)/4;case Ih:case zh:return Math.max(n,8)*Math.max(t,8)/2;case Uh:case Nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $h:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case jh:case Qh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rd:case tu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eu:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M_(n){switch(n){case Hi:case Qf:return{byteLength:1,components:1};case zo:case td:case Do:return{byteLength:2,components:1};case Eh:case Th:return{byteLength:2,components:4};case Js:case wh:case Wi:return{byteLength:4,components:1};case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function p1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function b_(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let m=0;for(let p=1;p<f.length;p++){let x=f[m],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,f[m]=_)}f.length=m+1;for(let p=0,x=f.length;p<x;p++){let _=f[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var S_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w_=`#ifdef USE_ALPHAHASH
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
#endif`,E_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R_=`#ifdef USE_AOMAP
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
#endif`,P_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I_=`#ifdef USE_BATCHING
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
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q_=`#define PI 3.141592653589793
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
} // validated`,Y_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z_=`vec3 transformedNormal = objectNormal;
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
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",t2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,o2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h2=`#ifdef USE_GRADIENTMAP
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
}`,u2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p2=`uniform bool receiveShadow;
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
#endif`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y2=`PhysicalMaterial material;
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
#endif`,M2=`struct PhysicalMaterial {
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
}`,b2=`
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
#endif`,S2=`#if defined( RE_IndirectDiffuse )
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L2=`#if defined( USE_POINTS_UV )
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
#endif`,z2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O2=`#ifdef USE_MORPHTARGETS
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
#endif`,B2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X2=`#ifdef USE_NORMALMAP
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
#endif`,q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Hv=`#define NORMAL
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ey=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:S_,alphahash_pars_fragment:w_,alphamap_fragment:E_,alphamap_pars_fragment:T_,alphatest_fragment:A_,alphatest_pars_fragment:C_,aomap_fragment:R_,aomap_pars_fragment:P_,batching_pars_vertex:I_,batching_vertex:L_,begin_vertex:z_,beginnormal_vertex:D_,bsdfs:U_,iridescence_fragment:N_,bumpmap_pars_fragment:F_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:G_,color_fragment:V_,color_pars_fragment:H_,color_pars_vertex:W_,color_vertex:X_,common:q_,cube_uv_reflection_fragment:Y_,defaultnormal_vertex:Z_,displacementmap_pars_vertex:J_,displacementmap_vertex:$_,emissivemap_fragment:K_,emissivemap_pars_fragment:j_,colorspace_fragment:Q_,colorspace_pars_fragment:t2,envmap_fragment:e2,envmap_common_pars_fragment:n2,envmap_pars_fragment:i2,envmap_pars_vertex:s2,envmap_physical_pars_fragment:m2,envmap_vertex:r2,fog_vertex:o2,fog_pars_vertex:a2,fog_fragment:c2,fog_pars_fragment:l2,gradientmap_pars_fragment:h2,lightmap_pars_fragment:u2,lights_lambert_fragment:f2,lights_lambert_pars_fragment:d2,lights_pars_begin:p2,lights_toon_fragment:g2,lights_toon_pars_fragment:x2,lights_phong_fragment:_2,lights_phong_pars_fragment:v2,lights_physical_fragment:y2,lights_physical_pars_fragment:M2,lights_fragment_begin:b2,lights_fragment_maps:S2,lights_fragment_end:w2,logdepthbuf_fragment:E2,logdepthbuf_pars_fragment:T2,logdepthbuf_pars_vertex:A2,logdepthbuf_vertex:C2,map_fragment:R2,map_pars_fragment:P2,map_particle_fragment:I2,map_particle_pars_fragment:L2,metalnessmap_fragment:z2,metalnessmap_pars_fragment:D2,morphinstance_vertex:U2,morphcolor_vertex:N2,morphnormal_vertex:F2,morphtarget_pars_vertex:O2,morphtarget_vertex:B2,normal_fragment_begin:k2,normal_fragment_maps:G2,normal_pars_fragment:V2,normal_pars_vertex:H2,normal_vertex:W2,normalmap_pars_fragment:X2,clearcoat_normal_fragment_begin:q2,clearcoat_normal_fragment_maps:Y2,clearcoat_pars_fragment:Z2,iridescence_pars_fragment:J2,opaque_fragment:$2,packing:K2,premultiplied_alpha_fragment:j2,project_vertex:Q2,dithering_fragment:tv,dithering_pars_fragment:ev,roughnessmap_fragment:nv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:sv,shadowmap_pars_vertex:rv,shadowmap_vertex:ov,shadowmask_pars_fragment:av,skinbase_vertex:cv,skinning_pars_vertex:lv,skinning_vertex:hv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:dv,tonemapping_fragment:pv,tonemapping_pars_fragment:mv,transmission_fragment:gv,transmission_pars_fragment:xv,uv_pars_fragment:_v,uv_pars_vertex:vv,uv_vertex:yv,worldpos_vertex:Mv,background_vert:bv,background_frag:Sv,backgroundCube_vert:wv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:Av,depth_vert:Cv,depth_frag:Rv,distanceRGBA_vert:Pv,distanceRGBA_frag:Iv,equirect_vert:Lv,equirect_frag:zv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:kv,meshmatcap_frag:Gv,meshnormal_vert:Vv,meshnormal_frag:Hv,meshphong_vert:Wv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:Zv,meshtoon_frag:Jv,points_vert:$v,points_frag:Kv,shadow_vert:jv,shadow_frag:Qv,sprite_vert:ty,sprite_frag:ey},Xt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},ns={basic:{uniforms:Vn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Vn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Vn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Vn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Vn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Vn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Vn([Xt.points,Xt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Vn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Vn([Xt.common,Xt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Vn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Vn([Xt.sprite,Xt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Vn([Xt.common,Xt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Vn([Xt.lights,Xt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ns.physical={uniforms:Vn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var iu={r:0,b:0,g:0},Lr=new Gi,ny=new Xe;function iy(n,t,e,i,s,r,o){let a=new ue(0),c=r===!0?0:1,l,u,f=null,m=0,p=null;function x(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function _(w){let M=!1,G=x(w);G===null?d(a,c):G&&G.isColor&&(d(G,1),M=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,M){let G=x(M);G&&(G.isCubeTexture||G.mapping===fc)?(u===void 0&&(u=new Te(new Hs(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ir(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Lr.copy(M.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Lr)),u.material.toneMapped=De.getTransfer(G.colorSpace)!==ke,(f!==G||m!==G.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=G,m=G.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(l===void 0&&(l=new Te(new Zn(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ir(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=G,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=De.getTransfer(G.colorSpace)!==ke,G.matrixAutoUpdate===!0&&G.updateMatrix(),l.material.uniforms.uvTransform.value.copy(G.matrix),(f!==G||m!==G.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=G,m=G.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function d(w,M){w.getRGB(iu,fd(n)),i.buffers.color.setClear(iu.r,iu.g,iu.b,M,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,d(a,c)},render:_,addToRenderList:g,dispose:C}}function sy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(A,O,X,B,Y){let $=!1,K=f(B,X,O);r!==K&&(r=K,l(r.object)),$=p(A,B,X,Y),$&&x(A,B,X,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(A,O,X,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function f(A,O,X){let B=X.wireframe===!0,Y=i[A.id];Y===void 0&&(Y={},i[A.id]=Y);let $=Y[O.id];$===void 0&&($={},Y[O.id]=$);let K=$[B];return K===void 0&&(K=m(c()),$[B]=K),K}function m(A){let O=[],X=[],B=[];for(let Y=0;Y<e;Y++)O[Y]=0,X[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:B,object:A,attributes:{},index:null}}function p(A,O,X,B){let Y=r.attributes,$=O.attributes,K=0,lt=X.getAttributes();for(let tt in lt)if(lt[tt].location>=0){let _t=Y[tt],Et=$[tt];if(Et===void 0&&(tt==="instanceMatrix"&&A.instanceMatrix&&(Et=A.instanceMatrix),tt==="instanceColor"&&A.instanceColor&&(Et=A.instanceColor)),_t===void 0||_t.attribute!==Et||Et&&_t.data!==Et.data)return!0;K++}return r.attributesNum!==K||r.index!==B}function x(A,O,X,B){let Y={},$=O.attributes,K=0,lt=X.getAttributes();for(let tt in lt)if(lt[tt].location>=0){let _t=$[tt];_t===void 0&&(tt==="instanceMatrix"&&A.instanceMatrix&&(_t=A.instanceMatrix),tt==="instanceColor"&&A.instanceColor&&(_t=A.instanceColor));let Et={};Et.attribute=_t,_t&&_t.data&&(Et.data=_t.data),Y[tt]=Et,K++}r.attributes=Y,r.attributesNum=K,r.index=B}function _(){let A=r.newAttributes;for(let O=0,X=A.length;O<X;O++)A[O]=0}function g(A){d(A,0)}function d(A,O){let X=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;X[A]=1,B[A]===0&&(n.enableVertexAttribArray(A),B[A]=1),Y[A]!==O&&(n.vertexAttribDivisor(A,O),Y[A]=O)}function C(){let A=r.newAttributes,O=r.enabledAttributes;for(let X=0,B=O.length;X<B;X++)O[X]!==A[X]&&(n.disableVertexAttribArray(X),O[X]=0)}function w(A,O,X,B,Y,$,K){K===!0?n.vertexAttribIPointer(A,O,X,Y,$):n.vertexAttribPointer(A,O,X,B,Y,$)}function M(A,O,X,B){_();let Y=B.attributes,$=X.getAttributes(),K=O.defaultAttributeValues;for(let lt in $){let tt=$[lt];if(tt.location>=0){let ht=Y[lt];if(ht===void 0&&(lt==="instanceMatrix"&&A.instanceMatrix&&(ht=A.instanceMatrix),lt==="instanceColor"&&A.instanceColor&&(ht=A.instanceColor)),ht!==void 0){let _t=ht.normalized,Et=ht.itemSize,wt=t.get(ht);if(wt===void 0)continue;let Bt=wt.buffer,ut=wt.type,mt=wt.bytesPerElement,Ut=ut===n.INT||ut===n.UNSIGNED_INT||ht.gpuType===wh;if(ht.isInterleavedBufferAttribute){let ct=ht.data,kt=ct.stride,qt=ht.offset;if(ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<tt.locationSize;Ft++)d(tt.location+Ft,ct.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ft=0;Ft<tt.locationSize;Ft++)g(tt.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let Ft=0;Ft<tt.locationSize;Ft++)w(tt.location+Ft,Et/tt.locationSize,ut,_t,kt*mt,(qt+Et/tt.locationSize*Ft)*mt,Ut)}else{if(ht.isInstancedBufferAttribute){for(let ct=0;ct<tt.locationSize;ct++)d(tt.location+ct,ht.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ct=0;ct<tt.locationSize;ct++)g(tt.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let ct=0;ct<tt.locationSize;ct++)w(tt.location+ct,Et/tt.locationSize,ut,_t,Et*mt,Et/tt.locationSize*ct*mt,Ut)}}else if(K!==void 0){let _t=K[lt];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(tt.location,_t);break;case 3:n.vertexAttrib3fv(tt.location,_t);break;case 4:n.vertexAttrib4fv(tt.location,_t);break;default:n.vertexAttrib1fv(tt.location,_t)}}}}C()}function G(){D();for(let A in i){let O=i[A];for(let X in O){let B=O[X];for(let Y in B)u(B[Y].object),delete B[Y];delete O[X]}delete i[A]}}function I(A){if(i[A.id]===void 0)return;let O=i[A.id];for(let X in O){let B=O[X];for(let Y in B)u(B[Y].object),delete B[Y];delete O[X]}delete i[A.id]}function F(A){for(let O in i){let X=i[O];if(X[A.id]===void 0)continue;let B=X[A.id];for(let Y in B)u(B[Y].object),delete B[Y];delete X[A.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:G,releaseStatesOfGeometry:I,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:g,disableUnusedAttributes:C}}function ry(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,i,1)}function c(l,u,f,m){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],m[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_]*m[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function oy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==Ii&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let D=F===Do&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Hi&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Wi&&!D)}function c(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=x>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:C,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:G,maxSamples:I}}function ay(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ji,a=new we,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let p=f.length!==0||m||i!==0||s;return s=m,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,p){let x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):l();else{let C=r?0:i,w=C*4,M=d.clippingState||null;c.value=M,M=u(x,m,w,p);for(let G=0;G!==w;++G)M[G]=e[G];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,m,p,x){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,x!==!0||g===null){let d=p+_*4,C=m.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<d)&&(g=new Float32Array(d));for(let w=0,M=p;w!==_;++w,M+=4)o.copy(f[w]).applyMatrix4(C,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function cy(n){let t=new WeakMap;function e(o,a){return a===Zs?o.mapping=Cr:a===bh&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zs||a===bh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Oo=4,X0=[.125,.215,.35,.446,.526,.582],Ur=20,xd=new hc,q0=new ue,_d=null,vd=0,yd=0,Md=!1,Dr=(1+Math.sqrt(5))/2,Fo=1/Dr,Y0=[new j(-Dr,Fo,0),new j(Dr,Fo,0),new j(-Fo,0,Dr),new j(Fo,0,Dr),new j(0,Dr,-Fo),new j(0,Dr,Fo),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],ly=new j,ou=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ly}=r;_d=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_d,vd,yd),this._renderer.xr.enabled=Md,t.scissorTest=!1,su(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_d=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Do,format:Ii,colorSpace:yr,depthBuffer:!1},s=Z0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,xd)}_sceneToCubeUV(t,e,i,s,r){let c=new In(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(q0),f.toneMapping=_s,f.autoClear=!1;let x=new Yn({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),_=new Te(new Hs,x),g=!1,d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,g=!0):(x.color.copy(q0),g=!0);for(let C=0;C<6;C++){let w=C%3;w===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[C],r.y,r.z)):w===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[C]));let M=this._cubeSize;su(s,w*M,C>2?M:0,M,M),f.setRenderTarget(s),g&&f.render(_,c),f.render(t,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=p,f.autoClear=m,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cr||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;su(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,xd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Y0[(s-r-1)%Y0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Te(this._lodPlanes[s],l),m=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ur-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):Ur;g>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ur}`);let d=[],C=0;for(let F=0;F<Ur;++F){let D=F/_,T=Math.exp(-D*D/2);d.push(T),F===0?C+=T:F<g&&(C+=2*T)}for(let F=0;F<d.length;F++)d[F]=d[F]/C;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:w}=this;m.dTheta.value=x,m.mipInt.value=w-i;let M=this._sizeLods[s],G=3*M*(s>w-Oo?s-w+Oo:0),I=4*(this._cubeSize-M);su(e,G,I,3*M,2*M),c.setRenderTarget(e),c.render(f,xd)}};function hy(n){let t=[],e=[],i=[],s=n,r=n-Oo+1+X0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Oo?c=X0[o-n+Oo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,m=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,_=3,g=2,d=1,C=new Float32Array(_*x*p),w=new Float32Array(g*x*p),M=new Float32Array(d*x*p);for(let I=0;I<p;I++){let F=I%3*2/3-1,D=I>2?0:-1,T=[F,D,0,F+2/3,D,0,F+2/3,D+1,0,F,D,0,F+2/3,D+1,0,F,D+1,0];C.set(T,_*x*I),w.set(m,g*x*I);let A=[I,I,I,I,I,I];M.set(A,d*x*I)}let G=new Ge;G.setAttribute("position",new oi(C,_)),G.setAttribute("uv",new oi(w,g)),G.setAttribute("faceIndex",new oi(M,d)),t.push(G),s>Oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Z0(n,t,e){let i=new Ki(n,t,e);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function su(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function uy(n,t,e){let i=new Float32Array(Ur),s=new j(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Id(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function J0(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function $0(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function fy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zs||c===bh,u=c===Cr||c===Rr;if(l||u){let f=t.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new ou(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new ou(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function dy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function py(n,t,e,i){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(f){let m=f.attributes;for(let p in m)t.update(m[p],n.ARRAY_BUFFER)}function l(f){let m=[],p=f.index,x=f.attributes.position,_=0;if(p!==null){let C=p.array;_=p.version;for(let w=0,M=C.length;w<M;w+=3){let G=C[w+0],I=C[w+1],F=C[w+2];m.push(G,I,I,F,F,G)}}else if(x!==void 0){let C=x.array;_=x.version;for(let w=0,M=C.length/3-1;w<M;w+=3){let G=w+0,I=w+1,F=w+2;m.push(G,I,I,F,F,G)}}else return;let g=new(ud(m)?Ha:Va)(m,1);g.version=_;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function u(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function my(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,p){n.drawElements(i,p,r,m*o),e.update(p,i,1)}function l(m,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,m*o,x),e.update(p,i,x))}function u(m,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,x);let g=0;for(let d=0;d<x;d++)g+=p[d];e.update(g,i,1)}function f(m,p,x,_){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m.length;d++)l(m[d]/o,p[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,m,0,_,0,x);let d=0;for(let C=0;C<x;C++)d+=p[C]*_[C];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function gy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xy(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==f){let T=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",T)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,G=1;M>t.maxTextureSize&&(G=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let I=new Float32Array(M*G*4*f),F=new ka(I,M,G,f);F.type=Wi,F.needsUpdate=!0;let D=w*4;for(let A=0;A<f;A++){let O=g[A],X=d[A],B=C[A],Y=M*G*4*A;for(let $=0;$<O.count;$++){let K=$*D;p===!0&&(s.fromBufferAttribute(O,$),I[Y+K+0]=s.x,I[Y+K+1]=s.y,I[Y+K+2]=s.z,I[Y+K+3]=0),x===!0&&(s.fromBufferAttribute(X,$),I[Y+K+4]=s.x,I[Y+K+5]=s.y,I[Y+K+6]=s.z,I[Y+K+7]=0),_===!0&&(s.fromBufferAttribute(B,$),I[Y+K+8]=s.x,I[Y+K+9]=s.y,I[Y+K+10]=s.z,I[Y+K+11]=B.itemSize===4?s.w:1)}}m={count:f,texture:F,size:new jt(M,G)},i.set(a,m),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function _y(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var m1=new Gn,K0=new Ja(1,1),g1=new ka,x1=new Gl,_1=new Xa,j0=[],Q0=[],t1=new Float32Array(16),e1=new Float32Array(9),n1=new Float32Array(4);function ko(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=j0[s];if(r===void 0&&(r=new Float32Array(s),j0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cu(n,t){let e=Q0[t];e===void 0&&(e=new Int32Array(t),Q0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function Sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;n1.set(i),n.uniformMatrix2fv(this.addr,!1,n1),bn(e,i)}}function wy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;e1.set(i),n.uniformMatrix3fv(this.addr,!1,e1),bn(e,i)}}function Ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;t1.set(i),n.uniformMatrix4fv(this.addr,!1,t1),bn(e,i)}}function Ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function Py(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function Dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(K0.compareFunction=ad,r=K0):r=m1,e.setTexture2D(t||r,s)}function Uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||x1,s)}function Ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_1,s)}function Fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||g1,s)}function Oy(n){switch(n){case 5126:return vy;case 35664:return yy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Cy;case 35669:case 35673:return Ry;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(n,t){n.uniform1fv(this.addr,t)}function ky(n,t){let e=ko(t,this.size,2);n.uniform2fv(this.addr,e)}function Gy(n,t){let e=ko(t,this.size,3);n.uniform3fv(this.addr,e)}function Vy(n,t){let e=ko(t,this.size,4);n.uniform4fv(this.addr,e)}function Hy(n,t){let e=ko(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wy(n,t){let e=ko(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xy(n,t){let e=ko(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qy(n,t){n.uniform1iv(this.addr,t)}function Yy(n,t){n.uniform2iv(this.addr,t)}function Zy(n,t){n.uniform3iv(this.addr,t)}function Jy(n,t){n.uniform4iv(this.addr,t)}function $y(n,t){n.uniform1uiv(this.addr,t)}function Ky(n,t){n.uniform2uiv(this.addr,t)}function jy(n,t){n.uniform3uiv(this.addr,t)}function Qy(n,t){n.uniform4uiv(this.addr,t)}function tM(n,t,e){let i=this.cache,s=t.length,r=cu(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||m1,r[o])}function eM(n,t,e){let i=this.cache,s=t.length,r=cu(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||x1,r[o])}function nM(n,t,e){let i=this.cache,s=t.length,r=cu(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_1,r[o])}function iM(n,t,e){let i=this.cache,s=t.length,r=cu(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||g1,r[o])}function sM(n){switch(n){case 5126:return By;case 35664:return ky;case 35665:return Gy;case 35666:return Vy;case 35674:return Hy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return $y;case 36294:return Ky;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}var Sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sM(e.type)}},Ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},bd=/(\w+)(\])?(\[|\.)?/g;function i1(n,t){n.seq.push(t),n.map[t.id]=t}function rM(n,t,e){let i=n.name,s=i.length;for(bd.lastIndex=0;;){let r=bd.exec(i),o=bd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){i1(e,l===void 0?new Sd(a,n,t):new wd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Ed(a),i1(e,f)),e=f}}}var Bo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);rM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function s1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var oM=37297,aM=0;function cM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var r1=new we;function lM(n){De._getMatrix(r1,De.workingColorSpace,n);let t=`mat3( ${r1.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function o1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cM(n.getShaderSource(t),o)}else return s}function hM(n,t){let e=lM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uM(n,t){let e;switch(t){case x0:e="Linear";break;case _0:e="Reinhard";break;case v0:e="Cineon";break;case Mh:e="ACESFilmic";break;case M0:e="AgX";break;case b0:e="Neutral";break;case y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ru=new j;function fM(){De.getLuminanceCoefficients(ru);let n=ru.x.toFixed(4),t=ru.y.toFixed(4),e=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function pM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vc(n){return n!==""}function a1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function c1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(n){return n.replace(gM,_M)}var xM=new Map;function _M(n,t){let e=Ae[t];if(e===void 0){let i=xM.get(t);if(i!==void 0)e=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Td(e)}var vM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l1(n){return n.replace(vM,yM)}function yM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function h1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function MM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function bM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Rr:t="ENVMAP_TYPE_CUBE";break;case fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function SM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function wM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kf:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function EM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function TM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=MM(e),l=bM(e),u=SM(e),f=wM(e),m=EM(e),p=dM(e),x=pM(r),_=s.createProgram(),g,d,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vc).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vc).join(`
`),d.length>0&&(d+=`
`)):(g=[h1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),d=[h1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?Ae.tonemapping_pars_fragment:"",e.toneMapping!==_s?uM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,hM("linearToOutputTexel",e.outputColorSpace),fM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vc).join(`
`)),o=Td(o),o=a1(o,e),o=c1(o,e),a=Td(a),a=a1(a,e),a=c1(a,e),o=l1(o),a=l1(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=C+g+o,M=C+d+a,G=s1(s,s.VERTEX_SHADER,w),I=s1(s,s.FRAGMENT_SHADER,M);s.attachShader(_,G),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(O){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(G).trim(),Y=s.getShaderInfoLog(I).trim(),$=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,G,I);else{let lt=o1(s,G,"vertex"),tt=o1(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+X+`
`+lt+`
`+tt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(B===""||Y==="")&&(K=!1);K&&(O.diagnostics={runnable:$,programLog:X,vertexShader:{log:B,prefix:g},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(G),s.deleteShader(I),D=new Bo(s,_),T=mM(s,_)}let D;this.getUniforms=function(){return D===void 0&&F(this),D};let T;this.getAttributes=function(){return T===void 0&&F(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,oM)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=aM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=G,this.fragmentShader=I,this}var AM=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cd(t),e.set(t,i)),i}},Cd=class{constructor(t){this.id=AM++,this.code=t,this.usedTimes=0}};function CM(n,t,e,i,s,r,o){let a=new Ga,c=new Ad,l=new Set,u=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,A,O,X,B){let Y=X.fog,$=B.geometry,K=T.isMeshStandardMaterial?X.environment:null,lt=(T.isMeshStandardMaterial?e:t).get(T.envMap||K),tt=lt&&lt.mapping===fc?lt.image.height:null,ht=x[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Et=_t!==void 0?_t.length:0,wt=0;$.morphAttributes.position!==void 0&&(wt=1),$.morphAttributes.normal!==void 0&&(wt=2),$.morphAttributes.color!==void 0&&(wt=3);let Bt,ut,mt,Ut;if(ht){let ze=ns[ht];Bt=ze.vertexShader,ut=ze.fragmentShader}else Bt=T.vertexShader,ut=T.fragmentShader,c.update(T),mt=c.getVertexShaderID(T),Ut=c.getFragmentShaderID(T);let ct=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),qt=B.isInstancedMesh===!0,Ft=B.isBatchedMesh===!0,ge=!!T.map,Ee=!!T.matcap,xe=!!lt,J=!!T.aoMap,Ve=!!T.lightMap,Gt=!!T.bumpMap,be=!!T.normalMap,Jt=!!T.displacementMap,ie=!!T.emissiveMap,Qt=!!T.metalnessMap,ce=!!T.roughnessMap,He=T.anisotropy>0,H=T.clearcoat>0,P=T.dispersion>0,it=T.iridescence>0,St=T.sheen>0,Tt=T.transmission>0,xt=He&&!!T.anisotropyMap,Wt=H&&!!T.clearcoatMap,It=H&&!!T.clearcoatNormalMap,Ot=H&&!!T.clearcoatRoughnessMap,te=it&&!!T.iridescenceMap,At=it&&!!T.iridescenceThicknessMap,Yt=St&&!!T.sheenColorMap,le=St&&!!T.sheenRoughnessMap,se=!!T.specularMap,Nt=!!T.specularColorMap,fe=!!T.specularIntensityMap,Q=Tt&&!!T.transmissionMap,Vt=Tt&&!!T.thicknessMap,Pt=!!T.gradientMap,Kt=!!T.alphaMap,dt=T.alphaTest>0,V=!!T.alphaHash,zt=!!T.extensions,me=_s;T.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(me=n.toneMapping);let re={shaderID:ht,shaderType:T.type,shaderName:T.name,vertexShader:Bt,fragmentShader:ut,defines:T.defines,customVertexShaderID:mt,customFragmentShaderID:Ut,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&B._colorsTexture!==null,instancing:qt,instancingColor:qt&&B.instanceColor!==null,instancingMorph:qt&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:yr,alphaToCoverage:!!T.alphaToCoverage,map:ge,matcap:Ee,envMap:xe,envMapMode:xe&&lt.mapping,envMapCubeUVHeight:tt,aoMap:J,lightMap:Ve,bumpMap:Gt,normalMap:be,displacementMap:m&&Jt,emissiveMap:ie,normalMapObjectSpace:be&&T.normalMapType===T0,normalMapTangentSpace:be&&T.normalMapType===od,metalnessMap:Qt,roughnessMap:ce,anisotropy:He,anisotropyMap:xt,clearcoat:H,clearcoatMap:Wt,clearcoatNormalMap:It,clearcoatRoughnessMap:Ot,dispersion:P,iridescence:it,iridescenceMap:te,iridescenceThicknessMap:At,sheen:St,sheenColorMap:Yt,sheenRoughnessMap:le,specularMap:se,specularColorMap:Nt,specularIntensityMap:fe,transmission:Tt,transmissionMap:Q,thicknessMap:Vt,gradientMap:Pt,opaque:T.transparent===!1&&T.blending===_r&&T.alphaToCoverage===!1,alphaMap:Kt,alphaTest:dt,alphaHash:V,combine:T.combine,mapUv:ge&&_(T.map.channel),aoMapUv:J&&_(T.aoMap.channel),lightMapUv:Ve&&_(T.lightMap.channel),bumpMapUv:Gt&&_(T.bumpMap.channel),normalMapUv:be&&_(T.normalMap.channel),displacementMapUv:Jt&&_(T.displacementMap.channel),emissiveMapUv:ie&&_(T.emissiveMap.channel),metalnessMapUv:Qt&&_(T.metalnessMap.channel),roughnessMapUv:ce&&_(T.roughnessMap.channel),anisotropyMapUv:xt&&_(T.anisotropyMap.channel),clearcoatMapUv:Wt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:It&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:le&&_(T.sheenRoughnessMap.channel),specularMapUv:se&&_(T.specularMap.channel),specularColorMapUv:Nt&&_(T.specularColorMap.channel),specularIntensityMapUv:fe&&_(T.specularIntensityMap.channel),transmissionMapUv:Q&&_(T.transmissionMap.channel),thicknessMapUv:Vt&&_(T.thicknessMap.channel),alphaMapUv:Kt&&_(T.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(be||He),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(ge||Kt),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:kt,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:wt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:ge&&T.map.isVideoTexture===!0&&De.getTransfer(T.map.colorSpace)===ke,decodeVideoTextureEmissive:ie&&T.emissiveMap.isVideoTexture===!0&&De.getTransfer(T.emissiveMap.colorSpace)===ke,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===nn,flipSided:T.side===Jn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:zt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&T.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function d(T){let A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(let O in T.defines)A.push(O),A.push(T.defines[O]);return T.isRawShaderMaterial===!1&&(C(A,T),w(A,T),A.push(n.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function C(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function w(T,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let A=x[T.type],O;if(A){let X=ns[A];O=B0.clone(X.uniforms)}else O=T.uniforms;return O}function G(T,A){let O;for(let X=0,B=u.length;X<B;X++){let Y=u[X];if(Y.cacheKey===A){O=Y,++O.usedTimes;break}}return O===void 0&&(O=new TM(n,A,T,r),u.push(O)),O}function I(T){if(--T.usedTimes===0){let A=u.indexOf(T);u[A]=u[u.length-1],u.pop(),T.destroy()}}function F(T){c.remove(T)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:G,releaseProgram:I,releaseShaderCache:F,programs:u,dispose:D}}function RM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function PM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function u1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function f1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,m,p,x,_,g){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:m,material:p,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},n[t]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=_,d.group=g),t++,d}function a(f,m,p,x,_,g){let d=o(f,m,p,x,_,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,m,p,x,_,g){let d=o(f,m,p,x,_,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,m){e.length>1&&e.sort(f||PM),i.length>1&&i.sort(m||u1),s.length>1&&s.sort(m||u1)}function u(){for(let f=t,m=n.length;f<m;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function IM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new f1,n.set(i,[o])):s>=r.length?(o=new f1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function LM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new ue};break;case"SpotLight":e={position:new j,direction:new j,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function zM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var DM=0;function UM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function NM(n){let t=new LM,e=zM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new j);let s=new j,r=new Xe,o=new Xe;function a(l){let u=0,f=0,m=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,x=0,_=0,g=0,d=0,C=0,w=0,M=0,G=0,I=0,F=0;l.sort(UM);for(let T=0,A=l.length;T<A;T++){let O=l[T],X=O.color,B=O.intensity,Y=O.distance,$=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=X.r*B,f+=X.g*B,m+=X.b*B;else if(O.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(O.sh.coefficients[K],B);F++}else if(O.isDirectionalLight){let K=t.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let lt=O.shadow,tt=e.get(O);tt.shadowIntensity=lt.intensity,tt.shadowBias=lt.bias,tt.shadowNormalBias=lt.normalBias,tt.shadowRadius=lt.radius,tt.shadowMapSize=lt.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=O.shadow.matrix,C++}i.directional[p]=K,p++}else if(O.isSpotLight){let K=t.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(X).multiplyScalar(B),K.distance=Y,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,i.spot[_]=K;let lt=O.shadow;if(O.map&&(i.spotLightMap[G]=O.map,G++,lt.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[_]=lt.matrix,O.castShadow){let tt=e.get(O);tt.shadowIntensity=lt.intensity,tt.shadowBias=lt.bias,tt.shadowNormalBias=lt.normalBias,tt.shadowRadius=lt.radius,tt.shadowMapSize=lt.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=$,M++}_++}else if(O.isRectAreaLight){let K=t.get(O);K.color.copy(X).multiplyScalar(B),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=K,g++}else if(O.isPointLight){let K=t.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){let lt=O.shadow,tt=e.get(O);tt.shadowIntensity=lt.intensity,tt.shadowBias=lt.bias,tt.shadowNormalBias=lt.normalBias,tt.shadowRadius=lt.radius,tt.shadowMapSize=lt.mapSize,tt.shadowCameraNear=lt.camera.near,tt.shadowCameraFar=lt.camera.far,i.pointShadow[x]=tt,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=O.shadow.matrix,w++}i.point[x]=K,x++}else if(O.isHemisphereLight){let K=t.get(O);K.skyColor.copy(O.color).multiplyScalar(B),K.groundColor.copy(O.groundColor).multiplyScalar(B),i.hemi[d]=K,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=m;let D=i.hash;(D.directionalLength!==p||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==d||D.numDirectionalShadows!==C||D.numPointShadows!==w||D.numSpotShadows!==M||D.numSpotMaps!==G||D.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+G-I,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=F,D.directionalLength=p,D.pointLength=x,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=d,D.numDirectionalShadows=C,D.numPointShadows=w,D.numSpotShadows=M,D.numSpotMaps=G,D.numLightProbes=F,i.version=DM++)}function c(l,u){let f=0,m=0,p=0,x=0,_=0,g=u.matrixWorldInverse;for(let d=0,C=l.length;d<C;d++){let w=l[d];if(w.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(w.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let M=i.point[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let M=i.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function d1(n){let t=new NM(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function FM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new d1(n),t.set(s,[a])):r>=o.length?(a=new d1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`;function kM(n,t,e){let i=new Ao,s=new jt,r=new jt,o=new Oe,a=new Ql({depthPacking:E0}),c=new th,l={},u=e.maxTextureSize,f={[ps]:Jn,[Jn]:ps,[nn]:nn},m=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:OM,fragmentShader:BM}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ge;x.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(x,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let d=this.type;this.render=function(I,F,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let T=n.getRenderTarget(),A=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),X=n.state;X.setBlending(xs),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=d!==ts&&this.type===ts,Y=d===ts&&this.type!==ts;for(let $=0,K=I.length;$<K;$++){let lt=I[$],tt=lt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ht=tt.getFrameExtents();if(s.multiply(ht),r.copy(tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ht.x),s.x=r.x*ht.x,tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ht.y),s.y=r.y*ht.y,tt.mapSize.y=r.y)),tt.map===null||B===!0||Y===!0){let Et=this.type!==ts?{minFilter:ci,magFilter:ci}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Ki(s.x,s.y,Et),tt.map.texture.name=lt.name+".shadowMap",tt.camera.updateProjectionMatrix()}n.setRenderTarget(tt.map),n.clear();let _t=tt.getViewportCount();for(let Et=0;Et<_t;Et++){let wt=tt.getViewport(Et);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),X.viewport(o),tt.updateMatrices(lt,Et),i=tt.getFrustum(),M(F,D,tt.camera,lt,this.type)}tt.isPointLightShadow!==!0&&this.type===ts&&C(tt,D),tt.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(T,A,O)};function C(I,F){let D=t.update(_);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ki(s.x,s.y)),m.uniforms.shadow_pass.value=I.map.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(F,null,D,m,_,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(F,null,D,p,_,null)}function w(I,F,D,T){let A=null,O=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)A=O;else if(A=D.isPointLight===!0?c:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let X=A.uuid,B=F.uuid,Y=l[X];Y===void 0&&(Y={},l[X]=Y);let $=Y[B];$===void 0&&($=A.clone(),Y[B]=$,F.addEventListener("dispose",G)),A=$}if(A.visible=F.visible,A.wireframe=F.wireframe,T===ts?A.side=F.shadowSide!==null?F.shadowSide:F.side:A.side=F.shadowSide!==null?F.shadowSide:f[F.side],A.alphaMap=F.alphaMap,A.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,A.map=F.map,A.clipShadows=F.clipShadows,A.clippingPlanes=F.clippingPlanes,A.clipIntersection=F.clipIntersection,A.displacementMap=F.displacementMap,A.displacementScale=F.displacementScale,A.displacementBias=F.displacementBias,A.wireframeLinewidth=F.wireframeLinewidth,A.linewidth=F.linewidth,D.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let X=n.properties.get(A);X.light=D}return A}function M(I,F,D,T,A){if(I.visible===!1)return;if(I.layers.test(F.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===ts)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);let B=t.update(I),Y=I.material;if(Array.isArray(Y)){let $=B.groups;for(let K=0,lt=$.length;K<lt;K++){let tt=$[K],ht=Y[tt.materialIndex];if(ht&&ht.visible){let _t=w(I,ht,T,A);I.onBeforeShadow(n,I,F,D,B,_t,tt),n.renderBufferDirect(D,null,B,_t,I,tt),I.onAfterShadow(n,I,F,D,B,_t,tt)}}}else if(Y.visible){let $=w(I,Y,T,A);I.onBeforeShadow(n,I,F,D,B,$,null),n.renderBufferDirect(D,null,B,$,I,null),I.onAfterShadow(n,I,F,D,B,$,null)}}let X=I.children;for(let B=0,Y=X.length;B<Y;B++)M(X[B],F,D,T,A)}function G(I){I.target.removeEventListener("dispose",G);for(let D in l){let T=l[D],A=I.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}var GM={[ph]:mh,[gh]:vh,[xh]:yh,[vr]:_h,[mh]:ph,[vh]:gh,[yh]:xh,[_h]:vr};function VM(n,t){function e(){let Q=!1,Vt=new Oe,Pt=null,Kt=new Oe(0,0,0,0);return{setMask:function(dt){Pt!==dt&&!Q&&(n.colorMask(dt,dt,dt,dt),Pt=dt)},setLocked:function(dt){Q=dt},setClear:function(dt,V,zt,me,re){re===!0&&(dt*=me,V*=me,zt*=me),Vt.set(dt,V,zt,me),Kt.equals(Vt)===!1&&(n.clearColor(dt,V,zt,me),Kt.copy(Vt))},reset:function(){Q=!1,Pt=null,Kt.set(-1,0,0,0)}}}function i(){let Q=!1,Vt=!1,Pt=null,Kt=null,dt=null;return{setReversed:function(V){if(Vt!==V){let zt=t.get("EXT_clip_control");V?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Vt=V;let me=dt;dt=null,this.setClear(me)}},getReversed:function(){return Vt},setTest:function(V){V?ct(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(V){Pt!==V&&!Q&&(n.depthMask(V),Pt=V)},setFunc:function(V){if(Vt&&(V=GM[V]),Kt!==V){switch(V){case ph:n.depthFunc(n.NEVER);break;case mh:n.depthFunc(n.ALWAYS);break;case gh:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case xh:n.depthFunc(n.EQUAL);break;case _h:n.depthFunc(n.GEQUAL);break;case vh:n.depthFunc(n.GREATER);break;case yh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Kt=V}},setLocked:function(V){Q=V},setClear:function(V){dt!==V&&(Vt&&(V=1-V),n.clearDepth(V),dt=V)},reset:function(){Q=!1,Pt=null,Kt=null,dt=null,Vt=!1}}}function s(){let Q=!1,Vt=null,Pt=null,Kt=null,dt=null,V=null,zt=null,me=null,re=null;return{setTest:function(ze){Q||(ze?ct(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(ze){Vt!==ze&&!Q&&(n.stencilMask(ze),Vt=ze)},setFunc:function(ze,an,Je){(Pt!==ze||Kt!==an||dt!==Je)&&(n.stencilFunc(ze,an,Je),Pt=ze,Kt=an,dt=Je)},setOp:function(ze,an,Je){(V!==ze||zt!==an||me!==Je)&&(n.stencilOp(ze,an,Je),V=ze,zt=an,me=Je)},setLocked:function(ze){Q=ze},setClear:function(ze){re!==ze&&(n.clearStencil(ze),re=ze)},reset:function(){Q=!1,Vt=null,Pt=null,Kt=null,dt=null,V=null,zt=null,me=null,re=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},m=new WeakMap,p=[],x=null,_=!1,g=null,d=null,C=null,w=null,M=null,G=null,I=null,F=new ue(0,0,0),D=0,T=!1,A=null,O=null,X=null,B=null,Y=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,lt=0,tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=lt>=1):tt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=lt>=2);let ht=null,_t={},Et=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Bt=new Oe().fromArray(Et),ut=new Oe().fromArray(wt);function mt(Q,Vt,Pt,Kt){let dt=new Uint8Array(4),V=n.createTexture();n.bindTexture(Q,V),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Pt;zt++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Vt,0,n.RGBA,1,1,Kt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(Vt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return V}let Ut={};Ut[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(vr),Gt(!1),be(Yf),ct(n.CULL_FACE),J(xs);function ct(Q){u[Q]!==!0&&(n.enable(Q),u[Q]=!0)}function kt(Q){u[Q]!==!1&&(n.disable(Q),u[Q]=!1)}function qt(Q,Vt){return f[Q]!==Vt?(n.bindFramebuffer(Q,Vt),f[Q]=Vt,Q===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Vt),Q===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Vt),!0):!1}function Ft(Q,Vt){let Pt=p,Kt=!1;if(Q){Pt=m.get(Vt),Pt===void 0&&(Pt=[],m.set(Vt,Pt));let dt=Q.textures;if(Pt.length!==dt.length||Pt[0]!==n.COLOR_ATTACHMENT0){for(let V=0,zt=dt.length;V<zt;V++)Pt[V]=n.COLOR_ATTACHMENT0+V;Pt.length=dt.length,Kt=!0}}else Pt[0]!==n.BACK&&(Pt[0]=n.BACK,Kt=!0);Kt&&n.drawBuffers(Pt)}function ge(Q){return x!==Q?(n.useProgram(Q),x=Q,!0):!1}let Ee={[ks]:n.FUNC_ADD,[jm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};Ee[t0]=n.MIN,Ee[e0]=n.MAX;let xe={[n0]:n.ZERO,[i0]:n.ONE,[s0]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[h0]:n.SRC_ALPHA_SATURATE,[c0]:n.DST_COLOR,[o0]:n.DST_ALPHA,[r0]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[l0]:n.ONE_MINUS_DST_COLOR,[a0]:n.ONE_MINUS_DST_ALPHA,[u0]:n.CONSTANT_COLOR,[f0]:n.ONE_MINUS_CONSTANT_COLOR,[d0]:n.CONSTANT_ALPHA,[p0]:n.ONE_MINUS_CONSTANT_ALPHA};function J(Q,Vt,Pt,Kt,dt,V,zt,me,re,ze){if(Q===xs){_===!0&&(kt(n.BLEND),_=!1);return}if(_===!1&&(ct(n.BLEND),_=!0),Q!==Km){if(Q!==g||ze!==T){if((d!==ks||M!==ks)&&(n.blendEquation(n.FUNC_ADD),d=ks,M=ks),ze)switch(Q){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.ONE,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $f:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $f:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}C=null,w=null,G=null,I=null,F.set(0,0,0),D=0,g=Q,T=ze}return}dt=dt||Vt,V=V||Pt,zt=zt||Kt,(Vt!==d||dt!==M)&&(n.blendEquationSeparate(Ee[Vt],Ee[dt]),d=Vt,M=dt),(Pt!==C||Kt!==w||V!==G||zt!==I)&&(n.blendFuncSeparate(xe[Pt],xe[Kt],xe[V],xe[zt]),C=Pt,w=Kt,G=V,I=zt),(me.equals(F)===!1||re!==D)&&(n.blendColor(me.r,me.g,me.b,re),F.copy(me),D=re),g=Q,T=!1}function Ve(Q,Vt){Q.side===nn?kt(n.CULL_FACE):ct(n.CULL_FACE);let Pt=Q.side===Jn;Vt&&(Pt=!Pt),Gt(Pt),Q.blending===_r&&Q.transparent===!1?J(xs):J(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Kt=Q.stencilWrite;a.setTest(Kt),Kt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ie(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(Q){A!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),A=Q)}function be(Q){Q!==Jm?(ct(n.CULL_FACE),Q!==O&&(Q===Yf?n.cullFace(n.BACK):Q===$m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),O=Q}function Jt(Q){Q!==X&&(K&&n.lineWidth(Q),X=Q)}function ie(Q,Vt,Pt){Q?(ct(n.POLYGON_OFFSET_FILL),(B!==Vt||Y!==Pt)&&(n.polygonOffset(Vt,Pt),B=Vt,Y=Pt)):kt(n.POLYGON_OFFSET_FILL)}function Qt(Q){Q?ct(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function ce(Q){Q===void 0&&(Q=n.TEXTURE0+$-1),ht!==Q&&(n.activeTexture(Q),ht=Q)}function He(Q,Vt,Pt){Pt===void 0&&(ht===null?Pt=n.TEXTURE0+$-1:Pt=ht);let Kt=_t[Pt];Kt===void 0&&(Kt={type:void 0,texture:void 0},_t[Pt]=Kt),(Kt.type!==Q||Kt.texture!==Vt)&&(ht!==Pt&&(n.activeTexture(Pt),ht=Pt),n.bindTexture(Q,Vt||Ut[Q]),Kt.type=Q,Kt.texture=Vt)}function H(){let Q=_t[ht];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function It(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ot(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function te(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Yt(Q){Bt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),Bt.copy(Q))}function le(Q){ut.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),ut.copy(Q))}function se(Q,Vt){let Pt=l.get(Vt);Pt===void 0&&(Pt=new WeakMap,l.set(Vt,Pt));let Kt=Pt.get(Q);Kt===void 0&&(Kt=n.getUniformBlockIndex(Vt,Q.name),Pt.set(Q,Kt))}function Nt(Q,Vt){let Kt=l.get(Vt).get(Q);c.get(Vt)!==Kt&&(n.uniformBlockBinding(Vt,Kt,Q.__bindingPointIndex),c.set(Vt,Kt))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ht=null,_t={},f={},m=new WeakMap,p=[],x=null,_=!1,g=null,d=null,C=null,w=null,M=null,G=null,I=null,F=new ue(0,0,0),D=0,T=!1,A=null,O=null,X=null,B=null,Y=null,Bt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:kt,bindFramebuffer:qt,drawBuffers:Ft,useProgram:ge,setBlending:J,setMaterial:Ve,setFlipSided:Gt,setCullFace:be,setLineWidth:Jt,setPolygonOffset:ie,setScissorTest:Qt,activeTexture:ce,bindTexture:He,unbindTexture:H,compressedTexImage2D:P,compressedTexImage3D:it,texImage2D:te,texImage3D:At,updateUBOMapping:se,uniformBlockBinding:Nt,texStorage2D:It,texStorage3D:Ot,texSubImage2D:St,texSubImage3D:Tt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Wt,scissor:Yt,viewport:le,reset:fe}}function HM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,u=new WeakMap,f,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(H,P){return p?new OffscreenCanvas(H,P):So("canvas")}function _(H,P,it){let St=1,Tt=He(H);if((Tt.width>it||Tt.height>it)&&(St=it/Math.max(Tt.width,Tt.height)),St<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let xt=Math.floor(St*Tt.width),Wt=Math.floor(St*Tt.height);f===void 0&&(f=x(xt,Wt));let It=P?x(xt,Wt):f;return It.width=xt,It.height=Wt,It.getContext("2d").drawImage(H,0,0,xt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+xt+"x"+Wt+")."),It}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),H;return H}function g(H){return H.generateMipmaps}function d(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(H,P,it,St,Tt=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let xt=P;if(P===n.RED&&(it===n.FLOAT&&(xt=n.R32F),it===n.HALF_FLOAT&&(xt=n.R16F),it===n.UNSIGNED_BYTE&&(xt=n.R8)),P===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(xt=n.R8UI),it===n.UNSIGNED_SHORT&&(xt=n.R16UI),it===n.UNSIGNED_INT&&(xt=n.R32UI),it===n.BYTE&&(xt=n.R8I),it===n.SHORT&&(xt=n.R16I),it===n.INT&&(xt=n.R32I)),P===n.RG&&(it===n.FLOAT&&(xt=n.RG32F),it===n.HALF_FLOAT&&(xt=n.RG16F),it===n.UNSIGNED_BYTE&&(xt=n.RG8)),P===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(xt=n.RG8UI),it===n.UNSIGNED_SHORT&&(xt=n.RG16UI),it===n.UNSIGNED_INT&&(xt=n.RG32UI),it===n.BYTE&&(xt=n.RG8I),it===n.SHORT&&(xt=n.RG16I),it===n.INT&&(xt=n.RG32I)),P===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),it===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),it===n.UNSIGNED_INT&&(xt=n.RGB32UI),it===n.BYTE&&(xt=n.RGB8I),it===n.SHORT&&(xt=n.RGB16I),it===n.INT&&(xt=n.RGB32I)),P===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),it===n.UNSIGNED_INT&&(xt=n.RGBA32UI),it===n.BYTE&&(xt=n.RGBA8I),it===n.SHORT&&(xt=n.RGBA16I),it===n.INT&&(xt=n.RGBA32I)),P===n.RGB&&it===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),P===n.RGBA){let Wt=Tt?Oa:De.getTransfer(St);it===n.FLOAT&&(xt=n.RGBA32F),it===n.HALF_FLOAT&&(xt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(xt=Wt===ke?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function M(H,P){let it;return H?P===null||P===Js||P===Uo?it=n.DEPTH24_STENCIL8:P===Wi?it=n.DEPTH32F_STENCIL8:P===zo&&(it=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Js||P===Uo?it=n.DEPTH_COMPONENT24:P===Wi?it=n.DEPTH_COMPONENT32F:P===zo&&(it=n.DEPTH_COMPONENT16),it}function G(H,P){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==ci&&H.minFilter!==li?Math.log2(Math.max(P.width,P.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?P.mipmaps.length:1}function I(H){let P=H.target;P.removeEventListener("dispose",I),D(P),P.isVideoTexture&&u.delete(P)}function F(H){let P=H.target;P.removeEventListener("dispose",F),A(P)}function D(H){let P=i.get(H);if(P.__webglInit===void 0)return;let it=H.source,St=m.get(it);if(St){let Tt=St[P.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&T(H),Object.keys(St).length===0&&m.delete(it)}i.remove(H)}function T(H){let P=i.get(H);n.deleteTexture(P.__webglTexture);let it=H.source,St=m.get(it);delete St[P.__cacheKey],o.memory.textures--}function A(H){let P=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(P.__webglFramebuffer[St]))for(let Tt=0;Tt<P.__webglFramebuffer[St].length;Tt++)n.deleteFramebuffer(P.__webglFramebuffer[St][Tt]);else n.deleteFramebuffer(P.__webglFramebuffer[St]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[St])}else{if(Array.isArray(P.__webglFramebuffer))for(let St=0;St<P.__webglFramebuffer.length;St++)n.deleteFramebuffer(P.__webglFramebuffer[St]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let St=0;St<P.__webglColorRenderbuffer.length;St++)P.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[St]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let it=H.textures;for(let St=0,Tt=it.length;St<Tt;St++){let xt=i.get(it[St]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(it[St])}i.remove(H)}let O=0;function X(){O=0}function B(){let H=O;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),O+=1,H}function Y(H){let P=[];return P.push(H.wrapS),P.push(H.wrapT),P.push(H.wrapR||0),P.push(H.magFilter),P.push(H.minFilter),P.push(H.anisotropy),P.push(H.internalFormat),P.push(H.format),P.push(H.type),P.push(H.generateMipmaps),P.push(H.premultiplyAlpha),P.push(H.flipY),P.push(H.unpackAlignment),P.push(H.colorSpace),P.join()}function $(H,P){let it=i.get(H);if(H.isVideoTexture&&Qt(H),H.isRenderTargetTexture===!1&&H.version>0&&it.__version!==H.version){let St=H.image;if(St===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(it,H,P);return}}e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+P)}function K(H,P){let it=i.get(H);if(H.version>0&&it.__version!==H.version){Ut(it,H,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+P)}function lt(H,P){let it=i.get(H);if(H.version>0&&it.__version!==H.version){Ut(it,H,P);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+P)}function tt(H,P){let it=i.get(H);if(H.version>0&&it.__version!==H.version){ct(it,H,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+P)}let ht={[ai]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},_t={[ci]:n.NEAREST,[S0]:n.NEAREST_MIPMAP_NEAREST,[dc]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},Et={[A0]:n.NEVER,[z0]:n.ALWAYS,[C0]:n.LESS,[ad]:n.LEQUAL,[R0]:n.EQUAL,[L0]:n.GEQUAL,[P0]:n.GREATER,[I0]:n.NOTEQUAL};function wt(H,P){if(P.type===Wi&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===li||P.magFilter===Sh||P.magFilter===dc||P.magFilter===es||P.minFilter===li||P.minFilter===Sh||P.minFilter===dc||P.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,ht[P.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,ht[P.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,ht[P.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,_t[P.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,_t[P.minFilter]),P.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Et[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ci||P.minFilter!==dc&&P.minFilter!==es||P.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Bt(H,P){let it=!1;H.__webglInit===void 0&&(H.__webglInit=!0,P.addEventListener("dispose",I));let St=P.source,Tt=m.get(St);Tt===void 0&&(Tt={},m.set(St,Tt));let xt=Y(P);if(xt!==H.__cacheKey){Tt[xt]===void 0&&(Tt[xt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),Tt[xt].usedTimes++;let Wt=Tt[H.__cacheKey];Wt!==void 0&&(Tt[H.__cacheKey].usedTimes--,Wt.usedTimes===0&&T(P)),H.__cacheKey=xt,H.__webglTexture=Tt[xt].texture}return it}function ut(H,P,it){return Math.floor(Math.floor(H/it)/P)}function mt(H,P,it,St){let xt=H.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,it,St,P.data);else{xt.sort((At,Yt)=>At.start-Yt.start);let Wt=0;for(let At=1;At<xt.length;At++){let Yt=xt[Wt],le=xt[At],se=Yt.start+Yt.count,Nt=ut(le.start,P.width,4),fe=ut(Yt.start,P.width,4);le.start<=se+1&&Nt===fe&&ut(le.start+le.count-1,P.width,4)===Nt?Yt.count=Math.max(Yt.count,le.start+le.count-Yt.start):(++Wt,xt[Wt]=le)}xt.length=Wt+1;let It=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let At=0,Yt=xt.length;At<Yt;At++){let le=xt[At],se=Math.floor(le.start/4),Nt=Math.ceil(le.count/4),fe=se%P.width,Q=Math.floor(se/P.width),Vt=Nt,Pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,fe,Q,Vt,Pt,it,St,P.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,It),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,te)}}function Ut(H,P,it){let St=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(St=n.TEXTURE_3D);let Tt=Bt(H,P),xt=P.source;e.bindTexture(St,H.__webglTexture,n.TEXTURE0+it);let Wt=i.get(xt);if(xt.version!==Wt.__version||Tt===!0){e.activeTexture(n.TEXTURE0+it);let It=De.getPrimaries(De.workingColorSpace),Ot=P.colorSpace===vs?null:De.getPrimaries(P.colorSpace),te=P.colorSpace===vs||It===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let At=_(P.image,!1,s.maxTextureSize);At=ce(P,At);let Yt=r.convert(P.format,P.colorSpace),le=r.convert(P.type),se=w(P.internalFormat,Yt,le,P.colorSpace,P.isVideoTexture);wt(St,P);let Nt,fe=P.mipmaps,Q=P.isVideoTexture!==!0,Vt=Wt.__version===void 0||Tt===!0,Pt=xt.dataReady,Kt=G(P,At);if(P.isDepthTexture)se=M(P.format===No,P.type),Vt&&(Q?e.texStorage2D(n.TEXTURE_2D,1,se,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,se,At.width,At.height,0,Yt,le,null));else if(P.isDataTexture)if(fe.length>0){Q&&Vt&&e.texStorage2D(n.TEXTURE_2D,Kt,se,fe[0].width,fe[0].height);for(let dt=0,V=fe.length;dt<V;dt++)Nt=fe[dt],Q?Pt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Nt.width,Nt.height,Yt,le,Nt.data):e.texImage2D(n.TEXTURE_2D,dt,se,Nt.width,Nt.height,0,Yt,le,Nt.data);P.generateMipmaps=!1}else Q?(Vt&&e.texStorage2D(n.TEXTURE_2D,Kt,se,At.width,At.height),Pt&&mt(P,At,Yt,le)):e.texImage2D(n.TEXTURE_2D,0,se,At.width,At.height,0,Yt,le,At.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Q&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,se,fe[0].width,fe[0].height,At.depth);for(let dt=0,V=fe.length;dt<V;dt++)if(Nt=fe[dt],P.format!==Ii)if(Yt!==null)if(Q){if(Pt)if(P.layerUpdates.size>0){let zt=gd(Nt.width,Nt.height,P.format,P.type);for(let me of P.layerUpdates){let re=Nt.data.subarray(me*zt/Nt.data.BYTES_PER_ELEMENT,(me+1)*zt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,me,Nt.width,Nt.height,1,Yt,re)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Nt.width,Nt.height,At.depth,Yt,Nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,se,Nt.width,Nt.height,At.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Nt.width,Nt.height,At.depth,Yt,le,Nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,se,Nt.width,Nt.height,At.depth,0,Yt,le,Nt.data)}else{Q&&Vt&&e.texStorage2D(n.TEXTURE_2D,Kt,se,fe[0].width,fe[0].height);for(let dt=0,V=fe.length;dt<V;dt++)Nt=fe[dt],P.format!==Ii?Yt!==null?Q?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Nt.width,Nt.height,Yt,Nt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,se,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Pt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Nt.width,Nt.height,Yt,le,Nt.data):e.texImage2D(n.TEXTURE_2D,dt,se,Nt.width,Nt.height,0,Yt,le,Nt.data)}else if(P.isDataArrayTexture)if(Q){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,se,At.width,At.height,At.depth),Pt)if(P.layerUpdates.size>0){let dt=gd(At.width,At.height,P.format,P.type);for(let V of P.layerUpdates){let zt=At.data.subarray(V*dt/At.data.BYTES_PER_ELEMENT,(V+1)*dt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,V,At.width,At.height,1,Yt,le,zt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Yt,le,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,se,At.width,At.height,At.depth,0,Yt,le,At.data);else if(P.isData3DTexture)Q?(Vt&&e.texStorage3D(n.TEXTURE_3D,Kt,se,At.width,At.height,At.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Yt,le,At.data)):e.texImage3D(n.TEXTURE_3D,0,se,At.width,At.height,At.depth,0,Yt,le,At.data);else if(P.isFramebufferTexture){if(Vt)if(Q)e.texStorage2D(n.TEXTURE_2D,Kt,se,At.width,At.height);else{let dt=At.width,V=At.height;for(let zt=0;zt<Kt;zt++)e.texImage2D(n.TEXTURE_2D,zt,se,dt,V,0,Yt,le,null),dt>>=1,V>>=1}}else if(fe.length>0){if(Q&&Vt){let dt=He(fe[0]);e.texStorage2D(n.TEXTURE_2D,Kt,se,dt.width,dt.height)}for(let dt=0,V=fe.length;dt<V;dt++)Nt=fe[dt],Q?Pt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Yt,le,Nt):e.texImage2D(n.TEXTURE_2D,dt,se,Yt,le,Nt);P.generateMipmaps=!1}else if(Q){if(Vt){let dt=He(At);e.texStorage2D(n.TEXTURE_2D,Kt,se,dt.width,dt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Yt,le,At)}else e.texImage2D(n.TEXTURE_2D,0,se,Yt,le,At);g(P)&&d(St),Wt.__version=xt.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function ct(H,P,it){if(P.image.length!==6)return;let St=Bt(H,P),Tt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+it);let xt=i.get(Tt);if(Tt.version!==xt.__version||St===!0){e.activeTexture(n.TEXTURE0+it);let Wt=De.getPrimaries(De.workingColorSpace),It=P.colorSpace===vs?null:De.getPrimaries(P.colorSpace),Ot=P.colorSpace===vs||Wt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let te=P.isCompressedTexture||P.image[0].isCompressedTexture,At=P.image[0]&&P.image[0].isDataTexture,Yt=[];for(let V=0;V<6;V++)!te&&!At?Yt[V]=_(P.image[V],!0,s.maxCubemapSize):Yt[V]=At?P.image[V].image:P.image[V],Yt[V]=ce(P,Yt[V]);let le=Yt[0],se=r.convert(P.format,P.colorSpace),Nt=r.convert(P.type),fe=w(P.internalFormat,se,Nt,P.colorSpace),Q=P.isVideoTexture!==!0,Vt=xt.__version===void 0||St===!0,Pt=Tt.dataReady,Kt=G(P,le);wt(n.TEXTURE_CUBE_MAP,P);let dt;if(te){Q&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,fe,le.width,le.height);for(let V=0;V<6;V++){dt=Yt[V].mipmaps;for(let zt=0;zt<dt.length;zt++){let me=dt[zt];P.format!==Ii?se!==null?Q?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt,0,0,me.width,me.height,se,me.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt,fe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt,0,0,me.width,me.height,se,Nt,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt,fe,me.width,me.height,0,se,Nt,me.data)}}}else{if(dt=P.mipmaps,Q&&Vt){dt.length>0&&Kt++;let V=He(Yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,fe,V.width,V.height)}for(let V=0;V<6;V++)if(At){Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Yt[V].width,Yt[V].height,se,Nt,Yt[V].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,fe,Yt[V].width,Yt[V].height,0,se,Nt,Yt[V].data);for(let zt=0;zt<dt.length;zt++){let re=dt[zt].image[V].image;Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt+1,0,0,re.width,re.height,se,Nt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt+1,fe,re.width,re.height,0,se,Nt,re.data)}}else{Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,se,Nt,Yt[V]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,fe,se,Nt,Yt[V]);for(let zt=0;zt<dt.length;zt++){let me=dt[zt];Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt+1,0,0,se,Nt,me.image[V]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+V,zt+1,fe,se,Nt,me.image[V])}}}g(P)&&d(n.TEXTURE_CUBE_MAP),xt.__version=Tt.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function kt(H,P,it,St,Tt,xt){let Wt=r.convert(it.format,it.colorSpace),It=r.convert(it.type),Ot=w(it.internalFormat,Wt,It,it.colorSpace),te=i.get(P),At=i.get(it);if(At.__renderTarget=P,!te.__hasExternalTextures){let Yt=Math.max(1,P.width>>xt),le=Math.max(1,P.height>>xt);Tt===n.TEXTURE_3D||Tt===n.TEXTURE_2D_ARRAY?e.texImage3D(Tt,xt,Ot,Yt,le,P.depth,0,Wt,It,null):e.texImage2D(Tt,xt,Ot,Yt,le,0,Wt,It,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),ie(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,Tt,At.__webglTexture,0,Jt(P)):(Tt===n.TEXTURE_2D||Tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,Tt,At.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(H,P,it){if(n.bindRenderbuffer(n.RENDERBUFFER,H),P.depthBuffer){let St=P.depthTexture,Tt=St&&St.isDepthTexture?St.type:null,xt=M(P.stencilBuffer,Tt),Wt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=Jt(P);ie(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,xt,P.width,P.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,xt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,xt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,H)}else{let St=P.textures;for(let Tt=0;Tt<St.length;Tt++){let xt=St[Tt],Wt=r.convert(xt.format,xt.colorSpace),It=r.convert(xt.type),Ot=w(xt.internalFormat,Wt,It,xt.colorSpace),te=Jt(P);it&&ie(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Ot,P.width,P.height):ie(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,Ot,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(H,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let St=i.get(P.depthTexture);St.__renderTarget=P,(!St.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),$(P.depthTexture,0);let Tt=St.__webglTexture,xt=Jt(P);if(P.depthTexture.format===Mo)ie(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Tt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Tt,0);else if(P.depthTexture.format===No)ie(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Tt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function ge(H){let P=i.get(H),it=H.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==H.depthTexture){let St=H.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),St){let Tt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,St.removeEventListener("dispose",Tt)};St.addEventListener("dispose",Tt),P.__depthDisposeCallback=Tt}P.__boundDepthTexture=St}if(H.depthTexture&&!P.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let St=H.texture.mipmaps;St&&St.length>0?Ft(P.__webglFramebuffer[0],H):Ft(P.__webglFramebuffer,H)}else if(it){P.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[St]),P.__webglDepthbuffer[St]===void 0)P.__webglDepthbuffer[St]=n.createRenderbuffer(),qt(P.__webglDepthbuffer[St],H,!1);else{let Tt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=P.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,xt)}}else{let St=H.texture.mipmaps;if(St&&St.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),qt(P.__webglDepthbuffer,H,!1);else{let Tt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,xt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(H,P,it){let St=i.get(H);P!==void 0&&kt(St.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&ge(H)}function xe(H){let P=H.texture,it=i.get(H),St=i.get(P);H.addEventListener("dispose",F);let Tt=H.textures,xt=H.isWebGLCubeRenderTarget===!0,Wt=Tt.length>1;if(Wt||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=P.version,o.memory.textures++),xt){it.__webglFramebuffer=[];for(let It=0;It<6;It++)if(P.mipmaps&&P.mipmaps.length>0){it.__webglFramebuffer[It]=[];for(let Ot=0;Ot<P.mipmaps.length;Ot++)it.__webglFramebuffer[It][Ot]=n.createFramebuffer()}else it.__webglFramebuffer[It]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){it.__webglFramebuffer=[];for(let It=0;It<P.mipmaps.length;It++)it.__webglFramebuffer[It]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let It=0,Ot=Tt.length;It<Ot;It++){let te=i.get(Tt[It]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&ie(H)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let It=0;It<Tt.length;It++){let Ot=Tt[It];it.__webglColorRenderbuffer[It]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[It]);let te=r.convert(Ot.format,Ot.colorSpace),At=r.convert(Ot.type),Yt=w(Ot.internalFormat,te,At,Ot.colorSpace,H.isXRRenderTarget===!0),le=Jt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Yt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,it.__webglColorRenderbuffer[It])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(it.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),wt(n.TEXTURE_CUBE_MAP,P);for(let It=0;It<6;It++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ot=0;Ot<P.mipmaps.length;Ot++)kt(it.__webglFramebuffer[It][Ot],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ot);else kt(it.__webglFramebuffer[It],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);g(P)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let It=0,Ot=Tt.length;It<Ot;It++){let te=Tt[It],At=i.get(te);e.bindTexture(n.TEXTURE_2D,At.__webglTexture),wt(n.TEXTURE_2D,te),kt(it.__webglFramebuffer,H,te,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,0),g(te)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let It=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(It=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(It,St.__webglTexture),wt(It,P),P.mipmaps&&P.mipmaps.length>0)for(let Ot=0;Ot<P.mipmaps.length;Ot++)kt(it.__webglFramebuffer[Ot],H,P,n.COLOR_ATTACHMENT0,It,Ot);else kt(it.__webglFramebuffer,H,P,n.COLOR_ATTACHMENT0,It,0);g(P)&&d(It),e.unbindTexture()}H.depthBuffer&&ge(H)}function J(H){let P=H.textures;for(let it=0,St=P.length;it<St;it++){let Tt=P[it];if(g(Tt)){let xt=C(H),Wt=i.get(Tt).__webglTexture;e.bindTexture(xt,Wt),d(xt),e.unbindTexture()}}}let Ve=[],Gt=[];function be(H){if(H.samples>0){if(ie(H)===!1){let P=H.textures,it=H.width,St=H.height,Tt=n.COLOR_BUFFER_BIT,xt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(H),It=P.length>1;if(It)for(let te=0;te<P.length;te++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);let Ot=H.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let te=0;te<P.length;te++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Tt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Tt|=n.STENCIL_BUFFER_BIT)),It){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[te]);let At=i.get(P[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,it,St,0,0,it,St,Tt,n.NEAREST),c===!0&&(Ve.length=0,Gt.length=0,Ve.push(n.COLOR_ATTACHMENT0+te),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Ve.push(xt),Gt.push(xt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),It)for(let te=0;te<P.length;te++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[te]);let At=i.get(P[te]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let P=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Jt(H){return Math.min(s.maxSamples,H.samples)}function ie(H){let P=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Qt(H){let P=o.render.frame;u.get(H)!==P&&(u.set(H,P),H.update())}function ce(H,P){let it=H.colorSpace,St=H.format,Tt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||it!==yr&&it!==vs&&(De.getTransfer(it)===ke?(St!==Ii||Tt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),P}function He(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=X,this.setTexture2D=$,this.setTexture2DArray=K,this.setTexture3D=lt,this.setTextureCube=tt,this.rebindTextures=Ee,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=ie}function WM(n,t){function e(i,s=vs){let r,o=De.getTransfer(s);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qf)return n.BYTE;if(i===td)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===Js)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Do)return n.HALF_FLOAT;if(i===nd)return n.ALPHA;if(i===id)return n.RGB;if(i===Ii)return n.RGBA;if(i===Mo)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===Ah)return n.RED;if(i===Ch)return n.RED_INTEGER;if(i===sd)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ph)return n.RGBA_INTEGER;if(i===pc||i===mc||i===gc||i===xc)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Lh||i===zh||i===Dh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Nh||i===Fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Nh)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oh||i===Bh||i===kh||i===Gh||i===Vh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$h)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===jh||i===Qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===tu||i===eu||i===nu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Vi({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends ms{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,m=null,p=null,x=null,_=new Rd,g=e.getContextAttributes(),d=null,C=null,w=[],M=[],G=new jt,I=null,F=new In;F.viewport=new Oe;let D=new In;D.viewport=new Oe;let T=[F,D],A=new uh,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let mt=w[ut];return mt===void 0&&(mt=new Eo,w[ut]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(ut){let mt=w[ut];return mt===void 0&&(mt=new Eo,w[ut]=mt),mt.getGripSpace()},this.getHand=function(ut){let mt=w[ut];return mt===void 0&&(mt=new Eo,w[ut]=mt),mt.getHandSpace()};function B(ut){let mt=M.indexOf(ut.inputSource);if(mt===-1)return;let Ut=w[mt];Ut!==void 0&&(Ut.update(ut.inputSource,ut.frame,l||o),Ut.dispatchEvent({type:ut.type,data:ut.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let ut=0;ut<w.length;ut++){let mt=M[ut];mt!==null&&(M[ut]=null,w[ut].disconnect(mt))}O=null,X=null,_.reset(),t.setRenderTarget(d),p=null,m=null,f=null,s=null,C=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ut){l=ut},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,ct=null,kt=null;g.depth&&(kt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=g.stencil?No:Mo,ct=g.stencil?Uo:Js);let qt={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=new XRWebGLBinding(s,e),m=f.createProjectionLayer(qt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new Ki(m.textureWidth,m.textureHeight,{format:Ii,type:Hi,depthTexture:new Ja(m.textureWidth,m.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Ki(p.framebufferWidth,p.framebufferHeight,{format:Ii,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(ut){for(let mt=0;mt<ut.removed.length;mt++){let Ut=ut.removed[mt],ct=M.indexOf(Ut);ct>=0&&(M[ct]=null,w[ct].disconnect(Ut))}for(let mt=0;mt<ut.added.length;mt++){let Ut=ut.added[mt],ct=M.indexOf(Ut);if(ct===-1){for(let qt=0;qt<w.length;qt++)if(qt>=M.length){M.push(Ut),ct=qt;break}else if(M[qt]===null){M[qt]=Ut,ct=qt;break}if(ct===-1)break}let kt=w[ct];kt&&kt.connect(Ut)}}let K=new j,lt=new j;function tt(ut,mt,Ut){K.setFromMatrixPosition(mt.matrixWorld),lt.setFromMatrixPosition(Ut.matrixWorld);let ct=K.distanceTo(lt),kt=mt.projectionMatrix.elements,qt=Ut.projectionMatrix.elements,Ft=kt[14]/(kt[10]-1),ge=kt[14]/(kt[10]+1),Ee=(kt[9]+1)/kt[5],xe=(kt[9]-1)/kt[5],J=(kt[8]-1)/kt[0],Ve=(qt[8]+1)/qt[0],Gt=Ft*J,be=Ft*Ve,Jt=ct/(-J+Ve),ie=Jt*-J;if(mt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(ie),ut.translateZ(Jt),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),kt[10]===-1)ut.projectionMatrix.copy(mt.projectionMatrix),ut.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let Qt=Ft+Jt,ce=ge+Jt,He=Gt-ie,H=be+(ct-ie),P=Ee*ge/ce*Qt,it=xe*ge/ce*Qt;ut.projectionMatrix.makePerspective(He,H,P,it,Qt,ce),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function ht(ut,mt){mt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(mt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let mt=ut.near,Ut=ut.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(Ut=_.depthFar)),A.near=D.near=F.near=mt,A.far=D.far=F.far=Ut,(O!==A.near||X!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),O=A.near,X=A.far),F.layers.mask=ut.layers.mask|2,D.layers.mask=ut.layers.mask|4,A.layers.mask=F.layers.mask|D.layers.mask;let ct=ut.parent,kt=A.cameras;ht(A,ct);for(let qt=0;qt<kt.length;qt++)ht(kt[qt],ct);kt.length===2?tt(A,F,D):A.projectionMatrix.copy(F.projectionMatrix),_t(ut,A,ct)};function _t(ut,mt,Ut){Ut===null?ut.matrix.copy(mt.matrixWorld):(ut.matrix.copy(Ut.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(mt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(mt.projectionMatrix),ut.projectionMatrixInverse.copy(mt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=bo*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(ut){c=ut,m!==null&&(m.fixedFoveation=ut),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ut)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)};let Et=null;function wt(ut,mt){if(u=mt.getViewerPose(l||o),x=mt,u!==null){let Ut=u.views;p!==null&&(t.setRenderTargetFramebuffer(C,p.framebuffer),t.setRenderTarget(C));let ct=!1;Ut.length!==A.cameras.length&&(A.cameras.length=0,ct=!0);for(let Ft=0;Ft<Ut.length;Ft++){let ge=Ut[Ft],Ee=null;if(p!==null)Ee=p.getViewport(ge);else{let J=f.getViewSubImage(m,ge);Ee=J.viewport,Ft===0&&(t.setRenderTargetTextures(C,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(C))}let xe=T[Ft];xe===void 0&&(xe=new In,xe.layers.enable(Ft),xe.viewport=new Oe,T[Ft]=xe),xe.matrix.fromArray(ge.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ge.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ft===0&&(A.matrix.copy(xe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ct===!0&&A.cameras.push(xe)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Ft=f.getDepthInformation(Ut[0]);Ft&&Ft.isValid&&Ft.texture&&_.init(t,Ft,s.renderState)}}for(let Ut=0;Ut<w.length;Ut++){let ct=M[Ut],kt=w[Ut];ct!==null&&kt!==void 0&&kt.update(ct,mt,l||o)}Et&&Et(ut,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),x=null}let Bt=new p1;Bt.setAnimationLoop(wt),this.setAnimationLoop=function(ut){Et=ut},this.dispose=function(){}}},zr=new Gi,YM=new Xe;function ZM(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,fd(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,C,w,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),m(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),x(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,C,w):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Jn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Jn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let C=t.get(d),w=C.envMap,M=C.envMapRotation;w&&(g.envMap.value=w,zr.copy(M),zr.x*=-1,zr.y*=-1,zr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),g.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(zr)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,C,w){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*C,g.scale.value=w*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,C){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let C=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,w){let M=w.program;i.uniformBlockBinding(C,M)}function l(C,w){let M=s[C.id];M===void 0&&(x(C),M=u(C),s[C.id]=M,C.addEventListener("dispose",g));let G=w.program;i.updateUBOMapping(C,G);let I=t.render.frame;r[C.id]!==I&&(m(C),r[C.id]=I)}function u(C){let w=f();C.__bindingPointIndex=w;let M=n.createBuffer(),G=C.__size,I=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,G,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(C){let w=s[C.id],M=C.uniforms,G=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let I=0,F=M.length;I<F;I++){let D=Array.isArray(M[I])?M[I]:[M[I]];for(let T=0,A=D.length;T<A;T++){let O=D[T];if(p(O,I,T,G)===!0){let X=O.__offset,B=Array.isArray(O.value)?O.value:[O.value],Y=0;for(let $=0;$<B.length;$++){let K=B[$],lt=_(K);typeof K=="number"||typeof K=="boolean"?(O.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,X+Y,O.__data)):K.isMatrix3?(O.__data[0]=K.elements[0],O.__data[1]=K.elements[1],O.__data[2]=K.elements[2],O.__data[3]=0,O.__data[4]=K.elements[3],O.__data[5]=K.elements[4],O.__data[6]=K.elements[5],O.__data[7]=0,O.__data[8]=K.elements[6],O.__data[9]=K.elements[7],O.__data[10]=K.elements[8],O.__data[11]=0):(K.toArray(O.__data,Y),Y+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(C,w,M,G){let I=C.value,F=w+"_"+M;if(G[F]===void 0)return typeof I=="number"||typeof I=="boolean"?G[F]=I:G[F]=I.clone(),!0;{let D=G[F];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return G[F]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function x(C){let w=C.uniforms,M=0,G=16;for(let F=0,D=w.length;F<D;F++){let T=Array.isArray(w[F])?w[F]:[w[F]];for(let A=0,O=T.length;A<O;A++){let X=T[A],B=Array.isArray(X.value)?X.value:[X.value];for(let Y=0,$=B.length;Y<$;Y++){let K=B[Y],lt=_(K),tt=M%G,ht=tt%lt.boundary,_t=tt+ht;M+=ht,_t!==0&&G-_t<lt.storage&&(M+=G-_t),X.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=lt.storage}}}let I=M%G;return I>0&&(M+=G-I),C.__size=M,C.__cache={},this}function _(C){let w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=48,w.storage=48):C.isMatrix4?(w.boundary=64,w.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),w}function g(C){let w=C.target;w.removeEventListener("dispose",g);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var au=class{constructor(t={}){let{canvas:e=D0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,C=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,G=!1;this._outputColorSpace=Le;let I=0,F=0,D=null,T=-1,A=null,O=new Oe,X=new Oe,B=null,Y=new ue(0),$=0,K=e.width,lt=e.height,tt=1,ht=null,_t=null,Et=new Oe(0,0,K,lt),wt=new Oe(0,0,K,lt),Bt=!1,ut=new Ao,mt=!1,Ut=!1,ct=new Xe,kt=new Xe,qt=new j,Ft=new Oe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function xe(){return D===null?tt:1}let J=i;function Ve(z,st){return e.getContext(z,st)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fh}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",V,!1),J===null){let st="webgl2";if(J=Ve(st,z),J===null)throw Ve(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Gt,be,Jt,ie,Qt,ce,He,H,P,it,St,Tt,xt,Wt,It,Ot,te,At,Yt,le,se,Nt,fe,Q;function Vt(){Gt=new dy(J),Gt.init(),Nt=new WM(J,Gt),be=new oy(J,Gt,t,Nt),Jt=new VM(J,Gt),be.reverseDepthBuffer&&m&&Jt.buffers.depth.setReversed(!0),ie=new gy(J),Qt=new RM,ce=new HM(J,Gt,Jt,Qt,be,Nt,ie),He=new cy(M),H=new fy(M),P=new b_(J),fe=new sy(J,P),it=new py(J,P,ie,fe),St=new _y(J,it,P,ie),Yt=new xy(J,be,ce),Ot=new ay(Qt),Tt=new CM(M,He,H,Gt,be,fe,Ot),xt=new ZM(M,Qt),Wt=new IM,It=new FM(Gt),At=new iy(M,He,H,Jt,St,p,c),te=new kM(M,St,be),Q=new JM(J,ie,be,Jt),le=new ry(J,Gt,ie),se=new my(J,Gt,ie),ie.programs=Tt.programs,M.capabilities=be,M.extensions=Gt,M.properties=Qt,M.renderLists=Wt,M.shadowMap=te,M.state=Jt,M.info=ie}Vt();let Pt=new Pd(M,J);this.xr=Pt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let z=Gt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Gt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(z){z!==void 0&&(tt=z,this.setSize(K,lt,!1))},this.getSize=function(z){return z.set(K,lt)},this.setSize=function(z,st,y=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=z,lt=st,e.width=Math.floor(z*tt),e.height=Math.floor(st*tt),y===!0&&(e.style.width=z+"px",e.style.height=st+"px"),this.setViewport(0,0,z,st)},this.getDrawingBufferSize=function(z){return z.set(K*tt,lt*tt).floor()},this.setDrawingBufferSize=function(z,st,y){K=z,lt=st,tt=y,e.width=Math.floor(z*y),e.height=Math.floor(st*y),this.setViewport(0,0,z,st)},this.getCurrentViewport=function(z){return z.copy(O)},this.getViewport=function(z){return z.copy(Et)},this.setViewport=function(z,st,y,b){z.isVector4?Et.set(z.x,z.y,z.z,z.w):Et.set(z,st,y,b),Jt.viewport(O.copy(Et).multiplyScalar(tt).round())},this.getScissor=function(z){return z.copy(wt)},this.setScissor=function(z,st,y,b){z.isVector4?wt.set(z.x,z.y,z.z,z.w):wt.set(z,st,y,b),Jt.scissor(X.copy(wt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(z){Jt.setScissorTest(Bt=z)},this.setOpaqueSort=function(z){ht=z},this.setTransparentSort=function(z){_t=z},this.getClearColor=function(z){return z.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(z=!0,st=!0,y=!0){let b=0;if(z){let E=!1;if(D!==null){let U=D.texture.format;E=U===Ph||U===Rh||U===Ch}if(E){let U=D.texture.type,W=U===Hi||U===Js||U===zo||U===Uo||U===Eh||U===Th,q=At.getClearColor(),et=At.getClearAlpha(),nt=q.r,pt=q.g,rt=q.b;W?(x[0]=nt,x[1]=pt,x[2]=rt,x[3]=et,J.clearBufferuiv(J.COLOR,0,x)):(_[0]=nt,_[1]=pt,_[2]=rt,_[3]=et,J.clearBufferiv(J.COLOR,0,_))}else b|=J.COLOR_BUFFER_BIT}st&&(b|=J.DEPTH_BUFFER_BIT),y&&(b|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",V,!1),At.dispose(),Wt.dispose(),It.dispose(),Qt.dispose(),He.dispose(),H.dispose(),St.dispose(),fe.dispose(),Q.dispose(),Tt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",$n),Pt.removeEventListener("sessionend",Xi),cn.stop()};function Kt(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let z=ie.autoReset,st=te.enabled,y=te.autoUpdate,b=te.needsUpdate,E=te.type;Vt(),ie.autoReset=z,te.enabled=st,te.autoUpdate=y,te.needsUpdate=b,te.type=E}function V(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function zt(z){let st=z.target;st.removeEventListener("dispose",zt),me(st)}function me(z){re(z),Qt.remove(z)}function re(z){let st=Qt.get(z).programs;st!==void 0&&(st.forEach(function(y){Tt.releaseProgram(y)}),z.isShaderMaterial&&Tt.releaseShaderCache(z))}this.renderBufferDirect=function(z,st,y,b,E,U){st===null&&(st=ge);let W=E.isMesh&&E.matrixWorld.determinant()<0,q=Hr(z,st,y,b,E);Jt.setMaterial(b,W);let et=y.index,nt=1;if(b.wireframe===!0){if(et=it.getWireframeAttribute(y),et===void 0)return;nt=2}let pt=y.drawRange,rt=y.attributes.position,ft=pt.start*nt,Mt=(pt.start+pt.count)*nt;U!==null&&(ft=Math.max(ft,U.start*nt),Mt=Math.min(Mt,(U.start+U.count)*nt)),et!==null?(ft=Math.max(ft,0),Mt=Math.min(Mt,et.count)):rt!=null&&(ft=Math.max(ft,0),Mt=Math.min(Mt,rt.count));let Rt=Mt-ft;if(Rt<0||Rt===1/0)return;fe.setup(E,b,q,y,et);let Dt,Ct=le;if(et!==null&&(Dt=P.get(et),Ct=se,Ct.setIndex(Dt)),E.isMesh)b.wireframe===!0?(Jt.setLineWidth(b.wireframeLinewidth*xe()),Ct.setMode(J.LINES)):Ct.setMode(J.TRIANGLES);else if(E.isLine){let yt=b.linewidth;yt===void 0&&(yt=1),Jt.setLineWidth(yt*xe()),E.isLineSegments?Ct.setMode(J.LINES):E.isLineLoop?Ct.setMode(J.LINE_LOOP):Ct.setMode(J.LINE_STRIP)}else E.isPoints?Ct.setMode(J.POINTS):E.isSprite&&Ct.setMode(J.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let yt=E._multiDrawStarts,vt=E._multiDrawCounts,bt=E._multiDrawCount,$t=et?P.get(et).bytesPerElement:1,ve=Qt.get(b).currentProgram.getUniforms();for(let he=0;he<bt;he++)ve.setValue(J,"_gl_DrawID",he),Ct.render(yt[he]/$t,vt[he])}else if(E.isInstancedMesh)Ct.renderInstances(ft,Rt,E.count);else if(y.isInstancedBufferGeometry){let yt=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,vt=Math.min(y.instanceCount,yt);Ct.renderInstances(ft,Rt,vt)}else Ct.render(ft,Rt)};function ze(z,st,y){z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=Jn,z.needsUpdate=!0,Hn(z,st,y),z.side=ps,z.needsUpdate=!0,Hn(z,st,y),z.side=nn):Hn(z,st,y)}this.compile=function(z,st,y=null){y===null&&(y=z),d=It.get(y),d.init(st),w.push(d),y.traverseVisible(function(E){E.isLight&&E.layers.test(st.layers)&&(d.pushLight(E),E.castShadow&&d.pushShadow(E))}),z!==y&&z.traverseVisible(function(E){E.isLight&&E.layers.test(st.layers)&&(d.pushLight(E),E.castShadow&&d.pushShadow(E))}),d.setupLights();let b=new Set;return z.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let U=E.material;if(U)if(Array.isArray(U))for(let W=0;W<U.length;W++){let q=U[W];ze(q,y,E),b.add(q)}else ze(U,y,E),b.add(U)}),d=w.pop(),b},this.compileAsync=function(z,st,y=null){let b=this.compile(z,st,y);return new Promise(E=>{function U(){if(b.forEach(function(W){Qt.get(W).currentProgram.isReady()&&b.delete(W)}),b.size===0){E(z);return}setTimeout(U,10)}Gt.get("KHR_parallel_shader_compile")!==null?U():setTimeout(U,10)})};let an=null;function Je(z){an&&an(z)}function $n(){cn.stop()}function Xi(){cn.start()}let cn=new p1;cn.setAnimationLoop(Je),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(z){an=z,Pt.setAnimationLoop(z),z===null?cn.stop():cn.start()},Pt.addEventListener("sessionstart",$n),Pt.addEventListener("sessionend",Xi),this.render=function(z,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(st),st=Pt.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,st,D),d=It.get(z,w.length),d.init(st),w.push(d),kt.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),ut.setFromProjectionMatrix(kt),Ut=this.localClippingEnabled,mt=Ot.init(this.clippingPlanes,Ut),g=Wt.get(z,C.length),g.init(),C.push(g),Pt.enabled===!0&&Pt.isPresenting===!0){let U=M.xr.getDepthSensingMesh();U!==null&&Tn(U,st,-1/0,M.sortObjects)}Tn(z,st,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ht,_t),Ee=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Ee&&At.addToRenderList(g,z),this.info.render.frame++,mt===!0&&Ot.beginShadows();let y=d.state.shadowsArray;te.render(y,z,st),mt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=g.opaque,E=g.transmissive;if(d.setupLights(),st.isArrayCamera){let U=st.cameras;if(E.length>0)for(let W=0,q=U.length;W<q;W++){let et=U[W];Vr(b,E,z,et)}Ee&&At.render(z);for(let W=0,q=U.length;W<q;W++){let et=U[W];_n(g,z,et,et.viewport)}}else E.length>0&&Vr(b,E,z,st),Ee&&At.render(z),_n(g,z,st);D!==null&&F===0&&(ce.updateMultisampleRenderTarget(D),ce.updateRenderTargetMipmap(D)),z.isScene===!0&&z.onAfterRender(M,z,st),fe.resetDefaultState(),T=-1,A=null,w.pop(),w.length>0?(d=w[w.length-1],mt===!0&&Ot.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function Tn(z,st,y,b){if(z.visible===!1)return;if(z.layers.test(st.layers)){if(z.isGroup)y=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(st);else if(z.isLight)d.pushLight(z),z.castShadow&&d.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||ut.intersectsSprite(z)){b&&Ft.setFromMatrixPosition(z.matrixWorld).applyMatrix4(kt);let W=St.update(z),q=z.material;q.visible&&g.push(z,W,q,y,Ft.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||ut.intersectsObject(z))){let W=St.update(z),q=z.material;if(b&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Ft.copy(z.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),Ft.copy(W.boundingSphere.center)),Ft.applyMatrix4(z.matrixWorld).applyMatrix4(kt)),Array.isArray(q)){let et=W.groups;for(let nt=0,pt=et.length;nt<pt;nt++){let rt=et[nt],ft=q[rt.materialIndex];ft&&ft.visible&&g.push(z,W,ft,y,Ft.z,rt)}}else q.visible&&g.push(z,W,q,y,Ft.z,null)}}let U=z.children;for(let W=0,q=U.length;W<q;W++)Tn(U[W],st,y,b)}function _n(z,st,y,b){let E=z.opaque,U=z.transmissive,W=z.transparent;d.setupLightsView(y),mt===!0&&Ot.setGlobalState(M.clippingPlanes,y),b&&Jt.viewport(O.copy(b)),E.length>0&&hi(E,st,y),U.length>0&&hi(U,st,y),W.length>0&&hi(W,st,y),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function Vr(z,st,y,b){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[b.id]===void 0&&(d.state.transmissionRenderTarget[b.id]=new Ki(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Do:Hi,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let U=d.state.transmissionRenderTarget[b.id],W=b.viewport||O;U.setSize(W.z*M.transmissionResolutionScale,W.w*M.transmissionResolutionScale);let q=M.getRenderTarget();M.setRenderTarget(U),M.getClearColor(Y),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Ee&&At.render(y);let et=M.toneMapping;M.toneMapping=_s;let nt=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),d.setupLightsView(b),mt===!0&&Ot.setGlobalState(M.clippingPlanes,b),hi(z,y,b),ce.updateMultisampleRenderTarget(U),ce.updateRenderTargetMipmap(U),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let rt=0,ft=st.length;rt<ft;rt++){let Mt=st[rt],Rt=Mt.object,Dt=Mt.geometry,Ct=Mt.material,yt=Mt.group;if(Ct.side===nn&&Rt.layers.test(b.layers)){let vt=Ct.side;Ct.side=Jn,Ct.needsUpdate=!0,An(Rt,y,b,Dt,Ct,yt),Ct.side=vt,Ct.needsUpdate=!0,pt=!0}}pt===!0&&(ce.updateMultisampleRenderTarget(U),ce.updateRenderTargetMipmap(U))}M.setRenderTarget(q),M.setClearColor(Y,$),nt!==void 0&&(b.viewport=nt),M.toneMapping=et}function hi(z,st,y){let b=st.isScene===!0?st.overrideMaterial:null;for(let E=0,U=z.length;E<U;E++){let W=z[E],q=W.object,et=W.geometry,nt=W.group,pt=W.material;pt.allowOverride===!0&&b!==null&&(pt=b),q.layers.test(y.layers)&&An(q,st,y,et,pt,nt)}}function An(z,st,y,b,E,U){z.onBeforeRender(M,st,y,b,E,U),z.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),E.onBeforeRender(M,st,y,b,z,U),E.transparent===!0&&E.side===nn&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,M.renderBufferDirect(y,st,b,E,z,U),E.side=ps,E.needsUpdate=!0,M.renderBufferDirect(y,st,b,E,z,U),E.side=nn):M.renderBufferDirect(y,st,b,E,z,U),z.onAfterRender(M,st,y,b,E,U)}function Hn(z,st,y){st.isScene!==!0&&(st=ge);let b=Qt.get(z),E=d.state.lights,U=d.state.shadowsArray,W=E.state.version,q=Tt.getParameters(z,E.state,U,st,y),et=Tt.getProgramCacheKey(q),nt=b.programs;b.environment=z.isMeshStandardMaterial?st.environment:null,b.fog=st.fog,b.envMap=(z.isMeshStandardMaterial?H:He).get(z.envMap||b.environment),b.envMapRotation=b.environment!==null&&z.envMap===null?st.environmentRotation:z.envMapRotation,nt===void 0&&(z.addEventListener("dispose",zt),nt=new Map,b.programs=nt);let pt=nt.get(et);if(pt!==void 0){if(b.currentProgram===pt&&b.lightsStateVersion===W)return bi(z,q),pt}else q.uniforms=Tt.getUniforms(z),z.onBeforeCompile(q,M),pt=Tt.acquireProgram(q,et),nt.set(et,pt),b.uniforms=q.uniforms;let rt=b.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(rt.clippingPlanes=Ot.uniform),bi(z,q),b.needsLights=bs(z),b.lightsStateVersion=W,b.needsLights&&(rt.ambientLightColor.value=E.state.ambient,rt.lightProbe.value=E.state.probe,rt.directionalLights.value=E.state.directional,rt.directionalLightShadows.value=E.state.directionalShadow,rt.spotLights.value=E.state.spot,rt.spotLightShadows.value=E.state.spotShadow,rt.rectAreaLights.value=E.state.rectArea,rt.ltc_1.value=E.state.rectAreaLTC1,rt.ltc_2.value=E.state.rectAreaLTC2,rt.pointLights.value=E.state.point,rt.pointLightShadows.value=E.state.pointShadow,rt.hemisphereLights.value=E.state.hemi,rt.directionalShadowMap.value=E.state.directionalShadowMap,rt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,rt.spotShadowMap.value=E.state.spotShadowMap,rt.spotLightMatrix.value=E.state.spotLightMatrix,rt.spotLightMap.value=E.state.spotLightMap,rt.pointShadowMap.value=E.state.pointShadowMap,rt.pointShadowMatrix.value=E.state.pointShadowMatrix),b.currentProgram=pt,b.uniformsList=null,pt}function Sn(z){if(z.uniformsList===null){let st=z.currentProgram.getUniforms();z.uniformsList=Bo.seqWithValue(st.seq,z.uniforms)}return z.uniformsList}function bi(z,st){let y=Qt.get(z);y.outputColorSpace=st.outputColorSpace,y.batching=st.batching,y.batchingColor=st.batchingColor,y.instancing=st.instancing,y.instancingColor=st.instancingColor,y.instancingMorph=st.instancingMorph,y.skinning=st.skinning,y.morphTargets=st.morphTargets,y.morphNormals=st.morphNormals,y.morphColors=st.morphColors,y.morphTargetsCount=st.morphTargetsCount,y.numClippingPlanes=st.numClippingPlanes,y.numIntersection=st.numClipIntersection,y.vertexAlphas=st.vertexAlphas,y.vertexTangents=st.vertexTangents,y.toneMapping=st.toneMapping}function Hr(z,st,y,b,E){st.isScene!==!0&&(st=ge),ce.resetTextureUnits();let U=st.fog,W=b.isMeshStandardMaterial?st.environment:null,q=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yr,et=(b.isMeshStandardMaterial?H:He).get(b.envMap||W),nt=b.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pt=!!y.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),rt=!!y.morphAttributes.position,ft=!!y.morphAttributes.normal,Mt=!!y.morphAttributes.color,Rt=_s;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=M.toneMapping);let Dt=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,Ct=Dt!==void 0?Dt.length:0,yt=Qt.get(b),vt=d.state.lights;if(mt===!0&&(Ut===!0||z!==A)){let Ne=z===A&&b.id===T;Ot.setState(b,z,Ne)}let bt=!1;b.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==vt.state.version||yt.outputColorSpace!==q||E.isBatchedMesh&&yt.batching===!1||!E.isBatchedMesh&&yt.batching===!0||E.isBatchedMesh&&yt.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&yt.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&yt.instancing===!1||!E.isInstancedMesh&&yt.instancing===!0||E.isSkinnedMesh&&yt.skinning===!1||!E.isSkinnedMesh&&yt.skinning===!0||E.isInstancedMesh&&yt.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&yt.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&yt.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&yt.instancingMorph===!1&&E.morphTexture!==null||yt.envMap!==et||b.fog===!0&&yt.fog!==U||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Ot.numPlanes||yt.numIntersection!==Ot.numIntersection)||yt.vertexAlphas!==nt||yt.vertexTangents!==pt||yt.morphTargets!==rt||yt.morphNormals!==ft||yt.morphColors!==Mt||yt.toneMapping!==Rt||yt.morphTargetsCount!==Ct)&&(bt=!0):(bt=!0,yt.__version=b.version);let $t=yt.currentProgram;bt===!0&&($t=Hn(b,st,E));let ve=!1,he=!1,ye=!1,_e=$t.getUniforms(),$e=yt.uniforms;if(Jt.useProgram($t.program)&&(ve=!0,he=!0,ye=!0),b.id!==T&&(T=b.id,he=!0),ve||A!==z){Jt.buffers.depth.getReversed()?(ct.copy(z.projectionMatrix),N0(ct),F0(ct),_e.setValue(J,"projectionMatrix",ct)):_e.setValue(J,"projectionMatrix",z.projectionMatrix),_e.setValue(J,"viewMatrix",z.matrixWorldInverse);let Re=_e.map.cameraPosition;Re!==void 0&&Re.setValue(J,qt.setFromMatrixPosition(z.matrixWorld)),be.logarithmicDepthBuffer&&_e.setValue(J,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&_e.setValue(J,"isOrthographic",z.isOrthographicCamera===!0),A!==z&&(A=z,he=!0,ye=!0)}if(E.isSkinnedMesh){_e.setOptional(J,E,"bindMatrix"),_e.setOptional(J,E,"bindMatrixInverse");let Ne=E.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),_e.setValue(J,"boneTexture",Ne.boneTexture,ce))}E.isBatchedMesh&&(_e.setOptional(J,E,"batchingTexture"),_e.setValue(J,"batchingTexture",E._matricesTexture,ce),_e.setOptional(J,E,"batchingIdTexture"),_e.setValue(J,"batchingIdTexture",E._indirectTexture,ce),_e.setOptional(J,E,"batchingColorTexture"),E._colorsTexture!==null&&_e.setValue(J,"batchingColorTexture",E._colorsTexture,ce));let Ue=y.morphAttributes;if((Ue.position!==void 0||Ue.normal!==void 0||Ue.color!==void 0)&&Yt.update(E,y,$t),(he||yt.receiveShadow!==E.receiveShadow)&&(yt.receiveShadow=E.receiveShadow,_e.setValue(J,"receiveShadow",E.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&($e.envMap.value=et,$e.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&st.environment!==null&&($e.envMapIntensity.value=st.environmentIntensity),he&&(_e.setValue(J,"toneMappingExposure",M.toneMappingExposure),yt.needsLights&&Ks($e,ye),U&&b.fog===!0&&xt.refreshFogUniforms($e,U),xt.refreshMaterialUniforms($e,b,tt,lt,d.state.transmissionRenderTarget[z.id]),Bo.upload(J,Sn(yt),$e,ce)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Bo.upload(J,Sn(yt),$e,ce),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&_e.setValue(J,"center",E.center),_e.setValue(J,"modelViewMatrix",E.modelViewMatrix),_e.setValue(J,"normalMatrix",E.normalMatrix),_e.setValue(J,"modelMatrix",E.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let Ne=b.uniformsGroups;for(let Re=0,ui=Ne.length;Re<ui;Re++){let Kn=Ne[Re];Q.update(Kn,$t),Q.bind(Kn,$t)}}return $t}function Ks(z,st){z.ambientLightColor.needsUpdate=st,z.lightProbe.needsUpdate=st,z.directionalLights.needsUpdate=st,z.directionalLightShadows.needsUpdate=st,z.pointLights.needsUpdate=st,z.pointLightShadows.needsUpdate=st,z.spotLights.needsUpdate=st,z.spotLightShadows.needsUpdate=st,z.rectAreaLights.needsUpdate=st,z.hemisphereLights.needsUpdate=st}function bs(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(z,st,y){let b=Qt.get(z);b.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Qt.get(z.texture).__webglTexture=st,Qt.get(z.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:y,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,st){let y=Qt.get(z);y.__webglFramebuffer=st,y.__useDefaultFramebuffer=st===void 0};let js=J.createFramebuffer();this.setRenderTarget=function(z,st=0,y=0){D=z,I=st,F=y;let b=!0,E=null,U=!1,W=!1;if(z){let et=Qt.get(z);if(et.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(J.FRAMEBUFFER,null),b=!1;else if(et.__webglFramebuffer===void 0)ce.setupRenderTarget(z);else if(et.__hasExternalTextures)ce.rebindTextures(z,Qt.get(z.texture).__webglTexture,Qt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let rt=z.depthTexture;if(et.__boundDepthTexture!==rt){if(rt!==null&&Qt.has(rt)&&(z.width!==rt.image.width||z.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(z)}}let nt=z.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(W=!0);let pt=Qt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(pt[st])?E=pt[st][y]:E=pt[st],U=!0):z.samples>0&&ce.useMultisampledRTT(z)===!1?E=Qt.get(z).__webglMultisampledFramebuffer:Array.isArray(pt)?E=pt[y]:E=pt,O.copy(z.viewport),X.copy(z.scissor),B=z.scissorTest}else O.copy(Et).multiplyScalar(tt).floor(),X.copy(wt).multiplyScalar(tt).floor(),B=Bt;if(y!==0&&(E=js),Jt.bindFramebuffer(J.FRAMEBUFFER,E)&&b&&Jt.drawBuffers(z,E),Jt.viewport(O),Jt.scissor(X),Jt.setScissorTest(B),U){let et=Qt.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+st,et.__webglTexture,y)}else if(W){let et=Qt.get(z.texture),nt=st;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,et.__webglTexture,y,nt)}else if(z!==null&&y!==0){let et=Qt.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,et.__webglTexture,y)}T=-1},this.readRenderTargetPixels=function(z,st,y,b,E,U,W,q=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Qt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&W!==void 0&&(et=et[W]),et){Jt.bindFramebuffer(J.FRAMEBUFFER,et);try{let nt=z.textures[q],pt=nt.format,rt=nt.type;if(!be.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=z.width-b&&y>=0&&y<=z.height-E&&(z.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+q),J.readPixels(st,y,b,E,Nt.convert(pt),Nt.convert(rt),U))}finally{let nt=D!==null?Qt.get(D).__webglFramebuffer:null;Jt.bindFramebuffer(J.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(z,st,y,b,E,U,W,q=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Qt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&W!==void 0&&(et=et[W]),et)if(st>=0&&st<=z.width-b&&y>=0&&y<=z.height-E){Jt.bindFramebuffer(J.FRAMEBUFFER,et);let nt=z.textures[q],pt=nt.format,rt=nt.type;if(!be.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ft),J.bufferData(J.PIXEL_PACK_BUFFER,U.byteLength,J.STREAM_READ),z.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+q),J.readPixels(st,y,b,E,Nt.convert(pt),Nt.convert(rt),0);let Mt=D!==null?Qt.get(D).__webglFramebuffer:null;Jt.bindFramebuffer(J.FRAMEBUFFER,Mt);let Rt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await U0(J,Rt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ft),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,U),J.deleteBuffer(ft),J.deleteSync(Rt),U}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,st=null,y=0){let b=Math.pow(2,-y),E=Math.floor(z.image.width*b),U=Math.floor(z.image.height*b),W=st!==null?st.x:0,q=st!==null?st.y:0;ce.setTexture2D(z,0),J.copyTexSubImage2D(J.TEXTURE_2D,y,0,0,W,q,E,U),Jt.unbindTexture()};let Ss=J.createFramebuffer(),is=J.createFramebuffer();this.copyTextureToTexture=function(z,st,y=null,b=null,E=0,U=null){U===null&&(E!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),U=E,E=0):U=0);let W,q,et,nt,pt,rt,ft,Mt,Rt,Dt=z.isCompressedTexture?z.mipmaps[U]:z.image;if(y!==null)W=y.max.x-y.min.x,q=y.max.y-y.min.y,et=y.isBox3?y.max.z-y.min.z:1,nt=y.min.x,pt=y.min.y,rt=y.isBox3?y.min.z:0;else{let Ue=Math.pow(2,-E);W=Math.floor(Dt.width*Ue),q=Math.floor(Dt.height*Ue),z.isDataArrayTexture?et=Dt.depth:z.isData3DTexture?et=Math.floor(Dt.depth*Ue):et=1,nt=0,pt=0,rt=0}b!==null?(ft=b.x,Mt=b.y,Rt=b.z):(ft=0,Mt=0,Rt=0);let Ct=Nt.convert(st.format),yt=Nt.convert(st.type),vt;st.isData3DTexture?(ce.setTexture3D(st,0),vt=J.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(ce.setTexture2DArray(st,0),vt=J.TEXTURE_2D_ARRAY):(ce.setTexture2D(st,0),vt=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,st.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,st.unpackAlignment);let bt=J.getParameter(J.UNPACK_ROW_LENGTH),$t=J.getParameter(J.UNPACK_IMAGE_HEIGHT),ve=J.getParameter(J.UNPACK_SKIP_PIXELS),he=J.getParameter(J.UNPACK_SKIP_ROWS),ye=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Dt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Dt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,nt),J.pixelStorei(J.UNPACK_SKIP_ROWS,pt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,rt);let _e=z.isDataArrayTexture||z.isData3DTexture,$e=st.isDataArrayTexture||st.isData3DTexture;if(z.isDepthTexture){let Ue=Qt.get(z),Ne=Qt.get(st),Re=Qt.get(Ue.__renderTarget),ui=Qt.get(Ne.__renderTarget);Jt.bindFramebuffer(J.READ_FRAMEBUFFER,Re.__webglFramebuffer),Jt.bindFramebuffer(J.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let Kn=0;Kn<et;Kn++)_e&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(z).__webglTexture,E,rt+Kn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(st).__webglTexture,U,Rt+Kn)),J.blitFramebuffer(nt,pt,W,q,ft,Mt,W,q,J.DEPTH_BUFFER_BIT,J.NEAREST);Jt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(E!==0||z.isRenderTargetTexture||Qt.has(z)){let Ue=Qt.get(z),Ne=Qt.get(st);Jt.bindFramebuffer(J.READ_FRAMEBUFFER,Ss),Jt.bindFramebuffer(J.DRAW_FRAMEBUFFER,is);for(let Re=0;Re<et;Re++)_e?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ue.__webglTexture,E,rt+Re):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ue.__webglTexture,E),$e?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ne.__webglTexture,U,Rt+Re):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ne.__webglTexture,U),E!==0?J.blitFramebuffer(nt,pt,W,q,ft,Mt,W,q,J.COLOR_BUFFER_BIT,J.NEAREST):$e?J.copyTexSubImage3D(vt,U,ft,Mt,Rt+Re,nt,pt,W,q):J.copyTexSubImage2D(vt,U,ft,Mt,nt,pt,W,q);Jt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else $e?z.isDataTexture||z.isData3DTexture?J.texSubImage3D(vt,U,ft,Mt,Rt,W,q,et,Ct,yt,Dt.data):st.isCompressedArrayTexture?J.compressedTexSubImage3D(vt,U,ft,Mt,Rt,W,q,et,Ct,Dt.data):J.texSubImage3D(vt,U,ft,Mt,Rt,W,q,et,Ct,yt,Dt):z.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,U,ft,Mt,W,q,Ct,yt,Dt.data):z.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,U,ft,Mt,Dt.width,Dt.height,Ct,Dt.data):J.texSubImage2D(J.TEXTURE_2D,U,ft,Mt,W,q,Ct,yt,Dt);J.pixelStorei(J.UNPACK_ROW_LENGTH,bt),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,$t),J.pixelStorei(J.UNPACK_SKIP_PIXELS,ve),J.pixelStorei(J.UNPACK_SKIP_ROWS,he),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ye),U===0&&st.generateMipmaps&&J.generateMipmap(vt),Jt.unbindTexture()},this.copyTextureToTexture3D=function(z,st,y=null,b=null,E=0){return Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,st,y,b,E)},this.initRenderTarget=function(z){Qt.get(z).__webglFramebuffer===void 0&&ce.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?ce.setTextureCube(z,0):z.isData3DTexture?ce.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?ce.setTexture2DArray(z,0):ce.setTexture2D(z,0),Jt.unbindTexture()},this.resetState=function(){I=0,F=0,D=null,Jt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Ld=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function v1(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function y1(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%Ld.length}function zd(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}var Go=1.5399999999999998;var M1=(n,t)=>{let e=t?n>>2:n%2?2:n/2%2,i=t?4:e===2?8:4,s=t?1:2,r=t?n%4:Math.floor(e===2?n/2:n/4),o=r%i/i,a=(s-1-Math.floor(r/i))/s,c=t?2:1,l=.75/(i*228),u=.75/(s*528);return Object.freeze({page:e,cols:i,rows:s,scale:c,val:r,left:o+l,right:o+1/i-l,bottom:a+u,top:a+1/s-u})},b1=Object.freeze(Array.from({length:32},(n,t)=>M1(t,!1))),Dd=Object.freeze(Array.from({length:32},(n,t)=>M1(t,!0)));var yc=n=>`./textures/character-close-v2/${n}/`,Ud=Object.freeze({boundary:yc("boundary"),cabinet:yc("cabinet"),court:yc("court"),gate:yc("gate"),patrol:yc("patrol"),escort:"./textures/escort-close-v1/"}),S1=2.55,w1=2.9;function E1(n,t,e){let i=new Map,s=[],r=new Set,o=new Tr,a=document.getElementById("escort-detail-toggle"),c=new URLSearchParams(location.search),l=!!a&&c.get("preview")==="guard-temple"&&c.get("detail")==="1",u=new Map,f=matchMedia("(any-pointer:coarse)").matches,m=f?3:4,p=f?2:3,x=!0,_=0,g=0;l&&(a.hidden=!1,a.onclick=()=>{x=!x,a.setAttribute("aria-pressed",String(x)),a.textContent=x?"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0434\u0440":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u0434\u0440"});function d(B,Y,$){let K=B+":"+Y,lt=Ud[B];if(!lt)return null;let tt=u.get(K);if(!tt){if(g>=2)return null;if(u.size>=m){let ht=[...u.entries()].filter(([_t,Et])=>!$.has(_t)&&!Et.pending&&Et.touched<_-1).sort((_t,Et)=>_t[1].touched-Et[1].touched)[0];if(!ht)return null;ht[1].t?.dispose(),u.delete(ht[0])}tt={t:null,error:!1,pending:!0,touched:_},u.set(K,tt),g++,D(lt+Y+".webp").then(ht=>tt.t=ht,()=>tt.error=!0).finally(()=>{tt.pending=!1,g--})}return tt.touched=_,tt}let C=document.createElement("canvas");C.width=C.height=64;let w=C.getContext("2d"),M=w.createRadialGradient(32,32,1,32,32,31);M.addColorStop(0,"#241b17bb"),M.addColorStop(.4,"#241b1768"),M.addColorStop(1,"#241b1700"),w.fillStyle=M,w.fillRect(0,0,64,64);let G=new mn(C);G.colorSpace=Le;let I=new Zn(.8,.56).rotateX(-Math.PI/2),F=new Yn({map:G,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),D=B=>o.loadAsync(B).then(Y=>(Y.colorSpace=Le,Y));function T(B,Y){let $=B+":"+Y;if(!i.has($)){let K={t:null,error:!1};i.set($,K);let ht=B==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][Y]:"./textures/palace-guards-v1/"+B+"-"+Y+".webp";D(ht).then(_t=>K.t=_t,()=>{K.error=!0})}return i.get($)}function A(B,Y,$,K,lt,tt,ht){if(!lt)return!1;let _t=[B.toFixed(2),Y.toFixed(2),$.toFixed(2)].join(":");if(r.has(_t))return!1;r.add(_t);let Et=y1(tt,ht),wt=Ld[Et],Bt=lt==="boundary"?18:24,ut=510,mt=528,Ut=228,ct=wt.height/(ut-Bt),kt=mt*ct,qt=new Zn(Ut*ct*wt.width,kt);qt.translate(0,(ut-mt/2)*ct,0);let Ft=new Yn({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new ue(1,1,1)}),ge=new Te(qt,Ft);ge.position.set(B,Y+.012,$),ge.visible=!1;let Ee=new Te(I,F);return Ee.position.set(B,Y+.028,$),Ee.rotation.y=K,Ee.visible=!1,n.add(ge,Ee),s.push({x:B,y:Y,z:$,heading:K,kit:lt,index:Et,p:wt,g:qt,m:Ft,sprite:ge,shadow:Ee,frame:-1,atlas:-1,detailPost:l&&tt==="ancestral:principal",high:!1}),!0}function O(B=null){let Y=0,$=0,K=0,lt=null,tt=1/0,ht=!1;_++;let _t=Math.min(t.far,55),Et=-Math.sin(t.rotation.y),wt=-Math.cos(t.rotation.y),Bt=[];for(let ct of s){if(!Ud[ct.kit]||l&&!x&&ct.detailPost)continue;let kt=t.position.x-ct.x,qt=t.position.z-ct.z,Ft=kt*kt+qt*qt,ge=ct.high?w1:S1;if(Ft>=ge*ge||Math.abs(t.position.y-Go-ct.y)>.75||-kt*Et-qt*wt<-.12)continue;let Ee=zd(ct.heading-Math.atan2(kt,qt),ct.frame),xe=Dd[Ee].page;Bt.push({a:ct,d2:Ft,f:Ee,group:xe,key:ct.kit+":"+xe,tex:null})}Bt.sort((ct,kt)=>ct.d2-kt.d2),Bt.length=Math.min(Bt.length,p);let ut=new Set(Bt.map(ct=>ct.key)),mt=new Map;for(let ct of Bt)ct.tex=d(ct.a.kit,ct.group,ut),mt.set(ct.a,ct);for(let ct of Bt)ct.tex?.t&&ct.f%4===0?d(ct.a.kit,(ct.group+7)%8,ut):ct.tex?.t&&ct.f%4===3&&d(ct.a.kit,(ct.group+1)%8,ut);let Ut=new Set;for(let ct of s){let kt=t.position.x-ct.x,qt=t.position.z-ct.z,Ft=t.position.y-Go-ct.y,ge=kt*kt+qt*qt;if(ge>=_t*_t||Math.abs(Ft)>4.4||-kt*Et-qt*wt<-2){ct.sprite.visible=!1,ct.shadow.visible=!1,ct.high=!1;continue}if(Y++,Y<=35&&ge<625)for(let ie=0;ie<3;ie++)T(ct.kit,ie);let Ee=Math.atan2(kt,qt),xe=zd(ct.heading-Ee,ct.frame),J=b1[xe],Ve=J.page,Gt=T(ct.kit,Ve);if(Gt.error&&(Gt=T("boundary",Ve),K++),!Gt.t){ct.sprite.visible=!1,ct.shadow.visible=!1,ct.high=!1;continue}let be=mt.get(ct);if(ct.high=!!be?.tex?.t,ct.high&&(Gt=be.tex,J=Dd[xe],Ut.add(ct.kit),ct.detailPost&&(ht=!0)),ct.sprite.rotation.y=Ee,ct.sprite.visible=!0,ct.shadow.visible=!0,$++,ge<tt&&(tt=ge,lt=ct.kit+"-"+ct.index+":"+xe),ct.frame!==xe||ct.m.map!==Gt.t){ct.m.map||(ct.m.needsUpdate=!0),ct.m.map=Gt.t;let{left:ie,right:Qt,top:ce,bottom:He}=J,H=ct.g.attributes.uv;H.setXY(0,ie,ce),H.setXY(1,Qt,ce),H.setXY(2,ie,He),H.setXY(3,Qt,He),H.needsUpdate=!0,ct.frame=xe,ct.atlas=J.page}let Jt=typeof B=="function"?B(ct.x,ct.z):B??[.84,.81,.82];ct.m.color.setRGB(...ct.p.shade.map((ie,Qt)=>hd.clamp(ie*Jt[Qt],0,1.4)))}l&&(e.dataset.guardDetail=ht?"high":"base"),e.dataset.guardDetailKinds=[...Ut].join(","),e.dataset.guardVisible=String($),e.dataset.guardNearest=lt||"",e.dataset.guardFailed=String(K)}function X(){let B={};for(let Y of s)B[Y.kit]=(B[Y.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(B)}return{add:A,tick:O,mount:X,posts:s}}var $M=new Map([["cabinet/-1/-1.93/8.52",[-1.48,8.52]],["cabinet/1/1.93/8.52",[1.48,8.52]],["yard/1/10.93/-14.88",[12.28,-14.88]],["southCourt:s:33.1/-1/31.17/18.70",[31.17,16.1]],["southCourt:s:33.1/1/35.03/18.70",[35.03,16.1]],["archiveCourt:n:31.1/-1/33.03/-44.74",[33.03,-42.64]],["archiveCourt:n:31.1/1/29.17/-44.74",[29.17,-42.64]],["chamberCourt/1/67.44/-15.51",[67.44,-17.61]],["upperCourt:n:75.24/-1/77.17/-95.54",[77.17,-92.94]],["upperCourt:n:75.24/1/73.31/-95.54",[73.31,-92.94]],["cross/1/139.04/-22.33",[138.51,-21.8]],["screen/1/242.77/-53.90",[243.3,-54.43]],["shinCourt/-1/242.77/-90.57",[243.3,-90.04]],["shinCourt/1/246.63/-90.57",[246.1,-90.04]],["waitingGarden:e:-131.2/-1/285.78/-129.27",[288.38,-129.27]],["waitingGarden:e:-131.2/1/285.78/-133.13",[288.38,-133.13]],["waitingCourt:e:-124/-1/285.78/-122.07",[287.13,-122.07]],["waitingCourt:e:-124/1/285.78/-125.93",[287.13,-125.93]],["formal-162:-32.900000000000006/-1/160.07/-32.12",[161.55,-33.6]],["formal-162:-32.900000000000006/1/163.93/-32.12",[165.41,-33.6]],["inner-gate/-1/160.07/7.22",[160.07,6.47]],["inner-gate/1/163.93/7.22",[163.93,6.47]],["taihe-gate/-1/160.07/397.22",[160.07,396.47]],["taihe-gate/1/163.93/397.22",[163.93,396.47]],["princes:side-1/1/412.59/111.15",[413.34,111.15]],["princes:side-2/1/435.41/111.15",[434.66,111.15]]]);function T1(n,t,e,i){return $M.get(`${n}/${t}/${e.toFixed(2)}/${i.toFixed(2)}`)??[e,i]}function A1(n,t){return(e,i,s,r,o,a)=>{let c;for(let[l,u,f]of n){let m=e-l,p=i-f;if(Math.abs(m)>=.9||Math.abs(p)>=.9)continue;let x=m*m+p*p;if(!(x>=.81)&&(c??=t(e,i,s),!(Math.abs(u-c)>=.55))){if(a===s&&Number.isFinite(r)&&Number.isFinite(o)){let _=r-l,g=o-f,d=_*_+g*g;if(d<.81&&x>=d&&Math.abs(u-t(r,o,s))<.55)continue}return!1}}return!0}}var Nd=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function Vo(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Nd(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function Ho(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Nd(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Nd(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Mc(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function C1(n){let t=Vo(n),e=n.map(s=>Ho(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,u=s-a.x,f=r-a.z,m=u*c+f*l,p=u*l-f*c;return m>=-(a.trimStart?0:.78)-o&&m<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(p)<=Mc(a)+o})}function R1(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var KM="#38575b",lu="#527875",Nr="#cfb286",$s="#e6d3ac",hu="#b77f6d",jM="#495975";function Fd(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?jM:KM,r.fillRect(0,0,i,s);let o=(p,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(p,p,i-p*2,s-p*2)};for(let[p,x,_]of[[4,$s,3],[11,Nr,5],[19,lu,10],[28,hu,4],[33,$s,1.8],[39,Nr,2],[49,$s,1.2]])o(p,x,_);function a(p,x,_,g,d,C=0){r.beginPath(),r.ellipse(p,x,_,g,0,0,Math.PI*2),r.fillStyle=d,r.fill(),C&&(r.strokeStyle=Nr,r.lineWidth=C,r.stroke())}function c(p,x,_,g,d){r.save(),r.translate(p,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-g*.88,-g*.85,-g*.69,-g*1.72,0,-g*1.97),r.bezierCurveTo(g*.76,-g*1.67,g*.8,-g*.67,0,0),r.fillStyle=d,r.fill(),r.lineWidth=1.5,r.strokeStyle=Nr,r.stroke(),r.beginPath(),r.moveTo(0,-g*.4),r.quadraticCurveTo(g*.13,-g,g*.025,-g*1.65),r.strokeStyle=$s,r.lineWidth=1,r.stroke(),r.restore()}function l(p,x,_){for(let g=0;g<8;g++)c(p,x,g*Math.PI/4,_,[$s,lu,hu,lu][g%4]);for(let g=0;g<6;g++)c(p,x,g*Math.PI/3+.15,_*.63,g%2?hu:Nr);a(p,x,_*.24,_*.24,Nr,1.7),a(p,x,_*.1,_*.1,$s)}function u(p,x,_,g=1){r.save(),r.translate(p,x),r.rotate(_),r.scale(g,g),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Nr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,lu),c(55,4,2.4,10,hu),c(23,23,2.2,10,$s),r.restore()}let f=(p,x,_,g,d=23)=>{r.beginPath(),r.roundRect(p,x,_,g,[d,d,d,d]),r.strokeStyle=$s,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let p of[70,i-70])for(let x of[81,s-81])l(p,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let p=0;p<4;p++){let x=p*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let p of[75,437])for(let x of[75,437])l(p,x,12)}for(let p=0;p<11e3;p++){let x=Math.sin(p*51.41+4.2)*9754.012%1,_=Math.sin(p*13.8+9)*5347.58%1;r.fillStyle=p%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(_)*s,p%4*.52+.36,p%3*.65+.55)}let m=new mn(e);return m.colorSpace=Le,m.anisotropy=4,m}function QM(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,f=c-o,m=Math.hypot(u,f);if(m<5e-4)return;let p=-f/m,x=u/m,_=5,g=(d,C,w)=>{let M=d*2*Math.PI/_;return[C+p*l*Math.cos(M),w+x*l*Math.cos(M),l*Math.sin(M)]};for(let d=0;d<_;d++)t(g(d,r,o),g(d+1,r,o),g(d,a,c),g(d+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ge;return s.setAttribute("position",new de(n,3)),s.computeVertexNormals(),s}function P1({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=Fd(!0),c=Fd(),l=Fd(!1,!0),u=[c,l].map(I=>i("#eadcc4",I,.83,.03,{emissive:"#d6c6ab",emissiveMap:I,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),m=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),p=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=i("#b7b7a3",r,.9),g=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),d=i("#9f826b",s,.86),C=QM();function w(I,F,D,T,A,O=3.35,{trim:X=!0,steps:B=!0,blush:Y=!1}={}){let $=Math.hypot(D-I,T-F);if($<2.1)return;let K=Math.atan2(F-T,D-I),lt=Math.cos(K),tt=Math.sin(K),ht=(ut,mt)=>[I+lt*ut+tt*mt,F-tt*ut+lt*mt],_t=(ut,mt,Ut,ct,kt,qt,Ft)=>{let[ge,Ee]=ht(ut,Ut);n(ge,mt,Ee,ct,kt,qt,Ft,K)},Et=Math.max(1,Math.ceil($/2.83)),wt=$/Et,Bt=A*2;for(let ut=0;ut<Et;ut++){let mt=(ut+.5)*wt;_t(mt,O-.032,0,wt-.062,.053,Bt-.08,u[ut%2]),_t(ut*wt+.046,O-.13,0,.146,.212,Bt+.12,x),_t(ut*wt+.046,O-.237,0,.093,.037,Bt+.1,g);for(let Ut of[-1,1]){let ct=Ut*(A-.094),kt=Math.min(.59,(wt-.35)*.27);_t(mt,O-.2,ct,wt-.17,.225,.07,f);for(let qt of[-1,1])_t(mt+qt*(wt*.5-.176),O-.36,ct,.103,.38,.2,p),_t(mt+qt*(wt*.5-.176),O-.503,ct,.168,.085,.23,g);if(X)for(let qt of[-1,0,1]){let[Ft,ge]=ht(mt+qt*kt,ct);t(Ft,O-.495,ge,kt*.89,.158,.52,g,K,C)}}}for(let ut of[-1,1]){let mt=ut*(A+.006);_t($/2,O-.087,mt,$-.08,.075,.103,g),_t($/2,O-.34,mt,$-.1,.076,.112,Y?m:x),X&&_t($/2,O-.598,mt,$-.16,.053,.088,d)}}function M(I,F,D=3.38,T=!1){n(I,.133,F,.39,.244,.39,_),e(I,(D+.24)*.5,F,.124,D-.24,T?p:m),n(I,D-.16,F,.31,.167,.35,x),n(I,D-.035,F,.39,.085,.42,g)}function G(I,F,D,T,A=3.35){let O=Math.min(D-.21,1.56),X=2*O;n(I,A-.032,F,X,.053,X,u[0]);for(let[B,[Y,$,K]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(I+Y*O,A-.084,F+$*O,X+.07,.08,.105,g,K),!T[B]){n(I+Y*(D-.22),A-.18,F+$*(D-.22),2*D-.43,.22,.11,f,K);for(let lt of[-1,0,1])t(I+Y*(D-.25)+$*lt*.67,A-.37,F+$*(D-.25)-Y*lt*.67,.61,.151,.48,g,K,C)}}return{segment:w,column:M,corner:G,finish:{stone:[_],red:[m],wood:[d],cool:[p,x],paint:[...u,f,g]}}}function I1({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,g,d)=>s[x].push(..._,...g,...d),o=(x,_,g,d,C)=>{r(x,_,g,d),r(x,d,g,C)},a=Math.PI*2,c=(x,_,g)=>[Math.cos(_)*x,g,Math.sin(_)*x];function l(x,_,g=6,d=Math.PI/6){for(let C=1;C<_.length;C++)for(let w=0;w<g;w++){let M=w*a/g+d,G=(w+1)*a/g+d,[I,F]=_[C-1],[D,T]=_[C];o(x,c(F,M,I),c(T,M,D),c(F,G,I),c(T,G,D))}for(let[C,[w,M]]of _.entries())if(C===0||C===_.length-1)for(let G=0;G<g;G++){let I=c(M,G*a/g+d,w),F=c(M,(G+1)*a/g+d,w);C===0?r(x,[0,w,0],I,F):r(x,[0,w,0],F,I)}}function u(x,_,g,d,C=5){let w=g.map((O,X)=>O-_[X]),M=Math.hypot(...w);if(M<1e-4)return;for(let O=0;O<3;O++)w[O]/=M;let G=Math.abs(w[1])<.9?[0,1,0]:[1,0,0],I=(O,X)=>[O[1]*X[2]-O[2]*X[1],O[2]*X[0]-O[0]*X[2],O[0]*X[1]-O[1]*X[0]],F=I(w,G),D=Math.hypot(...F);for(let O=0;O<3;O++)F[O]/=D;let T=I(w,F),A=(O,X)=>X.map((B,Y)=>B+d*(F[Y]*Math.cos(O*a/C)+T[Y]*Math.sin(O*a/C)));for(let O=0;O<C;O++)o(x,A(O,_),A(O+1,_),A(O,g),A(O+1,g))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,g=(x+1)*a/6+Math.PI/6;u("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let d=(C,w)=>{let M=c(f,_,w),G=c(f,g,w),I=M.map((F,D)=>F+(G[D]-F)*C);return I[0]*=1.006,I[2]*=1.006,I};for(let[C,w]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let M=(C+w)/2;u("metal",d(C,2.84),d(M,2.97),.009,4),u("metal",d(M,2.97),d(w,2.84),.009,4),u("metal",d(C,2.84),d(M,2.74),.009,4),u("metal",d(M,2.74),d(w,2.84),.009,4)}for(let[C,w,M]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",d(C,2.24),d(C,M),.009,4),u("metal",d(C,M),d(w,2.24),.009,4);for(let[C,w,M,G]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(M,_,C),c(G,_+.12,w),.049),u("metal",c(M-.014,_,C+.022),c(G-.017,_+.12,w+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,g=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let d=1;d<g.length;d++){let[C,w]=g[d],[M,G]=g[d-1];u("gold",c(M,_,G),c(C,_,w),d<4?.031:.034,6)}}let m={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},p=Object.entries(s).map(([x,_])=>{let g=new Ge,d=[];for(let C=0;C<_.length;C+=3)d.push(_[C]+_[C+2],_[C+1]);return g.setAttribute("position",new de(_,3)),g.setAttribute("uv",new de(d,2)),g.computeVertexNormals(),[g,m[x]]});return(x,_,g=0)=>{for(let[d,C]of p)n(x,g,_,.86,.86,.86,C,0,d)}}function L1({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,m,p,x,_)=>i[f].push(...m,...p,...x,...x,...p,..._),r=(f,m,p)=>[Math.cos(m)*f,p,Math.sin(m)*f],o=Math.PI*2;function a(f,m,p=6,x=Math.PI/6){for(let _=1;_<m.length;_++)for(let g=0;g<p;g++){let d=g*o/p+x,C=(g+1)*o/p+x,[w,M]=m[_-1],[G,I]=m[_];s(f,r(M,d,w),r(I,d,G),r(M,C,w),r(I,C,G))}}function c(f,m,p,x,_=5){let g=p.map((D,T)=>D-m[T]),d=Math.hypot(...g);if(d<1e-4)return;for(let D=0;D<3;D++)g[D]/=d;let C=Math.abs(g[1])<.9?[0,1,0]:[1,0,0],w=(D,T)=>[D[1]*T[2]-D[2]*T[1],D[2]*T[0]-D[0]*T[2],D[0]*T[1]-D[1]*T[0]],M=w(g,C),G=Math.hypot(...M);for(let D=0;D<3;D++)M[D]/=G;let I=w(g,M),F=(D,T)=>T.map((A,O)=>A+x*(M[O]*Math.cos(D*o/_)+I[O]*Math.sin(D*o/_)));for(let D=0;D<_;D++)s(f,F(D,m),F(D+1,m),F(D,p),F(D+1,p))}for(let f=0;f<5;f++)for(let m=0;m<8;m++){let p=m*o/8,x=(m+1)*o/8,_=g=>[f%2?0:Math.cos(g)*.018,-.028-f*.049+Math.sin(g)*.033,f%2?Math.cos(g)*.018:0];c("frame",_(p),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let m=f*o/6+Math.PI/6,p=(f+1)*o/6+Math.PI/6;c("frame",r(.289,m,-.967),r(.324,m,-.353),.023),c("gilt",r(.313,m,-.94),r(.345,m,-.389),.0085);let x=(M,G,I=.324)=>{let F=r(I,m,G),D=r(I,p,G);return F.map((T,A)=>T+(D[A]-T)*M)};for(let[M,G]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let I=(M+G)*.5;c("gilt",x(M,-.345),x(I,-.306),.006,4),c("gilt",x(I,-.306),x(G,-.345),.006,4),c("gilt",x(M,-.96),x(I,-.919,.296),.006,4),c("gilt",x(I,-.919,.296),x(G,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let M=1;M<_.length;M++)c("gilt",r(_[M-1][0],m,_[M-1][1]),r(_[M][0],m,_[M][1]),.015,5);let[g,d,C]=r(.423,m,-.383),w=M=>[g,M,C];c("thread",w(d),w(-1.04),.007,5),c("gilt",w(-.735),w(-.695),.015,6),c("thread",w(-.891),w(-.73),.022,6),c("gilt",w(-1.022),w(-.985),.015,6),c("thread",w(-1.283),w(-1.015),.023,8);for(let M=0;M<5;M++)c("thread",[g+Math.cos(M*o/5)*.021,-1.272,C+Math.sin(M*o/5)*.021],[g+Math.cos(M*o/5)*.024,-1.309,C+Math.sin(M*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([f,m])=>{let p=new Ge,x=[];for(let _=0;_<m.length;_+=3)x.push(m[_]+m[_+2],m[_+1]);return p.setAttribute("position",new de(m,3)),p.setAttribute("uv",new de(x,2)),p.computeVertexNormals(),[p,l[f]]});return(f,m,p=3.98)=>{for(let[x,_]of u)n(f,p,m,.89,.89,.89,_,0,x)}}var tb={paving:["paving","#b0a695","#898478",.59,.88,4.9],stone:["stone","#b1a08a","#938f87",.47,.84,2.1],plaster:["limewash","#c6b7a3","#b29e8a",.67,.95,3.8],oxide:["limewash","#a46b55","#b29e8a",.42,.9,3.8],lacquer:["lacquer","#946057","#876a58",.46,.75,2.7],timber:["lacquer","#745e4c","#876a58",.41,.84,3.1],coolWood:["lacquer","#657974","#876a58",.24,.84,2.5],slate:["ceramic","#66706e","#707d7c",.48,.76,2.9],glazed:["ceramic","#bb914e","#707d7c",.3,.65,2.5]},z1={day:{sky:["#8e9db0","#b1b8bd","#d3c5ae","#a19588","#686878"],fog:"#adb0b3",hemi:"#eee5d8",ground:"#938270",sun:"#fff0cd",ambient:"#e9d4bf",power:1.75,hemiPower:1.43,ambientPower:.26,near:.58,exposure:1.12,lamp:.18,guard:[.96,.935,.912],sunAt:[-15,24,12],plant:"#b9b6a4"},dusk:{sky:["#626a8a","#8d8193","#e5b29a","#9b7c88","#53566d"],fog:"#8c8190",hemi:"#ddd0d6",ground:"#76636e",sun:"#ffc58e",ambient:"#b8a7b9",power:1.28,hemiPower:1.13,ambientPower:.22,near:.47,exposure:1.12,lamp:.59,guard:[.87,.8,.83],sunAt:[-17,12,8],plant:"#9892a2"},night:{sky:["#233251","#3a4965","#68708b","#4a4b67","#353950"],fog:"#475670",hemi:"#aab9da",ground:"#675f72",sun:"#a0afd2",ambient:"#c0b9d1",power:.56,hemiPower:.87,ambientPower:.21,near:.38,exposure:1.16,lamp:1,guard:[.7,.74,.85],sunAt:[-12,21,10],plant:"#777e99"}},eb={plaza:1,royal:.9,ladies:.54,residence:.48,garden:.27,service:0},Li=1024,nb=Math.PI*2,Fr=(n,t)=>(n-t.x0)*Li/(t.x1-t.x0),Or=(n,t)=>(n-t.z0)*Li/(t.z1-t.z0);function Od(n,t,e,i,s=0){n.fillStyle=i,n.fillRect(Fr(e.x0-s,t),Or(e.z0-s,t),Fr(e.x1+s,t)-Fr(e.x0-s,t),Or(e.z1+s,t)-Or(e.z0-s,t))}function ib({bounds:n,grounds:t,legacyCover:e=[],extra:i=[],lamps:s=[]}){let r=document.createElement("canvas");r.width=r.height=Li;let o=r.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,0,85)",o.fillRect(0,0,Li,Li);for(let f of[...i,...t.courts]){let m=Math.round((eb[f.style]??.36)*255);Od(o,n,f.b,`rgb(0,0,${m})`,1.5)}o.globalCompositeOperation="lighter";let a=Vo(t.galleries);for(let f of a.values())Od(o,n,{x0:f.x-f.r,z0:f.z-f.r,x1:f.x+f.r,z1:f.z+f.r},"rgb(187,0,0)");for(let f of t.galleries){let m=Ho(f,a);if(m.L<.56)continue;let p=(m.a-m.x)/m.L,x=(m.b-m.z)/m.L,_=Mc(m),g=m.trimStart?0:.73,d=m.trimEnd?0:.73,C=[[m.x-p*g-x*_,m.z-x*g+p*_],[m.a+p*d-x*_,m.b+x*d+p*_],[m.a+p*d+x*_,m.b+x*d-p*_],[m.x-p*g+x*_,m.z-x*g-p*_]];o.fillStyle="rgb(187,0,0)",o.beginPath();for(let[w,[M,G]]of C.entries())o[w?"lineTo":"moveTo"](Fr(M,n),Or(G,n));o.closePath(),o.fill()}for(let f of e)Od(o,n,f,"rgb(173,0,0)");for(let[f,m,p,x=1]of s){let _=Fr(f,n),g=Or(m,n),d=Fr(f+p,n)-_,C=Or(m+p,n)-g;o.save(),o.translate(_,g),o.scale(d,C);let w=o.createRadialGradient(0,0,0,0,0,1);w.addColorStop(0,`rgba(0,239,0,${x})`),w.addColorStop(.38,`rgba(0,168,0,${x*.72})`),w.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=w,o.beginPath(),o.arc(0,0,1,0,nb),o.fill(),o.restore()}let c=o.getImageData(0,0,Li,Li).data,l=new mn(r);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=li,l.magFilter=li;function u(f,m){let p=Math.max(0,Math.min(Li-1.00001,Fr(f,n)-.5)),x=Math.max(0,Math.min(Li-1.00001,Or(m,n)-.5)),_=Math.floor(p),g=Math.floor(x),d=p-_,C=x-g,w=(g*Li+_)*4;return[0,1,2].map(M=>((c[w+M]*(1-d)+c[w+4+M]*d)*(1-C)+(c[w+Li*4+M]*(1-d)+c[w+Li*4+4+M]*d)*C)/255)}return{texture:l,sample:u}}function sb(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);for(let[a,c]of[0,.28,.49,.59,1].entries())i.addColorStop(c,n.sky[a]);e.fillStyle=i,e.fillRect(0,0,512,256);let s=174,r=()=>(s=1664525*s+1013904223>>>0)/4294967296;for(let a=0;a<130;a++){let c=r()*512,l=56+r()*74,u=16+r()*53,f=e.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,a%5?"#fff3df08":"#75839c13"),f.addColorStop(1,"#ffffff00"),e.save(),e.translate(c,l),e.scale(u,2+r()*7),e.fillStyle=f,e.fillRect(-1,-1,2,2),e.restore()}let o=new mn(t);return o.colorSpace=Le,o.mapping=Zs,o}function D1(n,t,e,i,{phase:s="day",enabled:r=!0}={}){let o=z1[s]??z1.day,a={value:0},c={value:o.lamp},l={value:null},u={value:new Oe},f=new Map,m=[],p=e.querySelector("#finish-compare"),x=r,_=!1,g=null,d=null,C=null,w=null,M=[.84,.81,.82],G=new Map;function I($,K){for(let lt of K.flat().filter(Boolean))f.has(lt)||f.set(lt,$)}function F($){$&&!m.some(K=>K[0]===$)&&m.push([$,$.emissiveIntensity])}function D($,K,lt){let tt=tb[K],ht=tt??["paving","#ffffff","#898478",0,.86,5],_t=$.onBeforeCompile;$.onBeforeCompile=function(Et,wt){_t&&_t.call($,Et,wt),Object.assign(Et.uniforms,{courtActive:a,courtLampPower:c,courtField:l,courtBounds:u,courtColor:{value:new ue(ht[1])},courtReference:{value:new ue(ht[2])},courtDetail:{value:lt[ht[0]]},courtValues:{value:new j(ht[3],ht[4],1/ht[5])},courtRole:{value:K==="plaster"||K==="oxide"?1:K==="paving"?2:K==="grass"?3:0}}),Et.vertexShader=`varying vec3 vCourtWorld;
`+Et.vertexShader.replace("#include <project_vertex>",`
    vec4 cw = vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      cw = instanceMatrix*cw;
    #endif
    vCourtWorld=(modelMatrix*cw).xyz;
    #include <project_vertex>`),Et.fragmentShader=`varying vec3 vCourtWorld; uniform float courtActive,courtLampPower,courtRole; uniform vec4 courtBounds; uniform vec3 courtColor,courtReference,courtValues; uniform sampler2D courtDetail,courtField; vec3 courtFieldValue;
`+Et.fragmentShader,Et.fragmentShader=Et.fragmentShader.replace("#include <map_fragment>",`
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
    }`),Et.fragmentShader=Et.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    if(courtActive>0.5&&courtValues.x>0.001)roughnessFactor=mix(roughnessFactor,courtValues.y,courtValues.x);`),Et.fragmentShader=Et.fragmentShader.replace("#include <opaque_fragment>",`
    if(courtActive>0.5){
      float shade=courtFieldValue.r*(1.0-smoothstep(2.4,4.4,vCourtWorld.y));
      float hearth=courtFieldValue.g*courtLampPower;
      outgoingLight*=mix(vec3(1.),vec3(.73,.76,.80),shade);
      outgoingLight+=diffuseColor.rgb*vec3(.32,.20,.095)*hearth;
    }
    #include <opaque_fragment>`)},$.customProgramCacheKey=()=>"palace-finish-registered-v1",$.needsUpdate=!0}function T(){if(!d||!_)return;a.value=x?1:0,e.dataset.palaceFinish=x?"ready":"original",p&&(p.setAttribute("aria-pressed",String(x)),p.textContent=x?"\u041D\u043E\u0432\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435":"\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435");let{hemi:$,ambient:K,moon:lt,interior:tt,warm:ht,outdoor:_t}=d,Et=o;if(x){t.background=w,t.fog.color.set(Et.fog),n.toneMappingExposure=Et.exposure,$.color.set(Et.hemi),$.groundColor.set(Et.ground),$.intensity=Et.hemiPower,K.color.set(Et.ambient),K.intensity=Et.ambientPower,lt.color.set(Et.sun),lt.intensity=Et.power,tt.intensity=Et.near,ht.intensity=Et.near*.69,_t.intensity=0;for(let[wt,Bt]of m)wt.emissiveIntensity=Bt*(.25+.85*Et.lamp)}else{t.background=C.bg,t.fog.color.copy(C.fog),n.toneMappingExposure=C.exposure;for(let[Bt,{color:ut,ground:mt,power:Ut}]of Object.entries(C.lights)){let ct=d[Bt];ct.color.copy(ut),mt&&ct.groundColor.copy(mt),ct.intensity=Ut}_t.intensity=e.dataset.groundsZone?.84:0,lt.position.copy(C.sunPosition),lt.target.position.copy(C.sunTarget);let wt=lt.shadow.camera;Object.assign(wt,C.shadow),wt.updateProjectionMatrix(),lt.target.updateMatrixWorld(!0),n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0);for(let[Bt,ut]of m)Bt.emissiveIntensity=ut}O=null}async function A($,K){d=K,C={bg:t.background,fog:t.fog.color.clone(),exposure:n.toneMappingExposure,sunPosition:d.moon.position.clone(),sunTarget:d.moon.target.position.clone(),shadow:Object.fromEntries(["left","right","bottom","top","near","far"].map(lt=>[lt,d.moon.shadow.camera[lt]])),lights:Object.fromEntries(Object.entries(d).map(([lt,tt])=>[lt,{color:tt.color.clone(),ground:tt.groundColor?.clone(),power:tt.intensity}]))},e.dataset.palaceFinish="loading";try{let lt=Object.fromEntries(await Promise.all(["paving","stone","limewash","lacquer","ceramic"].map(async ht=>{let _t=await i.loadAsync("./textures/guard-pilot/"+ht+".webp");return _t.colorSpace=Le,_t.wrapS=_t.wrapT=ai,_t.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),[ht,_t]})));g=ib($),l.value=g.texture;let tt=$.bounds;u.value.set(tt.x0,tt.z0,1/(tt.x1-tt.x0),1/(tt.z1-tt.z0));for(let[ht,_t]of f)D(ht,_t,lt);w=sb(o),_=!0,T(),e.dataset.palaceMaterialCount=String(f.size),e.dataset.palaceLightPhase=s,p&&new URLSearchParams(location.search).get("preview")==="finish"&&(p.hidden=!1,p.onclick=()=>{x=!x,T()})}catch(lt){e.dataset.palaceFinish="fallback",console.warn("Palace surfaces kept in their original finish.",lt)}}let O=null;function X($,K){if(!_||!x)return;let lt=d.moon,tt=Math.round($/10)*10,ht=Math.round(K/10)*10;if(O?.[0]===tt&&O?.[1]===ht)return;O=[tt,ht];let[_t,Et,wt]=o.sunAt;if(lt.position.set(tt+_t,Et,ht+wt),lt.target.position.set(tt,0,ht),lt.target.updateMatrixWorld(!0),n.shadowMap.enabled){let Bt=lt.shadow.camera;Bt.left=-17,Bt.right=17,Bt.bottom=-17,Bt.top=17,Bt.near=.5,Bt.far=57,Bt.updateProjectionMatrix(),n.shadowMap.needsUpdate=!0}}function B($,K){if(!_||!x)return M;let lt=$+":"+K;if(G.has(lt))return G.get(lt);let[tt,ht]=g.sample($,K),_t=ht*o.lamp,Et=o.guard.map((wt,Bt)=>Math.min(1.15,wt*(1-tt*[.235,.218,.193][Bt])+_t*[.26,.15,.06][Bt]));return G.set(lt,Et),Et}function Y(){return _&&x?o.plant:"#b7bcc5"}return{register:I,fixture:F,start:A,update:X,tone:B,plantColor:Y,isActive:()=>_&&x}}var zi=.16,Bd=3.54,rb=n=>n.pavilion?1.14:.68;function N1(n){let t=Mc(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=rb(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function Wo(){return{v:[],idx:[],uv:[]}}function Br(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var U1=([n,t,e])=>[n/2.5,-e/2.5];function F1(n){let t=N1(n),e={top:Wo(),underside:Wo(),fascia:Wo()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,m,p,x=0)=>[r+i*f-s*m,Bd+p-x,o+s*f+i*m],u=0;for(let f=1;f<t.length;f++){let[m,p]=t[f-1],[x,_]=t[f],g=u;u+=Math.hypot(x-m,_-p);let d=w=>[l(a,m,p,w),l(a,x,_,w),l(c,x,_,w),l(c,m,p,w)],C=[[a/2.5,g/2.5],[a/2.5,u/2.5],[c/2.5,u/2.5],[c/2.5,g/2.5]];Br(e.top,d(0),C),Br(e.underside,d(zi),C,!0);for(let[w,M,G]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])M||Br(e.fascia,[l(w,m,p),l(w,x,_),l(w,x,_,zi),l(w,m,p,zi)],[[m,p],[x,_],[x,_-zi],[m,p-zi]],G)}for(let f of[0,t.length-1]){let[m,p]=t[f];Br(e.fascia,[l(a,m,p),l(c,m,p),l(c,m,p,zi),l(a,m,p,zi)],[[a,0],[c,0],[c,-zi],[a,-zi]],f!==0)}return e}function O1({x:n,z:t,r:e,arms:i}){let s={top:Wo(),underside:Wo(),fascia:Wo()},r=[n,Bd+.68,t],o=c=>[c[0],c[1]-zi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,u]]of a.entries()){let f=i[c],m=f?N1({w:f}):[[-e,0],[e,0]];m[0][0]>-e+.001&&m.unshift([-e,0]),m.at(-1)[0]<e-.001&&m.push([e,0]);let p=m.map(([x,_])=>[n+l*e+u*x,Bd+_,t+u*e-l*x]);for(let x=1;x<p.length;x++){let _=p[x-1],g=p[x],d=[_,g,r];Br(s.top,d,d.map(U1)),Br(s.underside,d.map(o),d.map(U1),!0),(!f||m[x-1][0]<-f-.745||m[x][0]>f+.745)&&Br(s.fascia,[_,o(_),o(g),g],[[0,0],[0,zi],[1,zi],[1,0]])}}return s}function bc(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],f=(l+u)/2,m=null;for(let p=1;p<=s.length;p++){let x=(s[p-1]+s[p])/2,_=p<s.length&&n.some(g=>a(x,f,g))&&!t.some(g=>a(x,f,g));_&&m===null&&(m=s[p-1]),!_&&m!==null&&(o.push({x0:m,x1:s[p-1],z0:l,z1:u}),m=null)}}return o}function B1(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:f,shutGate:m,door:p,streetLamp:x,galleryLamp:_,ladiesStyle:g,guardModel:d,red:C,plinth:w,pavingMat:M,scene:G,addGardenPondLife:I,fullTrees:F,rockShape:D,finish:T}=n,A=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),O=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),X=M,B=r("#aa9f89",o,.89),Y=r("#d0c3a6",o,.86),$=r("#874e42",o,.96),K=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),lt=r("#bb674a",a,.76),tt=r("#534731",o,.86),ht=r("#8e7042",a,.72),_t=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Et=r("#8f7045",o,.84),wt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),Bt=r("#2d2424",a,.96),ut=r("#674d3d",a,.92),mt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),Ut=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),ct=r("#4d4438",a,1),kt=["#455c45","#54684c","#69765a","#747851"].map(y=>r(y,null,1)),qt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),Ft=(y,b,E,U)=>{let W=[],q=[];for(let et of bc(y,b)){let nt=W.length/3;W.push(et.x0,E,et.z0,et.x0,E,et.z1,et.x1,E,et.z0,et.x1,E,et.z1),q.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}W.length&&s(W,q,U)},ge=ae.water.map(y=>y.b),Ee=ae.paths.concat(ae.courts.filter(y=>y.style!=="garden").map(y=>y.b)),xe=[...ae.reserves,...ge,...ae.lawns],J=bc(Ee,[...xe,...ae.formal.paving]),Ve=r("#696b6c",X.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});if(T){let y={paving:[Ve],stone:[B,Y],oxide:[$],lacquer:[K,lt],timber:[ut,_t,ht,Bt,ct],coolWood:[mt],slate:[tt,Et],glazed:[wt],grass:[A,O],plain:[...kt,qt]};for(let[b,E]of Object.entries(y))T.register(b,E);T.fixture(Ut)}Ft(J,[],-.008,X),Ft(ae.formal.paving,xe,-.009,Ve),Ft(ae.thresholds.flatMap(y=>y.line.slice(1).map(([b,E],U)=>{let[W,q]=y.line[U];return{x0:Math.min(b,W)-(b===W?1.31:0),x1:Math.max(b,W)+(b===W?1.31:0),z0:Math.min(E,q)-(E===q?1.31:0),z1:Math.max(E,q)+(E===q?1.31:0)}})),[],.001,X),Ft(ae.lawns,ae.reserves,-.017,O),Ft([$c],[...ae.reserves,...ge],-.057,A);let Gt=(y,b,E,U,W,q,et,nt)=>{let pt=Math.hypot(E-y,U-b);pt>.005&&t((y+E)/2,et+W/2,(b+U)/2,pt,W,q,nt,Math.atan2(b-U,E-y))};function be(y){let b=y.h>5,E=y.h,U=y.d;if(Gt(y.x,y.z,y.a,y.b,E-.5,U,.02,$),Gt(y.x,y.z,y.a,y.b,b?1.16:.65,U+.18,.02,B),Gt(y.x,y.z,y.a,y.b,.13,U+.26,E-.61,ut),Gt(y.x,y.z,y.a,y.b,b?.38:.19,U+.49,E-.45,tt),b){let W=Math.max(1,Math.ceil(Math.hypot(y.a-y.x,y.b-y.z)/18));for(let q=0;q<W;q++){let et=(q+.52)/W,nt=y.x+(y.a-y.x)*et,pt=y.z+(y.b-y.z)*et;t(nt,E-.16,pt,.94,.33,.94,$)}}}for(let y of ae.walls)y.umen||be(y);let Jt=ae.reserves,ie=[...new Set(Jt.flatMap(y=>[y.x0,y.x1]))].sort((y,b)=>y-b),Qt=[...new Set(Jt.flatMap(y=>[y.z0,y.z1]))].sort((y,b)=>y-b),ce=(y,b)=>Jt.some(E=>y>E.x0&&y<E.x1&&b>E.z0&&b<E.z1);function He(y,b,E,U){let W=[];for(let{line:et}of ae.thresholds)for(let nt=1;nt<et.length;nt++){let[pt,rt]=et[nt-1],[ft,Mt]=et[nt];U&&pt===ft&&Math.min(rt,Mt)<=y&&Math.max(rt,Mt)>=y&&W.push(pt),!U&&rt===Mt&&Math.min(pt,ft)<=y&&Math.max(pt,ft)>=y&&W.push(rt)}let q=b;for(let et of W.filter(nt=>nt>b-1.6&&nt<E+1.6).sort((nt,pt)=>nt-pt)){let nt=Math.min(E,et-1.72);nt>q&&(U?Gt(q,y,nt,y,2.4,.51,0,$):Gt(y,q,y,nt,2.4,.51,0,$)),q=Math.max(q,et+1.72)}E>q&&(U?(Gt(q,y,E,y,2.4,.51,0,$),Gt(q,y,E,y,.17,.73,2.42,tt)):(Gt(y,q,y,E,2.4,.51,0,$),Gt(y,q,y,E,.17,.73,2.42,tt)))}for(let y of ie)for(let b=1;b<Qt.length;b++){let E=Qt[b-1],U=Qt[b],W=(E+U)/2;ce(y-.01,W)!==ce(y+.01,W)&&He(y,E,U,!1)}for(let y of Qt)for(let b=1;b<ie.length;b++){let E=ie[b-1],U=ie[b],W=(E+U)/2;ce(W,y-.01)!==ce(W,y+.01)&&He(y,E,U,!0)}function H(y,b,E,U,W,q,et,nt=0,pt=!1,rt=!1){let ft=U*.5;for(let Mt of[-1,1]){let Rt=ft+.67,Dt=ft*.44,Ct=(Ue,Ne)=>[y+Math.sin(nt)*Mt*Ue,Ne,b+Math.cos(nt)*Mt*Ue],[yt,vt,bt]=Ct((Rt+Dt)/2,W+q*.26),[$t,ve,he]=Ct(Dt/2,W+q*.76);e(yt,vt,bt,E+1.6,.24,Math.hypot(Rt-Dt,q*.52)+.08,et,nt,u,Mt*Math.atan2(q*.52,Rt-Dt)),e($t,ve,he,E+.98,.24,Math.hypot(Dt,q*.48)+.09,et,nt,u,Mt*Math.atan2(q*.48,Dt));let[ye,_e,$e]=Ct(Rt-.03,W+.045);if(t(ye,_e,$e,E+1.63,.18,.17,ht,nt),pt){let Ue=Math.max(8,Math.min(96,Math.ceil(E/1.05)));for(let Ne=0;Ne<Ue;Ne++){let Re=(Ne+.5-Ue/2)*(E+.7)/Ue,ui=Math.cos(nt)*Re,Kn=-Math.sin(nt)*Re;e(yt+ui,vt+.13,bt+Kn,.055,.04,Math.hypot(Rt-Dt,q*.52),Et,nt,u,Mt*Math.atan2(q*.52,Rt-Dt)),e($t+ui,W+q*.76+.13,he+Kn,.055,.04,Math.hypot(Dt,q*.48),Et,nt,u,Mt*Math.atan2(q*.48,Dt))}}for(let Ue of[-1,1]){let Ne=ye+Ue*(E+.98)*.5*Math.cos(nt),Re=$e-Ue*(E+.98)*.5*Math.sin(nt);e(Ne,W+.225,Re,.52,.22,.33,ht,nt,u,0,.24*Ue)}}if(t(y,W+q+.12,b,E+1.12,.24,.25,ht,nt),rt){let Mt=Math.cos(nt),Rt=Math.sin(nt);for(let Dt of[-1,1]){let Ct=Dt*(E*.5-.045),yt=[],vt=[];for(let[$t,ve]of[[-ft,-.17],[ft,-.17],[ft,.14*q],[ft*.44,.52*q],[0,q],[-ft*.44,.52*q],[-ft,.14*q]])yt.push(y+Ct*Mt+$t*Rt,W+ve,b-Ct*Rt+$t*Mt),vt.push(($t+ft)/3,(ve+.17)/3);let bt=[];for(let $t=1;$t<6;$t++)bt.push(...Dt>0?[0,$t+1,$t]:[0,$t,$t+1]);s(yt,bt,K,vt)}}}function P(y,b,E,U,W){Gt(y,b,E,U,.16,.28,W+.71,Y),Gt(y,b,E,U,.14,.27,W+.1,B);let q=Math.max(1,Math.ceil(Math.hypot(E-y,U-b)/3.2));for(let et=0;et<=q;et++){let nt=et/q,pt=y+(E-y)*nt,rt=b+(U-b)*nt;t(pt,W+.43,rt,.21,.84,.21,Y),t(pt,W+.88,rt,.28,.14,.28,B)}}for(let y of ae.terraces){let{top:b,h:E,ramps:U}=y,W=(b.x0+b.x1)/2,q=(b.z0+b.z1)/2,et=b.x1-b.x0,nt=b.z1-b.z0,pt=y.id.startsWith("outer");for(let rt=0;rt<3;rt++){let ft=(2-rt)*(pt?1.18:.32),Mt=(rt+.5)*E/3;if(t(W,Mt,q,et+ft,E/3-.016,nt+ft,pt||rt===1?Y:B),pt)for(let Rt of[-1,1]){let Dt=q+Rt*(nt+ft)*.5,Ct=W+Rt*(et+ft)*.5;Gt(W-(et+ft)*.5,Dt,W+(et+ft)*.5,Dt,.112,.24,Mt+E/6-.09,B),Gt(Ct,q-(nt+ft)*.5,Ct,q+(nt+ft)*.5,.112,.24,Mt+E/6-.09,B);for(let yt=0;yt<Math.floor(et/4.2);yt++){let vt=W-et*.47+(yt+.5)*4.2;t(vt,Mt-.08,Dt+Rt*.021,3.54,.43,.06,Y),t(vt,Mt-.3,Dt+Rt*.04,3.68,.041,.086,B)}}}Ft([b],[],E+.012,X);for(let rt of[b.x0+.14,b.x1-.14])P(rt,b.z0+.12,rt,b.z1-.12,E);for(let{face:rt,b:ft}of U){let Mt=rt==="s"?b.z1-.13:b.z0+.13;P(b.x0+.13,Mt,ft.x0-.15,Mt,E),P(ft.x1+.15,Mt,b.x1-.13,Mt,E);let Rt=ft.z1-ft.z0,Dt=Math.ceil(E/.155);for(let yt=0;yt<Dt;yt++){let vt=(yt+.5)/Dt,bt=(yt+1)*E/Dt,$t=rt==="s"?ft.z1-vt*Rt:ft.z0+vt*Rt;t(W,bt/2,$t,ft.x1-ft.x0,bt,Rt/Dt-.014,Y)}for(let yt of[ft.x0+.09,ft.x1-.09]){let vt=(rt==="s"?1:-1)*Math.atan2(E,Rt);e(yt,E/2+.63,(ft.z0+ft.z1)/2,.23,.17,Math.hypot(E,Rt),Y,0,u,vt);for(let bt=0;bt<5;bt++){let $t=bt/5,ve=rt==="s"?ft.z1-$t*Rt:ft.z0+$t*Rt;t(yt,$t*E+.29,ve,.21,.6,.21,B)}}let Ct=rt==="s"?ft.z1+1.5:ft.z0-1.5;for(let yt of[-1,1])d([W,Ct,rt==="s"?0:Math.PI,1],yt,{id:"formal-"+W+":"+Ct})}for(let{face:rt,b:ft}of y.joins||[]){let Mt=rt==="s"?b.z1-.13:b.z0+.13;P(b.x0+.13,Mt,ft.x0-.15,Mt,E),P(ft.x1+.15,Mt,b.x1-.13,Mt,E)}}for(let{b:y,h0:b,h1:E}of ae.formal.links){let U=y.x1-y.x0,W=(y.x0+y.x1)*.5,q=Math.max(1,Math.ceil(Math.abs(E-b)/.145)),et=(y.z1-y.z0)/q;for(let nt=0;nt<q;nt++){let pt=b+(E-b)*(nt+.5)/q,rt=y.z0+(nt+.5)*et;t(W,pt*.5-.028,rt,U,pt+.008,et-.003,Y),Ft([{x0:y.x0+.09,x1:y.x1-.09,z0:rt-et*.5+.002,z1:rt+et*.5-.002}],[],pt+.012,X)}for(let nt of[y.x0+.12,y.x1-.12]){let pt=E-b,rt=y.z1-y.z0,ft=-Math.atan2(pt,rt);e(nt,(b+E)*.5+.81,(y.z0+y.z1)*.5,.24,.135,Math.hypot(rt,pt),Y,0,u,ft);let Mt=Math.ceil(rt/2.5);for(let Rt=0;Rt<=Mt;Rt++){let Dt=Rt/Mt,Ct=y.z0+Dt*rt,yt=b+Dt*pt;t(nt,yt+.412,Ct,.24,.808,.24,Y),t(nt,yt+.9,Ct,.3,.13,.3,B)}}}let{level:it,segments:St,stairs:Tt,corners:xt}=ae.patrol,Wt=r("#a78369",o,.91),It=r("#b7a08a",o,.82),Ot=(y,b,E,U,W,q=.31)=>Gt(y,b,E,U,.128,q,W,It),te=(y,b,E)=>y.axis==="x"?[b,y.wall+y.inward*E]:[y.wall+y.inward*E,b],At=(y,b,E,U)=>t((y.x0+y.x1)*.5,b,(y.z0+y.z1)*.5,y.x1-y.x0,E,y.z1-y.z0,U),Yt=(y,b,E,U,W=!1)=>{if(E-b<.08)return;let q=te(y,b,U),et=te(y,E,U);Gt(...q,...et,W?.68:.76,W?.44:.35,it,$),Ot(...q,...et,it+(W?.68:.76),W?.57:.43)};for(let y of St){let{lo:b,hi:E,b:U}=y;At(U,it-.12,.237,Wt),Yt(y,b-1.58,E+1.58,-1.55,!0);for(let q=b+1.8;q<E-.6;q+=3.05){let[et,nt]=te(y,q,-1.55),pt=y.axis==="x";t(et,it+.91,nt,pt?1.26:.51,.46,pt?.51:1.26,$),t(et,it+1.16,nt,pt?1.35:.6,.105,pt?.6:1.35,It)}let W=b+1.56;for(let q of Tt.filter(et=>et.wall===y.wall&&et.axis===y.axis).sort((et,nt)=>et.t-nt.t))Yt(y,W,q.t-2.13,1.55),W=q.t+2.13;Yt(y,W,E-1.56,1.55);for(let q=b+11;q<E-6;q+=29){let[et,nt]=te(y,q,1.53);x(et,nt,it)}}Ft(St.map(y=>y.b),[],it+.012,X);for(let y of Tt){let{t:b,axis:E,inward:U,run:W,landing:q}=y,et=(vt,bt)=>te(y,b+vt,bt),nt=E==="x";At(q,it/2-.022,it,$),Ft([q],[...St.map(vt=>vt.b)],it+.012,X);let pt=58,rt=20/pt,ft=it/pt;for(let vt=0;vt<pt;vt++){let bt=ft*(vt+1),$t=23.74-(vt+.5)*rt,[ve,he]=et(0,$t),[ye,_e]=et(0,$t+rt*.4);t(ve,bt*.5-.041,he,nt?4.25:rt-.004,bt+.08,nt?rt-.004:4.25,Wt),t(ye,bt-.022,_e,nt?4.255:.059,.059,nt?.059:4.255,It)}for(let vt of[-2.08,2.08]){let[bt,$t]=et(vt,13.74),ve=Math.atan2(it,20)*U,he=nt?0:Math.PI/2;e(bt,it*.5+.39,$t,.39,.73,Math.hypot(20,it)+.12,$,he,u,ve),e(bt,it*.5+.78,$t,.5,.13,Math.hypot(20,it)+.12,It,he,u,ve);let ye=et(vt,1.31),_e=et(vt,3.75);Gt(...ye,..._e,.76,.37,it,$),Ot(...ye,..._e,it+.76,.47);for(let[$e,Ue]of[[23.78,0],[3.74,it]]){let[Ne,Re]=et(vt,$e);t(Ne,Ue+.54,Re,.6,1.07,.59,Y),t(Ne,Ue+1.102,Re,.7,.136,.69,It)}}let[Mt,Rt]=et(0,25.25),Dt=nt?U>0?0:Math.PI:U>0?Math.PI/2:-Math.PI/2;for(let vt of[-1,1])d([Mt,Rt,Dt,1],vt,{id:"wall-"+y.id});let[Ct,yt]=et(0,27.5);Ft([{x0:Ct-(nt?5:3.75),z0:yt-(nt?3.75:5),x1:Ct+(nt?5:3.75),z1:yt+(nt?3.75:5)}],[],.018,X)}for(let{x:y,z:b}of xt){for(let E of[-2.11,2.11])for(let U of[-2.11,2.11])t(y+E,it+.22,b+U,.66,.42,.66,Y),i(y+E,it+1.85,b+U,.21,3.37,lt);t(y,it+3.46,b,5.25,.25,5.25,ht),H(y,b,5.98,5.52,it+3.65,1.33,wt,0,!0),H(y,b,4,3.76,it+4.9,1.21,wt,Math.PI/2)}for(let y of ae.halls){let{x:b,z:E,w:U,d:W,kind:q}=y,et=q==="royal",nt=q==="tower",pt=q==="ladies",rt=y.base||0,ft=rt+(et?1.05:nt?3.5:pt?.43:.32);if(nt){t(b,3.36,E,U,6.73,W,$),t(b,.45,E,U+.32,.91,W+.32,B);continue}let Mt=y.id==="outer-middle",Rt=y.id==="outer-north",Dt=y.id==="outer-south",Ct=Mt?5.8:Rt?7.4:y.monument?9.8:et?5.1:nt?5:3.34;t(b,(ft+rt)*.5-.04,E,U+1.56,ft-rt,W+1.55,B),t(b,ft+Ct*.5,E,U-.95,Ct,W-.95,K);let yt=Math.min(15,Math.max(3,Math.floor(U/(y.monument?8:et?5.5:3.5)))|1);for(let vt of[-1,1]){let bt=E+vt*W*.497,$t=(U-.8)/yt;for(let ve=0;ve<=yt;ve++){let he=b+(ve-yt*.5)*$t;if(i(he,ft+Ct*.49,bt,et?.25:.14,Ct,lt),t(he,ft+.16,bt,.52,.31,.52,Y),ve===yt)continue;let ye=he+$t*.5;t(ye,ft+Ct*.56,bt-vt*.1,$t-.47,Ct*.59,.16,ut);for(let _e of[-.25,.25])t(ye+$t*_e,ft+Ct*.56,bt-vt*.194,.057,Ct*.56,.045,lt);(y.monument||pt)&&ve%2===0&&(t(ye,ft+Ct*.2,bt-vt*.055,$t-.28,.1,.08,Y),t(ye,ft+Ct*.86,bt-vt*.035,$t-.24,.23,.24,ht));for(let _e of[.28,.58,.82])t(ye,ft+Ct*_e,bt-vt*.205,$t-.39,.064,.045,lt)}t(b,ft+Ct-.09,bt,U+.42,.23,.27,ht)}if(y.monument)for(let vt of[-1,1]){let bt=E+vt*(W*.5+.15),$t=ft+Ct-.52;t(b,$t,bt,U+.3,.39,.45,mt),t(b,$t+.22,bt,U+.36,.088,.47,ht);for(let ve=0;ve<yt;ve++){let he=b+(ve-(yt-1)*.5)*U/yt;t(he,$t-.24,bt,.52,.33,.62,ht);for(let ye of[-.26,0,.26])t(he+ye,$t+.03,bt+.31*vt,.075,.22,.11,mt);ve%2===0&&(Dt||Rt||Mt?_(he,bt+vt*.38,$t-.36):(i(he,$t-.87,bt+vt*.29,.14,.56,ht),t(he,$t-1.11,bt+vt*.29,.4,.48,.39,Ut)))}}if(Mt){let vt=ft+Ct+.14,bt=[],$t=[],ve=[],he=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let ye=1;ye<he.length;ye++)for(let _e of[0,1])for(let $e of[-1,1]){let Ue=he[ye-1],Ne=he[ye],Re=bt.length/3,ui=(jn,sn)=>[b+U*.5*jn[1]*(_e?$e:sn),vt+jn[0],E+W*.5*jn[1]*(_e?sn:$e)];for(let jn of[ui(Ue,-1),ui(Ue,1),ui(Ne,-1),ui(Ne,1)])bt.push(...jn),ve.push(jn[0]*.15,jn[2]*.15);let Kn=_e?$e===1:$e===-1;$t.push(...Kn?[Re,Re+2,Re+1,Re+1,Re+2,Re+3]:[Re,Re+1,Re+2,Re+1,Re+3,Re+2])}s(bt,$t,wt,ve);for(let ye of[-1,1])t(b,vt-.03,E+ye*W*.527,U*1.065,.16,.28,ht),t(b+ye*U*.527,vt-.03,E,.28,.16,W*1.065,ht);i(b,vt+4.22,E,.27,.39,ht),i(b,vt+4.49,E,.13,.2,wt)}else if(H(b,E,U,W,ft+Ct+.12,Rt?3.48:y.monument?4.4:et?2.45:1.55,et||nt?wt:pt?mt:tt,0,!!y.monument||pt,!0),et||nt){let vt=ft+Ct+(Rt?3.61:y.monument?4.78:et?1.87:1.27);y.monument&&t(b,vt-.92,E,U*.78,1.85,W*.68,K),H(b,E,U*.82,W*(y.monument?.72:.62),vt,Rt?2.57:et?3.25:1.64,wt,0,!!y.monument)}if(et)for(let vt=0;vt<4;vt++)t(b,rt+.105+vt*.198,E+W/2+1.4-vt*.26,Math.min(U*.31,23),.24+vt*.15,.36,Y)}let le=Vo(ae.galleries),se=(y,b)=>{for(let[E,U]of Object.entries(y))U.idx.length&&s(U.v,U.idx,E==="top"?b:E==="fascia"?ht:_t,U.uv)};for(let y of le.values()){let{x:b,z:E,r:U,carved:W,arms:q}=y;se(O1(y),W?mt:tt),t(b,3.43,E,2*U,.16,2*U,_t),W&&g.corner(b,E,U,q);for(let[et,nt]of[[-1,0],[1,2]])for(let[pt,rt]of[[-1,3],[1,1]]){if(q[nt]||q[rt])continue;let ft=b+et*(U-.31),Mt=E+pt*(U-.31);W?g.column(ft,Mt,3.36,E<-175):(i(ft,1.73,Mt,.112,3.4,lt),t(ft,.15,Mt,.32,.28,.32,B))}}for(let y of ae.galleries){let{x:b,z:E,a:U,b:W,w:q,pavilion:et,carved:nt,L:pt,trimStart:rt,trimEnd:ft}=Ho(y,le);if(pt<.56)continue;let Mt=Math.atan2(E-W,U-b),Rt=(U+b)/2,Dt=(W+E)/2;se(F1({...y,x:b,z:E,a:U,b:W,L:pt,trimStart:rt,trimEnd:ft}),nt?mt:tt),t(Rt,3.43,Dt,pt+(rt||ft?0:.04),.16,q*2+.37,_t,Mt),nt&&g.segment(b,E,U,W,q,3.35,{blush:b%2>1});for(let yt of[-1,1]){let vt=(q+.11)*yt;t(Rt+Math.sin(Mt)*vt,3.31,Dt+Math.cos(Mt)*vt,pt+(rt||ft?0:.23),.17,.22,lt,Mt)}if(pt<2.1)continue;let Ct=Math.max(1,Math.ceil(pt/(et?2.8:5.7)));for(let yt=0;yt<=Ct;yt++){let vt=(yt+.07)/(Ct+.14),bt=b+(U-b)*vt,$t=E+(W-E)*vt;if(nt||t(bt,3.32,$t,.17,.21,q*2+.38,ht,Mt),yt%2===0&&yt!==Ct&&pt>2.2){let ve=1.77/pt;_(bt+(U-b)*ve,$t+(W-E)*ve,3.35)}for(let ve of[-1,1]){let he=(q+.11)*ve,ye=b+(U-b)*vt+Math.sin(Mt)*he,_e=E+(W-E)*vt+Math.cos(Mt)*he;nt?g.column(ye,_e,3.39,E<-175):(i(ye,1.73,_e,.112,3.4,lt),t(ye,.15,_e,.32,.28,.32,B))}}}let Nt=ae.umen,fe=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Q=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Vt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Pt=r("#c59756",a,.69);for(let y of ae.walls.filter(b=>b.umen))Gt(y.x,y.z,y.a,y.b,8.52,y.d,0,fe),Gt(y.x,y.z,y.a,y.b,.64,y.d+.3,-.025,B),Gt(y.x,y.z,y.a,y.b,.115,y.d+.32,.62,Y),Gt(y.x,y.z,y.a,y.b,.34,y.d+.4,8.43,It);for(let y of Nt.portals){let b=y.axis==="z",E=b?Nt.base.d:Nt.wing.d,U=1.43,W=3.54,q=18,et=[],nt=[],pt=[],rt=(Mt,Rt,Dt)=>[y.x+(b?Mt:Dt),Rt,y.z+(b?Dt:Mt)],ft=(Mt,Rt,Dt=!1)=>{let Ct=et.length/3;for(let yt of Mt)et.push(...yt),pt.push(yt[b?0:2]/4.24,(Dt?yt[b?2:0]:yt[1])/4.24);nt.push(...Rt?[Ct,Ct+2,Ct+1,Ct+1,Ct+2,Ct+3]:[Ct,Ct+1,Ct+2,Ct+1,Ct+3,Ct+2])};for(let Mt=0;Mt<q;Mt++){let Rt=-U*Math.cos(Math.PI*Mt/q),Dt=-U*Math.cos(Math.PI*(Mt+1)/q),Ct=W+Math.sqrt(Math.max(0,U*U-Rt*Rt)),yt=W+Math.sqrt(Math.max(0,U*U-Dt*Dt)),vt=E*.5;for(let bt of[-1,1])ft([rt(Rt,Ct,bt*vt),rt(Dt,yt,bt*vt),rt(Rt,8.77,bt*vt),rt(Dt,8.77,bt*vt)],bt<0===b);ft([rt(Rt,Ct,-vt),rt(Dt,yt,-vt),rt(Rt,Ct,vt),rt(Dt,yt,vt)],!b,!0)}s(et,nt,fe,pt);for(let Mt of[-1,1]){let Rt=Mt*(E*.5+.011);for(let yt of[-1,1]){let vt=y.x+(b?yt*1.57:Rt),bt=y.z+(b?Rt:yt*1.57);t(vt,1.8,bt,.28,3.54,b?.23:.33,Q),t(vt,3.51,bt,.39,.19,.39,Y)}for(let yt=0;yt<15;yt++){let vt=(yt+.5)*Math.PI/15,bt=U+.16,$t=bt*Math.cos(vt),ve=W+bt*Math.sin(vt),he=y.x+(b?$t:Rt),ye=y.z+(b?Rt:$t);e(he,ve,ye,.312,.329,.205,yt===7?Y:Q,b?0:-Math.PI/2,u,0,vt)}let Dt=y.z+(b?Rt*1.027:0),Ct=y.x+(b?0:Rt*1.03);for(let yt of[-2.4,2.4])t(Ct+(b?yt:0),3.49,Dt+(b?0:yt),.35,.48,.35,Ut),t(Ct+(b?yt:0),3.77,Dt+(b?0:yt),.46,.079,.46,ht)}p([y.x,y.z,b?0:Math.PI/2],{outer:!0,open:!0})}function Kt(y,b,E,U,W,q=0,et=!1){let nt=(ft,Mt)=>[y+Math.cos(q)*ft+Math.sin(q)*Mt,b-Math.sin(q)*ft+Math.cos(q)*Mt],pt=et?11:5,rt=et?5.3:3.85;t(y,W+.1,b,E+.7,.21,U+.55,B,q),t(y,W+rt+.035,b,E+.57,.21,U+.52,_t,q);for(let ft of[-1,1])for(let Mt=0;Mt<=pt;Mt++){let Rt=(Mt/pt-.5)*E,[Dt,Ct]=nt(Rt,ft*U*.44);i(Dt,W+rt*.5,Ct,et?.21:.16,rt,Vt),t(Dt,W+.17,Ct,.66,.29,.66,Y,q);let yt=ft*U*.453;if(Mt===0)for(let[vt,bt]of[[rt-.22,mt],[rt+.105,Pt],[rt+.28,ht]]){let[$t,ve]=nt(0,yt);t($t,W+vt,ve,E+.47,.135,.32,bt,q)}for(let vt of[-.22,.22]){let[bt,$t]=nt(Rt+vt,ft*(U*.45+.09));t(bt,W+rt-.38,$t,.185,.34,.52,mt,q)}if(Mt%2===1&&Mt!==pt||!et&&Mt===2){let[vt,bt]=nt(Rt+.77,ft*U*.44);t(vt,W+rt-1.11,bt,.32,.49,.32,Ut,q),t(vt,W+rt-.815,bt,.37,.09,.38,ht,q)}}if(H(y,b,E,U,W+rt+.31,et?2.36:1.55,wt,q,!0),et){t(y,W+rt+1.66,b,E*.82,1.68,U*.66,K,q),H(y,b,E*.88,U*.73,W+rt+2.42,2.19,wt,q,!0);let[ft,Mt]=nt(0,U*.47);t(ft,W+rt-.52,Mt,4,.83,.31,mt,q),t(ft,W+rt-.52,Mt+.17,3.44,.52,.06,Pt,q)}}Kt(162,521,48.8,12.42,8.79,0,!0);for(let y of[122,202])Kt(y,528,19.5,6.45,8.77,Math.PI/2),Kt(y,543,12.1,10.48,8.77,0),H(y,543,10.2,8.8,14.4,1.8,wt,Math.PI/2,!0);let dt=Nt.apron;for(let[y,b,E,U]of[[dt.x0,529,dt.x0,dt.z1],[dt.x1,529,dt.x1,dt.z1],[dt.x0,dt.z1,159.55,dt.z1],[164.45,dt.z1,dt.x1,dt.z1]])Gt(y,b,E,U,.56,.47,-.29,B);for(let y of[442.3,460.7]){let b=124;for(let E of Nt.bridgeXs){let U=E===162?4.04:3.1;E-U>b&&P(b,y,E-U,y,.015),b=E+U}P(b,y,200,y,.015)}for(let y of[473,484,495,505])for(let b of[132.2,191.8])x(b,y);for(let y of ae.gates){if(y.monument==="umen"){let E=y.axis==="x"?Math.PI/2:0;for(let U of[-1,1])for(let W of[-1,1])d([y.x,y.z,E,W],U,{...y,distance:y.axis==="x"?3.69:7.7});continue}let b=y.axis==="x"?Math.PI/2:0;if(m(y.x,y.z,b,y.connected,{id:y.id,label:y.label,requires:y.requires||[]}),y.id==="taihe-gate"||y.id==="inner-gate"){t(y.x,4.52,y.z,23.5,.27,5.6,ht),H(y.x,y.z,22.9,5,4.68,1.85,wt);for(let E of[-9,-5,5,9])i(y.x+E,2.24,y.z-1.48,.18,4.43,lt),t(y.x+E,3.55,y.z-1.5,.38,.48,.37,Ut)}if(y.perimeter){let E=y.axis==="x",U=E?13:15;H(y.x,y.z,U,7.2,12.25,2.1,wt,b),t(y.x,7.699,y.z,E?5.55:U-.9,2.1,E?U-.9:5.55,K);for(let W of[-1,1])for(let q of[-1,1]){let et=y.x+(E?q*2.83:W*5.28),nt=y.z+(E?W*5.28:q*2.83);i(et,it+1.71,nt,.22,3.45,lt)}}}for(let{x:y,z:b,face:E,id:U,kind:W}of ae.doors){let q=W==="royal"&&E==="s"&&U.endsWith(":principal")?{lateral:4.15,distance:2.05}:{};d([y,b+(E==="s"?.42:-.42),E==="s"?0:Math.PI,1],1,{id:U,...q,privateFacade:W==="ladies"||U?.startsWith("queen-mother")})}let V=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],zt=r("#586745",null,.94),me=r("#76625a",o,.9);function re(y,b,E,U){i(y,E*.5,b,.026,E,zt);for(let W=0;W<5;W++){let q=W*Math.PI*.4;e(y+Math.cos(q)*U*.45,E+Math.sin(q)*U*.2,b+Math.sin(q)*U*.45,U*.49,U*.39,U*.47,V[W%3],q,D,.19,.11)}e(y,E,b,U*.26,U*.24,U*.27,Y,0,D)}for(let y of ae.ladiesDecor.benches){let{x:b,z:E,w:U,d:W}=y;t(b,.49,E,U,.16,W+.18,Y);for(let q of[-1,1])t(b+q*(U*.5-.34),.231,E,.43,.45,W,B)}for(let{x:y,z:b,kind:E,n:U}of ae.ladiesDecor.plots){if(E==="bamboo")for(let W=0;W<14;W++){let q=2.399*W,et=.21+1.63*Math.sqrt(W/14),nt=y+Math.cos(q)*et,pt=b+Math.sin(q)*et*.77,rt=1.86+W%5*.24;i(nt,rt*.5,pt,.038,rt,zt);for(let ft=0;ft<4;ft++){let Mt=q+ft*1.73,Rt=rt*(.51+.115*ft);e(nt+Math.cos(Mt)*.21,Rt,pt+Math.sin(Mt)*.21,.56,.052,.18,zt,Mt,D,.12,.19)}}else if(E==="peony"||E==="pavilion")for(let W=0;W<10;W++){let q=2.399*W,et=.45+.21*W,nt=y+Math.cos(q)*et,pt=b+Math.sin(q)*et*.67;e(nt,.24,pt,.47,.45,.39,zt,q,D),re(nt,pt,.52+W%3*.07,.23)}if(E!=="pond")for(let W of[-1,1]){let q=y+W*2.85,et=b+1.93;i(q,.24,et,.29,.45,me),i(q,.45,et,.34,.11,B),re(q,et,.79,.27)}}let ze=[r("#55694c",null,.94,0,{side:nn}),r("#707c51",null,.94,0,{side:nn})],an=[];for(let y=0;y<9;y++){let b=y*2.39996,E=Math.cos(b),U=Math.sin(b),W=.245+y%4*.047,q=.045+y%3*.008,et=-U*q,nt=E*q,pt=E*.17,rt=U*.17;an.push(E*.075-et,0,U*.075-nt,E*.075+et,0,U*.075+nt,pt+et*.57,W*.6,rt+nt*.57,E*.075-et,0,U*.075-nt,pt+et*.57,W*.6,rt+nt*.57,pt-et*.5,W*.59,rt-nt*.5,pt-et*.5,W*.59,rt-nt*.5,pt+et*.57,W*.6,rt+nt*.57,pt+E*.085,W,rt+U*.085)}let Je=new Ge;Je.setAttribute("position",new de(an,3)),Je.computeVertexNormals(),T?.register("plain",ze);let $n=ae.courts.filter(y=>y.style==="garden"||y.style==="ladies").map(y=>y.b);for(let[y,b]of ae.rockeries.entries()){let E=y%3===0?Y:B;e(b.x,b.h*.42,b.z,b.r,b.h,b.r*.82,E,y*1.12,D,.19,.15);for(let U=0;U<3;U++){let W=y+U*2.39,q=b.r*(U*.16+.32);e(b.x+Math.cos(W)*b.r*.48,b.h*(.19+U*.105),b.z+Math.sin(W)*b.r*.42,q,b.h*(.47+U*.055),q*.77,E,W,D,.17,-.28)}if($n.some(U=>b.x>U.x0&&b.x<U.x1&&b.z>U.z0&&b.z<U.z1))for(let U=0;U<7;U++){let W=y*.61+U*.78,q=.41+(y+U*3)%7*.069,et=b.r*(.5+U%3*.095);e(b.x+Math.cos(W)*et,.012,b.z+Math.sin(W)*et,q,q,q,ze[(y+U)%2],W,Je)}}for(let[y,b]of ae.trees.entries())if(F.push([b.x,b.z,4.35*b.s+y%5*.24,y]),y%4===0)for(let E=0;E<3;E++){let U=E*2.39+y,W=.37+E*.29;e(b.x+Math.cos(U)*1.24,.15+W*.21,b.z+Math.sin(U)*1.24,W,.29+W*.3,W*.82,B,U,D,.19,.12)}for(let[y,b]of ae.lanterns)x(y,b);let Xi=r("#99704f",a,.88),cn=r("#624634",a,.93),Tn=r("#95654b",o,.9),_n=r("#6c796d",o,.82),Vr=r("#9a8b69",null,.94),hi=r("#665747",null,.92);function An(y,b,E,U=.84,W=.6,q=.53){t(y,E+q/2,b,U,q,W,Xi);for(let et of[-1,1])t(y+et*U*.383,E+q*.51,b,.09,q+.04,W+.045,cn),t(y,E+q+.018,b+et*W*.37,U+.04,.047,.096,cn);for(let et of[-1,0,1])t(y+et*U*.21,E+q*.52,b+W*.501,.014,q*.92,.012,cn)}function Hn(y,b,E=1,U=Tn){let W=[.64,.81,.95,1,.95,.77,.48,.52];for(let q=0;q<W.length;q++)i(y,E*(.064+q*.113),b,W[q]*.32*E,.124*E,q===W.length-1?cn:U);i(y,E*.876,b,.122*E,.025,ut)}function Sn(y,b,E,U=.76){e(y,U*.38,b,U,U*.8,U*.8,Vr,E,D,.1,.11),i(y,U*.71,b,.146*U,.11,hi)}function bi(y,b,E,U){t(y,.52,b,E,.16,U,Hr);for(let W of[-1,1])t(y+W*(E*.5-.24),.232,b,.23,.47,U*.79,cn)}let Hr=r("#77543d",a,.81);function Ks(y,b){t(y,.6,b,2.1,.19,1.18,Xi),t(y,.45,b,.34,.19,1.68,cn);for(let E of[-1,1]){let U=b+E*.75;i(y,.44,U,.49,.14,cn,"z"),i(y,.44,U+E*.08,.37,.075,Xi,"z");for(let W=0;W<6;W++)e(y,.44,U+E*.13,.065,.66,.067,cn,0,u,0,W*Math.PI/6);i(y,.44,U+E*.15,.107,.081,Pt,"z"),t(y+.93,.69,b+E*.34,2.85,.075,.09,cn)}An(y-.62,b,.71,.64,.56,.47)}for(let{kind:y,x:b,z:E}of ae.serviceProps)if(y==="cargo"||y==="food"){An(b-1.42,E-.59,0,1.17,.82,.62),An(b-.21,E-.52,0,.98,.79,.51),An(b-1.45,E-.59,.62,.75,.66,.47);for(let U=0;U<3;U++)Sn(b+U*.56,E+.55,U*.71,.81-.07*U);y==="food"&&(Hn(b+1.6,E-.61,.91,_n),Hn(b+2.25,E-.47,.65),Sn(b+1.6,E+.57,1.32,.68))}else if(y==="jar"){let U=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let W=0;W<U.length;W++){let[q,et,nt]=U[W];Hn(b+q,E+et,nt,W%3?Tn:_n)}for(let W of[-2.27,2.24])An(b+W,E+.65,0,.64,.61,.41)}else if(y==="cart")Ks(b,E),Sn(b-1.68,E+.71,.81,.79),Sn(b-2.27,E+.63,.36,.78);else if(y==="records")bi(b,E,3.8,1.01),An(b-1.13,E,.6,.84,.69,.32),An(b+.21,E,.6,.91,.72,.28),Sn(b+1.18,E,.12,.58),t(b,.5,E-1.18,4.2,.15,.37,cn);else if(y==="timber"){for(let U=0;U<8;U++)t(b+U%2*.11,.22+Math.floor(U/2)*.135,E-1.04+U%2*.26,4.45,.133,.24,Xi);for(let U of[-1,1])t(b+U*1.45,.13,E-.88,.22,.21,.77,cn);bi(b,E+.69,3.8,.66)}else if(y==="workbench"){bi(b,E,4.65,.91),t(b-1.3,.65,E-.16,1.75,.083,.32,Xi),An(b+.82,E,.61,.68,.54,.27);for(let U of[-2.42,2.32])Sn(b+U,E+.71,U,.72)}else bi(b-.22,E-.59,4.4,.74),bi(b-.22,E+.51,4.4,.74),An(b+2.5,E,0,.68,.58,.4);let bs=r("#756345",null,.65,.38);for(let{x:y,z:b,r:E}of ae.formal.ritualObjects){t(y,.133,b,E*1.72,.24,E*1.71,Y);for(let U=0;U<3;U++){let W=U*Math.PI*2/3;i(y+Math.cos(W)*E*.38,.396,b+Math.sin(W)*E*.38,.087,.52,bs)}for(let U=0;U<7;U++){let W=.55+U*.118,q=E*(.44+.4*Math.sin(U/6*Math.PI*.66));i(y,W,b,q,.133,bs)}i(y,1.345,b,E*.77,.125,bs),i(y,1.426,b,E*.55,.079,ut)}let js=[];for(let y of ae.water){let{b,id:E}=y,U=b.x1-b.x0,W=b.z1-b.z0,q=(b.x0+b.x1)/2,et=(b.z0+b.z1)/2;if(E.endsWith(":pond")){let nt=U/2,pt=W/2;Ft([b],[],-.57,qt),js.push(I(G,{x:q,z:et,rx:nt,rz:pt,y:-.18,clusters:[[-nt*.65,-pt*.54,.76,0],[nt*.48,pt*.5,.69,1]],lanes:[[0,0,nt*.57,pt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[rt,ft,Mt,Rt]of[[b.x0,b.z0,b.x1,b.z0],[b.x0,b.z1,b.x1,b.z1],[b.x0,b.z0,b.x0,b.z1],[b.x1,b.z0,b.x1,b.z1]])Gt(rt,ft,Mt,Rt,.13,.24,-.05,Y)}else if(Ft([b],[],-.34,qt),E==="bridges")for(let nt of[b.z0,b.z1])Gt(b.x0,nt,b.x1,nt,.38,.32,-.28,B)}for(let[y,b,E,U]of ae.borderWater){let W=y===E,q=W?183:162;W?(Gt(y,b,E,q-2.38,.29,.45,-.04,B),Gt(E,q+2.38,E,U,.29,.45,-.04,B)):(Gt(y,b,q-2.38,U,.29,.45,-.04,B),Gt(q+2.38,U,E,U,.29,.45,-.04,B))}let{x0:Ss,x1:is,z0:z,z1:st}=ae.playable;for(let[y,b,E,U]of[[Ss,z,is,z],[is,z,is,st],[Ss,st,is,st],[Ss,z,Ss,st]]){Gt(y,b,E,U,.47,.59,-.04,B);let W=Math.ceil(Math.hypot(E-y,U-b)/8);for(let q=0;q<=W;q++){let et=q/W,nt=y+(E-y)*et,pt=b+(U-b)*et;t(nt,.33,pt,.52,.73,.52,Y)}Gt(y,b,E,U,.095,.24,.68,Y)}for(let{b:y,axis:b,overMoat:E,id:U}of ae.bridges){let W=(y.x0+y.x1)/2,q=(y.z0+y.z1)/2,et=y.x1-y.x0,nt=y.z1-y.z0;t(W,-.17,q,et,.36,nt,B),Ft([y],[],.023,X);for(let pt of[-1,1])if(b==="z"){let rt=W+pt*(et*.5-.14),ft=U.startsWith("golden-water-");Gt(rt,y.z0,rt,y.z1,ft?.145:.12,ft?.24:.17,.57,Y),ft&&Gt(rt,y.z0,rt,y.z1,.16,.28,.05,Q);let Mt=E?Math.ceil(nt/2.5):ft?11:7;for(let Rt=0;Rt<Mt;Rt++){let Dt=y.z0+(Rt+.5)*nt/Mt;t(rt,.287,Dt,ft?.26:.22,.58,ft?.24:.22,Y),ft&&(t(rt,.695,Dt,.3,.15,.29,Y),(Rt===0||Rt===Mt-1)&&(t(rt,.52,Dt,.39,1.05,.4,B),i(rt,1.1,Dt,.18,.2,Y)))}}else{let rt=q+pt*(nt*.5-.13);Gt(y.x0,rt,y.x1,rt,.12,.17,.57,Y);let ft=E?Math.ceil(et/2.5):7;for(let Mt=0;Mt<ft;Mt++)t(y.x0+(Mt+.5)*et/ft,.28,rt,.22,.57,.22,Y)}}return js}var k1={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function G1(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<k1.z0||t>k1.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function ob(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ys=(n,t={})=>new wr({color:n,roughness:.84,...t});function kr(n,t,e,i){let s=new Ge;return s.setIndex(t),s.setAttribute("position",new de(n,3)),i&&s.setAttribute("color",new de(i,3)),s.computeVertexNormals(),new Te(s,e)}function V1(n={}){let t=new kn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new ue(n.base??"#f4dec2"),c=new ue(n.spots??"#e57432"),l=new ue("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[g,d,C]=e[x],w=_/o*Math.PI*2;i.push(g,Math.cos(w)*d,Math.sin(w)*C);let M=4;for(let[F,D,T,A]of u){let O=Math.atan2(Math.sin(w-D),Math.cos(w-D));M=Math.min(M,Math.hypot((g-F)/T,O/A)+Math.sin(w*7+g*51)*.066+Math.cos(w*4-g*28)*.06)}let G=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-M)*8))),I=Math.sin(g*193+Math.sin(w*7)*.49)*Math.sin(w*51+g*66);if(G.multiplyScalar(.98+.053*I),g>.19&&g<.25&&Math.cos(w)>.94&&G.lerp(l,.2),r.push(G.r,G.g,G.b),x){let F=(x-1)*o+_,D=(x-1)*o+(_+1)%o;s.push(F,F+o,D,D,F+o,D+o)}}let f=kr(i,s,ys("#fff",{vertexColors:!0,side:nn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let m=ys("#d6a177",{side:nn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new kn;p.position.x=-.37,p.add(kr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],m)),t.add(p);for(let x of[-1,1]){let _=kr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],m);t.add(_);let g=new Te(new Qi(.016,10,7),ys("#31211d",{roughness:.57}));g.position.set(.248,.038,x*.081),t.add(g)}return t.add(kr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],m)),{fish:t,tail:p}}function H1(n,t,e){let i=new kn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new ue(e%2?"#3e623d":"#557747"),f=new ue("#87a36e"),m=new ue("#7d7250"),p=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let g=x/l,d=t+a+p*_/c,C=n*g*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),w=.004+.012*g*g*Math.sin(_*.25)-.004*g;s.push(Math.cos(d)*C,w,Math.sin(d)*C);let M=u.clone().lerp(m,g**8*.27),G=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+g*.47)),30)*(.4+g*.6);if(M.lerp(f,G*.27+Math.sin(_*.3+g*7)**2*.093),o.push(M.r,M.g,M.b),x&&_){let I=x*(c+1)+_,F=(x-1)*(c+1)+_;r.push(F-1,F,I-1,F,I,I-1)}}return i.add(kr(s,r,ys("#fff",{vertexColors:!0,side:nn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function W1(n="#d68698"){let t=new kn,e=new kn,i=ys("#fff",{vertexColors:!0,side:nn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=ys("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Te(new Qi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,f=.018+.009*(l%3),m=new Te(new Qi(.0037,7,5),s);m.scale.y=1.38,m.position.set(Math.sin(u)*f,.067+.004*(l%3),Math.cos(u)*f),e.add(m)}let o=new ue("#f6e5cb"),a=new ue(n),c=new ue("#e9b69f");for(let[l,u,f,m,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],g=[];for(let w=0;w<l;w++){let M=p+w/l*Math.PI*2+.046*Math.sin(w*2.3),G=x.length/3,I=Math.cos(M),F=Math.sin(M),D=1+.088*Math.sin(w*2.41);for(let T=0;T<=12;T++){let A=T/12,O=.025+u*A*D,X=f*(.036+.964*Math.sin(Math.PI*A)**.73);for(let B=0;B<=6;B++){let Y=B/6*2-1,$=.017+m*A**1.18+Y*Y*.021*Math.sin(A*Math.PI)-.017*Math.pow(A,6);x.push(I*O-F*X*Y,$,F*O+I*X*Y);let K=Math.exp(-Y*Y*62)*.07,lt=o.clone().lerp(c,(1-A)**3*.52).lerp(a,.06+.4*Math.pow(A,2.1)+Math.abs(Y)**3*.25+K);if(g.push(lt.r,lt.g,lt.b),T&&B){let tt=G+T*7+B,ht=tt-7;_.push(ht-1,ht,tt-1,ht,tt,tt-1)}}}}e.add(kr(x,_,i,g))}return t.add(e),t}function ab(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new mn(i);o.colorSpace=Le,o.minFilter=es;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,f,m],p)=>{let x=new Te(new Zn(f,m),new Yn({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(p-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(u?0:Math.sin(l*.00115+f*.79)*.022)}}function X1(n,t,e,i,s,r,o){let a=new Te(t(),ys("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Te(t(),ys("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function q1(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;X1(n,()=>new Zn(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=ab(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,x,_,g],d)=>{let C=H1(_,g,d);return C.position.set(p,o+.012,x),n.add(C),C}),u=W1();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:f,tail:m}=V1();return n.add(f),p=>{let x=p===null,_=p??0,g=ob(_,x);f.position.set(g.x,g.y,g.z),f.rotation.y=g.yaw,m.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let d=0;d<l.length;d++)l[d].position.y=o+.013+(x?0:Math.sin(_*.0012+d)*.005);u.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function uu(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:f}=t;X1(n,()=>{let I=l?new $a(1,72):new Zn(2,2);return I.scale(o,a,1),I},s,r,c,e,i);let p=l?Array.from({length:72},(I,F)=>[o*Math.cos(F*Math.PI/36),a*Math.sin(F*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[I,F]of p)x.push(s+I,c+.012,r+F,s+I,c-.477,r+F);for(let I=0;I<p.length;I++){let F=2*I,D=2*((I+1)%p.length);_.push(F,F+1,D,D,F+1,D+1)}let g=kr(x,_,ys("#3c4642",{side:nn,emissive:"#122326",emissiveIntensity:.31}));n.add(g);let d=[],C=[],w=[];for(let[I,F]of u.entries()){let[D,T,A,O]=F;for(let[B,Y]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[$,K,lt]=Y,tt=H1(lt*A,1.3*(I+B),I+B);tt.position.set(s+D+$*A,c+.012,r+T+K*A),n.add(tt),d.push(tt)}let X=W1(O);X.scale.setScalar(A),X.position.set(s+D,c+.035,r+T),n.add(X),C.push(X)}let M=new sc(.91,1,44);for(let[I,F]of f.entries()){let D=V1(I%2?{base:"#e4b466",spots:"#c75d38"}:{});D.fish.scale.setScalar(F[4]),n.add(D.fish);let T=new Te(M,new Yn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:nn}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,n.add(T),w.push({...D,lane:F,wake:T})}let G=!1;return(I,F=s,D=r)=>{if(G&&Math.hypot(F-s,D-r)>34)return;G=!0;let T=I===null,A=I??0;for(let[O,{fish:X,tail:B,wake:Y,lane:$}]of w.entries()){let[K,lt,tt,ht,_t,Et,wt]=$,Bt=Et+A*wt,ut=Math.cos(Bt),mt=Math.sin(Bt);X.position.set(s+K+tt*ut,c-.133+Math.sin(Bt*2)*.012,r+lt+ht*mt),X.rotation.y=Math.atan2(-ht*ut,-tt*mt),B.rotation.y=T?.08:Math.sin(A*.0069+O*1.1)*.29;let Ut=(A*7e-4+O*.37)%1;Y.position.x=X.position.x,Y.position.z=X.position.z,Y.scale.setScalar((.12+.22*Ut)*_t),Y.material.opacity=(1-Ut)*.19}for(let[O,X]of d.entries())X.position.y=c+.013+(T?0:Math.sin(A*.0012+O)*.005);for(let[O,X]of C.entries())X.position.y=c+.035+(T?0:Math.sin(A*.00135+O*.7)*.006)}}var xn=n=>document.getElementById(n),Ms=xn("view"),Ln=xn("walk"),Gr=xn("guide"),Mi=xn("stick"),kd=xn("portal"),Y1=xn("enter"),Xo=matchMedia("(prefers-reduced-motion: reduce)").matches,gn;try{gn=new au({canvas:Ms,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{xn("unsupported").hidden=!1,xn("controls").hidden=!0,xn("help").hidden=!0,Mi.style.display="none"}if(gn)try{cb()}catch(n){xn("unsupported").hidden=!1,xn("controls").hidden=!0,xn("help").hidden=!0,Mi.style.display="none",console.error(n)}function cb(){let n=new Ya;n.background=new ue("#425064"),n.fog=new qa("#425064",.0265);let t=new URLSearchParams(location.search),e=t.get("preview")==="finish",i=e&&["day","dusk","night"].includes(t.get("light"))?t.get("light"):"day",s=new In(65,1,.065,70);s.rotation.order="YXZ",gn.outputColorSpace=Le,gn.toneMapping=Mh,gn.toneMappingExposure=1.31;let r=!matchMedia("(any-pointer:coarse)").matches;r&&(gn.shadowMap.enabled=!0,gn.shadowMap.type=dh);let o=()=>{let h=Ln.clientWidth,v=Ln.clientHeight;!h||!v||(s.aspect=h/v,s.fov=h<v?74:61,s.updateProjectionMatrix(),gn.setPixelRatio(Math.min(devicePixelRatio,h<v?1.5:1.55)),gn.setSize(h,v,!1))};addEventListener("resize",o),o();let a=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function c(h){let v=document.createElement("canvas");v.width=v.height=256;let S=v.getContext("2d");if(h==="wood"){S.fillStyle="#98644d",S.fillRect(0,0,256,256);for(let L=0;L<520;L++){let N=a(L)*256,k=a(L+100)*256;S.strokeStyle=L%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",S.lineWidth=.25+a(L+65)*1.25,S.beginPath(),S.moveTo(N,k),S.bezierCurveTo(N-3,k+50,N+4,k+125,N-1,k+210),S.stroke()}for(let L=0;L<3800;L++)S.fillStyle=L%2?"#25140b0d":"#fff0c20c",S.fillRect(a(L+1e3)*256,a(L+1943)*256,a(L+19)*5+1,a(L+83)*2+1)}else if(h==="stone"){S.fillStyle="#8c8a83",S.fillRect(0,0,256,256);for(let L=0;L<7e3;L++){let N=a(L+583)*.1;S.fillStyle=L%2?"rgba(25,27,34,"+N+")":"rgba(255,235,204,"+N+")";let k=1+a(L+443)*5;S.fillRect(a(L+1e3)*256,a(L+1943)*256,k,k*.77)}for(let L=0;L<14;L++){let N=S.createRadialGradient(a(L+14)*256,a(L+21)*256,0,a(L+14)*256,a(L+21)*256,45);N.addColorStop(0,L%2?"#f7dab821":"#181f2a2a"),N.addColorStop(1,"#71666f00"),S.fillStyle=N,S.fillRect(0,0,256,256)}}else{let L=S.createRadialGradient(128,128,0,128,128,128);L.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),L.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),L.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),S.fillStyle=L,S.fillRect(0,0,256,256)}let R=new mn(v);return R.colorSpace=Le,R.wrapS=R.wrapT=ai,R.anisotropy=Math.min(5,gn.capabilities.getMaxAnisotropy()),R}let l=c("wood"),u=c("stone"),f=c("glow"),m=c("shadow"),p=new Tr,x=D1(gn,n,Ln,p,{phase:i,enabled:!e||t.get("coat")!=="before"}),_=[],g=(...h)=>{let v=T(...h);return h[4]?.emissiveIntensity>=.5&&x.fixture(v),v},d=0;Ln.dataset.artCount="0";function C(){r&&(gn.shadowMap.needsUpdate=!0),Ln.dataset.artCount=String(++d)}function w(h,v,{bump:S=0,repeatX:R=1,repeatY:L=1}={}){return p.load("textures/"+h,N=>{N.colorSpace=Le,N.wrapS=N.wrapT=ai,N.repeat.set(R,L),N.anisotropy=Math.min(8,gn.capabilities.getMaxAnisotropy());for(let k of v)k.map=N,S>0&&(k.bumpMap=N,k.bumpScale=S),k.needsUpdate=!0;C()},void 0,()=>{})}function M(){let h=document.createElement("canvas");h.width=128,h.height=256;let v=h.getContext("2d"),S=v.createRadialGradient(63,132,5,63,132,132);S.addColorStop(0,"#fff2cb"),S.addColorStop(.44,"#eec18b"),S.addColorStop(.78,"#b27650"),S.addColorStop(1,"#754027"),v.fillStyle=S,v.fillRect(0,0,128,256);for(let L=0;L<3900;L++)v.fillStyle=L%3?"#5e3a221d":"#fff4d818",v.fillRect(a(L+700)*128,a(L+21)*256,.6+a(L+38)*1.3,1+a(L+447)*5);let R=new mn(h);return R.colorSpace=Le,R.wrapS=ai,R}let G=document.createElement("canvas");G.width=1024,G.height=512;let I=G.getContext("2d"),F=I.createLinearGradient(0,0,0,512);for(let[h,v]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])F.addColorStop(h,v);I.fillStyle=F,I.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let v=a(h+518)*1024,S=165+a(h+701)*100,R=12+a(h+629)*84,L=I.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),L.addColorStop(1,"#51596400"),I.save(),I.translate(v,S),I.scale(R,3+a(h+859)*7),I.fillStyle=L,I.fillRect(-1,-1,2,2),I.restore()}let D=new mn(G);D.colorSpace=Le,D.mapping=Zs,n.background=D;let T=(h,v=null,S=.76,R=0,L={})=>new wr({color:h,map:v,roughness:S,metalness:R,...L}),A=T("#d6b3ab",l,.47),O=T("#e0b7a0",l,.54),X=T("#66504a",l,.57),B=T("#d7b092",l,.49),Y=T("#58483b",l,.61),$=T("#91735b",l,.59),K=T("#427575",l,.73),lt=T("#3d515e",l),tt=T("#748d6a",l,.75),ht=T("#cf9849",null,.51,.32),_t=T("#5d513d",null,.44,.49),Et=T("#c4bcb0",u,.73),wt=T("#9f9690",u,.74),Bt=T("#8e7770",u,.89),ut=document.createElement("canvas");ut.width=ut.height=512;let mt=ut.getContext("2d");mt.fillStyle="#a5a29a",mt.fillRect(0,0,512,512),mt.globalAlpha=.34,mt.drawImage(u.image,0,0,512,512),mt.globalAlpha=1;for(let h=0;h<24;h++){let v=a(h+307)*512,S=a(h+408)*512,R=22+a(h+587)*65,L=mt.createRadialGradient(v,S,0,v,S,R);L.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),L.addColorStop(1,"#00000000"),mt.fillStyle=L,mt.fillRect(v-R,S-R,R*2,R*2)}for(let h=0;h<4;h++){let v=h*128,S=h%2?128:0;for(let R=-1;R<2;R++){let L=R*256+S,N=h*2+(R+2)%2+2e3;mt.fillStyle=a(N)>.5?"#d9d3c712":"#635f5816",mt.fillRect(L,v,256,128),mt.fillStyle="#46423b34",mt.fillRect(L,v,256,2),mt.fillRect(L,v,2,128),mt.fillStyle="#e7ded124",mt.fillRect(L,v+2,256,1),mt.fillRect(L+2,v,1,128)}}let Ut=new mn(ut);Ut.colorSpace=Le,Ut.wrapS=Ut.wrapT=ai,Ut.anisotropy=Math.min(8,gn.capabilities.getMaxAnisotropy());let ct=T("#c6c1b6",Ut,.94),kt=T("#bcb7aa",Ut,.92),qt=[],Ft=[];function ge(h,v,S=ct,R=null){let L=new Ge,N=R||[];if(!R)for(let ot=0;ot<h.length;ot+=3)N.push(h[ot]/4.24,-h[ot+2]/4.24);L.setIndex(v),L.setAttribute("position",new de(h,3)),L.setAttribute("uv",new de(N,2)),L.computeVertexNormals();let k=new Te(L,S);k.receiveShadow=r,n.add(k)}function Ee(){let h=[],v=[];for(let S of bc(qt,Ft)){let R=h.length/3,L=.004;h.push(S.x0,L,S.z0,S.x0,L,S.z1,S.x1,L,S.z0,S.x1,L,S.z1),v.push(R,R+1,R+2,R+1,R+3,R+2)}ge(h,v)}function xe(h,v){let S=[],R=[];for(let N=0;N<=32;N++){let k=h.x0+(h.x1-h.x0)*N/32,ot=(h.z0+h.z1)/2,Z=v(k,ot)+.032;if(S.push(k,Z,h.z0,k,Z,h.z1),N){let at=N*2;R.push(at-2,at-1,at,at-1,at+1,at)}}ge(S,R,kt)}let J=T("#777878",u,.84),Ve=T("#777d80",u,.86),Gt=document.createElement("canvas");Gt.width=Gt.height=256;let be=Gt.getContext("2d");be.fillStyle="#46533b",be.fillRect(0,0,256,256);for(let h=0;h<26;h++){let v=a(h+871)*256,S=a(h+187)*256,R=21+a(h+31)*26,L=be.createRadialGradient(v,S,0,v,S,R);L.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),L.addColorStop(1,"#0000"),be.fillStyle=L,be.fillRect(v-R,S-R,R*2,R*2)}for(let h=0;h<3600;h++){let v=a(h+100)*256,S=a(h+1387)*256;be.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],be.lineWidth=.6+a(h+57)*.8,be.beginPath(),be.moveTo(v,S),be.lineTo(v+a(h+11)*3-1.6,S+a(h+576)*3.9),be.stroke()}let Jt=new mn(Gt);Jt.colorSpace=Le,Jt.wrapS=Jt.wrapT=ai,Jt.repeat.set(3.1,2.4),Jt.anisotropy=Math.min(5,gn.capabilities.getMaxAnisotropy());let ie=T("#aab78e",Jt,1),Qt=M(),ce=T("#b9a184",Qt,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:Qt}),He=T("#e9c78e",Qt,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:Qt}),H=T("#f3d9b8",null,.52,.09),P=T("#f4d0a6",null,.62,.08),it=T("#e5b97c",null,.53,.13);w("lacquer.webp",[A,O,B],{bump:.02}),w("stone.webp",[Et,wt],{bump:.019}),w("plaster.webp",[Bt],{bump:.014}),w("filigree.webp",[H,it,P],{bump:.01});let St=T("#843a2b",null,.88),Tt=T("#813d42",l,.88),xt=T("#af8852",null,.62,.18),Wt=T("#343e46",null,.83),It=T("#6e6445",null,.79),Ot=new Hs(1,1,1),te=new _i(1,1,1,16),At=new Qi(1,16,10),Yt=new Zn(1,1),le=new _i(.226,.315,1,6),se=new _i(.245,.224,1,6),Nt=new _i(.208,.177,.455,6),fe=[],Q=[],Vt=[],Pt=[],Kt=[];function dt(h,v,S,R,L,N,k,ot=0,Z=Ot,at=0,gt=0){fe.push({x:h,y:v,z:S,w:R,h:L,d:N,m:k,rot:ot,g:Z,rx:at,rz:gt})}function V(...h){dt(...h)}function zt(h,v,S,R,L,N,k="y"){dt(h,v,S,R,L,R,N,0,te,k==="z"?Math.PI/2:0,k==="x"?Math.PI/2:0)}function me(h,v,S){let[R,L,N]=h;return[R+Math.cos(N)*v+Math.sin(N)*S,L-Math.sin(N)*v+Math.cos(N)*S]}function re(h,v,S,R,L,N,k,ot,Z=0){let[at,gt]=me(h,v,R);V(at,S,gt,L,N,k,ot,h[2]+Z)}function ze(h,v,S,R,L,N,k=0){let ot=new Te(new oc(R,L,5,20),N);return ot.position.set(h,v,S),ot.rotation.y=k,n.add(ot),ot}function an(h,v,S,R,L,N=!1,k=1,ot=0){let Z=new Yn({map:L,transparent:!0,opacity:N?.37:.56,color:N?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...N?{blending:Lo}:{}}),at=new Te(Yt,Z);at.position.set(h,v,S),at.rotation.x=-Math.PI/2,at.rotation.z=ot,at.scale.set(R*k,R,1),at.renderOrder=N?2:1,n.add(at)}function Je(h,v,S=4.03){V(h,.119,v,.66,.23,.66,wt),V(h,.255,v,.57,.1,.57,Et),zt(h,.385,v,.268,.17,_t),zt(h,2.1,v,.223,3.54,A),zt(h,3.78,v,.238,.14,B),V(h,3.98,v,.67,.26,.67,O);for(let[R,L,N]of[[.78,4.12,K],[.63,4.23,tt],[.87,4.32,X]])V(h,L,v,R,.12,R,N);an(h,.014,v,1.42,m),zt(h,.422,v,.252,.04,ht),zt(h,3.719,v,.253,.034,ht);for(let R of[.552,3.64]){let L=new Te(new _i(.226,.226,.143,23,1,!0),H);L.position.set(h,R,v),n.add(L)}}function $n(h,v,S,R,L=!0){let N=Math.min(.072,v*.092,S*.095),k=N*.72;L&&re(h,0,R+S/2,.055,v,S,.05,ce);for(let Z of[R,R+S])re(h,0,Z,0,v+N,.072,.097,X),re(h,0,Z,-.054,v-N,.012,.014,it);for(let Z of[-1,1])re(h,Z*v*.5,R+S*.5,0,N,S,.096,B),re(h,Z*v*.5,R+S*.5,-.053,N*.19,S-.07,.014,it);let ot=v>1.75?7:v>1.04?5:3;for(let Z=1;Z<=ot;Z++){let at=v*(Z/(ot+1)-.5);re(h,at,R+S*.5,0,k*.58,S-.066,.059,B)}for(let Z of[.205,.795])re(h,0,R+S*Z,-.013,v-N,k*.7,.091,X)}let Xi=L1({block:dt,surface:g,wood:l});function cn(h,v,S){_.push([h,v,3.8,.87]),Xi(h,v,S)}let Tn=P1({box:V,block:dt,cyl:zt,surface:T,wood:l,stone:u,boxG:Ot});function _n(h,v,S){cn(h,v,3.98),an(h-.12,.022,v,3.52,f,!0,.86)}function Vr(h,v,S){let L=S*.77;zt(h,3.88,v,.015,.55,_t),dt(h,3.14+.3,v,1,.125,1,X,.26,le),dt(h,3.14-.265,v,.91,.086,.91,X,.26,se);let N=new Te(Nt,He.clone());N.position.set(h,3.14,v),N.rotation.y=.26,n.add(N),Q.push([N,L]),_.push([h,v,3.5,.76]),dt(h,3.14+.215,v,1.02,.049,1.02,xt,.26,se),dt(h,3.14-.224,v,.87,.037,.87,xt,.26,se);for(let ot=0;ot<6;ot++){let Z=ot*Math.PI/3+.26;zt(h+Math.sin(Z)*.214,3.14,v+Math.cos(Z)*.214,.014,.47,B)}zt(h,3.14+.39,v,.065,.09,xt),zt(h,3.14-.34,v,.052,.09,xt),zt(h,3.14-.43,v,.034,.14,St),zt(h,3.14-.545,v,.031,.13,Tt),zt(h,3.14-.625,v,.023,.079,xt);let k=new Te(new Zn(1.09,1.09),new Yn({map:f,transparent:!0,opacity:.27,blending:Lo,depthWrite:!1}));k.position.set(h,3.14,v),n.add(k),Q.push([k,L,!0]),an(h-.12,.022,v,3.72,f,!0,.86)}function hi(h,v,S,R=!1){for(let[L,N,k]of[[3.89,.13,ht],[4.01,.26,X],[4.17,.102,K],[4.26,.085,tt],[4.39,.2,A]])V(h,L,v,R?S:N,.1,R?N:S,k);for(let L of[-1,1]){let N=L*.137;V(h+(R?0:N),4.082,v+(R?N:0),R?S-.16:.035,.194,R?.035:S-.16,H),V(h+(R?0:N*1.12),4.225,v+(R?N*1.12:0),R?S-.16:.022,.048,R?.022:S-.16,it)}}function An(h,v={}){let{outer:S=!1}=v;ae.thresholds.find(k=>Math.hypot(h[0]-k.x,h[1]-k.z)<.09)&&(v={...v,open:!0});let L=_m(h,v,E(h[0],h[1])),N=S?A:B;for(let k of[-1,1])re(h,k*1.41,1.77,0,.2,3.54,.34,N),re(h,k*1.41,.2,0,.37,.31,.39,wt);re(h,0,3.38,0,3.03,.22,.41,N),re(h,0,3.54,0,3.26,.145,.49,ht),re(h,0,3.71,0,3.3,.155,.48,K),re(h,0,.065,0,2.64,.12,.43,$),st(h,L)}V(0,-.17,-2.61,4.52,.27,24.76,J),V(5.22,-.171,-12.95,10.48,.27,4.57,J),qt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),V(-2.27,.005,-2.64,.13,.025,24.5,Ve),V(2.27,.005,-.59,.13,.025,20.56,Ve),V(4.1,.005,-15.19,12.76,.025,.13,Ve),V(6.34,.005,-10.71,8.2,.025,.13,Ve);let Hn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Hn)Je(-2.2,h),h>=-9.08&&Je(2.2,h);Je(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])Je(h,-15.18),h>2.2&&Je(h,-10.73);for(let h=0;h<Hn.length-1;h++){let v=(Hn[h]+Hn[h+1])/2,S=Hn[h]-Hn[h+1];if(V(-2.32,1.88,v,.19,3.7,S,Bt),V(-2.31,4.082,v,.2,.727,S,X),V(-2.19,.47,v,.11,.73,S-.19,A),V(-2.15,.85,v,.13,.1,S-.28,B),$n([-2.16,v,-Math.PI/2],S-.62,1.88,1.04,!0),V(-2.086,3.112,v,.077,.32,S-.37,H),V(-2.082,3.289,v,.067,.039,S-.34,ht),an(-.65,.018,v+.035,3.1,f,!0,1.06,.08),hi(-2.16,v,S),v>-10.4){hi(2.16,v,S),V(2.21,.5,v,.22,.11,S-.3,B),V(2.21,.14,v,.22,.12,S-.28,wt);for(let R=-2;R<=2;R++)V(2.21,.34,v+R*.44,.078,.34,.085,X)}}for(let h of[-15.21,-10.73]){let v=h<-14?2.16:2.28,S=10.14;for(let R=0;R<3;R++){let L=v+(S-v)*R/3,N=v+(S-v)*(R+1)/3,k=(L+N)/2,ot=N-L;if(hi(k,h,ot,!0),h<-14)V(k,1.9,h,ot,3.72,.17,Bt),V(k,.44,h,ot-.2,.72,.15,A),$n([k,h+.17,Math.PI],ot-.58,1.78,1.04,!0);else{V(k,.51,h,ot-.24,.12,.24,B),V(k,.12,h,ot-.27,.12,.22,wt);for(let Z=-2;Z<=2;Z++)V(k+Z*.43,.33,h,.083,.32,.083,X)}}}V(0,1.84,-15.22,4.51,3.68,.22,Bt),$n([0,-14.99,Math.PI],2.65,1.78,1.03,!0),V(0,4.054,-15.16,4.51,.79,.18,X),V(0,3.814,-15.03,4.22,.216,.104,H),V(0,3.971,-14.99,4.43,.04,.06,ht);for(let h of[-1,1])V(h*1.8,1.67,9.47,.94,3.34,.2,A),V(h*1.43,1.65,10.1,.19,3.3,1.34,B);V(0,3.9,9.47,4.51,1.46,.2,X),V(0,-.074,10.16,2.88,.15,1.52,J),V(0,3.33,10.16,2.88,.17,1.52,B),V(0,1.64,10.94,2.89,3.31,.16,X),$n([0,10.79,0],2.42,1.78,1.03,!0);let Sn=[],bi=new Map,Hr=new Set,Ks=E1(n,s,Ln),bs=[],js=A1(bs,Sa);function Ss(h,v){let S=Fi.court;return h>S.x0+.1&&h<S.x1-.1&&v>S.z0+.1&&v<S.z1-.1||ae.ladies.some(({b:R})=>h>R.x0+.1&&h<R.x1-.1&&v>R.z0+.1&&v<R.z1-.1)||ae.courts.some(({id:R,b:L})=>R==="queen-mother"&&h>L.x0+.1&&h<L.x1-.1&&v>L.z0+.1&&v<L.z1-.1)}function is(h,v,S,R,L,N,k){return v<3&&Ss(h,S)||!Ks.add(h,v,S,R,L,N,k)?null:(bs.push([h,v,S]),[h,S])}function z(h,v,S={}){let R=v1(S);if(!R)return null;let L=R==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(S.id||"")?-h[3]:h[3],N=String(S.id||h.slice(0,2).join(",")),[k,ot]=me(h,v*(S.lateral??1.93),L*(S.distance??(S.perimeter?3.15:.78))),[Z,at]=T1(N,v,k,ot);return is(Z,S.y??Sa(Z,at,!1),at,h[2]+(L<0?Math.PI:0),R,N,v)}function st(h,v){if(Hr.has(v.id))return;Hr.add(v.id);let S=new kn,R=[],L=[],N=[];S.position.set(v.x,0,v.z),S.rotation.y=h[2];let k=(ot,Z,at,gt,Lt,Ht,Zt,pe)=>{let Se=new yn;Se.position.set(Z,at,gt),Se.scale.set(Lt,Ht,Zt),ot.add(Se);let Me=ae.gates.some(ni=>ni.id===v.id)?Math.floor(v.x/66)+","+Math.floor(v.z/66):"legacy",Rn=pe.id+"|"+Me,dn=bi.get(Rn);dn||(dn={mat:pe,parts:[],mesh:null},bi.set(Rn,dn));let ei={node:Se,batch:dn,i:dn.parts.length};dn.parts.push(ei),N.push(ei)};for(let ot of[-1,1]){let Z=new kn;Z.position.x=ot*1.28,S.add(Z),R.push({pivot:Z,side:ot});let at=-ot*.64;k(Z,at,1.657,0,1.267,2.994,.119,A),v.portal&&ot===1&&k(Z,-1.279,1.657,0,.061,2.994,.142,B);for(let gt of[-1,1]){let Lt=gt*.068;k(Z,at,1,Lt,1.046,1.015,.026,B),k(Z,at,2.43,Lt,1.046,1.007,.026,B);for(let Ht of[1.5,1.69,2.92])k(Z,at,Ht,Lt,1.206,.047,.081,X);for(let Ht of[-1,1])k(Z,at+Ht*.503,2.43,Lt,.031,1.02,.051,it),k(Z,at+Ht*.491,1,Lt,.025,.99,.047,$);for(let Ht of[-.31,0,.31])k(Z,at+Ht,2.43,Lt,.031,.896,.051,X);k(Z,-ot*1.03,1.387,Lt,.126,.163,.052,xt),k(Z,-ot*1.036,1.347,gt*.107,.059,.071,.047,_t)}}if(v.guardSide&&v.monument!=="umen")for(let ot of v.pair?[-1,1]:[1]){let Z=z([...h,v.guardSide],ot,v);Z&&L.push(Z)}S.updateMatrixWorld(!0),Sn.push({gate:v,group:S,parts:N,angle:h[2],hinges:R,guards:L,open:0,waiting:!1,swing:1,access:"unbuilt"})}function y(){for(let h of bi.values()){let v=new To(Ot,h.mat,h.parts.length);for(let S of h.parts)v.setMatrixAt(S.i,S.node.matrixWorld);v.receiveShadow=r,v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),v.boundingSphere.radius+=1.55,h.mesh=v,n.add(v)}}function b(h){for(let{pivot:v,side:S}of h.hinges)v.rotation.y=S*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:v,batch:S,i:R}of h.parts)S.mesh.setMatrixAt(R,v.matrixWorld),S.mesh.instanceMatrix.needsUpdate=!0}function E(h,v){return Fi.gates.find(S=>Math.hypot(h-S.x,v-S.z)<.15)||ae.gates.find(S=>Math.hypot(h-S.x,v-S.z)<.1)||ae.thresholds.filter(S=>Math.hypot(h-S.x,v-S.z)<.1).map(S=>({...S,label:S.name,guardSide:1,pair:!0}))[0]}function U(h,v,S,R=!1){for(let L of Sn){if(!L.open&&!L.waiting&&Math.abs(L.gate.x-h)>4.4&&L.access!=="portal"||!L.open&&!L.waiting&&Math.abs(L.gate.z-v)>4.4&&L.access!=="portal")continue;let N=ul(h,v,L.gate,L.waiting),k=L.access==="open"&&(N.near||!N.clear&&L.open>.55);if(k&&!L.waiting&&L.open<.02){let Z=(h-L.gate.x)*Math.sin(L.angle)+(v-L.gate.z)*Math.cos(L.angle);L.swing=L.gate.id==="cabinet"||Z<=0?1:-1}L.waiting=k;let ot=mm(L.open,k,S,Xo||R);L.open!==ot&&(L.open=ot,b(L))}}function W(h,v){return Sn.every(S=>{let R=S.gate;if(Math.abs(R.x-h)>3.2||Math.abs(R.z-v)>3.2)return!0;let L=ul(h,v,R);return(R.id==="cross"||R.id==="screen")&&Math.abs(L.along)<.19&&Math.abs(L.cross)>1.23&&Math.abs(L.cross)<Fi.w+.06?!1:S.access==="open"&&S.open>=.78||L.clear})}An([0,9.3,0]),An([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])_n(-.1,h,h+8);_n(4.3,-12.95,6),_n(8.35,-12.95,7);let q=T("#625e57",l,.86),et=T("#536a69",l,.86);function nt(h,v,S,R,L,N=!1){if(R<.33||L<.44)return;let k=(Z,at,gt,Lt,Ht,Zt,pe=0)=>V(h+(N?at:Z),S+pe,v+(N?Z:at),N?Ht:Lt,gt,N?Lt:Ht,Zt);k(0,0,.048,L*.64,R,q);for(let Z of[-1,1])k(Z*L*.33,0,.071,.085,R,et,-.014),k(Z*L*.371,0,.094,.035,R,it,-.022);let ot=Math.max(1,Math.floor(R/2.8));for(let Z=0;Z<ot;Z++){let at=(Z+.5)*R/ot-R*.5;k(0,at,.088,L*.71,.175,X,-.017),k(0,at,.096,L*.59,.047,et,-.021)}}V(0,4.56,-2.66,4.7,.26,24.8,X),V(6.26,4.56,-12.95,8.1,.26,4.6,X),nt(0,-2.57,4.404,23.72,4.4),nt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let v=9.18-.714*h;V(0,4.35,v,4.66,.136,.105,h%4===0?K:$),h%4===0&&V(0,4.22,v,4.68,.07,.25,X)}for(let h=0;h<12;h++){let v=2.24+h*.707;V(v,4.35,-12.95,.1,.133,4.64,h%4===0?K:$),h%4===0&&V(v,4.24,-12.95,.19,.09,4.56,X)}let pt=T("#737d81",u);w("stone.webp",[pt],{bump:.012,repeatX:8,repeatY:8}),V(6.8,-.52,3.6,8.9,.61,20.5,pt),V(6.77,-.534,-8.7,8.91,.54,4.35,pt);let rt=T("#aeaa9b",u,.61),ft=T("#686c6c",u,.8),Mt=document.createElement("canvas");Mt.width=256,Mt.height=128;let Rt=Mt.getContext("2d"),Dt=Rt.createLinearGradient(0,0,256,128);Dt.addColorStop(0,"#1c3032"),Dt.addColorStop(.52,"#304448"),Dt.addColorStop(1,"#243c40"),Rt.fillStyle=Dt,Rt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let v=a(h+4)*256,S=a(h+25)*128,R=6+a(h+378)*26;Rt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",Rt.lineWidth=.25+a(h+51)*.65,Rt.beginPath(),Rt.moveTo(v,S),Rt.quadraticCurveTo(v+R*.6,S+1.6,v+R,S-.47),Rt.stroke()}let Ct=new mn(Mt);Ct.colorSpace=Le,Ct.wrapS=Ct.wrapT=ai,Ct.repeat.set(2.2,1.8);let yt=(h,v,S,R)=>V((h.x0+h.x1)*.5,v,(h.z0+h.z1)*.5,h.x1-h.x0,S,h.z1-h.z0,R),vt=ln.bounds,bt=ln.pool,$t={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...$t,x1:bt.x0},{...$t,x0:bt.x1},{x0:bt.x0,x1:bt.x1,z0:$t.z0,z1:bt.z0},{x0:bt.x0,x1:bt.x1,z0:bt.z1,z1:$t.z1}])yt(h,-.34,.34,pt);qt.push(vt),Ft.push(bt,...ln.lawns);for(let h of ln.lawns)yt(h,-.045,.106,ie);let ve=q1(n,bt,Ct,{lit:r}),he=T("#c0b9ab",u,.77),ye=T("#928773",u,.83),_e=T("#a1865f",u,.71,.13),$e=T("#8b7c65",u,.89),Ue=new _i(.093,.099,1,16),Ne=new Qi(1,8,6);function Re(h,v,S,R){dt(h,v,S,.99,.029,.99,$e,0,Ue,Math.PI/2),dt(h,v,S+R*.021,.027,.03,.023,_e,0,At);for(let L=0;L<5;L++){let N=L*Math.PI*2/5;dt(h+Math.cos(N)*.045,v+Math.sin(N)*.045,S+R*.022,.028,.015,.016,_e,0,Ne,0,N)}}let ui=new _i(.071,.109,1,6),Kn=new _i(.087,.054,1,8);function jn(h,v,S,R,{bridge:L=!1,height:N=.43,finish:k=()=>0}={}){let ot=S-h,Z=R-v,at=Math.hypot(ot,Z);if(at<.075)return;let gt=-Math.atan2(Z,ot),Lt=ot/at,Ht=Z/at,Zt=L?.5:.65,pe=Math.max(1,Math.round(at/Zt)),Se=at/pe,Me=(N-.119)/.311,Rn=dn=>.119+(dn-.119)*Me;for(let dn=0;dn<pe;dn++){let ei=(dn+.5)*Se,ni=h+ei*Lt,Ui=v+ei*Ht,Vu=k(ni,Ui),Hu=L?Math.atan2(k(ni+.015,Ui)-k(ni-.015,Ui),.03):0;dt(ni,Vu+N,Ui,Se+(L?.012:.003),.101,.129,he,gt,Ot,0,Hu),dt(ni,Vu+N-.067,Ui,Se-.009,.035,.109,ye,gt,Ot,0,Hu),dt(ni,Vu+.119,Ui,Se-.011,.059,.139,rt,gt,Ot,0,Hu);for(let Sg of[-1,1]){let yp=ei+Sg*Se*.24,Hc=h+yp*Lt,Wc=v+yp*Ht,Wu=k(Hc,Wc);dt(Hc,Wu+Rn(.204),Wc,.98,.131*Me,.98,he,gt,ui),dt(Hc,Wu+Rn(.284),Wc,1,.088*Me,1,ye,gt,Kn),V(Hc,Wu+Rn(.352),Wc,.111,.075*Me,.111,rt,gt)}}for(let dn of[0,at]){let ei=h+dn*Lt,ni=v+dn*Ht,Ui=k(ei,ni);V(ei,Ui+.096,ni,.24,.14,.24,rt,gt),V(ei,Ui+N*.56,ni,.183,N*.76,.183,he,gt),V(ei,Ui+N+.032,ni,.235,.079,.235,ye,gt),dt(ei,Ui+N+.113,ni,.106,.074,.106,he,gt,At)}}let sn=ln.bridges[0],Qs=(sn.z0+sn.z1)/2,Z1=sn.z1-sn.z0;for(let h of[bt.x0,bt.x1]){let v=(bt.z0+bt.z1)/2,S=bt.z1-bt.z0,R=h===bt.x0?.062:-.062;V(h,-.258,v,.29,.61,S+.13,ft),V(h,.056,v,.291,.113,S+.18,rt),V(h,.118,v,.326,.047,S+.18,ye);for(let[L,N]of[[bt.z0+.2,sn.z0-.43],[sn.z1+.39,-10.51],[-9.21,bt.z1-.21]])jn(h+R,L,h+R,N)}for(let h of[bt.z0,bt.z1]){let v=(bt.x0+bt.x1)*.5,S=bt.x1-bt.x0,R=h===bt.z0?.073:-.073;V(v,-.258,h,S,.6,.24,ft),V(v,.057,h,S-.19,.112,.29,rt),V(v,.116,h,S-.23,.047,.31,ye),jn(bt.x0+.24,h+R,bt.x1-.24,h+R)}xe(sn,Ps);let Gd=21,Sc=(sn.x1-sn.x0)/Gd;for(let h=0;h<Gd;h++){let v=sn.x0+(h+.5)*Sc,S=Ps(v,Qs),R=Math.atan2(Ps(v+.01,Qs)-Ps(v-.01,Qs),.02);dt(v,S-.209,Qs,Sc+.022,.362,Z1+.3,ft,0,Ot,0,R);for(let L of[sn.z0-.155,sn.z1+.155])dt(v,S-.062,L,Sc-.013,.173,.129,h%4?rt:he,0,Ot,0,R),dt(v,S+.028,L,Sc+.004,.044,.159,ye,0,Ot,0,R),h%3===1&&Re(v,S-.033,L+(L>Qs?.071:-.071),L>Qs?1:-1)}for(let h of[sn.z0-.106,sn.z1+.106]){let v=R=>Ps(R,Qs),S=[sn.x0+.05,sn.x0+1.5,(sn.x0+sn.x1)*.5,sn.x1-1.5,sn.x1-.05];jn(S[0],h,S.at(-1),h,{bridge:!0,height:.69,finish:v});for(let R of S.slice(1,-1)){let L=v(R);V(R,L+.379,h,.162,.757,.206,he),V(R,L+.749,h,.224,.098,.253,ye),dt(R,L+.831,h,.122,.109,.122,he,0,At)}}function Qn(h,v,S,R){V(h,-.05,v,S+.6,.42,R+.75,wt),V(h,1.53,v,S,2.7,R,Bt);let L=v+R/2+.065;for(let k=-Math.floor(S/2);k<=Math.floor(S/2);k+=2)V(h+k,1.43,L,.15,2.63,.18,A),$n([h+k+.82,L,Math.PI],1.28,1.71,.76,!0);let N=Math.atan2(1.06,R/2);for(let k of[-1,1])dt(h,3.34,v+k*R*.26,S+.85,.16,Math.hypot(R/2,1.06)+.65,Wt,0,Ot,k*N),V(h,2.83,v+k*(R/2+.35),S+.94,.16,.17,It);V(h,3.91,v,S+.46,.17,.15,It)}let wc=document.createElement("canvas");wc.width=512,wc.height=128;let Si=wc.getContext("2d");Si.fillStyle="#938e80",Si.fillRect(0,0,512,128),Si.globalAlpha=.38,Si.drawImage(u.image,0,0,512,128),Si.globalAlpha=1;for(let h=0;h<2;h++){let v=h*64,S=h*64;for(let R=-1;R<4;R++){let L=R*128+S;Si.fillStyle=R%3?"#615b5015":"#e0d7b921",Si.fillRect(L,v,128,64),Si.fillStyle="#504b413e",Si.fillRect(L,v,128,2),Si.fillRect(L,v,2,64),Si.fillStyle="#d5cec01f",Si.fillRect(L+2,v,1,64)}}let qo=new mn(wc);qo.colorSpace=Le,qo.wrapS=qo.wrapT=ai,qo.anisotropy=Math.min(8,gn.capabilities.getMaxAnisotropy());let J1=T("#ada99e",qo,.94,0,{side:nn}),Ec=[],Vd=[],Hd=[];function $1(h,v,S,R){for(let L of[-1,1]){let N=L*.218,k=.035,ot=.375,Z=S*.5,at=Ec.length/3,gt=R?h-Z:v-Z,Lt=gt+S;R?Ec.push(gt,k,v+N,Lt,k,v+N,gt,ot,v+N,Lt,ot,v+N):Ec.push(h+N,k,gt,h+N,k,Lt,h+N,ot,gt,h+N,ot,Lt),Vd.push(gt/2.86,0,Lt/2.86,0,gt/2.86,1,Lt/2.86,1),Hd.push(at,at+1,at+2,at+2,at+1,at+3)}}function K1(){let h=new Ge;h.setIndex(Hd),h.setAttribute("position",new de(Ec,3)),h.setAttribute("uv",new de(Vd,2)),h.computeVertexNormals();let v=new Te(h,J1);v.receiveShadow=r,n.add(v)}function Wd(h,v,S,R){if(S<.08)return;let L=(k,ot,Z,at,gt,Lt)=>V(h+(R?k:0),ot,v+(R?0:k),R?Z:gt,at,R?gt:Z,Lt);L(0,.202,S,.4,.408,wt),$1(h,v,S,R),L(0,.415,S,.087,.445,rt),L(0,2.38,S,.051,.365,B),L(0,2.528,S+.035,.073,.485,$);for(let k of[-1,1])V(h+(R?0:k*.255),2.581,v+(R?k*.255:0),R?S+.04:.14,.07,R?.14:S+.04,It);let N=Math.floor(S/3.25);for(let k=1;k<=N;k++)L((k/(N+1)-.5)*S,.21,.115,.38,.451,rt)}function We(h,v,S){let R=(v+S)/2,L=S-v;V(h,1.18,R,.29,2.52,L,Bt),Wd(h,R,L,!1),V(h,2.52,R,.53,.17,L+.12,Wt),V(h-.13,2.43,R,.17,.061,L+.1,It)}function Be(h,v,S){let R=(v+S)/2,L=S-v;V(R,1.18,h,L,2.52,.29,Bt),Wd(R,h,L,!0),V(R,2.52,h,L+.12,.17,.53,Wt),V(R,2.42,h+.13,L+.1,.058,.17,It)}let Yo=ln.exits.east,Wr=ln.exits.south,Zo=ln.exits.north;We(vt.x1+.3,vt.z0,Yo.z-1.42),We(vt.x1+.3,Yo.z+1.42,vt.z1),Be(vt.z1-.24,vt.x0,Wr.x-1.42),Be(vt.z1-.24,Wr.x+1.42,vt.x1+.34),Be(vt.z0-.23,vt.x0,Zo.x-1.42),Be(vt.z0-.23,Zo.x+1.42,vt.x1+.34),We(vt.x0+.225,vt.z0,-14.91),We(vt.x0+.225,-10.97,vt.z1);function hn(h,v,S,R=!1,L={}){let N=[h,v,S];An(N,{outer:!0,open:R,...L});let k=Math.cos(S),ot=-Math.sin(S);for(let Z of[-1,1])Je(h+Z*1.76*k,v+Z*1.76*ot,4.03);for(let Z=-2;Z<=2;Z++){let at=Z*.22;re(N,0,4.512-Math.abs(Z)*.123,at,4.31+Math.abs(Z)*.14,.122,.277,Wt)}re(N,0,4.67,0,4.48,.082,.15,It),re(N,0,4.09,0,4.1,.15,.916,K)}hn(vt.x1+.26,Yo.z,Math.PI/2,!0),hn(Wr.x,vt.z1-.17,0,Wr.open,{id:"yardSouth",label:Wr.label}),hn(Zo.x,vt.z0-.16,Math.PI,Zo.open,{id:"yardNorth",label:Zo.label});let ss=[vt.x1+.26,Yo.z,Math.PI/2],Tc=T("#a78350",null,.61,.29),j1=T("#4e382c",l,.69);re(ss,0,3.98,-.53,2.038,.78,.145,j1),re(ss,0,3.982,-.61,1.77,.753,.032,P);for(let h of[3.59,4.37])re(ss,0,h,-.608,2.11,.039,.096,Tc);for(let h of[-1,1]){let v=h*1.196;re(ss,v,3.945,-.57,.246,.63,.089,A),re(ss,v,4.31,-.567,.332,.07,.155,Tc),re(ss,h*1.56,4.22,-.427,.294,.13,.28,K),re(ss,h*1.56,4.13,-.431,.225,.06,.237,Tc),re(ss,h*1.57,3.65,-.396,.401,.12,.27,B)}for(let h=0;h<12;h++){let v=(h-5.5)*.291;re(ss,v,4.315,-.654,.093,.083,.05,[K,Tc,$][h%3])}let fu=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,v,S]of r?fu:[fu[0],fu[3]]){let R=new lc("#ffbb78",S,5.6,2);R.position.set(h,1.71,v),n.add(R),an(h+.38,.012,v,1.24,m,!1,.73,.11)}let Q1=new Ws(1,1),Xd=T("#4e5441",u,.99),qd=T("#5c584c",u,.96);for(let h of ln.trees){for(let v=0;v<7;v++){let S=v*2.399+h.variant*.58,R=.14+a(v+h.variant*27)*.11,L=h.x+Math.cos(S)*R,N=h.z+Math.sin(S)*R;dt(L,.038,N,.093+a(v+19)*.043,.071+a(v+10)*.055,.084,v%3?qd:Xd,S,Q1,.16,.22)}an(h.x,.019,h.z,2.14,m,!1,.67,.34)}let tg=I1({block:dt,surface:g,stone:u,wood:l}),Jo=[],Yd=[],eg=C1(ae.galleries);function Zd(h,v,S=0){return S<3&&(eg(h,v,.22)||R1(Jo,h,v))?!1:(S<3&&_.push([h,v,4,.76]),tg(h,v,S),!0)}function ws(h,v){Yd.push([h,v])}for(let[h,v]of ln.posts)ws(h,v);let Wn=wn.bounds,du=Wn.x1+.19,pu=Wn.z0-.18,mu=Wn.z1+.18;function zn(h,v,S,R,L=!1){let N=v===R,k=N?S-h:R-v,ot=(h+S)*.5,Z=(v+R)*.5;V(ot,1.9,Z,N?k:.185,3.8,N?.185:k,Bt),V(ot,.49,Z,N?k:.214,.78,N?.214:k,X),V(ot,.91,Z,N?k:.227,.084,N?.227:k,B);let at=Math.max(1,Math.floor(k/1.13));if(k>.39)for(let gt=0;gt<at;gt++)for(let Lt of[-.118,.118]){let Ht=((gt+.5)/at-.5)*k,Zt=k/at-.091;V(ot+(N?Ht:Lt),.47,Z+(N?Lt:Ht),N?Zt:.043,.47,N?.043:Zt,B),V(ot+(N?Ht:Lt*1.22),.47,Z+(N?Lt*1.22:Ht),N?Zt-.068:.018,.36,N?.018:Zt-.068,X)}for(let gt of[3.51,3.65,3.87])V(ot,gt,Z,N?k:.22,.075,N?.22:k,gt===3.65?H:B);if(!L)for(let[gt,Lt]of[[.23,1],[.77,-1]]){let Ht=N?h+k*gt:h,Zt=N?v:v+k*gt,pe=Math.min(1.05,k*.36);V(Ht,2.035,Zt,N?pe:.226,1.35,N?.226:pe,X);let Se=N?[Ht,Zt+.173,Math.PI]:[Ht+.173,Zt,-Math.PI/2],Me=N?[Ht,Zt-.173,0]:[Ht-.173,Zt,Math.PI/2];$n(Se,pe-.11,1.29,1.39,!0),$n(Me,pe-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])zn(...h);function tr(h,v,S,R){v>3&&Jo.push(...h);let L=ot=>Array.from(new Set(h.flatMap(Z=>[Z[ot+"0"],Z[ot+"1"]]))).sort((Z,at)=>Z-at),N=L("x"),k=L("z");for(let ot=1;ot<N.length;ot++)for(let Z=1;Z<k.length;Z++){let[at,gt,Lt,Ht]=[N[ot-1],N[ot],k[Z-1],k[Z]],Zt=(at+gt)*.5,pe=(Lt+Ht)*.5;h.some(Se=>je(Se,Zt,pe))&&yt({x0:at,x1:gt,z0:Lt,z1:Ht},v,S,R)}}let Jd=wn.approach.slice(0,4);qt.push(...wn.approach),tr(Jd,4.14,.28,X),nt(37.22,-12.95,4.017,4.77,2.45,!0),nt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let v=0;v<8;v++){let S=34.55+(h+.5)*1.01,R=-19.12+(v+.5)*1;if(!Jd.some(N=>je(N,S,R)))continue;V(S,4,R,1.02,.105,.17,(v+h)%4===0?A:$)}for(let[h,v,S]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])_n(h,v,S);qt.push(Wn),Ft.push(...wn.lawns);for(let h of wn.lawns)yt(h,-.045,.106,ie);We(Wn.x0-.16,Wn.z0,-18.8),We(Wn.x0-.16,-16.08,Wn.z1),hn(Wn.x0-.13,wn.entries.toCourt.z,Math.PI/2,!0);let $o=wn.exits.east,Ko=wn.exits.north,jo=wn.exits.south;We(du,Wn.z0,$o.z-1.42),We(du,$o.z+1.42,Wn.z1),Be(pu,Wn.x0,Ko.x-1.42),Be(pu,Ko.x+1.42,Wn.x1+.19),Be(mu,Wn.x0,jo.x-1.42),Be(mu,jo.x+1.42,Wn.x1+.19),hn(du,$o.z,Math.PI/2,$o.open),hn(Ko.x,pu,Math.PI,Ko.open,{id:"residenceNorth",label:Ko.label}),hn(jo.x,mu,0,jo.open,{id:"residenceSouth",label:jo.label}),Qn(47.22,-28.54,8.63,3.71),Qn(60.35,-4.75,6.65,3.66);for(let[h,v]of wn.posts)ws(h,v);let fi=vn.bounds,Xr=vn.northGate,Qo=vn.eastGate,gu=fi.z0-.18,xu=fi.z1+.18,_u=fi.x1+.18,vu=fi.x0-.15,ta=54.34,$d=52.92,Kd=55.76;qt.push(...vn.approach),tr(vn.approach,4.18,.24,X),nt(ta,-28.05,4.061,5.27,2.67);for(let h of[$d,Kd])zn(h,-31,h,-24.83);for(let h=0;h<6;h++){let v=-30.61+h*1.03;V(ta,4.03,v,2.91,.132,.179,h%2?$:K)}_n(ta,-28.16,18),qt.push(fi),Ft.push(...vn.lawns);for(let h of vn.lawns)yt(h,-.045,.106,ie);Be(xu,fi.x0,$d),Be(xu,Kd,fi.x1),hn(ta,xu,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Be(gu,fi.x0,Xr.x-1.42),Be(gu,Xr.x+1.42,fi.x1),We(_u,fi.z0,Qo.z-1.42),We(_u,Qo.z+1.42,fi.z1),hn(Xr.x,gu,Math.PI,Xr.open,{id:"northCourtNorth",label:Xr.label}),hn(_u,Qo.z,Math.PI/2,Qo.open,{id:"northCourtEast",label:Qo.label});let ea=vn.westGate;We(vu,fi.z0,ea.z-1.42),We(vu,ea.z+1.42,fi.z1),hn(vu,ea.z,-Math.PI/2,ea.open,{id:"northCourtWest",label:ea.label});for(let h=0;h<vn.arcade.length;h++){let v=vn.arcade[h];if(Je(46.1,v,3.81),Je(47.24,v,3.81),vn.arcade[h+1]-v<2.1){let S=v+.98;hi(46.14,S,1.96),V(46.64,4.35,S,1.73,.27,2,X),V(46.64,4.52,S,2.06,.17,2.05,Wt)}}Qn(47.47,-47.33,8.95,3.92),Qn(60.49,-48.16,8.48,3.89);for(let[h,v]of vn.posts)ws(h,v);let qe=en.bounds,fn=en.pond,qr=en.northGate,er=en.eastGate,Ac=en.entry.x,jd=52.88,Qd=55.8;qt.push(...en.approach),tr(en.approach,4.23,.23,X),nt(Ac,-48.46,4.114,6.37,2.63);for(let h of[jd,Qd])zn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let v=-50.94+h*1.03;V(Ac,4.07,v,2.87,.135,.178,h%3?$:K)}_n(Ac,-48.23,21),Be(qe.z1+.15,qe.x0,jd),Be(qe.z1+.15,Qd,qe.x1),hn(Ac,qe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Be(qe.z0-.18,qe.x0,qr.x-1.42),Be(qe.z0-.18,qr.x+1.42,qe.x1+.19),We(qe.x1+.18,qe.z0,er.z-1.42),We(qe.x1+.18,er.z+1.42,qe.z1),We(qe.x0-.16,qe.z0,qe.z1),hn(qr.x,qe.z0-.18,Math.PI,qr.open,{id:"gardenNorth",label:qr.label}),hn(qe.x1+.18,er.z,Math.PI/2,er.open,{id:"gardenEast",label:er.label});let nr=new Ro;nr.moveTo(qe.x0,-qe.z0),nr.lineTo(qe.x1,-qe.z0),nr.lineTo(qe.x1,-qe.z1),nr.lineTo(qe.x0,-qe.z1),nr.closePath();let tp=new br;tp.absellipse(fn.x,-fn.z,fn.rx+.08,fn.rz+.08,0,Math.PI*2,!0),nr.holes.push(tp);let ep=new rc(nr,42),Cc=ep.attributes.uv;for(let h=0;h<Cc.count;h++)Cc.setXY(h,Cc.getX(h)*.12,Cc.getY(h)*.12);let Rc=new Te(ep,ie);Rc.rotation.x=-Math.PI*.5,Rc.position.y=.008,Rc.receiveShadow=r,n.add(Rc);let ng=uu(n,{x:fn.x,z:fn.z,rx:fn.rx+.045,rz:fn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},Ct,{lit:r}),ig=new Ws(1,1);for(let[h,v,S]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let R=fn.x+Math.cos(h)*(fn.rx-.22),L=fn.z+Math.sin(h)*(fn.rz-.27);dt(R,S*.27-.077,L,v,S*.68,v*.81,h>2&&h<3?wt:rt,h,ig,.12,.34)}for(let h=0;h<56;h++){let v=h/56*Math.PI*2,S=(h+1)/56*Math.PI*2,R=fn.x+Math.cos(v)*(fn.rx+.105),L=fn.x+Math.cos(S)*(fn.rx+.105),N=fn.z+Math.sin(v)*(fn.rz+.105),k=fn.z+Math.sin(S)*(fn.rz+.105),ot=Math.hypot(L-R,k-N),Z=-Math.atan2(k-N,L-R),at=(R+L)*.5,gt=(N+k)*.5;V(at,-.163,gt,ot+.02,.25,.174,wt,Z),V(at,-.029,gt,ot+.009,.132,.197,h%5===0?wt:rt,Z),V(at,.043,gt,ot+.004,.031,.15,he,Z)}let sg=T("#c0bcab",Ut,.94,0,{side:nn});function np(h){for(let v of h.paths){let S=[],R=[],L=[];for(let ot=0;ot<v.length;ot++){let[Z,at]=v[ot],[gt,Lt]=v[Math.max(0,ot-1)],[Ht,Zt]=v[Math.min(v.length-1,ot+1)],pe=Math.hypot(Ht-gt,Zt-Lt),Se=h.pathHalfWidth;for(let Me of[-1,1]){let Rn=Z+(Zt-Lt)/pe*Se*Me,dn=at-(Ht-gt)/pe*Se*Me;S.push(Rn,.026,dn),R.push(Rn/4.24,-dn/4.24)}if(ot>0){let Me=ot*2;L.push(Me-2,Me-1,Me,Me,Me-1,Me+1)}}let N=new Ge;N.setIndex(L),N.setAttribute("position",new de(S,3)),N.setAttribute("uv",new de(R,2)),N.computeVertexNormals();let k=new Te(N,sg);k.receiveShadow=r,n.add(k)}}np(en);let yu=en.pavilion,Mu=yu.x,bu=yu.z,Es=(h,v,S,R,L)=>{let N=new Te(new _i(v,S,R,6),L);N.rotation.y=Math.PI/6,N.position.set(Mu,h,bu),N.castShadow=r,N.receiveShadow=r,n.add(N)};Es(-.04,2.38,2.41,.1,rt),Es(.01,2.35,2.39,.06,wt);for(let[h,v]of yu.columns)Je(h,v);Es(4.24,2.61,2.62,.16,H),Es(4.38,2.86,2.89,.12,It),Es(4.55,2.98,3.12,.213,Wt),Es(4.89,2.35,2.98,.49,Wt),Es(5.34,1.08,2.36,.41,Wt),Es(5.62,.4,1.08,.22,It),zt(Mu,5.88,bu,.115,.39,ht),_n(Mu,bu,26);for(let[h,v]of en.lamps)ws(h,v);let Pc=new Ws(1,1);for(let[h,v]of en.rocks.entries())dt(v.x,v.h*.34,v.z,v.r,v.h*.67,v.r*.77,h%2?wt:rt,h*.86,Pc,.19,.28);Qn(48.05,-75.25,8.8,4),Qn(60.16,-75.14,8.9,3.85);let Cn=Xn.bounds,rg=Xn.approach,Fe=Xn.water,wi=Xn.bridge,Yr=Cn.x0-.16,ir=Cn.x1+.18,na=er.z;qt.push(rg);for(let h of[na-1.41,na+1.41])Be(h,er.x,Yr);We(Yr,Cn.z0,na-1.42),We(Yr,na+1.42,Cn.z1),hn(Yr,na,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Be(Cn.z0-.16,Yr,ir),Be(Cn.z1+.16,Yr,ir);let Di=Xn.eastGate;We(ir,Cn.z0,Di.z-1.42),We(ir,Di.z+1.42,Cn.z1);let Ic=(h,v,S,R)=>V((h+v)/2,-.019,(S+R)/2,v-h,.052,R-S,ie);Ic(Cn.x0,Fe.x0,Cn.z0,Cn.z1),Ic(Fe.x1,Cn.x1,Cn.z0,Cn.z1),Ic(Fe.x0,Fe.x1,Cn.z0,Fe.z0),Ic(Fe.x0,Fe.x1,Fe.z1,Cn.z1);let og=uu(n,{x:(Fe.x0+Fe.x1)*.5,z:(Fe.z0+Fe.z1)*.5,rx:(Fe.x1-Fe.x0)*.5,rz:(Fe.z1-Fe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},Ct,{lit:r});for(let h of[Fe.x0,Fe.x1])for(let[v,S]of[[Fe.z0,wi.z0],[wi.z1,Fe.z1]]){let R=Math.ceil((S-v)/.76),L=(S-v)/R,N=h===Fe.x0?1:-1;for(let ot=0;ot<R;ot++){let Z=v+(ot+.5)*L;V(h,-.137,Z,.22,.21,L+.005,wt),V(h+N*.025,-.03,Z,.215,.164,L-.013,ot%4?rt:wt),V(h+N*.025,.06,Z,.235,.034,L-.006,he)}let k=h+N*.09;jn(k,v+.23,k,v+Math.min(1.63,(S-v)*.41),{height:.38}),jn(k,S-Math.min(1.74,(S-v)*.42),k,S-.24,{height:.38})}for(let h of[Fe.z0,Fe.z1]){let v=(Fe.x0+Fe.x1)*.5;V(v,-.048,h,Fe.x1-Fe.x0,.22,.22,rt),V(v,.064,h,Fe.x1-Fe.x0+.1,.035,.23,he),jn(Fe.x0+.13,h,Fe.x1-.13,h,{height:.38})}np(Xn),xe(wi,lr);let Lc=(wi.z0+wi.z1)/2,ag=wi.z1-wi.z0,Su=18,wu=(wi.x1-wi.x0)/Su;for(let h=0;h<Su;h++){let v=wi.x0+(h+.5)*wu,S=lr(v,Lc),R=Math.atan2(lr(v+.01,Lc)-lr(v-.01,Lc),.02);V(v,S-.18,Lc,wu+.016,.31,ag+.21,wt,0,Ot,0,R);for(let L of[wi.z0-.077,wi.z1+.077])V(v,S+.27,L,wu+.012,.113,.126,rt,0,Ot,0,R),(h%4===0||h===Su-1)&&V(v,S+.143,L,.123,.36,.15,wt)}for(let[h,v]of Xn.lamps)ws(h,v);for(let[h,v]of Xn.rocks.entries())dt(v.x,v.h*.39,v.z,v.r,v.h*.71,v.r*.85,h%2?wt:rt,h*.86,Pc,.19,.28);let ti=hr,oe=ti.frame;hn(ir,Di.z,Math.PI/2,Di.open,{id:"eastGardenEast",label:Di.label}),qt.push(...ti.arms);let cg=[{x0:Di.x-.14,x1:oe.west+.02,z0:oe.neckNorth-.18,z1:oe.neckSouth+.2},{x0:oe.west-.18,x1:oe.east+.2,z0:oe.north-.14,z1:oe.south+.17}];tr(cg,4.52,.23,X),zn(Di.x,oe.neckNorth,oe.west,oe.neckNorth),zn(Di.x,oe.neckSouth,oe.west,oe.neckSouth),Be(oe.south,oe.west,oe.east),We(oe.east,oe.north,oe.south);let zc=oe.south-oe.north,Dc=(oe.north+oe.south)/2;V(oe.east,3.54,Dc,.265,1.96,zc,Bt),V(oe.east-.155,3.94,Dc,.128,.21,zc,X),V(oe.east-.18,3.86,Dc,.07,.042,zc,it),V(oe.east-.16,2.77,Dc,.08,.102,zc,B);for(let h=0;h<ti.bays.length;h++){let v=ti.bays[h];Je(oe.west,v),h&&hi(oe.west,(v+ti.bays[h-1])/2,v-ti.bays[h-1]);let S=[oe.east-.14,v,Math.PI/2];re(S,0,1.52,.143,1.72,1.79,.154,X),$n(S,1.58,1.27,1.03,!0)}let Uc=oe.west+.03,lg=[[oe.north,oe.neckNorth],[oe.neckSouth,oe.south]];for(let[h,v]of lg){if(v-h<.25)continue;let S=(h+v)*.5,R=v-h;V(Uc,.143,S,.38,.28,R,wt),V(Uc,.8,S,.225,.129,R,B),V(Uc,.34,S,.19,.09,R,X);let L=Math.floor(R/.47);for(let N=0;N<L;N++)V(Uc,.57,h+(N+.5)*R/L,.1,.46,.104,N%5===0?A:B)}for(let h=0;h<15;h++){let v=oe.north+.54+h*1.22;V(oe.center,4.21,v,3.54,.15,.143,h%3?$:K)}for(let[h,v]of ti.lanterns.entries())_n(oe.center,v,31+h);_n(91.37,Di.z,30);let Eu=oe.south-oe.north+.52,Nc=(oe.north+oe.south)/2;for(let h of[-1,1]){let v=oe.center+h*1.03;dt(v,4.91,Nc,2.24,.19,Eu,Wt,0,Ot,0,-h*.345),V(oe.center+h*2.087,4.57,Nc,.108,.13,Eu+.07,It),V(91.91,4.64,Di.z+h*1.72,4.95,.15,.16,Wt)}V(oe.center,5.25,Nc,.198,.16,Eu+.2,It),nt(oe.center,Nc,4.343,oe.south-oe.north-.49,oe.east-oe.west-.19),Be(oe.north,oe.west-.05,ti.end.x-1.42),Be(oe.north,ti.end.x+1.42,oe.east+.05),hn(ti.end.x,ti.end.z,Math.PI,ti.end.open,{id:"sideGalleryNorth",label:ti.end.label}),V(92.1,-.07,-74.7,5.32,.14,14.95,ie),We(ir,oe.north,Cn.z0-.16),Be(oe.north,ir,oe.west-.04),Qn(106.6,-86.86,7.4,4.1);function Fc(h,v,{room:S=!1,id:R,label:L}={}){for(let[N,k,ot,Z,at]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let gt=v.filter(Zt=>Zt.side===N).sort((Zt,pe)=>Zt.axis-pe.axis),Lt=(Zt,pe)=>{if(!(pe-Zt<.025))if(S){at==="z"?zn(Zt,k,pe,k):zn(k,Zt,k,pe);let Se=at==="z",Me=(Zt+pe)*.5;V(Se?Me:k,3.98,Se?k:Me,Se?pe-Zt:.204,.4,Se?.204:pe-Zt,X),V(Se?Me:k,4.11,Se?k:Me,Se?pe-Zt:.234,.046,Se?.234:pe-Zt,it)}else at==="z"?Be(k,Zt,pe):We(k,Zt,pe)},Ht=ot;for(let Zt of gt){Lt(Ht,Math.max(ot,Zt.axis-1.42)),Ht=Zt.axis+1.42;let pe=at==="z"?Zt.axis:k,Se=at==="z"?k:Zt.axis,Me=N==="n"?Math.PI:N==="s"?0:N==="e"?Math.PI/2:-Math.PI/2;Zt.skip||hn(pe,Se,Me,Zt.open,{id:S?R:R&&`${R}:${N}:${Zt.axis}`,label:Zt.label||L,requires:Zt.requires})}Lt(Ht,Z)}}function ip(h,v=!1){qt.push(...h.arms),tr(h.arms,4.32,.22,X);let S=[...new Set(h.arms.flatMap(Z=>[Z.x0,Z.x1]))].sort((Z,at)=>Z-at),R=[...new Set(h.arms.flatMap(Z=>[Z.z0,Z.z1]))].sort((Z,at)=>Z-at),L=(Z,at)=>h.arms.some(gt=>Z>gt.x0&&Z<gt.x1&&at>gt.z0&&at<gt.z1),N=(Z,at,gt)=>[0,h.line.length-1].some(Lt=>{let[Ht,Zt]=h.line[Lt],[pe,Se]=h.line[Lt?Lt-1:1];return gt==="z"?pe===Ht&&Math.abs(at-Zt)<.6&&Math.abs(Z-Ht)<=h.w:Se===Zt&&Math.abs(Z-Ht)<.6&&Math.abs(at-Zt)<=h.w}),k=(Z,at,gt)=>{if(N((at+gt)/2,Z,"z"))return;let Lt=Math.ceil((gt-at)/4.3);for(let Ht=0;Ht<Lt;Ht++)zn(at+(gt-at)*Ht/Lt,Z,at+(gt-at)*(Ht+1)/Lt,Z)},ot=(Z,at,gt)=>{if(N(Z,(at+gt)/2,"x"))return;let Lt=Math.ceil((gt-at)/4.3);for(let Ht=0;Ht<Lt;Ht++)zn(Z,at+(gt-at)*Ht/Lt,Z,at+(gt-at)*(Ht+1)/Lt)};for(let Z of S)for(let at=1;at<R.length;at++){let gt=R[at-1],Lt=R[at],Ht=(gt+Lt)/2;L(Z-.008,Ht)!==L(Z+.008,Ht)&&ot(Z,gt,Lt)}for(let Z of R)for(let at=1;at<S.length;at++){let gt=S[at-1],Lt=S[at],Ht=(gt+Lt)/2;L(Ht,Z-.008)!==L(Ht,Z+.008)&&k(Z,gt,Lt)}for(let Z=1;Z<h.line.length;Z++){let[at,gt]=h.line[Z-1],[Lt,Ht]=h.line[Z],Zt=Math.hypot(at-Lt,gt-Ht),pe=Math.max(1,Math.floor(Zt/1.3));for(let Me=0;Me<pe;Me++){let Rn=(Me+.5)/pe,dn=at+(Lt-at)*Rn,ei=gt+(Ht-gt)*Rn;V(dn,4.14,ei,at===Lt?h.w*2+.12:.17,.14,at===Lt?.17:h.w*2+.12,Me%3===0?K:$)}v?Tn.segment(at,gt,Lt,Ht,h.w-.08,4.08,{blush:!0}):Zt>1.4&&nt((at+Lt)/2,(gt+Ht)/2,4.192,Zt-.39,h.w*2-.21,at!==Lt);let Se=Math.max(1,Math.floor(Zt/5.6));for(let Me=0;Me<Se;Me++){let Rn=(Me+.5)/Se;_n(at+(Lt-at)*Rn,gt+(Ht-gt)*Rn,40+Z+Me)}}}let sp=T("#53624f",l,.83),rp=T("#765354",l,.87),hg=T("#aa865f",l,.91);function Tu(h){let{x:v,z:S,w:R,d:L,kind:N}=h;if(N==="bookWall"){V(v,1.05,S,R,1.98,.081,X);for(let k of[-1,0,1])V(v+k*(R*.5-.056),1.01,S,.114,2,L+.06,B);for(let k of[.21,.59,1,1.43,1.89])if(V(v,k,S,R,.071,L+.16,B),k<1.6)for(let ot=0;ot<11;ot++){let Z=v-R*.435+ot*R*.086,at=.165+ot*7%5*.021;V(Z,k+.04+at*.5,S+L*.13,.16+ot%4*.025,at,L*.7,[ce,tt,B,K][(ot+Math.round(k*8))%4])}}else if(N==="rack"){V(v,1.08,S,R,.16,L,X),V(v,2.01,S,R+.12,.14,L+.1,B);for(let k of[-1,1])V(v,1.02,S+k*(L-.11)*.5,R,2.03,.12,X);for(let k of[.23,.61,1.05,1.51])V(v,k,S,R,.072,L,B);for(let k=0;k<8;k++){let ot=S-L*.36+k*L*.103;V(v,.84+k%2*.025,ot,R*.68,.32,.115,[ce,K,B][k%3]),V(v,1.27+k%3*.035,ot,R*.6,.29,.135,[ce,tt,B][k%3])}}else if(N==="chest")V(v,.33,S,R,.64,L,X),V(v,.68,S,R+.07,.11,L+.07,B),V(v,.41,S+L*.52,R*.16,.12,.038,ht);else if(N==="bed"){V(v,.23,S,R,.39,L,X),V(v,.46,S,R-.19,.2,L-.17,sp),V(v-.55,.6,S+.03,R*.64,.12,L*.83,rp);for(let k of[-1,1])for(let ot of[-1,1])V(v+k*(R*.5-.07),1.25,S+ot*(L*.5-.07),.13,2.5,.13,B);V(v,2.49,S,R+.13,.14,L+.13,B),V(v-R*.46,1.49,S,.08,1.81,L-.02,St)}else if(N==="screen"){V(v,.12,S,R+.2,.19,L+.23,X),V(v,1.06,S,R,1.65,L,B);for(let k=-1;k<=1;k++)$n([v+k*R/3,S+L*.55,Math.PI],R/3-.17,1.25,.44,!0)}else{let k=N==="bench"?.46:.76;V(v,k,S,R+.065,.12,L+.065,B);for(let ot of[-1,1])for(let Z of[-1,1])V(v+ot*R*.37,k*.48,S+Z*L*.34,.13,k*.98,.13,X);N==="table"&&(V(v+.37,k+.086,S+.04,.73,.041,.33,ce),V(v-.67,k+.095,S-.053,.26,.115,.23,_t))}}function ug(h){let v=h.bounds,S=(v.x0+v.x1)/2,R=(v.z0+v.z1)/2,L=v.x1-v.x0,N=v.z1-v.z0;Fc(v,[h.door],{room:!0,id:h.id,label:h.label}),V(S,4.28,R,L+.66,.28,N+.51,X),V(S,4.41,R,L+.98,.16,N+.83,K);for(let k of[-1,1]){let ot=(N+1.16)*.5;dt(S,4.93,R+k*ot*.48,L+1.36,.19,ot+.24,Wt,0,Ot,k*.26,0),V(S,4.56,R+k*(ot+.08),L+1.44,.14,.12,It)}V(S,5.29,R,L+1.53,.145,.16,It),nt(S,R,4.123,L-.57,N-.4,!0);for(let k=v.x0+.95;k<v.x1-.4;k+=1.36)V(k,4.03,R,.145,.15,N+.3,$);for(let k of[S-L*.23,S+L*.23])Vr(k,R,Math.round(k)%31);if(h.style!=="guard"){let k=h.style==="private"||h.style==="reading"?sp:rp;V(S,.004,R,L*.53,.032,N*.54,hg),V(S,.018,R,L*.53-.2,.022,N*.54-.2,k)}for(let k of h.furniture)Tu(k)}for(let h of al.links)ip(h);for(let h of al.courts){let v=h.bounds;qt.push(v),Ft.push(...h.lawns);for(let S of h.lawns)yt(S,-.045,.106,ie);Fc(v,h.gates,{id:h.id});for(let[S,R]of h.lamps)ws(S,R);for(let S of h.rooms)ug(S)}let Pe=Fi,Au=T("#564739",u,.91),fg=T("#6d554b",l,.83);function dg(){qt.push(...Pe.arms),tr(Pe.arms,4.33,.231,X);let h=[];for(let N of Pe.arms)h.push({x0:N.x0-11.1,x1:N.x1+11.1,z0:N.z0-9.4,z1:N.z1+9.4});tr(h,-.188,.164,Au),Be(-30.63,120.4,232.3),Be(-10.35,120.4,234),We(234,-81.4,-30.6),We(255.12,-80.4,-30.4),We(120.41,-29.6,-24.8),Be(-41.12,97.32,114.3),Qn(132.03,-33.95,9.12,4.85),Qn(154.7,-34.86,12.5,5.1),Qn(187.14,-34.7,11.8,5),Qn(218.83,-7.42,12.1,4.9),Qn(260.96,-58.63,9.5,4.9),Qn(228.4,-69.3,10.3,5.5);let v=[...new Set(Pe.arms.flatMap(N=>[N.x0,N.x1]))].sort((N,k)=>N-k),S=[...new Set(Pe.arms.flatMap(N=>[N.z0,N.z1]))].sort((N,k)=>N-k),R=(N,k)=>Pe.arms.some(ot=>N>ot.x0&&N<ot.x1&&k>ot.z0&&k<ot.z1);function L(N,k,ot,Z){let at=k-N,gt=(N+k)*.5;if(at<.015||!Z&&Math.abs(ot-Pe.line[0][0])<.52&&Math.abs(gt-Pe.line[0][1])<=Pe.w||Z&&Math.abs(ot-Pe.line.at(-1)[1])<.62&&Math.abs(gt-Pe.line.at(-1)[0])<=Pe.w)return;V(Z?gt:ot,.68,Z?ot:gt,Z?at:.2,1.37,Z?.2:at,Bt),V(Z?gt:ot,.158,Z?ot:gt,Z?at:.3,.3,Z?.3:at,Au),V(Z?gt:ot,1.376,Z?ot:gt,Z?at:.33,.12,Z?.33:at,he);let Lt=Math.max(1,Math.ceil(at/3.62)),Ht=at/Lt;for(let Zt=0;Zt<Lt;Zt++){let pe=N+(Zt+.5)*Ht,Se=Z?pe:ot,Me=Z?ot:pe;V(Se,.21,Me,.34,.34,.35,rt),zt(Se,2.07,Me,.132,3.54,A),V(Se,3.96,Me,.47,.23,.47,fg),V(Se,4.103,Me,.53,.105,.52,K)}V(Z?gt:ot,4.09,Z?ot:gt,Z?at:.24,.23,Z?.24:at,B),V(Z?gt:ot,4.263,Z?ot:gt,Z?at+.07:.52,.112,Z?.52:at+.07,Wt)}for(let N of v)for(let k=1;k<S.length;k++){let ot=S[k-1],Z=S[k],at=(ot+Z)*.5;R(N-.008,at)!==R(N+.008,at)&&L(ot,Z,N,!1)}for(let N of S)for(let k=1;k<v.length;k++){let ot=v[k-1],Z=v[k],at=(ot+Z)*.5;R(at,N-.008)!==R(at,N+.008)&&L(ot,Z,N,!0)}for(let N=1;N<Pe.line.length;N++){let[k,ot]=Pe.line[N-1],[Z,at]=Pe.line[N],gt=Math.hypot(Z-k,at-ot),Lt=Math.max(1,Math.ceil(gt/2.42));for(let Zt=0;Zt<Lt;Zt++){let pe=(Zt+.5)/Lt,Se=k+(Z-k)*pe,Me=ot+(at-ot)*pe;V(Se,4.16,Me,k===Z?Pe.w*2+.18:.128,.133,k===Z?.128:Pe.w*2+.18,Zt%3?$:K)}N===Pe.line.length-1&&Tn.segment(k,ot,Z,at,Pe.w-.1,4.09,{blush:!0});let Ht=Math.max(1,Math.round(gt/8.1));for(let Zt=0;Zt<Ht;Zt++){let pe=(Zt+.5)/Ht;_n(k+(Z-k)*pe,ot+(at-ot)*pe,60+N*7+Zt)}}for(let N of Pe.gates.filter(k=>k.id==="cross"||k.id==="screen")){N.axis==="x"?(We(N.x,N.z-Pe.w,N.z-1.42),We(N.x,N.z+1.42,N.z+Pe.w)):(Be(N.z,N.x-Pe.w,N.x-1.42),Be(N.z,N.x+1.42,N.x+Pe.w)),hn(N.x,N.z,N.axis==="x"?Math.PI/2:Math.PI,!0);let k=[N.x,N.z,N.axis==="x"?Math.PI/2:Math.PI];re(k,0,3.94,-.49,1.87,.3,.103,X),re(k,0,3.78,-.56,1.91,.039,.096,it)}}function pg(){let h=Pe.court,v=Pe.room,S=Pe.gallery,R=Pe.threshold;qt.push(h,S),Ft.push(...Pe.lawns);for(let gt of Pe.lawns)yt(gt,-.045,.106,ie);Fc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Pe.courtyardEntry,open:!0},{side:"e",axis:fr.line[0][1],open:!0}]);for(let[gt,Lt]of Pe.posts)ws(gt,Lt);for(let gt of[S.x0,S.x1])zn(gt,S.z0,gt,h.z0,!0);let L=(S.x0+S.x1)*.5,N=S.x1-S.x0,k=(v.z0+h.z0)*.5,ot=h.z0-v.z0;Jo.push({x0:S.x0-.4,x1:S.x1+.4,z0:v.z0-.26,z1:h.z0+.26}),zn(S.x0,v.z0,S.x1,v.z0,!0),zn(S.x0,v.z0,S.x0,S.z0,!0),zn(S.x1,v.z0,S.x1,S.z0,!0);for(let gt of Pe.adjacentRooms)zn(gt.bounds.x1,v.z0,gt.bounds.x1,S.z0,!0);let Z=[...Pe.adjacentRooms,{id:"shinRoom",x:R,bounds:v}],at=S.x0;for(let gt of Z){zn(at,S.z0,gt.x-1.42,S.z0,!0);let Lt=gt.id==="shinRoom";hn(gt.x,S.z0,0,!1,{id:gt.id,label:Lt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),at=gt.x+1.42}zn(at,S.z0,S.x1,S.z0,!0);for(let gt of[v.z0,S.z0,h.z0])V(L,3.97,gt,N+.075,.43,.186,X),V(L,4.105,gt,N+.11,.051,.23,$);V(L,4.28,k,N+.45,.251,ot+.43,X);for(let gt of[-1,1])dt(L,4.86,k+gt*ot*.26,N+.8,.154,ot*.547+.33,Wt,0,Ot,gt*.275,0);V(L,5.25,k,N+.9,.138,.146,It),Tn.segment(S.x0+.14,-105.6,S.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let gt of[243.68,249.4,254.48])_n(gt,-105.67,Math.round(gt))}function mg(){let h=fr,v=h.bounds,[S]=h.line.at(-1);ip(h,!0),qt.push(v),Ft.push(...h.lawns),Fc(v,[{side:"s",axis:S,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let N of h.lawns)yt(N,-.045,.106,ie);for(let[N,k]of h.lamps)ws(N,k);for(let[N,k]of h.pillars)Je(N,k,3.54);let R=h.hall;Jo.push({x0:R.x-R.w/2-.48,x1:R.x+R.w/2+.48,z0:R.z-R.d/2-.09,z1:R.z+R.d/2+.09}),Tn.segment(R.x-R.w/2+.19,R.z,R.x+R.w/2-.19,R.z,R.d*.5-.28,4.045,{blush:!0}),qt.push({x0:R.x-R.w/2,x1:R.x+R.w/2,z0:R.z-R.d/2,z1:R.z+R.d/2});for(let N of[-1,1]){let k=R.z+N*R.d*.47;hi(R.x,k,R.w,!0),V(R.x,3.82,k,R.w+.32,.13,.2,H),V(R.x,3.93,k,R.w+.45,.094,.24,K),dt(R.x,4.52,R.z+N*R.d*.245,R.w+.82,.154,R.d*.525,Wt,0,Ot,N*.275,0),V(R.x,4.1,R.z+N*R.d*.515,R.w+.96,.102,.164,It)}V(R.x,4.99,R.z,R.w+1,.157,.184,It),V(R.x,4.16,R.z,R.w,.183,R.d,X);for(let[N,k]of[[266.04,-128.88],[274.19,-128.88]])_n(N,k,Math.round(N));for(let N of h.benches)Tu({...N,kind:"bench"});Tu({...h.screen,kind:"screen"});for(let[N,k,ot,Z]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])dt(N,Z*.24,k,ot,Z*.61,ot*.74,rt,.72,Pc,.18,.24);Qn(265.61,-140.97,7.68,3.89),yt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Au)}dg(),pg(),mg();for(let[h,v]of Yd)Zd(h,v)&&an(h,.028,v,3.63,f,!0,.77);Ee(),K1();let gg=fe.length,op=[],xg=B1({box:V,block:dt,cyl:zt,meshPaving:ge,surface:T,stone:u,wood:l,meadowMap:Jt,waterMap:Ct,boxG:Ot,sphere:At,shutGate:hn,door:An,streetLamp:Zd,galleryLamp:cn,ladiesStyle:Tn,guardModel:z,red:A,plinth:wt,pavingMat:ct,scene:n,addGardenPondLife:uu,fullTrees:op,rockShape:Pc,finish:x});for(let h of ae.patrol.segments){let v=[h.lo+34,h.hi-37,h.lo+(h.hi-h.lo)*.36,h.lo+(h.hi-h.lo)*.67];for(let[S,R]of v.entries()){let L=h.axis==="x",N=L?R:h.wall+h.inward*.93,k=L?h.wall+h.inward*.93:R;Ai(N,k)===ae.patrol.level&&is(N,ae.patrol.level,k,L?h.inward===1?Math.PI:0:h.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+h.id+S,S%2?1:-1)}}Ks.mount();let Oc=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>T(h,null,1)),_g=new Ws(1,1),Cu=Y.clone();function ia(h,v,S){Vt.push([h,v,S]),zt(h,1.2,v,.115,2.64,Cu);for(let R=0;R<6;R++){let L=R*2.39+S,N=h+Math.cos(L)*(.75+.43*a(R+10)),k=v+Math.sin(L)*(.59+.45*a(R+117)),ot=2.42+a(R+1)*1.25,Z=new j(h,1.66+a(R+35)*.7,v),at=new j(N,ot,k),gt=at.clone().sub(Z),Lt=new Te(te,Y);Lt.position.copy(Z.clone().addScaledVector(gt,.5)),Lt.scale.set(.047,gt.length(),.047),Lt.quaternion.setFromUnitVectors(new j(0,1,0),gt.normalize()),n.add(Lt),Pt.push(Lt);for(let Ht=0;Ht<20;Ht++){let Zt=Ht*2.39,pe=.22+a(Ht+R*37+S*9)*.58,Se=N+Math.sin(Zt)*pe,Me=k+Math.cos(Zt)*pe,Rn=ot+a(Ht+72+R*59)*.62-.29;dt(Se,Rn,Me,.22+a(Ht+52)*.28,.16+a(Ht+73)*.2,.26+a(Ht+624)*.16,Oc[(S+R+Ht)%Oc.length],Zt,_g)}}}ia(92.11,-73.72,1),ia(92.04,-79.24,2),ia(5.54,4.9,0),ia(5.67,-3,1);for(let h of[...ln.trees,...wn.trees,...vn.trees,...en.trees,...Xn.trees,...al.courts.flatMap(v=>v.trees),...Fi.trees,...fr.trees])ia(h.x,h.z,h.variant);for(let[h,v]of[[5.49,-3],[5.54,4.9]])V(h,-.11,v,1.88,.18,1.63,wt),V(h,-.016,v,1.6,.07,1.35,tt);let ap=new cc("#b8bfd5","#755641",1.21),cp=new uc("#c4aa8d",.25);n.add(ap,cp);let qi=new Ys("#a3bedf",1.08);if(qi.position.set(5,12,2),qi.target.position.set(0,0,-3),n.add(qi,qi.target),r){qi.castShadow=!0;let h=qi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,qi.shadow.mapSize.set(1024,1024),qi.shadow.bias=-15e-5,qi.shadow.normalBias=.026,gn.shadowMap.autoUpdate=!1,gn.shadowMap.needsUpdate=!0}let Ru=new Ys("#ffc284",1.06);Ru.position.set(-5,5,9),n.add(Ru);let sa=new Ys("#ebd5af",0);sa.position.set(-5,12,6),n.add(sa);let Pu=new Ys("#ffad62",.53);Pu.position.set(1,2,-14),n.add(Pu);let vg={paving:[ct,kt,pt],stone:[Et,wt,J,Ve,he,ye,$e,rt,ft,qd,Tn.finish?.stone],plaster:[Bt],lacquer:[A,O,B,Tn.finish?.red],timber:[X,Y,$,Tn.finish?.wood],coolWood:[K,lt,tt,Tn.finish?.cool],slate:[Wt,It],grass:[ie,Xd],plain:[...Oc,Cu,Tn.finish?.paint]};for(let[h,v]of Object.entries(vg))x.register(h,v.flat().filter(Boolean));let Bc=new Map;for(let h=0;h<fe.length;h++){let v=fe[h];v.newGround=h>=gg;let S=v.newGround?68:32,R=(v.newGround?"grounds:":"original:")+Math.floor(v.x/S)+","+Math.floor(v.z/S),L=v.g.id+"-"+v.m.id+"-"+R;Bc.has(L)||Bc.set(L,[]),Bc.get(L).push(v)}let ra=new yn;for(let h of Bc.values()){let v=new To(h[0].g,h[0].m,h.length);h.forEach((S,R)=>{ra.position.set(S.x,S.y,S.z),ra.rotation.set(S.rx,S.rot,S.rz,h[0].newGround?"YXZ":"XYZ"),ra.scale.set(S.w,S.h,S.d),ra.updateMatrix(),v.setMatrixAt(R,ra.matrix)}),v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),n.add(v),r&&(v.castShadow=v.material!==pt&&v.material!==J&&v.material!==ct,v.receiveShadow=!0),(Oc.includes(v.material)||v.material===Cu)&&Kt.push(v)}let Iu=[],Lu=null;p.load("textures/pine.webp",h=>{h.colorSpace=Le,h.anisotropy=Math.min(5,gn.capabilities.getMaxAnisotropy());let v=new Yn({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:nn,toneMapped:!1});Lu=v;for(let[S,R,L]of Vt){let N=3.63+L%3*.22,k=h.image.width/h.image.height,ot=new Te(Yt,v);ot.position.set(S,N*.5-.045,R),ot.scale.set(N*k*(L%2?-1:1),N,1),n.add(ot),Iu.push(ot)}for(let[S,R,L,N]of op){let k=new Te(Yt,v);k.position.set(S,L*.5-.053,R),k.scale.set(L*(h.image.width/h.image.height)*(N%2?-1:1),L,1),n.add(k),Iu.push(k)}for(let S of[...Kt,...Pt])S.visible=!1;C()},void 0,()=>{}),y(),n.updateMatrixWorld(!0);let{x:ne,z:ee,yaw:Ye}=ba.route.spawn,Ei=-.037,Yi=!1,Zr=0,Jr=0,$r=0,Zi=null,Kr=null,zu=!1,lp=0,oa=window.PTASHKA_PROGRESS,Ke=new URLSearchParams(location.search),Du=oa?.read(),hp=Ke.get("preview")?.startsWith("guard-"),kc=e||hp||Ke.get("preview")==="patrol"||Ke.get("preview")==="ring"||Ke.get("preview")==="umen"||Ke.get("preview")==="ladies"||Ke.get("preview")==="service"||Ke.get("preview")==="carving"||Ke.get("preview")==="formal"||Ke.get("preview")==="palace";if(kc&&(ne=208,ee=-394.5,Ye=0),hp){let h={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1],"guard-temple":[307.05,-37.4,.32,!1]};h[Ke.get("preview")]&&([ne,ee,Ye,Yi]=h[Ke.get("preview")]),Ke.get("preview")==="guard-temple"&&Ke.get("detail")==="1"&&(ne=306.15,ee=-38.15,Ye=0,Ei=.12)}if(Ke.get("preview")==="ring"&&(ne=20,ee=491,Ye=Math.PI),Ke.get("preview")==="umen"&&(ne=162,ee=567,Ye=0),Ke.get("preview")==="ladies"&&(ne=292,ee=-138,Ye=0),Ke.get("preview")==="service"&&(Ye=Math.PI,ne=-111.5,ee=121),Ke.get("preview")==="carving"&&(ne=297,ee=-128,Ye=0,Ei=.12),Ke.get("preview")==="palace"&&(ne=162,ee=311,Ye=0,Ei=.035),Ke.get("preview")==="formal"&&(ne=162,ee=311,Ye=0,Ei=.035),e){let h={room:[249.36,-97.45,0,.03],gallery:[244.7,-88.5,0,.022],pond:[17.57,-13.02,2.96,-.065],formal:[162,311,0,.035],service:[-111.5,121,Math.PI,.018],garden:[162,-367,Math.PI,.025],temple:[307.05,-37.4,.32,.035]};[ne,ee,Ye,Ei]=h[Ke.get("part")]??h.room}if(!kc&&Ke.get("start")==="umen"&&(ne=162,ee=514,Ye=0),!kc&&Ke.get("from")!=="cabinet"&&(Ke.get("resume")==="1"||Du?.active==="walk")){let h=Du?.walk,v=!!h&&(h.layer==="wall"||h.layer==null&&Wp(h.x,h.z))&&Ai(h.x,h.z)!==null,S=h&&(pm(h)||(Ri(h.x,h.z,v)?h:Bp(ae.ladies,h,(R,L)=>Ri(R,L,!1))??Up(ae.service,h,(R,L)=>Ri(R,L,!1))??Pp(ae.formal.ritual,h,(R,L)=>Ri(R,L,!1))??wp(ae.residential,h,(R,L)=>Ri(R,L,!1))??G1(h.x,h.z,bt)));S&&Ri(S.x,S.z,S===h&&v)&&(ne=S.x,ee=S.z,Yi=S===h&&v,Ye=S.yaw??h.yaw,Ei=Math.max(-.62,Math.min(.59,S.pitch??h.pitch)))}let Gc=!1,Vc=0,up="";function sr(h=!1){if(kc)return;let v={x:+ne.toFixed(5),z:+ee.toFixed(5),yaw:+Math.atan2(Math.sin(Ye),Math.cos(Ye)).toFixed(5),pitch:+Ei.toFixed(5),layer:Yi?"wall":"ground",label:xn("place").textContent},S=JSON.stringify(v);!h&&(!Gc||up===S)||oa?.save("walk",v,{claim:h})&&(up=S,Gc=!0)}function Uu(h){for(let v of Sn)v.access=xm(v.gate,h)}Uu(Du),addEventListener("storage",h=>{(h.key===oa?.key||h.key===null)&&Uu(oa?.read())}),addEventListener("pageshow",()=>Uu(oa?.read())),U(ne,ee,0,!0),Ln.dataset.doorLayout=JSON.stringify(Sn.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let di=new Set,Nu=new jt,Ts=new jt,jr=new jt,fp=new jt,Fu=()=>xn("controls").classList.add("faded"),yg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];function dp(){zu&&(sr(),location.assign(ba.portals.cabinetDoor.href))}addEventListener("pagehide",()=>sr()),addEventListener("keydown",h=>{Gr.open||ca||window.PTPalaceMap?.isOpen||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&dp(),yg.includes(h.code)&&(h.preventDefault(),di.add(h.code),Fu()))}),addEventListener("keyup",h=>di.delete(h.code));let aa=()=>{di.clear(),jr.set(0,0),Zi=null,Kr=null,Zr=Jr=0,Mi.style.setProperty("--jx","0px"),Mi.style.setProperty("--jy","0px"),Ms.classList.remove("grabbing")};addEventListener("blur",()=>{sr(),aa()}),document.addEventListener("visibilitychange",()=>{$r=0,document.hidden&&(sr(),aa())}),Ms.addEventListener("pointerdown",h=>{h.button!==0||Zi||(Zi={id:h.pointerId,x:h.clientX,y:h.clientY},Ms.setPointerCapture(h.pointerId),Ms.classList.add("grabbing"),Fu())}),Ms.addEventListener("pointermove",h=>{Zi?.id===h.pointerId&&(Ye-=(h.clientX-Zi.x)*.0046,Ei=Math.max(-.62,Math.min(.59,Ei-(h.clientY-Zi.y)*.00385)),Zi.x=h.clientX,Zi.y=h.clientY)});let Mg=h=>{Zi?.id===h.pointerId&&(Zi=null,Ms.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])Ms.addEventListener(h,Mg);function pp(h){let v=Mi.getBoundingClientRect(),S=v.width*.335,R=(h.clientX-(v.left+v.width*.5))/S,L=(h.clientY-(v.top+v.height*.5))/S,N=Math.hypot(R,L);N>1&&(R/=N,L/=N);let k=.13,ot=Math.min(1,N);if(ot<k)Zr=Jr=0;else{let Z=(ot-k)/(ot*(1-k));Zr=R*Z,Jr=L*Z}Mi.style.setProperty("--jx",R*S+"px"),Mi.style.setProperty("--jy",L*S+"px")}Mi.addEventListener("pointerdown",h=>{Kr===null&&(Kr=h.pointerId,Mi.setPointerCapture(h.pointerId),pp(h),Fu())}),Mi.addEventListener("pointermove",h=>{Kr===h.pointerId&&pp(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])Mi.addEventListener(h,v=>{Kr===v.pointerId&&(Kr=null,Zr=Jr=0,Mi.style.setProperty("--jx","0px"),Mi.style.setProperty("--jy","0px"))});Y1.onclick=dp,xn("help").onclick=()=>{aa(),Gr.showModal()},xn("close").onclick=()=>Gr.close(),Gr.addEventListener("click",h=>{h.target===Gr&&Gr.close()});let Ou="",rs=null;function Bu(){let h=ba.portals.cabinetDoor;zu=Math.hypot(ne-h.at[0],ee-h.at[2])<2.1&&(Math.cos(Ye)<-.22||ee>8.38);let S=Ma(ne,ee)||cl(ne,ee)||(ne>89.21?rl(ne,ee):null)||(ne>64.38?sl(ne,ee):null)||(ee<-44.28?il(ne,ee):null)||(ee<-24.62?nl(ne,ee):null)||(ne>34.54?el(ne,ee):null),R=S||(ne>10.23?cf(ne,ee):null),L=Math.abs(ne)<2.06&&ee>=-15.15&&ee<=9.44||ne>=-2.05&&ne<=10.25&&ee>=-15.05&&ee<=-10.95;rs=!R&&!L?tl(ne,ee,!1,Yi):null,rs&&s.far!==170?(s.far=170,s.updateProjectionMatrix(),n.fog.density=.0068,sa.intensity=x.isActive()?0:.84):!rs&&s.far!==70&&(s.far=70,s.updateProjectionMatrix(),n.fog.density=.0265,sa.intensity=0);let N=rs?.id||(Fi.labels[S?.id]||of[S?.id]?S.id:S?.id==="sideGallery"?"sideGallery":S?.id==="eastGardenPassage"?"eastGardenPassage":S?.id==="eastGarden"?S.surface==="bridge"?"eastGardenBridge":"eastGarden":S?.id==="gardenPassage"?"gardenPassage":S?.id==="gardenPavilion"?"gardenPavilion":S?.id==="garden"?"garden":S?.id==="northPassage"?"northPassage":S?.id==="privateCourt"?"privateCourt":S?.id==="eastPassage"?"eastPassage":S?.id==="residence"?"residence":R?.surface==="bridge"?"bridge":R?.surface==="grass"?"lawn":R?"courtyard":ne>8.04?"gate":ne>1.92||ee<-10.9?"turn":ee>6.1?"cabinet":"gallery");Ou!==N&&(Ou=N,xn("place").textContent=rs?.label||{...Fi.labels,...of,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Ou]),Y1.hidden=!zu;let k=Sn.filter(Z=>Z.access==="open"?ul(ne,ee,Z.gate,Z.waiting).near:Math.hypot(ne-Z.gate.x,ee-Z.gate.z)<2.1).sort((Z,at)=>Math.hypot(ne-Z.gate.x,ee-Z.gate.z)-Math.hypot(ne-at.gate.x,ee-at.gate.z))[0],ot=N==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":k?k.gate.label+(k.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":k.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":k.access==="portal"?"":k.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):N==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":N==="courtyard"&&ne>33.37&&Math.abs(ee-Yo.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":N==="privateCourt"&&ee<-43&&Math.abs(ne-Xr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":N==="garden"&&ee<-70.3&&Math.abs(ne-qr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":N==="eastGarden"&&ne>88.1&&Math.abs(ee-Di.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":N==="sideGallery"&&ee<ti.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":N==="residence"&&ee<-23.45&&Math.abs(ne-ta)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":N==="residence"&&ne>60.1&&Math.abs(ee-$o.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":N==="courtyard"&&ee>-5.68&&Math.abs(ne-Wr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";Ln.dataset.surface=rs?.surface||R?.surface||"stone",Ln.dataset.district=rs?.id||(N==="eastGardenBridge"?N:S?.id||""),Ln.dataset.groundsZone=rs?.zone||"",Ln.dataset.groundsLabel=rs?.label||"",Ln.dataset.routeDoors=JSON.stringify(Sn.map(Z=>[Z.gate.id,+Z.open.toFixed(3),Z.guards.length,Z.access])),ot!==kd.textContent&&(kd.textContent=ot,kd.hidden=!ot)}function mp(){Ln.dataset.position=[ne,ee,Ye].map(h=>h.toFixed(3)).join(","),Ln.dataset.eyeHeight=s.position.y.toFixed(3),Ln.dataset.walkLayer=Yi?"wall":"ground"}let ca=!1,gp=(h,v,S)=>js(h,v,S)?S||!Sn.some(({gate:R})=>Math.hypot(h-R.x,v-R.z)<.65):!1,ku=vm(window.PT_PALACE_PLAN?.zones||[],gp),xp=xn("travel-veil"),_p=xn("travel-message");window.PTFastTravel=Object.freeze({options:h=>ku.filter(v=>v.region===h).map(({id:v,label:S,x:R,z:L})=>({id:v,label:S,x:R,z:L})),async go(h,v){let S=ku.find(R=>R.region===h&&R.id===v);if(!S||ca||!Ri(S.x,S.z,S.wall)||!gp(S.x,S.z,S.wall))return!1;ca=!0,aa(),_p.textContent="";try{return xp?.classList.add("crossing"),Xo||await new Promise(R=>setTimeout(R,150)),ne=S.x,ee=S.z,Ye=S.yaw,Ei=-.037,Yi=S.wall,$r=0,s.position.set(ne,Go+Sa(ne,ee,Yi),ee),s.rotation.set(Ei,Ye,0,"YXZ"),U(ne,ee,0,!0),Bu(),mp(),sr(!0),Ln.dataset.arrived=S.id,_p.textContent="\u0412\u044B \u0437\u0434\u0435\u0441\u044C: "+S.label,Xo||await new Promise(R=>setTimeout(R,90)),!0}finally{ca=!1,xp?.classList.remove("crossing")}}}),Ln.dataset.travelDestinations=String(ku.length);function vp(h){if(requestAnimationFrame(vp),document.hidden){$r=0;return}let v=$r?Math.min((h-$r)/1e3,.12):0;if($r=h,!Gr.open&&!ca&&!window.PTPalaceMap?.isOpen){Ye+=(Number(di.has("ArrowLeft"))-Number(di.has("ArrowRight")))*v*1.68;let R=Number(di.has("KeyW")||di.has("ArrowUp"))-Number(di.has("KeyS")||di.has("ArrowDown"))-Jr,L=Number(di.has("KeyD"))-Number(di.has("KeyA"))+Zr;Ts.set(L,R),Ts.lengthSq()>1&&Ts.normalize(),Nu.set(-Math.sin(Ye),-Math.cos(Ye)),fp.set(Nu.x*Ts.y+Math.cos(Ye)*Ts.x,Nu.y*Ts.y-Math.sin(Ye)*Ts.x).multiplyScalar(ym(di.has("ShiftLeft")||di.has("ShiftRight"),Math.hypot(Zr,Jr))),U(ne,ee,v);let N=Math.max(1,Math.ceil(v/.016)),k=v/N,ot=1-Math.exp(-k/(Ts.lengthSq()>.001?.085:.05));for(let Z=0;Z<N;Z++){jr.lerp(fp,ot),jr.lengthSq()<2e-5&&jr.set(0,0);let[at,gt,Lt]=gm(ne,ee,jr.x*k,jr.y*k,W,Yi,js);ne=at,ee=gt,Yi=Lt}if(s.position.set(ne,Go+Sa(ne,ee,Yi),ee),s.rotation.set(Ei,Ye,0,"YXZ"),h>lp)if(lp=h+90,Bu(),mp(),!Gc&&Vc===0){if(sr(!0),Vc=h+800,Gc&&Ke.get("from")==="cabinet"){let Z=new URL(location.href);Z.searchParams.delete("from"),history.replaceState(null,"",Z)}}else h>=Vc&&(Vc=h+800,sr())}for(let R of Iu)R.rotation.y=Math.atan2(s.position.x-R.position.x,s.position.z-R.position.z);for(let[R,L,N]of Q){let k=Xo?0:Math.sin(h*.0029+L)*.01+Math.sin(h*.0057+L)*.005;N?(R.quaternion.copy(s.quaternion),R.material.opacity=.24+k):R.material.emissiveIntensity=1.75+k}let S=Xo?null:h;ve(S),ng(S,ne,ee),og(S,ne,ee);for(let R of xg)R(S,ne,ee);Xo||(Ct.offset.x=h*7e-6%1,Ct.offset.y=h*11e-6%1),x.update(ne,ee),Lu&&Gu!==x.plantColor()&&(Gu=x.plantColor(),Lu.color.set(Gu)),Ks.tick(x.tone),gn.render(n,s)}Ms.addEventListener("webglcontextlost",h=>{h.preventDefault(),aa(),xn("unsupported").hidden=!1},{once:!0});let Gu=null,bg=[...[ln.bounds,en.bounds,Xn.bounds].filter(Boolean).map(h=>({b:h,style:"garden"})),{b:Fi.court,style:"ladies"},{b:Fi.gallery,style:"ladies"},{b:fr.bounds,style:"residence"}];x.start({bounds:$c,grounds:ae,legacyCover:Jo,extra:bg,lamps:_},{hemi:ap,ambient:cp,moon:qi,interior:Ru,warm:Pu,outdoor:sa}),Bu(),requestAnimationFrame(vp)}})();
