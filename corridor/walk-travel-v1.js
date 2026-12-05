(()=>{var Dg={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},ma=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Tp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Ap(n,t,e,i){let s=Dg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:h,keypoints:u}=e,{x0:m,x1:d,z0:x,z1:_}=t,g=(m+d)/2,p=d-m,A=_-x,M=x+A*s.split,b=s.rear?x+A*s.rear:null,F=b?[b,M]:[M];for(let[L,z]of F.entries()){let T=s.gate.map(E=>({at:g+E*p,half:1.43}));o(m,z,d,z,T,2.7,.67);for(let[E,B]of T.entries())a(n+":division-"+L+"-"+E,s.names[0],B.at,z,"z",1,E===0),r([[B.at,z-6],[B.at,z+6]],1.37,"residential"),u.push({id:n+":crossing-"+L+"-"+E,x:B.at,z:z-4})}let R=[x,...F,_];for(let L=0;L<R.length-1;L++){let z=R[L],T=R[L+1],E=(z+T)/2,B=s.names[R.length-2-L];if(n==="princes"&&L===1){let k=[m,g-p*.115,g+p*.115,d],Z=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let q=0;q<3;q++){let[J,ot]=k.slice(q,q+2),j=(J+ot)/2;i.push({id:n,room:n+":south-"+q,name:Z[q]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:ma(J,z,ot,T),x:j,z:E}),u.push({id:n+":south-"+q,x:j,z:E}),q&&(o(J,z+.5,J,T-.5,[{at:E,half:1.43}],2.2,.58),a(n+":side-"+q,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",J,E,"x",q===1?1:-1))}}else i.push({id:n,room:n+":yard-"+L,name:B,b:ma(m,z,d,T),x:g,z:E}),u.push({id:n+":yard-"+L,x:g,z:E});r([[m+9,E],[d-9,E]],1.6,"residential");let W=s.gate.map(k=>g+k*p);for(let k of W)r([[k,z],[k,T]],1.68,"residential");r([[g,z+4],[g,T-4]],1.35,"residential");for(let k of[-1,1]){let Z=g+k*(p*.39);c(n+":wing-"+L+"-"+k,ma(Z-3.1,E-8,Z+3.1,E-2),s.kind,"s",!1);let q=g+k*(p*.31);l(ma(q-2.7,E+3,q+2.7,T-5),2),h.push([g+k*3.4,E+2]);let J=g+k*(p*.44);r([[J,E+5],[J,T-4]],1.38,"residential",!0)}if(L===0||s.kind==="royal")for(let k of[-1,1]){let Z=g+k*p*.11;c(n+":hall-"+L+"-"+k,ma(Z-3.1,E-12,Z+3.1,E-4),s.kind)}}return!0}function Cp(n,t,e){let i=n.find(s=>Tp(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Rp(n,t,e){if(!n.some(i=>Tp(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Kc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),jc=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,Ug={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Pp(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Kc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function Ip(n,t,e){let i=n.find(s=>jc(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function zp(n,t,e){let i=n.find(r=>jc(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Lp(n,t,e,i){let s=Ug[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:h,rockeries:u,lanterns:m,keypoints:d,exits:x}=e,_=(t.x0+t.x1)*.5,g=(t.z0+t.z1)*.5,p=t.z1-t.z0,A=t.x1-t.x0,M=t.z0+p*.615,b=t.z0+p*.49,F=n==="ancestral"?Math.max(_-A*.36,291.5):_-A*.36;i.ritual.push({id:n,b:t,x:_,z:g,split:M,...s}),c(n+":principal",Kc(_-A*.305,t.z0+4.4,_+A*.305,t.z0+Math.min(18,p*.252)),"royal","s",!0);for(let z of[-1,1]){let T=_+z*A*.31,E=z<0?F:_+A*.36;if(c(n+":wing:"+z,Kc(T-3.1,t.z1-p*.24,T+3.1,t.z1-3.4),"ritual","n",!1),r([[E,t.z0+p*.41],[E,M-3.3]],1.25,"ceremony",!0),r([[E,M-3.3],[E,M+3.3]],1.23,"ceremony"),r([[E,M+3.3],[E,t.z1-p*.24-1.6]],1.25,"ceremony",!0),r([[E,b],[_,b]],1.29,"ceremony"),m.push([_+z*5.1,M+3.46],[_+z*5.1,M-5.3]),n!=="ancestral"){let B=_+z*A*.215;l(Kc(B-4.1,b-5.2,B+4.1,b+3.1),0),s.garden==="pine"?h.push({x:B+.12,z:b-2.7,s:.92}):u.push({x:B+.21,z:b-1.6,r:1.55,h:1.33})}else{let B={x:_+z*6.6,z:b-2.4,r:.66};i.ritualObjects.push({...B,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:_,half:1.43},{at:F,half:1.43},{at:_+A*.36,half:1.43}],2.24,.46);for(let[z,T]of[[_,"axis"],[F,"west"],[_+A*.36,"east"]])a(n+":inner:"+T,s.back,z,M,"z",1,!1)}r([[_,t.z0+p*.274],[_,t.z1]],2.62,"ceremony");let R=t.z1-(n==="ancestral"?5:Math.min(11,p*.25)),L=t.z1-1.56;for(let z of[-1,1]){if(!x.includes(z<0?"w":"e"))continue;let T=z<0?t.x0:t.x1,E=T-z*2.15;r([[T,R],[E,R],[E,L],[_,L]],1.13,"ceremony")}return d.push({id:n+":ritual-front",x:_,z:M+7},{id:n+":ritual-back",x:_,z:b-3.1}),!0}function Dp(n,t,e){let i=n.find(s=>jc(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Up(n,t,e){if(!t||!n.some(i=>jc(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Qc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Yu=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Np={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Fp=Object.keys(Np);function Op(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,h){let[u,m,d,x]=Np[n],_=t.x1-t.x0,g=t.z1-t.z0,p=(t.x0+t.x1)*.5,A=(t.z0+t.z1)*.5,M=Math.min(11,g*.21),b=Math.min(23,_*.32),F=t.z0+2.9,R=t.z1-2.9,L=p-_*.27,z=p+_*.27;e(n+":store",Qc(L-b*.5,F,L+b*.5,F+M),"service","s",!0),e(n+":work",Qc(z-b*.5,R-M,z+b*.5,R),"service","n",!0);let T=[p,t.z1-6.1],E={id:n,b:t,front:u,back:m,x:p,z:A,entry:T};l.push(E),i([[p,t.z0],[p,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,g*.25)],[t.x1,t.z1-Math.min(11,g*.25)]],1.49,"service");for(let[W,k]of[[L,1],[z,-1]]){let Z=W+(W<p?-1:1)*b*.42,q=k===1?F+M+3.3:t.z0+4,J=k===1?t.z1-12:R-M-3.3;J-q>6.1&&(i([[Z,q],[Z,J]],1.63,"service",!0),i([[Z,(q+J)/2],[p,(q+J)/2]],1.37,"service"))}let B=[[L,A+g*.095,d],[z,A-g*.095,x]];for(let[W,k,Z]of B){let q=Qc(W-3.05,k-2.02,W+3.05,k+2.02);h.push({kind:Z,x:W,z:k,b:q}),a.push([W-3.47,k+2.2],[W+3.47,k-2.23])}if(g>45)for(let W of[-1,1]){let k=p+W*_*.12,Z=t.z0+g*.22;r(Qc(k-2.2,Z-2.05,k+2.2,Z+2.05),0),o.push({x:k,z:Z,s:.73})}c.push({id:n+":service-front",x:p,z:t.z1-6.1},{id:n+":service-back",x:p,z:t.z0+6.1})}function Bp(n,t,e){let i=n.find(s=>Yu(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function kp(n,t,e){if(!t||!n.some(s=>Yu(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>Yu(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var so=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Gp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Ng=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Vp(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:h,galleries:u,rockeries:m,water:d,keypoints:x},_,g){let p=+n.split("-").at(-1),A=n.startsWith("east"),[M,b]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],F=p%2?"w":"e",R=p%2?"e":"w",L=F==="w"?1:-1,z=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,E=b+.4,B=R==="w"?e.x0:e.x1,W={id:n,name:t,b:e,wing:A?"east-palaces":"west-palaces",frontZ:z,backZ:T,entryX:F==="w"?e.x0:e.x1,wx:B,mid:E,theme:Ng[p]};_.push(W);let k=e.x1-e.x0;o(n+":main",so(M-k*.255,e.z0+2.68,M+k*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",so(M+L*k*.13-3.1,e.z1-5,M+L*k*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,E,e.x1,E,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,E,"z",1,!1);let Z=[[W.entryX,z],[M,z],[M,E],[M,T],[B,T]];a(Z,1.34,"residence"),a([[M,e.z0+8.14],[M,T]],1.18,"residence");let q=M-L*k*.3,J=E-1.44;a([[q,e.z0+3.7],[q,J]],1.35,"ladies",!0),a([[q,J],[M,J]],.98,"residence");let ot=so(M-k*.26,E+.94,M-k*.1,z-1.43),j=so(M+k*.1,E+.94,M+k*.26,z-1.43);for(let Rt of[ot,j])Rt.z1-Rt.z0>.55&&c(Rt,0);let ht=M+L*k*.3,lt=E-2.85,Et=so(ht-3.3,lt-2.2,ht+3.3,lt+2);if(c(Et,0),g.plots.push({x:ht,z:lt,kind:p===3?"bamboo":p===1?"rock":p===2||p===5?"pond":p===4?"pavilion":"peony",n:p,wing:W.wing}),p===2||p===5){let Rt=so(ht-3.04,lt-1.84,ht+3.04,lt+1.57);d.push({id:n+":pond",b:Rt})}else p===4?u.push({x:ht-2.2,z:lt,a:ht+2.2,b:lt,w:1.45,pavilion:!0,carved:!0}):p===1?m.push({x:ht+.7,z:lt,r:1.32,h:1.27},{x:ht-1.43,z:lt+.35,r:.61,h:.58}):p===0&&l.push({x:ht+1.8,z:lt+.68,s:.68});for(let Rt of[-1,1]){let Dt=M+Rt*k*.25;g.benches.push({x:Dt,z:e.z1-2,w:1.9,d:.56}),h.push([M+Rt*2.35,E-1.55],[M+Rt*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z},{id:n+":back-garden",x:M,z:T}),W}function Hp(n,t,e){let i=n.find(r=>Gp(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Wp(n,t,e){if(!t||!n.some(i=>Gp(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var tl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Xp=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],qp=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],dn={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:Xp,side:qp,portals:[...Xp,...qp],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:tl(109,522,215,550),inner:tl(115,464,209,514),bridgeLandings:[tl(124,431,200,440.9),tl(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var el=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ei=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var Yp=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Zu=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?el(t,r,e,o):el(r,t,o,e)},Ju=Yp.map(n=>({...n,b:Zu(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),Zp=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:el(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),ga=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=Yp.find(r=>r.id===n);return{...s,t,id:e,label:i,run:Zu(s,t-1.94,t+1.94,3.74,23.74),landing:Zu(s,t-1.94,t+1.94,1.3,3.76)}}),Fg=el(193.25,-426.38,501.5,-423.51),$u={level:8.77,half:1.44,segments:Ju,corners:Zp,stairs:ga};function Ti(n,t){for(let e of Ju)if(Ei(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of ga){if(Ei(i,n,t))return 8.77;if(Ei(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function Jp(n,t){return Ei(Fg,n,t)||ga.slice(0,2).some(e=>Ei(e.run,n,t)||Ei(e.landing,n,t))}function $p(n,t){for(let e of Zp)if(Ei(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Ju)if(Ei(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of ga)if(Ei(e,n,t)||Ei(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Ku=(n,t)=>ga.some(e=>Ei(e.run,n,t)||Ei(e.landing,n,t));var Kp=[229,432];var nl={x0:-338,x1:633,z0:-541,z1:638},hs=([n,t])=>[n-Kp[0],t-Kp[1]],Ue=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),ur=(n,t,e,i)=>Ue(n-229,t-432,e-229,i-432),di=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,ju=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],Og=(n,t,e,i,s)=>Ue(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var Qp=[Ue(-14,-103,119,24),Ue(108,-32,255,-9),Ue(231,-144,286,-18)],Qu=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],hr=[],va=[],_a=[],tm=[],Ls=[],oo=[],tf=[],ao=[],Ma=[],zs=[],ei=[],ro=[],em=[],ba=[],ya=[],ef=[],Ni={},pi=[],Sa=[],nf={plots:[],benches:[]},il=[],sf=[],Ai={ritual:[],ritualObjects:[],links:[],paving:[]};function cn(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],h=Og(o,a,c,l,t);Ls.push(h),s.push(h),i&&ro.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&em.push({line:n,kind:e}),s}var on=(n,t,e="street",i=!1)=>cn(n.map(hs),t,e,i);function xa(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Ue(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Ue(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));hr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function lr(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return va.push(c),c}function ti(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:h}of s.slice().sort((u,m)=>u.at-m.at))a?xa(c,t,l-h,t,r,o):xa(n,c,n,l-h,r,o),c=l+h;a?xa(c,t,e,t,r,o):xa(n,c,n,i,r,o)}function ls(n,t,e="residence",i="s",s=!0){let[r,o]=ju(t),a=t.x1-t.x0,c=t.z1-t.z0;_a.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&tm.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function Is(n,t=3){tf.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;zs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function wa(n,t,e,i="sn",s="residence"){let r=ur(...e);Ni[n]=t,oo.push({id:n,b:r,style:s});let[o,a]=ju(r),c=r.x1-r.x0,l=r.z1-r.z0,h=(b,F,R,L,z,T)=>i.includes(b)?(lr(n+":"+b,t,R,L,z,T,b==="s"),cn(z==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:F,half:1.43}]):[],u=n==="imperial-garden"?162:o,m=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),d=s==="ladies",x=d&&!i.includes("w")?r.z0+10.2:m,_=d&&!i.includes("e")?r.z0+10.2:m,g=()=>h("w",x,r.x0,x,"x",1),p=()=>h("e",_,r.x1,_,"x",-1);if(d&&(i+="we"),ti(r.x0,r.z0,r.x1,r.z0,h("n",u,u,r.z0,"z",1)),ti(r.x0,r.z1,r.x1,r.z1,h("s",u,u,r.z1,"z",-1)),ti(r.x0,r.z0,r.x0,r.z1,g()),ti(r.x1,r.z0,r.x1,r.z1,p()),d)return Vp(n,t,r,{wall:xa,edge:ti,gate:lr,hall:ls,track:cn,lawn:Is,trees:zs,lanterns:ei,galleries:ro,rockeries:ya,water:ao,keypoints:pi},Sa,nf),r;if(Fp.includes(n))return Op(n,r,{hall:ls,track:cn,galleries:ro,lawn:Is,trees:zs,lanterns:ei,keypoints:pi},il,sf),r;if(Lp(n,r,{track:cn,edge:ti,gate:lr,hall:ls,lawn:Is,trees:zs,rockeries:ya,lanterns:ei,keypoints:pi,exits:i},Ai)||(pi.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Ap(n,r,{track:cn,edge:ti,gate:lr,hall:ls,lawn:Is,lanterns:ei,keypoints:pi},ef))return r;let A=Math.min(c*.57,45),M=Math.min(l*.25,16);if(ls(n+":main",Ue(o-A/2,r.z0+5,o+A/2,r.z0+5+M),s),c>28&&l>27){let b=Math.min(l*.44,30),F=Math.min(8,c*.17),R=a+1,L=i.includes("w")?4.6:3,z=i.includes("e")?4.6:3;ls(n+":west",Ue(r.x0+L,R-b/2,r.x0+L+F,R+b/2),s,"s",!1),ls(n+":east",Ue(r.x1-z-F,R-b/2,r.x1-z,R+b/2),s,"s",!1)}if(c>38&&l>36)for(let b of[-1,1]){let F=o+b*c*.23,R=Ue(F-c*.105,r.z1-l*.32,F+c*.105,r.z1-4);Is(R,3)}return ei.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function Bg(n,t,e=null){ao.push({id:n,b:t,span:e}),e&&(Ma.push({id:n+":bridge",b:e}),Ls.push(e))}function sl(n,t,e,i="sn",s=!1){let r=wa(n,t,e,i,"garden"),[o,a]=ju(r),c=r.x1-r.x0,l=r.z1-r.z0,h=n==="imperial-garden",u=h?162:o;cn([[u,r.z0],[u,r.z1]],7*.5,"garden");let d=h?o-c*.13:u+(s?-1:1)*c*.22,x=c*.142,_=l*.18,g=Ue(d-x,a-_,d+x,a+_);Bg(n+":pond",g,Ue(g.x0-2,a-1.6,g.x1+2,a+1.6)),cn([[u,a],[d+Math.sign(d-u)*(x+4),a]],1.6,"garden");for(let A of[-1,1]){let M=o+A*c*.24;Is(Ue(M-c*.16,r.z0+4,M+c*.16,a-_-2),5),Is(Ue(M-c*.16,a+_+2,M+c*.16,r.z1-4),5),ei.push([u+A*4.4,a-l*.32],[u+A*4.4,a+l*.32])}let p=h?u+21:u-(s?-1:1)*c*.22;return cn([[u,a],[p,a]],1.5,"garden"),ro.push({x:p-3,z:a,a:p+3,b:a,w:2.25,pavilion:!0}),r}var zn=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=ur(zn-i/2,e-s/2,zn+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,h=r?5:9.1,u=Ue(o.x0-c,o.z0-c,o.x1+c,o.z1+c),m=[{face:"s",b:Ue(zn-229-h,u.z1,zn-229+h,u.z1+l)},{face:"n",b:Ue(zn-229-h,u.z0-l,zn-229+h,u.z0)}];ba.push({id:n,top:u,ramps:m,h:a}),ls(n,o,"royal","s",!1),_a.at(-1).base=a,_a.at(-1).monument=!0;let d=ur(zn-i/2-14,e-s/2-15,zn+i/2+14,e+s/2+15);oo.push({id:r?"imperial-family":n,b:d,style:"plaza"}),Ni[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,pi.push({id:n,x:zn-229,z:e+s/2+4-432})}Ai.links=Pp(ba,162);Ai.paving.push(ur(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])cn([[n,295],[n,124]],2.15,"ceremony",!0),pi.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Ai.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});wa("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=hr.length-4;n<hr.length;n++)n>=0&&(hr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=hs([zn,t]);lr(n,e,i,s,"z",-1,!0),ti(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),oo.push({id:n,b:ur(zn-48,t-8,zn+48,t+8),style:"plaza"}),Ni[n]=e,pi.push({id:n,x:i,z:s+3})}on([[zn,950],[zn,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])ei.push(hs([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=hs([n,t]);zs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])ei.push(hs([n,t]));on([[zn,44],[zn,9]],5.8,"axis");on([[280,728],[280,793]],2.45,"gallery",!0);on([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])on([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])on([[35,n],[714,n]],2.6,"cross");on([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])on([[n,38],[n,916]],2.25,"cross");var kg=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of kg)wa(...n);var nm=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of nm)cn(n,1.81,"ceremony");Ai.walks=nm;for(let n of Ai.ritual)Ai.paving.push(n.b);var im=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of im)cn(n,2.14,"service-lane");for(let n of il)for(let t of va.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;cn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&ro.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var Gg=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;wa("west-palaces-"+n,Gg[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}on([[259,166],[259,319]],3.25,"ladies",!0);on([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");on([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Sa.filter(t=>t.wing==="west-palaces"))cn([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var Vg=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;wa("east-palaces-"+n,Vg[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}on([[521,163],[521,339]],3.4,"east");on([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");on([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Sa.filter(t=>t.wing==="east-palaces"))cn([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");on([[521,338],[521,357],[475,357]],2.1,"cross",!0);on([[516,171],[516,265]],1.25,"ladies",!0);on([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])ei.push(hs([t,n]));sl("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=hs([n,t]);ya.push({x:s,z:r,r:e,h:i})}on([[331,61],[331,75],[302,75]],1.5,"garden");sl("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);sl("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");sl("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);on([[391,143],[391,169]],2.75,"garden");on([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);on([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Rn=(n,t,e=1.8)=>{let i=va.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(hs)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");cn(s,e,"residential")};Rn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Rn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Rn("queen-mother:w",[[39,433],[39,454],[100,454]]);Rn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Rn("north-east-princes:e",[[607,124],[607,154]]);Rn("qianlong-garden:n",[[665,146],[607,146]]);Rn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Rn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Rn("retirement:s",[[664.5,449],[607,449]]);Rn("retirement:e",[[716,418],[716,611]]);Rn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Rn("princes:e",[[716,554]]);Rn("princes:s",[[653,615],[716,615]]);Rn("queen-mother:e",[[169,433],[169,522],[152,522]]);Rn("cining-garden:e",[[100,522]]);Rn("qianlong-garden:w",[[665,234]]);Rn("qianlong-garden:e",[[665,234]]);on([[581,417],[607,417],[607,475]],2.25,"cross",!0);var Hg=ur(42,875,711,892);ao.push({id:"bridges",b:Hg});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=ur(n-t,872,n+t,895);Ma.push({id:"golden-water-"+n,b:e,axis:"z"}),Ls.push(e)}on([[31,870],[721,870]],2.6,"riverbank");on([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=hs([t,e]),o=lr(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,dn.fronts[1],{monument:"umen"}),pi.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}ti(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);ti(-222,521,dn.base.x0,521,[],8.7,4.2);ti(dn.base.x1,521,517,521,[],8.7,4.2);function sm(...n){let t=hr.length;ti(...n);for(let e of hr.slice(t))e.umen=!0}sm(dn.base.x0,521,dn.base.x1,521,dn.fronts.map(n=>({at:n.x,half:1.43})),8.77,dn.base.d);for(let n of dn.side)sm(n.x,dn.wing.z0,n.x,dn.wing.z1,[{at:n.z,half:1.43}],8.77,dn.wing.d);for(let n of[...dn.fronts.filter(t=>t.id!=="south-gate"),...dn.side]){let t=lr(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",pi.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Ls.push(dn.apron,dn.inner,...dn.bridgeLandings);for(let n of dn.bridgeXs){cn([[n,429],[n,443]],1.35,"ceremonial"),cn([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])ei.push([n+t*3.14,439.3],[n+t*3.14,463.6])}oo.push({id:"umen-court",b:dn.inner,style:"plaza"},{id:"umen-approach",b:dn.apron,style:"plaza"});Ni["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";ti(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);ti(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ls("wall-tower",Ue(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])ao.push({id:"moat",b:Ue(n,t,e,i)});var Wg=Ue(-305,-508,600,605),rm=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];cn(rm,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Ue(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ue(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ue(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ue(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Ma.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Ls.push(r),cn([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Ue(i-10,s-5,i+10,s+5):Ue(i-5,s-10,i+5,s+10);Ls.push(a);for(let c of[-1,1]){let l=c*4.4;ei.push(o==="z"?[i+l,s-2]:[i-2,s+l]),ei.push(o==="z"?[i+l,s+2]:[i+2,s+l])}pi.push({id:"embankment-"+n,x:i,z:s})}var om=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of om){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let h=n===e?n<0?-5:5:0,u=t===i?t<0?-5:5:0;zs.push({x:c+h,z:l+u,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Is(Ue(n,t,e,i),5);for(let n of Qu){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;cn(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Ni.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ni["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of $u.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);pi.push({id:s,x:o,z:a}),cn([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),ei.push(r(-3.52,26.5),r(3.52,26.5))}Ni.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var am=hr.filter(n=>!n.remove),jp=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,Xg=Qu.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Ue(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ue(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),qg=am.map(n=>n.area).concat(_a.map(n=>n.b),Ai.ritualObjects.map(({x:n,z:t,r:e})=>Ue(n-e,t-e,n+e,t+e)),sf.map(n=>n.b),nf.benches.map(({x:n,z:t,w:e,d:i})=>Ue(n-e/2,t-i/2,n+e/2,t+i/2)),ya.map(({x:n,z:t,r:e})=>Ue(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function rl(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var Yg=rl(qg),Zg=rl(Ls),Jg=rl(oo.map(n=>({...n.b,zone:n}))),$g=rl(zs.map(n=>({...Ue(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),cm=Wg;function ol(n,t,e=!1,i){let s=i!==!1&&$p(n,t);if(s)return e?!0:s;if(!di(cm,n,t)||Yg(n,t).some(x=>di(x,n,t,.14)))return null;for(let x of ba){let _=x.top;if(!di(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(p=>di(p.b,n,t,.51)))return null}let r=zp(Ai.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=Xg.some(x=>di(x,n,t));if(!o&&Qp.some(x=>di(x,n,t))||$g(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=Ma.find(x=>di(x.b,n,t));if(!a&&ao.some(x=>di(x.b,n,t,.22)))return null;if(e)return!0;let c=Jg(n,t).find(x=>di(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":jp(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Cp(ef,n,t)||Hp(Sa,n,t)||Bp(il,n,t)||Dp(Ai.ritual,n,t);if(l)return{...l,surface:tf.some(x=>di(x,n,t))?"grass":"stone"};let h=va.find(x=>Math.hypot(x.x-n,x.z-t)<8),u=Math.min(n+222,517-n,t+425,521-t)<16,m=n<-222||n>517||t<-425||t>521,d=c?.id??(m?"embankment":h?.id.includes("-gate")?h.id:t>467&&Math.abs(n-162)<58?"south-gate":u?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:d,zone:d.startsWith("umen-")?"south-gate":jp(d==="east-avenue"?"east-palaces":d),label:Ni[d]??h?.label??(d==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:Zg(n,t).some(x=>di(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function lm(n,t,e){let i=e===!1?null:Ti(n,t);if(i!==null)return i;let s=Ip(Ai.links,n,t);if(s!==null)return s;for(let r of ba){if(di(r.top,n,t))return r.h;for(let o of r.ramps)if(di(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var oe={umen:dn,patrol:$u,formal:Ai,residential:ef,ladies:Sa,ladiesDecor:nf,service:il,serviceProps:sf,serviceLanes:im,terraces:ba,rockeries:ya,reserves:Qp,thresholds:Qu,playable:cm,borderWater:om,outerWalk:rm,paths:Ls,courts:oo,lawns:tf,water:ao,bridges:Ma,walls:am,gates:va,halls:_a,doors:tm,trees:zs,lanterns:ei,galleries:ro,branches:em,keypoints:pi,labels:Ni};var ln=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),en=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Kg={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},hm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function um(n,t){if(!en(ln.bounds,n,t)&&!en(hm,n,t)||n<10.58&&!en(hm,n,t)||ln.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||ln.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=ln.bridges.find(s=>en(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(en(Kg,n,t))return null;let i=ln.lawns.find(s=>en(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Ds(n,t){let e=ln.bridges.find(s=>en(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var En=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function al(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=En;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var Mn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function cl(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=Mn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var fr={x:60.39,z:-61.95,r:1.88},an=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...fr,columns:Array.from({length:6},(n,t)=>[fr.x+Math.cos(t*Math.PI/3+Math.PI/6)*fr.r,fr.z+Math.sin(t*Math.PI/3+Math.PI/6)*fr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function rf(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,h=c-o,u=Math.max(0,Math.min(1,((n-r)*l+(t-o)*h)/(l*l+h*h)));i=Math.min(i,Math.hypot(n-r-l*u,t-o-h*u))}return i}function ll(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=an;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-fr.x,t-fr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>rf(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var fm=an.eastGate,Xn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:fm.z-1.11,z1:fm.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),co=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function hl(n,t){let e=Xn,i=e.bridge;if(!co(e.bounds,n,t))return co(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!co(e.approach,e.approach.x1,t))return null;if(co(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return co({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>rf(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function dr(n,t){let e=Xn.bridge;if(!co(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var jg=Xn.eastGate,mm=94.46,gm=97.42,of=-82.52,dm=-64.22,pm=(mm+gm)/2,pr=Object.freeze({entry:jg,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:of+.12,z1:dm-.12}],frame:{west:mm,east:gm,north:of,south:dm,center:pm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:pm,z:of,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function ul(n,t){let e=pr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Qe=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Ln=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Dn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function Us(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],h=a===0?.42:i,u=a===e.length-2?.42:i;if(c===r){let d=Math.sign(o-l);return Qe(r-i,r+i,Math.min(l-d*h,o+d*u),Math.max(l-d*h,o+d*u))}let m=Math.sign(r-c);return Qe(Math.min(c-m*h,r+m*u),Math.max(c-m*h,r+m*u),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var fl=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Qe(16.7,48.2,-.68,17.92),gates:[Ln("n",26.92),Ln("e",4.25),Ln("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Qe(18.14,23.93,1.3,7.85),Qe(35.35,45.55,1.12,3),Qe(33.8,45.55,6.35,9.2)],trees:[Dn(20.3,5.08,1),Dn(38.57,2,2),Dn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Qe(19.2,31.72,10,16.62),door:Ln("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Qe(36.03,45.51,11.02,16.53),door:Ln("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Qe(9.84,40.02,-43.96,-25.34),gates:[Ln("s",18.25),Ln("e",-36.73),Ln("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Qe(11.98,15.92,-32.95,-26.96),Qe(21.05,28.42,-32.67,-27.14),Qe(33,38.67,-34.51,-27.22),Qe(27.5,35.86,-42.42,-38.76)],trees:[Dn(13.71,-29.3,3),Dn(26.45,-29.53,0),Dn(35.29,-31.32,2),Dn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Qe(11.53,25.24,-42.35,-34.62),door:Ln("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Qe(68.22,93.49,-49.76,-11.72),gates:[Ln("w",-17.44),Ln("w",-36.73),Ln("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Qe(70.14,76.37,-48.12,-39.42),Qe(79.8,91.74,-47.62,-38.86),Qe(69.53,72.19,-32.22,-22.05),Qe(80.04,91.09,-18.96,-13.02)],trees:[Dn(72.57,-44.12,1),Dn(87.87,-43.83,0),Dn(70.69,-27.49,4),Dn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Qe(79.03,91.63,-29.82,-20.3),door:Ln("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Qe(53.03,100.29,-94.76,-85.35),gates:[Ln("s",54.34),Ln("s",95.94),Ln("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Qe(57.28,69.94,-93.47,-90.96),Qe(79.25,92.89,-93.47,-90.96),Qe(61.35,71.22,-88.16,-86.29),Qe(78.81,91.72,-88.16,-86.29)],trees:[Dn(60.32,-92.05,4),Dn(67.59,-92.07,0),Dn(82.57,-92.06,2),Dn(90.03,-92.03,3),Dn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],af=[Us("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Us("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Us("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Us("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Us("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Us("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Us("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Us("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],dl=Object.freeze({courts:fl,links:af}),cf=Object.fromEntries([...fl,...af,...fl.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),xm=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),Qg=(n,t,e)=>n==="w"||n==="e"?e:t,_m=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(Qg(n,e,i)-t.axis)<1.13;function pl(n,t){for(let e of af)if(e.arms.some(i=>en(i,n,t)))return{id:e.id,surface:"stone"};for(let e of fl){let i=e.bounds;if(en(i,n,t)){if(xm(i,n,t,.32).some(s=>!e.gates.some(r=>_m(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(en(Qe(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!xm(r,n,t,.21).every(a=>_m(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>en(s,n,t))?"grass":"stone"}}}return null}var Un=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Ta=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],mr=2.16,tx=Ta.slice(1).map(([n,t],e)=>{let[i,s]=Ta[e],r=e===0?.34:mr,o=e===Ta.length-2?.34:mr;if(n===i){let c=Math.sign(t-s);return Un(n-mr,n+mr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Un(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-mr,t+mr)}),lf=Un(240.13,258.53,-104.05,-91.35),ex=Un(241.37,257.24,-112.24,-103.98),nx=Un(240.94,258.05,-107.08,-103.98),gl=Un(252.56,257.86,-112.33,-107.08),ml=249.34,Ea=254.48,ix=[{id:"juniorRoomWest",x:243.68,bounds:Un(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Un(246.43,252.56,-112.33,-107.08)}],ni=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),sx=1.51,Ns=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:sx,arms:[Un(258.18,275.51,-102.51,-99.49),Un(272.49,275.51,-114.34,-99.49)],bounds:Un(260,285,-134,-114),lawns:[Un(261.12,269.02,-126.44,-115.6),Un(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function rx(n,t){let e=Ns;if(e.arms.some(s=>en(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!en(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>en(s,n,t))?"grass":"stone"}}var Ci=Object.freeze({line:Ta,arms:tx,w:mr,court:lf,room:gl,threshold:Ea,gallery:nx,courtyardEntry:ml,adjacentRooms:ix,lawns:[Un(241.66,246.31,-101.98,-94.48),Un(252.03,257.07,-102.72,-101.78),Un(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ni("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ni("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ni("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ni("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ni("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ni("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ni("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ni("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ni("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ni("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ni("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",ml,lf.z0,"z",1),{...ni("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ea,gl.z1,"z",0),portal:"quarters"},ni("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ni("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ta,[244.7,-95.12],[249.34,-99.7],[ml,lf.z0],[ml,-105.65],[Ea,-105.65],[Ea,gl.z1]]});function Aa(n,t){let e=Ci;if(e.arms.some(r=>en(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return en(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:en(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Ns.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>en(r,n,t))?"grass":"stone"}:rx(n,t)}function ym(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!en(ex,t,e)&&!en(gl,t,e)?null:!Aa(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ea,z:-105.74,yaw:0,pitch:-.04}:null}function xl(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function vm(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var Ca={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:En.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:En.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:Mn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:an.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:an.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:pr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[ln.exits.east.x,0,ln.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[En.entries.toCourt.x,0,En.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[Mn.entry.x,0,Mn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[an.entry.x,0,an.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[an.eastGate.x,0,an.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[pr.entry.x,0,pr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},ox=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,hf=um;var Ra=(n,t,e)=>Ds(n,t)+dr(n,t)+lm(n,t,e);function Ri(n,t,e){return e===!0?Ti(n,t)!==null:e===!1&&Ku(n,t)&&(Ti(n,t)??0)>.19?!1:!!Aa(n,t)||!!pl(n,t)||!!ul(n,t)||!!hl(n,t)||!!ll(n,t)||!!cl(n,t)||!!al(n,t)||!!hf(n,t)||Ca.rooms.gallery.walkable.some(i=>ox(i,n,t))||!!ol(n,t,!0,e)}function Mm(n,t,e,i,s=()=>!0,r=!1,o=()=>!0){function a(c,l){let h=Ti(c,l),u=r?Ti(n,t):null;if(r){if(h!==null&&Math.abs(h-(u??0))<.21){o(c,l,!0,n,t,r)&&(n=c,t=l);return}if((u??0)>.19)return}if(h!==null&&h<.19&&Ku(c,l)){o(c,l,!0,n,t,r)&&(n=c,t=l,r=!0);return}Ri(c,l,!1)&&s(c,l)&&o(c,l,!1,n,t,r)&&(n=c,t=l,r=!1)}return a(n+e,t),a(n,t+i),[n,t,r]}function bm(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function Sm(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,h=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:h,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var Pa=new Map(oe.keypoints.map(n=>[n.id,n])),cx=[["north","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F"],["east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F"],["south","\u042E\u0436\u043D\u0430\u044F"],["west","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F"]],lx={"north-gate":[162,-414,0],"south-gate":[162,534,0],"west-gate":[-210,183,Math.PI/2],"east-gate":[505,183,-Math.PI/2],"north-wall":[208,-424.4,-Math.PI/2,!0],emperor:[0,7.77,Math.PI],"grand-plaza":[162,355,0],"inner-gate":[162,17,0],"taihe-gate":[162,390,Math.PI],bridges:[162,469,Math.PI],"west-palaces":[-14,-234,0],"east-palaces":[254.48,-105.65,0],"imperial-family":[162,-41,0],embankment:[162,592,0]},hx={northwest:"northwest:service-front","archives-inner":"archives-inner:service-front",kitchen:"kitchen:service-front",workshops:"workshops:service-front","east-service":"east-service:service-front",attendants:"attendants:service-front","guards-west":"guards-west:service-front","west-culture":"west-culture:ritual-front","east-culture":"east-culture:ritual-front",ancestral:"ancestral:ritual-front"},ux={"north-wall":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434","east-palaces":"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435","west-palaces":"\u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u0446\u043E\u0432",emperor:"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430","imperial-family":"\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u041D\u0435\u0431\u0435\u0441\u043D\u043E\u0439 \u0447\u0438\u0441\u0442\u043E\u0442\u044B",embankment:"\u042E\u0436\u043D\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",bridges:"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043C\u043E\u0441\u0442\u0430\u043C \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B"},fx=[["emperor","emperor:inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440 \u0443 \u043F\u0440\u0443\u0434\u0430",16,-12.95,-Math.PI/2],["emperor","emperor:residence","\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",53.7,-17.44,-Math.PI/2],["emperor","emperor:private","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",56.25,-29.3,0],["emperor","emperor:garden","\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",54.34,-54.39,0],["emperor","emperor:east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",72.58,-66.52,-Math.PI/2],["emperor","emperor:gallery","\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",95.94,-71.7,0],["east-palaces","shin:entrance","\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",244.7,-87.5,0],["east-palaces","shin:waiting","\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-122,0]];function dx(n,t,e,i){let s=(r,o)=>Ri(r,o,e)&&(!e||Ti(r,o)!==null)&&i(r,o,e)&&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([a,c])=>Ri(r+a,o+c,e)&&i(r+a,o+c,e));if(s(n,t))return[n,t];for(let r of[.45,.85,1.3,2,2.7,3.8])for(let o=0;o<16;o++){let a=o*Math.PI/8,c=n+Math.sin(a)*r,l=t+Math.cos(a)*r;if(s(c,l))return[c,l]}return null}function wm(n,t=()=>!0){if(!!0)return[];let e=new Map(n.map(r=>[r.id,r.title])),i=[];function s(r,o,a,c,l,h=0,u=!1){if(!e.has(r)||![c,l,h].every(Number.isFinite))return;let m=dx(c,l,u,t);m&&i.push(Object.freeze({id:o,region:r,label:a,x:m[0],z:m[1],yaw:h,wall:u}))}for(let[r,o]of e){let a=Pa.get(hx[r]??r),c=lx[r]??(a&&[a.x,a.z,0]);c&&s(r,r,ux[r]??o,...c)}for(let r of fx)s(...r);for(let r of oe.ladies){let o=Pa.get(r.id+":forecourt"),a=Pa.get(r.id+":back-garden");s(r.wing,r.id+":forecourt",r.name+" \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",o.x,o.z,0),s(r.wing,r.id+":back-garden",r.name+" \xB7 \u0441\u0430\u0434",a.x,a.z,0)}for(let[r,o,a]of[["family-union","\u0414\u0432\u043E\u0440 \u0417\u0430\u043B\u0430 \u0441\u043E\u044E\u0437\u0430",0],["family-empress","\u0414\u0432\u043E\u0440 \u0417\u0435\u043C\u043D\u043E\u0433\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u0438\u044F",0]]){let c=Pa.get(r);s("imperial-family",r,o,c.x,c.z,a)}for(let[r,o]of cx){let a=Pa.get("embankment-"+r);if(r!=="south"&&s("embankment","embankment-"+r,o+" \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",a.x,a.z,r==="north"?Math.PI:r==="east"?Math.PI/2:-Math.PI/2),r==="north")continue;let c=oe.patrol.segments.find(h=>h.id===r),l=c.lo+(c.hi-c.lo)*.52;s("north-wall","wall-"+r,o+" \u0441\u0442\u0435\u043D\u0430",c.axis==="x"?l:c.wall,c.axis==="x"?c.wall:l,c.axis==="x"?-Math.PI/2:Math.PI,!0)}return i}function Em(n,t){let e=Math.max(0,Math.min(1,(t-.84)/.16));return n?5.7:3+2.7*e*e*(3-2*e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _h="177";var t0=0,Jf=1,e0=2;var $f=1,yh=2,es=3,xs=0,Zn=1,tn=2,Ms=0,Mr=1,No=2,Kf=3,jf=4,n0=5,Xs=100,i0=101,s0=102,r0=103,o0=104,a0=200,c0=201,l0=202,h0=203,Gl=204,Vl=205,u0=206,f0=207,d0=208,p0=209,m0=210,g0=211,x0=212,_0=213,y0=214,vh=0,Mh=1,bh=2,br=3,Sh=4,wh=5,Eh=6,Th=7,Qf=0,v0=1,M0=2,bs=0,b0=1,S0=2,w0=3,Ah=4,E0=5,T0=6,A0=7;var td=300,Pr=301,Ir=302,Qs=303,Ch=304,_c=306,Bn=1e3,Ws=1001,Hl=1002,si=1003,C0=1004;var yc=1005;var ri=1006,Rh=1007;var ns=1008;var Hi=1009,ed=1010,nd=1011,Fo=1012,Ph=1013,tr=1014,Wi=1015,Oo=1016,Ih=1017,zh=1018,Bo=1020,id=35902,sd=1021,rd=1022,Ii=1023,To=1026,ko=1027,Lh=1028,Dh=1029,od=1030,Uh=1031;var Nh=1033,vc=33776,Mc=33777,bc=33778,Sc=33779,Fh=35840,Oh=35841,Bh=35842,kh=35843,Gh=36196,Vh=37492,Hh=37496,Wh=37808,Xh=37809,qh=37810,Yh=37811,Zh=37812,Jh=37813,$h=37814,Kh=37815,jh=37816,Qh=37817,tu=37818,eu=37819,nu=37820,iu=37821,wc=36492,su=36494,ru=36495,ad=36283,ou=36284,au=36285,cu=36286;var Ha=2300,Wl=2301,kl=2302,Ff=2400,Of=2401,Bf=2402;var R0=3200,P0=3201;var cd=0,I0=1,Ss="",Ce="srgb",Sr="srgb-linear",Wa="linear",Xe="srgb";var vr=7680;var kf=519,z0=512,L0=513,D0=514,ld=515,U0=516,N0=517,F0=518,O0=519,Gf=35044;var hd="300 es",Ki=2e3,Xa=2001;var _s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tm=1234567,Ba=Math.PI/180,Ao=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function ud(n,t){return(n%t+t)%t}function px(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function mx(n,t,e){return n!==t?(e-n)/(t-n):0}function ka(n,t,e){return(1-e)*n+e*t}function gx(n,t,e,i){return ka(n,t,1-Math.exp(-e*i))}function xx(n,t=1){return t-Math.abs(ud(n,t*2)-t)}function _x(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function yx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function vx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Mx(n,t){return n+Math.random()*(t-n)}function bx(n){return n*(.5-Math.random())}function Sx(n){n!==void 0&&(Tm=n);let t=Tm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wx(n){return n*Ba}function Ex(n){return n*Ao}function Tx(n){return(n&n-1)===0&&n!==0}function Ax(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),m=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*m,a*l);break;case"YZY":n.set(c*m,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*m,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function So(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fd={DEG2RAD:Ba,RAD2DEG:Ao,generateUUID:zr,clamp:Ae,euclideanModulo:ud,mapLinear:px,inverseLerp:mx,lerp:ka,damp:gx,pingpong:xx,smoothstep:_x,smootherstep:yx,randInt:vx,randFloat:Mx,randFloatSpread:bx,seededRandom:Sx,degToRad:wx,radToDeg:Ex,isPowerOfTwo:Tx,ceilPowerOfTwo:Ax,floorPowerOfTwo:Cx,setQuaternionFromProperEuler:Rx,normalize:qn,denormalize:So},Kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ys=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(u!==_||c!==m||l!==d||h!==x){let g=1-a,p=c*m+l*d+h*x+u*_,A=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let F=Math.sqrt(M),R=Math.atan2(F,p*A);g=Math.sin(g*R)/F,a=Math.sin(a*R)/F}let b=a*A;if(c=c*g+m*b,l=l*g+d*b,h=h*g+x*b,u=u*g+_*b,g===1-a){let F=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=F,l*=F,h*=F,u*=F}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],m=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*d-l*m,t[e+1]=c*x+h*m+l*u-a*d,t[e+2]=l*x+h*d+a*m-c*u,t[e+3]=h*x-a*u-c*m-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),m=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*h*u+l*d*x,this._y=l*d*u-m*h*x,this._z=l*h*x+m*d*u,this._w=l*h*u-m*d*x;break;case"YXZ":this._x=m*h*u+l*d*x,this._y=l*d*u-m*h*x,this._z=l*h*x-m*d*u,this._w=l*h*u+m*d*x;break;case"ZXY":this._x=m*h*u-l*d*x,this._y=l*d*u+m*h*x,this._z=l*h*x+m*d*u,this._w=l*h*u-m*d*x;break;case"ZYX":this._x=m*h*u-l*d*x,this._y=l*d*u+m*h*x,this._z=l*h*x-m*d*u,this._w=l*h*u+m*d*x;break;case"YZX":this._x=m*h*u+l*d*x,this._y=l*d*u+m*h*x,this._z=l*h*x-m*d*u,this._w=l*h*u-m*d*x;break;case"XZY":this._x=m*h*u-l*d*x,this._y=l*d*u-m*h*x,this._z=l*h*x+m*d*u,this._w=l*h*u+m*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],m=i+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,m=Math.sin(e*h)/l;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Am.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Am.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uf=new Q,Am=new ys,we=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],m=i[2],d=i[5],x=i[8],_=s[0],g=s[3],p=s[6],A=s[1],M=s[4],b=s[7],F=s[2],R=s[5],L=s[8];return r[0]=o*_+a*A+c*F,r[3]=o*g+a*M+c*R,r[6]=o*p+a*b+c*L,r[1]=l*_+h*A+u*F,r[4]=l*g+h*M+u*R,r[7]=l*p+h*b+u*L,r[2]=m*_+d*A+x*F,r[5]=m*g+d*M+x*R,r[8]=m*p+d*b+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,m=a*c-h*r,d=l*r-o*c,x=e*u+i*m+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ff.makeScale(t,e)),this}rotate(t){return this.premultiply(ff.makeRotation(-t)),this}translate(t,e){return this.premultiply(ff.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ff=new we;function dd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function B0(){let n=Co("canvas");return n.style.display="block",n}var Cm={};function wr(n){n in Cm||(Cm[n]=!0,console.warn(n))}function k0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function G0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function V0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Rm=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pm=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){let n={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xe&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(s.r=wo(s.r),s.g=wo(s.g),s.b=wo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sr]:{primaries:t,whitePoint:i,transfer:Wa,toXYZ:Rm,fromXYZ:Pm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:Rm,fromXYZ:Pm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),n}var Fe=Px();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,Xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lo===void 0&&(lo=Co("canvas")),lo.width=t.width,lo.height=t.height;let s=lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gs(e[i]/255)*255):e[i]=gs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ix=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(df(s[o].image)):r.push(df(s[o]))}else r=df(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function df(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zx=0,pf=new Q,kn=class n extends _s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ws,s=Ws,r=ri,o=ns,a=Ii,c=Hi,l=n.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=zr(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pf).x}get height(){return this.source.getSize(pf).y}get depth(){return this.source.getSize(pf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case Ws:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case Ws:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=td;kn.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],m=c[1],d=c[5],x=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,b=(d+1)/2,F=(p+1)/2,R=(h+m)/4,L=(u+_)/4,z=(x+g)/4;return M>b&&M>F?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):b>F?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=R/s,r=z/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=L/r,s=z/r),this.set(i,s,r,e),this}let A=Math.sqrt((g-x)*(g-x)+(u-_)*(u-_)+(m-h)*(m-h));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(u-_)/A,this.z=(m-h)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends _s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new kn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ro(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qa=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_l.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(t.matrixWorld),this.union(_l)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),yl.subVectors(this.max,Ia),ho.subVectors(t.a,Ia),uo.subVectors(t.b,Ia),fo.subVectors(t.c,Ia),Fs.subVectors(uo,ho),Os.subVectors(fo,uo),gr.subVectors(ho,fo);let e=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-gr.z,gr.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,gr.z,0,-gr.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-gr.y,gr.x,0];return!mf(e,ho,uo,fo,yl)||(e=[1,0,0,0,1,0,0,0,1],!mf(e,ho,uo,fo,yl))?!1:(vl.crossVectors(Fs,Os),e=[vl.x,vl.y,vl.z],mf(e,ho,uo,fo,yl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Fi=new Q,_l=new Qi,ho=new Q,uo=new Q,fo=new Q,Fs=new Q,Os=new Q,gr=new Q,Ia=new Q,yl=new Q,vl=new Q,xr=new Q;function mf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xr.fromArray(n,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),c=t.dot(xr),l=e.dot(xr),h=i.dot(xr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Lx=new Qi,za=new Q,gf=new Q,qs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(gf)),this.expandByPoint(za.copy(t.center).sub(gf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fs=new Q,xf=new Q,Ml=new Q,Bs=new Q,_f=new Q,bl=new Q,yf=new Q,Zl=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xf.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(xf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ml),a=Bs.dot(this.direction),c=-Bs.dot(Ml),l=Bs.lengthSq(),h=Math.abs(1-o*o),u,m,d,x;if(h>0)if(u=o*c-a,m=o*a-c,x=r*h,u>=0)if(m>=-x)if(m<=x){let _=1/h;u*=_,m*=_,d=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m<=-x?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l):m<=x?(u=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xf).addScaledVector(Ml,m),d}intersectSphere(t,e){fs.subVectors(t.center,this.origin);let i=fs.dot(this.direction),s=fs.dot(fs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(i=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(i=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,c=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,c=(t.min.z-m.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,s,r){_f.subVectors(e,t),bl.subVectors(i,t),yf.crossVectors(_f,bl);let o=this.direction.dot(yf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,t);let c=a*this.direction.dot(bl.crossVectors(Bs,bl));if(c<0)return null;let l=a*this.direction.dot(_f.cross(Bs));if(l<0||c+l>o)return null;let h=-a*Bs.dot(yf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,m,d,x,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,m,d,x,_,g)}set(t,e,i,s,r,o,a,c,l,h,u,m,d,x,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=m,p[3]=d,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),r=1/po.setFromMatrixColumn(t,1).length(),o=1/po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,d=o*u,x=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+x*l,e[5]=m-_*l,e[9]=-a*c,e[2]=_-m*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*h,d=c*u,x=l*h,_=l*u;e[0]=m+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=_+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*h,d=c*u,x=l*h,_=l*u;e[0]=m-_*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=_-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*h,d=o*u,x=a*h,_=a*u;e[0]=c*h,e[4]=x*l-d,e[8]=m*l+_,e[1]=c*u,e[5]=_*l+m,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-m*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+x,e[10]=m-_*u}else if(t.order==="XZY"){let m=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=m*u+_,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=_*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dx,t,Ux)}lookAt(t,e,i){let s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ks.crossVectors(i,mi),ks.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ks.crossVectors(i,mi)),ks.normalize(),Sl.crossVectors(mi,ks),s[0]=ks.x,s[4]=Sl.x,s[8]=mi.x,s[1]=ks.y,s[5]=Sl.y,s[9]=mi.y,s[2]=ks.z,s[6]=Sl.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],m=i[9],d=i[13],x=i[2],_=i[6],g=i[10],p=i[14],A=i[3],M=i[7],b=i[11],F=i[15],R=s[0],L=s[4],z=s[8],T=s[12],E=s[1],B=s[5],W=s[9],k=s[13],Z=s[2],q=s[6],J=s[10],ot=s[14],j=s[3],ht=s[7],lt=s[11],Et=s[15];return r[0]=o*R+a*E+c*Z+l*j,r[4]=o*L+a*B+c*q+l*ht,r[8]=o*z+a*W+c*J+l*lt,r[12]=o*T+a*k+c*ot+l*Et,r[1]=h*R+u*E+m*Z+d*j,r[5]=h*L+u*B+m*q+d*ht,r[9]=h*z+u*W+m*J+d*lt,r[13]=h*T+u*k+m*ot+d*Et,r[2]=x*R+_*E+g*Z+p*j,r[6]=x*L+_*B+g*q+p*ht,r[10]=x*z+_*W+g*J+p*lt,r[14]=x*T+_*k+g*ot+p*Et,r[3]=A*R+M*E+b*Z+F*j,r[7]=A*L+M*B+b*q+F*ht,r[11]=A*z+M*W+b*J+F*lt,r[15]=A*T+M*k+b*ot+F*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],m=t[10],d=t[14],x=t[3],_=t[7],g=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*m+i*l*m+s*a*d-i*c*d)+_*(+e*c*d-e*l*m+r*o*m-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*m+s*o*u-i*o*m+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],m=t[10],d=t[11],x=t[12],_=t[13],g=t[14],p=t[15],A=u*g*l-_*m*l+_*c*d-a*g*d-u*c*p+a*m*p,M=x*m*l-h*g*l-x*c*d+o*g*d+h*c*p-o*m*p,b=h*_*l-x*u*l+x*a*d-o*_*d-h*a*p+o*u*p,F=x*u*c-h*_*c-x*a*m+o*_*m+h*a*g-o*u*g,R=e*A+i*M+s*b+r*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=A*L,t[1]=(_*m*r-u*g*r-_*s*d+i*g*d+u*s*p-i*m*p)*L,t[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*p+i*c*p)*L,t[3]=(u*c*r-a*m*r-u*s*l+i*m*l+a*s*d-i*c*d)*L,t[4]=M*L,t[5]=(h*g*r-x*m*r+x*s*d-e*g*d-h*s*p+e*m*p)*L,t[6]=(x*c*r-o*g*r-x*s*l+e*g*l+o*s*p-e*c*p)*L,t[7]=(o*m*r-h*c*r+h*s*l-e*m*l-o*s*d+e*c*d)*L,t[8]=b*L,t[9]=(x*u*r-h*_*r-x*i*d+e*_*d+h*i*p-e*u*p)*L,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*L,t[12]=F*L,t[13]=(h*_*s-x*u*s+x*i*m-e*_*m-h*i*g+e*u*g)*L,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*g-e*a*g)*L,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*m+e*a*m)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,m=r*l,d=r*h,x=r*u,_=o*h,g=o*u,p=a*u,A=c*l,M=c*h,b=c*u,F=i.x,R=i.y,L=i.z;return s[0]=(1-(_+p))*F,s[1]=(d+b)*F,s[2]=(x-M)*F,s[3]=0,s[4]=(d-b)*R,s[5]=(1-(m+p))*R,s[6]=(g+A)*R,s[7]=0,s[8]=(x+M)*L,s[9]=(g-A)*L,s[10]=(1-(m+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=po.set(s[0],s[1],s[2]).length(),o=po.set(s[4],s[5],s[6]).length(),a=po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Oi.copy(this);let l=1/r,h=1/o,u=1/a;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ki){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),d,x;if(a===Ki)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xa)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ki){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),m=(e+t)*l,d=(i+s)*h,x,_;if(a===Ki)x=(o+r)*u,_=-2*u;else if(a===Xa)x=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},po=new Q,Oi=new Je,Dx=new Q(0,0,0),Ux=new Q(1,1,1),ks=new Q,Sl=new Q,mi=new Q,Im=new Je,zm=new ys,ki=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Im.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Im,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zm.setFromEuler(this),this.setFromQuaternion(zm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nx=0,Lm=new Q,mo=new ys,ds=new Je,wl=new Q,La=new Q,Fx=new Q,Ox=new ys,Dm=new Q(1,0,0),Um=new Q(0,1,0),Nm=new Q(0,0,1),Fm={type:"added"},Bx={type:"removed"},go={type:"childadded",child:null},vf={type:"childremoved",child:null},pn=class n extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new ki,i=new ys,s=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new we}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(Dm,t)}rotateY(t){return this.rotateOnAxis(Um,t)}rotateZ(t){return this.rotateOnAxis(Nm,t)}translateOnAxis(t,e){return Lm.copy(t).applyQuaternion(this.quaternion),this.position.add(Lm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dm,t)}translateY(t){return this.translateOnAxis(Um,t)}translateZ(t){return this.translateOnAxis(Nm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wl.copy(t):wl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(La,wl,this.up):ds.lookAt(wl,La,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(ds),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fm),go.child=t,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bx),vf.child=t,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fm),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,Fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new Q(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=new Q,ps=new Q,Mf=new Q,ms=new Q,xo=new Q,_o=new Q,Om=new Q,bf=new Q,Sf=new Q,wf=new Q,Ef=new ke,Tf=new ke,Af=new ke,Hs=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bi.subVectors(t,e),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bi.subVectors(s,e),ps.subVectors(i,e),Mf.subVectors(t,e);let o=Bi.dot(Bi),a=Bi.dot(ps),c=Bi.dot(Mf),l=ps.dot(ps),h=ps.dot(Mf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(l*c-a*h)*m,x=(o*h-a*c)*m;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ms.x),c.addScaledVector(o,ms.y),c.addScaledVector(a,ms.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ef.setScalar(0),Tf.setScalar(0),Af.setScalar(0),Ef.fromBufferAttribute(t,e),Tf.fromBufferAttribute(t,i),Af.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(Tf,r.y),o.addScaledVector(Af,r.z),o}static isFrontFacing(t,e,i,s){return Bi.subVectors(i,e),ps.subVectors(t,e),Bi.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Bi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xo.subVectors(s,i),_o.subVectors(r,i),bf.subVectors(t,i);let c=xo.dot(bf),l=_o.dot(bf);if(c<=0&&l<=0)return e.copy(i);Sf.subVectors(t,s);let h=xo.dot(Sf),u=_o.dot(Sf);if(h>=0&&u<=h)return e.copy(s);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(xo,o);wf.subVectors(t,r);let d=xo.dot(wf),x=_o.dot(wf);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(_o,a);let g=h*x-d*u;if(g<=0&&u-h>=0&&d-x>=0)return Om.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(Om,a);let p=1/(g+_+m);return o=_*p,a=m*p,e.copy(i).addScaledVector(xo,o).addScaledVector(_o,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},El={h:0,s:0,l:0};function Cf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=ud(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Cf(o,r,t+1/3),this.g=Cf(o,r,t),this.b=Cf(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let i=H0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=wo(t.r),this.g=wo(t.g),this.b=wo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Fe.workingToColorSpace(Fn.copy(this),t),Math.round(Ae(Fn.r*255,0,255))*65536+Math.round(Ae(Fn.g*255,0,255))*256+Math.round(Ae(Fn.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Fn.copy(this),e);let i=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Ce){Fe.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,i=Fn.g,s=Fn.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gs),this.setHSL(Gs.h+t,Gs.s+e,Gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gs),t.getHSL(El);let i=ka(Gs.h,El.h,e),s=ka(Gs.s,El.s,e),r=ka(Gs.l,El.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new kt;kt.NAMES=H0;var kx=0,Ys=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Mr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==Vl&&(i.blendDst=this.blendDst),this.blendEquation!==Xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oi=class extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new Q,Tl=new Kt,Gx=0,ii=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=So(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=So(e,this.array)),e}setX(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=So(e,this.array)),e}setY(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=So(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=So(e,this.array)),e}setW(t,e){return this.normalized&&(e=qn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),i=qn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),i=qn(i,this.array),s=qn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qn(e,this.array),i=qn(i,this.array),s=qn(s,this.array),r=qn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gf&&(t.usage=this.usage),t}};var Za=class extends ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ja=class extends ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends ii{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vx=0,Pi=new Je,Rf=new pn,yo=new Q,gi=new Qi,Da=new Qi,Tn=new Q,Ve=class n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?Ja:Za)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new we().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return Rf.lookAt(t),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Da.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(gi.min,Da.min),gi.expandByPoint(Tn),Tn.addVectors(gi.max,Da.max),gi.expandByPoint(Tn)):(gi.expandByPoint(Da.min),gi.expandByPoint(Da.max))}gi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tn.fromBufferAttribute(a,l),c&&(yo.fromBufferAttribute(t,l),Tn.add(yo)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<i.count;z++)a[z]=new Q,c[z]=new Q;let l=new Q,h=new Q,u=new Q,m=new Kt,d=new Kt,x=new Kt,_=new Q,g=new Q;function p(z,T,E){l.fromBufferAttribute(i,z),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),m.fromBufferAttribute(r,z),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(m),x.sub(m);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(B),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(B),a[z].add(_),a[T].add(_),a[E].add(_),c[z].add(g),c[T].add(g),c[E].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let z=0,T=A.length;z<T;++z){let E=A[z],B=E.start,W=E.count;for(let k=B,Z=B+W;k<Z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new Q,b=new Q,F=new Q,R=new Q;function L(z){F.fromBufferAttribute(s,z),R.copy(F);let T=a[z];M.copy(T),M.sub(F.multiplyScalar(F.dot(T))).normalize(),b.crossVectors(R,T);let B=b.dot(c[z])<0?-1:1;o.setXYZW(z,M.x,M.y,M.z,B)}for(let z=0,T=A.length;z<T;++z){let E=A[z],B=E.start,W=E.count;for(let k=B,Z=B+W;k<Z;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,h=new Q,u=new Q;if(t)for(let m=0,d=t.count;m<d;m+=3){let x=t.getX(m+0),_=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,m=new l.constructor(c.length*h),d=0,x=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)m[x++]=l[d++]}return new ii(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let m=l[h],d=t(m,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bm=new Je,_r=new Zl,Al=new qs,km=new Q,Cl=new Q,Rl=new Q,Pl=new Q,Pf=new Q,Il=new Q,Gm=new Q,zl=new Q,Re=class extends pn{constructor(t=new Ve,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Pf.fromBufferAttribute(u,t),o?Il.addScaledVector(Pf,h):Il.addScaledVector(Pf.sub(e),h))}e.add(Il)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(Al.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Al,km)===null||_r.origin.distanceToSquared(km)>(t.far-t.near)**2))&&(Bm.copy(r).invert(),_r.copy(t.ray).applyMatrix4(Bm),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let g=m[x],p=o[g.materialIndex],A=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=A,F=M;b<F;b+=3){let R=a.getX(b),L=a.getX(b+1),z=a.getX(b+2);s=Ll(this,p,t,i,l,h,u,R,L,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=x,p=_;g<p;g+=3){let A=a.getX(g),M=a.getX(g+1),b=a.getX(g+2);s=Ll(this,o,t,i,l,h,u,A,M,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let g=m[x],p=o[g.materialIndex],A=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=A,F=M;b<F;b+=3){let R=b,L=b+1,z=b+2;s=Ll(this,p,t,i,l,h,u,R,L,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=x,p=_;g<p;g+=3){let A=g,M=g+1,b=g+2;s=Ll(this,o,t,i,l,h,u,A,M,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hx(n,t,e,i,s,r,o,a){let c;if(t.side===Zn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===xs,a),c===null)return null;zl.copy(a),zl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zl);return l<e.near||l>e.far?null:{distance:l,point:zl.clone(),object:n}}function Ll(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Cl),n.getVertexPosition(c,Rl),n.getVertexPosition(l,Pl);let h=Hx(n,t,e,i,Cl,Rl,Pl,Gm);if(h){let u=new Q;Hs.getBarycoord(Gm,Cl,Rl,Pl,u),s&&(h.uv=Hs.getInterpolatedAttribute(s,a,c,l,u,new Kt)),r&&(h.uv1=Hs.getInterpolatedAttribute(r,a,c,l,u,new Kt)),o&&(h.normal=Hs.getInterpolatedAttribute(o,a,c,l,u,new Q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new Q,materialIndex:0};Hs.getNormal(Cl,Rl,Pl,m.normal),h.face=m,h.barycoord=u}return h}var Zs=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],m=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function x(_,g,p,A,M,b,F,R,L,z,T){let E=b/L,B=F/z,W=b/2,k=F/2,Z=R/2,q=L+1,J=z+1,ot=0,j=0,ht=new Q;for(let lt=0;lt<J;lt++){let Et=lt*B-k;for(let Rt=0;Rt<q;Rt++){let Dt=Rt*E-W;ht[_]=Dt*A,ht[g]=Et*M,ht[p]=Z,l.push(ht.x,ht.y,ht.z),ht[_]=0,ht[g]=0,ht[p]=R>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Rt/L),u.push(1-lt/z),ot+=1}}for(let lt=0;lt<z;lt++)for(let Et=0;Et<L;Et++){let Rt=m+Et+q*lt,Dt=m+Et+q*(lt+1),ft=m+(Et+1)+q*(lt+1),Mt=m+(Et+1)+q*lt;c.push(Rt,Dt,Mt),c.push(Dt,ft,Mt),j+=6}a.addGroup(d,j,T),d+=j,m+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Gn(n){let t={};for(let e=0;e<n.length;e++){let i=Lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Wx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var W0={clone:Lr,merge:Gn},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends Ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Wx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},$a=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vs=new Q,Vm=new Kt,Hm=new Kt,Pn=class extends $a{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,Vm,Hm),e.subVectors(Hm,Vm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vo=-90,Mo=1,Jl=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(vo,Mo,t,e);s.layers=this.layers,this.add(s);let r=new Pn(vo,Mo,t,e);r.layers=this.layers,this.add(r);let o=new Pn(vo,Mo,t,e);o.layers=this.layers,this.add(o);let a=new Pn(vo,Mo,t,e);a.layers=this.layers,this.add(a);let c=new Pn(vo,Mo,t,e);c.layers=this.layers,this.add(c);let l=new Pn(vo,Mo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,m,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ka=class extends kn{constructor(t=[],e=Pr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zs(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Ms});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===ns&&(e.minFilter=ri),new Jl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},On=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&m>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new On;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ja=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qa=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Kl=class extends kn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=si,h=si,u,m){super(null,o,a,c,l,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tc=class extends ii{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bo=new Je,Wm=new Je,Dl=[],Xm=new Qi,Zx=new Je,Ua=new Re,Na=new qs,Js=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bo),Xm.copy(t.boundingBox).applyMatrix4(bo),this.boundingBox.union(Xm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bo),Na.copy(t.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bo),Wm.multiplyMatrices(i,bo),Ua.matrixWorld=Wm,Ua.raycast(t,Dl);for(let o=0,a=Dl.length;o<a;o++){let c=Dl[o];c.instanceId=r,c.object=this,e.push(c)}Dl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kl(new Float32Array(s*this.count),s,this.count,Lh,Wi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},If=new Q,Jx=new Q,$x=new we,$i=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=If.subVectors(i,e).cross(Jx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(If),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$x.getNormalMatrix(t),s=this.coplanarPoint(If).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new qs,Ul=new Q,Io=class{constructor(t=new $i,e=new $i,i=new $i,s=new $i,r=new $i,o=new $i){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],m=s[7],d=s[8],x=s[9],_=s[10],g=s[11],p=s[12],A=s[13],M=s[14],b=s[15];if(i[0].setComponents(c-r,m-l,g-d,b-p).normalize(),i[1].setComponents(c+r,m+l,g+d,b+p).normalize(),i[2].setComponents(c+o,m+h,g+x,b+A).normalize(),i[3].setComponents(c-o,m-h,g-x,b-A).normalize(),i[4].setComponents(c-a,m-u,g-_,b-M).normalize(),e===Ki)i[5].setComponents(c+a,m+u,g+_,b+M).normalize();else if(e===Xa)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){return yr.center.set(0,0,0),yr.radius=.7071067811865476,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ul.x=s.normal.x>0?t.max.x:t.min.x,Ul.y=s.normal.y>0?t.max.y:t.min.y,Ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends kn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ec=class extends kn{constructor(t,e,i=tr,s,r,o,a=si,c=si,l,h=To,u=1){if(h!==To&&h!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var nc=class n extends Ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Q,h=new Kt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],x=0,_=[],g=i/2,p=0;A(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(m,3)),this.setAttribute("uv",new pe(d,2));function A(){let b=new Q,F=new Q,R=0,L=(e-t)/i;for(let z=0;z<=r;z++){let T=[],E=z/r,B=E*(e-t)+t;for(let W=0;W<=s;W++){let k=W/s,Z=k*c+a,q=Math.sin(Z),J=Math.cos(Z);F.x=B*q,F.y=-E*i+g,F.z=B*J,u.push(F.x,F.y,F.z),b.set(q,L,J).normalize(),m.push(b.x,b.y,b.z),d.push(k,1-E),T.push(x++)}_.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){let E=_[T][z],B=_[T+1][z],W=_[T+1][z+1],k=_[T][z+1];(t>0||T!==0)&&(h.push(E,B,k),R+=3),(e>0||T!==r-1)&&(h.push(B,W,k),R+=3)}l.addGroup(p,R,0),p+=R}function M(b){let F=x,R=new Kt,L=new Q,z=0,T=b===!0?t:e,E=b===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,g*E,0),m.push(0,E,0),d.push(.5,.5),x++;let B=x;for(let W=0;W<=s;W++){let Z=W/s*c+a,q=Math.cos(Z),J=Math.sin(Z);L.x=T*J,L.y=g*E,L.z=T*q,u.push(L.x,L.y,L.z),m.push(0,E,0),R.x=q*.5+.5,R.y=J*.5*E+.5,d.push(R.x,R.y),x++}for(let W=0;W<s;W++){let k=F+W,Z=B+W;b===!0?h.push(Z,Z+1,k):h.push(Z+1,Z,k),z+=3}l.addGroup(p,z,b===!0?1:2),p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jl=class n extends Ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let M=new Q,b=new Q,F=new Q;for(let R=0;R<e.length;R+=3)d(e[R+0],M),d(e[R+1],b),d(e[R+2],F),c(M,b,F,A)}function c(A,M,b,F){let R=F+1,L=[];for(let z=0;z<=R;z++){L[z]=[];let T=A.clone().lerp(b,z/R),E=M.clone().lerp(b,z/R),B=R-z;for(let W=0;W<=B;W++)W===0&&z===R?L[z][W]=T:L[z][W]=T.clone().lerp(E,W/B)}for(let z=0;z<R;z++)for(let T=0;T<2*(R-z)-1;T++){let E=Math.floor(T/2);T%2===0?(m(L[z][E+1]),m(L[z+1][E]),m(L[z][E])):(m(L[z][E+1]),m(L[z+1][E+1]),m(L[z+1][E]))}}function l(A){let M=new Q;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(A),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let A=new Q;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let b=g(A)/2/Math.PI+.5,F=p(A)/Math.PI+.5;o.push(b,1-F)}x(),u()}function u(){for(let A=0;A<o.length;A+=6){let M=o[A+0],b=o[A+2],F=o[A+4],R=Math.max(M,b,F),L=Math.min(M,b,F);R>.9&&L<.1&&(M<.2&&(o[A+0]+=1),b<.2&&(o[A+2]+=1),F<.2&&(o[A+4]+=1))}}function m(A){r.push(A.x,A.y,A.z)}function d(A,M){let b=A*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function x(){let A=new Q,M=new Q,b=new Q,F=new Q,R=new Kt,L=new Kt,z=new Kt;for(let T=0,E=0;T<r.length;T+=9,E+=6){A.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),R.set(o[E+0],o[E+1]),L.set(o[E+2],o[E+3]),z.set(o[E+4],o[E+5]),F.copy(A).add(M).add(b).divideScalar(3);let B=g(F);_(R,E+0,A,B),_(L,E+2,M,B),_(z,E+4,b,B)}}function _(A,M,b,F){F<0&&A.x===1&&(o[M]=A.x-1),b.x===0&&b.z===0&&(o[M]=F/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],m=i[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Kt:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Q,s=[],r=[],o=[],a=new Q,c=new Je;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zo=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Kt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*h-d*u+this.aX,l=m*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends zo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Nl=new Q,zf=new md,Lf=new md,Df=new md,th=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Q){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),l=Nl);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(m),d),g=Math.pow(m.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),zf.initNonuniformCatmullRom(l.x,u.x,m.x,h.x,x,_,g),Lf.initNonuniformCatmullRom(l.y,u.y,m.y,h.y,x,_,g),Df.initNonuniformCatmullRom(l.z,u.z,m.z,h.z,x,_,g)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(l.x,u.x,m.x,h.x,this.tension),Lf.initCatmullRom(l.y,u.y,m.y,h.y,this.tension),Df.initCatmullRom(l.z,u.z,m.z,h.z,this.tension));return i.set(zf.calc(c),Lf.calc(c),Df.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Kx(n,t){let e=1-n;return e*e*t}function jx(n,t){return 2*(1-n)*n*t}function Qx(n,t){return n*n*t}function Ga(n,t,e,i){return Kx(n,t)+jx(n,e)+Qx(n,i)}function t_(n,t){let e=1-n;return e*e*e*t}function e_(n,t){let e=1-n;return 3*e*e*n*t}function n_(n,t){return 3*(1-n)*n*n*t}function i_(n,t){return n*n*n*t}function Va(n,t,e,i,s){return t_(n,t)+e_(n,e)+n_(n,i)+i_(n,s)}var ic=class extends _i{constructor(t=new Kt,e=new Kt,i=new Kt,s=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Kt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Va(t,s.x,r.x,o.x,a.x),Va(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends _i{constructor(t=new Q,e=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Va(t,s.x,r.x,o.x,a.x),Va(t,s.y,r.y,o.y,a.y),Va(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends _i{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends _i{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends _i{constructor(t=new Kt,e=new Kt,i=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Kt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ga(t,s.x,r.x,o.x),Ga(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends _i{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ga(t,s.x,r.x,o.x),Ga(t,s.y,r.y,o.y),Ga(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(qm(a,c.x,l.x,h.x,u.x),qm(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Kt().fromArray(s))}return this}},Ym=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:th,CubicBezierCurve:ic,CubicBezierCurve3:eh,EllipseCurve:zo,LineCurve:sc,LineCurve3:nh,QuadraticBezierCurve:rc,QuadraticBezierCurve3:ih,SplineCurve:oc}),sh=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ym[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ym[s.type]().fromJSON(s))}return this}},Er=class extends sh{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sc(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new rc(this.currentPoint.clone(),new Kt(t,e),new Kt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ic(this.currentPoint.clone(),new Kt(t,e),new Kt(i,s),new Kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new zo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lo=class extends Er{constructor(t){super(t),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Er().fromJSON(s))}return this}};function s_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=X0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=l_(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let m=e;m<s;m+=e){let d=n[m],x=n[m+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ac(r,o,e,a,c,l,0),o}function X0(n,t,e,i,s){let r;if(s===v_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Zm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Zm(o/i|0,n[o],n[o+1],r);return r&&Do(r,r.next)&&(lc(r),r=r.next),r}function Tr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Do(e,e.next)||hn(e.prev,e,e.next)===0)){if(lc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ac(n,t,e,i,s,r,o){if(!n)return;!o&&r&&p_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?o_(n,i,s,r):r_(n)){t.push(c.i,n.i,l.i),lc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=a_(Tr(n),t),ac(n,t,e,i,s,r,2)):o===2&&c_(n,t,e,i,s,r):ac(Tr(n),t,e,i,s,r,1);break}}}function r_(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),m=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=m&&x.y>=u&&x.y<=d&&Oa(s,a,r,c,o,l,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function o_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(hn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,m=o.y,d=Math.min(a,c,l),x=Math.min(h,u,m),_=Math.max(a,c,l),g=Math.max(h,u,m),p=Vf(d,x,t,e,i),A=Vf(_,g,t,e,i),M=n.prevZ,b=n.nextZ;for(;M&&M.z>=p&&b&&b.z<=A;){if(M.x>=d&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&Oa(a,h,c,u,l,m,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=_&&b.y>=x&&b.y<=g&&b!==s&&b!==o&&Oa(a,h,c,u,l,m,b.x,b.y)&&hn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&Oa(a,h,c,u,l,m,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=A;){if(b.x>=d&&b.x<=_&&b.y>=x&&b.y<=g&&b!==s&&b!==o&&Oa(a,h,c,u,l,m,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function a_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Do(i,s)&&Y0(i,e,e.next,s)&&cc(i,s)&&cc(s,i)&&(t.push(i.i,e.i,s.i),lc(e),lc(e.next),e=n=s),e=e.next}while(e!==n);return Tr(e)}function c_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x_(o,a)){let c=Z0(o,a);o=Tr(o,o.next),c=Tr(c,c.next),ac(o,t,e,i,s,r,0),ac(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function l_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=X0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(g_(l))}s.sort(h_);for(let r=0;r<s.length;r++)e=u_(s[r],e);return e}function h_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function u_(n,t){let e=f_(n,t);if(!e)return t;let i=Z0(e,n);return Tr(i,i.next),Tr(e,e.next)}function f_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Do(n,e))return e;do{if(Do(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&q0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);cc(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&d_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function d_(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function p_(n,t,e,i){let s=n;do s.z===0&&(s.z=Vf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m_(s)}function m_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Vf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function g_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function q0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Oa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&q0(n,t,e,i,s,r,o,a)}function x_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!__(n,t)&&(cc(n,t)&&cc(t,n)&&y_(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||Do(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Do(n,t){return n.x===t.x&&n.y===t.y}function Y0(n,t,e,i){let s=Ol(hn(n,t,e)),r=Ol(hn(n,t,i)),o=Ol(hn(e,i,n)),a=Ol(hn(e,i,t));return!!(s!==r&&o!==a||s===0&&Fl(n,e,t)||r===0&&Fl(n,i,t)||o===0&&Fl(e,n,i)||a===0&&Fl(e,t,i))}function Fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ol(n){return n>0?1:n<0?-1:0}function __(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Y0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function cc(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function y_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Z0(n,t){let e=Hf(n.i,n.x,n.y),i=Hf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zm(n,t,e,i){let s=Hf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wf=class{static triangulate(t,e,i=2){return s_(t,e,i)}},Eo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Jm(t),$m(i,t);let o=t.length;e.forEach(Jm);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,$m(i,e[c]);let a=Wf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Jm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $m(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ar=class n extends jl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yn=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,m=e/c,d=[],x=[],_=[],g=[];for(let p=0;p<h;p++){let A=p*m-o;for(let M=0;M<l;M++){let b=M*u-r;x.push(b,-A,0),_.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let M=A+l*p,b=A+l*(p+1),F=A+1+l*(p+1),R=A+1+l*p;d.push(M,b,R),d.push(b,F,R)}this.setIndex(d),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},hc=class n extends Ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,m=(e-t)/s,d=new Q,x=new Kt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=m}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let A=p+g,M=A,b=A+i+1,F=A+i+2,R=A+1;a.push(M,b,R),a.push(b,F,R)}}this.setIndex(a),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},uc=class n extends Ve{constructor(t=new Lo([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(o,2));function l(h){let u=s.length/3,m=h.extractPoints(e),d=m.shape,x=m.holes;Eo.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=x.length;g<p;g++){let A=x[g];Eo.isClockWise(A)===!0&&(x[g]=A.reverse())}let _=Eo.triangulateShape(d,x);for(let g=0,p=x.length;g<p;g++){let A=x[g];d=d.concat(A)}for(let g=0,p=d.length;g<p;g++){let A=d[g];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let g=0,p=_.length;g<p;g++){let A=_[g],M=A[0]+u,b=A[1]+u,F=A[2]+u;i.push(M,b,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function M_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ts=class n extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new Q,m=new Q,d=[],x=[],_=[],g=[];for(let p=0;p<=i;p++){let A=[],M=p/i,b=0;p===0&&o===0?b=.5/e:p===i&&c===Math.PI&&(b=-.5/e);for(let F=0;F<=e;F++){let R=F/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(u.x,u.y,u.z),m.copy(u).normalize(),_.push(m.x,m.y,m.z),g.push(R+b,1-M),A.push(l++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){let M=h[p][A+1],b=h[p][A],F=h[p+1][A],R=h[p+1][A+1];(p!==0||o>0)&&d.push(M,b,R),(p!==i-1||c<Math.PI)&&d.push(b,F,R)}this.setIndex(d),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fc=class n extends Ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new Q,u=new Q,m=new Q;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let _=x/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,g=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,A=(s+1)*d+x;o.push(_,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vi=class extends Ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rh=class extends Ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends Ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function b_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends Cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Of:r=t,a=2*e-i;break;case Bf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Of:o=t,c=2*i-e;break;case Bf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),_=x*x,g=_*x,p=-m*g+2*m*_-m*x,A=(1+m)*g+(-1.5-2*m)*_+(-.5+m)*x+1,M=(-1-d)*g+(1.5+d)*_+.5*x,b=d*g-d*_;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+A*o[l+F]+M*o[c+F]+b*o[u+F];return r}},ch=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[c+m]*h;return r}},lh=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bl(e,this.TimeBufferType),this.values=Bl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bl(t.times,Array),values:Bl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ha:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&b_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,m=u-i,d=u+i;for(let x=0;x!==i;++x){let _=e[u+x];if(_!==e[m+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,m=o*i;for(let d=0;d!==i;++d)e[m+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Wl;var $s=class extends yi{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Ha;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};hh.prototype.ValueTypeName="color";var uh=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};uh.prototype.ValueTypeName="number";var fh=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ys.slerpFlat(r,0,o,l-a,o,l,c);return r}},dc=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends yi{constructor(t,e,i){super(t,e,i)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Ha;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};dh.prototype.ValueTypeName="vector";var Xf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ph=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},J0=new ph,Uo=class{constructor(t){this.manager=t!==void 0?t:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var mh=class extends Uo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Xf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Co("img");function c(){h(),Xf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var vs=class extends Uo{constructor(t){super(t)}load(t,e,i,s){let r=new kn,o=new mh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Rr=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},pc=class extends Rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uf=new Je,Km=new Q,jm=new Q,gh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Km.setFromMatrixPosition(t.matrixWorld),e.position.copy(Km),jm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jm),e.updateMatrixWorld(),Uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qm=new Je,Fa=new Q,Nf=new Q,qf=class extends gh{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Fa),Nf.copy(i.position),Nf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Nf),i.updateMatrixWorld(),s.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Qm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qm)}},mc=class extends Rr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gc=class extends $a{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yf=class extends gh{constructor(){super(new gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},xc=class extends Rr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xh=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gd="\\[\\]\\.:\\/",S_=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",w_="[^"+gd.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",xd),T_=/(WCOD+)?/.source.replace("WCOD",w_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),C_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),R_=new RegExp("^"+E_+T_+A_+C_+"$"),P_=["material","materials","bones","map"],Zf=class{constructor(t,e,i){let s=i||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},nn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S_,"")}static parseTrackName(t){let e=R_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);P_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Zf;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bS=new Float32Array(1);function _d(n,t,e,i){let s=I_(i);switch(e){case sd:return n*t;case Lh:return n*t/s.components*s.byteLength;case Dh:return n*t/s.components*s.byteLength;case od:return n*t*2/s.components*s.byteLength;case Uh:return n*t*2/s.components*s.byteLength;case rd:return n*t*3/s.components*s.byteLength;case Ii:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case vc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oh:case kh:return Math.max(n,16)*Math.max(t,8)/4;case Fh:case Bh:return Math.max(n,8)*Math.max(t,8)/2;case Gh:case Vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wc:case su:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ad:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*8;case au:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I_(n){switch(n){case Hi:case ed:return{byteLength:1,components:1};case Fo:case nd:case Oo:return{byteLength:2,components:1};case Ih:case zh:return{byteLength:2,components:4};case tr:case Ph:case Wi:return{byteLength:4,components:1};case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_h);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function y1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function z_(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let m=0;for(let d=1;d<u.length;d++){let x=u[m],_=u[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,u[m]=_)}u.length=m+1;for(let d=0,x=u.length;d<x;d++){let _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var L_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D_=`#ifdef USE_ALPHAHASH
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
#endif`,U_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B_=`#ifdef USE_AOMAP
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
#endif`,k_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G_=`#ifdef USE_BATCHING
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
#endif`,V_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q_=`#ifdef USE_IRIDESCENCE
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
#endif`,Y_=`#ifdef USE_BUMPMAP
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
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n2=`#define PI 3.141592653589793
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
} // validated`,i2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s2=`vec3 transformedNormal = objectNormal;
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
#endif`,r2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l2="gl_FragColor = linearToOutputTexel( gl_FragColor );",h2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v2=`#ifdef USE_GRADIENTMAP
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
}`,M2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w2=`uniform bool receiveShadow;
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
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,T2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P2=`PhysicalMaterial material;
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
#endif`,I2=`struct PhysicalMaterial {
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
}`,z2=`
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
#endif`,L2=`#if defined( RE_IndirectDiffuse )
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
#endif`,D2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V2=`#if defined( USE_POINTS_UV )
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
#endif`,H2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`#ifdef USE_MORPHTARGETS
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
#endif`,J2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ey=`#ifdef USE_NORMALMAP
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
#endif`,ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,by=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,By=`#if DEPTH_PACKING == 3200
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
}`,ky=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`uniform float scale;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:L_,alphahash_pars_fragment:D_,alphamap_fragment:U_,alphamap_pars_fragment:N_,alphatest_fragment:F_,alphatest_pars_fragment:O_,aomap_fragment:B_,aomap_pars_fragment:k_,batching_pars_vertex:G_,batching_vertex:V_,begin_vertex:H_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:q_,bumpmap_pars_fragment:Y_,clipping_planes_fragment:Z_,clipping_planes_pars_fragment:J_,clipping_planes_pars_vertex:$_,clipping_planes_vertex:K_,color_fragment:j_,color_pars_fragment:Q_,color_pars_vertex:t2,color_vertex:e2,common:n2,cube_uv_reflection_fragment:i2,defaultnormal_vertex:s2,displacementmap_pars_vertex:r2,displacementmap_vertex:o2,emissivemap_fragment:a2,emissivemap_pars_fragment:c2,colorspace_fragment:l2,colorspace_pars_fragment:h2,envmap_fragment:u2,envmap_common_pars_fragment:f2,envmap_pars_fragment:d2,envmap_pars_vertex:p2,envmap_physical_pars_fragment:E2,envmap_vertex:m2,fog_vertex:g2,fog_pars_vertex:x2,fog_fragment:_2,fog_pars_fragment:y2,gradientmap_pars_fragment:v2,lightmap_pars_fragment:M2,lights_lambert_fragment:b2,lights_lambert_pars_fragment:S2,lights_pars_begin:w2,lights_toon_fragment:T2,lights_toon_pars_fragment:A2,lights_phong_fragment:C2,lights_phong_pars_fragment:R2,lights_physical_fragment:P2,lights_physical_pars_fragment:I2,lights_fragment_begin:z2,lights_fragment_maps:L2,lights_fragment_end:D2,logdepthbuf_fragment:U2,logdepthbuf_pars_fragment:N2,logdepthbuf_pars_vertex:F2,logdepthbuf_vertex:O2,map_fragment:B2,map_pars_fragment:k2,map_particle_fragment:G2,map_particle_pars_fragment:V2,metalnessmap_fragment:H2,metalnessmap_pars_fragment:W2,morphinstance_vertex:X2,morphcolor_vertex:q2,morphnormal_vertex:Y2,morphtarget_pars_vertex:Z2,morphtarget_vertex:J2,normal_fragment_begin:$2,normal_fragment_maps:K2,normal_pars_fragment:j2,normal_pars_vertex:Q2,normal_vertex:ty,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:iy,clearcoat_pars_fragment:sy,iridescence_pars_fragment:ry,opaque_fragment:oy,packing:ay,premultiplied_alpha_fragment:cy,project_vertex:ly,dithering_fragment:hy,dithering_pars_fragment:uy,roughnessmap_fragment:fy,roughnessmap_pars_fragment:dy,shadowmap_pars_fragment:py,shadowmap_pars_vertex:my,shadowmap_vertex:gy,shadowmask_pars_fragment:xy,skinbase_vertex:_y,skinning_pars_vertex:yy,skinning_vertex:vy,skinnormal_vertex:My,specularmap_fragment:by,specularmap_pars_fragment:Sy,tonemapping_fragment:wy,tonemapping_pars_fragment:Ey,transmission_fragment:Ty,transmission_pars_fragment:Ay,uv_pars_fragment:Cy,uv_pars_vertex:Ry,uv_vertex:Py,worldpos_vertex:Iy,background_vert:zy,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:Uy,cube_vert:Ny,cube_frag:Fy,depth_vert:Oy,depth_frag:By,distanceRGBA_vert:ky,distanceRGBA_frag:Gy,equirect_vert:Vy,equirect_frag:Hy,linedashed_vert:Wy,linedashed_frag:Xy,meshbasic_vert:qy,meshbasic_frag:Yy,meshlambert_vert:Zy,meshlambert_frag:Jy,meshmatcap_vert:$y,meshmatcap_frag:Ky,meshnormal_vert:jy,meshnormal_frag:Qy,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:cv,shadow_frag:lv,sprite_vert:hv,sprite_frag:uv},Xt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},is={basic:{uniforms:Gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Gn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Gn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Gn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Gn([Xt.points,Xt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Gn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Gn([Xt.common,Xt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Gn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Gn([Xt.sprite,Xt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Gn([Xt.common,Xt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Gn([Xt.lights,Xt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};is.physical={uniforms:Gn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var lu={r:0,b:0,g:0},Dr=new ki,fv=new Je;function dv(n,t,e,i,s,r,o){let a=new kt(0),c=r===!0?0:1,l,h,u=null,m=0,d=null;function x(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function _(M){let b=!1,F=x(M);F===null?p(a,c):F&&F.isColor&&(p(F,1),b=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,b){let F=x(b);F&&(F.isCubeTexture||F.mapping===_c)?(h===void 0&&(h=new Re(new Zs(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Lr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Dr.copy(b.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(Dr)),h.material.toneMapped=Fe.getTransfer(F.colorSpace)!==Xe,(u!==F||m!==F.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=F,m=F.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(l===void 0&&(l=new Re(new Yn(2,2),new Gi({name:"BackgroundMaterial",uniforms:Lr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=F,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(F.colorSpace)!==Xe,F.matrixAutoUpdate===!0&&F.updateMatrix(),l.material.uniforms.uvTransform.value.copy(F.matrix),(u!==F||m!==F.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=F,m=F.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(lu,pd(n)),i.buffers.color.setClear(lu.r,lu.g,lu.b,b,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g,dispose:A}}function pv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(E,B,W,k,Z){let q=!1,J=u(k,W,B);r!==J&&(r=J,l(r.object)),q=d(E,k,W,Z),q&&x(E,k,W,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,b(E,B,W,k),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,B,W){let k=W.wireframe===!0,Z=i[E.id];Z===void 0&&(Z={},i[E.id]=Z);let q=Z[B.id];q===void 0&&(q={},Z[B.id]=q);let J=q[k];return J===void 0&&(J=m(c()),q[k]=J),J}function m(E){let B=[],W=[],k=[];for(let Z=0;Z<e;Z++)B[Z]=0,W[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:k,object:E,attributes:{},index:null}}function d(E,B,W,k){let Z=r.attributes,q=B.attributes,J=0,ot=W.getAttributes();for(let j in ot)if(ot[j].location>=0){let lt=Z[j],Et=q[j];if(Et===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(Et=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(Et=E.instanceColor)),lt===void 0||lt.attribute!==Et||Et&&lt.data!==Et.data)return!0;J++}return r.attributesNum!==J||r.index!==k}function x(E,B,W,k){let Z={},q=B.attributes,J=0,ot=W.getAttributes();for(let j in ot)if(ot[j].location>=0){let lt=q[j];lt===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor));let Et={};Et.attribute=lt,lt&&lt.data&&(Et.data=lt.data),Z[j]=Et,J++}r.attributes=Z,r.attributesNum=J,r.index=k}function _(){let E=r.newAttributes;for(let B=0,W=E.length;B<W;B++)E[B]=0}function g(E){p(E,0)}function p(E,B){let W=r.newAttributes,k=r.enabledAttributes,Z=r.attributeDivisors;W[E]=1,k[E]===0&&(n.enableVertexAttribArray(E),k[E]=1),Z[E]!==B&&(n.vertexAttribDivisor(E,B),Z[E]=B)}function A(){let E=r.newAttributes,B=r.enabledAttributes;for(let W=0,k=B.length;W<k;W++)B[W]!==E[W]&&(n.disableVertexAttribArray(W),B[W]=0)}function M(E,B,W,k,Z,q,J){J===!0?n.vertexAttribIPointer(E,B,W,Z,q):n.vertexAttribPointer(E,B,W,k,Z,q)}function b(E,B,W,k){_();let Z=k.attributes,q=W.getAttributes(),J=B.defaultAttributeValues;for(let ot in q){let j=q[ot];if(j.location>=0){let ht=Z[ot];if(ht===void 0&&(ot==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),ot==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor)),ht!==void 0){let lt=ht.normalized,Et=ht.itemSize,Rt=t.get(ht);if(Rt===void 0)continue;let Dt=Rt.buffer,ft=Rt.type,Mt=Rt.bytesPerElement,Ft=ft===n.INT||ft===n.UNSIGNED_INT||ht.gpuType===Ph;if(ht.isInterleavedBufferAttribute){let at=ht.data,Ht=at.stride,Yt=ht.offset;if(at.isInstancedInterleavedBuffer){for(let Zt=0;Zt<j.locationSize;Zt++)p(j.location+Zt,at.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Zt=0;Zt<j.locationSize;Zt++)g(j.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Zt=0;Zt<j.locationSize;Zt++)M(j.location+Zt,Et/j.locationSize,ft,lt,Ht*Mt,(Yt+Et/j.locationSize*Zt)*Mt,Ft)}else{if(ht.isInstancedBufferAttribute){for(let at=0;at<j.locationSize;at++)p(j.location+at,ht.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let at=0;at<j.locationSize;at++)g(j.location+at);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let at=0;at<j.locationSize;at++)M(j.location+at,Et/j.locationSize,ft,lt,Et*Mt,Et/j.locationSize*at*Mt,Ft)}}else if(J!==void 0){let lt=J[ot];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(j.location,lt);break;case 3:n.vertexAttrib3fv(j.location,lt);break;case 4:n.vertexAttrib4fv(j.location,lt);break;default:n.vertexAttrib1fv(j.location,lt)}}}}A()}function F(){z();for(let E in i){let B=i[E];for(let W in B){let k=B[W];for(let Z in k)h(k[Z].object),delete k[Z];delete B[W]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;let B=i[E.id];for(let W in B){let k=B[W];for(let Z in k)h(k[Z].object),delete k[Z];delete B[W]}delete i[E.id]}function L(E){for(let B in i){let W=i[B];if(W[E.id]===void 0)continue;let k=W[E.id];for(let Z in k)h(k[Z].object),delete k[Z];delete W[E.id]}}function z(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:g,disableUnusedAttributes:A}}function mv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function c(l,h,u,m){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],m[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,m,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*m[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Ii&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let z=L===Oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Hi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Wi&&!z)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:F,maxSamples:R}}function xv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new $i,a=new we,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||i!==0||s;return s=m,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,d){let x=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let A=r?0:i,M=A*4,b=p.clippingState||null;c.value=b,b=h(x,m,M,d);for(let F=0;F!==M;++F)b[F]=e[F];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,m,d,x){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,x!==!0||g===null){let p=d+_*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,b=d;M!==_;++M,b+=4)o.copy(u[M]).applyMatrix4(A,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function _v(n){let t=new WeakMap;function e(o,a){return a===Qs?o.mapping=Pr:a===Ch&&(o.mapping=Ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qs||a===Ch)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $l(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vo=4,$0=[.125,.215,.35,.446,.526,.582],Fr=20,yd=new gc,K0=new kt,vd=null,Md=0,bd=0,Sd=!1,Nr=(1+Math.sqrt(5))/2,Go=1/Nr,j0=[new Q(-Nr,Go,0),new Q(Nr,Go,0),new Q(-Go,0,Nr),new Q(Go,0,Nr),new Q(0,Nr,-Go),new Q(0,Nr,Go),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],yv=new Q,fu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=yv}=r;vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vd,Md,bd),this._renderer.xr.enabled=Sd,t.scissorTest=!1,hu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Oo,format:Ii,colorSpace:Sr,depthBuffer:!1},s=Q0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Q0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=Mv(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,yd)}_sceneToCubeUV(t,e,i,s,r){let c=new Pn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,d=u.toneMapping;u.getClearColor(K0),u.toneMapping=bs,u.autoClear=!1;let x=new oi({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),_=new Re(new Zs,x),g=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,g=!0):(x.color.copy(K0),g=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):M===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let b=this._cubeSize;hu(s,M*b,A>2?b:0,b,b),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=m,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Pr||t.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=e1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=t1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;hu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,yd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=j0[(s-r-1)%j0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[s],l),m=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fr-1),_=r/x,g=isFinite(r)?1+Math.floor(h*_):Fr;g>Fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fr}`);let p=[],A=0;for(let L=0;L<Fr;++L){let z=L/_,T=Math.exp(-z*z/2);p.push(T),L===0?A+=T:L<g&&(A+=2*T)}for(let L=0;L<p.length;L++)p[L]=p[L]/A;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:M}=this;m.dTheta.value=x,m.mipInt.value=M-i;let b=this._sizeLods[s],F=3*b*(s>M-Vo?s-M+Vo:0),R=4*(this._cubeSize-b);hu(e,F,R,3*b,2*b),c.setRenderTarget(e),c.render(u,yd)}};function vv(n){let t=[],e=[],i=[],s=n,r=n-Vo+1+$0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Vo?c=$0[o-n+Vo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,m=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,_=3,g=2,p=1,A=new Float32Array(_*x*d),M=new Float32Array(g*x*d),b=new Float32Array(p*x*d);for(let R=0;R<d;R++){let L=R%3*2/3-1,z=R>2?0:-1,T=[L,z,0,L+2/3,z,0,L+2/3,z+1,0,L,z,0,L+2/3,z+1,0,L,z+1,0];A.set(T,_*x*R),M.set(m,g*x*R);let E=[R,R,R,R,R,R];b.set(E,p*x*R)}let F=new Ve;F.setAttribute("position",new ii(A,_)),F.setAttribute("uv",new ii(M,g)),F.setAttribute("faceIndex",new ii(b,p)),t.push(F),s>Vo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Q0(n,t,e){let i=new ji(n,t,e);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hu(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mv(n,t,e){let i=new Float32Array(Fr),s=new Q(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function t1(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function e1(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Ld(){return`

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
	`}function bv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qs||c===Ch,h=c===Pr||c===Ir;if(l||h){let u=t.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new fu(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new fu(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Sv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(n,t,e,i){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(t.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(u){let m=u.attributes;for(let d in m)t.update(m[d],n.ARRAY_BUFFER)}function l(u){let m=[],d=u.index,x=u.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let M=0,b=A.length;M<b;M+=3){let F=A[M+0],R=A[M+1],L=A[M+2];m.push(F,R,R,L,L,F)}}else if(x!==void 0){let A=x.array;_=x.version;for(let M=0,b=A.length/3-1;M<b;M+=3){let F=M+0,R=M+1,L=M+2;m.push(F,R,R,L,L,F)}}else return;let g=new(dd(m)?Ja:Za)(m,1);g.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let m=r.get(u);if(m){let d=u.index;d!==null&&m.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ev(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){n.drawElements(i,d,r,m*o),e.update(d,i,1)}function l(m,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,m*o,x),e.update(d,i,x))}function h(m,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,x);let g=0;for(let p=0;p<x;p++)g+=d[p];e.update(g,i,1)}function u(m,d,x,_){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)l(m[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,_,0,x);let p=0;for(let A=0;A<x;A++)p+=d[A]*_[A];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Av(n,t,e){let i=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let T=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",T)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,F=1;b>t.maxTextureSize&&(F=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*F*4*u),L=new qa(R,b,F,u);L.type=Wi,L.needsUpdate=!0;let z=M*4;for(let E=0;E<u;E++){let B=g[E],W=p[E],k=A[E],Z=b*F*4*E;for(let q=0;q<B.count;q++){let J=q*z;d===!0&&(s.fromBufferAttribute(B,q),R[Z+J+0]=s.x,R[Z+J+1]=s.y,R[Z+J+2]=s.z,R[Z+J+3]=0),x===!0&&(s.fromBufferAttribute(W,q),R[Z+J+4]=s.x,R[Z+J+5]=s.y,R[Z+J+6]=s.z,R[Z+J+7]=0),_===!0&&(s.fromBufferAttribute(k,q),R[Z+J+8]=s.x,R[Z+J+9]=s.y,R[Z+J+10]=s.z,R[Z+J+11]=k.itemSize===4?s.w:1)}}m={count:u,texture:L,size:new Kt(b,F)},i.set(a,m),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Cv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var v1=new kn,n1=new ec(1,1),M1=new qa,b1=new Yl,S1=new Ka,i1=[],s1=[],r1=new Float32Array(16),o1=new Float32Array(9),a1=new Float32Array(4);function Wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=i1[s];if(r===void 0&&(r=new Float32Array(s),i1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pu(n,t){let e=s1[t];e===void 0&&(e=new Int32Array(t),s1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;a1.set(i),n.uniformMatrix2fv(this.addr,!1,a1),Sn(e,i)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;o1.set(i),n.uniformMatrix3fv(this.addr,!1,o1),Sn(e,i)}}function Uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;r1.set(i),n.uniformMatrix4fv(this.addr,!1,r1),Sn(e,i)}}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(n1.compareFunction=ld,r=n1):r=v1,e.setTexture2D(t||r,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||b1,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||S1,s)}function Yv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||M1,s)}function Zv(n){switch(n){case 5126:return Rv;case 35664:return Pv;case 35665:return Iv;case 35666:return zv;case 35674:return Lv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Gv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Jv(n,t){n.uniform1fv(this.addr,t)}function $v(n,t){let e=Wo(t,this.size,2);n.uniform2fv(this.addr,e)}function Kv(n,t){let e=Wo(t,this.size,3);n.uniform3fv(this.addr,e)}function jv(n,t){let e=Wo(t,this.size,4);n.uniform4fv(this.addr,e)}function Qv(n,t){let e=Wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tM(n,t){let e=Wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function eM(n,t){let e=Wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nM(n,t){n.uniform1iv(this.addr,t)}function iM(n,t){n.uniform2iv(this.addr,t)}function sM(n,t){n.uniform3iv(this.addr,t)}function rM(n,t){n.uniform4iv(this.addr,t)}function oM(n,t){n.uniform1uiv(this.addr,t)}function aM(n,t){n.uniform2uiv(this.addr,t)}function cM(n,t){n.uniform3uiv(this.addr,t)}function lM(n,t){n.uniform4uiv(this.addr,t)}function hM(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||v1,r[o])}function uM(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||b1,r[o])}function fM(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||S1,r[o])}function dM(n,t,e){let i=this.cache,s=t.length,r=pu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||M1,r[o])}function pM(n){switch(n){case 5126:return Jv;case 35664:return $v;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return oM;case 36294:return aM;case 36295:return cM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}var Ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zv(e.type)}},Td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pM(e.type)}},Ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},wd=/(\w+)(\])?(\[|\.)?/g;function c1(n,t){n.seq.push(t),n.map[t.id]=t}function mM(n,t,e){let i=n.name,s=i.length;for(wd.lastIndex=0;;){let r=wd.exec(i),o=wd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){c1(e,l===void 0?new Ed(a,n,t):new Td(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ad(a),c1(e,u)),e=u}}}var Ho=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function l1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gM=37297,xM=0;function _M(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var h1=new we;function yM(n){Fe._getMatrix(h1,Fe.workingColorSpace,n);let t=`mat3( ${h1.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case Wa:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function u1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_M(n.getShaderSource(t),o)}else return s}function vM(n,t){let e=yM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function MM(n,t){let e;switch(t){case b0:e="Linear";break;case S0:e="Reinhard";break;case w0:e="Cineon";break;case Ah:e="ACESFilmic";break;case T0:e="AgX";break;case A0:e="Neutral";break;case E0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uu=new Q;function bM(){Fe.getLuminanceCoefficients(uu);let n=uu.x.toFixed(4),t=uu.y.toFixed(4),e=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ec).join(`
`)}function wM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function EM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ec(n){return n!==""}function f1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function d1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(n){return n.replace(TM,CM)}var AM=new Map;function CM(n,t){let e=Te[t];if(e===void 0){let i=AM.get(t);if(i!==void 0)e=Te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cd(e)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p1(n){return n.replace(RM,PM)}function PM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function m1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function IM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$f?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function zM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pr:case Ir:t="ENVMAP_TYPE_CUBE";break;case _c:t="ENVMAP_TYPE_CUBE_UV";break}return t}function LM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ir:t="ENVMAP_MODE_REFRACTION";break}return t}function DM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qf:t="ENVMAP_BLENDING_MULTIPLY";break;case v0:t="ENVMAP_BLENDING_MIX";break;case M0:t="ENVMAP_BLENDING_ADD";break}return t}function UM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function NM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=IM(e),l=zM(e),h=LM(e),u=DM(e),m=UM(e),d=SM(e),x=wM(r),_=s.createProgram(),g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ec).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ec).join(`
`),p.length>0&&(p+=`
`)):(g=[m1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ec).join(`
`),p=[m1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?Te.tonemapping_pars_fragment:"",e.toneMapping!==bs?MM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,vM("linearToOutputTexel",e.outputColorSpace),bM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ec).join(`
`)),o=Cd(o),o=f1(o,e),o=d1(o,e),a=Cd(a),a=f1(a,e),a=d1(a,e),o=p1(o),a=p1(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=A+g+o,b=A+p+a,F=l1(s,s.VERTEX_SHADER,M),R=l1(s,s.FRAGMENT_SHADER,b);s.attachShader(_,F),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(B){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(F).trim(),Z=s.getShaderInfoLog(R).trim(),q=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,F,R);else{let ot=u1(s,F,"vertex"),j=u1(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+ot+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||Z==="")&&(J=!1);J&&(B.diagnostics={runnable:q,programLog:W,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(F),s.deleteShader(R),z=new Ho(s,_),T=EM(s,_)}let z;this.getUniforms=function(){return z===void 0&&L(this),z};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,gM)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=R,this}var FM=0,Rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pd(t),e.set(t,i)),i}},Pd=class{constructor(t){this.id=FM++,this.code=t,this.usedTimes=0}};function OM(n,t,e,i,s,r,o){let a=new Ya,c=new Rd,l=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,E,B,W,k){let Z=W.fog,q=k.geometry,J=T.isMeshStandardMaterial?W.environment:null,ot=(T.isMeshStandardMaterial?e:t).get(T.envMap||J),j=ot&&ot.mapping===_c?ot.image.height:null,ht=x[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=lt!==void 0?lt.length:0,Rt=0;q.morphAttributes.position!==void 0&&(Rt=1),q.morphAttributes.normal!==void 0&&(Rt=2),q.morphAttributes.color!==void 0&&(Rt=3);let Dt,ft,Mt,Ft;if(ht){let Me=is[ht];Dt=Me.vertexShader,ft=Me.fragmentShader}else Dt=T.vertexShader,ft=T.fragmentShader,c.update(T),Mt=c.getVertexShaderID(T),Ft=c.getFragmentShaderID(T);let at=n.getRenderTarget(),Ht=n.state.buffers.depth.getReversed(),Yt=k.isInstancedMesh===!0,Zt=k.isBatchedMesh===!0,re=!!T.map,be=!!T.matcap,ve=!!ot,$=!!T.aoMap,$e=!!T.lightMap,_e=!!T.bumpMap,Wt=!!T.normalMap,jt=!!T.displacementMap,le=!!T.emissiveMap,ee=!!T.metalnessMap,fe=!!T.roughnessMap,He=T.anisotropy>0,H=T.clearcoat>0,P=T.dispersion>0,rt=T.iridescence>0,gt=T.sheen>0,Pt=T.transmission>0,_t=He&&!!T.anisotropyMap,qt=H&&!!T.clearcoatMap,zt=H&&!!T.clearcoatNormalMap,Ot=H&&!!T.clearcoatRoughnessMap,ie=rt&&!!T.iridescenceMap,Ct=rt&&!!T.iridescenceThicknessMap,Jt=gt&&!!T.sheenColorMap,de=gt&&!!T.sheenRoughnessMap,ae=!!T.specularMap,Gt=!!T.specularColorMap,ue=!!T.specularIntensityMap,tt=Pt&&!!T.transmissionMap,Bt=Pt&&!!T.thicknessMap,yt=!!T.gradientMap,Y=!!T.alphaMap,Tt=T.alphaTest>0,St=!!T.alphaHash,Lt=!!T.extensions,xe=bs;T.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(xe=n.toneMapping);let Ie={shaderID:ht,shaderType:T.type,shaderName:T.name,vertexShader:Dt,fragmentShader:ft,defines:T.defines,customVertexShaderID:Mt,customFragmentShaderID:Ft,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Zt,batchingColor:Zt&&k._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&k.instanceColor!==null,instancingMorph:Yt&&k.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Sr,alphaToCoverage:!!T.alphaToCoverage,map:re,matcap:be,envMap:ve,envMapMode:ve&&ot.mapping,envMapCubeUVHeight:j,aoMap:$,lightMap:$e,bumpMap:_e,normalMap:Wt,displacementMap:m&&jt,emissiveMap:le,normalMapObjectSpace:Wt&&T.normalMapType===I0,normalMapTangentSpace:Wt&&T.normalMapType===cd,metalnessMap:ee,roughnessMap:fe,anisotropy:He,anisotropyMap:_t,clearcoat:H,clearcoatMap:qt,clearcoatNormalMap:zt,clearcoatRoughnessMap:Ot,dispersion:P,iridescence:rt,iridescenceMap:ie,iridescenceThicknessMap:Ct,sheen:gt,sheenColorMap:Jt,sheenRoughnessMap:de,specularMap:ae,specularColorMap:Gt,specularIntensityMap:ue,transmission:Pt,transmissionMap:tt,thicknessMap:Bt,gradientMap:yt,opaque:T.transparent===!1&&T.blending===Mr&&T.alphaToCoverage===!1,alphaMap:Y,alphaTest:Tt,alphaHash:St,combine:T.combine,mapUv:re&&_(T.map.channel),aoMapUv:$&&_(T.aoMap.channel),lightMapUv:$e&&_(T.lightMap.channel),bumpMapUv:_e&&_(T.bumpMap.channel),normalMapUv:Wt&&_(T.normalMap.channel),displacementMapUv:jt&&_(T.displacementMap.channel),emissiveMapUv:le&&_(T.emissiveMap.channel),metalnessMapUv:ee&&_(T.metalnessMap.channel),roughnessMapUv:fe&&_(T.roughnessMap.channel),anisotropyMapUv:_t&&_(T.anisotropyMap.channel),clearcoatMapUv:qt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:zt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:de&&_(T.sheenRoughnessMap.channel),specularMapUv:ae&&_(T.specularMap.channel),specularColorMapUv:Gt&&_(T.specularColorMap.channel),specularIntensityMapUv:ue&&_(T.specularIntensityMap.channel),transmissionMapUv:tt&&_(T.transmissionMap.channel),thicknessMapUv:Bt&&_(T.thicknessMap.channel),alphaMapUv:Y&&_(T.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Wt||He),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(re||Y),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ht,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Rt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:re&&T.map.isVideoTexture===!0&&Fe.getTransfer(T.map.colorSpace)===Xe,decodeVideoTextureEmissive:le&&T.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(T.emissiveMap.colorSpace)===Xe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===tn,flipSided:T.side===Zn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Lt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&T.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function p(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let B in T.defines)E.push(B),E.push(T.defines[B]);return T.isRawShaderMaterial===!1&&(A(E,T),M(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function A(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function b(T){let E=x[T.type],B;if(E){let W=is[E];B=W0.clone(W.uniforms)}else B=T.uniforms;return B}function F(T,E){let B;for(let W=0,k=h.length;W<k;W++){let Z=h[W];if(Z.cacheKey===E){B=Z,++B.usedTimes;break}}return B===void 0&&(B=new NM(n,E,T,r),h.push(B)),B}function R(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function L(T){c.remove(T)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:F,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:z}}function BM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function kM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function g1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function x1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,m,d,x,_,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:m,material:d,groupOrder:x,renderOrder:u.renderOrder,z:_,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=m,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,m,d,x,_,g){let p=o(u,m,d,x,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,m,d,x,_,g){let p=o(u,m,d,x,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,m){e.length>1&&e.sort(u||kM),i.length>1&&i.sort(m||g1),s.length>1&&s.sort(m||g1)}function h(){for(let u=t,m=n.length;u<m;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function GM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new x1,n.set(i,[o])):s>=r.length?(o=new x1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function VM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new kt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function HM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var WM=0;function XM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qM(n){let t=new VM,e=HM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);let s=new Q,r=new Je,o=new Je;function a(l){let h=0,u=0,m=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,x=0,_=0,g=0,p=0,A=0,M=0,b=0,F=0,R=0,L=0;l.sort(XM);for(let T=0,E=l.length;T<E;T++){let B=l[T],W=B.color,k=B.intensity,Z=B.distance,q=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=W.r*k,u+=W.g*k,m+=W.b*k;else if(B.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(B.sh.coefficients[J],k);L++}else if(B.isDirectionalLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ot=B.shadow,j=e.get(B);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=B.shadow.matrix,A++}i.directional[d]=J,d++}else if(B.isSpotLight){let J=t.get(B);J.position.setFromMatrixPosition(B.matrixWorld),J.color.copy(W).multiplyScalar(k),J.distance=Z,J.coneCos=Math.cos(B.angle),J.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),J.decay=B.decay,i.spot[_]=J;let ot=B.shadow;if(B.map&&(i.spotLightMap[F]=B.map,F++,ot.updateMatrices(B),B.castShadow&&R++),i.spotLightMatrix[_]=ot.matrix,B.castShadow){let j=e.get(B);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=q,b++}_++}else if(B.isRectAreaLight){let J=t.get(B);J.color.copy(W).multiplyScalar(k),J.halfWidth.set(B.width*.5,0,0),J.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=J,g++}else if(B.isPointLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),J.distance=B.distance,J.decay=B.decay,B.castShadow){let ot=B.shadow,j=e.get(B);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=q,i.pointShadowMatrix[x]=B.shadow.matrix,M++}i.point[x]=J,x++}else if(B.isHemisphereLight){let J=t.get(B);J.skyColor.copy(B.color).multiplyScalar(k),J.groundColor.copy(B.groundColor).multiplyScalar(k),i.hemi[p]=J,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let z=i.hash;(z.directionalLength!==d||z.pointLength!==x||z.spotLength!==_||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==A||z.numPointShadows!==M||z.numSpotShadows!==b||z.numSpotMaps!==F||z.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+F-R,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,z.directionalLength=d,z.pointLength=x,z.spotLength=_,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=A,z.numPointShadows=M,z.numSpotShadows=b,z.numSpotMaps=F,z.numLightProbes=L,i.version=WM++)}function c(l,h){let u=0,m=0,d=0,x=0,_=0,g=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let M=l[p];if(M.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(M.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let b=i.hemi[_];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function _1(n){let t=new qM(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function YM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _1(n),t.set(s,[a])):r>=o.length?(a=new _1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`;function $M(n,t,e){let i=new Io,s=new Kt,r=new Kt,o=new ke,a=new rh({depthPacking:P0}),c=new oh,l={},h=e.maxTextureSize,u={[xs]:Zn,[Zn]:xs,[tn]:tn},m=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:ZM,fragmentShader:JM}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ve;x.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Re(x,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let p=this.type;this.render=function(R,L,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),E=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Ms),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=p!==es&&this.type===es,Z=p===es&&this.type!==es;for(let q=0,J=R.length;q<J;q++){let ot=R[q],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ht=j.getFrameExtents();if(s.multiply(ht),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,j.mapSize.y=r.y)),j.map===null||k===!0||Z===!0){let Et=this.type!==es?{minFilter:si,magFilter:si}:{};j.map!==null&&j.map.dispose(),j.map=new ji(s.x,s.y,Et),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let lt=j.getViewportCount();for(let Et=0;Et<lt;Et++){let Rt=j.getViewport(Et);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),W.viewport(o),j.updateMatrices(ot,Et),i=j.getFrustum(),b(L,z,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===es&&A(j,z),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,E,B)};function A(R,L){let z=t.update(_);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ji(s.x,s.y)),m.uniforms.shadow_pass.value=R.map.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,z,m,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,z,d,_,null)}function M(R,L,z,T){let E=null,B=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)E=B;else if(E=z.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let W=E.uuid,k=L.uuid,Z=l[W];Z===void 0&&(Z={},l[W]=Z);let q=Z[k];q===void 0&&(q=E.clone(),Z[k]=q,L.addEventListener("dispose",F)),E=q}if(E.visible=L.visible,E.wireframe=L.wireframe,T===es?E.side=L.shadowSide!==null?L.shadowSide:L.side:E.side=L.shadowSide!==null?L.shadowSide:u[L.side],E.alphaMap=L.alphaMap,E.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,E.map=L.map,E.clipShadows=L.clipShadows,E.clippingPlanes=L.clippingPlanes,E.clipIntersection=L.clipIntersection,E.displacementMap=L.displacementMap,E.displacementScale=L.displacementScale,E.displacementBias=L.displacementBias,E.wireframeLinewidth=L.wireframeLinewidth,E.linewidth=L.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let W=n.properties.get(E);W.light=z}return E}function b(R,L,z,T,E){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===es)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let k=t.update(R),Z=R.material;if(Array.isArray(Z)){let q=k.groups;for(let J=0,ot=q.length;J<ot;J++){let j=q[J],ht=Z[j.materialIndex];if(ht&&ht.visible){let lt=M(R,ht,T,E);R.onBeforeShadow(n,R,L,z,k,lt,j),n.renderBufferDirect(z,null,k,lt,R,j),R.onAfterShadow(n,R,L,z,k,lt,j)}}}else if(Z.visible){let q=M(R,Z,T,E);R.onBeforeShadow(n,R,L,z,k,q,null),n.renderBufferDirect(z,null,k,q,R,null),R.onAfterShadow(n,R,L,z,k,q,null)}}let W=R.children;for(let k=0,Z=W.length;k<Z;k++)b(W[k],L,z,T,E)}function F(R){R.target.removeEventListener("dispose",F);for(let z in l){let T=l[z],E=R.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var KM={[vh]:Mh,[bh]:Eh,[Sh]:Th,[br]:wh,[Mh]:vh,[Eh]:bh,[Th]:Sh,[wh]:br};function jM(n,t){function e(){let tt=!1,Bt=new ke,yt=null,Y=new ke(0,0,0,0);return{setMask:function(Tt){yt!==Tt&&!tt&&(n.colorMask(Tt,Tt,Tt,Tt),yt=Tt)},setLocked:function(Tt){tt=Tt},setClear:function(Tt,St,Lt,xe,Ie){Ie===!0&&(Tt*=xe,St*=xe,Lt*=xe),Bt.set(Tt,St,Lt,xe),Y.equals(Bt)===!1&&(n.clearColor(Tt,St,Lt,xe),Y.copy(Bt))},reset:function(){tt=!1,yt=null,Y.set(-1,0,0,0)}}}function i(){let tt=!1,Bt=!1,yt=null,Y=null,Tt=null;return{setReversed:function(St){if(Bt!==St){let Lt=t.get("EXT_clip_control");St?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Bt=St;let xe=Tt;Tt=null,this.setClear(xe)}},getReversed:function(){return Bt},setTest:function(St){St?at(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(St){yt!==St&&!tt&&(n.depthMask(St),yt=St)},setFunc:function(St){if(Bt&&(St=KM[St]),Y!==St){switch(St){case vh:n.depthFunc(n.NEVER);break;case Mh:n.depthFunc(n.ALWAYS);break;case bh:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case Sh:n.depthFunc(n.EQUAL);break;case wh:n.depthFunc(n.GEQUAL);break;case Eh:n.depthFunc(n.GREATER);break;case Th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=St}},setLocked:function(St){tt=St},setClear:function(St){Tt!==St&&(Bt&&(St=1-St),n.clearDepth(St),Tt=St)},reset:function(){tt=!1,yt=null,Y=null,Tt=null,Bt=!1}}}function s(){let tt=!1,Bt=null,yt=null,Y=null,Tt=null,St=null,Lt=null,xe=null,Ie=null;return{setTest:function(Me){tt||(Me?at(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Me){Bt!==Me&&!tt&&(n.stencilMask(Me),Bt=Me)},setFunc:function(Me,sn,Jn){(yt!==Me||Y!==sn||Tt!==Jn)&&(n.stencilFunc(Me,sn,Jn),yt=Me,Y=sn,Tt=Jn)},setOp:function(Me,sn,Jn){(St!==Me||Lt!==sn||xe!==Jn)&&(n.stencilOp(Me,sn,Jn),St=Me,Lt=sn,xe=Jn)},setLocked:function(Me){tt=Me},setClear:function(Me){Ie!==Me&&(n.clearStencil(Me),Ie=Me)},reset:function(){tt=!1,Bt=null,yt=null,Y=null,Tt=null,St=null,Lt=null,xe=null,Ie=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},m=new WeakMap,d=[],x=null,_=!1,g=null,p=null,A=null,M=null,b=null,F=null,R=null,L=new kt(0,0,0),z=0,T=!1,E=null,B=null,W=null,k=null,Z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ot=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=ot>=2);let ht=null,lt={},Et=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),Dt=new ke().fromArray(Et),ft=new ke().fromArray(Rt);function Mt(tt,Bt,yt,Y){let Tt=new Uint8Array(4),St=n.createTexture();n.bindTexture(tt,St),n.texParameteri(tt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(tt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<yt;Lt++)tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?n.texImage3D(Bt,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Bt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return St}let Ft={};Ft[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(br),_e(!1),Wt(Jf),at(n.CULL_FACE),$(Ms);function at(tt){h[tt]!==!0&&(n.enable(tt),h[tt]=!0)}function Ht(tt){h[tt]!==!1&&(n.disable(tt),h[tt]=!1)}function Yt(tt,Bt){return u[tt]!==Bt?(n.bindFramebuffer(tt,Bt),u[tt]=Bt,tt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Bt),tt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Zt(tt,Bt){let yt=d,Y=!1;if(tt){yt=m.get(Bt),yt===void 0&&(yt=[],m.set(Bt,yt));let Tt=tt.textures;if(yt.length!==Tt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Lt=Tt.length;St<Lt;St++)yt[St]=n.COLOR_ATTACHMENT0+St;yt.length=Tt.length,Y=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Y=!0);Y&&n.drawBuffers(yt)}function re(tt){return x!==tt?(n.useProgram(tt),x=tt,!0):!1}let be={[Xs]:n.FUNC_ADD,[i0]:n.FUNC_SUBTRACT,[s0]:n.FUNC_REVERSE_SUBTRACT};be[r0]=n.MIN,be[o0]=n.MAX;let ve={[a0]:n.ZERO,[c0]:n.ONE,[l0]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[m0]:n.SRC_ALPHA_SATURATE,[d0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[h0]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[p0]:n.ONE_MINUS_DST_COLOR,[f0]:n.ONE_MINUS_DST_ALPHA,[g0]:n.CONSTANT_COLOR,[x0]:n.ONE_MINUS_CONSTANT_COLOR,[_0]:n.CONSTANT_ALPHA,[y0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(tt,Bt,yt,Y,Tt,St,Lt,xe,Ie,Me){if(tt===Ms){_===!0&&(Ht(n.BLEND),_=!1);return}if(_===!1&&(at(n.BLEND),_=!0),tt!==n0){if(tt!==g||Me!==T){if((p!==Xs||b!==Xs)&&(n.blendEquation(n.FUNC_ADD),p=Xs,b=Xs),Me)switch(tt){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.ONE,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}A=null,M=null,F=null,R=null,L.set(0,0,0),z=0,g=tt,T=Me}return}Tt=Tt||Bt,St=St||yt,Lt=Lt||Y,(Bt!==p||Tt!==b)&&(n.blendEquationSeparate(be[Bt],be[Tt]),p=Bt,b=Tt),(yt!==A||Y!==M||St!==F||Lt!==R)&&(n.blendFuncSeparate(ve[yt],ve[Y],ve[St],ve[Lt]),A=yt,M=Y,F=St,R=Lt),(xe.equals(L)===!1||Ie!==z)&&(n.blendColor(xe.r,xe.g,xe.b,Ie),L.copy(xe),z=Ie),g=tt,T=!1}function $e(tt,Bt){tt.side===tn?Ht(n.CULL_FACE):at(n.CULL_FACE);let yt=tt.side===Zn;Bt&&(yt=!yt),_e(yt),tt.blending===Mr&&tt.transparent===!1?$(Ms):$(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let Y=tt.stencilWrite;a.setTest(Y),Y&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),le(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(tt){E!==tt&&(tt?n.frontFace(n.CW):n.frontFace(n.CCW),E=tt)}function Wt(tt){tt!==t0?(at(n.CULL_FACE),tt!==B&&(tt===Jf?n.cullFace(n.BACK):tt===e0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),B=tt}function jt(tt){tt!==W&&(J&&n.lineWidth(tt),W=tt)}function le(tt,Bt,yt){tt?(at(n.POLYGON_OFFSET_FILL),(k!==Bt||Z!==yt)&&(n.polygonOffset(Bt,yt),k=Bt,Z=yt)):Ht(n.POLYGON_OFFSET_FILL)}function ee(tt){tt?at(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function fe(tt){tt===void 0&&(tt=n.TEXTURE0+q-1),ht!==tt&&(n.activeTexture(tt),ht=tt)}function He(tt,Bt,yt){yt===void 0&&(ht===null?yt=n.TEXTURE0+q-1:yt=ht);let Y=lt[yt];Y===void 0&&(Y={type:void 0,texture:void 0},lt[yt]=Y),(Y.type!==tt||Y.texture!==Bt)&&(ht!==yt&&(n.activeTexture(yt),ht=yt),n.bindTexture(tt,Bt||Ft[tt]),Y.type=tt,Y.texture=Bt)}function H(){let tt=lt[ht];tt!==void 0&&tt.type!==void 0&&(n.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function gt(){try{n.texSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function zt(){try{n.texStorage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ot(){try{n.texStorage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ie(){try{n.texImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ct(){try{n.texImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Jt(tt){Dt.equals(tt)===!1&&(n.scissor(tt.x,tt.y,tt.z,tt.w),Dt.copy(tt))}function de(tt){ft.equals(tt)===!1&&(n.viewport(tt.x,tt.y,tt.z,tt.w),ft.copy(tt))}function ae(tt,Bt){let yt=l.get(Bt);yt===void 0&&(yt=new WeakMap,l.set(Bt,yt));let Y=yt.get(tt);Y===void 0&&(Y=n.getUniformBlockIndex(Bt,tt.name),yt.set(tt,Y))}function Gt(tt,Bt){let Y=l.get(Bt).get(tt);c.get(Bt)!==Y&&(n.uniformBlockBinding(Bt,Y,tt.__bindingPointIndex),c.set(Bt,Y))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,lt={},u={},m=new WeakMap,d=[],x=null,_=!1,g=null,p=null,A=null,M=null,b=null,F=null,R=null,L=new kt(0,0,0),z=0,T=!1,E=null,B=null,W=null,k=null,Z=null,Dt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ht,bindFramebuffer:Yt,drawBuffers:Zt,useProgram:re,setBlending:$,setMaterial:$e,setFlipSided:_e,setCullFace:Wt,setLineWidth:jt,setPolygonOffset:le,setScissorTest:ee,activeTexture:fe,bindTexture:He,unbindTexture:H,compressedTexImage2D:P,compressedTexImage3D:rt,texImage2D:ie,texImage3D:Ct,updateUBOMapping:ae,uniformBlockBinding:Gt,texStorage2D:zt,texStorage3D:Ot,texSubImage2D:gt,texSubImage3D:Pt,compressedTexSubImage2D:_t,compressedTexSubImage3D:qt,scissor:Jt,viewport:de,reset:ue}}function QM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,u,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(H,P){return d?new OffscreenCanvas(H,P):Co("canvas")}function _(H,P,rt){let gt=1,Pt=He(H);if((Pt.width>rt||Pt.height>rt)&&(gt=rt/Math.max(Pt.width,Pt.height)),gt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let _t=Math.floor(gt*Pt.width),qt=Math.floor(gt*Pt.height);u===void 0&&(u=x(_t,qt));let zt=P?x(_t,qt):u;return zt.width=_t,zt.height=qt,zt.getContext("2d").drawImage(H,0,0,_t,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+_t+"x"+qt+")."),zt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),H;return H}function g(H){return H.generateMipmaps}function p(H){n.generateMipmap(H)}function A(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(H,P,rt,gt,Pt=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let _t=P;if(P===n.RED&&(rt===n.FLOAT&&(_t=n.R32F),rt===n.HALF_FLOAT&&(_t=n.R16F),rt===n.UNSIGNED_BYTE&&(_t=n.R8)),P===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(_t=n.R8UI),rt===n.UNSIGNED_SHORT&&(_t=n.R16UI),rt===n.UNSIGNED_INT&&(_t=n.R32UI),rt===n.BYTE&&(_t=n.R8I),rt===n.SHORT&&(_t=n.R16I),rt===n.INT&&(_t=n.R32I)),P===n.RG&&(rt===n.FLOAT&&(_t=n.RG32F),rt===n.HALF_FLOAT&&(_t=n.RG16F),rt===n.UNSIGNED_BYTE&&(_t=n.RG8)),P===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(_t=n.RG8UI),rt===n.UNSIGNED_SHORT&&(_t=n.RG16UI),rt===n.UNSIGNED_INT&&(_t=n.RG32UI),rt===n.BYTE&&(_t=n.RG8I),rt===n.SHORT&&(_t=n.RG16I),rt===n.INT&&(_t=n.RG32I)),P===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),rt===n.UNSIGNED_INT&&(_t=n.RGB32UI),rt===n.BYTE&&(_t=n.RGB8I),rt===n.SHORT&&(_t=n.RGB16I),rt===n.INT&&(_t=n.RGB32I)),P===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),rt===n.UNSIGNED_INT&&(_t=n.RGBA32UI),rt===n.BYTE&&(_t=n.RGBA8I),rt===n.SHORT&&(_t=n.RGBA16I),rt===n.INT&&(_t=n.RGBA32I)),P===n.RGB&&rt===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),P===n.RGBA){let qt=Pt?Wa:Fe.getTransfer(gt);rt===n.FLOAT&&(_t=n.RGBA32F),rt===n.HALF_FLOAT&&(_t=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(_t=qt===Xe?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function b(H,P){let rt;return H?P===null||P===tr||P===Bo?rt=n.DEPTH24_STENCIL8:P===Wi?rt=n.DEPTH32F_STENCIL8:P===Fo&&(rt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===tr||P===Bo?rt=n.DEPTH_COMPONENT24:P===Wi?rt=n.DEPTH_COMPONENT32F:P===Fo&&(rt=n.DEPTH_COMPONENT16),rt}function F(H,P){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==si&&H.minFilter!==ri?Math.log2(Math.max(P.width,P.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?P.mipmaps.length:1}function R(H){let P=H.target;P.removeEventListener("dispose",R),z(P),P.isVideoTexture&&h.delete(P)}function L(H){let P=H.target;P.removeEventListener("dispose",L),E(P)}function z(H){let P=i.get(H);if(P.__webglInit===void 0)return;let rt=H.source,gt=m.get(rt);if(gt){let Pt=gt[P.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&T(H),Object.keys(gt).length===0&&m.delete(rt)}i.remove(H)}function T(H){let P=i.get(H);n.deleteTexture(P.__webglTexture);let rt=H.source,gt=m.get(rt);delete gt[P.__cacheKey],o.memory.textures--}function E(H){let P=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(P.__webglFramebuffer[gt]))for(let Pt=0;Pt<P.__webglFramebuffer[gt].length;Pt++)n.deleteFramebuffer(P.__webglFramebuffer[gt][Pt]);else n.deleteFramebuffer(P.__webglFramebuffer[gt]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[gt])}else{if(Array.isArray(P.__webglFramebuffer))for(let gt=0;gt<P.__webglFramebuffer.length;gt++)n.deleteFramebuffer(P.__webglFramebuffer[gt]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let gt=0;gt<P.__webglColorRenderbuffer.length;gt++)P.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[gt]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let rt=H.textures;for(let gt=0,Pt=rt.length;gt<Pt;gt++){let _t=i.get(rt[gt]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(rt[gt])}i.remove(H)}let B=0;function W(){B=0}function k(){let H=B;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),B+=1,H}function Z(H){let P=[];return P.push(H.wrapS),P.push(H.wrapT),P.push(H.wrapR||0),P.push(H.magFilter),P.push(H.minFilter),P.push(H.anisotropy),P.push(H.internalFormat),P.push(H.format),P.push(H.type),P.push(H.generateMipmaps),P.push(H.premultiplyAlpha),P.push(H.flipY),P.push(H.unpackAlignment),P.push(H.colorSpace),P.join()}function q(H,P){let rt=i.get(H);if(H.isVideoTexture&&ee(H),H.isRenderTargetTexture===!1&&H.version>0&&rt.__version!==H.version){let gt=H.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(rt,H,P);return}}e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+P)}function J(H,P){let rt=i.get(H);if(H.version>0&&rt.__version!==H.version){Ft(rt,H,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+P)}function ot(H,P){let rt=i.get(H);if(H.version>0&&rt.__version!==H.version){Ft(rt,H,P);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+P)}function j(H,P){let rt=i.get(H);if(H.version>0&&rt.__version!==H.version){at(rt,H,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+P)}let ht={[Bn]:n.REPEAT,[Ws]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},lt={[si]:n.NEAREST,[C0]:n.NEAREST_MIPMAP_NEAREST,[yc]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Rh]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},Et={[z0]:n.NEVER,[O0]:n.ALWAYS,[L0]:n.LESS,[ld]:n.LEQUAL,[D0]:n.EQUAL,[F0]:n.GEQUAL,[U0]:n.GREATER,[N0]:n.NOTEQUAL};function Rt(H,P){if(P.type===Wi&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===ri||P.magFilter===Rh||P.magFilter===yc||P.magFilter===ns||P.minFilter===ri||P.minFilter===Rh||P.minFilter===yc||P.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,ht[P.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,ht[P.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,ht[P.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,lt[P.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,lt[P.minFilter]),P.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Et[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===si||P.minFilter!==yc&&P.minFilter!==ns||P.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Dt(H,P){let rt=!1;H.__webglInit===void 0&&(H.__webglInit=!0,P.addEventListener("dispose",R));let gt=P.source,Pt=m.get(gt);Pt===void 0&&(Pt={},m.set(gt,Pt));let _t=Z(P);if(_t!==H.__cacheKey){Pt[_t]===void 0&&(Pt[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),Pt[_t].usedTimes++;let qt=Pt[H.__cacheKey];qt!==void 0&&(Pt[H.__cacheKey].usedTimes--,qt.usedTimes===0&&T(P)),H.__cacheKey=_t,H.__webglTexture=Pt[_t].texture}return rt}function ft(H,P,rt){return Math.floor(Math.floor(H/rt)/P)}function Mt(H,P,rt,gt){let _t=H.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,rt,gt,P.data);else{_t.sort((Ct,Jt)=>Ct.start-Jt.start);let qt=0;for(let Ct=1;Ct<_t.length;Ct++){let Jt=_t[qt],de=_t[Ct],ae=Jt.start+Jt.count,Gt=ft(de.start,P.width,4),ue=ft(Jt.start,P.width,4);de.start<=ae+1&&Gt===ue&&ft(de.start+de.count-1,P.width,4)===Gt?Jt.count=Math.max(Jt.count,de.start+de.count-Jt.start):(++qt,_t[qt]=de)}_t.length=qt+1;let zt=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Ct=0,Jt=_t.length;Ct<Jt;Ct++){let de=_t[Ct],ae=Math.floor(de.start/4),Gt=Math.ceil(de.count/4),ue=ae%P.width,tt=Math.floor(ae/P.width),Bt=Gt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,ue,tt,Bt,yt,rt,gt,P.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,zt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function Ft(H,P,rt){let gt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(gt=n.TEXTURE_3D);let Pt=Dt(H,P),_t=P.source;e.bindTexture(gt,H.__webglTexture,n.TEXTURE0+rt);let qt=i.get(_t);if(_t.version!==qt.__version||Pt===!0){e.activeTexture(n.TEXTURE0+rt);let zt=Fe.getPrimaries(Fe.workingColorSpace),Ot=P.colorSpace===Ss?null:Fe.getPrimaries(P.colorSpace),ie=P.colorSpace===Ss||zt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ct=_(P.image,!1,s.maxTextureSize);Ct=fe(P,Ct);let Jt=r.convert(P.format,P.colorSpace),de=r.convert(P.type),ae=M(P.internalFormat,Jt,de,P.colorSpace,P.isVideoTexture);Rt(gt,P);let Gt,ue=P.mipmaps,tt=P.isVideoTexture!==!0,Bt=qt.__version===void 0||Pt===!0,yt=_t.dataReady,Y=F(P,Ct);if(P.isDepthTexture)ae=b(P.format===ko,P.type),Bt&&(tt?e.texStorage2D(n.TEXTURE_2D,1,ae,Ct.width,Ct.height):e.texImage2D(n.TEXTURE_2D,0,ae,Ct.width,Ct.height,0,Jt,de,null));else if(P.isDataTexture)if(ue.length>0){tt&&Bt&&e.texStorage2D(n.TEXTURE_2D,Y,ae,ue[0].width,ue[0].height);for(let Tt=0,St=ue.length;Tt<St;Tt++)Gt=ue[Tt],tt?yt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Gt.width,Gt.height,Jt,de,Gt.data):e.texImage2D(n.TEXTURE_2D,Tt,ae,Gt.width,Gt.height,0,Jt,de,Gt.data);P.generateMipmaps=!1}else tt?(Bt&&e.texStorage2D(n.TEXTURE_2D,Y,ae,Ct.width,Ct.height),yt&&Mt(P,Ct,Jt,de)):e.texImage2D(n.TEXTURE_2D,0,ae,Ct.width,Ct.height,0,Jt,de,Ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){tt&&Bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,ae,ue[0].width,ue[0].height,Ct.depth);for(let Tt=0,St=ue.length;Tt<St;Tt++)if(Gt=ue[Tt],P.format!==Ii)if(Jt!==null)if(tt){if(yt)if(P.layerUpdates.size>0){let Lt=_d(Gt.width,Gt.height,P.format,P.type);for(let xe of P.layerUpdates){let Ie=Gt.data.subarray(xe*Lt/Gt.data.BYTES_PER_ELEMENT,(xe+1)*Lt/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,xe,Gt.width,Gt.height,1,Jt,Ie)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Gt.width,Gt.height,Ct.depth,Jt,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,ae,Gt.width,Gt.height,Ct.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Gt.width,Gt.height,Ct.depth,Jt,de,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,ae,Gt.width,Gt.height,Ct.depth,0,Jt,de,Gt.data)}else{tt&&Bt&&e.texStorage2D(n.TEXTURE_2D,Y,ae,ue[0].width,ue[0].height);for(let Tt=0,St=ue.length;Tt<St;Tt++)Gt=ue[Tt],P.format!==Ii?Jt!==null?tt?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,Gt.width,Gt.height,Jt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,ae,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?yt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Gt.width,Gt.height,Jt,de,Gt.data):e.texImage2D(n.TEXTURE_2D,Tt,ae,Gt.width,Gt.height,0,Jt,de,Gt.data)}else if(P.isDataArrayTexture)if(tt){if(Bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Y,ae,Ct.width,Ct.height,Ct.depth),yt)if(P.layerUpdates.size>0){let Tt=_d(Ct.width,Ct.height,P.format,P.type);for(let St of P.layerUpdates){let Lt=Ct.data.subarray(St*Tt/Ct.data.BYTES_PER_ELEMENT,(St+1)*Tt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,Ct.width,Ct.height,1,Jt,de,Lt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Jt,de,Ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,Ct.width,Ct.height,Ct.depth,0,Jt,de,Ct.data);else if(P.isData3DTexture)tt?(Bt&&e.texStorage3D(n.TEXTURE_3D,Y,ae,Ct.width,Ct.height,Ct.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Jt,de,Ct.data)):e.texImage3D(n.TEXTURE_3D,0,ae,Ct.width,Ct.height,Ct.depth,0,Jt,de,Ct.data);else if(P.isFramebufferTexture){if(Bt)if(tt)e.texStorage2D(n.TEXTURE_2D,Y,ae,Ct.width,Ct.height);else{let Tt=Ct.width,St=Ct.height;for(let Lt=0;Lt<Y;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,ae,Tt,St,0,Jt,de,null),Tt>>=1,St>>=1}}else if(ue.length>0){if(tt&&Bt){let Tt=He(ue[0]);e.texStorage2D(n.TEXTURE_2D,Y,ae,Tt.width,Tt.height)}for(let Tt=0,St=ue.length;Tt<St;Tt++)Gt=ue[Tt],tt?yt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Jt,de,Gt):e.texImage2D(n.TEXTURE_2D,Tt,ae,Jt,de,Gt);P.generateMipmaps=!1}else if(tt){if(Bt){let Tt=He(Ct);e.texStorage2D(n.TEXTURE_2D,Y,ae,Tt.width,Tt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Jt,de,Ct)}else e.texImage2D(n.TEXTURE_2D,0,ae,Jt,de,Ct);g(P)&&p(gt),qt.__version=_t.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function at(H,P,rt){if(P.image.length!==6)return;let gt=Dt(H,P),Pt=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+rt);let _t=i.get(Pt);if(Pt.version!==_t.__version||gt===!0){e.activeTexture(n.TEXTURE0+rt);let qt=Fe.getPrimaries(Fe.workingColorSpace),zt=P.colorSpace===Ss?null:Fe.getPrimaries(P.colorSpace),Ot=P.colorSpace===Ss||qt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ie=P.isCompressedTexture||P.image[0].isCompressedTexture,Ct=P.image[0]&&P.image[0].isDataTexture,Jt=[];for(let St=0;St<6;St++)!ie&&!Ct?Jt[St]=_(P.image[St],!0,s.maxCubemapSize):Jt[St]=Ct?P.image[St].image:P.image[St],Jt[St]=fe(P,Jt[St]);let de=Jt[0],ae=r.convert(P.format,P.colorSpace),Gt=r.convert(P.type),ue=M(P.internalFormat,ae,Gt,P.colorSpace),tt=P.isVideoTexture!==!0,Bt=_t.__version===void 0||gt===!0,yt=Pt.dataReady,Y=F(P,de);Rt(n.TEXTURE_CUBE_MAP,P);let Tt;if(ie){tt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ue,de.width,de.height);for(let St=0;St<6;St++){Tt=Jt[St].mipmaps;for(let Lt=0;Lt<Tt.length;Lt++){let xe=Tt[Lt];P.format!==Ii?ae!==null?tt?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,0,0,xe.width,xe.height,ae,xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,0,0,xe.width,xe.height,ae,Gt,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,ue,xe.width,xe.height,0,ae,Gt,xe.data)}}}else{if(Tt=P.mipmaps,tt&&Bt){Tt.length>0&&Y++;let St=He(Jt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ue,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){tt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Jt[St].width,Jt[St].height,ae,Gt,Jt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ue,Jt[St].width,Jt[St].height,0,ae,Gt,Jt[St].data);for(let Lt=0;Lt<Tt.length;Lt++){let Ie=Tt[Lt].image[St].image;tt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,0,0,Ie.width,Ie.height,ae,Gt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,ue,Ie.width,Ie.height,0,ae,Gt,Ie.data)}}else{tt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ae,Gt,Jt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ue,ae,Gt,Jt[St]);for(let Lt=0;Lt<Tt.length;Lt++){let xe=Tt[Lt];tt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,0,0,ae,Gt,xe.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,ue,ae,Gt,xe.image[St])}}}g(P)&&p(n.TEXTURE_CUBE_MAP),_t.__version=Pt.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}function Ht(H,P,rt,gt,Pt,_t){let qt=r.convert(rt.format,rt.colorSpace),zt=r.convert(rt.type),Ot=M(rt.internalFormat,qt,zt,rt.colorSpace),ie=i.get(P),Ct=i.get(rt);if(Ct.__renderTarget=P,!ie.__hasExternalTextures){let Jt=Math.max(1,P.width>>_t),de=Math.max(1,P.height>>_t);Pt===n.TEXTURE_3D||Pt===n.TEXTURE_2D_ARRAY?e.texImage3D(Pt,_t,Ot,Jt,de,P.depth,0,qt,zt,null):e.texImage2D(Pt,_t,Ot,Jt,de,0,qt,zt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),le(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Pt,Ct.__webglTexture,0,jt(P)):(Pt===n.TEXTURE_2D||Pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,Pt,Ct.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(H,P,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,H),P.depthBuffer){let gt=P.depthTexture,Pt=gt&&gt.isDepthTexture?gt.type:null,_t=b(P.stencilBuffer,Pt),qt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=jt(P);le(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,_t,P.width,P.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,_t,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,_t,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qt,n.RENDERBUFFER,H)}else{let gt=P.textures;for(let Pt=0;Pt<gt.length;Pt++){let _t=gt[Pt],qt=r.convert(_t.format,_t.colorSpace),zt=r.convert(_t.type),Ot=M(_t.internalFormat,qt,zt,_t.colorSpace),ie=jt(P);rt&&le(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Ot,P.width,P.height):le(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Ot,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(H,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=i.get(P.depthTexture);gt.__renderTarget=P,(!gt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),q(P.depthTexture,0);let Pt=gt.__webglTexture,_t=jt(P);if(P.depthTexture.format===To)le(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pt,0);else if(P.depthTexture.format===ko)le(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pt,0);else throw new Error("Unknown depthTexture format")}function re(H){let P=i.get(H),rt=H.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==H.depthTexture){let gt=H.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),gt){let Pt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,gt.removeEventListener("dispose",Pt)};gt.addEventListener("dispose",Pt),P.__depthDisposeCallback=Pt}P.__boundDepthTexture=gt}if(H.depthTexture&&!P.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");let gt=H.texture.mipmaps;gt&&gt.length>0?Zt(P.__webglFramebuffer[0],H):Zt(P.__webglFramebuffer,H)}else if(rt){P.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[gt]),P.__webglDepthbuffer[gt]===void 0)P.__webglDepthbuffer[gt]=n.createRenderbuffer(),Yt(P.__webglDepthbuffer[gt],H,!1);else{let Pt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=P.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,_t)}}else{let gt=H.texture.mipmaps;if(gt&&gt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Yt(P.__webglDepthbuffer,H,!1);else{let Pt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,_t)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(H,P,rt){let gt=i.get(H);P!==void 0&&Ht(gt.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&re(H)}function ve(H){let P=H.texture,rt=i.get(H),gt=i.get(P);H.addEventListener("dispose",L);let Pt=H.textures,_t=H.isWebGLCubeRenderTarget===!0,qt=Pt.length>1;if(qt||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=P.version,o.memory.textures++),_t){rt.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(P.mipmaps&&P.mipmaps.length>0){rt.__webglFramebuffer[zt]=[];for(let Ot=0;Ot<P.mipmaps.length;Ot++)rt.__webglFramebuffer[zt][Ot]=n.createFramebuffer()}else rt.__webglFramebuffer[zt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){rt.__webglFramebuffer=[];for(let zt=0;zt<P.mipmaps.length;zt++)rt.__webglFramebuffer[zt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(qt)for(let zt=0,Ot=Pt.length;zt<Ot;zt++){let ie=i.get(Pt[zt]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&le(H)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let zt=0;zt<Pt.length;zt++){let Ot=Pt[zt];rt.__webglColorRenderbuffer[zt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[zt]);let ie=r.convert(Ot.format,Ot.colorSpace),Ct=r.convert(Ot.type),Jt=M(Ot.internalFormat,ie,Ct,Ot.colorSpace,H.isXRRenderTarget===!0),de=jt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Jt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[zt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(rt.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,P);for(let zt=0;zt<6;zt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ot=0;Ot<P.mipmaps.length;Ot++)Ht(rt.__webglFramebuffer[zt][Ot],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ot);else Ht(rt.__webglFramebuffer[zt],H,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);g(P)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let zt=0,Ot=Pt.length;zt<Ot;zt++){let ie=Pt[zt],Ct=i.get(ie);e.bindTexture(n.TEXTURE_2D,Ct.__webglTexture),Rt(n.TEXTURE_2D,ie),Ht(rt.__webglFramebuffer,H,ie,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,0),g(ie)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let zt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(zt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(zt,gt.__webglTexture),Rt(zt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ot=0;Ot<P.mipmaps.length;Ot++)Ht(rt.__webglFramebuffer[Ot],H,P,n.COLOR_ATTACHMENT0,zt,Ot);else Ht(rt.__webglFramebuffer,H,P,n.COLOR_ATTACHMENT0,zt,0);g(P)&&p(zt),e.unbindTexture()}H.depthBuffer&&re(H)}function $(H){let P=H.textures;for(let rt=0,gt=P.length;rt<gt;rt++){let Pt=P[rt];if(g(Pt)){let _t=A(H),qt=i.get(Pt).__webglTexture;e.bindTexture(_t,qt),p(_t),e.unbindTexture()}}}let $e=[],_e=[];function Wt(H){if(H.samples>0){if(le(H)===!1){let P=H.textures,rt=H.width,gt=H.height,Pt=n.COLOR_BUFFER_BIT,_t=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=i.get(H),zt=P.length>1;if(zt)for(let ie=0;ie<P.length;ie++)e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);let Ot=H.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let ie=0;ie<P.length;ie++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Pt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Pt|=n.STENCIL_BUFFER_BIT)),zt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qt.__webglColorRenderbuffer[ie]);let Ct=i.get(P[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,rt,gt,0,0,rt,gt,Pt,n.NEAREST),c===!0&&($e.length=0,_e.length=0,$e.push(n.COLOR_ATTACHMENT0+ie),H.depthBuffer&&H.resolveDepthBuffer===!1&&($e.push(_t),_e.push(_t),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,_e)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),zt)for(let ie=0;ie<P.length;ie++){e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,qt.__webglColorRenderbuffer[ie]);let Ct=i.get(P[ie]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let P=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function jt(H){return Math.min(s.maxSamples,H.samples)}function le(H){let P=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ee(H){let P=o.render.frame;h.get(H)!==P&&(h.set(H,P),H.update())}function fe(H,P){let rt=H.colorSpace,gt=H.format,Pt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||rt!==Sr&&rt!==Ss&&(Fe.getTransfer(rt)===Xe?(gt!==Ii||Pt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),P}function He(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=W,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=be,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=le}function tb(n,t){function e(i,s=Ss){let r,o=Fe.getTransfer(s);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ed)return n.BYTE;if(i===nd)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===Ph)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Oo)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===rd)return n.RGB;if(i===Ii)return n.RGBA;if(i===To)return n.DEPTH_COMPONENT;if(i===ko)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===Dh)return n.RED_INTEGER;if(i===od)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===vc||i===Mc||i===bc||i===Sc)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Oh||i===Bh||i===kh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Vh||i===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gh||i===Vh)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===iu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wc||i===su||i===ru)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wc)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ad||i===ou||i===au||i===cu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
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

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new kn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gi({vertexShader:eb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends _s{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,m=null,d=null,x=null,_=new Id,g=e.getContextAttributes(),p=null,A=null,M=[],b=[],F=new Kt,R=null,L=new Pn;L.viewport=new ke;let z=new Pn;z.viewport=new ke;let T=[L,z],E=new xh,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let Mt=M[ft];return Mt===void 0&&(Mt=new Po,M[ft]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ft){let Mt=M[ft];return Mt===void 0&&(Mt=new Po,M[ft]=Mt),Mt.getGripSpace()},this.getHand=function(ft){let Mt=M[ft];return Mt===void 0&&(Mt=new Po,M[ft]=Mt),Mt.getHandSpace()};function k(ft){let Mt=b.indexOf(ft.inputSource);if(Mt===-1)return;let Ft=M[Mt];Ft!==void 0&&(Ft.update(ft.inputSource,ft.frame,l||o),Ft.dispatchEvent({type:ft.type,data:ft.inputSource}))}function Z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",q);for(let ft=0;ft<M.length;ft++){let Mt=b[ft];Mt!==null&&(b[ft]=null,M[ft].disconnect(Mt))}B=null,W=null,_.reset(),t.setRenderTarget(p),d=null,m=null,u=null,s=null,A=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){a=ft,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ft){l=ft},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,at=null,Ht=null;g.depth&&(Ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=g.stencil?ko:To,at=g.stencil?Bo:tr);let Yt={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};u=new XRWebGLBinding(s,e),m=u.createProjectionLayer(Yt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),A=new ji(m.textureWidth,m.textureHeight,{format:Ii,type:Hi,depthTexture:new ec(m.textureWidth,m.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Ft={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new ji(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(ft){for(let Mt=0;Mt<ft.removed.length;Mt++){let Ft=ft.removed[Mt],at=b.indexOf(Ft);at>=0&&(b[at]=null,M[at].disconnect(Ft))}for(let Mt=0;Mt<ft.added.length;Mt++){let Ft=ft.added[Mt],at=b.indexOf(Ft);if(at===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=b.length){b.push(Ft),at=Yt;break}else if(b[Yt]===null){b[Yt]=Ft,at=Yt;break}if(at===-1)break}let Ht=M[at];Ht&&Ht.connect(Ft)}}let J=new Q,ot=new Q;function j(ft,Mt,Ft){J.setFromMatrixPosition(Mt.matrixWorld),ot.setFromMatrixPosition(Ft.matrixWorld);let at=J.distanceTo(ot),Ht=Mt.projectionMatrix.elements,Yt=Ft.projectionMatrix.elements,Zt=Ht[14]/(Ht[10]-1),re=Ht[14]/(Ht[10]+1),be=(Ht[9]+1)/Ht[5],ve=(Ht[9]-1)/Ht[5],$=(Ht[8]-1)/Ht[0],$e=(Yt[8]+1)/Yt[0],_e=Zt*$,Wt=Zt*$e,jt=at/(-$+$e),le=jt*-$;if(Mt.matrixWorld.decompose(ft.position,ft.quaternion,ft.scale),ft.translateX(le),ft.translateZ(jt),ft.matrixWorld.compose(ft.position,ft.quaternion,ft.scale),ft.matrixWorldInverse.copy(ft.matrixWorld).invert(),Ht[10]===-1)ft.projectionMatrix.copy(Mt.projectionMatrix),ft.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{let ee=Zt+jt,fe=re+jt,He=_e-le,H=Wt+(at-le),P=be*re/fe*ee,rt=ve*re/fe*ee;ft.projectionMatrix.makePerspective(He,H,P,rt,ee,fe),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert()}}function ht(ft,Mt){Mt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(Mt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let Mt=ft.near,Ft=ft.far;_.texture!==null&&(_.depthNear>0&&(Mt=_.depthNear),_.depthFar>0&&(Ft=_.depthFar)),E.near=z.near=L.near=Mt,E.far=z.far=L.far=Ft,(B!==E.near||W!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),B=E.near,W=E.far),L.layers.mask=ft.layers.mask|2,z.layers.mask=ft.layers.mask|4,E.layers.mask=L.layers.mask|z.layers.mask;let at=ft.parent,Ht=E.cameras;ht(E,at);for(let Yt=0;Yt<Ht.length;Yt++)ht(Ht[Yt],at);Ht.length===2?j(E,L,z):E.projectionMatrix.copy(L.projectionMatrix),lt(ft,E,at)};function lt(ft,Mt,Ft){Ft===null?ft.matrix.copy(Mt.matrixWorld):(ft.matrix.copy(Ft.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(Mt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(Mt.projectionMatrix),ft.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=Ao*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(ft){c=ft,m!==null&&(m.fixedFoveation=ft),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ft)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let Et=null;function Rt(ft,Mt){if(h=Mt.getViewerPose(l||o),x=Mt,h!==null){let Ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let at=!1;Ft.length!==E.cameras.length&&(E.cameras.length=0,at=!0);for(let Zt=0;Zt<Ft.length;Zt++){let re=Ft[Zt],be=null;if(d!==null)be=d.getViewport(re);else{let $=u.getViewSubImage(m,re);be=$.viewport,Zt===0&&(t.setRenderTargetTextures(A,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(A))}let ve=T[Zt];ve===void 0&&(ve=new Pn,ve.layers.enable(Zt),ve.viewport=new ke,T[Zt]=ve),ve.matrix.fromArray(re.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(re.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(be.x,be.y,be.width,be.height),Zt===0&&(E.matrix.copy(ve.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),at===!0&&E.cameras.push(ve)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Zt=u.getDepthInformation(Ft[0]);Zt&&Zt.isValid&&Zt.texture&&_.init(t,Zt,s.renderState)}}for(let Ft=0;Ft<M.length;Ft++){let at=b[Ft],Ht=M[Ft];at!==null&&Ht!==void 0&&Ht.update(at,Mt,l||o)}Et&&Et(ft,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),x=null}let Dt=new y1;Dt.setAnimationLoop(Rt),this.setAnimationLoop=function(ft){Et=ft},this.dispose=function(){}}},Ur=new ki,ib=new Je;function sb(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,pd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),m(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,A,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=t.get(p),M=A.envMap,b=A.envMapRotation;M&&(g.envMap.value=M,Ur.copy(b),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),g.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(Ur)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let b=M.program;i.uniformBlockBinding(A,b)}function l(A,M){let b=s[A.id];b===void 0&&(x(A),b=h(A),s[A.id]=b,A.addEventListener("dispose",g));let F=M.program;i.updateUBOMapping(A,F);let R=t.render.frame;r[A.id]!==R&&(m(A),r[A.id]=R)}function h(A){let M=u();A.__bindingPointIndex=M;let b=n.createBuffer(),F=A.__size,R=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,F,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let M=s[A.id],b=A.uniforms,F=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=b.length;R<L;R++){let z=Array.isArray(b[R])?b[R]:[b[R]];for(let T=0,E=z.length;T<E;T++){let B=z[T];if(d(B,R,T,F)===!0){let W=B.__offset,k=Array.isArray(B.value)?B.value:[B.value],Z=0;for(let q=0;q<k.length;q++){let J=k[q],ot=_(J);typeof J=="number"||typeof J=="boolean"?(B.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,W+Z,B.__data)):J.isMatrix3?(B.__data[0]=J.elements[0],B.__data[1]=J.elements[1],B.__data[2]=J.elements[2],B.__data[3]=0,B.__data[4]=J.elements[3],B.__data[5]=J.elements[4],B.__data[6]=J.elements[5],B.__data[7]=0,B.__data[8]=J.elements[6],B.__data[9]=J.elements[7],B.__data[10]=J.elements[8],B.__data[11]=0):(J.toArray(B.__data,Z),Z+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,M,b,F){let R=A.value,L=M+"_"+b;if(F[L]===void 0)return typeof R=="number"||typeof R=="boolean"?F[L]=R:F[L]=R.clone(),!0;{let z=F[L];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return F[L]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function x(A){let M=A.uniforms,b=0,F=16;for(let L=0,z=M.length;L<z;L++){let T=Array.isArray(M[L])?M[L]:[M[L]];for(let E=0,B=T.length;E<B;E++){let W=T[E],k=Array.isArray(W.value)?W.value:[W.value];for(let Z=0,q=k.length;Z<q;Z++){let J=k[Z],ot=_(J),j=b%F,ht=j%ot.boundary,lt=j+ht;b+=ht,lt!==0&&F-lt<ot.storage&&(b+=F-lt),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=ot.storage}}}let R=b%F;return R>0&&(b+=F-R),A.__size=b,A.__cache={},this}function _(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function g(A){let M=A.target;M.removeEventListener("dispose",g);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var du=class{constructor(t={}){let{canvas:e=B0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,F=!1;this._outputColorSpace=Ce;let R=0,L=0,z=null,T=-1,E=null,B=new ke,W=new ke,k=null,Z=new kt(0),q=0,J=e.width,ot=e.height,j=1,ht=null,lt=null,Et=new ke(0,0,J,ot),Rt=new ke(0,0,J,ot),Dt=!1,ft=new Io,Mt=!1,Ft=!1,at=new Je,Ht=new Je,Yt=new Q,Zt=new ke,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function ve(){return z===null?j:1}let $=i;function $e(D,it){return e.getContext(D,it)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_h}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),$===null){let it="webgl2";if($=$e(it,D),$===null)throw $e(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let _e,Wt,jt,le,ee,fe,He,H,P,rt,gt,Pt,_t,qt,zt,Ot,ie,Ct,Jt,de,ae,Gt,ue,tt;function Bt(){_e=new Sv($),_e.init(),Gt=new tb($,_e),Wt=new gv($,_e,t,Gt),jt=new jM($,_e),Wt.reverseDepthBuffer&&m&&jt.buffers.depth.setReversed(!0),le=new Tv($),ee=new BM,fe=new QM($,_e,jt,ee,Wt,Gt,le),He=new _v(b),H=new bv(b),P=new z_($),ue=new pv($,P),rt=new wv($,P,le,ue),gt=new Cv($,rt,P,le),Jt=new Av($,Wt,fe),Ot=new xv(ee),Pt=new OM(b,He,H,_e,Wt,ue,Ot),_t=new sb(b,ee),qt=new GM,zt=new YM(_e),Ct=new dv(b,He,H,jt,gt,d,c),ie=new $M(b,gt,Wt),tt=new rb($,le,Wt,jt),de=new mv($,_e,le),ae=new Ev($,_e,le),le.programs=Pt.programs,b.capabilities=Wt,b.extensions=_e,b.properties=ee,b.renderLists=qt,b.shadowMap=ie,b.state=jt,b.info=le}Bt();let yt=new zd(b,$);this.xr=yt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let D=_e.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=_e.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(D){D!==void 0&&(j=D,this.setSize(J,ot,!1))},this.getSize=function(D){return D.set(J,ot)},this.setSize=function(D,it,ut=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=D,ot=it,e.width=Math.floor(D*j),e.height=Math.floor(it*j),ut===!0&&(e.style.width=D+"px",e.style.height=it+"px"),this.setViewport(0,0,D,it)},this.getDrawingBufferSize=function(D){return D.set(J*j,ot*j).floor()},this.setDrawingBufferSize=function(D,it,ut){J=D,ot=it,j=ut,e.width=Math.floor(D*ut),e.height=Math.floor(it*ut),this.setViewport(0,0,D,it)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(Et)},this.setViewport=function(D,it,ut,v){D.isVector4?Et.set(D.x,D.y,D.z,D.w):Et.set(D,it,ut,v),jt.viewport(B.copy(Et).multiplyScalar(j).round())},this.getScissor=function(D){return D.copy(Rt)},this.setScissor=function(D,it,ut,v){D.isVector4?Rt.set(D.x,D.y,D.z,D.w):Rt.set(D,it,ut,v),jt.scissor(W.copy(Rt).multiplyScalar(j).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(D){jt.setScissorTest(Dt=D)},this.setOpaqueSort=function(D){ht=D},this.setTransparentSort=function(D){lt=D},this.getClearColor=function(D){return D.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(D=!0,it=!0,ut=!0){let v=0;if(D){let S=!1;if(z!==null){let I=z.texture.format;S=I===Nh||I===Uh||I===Dh}if(S){let I=z.texture.type,O=I===Hi||I===tr||I===Fo||I===Bo||I===Ih||I===zh,V=Ct.getClearColor(),X=Ct.getClearAlpha(),et=V.r,nt=V.g,pt=V.b;O?(x[0]=et,x[1]=nt,x[2]=pt,x[3]=X,$.clearBufferuiv($.COLOR,0,x)):(_[0]=et,_[1]=nt,_[2]=pt,_[3]=X,$.clearBufferiv($.COLOR,0,_))}else v|=$.COLOR_BUFFER_BIT}it&&(v|=$.DEPTH_BUFFER_BIT),ut&&(v|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ct.dispose(),qt.dispose(),zt.dispose(),ee.dispose(),He.dispose(),H.dispose(),gt.dispose(),ue.dispose(),tt.dispose(),Pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ss),yt.removeEventListener("sessionend",Vn),qe.stop()};function Y(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let D=le.autoReset,it=ie.enabled,ut=ie.autoUpdate,v=ie.needsUpdate,S=ie.type;Bt(),le.autoReset=D,ie.enabled=it,ie.autoUpdate=ut,ie.needsUpdate=v,ie.type=S}function St(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Lt(D){let it=D.target;it.removeEventListener("dispose",Lt),xe(it)}function xe(D){Ie(D),ee.remove(D)}function Ie(D){let it=ee.get(D).programs;it!==void 0&&(it.forEach(function(ut){Pt.releaseProgram(ut)}),D.isShaderMaterial&&Pt.releaseShaderCache(D))}this.renderBufferDirect=function(D,it,ut,v,S,I){it===null&&(it=re);let O=S.isMesh&&S.matrixWorld.determinant()<0,V=qi(D,it,ut,v,S);jt.setMaterial(v,O);let X=ut.index,et=1;if(v.wireframe===!0){if(X=rt.getWireframeAttribute(ut),X===void 0)return;et=2}let nt=ut.drawRange,pt=ut.attributes.position,dt=nt.start*et,xt=(nt.start+nt.count)*et;I!==null&&(dt=Math.max(dt,I.start*et),xt=Math.min(xt,(I.start+I.count)*et)),X!==null?(dt=Math.max(dt,0),xt=Math.min(xt,X.count)):pt!=null&&(dt=Math.max(dt,0),xt=Math.min(xt,pt.count));let bt=xt-dt;if(bt<0||bt===1/0)return;ue.setup(S,v,V,ut,X);let It,At=de;if(X!==null&&(It=P.get(X),At=ae,At.setIndex(It)),S.isMesh)v.wireframe===!0?(jt.setLineWidth(v.wireframeLinewidth*ve()),At.setMode($.LINES)):At.setMode($.TRIANGLES);else if(S.isLine){let mt=v.linewidth;mt===void 0&&(mt=1),jt.setLineWidth(mt*ve()),S.isLineSegments?At.setMode($.LINES):S.isLineLoop?At.setMode($.LINE_LOOP):At.setMode($.LINE_STRIP)}else S.isPoints?At.setMode($.POINTS):S.isSprite&&At.setMode($.TRIANGLES);if(S.isBatchedMesh)if(S._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(S._multiDrawStarts,S._multiDrawCounts,S._multiDrawCount,S._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))At.renderMultiDraw(S._multiDrawStarts,S._multiDrawCounts,S._multiDrawCount);else{let mt=S._multiDrawStarts,Nt=S._multiDrawCounts,wt=S._multiDrawCount,Ut=X?P.get(X).bytesPerElement:1,$t=ee.get(v).currentProgram.getUniforms();for(let me=0;me<wt;me++)$t.setValue($,"_gl_DrawID",me),At.render(mt[me]/Ut,Nt[me])}else if(S.isInstancedMesh)At.renderInstances(dt,bt,S.count);else if(ut.isInstancedBufferGeometry){let mt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Nt=Math.min(ut.instanceCount,mt);At.renderInstances(dt,bt,Nt)}else At.render(dt,bt)};function Me(D,it,ut){D.transparent===!0&&D.side===tn&&D.forceSinglePass===!1?(D.side=Zn,D.needsUpdate=!0,wn(D,it,ut),D.side=xs,D.needsUpdate=!0,wn(D,it,ut),D.side=tn):wn(D,it,ut)}this.compile=function(D,it,ut=null){ut===null&&(ut=D),p=zt.get(ut),p.init(it),M.push(p),ut.traverseVisible(function(S){S.isLight&&S.layers.test(it.layers)&&(p.pushLight(S),S.castShadow&&p.pushShadow(S))}),D!==ut&&D.traverseVisible(function(S){S.isLight&&S.layers.test(it.layers)&&(p.pushLight(S),S.castShadow&&p.pushShadow(S))}),p.setupLights();let v=new Set;return D.traverse(function(S){if(!(S.isMesh||S.isPoints||S.isLine||S.isSprite))return;let I=S.material;if(I)if(Array.isArray(I))for(let O=0;O<I.length;O++){let V=I[O];Me(V,ut,S),v.add(V)}else Me(I,ut,S),v.add(I)}),p=M.pop(),v},this.compileAsync=function(D,it,ut=null){let v=this.compile(D,it,ut);return new Promise(S=>{function I(){if(v.forEach(function(O){ee.get(O).currentProgram.isReady()&&v.delete(O)}),v.size===0){S(D);return}setTimeout(I,10)}_e.get("KHR_parallel_shader_compile")!==null?I():setTimeout(I,10)})};let sn=null;function Jn(D){sn&&sn(D)}function ss(){qe.stop()}function Vn(){qe.start()}let qe=new y1;qe.setAnimationLoop(Jn),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(D){sn=D,yt.setAnimationLoop(D),D===null?qe.stop():qe.start()},yt.addEventListener("sessionstart",ss),yt.addEventListener("sessionend",Vn),this.render=function(D,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(it),it=yt.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,it,z),p=zt.get(D,M.length),p.init(it),M.push(p),Ht.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),ft.setFromProjectionMatrix(Ht),Ft=this.localClippingEnabled,Mt=Ot.init(this.clippingPlanes,Ft),g=qt.get(D,A.length),g.init(),A.push(g),yt.enabled===!0&&yt.isPresenting===!0){let I=b.xr.getDepthSensingMesh();I!==null&&An(I,it,-1/0,b.sortObjects)}An(D,it,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ht,lt),be=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,be&&Ct.addToRenderList(g,D),this.info.render.frame++,Mt===!0&&Ot.beginShadows();let ut=p.state.shadowsArray;ie.render(ut,D,it),Mt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=g.opaque,S=g.transmissive;if(p.setupLights(),it.isArrayCamera){let I=it.cameras;if(S.length>0)for(let O=0,V=I.length;O<V;O++){let X=I[O];Xi(v,S,D,X)}be&&Ct.render(D);for(let O=0,V=I.length;O<V;O++){let X=I[O];Mi(g,D,X,X.viewport)}}else S.length>0&&Xi(v,S,D,it),be&&Ct.render(D),Mi(g,D,it);z!==null&&L===0&&(fe.updateMultisampleRenderTarget(z),fe.updateRenderTargetMipmap(z)),D.isScene===!0&&D.onAfterRender(b,D,it),ue.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(p=M[M.length-1],Mt===!0&&Ot.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function An(D,it,ut,v){if(D.visible===!1)return;if(D.layers.test(it.layers)){if(D.isGroup)ut=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(it);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ft.intersectsSprite(D)){v&&Zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ht);let O=gt.update(D),V=D.material;V.visible&&g.push(D,O,V,ut,Zt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ft.intersectsObject(D))){let O=gt.update(D),V=D.material;if(v&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Zt.copy(D.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),Zt.copy(O.boundingSphere.center)),Zt.applyMatrix4(D.matrixWorld).applyMatrix4(Ht)),Array.isArray(V)){let X=O.groups;for(let et=0,nt=X.length;et<nt;et++){let pt=X[et],dt=V[pt.materialIndex];dt&&dt.visible&&g.push(D,O,dt,ut,Zt.z,pt)}}else V.visible&&g.push(D,O,V,ut,Zt.z,null)}}let I=D.children;for(let O=0,V=I.length;O<V;O++)An(I[O],it,ut,v)}function Mi(D,it,ut,v){let S=D.opaque,I=D.transmissive,O=D.transparent;p.setupLightsView(ut),Mt===!0&&Ot.setGlobalState(b.clippingPlanes,ut),v&&jt.viewport(B.copy(v)),S.length>0&&ai(S,it,ut),I.length>0&&ai(I,it,ut),O.length>0&&ai(O,it,ut),jt.buffers.depth.setTest(!0),jt.buffers.depth.setMask(!0),jt.buffers.color.setMask(!0),jt.setPolygonOffset(!1)}function Xi(D,it,ut,v){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[v.id]===void 0&&(p.state.transmissionRenderTarget[v.id]=new ji(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Oo:Hi,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let I=p.state.transmissionRenderTarget[v.id],O=v.viewport||B;I.setSize(O.z*b.transmissionResolutionScale,O.w*b.transmissionResolutionScale);let V=b.getRenderTarget();b.setRenderTarget(I),b.getClearColor(Z),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),be&&Ct.render(ut);let X=b.toneMapping;b.toneMapping=bs;let et=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),p.setupLightsView(v),Mt===!0&&Ot.setGlobalState(b.clippingPlanes,v),ai(D,ut,v),fe.updateMultisampleRenderTarget(I),fe.updateRenderTargetMipmap(I),_e.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,dt=it.length;pt<dt;pt++){let xt=it[pt],bt=xt.object,It=xt.geometry,At=xt.material,mt=xt.group;if(At.side===tn&&bt.layers.test(v.layers)){let Nt=At.side;At.side=Zn,At.needsUpdate=!0,ci(bt,ut,v,It,At,mt),At.side=Nt,At.needsUpdate=!0,nt=!0}}nt===!0&&(fe.updateMultisampleRenderTarget(I),fe.updateRenderTargetMipmap(I))}b.setRenderTarget(V),b.setClearColor(Z,q),et!==void 0&&(v.viewport=et),b.toneMapping=X}function ai(D,it,ut){let v=it.isScene===!0?it.overrideMaterial:null;for(let S=0,I=D.length;S<I;S++){let O=D[S],V=O.object,X=O.geometry,et=O.group,nt=O.material;nt.allowOverride===!0&&v!==null&&(nt=v),V.layers.test(ut.layers)&&ci(V,it,ut,X,nt,et)}}function ci(D,it,ut,v,S,I){D.onBeforeRender(b,it,ut,v,S,I),D.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),S.onBeforeRender(b,it,ut,v,D,I),S.transparent===!0&&S.side===tn&&S.forceSinglePass===!1?(S.side=Zn,S.needsUpdate=!0,b.renderBufferDirect(ut,it,v,S,D,I),S.side=xs,S.needsUpdate=!0,b.renderBufferDirect(ut,it,v,S,D,I),S.side=tn):b.renderBufferDirect(ut,it,v,S,D,I),D.onAfterRender(b,it,ut,v,S,I)}function wn(D,it,ut){it.isScene!==!0&&(it=re);let v=ee.get(D),S=p.state.lights,I=p.state.shadowsArray,O=S.state.version,V=Pt.getParameters(D,S.state,I,it,ut),X=Pt.getProgramCacheKey(V),et=v.programs;v.environment=D.isMeshStandardMaterial?it.environment:null,v.fog=it.fog,v.envMap=(D.isMeshStandardMaterial?H:He).get(D.envMap||v.environment),v.envMapRotation=v.environment!==null&&D.envMap===null?it.environmentRotation:D.envMapRotation,et===void 0&&(D.addEventListener("dispose",Lt),et=new Map,v.programs=et);let nt=et.get(X);if(nt!==void 0){if(v.currentProgram===nt&&v.lightsStateVersion===O)return li(D,V),nt}else V.uniforms=Pt.getUniforms(D),D.onBeforeCompile(V,b),nt=Pt.acquireProgram(V,X),et.set(X,nt),v.uniforms=V.uniforms;let pt=v.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(pt.clippingPlanes=Ot.uniform),li(D,V),v.needsLights=Ko(D),v.lightsStateVersion=O,v.needsLights&&(pt.ambientLightColor.value=S.state.ambient,pt.lightProbe.value=S.state.probe,pt.directionalLights.value=S.state.directional,pt.directionalLightShadows.value=S.state.directionalShadow,pt.spotLights.value=S.state.spot,pt.spotLightShadows.value=S.state.spotShadow,pt.rectAreaLights.value=S.state.rectArea,pt.ltc_1.value=S.state.rectAreaLTC1,pt.ltc_2.value=S.state.rectAreaLTC2,pt.pointLights.value=S.state.point,pt.pointLightShadows.value=S.state.pointShadow,pt.hemisphereLights.value=S.state.hemi,pt.directionalShadowMap.value=S.state.directionalShadowMap,pt.directionalShadowMatrix.value=S.state.directionalShadowMatrix,pt.spotShadowMap.value=S.state.spotShadowMap,pt.spotLightMatrix.value=S.state.spotLightMatrix,pt.spotLightMap.value=S.state.spotLightMap,pt.pointShadowMap.value=S.state.pointShadowMap,pt.pointShadowMatrix.value=S.state.pointShadowMatrix),v.currentProgram=nt,v.uniformsList=null,nt}function rs(D){if(D.uniformsList===null){let it=D.currentProgram.getUniforms();D.uniformsList=Ho.seqWithValue(it.seq,D.uniforms)}return D.uniformsList}function li(D,it){let ut=ee.get(D);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function qi(D,it,ut,v,S){it.isScene!==!0&&(it=re),fe.resetTextureUnits();let I=it.fog,O=v.isMeshStandardMaterial?it.environment:null,V=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Sr,X=(v.isMeshStandardMaterial?H:He).get(v.envMap||O),et=v.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,nt=!!ut.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),pt=!!ut.morphAttributes.position,dt=!!ut.morphAttributes.normal,xt=!!ut.morphAttributes.color,bt=bs;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(bt=b.toneMapping);let It=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,At=It!==void 0?It.length:0,mt=ee.get(v),Nt=p.state.lights;if(Mt===!0&&(Ft===!0||D!==E)){let Le=D===E&&v.id===T;Ot.setState(v,D,Le)}let wt=!1;v.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==Nt.state.version||mt.outputColorSpace!==V||S.isBatchedMesh&&mt.batching===!1||!S.isBatchedMesh&&mt.batching===!0||S.isBatchedMesh&&mt.batchingColor===!0&&S.colorTexture===null||S.isBatchedMesh&&mt.batchingColor===!1&&S.colorTexture!==null||S.isInstancedMesh&&mt.instancing===!1||!S.isInstancedMesh&&mt.instancing===!0||S.isSkinnedMesh&&mt.skinning===!1||!S.isSkinnedMesh&&mt.skinning===!0||S.isInstancedMesh&&mt.instancingColor===!0&&S.instanceColor===null||S.isInstancedMesh&&mt.instancingColor===!1&&S.instanceColor!==null||S.isInstancedMesh&&mt.instancingMorph===!0&&S.morphTexture===null||S.isInstancedMesh&&mt.instancingMorph===!1&&S.morphTexture!==null||mt.envMap!==X||v.fog===!0&&mt.fog!==I||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Ot.numPlanes||mt.numIntersection!==Ot.numIntersection)||mt.vertexAlphas!==et||mt.vertexTangents!==nt||mt.morphTargets!==pt||mt.morphNormals!==dt||mt.morphColors!==xt||mt.toneMapping!==bt||mt.morphTargetsCount!==At)&&(wt=!0):(wt=!0,mt.__version=v.version);let Ut=mt.currentProgram;wt===!0&&(Ut=wn(v,it,S));let $t=!1,me=!1,ze=!1,he=Ut.getUniforms(),Ne=mt.uniforms;if(jt.useProgram(Ut.program)&&($t=!0,me=!0,ze=!0),v.id!==T&&(T=v.id,me=!0),$t||E!==D){jt.buffers.depth.getReversed()?(at.copy(D.projectionMatrix),G0(at),V0(at),he.setValue($,"projectionMatrix",at)):he.setValue($,"projectionMatrix",D.projectionMatrix),he.setValue($,"viewMatrix",D.matrixWorldInverse);let Ge=he.map.cameraPosition;Ge!==void 0&&Ge.setValue($,Yt.setFromMatrixPosition(D.matrixWorld)),Wt.logarithmicDepthBuffer&&he.setValue($,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&he.setValue($,"isOrthographic",D.isOrthographicCamera===!0),E!==D&&(E=D,me=!0,ze=!0)}if(S.isSkinnedMesh){he.setOptional($,S,"bindMatrix"),he.setOptional($,S,"bindMatrixInverse");let Le=S.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue($,"boneTexture",Le.boneTexture,fe))}S.isBatchedMesh&&(he.setOptional($,S,"batchingTexture"),he.setValue($,"batchingTexture",S._matricesTexture,fe),he.setOptional($,S,"batchingIdTexture"),he.setValue($,"batchingIdTexture",S._indirectTexture,fe),he.setOptional($,S,"batchingColorTexture"),S._colorsTexture!==null&&he.setValue($,"batchingColorTexture",S._colorsTexture,fe));let rn=ut.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Jt.update(S,ut,Ut),(me||mt.receiveShadow!==S.receiveShadow)&&(mt.receiveShadow=S.receiveShadow,he.setValue($,"receiveShadow",S.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(Ne.envMap.value=X,Ne.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&it.environment!==null&&(Ne.envMapIntensity.value=it.environmentIntensity),me&&(he.setValue($,"toneMappingExposure",b.toneMappingExposure),mt.needsLights&&Yr(Ne,ze),I&&v.fog===!0&&_t.refreshFogUniforms(Ne,I),_t.refreshMaterialUniforms(Ne,v,j,ot,p.state.transmissionRenderTarget[D.id]),Ho.upload($,rs(mt),Ne,fe)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(Ho.upload($,rs(mt),Ne,fe),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&he.setValue($,"center",S.center),he.setValue($,"modelViewMatrix",S.modelViewMatrix),he.setValue($,"normalMatrix",S.normalMatrix),he.setValue($,"modelMatrix",S.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let Le=v.uniformsGroups;for(let Ge=0,Oe=Le.length;Ge<Oe;Ge++){let Pe=Le[Ge];tt.update(Pe,Ut),tt.bind(Pe,Ut)}}return Ut}function Yr(D,it){D.ambientLightColor.needsUpdate=it,D.lightProbe.needsUpdate=it,D.directionalLights.needsUpdate=it,D.directionalLightShadows.needsUpdate=it,D.pointLights.needsUpdate=it,D.pointLightShadows.needsUpdate=it,D.spotLights.needsUpdate=it,D.spotLightShadows.needsUpdate=it,D.rectAreaLights.needsUpdate=it,D.hemisphereLights.needsUpdate=it}function Ko(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(D,it,ut){let v=ee.get(D);v.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1&&(v.__useRenderToTexture=!1),ee.get(D.texture).__webglTexture=it,ee.get(D.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:ut,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,it){let ut=ee.get(D);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0};let Ts=$.createFramebuffer();this.setRenderTarget=function(D,it=0,ut=0){z=D,R=it,L=ut;let v=!0,S=null,I=!1,O=!1;if(D){let X=ee.get(D);if(X.__useDefaultFramebuffer!==void 0)jt.bindFramebuffer($.FRAMEBUFFER,null),v=!1;else if(X.__webglFramebuffer===void 0)fe.setupRenderTarget(D);else if(X.__hasExternalTextures)fe.rebindTextures(D,ee.get(D.texture).__webglTexture,ee.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let pt=D.depthTexture;if(X.__boundDepthTexture!==pt){if(pt!==null&&ee.has(pt)&&(D.width!==pt.image.width||D.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(D)}}let et=D.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(O=!0);let nt=ee.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(nt[it])?S=nt[it][ut]:S=nt[it],I=!0):D.samples>0&&fe.useMultisampledRTT(D)===!1?S=ee.get(D).__webglMultisampledFramebuffer:Array.isArray(nt)?S=nt[ut]:S=nt,B.copy(D.viewport),W.copy(D.scissor),k=D.scissorTest}else B.copy(Et).multiplyScalar(j).floor(),W.copy(Rt).multiplyScalar(j).floor(),k=Dt;if(ut!==0&&(S=Ts),jt.bindFramebuffer($.FRAMEBUFFER,S)&&v&&jt.drawBuffers(D,S),jt.viewport(B),jt.scissor(W),jt.setScissorTest(k),I){let X=ee.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+it,X.__webglTexture,ut)}else if(O){let X=ee.get(D.texture),et=it;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,X.__webglTexture,ut,et)}else if(D!==null&&ut!==0){let X=ee.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,X.__webglTexture,ut)}T=-1},this.readRenderTargetPixels=function(D,it,ut,v,S,I,O,V=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&O!==void 0&&(X=X[O]),X){jt.bindFramebuffer($.FRAMEBUFFER,X);try{let et=D.textures[V],nt=et.format,pt=et.type;if(!Wt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=D.width-v&&ut>=0&&ut<=D.height-S&&(D.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+V),$.readPixels(it,ut,v,S,Gt.convert(nt),Gt.convert(pt),I))}finally{let et=z!==null?ee.get(z).__webglFramebuffer:null;jt.bindFramebuffer($.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(D,it,ut,v,S,I,O,V=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&O!==void 0&&(X=X[O]),X)if(it>=0&&it<=D.width-v&&ut>=0&&ut<=D.height-S){jt.bindFramebuffer($.FRAMEBUFFER,X);let et=D.textures[V],nt=et.format,pt=et.type;if(!Wt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.bufferData($.PIXEL_PACK_BUFFER,I.byteLength,$.STREAM_READ),D.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+V),$.readPixels(it,ut,v,S,Gt.convert(nt),Gt.convert(pt),0);let xt=z!==null?ee.get(z).__webglFramebuffer:null;jt.bindFramebuffer($.FRAMEBUFFER,xt);let bt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await k0($,bt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,I),$.deleteBuffer(dt),$.deleteSync(bt),I}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,it=null,ut=0){let v=Math.pow(2,-ut),S=Math.floor(D.image.width*v),I=Math.floor(D.image.height*v),O=it!==null?it.x:0,V=it!==null?it.y:0;fe.setTexture2D(D,0),$.copyTexSubImage2D($.TEXTURE_2D,ut,0,0,O,V,S,I),jt.unbindTexture()};let ir=$.createFramebuffer(),As=$.createFramebuffer();this.copyTextureToTexture=function(D,it,ut=null,v=null,S=0,I=null){I===null&&(S!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),I=S,S=0):I=0);let O,V,X,et,nt,pt,dt,xt,bt,It=D.isCompressedTexture?D.mipmaps[I]:D.image;if(ut!==null)O=ut.max.x-ut.min.x,V=ut.max.y-ut.min.y,X=ut.isBox3?ut.max.z-ut.min.z:1,et=ut.min.x,nt=ut.min.y,pt=ut.isBox3?ut.min.z:0;else{let rn=Math.pow(2,-S);O=Math.floor(It.width*rn),V=Math.floor(It.height*rn),D.isDataArrayTexture?X=It.depth:D.isData3DTexture?X=Math.floor(It.depth*rn):X=1,et=0,nt=0,pt=0}v!==null?(dt=v.x,xt=v.y,bt=v.z):(dt=0,xt=0,bt=0);let At=Gt.convert(it.format),mt=Gt.convert(it.type),Nt;it.isData3DTexture?(fe.setTexture3D(it,0),Nt=$.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(fe.setTexture2DArray(it,0),Nt=$.TEXTURE_2D_ARRAY):(fe.setTexture2D(it,0),Nt=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,it.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,it.unpackAlignment);let wt=$.getParameter($.UNPACK_ROW_LENGTH),Ut=$.getParameter($.UNPACK_IMAGE_HEIGHT),$t=$.getParameter($.UNPACK_SKIP_PIXELS),me=$.getParameter($.UNPACK_SKIP_ROWS),ze=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,It.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,It.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,et),$.pixelStorei($.UNPACK_SKIP_ROWS,nt),$.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let he=D.isDataArrayTexture||D.isData3DTexture,Ne=it.isDataArrayTexture||it.isData3DTexture;if(D.isDepthTexture){let rn=ee.get(D),Le=ee.get(it),Ge=ee.get(rn.__renderTarget),Oe=ee.get(Le.__renderTarget);jt.bindFramebuffer($.READ_FRAMEBUFFER,Ge.__webglFramebuffer),jt.bindFramebuffer($.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Pe=0;Pe<X;Pe++)he&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(D).__webglTexture,S,pt+Pe),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(it).__webglTexture,I,bt+Pe)),$.blitFramebuffer(et,nt,O,V,dt,xt,O,V,$.DEPTH_BUFFER_BIT,$.NEAREST);jt.bindFramebuffer($.READ_FRAMEBUFFER,null),jt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(S!==0||D.isRenderTargetTexture||ee.has(D)){let rn=ee.get(D),Le=ee.get(it);jt.bindFramebuffer($.READ_FRAMEBUFFER,ir),jt.bindFramebuffer($.DRAW_FRAMEBUFFER,As);for(let Ge=0;Ge<X;Ge++)he?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,rn.__webglTexture,S,pt+Ge):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,rn.__webglTexture,S),Ne?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Le.__webglTexture,I,bt+Ge):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Le.__webglTexture,I),S!==0?$.blitFramebuffer(et,nt,O,V,dt,xt,O,V,$.COLOR_BUFFER_BIT,$.NEAREST):Ne?$.copyTexSubImage3D(Nt,I,dt,xt,bt+Ge,et,nt,O,V):$.copyTexSubImage2D(Nt,I,dt,xt,et,nt,O,V);jt.bindFramebuffer($.READ_FRAMEBUFFER,null),jt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ne?D.isDataTexture||D.isData3DTexture?$.texSubImage3D(Nt,I,dt,xt,bt,O,V,X,At,mt,It.data):it.isCompressedArrayTexture?$.compressedTexSubImage3D(Nt,I,dt,xt,bt,O,V,X,At,It.data):$.texSubImage3D(Nt,I,dt,xt,bt,O,V,X,At,mt,It):D.isDataTexture?$.texSubImage2D($.TEXTURE_2D,I,dt,xt,O,V,At,mt,It.data):D.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,I,dt,xt,It.width,It.height,At,It.data):$.texSubImage2D($.TEXTURE_2D,I,dt,xt,O,V,At,mt,It);$.pixelStorei($.UNPACK_ROW_LENGTH,wt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ut),$.pixelStorei($.UNPACK_SKIP_PIXELS,$t),$.pixelStorei($.UNPACK_SKIP_ROWS,me),$.pixelStorei($.UNPACK_SKIP_IMAGES,ze),I===0&&it.generateMipmaps&&$.generateMipmap(Nt),jt.unbindTexture()},this.copyTextureToTexture3D=function(D,it,ut=null,v=null,S=0){return wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,it,ut,v,S)},this.initRenderTarget=function(D){ee.get(D).__webglFramebuffer===void 0&&fe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?fe.setTextureCube(D,0):D.isData3DTexture?fe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?fe.setTexture2DArray(D,0):fe.setTexture2D(D,0),jt.unbindTexture()},this.resetState=function(){R=0,L=0,z=null,jt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Dd=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function w1(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function E1(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%Dd.length}function Ud(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}var Xo=1.5399999999999998;var T1=(n,t)=>{let e=t?n>>2:n%2?2:n/2%2,i=t?4:e===2?8:4,s=t?1:2,r=t?n%4:Math.floor(e===2?n/2:n/4),o=r%i/i,a=(s-1-Math.floor(r/i))/s,c=t?2:1,l=.75/(i*228),h=.75/(s*528);return Object.freeze({page:e,cols:i,rows:s,scale:c,val:r,left:o+l,right:o+1/i-l,bottom:a+h,top:a+1/s-h})},A1=Object.freeze(Array.from({length:32},(n,t)=>T1(t,!1))),Nd=Object.freeze(Array.from({length:32},(n,t)=>T1(t,!0)));var Tc=n=>`./textures/character-close-v2/${n}/`,Fd=Object.freeze({boundary:Tc("boundary"),cabinet:Tc("cabinet"),court:Tc("court"),gate:Tc("gate"),patrol:Tc("patrol"),escort:"./textures/escort-close-v1/"}),C1=2.55,R1=2.9;function P1(n,t,e){let i=new Map,s=[],r=new Set,o=new vs,a=document.getElementById("escort-detail-toggle"),c=new URLSearchParams(location.search),l=!!a&&c.get("preview")==="guard-temple"&&c.get("detail")==="1",h=new Map,u=matchMedia("(any-pointer:coarse)").matches,m=u?3:4,d=u?2:3,x=!0,_=0,g=0;l&&(a.hidden=!1,a.onclick=()=>{x=!x,a.setAttribute("aria-pressed",String(x)),a.textContent=x?"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0434\u0440":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u0434\u0440"});function p(k,Z,q){let J=k+":"+Z,ot=Fd[k];if(!ot)return null;let j=h.get(J);if(!j){if(g>=2)return null;if(h.size>=m){let ht=[...h.entries()].filter(([lt,Et])=>!q.has(lt)&&!Et.pending&&Et.touched<_-1).sort((lt,Et)=>lt[1].touched-Et[1].touched)[0];if(!ht)return null;ht[1].t?.dispose(),h.delete(ht[0])}j={t:null,error:!1,pending:!0,touched:_},h.set(J,j),g++,z(ot+Z+".webp").then(ht=>j.t=ht,()=>j.error=!0).finally(()=>{j.pending=!1,g--})}return j.touched=_,j}let A=document.createElement("canvas");A.width=A.height=64;let M=A.getContext("2d"),b=M.createRadialGradient(32,32,1,32,32,31);b.addColorStop(0,"#241b17bb"),b.addColorStop(.4,"#241b1768"),b.addColorStop(1,"#241b1700"),M.fillStyle=b,M.fillRect(0,0,64,64);let F=new un(A);F.colorSpace=Ce;let R=new Yn(.8,.56).rotateX(-Math.PI/2),L=new oi({map:F,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),z=k=>o.loadAsync(k).then(Z=>(Z.colorSpace=Ce,Z));function T(k,Z){let q=k+":"+Z;if(!i.has(q)){let J={t:null,error:!1};i.set(q,J);let ht=k==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][Z]:"./textures/palace-guards-v1/"+k+"-"+Z+".webp";z(ht).then(lt=>J.t=lt,()=>{J.error=!0})}return i.get(q)}function E(k,Z,q,J,ot,j,ht){if(!ot)return!1;let lt=[k.toFixed(2),Z.toFixed(2),q.toFixed(2)].join(":");if(r.has(lt))return!1;r.add(lt);let Et=E1(j,ht),Rt=Dd[Et],Dt=ot==="boundary"?18:24,ft=510,Mt=528,Ft=228,at=Rt.height/(ft-Dt),Ht=Mt*at,Yt=new Yn(Ft*at*Rt.width,Ht);Yt.translate(0,(ft-Mt/2)*at,0);let Zt=new oi({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new kt(1,1,1)}),re=new Re(Yt,Zt);re.position.set(k,Z+.012,q),re.visible=!1;let be=new Re(R,L);return be.position.set(k,Z+.028,q),be.rotation.y=J,be.visible=!1,n.add(re,be),s.push({x:k,y:Z,z:q,heading:J,kit:ot,index:Et,p:Rt,g:Yt,m:Zt,sprite:re,shadow:be,frame:-1,atlas:-1,detailPost:l&&j==="ancestral:principal",high:!1}),!0}function B(k=null){let Z=0,q=0,J=0,ot=null,j=1/0,ht=!1;_++;let lt=Math.min(t.far,55),Et=-Math.sin(t.rotation.y),Rt=-Math.cos(t.rotation.y),Dt=[];for(let at of s){if(!Fd[at.kit]||l&&!x&&at.detailPost)continue;let Ht=t.position.x-at.x,Yt=t.position.z-at.z,Zt=Ht*Ht+Yt*Yt,re=at.high?R1:C1;if(Zt>=re*re||Math.abs(t.position.y-Xo-at.y)>.75||-Ht*Et-Yt*Rt<-.12)continue;let be=Ud(at.heading-Math.atan2(Ht,Yt),at.frame),ve=Nd[be].page;Dt.push({a:at,d2:Zt,f:be,group:ve,key:at.kit+":"+ve,tex:null})}Dt.sort((at,Ht)=>at.d2-Ht.d2),Dt.length=Math.min(Dt.length,d);let ft=new Set(Dt.map(at=>at.key)),Mt=new Map;for(let at of Dt)at.tex=p(at.a.kit,at.group,ft),Mt.set(at.a,at);for(let at of Dt)at.tex?.t&&at.f%4===0?p(at.a.kit,(at.group+7)%8,ft):at.tex?.t&&at.f%4===3&&p(at.a.kit,(at.group+1)%8,ft);let Ft=new Set;for(let at of s){let Ht=t.position.x-at.x,Yt=t.position.z-at.z,Zt=t.position.y-Xo-at.y,re=Ht*Ht+Yt*Yt;if(re>=lt*lt||Math.abs(Zt)>4.4||-Ht*Et-Yt*Rt<-2){at.sprite.visible=!1,at.shadow.visible=!1,at.high=!1;continue}if(Z++,Z<=35&&re<625)for(let le=0;le<3;le++)T(at.kit,le);let be=Math.atan2(Ht,Yt),ve=Ud(at.heading-be,at.frame),$=A1[ve],$e=$.page,_e=T(at.kit,$e);if(_e.error&&(_e=T("boundary",$e),J++),!_e.t){at.sprite.visible=!1,at.shadow.visible=!1,at.high=!1;continue}let Wt=Mt.get(at);if(at.high=!!Wt?.tex?.t,at.high&&(_e=Wt.tex,$=Nd[ve],Ft.add(at.kit),at.detailPost&&(ht=!0)),at.sprite.rotation.y=be,at.sprite.visible=!0,at.shadow.visible=!0,q++,re<j&&(j=re,ot=at.kit+"-"+at.index+":"+ve),at.frame!==ve||at.m.map!==_e.t){at.m.map||(at.m.needsUpdate=!0),at.m.map=_e.t;let{left:le,right:ee,top:fe,bottom:He}=$,H=at.g.attributes.uv;H.setXY(0,le,fe),H.setXY(1,ee,fe),H.setXY(2,le,He),H.setXY(3,ee,He),H.needsUpdate=!0,at.frame=ve,at.atlas=$.page}let jt=typeof k=="function"?k(at.x,at.z):k??[.84,.81,.82];at.m.color.setRGB(...at.p.shade.map((le,ee)=>fd.clamp(le*jt[ee],0,1.4)))}l&&(e.dataset.guardDetail=ht?"high":"base"),e.dataset.guardDetailKinds=[...Ft].join(","),e.dataset.guardVisible=String(q),e.dataset.guardNearest=ot||"",e.dataset.guardFailed=String(J)}function W(){let k={};for(let Z of s)k[Z.kit]=(k[Z.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(k)}return{add:E,tick:B,mount:W,posts:s}}var ob=new Map([["cabinet/-1/-1.93/8.52",[-1.48,8.52]],["cabinet/1/1.93/8.52",[1.48,8.52]],["yard/1/10.93/-14.88",[12.28,-14.88]],["southCourt:s:33.1/-1/31.17/18.70",[31.17,16.1]],["southCourt:s:33.1/1/35.03/18.70",[35.03,16.1]],["archiveCourt:n:31.1/-1/33.03/-44.74",[33.03,-42.64]],["archiveCourt:n:31.1/1/29.17/-44.74",[29.17,-42.64]],["chamberCourt/1/67.44/-15.51",[67.44,-17.61]],["upperCourt:n:75.24/-1/77.17/-95.54",[77.17,-92.94]],["upperCourt:n:75.24/1/73.31/-95.54",[73.31,-92.94]],["cross/1/139.04/-22.33",[138.51,-21.8]],["screen/1/242.77/-53.90",[243.3,-54.43]],["shinCourt/-1/242.77/-90.57",[243.3,-90.04]],["shinCourt/1/246.63/-90.57",[246.1,-90.04]],["waitingGarden:e:-131.2/-1/285.78/-129.27",[288.38,-129.27]],["waitingGarden:e:-131.2/1/285.78/-133.13",[288.38,-133.13]],["waitingCourt:e:-124/-1/285.78/-122.07",[287.13,-122.07]],["waitingCourt:e:-124/1/285.78/-125.93",[287.13,-125.93]],["formal-162:-32.900000000000006/-1/160.07/-32.12",[161.55,-33.6]],["formal-162:-32.900000000000006/1/163.93/-32.12",[165.41,-33.6]],["inner-gate/-1/160.07/7.22",[160.07,6.47]],["inner-gate/1/163.93/7.22",[163.93,6.47]],["taihe-gate/-1/160.07/397.22",[160.07,396.47]],["taihe-gate/1/163.93/397.22",[163.93,396.47]],["princes:side-1/1/412.59/111.15",[413.34,111.15]],["princes:side-2/1/435.41/111.15",[434.66,111.15]]]);function I1(n,t,e,i){return ob.get(`${n}/${t}/${e.toFixed(2)}/${i.toFixed(2)}`)??[e,i]}function z1(n,t){return(e,i,s,r,o,a)=>{let c;for(let[l,h,u]of n){let m=e-l,d=i-u;if(Math.abs(m)>=.9||Math.abs(d)>=.9)continue;let x=m*m+d*d;if(!(x>=.81)&&(c??=t(e,i,s),!(Math.abs(h-c)>=.55))){if(a===s&&Number.isFinite(r)&&Number.isFinite(o)){let _=r-l,g=o-u,p=_*_+g*g;if(p<.81&&x>=p&&Math.abs(h-t(r,o,s))<.55)continue}return!1}}return!0}}var Od=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function qo(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Od(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function Yo(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Od(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Od(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Ac(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function L1(n){let t=qo(n),e=n.map(s=>Yo(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,h=s-a.x,u=r-a.z,m=h*c+u*l,d=h*l-u*c;return m>=-(a.trimStart?0:.78)-o&&m<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(d)<=Ac(a)+o})}function D1(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var ab="#38575b",mu="#527875",Or="#cfb286",er="#e6d3ac",gu="#b77f6d",cb="#495975";function Bd(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?cb:ab,r.fillRect(0,0,i,s);let o=(d,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(d,d,i-d*2,s-d*2)};for(let[d,x,_]of[[4,er,3],[11,Or,5],[19,mu,10],[28,gu,4],[33,er,1.8],[39,Or,2],[49,er,1.2]])o(d,x,_);function a(d,x,_,g,p,A=0){r.beginPath(),r.ellipse(d,x,_,g,0,0,Math.PI*2),r.fillStyle=p,r.fill(),A&&(r.strokeStyle=Or,r.lineWidth=A,r.stroke())}function c(d,x,_,g,p){r.save(),r.translate(d,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-g*.88,-g*.85,-g*.69,-g*1.72,0,-g*1.97),r.bezierCurveTo(g*.76,-g*1.67,g*.8,-g*.67,0,0),r.fillStyle=p,r.fill(),r.lineWidth=1.5,r.strokeStyle=Or,r.stroke(),r.beginPath(),r.moveTo(0,-g*.4),r.quadraticCurveTo(g*.13,-g,g*.025,-g*1.65),r.strokeStyle=er,r.lineWidth=1,r.stroke(),r.restore()}function l(d,x,_){for(let g=0;g<8;g++)c(d,x,g*Math.PI/4,_,[er,mu,gu,mu][g%4]);for(let g=0;g<6;g++)c(d,x,g*Math.PI/3+.15,_*.63,g%2?gu:Or);a(d,x,_*.24,_*.24,Or,1.7),a(d,x,_*.1,_*.1,er)}function h(d,x,_,g=1){r.save(),r.translate(d,x),r.rotate(_),r.scale(g,g),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Or,r.lineWidth=3,r.stroke(),c(41,8,.95,13,mu),c(55,4,2.4,10,gu),c(23,23,2.2,10,er),r.restore()}let u=(d,x,_,g,p=23)=>{r.beginPath(),r.roundRect(d,x,_,g,[p,p,p,p]),r.strokeStyle=er,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){u(88,56,i-176,s-112,42),h(136,128,-.18,1.7),h(i-136,128,Math.PI+.18,1.7),h(239,120,.72,.92),h(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let d of[70,i-70])for(let x of[81,s-81])l(d,x,9.5)}else{u(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let d=0;d<4;d++){let x=d*Math.PI/2;h(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let d of[75,437])for(let x of[75,437])l(d,x,12)}for(let d=0;d<11e3;d++){let x=Math.sin(d*51.41+4.2)*9754.012%1,_=Math.sin(d*13.8+9)*5347.58%1;r.fillStyle=d%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(_)*s,d%4*.52+.36,d%3*.65+.55)}let m=new un(e);return m.colorSpace=Ce,m.anisotropy=4,m}function lb(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let h=a-r,u=c-o,m=Math.hypot(h,u);if(m<5e-4)return;let d=-u/m,x=h/m,_=5,g=(p,A,M)=>{let b=p*2*Math.PI/_;return[A+d*l*Math.cos(b),M+x*l*Math.cos(b),l*Math.sin(b)]};for(let p=0;p<_;p++)t(g(p,r,o),g(p+1,r,o),g(p,a,c),g(p+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let h=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(h)),a*.14+.153*Math.sin(h)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ve;return s.setAttribute("position",new pe(n,3)),s.computeVertexNormals(),s}function U1({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=Bd(!0),c=Bd(),l=Bd(!1,!0),h=[c,l].map(R=>i("#eadcc4",R,.83,.03,{emissive:"#d6c6ab",emissiveMap:R,emissiveIntensity:.42})),u=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),m=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),d=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=i("#b7b7a3",r,.9),g=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),p=i("#9f826b",s,.86),A=lb();function M(R,L,z,T,E,B=3.35,{trim:W=!0,steps:k=!0,blush:Z=!1}={}){let q=Math.hypot(z-R,T-L);if(q<2.1)return;let J=Math.atan2(L-T,z-R),ot=Math.cos(J),j=Math.sin(J),ht=(ft,Mt)=>[R+ot*ft+j*Mt,L-j*ft+ot*Mt],lt=(ft,Mt,Ft,at,Ht,Yt,Zt)=>{let[re,be]=ht(ft,Ft);n(re,Mt,be,at,Ht,Yt,Zt,J)},Et=Math.max(1,Math.ceil(q/2.83)),Rt=q/Et,Dt=E*2;for(let ft=0;ft<Et;ft++){let Mt=(ft+.5)*Rt;lt(Mt,B-.032,0,Rt-.062,.053,Dt-.08,h[ft%2]),lt(ft*Rt+.046,B-.13,0,.146,.212,Dt+.12,x),lt(ft*Rt+.046,B-.237,0,.093,.037,Dt+.1,g);for(let Ft of[-1,1]){let at=Ft*(E-.094),Ht=Math.min(.59,(Rt-.35)*.27);lt(Mt,B-.2,at,Rt-.17,.225,.07,u);for(let Yt of[-1,1])lt(Mt+Yt*(Rt*.5-.176),B-.36,at,.103,.38,.2,d),lt(Mt+Yt*(Rt*.5-.176),B-.503,at,.168,.085,.23,g);if(W)for(let Yt of[-1,0,1]){let[Zt,re]=ht(Mt+Yt*Ht,at);t(Zt,B-.495,re,Ht*.89,.158,.52,g,J,A)}}}for(let ft of[-1,1]){let Mt=ft*(E+.006);lt(q/2,B-.087,Mt,q-.08,.075,.103,g),lt(q/2,B-.34,Mt,q-.1,.076,.112,Z?m:x),W&&lt(q/2,B-.598,Mt,q-.16,.053,.088,p)}}function b(R,L,z=3.38,T=!1){n(R,.133,L,.39,.244,.39,_),e(R,(z+.24)*.5,L,.124,z-.24,T?d:m),n(R,z-.16,L,.31,.167,.35,x),n(R,z-.035,L,.39,.085,.42,g)}function F(R,L,z,T,E=3.35){let B=Math.min(z-.21,1.56),W=2*B;n(R,E-.032,L,W,.053,W,h[0]);for(let[k,[Z,q,J]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(R+Z*B,E-.084,L+q*B,W+.07,.08,.105,g,J),!T[k]){n(R+Z*(z-.22),E-.18,L+q*(z-.22),2*z-.43,.22,.11,u,J);for(let ot of[-1,0,1])t(R+Z*(z-.25)+q*ot*.67,E-.37,L+q*(z-.25)-Z*ot*.67,.61,.151,.48,g,J,A)}}return{segment:M,column:b,corner:F,finish:{stone:[_],red:[m],wood:[p],cool:[d,x],paint:[...h,u,g]}}}function N1({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,g,p)=>s[x].push(..._,...g,...p),o=(x,_,g,p,A)=>{r(x,_,g,p),r(x,p,g,A)},a=Math.PI*2,c=(x,_,g)=>[Math.cos(_)*x,g,Math.sin(_)*x];function l(x,_,g=6,p=Math.PI/6){for(let A=1;A<_.length;A++)for(let M=0;M<g;M++){let b=M*a/g+p,F=(M+1)*a/g+p,[R,L]=_[A-1],[z,T]=_[A];o(x,c(L,b,R),c(T,b,z),c(L,F,R),c(T,F,z))}for(let[A,[M,b]]of _.entries())if(A===0||A===_.length-1)for(let F=0;F<g;F++){let R=c(b,F*a/g+p,M),L=c(b,(F+1)*a/g+p,M);A===0?r(x,[0,M,0],R,L):r(x,[0,M,0],L,R)}}function h(x,_,g,p,A=5){let M=g.map((B,W)=>B-_[W]),b=Math.hypot(...M);if(b<1e-4)return;for(let B=0;B<3;B++)M[B]/=b;let F=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(B,W)=>[B[1]*W[2]-B[2]*W[1],B[2]*W[0]-B[0]*W[2],B[0]*W[1]-B[1]*W[0]],L=R(M,F),z=Math.hypot(...L);for(let B=0;B<3;B++)L[B]/=z;let T=R(M,L),E=(B,W)=>W.map((k,Z)=>k+p*(L[Z]*Math.cos(B*a/A)+T[Z]*Math.sin(B*a/A)));for(let B=0;B<A;B++)o(x,E(B,_),E(B+1,_),E(B,g),E(B+1,g))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let u=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,g=(x+1)*a/6+Math.PI/6;h("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let p=(A,M)=>{let b=c(u,_,M),F=c(u,g,M),R=b.map((L,z)=>L+(F[z]-L)*A);return R[0]*=1.006,R[2]*=1.006,R};for(let[A,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let b=(A+M)/2;h("metal",p(A,2.84),p(b,2.97),.009,4),h("metal",p(b,2.97),p(M,2.84),.009,4),h("metal",p(A,2.84),p(b,2.74),.009,4),h("metal",p(b,2.74),p(M,2.84),.009,4)}for(let[A,M,b]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])h("metal",p(A,2.24),p(A,b),.009,4),h("metal",p(A,b),p(M,2.24),.009,4);for(let[A,M,b,F]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])h("gold",c(b,_,A),c(F,_+.12,M),.049),h("metal",c(b-.014,_,A+.022),c(F-.017,_+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,g=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let p=1;p<g.length;p++){let[A,M]=g[p],[b,F]=g[p-1];h("gold",c(b,_,F),c(A,_,M),p<4?.031:.034,6)}}let m={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},d=Object.entries(s).map(([x,_])=>{let g=new Ve,p=[];for(let A=0;A<_.length;A+=3)p.push(_[A]+_[A+2],_[A+1]);return g.setAttribute("position",new pe(_,3)),g.setAttribute("uv",new pe(p,2)),g.computeVertexNormals(),[g,m[x]]});return(x,_,g=0)=>{for(let[p,A]of d)n(x,g,_,.86,.86,.86,A,0,p)}}function F1({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(u,m,d,x,_)=>i[u].push(...m,...d,...x,...x,...d,..._),r=(u,m,d)=>[Math.cos(m)*u,d,Math.sin(m)*u],o=Math.PI*2;function a(u,m,d=6,x=Math.PI/6){for(let _=1;_<m.length;_++)for(let g=0;g<d;g++){let p=g*o/d+x,A=(g+1)*o/d+x,[M,b]=m[_-1],[F,R]=m[_];s(u,r(b,p,M),r(R,p,F),r(b,A,M),r(R,A,F))}}function c(u,m,d,x,_=5){let g=d.map((z,T)=>z-m[T]),p=Math.hypot(...g);if(p<1e-4)return;for(let z=0;z<3;z++)g[z]/=p;let A=Math.abs(g[1])<.9?[0,1,0]:[1,0,0],M=(z,T)=>[z[1]*T[2]-z[2]*T[1],z[2]*T[0]-z[0]*T[2],z[0]*T[1]-z[1]*T[0]],b=M(g,A),F=Math.hypot(...b);for(let z=0;z<3;z++)b[z]/=F;let R=M(g,b),L=(z,T)=>T.map((E,B)=>E+x*(b[B]*Math.cos(z*o/_)+R[B]*Math.sin(z*o/_)));for(let z=0;z<_;z++)s(u,L(z,m),L(z+1,m),L(z,d),L(z+1,d))}for(let u=0;u<5;u++)for(let m=0;m<8;m++){let d=m*o/8,x=(m+1)*o/8,_=g=>[u%2?0:Math.cos(g)*.018,-.028-u*.049+Math.sin(g)*.033,u%2?Math.cos(g)*.018:0];c("frame",_(d),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let u=0;u<6;u++){let m=u*o/6+Math.PI/6,d=(u+1)*o/6+Math.PI/6;c("frame",r(.289,m,-.967),r(.324,m,-.353),.023),c("gilt",r(.313,m,-.94),r(.345,m,-.389),.0085);let x=(b,F,R=.324)=>{let L=r(R,m,F),z=r(R,d,F);return L.map((T,E)=>T+(z[E]-T)*b)};for(let[b,F]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(b+F)*.5;c("gilt",x(b,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(F,-.345),.006,4),c("gilt",x(b,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(F,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let b=1;b<_.length;b++)c("gilt",r(_[b-1][0],m,_[b-1][1]),r(_[b][0],m,_[b][1]),.015,5);let[g,p,A]=r(.423,m,-.383),M=b=>[g,b,A];c("thread",M(p),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let b=0;b<5;b++)c("thread",[g+Math.cos(b*o/5)*.021,-1.272,A+Math.sin(b*o/5)*.021],[g+Math.cos(b*o/5)*.024,-1.309,A+Math.sin(b*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},h=Object.entries(i).map(([u,m])=>{let d=new Ve,x=[];for(let _=0;_<m.length;_+=3)x.push(m[_]+m[_+2],m[_+1]);return d.setAttribute("position",new pe(m,3)),d.setAttribute("uv",new pe(x,2)),d.computeVertexNormals(),[d,l[u]]});return(u,m,d=3.98)=>{for(let[x,_]of h)n(u,d,m,.89,.89,.89,_,0,x)}}var hb={paving:["paving","#b0a695","#898478",.59,.88,4.9],stone:["stone","#b1a08a","#938f87",.47,.84,2.1],plaster:["limewash","#c6b7a3","#b29e8a",.67,.95,3.8],oxide:["limewash","#a46b55","#b29e8a",.42,.9,3.8],lacquer:["lacquer","#946057","#876a58",.46,.75,2.7],timber:["lacquer","#745e4c","#876a58",.41,.84,3.1],coolWood:["lacquer","#657974","#876a58",.24,.84,2.5],slate:["ceramic","#66706e","#707d7c",.48,.76,2.9],glazed:["ceramic","#bb914e","#707d7c",.3,.65,2.5]},O1={day:{sky:["#8e9db0","#b1b8bd","#d3c5ae","#a19588","#686878"],fog:"#adb0b3",hemi:"#eee5d8",ground:"#938270",sun:"#fff0cd",ambient:"#e9d4bf",power:1.75,hemiPower:1.43,ambientPower:.26,near:.58,exposure:1.12,lamp:.18,guard:[.96,.935,.912],sunAt:[-15,24,12],plant:"#b9b6a4"},dusk:{sky:["#626a8a","#8d8193","#e5b29a","#9b7c88","#53566d"],fog:"#8c8190",hemi:"#ddd0d6",ground:"#76636e",sun:"#ffc58e",ambient:"#b8a7b9",power:1.28,hemiPower:1.13,ambientPower:.22,near:.47,exposure:1.12,lamp:.59,guard:[.87,.8,.83],sunAt:[-17,12,8],plant:"#9892a2"},night:{sky:["#233251","#3a4965","#68708b","#4a4b67","#353950"],fog:"#475670",hemi:"#aab9da",ground:"#675f72",sun:"#a0afd2",ambient:"#c0b9d1",power:.56,hemiPower:.87,ambientPower:.21,near:.38,exposure:1.16,lamp:1,guard:[.7,.74,.85],sunAt:[-12,21,10],plant:"#777e99"}},ub={plaza:1,royal:.9,ladies:.54,residence:.48,garden:.27,service:0},zi=1024,fb=Math.PI*2,Br=(n,t)=>(n-t.x0)*zi/(t.x1-t.x0),kr=(n,t)=>(n-t.z0)*zi/(t.z1-t.z0);function kd(n,t,e,i,s=0){n.fillStyle=i,n.fillRect(Br(e.x0-s,t),kr(e.z0-s,t),Br(e.x1+s,t)-Br(e.x0-s,t),kr(e.z1+s,t)-kr(e.z0-s,t))}function db({bounds:n,grounds:t,legacyCover:e=[],extra:i=[],lamps:s=[]}){let r=document.createElement("canvas");r.width=r.height=zi;let o=r.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,0,85)",o.fillRect(0,0,zi,zi);for(let u of[...i,...t.courts]){let m=Math.round((ub[u.style]??.36)*255);kd(o,n,u.b,`rgb(0,0,${m})`,1.5)}o.globalCompositeOperation="lighter";let a=qo(t.galleries);for(let u of a.values())kd(o,n,{x0:u.x-u.r,z0:u.z-u.r,x1:u.x+u.r,z1:u.z+u.r},"rgb(187,0,0)");for(let u of t.galleries){let m=Yo(u,a);if(m.L<.56)continue;let d=(m.a-m.x)/m.L,x=(m.b-m.z)/m.L,_=Ac(m),g=m.trimStart?0:.73,p=m.trimEnd?0:.73,A=[[m.x-d*g-x*_,m.z-x*g+d*_],[m.a+d*p-x*_,m.b+x*p+d*_],[m.a+d*p+x*_,m.b+x*p-d*_],[m.x-d*g+x*_,m.z-x*g-d*_]];o.fillStyle="rgb(187,0,0)",o.beginPath();for(let[M,[b,F]]of A.entries())o[M?"lineTo":"moveTo"](Br(b,n),kr(F,n));o.closePath(),o.fill()}for(let u of e)kd(o,n,u,"rgb(173,0,0)");for(let[u,m,d,x=1]of s){let _=Br(u,n),g=kr(m,n),p=Br(u+d,n)-_,A=kr(m+d,n)-g;o.save(),o.translate(_,g),o.scale(p,A);let M=o.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,`rgba(0,239,0,${x})`),M.addColorStop(.38,`rgba(0,168,0,${x*.72})`),M.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=M,o.beginPath(),o.arc(0,0,1,0,fb),o.fill(),o.restore()}let c=o.getImageData(0,0,zi,zi).data,l=new un(r);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=ri,l.magFilter=ri;function h(u,m){let d=Math.max(0,Math.min(zi-1.00001,Br(u,n)-.5)),x=Math.max(0,Math.min(zi-1.00001,kr(m,n)-.5)),_=Math.floor(d),g=Math.floor(x),p=d-_,A=x-g,M=(g*zi+_)*4;return[0,1,2].map(b=>((c[M+b]*(1-p)+c[M+4+b]*p)*(1-A)+(c[M+zi*4+b]*(1-p)+c[M+zi*4+4+b]*p)*A)/255)}return{texture:l,sample:h}}function pb(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);for(let[a,c]of[0,.28,.49,.59,1].entries())i.addColorStop(c,n.sky[a]);e.fillStyle=i,e.fillRect(0,0,512,256);let s=174,r=()=>(s=1664525*s+1013904223>>>0)/4294967296;for(let a=0;a<130;a++){let c=r()*512,l=56+r()*74,h=16+r()*53,u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,a%5?"#fff3df08":"#75839c13"),u.addColorStop(1,"#ffffff00"),e.save(),e.translate(c,l),e.scale(h,2+r()*7),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}let o=new un(t);return o.colorSpace=Ce,o.mapping=Qs,o}function B1(n,t,e,i,{phase:s="day",enabled:r=!0}={}){let o=O1[s]??O1.day,a={value:0},c={value:o.lamp},l={value:null},h={value:new ke},u=new Map,m=[],d=e.querySelector("#finish-compare"),x=r,_=!1,g=null,p=null,A=null,M=null,b=[.84,.81,.82],F=new Map;function R(q,J){for(let ot of J.flat().filter(Boolean))u.has(ot)||u.set(ot,q)}function L(q){q&&!m.some(J=>J[0]===q)&&m.push([q,q.emissiveIntensity])}function z(q,J,ot){let j=hb[J],ht=j??["paving","#ffffff","#898478",0,.86,5],lt=q.onBeforeCompile;q.onBeforeCompile=function(Et,Rt){lt&&lt.call(q,Et,Rt),Object.assign(Et.uniforms,{courtActive:a,courtLampPower:c,courtField:l,courtBounds:h,courtColor:{value:new kt(ht[1])},courtReference:{value:new kt(ht[2])},courtDetail:{value:ot[ht[0]]},courtValues:{value:new Q(ht[3],ht[4],1/ht[5])},courtRole:{value:J==="plaster"||J==="oxide"?1:J==="paving"?2:J==="grass"?3:0}}),Et.vertexShader=`varying vec3 vCourtWorld;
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
    #include <opaque_fragment>`)},q.customProgramCacheKey=()=>"palace-finish-registered-v1",q.needsUpdate=!0}function T(){if(!p||!_)return;a.value=x?1:0,e.dataset.palaceFinish=x?"ready":"original",d&&(d.setAttribute("aria-pressed",String(x)),d.textContent=x?"\u041D\u043E\u0432\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435":"\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435");let{hemi:q,ambient:J,moon:ot,interior:j,warm:ht,outdoor:lt}=p,Et=o;if(x){t.background=M,t.fog.color.set(Et.fog),n.toneMappingExposure=Et.exposure,q.color.set(Et.hemi),q.groundColor.set(Et.ground),q.intensity=Et.hemiPower,J.color.set(Et.ambient),J.intensity=Et.ambientPower,ot.color.set(Et.sun),ot.intensity=Et.power,j.intensity=Et.near,ht.intensity=Et.near*.69,lt.intensity=0;for(let[Rt,Dt]of m)Rt.emissiveIntensity=Dt*(.25+.85*Et.lamp)}else{t.background=A.bg,t.fog.color.copy(A.fog),n.toneMappingExposure=A.exposure;for(let[Dt,{color:ft,ground:Mt,power:Ft}]of Object.entries(A.lights)){let at=p[Dt];at.color.copy(ft),Mt&&at.groundColor.copy(Mt),at.intensity=Ft}lt.intensity=e.dataset.groundsZone?.84:0,ot.position.copy(A.sunPosition),ot.target.position.copy(A.sunTarget);let Rt=ot.shadow.camera;Object.assign(Rt,A.shadow),Rt.updateProjectionMatrix(),ot.target.updateMatrixWorld(!0),n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0);for(let[Dt,ft]of m)Dt.emissiveIntensity=ft}B=null}async function E(q,J){p=J,A={bg:t.background,fog:t.fog.color.clone(),exposure:n.toneMappingExposure,sunPosition:p.moon.position.clone(),sunTarget:p.moon.target.position.clone(),shadow:Object.fromEntries(["left","right","bottom","top","near","far"].map(ot=>[ot,p.moon.shadow.camera[ot]])),lights:Object.fromEntries(Object.entries(p).map(([ot,j])=>[ot,{color:j.color.clone(),ground:j.groundColor?.clone(),power:j.intensity}]))},e.dataset.palaceFinish="loading";try{let ot=Object.fromEntries(await Promise.all(["paving","stone","limewash","lacquer","ceramic"].map(async ht=>{let lt=await i.loadAsync("./textures/guard-pilot/"+ht+".webp");return lt.colorSpace=Ce,lt.wrapS=lt.wrapT=Bn,lt.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),[ht,lt]})));g=db(q),l.value=g.texture;let j=q.bounds;h.value.set(j.x0,j.z0,1/(j.x1-j.x0),1/(j.z1-j.z0));for(let[ht,lt]of u)z(ht,lt,ot);M=pb(o),_=!0,T(),e.dataset.palaceMaterialCount=String(u.size),e.dataset.palaceLightPhase=s,d&&new URLSearchParams(location.search).get("preview")==="finish"&&(d.hidden=!1,d.onclick=()=>{x=!x,T()})}catch(ot){e.dataset.palaceFinish="fallback",console.warn("Palace surfaces kept in their original finish.",ot)}}let B=null;function W(q,J){if(!_||!x)return;let ot=p.moon,j=Math.round(q/10)*10,ht=Math.round(J/10)*10;if(B?.[0]===j&&B?.[1]===ht)return;B=[j,ht];let[lt,Et,Rt]=o.sunAt;if(ot.position.set(j+lt,Et,ht+Rt),ot.target.position.set(j,0,ht),ot.target.updateMatrixWorld(!0),n.shadowMap.enabled){let Dt=ot.shadow.camera;Dt.left=-17,Dt.right=17,Dt.bottom=-17,Dt.top=17,Dt.near=.5,Dt.far=57,Dt.updateProjectionMatrix(),n.shadowMap.needsUpdate=!0}}function k(q,J){if(!_||!x)return b;let ot=q+":"+J;if(F.has(ot))return F.get(ot);let[j,ht]=g.sample(q,J),lt=ht*o.lamp,Et=o.guard.map((Rt,Dt)=>Math.min(1.15,Rt*(1-j*[.235,.218,.193][Dt])+lt*[.26,.15,.06][Dt]));return F.set(ot,Et),Et}function Z(){return _&&x?o.plant:"#b7bcc5"}return{register:R,fixture:L,start:E,update:W,tone:k,plantColor:Z,isActive:()=>_&&x}}var Zo=Math.PI*2,Gr=2.399963,mb=[new kt("#736451"),new kt("#7e6a56"),new kt("#6d5f50"),new kt("#80705f")],gb=[new kt("#364c34"),new kt("#516645"),new kt("#627250"),new kt("#455940"),new kt("#344632"),new kt("#757c52")],WE=[new kt("#374f46"),new kt("#4c6250"),new kt("#536c56"),new kt("#3c5647"),new kt("#30473d")],k1=[new kt("#4b6141"),new kt("#697b48"),new kt("#566a44"),new kt("#768455")],xb=[new kt("#a96375"),new kt("#c78191"),new kt("#e0b0af"),new kt("#c77b8b")],_b=[new kt("#606c50"),new kt("#738258"),new kt("#57684c"),new kt("#8c8d60")],ge=(n,t,e)=>new Q(n,t,e),yb=(n,t,e)=>n+(t-n)*e,Gd=(n,t,e)=>n.clone().lerp(t,e);function nr(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function Hr(n){let t=n|0;return()=>nr(++t)}var G1=[0,0],V1=[0,1],H1=[1,0],vb=[1,1],Vr=class{constructor(){this.p=[],this.c=[],this.uv=[]}tri(t,e,i,s=gb[0],r=1,o=G1,a=V1,c=H1){this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z),this.uv.push(...o,...a,...c);for(let l=0;l<3;l++)this.c.push(s.r*r,s.g*r,s.b*r)}quad(t,e,i,s,r,o=1,a=G1,c=V1,l=H1,h=vb){this.tri(t,e,i,r,o,a,c,l),this.tri(i,e,s,r,o,l,c,h)}geom(t=!1){let e=new Ve;if(e.setAttribute("position",new pe(this.p,3)),e.setAttribute("color",new pe(this.c,3)),e.setAttribute("uv",new pe(this.uv,2)),e.computeVertexNormals(),t){let i=e.getAttribute("normal"),s=new Map,r=[];for(let o=0;o<i.count;o++){let a=this.p.slice(3*o,3*o+3).map(c=>Math.round(c*1e5)).join(",");s.has(a)||s.set(a,ge(0,0,0)),s.get(a).add(ge(i.getX(o),i.getY(o),i.getZ(o))),r.push(a)}for(let o=0;o<i.count;o++){let a=s.get(r[o]).clone().normalize().multiplyScalar(.82);a.addScaledVector(ge(i.getX(o),i.getY(o),i.getZ(o)),.18).normalize(),i.setXYZ(o,a.x,a.y,a.z)}i.needsUpdate=!0}return e.computeBoundingBox(),e.computeBoundingSphere(),e}};function Mb(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=Hr(321);t.lineCap="round";for(let s=0;s<39;s++){let r=(s+.6)/40,o=229-193*r,a=s%3*.74;for(let c of[-1,1]){let l=(29+25*Math.sin(r*Math.PI)-r*18)*(.68+.44*e()),h=64+c*(7+e()*l),u=o-6-e()*(22+22*r),m=Math.floor(192+60*e());t.strokeStyle=`rgba(${m},${m},${Math.round(m*.94)},${.42+e()*.56})`,t.lineWidth=1.36+e()*1.5,t.beginPath(),t.moveTo(64+c*e()*4,o+a),t.quadraticCurveTo(64+c*l*.62,o-4,h,u),t.stroke()}}t.strokeStyle="rgba(151,141,108,.94)",t.lineWidth=1.6,t.beginPath(),t.moveTo(64,239),t.quadraticCurveTo(67,132,64,27),t.stroke();let i=new un(n);return i.colorSpace=Ce,i.anisotropy=4,i}function bb(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=Hr(333);t.fillStyle="#eee6d4",t.fillRect(0,0,n.width,n.height);for(let s=0;s<360;s++){let r=e()*128,o=e()*256,a=8+e()*46;t.strokeStyle=s%4?"#5e4d3852":"#fff9e88a",t.lineWidth=.25+e()*1.55,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+(e()-.5)*5,o+a*.32,r+(e()-.5)*5,o+a*.73,r+(e()-.5)*4,o+a),t.stroke()}let i=new un(n);return i.colorSpace=Ce,i.wrapS=i.wrapT=Bn,i.anisotropy=4,i}function Cc(n,t,e,i,s,r=mb){let o=t.at(-1).clone().sub(t[0]).normalize(),a=Math.abs(o.y)>.8?ge(0,0,1):ge(0,1,0),c=[];for(let l=0;l<t.length;l++){let h=t[Math.min(t.length-1,l+1)].clone().sub(t[Math.max(0,l-1)]).normalize(),u=h.clone().cross(a).normalize(),m=h.clone().cross(u).normalize();c.push(Array.from({length:i},(d,x)=>{let _=x*Zo/i,g=e[l]*(.86+.25*nr(s*17+x*11+(l?s:0)));return t[l].clone().addScaledVector(u,g*Math.cos(_)).addScaledVector(m,g*Math.sin(_))}))}for(let l=0;l<c.length-1;l++)for(let h=0;h<i;h++){let u=(h+1)%i,m=r[(s+h*3)%r.length],d=.83+.24*nr(s+h*5),x=h/i,_=(h+1)/i,g=t[l].y*.53,p=t[l+1].y*.53;n.quad(c[l][h],c[l][u],c[l+1][h],c[l+1][u],m,.96+.1*(d-.85),[x,g],[_,g],[x,p],[_,p])}for(let l=0;l<i;l++)n.tri(c.at(-1)[l],c.at(-1)[(l+1)%i],t.at(-1),r[0],.78)}function W1(n,t,e,i,s,r,o,a,c=!1){let l=a?6:3;for(let h=0;h<l;h++){let u=i+h*Gr+.41*o(),m=Math.cos(u),d=Math.sin(u),x=e*(.48+o()*.68),_=x*(.12+o()*.18),g=t.x+(o()-.5)*e*.35,p=t.y+(o()-.56)*e*.3,A=t.z+(o()-.5)*e*.35,M=x*(.13+o()*.29),b=s[Math.floor(o()*s.length)],F=ge(g-m*x*.21,p-M*.28,A-d*x*.21),R=ge(g+m*x*.38,p+M*.32,A+d*x*.38),L=ge(g+m*x,p+M,A+d*x);if(c){let z=_*1.46,T=(o()-.5)*z*.93,E=ge(F.x-d*z*.44,F.y+T*.3,F.z+m*z*.44),B=ge(F.x+d*z*.44,F.y-T*.3,F.z-m*z*.44),W=ge(R.x-d*z,R.y+T,R.z+m*z),k=ge(R.x+d*z,R.y-T,R.z-m*z),Z=ge(L.x-d*z*.63,L.y+T*.4,L.z+m*z*.63),q=ge(L.x+d*z*.63,L.y-T*.4,L.z-m*z*.63);n.quad(E,B,W,k,b,r,[0,0],[1,0],[0,.49],[1,.49]),n.quad(W,k,Z,q,b,r,[0,.49],[1,.49],[0,1],[1,1])}else n.quad(F,ge(R.x-d*_,R.y-.032,R.z+m*_),ge(R.x+d*_,R.y+.018,R.z-m*_),L,b,r),a&&n.tri(F,ge(R.x-d*_*.16,R.y+_*.93,R.z+m*_*.16),L,b,r*1.1)}}function Sb(n,t,e,i,s,r,o,a,c=!1){let l=Hr(o),h=a?c?28:25:c?11:10;for(let u=0;u<h;u++){let m=u*Gr+l()*.7,d=2*l()-1,x=Math.pow(l(),.33),_=Math.sqrt(1-d*d)*x,g=ge(t.x+e*Math.cos(m)*_,t.y+i*d*x,t.z+s*Math.sin(m)*_),p=(.155+.25*l())*Math.sqrt(e*s)*1.5;W1(n,g,p,m,r,.82+.31*((d+1)*.5),l,a,c)}}function Vd(n,t,e,i,s,r,o,a=!1){let c=Hr(r),l=o?8:5,h=new kt(a?"#c3d6c6":"#d7dbc5"),u=new kt("#e5dfc9");for(let m=0;m<l;m++){let d=m*Gr+c()*.8,x=Math.cos(d),_=Math.sin(d),g=m===0?0:Math.sqrt(m/l)*(.69+c()*.24),p=t.x+e*x*g,A=t.y+(c()-.53)*i*1.14,M=t.z+s*_*g,b=e*(.51+c()*.32),F=(a?.74:.61)*s*(.52+c()*.51),R=.4+c()*.49,L=-_,z=x,T=i*(.23+c()*.28),E=4,B=3,W=h.clone().lerp(u,.15+.46*c()),k=[];for(let Z=0;Z<=B;Z++){let q=Z/B,J=q*2-1;for(let ot=0;ot<=E;ot++){let j=ot/E,ht=j*2-1,lt=(1-ht*ht)*T+Math.sin(ot*1.77+m*3.1)*.025;k.push([ge(p+x*b*ht+L*F*J*Math.cos(R),A+F*J*Math.sin(R)+lt,M+_*b*ht+z*F*J*Math.cos(R)),[m%2?j:1-j,q]])}}for(let Z=0;Z<B;Z++)for(let q=0;q<E;q++){let J=Z*(E+1)+q,[ot,j]=k[J],[ht,lt]=k[J+1],[Et,Rt]=k[J+E+1],[Dt,ft]=k[J+E+2];n.quad(ot,ht,Et,Dt,W,.85+.14*Math.sin(m+r),j,lt,Rt,ft)}}}function wb(n){let t=Hr(n),e=(t()<.5?-1:1)*(.35+t()*.43),i=(t()-.5)*.51,s=[ge(0,-.074,0),ge(.07*e,.37,.025),ge(.25*e,1.1,.18*i),ge(-.22*e,1.83,-.27*i),ge(.42*e,2.5,i*.56),ge(.91*e,3.1,i*.9),ge(.65*e,3.62,i),ge(.58*e,3.84,i*.76)],r=[],o=[];for(let a=0;a<9;a++){let c=2+Math.min(4,Math.floor(a*.62)),l=s[c].clone(),h=a*Gr+n*.061+(t()-.5)*.55,u=Math.cos(h),m=Math.sin(h),d=yb(2.07,.75,a/8)*(.74+t()*.36),x=.29+t()*.54,_=ge(l.x+u*d*.33,l.y+.13,l.z+m*d*.26),g=ge(l.x+u*d*.75,l.y+x*.54,l.z+m*d*.68),p=ge(l.x+u*d,l.y+x,l.z+m*d);r.push({pts:[l,_,g,p],r:[.105-a*.0075,.074-a*.005,.037,.009]});for(let A=0;A<4;A++){let M=Gd(_,p,.3+A*.17),b=h+(A%2?1:-1)*(.42+t()*.98),F=.27+t()*.54,R=ge(M.x+Math.cos(b)*F,M.y+.14+t()*.25,M.z+Math.sin(b)*F);A%2===0&&r.push({pts:[M,Gd(M,R,.56),R],r:[.031,.02,.005]}),o.push({p:R,rx:.41+t()*.31,ry:.15+t()*.19,rz:.35+t()*.26})}}return o.push({p:ge(.56*e,3.94,i),rx:.63,ry:.27,rz:.6}),{pts:s,arms:r,caps:o}}function Eb(n,t){let e=new Vr,i=new Vr,s=wb(n);Cc(e,s.pts,[.255,.204,.167,.136,.111,.075,.042,.016],t?9:5,n);for(let r=0;r<5;r++){let o=r*Zo/5+nr(n)*Zo,a=.43+nr(r+n)*.35,c=ge(Math.cos(o)*a,-.025,Math.sin(o)*a);Cc(e,[ge(0,.27,0),Gd(ge(0,.28,0),c,.58),c],[.14,.074,.012],t?6:3,n+r)}for(let[r,o]of s.arms.entries())(t||r%3===0)&&Cc(e,o.pts,o.r,t?6:4,n+r);for(let[r,o]of s.caps.entries())Vd(i,o.p,o.rx,o.ry,o.rz,n*81+r*19,t);return[e.geom(t),i.geom()]}function Tb(n,t){let e=new Vr,i=new Vr,s=Hr(n),r=(s()-.5)*.49,o=[ge(0,-.055,0),ge(.045,.76,0),ge(r*.53,1.8,.09),ge(r*.97,3.14,-.07),ge(r,4.35,-.1)];Cc(e,o,[.2,.16,.115,.07,.009],t?8:5,n);for(let a=0;a<9;a++){let c=1.05+a*.36,l=Math.pow(1-a/9,.69),h=a<6?4:3;for(let u=0;u<h;u++){let m=a*Gr+u*Zo/h+n*.06,d=(.26+s()*.27)*l,x=Math.cos(m),_=Math.sin(m),g=ge(r*(.3+a*.08)+d*x,c+(s()-.5)*.22,d*_);Cc(e,[ge(r*(.3+a*.08),c-.22,0),g],[.045*l+.014,.008],4,n+u+a),Vd(i,g,.32+.44*l,.37+.17*l,.27+.36*l,n*92+a*77+u*23,t,!0)}}return Vd(i,ge(r,4.23,-.1),.28,.34,.28,n*65,t,!0),[e.geom(t),i.geom()]}function Ab(n,t){let e=new Vr,i=Hr(t);if(n==="shrub")for(let s=0;s<7;s++){let r=s*Gr,o=s*.058;Sb(e,ge(Math.cos(r)*o,.23+i()*.22,Math.sin(r)*o),.22,.19,.24,k1,s*98+t,!0)}else{let s=n==="flower";for(let r=0;r<(s?7:11);r++){let o=r*Gr,a=.055+.2*i(),c=Math.cos(o)*a,l=Math.sin(o)*a,h=(s?.32:.126)+i()*(s?.32:.16),u=Math.cos(o),m=Math.sin(o),d=.012+i()*.013,x=ge(c,0,l),_=ge(c+u*h*.26,h*.56,l+m*h*.26),g=ge(c+u*h*.48,h,l+m*h*.48);if(e.quad(x,ge(_.x-m*d,_.y,_.z+u*d),ge(_.x+m*d,_.y,_.z-u*d),g,_b[r%4]),s){W1(e,_,.14,o,k1,.91,i,!1);for(let p=0;p<6;p++){let A=p*Zo/6+o,M=.035+i()*.025,b=A-.44,F=A+.44,R=ge(g.x+Math.cos(b)*M,g.y+.022,g.z+Math.sin(b)*M),L=ge(g.x+Math.cos(F)*M,g.y+.021,g.z+Math.sin(F)*M),z=ge(g.x+Math.cos(A)*M*1.15,g.y+.031,g.z+Math.sin(A)*M*1.15);e.quad(g,R,L,z,xb[(t+r+p)%4])}}}}return e.geom()}function X1(n,t,e){let i=new Vi({vertexColors:!0,side:tn,roughness:.93}),s=new Vi({map:Mb(),alphaTest:.27,vertexColors:!0,side:tn,roughness:.96}),r=new vs().loadAsync("./textures/planting-v1/pine-spray.webp").then(g=>(g.colorSpace=Ce,g.anisotropy=4,s.map.dispose(),s.map=g,s.needsUpdate=!0,!0)).catch(()=>!1),o=new Vi({map:bb(),vertexColors:!0,roughness:.96});t.register("plain",[i,s,o]);let a=new Map,c=new Map,l=[],h=e?25:19,u=h*h,m=(h+6)**2;function d(g,p,A,M,b){let F=g==="pine"?4:3,R=Math.abs(b|0)%F,L=g+"|"+R+"|"+Math.floor(p/24)+","+Math.floor(A/24);a.has(L)||a.set(L,{kind:g,form:R,spots:[]}),a.get(L).spots.push({x:p,z:A,height:M,index:b})}function x(){let g=new pn,p={pine:0,cypress:0,grass:0,shrub:0,flower:0};for(let{kind:A,form:M,spots:b}of a.values()){let F=A+"|"+M,R=A==="pine"||A==="cypress";if(!c.has(F)){let k=A==="pine"?Eb:Tb;c.set(F,R?[k(M*127+13,!0),k(M*127+13,!1)]:[[Ab(A,M*127+11)]])}let L=c.get(F),z=[];for(let[k,Z]of L.entries()){let q=[];for(let[J,ot]of Z.entries()){let j=new Js(ot,R?J===0?o:J===1?s:i:i,b.length);for(let[ht,lt]of b.entries()){let Et=lt.index*733+Math.round(lt.x*23+lt.z*43),Rt=R?lt.height/(A==="pine"?4.27:4.49):lt.height;g.position.set(lt.x,R?-.055:.014,lt.z),g.rotation.set(0,nr(Et)*Zo,0),g.scale.set(Rt*(.88+.2*nr(Et+18)),Rt,Rt*(.86+.21*nr(Et+61))),g.updateMatrix(),j.setMatrixAt(ht,g.matrix)}j.instanceMatrix.needsUpdate=!0,j.computeBoundingSphere(),j.castShadow=e&&R&&(J===0||k===0),j.receiveShadow=e,j.visible=!R||k===1,n.add(j),q.push(j)}z.push(q)}p[A]+=b.length;let T=Math.min(...b.map(k=>k.x)),E=Math.max(...b.map(k=>k.x)),B=Math.min(...b.map(k=>k.z)),W=Math.max(...b.map(k=>k.z));l.push({x0:T,x1:E,z0:B,z1:W,list:z,tree:R,near:!1})}return p}function _(g,p,A){for(let M of l){let b=Math.max(M.x0-g,0,g-M.x1),F=Math.max(M.z0-p,0,p-M.z1),R=b*b+F*F;if(M.tree){let L=R<(M.near?m:u);M.near=L;for(let z of M.list[0])z.visible=L;for(let z of M.list[1])z.visible=!L&&R<(A+13)**2}else{let L=R<(e?53:37)**2;for(let z of M.list[0])z.visible=L}}}return{record:d,mount:x,tick:_,ready:r}}var Li=.16,Hd=3.54,Cb=n=>n.pavilion?1.14:.68;function Y1(n){let t=Ac(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=Cb(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function Jo(){return{v:[],idx:[],uv:[]}}function Wr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var q1=([n,t,e])=>[n/2.5,-e/2.5];function Z1(n){let t=Y1(n),e={top:Jo(),underside:Jo(),fascia:Jo()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(u,m,d,x=0)=>[r+i*u-s*m,Hd+d-x,o+s*u+i*m],h=0;for(let u=1;u<t.length;u++){let[m,d]=t[u-1],[x,_]=t[u],g=h;h+=Math.hypot(x-m,_-d);let p=M=>[l(a,m,d,M),l(a,x,_,M),l(c,x,_,M),l(c,m,d,M)],A=[[a/2.5,g/2.5],[a/2.5,h/2.5],[c/2.5,h/2.5],[c/2.5,g/2.5]];Wr(e.top,p(0),A),Wr(e.underside,p(Li),A,!0);for(let[M,b,F]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])b||Wr(e.fascia,[l(M,m,d),l(M,x,_),l(M,x,_,Li),l(M,m,d,Li)],[[m,d],[x,_],[x,_-Li],[m,d-Li]],F)}for(let u of[0,t.length-1]){let[m,d]=t[u];Wr(e.fascia,[l(a,m,d),l(c,m,d),l(c,m,d,Li),l(a,m,d,Li)],[[a,0],[c,0],[c,-Li],[a,-Li]],u!==0)}return e}function J1({x:n,z:t,r:e,arms:i}){let s={top:Jo(),underside:Jo(),fascia:Jo()},r=[n,Hd+.68,t],o=c=>[c[0],c[1]-Li,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,h]]of a.entries()){let u=i[c],m=u?Y1({w:u}):[[-e,0],[e,0]];m[0][0]>-e+.001&&m.unshift([-e,0]),m.at(-1)[0]<e-.001&&m.push([e,0]);let d=m.map(([x,_])=>[n+l*e+h*x,Hd+_,t+h*e-l*x]);for(let x=1;x<d.length;x++){let _=d[x-1],g=d[x],p=[_,g,r];Wr(s.top,p,p.map(q1)),Wr(s.underside,p.map(o),p.map(q1),!0),(!u||m[x-1][0]<-u-.745||m[x][0]>u+.745)&&Wr(s.fascia,[_,o(_),o(g),g],[[0,0],[0,Li],[1,Li],[1,0]])}}return s}function Rc(n,t=[]){let e=n.concat(t),i=d=>[...new Set(e.flatMap(x=>[x[d+"0"],x[d+"1"]]))].sort((x,_)=>x-_),s=i("x"),r=i("z"),o=[];if(s.length<2||r.length<2)return o;let a=new Map(s.map((d,x)=>[d,x])),c=new Map(r.map((d,x)=>[d,x])),l=Array.from(r,()=>[]),h=new Int32Array(s.length),u=new Int32Array(s.length);function m(d,x){for(let _ of d){if(!(_.x0<_.x1&&_.z0<_.z1))continue;let g=a.get(_.x0),p=a.get(_.x1);l[c.get(_.z0)].push([x,g,p,1]),l[c.get(_.z1)].push([x,g,p,-1])}}m(n,h),m(t,u);for(let d=0;d<r.length-1;d++){for(let[p,A,M,b]of l[d])p[A]+=b,p[M]-=b;let x=-1,_=0,g=0;for(let p=0;p<s.length;p++){_+=h[p],g+=u[p];let A=(s[p]+s[p+1])/2,M=(r[d]+r[d+1])/2,b=p<s.length-1&&_>0&&g===0;p<s.length-1&&(!(A>s[p]&&A<s[p+1])||!(M>r[d]&&M<r[d+1]))&&(b=n.some(F=>F.x0<A&&A<F.x1&&F.z0<M&&M<F.z1)&&!t.some(F=>F.x0<A&&A<F.x1&&F.z0<M&&M<F.z1)),b&&x===-1&&(x=p),!b&&x!==-1&&(o.push({x0:s[x],x1:s[p],z0:r[d],z1:r[d+1]}),x=-1)}}return o}function $1(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:h,sphere:u,shutGate:m,door:d,streetLamp:x,galleryLamp:_,ladiesStyle:g,guardModel:p,red:A,plinth:M,pavingMat:b,scene:F,addGardenPondLife:R,fullTrees:L,rockShape:z,finish:T,planting:E}=n,B=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),W=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),k=b,Z=r("#aa9f89",o,.89),q=r("#d0c3a6",o,.86),J=r("#874e42",o,.96),ot=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),j=r("#bb674a",a,.76),ht=r("#534731",o,.86),lt=r("#8e7042",a,.72),Et=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Rt=r("#8f7045",o,.84),Dt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),ft=r("#2d2424",a,.96),Mt=r("#674d3d",a,.92),Ft=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),at=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Ht=r("#4d4438",a,1),Yt=["#455c45","#54684c","#69765a","#747851"].map(v=>r(v,null,1)),Zt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),re=(v,S,I,O)=>{let V=[],X=[];for(let et of Rc(v,S)){let nt=V.length/3;V.push(et.x0,I,et.z0,et.x0,I,et.z1,et.x1,I,et.z0,et.x1,I,et.z1),X.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}V.length&&s(V,X,O)},be=oe.water.map(v=>v.b),ve=oe.paths.concat(oe.courts.filter(v=>v.style!=="garden").map(v=>v.b)),$=[...oe.reserves,...be,...oe.lawns],$e=Rc(ve,[...$,...oe.formal.paving]),_e=r("#696b6c",k.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});if(T){let v={paving:[_e],stone:[Z,q],oxide:[J],lacquer:[ot,j],timber:[Mt,Et,lt,ft,Ht],coolWood:[Ft],slate:[ht,Rt],glazed:[Dt],grass:[B,W],plain:[...Yt,Zt]};for(let[S,I]of Object.entries(v))T.register(S,I);T.fixture(at)}re($e,[],-.008,k),re(oe.formal.paving,$,-.009,_e),re(oe.thresholds.flatMap(v=>v.line.slice(1).map(([S,I],O)=>{let[V,X]=v.line[O];return{x0:Math.min(S,V)-(S===V?1.31:0),x1:Math.max(S,V)+(S===V?1.31:0),z0:Math.min(I,X)-(I===X?1.31:0),z1:Math.max(I,X)+(I===X?1.31:0)}})),[],.001,k),re(oe.lawns,oe.reserves,-.017,W),re([nl],[...oe.reserves,...be],-.057,B);let Wt=(v,S,I,O,V,X,et,nt)=>{let pt=Math.hypot(I-v,O-S);pt>.005&&t((v+I)/2,et+V/2,(S+O)/2,pt,V,X,nt,Math.atan2(S-O,I-v))};function jt(v){let S=v.h>5,I=v.h,O=v.d;if(Wt(v.x,v.z,v.a,v.b,I-.5,O,.02,J),Wt(v.x,v.z,v.a,v.b,S?1.16:.65,O+.18,.02,Z),Wt(v.x,v.z,v.a,v.b,.13,O+.26,I-.61,Mt),Wt(v.x,v.z,v.a,v.b,S?.38:.19,O+.49,I-.45,ht),S){let V=Math.max(1,Math.ceil(Math.hypot(v.a-v.x,v.b-v.z)/18));for(let X=0;X<V;X++){let et=(X+.52)/V,nt=v.x+(v.a-v.x)*et,pt=v.z+(v.b-v.z)*et;t(nt,I-.16,pt,.94,.33,.94,J)}}}for(let v of oe.walls)v.umen||jt(v);let le=oe.reserves,ee=[...new Set(le.flatMap(v=>[v.x0,v.x1]))].sort((v,S)=>v-S),fe=[...new Set(le.flatMap(v=>[v.z0,v.z1]))].sort((v,S)=>v-S),He=(v,S)=>le.some(I=>v>I.x0&&v<I.x1&&S>I.z0&&S<I.z1);function H(v,S,I,O){let V=[];for(let{line:et}of oe.thresholds)for(let nt=1;nt<et.length;nt++){let[pt,dt]=et[nt-1],[xt,bt]=et[nt];O&&pt===xt&&Math.min(dt,bt)<=v&&Math.max(dt,bt)>=v&&V.push(pt),!O&&dt===bt&&Math.min(pt,xt)<=v&&Math.max(pt,xt)>=v&&V.push(dt)}let X=S;for(let et of V.filter(nt=>nt>S-1.6&&nt<I+1.6).sort((nt,pt)=>nt-pt)){let nt=Math.min(I,et-1.72);nt>X&&(O?Wt(X,v,nt,v,2.4,.51,0,J):Wt(v,X,v,nt,2.4,.51,0,J)),X=Math.max(X,et+1.72)}I>X&&(O?(Wt(X,v,I,v,2.4,.51,0,J),Wt(X,v,I,v,.17,.73,2.42,ht)):(Wt(v,X,v,I,2.4,.51,0,J),Wt(v,X,v,I,.17,.73,2.42,ht)))}for(let v of ee)for(let S=1;S<fe.length;S++){let I=fe[S-1],O=fe[S],V=(I+O)/2;He(v-.01,V)!==He(v+.01,V)&&H(v,I,O,!1)}for(let v of fe)for(let S=1;S<ee.length;S++){let I=ee[S-1],O=ee[S],V=(I+O)/2;He(V,v-.01)!==He(V,v+.01)&&H(v,I,O,!0)}function P(v,S,I,O,V,X,et,nt=0,pt=!1,dt=!1){let xt=O*.5;for(let bt of[-1,1]){let It=xt+.67,At=xt*.44,mt=(Le,Ge)=>[v+Math.sin(nt)*bt*Le,Ge,S+Math.cos(nt)*bt*Le],[Nt,wt,Ut]=mt((It+At)/2,V+X*.26),[$t,me,ze]=mt(At/2,V+X*.76);e(Nt,wt,Ut,I+1.6,.24,Math.hypot(It-At,X*.52)+.08,et,nt,h,bt*Math.atan2(X*.52,It-At)),e($t,me,ze,I+.98,.24,Math.hypot(At,X*.48)+.09,et,nt,h,bt*Math.atan2(X*.48,At));let[he,Ne,rn]=mt(It-.03,V+.045);if(t(he,Ne,rn,I+1.63,.18,.17,lt,nt),pt){let Le=Math.max(8,Math.min(96,Math.ceil(I/1.05)));for(let Ge=0;Ge<Le;Ge++){let Oe=(Ge+.5-Le/2)*(I+.7)/Le,Pe=Math.cos(nt)*Oe,bi=-Math.sin(nt)*Oe;e(Nt+Pe,wt+.13,Ut+bi,.055,.04,Math.hypot(It-At,X*.52),Rt,nt,h,bt*Math.atan2(X*.52,It-At)),e($t+Pe,V+X*.76+.13,ze+bi,.055,.04,Math.hypot(At,X*.48),Rt,nt,h,bt*Math.atan2(X*.48,At))}}for(let Le of[-1,1]){let Ge=he+Le*(I+.98)*.5*Math.cos(nt),Oe=rn-Le*(I+.98)*.5*Math.sin(nt);e(Ge,V+.225,Oe,.52,.22,.33,lt,nt,h,0,.24*Le)}}if(t(v,V+X+.12,S,I+1.12,.24,.25,lt,nt),dt){let bt=Math.cos(nt),It=Math.sin(nt);for(let At of[-1,1]){let mt=At*(I*.5-.045),Nt=[],wt=[];for(let[$t,me]of[[-xt,-.17],[xt,-.17],[xt,.14*X],[xt*.44,.52*X],[0,X],[-xt*.44,.52*X],[-xt,.14*X]])Nt.push(v+mt*bt+$t*It,V+me,S-mt*It+$t*bt),wt.push(($t+xt)/3,(me+.17)/3);let Ut=[];for(let $t=1;$t<6;$t++)Ut.push(...At>0?[0,$t+1,$t]:[0,$t,$t+1]);s(Nt,Ut,ot,wt)}}}function rt(v,S,I,O,V){Wt(v,S,I,O,.16,.28,V+.71,q),Wt(v,S,I,O,.14,.27,V+.1,Z);let X=Math.max(1,Math.ceil(Math.hypot(I-v,O-S)/3.2));for(let et=0;et<=X;et++){let nt=et/X,pt=v+(I-v)*nt,dt=S+(O-S)*nt;t(pt,V+.43,dt,.21,.84,.21,q),t(pt,V+.88,dt,.28,.14,.28,Z)}}for(let v of oe.terraces){let{top:S,h:I,ramps:O}=v,V=(S.x0+S.x1)/2,X=(S.z0+S.z1)/2,et=S.x1-S.x0,nt=S.z1-S.z0,pt=v.id.startsWith("outer");for(let dt=0;dt<3;dt++){let xt=(2-dt)*(pt?1.18:.32),bt=(dt+.5)*I/3;if(t(V,bt,X,et+xt,I/3-.016,nt+xt,pt||dt===1?q:Z),pt)for(let It of[-1,1]){let At=X+It*(nt+xt)*.5,mt=V+It*(et+xt)*.5;Wt(V-(et+xt)*.5,At,V+(et+xt)*.5,At,.112,.24,bt+I/6-.09,Z),Wt(mt,X-(nt+xt)*.5,mt,X+(nt+xt)*.5,.112,.24,bt+I/6-.09,Z);for(let Nt=0;Nt<Math.floor(et/4.2);Nt++){let wt=V-et*.47+(Nt+.5)*4.2;t(wt,bt-.08,At+It*.021,3.54,.43,.06,q),t(wt,bt-.3,At+It*.04,3.68,.041,.086,Z)}}}re([S],[],I+.012,k);for(let dt of[S.x0+.14,S.x1-.14])rt(dt,S.z0+.12,dt,S.z1-.12,I);for(let{face:dt,b:xt}of O){let bt=dt==="s"?S.z1-.13:S.z0+.13;rt(S.x0+.13,bt,xt.x0-.15,bt,I),rt(xt.x1+.15,bt,S.x1-.13,bt,I);let It=xt.z1-xt.z0,At=Math.ceil(I/.155);for(let Nt=0;Nt<At;Nt++){let wt=(Nt+.5)/At,Ut=(Nt+1)*I/At,$t=dt==="s"?xt.z1-wt*It:xt.z0+wt*It;t(V,Ut/2,$t,xt.x1-xt.x0,Ut,It/At-.014,q)}for(let Nt of[xt.x0+.09,xt.x1-.09]){let wt=(dt==="s"?1:-1)*Math.atan2(I,It);e(Nt,I/2+.63,(xt.z0+xt.z1)/2,.23,.17,Math.hypot(I,It),q,0,h,wt);for(let Ut=0;Ut<5;Ut++){let $t=Ut/5,me=dt==="s"?xt.z1-$t*It:xt.z0+$t*It;t(Nt,$t*I+.29,me,.21,.6,.21,Z)}}let mt=dt==="s"?xt.z1+1.5:xt.z0-1.5;for(let Nt of[-1,1])p([V,mt,dt==="s"?0:Math.PI,1],Nt,{id:"formal-"+V+":"+mt})}for(let{face:dt,b:xt}of v.joins||[]){let bt=dt==="s"?S.z1-.13:S.z0+.13;rt(S.x0+.13,bt,xt.x0-.15,bt,I),rt(xt.x1+.15,bt,S.x1-.13,bt,I)}}for(let{b:v,h0:S,h1:I}of oe.formal.links){let O=v.x1-v.x0,V=(v.x0+v.x1)*.5,X=Math.max(1,Math.ceil(Math.abs(I-S)/.145)),et=(v.z1-v.z0)/X;for(let nt=0;nt<X;nt++){let pt=S+(I-S)*(nt+.5)/X,dt=v.z0+(nt+.5)*et;t(V,pt*.5-.028,dt,O,pt+.008,et-.003,q),re([{x0:v.x0+.09,x1:v.x1-.09,z0:dt-et*.5+.002,z1:dt+et*.5-.002}],[],pt+.012,k)}for(let nt of[v.x0+.12,v.x1-.12]){let pt=I-S,dt=v.z1-v.z0,xt=-Math.atan2(pt,dt);e(nt,(S+I)*.5+.81,(v.z0+v.z1)*.5,.24,.135,Math.hypot(dt,pt),q,0,h,xt);let bt=Math.ceil(dt/2.5);for(let It=0;It<=bt;It++){let At=It/bt,mt=v.z0+At*dt,Nt=S+At*pt;t(nt,Nt+.412,mt,.24,.808,.24,q),t(nt,Nt+.9,mt,.3,.13,.3,Z)}}}let{level:gt,segments:Pt,stairs:_t,corners:qt}=oe.patrol,zt=r("#a78369",o,.91),Ot=r("#b7a08a",o,.82),ie=(v,S,I,O,V,X=.31)=>Wt(v,S,I,O,.128,X,V,Ot),Ct=(v,S,I)=>v.axis==="x"?[S,v.wall+v.inward*I]:[v.wall+v.inward*I,S],Jt=(v,S,I,O)=>t((v.x0+v.x1)*.5,S,(v.z0+v.z1)*.5,v.x1-v.x0,I,v.z1-v.z0,O),de=(v,S,I,O,V=!1)=>{if(I-S<.08)return;let X=Ct(v,S,O),et=Ct(v,I,O);Wt(...X,...et,V?.68:.76,V?.44:.35,gt,J),ie(...X,...et,gt+(V?.68:.76),V?.57:.43)};for(let v of Pt){let{lo:S,hi:I,b:O}=v;Jt(O,gt-.12,.237,zt),de(v,S-1.58,I+1.58,-1.55,!0);for(let X=S+1.8;X<I-.6;X+=3.05){let[et,nt]=Ct(v,X,-1.55),pt=v.axis==="x";t(et,gt+.91,nt,pt?1.26:.51,.46,pt?.51:1.26,J),t(et,gt+1.16,nt,pt?1.35:.6,.105,pt?.6:1.35,Ot)}let V=S+1.56;for(let X of _t.filter(et=>et.wall===v.wall&&et.axis===v.axis).sort((et,nt)=>et.t-nt.t))de(v,V,X.t-2.13,1.55),V=X.t+2.13;de(v,V,I-1.56,1.55);for(let X=S+11;X<I-6;X+=29){let[et,nt]=Ct(v,X,1.53);x(et,nt,gt)}}re(Pt.map(v=>v.b),[],gt+.012,k);for(let v of _t){let{t:S,axis:I,inward:O,run:V,landing:X}=v,et=(wt,Ut)=>Ct(v,S+wt,Ut),nt=I==="x";Jt(X,gt/2-.022,gt,J),re([X],[...Pt.map(wt=>wt.b)],gt+.012,k);let pt=58,dt=20/pt,xt=gt/pt;for(let wt=0;wt<pt;wt++){let Ut=xt*(wt+1),$t=23.74-(wt+.5)*dt,[me,ze]=et(0,$t),[he,Ne]=et(0,$t+dt*.4);t(me,Ut*.5-.041,ze,nt?4.25:dt-.004,Ut+.08,nt?dt-.004:4.25,zt),t(he,Ut-.022,Ne,nt?4.255:.059,.059,nt?.059:4.255,Ot)}for(let wt of[-2.08,2.08]){let[Ut,$t]=et(wt,13.74),me=Math.atan2(gt,20)*O,ze=nt?0:Math.PI/2;e(Ut,gt*.5+.39,$t,.39,.73,Math.hypot(20,gt)+.12,J,ze,h,me),e(Ut,gt*.5+.78,$t,.5,.13,Math.hypot(20,gt)+.12,Ot,ze,h,me);let he=et(wt,1.31),Ne=et(wt,3.75);Wt(...he,...Ne,.76,.37,gt,J),ie(...he,...Ne,gt+.76,.47);for(let[rn,Le]of[[23.78,0],[3.74,gt]]){let[Ge,Oe]=et(wt,rn);t(Ge,Le+.54,Oe,.6,1.07,.59,q),t(Ge,Le+1.102,Oe,.7,.136,.69,Ot)}}let[bt,It]=et(0,25.25),At=nt?O>0?0:Math.PI:O>0?Math.PI/2:-Math.PI/2;for(let wt of[-1,1])p([bt,It,At,1],wt,{id:"wall-"+v.id});let[mt,Nt]=et(0,27.5);re([{x0:mt-(nt?5:3.75),z0:Nt-(nt?3.75:5),x1:mt+(nt?5:3.75),z1:Nt+(nt?3.75:5)}],[],.018,k)}for(let{x:v,z:S}of qt){for(let I of[-2.11,2.11])for(let O of[-2.11,2.11])t(v+I,gt+.22,S+O,.66,.42,.66,q),i(v+I,gt+1.85,S+O,.21,3.37,j);t(v,gt+3.46,S,5.25,.25,5.25,lt),P(v,S,5.98,5.52,gt+3.65,1.33,Dt,0,!0),P(v,S,4,3.76,gt+4.9,1.21,Dt,Math.PI/2)}for(let v of oe.halls){let{x:S,z:I,w:O,d:V,kind:X}=v,et=X==="royal",nt=X==="tower",pt=X==="ladies",dt=v.base||0,xt=dt+(et?1.05:nt?3.5:pt?.43:.32);if(nt){t(S,3.36,I,O,6.73,V,J),t(S,.45,I,O+.32,.91,V+.32,Z);continue}let bt=v.id==="outer-middle",It=v.id==="outer-north",At=v.id==="outer-south",mt=bt?5.8:It?7.4:v.monument?9.8:et?5.1:nt?5:3.34;t(S,(xt+dt)*.5-.04,I,O+1.56,xt-dt,V+1.55,Z),t(S,xt+mt*.5,I,O-.95,mt,V-.95,ot);let Nt=Math.min(15,Math.max(3,Math.floor(O/(v.monument?8:et?5.5:3.5)))|1);for(let wt of[-1,1]){let Ut=I+wt*V*.497,$t=(O-.8)/Nt;for(let me=0;me<=Nt;me++){let ze=S+(me-Nt*.5)*$t;if(i(ze,xt+mt*.49,Ut,et?.25:.14,mt,j),t(ze,xt+.16,Ut,.52,.31,.52,q),me===Nt)continue;let he=ze+$t*.5;t(he,xt+mt*.56,Ut-wt*.1,$t-.47,mt*.59,.16,Mt);for(let Ne of[-.25,.25])t(he+$t*Ne,xt+mt*.56,Ut-wt*.194,.057,mt*.56,.045,j);(v.monument||pt)&&me%2===0&&(t(he,xt+mt*.2,Ut-wt*.055,$t-.28,.1,.08,q),t(he,xt+mt*.86,Ut-wt*.035,$t-.24,.23,.24,lt));for(let Ne of[.28,.58,.82])t(he,xt+mt*Ne,Ut-wt*.205,$t-.39,.064,.045,j)}t(S,xt+mt-.09,Ut,O+.42,.23,.27,lt)}if(v.monument)for(let wt of[-1,1]){let Ut=I+wt*(V*.5+.15),$t=xt+mt-.52;t(S,$t,Ut,O+.3,.39,.45,Ft),t(S,$t+.22,Ut,O+.36,.088,.47,lt);for(let me=0;me<Nt;me++){let ze=S+(me-(Nt-1)*.5)*O/Nt;t(ze,$t-.24,Ut,.52,.33,.62,lt);for(let he of[-.26,0,.26])t(ze+he,$t+.03,Ut+.31*wt,.075,.22,.11,Ft);me%2===0&&(At||It||bt?_(ze,Ut+wt*.38,$t-.36):(i(ze,$t-.87,Ut+wt*.29,.14,.56,lt),t(ze,$t-1.11,Ut+wt*.29,.4,.48,.39,at)))}}if(bt){let wt=xt+mt+.14,Ut=[],$t=[],me=[],ze=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let he=1;he<ze.length;he++)for(let Ne of[0,1])for(let rn of[-1,1]){let Le=ze[he-1],Ge=ze[he],Oe=Ut.length/3,Pe=(os,jo)=>[S+O*.5*os[1]*(Ne?rn:jo),wt+os[0],I+V*.5*os[1]*(Ne?jo:rn)];for(let os of[Pe(Le,-1),Pe(Le,1),Pe(Ge,-1),Pe(Ge,1)])Ut.push(...os),me.push(os[0]*.15,os[2]*.15);let bi=Ne?rn===1:rn===-1;$t.push(...bi?[Oe,Oe+2,Oe+1,Oe+1,Oe+2,Oe+3]:[Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2])}s(Ut,$t,Dt,me);for(let he of[-1,1])t(S,wt-.03,I+he*V*.527,O*1.065,.16,.28,lt),t(S+he*O*.527,wt-.03,I,.28,.16,V*1.065,lt);i(S,wt+4.22,I,.27,.39,lt),i(S,wt+4.49,I,.13,.2,Dt)}else if(P(S,I,O,V,xt+mt+.12,It?3.48:v.monument?4.4:et?2.45:1.55,et||nt?Dt:pt?Ft:ht,0,!!v.monument||pt,!0),et||nt){let wt=xt+mt+(It?3.61:v.monument?4.78:et?1.87:1.27);v.monument&&t(S,wt-.92,I,O*.78,1.85,V*.68,ot),P(S,I,O*.82,V*(v.monument?.72:.62),wt,It?2.57:et?3.25:1.64,Dt,0,!!v.monument)}if(et)for(let wt=0;wt<4;wt++)t(S,dt+.105+wt*.198,I+V/2+1.4-wt*.26,Math.min(O*.31,23),.24+wt*.15,.36,q)}let ae=qo(oe.galleries),Gt=(v,S)=>{for(let[I,O]of Object.entries(v))O.idx.length&&s(O.v,O.idx,I==="top"?S:I==="fascia"?lt:Et,O.uv)};for(let v of ae.values()){let{x:S,z:I,r:O,carved:V,arms:X}=v;Gt(J1(v),V?Ft:ht),t(S,3.43,I,2*O,.16,2*O,Et),V&&g.corner(S,I,O,X);for(let[et,nt]of[[-1,0],[1,2]])for(let[pt,dt]of[[-1,3],[1,1]]){if(X[nt]||X[dt])continue;let xt=S+et*(O-.31),bt=I+pt*(O-.31);V?g.column(xt,bt,3.36,I<-175):(i(xt,1.73,bt,.112,3.4,j),t(xt,.15,bt,.32,.28,.32,Z))}}for(let v of oe.galleries){let{x:S,z:I,a:O,b:V,w:X,pavilion:et,carved:nt,L:pt,trimStart:dt,trimEnd:xt}=Yo(v,ae);if(pt<.56)continue;let bt=Math.atan2(I-V,O-S),It=(O+S)/2,At=(V+I)/2;Gt(Z1({...v,x:S,z:I,a:O,b:V,L:pt,trimStart:dt,trimEnd:xt}),nt?Ft:ht),t(It,3.43,At,pt+(dt||xt?0:.04),.16,X*2+.37,Et,bt),nt&&g.segment(S,I,O,V,X,3.35,{blush:S%2>1});for(let Nt of[-1,1]){let wt=(X+.11)*Nt;t(It+Math.sin(bt)*wt,3.31,At+Math.cos(bt)*wt,pt+(dt||xt?0:.23),.17,.22,j,bt)}if(pt<2.1)continue;let mt=Math.max(1,Math.ceil(pt/(et?2.8:5.7)));for(let Nt=0;Nt<=mt;Nt++){let wt=(Nt+.07)/(mt+.14),Ut=S+(O-S)*wt,$t=I+(V-I)*wt;if(nt||t(Ut,3.32,$t,.17,.21,X*2+.38,lt,bt),Nt%2===0&&Nt!==mt&&pt>2.2){let me=1.77/pt;_(Ut+(O-S)*me,$t+(V-I)*me,3.35)}for(let me of[-1,1]){let ze=(X+.11)*me,he=S+(O-S)*wt+Math.sin(bt)*ze,Ne=I+(V-I)*wt+Math.cos(bt)*ze;nt?g.column(he,Ne,3.39,I<-175):(i(he,1.73,Ne,.112,3.4,j),t(he,.15,Ne,.32,.28,.32,Z))}}}let ue=oe.umen,tt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Bt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),yt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Y=r("#c59756",a,.69);for(let v of oe.walls.filter(S=>S.umen))Wt(v.x,v.z,v.a,v.b,8.52,v.d,0,tt),Wt(v.x,v.z,v.a,v.b,.64,v.d+.3,-.025,Z),Wt(v.x,v.z,v.a,v.b,.115,v.d+.32,.62,q),Wt(v.x,v.z,v.a,v.b,.34,v.d+.4,8.43,Ot);for(let v of ue.portals){let S=v.axis==="z",I=S?ue.base.d:ue.wing.d,O=1.43,V=3.54,X=18,et=[],nt=[],pt=[],dt=(bt,It,At)=>[v.x+(S?bt:At),It,v.z+(S?At:bt)],xt=(bt,It,At=!1)=>{let mt=et.length/3;for(let Nt of bt)et.push(...Nt),pt.push(Nt[S?0:2]/4.24,(At?Nt[S?2:0]:Nt[1])/4.24);nt.push(...It?[mt,mt+2,mt+1,mt+1,mt+2,mt+3]:[mt,mt+1,mt+2,mt+1,mt+3,mt+2])};for(let bt=0;bt<X;bt++){let It=-O*Math.cos(Math.PI*bt/X),At=-O*Math.cos(Math.PI*(bt+1)/X),mt=V+Math.sqrt(Math.max(0,O*O-It*It)),Nt=V+Math.sqrt(Math.max(0,O*O-At*At)),wt=I*.5;for(let Ut of[-1,1])xt([dt(It,mt,Ut*wt),dt(At,Nt,Ut*wt),dt(It,8.77,Ut*wt),dt(At,8.77,Ut*wt)],Ut<0===S);xt([dt(It,mt,-wt),dt(At,Nt,-wt),dt(It,mt,wt),dt(At,Nt,wt)],!S,!0)}s(et,nt,tt,pt);for(let bt of[-1,1]){let It=bt*(I*.5+.011);for(let Nt of[-1,1]){let wt=v.x+(S?Nt*1.57:It),Ut=v.z+(S?It:Nt*1.57);t(wt,1.8,Ut,.28,3.54,S?.23:.33,Bt),t(wt,3.51,Ut,.39,.19,.39,q)}for(let Nt=0;Nt<15;Nt++){let wt=(Nt+.5)*Math.PI/15,Ut=O+.16,$t=Ut*Math.cos(wt),me=V+Ut*Math.sin(wt),ze=v.x+(S?$t:It),he=v.z+(S?It:$t);e(ze,me,he,.312,.329,.205,Nt===7?q:Bt,S?0:-Math.PI/2,h,0,wt)}let At=v.z+(S?It*1.027:0),mt=v.x+(S?0:It*1.03);for(let Nt of[-2.4,2.4])t(mt+(S?Nt:0),3.49,At+(S?0:Nt),.35,.48,.35,at),t(mt+(S?Nt:0),3.77,At+(S?0:Nt),.46,.079,.46,lt)}d([v.x,v.z,S?0:Math.PI/2],{outer:!0,open:!0})}function Tt(v,S,I,O,V,X=0,et=!1){let nt=(xt,bt)=>[v+Math.cos(X)*xt+Math.sin(X)*bt,S-Math.sin(X)*xt+Math.cos(X)*bt],pt=et?11:5,dt=et?5.3:3.85;t(v,V+.1,S,I+.7,.21,O+.55,Z,X),t(v,V+dt+.035,S,I+.57,.21,O+.52,Et,X);for(let xt of[-1,1])for(let bt=0;bt<=pt;bt++){let It=(bt/pt-.5)*I,[At,mt]=nt(It,xt*O*.44);i(At,V+dt*.5,mt,et?.21:.16,dt,yt),t(At,V+.17,mt,.66,.29,.66,q,X);let Nt=xt*O*.453;if(bt===0)for(let[wt,Ut]of[[dt-.22,Ft],[dt+.105,Y],[dt+.28,lt]]){let[$t,me]=nt(0,Nt);t($t,V+wt,me,I+.47,.135,.32,Ut,X)}for(let wt of[-.22,.22]){let[Ut,$t]=nt(It+wt,xt*(O*.45+.09));t(Ut,V+dt-.38,$t,.185,.34,.52,Ft,X)}if(bt%2===1&&bt!==pt||!et&&bt===2){let[wt,Ut]=nt(It+.77,xt*O*.44);t(wt,V+dt-1.11,Ut,.32,.49,.32,at,X),t(wt,V+dt-.815,Ut,.37,.09,.38,lt,X)}}if(P(v,S,I,O,V+dt+.31,et?2.36:1.55,Dt,X,!0),et){t(v,V+dt+1.66,S,I*.82,1.68,O*.66,ot,X),P(v,S,I*.88,O*.73,V+dt+2.42,2.19,Dt,X,!0);let[xt,bt]=nt(0,O*.47);t(xt,V+dt-.52,bt,4,.83,.31,Ft,X),t(xt,V+dt-.52,bt+.17,3.44,.52,.06,Y,X)}}Tt(162,521,48.8,12.42,8.79,0,!0);for(let v of[122,202])Tt(v,528,19.5,6.45,8.77,Math.PI/2),Tt(v,543,12.1,10.48,8.77,0),P(v,543,10.2,8.8,14.4,1.8,Dt,Math.PI/2,!0);let St=ue.apron;for(let[v,S,I,O]of[[St.x0,529,St.x0,St.z1],[St.x1,529,St.x1,St.z1],[St.x0,St.z1,159.55,St.z1],[164.45,St.z1,St.x1,St.z1]])Wt(v,S,I,O,.56,.47,-.29,Z);for(let v of[442.3,460.7]){let S=124;for(let I of ue.bridgeXs){let O=I===162?4.04:3.1;I-O>S&&rt(S,v,I-O,v,.015),S=I+O}rt(S,v,200,v,.015)}for(let v of[473,484,495,505])for(let S of[132.2,191.8])x(S,v);for(let v of oe.gates){if(v.monument==="umen"){let I=v.axis==="x"?Math.PI/2:0;for(let O of[-1,1])for(let V of[-1,1])p([v.x,v.z,I,V],O,{...v,distance:v.axis==="x"?3.69:7.7});continue}let S=v.axis==="x"?Math.PI/2:0;if(m(v.x,v.z,S,v.connected,{id:v.id,label:v.label,requires:v.requires||[]}),v.id==="taihe-gate"||v.id==="inner-gate"){t(v.x,4.52,v.z,23.5,.27,5.6,lt),P(v.x,v.z,22.9,5,4.68,1.85,Dt);for(let I of[-9,-5,5,9])i(v.x+I,2.24,v.z-1.48,.18,4.43,j),t(v.x+I,3.55,v.z-1.5,.38,.48,.37,at)}if(v.perimeter){let I=v.axis==="x",O=I?13:15;P(v.x,v.z,O,7.2,12.25,2.1,Dt,S),t(v.x,7.699,v.z,I?5.55:O-.9,2.1,I?O-.9:5.55,ot);for(let V of[-1,1])for(let X of[-1,1]){let et=v.x+(I?X*2.83:V*5.28),nt=v.z+(I?V*5.28:X*2.83);i(et,gt+1.71,nt,.22,3.45,j)}}}for(let{x:v,z:S,face:I,id:O,kind:V}of oe.doors){let X=V==="royal"&&I==="s"&&O.endsWith(":principal")?{lateral:4.15,distance:2.05}:{};p([v,S+(I==="s"?.42:-.42),I==="s"?0:Math.PI,1],1,{id:O,...X,privateFacade:V==="ladies"||O?.startsWith("queen-mother")})}let Lt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],xe=r("#586745",null,.94),Ie=r("#76625a",o,.9);function Me(v,S,I,O){i(v,I*.5,S,.026,I,xe);for(let V=0;V<5;V++){let X=V*Math.PI*.4;e(v+Math.cos(X)*O*.45,I+Math.sin(X)*O*.2,S+Math.sin(X)*O*.45,O*.49,O*.39,O*.47,Lt[V%3],X,z,.19,.11)}e(v,I,S,O*.26,O*.24,O*.27,q,0,z)}for(let v of oe.ladiesDecor.benches){let{x:S,z:I,w:O,d:V}=v;t(S,.49,I,O,.16,V+.18,q);for(let X of[-1,1])t(S+X*(O*.5-.34),.231,I,.43,.45,V,Z)}for(let{x:v,z:S,kind:I,n:O}of oe.ladiesDecor.plots){if(I==="bamboo")for(let V=0;V<14;V++){let X=2.399*V,et=.21+1.63*Math.sqrt(V/14),nt=v+Math.cos(X)*et,pt=S+Math.sin(X)*et*.77,dt=1.86+V%5*.24;i(nt,dt*.5,pt,.038,dt,xe);for(let xt=0;xt<4;xt++){let bt=X+xt*1.73,It=dt*(.51+.115*xt);e(nt+Math.cos(bt)*.21,It,pt+Math.sin(bt)*.21,.56,.052,.18,xe,bt,z,.12,.19)}}else if(I==="peony"||I==="pavilion")for(let V=0;V<9;V++){let X=2.399*V,et=.38+.21*V,nt=v+Math.cos(X)*et,pt=S+Math.sin(X)*et*.67;E?(E.record("shrub",nt,pt,.73+V%3*.12,3*O+V),E.record("flower",nt,pt,.91+V%3*.09,O+V)):(e(nt,.24,pt,.47,.45,.39,xe,X,z),Me(nt,pt,.52+V%3*.07,.23))}if(I==="bamboo"&&E)for(let V of[-1,1])E.record("grass",v+V*1.12,S+.66,.94,O+(V>0?1:0)),E.record("shrub",v+V*.76,S-.83,.65,O+(V>0?3:2));if(I!=="pond")for(let V of[-1,1]){let X=v+V*2.85,et=S+1.93;i(X,.24,et,.29,.45,Ie),i(X,.45,et,.34,.11,Z),Me(X,et,.79,.27)}}let sn=[r("#55694c",null,.94,0,{side:tn}),r("#707c51",null,.94,0,{side:tn})],Jn=[];for(let v=0;v<9;v++){let S=v*2.39996,I=Math.cos(S),O=Math.sin(S),V=.245+v%4*.047,X=.045+v%3*.008,et=-O*X,nt=I*X,pt=I*.17,dt=O*.17;Jn.push(I*.075-et,0,O*.075-nt,I*.075+et,0,O*.075+nt,pt+et*.57,V*.6,dt+nt*.57,I*.075-et,0,O*.075-nt,pt+et*.57,V*.6,dt+nt*.57,pt-et*.5,V*.59,dt-nt*.5,pt-et*.5,V*.59,dt-nt*.5,pt+et*.57,V*.6,dt+nt*.57,pt+I*.085,V,dt+O*.085)}let ss=new Ve;ss.setAttribute("position",new pe(Jn,3)),ss.computeVertexNormals(),T?.register("plain",sn);let Vn=oe.courts.filter(v=>v.style==="garden"||v.style==="ladies").map(v=>v.b);for(let[v,S]of oe.rockeries.entries()){let I=v%3===0?q:Z;e(S.x,S.h*.42,S.z,S.r,S.h,S.r*.82,I,v*1.12,z,.19,.15);for(let O=0;O<3;O++){let V=v+O*2.39,X=S.r*(O*.16+.32);e(S.x+Math.cos(V)*S.r*.48,S.h*(.19+O*.105),S.z+Math.sin(V)*S.r*.42,X,S.h*(.47+O*.055),X*.77,I,V,z,.17,-.28)}if(Vn.some(O=>S.x>O.x0&&S.x<O.x1&&S.z>O.z0&&S.z<O.z1))for(let O=0;O<7;O++){let V=v*.61+O*.78,X=.41+(v+O*3)%7*.069,et=S.r*(.5+O%3*.095);e(S.x+Math.cos(V)*et,.012,S.z+Math.sin(V)*et,X,X,X,sn[(v+O)%2],V,ss)}}for(let[v,S]of oe.trees.entries())if(L.push([S.x,S.z,4.35*S.s+v%5*.24,v]),v%4===0)for(let I=0;I<3;I++){let O=I*2.39+v,V=.37+I*.29;e(S.x+Math.cos(O)*1.24,.15+V*.21,S.z+Math.sin(O)*1.24,V,.29+V*.3,V*.82,Z,O,z,.19,.12)}for(let[v,S]of oe.lanterns)x(v,S);let qe=r("#99704f",a,.88),An=r("#624634",a,.93),Mi=r("#95654b",o,.9),Xi=r("#6c796d",o,.82),ai=r("#9a8b69",null,.94),ci=r("#665747",null,.92);function wn(v,S,I,O=.84,V=.6,X=.53){t(v,I+X/2,S,O,X,V,qe);for(let et of[-1,1])t(v+et*O*.383,I+X*.51,S,.09,X+.04,V+.045,An),t(v,I+X+.018,S+et*V*.37,O+.04,.047,.096,An);for(let et of[-1,0,1])t(v+et*O*.21,I+X*.52,S+V*.501,.014,X*.92,.012,An)}function rs(v,S,I=1,O=Mi){let V=[.64,.81,.95,1,.95,.77,.48,.52];for(let X=0;X<V.length;X++)i(v,I*(.064+X*.113),S,V[X]*.32*I,.124*I,X===V.length-1?An:O);i(v,I*.876,S,.122*I,.025,Mt)}function li(v,S,I,O=.76){e(v,O*.38,S,O,O*.8,O*.8,ai,I,z,.1,.11),i(v,O*.71,S,.146*O,.11,ci)}function qi(v,S,I,O){t(v,.52,S,I,.16,O,Yr);for(let V of[-1,1])t(v+V*(I*.5-.24),.232,S,.23,.47,O*.79,An)}let Yr=r("#77543d",a,.81);function Ko(v,S){t(v,.6,S,2.1,.19,1.18,qe),t(v,.45,S,.34,.19,1.68,An);for(let I of[-1,1]){let O=S+I*.75;i(v,.44,O,.49,.14,An,"z"),i(v,.44,O+I*.08,.37,.075,qe,"z");for(let V=0;V<6;V++)e(v,.44,O+I*.13,.065,.66,.067,An,0,h,0,V*Math.PI/6);i(v,.44,O+I*.15,.107,.081,Y,"z"),t(v+.93,.69,S+I*.34,2.85,.075,.09,An)}wn(v-.62,S,.71,.64,.56,.47)}for(let{kind:v,x:S,z:I}of oe.serviceProps)if(v==="cargo"||v==="food"){wn(S-1.42,I-.59,0,1.17,.82,.62),wn(S-.21,I-.52,0,.98,.79,.51),wn(S-1.45,I-.59,.62,.75,.66,.47);for(let O=0;O<3;O++)li(S+O*.56,I+.55,O*.71,.81-.07*O);v==="food"&&(rs(S+1.6,I-.61,.91,Xi),rs(S+2.25,I-.47,.65),li(S+1.6,I+.57,1.32,.68))}else if(v==="jar"){let O=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let V=0;V<O.length;V++){let[X,et,nt]=O[V];rs(S+X,I+et,nt,V%3?Mi:Xi)}for(let V of[-2.27,2.24])wn(S+V,I+.65,0,.64,.61,.41)}else if(v==="cart")Ko(S,I),li(S-1.68,I+.71,.81,.79),li(S-2.27,I+.63,.36,.78);else if(v==="records")qi(S,I,3.8,1.01),wn(S-1.13,I,.6,.84,.69,.32),wn(S+.21,I,.6,.91,.72,.28),li(S+1.18,I,.12,.58),t(S,.5,I-1.18,4.2,.15,.37,An);else if(v==="timber"){for(let O=0;O<8;O++)t(S+O%2*.11,.22+Math.floor(O/2)*.135,I-1.04+O%2*.26,4.45,.133,.24,qe);for(let O of[-1,1])t(S+O*1.45,.13,I-.88,.22,.21,.77,An);qi(S,I+.69,3.8,.66)}else if(v==="workbench"){qi(S,I,4.65,.91),t(S-1.3,.65,I-.16,1.75,.083,.32,qe),wn(S+.82,I,.61,.68,.54,.27);for(let O of[-2.42,2.32])li(S+O,I+.71,O,.72)}else qi(S-.22,I-.59,4.4,.74),qi(S-.22,I+.51,4.4,.74),wn(S+2.5,I,0,.68,.58,.4);let Ts=r("#756345",null,.65,.38);for(let{x:v,z:S,r:I}of oe.formal.ritualObjects){t(v,.133,S,I*1.72,.24,I*1.71,q);for(let O=0;O<3;O++){let V=O*Math.PI*2/3;i(v+Math.cos(V)*I*.38,.396,S+Math.sin(V)*I*.38,.087,.52,Ts)}for(let O=0;O<7;O++){let V=.55+O*.118,X=I*(.44+.4*Math.sin(O/6*Math.PI*.66));i(v,V,S,X,.133,Ts)}i(v,1.345,S,I*.77,.125,Ts),i(v,1.426,S,I*.55,.079,Mt)}let ir=[];for(let v of oe.water){let{b:S,id:I}=v,O=S.x1-S.x0,V=S.z1-S.z0,X=(S.x0+S.x1)/2,et=(S.z0+S.z1)/2;if(I.endsWith(":pond")){let nt=O/2,pt=V/2;re([S],[],-.57,Zt),ir.push(R(F,{x:X,z:et,rx:nt,rz:pt,y:-.18,clusters:[[-nt*.65,-pt*.54,.76,0],[nt*.48,pt*.5,.69,1]],lanes:[[0,0,nt*.57,pt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[dt,xt,bt,It]of[[S.x0,S.z0,S.x1,S.z0],[S.x0,S.z1,S.x1,S.z1],[S.x0,S.z0,S.x0,S.z1],[S.x1,S.z0,S.x1,S.z1]])Wt(dt,xt,bt,It,.13,.24,-.05,q)}else if(re([S],[],-.34,Zt),I==="bridges")for(let nt of[S.z0,S.z1])Wt(S.x0,nt,S.x1,nt,.38,.32,-.28,Z)}for(let[v,S,I,O]of oe.borderWater){let V=v===I,X=V?183:162;V?(Wt(v,S,I,X-2.38,.29,.45,-.04,Z),Wt(I,X+2.38,I,O,.29,.45,-.04,Z)):(Wt(v,S,X-2.38,O,.29,.45,-.04,Z),Wt(X+2.38,O,I,O,.29,.45,-.04,Z))}let{x0:As,x1:D,z0:it,z1:ut}=oe.playable;for(let[v,S,I,O]of[[As,it,D,it],[D,it,D,ut],[As,ut,D,ut],[As,it,As,ut]]){Wt(v,S,I,O,.47,.59,-.04,Z);let V=Math.ceil(Math.hypot(I-v,O-S)/8);for(let X=0;X<=V;X++){let et=X/V,nt=v+(I-v)*et,pt=S+(O-S)*et;t(nt,.33,pt,.52,.73,.52,q)}Wt(v,S,I,O,.095,.24,.68,q)}for(let{b:v,axis:S,overMoat:I,id:O}of oe.bridges){let V=(v.x0+v.x1)/2,X=(v.z0+v.z1)/2,et=v.x1-v.x0,nt=v.z1-v.z0;t(V,-.17,X,et,.36,nt,Z),re([v],[],.023,k);for(let pt of[-1,1])if(S==="z"){let dt=V+pt*(et*.5-.14),xt=O.startsWith("golden-water-");Wt(dt,v.z0,dt,v.z1,xt?.145:.12,xt?.24:.17,.57,q),xt&&Wt(dt,v.z0,dt,v.z1,.16,.28,.05,Bt);let bt=I?Math.ceil(nt/2.5):xt?11:7;for(let It=0;It<bt;It++){let At=v.z0+(It+.5)*nt/bt;t(dt,.287,At,xt?.26:.22,.58,xt?.24:.22,q),xt&&(t(dt,.695,At,.3,.15,.29,q),(It===0||It===bt-1)&&(t(dt,.52,At,.39,1.05,.4,Z),i(dt,1.1,At,.18,.2,q)))}}else{let dt=X+pt*(nt*.5-.13);Wt(v.x0,dt,v.x1,dt,.12,.17,.57,q);let xt=I?Math.ceil(et/2.5):7;for(let bt=0;bt<xt;bt++)t(v.x0+(bt+.5)*et/xt,.28,dt,.22,.57,.22,q)}}return ir}var K1={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function j1(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<K1.z0||t>K1.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Rb(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ws=(n,t={})=>new Vi({color:n,roughness:.84,...t});function Xr(n,t,e,i){let s=new Ve;return s.setIndex(t),s.setAttribute("position",new pe(n,3)),i&&s.setAttribute("color",new pe(i,3)),s.computeVertexNormals(),new Re(s,e)}function Q1(n={}){let t=new On,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new kt(n.base??"#f4dec2"),c=new kt(n.spots??"#e57432"),l=new kt("#7f301d"),h=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[g,p,A]=e[x],M=_/o*Math.PI*2;i.push(g,Math.cos(M)*p,Math.sin(M)*A);let b=4;for(let[L,z,T,E]of h){let B=Math.atan2(Math.sin(M-z),Math.cos(M-z));b=Math.min(b,Math.hypot((g-L)/T,B/E)+Math.sin(M*7+g*51)*.066+Math.cos(M*4-g*28)*.06)}let F=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-b)*8))),R=Math.sin(g*193+Math.sin(M*7)*.49)*Math.sin(M*51+g*66);if(F.multiplyScalar(.98+.053*R),g>.19&&g<.25&&Math.cos(M)>.94&&F.lerp(l,.2),r.push(F.r,F.g,F.b),x){let L=(x-1)*o+_,z=(x-1)*o+(_+1)%o;s.push(L,L+o,z,z,L+o,z+o)}}let u=Xr(i,s,ws("#fff",{vertexColors:!0,side:tn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(u);let m=ws("#d6a177",{side:tn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),d=new On;d.position.x=-.37,d.add(Xr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],m)),t.add(d);for(let x of[-1,1]){let _=Xr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],m);t.add(_);let g=new Re(new ts(.016,10,7),ws("#31211d",{roughness:.57}));g.position.set(.248,.038,x*.081),t.add(g)}return t.add(Xr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],m)),{fish:t,tail:d}}function tg(n,t,e){let i=new On,s=[],r=[],o=[],a=.21,c=60,l=10,h=new kt(e%2?"#3e623d":"#557747"),u=new kt("#87a36e"),m=new kt("#7d7250"),d=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let g=x/l,p=t+a+d*_/c,A=n*g*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),M=.004+.012*g*g*Math.sin(_*.25)-.004*g;s.push(Math.cos(p)*A,M,Math.sin(p)*A);let b=h.clone().lerp(m,g**8*.27),F=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+g*.47)),30)*(.4+g*.6);if(b.lerp(u,F*.27+Math.sin(_*.3+g*7)**2*.093),o.push(b.r,b.g,b.b),x&&_){let R=x*(c+1)+_,L=(x-1)*(c+1)+_;r.push(L-1,L,R-1,L,R,R-1)}}return i.add(Xr(s,r,ws("#fff",{vertexColors:!0,side:tn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function eg(n="#d68698"){let t=new On,e=new On,i=ws("#fff",{vertexColors:!0,side:tn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=ws("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Re(new ts(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let h=l*2.39996,u=.018+.009*(l%3),m=new Re(new ts(.0037,7,5),s);m.scale.y=1.38,m.position.set(Math.sin(h)*u,.067+.004*(l%3),Math.cos(h)*u),e.add(m)}let o=new kt("#f6e5cb"),a=new kt(n),c=new kt("#e9b69f");for(let[l,h,u,m,d]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],g=[];for(let M=0;M<l;M++){let b=d+M/l*Math.PI*2+.046*Math.sin(M*2.3),F=x.length/3,R=Math.cos(b),L=Math.sin(b),z=1+.088*Math.sin(M*2.41);for(let T=0;T<=12;T++){let E=T/12,B=.025+h*E*z,W=u*(.036+.964*Math.sin(Math.PI*E)**.73);for(let k=0;k<=6;k++){let Z=k/6*2-1,q=.017+m*E**1.18+Z*Z*.021*Math.sin(E*Math.PI)-.017*Math.pow(E,6);x.push(R*B-L*W*Z,q,L*B+R*W*Z);let J=Math.exp(-Z*Z*62)*.07,ot=o.clone().lerp(c,(1-E)**3*.52).lerp(a,.06+.4*Math.pow(E,2.1)+Math.abs(Z)**3*.25+J);if(g.push(ot.r,ot.g,ot.b),T&&k){let j=F+T*7+k,ht=j-7;_.push(ht-1,ht,j-1,ht,j,j-1)}}}}e.add(Xr(x,_,i,g))}return t.add(e),t}function Pb(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let h=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+h+")",s.fillRect(0,l*4,128,4)}let o=new un(i);o.colorSpace=Ce,o.minFilter=ns;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,h,u,m],d)=>{let x=new Re(new Yn(u,m),new oi({map:o,color:d%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,h),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(d-1.42),x.renderOrder=3,n.add(x),x});return(l,h)=>{for(let u=0;u<c.length;u++)c[u].material.opacity=.26+(h?0:Math.sin(l*.00115+u*.79)*.022)}}function ng(n,t,e,i,s,r,o){let a=new Re(t(),ws("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Re(t(),ws("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function ig(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;ng(n,()=>new Yn(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=Pb(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([d,x,_,g],p)=>{let A=tg(_,g,p);return A.position.set(d,o+.012,x),n.add(A),A}),h=eg();h.position.set(20.24,o+.025,-10.14),n.add(h);let{fish:u,tail:m}=Q1();return n.add(u),d=>{let x=d===null,_=d??0,g=Rb(_,x);u.position.set(g.x,g.y,g.z),u.rotation.y=g.yaw,m.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let p=0;p<l.length;p++)l[p].position.y=o+.013+(x?0:Math.sin(_*.0012+p)*.005);h.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function xu(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:h,lanes:u}=t;ng(n,()=>{let R=l?new nc(1,72):new Yn(2,2);return R.scale(o,a,1),R},s,r,c,e,i);let d=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[R,L]of d)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<d.length;R++){let L=2*R,z=2*((R+1)%d.length);_.push(L,L+1,z,z,L+1,z+1)}let g=Xr(x,_,ws("#3c4642",{side:tn,emissive:"#122326",emissiveIntensity:.31}));n.add(g);let p=[],A=[],M=[];for(let[R,L]of h.entries()){let[z,T,E,B]=L;for(let[k,Z]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[q,J,ot]=Z,j=tg(ot*E,1.3*(R+k),R+k);j.position.set(s+z+q*E,c+.012,r+T+J*E),n.add(j),p.push(j)}let W=eg(B);W.scale.setScalar(E),W.position.set(s+z,c+.035,r+T),n.add(W),A.push(W)}let b=new hc(.91,1,44);for(let[R,L]of u.entries()){let z=Q1(R%2?{base:"#e4b466",spots:"#c75d38"}:{});z.fish.scale.setScalar(L[4]),n.add(z.fish);let T=new Re(b,new oi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:tn}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,n.add(T),M.push({...z,lane:L,wake:T})}let F=!1;return(R,L=s,z=r)=>{if(F&&Math.hypot(L-s,z-r)>34)return;F=!0;let T=R===null,E=R??0;for(let[B,{fish:W,tail:k,wake:Z,lane:q}]of M.entries()){let[J,ot,j,ht,lt,Et,Rt]=q,Dt=Et+E*Rt,ft=Math.cos(Dt),Mt=Math.sin(Dt);W.position.set(s+J+j*ft,c-.133+Math.sin(Dt*2)*.012,r+ot+ht*Mt),W.rotation.y=Math.atan2(-ht*ft,-j*Mt),k.rotation.y=T?.08:Math.sin(E*.0069+B*1.1)*.29;let Ft=(E*7e-4+B*.37)%1;Z.position.x=W.position.x,Z.position.z=W.position.z,Z.scale.setScalar((.12+.22*Ft)*lt),Z.material.opacity=(1-Ft)*.19}for(let[B,W]of p.entries())W.position.y=c+.013+(T?0:Math.sin(E*.0012+B)*.005);for(let[B,W]of A.entries())W.position.y=c+.035+(T?0:Math.sin(E*.00135+B*.7)*.006)}}var vn=n=>document.getElementById(n),Es=vn("view"),_n=vn("walk"),qr=vn("guide"),vi=vn("stick"),Wd=vn("portal"),sg=vn("enter"),$o=matchMedia("(prefers-reduced-motion: reduce)").matches,yn;try{yn=new du({canvas:Es,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{vn("unsupported").hidden=!1,vn("controls").hidden=!0,vn("help").hidden=!0,vi.style.display="none"}if(yn)try{Ib()}catch(n){vn("unsupported").hidden=!1,vn("controls").hidden=!0,vn("help").hidden=!0,vi.style.display="none",console.error(n)}function Ib(){let n=new Qa;n.background=new kt("#425064"),n.fog=new ja("#425064",.0265);let t=new URLSearchParams(location.search),e=t.get("preview")==="finish",i=e&&["day","dusk","night"].includes(t.get("light"))?t.get("light"):"day",s=new Pn(65,1,.065,70);s.rotation.order="YXZ",yn.outputColorSpace=Ce,yn.toneMapping=Ah,yn.toneMappingExposure=1.31;let r=!matchMedia("(any-pointer:coarse)").matches;r&&(yn.shadowMap.enabled=!0,yn.shadowMap.type=yh);let o=()=>{let f=_n.clientWidth,y=_n.clientHeight;!f||!y||(s.aspect=f/y,s.fov=f<y?74:61,s.updateProjectionMatrix(),yn.setPixelRatio(Math.min(devicePixelRatio,f<y?1.5:1.55)),yn.setSize(f,y,!1))};addEventListener("resize",o),o();let a=f=>Math.sin(f*113.8+3.1)*9123.891%1*.5+.5;function c(f){let y=document.createElement("canvas");y.width=y.height=256;let w=y.getContext("2d");if(f==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let U=0;U<520;U++){let N=a(U)*256,G=a(U+100)*256;w.strokeStyle=U%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+a(U+65)*1.25,w.beginPath(),w.moveTo(N,G),w.bezierCurveTo(N-3,G+50,N+4,G+125,N-1,G+210),w.stroke()}for(let U=0;U<3800;U++)w.fillStyle=U%2?"#25140b0d":"#fff0c20c",w.fillRect(a(U+1e3)*256,a(U+1943)*256,a(U+19)*5+1,a(U+83)*2+1)}else if(f==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let U=0;U<7e3;U++){let N=a(U+583)*.1;w.fillStyle=U%2?"rgba(25,27,34,"+N+")":"rgba(255,235,204,"+N+")";let G=1+a(U+443)*5;w.fillRect(a(U+1e3)*256,a(U+1943)*256,G,G*.77)}for(let U=0;U<14;U++){let N=w.createRadialGradient(a(U+14)*256,a(U+21)*256,0,a(U+14)*256,a(U+21)*256,45);N.addColorStop(0,U%2?"#f7dab821":"#181f2a2a"),N.addColorStop(1,"#71666f00"),w.fillStyle=N,w.fillRect(0,0,256,256)}}else{let U=w.createRadialGradient(128,128,0,128,128,128);U.addColorStop(0,f==="glow"?"#ffb65cba":"#05090dc9"),U.addColorStop(.33,f==="glow"?"#ed89363f":"#08060a80"),U.addColorStop(1,f==="glow"?"#ce610600":"#00000000"),w.fillStyle=U,w.fillRect(0,0,256,256)}let C=new un(y);return C.colorSpace=Ce,C.wrapS=C.wrapT=Bn,C.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy()),C}let l=c("wood"),h=c("stone"),u=c("glow"),m=c("shadow"),d=new vs,x=B1(yn,n,_n,d,{phase:i,enabled:!e||t.get("coat")!=="before"}),_=[],g=(...f)=>{let y=T(...f);return f[4]?.emissiveIntensity>=.5&&x.fixture(y),y},p=0;_n.dataset.artCount="0";function A(){r&&(yn.shadowMap.needsUpdate=!0),_n.dataset.artCount=String(++p)}function M(f,y,{bump:w=0,repeatX:C=1,repeatY:U=1}={}){return d.load("textures/"+f,N=>{N.colorSpace=Ce,N.wrapS=N.wrapT=Bn,N.repeat.set(C,U),N.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());for(let G of y)G.map=N,w>0&&(G.bumpMap=N,G.bumpScale=w),G.needsUpdate=!0;A()},void 0,()=>{})}function b(){let f=document.createElement("canvas");f.width=128,f.height=256;let y=f.getContext("2d"),w=y.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),y.fillStyle=w,y.fillRect(0,0,128,256);for(let U=0;U<3900;U++)y.fillStyle=U%3?"#5e3a221d":"#fff4d818",y.fillRect(a(U+700)*128,a(U+21)*256,.6+a(U+38)*1.3,1+a(U+447)*5);let C=new un(f);return C.colorSpace=Ce,C.wrapS=Bn,C}let F=document.createElement("canvas");F.width=1024,F.height=512;let R=F.getContext("2d"),L=R.createLinearGradient(0,0,0,512);for(let[f,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])L.addColorStop(f,y);R.fillStyle=L,R.fillRect(0,0,1024,512);for(let f=0;f<330;f++){let y=a(f+518)*1024,w=165+a(f+701)*100,C=12+a(f+629)*84,U=R.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,f%3?"#aab0be0b":"#161f360c"),U.addColorStop(1,"#51596400"),R.save(),R.translate(y,w),R.scale(C,3+a(f+859)*7),R.fillStyle=U,R.fillRect(-1,-1,2,2),R.restore()}let z=new un(F);z.colorSpace=Ce,z.mapping=Qs,n.background=z;let T=(f,y=null,w=.76,C=0,U={})=>new Vi({color:f,map:y,roughness:w,metalness:C,...U}),E=T("#d6b3ab",l,.47),B=T("#e0b7a0",l,.54),W=T("#66504a",l,.57),k=T("#d7b092",l,.49),Z=T("#58483b",l,.61),q=T("#91735b",l,.59),J=T("#427575",l,.73),ot=T("#3d515e",l),j=T("#748d6a",l,.75),ht=T("#cf9849",null,.51,.32),lt=T("#5d513d",null,.44,.49),Et=T("#c4bcb0",h,.73),Rt=T("#9f9690",h,.74),Dt=T("#8e7770",h,.89),ft=document.createElement("canvas");ft.width=ft.height=512;let Mt=ft.getContext("2d");Mt.fillStyle="#a5a29a",Mt.fillRect(0,0,512,512),Mt.globalAlpha=.34,Mt.drawImage(h.image,0,0,512,512),Mt.globalAlpha=1;for(let f=0;f<24;f++){let y=a(f+307)*512,w=a(f+408)*512,C=22+a(f+587)*65,U=Mt.createRadialGradient(y,w,0,y,w,C);U.addColorStop(0,f%3?"#ece0bd1f":"#6d6c641b"),U.addColorStop(1,"#00000000"),Mt.fillStyle=U,Mt.fillRect(y-C,w-C,C*2,C*2)}for(let f=0;f<4;f++){let y=f*128,w=f%2?128:0;for(let C=-1;C<2;C++){let U=C*256+w,N=f*2+(C+2)%2+2e3;Mt.fillStyle=a(N)>.5?"#d9d3c712":"#635f5816",Mt.fillRect(U,y,256,128),Mt.fillStyle="#46423b34",Mt.fillRect(U,y,256,2),Mt.fillRect(U,y,2,128),Mt.fillStyle="#e7ded124",Mt.fillRect(U,y+2,256,1),Mt.fillRect(U+2,y,1,128)}}let Ft=new un(ft);Ft.colorSpace=Ce,Ft.wrapS=Ft.wrapT=Bn,Ft.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let at=T("#c6c1b6",Ft,.94),Ht=T("#bcb7aa",Ft,.92),Yt=[],Zt=[];function re(f,y,w=at,C=null){let U=new Ve,N=C||[];if(!C)for(let st=0;st<f.length;st+=3)N.push(f[st]/4.24,-f[st+2]/4.24);U.setIndex(y),U.setAttribute("position",new pe(f,3)),U.setAttribute("uv",new pe(N,2)),U.computeVertexNormals();let G=new Re(U,w);G.receiveShadow=r,n.add(G)}function be(){let f=[],y=[];for(let w of Rc(Yt,Zt)){let C=f.length/3,U=.004;f.push(w.x0,U,w.z0,w.x0,U,w.z1,w.x1,U,w.z0,w.x1,U,w.z1),y.push(C,C+1,C+2,C+1,C+3,C+2)}re(f,y)}function ve(f,y){let w=[],C=[];for(let N=0;N<=32;N++){let G=f.x0+(f.x1-f.x0)*N/32,st=(f.z0+f.z1)/2,K=y(G,st)+.032;if(w.push(G,K,f.z0,G,K,f.z1),N){let ct=N*2;C.push(ct-2,ct-1,ct,ct-1,ct+1,ct)}}re(w,C,Ht)}let $=T("#777878",h,.84),$e=T("#777d80",h,.86),_e=document.createElement("canvas");_e.width=_e.height=256;let Wt=_e.getContext("2d");Wt.fillStyle="#46533b",Wt.fillRect(0,0,256,256);for(let f=0;f<26;f++){let y=a(f+871)*256,w=a(f+187)*256,C=21+a(f+31)*26,U=Wt.createRadialGradient(y,w,0,y,w,C);U.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][f%4]),U.addColorStop(1,"#0000"),Wt.fillStyle=U,Wt.fillRect(y-C,w-C,C*2,C*2)}for(let f=0;f<3600;f++){let y=a(f+100)*256,w=a(f+1387)*256;Wt.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][f%4],Wt.lineWidth=.6+a(f+57)*.8,Wt.beginPath(),Wt.moveTo(y,w),Wt.lineTo(y+a(f+11)*3-1.6,w+a(f+576)*3.9),Wt.stroke()}let jt=new un(_e);jt.colorSpace=Ce,jt.wrapS=jt.wrapT=Bn,jt.repeat.set(3.1,2.4),jt.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let le=T("#aab78e",jt,1),ee=b(),fe=T("#b9a184",ee,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:ee}),He=T("#e9c78e",ee,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:ee}),H=T("#f3d9b8",null,.52,.09),P=T("#f4d0a6",null,.62,.08),rt=T("#e5b97c",null,.53,.13);M("lacquer.webp",[E,B,k],{bump:.02}),M("stone.webp",[Et,Rt],{bump:.019}),M("plaster.webp",[Dt],{bump:.014}),M("filigree.webp",[H,rt,P],{bump:.01});let gt=T("#843a2b",null,.88),Pt=T("#813d42",l,.88),_t=T("#af8852",null,.62,.18),qt=T("#343e46",null,.83),zt=T("#6e6445",null,.79),Ot=new Zs(1,1,1),ie=new xi(1,1,1,16),Ct=new ts(1,16,10),Jt=new Yn(1,1),de=new xi(.226,.315,1,6),ae=new xi(.245,.224,1,6),Gt=new xi(.208,.177,.455,6),ue=[],tt=[],Bt=X1(n,x,r);function yt(f,y,w,C,U,N,G,st=0,K=Ot,ct=0,vt=0){ue.push({x:f,y,z:w,w:C,h:U,d:N,m:G,rot:st,g:K,rx:ct,rz:vt})}function Y(...f){yt(...f)}function Tt(f,y,w,C,U,N,G="y"){yt(f,y,w,C,U,C,N,0,ie,G==="z"?Math.PI/2:0,G==="x"?Math.PI/2:0)}function St(f,y,w){let[C,U,N]=f;return[C+Math.cos(N)*y+Math.sin(N)*w,U-Math.sin(N)*y+Math.cos(N)*w]}function Lt(f,y,w,C,U,N,G,st,K=0){let[ct,vt]=St(f,y,C);Y(ct,w,vt,U,N,G,st,f[2]+K)}function xe(f,y,w,C,U,N,G=0){let st=new Re(new fc(C,U,5,20),N);return st.position.set(f,y,w),st.rotation.y=G,n.add(st),st}function Ie(f,y,w,C,U,N=!1,G=1,st=0){let K=new oi({map:U,transparent:!0,opacity:N?.37:.56,color:N?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...N?{blending:No}:{}}),ct=new Re(Jt,K);ct.position.set(f,y,w),ct.rotation.x=-Math.PI/2,ct.rotation.z=st,ct.scale.set(C*G,C,1),ct.renderOrder=N?2:1,n.add(ct)}function Me(f,y,w=4.03){Y(f,.119,y,.66,.23,.66,Rt),Y(f,.255,y,.57,.1,.57,Et),Tt(f,.385,y,.268,.17,lt),Tt(f,2.1,y,.223,3.54,E),Tt(f,3.78,y,.238,.14,k),Y(f,3.98,y,.67,.26,.67,B);for(let[C,U,N]of[[.78,4.12,J],[.63,4.23,j],[.87,4.32,W]])Y(f,U,y,C,.12,C,N);Ie(f,.014,y,1.42,m),Tt(f,.422,y,.252,.04,ht),Tt(f,3.719,y,.253,.034,ht);for(let C of[.552,3.64]){let U=new Re(new xi(.226,.226,.143,23,1,!0),H);U.position.set(f,C,y),n.add(U)}}function sn(f,y,w,C,U=!0){let N=Math.min(.072,y*.092,w*.095),G=N*.72;U&&Lt(f,0,C+w/2,.055,y,w,.05,fe);for(let K of[C,C+w])Lt(f,0,K,0,y+N,.072,.097,W),Lt(f,0,K,-.054,y-N,.012,.014,rt);for(let K of[-1,1])Lt(f,K*y*.5,C+w*.5,0,N,w,.096,k),Lt(f,K*y*.5,C+w*.5,-.053,N*.19,w-.07,.014,rt);let st=y>1.75?7:y>1.04?5:3;for(let K=1;K<=st;K++){let ct=y*(K/(st+1)-.5);Lt(f,ct,C+w*.5,0,G*.58,w-.066,.059,k)}for(let K of[.205,.795])Lt(f,0,C+w*K,-.013,y-N,G*.7,.091,W)}let Jn=F1({block:yt,surface:g,wood:l});function ss(f,y,w){_.push([f,y,3.8,.87]),Jn(f,y,w)}let Vn=U1({box:Y,block:yt,cyl:Tt,surface:T,wood:l,stone:h,boxG:Ot});function qe(f,y,w){ss(f,y,3.98),Ie(f-.12,.022,y,3.52,u,!0,.86)}function An(f,y,w){let U=w*.77;Tt(f,3.88,y,.015,.55,lt),yt(f,3.14+.3,y,1,.125,1,W,.26,de),yt(f,3.14-.265,y,.91,.086,.91,W,.26,ae);let N=new Re(Gt,He.clone());N.position.set(f,3.14,y),N.rotation.y=.26,n.add(N),tt.push([N,U]),_.push([f,y,3.5,.76]),yt(f,3.14+.215,y,1.02,.049,1.02,_t,.26,ae),yt(f,3.14-.224,y,.87,.037,.87,_t,.26,ae);for(let st=0;st<6;st++){let K=st*Math.PI/3+.26;Tt(f+Math.sin(K)*.214,3.14,y+Math.cos(K)*.214,.014,.47,k)}Tt(f,3.14+.39,y,.065,.09,_t),Tt(f,3.14-.34,y,.052,.09,_t),Tt(f,3.14-.43,y,.034,.14,gt),Tt(f,3.14-.545,y,.031,.13,Pt),Tt(f,3.14-.625,y,.023,.079,_t);let G=new Re(new Yn(1.09,1.09),new oi({map:u,transparent:!0,opacity:.27,blending:No,depthWrite:!1}));G.position.set(f,3.14,y),n.add(G),tt.push([G,U,!0]),Ie(f-.12,.022,y,3.72,u,!0,.86)}function Mi(f,y,w,C=!1){for(let[U,N,G]of[[3.89,.13,ht],[4.01,.26,W],[4.17,.102,J],[4.26,.085,j],[4.39,.2,E]])Y(f,U,y,C?w:N,.1,C?N:w,G);for(let U of[-1,1]){let N=U*.137;Y(f+(C?0:N),4.082,y+(C?N:0),C?w-.16:.035,.194,C?.035:w-.16,H),Y(f+(C?0:N*1.12),4.225,y+(C?N*1.12:0),C?w-.16:.022,.048,C?.022:w-.16,rt)}}function Xi(f,y={}){let{outer:w=!1}=y;oe.thresholds.find(G=>Math.hypot(f[0]-G.x,f[1]-G.z)<.09)&&(y={...y,open:!0});let U=Sm(f,y,ut(f[0],f[1])),N=w?E:k;for(let G of[-1,1])Lt(f,G*1.41,1.77,0,.2,3.54,.34,N),Lt(f,G*1.41,.2,0,.37,.31,.39,Rt);Lt(f,0,3.38,0,3.03,.22,.41,N),Lt(f,0,3.54,0,3.26,.145,.49,ht),Lt(f,0,3.71,0,3.3,.155,.48,J),Lt(f,0,.065,0,2.64,.12,.43,q),As(f,U)}Y(0,-.17,-2.61,4.52,.27,24.76,$),Y(5.22,-.171,-12.95,10.48,.27,4.57,$),Yt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),Y(-2.27,.005,-2.64,.13,.025,24.5,$e),Y(2.27,.005,-.59,.13,.025,20.56,$e),Y(4.1,.005,-15.19,12.76,.025,.13,$e),Y(6.34,.005,-10.71,8.2,.025,.13,$e);let ai=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let f of ai)Me(-2.2,f),f>=-9.08&&Me(2.2,f);Me(2.2,-10.75);for(let f of[2.2,4.9,7.6,10.17])Me(f,-15.18),f>2.2&&Me(f,-10.73);for(let f=0;f<ai.length-1;f++){let y=(ai[f]+ai[f+1])/2,w=ai[f]-ai[f+1];if(Y(-2.32,1.88,y,.19,3.7,w,Dt),Y(-2.31,4.082,y,.2,.727,w,W),Y(-2.19,.47,y,.11,.73,w-.19,E),Y(-2.15,.85,y,.13,.1,w-.28,k),sn([-2.16,y,-Math.PI/2],w-.62,1.88,1.04,!0),Y(-2.086,3.112,y,.077,.32,w-.37,H),Y(-2.082,3.289,y,.067,.039,w-.34,ht),Ie(-.65,.018,y+.035,3.1,u,!0,1.06,.08),Mi(-2.16,y,w),y>-10.4){Mi(2.16,y,w),Y(2.21,.5,y,.22,.11,w-.3,k),Y(2.21,.14,y,.22,.12,w-.28,Rt);for(let C=-2;C<=2;C++)Y(2.21,.34,y+C*.44,.078,.34,.085,W)}}for(let f of[-15.21,-10.73]){let y=f<-14?2.16:2.28,w=10.14;for(let C=0;C<3;C++){let U=y+(w-y)*C/3,N=y+(w-y)*(C+1)/3,G=(U+N)/2,st=N-U;if(Mi(G,f,st,!0),f<-14)Y(G,1.9,f,st,3.72,.17,Dt),Y(G,.44,f,st-.2,.72,.15,E),sn([G,f+.17,Math.PI],st-.58,1.78,1.04,!0);else{Y(G,.51,f,st-.24,.12,.24,k),Y(G,.12,f,st-.27,.12,.22,Rt);for(let K=-2;K<=2;K++)Y(G+K*.43,.33,f,.083,.32,.083,W)}}}Y(0,1.84,-15.22,4.51,3.68,.22,Dt),sn([0,-14.99,Math.PI],2.65,1.78,1.03,!0),Y(0,4.054,-15.16,4.51,.79,.18,W),Y(0,3.814,-15.03,4.22,.216,.104,H),Y(0,3.971,-14.99,4.43,.04,.06,ht);for(let f of[-1,1])Y(f*1.8,1.67,9.47,.94,3.34,.2,E),Y(f*1.43,1.65,10.1,.19,3.3,1.34,k);Y(0,3.9,9.47,4.51,1.46,.2,W),Y(0,-.074,10.16,2.88,.15,1.52,$),Y(0,3.33,10.16,2.88,.17,1.52,k),Y(0,1.64,10.94,2.89,3.31,.16,W),sn([0,10.79,0],2.42,1.78,1.03,!0);let ci=[],wn=new Map,rs=new Set,li=P1(n,s,_n),qi=[],Yr=z1(qi,Ra);function Ko(f,y){let w=Ci.court;return f>w.x0+.1&&f<w.x1-.1&&y>w.z0+.1&&y<w.z1-.1||oe.ladies.some(({b:C})=>f>C.x0+.1&&f<C.x1-.1&&y>C.z0+.1&&y<C.z1-.1)||oe.courts.some(({id:C,b:U})=>C==="queen-mother"&&f>U.x0+.1&&f<U.x1-.1&&y>U.z0+.1&&y<U.z1-.1)}function Ts(f,y,w,C,U,N,G){return y<3&&Ko(f,w)||!li.add(f,y,w,C,U,N,G)?null:(qi.push([f,y,w]),[f,w])}function ir(f,y,w={}){let C=w1(w);if(!C)return null;let U=C==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(w.id||"")?-f[3]:f[3],N=String(w.id||f.slice(0,2).join(",")),[G,st]=St(f,y*(w.lateral??1.93),U*(w.distance??(w.perimeter?3.15:.78))),[K,ct]=I1(N,y,G,st);return Ts(K,w.y??Ra(K,ct,!1),ct,f[2]+(U<0?Math.PI:0),C,N,y)}function As(f,y){if(rs.has(y.id))return;rs.add(y.id);let w=new On,C=[],U=[],N=[];w.position.set(y.x,0,y.z),w.rotation.y=f[2];let G=(st,K,ct,vt,Vt,te,Qt,ye)=>{let Ee=new pn;Ee.position.set(K,ct,vt),Ee.scale.set(Vt,te,Qt),st.add(Ee);let Se=oe.gates.some(Qn=>Qn.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",Wn=ye.id+"|"+Se,gn=wn.get(Wn);gn||(gn={mat:ye,parts:[],mesh:null},wn.set(Wn,gn));let jn={node:Ee,batch:gn,i:gn.parts.length};gn.parts.push(jn),N.push(jn)};for(let st of[-1,1]){let K=new On;K.position.x=st*1.28,w.add(K),C.push({pivot:K,side:st});let ct=-st*.64;G(K,ct,1.657,0,1.267,2.994,.119,E),y.portal&&st===1&&G(K,-1.279,1.657,0,.061,2.994,.142,k);for(let vt of[-1,1]){let Vt=vt*.068;G(K,ct,1,Vt,1.046,1.015,.026,k),G(K,ct,2.43,Vt,1.046,1.007,.026,k);for(let te of[1.5,1.69,2.92])G(K,ct,te,Vt,1.206,.047,.081,W);for(let te of[-1,1])G(K,ct+te*.503,2.43,Vt,.031,1.02,.051,rt),G(K,ct+te*.491,1,Vt,.025,.99,.047,q);for(let te of[-.31,0,.31])G(K,ct+te,2.43,Vt,.031,.896,.051,W);G(K,-st*1.03,1.387,Vt,.126,.163,.052,_t),G(K,-st*1.036,1.347,vt*.107,.059,.071,.047,lt)}}if(y.guardSide&&y.monument!=="umen")for(let st of y.pair?[-1,1]:[1]){let K=ir([...f,y.guardSide],st,y);K&&U.push(K)}w.updateMatrixWorld(!0),ci.push({gate:y,group:w,parts:N,angle:f[2],hinges:C,guards:U,open:0,waiting:!1,swing:1,access:"unbuilt"})}function D(){for(let f of wn.values()){let y=new Js(Ot,f.mat,f.parts.length);for(let w of f.parts)y.setMatrixAt(w.i,w.node.matrixWorld);y.receiveShadow=r,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,f.mesh=y,n.add(y)}}function it(f){for(let{pivot:y,side:w}of f.hinges)y.rotation.y=w*f.swing*f.open*Math.PI*.5;f.group.updateMatrixWorld(!0);for(let{node:y,batch:w,i:C}of f.parts)w.mesh.setMatrixAt(C,y.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0}function ut(f,y){return Ci.gates.find(w=>Math.hypot(f-w.x,y-w.z)<.15)||oe.gates.find(w=>Math.hypot(f-w.x,y-w.z)<.1)||oe.thresholds.filter(w=>Math.hypot(f-w.x,y-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function v(f,y,w,C=!1){for(let U of ci){if(!U.open&&!U.waiting&&Math.abs(U.gate.x-f)>4.4&&U.access!=="portal"||!U.open&&!U.waiting&&Math.abs(U.gate.z-y)>4.4&&U.access!=="portal")continue;let N=xl(f,y,U.gate,U.waiting),G=U.access==="open"&&(N.near||!N.clear&&U.open>.55);if(G&&!U.waiting&&U.open<.02){let K=(f-U.gate.x)*Math.sin(U.angle)+(y-U.gate.z)*Math.cos(U.angle);U.swing=U.gate.id==="cabinet"||K<=0?1:-1}U.waiting=G;let st=vm(U.open,G,w,$o||C);U.open!==st&&(U.open=st,it(U))}}function S(f,y){return ci.every(w=>{let C=w.gate;if(Math.abs(C.x-f)>3.2||Math.abs(C.z-y)>3.2)return!0;let U=xl(f,y,C);return(C.id==="cross"||C.id==="screen")&&Math.abs(U.along)<.19&&Math.abs(U.cross)>1.23&&Math.abs(U.cross)<Ci.w+.06?!1:w.access==="open"&&w.open>=.78||U.clear})}Xi([0,9.3,0]),Xi([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let f of[-2.4,-7.2,-12.4,4.25])qe(-.1,f,f+8);qe(4.3,-12.95,6),qe(8.35,-12.95,7);let I=T("#625e57",l,.86),O=T("#536a69",l,.86);function V(f,y,w,C,U,N=!1){if(C<.33||U<.44)return;let G=(K,ct,vt,Vt,te,Qt,ye=0)=>Y(f+(N?ct:K),w+ye,y+(N?K:ct),N?te:Vt,vt,N?Vt:te,Qt);G(0,0,.048,U*.64,C,I);for(let K of[-1,1])G(K*U*.33,0,.071,.085,C,O,-.014),G(K*U*.371,0,.094,.035,C,rt,-.022);let st=Math.max(1,Math.floor(C/2.8));for(let K=0;K<st;K++){let ct=(K+.5)*C/st-C*.5;G(0,ct,.088,U*.71,.175,W,-.017),G(0,ct,.096,U*.59,.047,O,-.021)}}Y(0,4.56,-2.66,4.7,.26,24.8,W),Y(6.26,4.56,-12.95,8.1,.26,4.6,W),V(0,-2.57,4.404,23.72,4.4),V(6.36,-12.95,4.396,7.66,4.31,!0);for(let f=0;f<34;f++){let y=9.18-.714*f;Y(0,4.35,y,4.66,.136,.105,f%4===0?J:q),f%4===0&&Y(0,4.22,y,4.68,.07,.25,W)}for(let f=0;f<12;f++){let y=2.24+f*.707;Y(y,4.35,-12.95,.1,.133,4.64,f%4===0?J:q),f%4===0&&Y(y,4.24,-12.95,.19,.09,4.56,W)}let X=T("#737d81",h);M("stone.webp",[X],{bump:.012,repeatX:8,repeatY:8}),Y(6.8,-.52,3.6,8.9,.61,20.5,X),Y(6.77,-.534,-8.7,8.91,.54,4.35,X);let et=T("#aeaa9b",h,.61),nt=T("#686c6c",h,.8),pt=document.createElement("canvas");pt.width=256,pt.height=128;let dt=pt.getContext("2d"),xt=dt.createLinearGradient(0,0,256,128);xt.addColorStop(0,"#1c3032"),xt.addColorStop(.52,"#304448"),xt.addColorStop(1,"#243c40"),dt.fillStyle=xt,dt.fillRect(0,0,256,128);for(let f=0;f<320;f++){let y=a(f+4)*256,w=a(f+25)*128,C=6+a(f+378)*26;dt.strokeStyle=f%4?"#99bbc115":"#e7d4a924",dt.lineWidth=.25+a(f+51)*.65,dt.beginPath(),dt.moveTo(y,w),dt.quadraticCurveTo(y+C*.6,w+1.6,y+C,w-.47),dt.stroke()}let bt=new un(pt);bt.colorSpace=Ce,bt.wrapS=bt.wrapT=Bn,bt.repeat.set(2.2,1.8);let It=(f,y,w,C)=>Y((f.x0+f.x1)*.5,y,(f.z0+f.z1)*.5,f.x1-f.x0,w,f.z1-f.z0,C),At=ln.bounds,mt=ln.pool,Nt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let f of[{...Nt,x1:mt.x0},{...Nt,x0:mt.x1},{x0:mt.x0,x1:mt.x1,z0:Nt.z0,z1:mt.z0},{x0:mt.x0,x1:mt.x1,z0:mt.z1,z1:Nt.z1}])It(f,-.34,.34,X);Yt.push(At),Zt.push(mt,...ln.lawns);for(let f of ln.lawns)It(f,-.045,.106,le);let wt=ig(n,mt,bt,{lit:r}),Ut=T("#c0b9ab",h,.77),$t=T("#928773",h,.83),me=T("#a1865f",h,.71,.13),ze=T("#8b7c65",h,.89),he=new xi(.093,.099,1,16),Ne=new ts(1,8,6);function rn(f,y,w,C){yt(f,y,w,.99,.029,.99,ze,0,he,Math.PI/2),yt(f,y,w+C*.021,.027,.03,.023,me,0,Ct);for(let U=0;U<5;U++){let N=U*Math.PI*2/5;yt(f+Math.cos(N)*.045,y+Math.sin(N)*.045,w+C*.022,.028,.015,.016,me,0,Ne,0,N)}}let Le=new xi(.071,.109,1,6),Ge=new xi(.087,.054,1,8);function Oe(f,y,w,C,{bridge:U=!1,height:N=.43,finish:G=()=>0}={}){let st=w-f,K=C-y,ct=Math.hypot(st,K);if(ct<.075)return;let vt=-Math.atan2(K,st),Vt=st/ct,te=K/ct,Qt=U?.5:.65,ye=Math.max(1,Math.round(ct/Qt)),Ee=ct/ye,Se=(N-.119)/.311,Wn=gn=>.119+(gn-.119)*Se;for(let gn=0;gn<ye;gn++){let jn=(gn+.5)*Ee,Qn=f+jn*Vt,Ui=y+jn*te,Wu=G(Qn,Ui),Xu=U?Math.atan2(G(Qn+.015,Ui)-G(Qn-.015,Ui),.03):0;yt(Qn,Wu+N,Ui,Ee+(U?.012:.003),.101,.129,Ut,vt,Ot,0,Xu),yt(Qn,Wu+N-.067,Ui,Ee-.009,.035,.109,$t,vt,Ot,0,Xu),yt(Qn,Wu+.119,Ui,Ee-.011,.059,.139,et,vt,Ot,0,Xu);for(let Lg of[-1,1]){let Ep=jn+Lg*Ee*.24,Jc=f+Ep*Vt,$c=y+Ep*te,qu=G(Jc,$c);yt(Jc,qu+Wn(.204),$c,.98,.131*Se,.98,Ut,vt,Le),yt(Jc,qu+Wn(.284),$c,1,.088*Se,1,$t,vt,Ge),Y(Jc,qu+Wn(.352),$c,.111,.075*Se,.111,et,vt)}}for(let gn of[0,ct]){let jn=f+gn*Vt,Qn=y+gn*te,Ui=G(jn,Qn);Y(jn,Ui+.096,Qn,.24,.14,.24,et,vt),Y(jn,Ui+N*.56,Qn,.183,N*.76,.183,Ut,vt),Y(jn,Ui+N+.032,Qn,.235,.079,.235,$t,vt),yt(jn,Ui+N+.113,Qn,.106,.074,.106,Ut,vt,Ct)}}let Pe=ln.bridges[0],bi=(Pe.z0+Pe.z1)/2,os=Pe.z1-Pe.z0;for(let f of[mt.x0,mt.x1]){let y=(mt.z0+mt.z1)/2,w=mt.z1-mt.z0,C=f===mt.x0?.062:-.062;Y(f,-.258,y,.29,.61,w+.13,nt),Y(f,.056,y,.291,.113,w+.18,et),Y(f,.118,y,.326,.047,w+.18,$t);for(let[U,N]of[[mt.z0+.2,Pe.z0-.43],[Pe.z1+.39,-10.51],[-9.21,mt.z1-.21]])Oe(f+C,U,f+C,N)}for(let f of[mt.z0,mt.z1]){let y=(mt.x0+mt.x1)*.5,w=mt.x1-mt.x0,C=f===mt.z0?.073:-.073;Y(y,-.258,f,w,.6,.24,nt),Y(y,.057,f,w-.19,.112,.29,et),Y(y,.116,f,w-.23,.047,.31,$t),Oe(mt.x0+.24,f+C,mt.x1-.24,f+C)}ve(Pe,Ds);let jo=21,Pc=(Pe.x1-Pe.x0)/jo;for(let f=0;f<jo;f++){let y=Pe.x0+(f+.5)*Pc,w=Ds(y,bi),C=Math.atan2(Ds(y+.01,bi)-Ds(y-.01,bi),.02);yt(y,w-.209,bi,Pc+.022,.362,os+.3,nt,0,Ot,0,C);for(let U of[Pe.z0-.155,Pe.z1+.155])yt(y,w-.062,U,Pc-.013,.173,.129,f%4?et:Ut,0,Ot,0,C),yt(y,w+.028,U,Pc+.004,.044,.159,$t,0,Ot,0,C),f%3===1&&rn(y,w-.033,U+(U>bi?.071:-.071),U>bi?1:-1)}for(let f of[Pe.z0-.106,Pe.z1+.106]){let y=C=>Ds(C,bi),w=[Pe.x0+.05,Pe.x0+1.5,(Pe.x0+Pe.x1)*.5,Pe.x1-1.5,Pe.x1-.05];Oe(w[0],f,w.at(-1),f,{bridge:!0,height:.69,finish:y});for(let C of w.slice(1,-1)){let U=y(C);Y(C,U+.379,f,.162,.757,.206,Ut),Y(C,U+.749,f,.224,.098,.253,$t),yt(C,U+.831,f,.122,.109,.122,Ut,0,Ct)}}function $n(f,y,w,C){Y(f,-.05,y,w+.6,.42,C+.75,Rt),Y(f,1.53,y,w,2.7,C,Dt);let U=y+C/2+.065;for(let G=-Math.floor(w/2);G<=Math.floor(w/2);G+=2)Y(f+G,1.43,U,.15,2.63,.18,E),sn([f+G+.82,U,Math.PI],1.28,1.71,.76,!0);let N=Math.atan2(1.06,C/2);for(let G of[-1,1])yt(f,3.34,y+G*C*.26,w+.85,.16,Math.hypot(C/2,1.06)+.65,qt,0,Ot,G*N),Y(f,2.83,y+G*(C/2+.35),w+.94,.16,.17,zt);Y(f,3.91,y,w+.46,.17,.15,zt)}let Ic=document.createElement("canvas");Ic.width=512,Ic.height=128;let Si=Ic.getContext("2d");Si.fillStyle="#938e80",Si.fillRect(0,0,512,128),Si.globalAlpha=.38,Si.drawImage(h.image,0,0,512,128),Si.globalAlpha=1;for(let f=0;f<2;f++){let y=f*64,w=f*64;for(let C=-1;C<4;C++){let U=C*128+w;Si.fillStyle=C%3?"#615b5015":"#e0d7b921",Si.fillRect(U,y,128,64),Si.fillStyle="#504b413e",Si.fillRect(U,y,128,2),Si.fillRect(U,y,2,64),Si.fillStyle="#d5cec01f",Si.fillRect(U+2,y,1,64)}}let Qo=new un(Ic);Qo.colorSpace=Ce,Qo.wrapS=Qo.wrapT=Bn,Qo.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let rg=T("#ada99e",Qo,.94,0,{side:tn}),zc=[],Xd=[],qd=[];function og(f,y,w,C){for(let U of[-1,1]){let N=U*.218,G=.035,st=.375,K=w*.5,ct=zc.length/3,vt=C?f-K:y-K,Vt=vt+w;C?zc.push(vt,G,y+N,Vt,G,y+N,vt,st,y+N,Vt,st,y+N):zc.push(f+N,G,vt,f+N,G,Vt,f+N,st,vt,f+N,st,Vt),Xd.push(vt/2.86,0,Vt/2.86,0,vt/2.86,1,Vt/2.86,1),qd.push(ct,ct+1,ct+2,ct+2,ct+1,ct+3)}}function ag(){let f=new Ve;f.setIndex(qd),f.setAttribute("position",new pe(zc,3)),f.setAttribute("uv",new pe(Xd,2)),f.computeVertexNormals();let y=new Re(f,rg);y.receiveShadow=r,n.add(y)}function Yd(f,y,w,C){if(w<.08)return;let U=(G,st,K,ct,vt,Vt)=>Y(f+(C?G:0),st,y+(C?0:G),C?K:vt,ct,C?vt:K,Vt);U(0,.202,w,.4,.408,Rt),og(f,y,w,C),U(0,.415,w,.087,.445,et),U(0,2.38,w,.051,.365,k),U(0,2.528,w+.035,.073,.485,q);for(let G of[-1,1])Y(f+(C?0:G*.255),2.581,y+(C?G*.255:0),C?w+.04:.14,.07,C?.14:w+.04,zt);let N=Math.floor(w/3.25);for(let G=1;G<=N;G++)U((G/(N+1)-.5)*w,.21,.115,.38,.451,et)}function Ye(f,y,w){let C=(y+w)/2,U=w-y;Y(f,1.18,C,.29,2.52,U,Dt),Yd(f,C,U,!1),Y(f,2.52,C,.53,.17,U+.12,qt),Y(f-.13,2.43,C,.17,.061,U+.1,zt)}function We(f,y,w){let C=(y+w)/2,U=w-y;Y(C,1.18,f,U,2.52,.29,Dt),Yd(C,f,U,!0),Y(C,2.52,f,U+.12,.17,.53,qt),Y(C,2.42,f+.13,U+.1,.058,.17,zt)}let ta=ln.exits.east,Zr=ln.exits.south,ea=ln.exits.north;Ye(At.x1+.3,At.z0,ta.z-1.42),Ye(At.x1+.3,ta.z+1.42,At.z1),We(At.z1-.24,At.x0,Zr.x-1.42),We(At.z1-.24,Zr.x+1.42,At.x1+.34),We(At.z0-.23,At.x0,ea.x-1.42),We(At.z0-.23,ea.x+1.42,At.x1+.34),Ye(At.x0+.225,At.z0,-14.91),Ye(At.x0+.225,-10.97,At.z1);function fn(f,y,w,C=!1,U={}){let N=[f,y,w];Xi(N,{outer:!0,open:C,...U});let G=Math.cos(w),st=-Math.sin(w);for(let K of[-1,1])Me(f+K*1.76*G,y+K*1.76*st,4.03);for(let K=-2;K<=2;K++){let ct=K*.22;Lt(N,0,4.512-Math.abs(K)*.123,ct,4.31+Math.abs(K)*.14,.122,.277,qt)}Lt(N,0,4.67,0,4.48,.082,.15,zt),Lt(N,0,4.09,0,4.1,.15,.916,J)}fn(At.x1+.26,ta.z,Math.PI/2,!0),fn(Zr.x,At.z1-.17,0,Zr.open,{id:"yardSouth",label:Zr.label}),fn(ea.x,At.z0-.16,Math.PI,ea.open,{id:"yardNorth",label:ea.label});let as=[At.x1+.26,ta.z,Math.PI/2],Lc=T("#a78350",null,.61,.29),cg=T("#4e382c",l,.69);Lt(as,0,3.98,-.53,2.038,.78,.145,cg),Lt(as,0,3.982,-.61,1.77,.753,.032,P);for(let f of[3.59,4.37])Lt(as,0,f,-.608,2.11,.039,.096,Lc);for(let f of[-1,1]){let y=f*1.196;Lt(as,y,3.945,-.57,.246,.63,.089,E),Lt(as,y,4.31,-.567,.332,.07,.155,Lc),Lt(as,f*1.56,4.22,-.427,.294,.13,.28,J),Lt(as,f*1.56,4.13,-.431,.225,.06,.237,Lc),Lt(as,f*1.57,3.65,-.396,.401,.12,.27,k)}for(let f=0;f<12;f++){let y=(f-5.5)*.291;Lt(as,y,4.315,-.654,.093,.083,.05,[J,Lc,q][f%3])}let _u=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[f,y,w]of r?_u:[_u[0],_u[3]]){let C=new mc("#ffbb78",w,5.6,2);C.position.set(f,1.71,y),n.add(C),Ie(f+.38,.012,y,1.24,m,!1,.73,.11)}let lg=new Ar(1,1),Zd=T("#4e5441",h,.99),Jd=T("#5c584c",h,.96);for(let f of ln.trees){for(let y=0;y<7;y++){let w=y*2.399+f.variant*.58,C=.14+a(y+f.variant*27)*.11,U=f.x+Math.cos(w)*C,N=f.z+Math.sin(w)*C;yt(U,.038,N,.093+a(y+19)*.043,.071+a(y+10)*.055,.084,y%3?Jd:Zd,w,lg,.16,.22)}Ie(f.x,.019,f.z,2.14,m,!1,.67,.34)}let hg=N1({block:yt,surface:g,stone:h,wood:l}),na=[],$d=[],ug=L1(oe.galleries);function Kd(f,y,w=0){return w<3&&(ug(f,y,.22)||D1(na,f,y))?!1:(w<3&&_.push([f,y,4,.76]),hg(f,y,w),!0)}function Cs(f,y){$d.push([f,y])}for(let[f,y]of ln.posts)Cs(f,y);let Hn=En.bounds,yu=Hn.x1+.19,vu=Hn.z0-.18,Mu=Hn.z1+.18;function In(f,y,w,C,U=!1){let N=y===C,G=N?w-f:C-y,st=(f+w)*.5,K=(y+C)*.5;Y(st,1.9,K,N?G:.185,3.8,N?.185:G,Dt),Y(st,.49,K,N?G:.214,.78,N?.214:G,W),Y(st,.91,K,N?G:.227,.084,N?.227:G,k);let ct=Math.max(1,Math.floor(G/1.13));if(G>.39)for(let vt=0;vt<ct;vt++)for(let Vt of[-.118,.118]){let te=((vt+.5)/ct-.5)*G,Qt=G/ct-.091;Y(st+(N?te:Vt),.47,K+(N?Vt:te),N?Qt:.043,.47,N?.043:Qt,k),Y(st+(N?te:Vt*1.22),.47,K+(N?Vt*1.22:te),N?Qt-.068:.018,.36,N?.018:Qt-.068,W)}for(let vt of[3.51,3.65,3.87])Y(st,vt,K,N?G:.22,.075,N?.22:G,vt===3.65?H:k);if(!U)for(let[vt,Vt]of[[.23,1],[.77,-1]]){let te=N?f+G*vt:f,Qt=N?y:y+G*vt,ye=Math.min(1.05,G*.36);Y(te,2.035,Qt,N?ye:.226,1.35,N?.226:ye,W);let Ee=N?[te,Qt+.173,Math.PI]:[te+.173,Qt,-Math.PI/2],Se=N?[te,Qt-.173,0]:[te-.173,Qt,Math.PI/2];sn(Ee,ye-.11,1.29,1.39,!0),sn(Se,ye-.11,1.29,1.39,!0)}}for(let f of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])In(...f);function sr(f,y,w,C){y>3&&na.push(...f);let U=st=>Array.from(new Set(f.flatMap(K=>[K[st+"0"],K[st+"1"]]))).sort((K,ct)=>K-ct),N=U("x"),G=U("z");for(let st=1;st<N.length;st++)for(let K=1;K<G.length;K++){let[ct,vt,Vt,te]=[N[st-1],N[st],G[K-1],G[K]],Qt=(ct+vt)*.5,ye=(Vt+te)*.5;f.some(Ee=>en(Ee,Qt,ye))&&It({x0:ct,x1:vt,z0:Vt,z1:te},y,w,C)}}let jd=En.approach.slice(0,4);Yt.push(...En.approach),sr(jd,4.14,.28,W),V(37.22,-12.95,4.017,4.77,2.45,!0),V(40.74,-16.35,4.019,4.3,2.62);for(let f=0;f<10;f++)for(let y=0;y<8;y++){let w=34.55+(f+.5)*1.01,C=-19.12+(y+.5)*1;if(!jd.some(N=>en(N,w,C)))continue;Y(w,4,C,1.02,.105,.17,(y+f)%4===0?E:q)}for(let[f,y,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])qe(f,y,w);Yt.push(Hn),Zt.push(...En.lawns);for(let f of En.lawns)It(f,-.045,.106,le);Ye(Hn.x0-.16,Hn.z0,-18.8),Ye(Hn.x0-.16,-16.08,Hn.z1),fn(Hn.x0-.13,En.entries.toCourt.z,Math.PI/2,!0);let ia=En.exits.east,sa=En.exits.north,ra=En.exits.south;Ye(yu,Hn.z0,ia.z-1.42),Ye(yu,ia.z+1.42,Hn.z1),We(vu,Hn.x0,sa.x-1.42),We(vu,sa.x+1.42,Hn.x1+.19),We(Mu,Hn.x0,ra.x-1.42),We(Mu,ra.x+1.42,Hn.x1+.19),fn(yu,ia.z,Math.PI/2,ia.open),fn(sa.x,vu,Math.PI,sa.open,{id:"residenceNorth",label:sa.label}),fn(ra.x,Mu,0,ra.open,{id:"residenceSouth",label:ra.label}),$n(47.22,-28.54,8.63,3.71),$n(60.35,-4.75,6.65,3.66);for(let[f,y]of En.posts)Cs(f,y);let hi=Mn.bounds,Jr=Mn.northGate,oa=Mn.eastGate,bu=hi.z0-.18,Su=hi.z1+.18,wu=hi.x1+.18,Eu=hi.x0-.15,aa=54.34,Qd=52.92,tp=55.76;Yt.push(...Mn.approach),sr(Mn.approach,4.18,.24,W),V(aa,-28.05,4.061,5.27,2.67);for(let f of[Qd,tp])In(f,-31,f,-24.83);for(let f=0;f<6;f++){let y=-30.61+f*1.03;Y(aa,4.03,y,2.91,.132,.179,f%2?q:J)}qe(aa,-28.16,18),Yt.push(hi),Zt.push(...Mn.lawns);for(let f of Mn.lawns)It(f,-.045,.106,le);We(Su,hi.x0,Qd),We(Su,tp,hi.x1),fn(aa,Su,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),We(bu,hi.x0,Jr.x-1.42),We(bu,Jr.x+1.42,hi.x1),Ye(wu,hi.z0,oa.z-1.42),Ye(wu,oa.z+1.42,hi.z1),fn(Jr.x,bu,Math.PI,Jr.open,{id:"northCourtNorth",label:Jr.label}),fn(wu,oa.z,Math.PI/2,oa.open,{id:"northCourtEast",label:oa.label});let ca=Mn.westGate;Ye(Eu,hi.z0,ca.z-1.42),Ye(Eu,ca.z+1.42,hi.z1),fn(Eu,ca.z,-Math.PI/2,ca.open,{id:"northCourtWest",label:ca.label});for(let f=0;f<Mn.arcade.length;f++){let y=Mn.arcade[f];if(Me(46.1,y,3.81),Me(47.24,y,3.81),Mn.arcade[f+1]-y<2.1){let w=y+.98;Mi(46.14,w,1.96),Y(46.64,4.35,w,1.73,.27,2,W),Y(46.64,4.52,w,2.06,.17,2.05,qt)}}$n(47.47,-47.33,8.95,3.92),$n(60.49,-48.16,8.48,3.89);for(let[f,y]of Mn.posts)Cs(f,y);let Ke=an.bounds,mn=an.pond,$r=an.northGate,rr=an.eastGate,Dc=an.entry.x,ep=52.88,np=55.8;Yt.push(...an.approach),sr(an.approach,4.23,.23,W),V(Dc,-48.46,4.114,6.37,2.63);for(let f of[ep,np])In(f,-51.32,f,-44.5);for(let f=0;f<7;f++){let y=-50.94+f*1.03;Y(Dc,4.07,y,2.87,.135,.178,f%3?q:J)}qe(Dc,-48.23,21),We(Ke.z1+.15,Ke.x0,ep),We(Ke.z1+.15,np,Ke.x1),fn(Dc,Ke.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),We(Ke.z0-.18,Ke.x0,$r.x-1.42),We(Ke.z0-.18,$r.x+1.42,Ke.x1+.19),Ye(Ke.x1+.18,Ke.z0,rr.z-1.42),Ye(Ke.x1+.18,rr.z+1.42,Ke.z1),Ye(Ke.x0-.16,Ke.z0,Ke.z1),fn($r.x,Ke.z0-.18,Math.PI,$r.open,{id:"gardenNorth",label:$r.label}),fn(Ke.x1+.18,rr.z,Math.PI/2,rr.open,{id:"gardenEast",label:rr.label});let or=new Lo;or.moveTo(Ke.x0,-Ke.z0),or.lineTo(Ke.x1,-Ke.z0),or.lineTo(Ke.x1,-Ke.z1),or.lineTo(Ke.x0,-Ke.z1),or.closePath();let ip=new Er;ip.absellipse(mn.x,-mn.z,mn.rx+.08,mn.rz+.08,0,Math.PI*2,!0),or.holes.push(ip);let sp=new uc(or,42),Uc=sp.attributes.uv;for(let f=0;f<Uc.count;f++)Uc.setXY(f,Uc.getX(f)*.12,Uc.getY(f)*.12);let Nc=new Re(sp,le);Nc.rotation.x=-Math.PI*.5,Nc.position.y=.008,Nc.receiveShadow=r,n.add(Nc);let fg=xu(n,{x:mn.x,z:mn.z,rx:mn.rx+.045,rz:mn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},bt,{lit:r}),dg=new Ar(1,1);for(let[f,y,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let C=mn.x+Math.cos(f)*(mn.rx-.22),U=mn.z+Math.sin(f)*(mn.rz-.27);yt(C,w*.27-.077,U,y,w*.68,y*.81,f>2&&f<3?Rt:et,f,dg,.12,.34)}for(let f=0;f<56;f++){let y=f/56*Math.PI*2,w=(f+1)/56*Math.PI*2,C=mn.x+Math.cos(y)*(mn.rx+.105),U=mn.x+Math.cos(w)*(mn.rx+.105),N=mn.z+Math.sin(y)*(mn.rz+.105),G=mn.z+Math.sin(w)*(mn.rz+.105),st=Math.hypot(U-C,G-N),K=-Math.atan2(G-N,U-C),ct=(C+U)*.5,vt=(N+G)*.5;Y(ct,-.163,vt,st+.02,.25,.174,Rt,K),Y(ct,-.029,vt,st+.009,.132,.197,f%5===0?Rt:et,K),Y(ct,.043,vt,st+.004,.031,.15,Ut,K)}let pg=T("#c0bcab",Ft,.94,0,{side:tn});function rp(f){for(let y of f.paths){let w=[],C=[],U=[];for(let st=0;st<y.length;st++){let[K,ct]=y[st],[vt,Vt]=y[Math.max(0,st-1)],[te,Qt]=y[Math.min(y.length-1,st+1)],ye=Math.hypot(te-vt,Qt-Vt),Ee=f.pathHalfWidth;for(let Se of[-1,1]){let Wn=K+(Qt-Vt)/ye*Ee*Se,gn=ct-(te-vt)/ye*Ee*Se;w.push(Wn,.026,gn),C.push(Wn/4.24,-gn/4.24)}if(st>0){let Se=st*2;U.push(Se-2,Se-1,Se,Se,Se-1,Se+1)}}let N=new Ve;N.setIndex(U),N.setAttribute("position",new pe(w,3)),N.setAttribute("uv",new pe(C,2)),N.computeVertexNormals();let G=new Re(N,pg);G.receiveShadow=r,n.add(G)}}rp(an);let Tu=an.pavilion,Au=Tu.x,Cu=Tu.z,Rs=(f,y,w,C,U)=>{let N=new Re(new xi(y,w,C,6),U);N.rotation.y=Math.PI/6,N.position.set(Au,f,Cu),N.castShadow=r,N.receiveShadow=r,n.add(N)};Rs(-.04,2.38,2.41,.1,et),Rs(.01,2.35,2.39,.06,Rt);for(let[f,y]of Tu.columns)Me(f,y);Rs(4.24,2.61,2.62,.16,H),Rs(4.38,2.86,2.89,.12,zt),Rs(4.55,2.98,3.12,.213,qt),Rs(4.89,2.35,2.98,.49,qt),Rs(5.34,1.08,2.36,.41,qt),Rs(5.62,.4,1.08,.22,zt),Tt(Au,5.88,Cu,.115,.39,ht),qe(Au,Cu,26);for(let[f,y]of an.lamps)Cs(f,y);let Fc=new Ar(1,1);for(let[f,y]of an.rocks.entries())yt(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,f%2?Rt:et,f*.86,Fc,.19,.28);$n(48.05,-75.25,8.8,4),$n(60.16,-75.14,8.9,3.85);let Cn=Xn.bounds,mg=Xn.approach,Be=Xn.water,wi=Xn.bridge,Kr=Cn.x0-.16,ar=Cn.x1+.18,la=rr.z;Yt.push(mg);for(let f of[la-1.41,la+1.41])We(f,rr.x,Kr);Ye(Kr,Cn.z0,la-1.42),Ye(Kr,la+1.42,Cn.z1),fn(Kr,la,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),We(Cn.z0-.16,Kr,ar),We(Cn.z1+.16,Kr,ar);let Di=Xn.eastGate;Ye(ar,Cn.z0,Di.z-1.42),Ye(ar,Di.z+1.42,Cn.z1);let Oc=(f,y,w,C)=>Y((f+y)/2,-.019,(w+C)/2,y-f,.052,C-w,le);Oc(Cn.x0,Be.x0,Cn.z0,Cn.z1),Oc(Be.x1,Cn.x1,Cn.z0,Cn.z1),Oc(Be.x0,Be.x1,Cn.z0,Be.z0),Oc(Be.x0,Be.x1,Be.z1,Cn.z1);let gg=xu(n,{x:(Be.x0+Be.x1)*.5,z:(Be.z0+Be.z1)*.5,rx:(Be.x1-Be.x0)*.5,rz:(Be.z1-Be.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},bt,{lit:r});for(let f of[Be.x0,Be.x1])for(let[y,w]of[[Be.z0,wi.z0],[wi.z1,Be.z1]]){let C=Math.ceil((w-y)/.76),U=(w-y)/C,N=f===Be.x0?1:-1;for(let st=0;st<C;st++){let K=y+(st+.5)*U;Y(f,-.137,K,.22,.21,U+.005,Rt),Y(f+N*.025,-.03,K,.215,.164,U-.013,st%4?et:Rt),Y(f+N*.025,.06,K,.235,.034,U-.006,Ut)}let G=f+N*.09;Oe(G,y+.23,G,y+Math.min(1.63,(w-y)*.41),{height:.38}),Oe(G,w-Math.min(1.74,(w-y)*.42),G,w-.24,{height:.38})}for(let f of[Be.z0,Be.z1]){let y=(Be.x0+Be.x1)*.5;Y(y,-.048,f,Be.x1-Be.x0,.22,.22,et),Y(y,.064,f,Be.x1-Be.x0+.1,.035,.23,Ut),Oe(Be.x0+.13,f,Be.x1-.13,f,{height:.38})}rp(Xn),ve(wi,dr);let Bc=(wi.z0+wi.z1)/2,xg=wi.z1-wi.z0,Ru=18,Pu=(wi.x1-wi.x0)/Ru;for(let f=0;f<Ru;f++){let y=wi.x0+(f+.5)*Pu,w=dr(y,Bc),C=Math.atan2(dr(y+.01,Bc)-dr(y-.01,Bc),.02);Y(y,w-.18,Bc,Pu+.016,.31,xg+.21,Rt,0,Ot,0,C);for(let U of[wi.z0-.077,wi.z1+.077])Y(y,w+.27,U,Pu+.012,.113,.126,et,0,Ot,0,C),(f%4===0||f===Ru-1)&&Y(y,w+.143,U,.123,.36,.15,Rt)}for(let[f,y]of Xn.lamps)Cs(f,y);for(let[f,y]of Xn.rocks.entries())yt(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,f%2?Rt:et,f*.86,Fc,.19,.28);let Kn=pr,ce=Kn.frame;fn(ar,Di.z,Math.PI/2,Di.open,{id:"eastGardenEast",label:Di.label}),Yt.push(...Kn.arms);let _g=[{x0:Di.x-.14,x1:ce.west+.02,z0:ce.neckNorth-.18,z1:ce.neckSouth+.2},{x0:ce.west-.18,x1:ce.east+.2,z0:ce.north-.14,z1:ce.south+.17}];sr(_g,4.52,.23,W),In(Di.x,ce.neckNorth,ce.west,ce.neckNorth),In(Di.x,ce.neckSouth,ce.west,ce.neckSouth),We(ce.south,ce.west,ce.east),Ye(ce.east,ce.north,ce.south);let kc=ce.south-ce.north,Gc=(ce.north+ce.south)/2;Y(ce.east,3.54,Gc,.265,1.96,kc,Dt),Y(ce.east-.155,3.94,Gc,.128,.21,kc,W),Y(ce.east-.18,3.86,Gc,.07,.042,kc,rt),Y(ce.east-.16,2.77,Gc,.08,.102,kc,k);for(let f=0;f<Kn.bays.length;f++){let y=Kn.bays[f];Me(ce.west,y),f&&Mi(ce.west,(y+Kn.bays[f-1])/2,y-Kn.bays[f-1]);let w=[ce.east-.14,y,Math.PI/2];Lt(w,0,1.52,.143,1.72,1.79,.154,W),sn(w,1.58,1.27,1.03,!0)}let Vc=ce.west+.03,yg=[[ce.north,ce.neckNorth],[ce.neckSouth,ce.south]];for(let[f,y]of yg){if(y-f<.25)continue;let w=(f+y)*.5,C=y-f;Y(Vc,.143,w,.38,.28,C,Rt),Y(Vc,.8,w,.225,.129,C,k),Y(Vc,.34,w,.19,.09,C,W);let U=Math.floor(C/.47);for(let N=0;N<U;N++)Y(Vc,.57,f+(N+.5)*C/U,.1,.46,.104,N%5===0?E:k)}for(let f=0;f<15;f++){let y=ce.north+.54+f*1.22;Y(ce.center,4.21,y,3.54,.15,.143,f%3?q:J)}for(let[f,y]of Kn.lanterns.entries())qe(ce.center,y,31+f);qe(91.37,Di.z,30);let Iu=ce.south-ce.north+.52,Hc=(ce.north+ce.south)/2;for(let f of[-1,1]){let y=ce.center+f*1.03;yt(y,4.91,Hc,2.24,.19,Iu,qt,0,Ot,0,-f*.345),Y(ce.center+f*2.087,4.57,Hc,.108,.13,Iu+.07,zt),Y(91.91,4.64,Di.z+f*1.72,4.95,.15,.16,qt)}Y(ce.center,5.25,Hc,.198,.16,Iu+.2,zt),V(ce.center,Hc,4.343,ce.south-ce.north-.49,ce.east-ce.west-.19),We(ce.north,ce.west-.05,Kn.end.x-1.42),We(ce.north,Kn.end.x+1.42,ce.east+.05),fn(Kn.end.x,Kn.end.z,Math.PI,Kn.end.open,{id:"sideGalleryNorth",label:Kn.end.label}),Y(92.1,-.07,-74.7,5.32,.14,14.95,le),Ye(ar,ce.north,Cn.z0-.16),We(ce.north,ar,ce.west-.04),$n(106.6,-86.86,7.4,4.1);function Wc(f,y,{room:w=!1,id:C,label:U}={}){for(let[N,G,st,K,ct]of[["n",f.z0,f.x0,f.x1,"z"],["s",f.z1,f.x0,f.x1,"z"],["w",f.x0,f.z0,f.z1,"x"],["e",f.x1,f.z0,f.z1,"x"]]){let vt=y.filter(Qt=>Qt.side===N).sort((Qt,ye)=>Qt.axis-ye.axis),Vt=(Qt,ye)=>{if(!(ye-Qt<.025))if(w){ct==="z"?In(Qt,G,ye,G):In(G,Qt,G,ye);let Ee=ct==="z",Se=(Qt+ye)*.5;Y(Ee?Se:G,3.98,Ee?G:Se,Ee?ye-Qt:.204,.4,Ee?.204:ye-Qt,W),Y(Ee?Se:G,4.11,Ee?G:Se,Ee?ye-Qt:.234,.046,Ee?.234:ye-Qt,rt)}else ct==="z"?We(G,Qt,ye):Ye(G,Qt,ye)},te=st;for(let Qt of vt){Vt(te,Math.max(st,Qt.axis-1.42)),te=Qt.axis+1.42;let ye=ct==="z"?Qt.axis:G,Ee=ct==="z"?G:Qt.axis,Se=N==="n"?Math.PI:N==="s"?0:N==="e"?Math.PI/2:-Math.PI/2;Qt.skip||fn(ye,Ee,Se,Qt.open,{id:w?C:C&&`${C}:${N}:${Qt.axis}`,label:Qt.label||U,requires:Qt.requires})}Vt(te,K)}}function op(f,y=!1){Yt.push(...f.arms),sr(f.arms,4.32,.22,W);let w=[...new Set(f.arms.flatMap(K=>[K.x0,K.x1]))].sort((K,ct)=>K-ct),C=[...new Set(f.arms.flatMap(K=>[K.z0,K.z1]))].sort((K,ct)=>K-ct),U=(K,ct)=>f.arms.some(vt=>K>vt.x0&&K<vt.x1&&ct>vt.z0&&ct<vt.z1),N=(K,ct,vt)=>[0,f.line.length-1].some(Vt=>{let[te,Qt]=f.line[Vt],[ye,Ee]=f.line[Vt?Vt-1:1];return vt==="z"?ye===te&&Math.abs(ct-Qt)<.6&&Math.abs(K-te)<=f.w:Ee===Qt&&Math.abs(K-te)<.6&&Math.abs(ct-Qt)<=f.w}),G=(K,ct,vt)=>{if(N((ct+vt)/2,K,"z"))return;let Vt=Math.ceil((vt-ct)/4.3);for(let te=0;te<Vt;te++)In(ct+(vt-ct)*te/Vt,K,ct+(vt-ct)*(te+1)/Vt,K)},st=(K,ct,vt)=>{if(N(K,(ct+vt)/2,"x"))return;let Vt=Math.ceil((vt-ct)/4.3);for(let te=0;te<Vt;te++)In(K,ct+(vt-ct)*te/Vt,K,ct+(vt-ct)*(te+1)/Vt)};for(let K of w)for(let ct=1;ct<C.length;ct++){let vt=C[ct-1],Vt=C[ct],te=(vt+Vt)/2;U(K-.008,te)!==U(K+.008,te)&&st(K,vt,Vt)}for(let K of C)for(let ct=1;ct<w.length;ct++){let vt=w[ct-1],Vt=w[ct],te=(vt+Vt)/2;U(te,K-.008)!==U(te,K+.008)&&G(K,vt,Vt)}for(let K=1;K<f.line.length;K++){let[ct,vt]=f.line[K-1],[Vt,te]=f.line[K],Qt=Math.hypot(ct-Vt,vt-te),ye=Math.max(1,Math.floor(Qt/1.3));for(let Se=0;Se<ye;Se++){let Wn=(Se+.5)/ye,gn=ct+(Vt-ct)*Wn,jn=vt+(te-vt)*Wn;Y(gn,4.14,jn,ct===Vt?f.w*2+.12:.17,.14,ct===Vt?.17:f.w*2+.12,Se%3===0?J:q)}y?Vn.segment(ct,vt,Vt,te,f.w-.08,4.08,{blush:!0}):Qt>1.4&&V((ct+Vt)/2,(vt+te)/2,4.192,Qt-.39,f.w*2-.21,ct!==Vt);let Ee=Math.max(1,Math.floor(Qt/5.6));for(let Se=0;Se<Ee;Se++){let Wn=(Se+.5)/Ee;qe(ct+(Vt-ct)*Wn,vt+(te-vt)*Wn,40+K+Se)}}}let ap=T("#53624f",l,.83),cp=T("#765354",l,.87),vg=T("#aa865f",l,.91);function zu(f){let{x:y,z:w,w:C,d:U,kind:N}=f;if(N==="bookWall"){Y(y,1.05,w,C,1.98,.081,W);for(let G of[-1,0,1])Y(y+G*(C*.5-.056),1.01,w,.114,2,U+.06,k);for(let G of[.21,.59,1,1.43,1.89])if(Y(y,G,w,C,.071,U+.16,k),G<1.6)for(let st=0;st<11;st++){let K=y-C*.435+st*C*.086,ct=.165+st*7%5*.021;Y(K,G+.04+ct*.5,w+U*.13,.16+st%4*.025,ct,U*.7,[fe,j,k,J][(st+Math.round(G*8))%4])}}else if(N==="rack"){Y(y,1.08,w,C,.16,U,W),Y(y,2.01,w,C+.12,.14,U+.1,k);for(let G of[-1,1])Y(y,1.02,w+G*(U-.11)*.5,C,2.03,.12,W);for(let G of[.23,.61,1.05,1.51])Y(y,G,w,C,.072,U,k);for(let G=0;G<8;G++){let st=w-U*.36+G*U*.103;Y(y,.84+G%2*.025,st,C*.68,.32,.115,[fe,J,k][G%3]),Y(y,1.27+G%3*.035,st,C*.6,.29,.135,[fe,j,k][G%3])}}else if(N==="chest")Y(y,.33,w,C,.64,U,W),Y(y,.68,w,C+.07,.11,U+.07,k),Y(y,.41,w+U*.52,C*.16,.12,.038,ht);else if(N==="bed"){Y(y,.23,w,C,.39,U,W),Y(y,.46,w,C-.19,.2,U-.17,ap),Y(y-.55,.6,w+.03,C*.64,.12,U*.83,cp);for(let G of[-1,1])for(let st of[-1,1])Y(y+G*(C*.5-.07),1.25,w+st*(U*.5-.07),.13,2.5,.13,k);Y(y,2.49,w,C+.13,.14,U+.13,k),Y(y-C*.46,1.49,w,.08,1.81,U-.02,gt)}else if(N==="screen"){Y(y,.12,w,C+.2,.19,U+.23,W),Y(y,1.06,w,C,1.65,U,k);for(let G=-1;G<=1;G++)sn([y+G*C/3,w+U*.55,Math.PI],C/3-.17,1.25,.44,!0)}else{let G=N==="bench"?.46:.76;Y(y,G,w,C+.065,.12,U+.065,k);for(let st of[-1,1])for(let K of[-1,1])Y(y+st*C*.37,G*.48,w+K*U*.34,.13,G*.98,.13,W);N==="table"&&(Y(y+.37,G+.086,w+.04,.73,.041,.33,fe),Y(y-.67,G+.095,w-.053,.26,.115,.23,lt))}}function Mg(f){let y=f.bounds,w=(y.x0+y.x1)/2,C=(y.z0+y.z1)/2,U=y.x1-y.x0,N=y.z1-y.z0;Wc(y,[f.door],{room:!0,id:f.id,label:f.label}),Y(w,4.28,C,U+.66,.28,N+.51,W),Y(w,4.41,C,U+.98,.16,N+.83,J);for(let G of[-1,1]){let st=(N+1.16)*.5;yt(w,4.93,C+G*st*.48,U+1.36,.19,st+.24,qt,0,Ot,G*.26,0),Y(w,4.56,C+G*(st+.08),U+1.44,.14,.12,zt)}Y(w,5.29,C,U+1.53,.145,.16,zt),V(w,C,4.123,U-.57,N-.4,!0);for(let G=y.x0+.95;G<y.x1-.4;G+=1.36)Y(G,4.03,C,.145,.15,N+.3,q);for(let G of[w-U*.23,w+U*.23])An(G,C,Math.round(G)%31);if(f.style!=="guard"){let G=f.style==="private"||f.style==="reading"?ap:cp;Y(w,.004,C,U*.53,.032,N*.54,vg),Y(w,.018,C,U*.53-.2,.022,N*.54-.2,G)}for(let G of f.furniture)zu(G)}for(let f of dl.links)op(f);for(let f of dl.courts){let y=f.bounds;Yt.push(y),Zt.push(...f.lawns);for(let w of f.lawns)It(w,-.045,.106,le);Wc(y,f.gates,{id:f.id});for(let[w,C]of f.lamps)Cs(w,C);for(let w of f.rooms)Mg(w)}let De=Ci,Lu=T("#564739",h,.91),bg=T("#6d554b",l,.83);function Sg(){Yt.push(...De.arms),sr(De.arms,4.33,.231,W);let f=[];for(let N of De.arms)f.push({x0:N.x0-11.1,x1:N.x1+11.1,z0:N.z0-9.4,z1:N.z1+9.4});sr(f,-.188,.164,Lu),We(-30.63,120.4,232.3),We(-10.35,120.4,234),Ye(234,-81.4,-30.6),Ye(255.12,-80.4,-30.4),Ye(120.41,-29.6,-24.8),We(-41.12,97.32,114.3),$n(132.03,-33.95,9.12,4.85),$n(154.7,-34.86,12.5,5.1),$n(187.14,-34.7,11.8,5),$n(218.83,-7.42,12.1,4.9),$n(260.96,-58.63,9.5,4.9),$n(228.4,-69.3,10.3,5.5);let y=[...new Set(De.arms.flatMap(N=>[N.x0,N.x1]))].sort((N,G)=>N-G),w=[...new Set(De.arms.flatMap(N=>[N.z0,N.z1]))].sort((N,G)=>N-G),C=(N,G)=>De.arms.some(st=>N>st.x0&&N<st.x1&&G>st.z0&&G<st.z1);function U(N,G,st,K){let ct=G-N,vt=(N+G)*.5;if(ct<.015||!K&&Math.abs(st-De.line[0][0])<.52&&Math.abs(vt-De.line[0][1])<=De.w||K&&Math.abs(st-De.line.at(-1)[1])<.62&&Math.abs(vt-De.line.at(-1)[0])<=De.w)return;Y(K?vt:st,.68,K?st:vt,K?ct:.2,1.37,K?.2:ct,Dt),Y(K?vt:st,.158,K?st:vt,K?ct:.3,.3,K?.3:ct,Lu),Y(K?vt:st,1.376,K?st:vt,K?ct:.33,.12,K?.33:ct,Ut);let Vt=Math.max(1,Math.ceil(ct/3.62)),te=ct/Vt;for(let Qt=0;Qt<Vt;Qt++){let ye=N+(Qt+.5)*te,Ee=K?ye:st,Se=K?st:ye;Y(Ee,.21,Se,.34,.34,.35,et),Tt(Ee,2.07,Se,.132,3.54,E),Y(Ee,3.96,Se,.47,.23,.47,bg),Y(Ee,4.103,Se,.53,.105,.52,J)}Y(K?vt:st,4.09,K?st:vt,K?ct:.24,.23,K?.24:ct,k),Y(K?vt:st,4.263,K?st:vt,K?ct+.07:.52,.112,K?.52:ct+.07,qt)}for(let N of y)for(let G=1;G<w.length;G++){let st=w[G-1],K=w[G],ct=(st+K)*.5;C(N-.008,ct)!==C(N+.008,ct)&&U(st,K,N,!1)}for(let N of w)for(let G=1;G<y.length;G++){let st=y[G-1],K=y[G],ct=(st+K)*.5;C(ct,N-.008)!==C(ct,N+.008)&&U(st,K,N,!0)}for(let N=1;N<De.line.length;N++){let[G,st]=De.line[N-1],[K,ct]=De.line[N],vt=Math.hypot(K-G,ct-st),Vt=Math.max(1,Math.ceil(vt/2.42));for(let Qt=0;Qt<Vt;Qt++){let ye=(Qt+.5)/Vt,Ee=G+(K-G)*ye,Se=st+(ct-st)*ye;Y(Ee,4.16,Se,G===K?De.w*2+.18:.128,.133,G===K?.128:De.w*2+.18,Qt%3?q:J)}N===De.line.length-1&&Vn.segment(G,st,K,ct,De.w-.1,4.09,{blush:!0});let te=Math.max(1,Math.round(vt/8.1));for(let Qt=0;Qt<te;Qt++){let ye=(Qt+.5)/te;qe(G+(K-G)*ye,st+(ct-st)*ye,60+N*7+Qt)}}for(let N of De.gates.filter(G=>G.id==="cross"||G.id==="screen")){N.axis==="x"?(Ye(N.x,N.z-De.w,N.z-1.42),Ye(N.x,N.z+1.42,N.z+De.w)):(We(N.z,N.x-De.w,N.x-1.42),We(N.z,N.x+1.42,N.x+De.w)),fn(N.x,N.z,N.axis==="x"?Math.PI/2:Math.PI,!0);let G=[N.x,N.z,N.axis==="x"?Math.PI/2:Math.PI];Lt(G,0,3.94,-.49,1.87,.3,.103,W),Lt(G,0,3.78,-.56,1.91,.039,.096,rt)}}function wg(){let f=De.court,y=De.room,w=De.gallery,C=De.threshold;Yt.push(f,w),Zt.push(...De.lawns);for(let vt of De.lawns)It(vt,-.045,.106,le);Wc(f,[{side:"s",axis:244.7,open:!0},{side:"n",axis:De.courtyardEntry,open:!0},{side:"e",axis:Ns.line[0][1],open:!0}]);for(let[vt,Vt]of De.posts)Cs(vt,Vt);for(let vt of[w.x0,w.x1])In(vt,w.z0,vt,f.z0,!0);let U=(w.x0+w.x1)*.5,N=w.x1-w.x0,G=(y.z0+f.z0)*.5,st=f.z0-y.z0;na.push({x0:w.x0-.4,x1:w.x1+.4,z0:y.z0-.26,z1:f.z0+.26}),In(w.x0,y.z0,w.x1,y.z0,!0),In(w.x0,y.z0,w.x0,w.z0,!0),In(w.x1,y.z0,w.x1,w.z0,!0);for(let vt of De.adjacentRooms)In(vt.bounds.x1,y.z0,vt.bounds.x1,w.z0,!0);let K=[...De.adjacentRooms,{id:"shinRoom",x:C,bounds:y}],ct=w.x0;for(let vt of K){In(ct,w.z0,vt.x-1.42,w.z0,!0);let Vt=vt.id==="shinRoom";fn(vt.x,w.z0,0,!1,{id:vt.id,label:Vt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ct=vt.x+1.42}In(ct,w.z0,w.x1,w.z0,!0);for(let vt of[y.z0,w.z0,f.z0])Y(U,3.97,vt,N+.075,.43,.186,W),Y(U,4.105,vt,N+.11,.051,.23,q);Y(U,4.28,G,N+.45,.251,st+.43,W);for(let vt of[-1,1])yt(U,4.86,G+vt*st*.26,N+.8,.154,st*.547+.33,qt,0,Ot,vt*.275,0);Y(U,5.25,G,N+.9,.138,.146,zt),Vn.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let vt of[243.68,249.4,254.48])qe(vt,-105.67,Math.round(vt))}function Eg(){let f=Ns,y=f.bounds,[w]=f.line.at(-1);op(f,!0),Yt.push(y),Zt.push(...f.lawns),Wc(y,[{side:"s",axis:w,open:!0},{side:"e",axis:f.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let N of f.lawns)It(N,-.045,.106,le);for(let[N,G]of f.lamps)Cs(N,G);for(let[N,G]of f.pillars)Me(N,G,3.54);let C=f.hall;na.push({x0:C.x-C.w/2-.48,x1:C.x+C.w/2+.48,z0:C.z-C.d/2-.09,z1:C.z+C.d/2+.09}),Vn.segment(C.x-C.w/2+.19,C.z,C.x+C.w/2-.19,C.z,C.d*.5-.28,4.045,{blush:!0}),Yt.push({x0:C.x-C.w/2,x1:C.x+C.w/2,z0:C.z-C.d/2,z1:C.z+C.d/2});for(let N of[-1,1]){let G=C.z+N*C.d*.47;Mi(C.x,G,C.w,!0),Y(C.x,3.82,G,C.w+.32,.13,.2,H),Y(C.x,3.93,G,C.w+.45,.094,.24,J),yt(C.x,4.52,C.z+N*C.d*.245,C.w+.82,.154,C.d*.525,qt,0,Ot,N*.275,0),Y(C.x,4.1,C.z+N*C.d*.515,C.w+.96,.102,.164,zt)}Y(C.x,4.99,C.z,C.w+1,.157,.184,zt),Y(C.x,4.16,C.z,C.w,.183,C.d,W);for(let[N,G]of[[266.04,-128.88],[274.19,-128.88]])qe(N,G,Math.round(N));for(let N of f.benches)zu({...N,kind:"bench"});zu({...f.screen,kind:"screen"});for(let[N,G,st,K]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])yt(N,K*.24,G,st,K*.61,st*.74,et,.72,Fc,.18,.24);$n(265.61,-140.97,7.68,3.89),It({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Lu)}Sg(),wg(),Eg();for(let[f,y]of $d)Kd(f,y)&&Ie(f,.028,y,3.63,u,!0,.77);be(),ag();let Tg=ue.length,lp=[],Ag=$1({box:Y,block:yt,cyl:Tt,meshPaving:re,surface:T,stone:h,wood:l,meadowMap:jt,waterMap:bt,boxG:Ot,sphere:Ct,shutGate:fn,door:Xi,streetLamp:Kd,galleryLamp:ss,ladiesStyle:Vn,guardModel:ir,red:E,plinth:Rt,pavingMat:at,scene:n,addGardenPondLife:xu,fullTrees:lp,rockShape:Fc,finish:x,planting:Bt});for(let f of oe.patrol.segments){let y=[f.lo+34,f.hi-37,f.lo+(f.hi-f.lo)*.36,f.lo+(f.hi-f.lo)*.67];for(let[w,C]of y.entries()){let U=f.axis==="x",N=U?C:f.wall+f.inward*.93,G=U?f.wall+f.inward*.93:C;Ti(N,G)===oe.patrol.level&&Ts(N,oe.patrol.level,G,U?f.inward===1?Math.PI:0:f.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+f.id+w,w%2?1:-1)}}li.mount();let hp=new Set;function jr(f,y,w,C=null,U=!1){let N=f.toFixed(2)+","+y.toFixed(2);hp.has(N)||(hp.add(N),Bt.record(U?"cypress":"pine",f,y,C??3.72+w%3*.22,w))}jr(92.11,-73.72,1),jr(92.04,-79.24,2,4.14,!0),jr(5.54,4.9,0),jr(5.67,-3,1);for(let f of[...ln.trees,...En.trees,...Mn.trees,...an.trees,...Xn.trees,...dl.courts.flatMap(y=>y.trees),...Ci.trees,...Ns.trees])jr(f.x,f.z,f.variant??0);for(let[f,y,w,C]of lp){let U=y>170&&f>62&&f<264,N=y<-278&&f>14&&f<230;jr(f,y,C,w,U||N?C%3!==0:C%7===1)}let Cg=[...oe.lawns,...ln.lawns,...Ci.lawns,...Ns.lawns];for(let[f,y]of Cg.entries()){let w=y.x1-y.x0,C=y.z1-y.z0;if(w<1||C<1)continue;let U=Math.max(2,Math.min(14,Math.ceil(w*C/95)));for(let N=0;N<U;N++){let G=f*197+N*13,st=.14+.72*a(G+142),K=.1+.8*a(G+575),ct=y.x0+w*st,vt=y.z0+C*K;Bt.record("grass",ct,vt,.6+.61*a(G+386),G)}f%3===0&&w>2.65&&C>3.1&&Bt.record("shrub",y.x0+w*.17,y.z0+C*.75,.9+f%5*.055,f)}_n.dataset.planting=JSON.stringify(Bt.mount()),_n.dataset.treeMode="fixed-3d",A(),Bt.ready.then(f=>{_n.dataset.treeDetail=f?"ready":"fallback",r&&(yn.shadowMap.needsUpdate=!0)});for(let[f,y]of[[5.49,-3],[5.54,4.9]])Y(f,-.11,y,1.88,.18,1.63,Rt),Y(f,-.016,y,1.6,.07,1.35,j);let up=new pc("#b8bfd5","#755641",1.21),fp=new xc("#c4aa8d",.25);n.add(up,fp);let Yi=new js("#a3bedf",1.08);if(Yi.position.set(5,12,2),Yi.target.position.set(0,0,-3),n.add(Yi,Yi.target),r){Yi.castShadow=!0;let f=Yi.shadow.camera;f.left=-14,f.right=14,f.top=18,f.bottom=-18,f.near=.5,f.far=31,Yi.shadow.mapSize.set(1024,1024),Yi.shadow.bias=-15e-5,Yi.shadow.normalBias=.026,yn.shadowMap.autoUpdate=!1,yn.shadowMap.needsUpdate=!0}let Du=new js("#ffc284",1.06);Du.position.set(-5,5,9),n.add(Du);let ha=new js("#ebd5af",0);ha.position.set(-5,12,6),n.add(ha);let Uu=new js("#ffad62",.53);Uu.position.set(1,2,-14),n.add(Uu);let Rg={paving:[at,Ht,X],stone:[Et,Rt,$,$e,Ut,$t,ze,et,nt,Jd,Vn.finish?.stone],plaster:[Dt],lacquer:[E,B,k,Vn.finish?.red],timber:[W,Z,q,Vn.finish?.wood],coolWood:[J,ot,j,Vn.finish?.cool],slate:[qt,zt],grass:[le,Zd],plain:[Vn.finish?.paint]};for(let[f,y]of Object.entries(Rg))x.register(f,y.flat().filter(Boolean));let Xc=new Map;for(let f=0;f<ue.length;f++){let y=ue[f];y.newGround=f>=Tg;let w=y.newGround?68:32,C=(y.newGround?"grounds:":"original:")+Math.floor(y.x/w)+","+Math.floor(y.z/w),U=y.g.id+"-"+y.m.id+"-"+C;Xc.has(U)||Xc.set(U,[]),Xc.get(U).push(y)}let ua=new pn;for(let f of Xc.values()){let y=new Js(f[0].g,f[0].m,f.length);f.forEach((w,C)=>{ua.position.set(w.x,w.y,w.z),ua.rotation.set(w.rx,w.rot,w.rz,f[0].newGround?"YXZ":"XYZ"),ua.scale.set(w.w,w.h,w.d),ua.updateMatrix(),y.setMatrixAt(C,ua.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),r&&(y.castShadow=y.material!==X&&y.material!==$&&y.material!==at,y.receiveShadow=!0)}D(),n.updateMatrixWorld(!0);let{x:se,z:ne,yaw:Ze}=Ca.route.spawn,ui=-.037,Zi=!1,Qr=0,to=0,eo=0,Ji=null,no=null,Nu=!1,dp=0,fa=window.PTASHKA_PROGRESS,je=new URLSearchParams(location.search),Fu=fa?.read(),pp=je.get("preview")?.startsWith("guard-"),mp=je.get("preview")==="planting",qc=mp||e||pp||je.get("preview")==="patrol"||je.get("preview")==="ring"||je.get("preview")==="umen"||je.get("preview")==="ladies"||je.get("preview")==="service"||je.get("preview")==="carving"||je.get("preview")==="formal"||je.get("preview")==="palace";if(qc&&(se=208,ne=-394.5,Ze=0),pp){let f={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1],"guard-temple":[307.05,-37.4,.32,!1]};f[je.get("preview")]&&([se,ne,Ze,Zi]=f[je.get("preview")]),je.get("preview")==="guard-temple"&&je.get("detail")==="1"&&(se=306.15,ne=-38.15,Ze=0,ui=.12)}if(je.get("preview")==="ring"&&(se=20,ne=491,Ze=Math.PI),je.get("preview")==="umen"&&(se=162,ne=567,Ze=0),je.get("preview")==="ladies"&&(se=292,ne=-138,Ze=0),je.get("preview")==="service"&&(Ze=Math.PI,se=-111.5,ne=121),je.get("preview")==="carving"&&(se=297,ne=-128,Ze=0,ui=.12),je.get("preview")==="palace"&&(se=162,ne=311,Ze=0,ui=.035),je.get("preview")==="formal"&&(se=162,ne=311,Ze=0,ui=.035),mp&&(se=247.34,ne=-94.89,Ze=.819,ui=.11),e){let f={room:[249.36,-97.45,0,.03],gallery:[244.7,-88.5,0,.022],pond:[17.57,-13.02,2.96,-.065],formal:[162,311,0,.035],service:[-111.5,121,Math.PI,.018],garden:[162,-367,Math.PI,.025],temple:[307.05,-37.4,.32,.035]};[se,ne,Ze,ui]=f[je.get("part")]??f.room}if(!qc&&je.get("start")==="umen"&&(se=162,ne=514,Ze=0),!qc&&je.get("from")!=="cabinet"&&(je.get("resume")==="1"||Fu?.active==="walk")){let f=Fu?.walk,y=!!f&&(f.layer==="wall"||f.layer==null&&Jp(f.x,f.z))&&Ti(f.x,f.z)!==null,w=f&&(ym(f)||(Ri(f.x,f.z,y)?f:Wp(oe.ladies,f,(C,U)=>Ri(C,U,!1))??kp(oe.service,f,(C,U)=>Ri(C,U,!1))??Up(oe.formal.ritual,f,(C,U)=>Ri(C,U,!1))??Rp(oe.residential,f,(C,U)=>Ri(C,U,!1))??j1(f.x,f.z,mt)));w&&Ri(w.x,w.z,w===f&&y)&&(se=w.x,ne=w.z,Zi=w===f&&y,Ze=w.yaw??f.yaw,ui=Math.max(-.62,Math.min(.59,w.pitch??f.pitch)))}let Yc=!1,Zc=0,gp="";function cr(f=!1){if(qc)return;let y={x:+se.toFixed(5),z:+ne.toFixed(5),yaw:+Math.atan2(Math.sin(Ze),Math.cos(Ze)).toFixed(5),pitch:+ui.toFixed(5),layer:Zi?"wall":"ground",label:vn("place").textContent},w=JSON.stringify(y);!f&&(!Yc||gp===w)||fa?.save("walk",y,{claim:f})&&(gp=w,Yc=!0)}function Ou(f){for(let y of ci)y.access=bm(y.gate,f)}Ou(Fu),addEventListener("storage",f=>{(f.key===fa?.key||f.key===null)&&Ou(fa?.read())}),addEventListener("pageshow",()=>Ou(fa?.read())),v(se,ne,0,!0),_n.dataset.doorLayout=JSON.stringify(ci.map(({gate:f})=>[f.id,f.x,f.z,f.axis,f.connected]));let fi=new Set,Bu=new Kt,Ps=new Kt,io=new Kt,xp=new Kt,ku=()=>vn("controls").classList.add("faded"),Pg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];function _p(){Nu&&(cr(),location.assign(Ca.portals.cabinetDoor.href))}addEventListener("pagehide",()=>cr()),addEventListener("keydown",f=>{qr.open||pa||window.PTPalaceMap?.isOpen||f.altKey||f.ctrlKey||f.metaKey||(f.code==="KeyE"&&!f.repeat&&_p(),Pg.includes(f.code)&&(f.preventDefault(),fi.add(f.code),ku()))}),addEventListener("keyup",f=>fi.delete(f.code));let da=()=>{fi.clear(),io.set(0,0),Ji=null,no=null,Qr=to=0,vi.style.setProperty("--jx","0px"),vi.style.setProperty("--jy","0px"),Es.classList.remove("grabbing")};addEventListener("blur",()=>{cr(),da()}),document.addEventListener("visibilitychange",()=>{eo=0,document.hidden&&(cr(),da())}),Es.addEventListener("pointerdown",f=>{f.button!==0||Ji||(Ji={id:f.pointerId,x:f.clientX,y:f.clientY},Es.setPointerCapture(f.pointerId),Es.classList.add("grabbing"),ku())}),Es.addEventListener("pointermove",f=>{Ji?.id===f.pointerId&&(Ze-=(f.clientX-Ji.x)*.0046,ui=Math.max(-.62,Math.min(.59,ui-(f.clientY-Ji.y)*.00385)),Ji.x=f.clientX,Ji.y=f.clientY)});let Ig=f=>{Ji?.id===f.pointerId&&(Ji=null,Es.classList.remove("grabbing"))};for(let f of["pointerup","pointercancel","lostpointercapture"])Es.addEventListener(f,Ig);function yp(f){let y=vi.getBoundingClientRect(),w=y.width*.335,C=(f.clientX-(y.left+y.width*.5))/w,U=(f.clientY-(y.top+y.height*.5))/w,N=Math.hypot(C,U);N>1&&(C/=N,U/=N);let G=.13,st=Math.min(1,N);if(st<G)Qr=to=0;else{let K=(st-G)/(st*(1-G));Qr=C*K,to=U*K}vi.style.setProperty("--jx",C*w+"px"),vi.style.setProperty("--jy",U*w+"px")}vi.addEventListener("pointerdown",f=>{no===null&&(no=f.pointerId,vi.setPointerCapture(f.pointerId),yp(f),ku())}),vi.addEventListener("pointermove",f=>{no===f.pointerId&&yp(f)});for(let f of["pointerup","pointercancel","lostpointercapture"])vi.addEventListener(f,y=>{no===y.pointerId&&(no=null,Qr=to=0,vi.style.setProperty("--jx","0px"),vi.style.setProperty("--jy","0px"))});sg.onclick=_p,vn("help").onclick=()=>{da(),qr.showModal()},vn("close").onclick=()=>qr.close(),qr.addEventListener("click",f=>{f.target===qr&&qr.close()});let Gu="",cs=null;function Vu(){let f=Ca.portals.cabinetDoor;Nu=Math.hypot(se-f.at[0],ne-f.at[2])<2.1&&(Math.cos(Ze)<-.22||ne>8.38);let w=Aa(se,ne)||pl(se,ne)||(se>89.21?ul(se,ne):null)||(se>64.38?hl(se,ne):null)||(ne<-44.28?ll(se,ne):null)||(ne<-24.62?cl(se,ne):null)||(se>34.54?al(se,ne):null),C=w||(se>10.23?hf(se,ne):null),U=Math.abs(se)<2.06&&ne>=-15.15&&ne<=9.44||se>=-2.05&&se<=10.25&&ne>=-15.05&&ne<=-10.95;cs=!C&&!U?ol(se,ne,!1,Zi):null,cs&&s.far!==170?(s.far=170,s.updateProjectionMatrix(),n.fog.density=.0068,ha.intensity=x.isActive()?0:.84):!cs&&s.far!==70&&(s.far=70,s.updateProjectionMatrix(),n.fog.density=.0265,ha.intensity=0);let N=cs?.id||(Ci.labels[w?.id]||cf[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":C?.surface==="bridge"?"bridge":C?.surface==="grass"?"lawn":C?"courtyard":se>8.04?"gate":se>1.92||ne<-10.9?"turn":ne>6.1?"cabinet":"gallery");Gu!==N&&(Gu=N,vn("place").textContent=cs?.label||{...Ci.labels,...cf,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Gu]),sg.hidden=!Nu;let G=ci.filter(K=>K.access==="open"?xl(se,ne,K.gate,K.waiting).near:Math.hypot(se-K.gate.x,ne-K.gate.z)<2.1).sort((K,ct)=>Math.hypot(se-K.gate.x,ne-K.gate.z)-Math.hypot(se-ct.gate.x,ne-ct.gate.z))[0],st=N==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":G?G.gate.label+(G.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":G.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":G.access==="portal"?"":G.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):N==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":N==="courtyard"&&se>33.37&&Math.abs(ne-ta.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":N==="privateCourt"&&ne<-43&&Math.abs(se-Jr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":N==="garden"&&ne<-70.3&&Math.abs(se-$r.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":N==="eastGarden"&&se>88.1&&Math.abs(ne-Di.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":N==="sideGallery"&&ne<Kn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":N==="residence"&&ne<-23.45&&Math.abs(se-aa)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":N==="residence"&&se>60.1&&Math.abs(ne-ia.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":N==="courtyard"&&ne>-5.68&&Math.abs(se-Zr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";_n.dataset.surface=cs?.surface||C?.surface||"stone",_n.dataset.district=cs?.id||(N==="eastGardenBridge"?N:w?.id||""),_n.dataset.groundsZone=cs?.zone||"",_n.dataset.groundsLabel=cs?.label||"",_n.dataset.routeDoors=JSON.stringify(ci.map(K=>[K.gate.id,+K.open.toFixed(3),K.guards.length,K.access])),st!==Wd.textContent&&(Wd.textContent=st,Wd.hidden=!st)}function vp(){_n.dataset.position=[se,ne,Ze].map(f=>f.toFixed(3)).join(","),_n.dataset.eyeHeight=s.position.y.toFixed(3),_n.dataset.walkLayer=Zi?"wall":"ground"}let pa=!1,Mp=(f,y,w)=>Yr(f,y,w)?w||!ci.some(({gate:C})=>Math.hypot(f-C.x,y-C.z)<.65):!1,Hu=wm(window.PT_PALACE_PLAN?.zones||[],Mp),bp=vn("travel-veil"),Sp=vn("travel-message");window.PTFastTravel=Object.freeze({options:f=>Hu.filter(y=>y.region===f).map(({id:y,label:w,x:C,z:U})=>({id:y,label:w,x:C,z:U})),async go(f,y){let w=Hu.find(C=>C.region===f&&C.id===y);if(!w||pa||!Ri(w.x,w.z,w.wall)||!Mp(w.x,w.z,w.wall))return!1;pa=!0,da(),Sp.textContent="";try{return bp?.classList.add("crossing"),$o||await new Promise(C=>setTimeout(C,150)),se=w.x,ne=w.z,Ze=w.yaw,ui=-.037,Zi=w.wall,eo=0,s.position.set(se,Xo+Ra(se,ne,Zi),ne),s.rotation.set(ui,Ze,0,"YXZ"),v(se,ne,0,!0),Vu(),vp(),cr(!0),_n.dataset.arrived=w.id,Sp.textContent="\u0412\u044B \u0437\u0434\u0435\u0441\u044C: "+w.label,$o||await new Promise(C=>setTimeout(C,90)),!0}finally{pa=!1,bp?.classList.remove("crossing")}}}),_n.dataset.travelDestinations=String(Hu.length);function wp(f){if(requestAnimationFrame(wp),document.hidden){eo=0;return}let y=eo?Math.min((f-eo)/1e3,.12):0;if(eo=f,!qr.open&&!pa&&!window.PTPalaceMap?.isOpen){Ze+=(Number(fi.has("ArrowLeft"))-Number(fi.has("ArrowRight")))*y*1.68;let C=Number(fi.has("KeyW")||fi.has("ArrowUp"))-Number(fi.has("KeyS")||fi.has("ArrowDown"))-to,U=Number(fi.has("KeyD"))-Number(fi.has("KeyA"))+Qr;Ps.set(U,C),Ps.lengthSq()>1&&Ps.normalize(),Bu.set(-Math.sin(Ze),-Math.cos(Ze)),xp.set(Bu.x*Ps.y+Math.cos(Ze)*Ps.x,Bu.y*Ps.y-Math.sin(Ze)*Ps.x).multiplyScalar(Em(fi.has("ShiftLeft")||fi.has("ShiftRight"),Math.hypot(Qr,to))),v(se,ne,y);let N=Math.max(1,Math.ceil(y/.016)),G=y/N,st=1-Math.exp(-G/(Ps.lengthSq()>.001?.085:.05));for(let K=0;K<N;K++){io.lerp(xp,st),io.lengthSq()<2e-5&&io.set(0,0);let[ct,vt,Vt]=Mm(se,ne,io.x*G,io.y*G,S,Zi,Yr);se=ct,ne=vt,Zi=Vt}if(s.position.set(se,Xo+Ra(se,ne,Zi),ne),s.rotation.set(ui,Ze,0,"YXZ"),f>dp)if(dp=f+90,Vu(),vp(),!Yc&&Zc===0){if(cr(!0),Zc=f+800,Yc&&je.get("from")==="cabinet"){let K=new URL(location.href);K.searchParams.delete("from"),history.replaceState(null,"",K)}}else f>=Zc&&(Zc=f+800,cr())}Bt.tick(se,ne,s.far);for(let[C,U,N]of tt){let G=$o?0:Math.sin(f*.0029+U)*.01+Math.sin(f*.0057+U)*.005;N?(C.quaternion.copy(s.quaternion),C.material.opacity=.24+G):C.material.emissiveIntensity=1.75+G}let w=$o?null:f;wt(w),fg(w,se,ne),gg(w,se,ne);for(let C of Ag)C(w,se,ne);$o||(bt.offset.x=f*7e-6%1,bt.offset.y=f*11e-6%1),x.update(se,ne),li.tick(x.tone),yn.render(n,s)}Es.addEventListener("webglcontextlost",f=>{f.preventDefault(),da(),vn("unsupported").hidden=!1},{once:!0});let zg=[...[ln.bounds,an.bounds,Xn.bounds].filter(Boolean).map(f=>({b:f,style:"garden"})),{b:Ci.court,style:"ladies"},{b:Ci.gallery,style:"ladies"},{b:Ns.bounds,style:"residence"}];x.start({bounds:nl,grounds:oe,legacyCover:na,extra:zg,lamps:_},{hemi:up,ambient:fp,moon:Yi,interior:Du,warm:Uu,outdoor:ha}),Vu(),requestAnimationFrame(wp)}})();
