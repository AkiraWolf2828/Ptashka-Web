(()=>{var ex={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},_a=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Np=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Fp(n,t,e,i){let s=ex[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:h}=e,{x0:m,x1:f,z0:x,z1:_}=t,p=(m+f)/2,g=f-m,A=_-x,M=x+A*s.split,v=s.rear?x+A*s.rear:null,D=v?[v,M]:[M];for(let[R,C]of D.entries()){let S=s.gate.map(w=>({at:p+w*g,half:1.43}));o(m,C,f,C,S,2.7,.67);for(let[w,N]of S.entries())a(n+":division-"+R+"-"+w,s.names[0],N.at,C,"z",1,w===0),r([[N.at,C-6],[N.at,C+6]],1.37,"residential"),h.push({id:n+":crossing-"+R+"-"+w,x:N.at,z:C-4})}let P=[x,...D,_];for(let R=0;R<P.length-1;R++){let C=P[R],S=P[R+1],w=(C+S)/2,N=s.names[P.length-2-R];if(n==="princes"&&R===1){let B=[m,p-g*.115,p+g*.115,f],q=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let H=0;H<3;H++){let[Y,et]=B.slice(H,H+2),Z=(Y+et)/2;i.push({id:n,room:n+":south-"+H,name:q[H]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:_a(Y,C,et,S),x:Z,z:w}),h.push({id:n+":south-"+H,x:Z,z:w}),H&&(o(Y,C+.5,Y,S-.5,[{at:w,half:1.43}],2.2,.58),a(n+":side-"+H,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",Y,w,"x",H===1?1:-1))}}else i.push({id:n,room:n+":yard-"+R,name:N,b:_a(m,C,f,S),x:p,z:w}),h.push({id:n+":yard-"+R,x:p,z:w});r([[m+9,w],[f-9,w]],1.6,"residential");let G=s.gate.map(B=>p+B*g);for(let B of G)r([[B,C],[B,S]],1.68,"residential");r([[p,C+4],[p,S-4]],1.35,"residential");for(let B of[-1,1]){let q=p+B*(g*.39);c(n+":wing-"+R+"-"+B,_a(q-3.1,w-8,q+3.1,w-2),s.kind,"s",!1);let H=p+B*(g*.31);l(_a(H-2.7,w+3,H+2.7,S-5),2),u.push([p+B*3.4,w+2]);let Y=p+B*(g*.44);r([[Y,w+5],[Y,S-4]],1.38,"residential",!0)}if(R===0||s.kind==="royal")for(let B of[-1,1]){let q=p+B*g*.11;c(n+":hall-"+R+"-"+B,_a(q-3.1,w-12,q+3.1,w-4),s.kind)}}return!0}function Op(n,t,e){let i=n.find(s=>Np(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Bp(n,t,e){if(!n.some(i=>Np(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var tl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),el=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,nx={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function kp(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=tl(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function Gp(n,t,e){let i=n.find(s=>el(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function Vp(n,t,e){let i=n.find(r=>el(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Hp(n,t,e,i){let s=nx[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:h,lanterns:m,keypoints:f,exits:x}=e,_=(t.x0+t.x1)*.5,p=(t.z0+t.z1)*.5,g=t.z1-t.z0,A=t.x1-t.x0,M=t.z0+g*.615,v=t.z0+g*.49,D=n==="ancestral"?Math.max(_-A*.36,291.5):_-A*.36;i.ritual.push({id:n,b:t,x:_,z:p,split:M,...s}),c(n+":principal",tl(_-A*.305,t.z0+4.4,_+A*.305,t.z0+Math.min(18,g*.252)),"royal","s",!0);for(let C of[-1,1]){let S=_+C*A*.31,w=C<0?D:_+A*.36;if(c(n+":wing:"+C,tl(S-3.1,t.z1-g*.24,S+3.1,t.z1-3.4),"ritual","n",!1),r([[w,t.z0+g*.41],[w,M-3.3]],1.25,"ceremony",!0),r([[w,M-3.3],[w,M+3.3]],1.23,"ceremony"),r([[w,M+3.3],[w,t.z1-g*.24-1.6]],1.25,"ceremony",!0),r([[w,v],[_,v]],1.29,"ceremony"),m.push([_+C*5.1,M+3.46],[_+C*5.1,M-5.3]),n!=="ancestral"){let N=_+C*A*.215;l(tl(N-4.1,v-5.2,N+4.1,v+3.1),0),s.garden==="pine"?u.push({x:N+.12,z:v-2.7,s:.92}):h.push({x:N+.21,z:v-1.6,r:1.55,h:1.33})}else{let N={x:_+C*6.6,z:v-2.4,r:.66};i.ritualObjects.push({...N,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:_,half:1.43},{at:D,half:1.43},{at:_+A*.36,half:1.43}],2.24,.46);for(let[C,S]of[[_,"axis"],[D,"west"],[_+A*.36,"east"]])a(n+":inner:"+S,s.back,C,M,"z",1,!1)}r([[_,t.z0+g*.274],[_,t.z1]],2.62,"ceremony");let P=t.z1-(n==="ancestral"?5:Math.min(11,g*.25)),R=t.z1-1.56;for(let C of[-1,1]){if(!x.includes(C<0?"w":"e"))continue;let S=C<0?t.x0:t.x1,w=S-C*2.15;r([[S,P],[w,P],[w,R],[_,R]],1.13,"ceremony")}return f.push({id:n+":ritual-front",x:_,z:M+7},{id:n+":ritual-back",x:_,z:v-3.1}),!0}function Wp(n,t,e){let i=n.find(s=>el(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Xp(n,t,e){if(!t||!n.some(i=>el(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var nl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Qu=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,qp={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Yp=Object.keys(qp);function Zp(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[h,m,f,x]=qp[n],_=t.x1-t.x0,p=t.z1-t.z0,g=(t.x0+t.x1)*.5,A=(t.z0+t.z1)*.5,M=Math.min(11,p*.21),v=Math.min(23,_*.32),D=t.z0+2.9,P=t.z1-2.9,R=g-_*.27,C=g+_*.27;e(n+":store",nl(R-v*.5,D,R+v*.5,D+M),"service","s",!0),e(n+":work",nl(C-v*.5,P-M,C+v*.5,P),"service","n",!0);let S=[g,t.z1-6.1],w={id:n,b:t,front:h,back:m,x:g,z:A,entry:S};l.push(w),i([[g,t.z0],[g,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,p*.25)],[t.x1,t.z1-Math.min(11,p*.25)]],1.49,"service");for(let[G,B]of[[R,1],[C,-1]]){let q=G+(G<g?-1:1)*v*.42,H=B===1?D+M+3.3:t.z0+4,Y=B===1?t.z1-12:P-M-3.3;Y-H>6.1&&(i([[q,H],[q,Y]],1.63,"service",!0),i([[q,(H+Y)/2],[g,(H+Y)/2]],1.37,"service"))}let N=[[R,A+p*.095,f],[C,A-p*.095,x]];for(let[G,B,q]of N){let H=nl(G-3.05,B-2.02,G+3.05,B+2.02);u.push({kind:q,x:G,z:B,b:H}),a.push([G-3.47,B+2.2],[G+3.47,B-2.23])}if(p>45)for(let G of[-1,1]){let B=g+G*_*.12,q=t.z0+p*.22;r(nl(B-2.2,q-2.05,B+2.2,q+2.05),0),o.push({x:B,z:q,s:.73})}c.push({id:n+":service-front",x:g,z:t.z1-6.1},{id:n+":service-back",x:g,z:t.z0+6.1})}function Jp(n,t,e){let i=n.find(s=>Qu(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function $p(n,t,e){if(!t||!n.some(s=>Qu(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>Qu(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var ho=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Kp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,ix=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function jp(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:h,rockeries:m,water:f,keypoints:x},_,p){let g=+n.split("-").at(-1),A=n.startsWith("east"),[M,v]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],D=g%2?"w":"e",P=g%2?"e":"w",R=D==="w"?1:-1,C=e.z1-Math.min(11,(e.z1-e.z0)*.25),S=e.z0+10.2,w=v+.4,N=P==="w"?e.x0:e.x1,G={id:n,name:t,b:e,wing:A?"east-palaces":"west-palaces",frontZ:C,backZ:S,entryX:D==="w"?e.x0:e.x1,wx:N,mid:w,theme:ix[g]};_.push(G);let B=e.x1-e.x0;o(n+":main",ho(M-B*.255,e.z0+2.68,M+B*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",ho(M+R*B*.13-3.1,e.z1-5,M+R*B*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,w,e.x1,w,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,w,"z",1,!1);let q=[[G.entryX,C],[M,C],[M,w],[M,S],[N,S]];a(q,1.34,"residence"),a([[M,e.z0+8.14],[M,S]],1.18,"residence");let H=M-R*B*.3,Y=w-1.44;a([[H,e.z0+3.7],[H,Y]],1.35,"ladies",!0),a([[H,Y],[M,Y]],.98,"residence");let et=ho(M-B*.26,w+.94,M-B*.1,C-1.43),Z=ho(M+B*.1,w+.94,M+B*.26,C-1.43);for(let Et of[et,Z])Et.z1-Et.z0>.55&&c(Et,0);let rt=M+R*B*.3,ct=w-2.85,wt=ho(rt-3.3,ct-2.2,rt+3.3,ct+2);if(c(wt,0),p.plots.push({x:rt,z:ct,kind:g===3?"bamboo":g===1?"rock":g===2||g===5?"pond":g===4?"pavilion":"peony",n:g,wing:G.wing}),g===2||g===5){let Et=ho(rt-3.04,ct-1.84,rt+3.04,ct+1.57);f.push({id:n+":pond",b:Et})}else g===4?h.push({x:rt-2.2,z:ct,a:rt+2.2,b:ct,w:1.45,pavilion:!0,carved:!0}):g===1?m.push({x:rt+.7,z:ct,r:1.32,h:1.27},{x:rt-1.43,z:ct+.35,r:.61,h:.58}):g===0&&l.push({x:rt+1.8,z:ct+.68,s:.68});for(let Et of[-1,1]){let zt=M+Et*B*.25;p.benches.push({x:zt,z:e.z1-2,w:1.9,d:.56}),u.push([M+Et*2.35,w-1.55],[M+Et*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z:C},{id:n+":back-garden",x:M,z:S}),G}function Qp(n,t,e){let i=n.find(r=>Kp(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function tm(n,t,e){if(!t||!n.some(i=>Kp(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var il=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),em=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],nm=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],mn={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:em,side:nm,portals:[...em,...nm],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:il(109,522,215,550),inner:il(115,464,209,514),bridgeLandings:[il(124,431,200,440.9),il(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var sl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ri=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var im=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],tf=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?sl(t,r,e,o):sl(r,t,o,e)},ef=im.map(n=>({...n,b:tf(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),sm=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:sl(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),ya=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=im.find(r=>r.id===n);return{...s,t,id:e,label:i,run:tf(s,t-1.94,t+1.94,3.74,23.74),landing:tf(s,t-1.94,t+1.94,1.3,3.76)}}),sx=sl(193.25,-426.38,501.5,-423.51),nf={level:8.77,half:1.44,segments:ef,corners:sm,stairs:ya};function Pi(n,t){for(let e of ef)if(Ri(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of ya){if(Ri(i,n,t))return 8.77;if(Ri(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function rm(n,t){return Ri(sx,n,t)||ya.slice(0,2).some(e=>Ri(e.run,n,t)||Ri(e.landing,n,t))}function om(n,t){for(let e of sm)if(Ri(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of ef)if(Ri(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of ya)if(Ri(e,n,t)||Ri(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var sf=(n,t)=>ya.some(e=>Ri(e.run,n,t)||Ri(e.landing,n,t));var am=[229,432];var rl={x0:-338,x1:633,z0:-541,z1:638},ps=([n,t])=>[n-am[0],t-am[1]],Ne=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),_r=(n,t,e,i)=>Ne(n-229,t-432,e-229,i-432),xi=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,rf=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],rx=(n,t,e,i,s)=>Ne(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var lm=[Ne(-14,-103,119,24),Ne(108,-32,255,-9),Ne(231,-144,286,-18)],of=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],xr=[],Sa=[],Ma=[],hm=[],Os=[],fo=[],af=[],po=[],wa=[],Fs=[],ci=[],uo=[],um=[],Ea=[],ba=[],cf=[],Vi={},_i=[],Ta=[],lf={plots:[],benches:[]},ol=[],hf=[],Ii={ritual:[],ritualObjects:[],links:[],paving:[]};function ln(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=rx(o,a,c,l,t);Os.push(u),s.push(u),i&&uo.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&um.push({line:n,kind:e}),s}var rn=(n,t,e="street",i=!1)=>ln(n.map(ps),t,e,i);function va(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Ne(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Ne(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));xr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function gr(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return Sa.push(c),c}function ai(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((h,m)=>h.at-m.at))a?va(c,t,l-u,t,r,o):va(n,c,n,l-u,r,o),c=l+u;a?va(c,t,e,t,r,o):va(n,c,n,i,r,o)}function ds(n,t,e="residence",i="s",s=!0){let[r,o]=rf(t),a=t.x1-t.x0,c=t.z1-t.z0;Ma.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&hm.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function Ns(n,t=3){af.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Fs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Aa(n,t,e,i="sn",s="residence"){let r=_r(...e);Vi[n]=t,fo.push({id:n,b:r,style:s});let[o,a]=rf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(v,D,P,R,C,S)=>i.includes(v)?(gr(n+":"+v,t,P,R,C,S,v==="s"),ln(C==="z"?[[P,R-3],[P,R+3]]:[[P-3,R],[P+3,R]],1.37),[{at:D,half:1.43}]):[],h=n==="imperial-garden"?162:o,m=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),f=s==="ladies",x=f&&!i.includes("w")?r.z0+10.2:m,_=f&&!i.includes("e")?r.z0+10.2:m,p=()=>u("w",x,r.x0,x,"x",1),g=()=>u("e",_,r.x1,_,"x",-1);if(f&&(i+="we"),ai(r.x0,r.z0,r.x1,r.z0,u("n",h,h,r.z0,"z",1)),ai(r.x0,r.z1,r.x1,r.z1,u("s",h,h,r.z1,"z",-1)),ai(r.x0,r.z0,r.x0,r.z1,p()),ai(r.x1,r.z0,r.x1,r.z1,g()),f)return jp(n,t,r,{wall:va,edge:ai,gate:gr,hall:ds,track:ln,lawn:Ns,trees:Fs,lanterns:ci,galleries:uo,rockeries:ba,water:po,keypoints:_i},Ta,lf),r;if(Yp.includes(n))return Zp(n,r,{hall:ds,track:ln,galleries:uo,lawn:Ns,trees:Fs,lanterns:ci,keypoints:_i},ol,hf),r;if(Hp(n,r,{track:ln,edge:ai,gate:gr,hall:ds,lawn:Ns,trees:Fs,rockeries:ba,lanterns:ci,keypoints:_i,exits:i},Ii)||(_i.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Fp(n,r,{track:ln,edge:ai,gate:gr,hall:ds,lawn:Ns,lanterns:ci,keypoints:_i},cf))return r;let A=Math.min(c*.57,45),M=Math.min(l*.25,16);if(ds(n+":main",Ne(o-A/2,r.z0+5,o+A/2,r.z0+5+M),s),c>28&&l>27){let v=Math.min(l*.44,30),D=Math.min(8,c*.17),P=a+1,R=i.includes("w")?4.6:3,C=i.includes("e")?4.6:3;ds(n+":west",Ne(r.x0+R,P-v/2,r.x0+R+D,P+v/2),s,"s",!1),ds(n+":east",Ne(r.x1-C-D,P-v/2,r.x1-C,P+v/2),s,"s",!1)}if(c>38&&l>36)for(let v of[-1,1]){let D=o+v*c*.23,P=Ne(D-c*.105,r.z1-l*.32,D+c*.105,r.z1-4);Ns(P,3)}return ci.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function ox(n,t,e=null){po.push({id:n,b:t,span:e}),e&&(wa.push({id:n+":bridge",b:e}),Os.push(e))}function al(n,t,e,i="sn",s=!1){let r=Aa(n,t,e,i,"garden"),[o,a]=rf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",h=u?162:o;ln([[h,r.z0],[h,r.z1]],7*.5,"garden");let f=u?o-c*.13:h+(s?-1:1)*c*.22,x=c*.142,_=l*.18,p=Ne(f-x,a-_,f+x,a+_);ox(n+":pond",p,Ne(p.x0-2,a-1.6,p.x1+2,a+1.6)),ln([[h,a],[f+Math.sign(f-h)*(x+4),a]],1.6,"garden");for(let A of[-1,1]){let M=o+A*c*.24;Ns(Ne(M-c*.16,r.z0+4,M+c*.16,a-_-2),5),Ns(Ne(M-c*.16,a+_+2,M+c*.16,r.z1-4),5),ci.push([h+A*4.4,a-l*.32],[h+A*4.4,a+l*.32])}let g=u?h+21:h-(s?-1:1)*c*.22;return ln([[h,a],[g,a]],1.5,"garden"),uo.push({x:g-3,z:a,a:g+3,b:a,w:2.25,pavilion:!0}),r}var On=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=_r(On-i/2,e-s/2,On+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,h=Ne(o.x0-c,o.z0-c,o.x1+c,o.z1+c),m=[{face:"s",b:Ne(On-229-u,h.z1,On-229+u,h.z1+l)},{face:"n",b:Ne(On-229-u,h.z0-l,On-229+u,h.z0)}];Ea.push({id:n,top:h,ramps:m,h:a}),ds(n,o,"royal","s",!1),Ma.at(-1).base=a,Ma.at(-1).monument=!0;let f=_r(On-i/2-14,e-s/2-15,On+i/2+14,e+s/2+15);fo.push({id:r?"imperial-family":n,b:f,style:"plaza"}),Vi[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,_i.push({id:n,x:On-229,z:e+s/2+4-432})}Ii.links=kp(Ea,162);Ii.paving.push(_r(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])ln([[n,295],[n,124]],2.15,"ceremony",!0),_i.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Ii.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});Aa("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=xr.length-4;n<xr.length;n++)n>=0&&(xr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=ps([On,t]);gr(n,e,i,s,"z",-1,!0),ai(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),fo.push({id:n,b:_r(On-48,t-8,On+48,t+8),style:"plaza"}),Vi[n]=e,_i.push({id:n,x:i,z:s+3})}rn([[On,950],[On,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])ci.push(ps([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=ps([n,t]);Fs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])ci.push(ps([n,t]));rn([[On,44],[On,9]],5.8,"axis");rn([[280,728],[280,793]],2.45,"gallery",!0);rn([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])rn([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])rn([[35,n],[714,n]],2.6,"cross");rn([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])rn([[n,38],[n,916]],2.25,"cross");var ax=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of ax)Aa(...n);var fm=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of fm)ln(n,1.81,"ceremony");Ii.walks=fm;for(let n of Ii.ritual)Ii.paving.push(n.b);var dm=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of dm)ln(n,2.14,"service-lane");for(let n of ol)for(let t of Sa.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;ln([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&uo.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var cx=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;Aa("west-palaces-"+n,cx[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}rn([[259,166],[259,319]],3.25,"ladies",!0);rn([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");rn([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Ta.filter(t=>t.wing==="west-palaces"))ln([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var lx=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;Aa("east-palaces-"+n,lx[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}rn([[521,163],[521,339]],3.4,"east");rn([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");rn([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Ta.filter(t=>t.wing==="east-palaces"))ln([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");rn([[521,338],[521,357],[475,357]],2.1,"cross",!0);rn([[516,171],[516,265]],1.25,"ladies",!0);rn([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])ci.push(ps([t,n]));al("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=ps([n,t]);ba.push({x:s,z:r,r:e,h:i})}rn([[331,61],[331,75],[302,75]],1.5,"garden");al("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);al("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");al("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);rn([[391,143],[391,169]],2.75,"garden");rn([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);rn([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Ln=(n,t,e=1.8)=>{let i=Sa.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(ps)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");ln(s,e,"residential")};Ln("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Ln("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Ln("queen-mother:w",[[39,433],[39,454],[100,454]]);Ln("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Ln("north-east-princes:e",[[607,124],[607,154]]);Ln("qianlong-garden:n",[[665,146],[607,146]]);Ln("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Ln("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Ln("retirement:s",[[664.5,449],[607,449]]);Ln("retirement:e",[[716,418],[716,611]]);Ln("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Ln("princes:e",[[716,554]]);Ln("princes:s",[[653,615],[716,615]]);Ln("queen-mother:e",[[169,433],[169,522],[152,522]]);Ln("cining-garden:e",[[100,522]]);Ln("qianlong-garden:w",[[665,234]]);Ln("qianlong-garden:e",[[665,234]]);rn([[581,417],[607,417],[607,475]],2.25,"cross",!0);var hx=_r(42,875,711,892);po.push({id:"bridges",b:hx});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=_r(n-t,872,n+t,895);wa.push({id:"golden-water-"+n,b:e,axis:"z"}),Os.push(e)}rn([[31,870],[721,870]],2.6,"riverbank");rn([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=ps([t,e]),o=gr(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,mn.fronts[1],{monument:"umen"}),_i.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}ai(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);ai(-222,521,mn.base.x0,521,[],8.7,4.2);ai(mn.base.x1,521,517,521,[],8.7,4.2);function pm(...n){let t=xr.length;ai(...n);for(let e of xr.slice(t))e.umen=!0}pm(mn.base.x0,521,mn.base.x1,521,mn.fronts.map(n=>({at:n.x,half:1.43})),8.77,mn.base.d);for(let n of mn.side)pm(n.x,mn.wing.z0,n.x,mn.wing.z1,[{at:n.z,half:1.43}],8.77,mn.wing.d);for(let n of[...mn.fronts.filter(t=>t.id!=="south-gate"),...mn.side]){let t=gr(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",_i.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Os.push(mn.apron,mn.inner,...mn.bridgeLandings);for(let n of mn.bridgeXs){ln([[n,429],[n,443]],1.35,"ceremonial"),ln([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])ci.push([n+t*3.14,439.3],[n+t*3.14,463.6])}fo.push({id:"umen-court",b:mn.inner,style:"plaza"},{id:"umen-approach",b:mn.apron,style:"plaza"});Vi["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Vi["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";ai(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);ai(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ds("wall-tower",Ne(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])po.push({id:"moat",b:Ne(n,t,e,i)});var ux=Ne(-305,-508,600,605),mm=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];ln(mm,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Ne(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ne(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ne(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ne(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";wa.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Os.push(r),ln([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Ne(i-10,s-5,i+10,s+5):Ne(i-5,s-10,i+5,s+10);Os.push(a);for(let c of[-1,1]){let l=c*4.4;ci.push(o==="z"?[i+l,s-2]:[i-2,s+l]),ci.push(o==="z"?[i+l,s+2]:[i+2,s+l])}_i.push({id:"embankment-"+n,x:i,z:s})}var gm=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of gm){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,h=t===i?t<0?-5:5:0;Fs.push({x:c+u,z:l+h,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Ns(Ne(n,t,e,i),5);for(let n of of){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;ln(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Vi.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Vi["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of nf.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);_i.push({id:s,x:o,z:a}),ln([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),ci.push(r(-3.52,26.5),r(3.52,26.5))}Vi.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Vi["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var xm=xr.filter(n=>!n.remove),cm=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,fx=of.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Ne(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ne(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),dx=xm.map(n=>n.area).concat(Ma.map(n=>n.b),Ii.ritualObjects.map(({x:n,z:t,r:e})=>Ne(n-e,t-e,n+e,t+e)),hf.map(n=>n.b),lf.benches.map(({x:n,z:t,w:e,d:i})=>Ne(n-e/2,t-i/2,n+e/2,t+i/2)),ba.map(({x:n,z:t,r:e})=>Ne(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function cl(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var px=cl(dx),mx=cl(Os),gx=cl(fo.map(n=>({...n.b,zone:n}))),xx=cl(Fs.map(n=>({...Ne(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),_m=ux;function ll(n,t,e=!1,i){let s=i!==!1&&om(n,t);if(s)return e?!0:s;if(!xi(_m,n,t)||px(n,t).some(x=>xi(x,n,t,.14)))return null;for(let x of Ea){let _=x.top;if(!xi(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(g=>xi(g.b,n,t,.51)))return null}let r=Vp(Ii.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=fx.some(x=>xi(x,n,t));if(!o&&lm.some(x=>xi(x,n,t))||xx(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=wa.find(x=>xi(x.b,n,t));if(!a&&po.some(x=>xi(x.b,n,t,.22)))return null;if(e)return!0;let c=gx(n,t).find(x=>xi(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":cm(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Op(cf,n,t)||Qp(Ta,n,t)||Jp(ol,n,t)||Wp(Ii.ritual,n,t);if(l)return{...l,surface:af.some(x=>xi(x,n,t))?"grass":"stone"};let u=Sa.find(x=>Math.hypot(x.x-n,x.z-t)<8),h=Math.min(n+222,517-n,t+425,521-t)<16,m=n<-222||n>517||t<-425||t>521,f=c?.id??(m?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":h?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:f,zone:f.startsWith("umen-")?"south-gate":cm(f==="east-avenue"?"east-palaces":f),label:Vi[f]??u?.label??(f==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:mx(n,t).some(x=>xi(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function ym(n,t,e){let i=e===!1?null:Pi(n,t);if(i!==null)return i;let s=Gp(Ii.links,n,t);if(s!==null)return s;for(let r of Ea){if(xi(r.top,n,t))return r.h;for(let o of r.ramps)if(xi(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var he={umen:mn,patrol:nf,formal:Ii,residential:cf,ladies:Ta,ladiesDecor:lf,service:ol,serviceProps:hf,serviceLanes:dm,terraces:Ea,rockeries:ba,reserves:lm,thresholds:of,playable:_m,borderWater:gm,outerWalk:mm,paths:Os,courts:fo,lawns:af,water:po,bridges:wa,walls:xm,gates:Sa,halls:Ma,doors:hm,trees:Fs,lanterns:ci,galleries:uo,branches:um,keypoints:_i,labels:Vi};var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),nn=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,_x={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},vm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function Mm(n,t){if(!nn(hn.bounds,n,t)&&!nn(vm,n,t)||n<10.58&&!nn(vm,n,t)||hn.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=hn.bridges.find(s=>nn(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(nn(_x,n,t))return null;let i=hn.lawns.find(s=>nn(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Bs(n,t){let e=hn.bridges.find(s=>nn(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var En=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function hl(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=En;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var Mn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function ul(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=Mn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var yr={x:60.39,z:-61.95,r:1.88},on=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...yr,columns:Array.from({length:6},(n,t)=>[yr.x+Math.cos(t*Math.PI/3+Math.PI/6)*yr.r,yr.z+Math.sin(t*Math.PI/3+Math.PI/6)*yr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function uf(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,h=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*h,t-o-u*h))}return i}function fl(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=on;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-yr.x,t-yr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>uf(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var bm=on.eastGate,$n=Object.freeze({approach:{x0:64.39,x1:68.35,z0:bm.z-1.11,z1:bm.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),mo=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function dl(n,t){let e=$n,i=e.bridge;if(!mo(e.bounds,n,t))return mo(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!mo(e.approach,e.approach.x1,t))return null;if(mo(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return mo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>uf(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function vr(n,t){let e=$n.bridge;if(!mo(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var yx=$n.eastGate,Em=94.46,Tm=97.42,ff=-82.52,Sm=-64.22,wm=(Em+Tm)/2,Mr=Object.freeze({entry:yx,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:ff+.12,z1:Sm-.12}],frame:{west:Em,east:Tm,north:ff,south:Sm,center:wm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:wm,z:ff,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function pl(n,t){let e=Mr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Qe=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Bn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),kn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function ks(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,h=a===e.length-2?.42:i;if(c===r){let f=Math.sign(o-l);return Qe(r-i,r+i,Math.min(l-f*u,o+f*h),Math.max(l-f*u,o+f*h))}let m=Math.sign(r-c);return Qe(Math.min(c-m*u,r+m*h),Math.max(c-m*u,r+m*h),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var ml=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Qe(16.7,48.2,-.68,17.92),gates:[Bn("n",26.92),Bn("e",4.25),Bn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Qe(18.14,23.93,1.3,7.85),Qe(35.35,45.55,1.12,3),Qe(33.8,45.55,6.35,9.2)],trees:[kn(20.3,5.08,1),kn(38.57,2,2),kn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Qe(19.2,31.72,10,16.62),door:Bn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Qe(36.03,45.51,11.02,16.53),door:Bn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Qe(9.84,40.02,-43.96,-25.34),gates:[Bn("s",18.25),Bn("e",-36.73),Bn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Qe(11.98,15.92,-32.95,-26.96),Qe(21.05,28.42,-32.67,-27.14),Qe(33,38.67,-34.51,-27.22),Qe(27.5,35.86,-42.42,-38.76)],trees:[kn(13.71,-29.3,3),kn(26.45,-29.53,0),kn(35.29,-31.32,2),kn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Qe(11.53,25.24,-42.35,-34.62),door:Bn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Qe(68.22,93.49,-49.76,-11.72),gates:[Bn("w",-17.44),Bn("w",-36.73),Bn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Qe(70.14,76.37,-48.12,-39.42),Qe(79.8,91.74,-47.62,-38.86),Qe(69.53,72.19,-32.22,-22.05),Qe(80.04,91.09,-18.96,-13.02)],trees:[kn(72.57,-44.12,1),kn(87.87,-43.83,0),kn(70.69,-27.49,4),kn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Qe(79.03,91.63,-29.82,-20.3),door:Bn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Qe(53.03,100.29,-94.76,-85.35),gates:[Bn("s",54.34),Bn("s",95.94),Bn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Qe(57.28,69.94,-93.47,-90.96),Qe(79.25,92.89,-93.47,-90.96),Qe(61.35,71.22,-88.16,-86.29),Qe(78.81,91.72,-88.16,-86.29)],trees:[kn(60.32,-92.05,4),kn(67.59,-92.07,0),kn(82.57,-92.06,2),kn(90.03,-92.03,3),kn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],df=[ks("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),ks("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),ks("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),ks("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),ks("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),ks("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),ks("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),ks("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],gl=Object.freeze({courts:ml,links:df}),pf=Object.fromEntries([...ml,...df,...ml.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),Am=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),vx=(n,t,e)=>n==="w"||n==="e"?e:t,Cm=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(vx(n,e,i)-t.axis)<1.13;function xl(n,t){for(let e of df)if(e.arms.some(i=>nn(i,n,t)))return{id:e.id,surface:"stone"};for(let e of ml){let i=e.bounds;if(nn(i,n,t)){if(Am(i,n,t,.32).some(s=>!e.gates.some(r=>Cm(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(nn(Qe(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!Am(r,n,t,.21).every(a=>Cm(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>nn(s,n,t))?"grass":"stone"}}}return null}var Gn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Ra=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],br=2.16,Mx=Ra.slice(1).map(([n,t],e)=>{let[i,s]=Ra[e],r=e===0?.34:br,o=e===Ra.length-2?.34:br;if(n===i){let c=Math.sign(t-s);return Gn(n-br,n+br,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Gn(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-br,t+br)}),mf=Gn(240.13,258.53,-104.05,-91.35),bx=Gn(241.37,257.24,-112.24,-103.98),Sx=Gn(240.94,258.05,-107.08,-103.98),yl=Gn(252.56,257.86,-112.33,-107.08),_l=249.34,Ca=254.48,wx=[{id:"juniorRoomWest",x:243.68,bounds:Gn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Gn(246.43,252.56,-112.33,-107.08)}],li=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),Ex=1.51,Gs=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Ex,arms:[Gn(258.18,275.51,-102.51,-99.49),Gn(272.49,275.51,-114.34,-99.49)],bounds:Gn(260,285,-134,-114),lawns:[Gn(261.12,269.02,-126.44,-115.6),Gn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Tx(n,t){let e=Gs;if(e.arms.some(s=>nn(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!nn(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>nn(s,n,t))?"grass":"stone"}}var zi=Object.freeze({line:Ra,arms:Mx,w:br,court:mf,room:yl,threshold:Ca,gallery:Sx,courtyardEntry:_l,adjacentRooms:wx,lawns:[Gn(241.66,246.31,-101.98,-94.48),Gn(252.03,257.07,-102.72,-101.78),Gn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[li("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),li("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),li("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),li("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),li("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),li("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),li("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),li("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),li("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),li("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),li("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",_l,mf.z0,"z",1),{...li("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ca,yl.z1,"z",0),portal:"quarters"},li("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),li("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ra,[244.7,-95.12],[249.34,-99.7],[_l,mf.z0],[_l,-105.65],[Ca,-105.65],[Ca,yl.z1]]});function Pa(n,t){let e=zi;if(e.arms.some(r=>nn(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return nn(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:nn(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Gs.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>nn(r,n,t))?"grass":"stone"}:Tx(n,t)}function Rm(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!nn(bx,t,e)&&!nn(yl,t,e)?null:!Pa(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ca,z:-105.74,yaw:0,pitch:-.04}:null}function vl(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Pm(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var Ia={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:En.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:En.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:Mn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:on.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:on.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Mr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[En.entries.toCourt.x,0,En.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[Mn.entry.x,0,Mn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[on.entry.x,0,on.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[on.eastGate.x,0,on.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Mr.entry.x,0,Mr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Ax=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,gf=Mm;var za=(n,t,e)=>Bs(n,t)+vr(n,t)+ym(n,t,e);function Li(n,t,e){return e===!0?Pi(n,t)!==null:e===!1&&sf(n,t)&&(Pi(n,t)??0)>.19?!1:!!Pa(n,t)||!!xl(n,t)||!!pl(n,t)||!!dl(n,t)||!!fl(n,t)||!!ul(n,t)||!!hl(n,t)||!!gf(n,t)||Ia.rooms.gallery.walkable.some(i=>Ax(i,n,t))||!!ll(n,t,!0,e)}function Im(n,t,e,i,s=()=>!0,r=!1,o=()=>!0){function a(c,l){let u=Pi(c,l),h=r?Pi(n,t):null;if(r){if(u!==null&&Math.abs(u-(h??0))<.21){o(c,l,!0,n,t,r)&&(n=c,t=l);return}if((h??0)>.19)return}if(u!==null&&u<.19&&sf(c,l)){o(c,l,!0,n,t,r)&&(n=c,t=l,r=!0);return}Li(c,l,!1)&&s(c,l)&&o(c,l,!1,n,t,r)&&(n=c,t=l,r=!1)}return a(n+e,t),a(n,t+i),[n,t,r]}function zm(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function Lm(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var La=new Map(he.keypoints.map(n=>[n.id,n])),Rx=[["north","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F"],["east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F"],["south","\u042E\u0436\u043D\u0430\u044F"],["west","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F"]],Px={"north-gate":[162,-414,0],"south-gate":[162,534,0],"west-gate":[-210,183,Math.PI/2],"east-gate":[505,183,-Math.PI/2],"north-wall":[208,-424.4,-Math.PI/2,!0],emperor:[0,7.77,Math.PI],"grand-plaza":[162,355,0],"inner-gate":[162,17,0],"taihe-gate":[162,390,Math.PI],bridges:[162,469,Math.PI],"west-palaces":[-14,-234,0],"east-palaces":[254.48,-105.65,0],"imperial-family":[162,-41,0],embankment:[162,592,0]},Ix={northwest:"northwest:service-front","archives-inner":"archives-inner:service-front",kitchen:"kitchen:service-front",workshops:"workshops:service-front","east-service":"east-service:service-front",attendants:"attendants:service-front","guards-west":"guards-west:service-front","west-culture":"west-culture:ritual-front","east-culture":"east-culture:ritual-front",ancestral:"ancestral:ritual-front"},zx={"north-wall":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434","east-palaces":"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435","west-palaces":"\u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u0446\u043E\u0432",emperor:"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430","imperial-family":"\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u041D\u0435\u0431\u0435\u0441\u043D\u043E\u0439 \u0447\u0438\u0441\u0442\u043E\u0442\u044B",embankment:"\u042E\u0436\u043D\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",bridges:"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043C\u043E\u0441\u0442\u0430\u043C \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B"},Lx=[["emperor","emperor:inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440 \u0443 \u043F\u0440\u0443\u0434\u0430",16,-12.95,-Math.PI/2],["emperor","emperor:residence","\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",53.7,-17.44,-Math.PI/2],["emperor","emperor:private","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",56.25,-29.3,0],["emperor","emperor:garden","\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",54.34,-54.39,0],["emperor","emperor:east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",72.58,-66.52,-Math.PI/2],["emperor","emperor:gallery","\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",95.94,-71.7,0],["east-palaces","shin:entrance","\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",244.7,-87.5,0],["east-palaces","shin:waiting","\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-122,0]];function Dx(n,t,e,i){let s=(r,o)=>Li(r,o,e)&&(!e||Pi(r,o)!==null)&&i(r,o,e)&&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([a,c])=>Li(r+a,o+c,e)&&i(r+a,o+c,e));if(s(n,t))return[n,t];for(let r of[.45,.85,1.3,2,2.7,3.8])for(let o=0;o<16;o++){let a=o*Math.PI/8,c=n+Math.sin(a)*r,l=t+Math.cos(a)*r;if(s(c,l))return[c,l]}return null}function Dm(n,t=()=>!0){if(!!0)return[];let e=new Map(n.map(r=>[r.id,r.title])),i=[];function s(r,o,a,c,l,u=0,h=!1){if(!e.has(r)||![c,l,u].every(Number.isFinite))return;let m=Dx(c,l,h,t);m&&i.push(Object.freeze({id:o,region:r,label:a,x:m[0],z:m[1],yaw:u,wall:h}))}for(let[r,o]of e){let a=La.get(Ix[r]??r),c=Px[r]??(a&&[a.x,a.z,0]);c&&s(r,r,zx[r]??o,...c)}for(let r of Lx)s(...r);for(let r of he.ladies){let o=La.get(r.id+":forecourt"),a=La.get(r.id+":back-garden");s(r.wing,r.id+":forecourt",r.name+" \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",o.x,o.z,0),s(r.wing,r.id+":back-garden",r.name+" \xB7 \u0441\u0430\u0434",a.x,a.z,0)}for(let[r,o,a]of[["family-union","\u0414\u0432\u043E\u0440 \u0417\u0430\u043B\u0430 \u0441\u043E\u044E\u0437\u0430",0],["family-empress","\u0414\u0432\u043E\u0440 \u0417\u0435\u043C\u043D\u043E\u0433\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u0438\u044F",0]]){let c=La.get(r);s("imperial-family",r,o,c.x,c.z,a)}for(let[r,o]of Rx){let a=La.get("embankment-"+r);if(r!=="south"&&s("embankment","embankment-"+r,o+" \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",a.x,a.z,r==="north"?Math.PI:r==="east"?Math.PI/2:-Math.PI/2),r==="north")continue;let c=he.patrol.segments.find(u=>u.id===r),l=c.lo+(c.hi-c.lo)*.52;s("north-wall","wall-"+r,o+" \u0441\u0442\u0435\u043D\u0430",c.axis==="x"?l:c.wall,c.axis==="x"?c.wall:l,c.axis==="x"?-Math.PI/2:Math.PI,!0)}return i}function Um(n,t){let e=Math.max(0,Math.min(1,(t-.84)/.16));return n?5.7:3+2.7*e*e*(3-2*e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mh="177";var h0=0,ed=1,u0=2;var nd=1,bh=2,os=3,Ms=0,jn=1,qe=2,ws=0,Cr=1,Vo=2,id=3,sd=4,f0=5,$s=100,d0=101,p0=102,m0=103,g0=104,x0=200,_0=201,y0=202,v0=203,Wl=204,Xl=205,M0=206,b0=207,S0=208,w0=209,E0=210,T0=211,A0=212,C0=213,R0=214,Sh=0,wh=1,Eh=2,Rr=3,Th=4,Ah=5,Ch=6,Rh=7,rd=0,P0=1,I0=2,Es=0,z0=1,L0=2,D0=3,Ph=4,U0=5,N0=6,F0=7;var od=300,Fr=301,Or=302,ir=303,Ih=304,Mc=306,Wn=1e3,Js=1001,ql=1002,ui=1003,O0=1004;var bc=1005;var fi=1006,zh=1007;var as=1008;var $i=1009,ad=1010,cd=1011,Ho=1012,Lh=1013,sr=1014,Ki=1015,Wo=1016,Dh=1017,Uh=1018,Xo=1020,ld=35902,hd=1021,ud=1022,Ui=1023,zo=1026,qo=1027,Nh=1028,Fh=1029,fd=1030,Oh=1031;var Bh=1033,Sc=33776,wc=33777,Ec=33778,Tc=33779,kh=35840,Gh=35841,Vh=35842,Hh=35843,Wh=36196,Xh=37492,qh=37496,Yh=37808,Zh=37809,Jh=37810,$h=37811,Kh=37812,jh=37813,Qh=37814,tu=37815,eu=37816,nu=37817,iu=37818,su=37819,ru=37820,ou=37821,Ac=36492,au=36494,cu=36495,dd=36283,lu=36284,hu=36285,uu=36286;var qa=2300,Yl=2301,Hl=2302,Hf=2400,Wf=2401,Xf=2402;var B0=3200,k0=3201;var pd=0,G0=1,Ts="",Ie="srgb",Pr="srgb-linear",Ya="linear",Xe="srgb";var Ar=7680;var qf=519,V0=512,H0=513,W0=514,md=515,X0=516,q0=517,Y0=518,Z0=519,Yf=35044;var gd="300 es",ns=2e3,Za=2001;var bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nm=1234567,Va=Math.PI/180,Lo=180/Math.PI;function Br(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function xd(n,t){return(n%t+t)%t}function Ux(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Nx(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function Fx(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function Ox(n,t=1){return t-Math.abs(xd(n,t*2)-t)}function Bx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function kx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Gx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vx(n,t){return n+Math.random()*(t-n)}function Hx(n){return n*(.5-Math.random())}function Wx(n){n!==void 0&&(Nm=n);let t=Nm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xx(n){return n*Va}function qx(n){return n*Lo}function Yx(n){return(n&n-1)===0&&n!==0}function Zx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $x(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),m=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*m,a*l);break;case"YZY":n.set(c*m,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*m,a*u,a*l);break;case"XZX":n.set(a*u,c*x,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*x,a*l);break;case"ZYZ":n.set(c*x,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ro(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _d={DEG2RAD:Va,RAD2DEG:Lo,generateUUID:Br,clamp:ze,euclideanModulo:xd,mapLinear:Ux,inverseLerp:Nx,lerp:Ha,damp:Fx,pingpong:Ox,smoothstep:Bx,smootherstep:kx,randInt:Gx,randFloat:Vx,randFloatSpread:Hx,seededRandom:Wx,degToRad:Xx,radToDeg:qx,isPowerOfTwo:Yx,ceilPowerOfTwo:Zx,floorPowerOfTwo:Jx,setQuaternionFromProperEuler:$x,normalize:Kn,denormalize:Ro},Qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ss=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],m=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=m,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(h!==_||c!==m||l!==f||u!==x){let p=1-a,g=c*m+l*f+u*x+h*_,A=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let D=Math.sqrt(M),P=Math.atan2(D,g*A);p=Math.sin(p*P)/D,a=Math.sin(a*P)/D}let v=a*A;if(c=c*p+m*v,l=l*p+f*v,u=u*p+x*v,h=h*p+_*v,p===1-a){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],m=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*f-l*m,t[e+1]=c*x+u*m+l*h-a*f,t[e+2]=l*x+u*f+a*m-c*h,t[e+3]=u*x-a*h-c*m-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),m=c(i/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*u*h+l*f*x,this._y=l*f*h-m*u*x,this._z=l*u*x+m*f*h,this._w=l*u*h-m*f*x;break;case"YXZ":this._x=m*u*h+l*f*x,this._y=l*f*h-m*u*x,this._z=l*u*x-m*f*h,this._w=l*u*h+m*f*x;break;case"ZXY":this._x=m*u*h-l*f*x,this._y=l*f*h+m*u*x,this._z=l*u*x+m*f*h,this._w=l*u*h-m*f*x;break;case"ZYX":this._x=m*u*h-l*f*x,this._y=l*f*h+m*u*x,this._z=l*u*x-m*f*h,this._w=l*u*h+m*f*x;break;case"YZX":this._x=m*u*h+l*f*x,this._y=l*f*h+m*u*x,this._z=l*u*x-m*f*h,this._w=l*u*h-m*f*x;break;case"XZY":this._x=m*u*h-l*f*x,this._y=l*f*h-m*u*x,this._z=l*u*x+m*f*h,this._w=l*u*h+m*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],m=i+a+h;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,m=Math.sin(e*u)/l;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xf.copy(this).projectOnVector(t),this.sub(xf)}reflect(t){return this.sub(xf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xf=new j,Fm=new Ss,Te=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],m=i[2],f=i[5],x=i[8],_=s[0],p=s[3],g=s[6],A=s[1],M=s[4],v=s[7],D=s[2],P=s[5],R=s[8];return r[0]=o*_+a*A+c*D,r[3]=o*p+a*M+c*P,r[6]=o*g+a*v+c*R,r[1]=l*_+u*A+h*D,r[4]=l*p+u*M+h*P,r[7]=l*g+u*v+h*R,r[2]=m*_+f*A+x*D,r[5]=m*p+f*M+x*P,r[8]=m*g+f*v+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,m=a*c-u*r,f=l*r-o*c,x=e*h+i*m+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*l-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_f.makeScale(t,e)),this}rotate(t){return this.premultiply(_f.makeRotation(-t)),this}translate(t,e){return this.premultiply(_f.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_f=new Te;function yd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J0(){let n=Do("canvas");return n.style.display="block",n}var Om={};function Ir(n){n in Om||(Om[n]=!0,console.warn(n))}function $0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function K0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function j0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Bm=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kx(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xe&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:i,transfer:Ya,toXYZ:Bm,fromXYZ:km,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:Bm,fromXYZ:km,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),n}var Fe=Kx();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var go,Zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{go===void 0&&(go=Do("canvas")),go.width=t.width,go.height=t.height;let s=go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=go}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jx=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yf(s[o].image)):r.push(yf(s[o]))}else r=yf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qx=0,vf=new j,Xn=class n extends bs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Js,s=Js,r=fi,o=as,a=Ui,c=$i,l=n.DEFAULT_ANISOTROPY,u=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=Br(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=od;Xn.DEFAULT_ANISOTROPY=1;var Ge=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],m=c[1],f=c[5],x=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(u-m)<.01&&Math.abs(h-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(f+1)/2,D=(g+1)/2,P=(u+m)/4,R=(h+_)/4,C=(x+p)/4;return M>v&&M>D?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=P/i,r=R/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=C/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=R/r,s=C/r),this.set(i,s,r,e),this}let A=Math.sqrt((p-x)*(p-x)+(h-_)*(h-_)+(m-u)*(m-u));return Math.abs(A)<.001&&(A=1),this.x=(p-x)/A,this.y=(h-_)/A,this.z=(m-u)/A,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Xn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class extends Jl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ja=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(t.matrixWorld),this.union(Ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Da),bl.subVectors(this.max,Da),xo.subVectors(t.a,Da),_o.subVectors(t.b,Da),yo.subVectors(t.c,Da),Vs.subVectors(_o,xo),Hs.subVectors(yo,_o),Sr.subVectors(xo,yo);let e=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-Sr.z,Sr.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,Sr.z,0,-Sr.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-Sr.y,Sr.x,0];return!Mf(e,xo,_o,yo,bl)||(e=[1,0,0,0,1,0,0,0,1],!Mf(e,xo,_o,yo,bl))?!1:(Sl.crossVectors(Vs,Hs),e=[Sl.x,Sl.y,Sl.z],Mf(e,xo,_o,yo,bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new j,new j,new j,new j,new j,new j,new j,new j],Hi=new j,Ml=new ss,xo=new j,_o=new j,yo=new j,Vs=new j,Hs=new j,Sr=new j,Da=new j,bl=new j,Sl=new j,wr=new j;function Mf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wr.fromArray(n,r);let a=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),c=t.dot(wr),l=e.dot(wr),u=i.dot(wr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var t2=new ss,Ua=new j,bf=new j,Ks=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(bf)),this.expandByPoint(Ua.copy(t.center).sub(bf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gs=new j,Sf=new j,wl=new j,Ws=new j,wf=new j,El=new j,Ef=new j,Kl=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sf.copy(t).add(e).multiplyScalar(.5),wl.copy(e).sub(t).normalize(),Ws.copy(this.origin).sub(Sf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wl),a=Ws.dot(this.direction),c=-Ws.dot(wl),l=Ws.lengthSq(),u=Math.abs(1-o*o),h,m,f,x;if(u>0)if(h=o*c-a,m=o*a-c,x=r*u,h>=0)if(m>=-x)if(m<=x){let _=1/u;h*=_,m*=_,f=h*(h+o*m+2*a)+m*(o*h+m+2*c)+l}else m=r,h=Math.max(0,-(o*m+a)),f=-h*h+m*(m+2*c)+l;else m=-r,h=Math.max(0,-(o*m+a)),f=-h*h+m*(m+2*c)+l;else m<=-x?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+m*(m+2*c)+l):m<=x?(h=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+m*(m+2*c)+l);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),f=-h*h+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sf).addScaledVector(wl,m),f}intersectSphere(t,e){gs.subVectors(t.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return l>=0?(i=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(i=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-m.z)*h,c=(t.max.z-m.z)*h):(a=(t.max.z-m.z)*h,c=(t.min.z-m.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,s,r){wf.subVectors(e,t),El.subVectors(i,t),Ef.crossVectors(wf,El);let o=this.direction.dot(Ef),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,t);let c=a*this.direction.dot(El.crossVectors(Ws,El));if(c<0)return null;let l=a*this.direction.dot(wf.cross(Ws));if(l<0||c+l>o)return null;let u=-a*Ws.dot(Ef);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class n{constructor(t,e,i,s,r,o,a,c,l,u,h,m,f,x,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,m,f,x,_,p)}set(t,e,i,s,r,o,a,c,l,u,h,m,f,x,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=m,g[3]=f,g[7]=x,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),o=1/vo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let m=o*u,f=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=m-_*l,e[9]=-a*c,e[2]=_-m*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*u,f=c*h,x=l*u,_=l*h;e[0]=m+_*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-x,e[6]=_+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*u,f=c*h,x=l*u,_=l*h;e[0]=m-_*a,e[4]=-o*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*u,f=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=x*l-f,e[8]=m*l+_,e[1]=c*h,e[5]=_*l+m,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,f=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-m*h,e[8]=x*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+x,e[10]=m-_*h}else if(t.order==="XZY"){let m=o*c,f=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=m*h+_,e[5]=o*u,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*u,e[10]=_*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e2,t,n2)}lookAt(t,e,i){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Xs.crossVectors(i,yi),Xs.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Xs.crossVectors(i,yi)),Xs.normalize(),Tl.crossVectors(yi,Xs),s[0]=Xs.x,s[4]=Tl.x,s[8]=yi.x,s[1]=Xs.y,s[5]=Tl.y,s[9]=yi.y,s[2]=Xs.z,s[6]=Tl.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],m=i[9],f=i[13],x=i[2],_=i[6],p=i[10],g=i[14],A=i[3],M=i[7],v=i[11],D=i[15],P=s[0],R=s[4],C=s[8],S=s[12],w=s[1],N=s[5],G=s[9],B=s[13],q=s[2],H=s[6],Y=s[10],et=s[14],Z=s[3],rt=s[7],ct=s[11],wt=s[15];return r[0]=o*P+a*w+c*q+l*Z,r[4]=o*R+a*N+c*H+l*rt,r[8]=o*C+a*G+c*Y+l*ct,r[12]=o*S+a*B+c*et+l*wt,r[1]=u*P+h*w+m*q+f*Z,r[5]=u*R+h*N+m*H+f*rt,r[9]=u*C+h*G+m*Y+f*ct,r[13]=u*S+h*B+m*et+f*wt,r[2]=x*P+_*w+p*q+g*Z,r[6]=x*R+_*N+p*H+g*rt,r[10]=x*C+_*G+p*Y+g*ct,r[14]=x*S+_*B+p*et+g*wt,r[3]=A*P+M*w+v*q+D*Z,r[7]=A*R+M*N+v*H+D*rt,r[11]=A*C+M*G+v*Y+D*ct,r[15]=A*S+M*B+v*et+D*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],m=t[10],f=t[14],x=t[3],_=t[7],p=t[11],g=t[15];return x*(+r*c*h-s*l*h-r*a*m+i*l*m+s*a*f-i*c*f)+_*(+e*c*f-e*l*m+r*o*m-s*o*f+s*l*u-r*c*u)+p*(+e*l*h-e*a*f-r*o*h+i*o*f+r*a*u-i*l*u)+g*(-s*a*u-e*c*h+e*a*m+s*o*h-i*o*m+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],m=t[10],f=t[11],x=t[12],_=t[13],p=t[14],g=t[15],A=h*p*l-_*m*l+_*c*f-a*p*f-h*c*g+a*m*g,M=x*m*l-u*p*l-x*c*f+o*p*f+u*c*g-o*m*g,v=u*_*l-x*h*l+x*a*f-o*_*f-u*a*g+o*h*g,D=x*h*c-u*_*c-x*a*m+o*_*m+u*a*p-o*h*p,P=e*A+i*M+s*v+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return t[0]=A*R,t[1]=(_*m*r-h*p*r-_*s*f+i*p*f+h*s*g-i*m*g)*R,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*g+i*c*g)*R,t[3]=(h*c*r-a*m*r-h*s*l+i*m*l+a*s*f-i*c*f)*R,t[4]=M*R,t[5]=(u*p*r-x*m*r+x*s*f-e*p*f-u*s*g+e*m*g)*R,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*g-e*c*g)*R,t[7]=(o*m*r-u*c*r+u*s*l-e*m*l-o*s*f+e*c*f)*R,t[8]=v*R,t[9]=(x*h*r-u*_*r-x*i*f+e*_*f+u*i*g-e*h*g)*R,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*g+e*a*g)*R,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*f-e*a*f)*R,t[12]=D*R,t[13]=(u*_*s-x*h*s+x*i*m-e*_*m-u*i*p+e*h*p)*R,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*p-e*a*p)*R,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*m+e*a*m)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,m=r*l,f=r*u,x=r*h,_=o*u,p=o*h,g=a*h,A=c*l,M=c*u,v=c*h,D=i.x,P=i.y,R=i.z;return s[0]=(1-(_+g))*D,s[1]=(f+v)*D,s[2]=(x-M)*D,s[3]=0,s[4]=(f-v)*P,s[5]=(1-(m+g))*P,s[6]=(p+A)*P,s[7]=0,s[8]=(x+M)*R,s[9]=(p-A)*R,s[10]=(1-(m+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vo.set(s[0],s[1],s[2]).length(),o=vo.set(s[4],s[5],s[6]).length(),a=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wi.copy(this);let l=1/r,u=1/o,h=1/a;return Wi.elements[0]*=l,Wi.elements[1]*=l,Wi.elements[2]*=l,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=h,Wi.elements[9]*=h,Wi.elements[10]*=h,e.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ns){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),m=(i+s)/(i-s),f,x;if(a===ns)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Za)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ns){let c=this.elements,l=1/(e-t),u=1/(i-s),h=1/(o-r),m=(e+t)*l,f=(i+s)*u,x,_;if(a===ns)x=(o+r)*h,_=-2*h;else if(a===Za)x=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vo=new j,Wi=new Je,e2=new j(0,0,0),n2=new j(1,1,1),Xs=new j,Tl=new j,yi=new j,Gm=new Je,Vm=new Ss,qi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],m=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vm.setFromEuler(this),this.setFromQuaternion(Vm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i2=0,Hm=new j,Mo=new Ss,xs=new Je,Al=new j,Na=new j,s2=new j,r2=new Ss,Wm=new j(1,0,0),Xm=new j(0,1,0),qm=new j(0,0,1),Ym={type:"added"},o2={type:"removed"},bo={type:"childadded",child:null},Tf={type:"childremoved",child:null},an=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new qi,i=new Ss,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Te}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(Wm,t)}rotateY(t){return this.rotateOnAxis(Xm,t)}rotateZ(t){return this.rotateOnAxis(qm,t)}translateOnAxis(t,e){return Hm.copy(t).applyQuaternion(this.quaternion),this.position.add(Hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wm,t)}translateY(t){return this.translateOnAxis(Xm,t)}translateZ(t){return this.translateOnAxis(qm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Al.copy(t):Al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Na,Al,this.up):xs.lookAt(Al,Na,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(xs),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ym),bo.child=t,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o2),Tf.child=t,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ym),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,s2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,r2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),m=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new j(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new j,_s=new j,Af=new j,ys=new j,So=new j,wo=new j,Zm=new j,Cf=new j,Rf=new j,Pf=new j,If=new Ge,zf=new Ge,Lf=new Ge,Zs=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xi.subVectors(s,e),_s.subVectors(i,e),Af.subVectors(t,e);let o=Xi.dot(Xi),a=Xi.dot(_s),c=Xi.dot(Af),l=_s.dot(_s),u=_s.dot(Af),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,f=(l*c-a*u)*m,x=(o*u-a*c)*m;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(a,ys.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return If.setScalar(0),zf.setScalar(0),Lf.setScalar(0),If.fromBufferAttribute(t,e),zf.fromBufferAttribute(t,i),Lf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(If,r.x),o.addScaledVector(zf,r.y),o.addScaledVector(Lf,r.z),o}static isFrontFacing(t,e,i,s){return Xi.subVectors(i,e),_s.subVectors(t,e),Xi.cross(_s).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Xi.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;So.subVectors(s,i),wo.subVectors(r,i),Cf.subVectors(t,i);let c=So.dot(Cf),l=wo.dot(Cf);if(c<=0&&l<=0)return e.copy(i);Rf.subVectors(t,s);let u=So.dot(Rf),h=wo.dot(Rf);if(u>=0&&h<=u)return e.copy(s);let m=c*h-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(So,o);Pf.subVectors(t,r);let f=So.dot(Pf),x=wo.dot(Pf);if(x>=0&&f<=x)return e.copy(r);let _=f*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(wo,a);let p=u*x-f*h;if(p<=0&&h-u>=0&&f-x>=0)return Zm.subVectors(r,s),a=(h-u)/(h-u+(f-x)),e.copy(s).addScaledVector(Zm,a);let g=1/(p+_+m);return o=_*g,a=m*g,e.copy(i).addScaledVector(So,o).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Df(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=xd(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Df(o,r,t+1/3),this.g=Df(o,r,t),this.b=Df(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Fe.workingToColorSpace(Hn.copy(this),t),Math.round(ze(Hn.r*255,0,255))*65536+Math.round(ze(Hn.g*255,0,255))*256+Math.round(ze(Hn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Hn.copy(this),e);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Ie){Fe.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,i=Hn.g,s=Hn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qs),this.setHSL(qs.h+t,qs.s+e,qs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qs),t.getHSL(Cl);let i=Ha(qs.h,Cl.h,e),s=Ha(qs.s,Cl.s,e),r=Ha(qs.l,Cl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Rt;Rt.NAMES=Q0;var a2=0,js=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Cr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(i.blending=this.blending),this.side!==Ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wl&&(i.blendSrc=this.blendSrc),this.blendDst!==Xl&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var yn=new j,Rl=new Qt,c2=0,hi=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yf,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Rl.fromBufferAttribute(this,e),Rl.applyMatrix3(t),this.setXY(e,Rl.x,Rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ro(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ro(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ro(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ro(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ro(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Kn(e,this.array),i=Kn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Kn(e,this.array),i=Kn(i,this.array),s=Kn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Kn(e,this.array),i=Kn(i,this.array),s=Kn(s,this.array),r=Kn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yf&&(t.usage=this.usage),t}};var Ka=class extends hi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ja=class extends hi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends hi{constructor(t,e,i){super(new Float32Array(t),e,i)}},l2=0,Di=new Je,Uf=new an,Eo=new j,vi=new ss,Fa=new ss,Tn=new j,Ve=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?ja:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return Uf.lookAt(t),Uf.updateMatrix(),this.applyMatrix4(Uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(vi.min,Fa.min),vi.expandByPoint(Tn),Tn.addVectors(vi.max,Fa.max),vi.expandByPoint(Tn)):(vi.expandByPoint(Fa.min),vi.expandByPoint(Fa.max))}vi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Tn.fromBufferAttribute(a,l),c&&(Eo.fromBufferAttribute(t,l),Tn.add(Eo)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new j,c[C]=new j;let l=new j,u=new j,h=new j,m=new Qt,f=new Qt,x=new Qt,_=new j,p=new j;function g(C,S,w){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,w),m.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),x.fromBufferAttribute(r,w),u.sub(l),h.sub(l),f.sub(m),x.sub(m);let N=1/(f.x*x.y-x.x*f.y);isFinite(N)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(N),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(N),a[C].add(_),a[S].add(_),a[w].add(_),c[C].add(p),c[S].add(p),c[w].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,S=A.length;C<S;++C){let w=A[C],N=w.start,G=w.count;for(let B=N,q=N+G;B<q;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new j,v=new j,D=new j,P=new j;function R(C){D.fromBufferAttribute(s,C),P.copy(D);let S=a[C];M.copy(S),M.sub(D.multiplyScalar(D.dot(S))).normalize(),v.crossVectors(P,S);let N=v.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,S=A.length;C<S;++C){let w=A[C],N=w.start,G=w.count;for(let B=N,q=N+G;B<q;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,u=new j,h=new j;if(t)for(let m=0,f=t.count;m<f;m+=3){let x=t.getX(m+0),_=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,f=e.count;m<f;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,m=new l.constructor(c.length*u),f=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let g=0;g<u;g++)m[x++]=l[f++]}return new hi(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let m=l[u],f=t(m,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,m=l.length;h<m;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let m=0,f=h.length;m<f;m++)u.push(h[m].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jm=new Je,Er=new Kl,Pl=new Ks,$m=new j,Il=new j,zl=new j,Ll=new j,Nf=new j,Dl=new j,Km=new j,Ul=new j,Re=class extends an{constructor(t=new Ve,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Dl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Nf.fromBufferAttribute(h,t),o?Dl.addScaledVector(Nf,u):Dl.addScaledVector(Nf.sub(e),u))}e.add(Dl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Er.copy(t.ray).recast(t.near),!(Pl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Pl,$m)===null||Er.origin.distanceToSquared($m)>(t.far-t.near)**2))&&(Jm.copy(r).invert(),Er.copy(t.ray).applyMatrix4(Jm),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let p=m[x],g=o[p.materialIndex],A=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=A,D=M;v<D;v+=3){let P=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=Nl(this,g,t,i,l,u,h,P,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=x,g=_;p<g;p+=3){let A=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Nl(this,o,t,i,l,u,h,A,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=m.length;x<_;x++){let p=m[x],g=o[p.materialIndex],A=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=A,D=M;v<D;v+=3){let P=v,R=v+1,C=v+2;s=Nl(this,g,t,i,l,u,h,P,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=x,g=_;p<g;p+=3){let A=p,M=p+1,v=p+2;s=Nl(this,o,t,i,l,u,h,A,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function h2(n,t,e,i,s,r,o,a){let c;if(t.side===jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ms,a),c===null)return null;Ul.copy(a),Ul.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ul);return l<e.near||l>e.far?null:{distance:l,point:Ul.clone(),object:n}}function Nl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Il),n.getVertexPosition(c,zl),n.getVertexPosition(l,Ll);let u=h2(n,t,e,i,Il,zl,Ll,Km);if(u){let h=new j;Zs.getBarycoord(Km,Il,zl,Ll,h),s&&(u.uv=Zs.getInterpolatedAttribute(s,a,c,l,h,new Qt)),r&&(u.uv1=Zs.getInterpolatedAttribute(r,a,c,l,h,new Qt)),o&&(u.normal=Zs.getInterpolatedAttribute(o,a,c,l,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new j,materialIndex:0};Zs.getNormal(Il,zl,Ll,m.normal),u.face=m,u.barycoord=h}return u}var Qs=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],m=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(h,2));function x(_,p,g,A,M,v,D,P,R,C,S){let w=v/R,N=D/C,G=v/2,B=D/2,q=P/2,H=R+1,Y=C+1,et=0,Z=0,rt=new j;for(let ct=0;ct<Y;ct++){let wt=ct*N-B;for(let Et=0;Et<H;Et++){let zt=Et*w-G;rt[_]=zt*A,rt[p]=wt*M,rt[g]=q,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[p]=0,rt[g]=P>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Et/R),h.push(1-ct/C),et+=1}}for(let ct=0;ct<C;ct++)for(let wt=0;wt<R;wt++){let Et=m+wt+H*ct,zt=m+wt+H*(ct+1),ut=m+(wt+1)+H*(ct+1),yt=m+(wt+1)+H*ct;c.push(Et,zt,yt),c.push(zt,ut,yt),Z+=6}a.addGroup(f,Z,S),f+=Z,m+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Yn(n){let t={};for(let e=0;e<n.length;e++){let i=kr(n[e]);for(let s in i)t[s]=i[s]}return t}function u2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var t1={clone:kr,merge:Yn},f2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f2,this.fragmentShader=d2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=u2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ys=new j,jm=new Qt,Qm=new Qt,Dn=class extends Qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,jm,Qm),e.subVectors(Qm,jm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},To=-90,Ao=1,jl=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(To,Ao,t,e);s.layers=this.layers,this.add(s);let r=new Dn(To,Ao,t,e);r.layers=this.layers,this.add(r);let o=new Dn(To,Ao,t,e);o.layers=this.layers,this.add(o);let a=new Dn(To,Ao,t,e);a.layers=this.layers,this.add(a);let c=new Dn(To,Ao,t,e);c.layers=this.layers,this.add(c);let l=new Dn(To,Ao,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,m,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},tc=class extends Xn{constructor(t=[],e=Fr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ql=class extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qs(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:ws});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=fi),new jl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},An=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},p2={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],m=u.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&m>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ec=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nc=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var th=class extends Xn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ui,u=ui,h,m){super(null,o,a,c,l,u,s,r,h,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends hi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Co=new Je,t0=new Je,Fl=[],e0=new ss,m2=new Je,Oa=new Re,Ba=new Ks,Zi=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),e0.copy(t.boundingBox).applyMatrix4(Co),this.boundingBox.union(e0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),Ba.copy(t.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),t0.multiplyMatrices(i,Co),Oa.matrixWorld=t0,Oa.raycast(t,Fl);for(let o=0,a=Fl.length;o<a;o++){let c=Fl[o];c.instanceId=r,c.object=this,e.push(c)}Fl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new th(new Float32Array(s*this.count),s,this.count,Nh,Ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ff=new j,g2=new j,x2=new Te,es=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ff.subVectors(i,e).cross(g2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ff),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||x2.getNormalMatrix(t),s=this.coplanarPoint(Ff).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new Ks,Ol=new j,Fo=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],m=s[7],f=s[8],x=s[9],_=s[10],p=s[11],g=s[12],A=s[13],M=s[14],v=s[15];if(i[0].setComponents(c-r,m-l,p-f,v-g).normalize(),i[1].setComponents(c+r,m+l,p+f,v+g).normalize(),i[2].setComponents(c+o,m+u,p+x,v+A).normalize(),i[3].setComponents(c-o,m-u,p-x,v-A).normalize(),i[4].setComponents(c-a,m-h,p-_,v-M).normalize(),e===ns)i[5].setComponents(c+a,m+h,p+_,v+M).normalize();else if(e===Za)i[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ol.x=s.normal.x>0?t.max.x:t.min.x,Ol.y=s.normal.y>0?t.max.y:t.min.y,Ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fn=class extends Xn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sc=class extends Xn{constructor(t,e,i=sr,s,r,o,a=ui,c=ui,l,u=zo,h=1){if(u!==zo&&u!==qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:h};super(m,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var rc=class n extends Ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,u=new Qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,m=3;h<=e;h++,m+=3){let f=i+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/t+1)/2,u.y=(o[m+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mi=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],f=[],x=0,_=[],p=i/2,g=0;A(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(m,3)),this.setAttribute("uv",new _e(f,2));function A(){let v=new j,D=new j,P=0,R=(e-t)/i;for(let C=0;C<=r;C++){let S=[],w=C/r,N=w*(e-t)+t;for(let G=0;G<=s;G++){let B=G/s,q=B*c+a,H=Math.sin(q),Y=Math.cos(q);D.x=N*H,D.y=-w*i+p,D.z=N*Y,h.push(D.x,D.y,D.z),v.set(H,R,Y).normalize(),m.push(v.x,v.y,v.z),f.push(B,1-w),S.push(x++)}_.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let w=_[S][C],N=_[S+1][C],G=_[S+1][C+1],B=_[S][C+1];(t>0||S!==0)&&(u.push(w,N,B),P+=3),(e>0||S!==r-1)&&(u.push(N,G,B),P+=3)}l.addGroup(g,P,0),g+=P}function M(v){let D=x,P=new Qt,R=new j,C=0,S=v===!0?t:e,w=v===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,p*w,0),m.push(0,w,0),f.push(.5,.5),x++;let N=x;for(let G=0;G<=s;G++){let q=G/s*c+a,H=Math.cos(q),Y=Math.sin(q);R.x=S*Y,R.y=p*w,R.z=S*H,h.push(R.x,R.y,R.z),m.push(0,w,0),P.x=H*.5+.5,P.y=Y*.5*w+.5,f.push(P.x,P.y),x++}for(let G=0;G<s;G++){let B=D+G,q=N+G;v===!0?u.push(q,q+1,B):u.push(q+1,q,B),C+=3}l.addGroup(g,C,v===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var eh=class n extends Ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let M=new j,v=new j,D=new j;for(let P=0;P<e.length;P+=3)f(e[P+0],M),f(e[P+1],v),f(e[P+2],D),c(M,v,D,A)}function c(A,M,v,D){let P=D+1,R=[];for(let C=0;C<=P;C++){R[C]=[];let S=A.clone().lerp(v,C/P),w=M.clone().lerp(v,C/P),N=P-C;for(let G=0;G<=N;G++)G===0&&C===P?R[C][G]=S:R[C][G]=S.clone().lerp(w,G/N)}for(let C=0;C<P;C++)for(let S=0;S<2*(P-C)-1;S++){let w=Math.floor(S/2);S%2===0?(m(R[C][w+1]),m(R[C+1][w]),m(R[C][w])):(m(R[C][w+1]),m(R[C+1][w+1]),m(R[C+1][w]))}}function l(A){let M=new j;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(A),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let A=new j;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let v=p(A)/2/Math.PI+.5,D=g(A)/Math.PI+.5;o.push(v,1-D)}x(),h()}function h(){for(let A=0;A<o.length;A+=6){let M=o[A+0],v=o[A+2],D=o[A+4],P=Math.max(M,v,D),R=Math.min(M,v,D);P>.9&&R<.1&&(M<.2&&(o[A+0]+=1),v<.2&&(o[A+2]+=1),D<.2&&(o[A+4]+=1))}}function m(A){r.push(A.x,A.y,A.z)}function f(A,M){let v=A*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function x(){let A=new j,M=new j,v=new j,D=new j,P=new Qt,R=new Qt,C=new Qt;for(let S=0,w=0;S<r.length;S+=9,w+=6){A.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),P.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),D.copy(A).add(M).add(v).divideScalar(3);let N=p(D);_(P,w+0,A,N),_(R,w+2,M,N),_(C,w+4,v,N)}}function _(A,M,v,D){D<0&&A.x===1&&(o[M]=A.x-1),v.x===0&&v.z===0&&(o[M]=D/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Qt:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new j,s=[],r=[],o=[],a=new j,c=new Je;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Oo=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Qt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*u-f*h+this.aX,l=m*h+f*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nh=class extends Oo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Md(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;m*=u,f*=u,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Bl=new j,Of=new Md,Bf=new Md,kf=new Md,ih=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new j){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Bl.subVectors(s[0],s[1]).add(s[0]),l=Bl);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(u),f);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),Of.initNonuniformCatmullRom(l.x,h.x,m.x,u.x,x,_,p),Bf.initNonuniformCatmullRom(l.y,h.y,m.y,u.y,x,_,p),kf.initNonuniformCatmullRom(l.z,h.z,m.z,u.z,x,_,p)}else this.curveType==="catmullrom"&&(Of.initCatmullRom(l.x,h.x,m.x,u.x,this.tension),Bf.initCatmullRom(l.y,h.y,m.y,u.y,this.tension),kf.initCatmullRom(l.z,h.z,m.z,u.z,this.tension));return i.set(Of.calc(c),Bf.calc(c),kf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function n0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function _2(n,t){let e=1-n;return e*e*t}function y2(n,t){return 2*(1-n)*n*t}function v2(n,t){return n*n*t}function Wa(n,t,e,i){return _2(n,t)+y2(n,e)+v2(n,i)}function M2(n,t){let e=1-n;return e*e*e*t}function b2(n,t){let e=1-n;return 3*e*e*n*t}function S2(n,t){return 3*(1-n)*n*n*t}function w2(n,t){return n*n*n*t}function Xa(n,t,e,i,s){return M2(n,t)+b2(n,e)+S2(n,i)+w2(n,s)}var oc=class extends bi{constructor(t=new Qt,e=new Qt,i=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Qt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(t,s.x,r.x,o.x,a.x),Xa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sh=class extends bi{constructor(t=new j,e=new j,i=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(t,s.x,r.x,o.x,a.x),Xa(t,s.y,r.y,o.y,a.y),Xa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends bi{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rh=class extends bi{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends bi{constructor(t=new Qt,e=new Qt,i=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Qt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends bi{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y),Wa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(n0(a,c.x,l.x,u.x,h.x),n0(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}},i0=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:ih,CubicBezierCurve:oc,CubicBezierCurve3:sh,EllipseCurve:Oo,LineCurve:ac,LineCurve3:rh,QuadraticBezierCurve:cc,QuadraticBezierCurve3:oh,SplineCurve:lc}),ah=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new i0[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new i0[s.type]().fromJSON(s))}return this}},zr=class extends ah{constructor(t){super(),this.type="Path",this.currentPoint=new Qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ac(this.currentPoint.clone(),new Qt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new cc(this.currentPoint.clone(),new Qt(t,e),new Qt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new oc(this.currentPoint.clone(),new Qt(t,e),new Qt(i,s),new Qt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new lc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Oo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bo=class extends zr{constructor(t){super(t),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new zr().fromJSON(s))}return this}};function E2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=e1(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=P2(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let m=e;m<s;m+=e){let f=n[m],x=n[m+1];f<a&&(a=f),x<c&&(c=x),f>u&&(u=f),x>h&&(h=x)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return hc(r,o,e,a,c,l,0),o}function e1(n,t,e,i,s){let r;if(s===G2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=s0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=s0(o/i|0,n[o],n[o+1],r);return r&&ko(r,r.next)&&(fc(r),r=r.next),r}function Lr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ko(e,e.next)||un(e.prev,e,e.next)===0)){if(fc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function hc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&U2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?A2(n,i,s,r):T2(n)){t.push(c.i,n.i,l.i),fc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=C2(Lr(n),t),hc(n,t,e,i,s,r,2)):o===2&&R2(n,t,e,i,s,r):hc(Lr(n),t,e,i,s,r,1);break}}}function T2(n){let t=n.prev,e=n,i=n.next;if(un(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),m=Math.max(s,r,o),f=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=m&&x.y>=h&&x.y<=f&&Ga(s,a,r,c,o,l,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function A2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,m=o.y,f=Math.min(a,c,l),x=Math.min(u,h,m),_=Math.max(a,c,l),p=Math.max(u,h,m),g=Zf(f,x,t,e,i),A=Zf(_,p,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=A;){if(M.x>=f&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&Ga(a,u,c,h,l,m,M.x,M.y)&&un(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&Ga(a,u,c,h,l,m,v.x,v.y)&&un(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&Ga(a,u,c,h,l,m,M.x,M.y)&&un(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=A;){if(v.x>=f&&v.x<=_&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&Ga(a,u,c,h,l,m,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function C2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ko(i,s)&&i1(i,e,e.next,s)&&uc(i,s)&&uc(s,i)&&(t.push(i.i,e.i,s.i),fc(e),fc(e.next),e=n=s),e=e.next}while(e!==n);return Lr(e)}function R2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O2(o,a)){let c=s1(o,a);o=Lr(o,o.next),c=Lr(c,c.next),hc(o,t,e,i,s,r,0),hc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function P2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=e1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(F2(l))}s.sort(I2);for(let r=0;r<s.length;r++)e=z2(s[r],e);return e}function I2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function z2(n,t){let e=L2(n,t);if(!e)return t;let i=s1(e,n);return Lr(i,i.next),Lr(e,e.next)}function L2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ko(n,e))return e;do{if(ko(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&n1(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);uc(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&D2(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function D2(n,t){return un(n.prev,n,t.prev)<0&&un(t.next,n,n.next)<0}function U2(n,t,e,i){let s=n;do s.z===0&&(s.z=Zf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,N2(s)}function N2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Zf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function F2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function n1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ga(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&n1(n,t,e,i,s,r,o,a)}function O2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!B2(n,t)&&(uc(n,t)&&uc(t,n)&&k2(n,t)&&(un(n.prev,n,t.prev)||un(n,t.prev,t))||ko(n,t)&&un(n.prev,n,n.next)>0&&un(t.prev,t,t.next)>0)}function un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ko(n,t){return n.x===t.x&&n.y===t.y}function i1(n,t,e,i){let s=Gl(un(n,t,e)),r=Gl(un(n,t,i)),o=Gl(un(e,i,n)),a=Gl(un(e,i,t));return!!(s!==r&&o!==a||s===0&&kl(n,e,t)||r===0&&kl(n,i,t)||o===0&&kl(e,n,i)||a===0&&kl(e,t,i))}function kl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Gl(n){return n>0?1:n<0?-1:0}function B2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&i1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uc(n,t){return un(n.prev,n,n.next)<0?un(n,t,n.next)>=0&&un(n,n.prev,t)>=0:un(n,t,n.prev)<0||un(n,n.next,t)<0}function k2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function s1(n,t){let e=Jf(n.i,n.x,n.y),i=Jf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function s0(n,t,e,i){let s=Jf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $f=class{static triangulate(t,e,i=2){return E2(t,e,i)}},Io=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];r0(t),o0(i,t);let o=t.length;e.forEach(r0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,o0(i,e[c]);let a=$f.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function r0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function o0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Dr=class n extends eh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Un=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,m=e/c,f=[],x=[],_=[],p=[];for(let g=0;g<u;g++){let A=g*m-o;for(let M=0;M<l;M++){let v=M*h-r;x.push(v,-A,0),_.push(0,0,1),p.push(M/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){let M=A+l*g,v=A+l*(g+1),D=A+1+l*(g+1),P=A+1+l*g;f.push(M,v,P),f.push(v,D,P)}this.setIndex(f),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},dc=class n extends Ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,m=(e-t)/s,f=new j,x=new Qt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let g=r+p/i*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,u.push(x.x,x.y)}h+=m}for(let _=0;_<s;_++){let p=_*(i+1);for(let g=0;g<i;g++){let A=g+p,M=A,v=A+i+1,D=A+i+2,P=A+1;a.push(M,v,P),a.push(v,D,P)}}this.setIndex(a),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pc=class n extends Ve{constructor(t=new Bo([new Qt(0,.5),new Qt(-.5,-.5),new Qt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(o,2));function l(u){let h=s.length/3,m=u.extractPoints(e),f=m.shape,x=m.holes;Io.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=x.length;p<g;p++){let A=x[p];Io.isClockWise(A)===!0&&(x[p]=A.reverse())}let _=Io.triangulateShape(f,x);for(let p=0,g=x.length;p<g;p++){let A=x[p];f=f.concat(A)}for(let p=0,g=f.length;p<g;p++){let A=f[p];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let p=0,g=_.length;p<g;p++){let A=_[p],M=A[0]+h,v=A[1]+h,D=A[2]+h;i.push(M,v,D),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return V2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function V2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var rs=class n extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new j,m=new j,f=[],x=[],_=[],p=[];for(let g=0;g<=i;g++){let A=[],M=g/i,v=0;g===0&&o===0?v=.5/e:g===i&&c===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let P=D/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),x.push(h.x,h.y,h.z),m.copy(h).normalize(),_.push(m.x,m.y,m.z),p.push(P+v,1-M),A.push(l++)}u.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){let M=u[g][A+1],v=u[g][A],D=u[g+1][A],P=u[g+1][A+1];(g!==0||o>0)&&f.push(M,v,P),(g!==i-1||c<Math.PI)&&f.push(v,D,P)}this.setIndex(f),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mc=class n extends Ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new j,h=new j,m=new j;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let _=x/s*r,p=f/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(_),h.y=(t+e*Math.cos(p))*Math.sin(_),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(h,u).normalize(),c.push(m.x,m.y,m.z),l.push(x/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let _=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,g=(s+1)*(f-1)+x,A=(s+1)*f+x;o.push(_,p,A),o.push(p,g,A)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var di=class extends js{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ch=class extends js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lh=class extends js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function H2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hh=class extends Ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hf,endingEnd:Hf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wf:r=t,a=2*e-i;break;case Xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wf:o=t,c=2*i-e;break;case Xf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),_=x*x,p=_*x,g=-m*p+2*m*_-m*x,A=(1+m)*p+(-1.5-2*m)*_+(-.5+m)*x+1,M=(-1-f)*p+(1.5+f)*_+.5*x,v=f*p-f*_;for(let D=0;D!==a;++D)r[D]=g*o[u+D]+A*o[l+D]+M*o[c+D]+v*o[h+D];return r}},uh=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*h+o[c+m]*u;return r}},fh=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vl(e,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vl(t.times,Array),values:Vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case Yl:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Yl;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&H2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,m=h-i,f=h+i;for(let x=0;x!==i;++x){let _=e[h+x];if(_!==e[m+x]||_!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,m=o*i;for(let f=0;f!==i;++f)e[m+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Yl;var tr=class extends Si{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=qa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};dh.prototype.ValueTypeName="color";var ph=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};ph.prototype.ValueTypeName="number";var mh=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ss.slerpFlat(r,0,o,l-a,o,l,c);return r}},gc=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}};gc.prototype.ValueTypeName="quaternion";gc.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Si{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=qa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};gh.prototype.ValueTypeName="vector";var Kf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},xh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=l.length;h<m;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null}}},r1=new xh,Go=class{constructor(t){this.manager=t!==void 0?t:r1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var _h=class extends Go{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Kf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Do("img");function c(){u(),Kf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ji=class extends Go{constructor(t){super(t)}load(t,e,i,s){let r=new Xn,o=new _h(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Nr=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xc=class extends Nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gf=new Je,a0=new j,c0=new j,yh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;a0.setFromMatrixPosition(t.matrixWorld),e.position.copy(a0),c0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(c0),e.updateMatrixWorld(),Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var l0=new Je,ka=new j,Vf=new j,jf=class extends yh{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ka.setFromMatrixPosition(t.matrixWorld),i.position.copy(ka),Vf.copy(i.position),Vf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Vf),i.updateMatrixWorld(),s.makeTranslation(-ka.x,-ka.y,-ka.z),l0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l0)}},_c=class extends Nr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends Qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qf=class extends yh{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Qf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},vc=class extends Nr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var vh=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bd="\\[\\]\\.:\\/",W2=new RegExp("["+bd+"]","g"),Sd="[^"+bd+"]",X2="[^"+bd.replace("\\.","")+"]",q2=/((?:WC+[\/:])*)/.source.replace("WC",Sd),Y2=/(WCOD+)?/.source.replace("WCOD",X2),Z2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),J2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),$2=new RegExp("^"+q2+Y2+Z2+J2+"$"),K2=["material","materials","bones","map"],td=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W2,"")}static parseTrackName(t){let e=$2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);K2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=td;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y3=new Float32Array(1);function wd(n,t,e,i){let s=j2(i);switch(e){case hd:return n*t;case Nh:return n*t/s.components*s.byteLength;case Fh:return n*t/s.components*s.byteLength;case fd:return n*t*2/s.components*s.byteLength;case Oh:return n*t*2/s.components*s.byteLength;case ud:return n*t*3/s.components*s.byteLength;case Ui:return n*t*4/s.components*s.byteLength;case Bh:return n*t*4/s.components*s.byteLength;case Sc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:case Hh:return Math.max(n,16)*Math.max(t,8)/4;case kh:case Vh:return Math.max(n,8)*Math.max(t,8)/2;case Wh:case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ac:case au:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dd:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j2(n){switch(n){case $i:case ad:return{byteLength:1,components:1};case Ho:case cd:case Wo:return{byteLength:2,components:1};case Dh:case Uh:return{byteLength:2,components:4};case sr:case Lh:case Ki:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function R1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Q2(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,x)=>f.start-x.start);let m=0;for(let f=1;f<h.length;f++){let x=h[m],_=h[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++m,h[m]=_)}h.length=m+1;for(let f=0,x=h.length;f<x;f++){let _=h[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var t_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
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
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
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
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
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
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,p_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S_=`#define PI 3.141592653589793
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
} // validated`,w_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E_=`vec3 transformedNormal = objectNormal;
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
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",I_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,V_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K_=`PhysicalMaterial material;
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
#endif`,j_=`struct PhysicalMaterial {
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
}`,Q_=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ny=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,cv=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,vv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Ev=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:t_,alphahash_pars_fragment:e_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:s_,alphatest_pars_fragment:r_,aomap_fragment:o_,aomap_pars_fragment:a_,batching_pars_vertex:c_,batching_vertex:l_,begin_vertex:h_,beginnormal_vertex:u_,bsdfs:f_,iridescence_fragment:d_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:x_,clipping_planes_vertex:__,color_fragment:y_,color_pars_fragment:v_,color_pars_vertex:M_,color_vertex:b_,common:S_,cube_uv_reflection_fragment:w_,defaultnormal_vertex:E_,displacementmap_pars_vertex:T_,displacementmap_vertex:A_,emissivemap_fragment:C_,emissivemap_pars_fragment:R_,colorspace_fragment:P_,colorspace_pars_fragment:I_,envmap_fragment:z_,envmap_common_pars_fragment:L_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:q_,envmap_vertex:N_,fog_vertex:F_,fog_pars_vertex:O_,fog_fragment:B_,fog_pars_fragment:k_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:V_,lights_lambert_fragment:H_,lights_lambert_pars_fragment:W_,lights_pars_begin:X_,lights_toon_fragment:Y_,lights_toon_pars_fragment:Z_,lights_phong_fragment:J_,lights_phong_pars_fragment:$_,lights_physical_fragment:K_,lights_physical_pars_fragment:j_,lights_fragment_begin:Q_,lights_fragment_maps:ty,lights_fragment_end:ey,logdepthbuf_fragment:ny,logdepthbuf_pars_fragment:iy,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:ry,map_fragment:oy,map_pars_fragment:ay,map_particle_fragment:cy,map_particle_pars_fragment:ly,metalnessmap_fragment:hy,metalnessmap_pars_fragment:uy,morphinstance_vertex:fy,morphcolor_vertex:dy,morphnormal_vertex:py,morphtarget_pars_vertex:my,morphtarget_vertex:gy,normal_fragment_begin:xy,normal_fragment_maps:_y,normal_pars_fragment:yy,normal_pars_vertex:vy,normal_vertex:My,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Ty,opaque_fragment:Ay,packing:Cy,premultiplied_alpha_fragment:Ry,project_vertex:Py,dithering_fragment:Iy,dithering_pars_fragment:zy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Fy,shadowmask_pars_fragment:Oy,skinbase_vertex:By,skinning_pars_vertex:ky,skinning_vertex:Gy,skinnormal_vertex:Vy,specularmap_fragment:Hy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:qy,transmission_fragment:Yy,transmission_pars_fragment:Zy,uv_pars_fragment:Jy,uv_pars_vertex:$y,uv_vertex:Ky,worldpos_vertex:jy,background_vert:Qy,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distanceRGBA_vert:av,distanceRGBA_frag:cv,equirect_vert:lv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:_v,meshnormal_vert:yv,meshnormal_frag:vv,meshphong_vert:Mv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:wv,meshtoon_vert:Ev,meshtoon_frag:Tv,points_vert:Av,points_frag:Cv,shadow_vert:Rv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:zv},Jt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},cs={basic:{uniforms:Yn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Yn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Yn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Yn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Yn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Yn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Yn([Jt.points,Jt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Yn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Yn([Jt.common,Jt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Yn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Yn([Jt.sprite,Jt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:Yn([Jt.common,Jt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:Yn([Jt.lights,Jt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};cs.physical={uniforms:Yn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var fu={r:0,b:0,g:0},Gr=new qi,Lv=new Je;function Dv(n,t,e,i,s,r,o){let a=new Rt(0),c=r===!0?0:1,l,u,h=null,m=0,f=null;function x(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,D=x(M);D===null?g(a,c):D&&D.isColor&&(g(D,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){let D=x(v);D&&(D.isCubeTexture||D.mapping===Mc)?(u===void 0&&(u=new Re(new Qs(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:kr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Gr.copy(v.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(Gr)),u.material.toneMapped=Fe.getTransfer(D.colorSpace)!==Xe,(h!==D||m!==D.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=D,m=D.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Re(new Un(2,2),new Yi({name:"BackgroundMaterial",uniforms:kr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(D.colorSpace)!==Xe,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||m!==D.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=D,m=D.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,v){M.getRGB(fu,vd(n)),i.buffers.color.setClear(fu.r,fu.g,fu.b,v,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,g(a,c)},render:_,addToRenderList:p,dispose:A}}function Uv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(w,N,G,B,q){let H=!1,Y=h(B,G,N);r!==Y&&(r=Y,l(r.object)),H=f(w,B,G,q),H&&x(w,B,G,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(w,N,G,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,N,G){let B=G.wireframe===!0,q=i[w.id];q===void 0&&(q={},i[w.id]=q);let H=q[N.id];H===void 0&&(H={},q[N.id]=H);let Y=H[B];return Y===void 0&&(Y=m(c()),H[B]=Y),Y}function m(w){let N=[],G=[],B=[];for(let q=0;q<e;q++)N[q]=0,G[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,N,G,B){let q=r.attributes,H=N.attributes,Y=0,et=G.getAttributes();for(let Z in et)if(et[Z].location>=0){let ct=q[Z],wt=H[Z];if(wt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor)),ct===void 0||ct.attribute!==wt||wt&&ct.data!==wt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function x(w,N,G,B){let q={},H=N.attributes,Y=0,et=G.getAttributes();for(let Z in et)if(et[Z].location>=0){let ct=H[Z];ct===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor));let wt={};wt.attribute=ct,ct&&ct.data&&(wt.data=ct.data),q[Z]=wt,Y++}r.attributes=q,r.attributesNum=Y,r.index=B}function _(){let w=r.newAttributes;for(let N=0,G=w.length;N<G;N++)w[N]=0}function p(w){g(w,0)}function g(w,N){let G=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;G[w]=1,B[w]===0&&(n.enableVertexAttribArray(w),B[w]=1),q[w]!==N&&(n.vertexAttribDivisor(w,N),q[w]=N)}function A(){let w=r.newAttributes,N=r.enabledAttributes;for(let G=0,B=N.length;G<B;G++)N[G]!==w[G]&&(n.disableVertexAttribArray(G),N[G]=0)}function M(w,N,G,B,q,H,Y){Y===!0?n.vertexAttribIPointer(w,N,G,q,H):n.vertexAttribPointer(w,N,G,B,q,H)}function v(w,N,G,B){_();let q=B.attributes,H=G.getAttributes(),Y=N.defaultAttributeValues;for(let et in H){let Z=H[et];if(Z.location>=0){let rt=q[et];if(rt===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){let ct=rt.normalized,wt=rt.itemSize,Et=t.get(rt);if(Et===void 0)continue;let zt=Et.buffer,ut=Et.type,yt=Et.bytesPerElement,Nt=ut===n.INT||ut===n.UNSIGNED_INT||rt.gpuType===Lh;if(rt.isInterleavedBufferAttribute){let ht=rt.data,Gt=ht.stride,Yt=rt.offset;if(ht.isInstancedInterleavedBuffer){for(let $t=0;$t<Z.locationSize;$t++)g(Z.location+$t,ht.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let $t=0;$t<Z.locationSize;$t++)p(Z.location+$t);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let $t=0;$t<Z.locationSize;$t++)M(Z.location+$t,wt/Z.locationSize,ut,ct,Gt*yt,(Yt+wt/Z.locationSize*$t)*yt,Nt)}else{if(rt.isInstancedBufferAttribute){for(let ht=0;ht<Z.locationSize;ht++)g(Z.location+ht,rt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ht=0;ht<Z.locationSize;ht++)p(Z.location+ht);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let ht=0;ht<Z.locationSize;ht++)M(Z.location+ht,wt/Z.locationSize,ut,ct,wt*yt,wt/Z.locationSize*ht*yt,Nt)}}else if(Y!==void 0){let ct=Y[et];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(Z.location,ct);break;case 3:n.vertexAttrib3fv(Z.location,ct);break;case 4:n.vertexAttrib4fv(Z.location,ct);break;default:n.vertexAttrib1fv(Z.location,ct)}}}}A()}function D(){C();for(let w in i){let N=i[w];for(let G in N){let B=N[G];for(let q in B)u(B[q].object),delete B[q];delete N[G]}delete i[w]}}function P(w){if(i[w.id]===void 0)return;let N=i[w.id];for(let G in N){let B=N[G];for(let q in B)u(B[q].object),delete B[q];delete N[G]}delete i[w.id]}function R(w){for(let N in i){let G=i[N];if(G[w.id]===void 0)continue;let B=G[w.id];for(let q in B)u(B[q].object),delete B[q];delete G[w.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:A}}function Nv(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let x=0;x<h;x++)f+=u[x];e.update(f,i,1)}function c(l,u,h,m){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],u[x],m[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*m[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ui&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Wo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==$i&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ki&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:P}}function Ov(n){let t=this,e=null,i=0,s=!1,r=!1,o=new es,a=new Te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let f=h.length!==0||m||i!==0||s;return s=m,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,f){let x=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let A=r?0:i,M=A*4,v=g.clippingState||null;c.value=v,v=u(x,m,M,f);for(let D=0;D!==M;++D)v[D]=e[D];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,m,f,x){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let g=f+_*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(A,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Bv(n){let t=new WeakMap;function e(o,a){return a===ir?o.mapping=Fr:a===Ih&&(o.mapping=Or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ir||a===Ih)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ql(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zo=4,o1=[.125,.215,.35,.446,.526,.582],Wr=20,Ed=new yc,a1=new Rt,Td=null,Ad=0,Cd=0,Rd=!1,Hr=(1+Math.sqrt(5))/2,Yo=1/Hr,c1=[new j(-Hr,Yo,0),new j(Hr,Yo,0),new j(-Yo,0,Hr),new j(Yo,0,Hr),new j(0,Hr,-Yo),new j(0,Hr,Yo),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],kv=new j,mu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=kv}=r;Td=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Td,Ad,Cd),this._renderer.xr.enabled=Rd,t.scissorTest=!1,du(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fr||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Td=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Wo,format:Ui,colorSpace:Pr,depthBuffer:!1},s=l1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l1(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gv(r)),this._blurMaterial=Vv(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Ed)}_sceneToCubeUV(t,e,i,s,r){let c=new Dn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,f=h.toneMapping;h.getClearColor(a1),h.toneMapping=Es,h.autoClear=!1;let x=new qn({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),_=new Re(new Qs,x),p=!1,g=t.background;g?g.isColor&&(x.color.copy(g),t.background=null,p=!0):(x.color.copy(a1),p=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[A],r.y,r.z)):M===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[A]));let v=this._cubeSize;du(s,M*v,A>2?v:0,v,v),h.setRenderTarget(s),p&&h.render(_,c),h.render(t,c)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=m,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fr||t.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=u1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;du(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ed)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=c1[(s-r-1)%c1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Re(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wr-1),_=r/x,p=isFinite(r)?1+Math.floor(u*_):Wr;p>Wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Wr}`);let g=[],A=0;for(let R=0;R<Wr;++R){let C=R/_,S=Math.exp(-C*C/2);g.push(S),R===0?A+=S:R<p&&(A+=2*S)}for(let R=0;R<g.length;R++)g[R]=g[R]/A;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=g,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:M}=this;m.dTheta.value=x,m.mipInt.value=M-i;let v=this._sizeLods[s],D=3*v*(s>M-Zo?s-M+Zo:0),P=4*(this._cubeSize-v);du(e,D,P,3*v,2*v),c.setRenderTarget(e),c.render(h,Ed)}};function Gv(n){let t=[],e=[],i=[],s=n,r=n-Zo+1+o1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zo?c=o1[o-n+Zo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,m=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,x=6,_=3,p=2,g=1,A=new Float32Array(_*x*f),M=new Float32Array(p*x*f),v=new Float32Array(g*x*f);for(let P=0;P<f;P++){let R=P%3*2/3-1,C=P>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];A.set(S,_*x*P),M.set(m,p*x*P);let w=[P,P,P,P,P,P];v.set(w,g*x*P)}let D=new Ve;D.setAttribute("position",new hi(A,_)),D.setAttribute("uv",new hi(M,p)),D.setAttribute("faceIndex",new hi(v,g)),t.push(D),s>Zo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function l1(n,t,e){let i=new is(n,t,e);return i.texture.mapping=Mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function du(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vv(n,t,e){let i=new Float32Array(Wr),s=new j(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function h1(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function u1(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function Bd(){return`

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
	`}function Hv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ir||c===Ih,u=c===Fr||c===Or;if(l||u){let h=t.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new mu(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new mu(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Wv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xv(n,t,e,i){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(t.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(h){let m=h.attributes;for(let f in m)t.update(m[f],n.ARRAY_BUFFER)}function l(h){let m=[],f=h.index,x=h.attributes.position,_=0;if(f!==null){let A=f.array;_=f.version;for(let M=0,v=A.length;M<v;M+=3){let D=A[M+0],P=A[M+1],R=A[M+2];m.push(D,P,P,R,R,D)}}else if(x!==void 0){let A=x.array;_=x.version;for(let M=0,v=A.length/3-1;M<v;M+=3){let D=M+0,P=M+1,R=M+2;m.push(D,P,P,R,R,D)}}else return;let p=new(yd(m)?ja:Ka)(m,1);p.version=_;let g=r.get(h);g&&t.remove(g),r.set(h,p)}function u(h){let m=r.get(h);if(m){let f=h.index;f!==null&&m.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function qv(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){n.drawElements(i,f,r,m*o),e.update(f,i,1)}function l(m,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,m*o,x),e.update(f,i,x))}function u(m,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,x);let p=0;for(let g=0;g<x;g++)p+=f[g];e.update(p,i,1)}function h(m,f,x,_){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<m.length;g++)l(m[g]/o,f[g],_[g]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,_,0,x);let g=0;for(let A=0;A<x;A++)g+=f[A]*_[A];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Yv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zv(n,t,e){let i=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==h){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;f===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Float32Array(v*D*4*h),R=new Ja(P,v,D,h);R.type=Ki,R.needsUpdate=!0;let C=M*4;for(let w=0;w<h;w++){let N=p[w],G=g[w],B=A[w],q=v*D*4*w;for(let H=0;H<N.count;H++){let Y=H*C;f===!0&&(s.fromBufferAttribute(N,H),P[q+Y+0]=s.x,P[q+Y+1]=s.y,P[q+Y+2]=s.z,P[q+Y+3]=0),x===!0&&(s.fromBufferAttribute(G,H),P[q+Y+4]=s.x,P[q+Y+5]=s.y,P[q+Y+6]=s.z,P[q+Y+7]=0),_===!0&&(s.fromBufferAttribute(B,H),P[q+Y+8]=s.x,P[q+Y+9]=s.y,P[q+Y+10]=s.z,P[q+Y+11]=B.itemSize===4?s.w:1)}}m={count:h,texture:R,size:new Qt(v,D)},i.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Jv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var P1=new Xn,f1=new sc(1,1),I1=new Ja,z1=new $l,L1=new tc,d1=[],p1=[],m1=new Float32Array(16),g1=new Float32Array(9),x1=new Float32Array(4);function $o(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=d1[s];if(r===void 0&&(r=new Float32Array(s),d1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xu(n,t){let e=p1[t];e===void 0&&(e=new Int32Array(t),p1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function tM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;x1.set(i),n.uniformMatrix2fv(this.addr,!1,x1),Sn(e,i)}}function eM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;g1.set(i),n.uniformMatrix3fv(this.addr,!1,g1),Sn(e,i)}}function nM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;m1.set(i),n.uniformMatrix4fv(this.addr,!1,m1),Sn(e,i)}}function iM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function rM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function aM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function lM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function hM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function uM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(f1.compareFunction=md,r=f1):r=P1,e.setTexture2D(t||r,s)}function fM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||z1,s)}function dM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||L1,s)}function pM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||I1,s)}function mM(n){switch(n){case 5126:return $v;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return tM;case 35675:return eM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return cM;case 36295:return lM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(n,t){n.uniform1fv(this.addr,t)}function xM(n,t){let e=$o(t,this.size,2);n.uniform2fv(this.addr,e)}function _M(n,t){let e=$o(t,this.size,3);n.uniform3fv(this.addr,e)}function yM(n,t){let e=$o(t,this.size,4);n.uniform4fv(this.addr,e)}function vM(n,t){let e=$o(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function MM(n,t){let e=$o(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function bM(n,t){let e=$o(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function SM(n,t){n.uniform1iv(this.addr,t)}function wM(n,t){n.uniform2iv(this.addr,t)}function EM(n,t){n.uniform3iv(this.addr,t)}function TM(n,t){n.uniform4iv(this.addr,t)}function AM(n,t){n.uniform1uiv(this.addr,t)}function CM(n,t){n.uniform2uiv(this.addr,t)}function RM(n,t){n.uniform3uiv(this.addr,t)}function PM(n,t){n.uniform4uiv(this.addr,t)}function IM(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||P1,r[o])}function zM(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||z1,r[o])}function LM(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||L1,r[o])}function DM(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||I1,r[o])}function UM(n){switch(n){case 5126:return gM;case 35664:return xM;case 35665:return _M;case 35666:return yM;case 35674:return vM;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return EM;case 35669:case 35673:return TM;case 5125:return AM;case 36294:return CM;case 36295:return RM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}var Id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mM(e.type)}},zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=UM(e.type)}},Ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function _1(n,t){n.seq.push(t),n.map[t.id]=t}function NM(n,t,e){let i=n.name,s=i.length;for(Pd.lastIndex=0;;){let r=Pd.exec(i),o=Pd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_1(e,l===void 0?new Id(a,n,t):new zd(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Ld(a),_1(e,h)),e=h}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);NM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function y1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var FM=37297,OM=0;function BM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var v1=new Te;function kM(n){Fe._getMatrix(v1,Fe.workingColorSpace,n);let t=`mat3( ${v1.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case Ya:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function M1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+BM(n.getShaderSource(t),o)}else return s}function GM(n,t){let e=kM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function VM(n,t){let e;switch(t){case z0:e="Linear";break;case L0:e="Reinhard";break;case D0:e="Cineon";break;case Ph:e="ACESFilmic";break;case N0:e="AgX";break;case F0:e="Neutral";break;case U0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pu=new j;function HM(){Fe.getLuminanceCoefficients(pu);let n=pu.x.toFixed(4),t=pu.y.toFixed(4),e=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function XM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cc(n){return n!==""}function b1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function S1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var YM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dd(n){return n.replace(YM,JM)}var ZM=new Map;function JM(n,t){let e=Pe[t];if(e===void 0){let i=ZM.get(t);if(i!==void 0)e=Pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Dd(e)}var $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w1(n){return n.replace($M,KM)}function KM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function jM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function QM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fr:case Or:t="ENVMAP_TYPE_CUBE";break;case Mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tb(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Or:t="ENVMAP_MODE_REFRACTION";break}return t}function eb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rd:t="ENVMAP_BLENDING_MULTIPLY";break;case P0:t="ENVMAP_BLENDING_MIX";break;case I0:t="ENVMAP_BLENDING_ADD";break}return t}function nb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function ib(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=jM(e),l=QM(e),u=tb(e),h=eb(e),m=nb(e),f=WM(e),x=XM(r),_=s.createProgram(),p,g,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cc).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cc).join(`
`),g.length>0&&(g+=`
`)):(p=[E1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),g=[E1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?Pe.tonemapping_pars_fragment:"",e.toneMapping!==Es?VM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,GM("linearToOutputTexel",e.outputColorSpace),HM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cc).join(`
`)),o=Dd(o),o=b1(o,e),o=S1(o,e),a=Dd(a),a=b1(a,e),a=S1(a,e),o=w1(o),a=w1(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=A+p+o,v=A+g+a,D=y1(s,s.VERTEX_SHADER,M),P=y1(s,s.FRAGMENT_SHADER,v);s.attachShader(_,D),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(N){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(D).trim(),q=s.getShaderInfoLog(P).trim(),H=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,D,P);else{let et=M1(s,D,"vertex"),Z=M1(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+et+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||q==="")&&(Y=!1);Y&&(N.diagnostics={runnable:H,programLog:G,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:g}})}s.deleteShader(D),s.deleteShader(P),C=new Jo(s,_),S=qM(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,FM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=OM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=P,this}var sb=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nd(t),e.set(t,i)),i}},Nd=class{constructor(t){this.id=sb++,this.code=t,this.usedTimes=0}};function rb(n,t,e,i,s,r,o){let a=new $a,c=new Ud,l=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,w,N,G,B){let q=G.fog,H=B.geometry,Y=S.isMeshStandardMaterial?G.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),Z=et&&et.mapping===Mc?et.image.height:null,rt=x[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,wt=ct!==void 0?ct.length:0,Et=0;H.morphAttributes.position!==void 0&&(Et=1),H.morphAttributes.normal!==void 0&&(Et=2),H.morphAttributes.color!==void 0&&(Et=3);let zt,ut,yt,Nt;if(rt){let ye=cs[rt];zt=ye.vertexShader,ut=ye.fragmentShader}else zt=S.vertexShader,ut=S.fragmentShader,c.update(S),yt=c.getVertexShaderID(S),Nt=c.getFragmentShaderID(S);let ht=n.getRenderTarget(),Gt=n.state.buffers.depth.getReversed(),Yt=B.isInstancedMesh===!0,$t=B.isBatchedMesh===!0,le=!!S.map,we=!!S.matcap,be=!!et,$=!!S.aoMap,$e=!!S.lightMap,ve=!!S.bumpMap,Zt=!!S.normalMap,te=!!S.displacementMap,de=!!S.emissiveMap,re=!!S.metalnessMap,ge=!!S.roughnessMap,He=S.anisotropy>0,X=S.clearcoat>0,z=S.dispersion>0,lt=S.iridescence>0,mt=S.sheen>0,Ct=S.transmission>0,vt=He&&!!S.anisotropyMap,Kt=X&&!!S.clearcoatMap,Dt=X&&!!S.clearcoatNormalMap,Bt=X&&!!S.clearcoatRoughnessMap,ce=lt&&!!S.iridescenceMap,Tt=lt&&!!S.iridescenceThicknessMap,jt=mt&&!!S.sheenColorMap,xe=mt&&!!S.sheenRoughnessMap,ue=!!S.specularMap,Wt=!!S.specularColorMap,me=!!S.specularIntensityMap,Q=Ct&&!!S.transmissionMap,kt=Ct&&!!S.thicknessMap,Pt=!!S.gradientMap,ee=!!S.alphaMap,It=S.alphaTest>0,bt=!!S.alphaHash,ne=!!S.extensions,Ht=Es;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ht=n.toneMapping);let tt={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:zt,fragmentShader:ut,defines:S.defines,customVertexShaderID:yt,customFragmentShaderID:Nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:$t,batchingColor:$t&&B._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&B.instanceColor!==null,instancingMorph:Yt&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Pr,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:we,envMap:be,envMapMode:be&&et.mapping,envMapCubeUVHeight:Z,aoMap:$,lightMap:$e,bumpMap:ve,normalMap:Zt,displacementMap:m&&te,emissiveMap:de,normalMapObjectSpace:Zt&&S.normalMapType===G0,normalMapTangentSpace:Zt&&S.normalMapType===pd,metalnessMap:re,roughnessMap:ge,anisotropy:He,anisotropyMap:vt,clearcoat:X,clearcoatMap:Kt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Bt,dispersion:z,iridescence:lt,iridescenceMap:ce,iridescenceThicknessMap:Tt,sheen:mt,sheenColorMap:jt,sheenRoughnessMap:xe,specularMap:ue,specularColorMap:Wt,specularIntensityMap:me,transmission:Ct,transmissionMap:Q,thicknessMap:kt,gradientMap:Pt,opaque:S.transparent===!1&&S.blending===Cr&&S.alphaToCoverage===!1,alphaMap:ee,alphaTest:It,alphaHash:bt,combine:S.combine,mapUv:le&&_(S.map.channel),aoMapUv:$&&_(S.aoMap.channel),lightMapUv:$e&&_(S.lightMap.channel),bumpMapUv:ve&&_(S.bumpMap.channel),normalMapUv:Zt&&_(S.normalMap.channel),displacementMapUv:te&&_(S.displacementMap.channel),emissiveMapUv:de&&_(S.emissiveMap.channel),metalnessMapUv:re&&_(S.metalnessMap.channel),roughnessMapUv:ge&&_(S.roughnessMap.channel),anisotropyMapUv:vt&&_(S.anisotropyMap.channel),clearcoatMapUv:Kt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(S.sheenRoughnessMap.channel),specularMapUv:ue&&_(S.specularMap.channel),specularColorMapUv:Wt&&_(S.specularColorMap.channel),specularIntensityMapUv:me&&_(S.specularIntensityMap.channel),transmissionMapUv:Q&&_(S.transmissionMap.channel),thicknessMapUv:kt&&_(S.thicknessMap.channel),alphaMapUv:ee&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Zt||He),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(le||ee),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Gt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Fe.getTransfer(S.map.colorSpace)===Xe,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(S.emissiveMap.colorSpace)===Xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qe,flipSided:S.side===jn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ne&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&S.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function g(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)w.push(N),w.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(A(w,S),M(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function A(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function M(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let w=x[S.type],N;if(w){let G=cs[w];N=t1.clone(G.uniforms)}else N=S.uniforms;return N}function D(S,w){let N;for(let G=0,B=u.length;G<B;G++){let q=u[G];if(q.cacheKey===w){N=q,++N.usedTimes;break}}return N===void 0&&(N=new ib(n,w,S,r),u.push(N)),N}function P(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:D,releaseProgram:P,releaseShaderCache:R,programs:u,dispose:C}}function ob(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ab(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function T1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function A1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,m,f,x,_,p){let g=n[t];return g===void 0?(g={id:h.id,object:h,geometry:m,material:f,groupOrder:x,renderOrder:h.renderOrder,z:_,group:p},n[t]=g):(g.id=h.id,g.object=h,g.geometry=m,g.material=f,g.groupOrder=x,g.renderOrder=h.renderOrder,g.z=_,g.group=p),t++,g}function a(h,m,f,x,_,p){let g=o(h,m,f,x,_,p);f.transmission>0?i.push(g):f.transparent===!0?s.push(g):e.push(g)}function c(h,m,f,x,_,p){let g=o(h,m,f,x,_,p);f.transmission>0?i.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function l(h,m){e.length>1&&e.sort(h||ab),i.length>1&&i.sort(m||T1),s.length>1&&s.sort(m||T1)}function u(){for(let h=t,m=n.length;h<m;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function cb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new A1,n.set(i,[o])):s>=r.length?(o=new A1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function lb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new Rt};break;case"SpotLight":e={position:new j,direction:new j,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function hb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ub=0;function fb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function db(n){let t=new lb,e=hb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new j);let s=new j,r=new Je,o=new Je;function a(l){let u=0,h=0,m=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,x=0,_=0,p=0,g=0,A=0,M=0,v=0,D=0,P=0,R=0;l.sort(fb);for(let S=0,w=l.length;S<w;S++){let N=l[S],G=N.color,B=N.intensity,q=N.distance,H=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=G.r*B,h+=G.g*B,m+=G.b*B;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(N.sh.coefficients[Y],B);R++}else if(N.isDirectionalLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,Z=e.get(N);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=N.shadow.matrix,A++}i.directional[f]=Y,f++}else if(N.isSpotLight){let Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(G).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[_]=Y;let et=N.shadow;if(N.map&&(i.spotLightMap[D]=N.map,D++,et.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[_]=et.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=H,v++}_++}else if(N.isRectAreaLight){let Y=t.get(N);Y.color.copy(G).multiplyScalar(B),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),i.rectArea[p]=Y,p++}else if(N.isPointLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let et=N.shadow,Z=e.get(N);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,Z.shadowCameraNear=et.camera.near,Z.shadowCameraFar=et.camera.far,i.pointShadow[x]=Z,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=N.shadow.matrix,M++}i.point[x]=Y,x++}else if(N.isHemisphereLight){let Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(B),Y.groundColor.copy(N.groundColor).multiplyScalar(B),i.hemi[g]=Y,g++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Jt.LTC_FLOAT_1,i.rectAreaLTC2=Jt.LTC_FLOAT_2):(i.rectAreaLTC1=Jt.LTC_HALF_1,i.rectAreaLTC2=Jt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==g||C.numDirectionalShadows!==A||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==D||C.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=x,i.hemi.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+D-P,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,C.directionalLength=f,C.pointLength=x,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=g,C.numDirectionalShadows=A,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=D,C.numLightProbes=R,i.version=ub++)}function c(l,u){let h=0,m=0,f=0,x=0,_=0,p=u.matrixWorldInverse;for(let g=0,A=l.length;g<A;g++){let M=l[g];if(M.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),h++}else if(M.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let v=i.point[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function C1(n){let t=new db(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new C1(n),t.set(s,[a])):r>=o.length?(a=new C1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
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
}`;function xb(n,t,e){let i=new Fo,s=new Qt,r=new Qt,o=new Ge,a=new ch({depthPacking:k0}),c=new lh,l={},u=e.maxTextureSize,h={[Ms]:jn,[jn]:Ms,[qe]:qe},m=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ve;x.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Re(x,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let g=this.type;this.render=function(P,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ws),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=g!==os&&this.type===os,q=g===os&&this.type!==os;for(let H=0,Y=P.length;H<Y;H++){let et=P[H],Z=et.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let rt=Z.getFrameExtents();if(s.multiply(rt),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,Z.mapSize.y=r.y)),Z.map===null||B===!0||q===!0){let wt=this.type!==os?{minFilter:ui,magFilter:ui}:{};Z.map!==null&&Z.map.dispose(),Z.map=new is(s.x,s.y,wt),Z.map.texture.name=et.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ct=Z.getViewportCount();for(let wt=0;wt<ct;wt++){let Et=Z.getViewport(wt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),G.viewport(o),Z.updateMatrices(et,wt),i=Z.getFrustum(),v(R,C,Z.camera,et,this.type)}Z.isPointLightShadow!==!0&&this.type===os&&A(Z,C),Z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(S,w,N)};function A(P,R){let C=t.update(_);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new is(s.x,s.y)),m.uniforms.shadow_pass.value=P.map.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(R,null,C,m,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(R,null,C,f,_,null)}function M(P,R,C,S){let w=null,N=C.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)w=N;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let G=w.uuid,B=R.uuid,q=l[G];q===void 0&&(q={},l[G]=q);let H=q[B];H===void 0&&(H=w.clone(),q[B]=H,R.addEventListener("dispose",D)),w=H}if(w.visible=R.visible,w.wireframe=R.wireframe,S===os?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let G=n.properties.get(w);G.light=C}return w}function v(P,R,C,S,w){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===os)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld);let B=t.update(P),q=P.material;if(Array.isArray(q)){let H=B.groups;for(let Y=0,et=H.length;Y<et;Y++){let Z=H[Y],rt=q[Z.materialIndex];if(rt&&rt.visible){let ct=M(P,rt,S,w);P.onBeforeShadow(n,P,R,C,B,ct,Z),n.renderBufferDirect(C,null,B,ct,P,Z),P.onAfterShadow(n,P,R,C,B,ct,Z)}}}else if(q.visible){let H=M(P,q,S,w);P.onBeforeShadow(n,P,R,C,B,H,null),n.renderBufferDirect(C,null,B,H,P,null),P.onAfterShadow(n,P,R,C,B,H,null)}}let G=P.children;for(let B=0,q=G.length;B<q;B++)v(G[B],R,C,S,w)}function D(P){P.target.removeEventListener("dispose",D);for(let C in l){let S=l[C],w=P.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var _b={[Sh]:wh,[Eh]:Ch,[Th]:Rh,[Rr]:Ah,[wh]:Sh,[Ch]:Eh,[Rh]:Th,[Ah]:Rr};function yb(n,t){function e(){let Q=!1,kt=new Ge,Pt=null,ee=new Ge(0,0,0,0);return{setMask:function(It){Pt!==It&&!Q&&(n.colorMask(It,It,It,It),Pt=It)},setLocked:function(It){Q=It},setClear:function(It,bt,ne,Ht,tt){tt===!0&&(It*=Ht,bt*=Ht,ne*=Ht),kt.set(It,bt,ne,Ht),ee.equals(kt)===!1&&(n.clearColor(It,bt,ne,Ht),ee.copy(kt))},reset:function(){Q=!1,Pt=null,ee.set(-1,0,0,0)}}}function i(){let Q=!1,kt=!1,Pt=null,ee=null,It=null;return{setReversed:function(bt){if(kt!==bt){let ne=t.get("EXT_clip_control");bt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),kt=bt;let Ht=It;It=null,this.setClear(Ht)}},getReversed:function(){return kt},setTest:function(bt){bt?ht(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(bt){Pt!==bt&&!Q&&(n.depthMask(bt),Pt=bt)},setFunc:function(bt){if(kt&&(bt=_b[bt]),ee!==bt){switch(bt){case Sh:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Eh:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case Th:n.depthFunc(n.EQUAL);break;case Ah:n.depthFunc(n.GEQUAL);break;case Ch:n.depthFunc(n.GREATER);break;case Rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=bt}},setLocked:function(bt){Q=bt},setClear:function(bt){It!==bt&&(kt&&(bt=1-bt),n.clearDepth(bt),It=bt)},reset:function(){Q=!1,Pt=null,ee=null,It=null,kt=!1}}}function s(){let Q=!1,kt=null,Pt=null,ee=null,It=null,bt=null,ne=null,Ht=null,tt=null;return{setTest:function(ye){Q||(ye?ht(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(ye){kt!==ye&&!Q&&(n.stencilMask(ye),kt=ye)},setFunc:function(ye,Cn,Ae){(Pt!==ye||ee!==Cn||It!==Ae)&&(n.stencilFunc(ye,Cn,Ae),Pt=ye,ee=Cn,It=Ae)},setOp:function(ye,Cn,Ae){(bt!==ye||ne!==Cn||Ht!==Ae)&&(n.stencilOp(ye,Cn,Ae),bt=ye,ne=Cn,Ht=Ae)},setLocked:function(ye){Q=ye},setClear:function(ye){tt!==ye&&(n.clearStencil(ye),tt=ye)},reset:function(){Q=!1,kt=null,Pt=null,ee=null,It=null,bt=null,ne=null,Ht=null,tt=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},m=new WeakMap,f=[],x=null,_=!1,p=null,g=null,A=null,M=null,v=null,D=null,P=null,R=new Rt(0,0,0),C=0,S=!1,w=null,N=null,G=null,B=null,q=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,et=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=et>=1):Z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=et>=2);let rt=null,ct={},wt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),zt=new Ge().fromArray(wt),ut=new Ge().fromArray(Et);function yt(Q,kt,Pt,ee){let It=new Uint8Array(4),bt=n.createTexture();n.bindTexture(Q,bt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<Pt;ne++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(kt,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(kt+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return bt}let Nt={};Nt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(Rr),ve(!1),Zt(ed),ht(n.CULL_FACE),$(ws);function ht(Q){u[Q]!==!0&&(n.enable(Q),u[Q]=!0)}function Gt(Q){u[Q]!==!1&&(n.disable(Q),u[Q]=!1)}function Yt(Q,kt){return h[Q]!==kt?(n.bindFramebuffer(Q,kt),h[Q]=kt,Q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=kt),Q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=kt),!0):!1}function $t(Q,kt){let Pt=f,ee=!1;if(Q){Pt=m.get(kt),Pt===void 0&&(Pt=[],m.set(kt,Pt));let It=Q.textures;if(Pt.length!==It.length||Pt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,ne=It.length;bt<ne;bt++)Pt[bt]=n.COLOR_ATTACHMENT0+bt;Pt.length=It.length,ee=!0}}else Pt[0]!==n.BACK&&(Pt[0]=n.BACK,ee=!0);ee&&n.drawBuffers(Pt)}function le(Q){return x!==Q?(n.useProgram(Q),x=Q,!0):!1}let we={[$s]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[p0]:n.FUNC_REVERSE_SUBTRACT};we[m0]=n.MIN,we[g0]=n.MAX;let be={[x0]:n.ZERO,[_0]:n.ONE,[y0]:n.SRC_COLOR,[Wl]:n.SRC_ALPHA,[E0]:n.SRC_ALPHA_SATURATE,[S0]:n.DST_COLOR,[M0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[Xl]:n.ONE_MINUS_SRC_ALPHA,[w0]:n.ONE_MINUS_DST_COLOR,[b0]:n.ONE_MINUS_DST_ALPHA,[T0]:n.CONSTANT_COLOR,[A0]:n.ONE_MINUS_CONSTANT_COLOR,[C0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(Q,kt,Pt,ee,It,bt,ne,Ht,tt,ye){if(Q===ws){_===!0&&(Gt(n.BLEND),_=!1);return}if(_===!1&&(ht(n.BLEND),_=!0),Q!==f0){if(Q!==p||ye!==S){if((g!==$s||v!==$s)&&(n.blendEquation(n.FUNC_ADD),g=$s,v=$s),ye)switch(Q){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}A=null,M=null,D=null,P=null,R.set(0,0,0),C=0,p=Q,S=ye}return}It=It||kt,bt=bt||Pt,ne=ne||ee,(kt!==g||It!==v)&&(n.blendEquationSeparate(we[kt],we[It]),g=kt,v=It),(Pt!==A||ee!==M||bt!==D||ne!==P)&&(n.blendFuncSeparate(be[Pt],be[ee],be[bt],be[ne]),A=Pt,M=ee,D=bt,P=ne),(Ht.equals(R)===!1||tt!==C)&&(n.blendColor(Ht.r,Ht.g,Ht.b,tt),R.copy(Ht),C=tt),p=Q,S=!1}function $e(Q,kt){Q.side===qe?Gt(n.CULL_FACE):ht(n.CULL_FACE);let Pt=Q.side===jn;kt&&(Pt=!Pt),ve(Pt),Q.blending===Cr&&Q.transparent===!1?$(ws):$(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let ee=Q.stencilWrite;a.setTest(ee),ee&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),de(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(Q){w!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),w=Q)}function Zt(Q){Q!==h0?(ht(n.CULL_FACE),Q!==N&&(Q===ed?n.cullFace(n.BACK):Q===u0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),N=Q}function te(Q){Q!==G&&(Y&&n.lineWidth(Q),G=Q)}function de(Q,kt,Pt){Q?(ht(n.POLYGON_OFFSET_FILL),(B!==kt||q!==Pt)&&(n.polygonOffset(kt,Pt),B=kt,q=Pt)):Gt(n.POLYGON_OFFSET_FILL)}function re(Q){Q?ht(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function ge(Q){Q===void 0&&(Q=n.TEXTURE0+H-1),rt!==Q&&(n.activeTexture(Q),rt=Q)}function He(Q,kt,Pt){Pt===void 0&&(rt===null?Pt=n.TEXTURE0+H-1:Pt=rt);let ee=ct[Pt];ee===void 0&&(ee={type:void 0,texture:void 0},ct[Pt]=ee),(ee.type!==Q||ee.texture!==kt)&&(rt!==Pt&&(n.activeTexture(Pt),rt=Pt),n.bindTexture(Q,kt||Nt[Q]),ee.type=Q,ee.texture=kt)}function X(){let Q=ct[rt];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function z(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function mt(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Dt(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Bt(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ce(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Tt(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function jt(Q){zt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),zt.copy(Q))}function xe(Q){ut.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),ut.copy(Q))}function ue(Q,kt){let Pt=l.get(kt);Pt===void 0&&(Pt=new WeakMap,l.set(kt,Pt));let ee=Pt.get(Q);ee===void 0&&(ee=n.getUniformBlockIndex(kt,Q.name),Pt.set(Q,ee))}function Wt(Q,kt){let ee=l.get(kt).get(Q);c.get(kt)!==ee&&(n.uniformBlockBinding(kt,ee,Q.__bindingPointIndex),c.set(kt,ee))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},rt=null,ct={},h={},m=new WeakMap,f=[],x=null,_=!1,p=null,g=null,A=null,M=null,v=null,D=null,P=null,R=new Rt(0,0,0),C=0,S=!1,w=null,N=null,G=null,B=null,q=null,zt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Gt,bindFramebuffer:Yt,drawBuffers:$t,useProgram:le,setBlending:$,setMaterial:$e,setFlipSided:ve,setCullFace:Zt,setLineWidth:te,setPolygonOffset:de,setScissorTest:re,activeTexture:ge,bindTexture:He,unbindTexture:X,compressedTexImage2D:z,compressedTexImage3D:lt,texImage2D:ce,texImage3D:Tt,updateUBOMapping:ue,uniformBlockBinding:Wt,texStorage2D:Dt,texStorage3D:Bt,texSubImage2D:mt,texSubImage3D:Ct,compressedTexSubImage2D:vt,compressedTexSubImage3D:Kt,scissor:jt,viewport:xe,reset:me}}function vb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qt,u=new WeakMap,h,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(X,z){return f?new OffscreenCanvas(X,z):Do("canvas")}function _(X,z,lt){let mt=1,Ct=He(X);if((Ct.width>lt||Ct.height>lt)&&(mt=lt/Math.max(Ct.width,Ct.height)),mt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let vt=Math.floor(mt*Ct.width),Kt=Math.floor(mt*Ct.height);h===void 0&&(h=x(vt,Kt));let Dt=z?x(vt,Kt):h;return Dt.width=vt,Dt.height=Kt,Dt.getContext("2d").drawImage(X,0,0,vt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+vt+"x"+Kt+")."),Dt}else return"data"in X&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),X;return X}function p(X){return X.generateMipmaps}function g(X){n.generateMipmap(X)}function A(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(X,z,lt,mt,Ct=!1){if(X!==null){if(n[X]!==void 0)return n[X];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let vt=z;if(z===n.RED&&(lt===n.FLOAT&&(vt=n.R32F),lt===n.HALF_FLOAT&&(vt=n.R16F),lt===n.UNSIGNED_BYTE&&(vt=n.R8)),z===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(vt=n.R8UI),lt===n.UNSIGNED_SHORT&&(vt=n.R16UI),lt===n.UNSIGNED_INT&&(vt=n.R32UI),lt===n.BYTE&&(vt=n.R8I),lt===n.SHORT&&(vt=n.R16I),lt===n.INT&&(vt=n.R32I)),z===n.RG&&(lt===n.FLOAT&&(vt=n.RG32F),lt===n.HALF_FLOAT&&(vt=n.RG16F),lt===n.UNSIGNED_BYTE&&(vt=n.RG8)),z===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(vt=n.RG8UI),lt===n.UNSIGNED_SHORT&&(vt=n.RG16UI),lt===n.UNSIGNED_INT&&(vt=n.RG32UI),lt===n.BYTE&&(vt=n.RG8I),lt===n.SHORT&&(vt=n.RG16I),lt===n.INT&&(vt=n.RG32I)),z===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(vt=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(vt=n.RGB16UI),lt===n.UNSIGNED_INT&&(vt=n.RGB32UI),lt===n.BYTE&&(vt=n.RGB8I),lt===n.SHORT&&(vt=n.RGB16I),lt===n.INT&&(vt=n.RGB32I)),z===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(vt=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(vt=n.RGBA16UI),lt===n.UNSIGNED_INT&&(vt=n.RGBA32UI),lt===n.BYTE&&(vt=n.RGBA8I),lt===n.SHORT&&(vt=n.RGBA16I),lt===n.INT&&(vt=n.RGBA32I)),z===n.RGB&&lt===n.UNSIGNED_INT_5_9_9_9_REV&&(vt=n.RGB9_E5),z===n.RGBA){let Kt=Ct?Ya:Fe.getTransfer(mt);lt===n.FLOAT&&(vt=n.RGBA32F),lt===n.HALF_FLOAT&&(vt=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(vt=Kt===Xe?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT_4_4_4_4&&(vt=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(vt=n.RGB5_A1)}return(vt===n.R16F||vt===n.R32F||vt===n.RG16F||vt===n.RG32F||vt===n.RGBA16F||vt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function v(X,z){let lt;return X?z===null||z===sr||z===Xo?lt=n.DEPTH24_STENCIL8:z===Ki?lt=n.DEPTH32F_STENCIL8:z===Ho&&(lt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===sr||z===Xo?lt=n.DEPTH_COMPONENT24:z===Ki?lt=n.DEPTH_COMPONENT32F:z===Ho&&(lt=n.DEPTH_COMPONENT16),lt}function D(X,z){return p(X)===!0||X.isFramebufferTexture&&X.minFilter!==ui&&X.minFilter!==fi?Math.log2(Math.max(z.width,z.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?z.mipmaps.length:1}function P(X){let z=X.target;z.removeEventListener("dispose",P),C(z),z.isVideoTexture&&u.delete(z)}function R(X){let z=X.target;z.removeEventListener("dispose",R),w(z)}function C(X){let z=i.get(X);if(z.__webglInit===void 0)return;let lt=X.source,mt=m.get(lt);if(mt){let Ct=mt[z.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&S(X),Object.keys(mt).length===0&&m.delete(lt)}i.remove(X)}function S(X){let z=i.get(X);n.deleteTexture(z.__webglTexture);let lt=X.source,mt=m.get(lt);delete mt[z.__cacheKey],o.memory.textures--}function w(X){let z=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(z.__webglFramebuffer[mt]))for(let Ct=0;Ct<z.__webglFramebuffer[mt].length;Ct++)n.deleteFramebuffer(z.__webglFramebuffer[mt][Ct]);else n.deleteFramebuffer(z.__webglFramebuffer[mt]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[mt])}else{if(Array.isArray(z.__webglFramebuffer))for(let mt=0;mt<z.__webglFramebuffer.length;mt++)n.deleteFramebuffer(z.__webglFramebuffer[mt]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let mt=0;mt<z.__webglColorRenderbuffer.length;mt++)z.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[mt]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let lt=X.textures;for(let mt=0,Ct=lt.length;mt<Ct;mt++){let vt=i.get(lt[mt]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(lt[mt])}i.remove(X)}let N=0;function G(){N=0}function B(){let X=N;return X>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+X+" texture units while this GPU supports only "+s.maxTextures),N+=1,X}function q(X){let z=[];return z.push(X.wrapS),z.push(X.wrapT),z.push(X.wrapR||0),z.push(X.magFilter),z.push(X.minFilter),z.push(X.anisotropy),z.push(X.internalFormat),z.push(X.format),z.push(X.type),z.push(X.generateMipmaps),z.push(X.premultiplyAlpha),z.push(X.flipY),z.push(X.unpackAlignment),z.push(X.colorSpace),z.join()}function H(X,z){let lt=i.get(X);if(X.isVideoTexture&&re(X),X.isRenderTargetTexture===!1&&X.version>0&&lt.__version!==X.version){let mt=X.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(lt,X,z);return}}e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+z)}function Y(X,z){let lt=i.get(X);if(X.version>0&&lt.__version!==X.version){Nt(lt,X,z);return}e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+z)}function et(X,z){let lt=i.get(X);if(X.version>0&&lt.__version!==X.version){Nt(lt,X,z);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+z)}function Z(X,z){let lt=i.get(X);if(X.version>0&&lt.__version!==X.version){ht(lt,X,z);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+z)}let rt={[Wn]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,[ql]:n.MIRRORED_REPEAT},ct={[ui]:n.NEAREST,[O0]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[zh]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},wt={[V0]:n.NEVER,[Z0]:n.ALWAYS,[H0]:n.LESS,[md]:n.LEQUAL,[W0]:n.EQUAL,[Y0]:n.GEQUAL,[X0]:n.GREATER,[q0]:n.NOTEQUAL};function Et(X,z){if(z.type===Ki&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===fi||z.magFilter===zh||z.magFilter===bc||z.magFilter===as||z.minFilter===fi||z.minFilter===zh||z.minFilter===bc||z.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,rt[z.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,rt[z.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,rt[z.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,ct[z.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,ct[z.minFilter]),z.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,wt[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===ui||z.minFilter!==bc&&z.minFilter!==as||z.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(X,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function zt(X,z){let lt=!1;X.__webglInit===void 0&&(X.__webglInit=!0,z.addEventListener("dispose",P));let mt=z.source,Ct=m.get(mt);Ct===void 0&&(Ct={},m.set(mt,Ct));let vt=q(z);if(vt!==X.__cacheKey){Ct[vt]===void 0&&(Ct[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),Ct[vt].usedTimes++;let Kt=Ct[X.__cacheKey];Kt!==void 0&&(Ct[X.__cacheKey].usedTimes--,Kt.usedTimes===0&&S(z)),X.__cacheKey=vt,X.__webglTexture=Ct[vt].texture}return lt}function ut(X,z,lt){return Math.floor(Math.floor(X/lt)/z)}function yt(X,z,lt,mt){let vt=X.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,z.width,z.height,lt,mt,z.data);else{vt.sort((Tt,jt)=>Tt.start-jt.start);let Kt=0;for(let Tt=1;Tt<vt.length;Tt++){let jt=vt[Kt],xe=vt[Tt],ue=jt.start+jt.count,Wt=ut(xe.start,z.width,4),me=ut(jt.start,z.width,4);xe.start<=ue+1&&Wt===me&&ut(xe.start+xe.count-1,z.width,4)===Wt?jt.count=Math.max(jt.count,xe.start+xe.count-jt.start):(++Kt,vt[Kt]=xe)}vt.length=Kt+1;let Dt=n.getParameter(n.UNPACK_ROW_LENGTH),Bt=n.getParameter(n.UNPACK_SKIP_PIXELS),ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,z.width);for(let Tt=0,jt=vt.length;Tt<jt;Tt++){let xe=vt[Tt],ue=Math.floor(xe.start/4),Wt=Math.ceil(xe.count/4),me=ue%z.width,Q=Math.floor(ue/z.width),kt=Wt,Pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,me,Q,kt,Pt,lt,mt,z.data)}X.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Nt(X,z,lt){let mt=n.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),z.isData3DTexture&&(mt=n.TEXTURE_3D);let Ct=zt(X,z),vt=z.source;e.bindTexture(mt,X.__webglTexture,n.TEXTURE0+lt);let Kt=i.get(vt);if(vt.version!==Kt.__version||Ct===!0){e.activeTexture(n.TEXTURE0+lt);let Dt=Fe.getPrimaries(Fe.workingColorSpace),Bt=z.colorSpace===Ts?null:Fe.getPrimaries(z.colorSpace),ce=z.colorSpace===Ts||Dt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Tt=_(z.image,!1,s.maxTextureSize);Tt=ge(z,Tt);let jt=r.convert(z.format,z.colorSpace),xe=r.convert(z.type),ue=M(z.internalFormat,jt,xe,z.colorSpace,z.isVideoTexture);Et(mt,z);let Wt,me=z.mipmaps,Q=z.isVideoTexture!==!0,kt=Kt.__version===void 0||Ct===!0,Pt=vt.dataReady,ee=D(z,Tt);if(z.isDepthTexture)ue=v(z.format===qo,z.type),kt&&(Q?e.texStorage2D(n.TEXTURE_2D,1,ue,Tt.width,Tt.height):e.texImage2D(n.TEXTURE_2D,0,ue,Tt.width,Tt.height,0,jt,xe,null));else if(z.isDataTexture)if(me.length>0){Q&&kt&&e.texStorage2D(n.TEXTURE_2D,ee,ue,me[0].width,me[0].height);for(let It=0,bt=me.length;It<bt;It++)Wt=me[It],Q?Pt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,Wt.width,Wt.height,jt,xe,Wt.data):e.texImage2D(n.TEXTURE_2D,It,ue,Wt.width,Wt.height,0,jt,xe,Wt.data);z.generateMipmaps=!1}else Q?(kt&&e.texStorage2D(n.TEXTURE_2D,ee,ue,Tt.width,Tt.height),Pt&&yt(z,Tt,jt,xe)):e.texImage2D(n.TEXTURE_2D,0,ue,Tt.width,Tt.height,0,jt,xe,Tt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Q&&kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,ue,me[0].width,me[0].height,Tt.depth);for(let It=0,bt=me.length;It<bt;It++)if(Wt=me[It],z.format!==Ui)if(jt!==null)if(Q){if(Pt)if(z.layerUpdates.size>0){let ne=wd(Wt.width,Wt.height,z.format,z.type);for(let Ht of z.layerUpdates){let tt=Wt.data.subarray(Ht*ne/Wt.data.BYTES_PER_ELEMENT,(Ht+1)*ne/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,Ht,Wt.width,Wt.height,1,jt,tt)}z.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,Wt.width,Wt.height,Tt.depth,jt,Wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,It,ue,Wt.width,Wt.height,Tt.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,Wt.width,Wt.height,Tt.depth,jt,xe,Wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,It,ue,Wt.width,Wt.height,Tt.depth,0,jt,xe,Wt.data)}else{Q&&kt&&e.texStorage2D(n.TEXTURE_2D,ee,ue,me[0].width,me[0].height);for(let It=0,bt=me.length;It<bt;It++)Wt=me[It],z.format!==Ui?jt!==null?Q?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,It,0,0,Wt.width,Wt.height,jt,Wt.data):e.compressedTexImage2D(n.TEXTURE_2D,It,ue,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Pt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,Wt.width,Wt.height,jt,xe,Wt.data):e.texImage2D(n.TEXTURE_2D,It,ue,Wt.width,Wt.height,0,jt,xe,Wt.data)}else if(z.isDataArrayTexture)if(Q){if(kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,ue,Tt.width,Tt.height,Tt.depth),Pt)if(z.layerUpdates.size>0){let It=wd(Tt.width,Tt.height,z.format,z.type);for(let bt of z.layerUpdates){let ne=Tt.data.subarray(bt*It/Tt.data.BYTES_PER_ELEMENT,(bt+1)*It/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,Tt.width,Tt.height,1,jt,xe,ne)}z.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,jt,xe,Tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,Tt.width,Tt.height,Tt.depth,0,jt,xe,Tt.data);else if(z.isData3DTexture)Q?(kt&&e.texStorage3D(n.TEXTURE_3D,ee,ue,Tt.width,Tt.height,Tt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,jt,xe,Tt.data)):e.texImage3D(n.TEXTURE_3D,0,ue,Tt.width,Tt.height,Tt.depth,0,jt,xe,Tt.data);else if(z.isFramebufferTexture){if(kt)if(Q)e.texStorage2D(n.TEXTURE_2D,ee,ue,Tt.width,Tt.height);else{let It=Tt.width,bt=Tt.height;for(let ne=0;ne<ee;ne++)e.texImage2D(n.TEXTURE_2D,ne,ue,It,bt,0,jt,xe,null),It>>=1,bt>>=1}}else if(me.length>0){if(Q&&kt){let It=He(me[0]);e.texStorage2D(n.TEXTURE_2D,ee,ue,It.width,It.height)}for(let It=0,bt=me.length;It<bt;It++)Wt=me[It],Q?Pt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,jt,xe,Wt):e.texImage2D(n.TEXTURE_2D,It,ue,jt,xe,Wt);z.generateMipmaps=!1}else if(Q){if(kt){let It=He(Tt);e.texStorage2D(n.TEXTURE_2D,ee,ue,It.width,It.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,jt,xe,Tt)}else e.texImage2D(n.TEXTURE_2D,0,ue,jt,xe,Tt);p(z)&&g(mt),Kt.__version=vt.version,z.onUpdate&&z.onUpdate(z)}X.__version=z.version}function ht(X,z,lt){if(z.image.length!==6)return;let mt=zt(X,z),Ct=z.source;e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+lt);let vt=i.get(Ct);if(Ct.version!==vt.__version||mt===!0){e.activeTexture(n.TEXTURE0+lt);let Kt=Fe.getPrimaries(Fe.workingColorSpace),Dt=z.colorSpace===Ts?null:Fe.getPrimaries(z.colorSpace),Bt=z.colorSpace===Ts||Kt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ce=z.isCompressedTexture||z.image[0].isCompressedTexture,Tt=z.image[0]&&z.image[0].isDataTexture,jt=[];for(let bt=0;bt<6;bt++)!ce&&!Tt?jt[bt]=_(z.image[bt],!0,s.maxCubemapSize):jt[bt]=Tt?z.image[bt].image:z.image[bt],jt[bt]=ge(z,jt[bt]);let xe=jt[0],ue=r.convert(z.format,z.colorSpace),Wt=r.convert(z.type),me=M(z.internalFormat,ue,Wt,z.colorSpace),Q=z.isVideoTexture!==!0,kt=vt.__version===void 0||mt===!0,Pt=Ct.dataReady,ee=D(z,xe);Et(n.TEXTURE_CUBE_MAP,z);let It;if(ce){Q&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,me,xe.width,xe.height);for(let bt=0;bt<6;bt++){It=jt[bt].mipmaps;for(let ne=0;ne<It.length;ne++){let Ht=It[ne];z.format!==Ui?ue!==null?Q?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,Ht.width,Ht.height,ue,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,me,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,0,0,Ht.width,Ht.height,ue,Wt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne,me,Ht.width,Ht.height,0,ue,Wt,Ht.data)}}}else{if(It=z.mipmaps,Q&&kt){It.length>0&&ee++;let bt=He(jt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,me,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,jt[bt].width,jt[bt].height,ue,Wt,jt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,me,jt[bt].width,jt[bt].height,0,ue,Wt,jt[bt].data);for(let ne=0;ne<It.length;ne++){let tt=It[ne].image[bt].image;Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,tt.width,tt.height,ue,Wt,tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,me,tt.width,tt.height,0,ue,Wt,tt.data)}}else{Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ue,Wt,jt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,me,ue,Wt,jt[bt]);for(let ne=0;ne<It.length;ne++){let Ht=It[ne];Q?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,0,0,ue,Wt,Ht.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ne+1,me,ue,Wt,Ht.image[bt])}}}p(z)&&g(n.TEXTURE_CUBE_MAP),vt.__version=Ct.version,z.onUpdate&&z.onUpdate(z)}X.__version=z.version}function Gt(X,z,lt,mt,Ct,vt){let Kt=r.convert(lt.format,lt.colorSpace),Dt=r.convert(lt.type),Bt=M(lt.internalFormat,Kt,Dt,lt.colorSpace),ce=i.get(z),Tt=i.get(lt);if(Tt.__renderTarget=z,!ce.__hasExternalTextures){let jt=Math.max(1,z.width>>vt),xe=Math.max(1,z.height>>vt);Ct===n.TEXTURE_3D||Ct===n.TEXTURE_2D_ARRAY?e.texImage3D(Ct,vt,Bt,jt,xe,z.depth,0,Kt,Dt,null):e.texImage2D(Ct,vt,Bt,jt,xe,0,Kt,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,X),de(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Ct,Tt.__webglTexture,0,te(z)):(Ct===n.TEXTURE_2D||Ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,Ct,Tt.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(X,z,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,X),z.depthBuffer){let mt=z.depthTexture,Ct=mt&&mt.isDepthTexture?mt.type:null,vt=v(z.stencilBuffer,Ct),Kt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=te(z);de(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,vt,z.width,z.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,vt,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,vt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Kt,n.RENDERBUFFER,X)}else{let mt=z.textures;for(let Ct=0;Ct<mt.length;Ct++){let vt=mt[Ct],Kt=r.convert(vt.format,vt.colorSpace),Dt=r.convert(vt.type),Bt=M(vt.internalFormat,Kt,Dt,vt.colorSpace),ce=te(z);lt&&de(z)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Bt,z.width,z.height):de(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Bt,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,z.width,z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(X,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,X),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let mt=i.get(z.depthTexture);mt.__renderTarget=z,(!mt.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),H(z.depthTexture,0);let Ct=mt.__webglTexture,vt=te(z);if(z.depthTexture.format===zo)de(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ct,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ct,0);else if(z.depthTexture.format===qo)de(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ct,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function le(X){let z=i.get(X),lt=X.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==X.depthTexture){let mt=X.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),mt){let Ct=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,mt.removeEventListener("dispose",Ct)};mt.addEventListener("dispose",Ct),z.__depthDisposeCallback=Ct}z.__boundDepthTexture=mt}if(X.depthTexture&&!z.__autoAllocateDepthBuffer){if(lt)throw new Error("target.depthTexture not supported in Cube render targets");let mt=X.texture.mipmaps;mt&&mt.length>0?$t(z.__webglFramebuffer[0],X):$t(z.__webglFramebuffer,X)}else if(lt){z.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[mt]),z.__webglDepthbuffer[mt]===void 0)z.__webglDepthbuffer[mt]=n.createRenderbuffer(),Yt(z.__webglDepthbuffer[mt],X,!1);else{let Ct=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=z.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,vt)}}else{let mt=X.texture.mipmaps;if(mt&&mt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=n.createRenderbuffer(),Yt(z.__webglDepthbuffer,X,!1);else{let Ct=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(X,z,lt){let mt=i.get(X);z!==void 0&&Gt(mt.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&le(X)}function be(X){let z=X.texture,lt=i.get(X),mt=i.get(z);X.addEventListener("dispose",R);let Ct=X.textures,vt=X.isWebGLCubeRenderTarget===!0,Kt=Ct.length>1;if(Kt||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=z.version,o.memory.textures++),vt){lt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(z.mipmaps&&z.mipmaps.length>0){lt.__webglFramebuffer[Dt]=[];for(let Bt=0;Bt<z.mipmaps.length;Bt++)lt.__webglFramebuffer[Dt][Bt]=n.createFramebuffer()}else lt.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){lt.__webglFramebuffer=[];for(let Dt=0;Dt<z.mipmaps.length;Dt++)lt.__webglFramebuffer[Dt]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(Kt)for(let Dt=0,Bt=Ct.length;Dt<Bt;Dt++){let ce=i.get(Ct[Dt]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(X.samples>0&&de(X)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Ct.length;Dt++){let Bt=Ct[Dt];lt.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[Dt]);let ce=r.convert(Bt.format,Bt.colorSpace),Tt=r.convert(Bt.type),jt=M(Bt.internalFormat,ce,Tt,Bt.colorSpace,X.isXRRenderTarget===!0),xe=te(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,jt,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(lt.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Et(n.TEXTURE_CUBE_MAP,z);for(let Dt=0;Dt<6;Dt++)if(z.mipmaps&&z.mipmaps.length>0)for(let Bt=0;Bt<z.mipmaps.length;Bt++)Gt(lt.__webglFramebuffer[Dt][Bt],X,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Bt);else Gt(lt.__webglFramebuffer[Dt],X,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(z)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let Dt=0,Bt=Ct.length;Dt<Bt;Dt++){let ce=Ct[Dt],Tt=i.get(ce);e.bindTexture(n.TEXTURE_2D,Tt.__webglTexture),Et(n.TEXTURE_2D,ce),Gt(lt.__webglFramebuffer,X,ce,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,0),p(ce)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Dt=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,mt.__webglTexture),Et(Dt,z),z.mipmaps&&z.mipmaps.length>0)for(let Bt=0;Bt<z.mipmaps.length;Bt++)Gt(lt.__webglFramebuffer[Bt],X,z,n.COLOR_ATTACHMENT0,Dt,Bt);else Gt(lt.__webglFramebuffer,X,z,n.COLOR_ATTACHMENT0,Dt,0);p(z)&&g(Dt),e.unbindTexture()}X.depthBuffer&&le(X)}function $(X){let z=X.textures;for(let lt=0,mt=z.length;lt<mt;lt++){let Ct=z[lt];if(p(Ct)){let vt=A(X),Kt=i.get(Ct).__webglTexture;e.bindTexture(vt,Kt),g(vt),e.unbindTexture()}}}let $e=[],ve=[];function Zt(X){if(X.samples>0){if(de(X)===!1){let z=X.textures,lt=X.width,mt=X.height,Ct=n.COLOR_BUFFER_BIT,vt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Kt=i.get(X),Dt=z.length>1;if(Dt)for(let ce=0;ce<z.length;ce++)e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);let Bt=X.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ce=0;ce<z.length;ce++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(Ct|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(Ct|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Kt.__webglColorRenderbuffer[ce]);let Tt=i.get(z[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,lt,mt,0,0,lt,mt,Ct,n.NEAREST),c===!0&&($e.length=0,ve.length=0,$e.push(n.COLOR_ATTACHMENT0+ce),X.depthBuffer&&X.resolveDepthBuffer===!1&&($e.push(vt),ve.push(vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let ce=0;ce<z.length;ce++){e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Kt.__webglColorRenderbuffer[ce]);let Tt=i.get(z[ce]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.resolveDepthBuffer===!1&&c){let z=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[z])}}}function te(X){return Math.min(s.maxSamples,X.samples)}function de(X){let z=i.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function re(X){let z=o.render.frame;u.get(X)!==z&&(u.set(X,z),X.update())}function ge(X,z){let lt=X.colorSpace,mt=X.format,Ct=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||lt!==Pr&&lt!==Ts&&(Fe.getTransfer(lt)===Xe?(mt!==Ui||Ct!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",lt)),z}function He(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(l.width=X.naturalWidth||X.width,l.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(l.width=X.displayWidth,l.height=X.displayHeight):(l.width=X.width,l.height=X.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=et,this.setTextureCube=Z,this.rebindTextures=we,this.setupRenderTarget=be,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=de}function Mb(n,t){function e(i,s=Ts){let r,o=Fe.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===Dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.BYTE;if(i===cd)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===Lh)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===ud)return n.RGB;if(i===Ui)return n.RGBA;if(i===zo)return n.DEPTH_COMPONENT;if(i===qo)return n.DEPTH_STENCIL;if(i===Nh)return n.RED;if(i===Fh)return n.RED_INTEGER;if(i===fd)return n.RG;if(i===Oh)return n.RG_INTEGER;if(i===Bh)return n.RGBA_INTEGER;if(i===Sc||i===wc||i===Ec||i===Tc)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Gh||i===Vh||i===Hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Xh||i===qh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wh||i===Xh)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qh)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===iu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===su)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ru)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ou)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===au||i===cu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===lu||i===hu||i===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yi({vertexShader:bb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends bs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,m=null,f=null,x=null,_=new Fd,p=e.getContextAttributes(),g=null,A=null,M=[],v=[],D=new Qt,P=null,R=new Dn;R.viewport=new Ge;let C=new Dn;C.viewport=new Ge;let S=[R,C],w=new vh,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let yt=M[ut];return yt===void 0&&(yt=new No,M[ut]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ut){let yt=M[ut];return yt===void 0&&(yt=new No,M[ut]=yt),yt.getGripSpace()},this.getHand=function(ut){let yt=M[ut];return yt===void 0&&(yt=new No,M[ut]=yt),yt.getHandSpace()};function B(ut){let yt=v.indexOf(ut.inputSource);if(yt===-1)return;let Nt=M[yt];Nt!==void 0&&(Nt.update(ut.inputSource,ut.frame,l||o),Nt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function q(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",H);for(let ut=0;ut<M.length;ut++){let yt=v[ut];yt!==null&&(v[ut]=null,M[ut].disconnect(yt))}N=null,G=null,_.reset(),t.setRenderTarget(g),f=null,m=null,h=null,s=null,A=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ut){l=ut},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",q),s.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,ht=null,Gt=null;p.depth&&(Gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=p.stencil?qo:zo,ht=p.stencil?Xo:sr);let Yt={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};h=new XRWebGLBinding(s,e),m=h.createProjectionLayer(Yt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),A=new is(m.textureWidth,m.textureHeight,{format:Ui,type:$i,depthTexture:new sc(m.textureWidth,m.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Nt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new is(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(ut){for(let yt=0;yt<ut.removed.length;yt++){let Nt=ut.removed[yt],ht=v.indexOf(Nt);ht>=0&&(v[ht]=null,M[ht].disconnect(Nt))}for(let yt=0;yt<ut.added.length;yt++){let Nt=ut.added[yt],ht=v.indexOf(Nt);if(ht===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=v.length){v.push(Nt),ht=Yt;break}else if(v[Yt]===null){v[Yt]=Nt,ht=Yt;break}if(ht===-1)break}let Gt=M[ht];Gt&&Gt.connect(Nt)}}let Y=new j,et=new j;function Z(ut,yt,Nt){Y.setFromMatrixPosition(yt.matrixWorld),et.setFromMatrixPosition(Nt.matrixWorld);let ht=Y.distanceTo(et),Gt=yt.projectionMatrix.elements,Yt=Nt.projectionMatrix.elements,$t=Gt[14]/(Gt[10]-1),le=Gt[14]/(Gt[10]+1),we=(Gt[9]+1)/Gt[5],be=(Gt[9]-1)/Gt[5],$=(Gt[8]-1)/Gt[0],$e=(Yt[8]+1)/Yt[0],ve=$t*$,Zt=$t*$e,te=ht/(-$+$e),de=te*-$;if(yt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(de),ut.translateZ(te),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Gt[10]===-1)ut.projectionMatrix.copy(yt.projectionMatrix),ut.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let re=$t+te,ge=le+te,He=ve-de,X=Zt+(ht-de),z=we*le/ge*re,lt=be*le/ge*re;ut.projectionMatrix.makePerspective(He,X,z,lt,re,ge),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function rt(ut,yt){yt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(yt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let yt=ut.near,Nt=ut.far;_.texture!==null&&(_.depthNear>0&&(yt=_.depthNear),_.depthFar>0&&(Nt=_.depthFar)),w.near=C.near=R.near=yt,w.far=C.far=R.far=Nt,(N!==w.near||G!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,G=w.far),R.layers.mask=ut.layers.mask|2,C.layers.mask=ut.layers.mask|4,w.layers.mask=R.layers.mask|C.layers.mask;let ht=ut.parent,Gt=w.cameras;rt(w,ht);for(let Yt=0;Yt<Gt.length;Yt++)rt(Gt[Yt],ht);Gt.length===2?Z(w,R,C):w.projectionMatrix.copy(R.projectionMatrix),ct(ut,w,ht)};function ct(ut,yt,Nt){Nt===null?ut.matrix.copy(yt.matrixWorld):(ut.matrix.copy(Nt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(yt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(yt.projectionMatrix),ut.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Lo*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(ut){c=ut,m!==null&&(m.fixedFoveation=ut),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ut)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let wt=null;function Et(ut,yt){if(u=yt.getViewerPose(l||o),x=yt,u!==null){let Nt=u.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let ht=!1;Nt.length!==w.cameras.length&&(w.cameras.length=0,ht=!0);for(let $t=0;$t<Nt.length;$t++){let le=Nt[$t],we=null;if(f!==null)we=f.getViewport(le);else{let $=h.getViewSubImage(m,le);we=$.viewport,$t===0&&(t.setRenderTargetTextures(A,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(A))}let be=S[$t];be===void 0&&(be=new Dn,be.layers.enable($t),be.viewport=new Ge,S[$t]=be),be.matrix.fromArray(le.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(le.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(we.x,we.y,we.width,we.height),$t===0&&(w.matrix.copy(be.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ht===!0&&w.cameras.push(be)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let $t=h.getDepthInformation(Nt[0]);$t&&$t.isValid&&$t.texture&&_.init(t,$t,s.renderState)}}for(let Nt=0;Nt<M.length;Nt++){let ht=v[Nt],Gt=M[Nt];ht!==null&&Gt!==void 0&&Gt.update(ht,yt,l||o)}wt&&wt(ut,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),x=null}let zt=new R1;zt.setAnimationLoop(Et),this.setAnimationLoop=function(ut){wt=ut},this.dispose=function(){}}},Vr=new qi,wb=new Je;function Eb(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,vd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,A,M,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g)):g.isMeshStandardMaterial?(r(p,g),m(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,A,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===jn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===jn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let A=t.get(g),M=A.envMap,v=A.envMapRotation;M&&(p.envMap.value=M,Vr.copy(v),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),p.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(Vr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,A,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*A,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function m(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,A){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let A=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let v=M.program;i.uniformBlockBinding(A,v)}function l(A,M){let v=s[A.id];v===void 0&&(x(A),v=u(A),s[A.id]=v,A.addEventListener("dispose",p));let D=M.program;i.updateUBOMapping(A,D);let P=t.render.frame;r[A.id]!==P&&(m(A),r[A.id]=P)}function u(A){let M=h();A.__bindingPointIndex=M;let v=n.createBuffer(),D=A.__size,P=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let M=s[A.id],v=A.uniforms,D=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let P=0,R=v.length;P<R;P++){let C=Array.isArray(v[P])?v[P]:[v[P]];for(let S=0,w=C.length;S<w;S++){let N=C[S];if(f(N,P,S,D)===!0){let G=N.__offset,B=Array.isArray(N.value)?N.value:[N.value],q=0;for(let H=0;H<B.length;H++){let Y=B[H],et=_(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,G+q,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,M,v,D){let P=A.value,R=M+"_"+v;if(D[R]===void 0)return typeof P=="number"||typeof P=="boolean"?D[R]=P:D[R]=P.clone(),!0;{let C=D[R];if(typeof P=="number"||typeof P=="boolean"){if(C!==P)return D[R]=P,!0}else if(C.equals(P)===!1)return C.copy(P),!0}return!1}function x(A){let M=A.uniforms,v=0,D=16;for(let R=0,C=M.length;R<C;R++){let S=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,N=S.length;w<N;w++){let G=S[w],B=Array.isArray(G.value)?G.value:[G.value];for(let q=0,H=B.length;q<H;q++){let Y=B[q],et=_(Y),Z=v%D,rt=Z%et.boundary,ct=Z+rt;v+=rt,ct!==0&&D-ct<et.storage&&(v+=D-ct),G.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=et.storage}}}let P=v%D;return P>0&&(v+=D-P),A.__size=v,A.__cache={},this}function _(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function p(A){let M=A.target;M.removeEventListener("dispose",p);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var gu=class{constructor(t={}){let{canvas:e=J0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),_=new Int32Array(4),p=null,g=null,A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,D=!1;this._outputColorSpace=Ie;let P=0,R=0,C=null,S=-1,w=null,N=new Ge,G=new Ge,B=null,q=new Rt(0),H=0,Y=e.width,et=e.height,Z=1,rt=null,ct=null,wt=new Ge(0,0,Y,et),Et=new Ge(0,0,Y,et),zt=!1,ut=new Fo,yt=!1,Nt=!1,ht=new Je,Gt=new Je,Yt=new j,$t=new Ge,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function be(){return C===null?Z:1}let $=i;function $e(U,it){return e.getContext(U,it)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mh}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",bt,!1),$===null){let it="webgl2";if($=$e(it,U),$===null)throw $e(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let ve,Zt,te,de,re,ge,He,X,z,lt,mt,Ct,vt,Kt,Dt,Bt,ce,Tt,jt,xe,ue,Wt,me,Q;function kt(){ve=new Wv($),ve.init(),Wt=new Mb($,ve),Zt=new Fv($,ve,t,Wt),te=new yb($,ve),Zt.reverseDepthBuffer&&m&&te.buffers.depth.setReversed(!0),de=new Yv($),re=new ob,ge=new vb($,ve,te,re,Zt,Wt,de),He=new Bv(v),X=new Hv(v),z=new Q2($),me=new Uv($,z),lt=new Xv($,z,de,me),mt=new Jv($,lt,z,de),jt=new Zv($,Zt,ge),Bt=new Ov(re),Ct=new rb(v,He,X,ve,Zt,me,Bt),vt=new Eb(v,re),Kt=new cb,Dt=new pb(ve),Tt=new Dv(v,He,X,te,mt,f,c),ce=new xb(v,mt,Zt),Q=new Tb($,de,Zt,te),xe=new Nv($,ve,de),ue=new qv($,ve,de),de.programs=Ct.programs,v.capabilities=Zt,v.extensions=ve,v.properties=re,v.renderLists=Kt,v.shadowMap=ce,v.state=te,v.info=de}kt();let Pt=new Od(v,$);this.xr=Pt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let U=ve.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ve.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(U){U!==void 0&&(Z=U,this.setSize(Y,et,!1))},this.getSize=function(U){return U.set(Y,et)},this.setSize=function(U,it,ft=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=U,et=it,e.width=Math.floor(U*Z),e.height=Math.floor(it*Z),ft===!0&&(e.style.width=U+"px",e.style.height=it+"px"),this.setViewport(0,0,U,it)},this.getDrawingBufferSize=function(U){return U.set(Y*Z,et*Z).floor()},this.setDrawingBufferSize=function(U,it,ft){Y=U,et=it,Z=ft,e.width=Math.floor(U*ft),e.height=Math.floor(it*ft),this.setViewport(0,0,U,it)},this.getCurrentViewport=function(U){return U.copy(N)},this.getViewport=function(U){return U.copy(wt)},this.setViewport=function(U,it,ft,b){U.isVector4?wt.set(U.x,U.y,U.z,U.w):wt.set(U,it,ft,b),te.viewport(N.copy(wt).multiplyScalar(Z).round())},this.getScissor=function(U){return U.copy(Et)},this.setScissor=function(U,it,ft,b){U.isVector4?Et.set(U.x,U.y,U.z,U.w):Et.set(U,it,ft,b),te.scissor(G.copy(Et).multiplyScalar(Z).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(U){te.setScissorTest(zt=U)},this.setOpaqueSort=function(U){rt=U},this.setTransparentSort=function(U){ct=U},this.getClearColor=function(U){return U.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(U=!0,it=!0,ft=!0){let b=0;if(U){let E=!1;if(C!==null){let L=C.texture.format;E=L===Bh||L===Oh||L===Fh}if(E){let L=C.texture.type,k=L===$i||L===sr||L===Ho||L===Xo||L===Dh||L===Uh,W=Tt.getClearColor(),J=Tt.getClearAlpha(),st=W.r,nt=W.g,pt=W.b;k?(x[0]=st,x[1]=nt,x[2]=pt,x[3]=J,$.clearBufferuiv($.COLOR,0,x)):(_[0]=st,_[1]=nt,_[2]=pt,_[3]=J,$.clearBufferiv($.COLOR,0,_))}else b|=$.COLOR_BUFFER_BIT}it&&(b|=$.DEPTH_BUFFER_BIT),ft&&(b|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Tt.dispose(),Kt.dispose(),Dt.dispose(),re.dispose(),He.dispose(),X.dispose(),mt.dispose(),me.dispose(),Q.dispose(),Ct.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",ar),Pt.removeEventListener("sessionend",Ei),tn.stop()};function ee(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let U=de.autoReset,it=ce.enabled,ft=ce.autoUpdate,b=ce.needsUpdate,E=ce.type;kt(),de.autoReset=U,ce.enabled=it,ce.autoUpdate=ft,ce.needsUpdate=b,ce.type=E}function bt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ne(U){let it=U.target;it.removeEventListener("dispose",ne),Ht(it)}function Ht(U){tt(U),re.remove(U)}function tt(U){let it=re.get(U).programs;it!==void 0&&(it.forEach(function(ft){Ct.releaseProgram(ft)}),U.isShaderMaterial&&Ct.releaseShaderCache(U))}this.renderBufferDirect=function(U,it,ft,b,E,L){it===null&&(it=le);let k=E.isMesh&&E.matrixWorld.determinant()<0,W=ei(U,it,ft,b,E);te.setMaterial(b,k);let J=ft.index,st=1;if(b.wireframe===!0){if(J=lt.getWireframeAttribute(ft),J===void 0)return;st=2}let nt=ft.drawRange,pt=ft.attributes.position,dt=nt.start*st,gt=(nt.start+nt.count)*st;L!==null&&(dt=Math.max(dt,L.start*st),gt=Math.min(gt,(L.start+L.count)*st)),J!==null?(dt=Math.max(dt,0),gt=Math.min(gt,J.count)):pt!=null&&(dt=Math.max(dt,0),gt=Math.min(gt,pt.count));let xt=gt-dt;if(xt<0||xt===1/0)return;me.setup(E,b,W,ft,J);let Lt,Ut=xe;if(J!==null&&(Lt=z.get(J),Ut=ue,Ut.setIndex(Lt)),E.isMesh)b.wireframe===!0?(te.setLineWidth(b.wireframeLinewidth*be()),Ut.setMode($.LINES)):Ut.setMode($.TRIANGLES);else if(E.isLine){let St=b.linewidth;St===void 0&&(St=1),te.setLineWidth(St*be()),E.isLineSegments?Ut.setMode($.LINES):E.isLineLoop?Ut.setMode($.LINE_LOOP):Ut.setMode($.LINE_STRIP)}else E.isPoints?Ut.setMode($.POINTS):E.isSprite&&Ut.setMode($.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))Ut.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let St=E._multiDrawStarts,Ft=E._multiDrawCounts,Mt=E._multiDrawCount,Ot=J?z.get(J).bytesPerElement:1,Vt=re.get(b).currentProgram.getUniforms();for(let Xt=0;Xt<Mt;Xt++)Vt.setValue($,"_gl_DrawID",Xt),Ut.render(St[Xt]/Ot,Ft[Xt])}else if(E.isInstancedMesh)Ut.renderInstances(dt,xt,E.count);else if(ft.isInstancedBufferGeometry){let St=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Ft=Math.min(ft.instanceCount,St);Ut.renderInstances(dt,xt,Ft)}else Ut.render(dt,xt)};function ye(U,it,ft){U.transparent===!0&&U.side===qe&&U.forceSinglePass===!1?(U.side=jn,U.needsUpdate=!0,Nn(U,it,ft),U.side=Ms,U.needsUpdate=!0,Nn(U,it,ft),U.side=qe):Nn(U,it,ft)}this.compile=function(U,it,ft=null){ft===null&&(ft=U),g=Dt.get(ft),g.init(it),M.push(g),ft.traverseVisible(function(E){E.isLight&&E.layers.test(it.layers)&&(g.pushLight(E),E.castShadow&&g.pushShadow(E))}),U!==ft&&U.traverseVisible(function(E){E.isLight&&E.layers.test(it.layers)&&(g.pushLight(E),E.castShadow&&g.pushShadow(E))}),g.setupLights();let b=new Set;return U.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let L=E.material;if(L)if(Array.isArray(L))for(let k=0;k<L.length;k++){let W=L[k];ye(W,ft,E),b.add(W)}else ye(L,ft,E),b.add(L)}),g=M.pop(),b},this.compileAsync=function(U,it,ft=null){let b=this.compile(U,it,ft);return new Promise(E=>{function L(){if(b.forEach(function(k){re.get(k).currentProgram.isReady()&&b.delete(k)}),b.size===0){E(U);return}setTimeout(L,10)}ve.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let Cn=null;function Ae(U){Cn&&Cn(U)}function ar(){tn.stop()}function Ei(){tn.start()}let tn=new R1;tn.setAnimationLoop(Ae),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(U){Cn=U,Pt.setAnimationLoop(U),U===null?tn.stop():tn.start()},Pt.addEventListener("sessionstart",ar),Pt.addEventListener("sessionend",Ei),this.render=function(U,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(it),it=Pt.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,it,C),g=Dt.get(U,M.length),g.init(it),M.push(g),Gt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),ut.setFromProjectionMatrix(Gt),Nt=this.localClippingEnabled,yt=Bt.init(this.clippingPlanes,Nt),p=Kt.get(U,A.length),p.init(),A.push(p),Pt.enabled===!0&&Pt.isPresenting===!0){let L=v.xr.getDepthSensingMesh();L!==null&&en(L,it,-1/0,v.sortObjects)}en(U,it,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(rt,ct),we=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,we&&Tt.addToRenderList(p,U),this.info.render.frame++,yt===!0&&Bt.beginShadows();let ft=g.state.shadowsArray;ce.render(ft,U,it),yt===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=p.opaque,E=p.transmissive;if(g.setupLights(),it.isArrayCamera){let L=it.cameras;if(E.length>0)for(let k=0,W=L.length;k<W;k++){let J=L[k];Ps(b,E,U,J)}we&&Tt.render(U);for(let k=0,W=L.length;k<W;k++){let J=L[k];cr(p,U,J,J.viewport)}}else E.length>0&&Ps(b,E,U,it),we&&Tt.render(U),cr(p,U,it);C!==null&&R===0&&(ge.updateMultisampleRenderTarget(C),ge.updateRenderTargetMipmap(C)),U.isScene===!0&&U.onAfterRender(v,U,it),me.resetDefaultState(),S=-1,w=null,M.pop(),M.length>0?(g=M[M.length-1],yt===!0&&Bt.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function en(U,it,ft,b){if(U.visible===!1)return;if(U.layers.test(it.layers)){if(U.isGroup)ft=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(it);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ut.intersectsSprite(U)){b&&$t.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Gt);let k=mt.update(U),W=U.material;W.visible&&p.push(U,k,W,ft,$t.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ut.intersectsObject(U))){let k=mt.update(U),W=U.material;if(b&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$t.copy(U.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),$t.copy(k.boundingSphere.center)),$t.applyMatrix4(U.matrixWorld).applyMatrix4(Gt)),Array.isArray(W)){let J=k.groups;for(let st=0,nt=J.length;st<nt;st++){let pt=J[st],dt=W[pt.materialIndex];dt&&dt.visible&&p.push(U,k,dt,ft,$t.z,pt)}}else W.visible&&p.push(U,k,W,ft,$t.z,null)}}let L=U.children;for(let k=0,W=L.length;k<W;k++)en(L[k],it,ft,b)}function cr(U,it,ft,b){let E=U.opaque,L=U.transmissive,k=U.transparent;g.setupLightsView(ft),yt===!0&&Bt.setGlobalState(v.clippingPlanes,ft),b&&te.viewport(N.copy(b)),E.length>0&&Rn(E,it,ft),L.length>0&&Rn(L,it,ft),k.length>0&&Rn(k,it,ft),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Ps(U,it,ft,b){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[b.id]===void 0&&(g.state.transmissionRenderTarget[b.id]=new is(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Wo:$i,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let L=g.state.transmissionRenderTarget[b.id],k=b.viewport||N;L.setSize(k.z*v.transmissionResolutionScale,k.w*v.transmissionResolutionScale);let W=v.getRenderTarget();v.setRenderTarget(L),v.getClearColor(q),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),we&&Tt.render(ft);let J=v.toneMapping;v.toneMapping=Es;let st=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),g.setupLightsView(b),yt===!0&&Bt.setGlobalState(v.clippingPlanes,b),Rn(U,ft,b),ge.updateMultisampleRenderTarget(L),ge.updateRenderTargetMipmap(L),ve.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,dt=it.length;pt<dt;pt++){let gt=it[pt],xt=gt.object,Lt=gt.geometry,Ut=gt.material,St=gt.group;if(Ut.side===qe&&xt.layers.test(b.layers)){let Ft=Ut.side;Ut.side=jn,Ut.needsUpdate=!0,wn(xt,ft,b,Lt,Ut,St),Ut.side=Ft,Ut.needsUpdate=!0,nt=!0}}nt===!0&&(ge.updateMultisampleRenderTarget(L),ge.updateRenderTargetMipmap(L))}v.setRenderTarget(W),v.setClearColor(q,H),st!==void 0&&(b.viewport=st),v.toneMapping=J}function Rn(U,it,ft){let b=it.isScene===!0?it.overrideMaterial:null;for(let E=0,L=U.length;E<L;E++){let k=U[E],W=k.object,J=k.geometry,st=k.group,nt=k.material;nt.allowOverride===!0&&b!==null&&(nt=b),W.layers.test(ft.layers)&&wn(W,it,ft,J,nt,st)}}function wn(U,it,ft,b,E,L){U.onBeforeRender(v,it,ft,b,E,L),U.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),E.onBeforeRender(v,it,ft,b,U,L),E.transparent===!0&&E.side===qe&&E.forceSinglePass===!1?(E.side=jn,E.needsUpdate=!0,v.renderBufferDirect(ft,it,b,E,U,L),E.side=Ms,E.needsUpdate=!0,v.renderBufferDirect(ft,it,b,E,U,L),E.side=qe):v.renderBufferDirect(ft,it,b,E,U,L),U.onAfterRender(v,it,ft,b,E,L)}function Nn(U,it,ft){it.isScene!==!0&&(it=le);let b=re.get(U),E=g.state.lights,L=g.state.shadowsArray,k=E.state.version,W=Ct.getParameters(U,E.state,L,it,ft),J=Ct.getProgramCacheKey(W),st=b.programs;b.environment=U.isMeshStandardMaterial?it.environment:null,b.fog=it.fog,b.envMap=(U.isMeshStandardMaterial?X:He).get(U.envMap||b.environment),b.envMapRotation=b.environment!==null&&U.envMap===null?it.environmentRotation:U.envMapRotation,st===void 0&&(U.addEventListener("dispose",ne),st=new Map,b.programs=st);let nt=st.get(J);if(nt!==void 0){if(b.currentProgram===nt&&b.lightsStateVersion===k)return ti(U,W),nt}else W.uniforms=Ct.getUniforms(U),U.onBeforeCompile(W,v),nt=Ct.acquireProgram(W,J),st.set(J,nt),b.uniforms=W.uniforms;let pt=b.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(pt.clippingPlanes=Bt.uniform),ti(U,W),b.needsLights=lr(U),b.lightsStateVersion=k,b.needsLights&&(pt.ambientLightColor.value=E.state.ambient,pt.lightProbe.value=E.state.probe,pt.directionalLights.value=E.state.directional,pt.directionalLightShadows.value=E.state.directionalShadow,pt.spotLights.value=E.state.spot,pt.spotLightShadows.value=E.state.spotShadow,pt.rectAreaLights.value=E.state.rectArea,pt.ltc_1.value=E.state.rectAreaLTC1,pt.ltc_2.value=E.state.rectAreaLTC2,pt.pointLights.value=E.state.point,pt.pointLightShadows.value=E.state.pointShadow,pt.hemisphereLights.value=E.state.hemi,pt.directionalShadowMap.value=E.state.directionalShadowMap,pt.directionalShadowMatrix.value=E.state.directionalShadowMatrix,pt.spotShadowMap.value=E.state.spotShadowMap,pt.spotLightMatrix.value=E.state.spotLightMatrix,pt.spotLightMap.value=E.state.spotLightMap,pt.pointShadowMap.value=E.state.pointShadowMap,pt.pointShadowMatrix.value=E.state.pointShadowMatrix),b.currentProgram=nt,b.uniformsList=null,nt}function pi(U){if(U.uniformsList===null){let it=U.currentProgram.getUniforms();U.uniformsList=Jo.seqWithValue(it.seq,U.uniforms)}return U.uniformsList}function ti(U,it){let ft=re.get(U);ft.outputColorSpace=it.outputColorSpace,ft.batching=it.batching,ft.batchingColor=it.batchingColor,ft.instancing=it.instancing,ft.instancingColor=it.instancingColor,ft.instancingMorph=it.instancingMorph,ft.skinning=it.skinning,ft.morphTargets=it.morphTargets,ft.morphNormals=it.morphNormals,ft.morphColors=it.morphColors,ft.morphTargetsCount=it.morphTargetsCount,ft.numClippingPlanes=it.numClippingPlanes,ft.numIntersection=it.numClipIntersection,ft.vertexAlphas=it.vertexAlphas,ft.vertexTangents=it.vertexTangents,ft.toneMapping=it.toneMapping}function ei(U,it,ft,b,E){it.isScene!==!0&&(it=le),ge.resetTextureUnits();let L=it.fog,k=b.isMeshStandardMaterial?it.environment:null,W=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pr,J=(b.isMeshStandardMaterial?X:He).get(b.envMap||k),st=b.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,nt=!!ft.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),pt=!!ft.morphAttributes.position,dt=!!ft.morphAttributes.normal,gt=!!ft.morphAttributes.color,xt=Es;b.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xt=v.toneMapping);let Lt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ut=Lt!==void 0?Lt.length:0,St=re.get(b),Ft=g.state.lights;if(yt===!0&&(Nt===!0||U!==w)){let De=U===w&&b.id===S;Bt.setState(b,U,De)}let Mt=!1;b.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Ft.state.version||St.outputColorSpace!==W||E.isBatchedMesh&&St.batching===!1||!E.isBatchedMesh&&St.batching===!0||E.isBatchedMesh&&St.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&St.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&St.instancing===!1||!E.isInstancedMesh&&St.instancing===!0||E.isSkinnedMesh&&St.skinning===!1||!E.isSkinnedMesh&&St.skinning===!0||E.isInstancedMesh&&St.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&St.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&St.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&St.instancingMorph===!1&&E.morphTexture!==null||St.envMap!==J||b.fog===!0&&St.fog!==L||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Bt.numPlanes||St.numIntersection!==Bt.numIntersection)||St.vertexAlphas!==st||St.vertexTangents!==nt||St.morphTargets!==pt||St.morphNormals!==dt||St.morphColors!==gt||St.toneMapping!==xt||St.morphTargetsCount!==Ut)&&(Mt=!0):(Mt=!0,St.__version=b.version);let Ot=St.currentProgram;Mt===!0&&(Ot=Nn(b,it,E));let Vt=!1,Xt=!1,Le=!1,pe=Ot.getUniforms(),Se=St.uniforms;if(te.useProgram(Ot.program)&&(Vt=!0,Xt=!0,Le=!0),b.id!==S&&(S=b.id,Xt=!0),Vt||w!==U){te.buffers.depth.getReversed()?(ht.copy(U.projectionMatrix),K0(ht),j0(ht),pe.setValue($,"projectionMatrix",ht)):pe.setValue($,"projectionMatrix",U.projectionMatrix),pe.setValue($,"viewMatrix",U.matrixWorldInverse);let Be=pe.map.cameraPosition;Be!==void 0&&Be.setValue($,Yt.setFromMatrixPosition(U.matrixWorld)),Zt.logarithmicDepthBuffer&&pe.setValue($,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&pe.setValue($,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Xt=!0,Le=!0)}if(E.isSkinnedMesh){pe.setOptional($,E,"bindMatrix"),pe.setOptional($,E,"bindMatrixInverse");let De=E.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),pe.setValue($,"boneTexture",De.boneTexture,ge))}E.isBatchedMesh&&(pe.setOptional($,E,"batchingTexture"),pe.setValue($,"batchingTexture",E._matricesTexture,ge),pe.setOptional($,E,"batchingIdTexture"),pe.setValue($,"batchingIdTexture",E._indirectTexture,ge),pe.setOptional($,E,"batchingColorTexture"),E._colorsTexture!==null&&pe.setValue($,"batchingColorTexture",E._colorsTexture,ge));let Oe=ft.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&jt.update(E,ft,Ot),(Xt||St.receiveShadow!==E.receiveShadow)&&(St.receiveShadow=E.receiveShadow,pe.setValue($,"receiveShadow",E.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(Se.envMap.value=J,Se.flipEnvMap.value=J.isCubeTexture&&J.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&it.environment!==null&&(Se.envMapIntensity.value=it.environmentIntensity),Xt&&(pe.setValue($,"toneMappingExposure",v.toneMappingExposure),St.needsLights&&Ti(Se,Le),L&&b.fog===!0&&vt.refreshFogUniforms(Se,L),vt.refreshMaterialUniforms(Se,b,Z,et,g.state.transmissionRenderTarget[U.id]),Jo.upload($,pi(St),Se,ge)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Jo.upload($,pi(St),Se,ge),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&pe.setValue($,"center",E.center),pe.setValue($,"modelViewMatrix",E.modelViewMatrix),pe.setValue($,"normalMatrix",E.normalMatrix),pe.setValue($,"modelMatrix",E.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let De=b.uniformsGroups;for(let Be=0,Ke=De.length;Be<Ke;Be++){let Pn=De[Be];Q.update(Pn,Ot),Q.bind(Pn,Ot)}}return Ot}function Ti(U,it){U.ambientLightColor.needsUpdate=it,U.lightProbe.needsUpdate=it,U.directionalLights.needsUpdate=it,U.directionalLightShadows.needsUpdate=it,U.pointLights.needsUpdate=it,U.pointLightShadows.needsUpdate=it,U.spotLights.needsUpdate=it,U.spotLightShadows.needsUpdate=it,U.rectAreaLights.needsUpdate=it,U.hemisphereLights.needsUpdate=it}function lr(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(U,it,ft){let b=re.get(U);b.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),re.get(U.texture).__webglTexture=it,re.get(U.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:ft,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,it){let ft=re.get(U);ft.__webglFramebuffer=it,ft.__useDefaultFramebuffer=it===void 0};let Is=$.createFramebuffer();this.setRenderTarget=function(U,it=0,ft=0){C=U,P=it,R=ft;let b=!0,E=null,L=!1,k=!1;if(U){let J=re.get(U);if(J.__useDefaultFramebuffer!==void 0)te.bindFramebuffer($.FRAMEBUFFER,null),b=!1;else if(J.__webglFramebuffer===void 0)ge.setupRenderTarget(U);else if(J.__hasExternalTextures)ge.rebindTextures(U,re.get(U.texture).__webglTexture,re.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let pt=U.depthTexture;if(J.__boundDepthTexture!==pt){if(pt!==null&&re.has(pt)&&(U.width!==pt.image.width||U.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(U)}}let st=U.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(k=!0);let nt=re.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(nt[it])?E=nt[it][ft]:E=nt[it],L=!0):U.samples>0&&ge.useMultisampledRTT(U)===!1?E=re.get(U).__webglMultisampledFramebuffer:Array.isArray(nt)?E=nt[ft]:E=nt,N.copy(U.viewport),G.copy(U.scissor),B=U.scissorTest}else N.copy(wt).multiplyScalar(Z).floor(),G.copy(Et).multiplyScalar(Z).floor(),B=zt;if(ft!==0&&(E=Is),te.bindFramebuffer($.FRAMEBUFFER,E)&&b&&te.drawBuffers(U,E),te.viewport(N),te.scissor(G),te.setScissorTest(B),L){let J=re.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+it,J.__webglTexture,ft)}else if(k){let J=re.get(U.texture),st=it;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,J.__webglTexture,ft,st)}else if(U!==null&&ft!==0){let J=re.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,J.__webglTexture,ft)}S=-1},this.readRenderTargetPixels=function(U,it,ft,b,E,L,k,W=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let J=re.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&k!==void 0&&(J=J[k]),J){te.bindFramebuffer($.FRAMEBUFFER,J);try{let st=U.textures[W],nt=st.format,pt=st.type;if(!Zt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=U.width-b&&ft>=0&&ft<=U.height-E&&(U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+W),$.readPixels(it,ft,b,E,Wt.convert(nt),Wt.convert(pt),L))}finally{let st=C!==null?re.get(C).__webglFramebuffer:null;te.bindFramebuffer($.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(U,it,ft,b,E,L,k,W=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let J=re.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&k!==void 0&&(J=J[k]),J)if(it>=0&&it<=U.width-b&&ft>=0&&ft<=U.height-E){te.bindFramebuffer($.FRAMEBUFFER,J);let st=U.textures[W],nt=st.format,pt=st.type;if(!Zt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.bufferData($.PIXEL_PACK_BUFFER,L.byteLength,$.STREAM_READ),U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+W),$.readPixels(it,ft,b,E,Wt.convert(nt),Wt.convert(pt),0);let gt=C!==null?re.get(C).__webglFramebuffer:null;te.bindFramebuffer($.FRAMEBUFFER,gt);let xt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await $0($,xt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,L),$.deleteBuffer(dt),$.deleteSync(xt),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,it=null,ft=0){let b=Math.pow(2,-ft),E=Math.floor(U.image.width*b),L=Math.floor(U.image.height*b),k=it!==null?it.x:0,W=it!==null?it.y:0;ge.setTexture2D(U,0),$.copyTexSubImage2D($.TEXTURE_2D,ft,0,0,k,W,E,L),te.unbindTexture()};let zs=$.createFramebuffer(),ls=$.createFramebuffer();this.copyTextureToTexture=function(U,it,ft=null,b=null,E=0,L=null){L===null&&(E!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),L=E,E=0):L=0);let k,W,J,st,nt,pt,dt,gt,xt,Lt=U.isCompressedTexture?U.mipmaps[L]:U.image;if(ft!==null)k=ft.max.x-ft.min.x,W=ft.max.y-ft.min.y,J=ft.isBox3?ft.max.z-ft.min.z:1,st=ft.min.x,nt=ft.min.y,pt=ft.isBox3?ft.min.z:0;else{let Oe=Math.pow(2,-E);k=Math.floor(Lt.width*Oe),W=Math.floor(Lt.height*Oe),U.isDataArrayTexture?J=Lt.depth:U.isData3DTexture?J=Math.floor(Lt.depth*Oe):J=1,st=0,nt=0,pt=0}b!==null?(dt=b.x,gt=b.y,xt=b.z):(dt=0,gt=0,xt=0);let Ut=Wt.convert(it.format),St=Wt.convert(it.type),Ft;it.isData3DTexture?(ge.setTexture3D(it,0),Ft=$.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(ge.setTexture2DArray(it,0),Ft=$.TEXTURE_2D_ARRAY):(ge.setTexture2D(it,0),Ft=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,it.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,it.unpackAlignment);let Mt=$.getParameter($.UNPACK_ROW_LENGTH),Ot=$.getParameter($.UNPACK_IMAGE_HEIGHT),Vt=$.getParameter($.UNPACK_SKIP_PIXELS),Xt=$.getParameter($.UNPACK_SKIP_ROWS),Le=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Lt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Lt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,st),$.pixelStorei($.UNPACK_SKIP_ROWS,nt),$.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let pe=U.isDataArrayTexture||U.isData3DTexture,Se=it.isDataArrayTexture||it.isData3DTexture;if(U.isDepthTexture){let Oe=re.get(U),De=re.get(it),Be=re.get(Oe.__renderTarget),Ke=re.get(De.__renderTarget);te.bindFramebuffer($.READ_FRAMEBUFFER,Be.__webglFramebuffer),te.bindFramebuffer($.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Pn=0;Pn<J;Pn++)pe&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,re.get(U).__webglTexture,E,pt+Pn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,re.get(it).__webglTexture,L,xt+Pn)),$.blitFramebuffer(st,nt,k,W,dt,gt,k,W,$.DEPTH_BUFFER_BIT,$.NEAREST);te.bindFramebuffer($.READ_FRAMEBUFFER,null),te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(E!==0||U.isRenderTargetTexture||re.has(U)){let Oe=re.get(U),De=re.get(it);te.bindFramebuffer($.READ_FRAMEBUFFER,zs),te.bindFramebuffer($.DRAW_FRAMEBUFFER,ls);for(let Be=0;Be<J;Be++)pe?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Oe.__webglTexture,E,pt+Be):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Oe.__webglTexture,E),Se?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,De.__webglTexture,L,xt+Be):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,De.__webglTexture,L),E!==0?$.blitFramebuffer(st,nt,k,W,dt,gt,k,W,$.COLOR_BUFFER_BIT,$.NEAREST):Se?$.copyTexSubImage3D(Ft,L,dt,gt,xt+Be,st,nt,k,W):$.copyTexSubImage2D(Ft,L,dt,gt,st,nt,k,W);te.bindFramebuffer($.READ_FRAMEBUFFER,null),te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Se?U.isDataTexture||U.isData3DTexture?$.texSubImage3D(Ft,L,dt,gt,xt,k,W,J,Ut,St,Lt.data):it.isCompressedArrayTexture?$.compressedTexSubImage3D(Ft,L,dt,gt,xt,k,W,J,Ut,Lt.data):$.texSubImage3D(Ft,L,dt,gt,xt,k,W,J,Ut,St,Lt):U.isDataTexture?$.texSubImage2D($.TEXTURE_2D,L,dt,gt,k,W,Ut,St,Lt.data):U.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,L,dt,gt,Lt.width,Lt.height,Ut,Lt.data):$.texSubImage2D($.TEXTURE_2D,L,dt,gt,k,W,Ut,St,Lt);$.pixelStorei($.UNPACK_ROW_LENGTH,Mt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ot),$.pixelStorei($.UNPACK_SKIP_PIXELS,Vt),$.pixelStorei($.UNPACK_SKIP_ROWS,Xt),$.pixelStorei($.UNPACK_SKIP_IMAGES,Le),L===0&&it.generateMipmaps&&$.generateMipmap(Ft),te.unbindTexture()},this.copyTextureToTexture3D=function(U,it,ft=null,b=null,E=0){return Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,it,ft,b,E)},this.initRenderTarget=function(U){re.get(U).__webglFramebuffer===void 0&&ge.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ge.setTextureCube(U,0):U.isData3DTexture?ge.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ge.setTexture2DArray(U,0):ge.setTexture2D(U,0),te.unbindTexture()},this.resetState=function(){P=0,R=0,C=null,te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var kd=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function D1(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function U1(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%kd.length}function Gd(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}var Ko=1.5399999999999998;var N1=(n,t)=>{let e=t?n>>2:n%2?2:n/2%2,i=t?4:e===2?8:4,s=t?1:2,r=t?n%4:Math.floor(e===2?n/2:n/4),o=r%i/i,a=(s-1-Math.floor(r/i))/s,c=t?2:1,l=.75/(i*228),u=.75/(s*528);return Object.freeze({page:e,cols:i,rows:s,scale:c,val:r,left:o+l,right:o+1/i-l,bottom:a+u,top:a+1/s-u})},F1=Object.freeze(Array.from({length:32},(n,t)=>N1(t,!1))),Vd=Object.freeze(Array.from({length:32},(n,t)=>N1(t,!0)));var Rc=n=>`./textures/character-close-v2/${n}/`,Hd=Object.freeze({boundary:Rc("boundary"),cabinet:Rc("cabinet"),court:Rc("court"),gate:Rc("gate"),patrol:Rc("patrol"),escort:"./textures/escort-close-v1/"}),O1=2.55,B1=2.9;function k1(n,t,e){let i=new Map,s=[],r=new Set,o=new Ji,a=document.getElementById("escort-detail-toggle"),c=new URLSearchParams(location.search),l=!!a&&c.get("preview")==="guard-temple"&&c.get("detail")==="1",u=new Map,h=matchMedia("(any-pointer:coarse)").matches,m=h?3:4,f=h?2:3,x=!0,_=0,p=0;l&&(a.hidden=!1,a.onclick=()=>{x=!x,a.setAttribute("aria-pressed",String(x)),a.textContent=x?"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0434\u0440":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u0434\u0440"});function g(B,q,H){let Y=B+":"+q,et=Hd[B];if(!et)return null;let Z=u.get(Y);if(!Z){if(p>=2)return null;if(u.size>=m){let rt=[...u.entries()].filter(([ct,wt])=>!H.has(ct)&&!wt.pending&&wt.touched<_-1).sort((ct,wt)=>ct[1].touched-wt[1].touched)[0];if(!rt)return null;rt[1].t?.dispose(),u.delete(rt[0])}Z={t:null,error:!1,pending:!0,touched:_},u.set(Y,Z),p++,C(et+q+".webp").then(rt=>Z.t=rt,()=>Z.error=!0).finally(()=>{Z.pending=!1,p--})}return Z.touched=_,Z}let A=document.createElement("canvas");A.width=A.height=64;let M=A.getContext("2d"),v=M.createRadialGradient(32,32,1,32,32,31);v.addColorStop(0,"#241b17bb"),v.addColorStop(.4,"#241b1768"),v.addColorStop(1,"#241b1700"),M.fillStyle=v,M.fillRect(0,0,64,64);let D=new fn(A);D.colorSpace=Ie;let P=new Un(.8,.56).rotateX(-Math.PI/2),R=new qn({map:D,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),C=B=>o.loadAsync(B).then(q=>(q.colorSpace=Ie,q));function S(B,q){let H=B+":"+q;if(!i.has(H)){let Y={t:null,error:!1};i.set(H,Y);let rt=B==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][q]:"./textures/palace-guards-v1/"+B+"-"+q+".webp";C(rt).then(ct=>Y.t=ct,()=>{Y.error=!0})}return i.get(H)}function w(B,q,H,Y,et,Z,rt){if(!et)return!1;let ct=[B.toFixed(2),q.toFixed(2),H.toFixed(2)].join(":");if(r.has(ct))return!1;r.add(ct);let wt=U1(Z,rt),Et=kd[wt],zt=et==="boundary"?18:24,ut=510,yt=528,Nt=228,ht=Et.height/(ut-zt),Gt=yt*ht,Yt=new Un(Nt*ht*Et.width,Gt);Yt.translate(0,(ut-yt/2)*ht,0);let $t=new qn({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new Rt(1,1,1)}),le=new Re(Yt,$t);le.position.set(B,q+.012,H),le.visible=!1;let we=new Re(P,R);return we.position.set(B,q+.028,H),we.rotation.y=Y,we.visible=!1,n.add(le,we),s.push({x:B,y:q,z:H,heading:Y,kit:et,index:wt,p:Et,g:Yt,m:$t,sprite:le,shadow:we,frame:-1,atlas:-1,detailPost:l&&Z==="ancestral:principal",high:!1}),!0}function N(B=null){let q=0,H=0,Y=0,et=null,Z=1/0,rt=!1;_++;let ct=Math.min(t.far,55),wt=-Math.sin(t.rotation.y),Et=-Math.cos(t.rotation.y),zt=[];for(let ht of s){if(!Hd[ht.kit]||l&&!x&&ht.detailPost)continue;let Gt=t.position.x-ht.x,Yt=t.position.z-ht.z,$t=Gt*Gt+Yt*Yt,le=ht.high?B1:O1;if($t>=le*le||Math.abs(t.position.y-Ko-ht.y)>.75||-Gt*wt-Yt*Et<-.12)continue;let we=Gd(ht.heading-Math.atan2(Gt,Yt),ht.frame),be=Vd[we].page;zt.push({a:ht,d2:$t,f:we,group:be,key:ht.kit+":"+be,tex:null})}zt.sort((ht,Gt)=>ht.d2-Gt.d2),zt.length=Math.min(zt.length,f);let ut=new Set(zt.map(ht=>ht.key)),yt=new Map;for(let ht of zt)ht.tex=g(ht.a.kit,ht.group,ut),yt.set(ht.a,ht);for(let ht of zt)ht.tex?.t&&ht.f%4===0?g(ht.a.kit,(ht.group+7)%8,ut):ht.tex?.t&&ht.f%4===3&&g(ht.a.kit,(ht.group+1)%8,ut);let Nt=new Set;for(let ht of s){let Gt=t.position.x-ht.x,Yt=t.position.z-ht.z,$t=t.position.y-Ko-ht.y,le=Gt*Gt+Yt*Yt;if(le>=ct*ct||Math.abs($t)>4.4||-Gt*wt-Yt*Et<-2){ht.sprite.visible=!1,ht.shadow.visible=!1,ht.high=!1;continue}if(q++,q<=35&&le<625)for(let de=0;de<3;de++)S(ht.kit,de);let we=Math.atan2(Gt,Yt),be=Gd(ht.heading-we,ht.frame),$=F1[be],$e=$.page,ve=S(ht.kit,$e);if(ve.error&&(ve=S("boundary",$e),Y++),!ve.t){ht.sprite.visible=!1,ht.shadow.visible=!1,ht.high=!1;continue}let Zt=yt.get(ht);if(ht.high=!!Zt?.tex?.t,ht.high&&(ve=Zt.tex,$=Vd[be],Nt.add(ht.kit),ht.detailPost&&(rt=!0)),ht.sprite.rotation.y=we,ht.sprite.visible=!0,ht.shadow.visible=!0,H++,le<Z&&(Z=le,et=ht.kit+"-"+ht.index+":"+be),ht.frame!==be||ht.m.map!==ve.t){ht.m.map||(ht.m.needsUpdate=!0),ht.m.map=ve.t;let{left:de,right:re,top:ge,bottom:He}=$,X=ht.g.attributes.uv;X.setXY(0,de,ge),X.setXY(1,re,ge),X.setXY(2,de,He),X.setXY(3,re,He),X.needsUpdate=!0,ht.frame=be,ht.atlas=$.page}let te=typeof B=="function"?B(ht.x,ht.z):B??[.84,.81,.82];ht.m.color.setRGB(...ht.p.shade.map((de,re)=>_d.clamp(de*te[re],0,1.4)))}l&&(e.dataset.guardDetail=rt?"high":"base"),e.dataset.guardDetailKinds=[...Nt].join(","),e.dataset.guardVisible=String(H),e.dataset.guardNearest=et||"",e.dataset.guardFailed=String(Y)}function G(){let B={};for(let q of s)B[q.kit]=(B[q.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(B)}return{add:w,tick:N,mount:G,posts:s}}var Ab=new Map([["cabinet/-1/-1.93/8.52",[-1.48,8.52]],["cabinet/1/1.93/8.52",[1.48,8.52]],["yard/1/10.93/-14.88",[12.28,-14.88]],["southCourt:s:33.1/-1/31.17/18.70",[31.17,16.1]],["southCourt:s:33.1/1/35.03/18.70",[35.03,16.1]],["archiveCourt:n:31.1/-1/33.03/-44.74",[33.03,-42.64]],["archiveCourt:n:31.1/1/29.17/-44.74",[29.17,-42.64]],["chamberCourt/1/67.44/-15.51",[67.44,-17.61]],["upperCourt:n:75.24/-1/77.17/-95.54",[77.17,-92.94]],["upperCourt:n:75.24/1/73.31/-95.54",[73.31,-92.94]],["cross/1/139.04/-22.33",[138.51,-21.8]],["screen/1/242.77/-53.90",[243.3,-54.43]],["shinCourt/-1/242.77/-90.57",[243.3,-90.04]],["shinCourt/1/246.63/-90.57",[246.1,-90.04]],["waitingGarden:e:-131.2/-1/285.78/-129.27",[288.38,-129.27]],["waitingGarden:e:-131.2/1/285.78/-133.13",[288.38,-133.13]],["waitingCourt:e:-124/-1/285.78/-122.07",[287.13,-122.07]],["waitingCourt:e:-124/1/285.78/-125.93",[287.13,-125.93]],["formal-162:-32.900000000000006/-1/160.07/-32.12",[161.55,-33.6]],["formal-162:-32.900000000000006/1/163.93/-32.12",[165.41,-33.6]],["inner-gate/-1/160.07/7.22",[160.07,6.47]],["inner-gate/1/163.93/7.22",[163.93,6.47]],["taihe-gate/-1/160.07/397.22",[160.07,396.47]],["taihe-gate/1/163.93/397.22",[163.93,396.47]],["princes:side-1/1/412.59/111.15",[413.34,111.15]],["princes:side-2/1/435.41/111.15",[434.66,111.15]]]);function G1(n,t,e,i){return Ab.get(`${n}/${t}/${e.toFixed(2)}/${i.toFixed(2)}`)??[e,i]}function V1(n,t){return(e,i,s,r,o,a)=>{let c;for(let[l,u,h]of n){let m=e-l,f=i-h;if(Math.abs(m)>=.9||Math.abs(f)>=.9)continue;let x=m*m+f*f;if(!(x>=.81)&&(c??=t(e,i,s),!(Math.abs(u-c)>=.55))){if(a===s&&Number.isFinite(r)&&Number.isFinite(o)){let _=r-l,p=o-h,g=_*_+p*p;if(g<.81&&x>=g&&Math.abs(u-t(r,o,s))<.55)continue}return!1}}return!0}}var Wd=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function jo(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Wd(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function Qo(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Wd(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Wd(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Pc(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function H1(n){let t=jo(n),e=n.map(s=>Qo(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,u=s-a.x,h=r-a.z,m=u*c+h*l,f=u*l-h*c;return m>=-(a.trimStart?0:.78)-o&&m<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(f)<=Pc(a)+o})}function W1(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var Cb="#38575b",_u="#527875",Xr="#cfb286",rr="#e6d3ac",yu="#b77f6d",Rb="#495975";function Xd(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Rb:Cb,r.fillRect(0,0,i,s);let o=(f,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(f,f,i-f*2,s-f*2)};for(let[f,x,_]of[[4,rr,3],[11,Xr,5],[19,_u,10],[28,yu,4],[33,rr,1.8],[39,Xr,2],[49,rr,1.2]])o(f,x,_);function a(f,x,_,p,g,A=0){r.beginPath(),r.ellipse(f,x,_,p,0,0,Math.PI*2),r.fillStyle=g,r.fill(),A&&(r.strokeStyle=Xr,r.lineWidth=A,r.stroke())}function c(f,x,_,p,g){r.save(),r.translate(f,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-p*.88,-p*.85,-p*.69,-p*1.72,0,-p*1.97),r.bezierCurveTo(p*.76,-p*1.67,p*.8,-p*.67,0,0),r.fillStyle=g,r.fill(),r.lineWidth=1.5,r.strokeStyle=Xr,r.stroke(),r.beginPath(),r.moveTo(0,-p*.4),r.quadraticCurveTo(p*.13,-p,p*.025,-p*1.65),r.strokeStyle=rr,r.lineWidth=1,r.stroke(),r.restore()}function l(f,x,_){for(let p=0;p<8;p++)c(f,x,p*Math.PI/4,_,[rr,_u,yu,_u][p%4]);for(let p=0;p<6;p++)c(f,x,p*Math.PI/3+.15,_*.63,p%2?yu:Xr);a(f,x,_*.24,_*.24,Xr,1.7),a(f,x,_*.1,_*.1,rr)}function u(f,x,_,p=1){r.save(),r.translate(f,x),r.rotate(_),r.scale(p,p),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Xr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,_u),c(55,4,2.4,10,yu),c(23,23,2.2,10,rr),r.restore()}let h=(f,x,_,p,g=23)=>{r.beginPath(),r.roundRect(f,x,_,p,[g,g,g,g]),r.strokeStyle=rr,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){h(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let f of[70,i-70])for(let x of[81,s-81])l(f,x,9.5)}else{h(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let f=0;f<4;f++){let x=f*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let f of[75,437])for(let x of[75,437])l(f,x,12)}for(let f=0;f<11e3;f++){let x=Math.sin(f*51.41+4.2)*9754.012%1,_=Math.sin(f*13.8+9)*5347.58%1;r.fillStyle=f%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(_)*s,f%4*.52+.36,f%3*.65+.55)}let m=new fn(e);return m.colorSpace=Ie,m.anisotropy=4,m}function Pb(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,h=c-o,m=Math.hypot(u,h);if(m<5e-4)return;let f=-h/m,x=u/m,_=5,p=(g,A,M)=>{let v=g*2*Math.PI/_;return[A+f*l*Math.cos(v),M+x*l*Math.cos(v),l*Math.sin(v)]};for(let g=0;g<_;g++)t(p(g,r,o),p(g+1,r,o),p(g,a,c),p(g+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ve;return s.setAttribute("position",new _e(n,3)),s.computeVertexNormals(),s}function X1({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=Xd(!0),c=Xd(),l=Xd(!1,!0),u=[c,l].map(P=>i("#eadcc4",P,.83,.03,{emissive:"#d6c6ab",emissiveMap:P,emissiveIntensity:.42})),h=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),m=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),f=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=i("#b7b7a3",r,.9),p=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),g=i("#9f826b",s,.86),A=Pb();function M(P,R,C,S,w,N=3.35,{trim:G=!0,steps:B=!0,blush:q=!1}={}){let H=Math.hypot(C-P,S-R);if(H<2.1)return;let Y=Math.atan2(R-S,C-P),et=Math.cos(Y),Z=Math.sin(Y),rt=(ut,yt)=>[P+et*ut+Z*yt,R-Z*ut+et*yt],ct=(ut,yt,Nt,ht,Gt,Yt,$t)=>{let[le,we]=rt(ut,Nt);n(le,yt,we,ht,Gt,Yt,$t,Y)},wt=Math.max(1,Math.ceil(H/2.83)),Et=H/wt,zt=w*2;for(let ut=0;ut<wt;ut++){let yt=(ut+.5)*Et;ct(yt,N-.032,0,Et-.062,.053,zt-.08,u[ut%2]),ct(ut*Et+.046,N-.13,0,.146,.212,zt+.12,x),ct(ut*Et+.046,N-.237,0,.093,.037,zt+.1,p);for(let Nt of[-1,1]){let ht=Nt*(w-.094),Gt=Math.min(.59,(Et-.35)*.27);ct(yt,N-.2,ht,Et-.17,.225,.07,h);for(let Yt of[-1,1])ct(yt+Yt*(Et*.5-.176),N-.36,ht,.103,.38,.2,f),ct(yt+Yt*(Et*.5-.176),N-.503,ht,.168,.085,.23,p);if(G)for(let Yt of[-1,0,1]){let[$t,le]=rt(yt+Yt*Gt,ht);t($t,N-.495,le,Gt*.89,.158,.52,p,Y,A)}}}for(let ut of[-1,1]){let yt=ut*(w+.006);ct(H/2,N-.087,yt,H-.08,.075,.103,p),ct(H/2,N-.34,yt,H-.1,.076,.112,q?m:x),G&&ct(H/2,N-.598,yt,H-.16,.053,.088,g)}}function v(P,R,C=3.38,S=!1){n(P,.133,R,.39,.244,.39,_),e(P,(C+.24)*.5,R,.124,C-.24,S?f:m),n(P,C-.16,R,.31,.167,.35,x),n(P,C-.035,R,.39,.085,.42,p)}function D(P,R,C,S,w=3.35){let N=Math.min(C-.21,1.56),G=2*N;n(P,w-.032,R,G,.053,G,u[0]);for(let[B,[q,H,Y]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(P+q*N,w-.084,R+H*N,G+.07,.08,.105,p,Y),!S[B]){n(P+q*(C-.22),w-.18,R+H*(C-.22),2*C-.43,.22,.11,h,Y);for(let et of[-1,0,1])t(P+q*(C-.25)+H*et*.67,w-.37,R+H*(C-.25)-q*et*.67,.61,.151,.48,p,Y,A)}}return{segment:M,column:v,corner:D,finish:{stone:[_],red:[m],wood:[g],cool:[f,x],paint:[...u,h,p]}}}function q1({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,p,g)=>s[x].push(..._,...p,...g),o=(x,_,p,g,A)=>{r(x,_,p,g),r(x,g,p,A)},a=Math.PI*2,c=(x,_,p)=>[Math.cos(_)*x,p,Math.sin(_)*x];function l(x,_,p=6,g=Math.PI/6){for(let A=1;A<_.length;A++)for(let M=0;M<p;M++){let v=M*a/p+g,D=(M+1)*a/p+g,[P,R]=_[A-1],[C,S]=_[A];o(x,c(R,v,P),c(S,v,C),c(R,D,P),c(S,D,C))}for(let[A,[M,v]]of _.entries())if(A===0||A===_.length-1)for(let D=0;D<p;D++){let P=c(v,D*a/p+g,M),R=c(v,(D+1)*a/p+g,M);A===0?r(x,[0,M,0],P,R):r(x,[0,M,0],R,P)}}function u(x,_,p,g,A=5){let M=p.map((N,G)=>N-_[G]),v=Math.hypot(...M);if(v<1e-4)return;for(let N=0;N<3;N++)M[N]/=v;let D=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],P=(N,G)=>[N[1]*G[2]-N[2]*G[1],N[2]*G[0]-N[0]*G[2],N[0]*G[1]-N[1]*G[0]],R=P(M,D),C=Math.hypot(...R);for(let N=0;N<3;N++)R[N]/=C;let S=P(M,R),w=(N,G)=>G.map((B,q)=>B+g*(R[q]*Math.cos(N*a/A)+S[q]*Math.sin(N*a/A)));for(let N=0;N<A;N++)o(x,w(N,_),w(N+1,_),w(N,p),w(N+1,p))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let h=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=(x+1)*a/6+Math.PI/6;u("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let g=(A,M)=>{let v=c(h,_,M),D=c(h,p,M),P=v.map((R,C)=>R+(D[C]-R)*A);return P[0]*=1.006,P[2]*=1.006,P};for(let[A,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let v=(A+M)/2;u("metal",g(A,2.84),g(v,2.97),.009,4),u("metal",g(v,2.97),g(M,2.84),.009,4),u("metal",g(A,2.84),g(v,2.74),.009,4),u("metal",g(v,2.74),g(M,2.84),.009,4)}for(let[A,M,v]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",g(A,2.24),g(A,v),.009,4),u("metal",g(A,v),g(M,2.24),.009,4);for(let[A,M,v,D]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(v,_,A),c(D,_+.12,M),.049),u("metal",c(v-.014,_,A+.022),c(D-.017,_+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let g=1;g<p.length;g++){let[A,M]=p[g],[v,D]=p[g-1];u("gold",c(v,_,D),c(A,_,M),g<4?.031:.034,6)}}let m={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},f=Object.entries(s).map(([x,_])=>{let p=new Ve,g=[];for(let A=0;A<_.length;A+=3)g.push(_[A]+_[A+2],_[A+1]);return p.setAttribute("position",new _e(_,3)),p.setAttribute("uv",new _e(g,2)),p.computeVertexNormals(),[p,m[x]]});return(x,_,p=0)=>{for(let[g,A]of f)n(x,p,_,.86,.86,.86,A,0,g)}}function Y1({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(h,m,f,x,_)=>i[h].push(...m,...f,...x,...x,...f,..._),r=(h,m,f)=>[Math.cos(m)*h,f,Math.sin(m)*h],o=Math.PI*2;function a(h,m,f=6,x=Math.PI/6){for(let _=1;_<m.length;_++)for(let p=0;p<f;p++){let g=p*o/f+x,A=(p+1)*o/f+x,[M,v]=m[_-1],[D,P]=m[_];s(h,r(v,g,M),r(P,g,D),r(v,A,M),r(P,A,D))}}function c(h,m,f,x,_=5){let p=f.map((C,S)=>C-m[S]),g=Math.hypot(...p);if(g<1e-4)return;for(let C=0;C<3;C++)p[C]/=g;let A=Math.abs(p[1])<.9?[0,1,0]:[1,0,0],M=(C,S)=>[C[1]*S[2]-C[2]*S[1],C[2]*S[0]-C[0]*S[2],C[0]*S[1]-C[1]*S[0]],v=M(p,A),D=Math.hypot(...v);for(let C=0;C<3;C++)v[C]/=D;let P=M(p,v),R=(C,S)=>S.map((w,N)=>w+x*(v[N]*Math.cos(C*o/_)+P[N]*Math.sin(C*o/_)));for(let C=0;C<_;C++)s(h,R(C,m),R(C+1,m),R(C,f),R(C+1,f))}for(let h=0;h<5;h++)for(let m=0;m<8;m++){let f=m*o/8,x=(m+1)*o/8,_=p=>[h%2?0:Math.cos(p)*.018,-.028-h*.049+Math.sin(p)*.033,h%2?Math.cos(p)*.018:0];c("frame",_(f),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let h=0;h<6;h++){let m=h*o/6+Math.PI/6,f=(h+1)*o/6+Math.PI/6;c("frame",r(.289,m,-.967),r(.324,m,-.353),.023),c("gilt",r(.313,m,-.94),r(.345,m,-.389),.0085);let x=(v,D,P=.324)=>{let R=r(P,m,D),C=r(P,f,D);return R.map((S,w)=>S+(C[w]-S)*v)};for(let[v,D]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let P=(v+D)*.5;c("gilt",x(v,-.345),x(P,-.306),.006,4),c("gilt",x(P,-.306),x(D,-.345),.006,4),c("gilt",x(v,-.96),x(P,-.919,.296),.006,4),c("gilt",x(P,-.919,.296),x(D,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let v=1;v<_.length;v++)c("gilt",r(_[v-1][0],m,_[v-1][1]),r(_[v][0],m,_[v][1]),.015,5);let[p,g,A]=r(.423,m,-.383),M=v=>[p,v,A];c("thread",M(g),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let v=0;v<5;v++)c("thread",[p+Math.cos(v*o/5)*.021,-1.272,A+Math.sin(v*o/5)*.021],[p+Math.cos(v*o/5)*.024,-1.309,A+Math.sin(v*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([h,m])=>{let f=new Ve,x=[];for(let _=0;_<m.length;_+=3)x.push(m[_]+m[_+2],m[_+1]);return f.setAttribute("position",new _e(m,3)),f.setAttribute("uv",new _e(x,2)),f.computeVertexNormals(),[f,l[h]]});return(h,m,f=3.98)=>{for(let[x,_]of u)n(h,f,m,.89,.89,.89,_,0,x)}}var Ib={paving:["paving","#b0a695","#898478",.59,.88,4.9],stone:["stone","#b1a08a","#938f87",.47,.84,2.1],plaster:["limewash","#c6b7a3","#b29e8a",.67,.95,3.8],oxide:["limewash","#a46b55","#b29e8a",.42,.9,3.8],lacquer:["lacquer","#946057","#876a58",.46,.75,2.7],timber:["lacquer","#745e4c","#876a58",.41,.84,3.1],coolWood:["lacquer","#657974","#876a58",.24,.84,2.5],slate:["ceramic","#66706e","#707d7c",.48,.76,2.9],glazed:["ceramic","#bb914e","#707d7c",.3,.65,2.5]},Z1={day:{sky:["#8e9db0","#b1b8bd","#d3c5ae","#a19588","#686878"],fog:"#adb0b3",hemi:"#eee5d8",ground:"#938270",sun:"#fff0cd",ambient:"#e9d4bf",power:1.75,hemiPower:1.43,ambientPower:.26,near:.58,exposure:1.12,lamp:.18,guard:[.96,.935,.912],sunAt:[-15,24,12],plant:"#b9b6a4"},dusk:{sky:["#626a8a","#8d8193","#e5b29a","#9b7c88","#53566d"],fog:"#8c8190",hemi:"#ddd0d6",ground:"#76636e",sun:"#ffc58e",ambient:"#b8a7b9",power:1.28,hemiPower:1.13,ambientPower:.22,near:.47,exposure:1.12,lamp:.59,guard:[.87,.8,.83],sunAt:[-17,12,8],plant:"#9892a2"},night:{sky:["#233251","#3a4965","#68708b","#4a4b67","#353950"],fog:"#475670",hemi:"#aab9da",ground:"#675f72",sun:"#a0afd2",ambient:"#c0b9d1",power:.56,hemiPower:.87,ambientPower:.21,near:.38,exposure:1.16,lamp:1,guard:[.7,.74,.85],sunAt:[-12,21,10],plant:"#777e99"}},zb={plaza:1,royal:.9,ladies:.54,residence:.48,garden:.27,service:0},Ni=1024,Lb=Math.PI*2,qr=(n,t)=>(n-t.x0)*Ni/(t.x1-t.x0),Yr=(n,t)=>(n-t.z0)*Ni/(t.z1-t.z0);function qd(n,t,e,i,s=0){n.fillStyle=i,n.fillRect(qr(e.x0-s,t),Yr(e.z0-s,t),qr(e.x1+s,t)-qr(e.x0-s,t),Yr(e.z1+s,t)-Yr(e.z0-s,t))}function Db({bounds:n,grounds:t,legacyCover:e=[],extra:i=[],lamps:s=[]}){let r=document.createElement("canvas");r.width=r.height=Ni;let o=r.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,0,85)",o.fillRect(0,0,Ni,Ni);for(let h of[...i,...t.courts]){let m=Math.round((zb[h.style]??.36)*255);qd(o,n,h.b,`rgb(0,0,${m})`,1.5)}o.globalCompositeOperation="lighter";let a=jo(t.galleries);for(let h of a.values())qd(o,n,{x0:h.x-h.r,z0:h.z-h.r,x1:h.x+h.r,z1:h.z+h.r},"rgb(187,0,0)");for(let h of t.galleries){let m=Qo(h,a);if(m.L<.56)continue;let f=(m.a-m.x)/m.L,x=(m.b-m.z)/m.L,_=Pc(m),p=m.trimStart?0:.73,g=m.trimEnd?0:.73,A=[[m.x-f*p-x*_,m.z-x*p+f*_],[m.a+f*g-x*_,m.b+x*g+f*_],[m.a+f*g+x*_,m.b+x*g-f*_],[m.x-f*p+x*_,m.z-x*p-f*_]];o.fillStyle="rgb(187,0,0)",o.beginPath();for(let[M,[v,D]]of A.entries())o[M?"lineTo":"moveTo"](qr(v,n),Yr(D,n));o.closePath(),o.fill()}for(let h of e)qd(o,n,h,"rgb(173,0,0)");for(let[h,m,f,x=1]of s){let _=qr(h,n),p=Yr(m,n),g=qr(h+f,n)-_,A=Yr(m+f,n)-p;o.save(),o.translate(_,p),o.scale(g,A);let M=o.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,`rgba(0,239,0,${x})`),M.addColorStop(.38,`rgba(0,168,0,${x*.72})`),M.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=M,o.beginPath(),o.arc(0,0,1,0,Lb),o.fill(),o.restore()}let c=o.getImageData(0,0,Ni,Ni).data,l=new fn(r);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=fi,l.magFilter=fi;function u(h,m){let f=Math.max(0,Math.min(Ni-1.00001,qr(h,n)-.5)),x=Math.max(0,Math.min(Ni-1.00001,Yr(m,n)-.5)),_=Math.floor(f),p=Math.floor(x),g=f-_,A=x-p,M=(p*Ni+_)*4;return[0,1,2].map(v=>((c[M+v]*(1-g)+c[M+4+v]*g)*(1-A)+(c[M+Ni*4+v]*(1-g)+c[M+Ni*4+4+v]*g)*A)/255)}return{texture:l,sample:u}}function Ub(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);for(let[a,c]of[0,.28,.49,.59,1].entries())i.addColorStop(c,n.sky[a]);e.fillStyle=i,e.fillRect(0,0,512,256);let s=174,r=()=>(s=1664525*s+1013904223>>>0)/4294967296;for(let a=0;a<130;a++){let c=r()*512,l=56+r()*74,u=16+r()*53,h=e.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,a%5?"#fff3df08":"#75839c13"),h.addColorStop(1,"#ffffff00"),e.save(),e.translate(c,l),e.scale(u,2+r()*7),e.fillStyle=h,e.fillRect(-1,-1,2,2),e.restore()}let o=new fn(t);return o.colorSpace=Ie,o.mapping=ir,o}function J1(n,t,e,i,{phase:s="day",enabled:r=!0}={}){let o=Z1[s]??Z1.day,a={value:0},c={value:o.lamp},l={value:null},u={value:new Ge},h=new Map,m=[],f=e.querySelector("#finish-compare"),x=r,_=!1,p=null,g=null,A=null,M=null,v=[.84,.81,.82],D=new Map;function P(H,Y){for(let et of Y.flat().filter(Boolean))h.has(et)||h.set(et,H)}function R(H){H&&!m.some(Y=>Y[0]===H)&&m.push([H,H.emissiveIntensity])}function C(H,Y,et){let Z=Ib[Y],rt=Z??["paving","#ffffff","#898478",0,.86,5],ct=H.onBeforeCompile;H.onBeforeCompile=function(wt,Et){ct&&ct.call(H,wt,Et),Object.assign(wt.uniforms,{courtActive:a,courtLampPower:c,courtField:l,courtBounds:u,courtColor:{value:new Rt(rt[1])},courtReference:{value:new Rt(rt[2])},courtDetail:{value:et[rt[0]]},courtValues:{value:new j(rt[3],rt[4],1/rt[5])},courtRole:{value:Y==="plaster"||Y==="oxide"?1:Y==="paving"?2:Y==="grass"?3:0}}),wt.vertexShader=`varying vec3 vCourtWorld;
`+wt.vertexShader.replace("#include <project_vertex>",`
    vec4 cw = vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      cw = instanceMatrix*cw;
    #endif
    vCourtWorld=(modelMatrix*cw).xyz;
    #include <project_vertex>`),wt.fragmentShader=`varying vec3 vCourtWorld; uniform float courtActive,courtLampPower,courtRole; uniform vec4 courtBounds; uniform vec3 courtColor,courtReference,courtValues; uniform sampler2D courtDetail,courtField; vec3 courtFieldValue;
`+wt.fragmentShader,wt.fragmentShader=wt.fragmentShader.replace("#include <map_fragment>",`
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
    }`),wt.fragmentShader=wt.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    if(courtActive>0.5&&courtValues.x>0.001)roughnessFactor=mix(roughnessFactor,courtValues.y,courtValues.x);`),wt.fragmentShader=wt.fragmentShader.replace("#include <opaque_fragment>",`
    if(courtActive>0.5){
      float shade=courtFieldValue.r*(1.0-smoothstep(2.4,4.4,vCourtWorld.y));
      float hearth=courtFieldValue.g*courtLampPower;
      outgoingLight*=mix(vec3(1.),vec3(.73,.76,.80),shade);
      outgoingLight+=diffuseColor.rgb*vec3(.32,.20,.095)*hearth;
    }
    #include <opaque_fragment>`)},H.customProgramCacheKey=()=>"palace-finish-registered-v1",H.needsUpdate=!0}function S(){if(!g||!_)return;a.value=x?1:0,e.dataset.palaceFinish=x?"ready":"original",f&&(f.setAttribute("aria-pressed",String(x)),f.textContent=x?"\u041D\u043E\u0432\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435":"\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435");let{hemi:H,ambient:Y,moon:et,interior:Z,warm:rt,outdoor:ct}=g,wt=o;if(x){t.background=M,t.fog.color.set(wt.fog),n.toneMappingExposure=wt.exposure,H.color.set(wt.hemi),H.groundColor.set(wt.ground),H.intensity=wt.hemiPower,Y.color.set(wt.ambient),Y.intensity=wt.ambientPower,et.color.set(wt.sun),et.intensity=wt.power,Z.intensity=wt.near,rt.intensity=wt.near*.69,ct.intensity=0;for(let[Et,zt]of m)Et.emissiveIntensity=zt*(.25+.85*wt.lamp)}else{t.background=A.bg,t.fog.color.copy(A.fog),n.toneMappingExposure=A.exposure;for(let[zt,{color:ut,ground:yt,power:Nt}]of Object.entries(A.lights)){let ht=g[zt];ht.color.copy(ut),yt&&ht.groundColor.copy(yt),ht.intensity=Nt}ct.intensity=e.dataset.groundsZone?.84:0,et.position.copy(A.sunPosition),et.target.position.copy(A.sunTarget);let Et=et.shadow.camera;Object.assign(Et,A.shadow),Et.updateProjectionMatrix(),et.target.updateMatrixWorld(!0),n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0);for(let[zt,ut]of m)zt.emissiveIntensity=ut}N=null}async function w(H,Y){g=Y,A={bg:t.background,fog:t.fog.color.clone(),exposure:n.toneMappingExposure,sunPosition:g.moon.position.clone(),sunTarget:g.moon.target.position.clone(),shadow:Object.fromEntries(["left","right","bottom","top","near","far"].map(et=>[et,g.moon.shadow.camera[et]])),lights:Object.fromEntries(Object.entries(g).map(([et,Z])=>[et,{color:Z.color.clone(),ground:Z.groundColor?.clone(),power:Z.intensity}]))},e.dataset.palaceFinish="loading";try{let et=Object.fromEntries(await Promise.all(["paving","stone","limewash","lacquer","ceramic"].map(async rt=>{let ct=await i.loadAsync("./textures/guard-pilot/"+rt+".webp");return ct.colorSpace=Ie,ct.wrapS=ct.wrapT=Wn,ct.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),[rt,ct]})));p=Db(H),l.value=p.texture;let Z=H.bounds;u.value.set(Z.x0,Z.z0,1/(Z.x1-Z.x0),1/(Z.z1-Z.z0));for(let[rt,ct]of h)C(rt,ct,et);M=Ub(o),_=!0,S(),e.dataset.palaceMaterialCount=String(h.size),e.dataset.palaceLightPhase=s,f&&new URLSearchParams(location.search).get("preview")==="finish"&&(f.hidden=!1,f.onclick=()=>{x=!x,S()})}catch(et){e.dataset.palaceFinish="fallback",console.warn("Palace surfaces kept in their original finish.",et)}}let N=null;function G(H,Y){if(!_||!x)return;let et=g.moon,Z=Math.round(H/10)*10,rt=Math.round(Y/10)*10;if(N?.[0]===Z&&N?.[1]===rt)return;N=[Z,rt];let[ct,wt,Et]=o.sunAt;if(et.position.set(Z+ct,wt,rt+Et),et.target.position.set(Z,0,rt),et.target.updateMatrixWorld(!0),n.shadowMap.enabled){let zt=et.shadow.camera;zt.left=-17,zt.right=17,zt.bottom=-17,zt.top=17,zt.near=.5,zt.far=57,zt.updateProjectionMatrix(),n.shadowMap.needsUpdate=!0}}function B(H,Y){if(!_||!x)return v;let et=H+":"+Y;if(D.has(et))return D.get(et);let[Z,rt]=p.sample(H,Y),ct=rt*o.lamp,wt=o.guard.map((Et,zt)=>Math.min(1.15,Et*(1-Z*[.235,.218,.193][zt])+ct*[.26,.15,.06][zt]));return D.set(et,wt),wt}function q(){return _&&x?o.plant:"#b7bcc5"}return{register:P,fixture:R,start:w,update:G,tone:B,plantColor:q,isActive:()=>_&&x}}var Fi=Math.PI*2,Qn=2.399963,Yd=[new Rt("#736451"),new Rt("#7e6a56"),new Rt("#6d5f50"),new Rt("#80705f")],Nb=[new Rt("#364c34"),new Rt("#516645"),new Rt("#627250"),new Rt("#455940"),new Rt("#344632"),new Rt("#757c52")],m4=[new Rt("#374f46"),new Rt("#4c6250"),new Rt("#536c56"),new Rt("#3c5647"),new Rt("#30473d")],Zd=[new Rt("#4b6141"),new Rt("#697b48"),new Rt("#566a44"),new Rt("#768455")],Fb=[new Rt("#a96375"),new Rt("#c78191"),new Rt("#e0b0af"),new Rt("#c77b8b")],Ob=[new Rt("#606c50"),new Rt("#738258"),new Rt("#57684c"),new Rt("#8c8d60")],At=(n,t,e)=>new j(n,t,e),Bb=(n,t,e)=>n+(t-n)*e,Jd=(n,t,e)=>n.clone().lerp(t,e);function ji(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function or(n){let t=n|0;return()=>ji(++t)}var $1=[0,0],K1=[0,1],j1=[1,0],kb=[1,1],As=class{constructor(){this.p=[],this.c=[],this.uv=[]}tri(t,e,i,s=Nb[0],r=1,o=$1,a=K1,c=j1){this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z),this.uv.push(...o,...a,...c);for(let l=0;l<3;l++)this.c.push(s.r*r,s.g*r,s.b*r)}quad(t,e,i,s,r,o=1,a=$1,c=K1,l=j1,u=kb){this.tri(t,e,i,r,o,a,c,l),this.tri(i,e,s,r,o,l,c,u)}geom(t=!1){let e=new Ve;if(e.setAttribute("position",new _e(this.p,3)),e.setAttribute("color",new _e(this.c,3)),e.setAttribute("uv",new _e(this.uv,2)),e.computeVertexNormals(),t){let i=e.getAttribute("normal"),s=new Map,r=[];for(let o=0;o<i.count;o++){let a=this.p.slice(3*o,3*o+3).map(c=>Math.round(c*1e5)).join(",");s.has(a)||s.set(a,At(0,0,0)),s.get(a).add(At(i.getX(o),i.getY(o),i.getZ(o))),r.push(a)}for(let o=0;o<i.count;o++){let a=s.get(r[o]).clone().normalize().multiplyScalar(.82);a.addScaledVector(At(i.getX(o),i.getY(o),i.getZ(o)),.18).normalize(),i.setXYZ(o,a.x,a.y,a.z)}i.needsUpdate=!0}return e.computeBoundingBox(),e.computeBoundingSphere(),e}};function Gb(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=or(321);t.lineCap="round";for(let s=0;s<39;s++){let r=(s+.6)/40,o=229-193*r,a=s%3*.74;for(let c of[-1,1]){let l=(29+25*Math.sin(r*Math.PI)-r*18)*(.68+.44*e()),u=64+c*(7+e()*l),h=o-6-e()*(22+22*r),m=Math.floor(192+60*e());t.strokeStyle=`rgba(${m},${m},${Math.round(m*.94)},${.42+e()*.56})`,t.lineWidth=1.36+e()*1.5,t.beginPath(),t.moveTo(64+c*e()*4,o+a),t.quadraticCurveTo(64+c*l*.62,o-4,u,h),t.stroke()}}t.strokeStyle="rgba(151,141,108,.94)",t.lineWidth=1.6,t.beginPath(),t.moveTo(64,239),t.quadraticCurveTo(67,132,64,27),t.stroke();let i=new fn(n);return i.colorSpace=Ie,i.anisotropy=4,i}function Kd(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=or(333);t.fillStyle="#eee6d4",t.fillRect(0,0,n.width,n.height);for(let s=0;s<360;s++){let r=e()*128,o=e()*256,a=8+e()*46;t.strokeStyle=s%4?"#5e4d3852":"#fff9e88a",t.lineWidth=.25+e()*1.55,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+(e()-.5)*5,o+a*.32,r+(e()-.5)*5,o+a*.73,r+(e()-.5)*4,o+a),t.stroke()}let i=new fn(n);return i.colorSpace=Ie,i.wrapS=i.wrapT=Wn,i.anisotropy=4,i}function ta(n,t,e,i,s,r=Yd){let o=t.at(-1).clone().sub(t[0]).normalize(),a=Math.abs(o.y)>.8?At(0,0,1):At(0,1,0),c=[];for(let l=0;l<t.length;l++){let u=t[Math.min(t.length-1,l+1)].clone().sub(t[Math.max(0,l-1)]).normalize(),h=u.clone().cross(a).normalize(),m=u.clone().cross(h).normalize();c.push(Array.from({length:i},(f,x)=>{let _=x*Fi/i,p=e[l]*(.86+.25*ji(s*17+x*11+(l?s:0)));return t[l].clone().addScaledVector(h,p*Math.cos(_)).addScaledVector(m,p*Math.sin(_))}))}for(let l=0;l<c.length-1;l++)for(let u=0;u<i;u++){let h=(u+1)%i,m=r[(s+u*3)%r.length],f=.83+.24*ji(s+u*5),x=u/i,_=(u+1)/i,p=t[l].y*.53,g=t[l+1].y*.53;n.quad(c[l][u],c[l][h],c[l+1][u],c[l+1][h],m,.96+.1*(f-.85),[x,p],[_,p],[x,g],[_,g])}for(let l=0;l<i;l++)n.tri(c.at(-1)[l],c.at(-1)[(l+1)%i],t.at(-1),r[0],.78)}function Q1(n,t,e,i,s,r,o,a,c=!1){let l=a?6:3;for(let u=0;u<l;u++){let h=i+u*Qn+.41*o(),m=Math.cos(h),f=Math.sin(h),x=e*(.48+o()*.68),_=x*(.12+o()*.18),p=t.x+(o()-.5)*e*.35,g=t.y+(o()-.56)*e*.3,A=t.z+(o()-.5)*e*.35,M=x*(.13+o()*.29),v=s[Math.floor(o()*s.length)],D=At(p-m*x*.21,g-M*.28,A-f*x*.21),P=At(p+m*x*.38,g+M*.32,A+f*x*.38),R=At(p+m*x,g+M,A+f*x);if(c){let C=_*1.46,S=(o()-.5)*C*.93,w=At(D.x-f*C*.44,D.y+S*.3,D.z+m*C*.44),N=At(D.x+f*C*.44,D.y-S*.3,D.z-m*C*.44),G=At(P.x-f*C,P.y+S,P.z+m*C),B=At(P.x+f*C,P.y-S,P.z-m*C),q=At(R.x-f*C*.63,R.y+S*.4,R.z+m*C*.63),H=At(R.x+f*C*.63,R.y-S*.4,R.z-m*C*.63);n.quad(w,N,G,B,v,r,[0,0],[1,0],[0,.49],[1,.49]),n.quad(G,B,q,H,v,r,[0,.49],[1,.49],[0,1],[1,1])}else n.quad(D,At(P.x-f*_,P.y-.032,P.z+m*_),At(P.x+f*_,P.y+.018,P.z-m*_),R,v,r),a&&n.tri(D,At(P.x-f*_*.16,P.y+_*.93,P.z+m*_*.16),R,v,r*1.1)}}function Vb(n,t,e,i,s,r,o,a,c=!1){let l=or(o),u=a?c?28:25:c?11:10;for(let h=0;h<u;h++){let m=h*Qn+l()*.7,f=2*l()-1,x=Math.pow(l(),.33),_=Math.sqrt(1-f*f)*x,p=At(t.x+e*Math.cos(m)*_,t.y+i*f*x,t.z+s*Math.sin(m)*_),g=(.155+.25*l())*Math.sqrt(e*s)*1.5;Q1(n,p,g,m,r,.82+.31*((f+1)*.5),l,a,c)}}function $d(n,t,e,i,s,r,o,a=!1){let c=or(r),l=o?8:5,u=new Rt(a?"#c3d6c6":"#d7dbc5"),h=new Rt("#e5dfc9");for(let m=0;m<l;m++){let f=m*Qn+c()*.8,x=Math.cos(f),_=Math.sin(f),p=m===0?0:Math.sqrt(m/l)*(.69+c()*.24),g=t.x+e*x*p,A=t.y+(c()-.53)*i*1.14,M=t.z+s*_*p,v=e*(.51+c()*.32),D=(a?.74:.61)*s*(.52+c()*.51),P=.4+c()*.49,R=-_,C=x,S=i*(.23+c()*.28),w=4,N=3,G=u.clone().lerp(h,.15+.46*c()),B=[];for(let q=0;q<=N;q++){let H=q/N,Y=H*2-1;for(let et=0;et<=w;et++){let Z=et/w,rt=Z*2-1,ct=(1-rt*rt)*S+Math.sin(et*1.77+m*3.1)*.025;B.push([At(g+x*v*rt+R*D*Y*Math.cos(P),A+D*Y*Math.sin(P)+ct,M+_*v*rt+C*D*Y*Math.cos(P)),[m%2?Z:1-Z,H]])}}for(let q=0;q<N;q++)for(let H=0;H<w;H++){let Y=q*(w+1)+H,[et,Z]=B[Y],[rt,ct]=B[Y+1],[wt,Et]=B[Y+w+1],[zt,ut]=B[Y+w+2];n.quad(et,rt,wt,zt,G,.85+.14*Math.sin(m+r),Z,ct,Et,ut)}}}function tg(n){let t=or(n),e=(t()<.5?-1:1)*(.35+t()*.43),i=(t()-.5)*.51,s=[At(0,-.074,0),At(.07*e,.37,.025),At(.25*e,1.1,.18*i),At(-.22*e,1.83,-.27*i),At(.42*e,2.5,i*.56),At(.91*e,3.1,i*.9),At(.65*e,3.62,i),At(.58*e,3.84,i*.76)],r=[],o=[];for(let a=0;a<9;a++){let c=2+Math.min(4,Math.floor(a*.62)),l=s[c].clone(),u=a*Qn+n*.061+(t()-.5)*.55,h=Math.cos(u),m=Math.sin(u),f=Bb(2.07,.75,a/8)*(.74+t()*.36),x=.29+t()*.54,_=At(l.x+h*f*.33,l.y+.13,l.z+m*f*.26),p=At(l.x+h*f*.75,l.y+x*.54,l.z+m*f*.68),g=At(l.x+h*f,l.y+x,l.z+m*f);r.push({pts:[l,_,p,g],r:[.105-a*.0075,.074-a*.005,.037,.009]});for(let A=0;A<4;A++){let M=Jd(_,g,.3+A*.17),v=u+(A%2?1:-1)*(.42+t()*.98),D=.27+t()*.54,P=At(M.x+Math.cos(v)*D,M.y+.14+t()*.25,M.z+Math.sin(v)*D);A%2===0&&r.push({pts:[M,Jd(M,P,.56),P],r:[.031,.02,.005]}),o.push({p:P,rx:.41+t()*.31,ry:.15+t()*.19,rz:.35+t()*.26})}}return o.push({p:At(.56*e,3.94,i),rx:.63,ry:.27,rz:.6}),{pts:s,arms:r,caps:o}}function eg(n,t){let e=new As,i=new As,s=tg(n);ta(e,s.pts,[.255,.204,.167,.136,.111,.075,.042,.016],t?9:5,n);for(let r=0;r<5;r++){let o=r*Fi/5+ji(n)*Fi,a=.43+ji(r+n)*.35,c=At(Math.cos(o)*a,-.025,Math.sin(o)*a);ta(e,[At(0,.27,0),Jd(At(0,.28,0),c,.58),c],[.14,.074,.012],t?6:3,n+r)}for(let[r,o]of s.arms.entries())(t||r%3===0)&&ta(e,o.pts,o.r,t?6:4,n+r);for(let[r,o]of s.caps.entries())$d(i,o.p,o.rx,o.ry,o.rz,n*81+r*19,t);return[e.geom(t),i.geom()]}function Hb(n,t){let e=new As,i=new As,s=or(n),r=(s()-.5)*.49,o=[At(0,-.055,0),At(.045,.76,0),At(r*.53,1.8,.09),At(r*.97,3.14,-.07),At(r,4.35,-.1)];ta(e,o,[.2,.16,.115,.07,.009],t?8:5,n);for(let a=0;a<9;a++){let c=1.05+a*.36,l=Math.pow(1-a/9,.69),u=a<6?4:3;for(let h=0;h<u;h++){let m=a*Qn+h*Fi/u+n*.06,f=(.26+s()*.27)*l,x=Math.cos(m),_=Math.sin(m),p=At(r*(.3+a*.08)+f*x,c+(s()-.5)*.22,f*_);ta(e,[At(r*(.3+a*.08),c-.22,0),p],[.045*l+.014,.008],4,n+h+a),$d(i,p,.32+.44*l,.37+.17*l,.27+.36*l,n*92+a*77+h*23,t,!0)}}return $d(i,At(r,4.23,-.1),.28,.34,.28,n*65,t,!0),[e.geom(t),i.geom()]}function Wb(n,t){let e=new As,i=or(t);if(n==="shrub")for(let s=0;s<7;s++){let r=s*Qn,o=s*.058;Vb(e,At(Math.cos(r)*o,.23+i()*.22,Math.sin(r)*o),.22,.19,.24,Zd,s*98+t,!0)}else{let s=n==="flower";for(let r=0;r<(s?7:11);r++){let o=r*Qn,a=.055+.2*i(),c=Math.cos(o)*a,l=Math.sin(o)*a,u=(s?.32:.126)+i()*(s?.32:.16),h=Math.cos(o),m=Math.sin(o),f=.012+i()*.013,x=At(c,0,l),_=At(c+h*u*.26,u*.56,l+m*u*.26),p=At(c+h*u*.48,u,l+m*u*.48);if(e.quad(x,At(_.x-m*f,_.y,_.z+h*f),At(_.x+m*f,_.y,_.z-h*f),p,Ob[r%4]),s){Q1(e,_,.14,o,Zd,.91,i,!1);for(let g=0;g<6;g++){let A=g*Fi/6+o,M=.035+i()*.025,v=A-.44,D=A+.44,P=At(p.x+Math.cos(v)*M,p.y+.022,p.z+Math.sin(v)*M),R=At(p.x+Math.cos(D)*M,p.y+.021,p.z+Math.sin(D)*M),C=At(p.x+Math.cos(A)*M*1.15,p.y+.031,p.z+Math.sin(A)*M*1.15);e.quad(p,P,R,C,Fb[(t+r+g)%4])}}}}return e.geom()}function ng(n,t,e){let i=new di({vertexColors:!0,side:qe,roughness:.93}),s=new di({map:Gb(),alphaTest:.27,vertexColors:!0,side:qe,roughness:.96}),r=new Ji().loadAsync("./textures/planting-v1/pine-spray.webp").then(p=>(p.colorSpace=Ie,p.anisotropy=4,s.map.dispose(),s.map=p,s.needsUpdate=!0,!0)).catch(()=>!1),o=new di({map:Kd(),vertexColors:!0,roughness:.96});t.register("plain",[i,s,o]);let a=new Map,c=new Map,l=[],u=e?25:19,h=u*u,m=(u+6)**2;function f(p,g,A,M,v){let D=p==="pine"?4:3,P=Math.abs(v|0)%D,R=p+"|"+P+"|"+Math.floor(g/24)+","+Math.floor(A/24);a.has(R)||a.set(R,{kind:p,form:P,spots:[]}),a.get(R).spots.push({x:g,z:A,height:M,index:v})}function x(){let p=new an,g={pine:0,cypress:0,grass:0,shrub:0,flower:0};for(let{kind:A,form:M,spots:v}of a.values()){let D=A+"|"+M,P=A==="pine"||A==="cypress";if(!c.has(D)){let B=A==="pine"?eg:Hb;c.set(D,P?[B(M*127+13,!0),B(M*127+13,!1)]:[[Wb(A,M*127+11)]])}let R=c.get(D),C=[];for(let[B,q]of R.entries()){let H=[];for(let[Y,et]of q.entries()){let Z=new Zi(et,P?Y===0?o:Y===1?s:i:i,v.length);for(let[rt,ct]of v.entries()){let wt=ct.index*733+Math.round(ct.x*23+ct.z*43),Et=P?ct.height/(A==="pine"?4.27:4.49):ct.height;p.position.set(ct.x,P?-.055:.014,ct.z),p.rotation.set(0,ji(wt)*Fi,0),p.scale.set(Et*(.88+.2*ji(wt+18)),Et,Et*(.86+.21*ji(wt+61))),p.updateMatrix(),Z.setMatrixAt(rt,p.matrix)}Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere(),Z.castShadow=e&&P&&(Y===0||B===0),Z.receiveShadow=e,Z.visible=!P||B===1,n.add(Z),H.push(Z)}C.push(H)}g[A]+=v.length;let S=Math.min(...v.map(B=>B.x)),w=Math.max(...v.map(B=>B.x)),N=Math.min(...v.map(B=>B.z)),G=Math.max(...v.map(B=>B.z));l.push({x0:S,x1:w,z0:N,z1:G,list:C,tree:P,near:!1})}return g}function _(p,g,A){for(let M of l){let v=Math.max(M.x0-p,0,p-M.x1),D=Math.max(M.z0-g,0,g-M.z1),P=v*v+D*D;if(M.tree){let R=P<(M.near?m:h);M.near=R;for(let C of M.list[0])C.visible=R;for(let C of M.list[1])C.visible=!R&&P<(A+13)**2}else{let R=P<(e?53:37)**2;for(let C of M.list[0])C.visible=R}}}return{record:f,mount:x,tick:_,ready:r}}function ig(n,t,e,i,s,r,o=1){let a=Math.abs(r|0)%4,c=a*127+13,l=r*733+Math.round(e*23+i*43),u=s/4.27,h=new di({map:Kd(),vertexColors:!0,roughness:.96});t.register("plain",[h]);let[m]=eg(c,!0),f=new Zi(m,h,1),x=new an;x.position.set(e,-.055,i),x.rotation.set(0,ji(l)*Fi,0),x.scale.set(o*u*(.88+.2*ji(l+18)),u,o*u*(.86+.21*ji(l+61))),x.updateMatrix(),f.setMatrixAt(0,x.matrix),f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere(),f.castShadow=!0,f.receiveShadow=!0,n.add(f);let _=tg(c),p=_.caps.filter((M,v)=>v%4===1||v%4===3||v===36).map(M=>({...M,p:M.p.clone(),terminal:!1})),g=_.arms.map(M=>{let v=M.pts.length===4,D=M.pts.at(-1),P=D.clone().sub(M.pts.at(-2)).normalize();return{p:D.clone().addScaledVector(P,.035).add(At(0,.044,0)),tip:D.clone(),rx:v?.48:.35,ry:v?.25:.19,rz:v?.42:.31,terminal:!0}});return{clusters:[...p,...g].map(M=>({...M,p:M.p.applyMatrix4(x.matrix),tip:M.tip?.applyMatrix4(x.matrix)})),scale:u,terminals:g.length}}var vu=null,Mu=null;function sg(n,t,e,i,s,r,o,a=1){let c=new As,l=new As,u=[],h=or(o*131+31),m=(R,C,S,w=!0)=>{u.push({p:At(i+R.x*a,R.y,s+R.z*a),w:C,h:S,phase:Fi*h(),lower:w})},f=(R,C,S=0,w=Yd)=>ta(c,R,C,6,o+S,w),x=e==="ginkgo"?[new Rt("#7f6d54"),new Rt("#78664f"),new Rt("#82775d")]:e==="magnolia"?[new Rt("#867d6a"),new Rt("#7e725e"),new Rt("#8d806b")]:Yd,_=(R,C,S)=>R.clone().lerp(C,S);if(e==="bamboo"){let R=[new Rt("#667b47"),new Rt("#40583b"),new Rt("#828b48")];for(let C=0;C<11;C++){let S=C*Qn+o*.68,w=.19+.56*h(),N=Math.cos(S)*w,G=Math.sin(S)*w,B=r*(.74+.34*h()),q=.38+h()*.38,H=[At(N,-.01,G),At(N+Math.cos(S)*.045,B*.38,G+Math.sin(S)*.062),At(N+Math.cos(S)*q*.46,B*.72,G+Math.sin(S)*q*.46),At(N+Math.cos(S)*q,B,G+Math.sin(S)*q)];f(H,[.046,.043,.039,.013],C,R);for(let Y=2;Y<8;Y++){let et=Y/8,Z=et<.38?_(H[0],H[1],et/.38):et<.72?_(H[1],H[2],(et-.38)/.34):_(H[2],H[3],(et-.72)/.28);if(f([Z.clone().add(At(0,-.021,0)),Z.clone().add(At(0,.026,0))],[.05,.042],C+Y,R),!(Y<4))for(let rt=0;rt<2;rt++){let ct=S+rt*2.7+Y*.87,wt=.23+h()*.4,Et=Z.clone().add(At(Math.cos(ct)*wt,.1+h()*.12,Math.sin(ct)*wt));f([Z,Et],[.01,.002],C+Y+rt,R);for(let zt=0;zt<5;zt++){let ut=_(Z,Et,.34+zt*.15),yt=ct+(zt%2?1:-1)*.92,Nt=Math.cos(yt),ht=Math.sin(yt),Gt=.17+.22*h(),Yt=.021+.012*h(),$t=ut.clone().add(At(Nt*Gt*.42,.056,ht*Gt*.42)),le=ut.clone().add(At(Nt*Gt,-.08*h(),ht*Gt));l.quad(ut,$t.clone().add(At(-ht*Yt,0,Nt*Yt)),$t.clone().add(At(ht*Yt,0,-Nt*Yt)),le,Zd[(zt+C)%4],.94+Y%3*.07)}}}}Mu||(Mu=new di({vertexColors:!0,side:qe,roughness:.89}),t.register("plain",[Mu]));for(let C of[c.geom(!0),l.geom()]){let S=new Zi(C,Mu,1),w=new an;w.position.set(i,0,s),w.updateMatrix(),S.setMatrixAt(0,w.matrix),S.computeBoundingSphere(),S.receiveShadow=!0,n.add(S)}return u}let p=(h()-.52)*.85,g=(h()-.48)*.53,A=e==="sophora",M=A?[At(0,-.045,0),At(-.15,r*.145,.085),At(.04,r*.32,.16),At(.26,r*.52,-.04),At(.14,r*.75,-.16)]:[At(0,-.046,0),At(.09*p,r*.22,.08*g),At(p*.53,r*.53,-g*.48),At(p,r*.79,g*.77),At(p*.83,r*.94,g)],v=A?[new Rt("#605248"),new Rt("#4b423b"),new Rt("#695a49")]:x;f(M,A?[.4,.325,.302,.173,.035]:[.2,.172,.12,.064,.019],0,v);for(let R=0;R<5;R++){let C=R*1.26+o*.42,S=(A?.71:.39)+.34*h(),w=At(Math.cos(C)*S,-.026,Math.sin(C)*S);f([At(0,.19,0),_(M[0],w,.47).add(At(0,.05,0)),w],A?[.24,.104,.015]:[.116,.061,.009],R,v)}if(A){for(let R=0;R<8;R++){let C=o*.61+R*Fi/8+(h()-.5)*.24,S=Math.cos(C),w=Math.sin(C),N=r*(.51+.105*h()),G=.751+.127*h()-.034*S,B=M[R%3===0?1:2],q=(Z,rt)=>At(S*N*Z+.14*Math.sin(R+Z*5),r*rt,w*N*Z-.12*Math.sin(R+Z*4)),H=q(.37,G-.24),Y=q(.71,G-.106),et=q(1,G-.235);f([B,q(.16,G-.38),H,Y,et],[.165+.044*h(),.128,.087,.033,.004],R,v);for(let Z of[-1,1]){let rt=.61+h()*.12,ct=q(rt,G-.101),wt=ct.clone().add(At(-w*.56*Z,.06,S*.56*Z)),Et=et.clone().add(At(-w*.53*Z,-.58-h()*.44,S*.53*Z));f([H,ct,wt,Et],[.073,.056,.034,.005],R+Z,v),m(q(rt,G+.012),1.6+h()*.4,r*(.32+.045*h()),!0),m(Et.clone().add(At(0,-r*(.105+.065*h()),0)),1.21+h()*.46,r*(.5+.14*h()),!1)}m(q(.41,G+.062),1.74+h()*.38,r*.305,!0),m(et.clone().add(At(0,-.24-h()*.21,0)),1.39+h()*.29,r*(.47+.06*h()),!1)}for(let R=0;R<8;R++){let C=o*.61+(R+.5)*Fi/8,S=r*(.31+.075*Math.sin(R*Qn+o));m(At(Math.cos(C)*S,r*(.6+.044*Math.sin(R+o)),Math.sin(C)*S),1.52+h()*.33,r*(.42+.065*h()),!1)}for(let R=0;R<7;R++){let C=R*Qn+o*.275,S=.53+.93*h();m(At(Math.cos(C)*S,r*(.88+.06*h())-.12*S,Math.sin(C)*S),1.59+h()*.7,r*(.3+.055*h()),R<4)}}else if(e==="cypress"){for(let R=0;R<8;R++){let C=R/7,S=r*(.225+.101*R),w=1.19*(1-Math.pow(C,1.35)*.8),N=R>4?3:5;for(let G=0;G<N;G++){let B=o*.4+R*Qn+G*Fi/N,q=w*(.62+.23*h()),H=Math.cos(B),Y=Math.sin(B),et=At(p*.53*C,S-.19,g*C*.48),Z=At(et.x+H*q,S+.03+.26*h(),et.z+Y*q),rt=At(Z.x+H*.13,Z.y+.26+.22*h(),Z.z+Y*.13);f([et,_(et,Z,.54).add(At(0,-.09,0)),Z,rt],[.075-R*.006,.045,.02,.004],R+G,x),m(rt,.69+w*.69,.88+w*.68,R<5&&G%2===0)}}m(At(p*.8,r*.965,g),.76,1.01,!0)}else if(e==="ginkgo"){let R=[new Rt("#716354"),new Rt("#837665"),new Rt("#666050")];for(let C=0;C<10;C++){let S=C*Qn+o*.4+(h()-.5)*.24,w=C/9,N=Math.cos(S),G=Math.sin(S),B=At(p*.4*w,r*(.28+.46*w),g*.31*w),q=(.85+.65*h())*(1-w*.46),H=At(B.x+N*q,r*(.57+.32*w)+.43*h(),B.z+G*q),Y=_(B,H,.52).add(At(N*q*.13,-.09,G*q*.13));f([B,Y,_(Y,H,.6),H],[.108-w*.051,.063,.034,.007],C,R);for(let et of[-1,1]){let Z=_(Y,H,et>0?.68:.39),rt=Z.clone().add(At(-G*.4*et+N*.23,.21+.23*h(),N*.4*et+G*.23));f([Z,_(Z,rt,.45),rt],[.036,.016,.004],C+et,R),m(rt,1.12+.4*h(),.99+.37*h(),et>0&&C<7)}m(H.clone().add(At(0,.15,0)),1.29+.37*h(),1.14+.24*h(),C%2===0)}m(M.at(-1),1.35,1.16,!0)}else if(e==="magnolia"){let R=[new Rt("#7f7868"),new Rt("#837867"),new Rt("#6d644f")];for(let C=0;C<7;C++){let S=o*.62+C*Fi/7+(h()-.5)*.4,w=Math.cos(S),N=Math.sin(S),G=1.48+.65*h(),B=r*(.56+.25*h()),q=At(p*.18,r*(.25+.06*(C%3)),g*.12),H=At(w*G*.39,B-.53,N*G*.39),Y=At(w*G,B,N*G);f([q,_(q,H,.45),H,_(H,Y,.54),Y],[.143-C*.009,.091,.063,.038,.007],C,R);for(let et of[-1,1]){let Z=_(H,Y,et>0?.65:.4),rt=.38+.25*h(),ct=Z.clone().add(At(-N*rt*et+w*.16,.16+.49*h(),w*rt*et+N*.16));f([Z,_(Z,ct,.55),ct],[.037,.021,.004],C+et,R),m(ct,1.18+.43*h(),1.1+.35*h(),et<0)}m(Y.clone().add(At(0,.12,0)),1.48+.43*h(),1.19+.23*h(),!0)}for(let C=0;C<4;C++){let S=C*Qn+o*.14;m(At(Math.cos(S)*.69,r*(.83+.08*h()),Math.sin(S)*.69),1.55+.41*h(),1.2+.22*h(),C%2===0)}}else{let R=[new Rt("#645544"),new Rt("#726353"),new Rt("#655548")];for(let C=0;C<8;C++){let S=o*.52+C*Qn+(h()-.5)*.58,w=Math.cos(S),N=Math.sin(S),G=(1.03+.67*h())*(C%3===0?1.26:1),B=r*(.51+.33*h()),q=At(p*.18,r*(.23+.055*(C%4)),g*.12),H=At(w*G*.42,B-.27,N*G*.42),Y=At(w*G,B,N*G);f([q,_(q,H,.51).add(At(-N*.1,-.1,w*.1)),H,_(H,Y,.6),Y],[.136-C*.007,.097,.061,.033,.005],C,R);for(let et of[-1,1]){let Z=_(H,Y,et>0?.63:.36),rt=.38+.48*h(),ct=Z.clone().add(At(-N*rt*et+w*.23,.02+.45*h(),w*rt*et+N*.23));f([Z,_(Z,ct,.49).add(At(0,-.11,0)),ct],[.037,.023,.004],C+et,R),m(ct,1.15+.4*h(),.88+.39*h(),et>0)}m(Y.clone().add(At(0,.11,0)),1.37+.54*h(),.97+.16*h(),C%2===0)}for(let C=0;C<5;C++){let S=C*Qn+o*.18;m(At(Math.cos(S)*.78,r*(.73+.16*h()),Math.sin(S)*.78),1.3+.54*h(),1.01+.3*h(),C%2===0)}}vu||(vu=new di({map:Kd(),vertexColors:!0,roughness:.97}),t.register("plain",[vu]));let D=new Zi(c.geom(!0),vu,1),P=new an;return P.position.set(i,0,s),P.scale.set(a,1,a),P.updateMatrix(),D.setMatrixAt(0,P.matrix),D.computeBoundingSphere(),D.castShadow=!0,D.receiveShadow=!0,n.add(D),u}var bu=Object.freeze([{label:"\u0421\u043E\u0441\u043D\u0430 \u0438 \u043A\u0438\u0442\u0430\u0439\u0441\u043A\u0430\u044F \u0442\u0443\u044F",x:84.65,z:-309.4,yaw:-.018,pitch:.085},{label:"\u041C\u0430\u0433\u043D\u043E\u043B\u0438\u0438 \u0438 \u0446\u0432\u0435\u0442\u0443\u0449\u0438\u0435 \u044F\u0431\u043B\u043E\u043D\u0438",x:96.35,z:-306.9,yaw:-.018,pitch:.07},{label:"\u041F\u043B\u0430\u043A\u0443\u0447\u0430\u044F \u0441\u043E\u0444\u043E\u0440\u0430 \u0438 \u0431\u0430\u043C\u0431\u0443\u043A",x:114,z:-308.32,yaw:.38,pitch:.092},{label:"\u0413\u0438\u043D\u043A\u0433\u043E \u0438 \u0446\u0432\u0435\u0442\u0443\u0449\u0430\u044F \u044F\u0431\u043B\u043E\u043D\u044F",x:105.4,z:-305.15,yaw:-.016,pitch:.086},{label:"\u041D\u043E\u0432\u044B\u0435 \u043F\u043E\u0441\u0430\u0434\u043A\u0438 \u2022 \u0441\u043E\u0441\u043D\u0430",x:153.8,z:-307,yaw:.883,pitch:.095},{label:"\u041D\u043E\u0432\u044B\u0435 \u043F\u043E\u0441\u0430\u0434\u043A\u0438 \u2022 \u043A\u0438\u0442\u0430\u0439\u0441\u043A\u0430\u044F \u0442\u0443\u044F",x:155.5,z:-298,yaw:1.555,pitch:.115},{label:"\u041D\u043E\u0432\u044B\u0435 \u043F\u043E\u0441\u0430\u0434\u043A\u0438 \u2022 \u043F\u043B\u0430\u043A\u0443\u0447\u0430\u044F \u0441\u043E\u0444\u043E\u0440\u0430",x:176.8,z:-303.6,yaw:0,pitch:.105},{label:"\u041D\u043E\u0432\u044B\u0435 \u043F\u043E\u0441\u0430\u0434\u043A\u0438 \u2022 \u043C\u0430\u0433\u043D\u043E\u043B\u0438\u044F",x:198,z:-305.45,yaw:0,pitch:.092},{label:"\u041D\u043E\u0432\u044B\u0435 \u043F\u043E\u0441\u0430\u0434\u043A\u0438 \u2022 \u0446\u0432\u0435\u0442\u0443\u0449\u0430\u044F \u044F\u0431\u043B\u043E\u043D\u044F",x:192.3,z:-308.4,yaw:3.261,pitch:.092},{label:"\u041D\u043E\u0432\u044B\u0435 \u043F\u043E\u0441\u0430\u0434\u043A\u0438 \u2022 \u0433\u0438\u043D\u043A\u0433\u043E",x:202.5,z:-314.1,yaw:3.288,pitch:.12}]),jd=[["pine",87.5,-316.3,4.35,2],["pine",69.7,-317.8,4.05,3],["cypress",83.9,-319.1,5.43,8],["cypress",91,-358,5.62,21],["cypress",130.55,-334,5.63,23],["magnolia",91.55,-316.85,4.33,9],["magnolia",118.3,-316.8,4.4,21],["crabapple",101.85,-317,4.62,14],["crabapple",105.79,-318.2,3.83,33],["sophora",110.9,-314.93,5.06,22],["sophora",126.2,-322.72,5.1,31],["ginkgo",106.03,-313,5.28,23],["ginkgo",121.91,-320,5.6,25],["bamboo",115.7,-318.9,3.55,27],["bamboo",120.3,-319,3.45,22],["bamboo",90.4,-319.9,3.39,29],["peony",95.38,-315.42,.96,31],["peony",96.27,-315.73,.8,34],["peony",99.63,-315.93,.85,37],["peony",98.91,-315.77,.82,43],["peony",90.15,-315.85,.88,46],["peony",101.45,-315.87,.88,49],["peony",112.24,-317.08,.9,51],["peony",113.1,-317.19,.88,54],["peony",89.65,-319.37,.79,61],["peony",97.05,-318.77,.89,65],["pine",145.3,-314,4.78,36,1.31],["cypress",146.1,-298.15,5.67,82,1.29],["sophora",176.8,-314.4,5.37,44,1.3],["magnolia",198,-315.55,4.65,79,1.28],["crabapple",193.45,-298.8,4.88,51,1.26],["ginkgo",204,-303.9,5.8,62,1.27]],Xb={pine:"\u0421\u043E\u0441\u043D\u0430",cypress:"\u041A\u0438\u0442\u0430\u0439\u0441\u043A\u0430\u044F \u0442\u0443\u044F",sophora:"\u041F\u043B\u0430\u043A\u0443\u0447\u0430\u044F \u0441\u043E\u0444\u043E\u0440\u0430",magnolia:"\u041C\u0430\u0433\u043D\u043E\u043B\u0438\u044F",crabapple:"\u0414\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u0430\u044F \u044F\u0431\u043B\u043E\u043D\u044F",ginkgo:"\u0413\u0438\u043D\u043A\u0433\u043E",bamboo:"\u0411\u0430\u043C\u0431\u0443\u043A",peony:"\u041F\u0438\u043E\u043D"},rg={cypress:["evergreen",0],sophora:["evergreen",1],crabapple:["flowers",0],magnolia:["flowers",1],ginkgo:["ginkgo",0],peony:["ginkgo",1]},qb=Math.PI*2,og=2.399963,Yb={pine:["#c4d2ad","#a6b993","#b9cc9e"],cypress:["#adc0a1","#9aae91","#b5c29b"],ginkgo:["#e1cc91","#c9bc73","#dacf8f"],magnolia:["#dddcc3","#c5cbb4","#ddd9c8"],crabapple:["#dfc5cc","#c5b2b1","#dbc8c5"],peony:["#ead7dd","#d4c3ce","#e6d3db"]},Zb={pine:["#b8c68c","#9bb679","#aec487"],cypress:["#a4bd90","#91aa83","#aab87f"],ginkgo:["#e4c15f","#cfad58","#e8c473"],magnolia:["#dfdbc3","#c1ccac","#ddd8be"],crabapple:["#edb9c9","#c9a1ab","#deb4bb"],sophora:["#809874","#5d7967","#6d866f"]};function ag(n,t,e=.07){let i=new Un(n,t,3,2),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)/n*2,a=s.getY(r)/t*2;s.setZ(r,t*(e*(1-o*o)-.062*a*a)),s.setY(r,s.getY(r)+t*.055*Math.sin(o*2.7))}return i.computeVertexNormals(),i}function Jb(n,t,e=-1,i=0){let s=n==="pine"?16:4,r=qb/s,o=t+i,a=Math.atan2(Math.sin(o-e*r),Math.cos(o-e*r));return e>=0&&Math.abs(a)<=r*.5+.02?e:(Math.round(o/r)%s+s)%s}function $b(n,t){let e=n==="pine",i=e?"pine"+(t>>3):rg[n][0],s=e?t%8:t,r=s%4,o=e?Math.floor(s/4):rg[n][1],a=.75/1536,c=.75/(e?448:552);return{page:i,x:r/4+a,y:(1-o)/2+c,w:.25-2*a,h:.5-2*c}}function cg(n,t,e){for(let i=0;i<n.count;i++)n.setXY(i,e.x+t[i*2]*e.w,e.y+t[i*2+1]*e.h);n.needsUpdate=!0}function Kb(n){n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
   #ifdef USE_MAP
    vec4 leafSample=texture2D(map,vMapUv);
    float hi=max(max(leafSample.r,leafSample.g),leafSample.b);
    float lo=min(min(leafSample.r,leafSample.g),leafSample.b);
    float pale=(1.0-smoothstep(0.055,0.175,hi-lo))*smoothstep(0.30,0.58,hi);
    float fringe=pale*(1.0-smoothstep(0.83,0.97,leafSample.a));
    leafSample.a*=1.0-0.31*fringe;
    leafSample.rgb*=mix(vec3(1.0),vec3(0.68,0.76,0.65),fringe);
    diffuseColor*=leafSample;
   #endif
  `)},n.customProgramCacheKey=()=>"peony-matte-v1"}function jb(n){n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
   #ifdef USE_MAP
    vec4 leafSample=texture2D(map,vMapUv);
    float yellowPeak=max(leafSample.r,leafSample.g);
    float blueRatio=leafSample.b/max(yellowPeak,0.001);
    float paper=smoothstep(0.48,0.72,blueRatio)*smoothstep(0.43,0.73,yellowPeak);
    float cutout=paper*(1.0-smoothstep(0.87,0.99,leafSample.a));
    leafSample.a*=1.0-0.44*cutout;
    leafSample.rgb*=mix(vec3(1.0),vec3(0.75,0.79,0.52),cutout);
    diffuseColor*=leafSample;
   #endif
  `)},n.customProgramCacheKey=()=>"ginkgo-matte-v1"}function lg(n,t,e){let i=new An,s=new Ji,r=[],o={};n.add(i);let a={},c={};for(let[f,x,_,p,g,A=1]of jd){let M=A>1;M&&(c[f]=(c[f]||0)+1),a[f]=(a[f]||0)+1;let v=[];if(f==="pine"){let D=ig(i,t,x,_,p,g,A);v=D.clusters.map((P,R)=>({p:P.p,w:(P.rx*(P.terminal?1.85:2.66)+P.rz*.48)*D.scale,h:(P.ry*.72+(P.terminal?.44:.75))*D.scale,phase:.71*R,lower:!P.terminal}))}else if(f==="peony")for(let D=0;D<5;D++){let P=og*D+g*.32,R=.11+.29*Math.sqrt(D/5);v.push({p:new j(x+Math.cos(P)*R,p*(.25+.065*D),_+Math.sin(P)*R),w:p*.78,h:p*.67,phase:P,lower:!1})}else v=sg(i,t,f,x,_,p,g,A);if(M){let D=[...v],P=f==="sophora"||f==="pine"?4:3;for(let R=2;R<D.length;R+=P){let C=D[R],S=Math.atan2(C.p.z-_,C.p.x-x),w=R*og;v.push({p:new j(x+(C.p.x-x)*.78-Math.sin(S)*.23*Math.sin(w),C.p.y+.07+.14*Math.sin(w),_+(C.p.z-_)*.78+Math.cos(S)*.23*Math.sin(w)),w:C.w*.84,h:C.h*.86,phase:C.phase+w,lower:!1})}for(let R of v)R.w*=1.125,R.h*=1.062}for(let[D,P]of v.entries()){let R=new Rt(M?Zb[f][(D+g)%3]:f==="sophora"?D%4===0?"#889d7a":D%4===1?"#6c836c":"#789077":Yb[f][(D+g)%3]),C=new qn({color:R.clone(),alphaTest:f==="peony"?.57:f==="ginkgo"?.55:f==="sophora"?.23:.27,toneMapped:!1,side:qe});f==="peony"&&Kb(C),f==="ginkgo"&&jb(C);let S=new Re(ag(P.w,P.h),C);S.position.copy(P.p),S.rotation.order="YXZ",S.visible=!1,i.add(S);let w=null,N=null;P.lower&&(w=new Re(ag(P.w*.74,P.h*.85,.04),C),w.position.copy(P.p),w.position.y-=P.h*.22,w.rotation.order="YXZ",w.rotation.set(-1.06,(D*3+g)%19*.36,.06*Math.sin(D)),w.visible=!1,i.add(w),N=w.geometry.attributes.uv.array.slice()),r.push({kind:f,...P,mesh:S,m:C,c:R,underneath:w,uv2:N,raw:S.geometry.attributes.uv.array.slice(),k:-1})}}let l=Promise.all([["pine0","../pine-trial-v1/needles-0.webp"],["pine1","../pine-trial-v1/needles-1.webp"],...["evergreen","flowers","ginkgo"].map(f=>[f,f+".webp"])].map(([f,x])=>s.loadAsync("./textures/garden-variety-v1/"+x).then(_=>{_.colorSpace=Ie,_.anisotropy=4,o[f]=_}))).then(()=>(e.dataset.gardenVariety="ready",e.dataset.gardenPlants=JSON.stringify(a),e.dataset.gardenMatureTrees=JSON.stringify(c),e.dataset.gardenCrownLayers=JSON.stringify(r.reduce((f,x)=>(f[x.kind]=(f[x.kind]||0)+1,f),{})),!0),()=>(e.dataset.gardenVariety="missing",!1));function u(f){if(!o.pine0||!o.pine1||!o.flowers||!o.evergreen||!o.ginkgo)return;let x=f.position.x,_=f.position.z;for(let p of r){let g=p.p,A=x-g.x,M=_-g.z,v=A*A+M*M,D=v<55*55;if(p.mesh.visible=D,p.underneath&&(p.underneath.visible=D),!D)continue;let P=Math.atan2(A,M),R=Math.atan2(f.position.y-g.y,Math.max(.7,Math.sqrt(v)));p.mesh.rotation.set(-Math.max(-.42,Math.min(.42,R)),P,.08*Math.sin(p.phase));let C=t.tone(g.x,g.z);p.m.color.setRGB(p.c.r*C[0],p.c.g*C[1],p.c.b*C[2]);let S=Jb(p.kind,P,p.k,p.phase);if(p.k===S)continue;let w=$b(p.kind,S);p.m.map||(p.m.needsUpdate=!0),p.m.map=o[w.page],cg(p.mesh.geometry.attributes.uv,p.raw,w),p.underneath&&cg(p.underneath.geometry.attributes.uv,p.uv2,w),p.k=S}}function h(f,x){return jd.every(([_,p,g,A,M,v=1])=>_==="peony"||Math.hypot(p-f,g-x)>(_==="bamboo"?.31:_==="sophora"?.55*v:.37*v))}function m(f,x){let _=3.1,p=null;for(let[g,A,M]of jd){let v=Math.hypot(A-f,M-x);v<_&&(_=v,p=Xb[g])}return p}return{ready:l,tick:u,clear:h,nearLabel:m}}var Oi=.16,Qd=3.54,Qb=n=>n.pavilion?1.14:.68;function ug(n){let t=Pc(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=Qb(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function ea(){return{v:[],idx:[],uv:[]}}function Zr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var hg=([n,t,e])=>[n/2.5,-e/2.5];function fg(n){let t=ug(n),e={top:ea(),underside:ea(),fascia:ea()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(h,m,f,x=0)=>[r+i*h-s*m,Qd+f-x,o+s*h+i*m],u=0;for(let h=1;h<t.length;h++){let[m,f]=t[h-1],[x,_]=t[h],p=u;u+=Math.hypot(x-m,_-f);let g=M=>[l(a,m,f,M),l(a,x,_,M),l(c,x,_,M),l(c,m,f,M)],A=[[a/2.5,p/2.5],[a/2.5,u/2.5],[c/2.5,u/2.5],[c/2.5,p/2.5]];Zr(e.top,g(0),A),Zr(e.underside,g(Oi),A,!0);for(let[M,v,D]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])v||Zr(e.fascia,[l(M,m,f),l(M,x,_),l(M,x,_,Oi),l(M,m,f,Oi)],[[m,f],[x,_],[x,_-Oi],[m,f-Oi]],D)}for(let h of[0,t.length-1]){let[m,f]=t[h];Zr(e.fascia,[l(a,m,f),l(c,m,f),l(c,m,f,Oi),l(a,m,f,Oi)],[[a,0],[c,0],[c,-Oi],[a,-Oi]],h!==0)}return e}function dg({x:n,z:t,r:e,arms:i}){let s={top:ea(),underside:ea(),fascia:ea()},r=[n,Qd+.68,t],o=c=>[c[0],c[1]-Oi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,u]]of a.entries()){let h=i[c],m=h?ug({w:h}):[[-e,0],[e,0]];m[0][0]>-e+.001&&m.unshift([-e,0]),m.at(-1)[0]<e-.001&&m.push([e,0]);let f=m.map(([x,_])=>[n+l*e+u*x,Qd+_,t+u*e-l*x]);for(let x=1;x<f.length;x++){let _=f[x-1],p=f[x],g=[_,p,r];Zr(s.top,g,g.map(hg)),Zr(s.underside,g.map(o),g.map(hg),!0),(!h||m[x-1][0]<-h-.745||m[x][0]>h+.745)&&Zr(s.fascia,[_,o(_),o(p),p],[[0,0],[0,Oi],[1,Oi],[1,0]])}}return s}function Ic(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],h=(l+u)/2,m=null;for(let f=1;f<=s.length;f++){let x=(s[f-1]+s[f])/2,_=f<s.length&&n.some(p=>a(x,h,p))&&!t.some(p=>a(x,h,p));_&&m===null&&(m=s[f-1]),!_&&m!==null&&(o.push({x0:m,x1:s[f-1],z0:l,z1:u}),m=null)}}return o}function pg(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:h,shutGate:m,door:f,streetLamp:x,galleryLamp:_,ladiesStyle:p,guardModel:g,red:A,plinth:M,pavingMat:v,scene:D,addGardenPondLife:P,fullTrees:R,rockShape:C,finish:S,planting:w}=n,N=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),G=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),B=v,q=r("#aa9f89",o,.89),H=r("#d0c3a6",o,.86),Y=r("#874e42",o,.96),et=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),Z=r("#bb674a",a,.76),rt=r("#534731",o,.86),ct=r("#8e7042",a,.72),wt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Et=r("#8f7045",o,.84),zt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),ut=r("#2d2424",a,.96),yt=r("#674d3d",a,.92),Nt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),ht=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Gt=r("#4d4438",a,1),Yt=["#455c45","#54684c","#69765a","#747851"].map(b=>r(b,null,1)),$t=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),le=(b,E,L,k)=>{let W=[],J=[];for(let st of Ic(b,E)){let nt=W.length/3;W.push(st.x0,L,st.z0,st.x0,L,st.z1,st.x1,L,st.z0,st.x1,L,st.z1),J.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}W.length&&s(W,J,k)},we=he.water.map(b=>b.b),be=he.paths.concat(he.courts.filter(b=>b.style!=="garden").map(b=>b.b)),$=[...he.reserves,...we,...he.lawns],$e=Ic(be,[...$,...he.formal.paving]),ve=r("#696b6c",B.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});if(S){let b={paving:[ve],stone:[q,H],oxide:[Y],lacquer:[et,Z],timber:[yt,wt,ct,ut,Gt],coolWood:[Nt],slate:[rt,Et],glazed:[zt],grass:[N,G],plain:[...Yt,$t]};for(let[E,L]of Object.entries(b))S.register(E,L);S.fixture(ht)}le($e,[],-.008,B),le(he.formal.paving,$,-.009,ve),le(he.thresholds.flatMap(b=>b.line.slice(1).map(([E,L],k)=>{let[W,J]=b.line[k];return{x0:Math.min(E,W)-(E===W?1.31:0),x1:Math.max(E,W)+(E===W?1.31:0),z0:Math.min(L,J)-(L===J?1.31:0),z1:Math.max(L,J)+(L===J?1.31:0)}})),[],.001,B),le(he.lawns,he.reserves,-.017,G),le([rl],[...he.reserves,...we],-.057,N);let Zt=(b,E,L,k,W,J,st,nt)=>{let pt=Math.hypot(L-b,k-E);pt>.005&&t((b+L)/2,st+W/2,(E+k)/2,pt,W,J,nt,Math.atan2(E-k,L-b))};function te(b){let E=b.h>5,L=b.h,k=b.d;if(Zt(b.x,b.z,b.a,b.b,L-.5,k,.02,Y),Zt(b.x,b.z,b.a,b.b,E?1.16:.65,k+.18,.02,q),Zt(b.x,b.z,b.a,b.b,.13,k+.26,L-.61,yt),Zt(b.x,b.z,b.a,b.b,E?.38:.19,k+.49,L-.45,rt),E){let W=Math.max(1,Math.ceil(Math.hypot(b.a-b.x,b.b-b.z)/18));for(let J=0;J<W;J++){let st=(J+.52)/W,nt=b.x+(b.a-b.x)*st,pt=b.z+(b.b-b.z)*st;t(nt,L-.16,pt,.94,.33,.94,Y)}}}for(let b of he.walls)b.umen||te(b);let de=he.reserves,re=[...new Set(de.flatMap(b=>[b.x0,b.x1]))].sort((b,E)=>b-E),ge=[...new Set(de.flatMap(b=>[b.z0,b.z1]))].sort((b,E)=>b-E),He=(b,E)=>de.some(L=>b>L.x0&&b<L.x1&&E>L.z0&&E<L.z1);function X(b,E,L,k){let W=[];for(let{line:st}of he.thresholds)for(let nt=1;nt<st.length;nt++){let[pt,dt]=st[nt-1],[gt,xt]=st[nt];k&&pt===gt&&Math.min(dt,xt)<=b&&Math.max(dt,xt)>=b&&W.push(pt),!k&&dt===xt&&Math.min(pt,gt)<=b&&Math.max(pt,gt)>=b&&W.push(dt)}let J=E;for(let st of W.filter(nt=>nt>E-1.6&&nt<L+1.6).sort((nt,pt)=>nt-pt)){let nt=Math.min(L,st-1.72);nt>J&&(k?Zt(J,b,nt,b,2.4,.51,0,Y):Zt(b,J,b,nt,2.4,.51,0,Y)),J=Math.max(J,st+1.72)}L>J&&(k?(Zt(J,b,L,b,2.4,.51,0,Y),Zt(J,b,L,b,.17,.73,2.42,rt)):(Zt(b,J,b,L,2.4,.51,0,Y),Zt(b,J,b,L,.17,.73,2.42,rt)))}for(let b of re)for(let E=1;E<ge.length;E++){let L=ge[E-1],k=ge[E],W=(L+k)/2;He(b-.01,W)!==He(b+.01,W)&&X(b,L,k,!1)}for(let b of ge)for(let E=1;E<re.length;E++){let L=re[E-1],k=re[E],W=(L+k)/2;He(W,b-.01)!==He(W,b+.01)&&X(b,L,k,!0)}function z(b,E,L,k,W,J,st,nt=0,pt=!1,dt=!1){let gt=k*.5;for(let xt of[-1,1]){let Lt=gt+.67,Ut=gt*.44,St=(De,Be)=>[b+Math.sin(nt)*xt*De,Be,E+Math.cos(nt)*xt*De],[Ft,Mt,Ot]=St((Lt+Ut)/2,W+J*.26),[Vt,Xt,Le]=St(Ut/2,W+J*.76);e(Ft,Mt,Ot,L+1.6,.24,Math.hypot(Lt-Ut,J*.52)+.08,st,nt,u,xt*Math.atan2(J*.52,Lt-Ut)),e(Vt,Xt,Le,L+.98,.24,Math.hypot(Ut,J*.48)+.09,st,nt,u,xt*Math.atan2(J*.48,Ut));let[pe,Se,Oe]=St(Lt-.03,W+.045);if(t(pe,Se,Oe,L+1.63,.18,.17,ct,nt),pt){let De=Math.max(8,Math.min(96,Math.ceil(L/1.05)));for(let Be=0;Be<De;Be++){let Ke=(Be+.5-De/2)*(L+.7)/De,Pn=Math.cos(nt)*Ke,Kr=-Math.sin(nt)*Ke;e(Ft+Pn,Mt+.13,Ot+Kr,.055,.04,Math.hypot(Lt-Ut,J*.52),Et,nt,u,xt*Math.atan2(J*.52,Lt-Ut)),e(Vt+Pn,W+J*.76+.13,Le+Kr,.055,.04,Math.hypot(Ut,J*.48),Et,nt,u,xt*Math.atan2(J*.48,Ut))}}for(let De of[-1,1]){let Be=pe+De*(L+.98)*.5*Math.cos(nt),Ke=Oe-De*(L+.98)*.5*Math.sin(nt);e(Be,W+.225,Ke,.52,.22,.33,ct,nt,u,0,.24*De)}}if(t(b,W+J+.12,E,L+1.12,.24,.25,ct,nt),dt){let xt=Math.cos(nt),Lt=Math.sin(nt);for(let Ut of[-1,1]){let St=Ut*(L*.5-.045),Ft=[],Mt=[];for(let[Vt,Xt]of[[-gt,-.17],[gt,-.17],[gt,.14*J],[gt*.44,.52*J],[0,J],[-gt*.44,.52*J],[-gt,.14*J]])Ft.push(b+St*xt+Vt*Lt,W+Xt,E-St*Lt+Vt*xt),Mt.push((Vt+gt)/3,(Xt+.17)/3);let Ot=[];for(let Vt=1;Vt<6;Vt++)Ot.push(...Ut>0?[0,Vt+1,Vt]:[0,Vt,Vt+1]);s(Ft,Ot,et,Mt)}}}function lt(b,E,L,k,W){Zt(b,E,L,k,.16,.28,W+.71,H),Zt(b,E,L,k,.14,.27,W+.1,q);let J=Math.max(1,Math.ceil(Math.hypot(L-b,k-E)/3.2));for(let st=0;st<=J;st++){let nt=st/J,pt=b+(L-b)*nt,dt=E+(k-E)*nt;t(pt,W+.43,dt,.21,.84,.21,H),t(pt,W+.88,dt,.28,.14,.28,q)}}for(let b of he.terraces){let{top:E,h:L,ramps:k}=b,W=(E.x0+E.x1)/2,J=(E.z0+E.z1)/2,st=E.x1-E.x0,nt=E.z1-E.z0,pt=b.id.startsWith("outer");for(let dt=0;dt<3;dt++){let gt=(2-dt)*(pt?1.18:.32),xt=(dt+.5)*L/3;if(t(W,xt,J,st+gt,L/3-.016,nt+gt,pt||dt===1?H:q),pt)for(let Lt of[-1,1]){let Ut=J+Lt*(nt+gt)*.5,St=W+Lt*(st+gt)*.5;Zt(W-(st+gt)*.5,Ut,W+(st+gt)*.5,Ut,.112,.24,xt+L/6-.09,q),Zt(St,J-(nt+gt)*.5,St,J+(nt+gt)*.5,.112,.24,xt+L/6-.09,q);for(let Ft=0;Ft<Math.floor(st/4.2);Ft++){let Mt=W-st*.47+(Ft+.5)*4.2;t(Mt,xt-.08,Ut+Lt*.021,3.54,.43,.06,H),t(Mt,xt-.3,Ut+Lt*.04,3.68,.041,.086,q)}}}le([E],[],L+.012,B);for(let dt of[E.x0+.14,E.x1-.14])lt(dt,E.z0+.12,dt,E.z1-.12,L);for(let{face:dt,b:gt}of k){let xt=dt==="s"?E.z1-.13:E.z0+.13;lt(E.x0+.13,xt,gt.x0-.15,xt,L),lt(gt.x1+.15,xt,E.x1-.13,xt,L);let Lt=gt.z1-gt.z0,Ut=Math.ceil(L/.155);for(let Ft=0;Ft<Ut;Ft++){let Mt=(Ft+.5)/Ut,Ot=(Ft+1)*L/Ut,Vt=dt==="s"?gt.z1-Mt*Lt:gt.z0+Mt*Lt;t(W,Ot/2,Vt,gt.x1-gt.x0,Ot,Lt/Ut-.014,H)}for(let Ft of[gt.x0+.09,gt.x1-.09]){let Mt=(dt==="s"?1:-1)*Math.atan2(L,Lt);e(Ft,L/2+.63,(gt.z0+gt.z1)/2,.23,.17,Math.hypot(L,Lt),H,0,u,Mt);for(let Ot=0;Ot<5;Ot++){let Vt=Ot/5,Xt=dt==="s"?gt.z1-Vt*Lt:gt.z0+Vt*Lt;t(Ft,Vt*L+.29,Xt,.21,.6,.21,q)}}let St=dt==="s"?gt.z1+1.5:gt.z0-1.5;for(let Ft of[-1,1])g([W,St,dt==="s"?0:Math.PI,1],Ft,{id:"formal-"+W+":"+St})}for(let{face:dt,b:gt}of b.joins||[]){let xt=dt==="s"?E.z1-.13:E.z0+.13;lt(E.x0+.13,xt,gt.x0-.15,xt,L),lt(gt.x1+.15,xt,E.x1-.13,xt,L)}}for(let{b,h0:E,h1:L}of he.formal.links){let k=b.x1-b.x0,W=(b.x0+b.x1)*.5,J=Math.max(1,Math.ceil(Math.abs(L-E)/.145)),st=(b.z1-b.z0)/J;for(let nt=0;nt<J;nt++){let pt=E+(L-E)*(nt+.5)/J,dt=b.z0+(nt+.5)*st;t(W,pt*.5-.028,dt,k,pt+.008,st-.003,H),le([{x0:b.x0+.09,x1:b.x1-.09,z0:dt-st*.5+.002,z1:dt+st*.5-.002}],[],pt+.012,B)}for(let nt of[b.x0+.12,b.x1-.12]){let pt=L-E,dt=b.z1-b.z0,gt=-Math.atan2(pt,dt);e(nt,(E+L)*.5+.81,(b.z0+b.z1)*.5,.24,.135,Math.hypot(dt,pt),H,0,u,gt);let xt=Math.ceil(dt/2.5);for(let Lt=0;Lt<=xt;Lt++){let Ut=Lt/xt,St=b.z0+Ut*dt,Ft=E+Ut*pt;t(nt,Ft+.412,St,.24,.808,.24,H),t(nt,Ft+.9,St,.3,.13,.3,q)}}}let{level:mt,segments:Ct,stairs:vt,corners:Kt}=he.patrol,Dt=r("#a78369",o,.91),Bt=r("#b7a08a",o,.82),ce=(b,E,L,k,W,J=.31)=>Zt(b,E,L,k,.128,J,W,Bt),Tt=(b,E,L)=>b.axis==="x"?[E,b.wall+b.inward*L]:[b.wall+b.inward*L,E],jt=(b,E,L,k)=>t((b.x0+b.x1)*.5,E,(b.z0+b.z1)*.5,b.x1-b.x0,L,b.z1-b.z0,k),xe=(b,E,L,k,W=!1)=>{if(L-E<.08)return;let J=Tt(b,E,k),st=Tt(b,L,k);Zt(...J,...st,W?.68:.76,W?.44:.35,mt,Y),ce(...J,...st,mt+(W?.68:.76),W?.57:.43)};for(let b of Ct){let{lo:E,hi:L,b:k}=b;jt(k,mt-.12,.237,Dt),xe(b,E-1.58,L+1.58,-1.55,!0);for(let J=E+1.8;J<L-.6;J+=3.05){let[st,nt]=Tt(b,J,-1.55),pt=b.axis==="x";t(st,mt+.91,nt,pt?1.26:.51,.46,pt?.51:1.26,Y),t(st,mt+1.16,nt,pt?1.35:.6,.105,pt?.6:1.35,Bt)}let W=E+1.56;for(let J of vt.filter(st=>st.wall===b.wall&&st.axis===b.axis).sort((st,nt)=>st.t-nt.t))xe(b,W,J.t-2.13,1.55),W=J.t+2.13;xe(b,W,L-1.56,1.55);for(let J=E+11;J<L-6;J+=29){let[st,nt]=Tt(b,J,1.53);x(st,nt,mt)}}le(Ct.map(b=>b.b),[],mt+.012,B);for(let b of vt){let{t:E,axis:L,inward:k,run:W,landing:J}=b,st=(Mt,Ot)=>Tt(b,E+Mt,Ot),nt=L==="x";jt(J,mt/2-.022,mt,Y),le([J],[...Ct.map(Mt=>Mt.b)],mt+.012,B);let pt=58,dt=20/pt,gt=mt/pt;for(let Mt=0;Mt<pt;Mt++){let Ot=gt*(Mt+1),Vt=23.74-(Mt+.5)*dt,[Xt,Le]=st(0,Vt),[pe,Se]=st(0,Vt+dt*.4);t(Xt,Ot*.5-.041,Le,nt?4.25:dt-.004,Ot+.08,nt?dt-.004:4.25,Dt),t(pe,Ot-.022,Se,nt?4.255:.059,.059,nt?.059:4.255,Bt)}for(let Mt of[-2.08,2.08]){let[Ot,Vt]=st(Mt,13.74),Xt=Math.atan2(mt,20)*k,Le=nt?0:Math.PI/2;e(Ot,mt*.5+.39,Vt,.39,.73,Math.hypot(20,mt)+.12,Y,Le,u,Xt),e(Ot,mt*.5+.78,Vt,.5,.13,Math.hypot(20,mt)+.12,Bt,Le,u,Xt);let pe=st(Mt,1.31),Se=st(Mt,3.75);Zt(...pe,...Se,.76,.37,mt,Y),ce(...pe,...Se,mt+.76,.47);for(let[Oe,De]of[[23.78,0],[3.74,mt]]){let[Be,Ke]=st(Mt,Oe);t(Be,De+.54,Ke,.6,1.07,.59,H),t(Be,De+1.102,Ke,.7,.136,.69,Bt)}}let[xt,Lt]=st(0,25.25),Ut=nt?k>0?0:Math.PI:k>0?Math.PI/2:-Math.PI/2;for(let Mt of[-1,1])g([xt,Lt,Ut,1],Mt,{id:"wall-"+b.id});let[St,Ft]=st(0,27.5);le([{x0:St-(nt?5:3.75),z0:Ft-(nt?3.75:5),x1:St+(nt?5:3.75),z1:Ft+(nt?3.75:5)}],[],.018,B)}for(let{x:b,z:E}of Kt){for(let L of[-2.11,2.11])for(let k of[-2.11,2.11])t(b+L,mt+.22,E+k,.66,.42,.66,H),i(b+L,mt+1.85,E+k,.21,3.37,Z);t(b,mt+3.46,E,5.25,.25,5.25,ct),z(b,E,5.98,5.52,mt+3.65,1.33,zt,0,!0),z(b,E,4,3.76,mt+4.9,1.21,zt,Math.PI/2)}for(let b of he.halls){let{x:E,z:L,w:k,d:W,kind:J}=b,st=J==="royal",nt=J==="tower",pt=J==="ladies",dt=b.base||0,gt=dt+(st?1.05:nt?3.5:pt?.43:.32);if(nt){t(E,3.36,L,k,6.73,W,Y),t(E,.45,L,k+.32,.91,W+.32,q);continue}let xt=b.id==="outer-middle",Lt=b.id==="outer-north",Ut=b.id==="outer-south",St=xt?5.8:Lt?7.4:b.monument?9.8:st?5.1:nt?5:3.34;t(E,(gt+dt)*.5-.04,L,k+1.56,gt-dt,W+1.55,q),t(E,gt+St*.5,L,k-.95,St,W-.95,et);let Ft=Math.min(15,Math.max(3,Math.floor(k/(b.monument?8:st?5.5:3.5)))|1);for(let Mt of[-1,1]){let Ot=L+Mt*W*.497,Vt=(k-.8)/Ft;for(let Xt=0;Xt<=Ft;Xt++){let Le=E+(Xt-Ft*.5)*Vt;if(i(Le,gt+St*.49,Ot,st?.25:.14,St,Z),t(Le,gt+.16,Ot,.52,.31,.52,H),Xt===Ft)continue;let pe=Le+Vt*.5;t(pe,gt+St*.56,Ot-Mt*.1,Vt-.47,St*.59,.16,yt);for(let Se of[-.25,.25])t(pe+Vt*Se,gt+St*.56,Ot-Mt*.194,.057,St*.56,.045,Z);(b.monument||pt)&&Xt%2===0&&(t(pe,gt+St*.2,Ot-Mt*.055,Vt-.28,.1,.08,H),t(pe,gt+St*.86,Ot-Mt*.035,Vt-.24,.23,.24,ct));for(let Se of[.28,.58,.82])t(pe,gt+St*Se,Ot-Mt*.205,Vt-.39,.064,.045,Z)}t(E,gt+St-.09,Ot,k+.42,.23,.27,ct)}if(b.monument)for(let Mt of[-1,1]){let Ot=L+Mt*(W*.5+.15),Vt=gt+St-.52;t(E,Vt,Ot,k+.3,.39,.45,Nt),t(E,Vt+.22,Ot,k+.36,.088,.47,ct);for(let Xt=0;Xt<Ft;Xt++){let Le=E+(Xt-(Ft-1)*.5)*k/Ft;t(Le,Vt-.24,Ot,.52,.33,.62,ct);for(let pe of[-.26,0,.26])t(Le+pe,Vt+.03,Ot+.31*Mt,.075,.22,.11,Nt);Xt%2===0&&(Ut||Lt||xt?_(Le,Ot+Mt*.38,Vt-.36):(i(Le,Vt-.87,Ot+Mt*.29,.14,.56,ct),t(Le,Vt-1.11,Ot+Mt*.29,.4,.48,.39,ht)))}}if(xt){let Mt=gt+St+.14,Ot=[],Vt=[],Xt=[],Le=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let pe=1;pe<Le.length;pe++)for(let Se of[0,1])for(let Oe of[-1,1]){let De=Le[pe-1],Be=Le[pe],Ke=Ot.length/3,Pn=(hs,zc)=>[E+k*.5*hs[1]*(Se?Oe:zc),Mt+hs[0],L+W*.5*hs[1]*(Se?zc:Oe)];for(let hs of[Pn(De,-1),Pn(De,1),Pn(Be,-1),Pn(Be,1)])Ot.push(...hs),Xt.push(hs[0]*.15,hs[2]*.15);let Kr=Se?Oe===1:Oe===-1;Vt.push(...Kr?[Ke,Ke+2,Ke+1,Ke+1,Ke+2,Ke+3]:[Ke,Ke+1,Ke+2,Ke+1,Ke+3,Ke+2])}s(Ot,Vt,zt,Xt);for(let pe of[-1,1])t(E,Mt-.03,L+pe*W*.527,k*1.065,.16,.28,ct),t(E+pe*k*.527,Mt-.03,L,.28,.16,W*1.065,ct);i(E,Mt+4.22,L,.27,.39,ct),i(E,Mt+4.49,L,.13,.2,zt)}else if(z(E,L,k,W,gt+St+.12,Lt?3.48:b.monument?4.4:st?2.45:1.55,st||nt?zt:pt?Nt:rt,0,!!b.monument||pt,!0),st||nt){let Mt=gt+St+(Lt?3.61:b.monument?4.78:st?1.87:1.27);b.monument&&t(E,Mt-.92,L,k*.78,1.85,W*.68,et),z(E,L,k*.82,W*(b.monument?.72:.62),Mt,Lt?2.57:st?3.25:1.64,zt,0,!!b.monument)}if(st)for(let Mt=0;Mt<4;Mt++)t(E,dt+.105+Mt*.198,L+W/2+1.4-Mt*.26,Math.min(k*.31,23),.24+Mt*.15,.36,H)}let ue=jo(he.galleries),Wt=(b,E)=>{for(let[L,k]of Object.entries(b))k.idx.length&&s(k.v,k.idx,L==="top"?E:L==="fascia"?ct:wt,k.uv)};for(let b of ue.values()){let{x:E,z:L,r:k,carved:W,arms:J}=b;Wt(dg(b),W?Nt:rt),t(E,3.43,L,2*k,.16,2*k,wt),W&&p.corner(E,L,k,J);for(let[st,nt]of[[-1,0],[1,2]])for(let[pt,dt]of[[-1,3],[1,1]]){if(J[nt]||J[dt])continue;let gt=E+st*(k-.31),xt=L+pt*(k-.31);W?p.column(gt,xt,3.36,L<-175):(i(gt,1.73,xt,.112,3.4,Z),t(gt,.15,xt,.32,.28,.32,q))}}for(let b of he.galleries){let{x:E,z:L,a:k,b:W,w:J,pavilion:st,carved:nt,L:pt,trimStart:dt,trimEnd:gt}=Qo(b,ue);if(pt<.56)continue;let xt=Math.atan2(L-W,k-E),Lt=(k+E)/2,Ut=(W+L)/2;Wt(fg({...b,x:E,z:L,a:k,b:W,L:pt,trimStart:dt,trimEnd:gt}),nt?Nt:rt),t(Lt,3.43,Ut,pt+(dt||gt?0:.04),.16,J*2+.37,wt,xt),nt&&p.segment(E,L,k,W,J,3.35,{blush:E%2>1});for(let Ft of[-1,1]){let Mt=(J+.11)*Ft;t(Lt+Math.sin(xt)*Mt,3.31,Ut+Math.cos(xt)*Mt,pt+(dt||gt?0:.23),.17,.22,Z,xt)}if(pt<2.1)continue;let St=Math.max(1,Math.ceil(pt/(st?2.8:5.7)));for(let Ft=0;Ft<=St;Ft++){let Mt=(Ft+.07)/(St+.14),Ot=E+(k-E)*Mt,Vt=L+(W-L)*Mt;if(nt||t(Ot,3.32,Vt,.17,.21,J*2+.38,ct,xt),Ft%2===0&&Ft!==St&&pt>2.2){let Xt=1.77/pt;_(Ot+(k-E)*Xt,Vt+(W-L)*Xt,3.35)}for(let Xt of[-1,1]){let Le=(J+.11)*Xt,pe=E+(k-E)*Mt+Math.sin(xt)*Le,Se=L+(W-L)*Mt+Math.cos(xt)*Le;nt?p.column(pe,Se,3.39,L<-175):(i(pe,1.73,Se,.112,3.4,Z),t(pe,.15,Se,.32,.28,.32,q))}}}let me=he.umen,Q=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),kt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Pt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),ee=r("#c59756",a,.69);for(let b of he.walls.filter(E=>E.umen))Zt(b.x,b.z,b.a,b.b,8.52,b.d,0,Q),Zt(b.x,b.z,b.a,b.b,.64,b.d+.3,-.025,q),Zt(b.x,b.z,b.a,b.b,.115,b.d+.32,.62,H),Zt(b.x,b.z,b.a,b.b,.34,b.d+.4,8.43,Bt);for(let b of me.portals){let E=b.axis==="z",L=E?me.base.d:me.wing.d,k=1.43,W=3.54,J=18,st=[],nt=[],pt=[],dt=(xt,Lt,Ut)=>[b.x+(E?xt:Ut),Lt,b.z+(E?Ut:xt)],gt=(xt,Lt,Ut=!1)=>{let St=st.length/3;for(let Ft of xt)st.push(...Ft),pt.push(Ft[E?0:2]/4.24,(Ut?Ft[E?2:0]:Ft[1])/4.24);nt.push(...Lt?[St,St+2,St+1,St+1,St+2,St+3]:[St,St+1,St+2,St+1,St+3,St+2])};for(let xt=0;xt<J;xt++){let Lt=-k*Math.cos(Math.PI*xt/J),Ut=-k*Math.cos(Math.PI*(xt+1)/J),St=W+Math.sqrt(Math.max(0,k*k-Lt*Lt)),Ft=W+Math.sqrt(Math.max(0,k*k-Ut*Ut)),Mt=L*.5;for(let Ot of[-1,1])gt([dt(Lt,St,Ot*Mt),dt(Ut,Ft,Ot*Mt),dt(Lt,8.77,Ot*Mt),dt(Ut,8.77,Ot*Mt)],Ot<0===E);gt([dt(Lt,St,-Mt),dt(Ut,Ft,-Mt),dt(Lt,St,Mt),dt(Ut,Ft,Mt)],!E,!0)}s(st,nt,Q,pt);for(let xt of[-1,1]){let Lt=xt*(L*.5+.011);for(let Ft of[-1,1]){let Mt=b.x+(E?Ft*1.57:Lt),Ot=b.z+(E?Lt:Ft*1.57);t(Mt,1.8,Ot,.28,3.54,E?.23:.33,kt),t(Mt,3.51,Ot,.39,.19,.39,H)}for(let Ft=0;Ft<15;Ft++){let Mt=(Ft+.5)*Math.PI/15,Ot=k+.16,Vt=Ot*Math.cos(Mt),Xt=W+Ot*Math.sin(Mt),Le=b.x+(E?Vt:Lt),pe=b.z+(E?Lt:Vt);e(Le,Xt,pe,.312,.329,.205,Ft===7?H:kt,E?0:-Math.PI/2,u,0,Mt)}let Ut=b.z+(E?Lt*1.027:0),St=b.x+(E?0:Lt*1.03);for(let Ft of[-2.4,2.4])t(St+(E?Ft:0),3.49,Ut+(E?0:Ft),.35,.48,.35,ht),t(St+(E?Ft:0),3.77,Ut+(E?0:Ft),.46,.079,.46,ct)}f([b.x,b.z,E?0:Math.PI/2],{outer:!0,open:!0})}function It(b,E,L,k,W,J=0,st=!1){let nt=(gt,xt)=>[b+Math.cos(J)*gt+Math.sin(J)*xt,E-Math.sin(J)*gt+Math.cos(J)*xt],pt=st?11:5,dt=st?5.3:3.85;t(b,W+.1,E,L+.7,.21,k+.55,q,J),t(b,W+dt+.035,E,L+.57,.21,k+.52,wt,J);for(let gt of[-1,1])for(let xt=0;xt<=pt;xt++){let Lt=(xt/pt-.5)*L,[Ut,St]=nt(Lt,gt*k*.44);i(Ut,W+dt*.5,St,st?.21:.16,dt,Pt),t(Ut,W+.17,St,.66,.29,.66,H,J);let Ft=gt*k*.453;if(xt===0)for(let[Mt,Ot]of[[dt-.22,Nt],[dt+.105,ee],[dt+.28,ct]]){let[Vt,Xt]=nt(0,Ft);t(Vt,W+Mt,Xt,L+.47,.135,.32,Ot,J)}for(let Mt of[-.22,.22]){let[Ot,Vt]=nt(Lt+Mt,gt*(k*.45+.09));t(Ot,W+dt-.38,Vt,.185,.34,.52,Nt,J)}if(xt%2===1&&xt!==pt||!st&&xt===2){let[Mt,Ot]=nt(Lt+.77,gt*k*.44);t(Mt,W+dt-1.11,Ot,.32,.49,.32,ht,J),t(Mt,W+dt-.815,Ot,.37,.09,.38,ct,J)}}if(z(b,E,L,k,W+dt+.31,st?2.36:1.55,zt,J,!0),st){t(b,W+dt+1.66,E,L*.82,1.68,k*.66,et,J),z(b,E,L*.88,k*.73,W+dt+2.42,2.19,zt,J,!0);let[gt,xt]=nt(0,k*.47);t(gt,W+dt-.52,xt,4,.83,.31,Nt,J),t(gt,W+dt-.52,xt+.17,3.44,.52,.06,ee,J)}}It(162,521,48.8,12.42,8.79,0,!0);for(let b of[122,202])It(b,528,19.5,6.45,8.77,Math.PI/2),It(b,543,12.1,10.48,8.77,0),z(b,543,10.2,8.8,14.4,1.8,zt,Math.PI/2,!0);let bt=me.apron;for(let[b,E,L,k]of[[bt.x0,529,bt.x0,bt.z1],[bt.x1,529,bt.x1,bt.z1],[bt.x0,bt.z1,159.55,bt.z1],[164.45,bt.z1,bt.x1,bt.z1]])Zt(b,E,L,k,.56,.47,-.29,q);for(let b of[442.3,460.7]){let E=124;for(let L of me.bridgeXs){let k=L===162?4.04:3.1;L-k>E&&lt(E,b,L-k,b,.015),E=L+k}lt(E,b,200,b,.015)}for(let b of[473,484,495,505])for(let E of[132.2,191.8])x(E,b);for(let b of he.gates){if(b.monument==="umen"){let L=b.axis==="x"?Math.PI/2:0;for(let k of[-1,1])for(let W of[-1,1])g([b.x,b.z,L,W],k,{...b,distance:b.axis==="x"?3.69:7.7});continue}let E=b.axis==="x"?Math.PI/2:0;if(m(b.x,b.z,E,b.connected,{id:b.id,label:b.label,requires:b.requires||[]}),b.id==="taihe-gate"||b.id==="inner-gate"){t(b.x,4.52,b.z,23.5,.27,5.6,ct),z(b.x,b.z,22.9,5,4.68,1.85,zt);for(let L of[-9,-5,5,9])i(b.x+L,2.24,b.z-1.48,.18,4.43,Z),t(b.x+L,3.55,b.z-1.5,.38,.48,.37,ht)}if(b.perimeter){let L=b.axis==="x",k=L?13:15;z(b.x,b.z,k,7.2,12.25,2.1,zt,E),t(b.x,7.699,b.z,L?5.55:k-.9,2.1,L?k-.9:5.55,et);for(let W of[-1,1])for(let J of[-1,1]){let st=b.x+(L?J*2.83:W*5.28),nt=b.z+(L?W*5.28:J*2.83);i(st,mt+1.71,nt,.22,3.45,Z)}}}for(let{x:b,z:E,face:L,id:k,kind:W}of he.doors){let J=W==="royal"&&L==="s"&&k.endsWith(":principal")?{lateral:4.15,distance:2.05}:{};g([b,E+(L==="s"?.42:-.42),L==="s"?0:Math.PI,1],1,{id:k,...J,privateFacade:W==="ladies"||k?.startsWith("queen-mother")})}let ne=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],Ht=r("#586745",null,.94),tt=r("#76625a",o,.9);function ye(b,E,L,k){i(b,L*.5,E,.026,L,Ht);for(let W=0;W<5;W++){let J=W*Math.PI*.4;e(b+Math.cos(J)*k*.45,L+Math.sin(J)*k*.2,E+Math.sin(J)*k*.45,k*.49,k*.39,k*.47,ne[W%3],J,C,.19,.11)}e(b,L,E,k*.26,k*.24,k*.27,H,0,C)}for(let b of he.ladiesDecor.benches){let{x:E,z:L,w:k,d:W}=b;t(E,.49,L,k,.16,W+.18,H);for(let J of[-1,1])t(E+J*(k*.5-.34),.231,L,.43,.45,W,q)}for(let{x:b,z:E,kind:L,n:k}of he.ladiesDecor.plots){if(L==="bamboo")for(let W=0;W<14;W++){let J=2.399*W,st=.21+1.63*Math.sqrt(W/14),nt=b+Math.cos(J)*st,pt=E+Math.sin(J)*st*.77,dt=1.86+W%5*.24;i(nt,dt*.5,pt,.038,dt,Ht);for(let gt=0;gt<4;gt++){let xt=J+gt*1.73,Lt=dt*(.51+.115*gt);e(nt+Math.cos(xt)*.21,Lt,pt+Math.sin(xt)*.21,.56,.052,.18,Ht,xt,C,.12,.19)}}else if(L==="peony"||L==="pavilion")for(let W=0;W<9;W++){let J=2.399*W,st=.38+.21*W,nt=b+Math.cos(J)*st,pt=E+Math.sin(J)*st*.67;w?(w.record("shrub",nt,pt,.73+W%3*.12,3*k+W),w.record("flower",nt,pt,.91+W%3*.09,k+W)):(e(nt,.24,pt,.47,.45,.39,Ht,J,C),ye(nt,pt,.52+W%3*.07,.23))}if(L==="bamboo"&&w)for(let W of[-1,1])w.record("grass",b+W*1.12,E+.66,.94,k+(W>0?1:0)),w.record("shrub",b+W*.76,E-.83,.65,k+(W>0?3:2));if(L!=="pond")for(let W of[-1,1]){let J=b+W*2.85,st=E+1.93;i(J,.24,st,.29,.45,tt),i(J,.45,st,.34,.11,q),ye(J,st,.79,.27)}}let Cn=[r("#55694c",null,.94,0,{side:qe}),r("#707c51",null,.94,0,{side:qe})],Ae=[];for(let b=0;b<9;b++){let E=b*2.39996,L=Math.cos(E),k=Math.sin(E),W=.245+b%4*.047,J=.045+b%3*.008,st=-k*J,nt=L*J,pt=L*.17,dt=k*.17;Ae.push(L*.075-st,0,k*.075-nt,L*.075+st,0,k*.075+nt,pt+st*.57,W*.6,dt+nt*.57,L*.075-st,0,k*.075-nt,pt+st*.57,W*.6,dt+nt*.57,pt-st*.5,W*.59,dt-nt*.5,pt-st*.5,W*.59,dt-nt*.5,pt+st*.57,W*.6,dt+nt*.57,pt+L*.085,W,dt+k*.085)}let ar=new Ve;ar.setAttribute("position",new _e(Ae,3)),ar.computeVertexNormals(),S?.register("plain",Cn);let Ei=he.courts.filter(b=>b.style==="garden"||b.style==="ladies").map(b=>b.b);for(let[b,E]of he.rockeries.entries()){let L=b%3===0?H:q;e(E.x,E.h*.42,E.z,E.r,E.h,E.r*.82,L,b*1.12,C,.19,.15);for(let k=0;k<3;k++){let W=b+k*2.39,J=E.r*(k*.16+.32);e(E.x+Math.cos(W)*E.r*.48,E.h*(.19+k*.105),E.z+Math.sin(W)*E.r*.42,J,E.h*(.47+k*.055),J*.77,L,W,C,.17,-.28)}if(Ei.some(k=>E.x>k.x0&&E.x<k.x1&&E.z>k.z0&&E.z<k.z1))for(let k=0;k<7;k++){let W=b*.61+k*.78,J=.41+(b+k*3)%7*.069,st=E.r*(.5+k%3*.095);e(E.x+Math.cos(W)*st,.012,E.z+Math.sin(W)*st,J,J,J,Cn[(b+k)%2],W,ar)}}for(let[b,E]of he.trees.entries())if(R.push([E.x,E.z,4.35*E.s+b%5*.24,b]),b%4===0)for(let L=0;L<3;L++){let k=L*2.39+b,W=.37+L*.29;e(E.x+Math.cos(k)*1.24,.15+W*.21,E.z+Math.sin(k)*1.24,W,.29+W*.3,W*.82,q,k,C,.19,.12)}for(let[b,E]of he.lanterns)x(b,E);let tn=r("#99704f",a,.88),en=r("#624634",a,.93),cr=r("#95654b",o,.9),Ps=r("#6c796d",o,.82),Rn=r("#9a8b69",null,.94),wn=r("#665747",null,.92);function Nn(b,E,L,k=.84,W=.6,J=.53){t(b,L+J/2,E,k,J,W,tn);for(let st of[-1,1])t(b+st*k*.383,L+J*.51,E,.09,J+.04,W+.045,en),t(b,L+J+.018,E+st*W*.37,k+.04,.047,.096,en);for(let st of[-1,0,1])t(b+st*k*.21,L+J*.52,E+W*.501,.014,J*.92,.012,en)}function pi(b,E,L=1,k=cr){let W=[.64,.81,.95,1,.95,.77,.48,.52];for(let J=0;J<W.length;J++)i(b,L*(.064+J*.113),E,W[J]*.32*L,.124*L,J===W.length-1?en:k);i(b,L*.876,E,.122*L,.025,yt)}function ti(b,E,L,k=.76){e(b,k*.38,E,k,k*.8,k*.8,Rn,L,C,.1,.11),i(b,k*.71,E,.146*k,.11,wn)}function ei(b,E,L,k){t(b,.52,E,L,.16,k,Ti);for(let W of[-1,1])t(b+W*(L*.5-.24),.232,E,.23,.47,k*.79,en)}let Ti=r("#77543d",a,.81);function lr(b,E){t(b,.6,E,2.1,.19,1.18,tn),t(b,.45,E,.34,.19,1.68,en);for(let L of[-1,1]){let k=E+L*.75;i(b,.44,k,.49,.14,en,"z"),i(b,.44,k+L*.08,.37,.075,tn,"z");for(let W=0;W<6;W++)e(b,.44,k+L*.13,.065,.66,.067,en,0,u,0,W*Math.PI/6);i(b,.44,k+L*.15,.107,.081,ee,"z"),t(b+.93,.69,E+L*.34,2.85,.075,.09,en)}Nn(b-.62,E,.71,.64,.56,.47)}for(let{kind:b,x:E,z:L}of he.serviceProps)if(b==="cargo"||b==="food"){Nn(E-1.42,L-.59,0,1.17,.82,.62),Nn(E-.21,L-.52,0,.98,.79,.51),Nn(E-1.45,L-.59,.62,.75,.66,.47);for(let k=0;k<3;k++)ti(E+k*.56,L+.55,k*.71,.81-.07*k);b==="food"&&(pi(E+1.6,L-.61,.91,Ps),pi(E+2.25,L-.47,.65),ti(E+1.6,L+.57,1.32,.68))}else if(b==="jar"){let k=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let W=0;W<k.length;W++){let[J,st,nt]=k[W];pi(E+J,L+st,nt,W%3?cr:Ps)}for(let W of[-2.27,2.24])Nn(E+W,L+.65,0,.64,.61,.41)}else if(b==="cart")lr(E,L),ti(E-1.68,L+.71,.81,.79),ti(E-2.27,L+.63,.36,.78);else if(b==="records")ei(E,L,3.8,1.01),Nn(E-1.13,L,.6,.84,.69,.32),Nn(E+.21,L,.6,.91,.72,.28),ti(E+1.18,L,.12,.58),t(E,.5,L-1.18,4.2,.15,.37,en);else if(b==="timber"){for(let k=0;k<8;k++)t(E+k%2*.11,.22+Math.floor(k/2)*.135,L-1.04+k%2*.26,4.45,.133,.24,tn);for(let k of[-1,1])t(E+k*1.45,.13,L-.88,.22,.21,.77,en);ei(E,L+.69,3.8,.66)}else if(b==="workbench"){ei(E,L,4.65,.91),t(E-1.3,.65,L-.16,1.75,.083,.32,tn),Nn(E+.82,L,.61,.68,.54,.27);for(let k of[-2.42,2.32])ti(E+k,L+.71,k,.72)}else ei(E-.22,L-.59,4.4,.74),ei(E-.22,L+.51,4.4,.74),Nn(E+2.5,L,0,.68,.58,.4);let Is=r("#756345",null,.65,.38);for(let{x:b,z:E,r:L}of he.formal.ritualObjects){t(b,.133,E,L*1.72,.24,L*1.71,H);for(let k=0;k<3;k++){let W=k*Math.PI*2/3;i(b+Math.cos(W)*L*.38,.396,E+Math.sin(W)*L*.38,.087,.52,Is)}for(let k=0;k<7;k++){let W=.55+k*.118,J=L*(.44+.4*Math.sin(k/6*Math.PI*.66));i(b,W,E,J,.133,Is)}i(b,1.345,E,L*.77,.125,Is),i(b,1.426,E,L*.55,.079,yt)}let zs=[];for(let b of he.water){let{b:E,id:L}=b,k=E.x1-E.x0,W=E.z1-E.z0,J=(E.x0+E.x1)/2,st=(E.z0+E.z1)/2;if(L.endsWith(":pond")){let nt=k/2,pt=W/2;le([E],[],-.57,$t),zs.push(P(D,{x:J,z:st,rx:nt,rz:pt,y:-.18,clusters:[[-nt*.65,-pt*.54,.76,0],[nt*.48,pt*.5,.69,1]],lanes:[[0,0,nt*.57,pt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[dt,gt,xt,Lt]of[[E.x0,E.z0,E.x1,E.z0],[E.x0,E.z1,E.x1,E.z1],[E.x0,E.z0,E.x0,E.z1],[E.x1,E.z0,E.x1,E.z1]])Zt(dt,gt,xt,Lt,.13,.24,-.05,H)}else if(le([E],[],-.34,$t),L==="bridges")for(let nt of[E.z0,E.z1])Zt(E.x0,nt,E.x1,nt,.38,.32,-.28,q)}for(let[b,E,L,k]of he.borderWater){let W=b===L,J=W?183:162;W?(Zt(b,E,L,J-2.38,.29,.45,-.04,q),Zt(L,J+2.38,L,k,.29,.45,-.04,q)):(Zt(b,E,J-2.38,k,.29,.45,-.04,q),Zt(J+2.38,k,L,k,.29,.45,-.04,q))}let{x0:ls,x1:U,z0:it,z1:ft}=he.playable;for(let[b,E,L,k]of[[ls,it,U,it],[U,it,U,ft],[ls,ft,U,ft],[ls,it,ls,ft]]){Zt(b,E,L,k,.47,.59,-.04,q);let W=Math.ceil(Math.hypot(L-b,k-E)/8);for(let J=0;J<=W;J++){let st=J/W,nt=b+(L-b)*st,pt=E+(k-E)*st;t(nt,.33,pt,.52,.73,.52,H)}Zt(b,E,L,k,.095,.24,.68,H)}for(let{b,axis:E,overMoat:L,id:k}of he.bridges){let W=(b.x0+b.x1)/2,J=(b.z0+b.z1)/2,st=b.x1-b.x0,nt=b.z1-b.z0;t(W,-.17,J,st,.36,nt,q),le([b],[],.023,B);for(let pt of[-1,1])if(E==="z"){let dt=W+pt*(st*.5-.14),gt=k.startsWith("golden-water-");Zt(dt,b.z0,dt,b.z1,gt?.145:.12,gt?.24:.17,.57,H),gt&&Zt(dt,b.z0,dt,b.z1,.16,.28,.05,kt);let xt=L?Math.ceil(nt/2.5):gt?11:7;for(let Lt=0;Lt<xt;Lt++){let Ut=b.z0+(Lt+.5)*nt/xt;t(dt,.287,Ut,gt?.26:.22,.58,gt?.24:.22,H),gt&&(t(dt,.695,Ut,.3,.15,.29,H),(Lt===0||Lt===xt-1)&&(t(dt,.52,Ut,.39,1.05,.4,q),i(dt,1.1,Ut,.18,.2,H)))}}else{let dt=J+pt*(nt*.5-.13);Zt(b.x0,dt,b.x1,dt,.12,.17,.57,H);let gt=L?Math.ceil(st/2.5):7;for(let xt=0;xt<gt;xt++)t(b.x0+(xt+.5)*st/gt,.28,dt,.22,.57,.22,H)}}return zs}var mg={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function gg(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<mg.z0||t>mg.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function t3(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var Cs=(n,t={})=>new di({color:n,roughness:.84,...t});function Jr(n,t,e,i){let s=new Ve;return s.setIndex(t),s.setAttribute("position",new _e(n,3)),i&&s.setAttribute("color",new _e(i,3)),s.computeVertexNormals(),new Re(s,e)}function xg(n={}){let t=new An,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new Rt(n.base??"#f4dec2"),c=new Rt(n.spots??"#e57432"),l=new Rt("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[p,g,A]=e[x],M=_/o*Math.PI*2;i.push(p,Math.cos(M)*g,Math.sin(M)*A);let v=4;for(let[R,C,S,w]of u){let N=Math.atan2(Math.sin(M-C),Math.cos(M-C));v=Math.min(v,Math.hypot((p-R)/S,N/w)+Math.sin(M*7+p*51)*.066+Math.cos(M*4-p*28)*.06)}let D=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-v)*8))),P=Math.sin(p*193+Math.sin(M*7)*.49)*Math.sin(M*51+p*66);if(D.multiplyScalar(.98+.053*P),p>.19&&p<.25&&Math.cos(M)>.94&&D.lerp(l,.2),r.push(D.r,D.g,D.b),x){let R=(x-1)*o+_,C=(x-1)*o+(_+1)%o;s.push(R,R+o,C,C,R+o,C+o)}}let h=Jr(i,s,Cs("#fff",{vertexColors:!0,side:qe,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(h);let m=Cs("#d6a177",{side:qe,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),f=new An;f.position.x=-.37,f.add(Jr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],m)),t.add(f);for(let x of[-1,1]){let _=Jr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],m);t.add(_);let p=new Re(new rs(.016,10,7),Cs("#31211d",{roughness:.57}));p.position.set(.248,.038,x*.081),t.add(p)}return t.add(Jr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],m)),{fish:t,tail:f}}function _g(n,t,e){let i=new An,s=[],r=[],o=[],a=.21,c=60,l=10,u=new Rt(e%2?"#3e623d":"#557747"),h=new Rt("#87a36e"),m=new Rt("#7d7250"),f=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let p=x/l,g=t+a+f*_/c,A=n*p*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),M=.004+.012*p*p*Math.sin(_*.25)-.004*p;s.push(Math.cos(g)*A,M,Math.sin(g)*A);let v=u.clone().lerp(m,p**8*.27),D=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+p*.47)),30)*(.4+p*.6);if(v.lerp(h,D*.27+Math.sin(_*.3+p*7)**2*.093),o.push(v.r,v.g,v.b),x&&_){let P=x*(c+1)+_,R=(x-1)*(c+1)+_;r.push(R-1,R,P-1,R,P,P-1)}}return i.add(Jr(s,r,Cs("#fff",{vertexColors:!0,side:qe,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function yg(n="#d68698"){let t=new An,e=new An,i=Cs("#fff",{vertexColors:!0,side:qe,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=Cs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Re(new rs(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,h=.018+.009*(l%3),m=new Re(new rs(.0037,7,5),s);m.scale.y=1.38,m.position.set(Math.sin(u)*h,.067+.004*(l%3),Math.cos(u)*h),e.add(m)}let o=new Rt("#f6e5cb"),a=new Rt(n),c=new Rt("#e9b69f");for(let[l,u,h,m,f]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],p=[];for(let M=0;M<l;M++){let v=f+M/l*Math.PI*2+.046*Math.sin(M*2.3),D=x.length/3,P=Math.cos(v),R=Math.sin(v),C=1+.088*Math.sin(M*2.41);for(let S=0;S<=12;S++){let w=S/12,N=.025+u*w*C,G=h*(.036+.964*Math.sin(Math.PI*w)**.73);for(let B=0;B<=6;B++){let q=B/6*2-1,H=.017+m*w**1.18+q*q*.021*Math.sin(w*Math.PI)-.017*Math.pow(w,6);x.push(P*N-R*G*q,H,R*N+P*G*q);let Y=Math.exp(-q*q*62)*.07,et=o.clone().lerp(c,(1-w)**3*.52).lerp(a,.06+.4*Math.pow(w,2.1)+Math.abs(q)**3*.25+Y);if(p.push(et.r,et.g,et.b),S&&B){let Z=D+S*7+B,rt=Z-7;_.push(rt-1,rt,Z-1,rt,Z,Z-1)}}}}e.add(Jr(x,_,i,p))}return t.add(e),t}function e3(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new fn(i);o.colorSpace=Ie,o.minFilter=as;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,h,m],f)=>{let x=new Re(new Un(h,m),new qn({map:o,color:f%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(f-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let h=0;h<c.length;h++)c[h].material.opacity=.26+(u?0:Math.sin(l*.00115+h*.79)*.022)}}function vg(n,t,e,i,s,r,o){let a=new Re(t(),Cs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Re(t(),Cs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function Mg(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;vg(n,()=>new Un(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=e3(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([f,x,_,p],g)=>{let A=_g(_,p,g);return A.position.set(f,o+.012,x),n.add(A),A}),u=yg();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:h,tail:m}=xg();return n.add(h),f=>{let x=f===null,_=f??0,p=t3(_,x);h.position.set(p.x,p.y,p.z),h.rotation.y=p.yaw,m.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let g=0;g<l.length;g++)l[g].position.y=o+.013+(x?0:Math.sin(_*.0012+g)*.005);u.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function Su(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:h}=t;vg(n,()=>{let P=l?new rc(1,72):new Un(2,2);return P.scale(o,a,1),P},s,r,c,e,i);let f=l?Array.from({length:72},(P,R)=>[o*Math.cos(R*Math.PI/36),a*Math.sin(R*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[P,R]of f)x.push(s+P,c+.012,r+R,s+P,c-.477,r+R);for(let P=0;P<f.length;P++){let R=2*P,C=2*((P+1)%f.length);_.push(R,R+1,C,C,R+1,C+1)}let p=Jr(x,_,Cs("#3c4642",{side:qe,emissive:"#122326",emissiveIntensity:.31}));n.add(p);let g=[],A=[],M=[];for(let[P,R]of u.entries()){let[C,S,w,N]=R;for(let[B,q]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[H,Y,et]=q,Z=_g(et*w,1.3*(P+B),P+B);Z.position.set(s+C+H*w,c+.012,r+S+Y*w),n.add(Z),g.push(Z)}let G=yg(N);G.scale.setScalar(w),G.position.set(s+C,c+.035,r+S),n.add(G),A.push(G)}let v=new dc(.91,1,44);for(let[P,R]of h.entries()){let C=xg(P%2?{base:"#e4b466",spots:"#c75d38"}:{});C.fish.scale.setScalar(R[4]),n.add(C.fish);let S=new Re(v,new qn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:qe}));S.rotation.x=-Math.PI*.5,S.position.y=c+.005,S.renderOrder=2,n.add(S),M.push({...C,lane:R,wake:S})}let D=!1;return(P,R=s,C=r)=>{if(D&&Math.hypot(R-s,C-r)>34)return;D=!0;let S=P===null,w=P??0;for(let[N,{fish:G,tail:B,wake:q,lane:H}]of M.entries()){let[Y,et,Z,rt,ct,wt,Et]=H,zt=wt+w*Et,ut=Math.cos(zt),yt=Math.sin(zt);G.position.set(s+Y+Z*ut,c-.133+Math.sin(zt*2)*.012,r+et+rt*yt),G.rotation.y=Math.atan2(-rt*ut,-Z*yt),B.rotation.y=S?.08:Math.sin(w*.0069+N*1.1)*.29;let Nt=(w*7e-4+N*.37)%1;q.position.x=G.position.x,q.position.z=G.position.z,q.scale.setScalar((.12+.22*Nt)*ct),q.material.opacity=(1-Nt)*.19}for(let[N,G]of g.entries())G.position.y=c+.013+(S?0:Math.sin(w*.0012+N)*.005);for(let[N,G]of A.entries())G.position.y=c+.035+(S?0:Math.sin(w*.00135+N*.7)*.006)}}var cn=n=>document.getElementById(n),Rs=cn("view"),dn=cn("walk"),$r=cn("guide"),wi=cn("stick"),tp=cn("portal"),bg=cn("enter"),na=matchMedia("(prefers-reduced-motion: reduce)").matches,vn;try{vn=new gu({canvas:Rs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{cn("unsupported").hidden=!1,cn("controls").hidden=!0,cn("help").hidden=!0,wi.style.display="none"}if(vn)try{n3()}catch(n){cn("unsupported").hidden=!1,cn("controls").hidden=!0,cn("help").hidden=!0,wi.style.display="none",console.error(n)}function n3(){let n=new nc;n.background=new Rt("#425064"),n.fog=new ec("#425064",.0265);let t=new URLSearchParams(location.search),e=t.get("preview")==="finish",i=e&&["day","dusk","night"].includes(t.get("light"))?t.get("light"):"day",s=new Dn(65,1,.065,70);s.rotation.order="YXZ",vn.outputColorSpace=Ie,vn.toneMapping=Ph,vn.toneMappingExposure=1.31;let r=!matchMedia("(any-pointer:coarse)").matches;r&&(vn.shadowMap.enabled=!0,vn.shadowMap.type=bh);let o=()=>{let d=dn.clientWidth,y=dn.clientHeight;!d||!y||(s.aspect=d/y,s.fov=d<y?74:61,s.updateProjectionMatrix(),vn.setPixelRatio(Math.min(devicePixelRatio,d<y?1.5:1.55)),vn.setSize(d,y,!1))};addEventListener("resize",o),o();let a=d=>Math.sin(d*113.8+3.1)*9123.891%1*.5+.5;function c(d){let y=document.createElement("canvas");y.width=y.height=256;let T=y.getContext("2d");if(d==="wood"){T.fillStyle="#98644d",T.fillRect(0,0,256,256);for(let F=0;F<520;F++){let O=a(F)*256,V=a(F+100)*256;T.strokeStyle=F%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",T.lineWidth=.25+a(F+65)*1.25,T.beginPath(),T.moveTo(O,V),T.bezierCurveTo(O-3,V+50,O+4,V+125,O-1,V+210),T.stroke()}for(let F=0;F<3800;F++)T.fillStyle=F%2?"#25140b0d":"#fff0c20c",T.fillRect(a(F+1e3)*256,a(F+1943)*256,a(F+19)*5+1,a(F+83)*2+1)}else if(d==="stone"){T.fillStyle="#8c8a83",T.fillRect(0,0,256,256);for(let F=0;F<7e3;F++){let O=a(F+583)*.1;T.fillStyle=F%2?"rgba(25,27,34,"+O+")":"rgba(255,235,204,"+O+")";let V=1+a(F+443)*5;T.fillRect(a(F+1e3)*256,a(F+1943)*256,V,V*.77)}for(let F=0;F<14;F++){let O=T.createRadialGradient(a(F+14)*256,a(F+21)*256,0,a(F+14)*256,a(F+21)*256,45);O.addColorStop(0,F%2?"#f7dab821":"#181f2a2a"),O.addColorStop(1,"#71666f00"),T.fillStyle=O,T.fillRect(0,0,256,256)}}else{let F=T.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,d==="glow"?"#ffb65cba":"#05090dc9"),F.addColorStop(.33,d==="glow"?"#ed89363f":"#08060a80"),F.addColorStop(1,d==="glow"?"#ce610600":"#00000000"),T.fillStyle=F,T.fillRect(0,0,256,256)}let I=new fn(y);return I.colorSpace=Ie,I.wrapS=I.wrapT=Wn,I.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy()),I}let l=c("wood"),u=c("stone"),h=c("glow"),m=c("shadow"),f=new Ji,x=J1(vn,n,dn,f,{phase:i,enabled:!e||t.get("coat")!=="before"}),_=[],p=(...d)=>{let y=S(...d);return d[4]?.emissiveIntensity>=.5&&x.fixture(y),y},g=0;dn.dataset.artCount="0";function A(){r&&(vn.shadowMap.needsUpdate=!0),dn.dataset.artCount=String(++g)}function M(d,y,{bump:T=0,repeatX:I=1,repeatY:F=1}={}){return f.load("textures/"+d,O=>{O.colorSpace=Ie,O.wrapS=O.wrapT=Wn,O.repeat.set(I,F),O.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());for(let V of y)V.map=O,T>0&&(V.bumpMap=O,V.bumpScale=T),V.needsUpdate=!0;A()},void 0,()=>{})}function v(){let d=document.createElement("canvas");d.width=128,d.height=256;let y=d.getContext("2d"),T=y.createRadialGradient(63,132,5,63,132,132);T.addColorStop(0,"#fff2cb"),T.addColorStop(.44,"#eec18b"),T.addColorStop(.78,"#b27650"),T.addColorStop(1,"#754027"),y.fillStyle=T,y.fillRect(0,0,128,256);for(let F=0;F<3900;F++)y.fillStyle=F%3?"#5e3a221d":"#fff4d818",y.fillRect(a(F+700)*128,a(F+21)*256,.6+a(F+38)*1.3,1+a(F+447)*5);let I=new fn(d);return I.colorSpace=Ie,I.wrapS=Wn,I}let D=document.createElement("canvas");D.width=1024,D.height=512;let P=D.getContext("2d"),R=P.createLinearGradient(0,0,0,512);for(let[d,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])R.addColorStop(d,y);P.fillStyle=R,P.fillRect(0,0,1024,512);for(let d=0;d<330;d++){let y=a(d+518)*1024,T=165+a(d+701)*100,I=12+a(d+629)*84,F=P.createRadialGradient(0,0,0,0,0,1);F.addColorStop(0,d%3?"#aab0be0b":"#161f360c"),F.addColorStop(1,"#51596400"),P.save(),P.translate(y,T),P.scale(I,3+a(d+859)*7),P.fillStyle=F,P.fillRect(-1,-1,2,2),P.restore()}let C=new fn(D);C.colorSpace=Ie,C.mapping=ir,n.background=C;let S=(d,y=null,T=.76,I=0,F={})=>new di({color:d,map:y,roughness:T,metalness:I,...F}),w=S("#d6b3ab",l,.47),N=S("#e0b7a0",l,.54),G=S("#66504a",l,.57),B=S("#d7b092",l,.49),q=S("#58483b",l,.61),H=S("#91735b",l,.59),Y=S("#427575",l,.73),et=S("#3d515e",l),Z=S("#748d6a",l,.75),rt=S("#cf9849",null,.51,.32),ct=S("#5d513d",null,.44,.49),wt=S("#c4bcb0",u,.73),Et=S("#9f9690",u,.74),zt=S("#8e7770",u,.89),ut=document.createElement("canvas");ut.width=ut.height=512;let yt=ut.getContext("2d");yt.fillStyle="#a5a29a",yt.fillRect(0,0,512,512),yt.globalAlpha=.34,yt.drawImage(u.image,0,0,512,512),yt.globalAlpha=1;for(let d=0;d<24;d++){let y=a(d+307)*512,T=a(d+408)*512,I=22+a(d+587)*65,F=yt.createRadialGradient(y,T,0,y,T,I);F.addColorStop(0,d%3?"#ece0bd1f":"#6d6c641b"),F.addColorStop(1,"#00000000"),yt.fillStyle=F,yt.fillRect(y-I,T-I,I*2,I*2)}for(let d=0;d<4;d++){let y=d*128,T=d%2?128:0;for(let I=-1;I<2;I++){let F=I*256+T,O=d*2+(I+2)%2+2e3;yt.fillStyle=a(O)>.5?"#d9d3c712":"#635f5816",yt.fillRect(F,y,256,128),yt.fillStyle="#46423b34",yt.fillRect(F,y,256,2),yt.fillRect(F,y,2,128),yt.fillStyle="#e7ded124",yt.fillRect(F,y+2,256,1),yt.fillRect(F+2,y,1,128)}}let Nt=new fn(ut);Nt.colorSpace=Ie,Nt.wrapS=Nt.wrapT=Wn,Nt.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());let ht=S("#c6c1b6",Nt,.94),Gt=S("#bcb7aa",Nt,.92),Yt=[],$t=[];function le(d,y,T=ht,I=null){let F=new Ve,O=I||[];if(!I)for(let at=0;at<d.length;at+=3)O.push(d[at]/4.24,-d[at+2]/4.24);F.setIndex(y),F.setAttribute("position",new _e(d,3)),F.setAttribute("uv",new _e(O,2)),F.computeVertexNormals();let V=new Re(F,T);V.receiveShadow=r,n.add(V)}function we(){let d=[],y=[];for(let T of Ic(Yt,$t)){let I=d.length/3,F=.004;d.push(T.x0,F,T.z0,T.x0,F,T.z1,T.x1,F,T.z0,T.x1,F,T.z1),y.push(I,I+1,I+2,I+1,I+3,I+2)}le(d,y)}function be(d,y){let T=[],I=[];for(let O=0;O<=32;O++){let V=d.x0+(d.x1-d.x0)*O/32,at=(d.z0+d.z1)/2,K=y(V,at)+.032;if(T.push(V,K,d.z0,V,K,d.z1),O){let ot=O*2;I.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}le(T,I,Gt)}let $=S("#777878",u,.84),$e=S("#777d80",u,.86),ve=document.createElement("canvas");ve.width=ve.height=256;let Zt=ve.getContext("2d");Zt.fillStyle="#46533b",Zt.fillRect(0,0,256,256);for(let d=0;d<26;d++){let y=a(d+871)*256,T=a(d+187)*256,I=21+a(d+31)*26,F=Zt.createRadialGradient(y,T,0,y,T,I);F.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][d%4]),F.addColorStop(1,"#0000"),Zt.fillStyle=F,Zt.fillRect(y-I,T-I,I*2,I*2)}for(let d=0;d<3600;d++){let y=a(d+100)*256,T=a(d+1387)*256;Zt.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][d%4],Zt.lineWidth=.6+a(d+57)*.8,Zt.beginPath(),Zt.moveTo(y,T),Zt.lineTo(y+a(d+11)*3-1.6,T+a(d+576)*3.9),Zt.stroke()}let te=new fn(ve);te.colorSpace=Ie,te.wrapS=te.wrapT=Wn,te.repeat.set(3.1,2.4),te.anisotropy=Math.min(5,vn.capabilities.getMaxAnisotropy());let de=S("#aab78e",te,1),re=v(),ge=S("#b9a184",re,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:re}),He=S("#e9c78e",re,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:re}),X=S("#f3d9b8",null,.52,.09),z=S("#f4d0a6",null,.62,.08),lt=S("#e5b97c",null,.53,.13);M("lacquer.webp",[w,N,B],{bump:.02}),M("stone.webp",[wt,Et],{bump:.019}),M("plaster.webp",[zt],{bump:.014}),M("filigree.webp",[X,lt,z],{bump:.01});let mt=S("#843a2b",null,.88),Ct=S("#813d42",l,.88),vt=S("#af8852",null,.62,.18),Kt=S("#343e46",null,.83),Dt=S("#6e6445",null,.79),Bt=new Qs(1,1,1),ce=new Mi(1,1,1,16),Tt=new rs(1,16,10),jt=new Un(1,1),xe=new Mi(.226,.315,1,6),ue=new Mi(.245,.224,1,6),Wt=new Mi(.208,.177,.455,6),me=[],Q=[],kt=ng(n,x,r),Pt=lg(n,x,dn),ee=cn("garden-next"),It=cn("garden-plant"),bt=new URLSearchParams(location.search).get("view"),ne=bt==="ginkgo"?3:bt==="grove"?4:0;Pt.ready.then(d=>{cn("garden-status").textContent=d?bu[ne].label:"\u0420\u0438\u0441\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0437\u0435\u043B\u0435\u043D\u044C \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C"});function Ht(d,y,T,I,F,O,V,at=0,K=Bt,ot=0,_t=0){me.push({x:d,y,z:T,w:I,h:F,d:O,m:V,rot:at,g:K,rx:ot,rz:_t})}function tt(...d){Ht(...d)}function ye(d,y,T,I,F,O,V="y"){Ht(d,y,T,I,F,I,O,0,ce,V==="z"?Math.PI/2:0,V==="x"?Math.PI/2:0)}function Cn(d,y,T){let[I,F,O]=d;return[I+Math.cos(O)*y+Math.sin(O)*T,F-Math.sin(O)*y+Math.cos(O)*T]}function Ae(d,y,T,I,F,O,V,at,K=0){let[ot,_t]=Cn(d,y,I);tt(ot,T,_t,F,O,V,at,d[2]+K)}function ar(d,y,T,I,F,O,V=0){let at=new Re(new mc(I,F,5,20),O);return at.position.set(d,y,T),at.rotation.y=V,n.add(at),at}function Ei(d,y,T,I,F,O=!1,V=1,at=0){let K=new qn({map:F,transparent:!0,opacity:O?.37:.56,color:O?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...O?{blending:Vo}:{}}),ot=new Re(jt,K);ot.position.set(d,y,T),ot.rotation.x=-Math.PI/2,ot.rotation.z=at,ot.scale.set(I*V,I,1),ot.renderOrder=O?2:1,n.add(ot)}function tn(d,y,T=4.03){tt(d,.119,y,.66,.23,.66,Et),tt(d,.255,y,.57,.1,.57,wt),ye(d,.385,y,.268,.17,ct),ye(d,2.1,y,.223,3.54,w),ye(d,3.78,y,.238,.14,B),tt(d,3.98,y,.67,.26,.67,N);for(let[I,F,O]of[[.78,4.12,Y],[.63,4.23,Z],[.87,4.32,G]])tt(d,F,y,I,.12,I,O);Ei(d,.014,y,1.42,m),ye(d,.422,y,.252,.04,rt),ye(d,3.719,y,.253,.034,rt);for(let I of[.552,3.64]){let F=new Re(new Mi(.226,.226,.143,23,1,!0),X);F.position.set(d,I,y),n.add(F)}}function en(d,y,T,I,F=!0){let O=Math.min(.072,y*.092,T*.095),V=O*.72;F&&Ae(d,0,I+T/2,.055,y,T,.05,ge);for(let K of[I,I+T])Ae(d,0,K,0,y+O,.072,.097,G),Ae(d,0,K,-.054,y-O,.012,.014,lt);for(let K of[-1,1])Ae(d,K*y*.5,I+T*.5,0,O,T,.096,B),Ae(d,K*y*.5,I+T*.5,-.053,O*.19,T-.07,.014,lt);let at=y>1.75?7:y>1.04?5:3;for(let K=1;K<=at;K++){let ot=y*(K/(at+1)-.5);Ae(d,ot,I+T*.5,0,V*.58,T-.066,.059,B)}for(let K of[.205,.795])Ae(d,0,I+T*K,-.013,y-O,V*.7,.091,G)}let cr=Y1({block:Ht,surface:p,wood:l});function Ps(d,y,T){_.push([d,y,3.8,.87]),cr(d,y,T)}let Rn=X1({box:tt,block:Ht,cyl:ye,surface:S,wood:l,stone:u,boxG:Bt});function wn(d,y,T){Ps(d,y,3.98),Ei(d-.12,.022,y,3.52,h,!0,.86)}function Nn(d,y,T){let F=T*.77;ye(d,3.88,y,.015,.55,ct),Ht(d,3.14+.3,y,1,.125,1,G,.26,xe),Ht(d,3.14-.265,y,.91,.086,.91,G,.26,ue);let O=new Re(Wt,He.clone());O.position.set(d,3.14,y),O.rotation.y=.26,n.add(O),Q.push([O,F]),_.push([d,y,3.5,.76]),Ht(d,3.14+.215,y,1.02,.049,1.02,vt,.26,ue),Ht(d,3.14-.224,y,.87,.037,.87,vt,.26,ue);for(let at=0;at<6;at++){let K=at*Math.PI/3+.26;ye(d+Math.sin(K)*.214,3.14,y+Math.cos(K)*.214,.014,.47,B)}ye(d,3.14+.39,y,.065,.09,vt),ye(d,3.14-.34,y,.052,.09,vt),ye(d,3.14-.43,y,.034,.14,mt),ye(d,3.14-.545,y,.031,.13,Ct),ye(d,3.14-.625,y,.023,.079,vt);let V=new Re(new Un(1.09,1.09),new qn({map:h,transparent:!0,opacity:.27,blending:Vo,depthWrite:!1}));V.position.set(d,3.14,y),n.add(V),Q.push([V,F,!0]),Ei(d-.12,.022,y,3.72,h,!0,.86)}function pi(d,y,T,I=!1){for(let[F,O,V]of[[3.89,.13,rt],[4.01,.26,G],[4.17,.102,Y],[4.26,.085,Z],[4.39,.2,w]])tt(d,F,y,I?T:O,.1,I?O:T,V);for(let F of[-1,1]){let O=F*.137;tt(d+(I?0:O),4.082,y+(I?O:0),I?T-.16:.035,.194,I?.035:T-.16,X),tt(d+(I?0:O*1.12),4.225,y+(I?O*1.12:0),I?T-.16:.022,.048,I?.022:T-.16,lt)}}function ti(d,y={}){let{outer:T=!1}=y;he.thresholds.find(V=>Math.hypot(d[0]-V.x,d[1]-V.z)<.09)&&(y={...y,open:!0});let F=Lm(d,y,W(d[0],d[1])),O=T?w:B;for(let V of[-1,1])Ae(d,V*1.41,1.77,0,.2,3.54,.34,O),Ae(d,V*1.41,.2,0,.37,.31,.39,Et);Ae(d,0,3.38,0,3.03,.22,.41,O),Ae(d,0,3.54,0,3.26,.145,.49,rt),Ae(d,0,3.71,0,3.3,.155,.48,Y),Ae(d,0,.065,0,2.64,.12,.43,H),E(d,F)}tt(0,-.17,-2.61,4.52,.27,24.76,$),tt(5.22,-.171,-12.95,10.48,.27,4.57,$),Yt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),tt(-2.27,.005,-2.64,.13,.025,24.5,$e),tt(2.27,.005,-.59,.13,.025,20.56,$e),tt(4.1,.005,-15.19,12.76,.025,.13,$e),tt(6.34,.005,-10.71,8.2,.025,.13,$e);let ei=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let d of ei)tn(-2.2,d),d>=-9.08&&tn(2.2,d);tn(2.2,-10.75);for(let d of[2.2,4.9,7.6,10.17])tn(d,-15.18),d>2.2&&tn(d,-10.73);for(let d=0;d<ei.length-1;d++){let y=(ei[d]+ei[d+1])/2,T=ei[d]-ei[d+1];if(tt(-2.32,1.88,y,.19,3.7,T,zt),tt(-2.31,4.082,y,.2,.727,T,G),tt(-2.19,.47,y,.11,.73,T-.19,w),tt(-2.15,.85,y,.13,.1,T-.28,B),en([-2.16,y,-Math.PI/2],T-.62,1.88,1.04,!0),tt(-2.086,3.112,y,.077,.32,T-.37,X),tt(-2.082,3.289,y,.067,.039,T-.34,rt),Ei(-.65,.018,y+.035,3.1,h,!0,1.06,.08),pi(-2.16,y,T),y>-10.4){pi(2.16,y,T),tt(2.21,.5,y,.22,.11,T-.3,B),tt(2.21,.14,y,.22,.12,T-.28,Et);for(let I=-2;I<=2;I++)tt(2.21,.34,y+I*.44,.078,.34,.085,G)}}for(let d of[-15.21,-10.73]){let y=d<-14?2.16:2.28,T=10.14;for(let I=0;I<3;I++){let F=y+(T-y)*I/3,O=y+(T-y)*(I+1)/3,V=(F+O)/2,at=O-F;if(pi(V,d,at,!0),d<-14)tt(V,1.9,d,at,3.72,.17,zt),tt(V,.44,d,at-.2,.72,.15,w),en([V,d+.17,Math.PI],at-.58,1.78,1.04,!0);else{tt(V,.51,d,at-.24,.12,.24,B),tt(V,.12,d,at-.27,.12,.22,Et);for(let K=-2;K<=2;K++)tt(V+K*.43,.33,d,.083,.32,.083,G)}}}tt(0,1.84,-15.22,4.51,3.68,.22,zt),en([0,-14.99,Math.PI],2.65,1.78,1.03,!0),tt(0,4.054,-15.16,4.51,.79,.18,G),tt(0,3.814,-15.03,4.22,.216,.104,X),tt(0,3.971,-14.99,4.43,.04,.06,rt);for(let d of[-1,1])tt(d*1.8,1.67,9.47,.94,3.34,.2,w),tt(d*1.43,1.65,10.1,.19,3.3,1.34,B);tt(0,3.9,9.47,4.51,1.46,.2,G),tt(0,-.074,10.16,2.88,.15,1.52,$),tt(0,3.33,10.16,2.88,.17,1.52,B),tt(0,1.64,10.94,2.89,3.31,.16,G),en([0,10.79,0],2.42,1.78,1.03,!0);let Ti=[],lr=new Map,Is=new Set,zs=k1(n,s,dn),ls=[],U=V1(ls,za);function it(d,y){let T=zi.court;return d>T.x0+.1&&d<T.x1-.1&&y>T.z0+.1&&y<T.z1-.1||he.ladies.some(({b:I})=>d>I.x0+.1&&d<I.x1-.1&&y>I.z0+.1&&y<I.z1-.1)||he.courts.some(({id:I,b:F})=>I==="queen-mother"&&d>F.x0+.1&&d<F.x1-.1&&y>F.z0+.1&&y<F.z1-.1)}function ft(d,y,T,I,F,O,V){return y<3&&it(d,T)||!zs.add(d,y,T,I,F,O,V)?null:(ls.push([d,y,T]),[d,T])}function b(d,y,T={}){let I=D1(T);if(!I)return null;let F=I==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(T.id||"")?-d[3]:d[3],O=String(T.id||d.slice(0,2).join(",")),[V,at]=Cn(d,y*(T.lateral??1.93),F*(T.distance??(T.perimeter?3.15:.78))),[K,ot]=G1(O,y,V,at);return ft(K,T.y??za(K,ot,!1),ot,d[2]+(F<0?Math.PI:0),I,O,y)}function E(d,y){if(Is.has(y.id))return;Is.add(y.id);let T=new An,I=[],F=[],O=[];T.position.set(y.x,0,y.z),T.rotation.y=d[2];let V=(at,K,ot,_t,qt,se,ie,Me)=>{let Ce=new an;Ce.position.set(K,ot,_t),Ce.scale.set(qt,se,ie),at.add(Ce);let Ee=he.gates.some(oi=>oi.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",Jn=Me.id+"|"+Ee,_n=lr.get(Jn);_n||(_n={mat:Me,parts:[],mesh:null},lr.set(Jn,_n));let ri={node:Ce,batch:_n,i:_n.parts.length};_n.parts.push(ri),O.push(ri)};for(let at of[-1,1]){let K=new An;K.position.x=at*1.28,T.add(K),I.push({pivot:K,side:at});let ot=-at*.64;V(K,ot,1.657,0,1.267,2.994,.119,w),y.portal&&at===1&&V(K,-1.279,1.657,0,.061,2.994,.142,B);for(let _t of[-1,1]){let qt=_t*.068;V(K,ot,1,qt,1.046,1.015,.026,B),V(K,ot,2.43,qt,1.046,1.007,.026,B);for(let se of[1.5,1.69,2.92])V(K,ot,se,qt,1.206,.047,.081,G);for(let se of[-1,1])V(K,ot+se*.503,2.43,qt,.031,1.02,.051,lt),V(K,ot+se*.491,1,qt,.025,.99,.047,H);for(let se of[-.31,0,.31])V(K,ot+se,2.43,qt,.031,.896,.051,G);V(K,-at*1.03,1.387,qt,.126,.163,.052,vt),V(K,-at*1.036,1.347,_t*.107,.059,.071,.047,ct)}}if(y.guardSide&&y.monument!=="umen")for(let at of y.pair?[-1,1]:[1]){let K=b([...d,y.guardSide],at,y);K&&F.push(K)}T.updateMatrixWorld(!0),Ti.push({gate:y,group:T,parts:O,angle:d[2],hinges:I,guards:F,open:0,waiting:!1,swing:1,access:"unbuilt"})}function L(){for(let d of lr.values()){let y=new Zi(Bt,d.mat,d.parts.length);for(let T of d.parts)y.setMatrixAt(T.i,T.node.matrixWorld);y.receiveShadow=r,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,d.mesh=y,n.add(y)}}function k(d){for(let{pivot:y,side:T}of d.hinges)y.rotation.y=T*d.swing*d.open*Math.PI*.5;d.group.updateMatrixWorld(!0);for(let{node:y,batch:T,i:I}of d.parts)T.mesh.setMatrixAt(I,y.matrixWorld),T.mesh.instanceMatrix.needsUpdate=!0}function W(d,y){return zi.gates.find(T=>Math.hypot(d-T.x,y-T.z)<.15)||he.gates.find(T=>Math.hypot(d-T.x,y-T.z)<.1)||he.thresholds.filter(T=>Math.hypot(d-T.x,y-T.z)<.1).map(T=>({...T,label:T.name,guardSide:1,pair:!0}))[0]}function J(d,y,T,I=!1){for(let F of Ti){if(!F.open&&!F.waiting&&Math.abs(F.gate.x-d)>4.4&&F.access!=="portal"||!F.open&&!F.waiting&&Math.abs(F.gate.z-y)>4.4&&F.access!=="portal")continue;let O=vl(d,y,F.gate,F.waiting),V=F.access==="open"&&(O.near||!O.clear&&F.open>.55);if(V&&!F.waiting&&F.open<.02){let K=(d-F.gate.x)*Math.sin(F.angle)+(y-F.gate.z)*Math.cos(F.angle);F.swing=F.gate.id==="cabinet"||K<=0?1:-1}F.waiting=V;let at=Pm(F.open,V,T,na||I);F.open!==at&&(F.open=at,k(F))}}function st(d,y){return Pt.clear(d,y)?Ti.every(T=>{let I=T.gate;if(Math.abs(I.x-d)>3.2||Math.abs(I.z-y)>3.2)return!0;let F=vl(d,y,I);return(I.id==="cross"||I.id==="screen")&&Math.abs(F.along)<.19&&Math.abs(F.cross)>1.23&&Math.abs(F.cross)<zi.w+.06?!1:T.access==="open"&&T.open>=.78||F.clear}):!1}ti([0,9.3,0]),ti([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let d of[-2.4,-7.2,-12.4,4.25])wn(-.1,d,d+8);wn(4.3,-12.95,6),wn(8.35,-12.95,7);let nt=S("#625e57",l,.86),pt=S("#536a69",l,.86);function dt(d,y,T,I,F,O=!1){if(I<.33||F<.44)return;let V=(K,ot,_t,qt,se,ie,Me=0)=>tt(d+(O?ot:K),T+Me,y+(O?K:ot),O?se:qt,_t,O?qt:se,ie);V(0,0,.048,F*.64,I,nt);for(let K of[-1,1])V(K*F*.33,0,.071,.085,I,pt,-.014),V(K*F*.371,0,.094,.035,I,lt,-.022);let at=Math.max(1,Math.floor(I/2.8));for(let K=0;K<at;K++){let ot=(K+.5)*I/at-I*.5;V(0,ot,.088,F*.71,.175,G,-.017),V(0,ot,.096,F*.59,.047,pt,-.021)}}tt(0,4.56,-2.66,4.7,.26,24.8,G),tt(6.26,4.56,-12.95,8.1,.26,4.6,G),dt(0,-2.57,4.404,23.72,4.4),dt(6.36,-12.95,4.396,7.66,4.31,!0);for(let d=0;d<34;d++){let y=9.18-.714*d;tt(0,4.35,y,4.66,.136,.105,d%4===0?Y:H),d%4===0&&tt(0,4.22,y,4.68,.07,.25,G)}for(let d=0;d<12;d++){let y=2.24+d*.707;tt(y,4.35,-12.95,.1,.133,4.64,d%4===0?Y:H),d%4===0&&tt(y,4.24,-12.95,.19,.09,4.56,G)}let gt=S("#737d81",u);M("stone.webp",[gt],{bump:.012,repeatX:8,repeatY:8}),tt(6.8,-.52,3.6,8.9,.61,20.5,gt),tt(6.77,-.534,-8.7,8.91,.54,4.35,gt);let xt=S("#aeaa9b",u,.61),Lt=S("#686c6c",u,.8),Ut=document.createElement("canvas");Ut.width=256,Ut.height=128;let St=Ut.getContext("2d"),Ft=St.createLinearGradient(0,0,256,128);Ft.addColorStop(0,"#1c3032"),Ft.addColorStop(.52,"#304448"),Ft.addColorStop(1,"#243c40"),St.fillStyle=Ft,St.fillRect(0,0,256,128);for(let d=0;d<320;d++){let y=a(d+4)*256,T=a(d+25)*128,I=6+a(d+378)*26;St.strokeStyle=d%4?"#99bbc115":"#e7d4a924",St.lineWidth=.25+a(d+51)*.65,St.beginPath(),St.moveTo(y,T),St.quadraticCurveTo(y+I*.6,T+1.6,y+I,T-.47),St.stroke()}let Mt=new fn(Ut);Mt.colorSpace=Ie,Mt.wrapS=Mt.wrapT=Wn,Mt.repeat.set(2.2,1.8);let Ot=(d,y,T,I)=>tt((d.x0+d.x1)*.5,y,(d.z0+d.z1)*.5,d.x1-d.x0,T,d.z1-d.z0,I),Vt=hn.bounds,Xt=hn.pool,Le={x0:6,x1:30,z0:-26.5,z1:4.5};for(let d of[{...Le,x1:Xt.x0},{...Le,x0:Xt.x1},{x0:Xt.x0,x1:Xt.x1,z0:Le.z0,z1:Xt.z0},{x0:Xt.x0,x1:Xt.x1,z0:Xt.z1,z1:Le.z1}])Ot(d,-.34,.34,gt);Yt.push(Vt),$t.push(Xt,...hn.lawns);for(let d of hn.lawns)Ot(d,-.045,.106,de);let pe=Mg(n,Xt,Mt,{lit:r}),Se=S("#c0b9ab",u,.77),Oe=S("#928773",u,.83),De=S("#a1865f",u,.71,.13),Be=S("#8b7c65",u,.89),Ke=new Mi(.093,.099,1,16),Pn=new rs(1,8,6);function Kr(d,y,T,I){Ht(d,y,T,.99,.029,.99,Be,0,Ke,Math.PI/2),Ht(d,y,T+I*.021,.027,.03,.023,De,0,Tt);for(let F=0;F<5;F++){let O=F*Math.PI*2/5;Ht(d+Math.cos(O)*.045,y+Math.sin(O)*.045,T+I*.022,.028,.015,.016,De,0,Pn,0,O)}}let hs=new Mi(.071,.109,1,6),zc=new Mi(.087,.054,1,8);function jr(d,y,T,I,{bridge:F=!1,height:O=.43,finish:V=()=>0}={}){let at=T-d,K=I-y,ot=Math.hypot(at,K);if(ot<.075)return;let _t=-Math.atan2(K,at),qt=at/ot,se=K/ot,ie=F?.5:.65,Me=Math.max(1,Math.round(ot/ie)),Ce=ot/Me,Ee=(O-.119)/.311,Jn=_n=>.119+(_n-.119)*Ee;for(let _n=0;_n<Me;_n++){let ri=(_n+.5)*Ce,oi=d+ri*qt,Gi=y+ri*se,$u=V(oi,Gi),Ku=F?Math.atan2(V(oi+.015,Gi)-V(oi-.015,Gi),.03):0;Ht(oi,$u+O,Gi,Ce+(F?.012:.003),.101,.129,Se,_t,Bt,0,Ku),Ht(oi,$u+O-.067,Gi,Ce-.009,.035,.109,Oe,_t,Bt,0,Ku),Ht(oi,$u+.119,Gi,Ce-.011,.059,.139,xt,_t,Bt,0,Ku);for(let tx of[-1,1]){let Up=ri+tx*Ce*.24,jc=d+Up*qt,Qc=y+Up*se,ju=V(jc,Qc);Ht(jc,ju+Jn(.204),Qc,.98,.131*Ee,.98,Se,_t,hs),Ht(jc,ju+Jn(.284),Qc,1,.088*Ee,1,Oe,_t,zc),tt(jc,ju+Jn(.352),Qc,.111,.075*Ee,.111,xt,_t)}}for(let _n of[0,ot]){let ri=d+_n*qt,oi=y+_n*se,Gi=V(ri,oi);tt(ri,Gi+.096,oi,.24,.14,.24,xt,_t),tt(ri,Gi+O*.56,oi,.183,O*.76,.183,Se,_t),tt(ri,Gi+O+.032,oi,.235,.079,.235,Oe,_t),Ht(ri,Gi+O+.113,oi,.106,.074,.106,Se,_t,Tt)}}let gn=hn.bridges[0],hr=(gn.z0+gn.z1)/2,Sg=gn.z1-gn.z0;for(let d of[Xt.x0,Xt.x1]){let y=(Xt.z0+Xt.z1)/2,T=Xt.z1-Xt.z0,I=d===Xt.x0?.062:-.062;tt(d,-.258,y,.29,.61,T+.13,Lt),tt(d,.056,y,.291,.113,T+.18,xt),tt(d,.118,y,.326,.047,T+.18,Oe);for(let[F,O]of[[Xt.z0+.2,gn.z0-.43],[gn.z1+.39,-10.51],[-9.21,Xt.z1-.21]])jr(d+I,F,d+I,O)}for(let d of[Xt.z0,Xt.z1]){let y=(Xt.x0+Xt.x1)*.5,T=Xt.x1-Xt.x0,I=d===Xt.z0?.073:-.073;tt(y,-.258,d,T,.6,.24,Lt),tt(y,.057,d,T-.19,.112,.29,xt),tt(y,.116,d,T-.23,.047,.31,Oe),jr(Xt.x0+.24,d+I,Xt.x1-.24,d+I)}be(gn,Bs);let ep=21,Lc=(gn.x1-gn.x0)/ep;for(let d=0;d<ep;d++){let y=gn.x0+(d+.5)*Lc,T=Bs(y,hr),I=Math.atan2(Bs(y+.01,hr)-Bs(y-.01,hr),.02);Ht(y,T-.209,hr,Lc+.022,.362,Sg+.3,Lt,0,Bt,0,I);for(let F of[gn.z0-.155,gn.z1+.155])Ht(y,T-.062,F,Lc-.013,.173,.129,d%4?xt:Se,0,Bt,0,I),Ht(y,T+.028,F,Lc+.004,.044,.159,Oe,0,Bt,0,I),d%3===1&&Kr(y,T-.033,F+(F>hr?.071:-.071),F>hr?1:-1)}for(let d of[gn.z0-.106,gn.z1+.106]){let y=I=>Bs(I,hr),T=[gn.x0+.05,gn.x0+1.5,(gn.x0+gn.x1)*.5,gn.x1-1.5,gn.x1-.05];jr(T[0],d,T.at(-1),d,{bridge:!0,height:.69,finish:y});for(let I of T.slice(1,-1)){let F=y(I);tt(I,F+.379,d,.162,.757,.206,Se),tt(I,F+.749,d,.224,.098,.253,Oe),Ht(I,F+.831,d,.122,.109,.122,Se,0,Tt)}}function ni(d,y,T,I){tt(d,-.05,y,T+.6,.42,I+.75,Et),tt(d,1.53,y,T,2.7,I,zt);let F=y+I/2+.065;for(let V=-Math.floor(T/2);V<=Math.floor(T/2);V+=2)tt(d+V,1.43,F,.15,2.63,.18,w),en([d+V+.82,F,Math.PI],1.28,1.71,.76,!0);let O=Math.atan2(1.06,I/2);for(let V of[-1,1])Ht(d,3.34,y+V*I*.26,T+.85,.16,Math.hypot(I/2,1.06)+.65,Kt,0,Bt,V*O),tt(d,2.83,y+V*(I/2+.35),T+.94,.16,.17,Dt);tt(d,3.91,y,T+.46,.17,.15,Dt)}let Dc=document.createElement("canvas");Dc.width=512,Dc.height=128;let Ai=Dc.getContext("2d");Ai.fillStyle="#938e80",Ai.fillRect(0,0,512,128),Ai.globalAlpha=.38,Ai.drawImage(u.image,0,0,512,128),Ai.globalAlpha=1;for(let d=0;d<2;d++){let y=d*64,T=d*64;for(let I=-1;I<4;I++){let F=I*128+T;Ai.fillStyle=I%3?"#615b5015":"#e0d7b921",Ai.fillRect(F,y,128,64),Ai.fillStyle="#504b413e",Ai.fillRect(F,y,128,2),Ai.fillRect(F,y,2,64),Ai.fillStyle="#d5cec01f",Ai.fillRect(F+2,y,1,64)}}let ia=new fn(Dc);ia.colorSpace=Ie,ia.wrapS=ia.wrapT=Wn,ia.anisotropy=Math.min(8,vn.capabilities.getMaxAnisotropy());let wg=S("#ada99e",ia,.94,0,{side:qe}),Uc=[],np=[],ip=[];function Eg(d,y,T,I){for(let F of[-1,1]){let O=F*.218,V=.035,at=.375,K=T*.5,ot=Uc.length/3,_t=I?d-K:y-K,qt=_t+T;I?Uc.push(_t,V,y+O,qt,V,y+O,_t,at,y+O,qt,at,y+O):Uc.push(d+O,V,_t,d+O,V,qt,d+O,at,_t,d+O,at,qt),np.push(_t/2.86,0,qt/2.86,0,_t/2.86,1,qt/2.86,1),ip.push(ot,ot+1,ot+2,ot+2,ot+1,ot+3)}}function Tg(){let d=new Ve;d.setIndex(ip),d.setAttribute("position",new _e(Uc,3)),d.setAttribute("uv",new _e(np,2)),d.computeVertexNormals();let y=new Re(d,wg);y.receiveShadow=r,n.add(y)}function sp(d,y,T,I){if(T<.08)return;let F=(V,at,K,ot,_t,qt)=>tt(d+(I?V:0),at,y+(I?0:V),I?K:_t,ot,I?_t:K,qt);F(0,.202,T,.4,.408,Et),Eg(d,y,T,I),F(0,.415,T,.087,.445,xt),F(0,2.38,T,.051,.365,B),F(0,2.528,T+.035,.073,.485,H);for(let V of[-1,1])tt(d+(I?0:V*.255),2.581,y+(I?V*.255:0),I?T+.04:.14,.07,I?.14:T+.04,Dt);let O=Math.floor(T/3.25);for(let V=1;V<=O;V++)F((V/(O+1)-.5)*T,.21,.115,.38,.451,xt)}function Ye(d,y,T){let I=(y+T)/2,F=T-y;tt(d,1.18,I,.29,2.52,F,zt),sp(d,I,F,!1),tt(d,2.52,I,.53,.17,F+.12,Kt),tt(d-.13,2.43,I,.17,.061,F+.1,Dt)}function We(d,y,T){let I=(y+T)/2,F=T-y;tt(I,1.18,d,F,2.52,.29,zt),sp(I,d,F,!0),tt(I,2.52,d,F+.12,.17,.53,Kt),tt(I,2.42,d+.13,F+.1,.058,.17,Dt)}let sa=hn.exits.east,Qr=hn.exits.south,ra=hn.exits.north;Ye(Vt.x1+.3,Vt.z0,sa.z-1.42),Ye(Vt.x1+.3,sa.z+1.42,Vt.z1),We(Vt.z1-.24,Vt.x0,Qr.x-1.42),We(Vt.z1-.24,Qr.x+1.42,Vt.x1+.34),We(Vt.z0-.23,Vt.x0,ra.x-1.42),We(Vt.z0-.23,ra.x+1.42,Vt.x1+.34),Ye(Vt.x0+.225,Vt.z0,-14.91),Ye(Vt.x0+.225,-10.97,Vt.z1);function pn(d,y,T,I=!1,F={}){let O=[d,y,T];ti(O,{outer:!0,open:I,...F});let V=Math.cos(T),at=-Math.sin(T);for(let K of[-1,1])tn(d+K*1.76*V,y+K*1.76*at,4.03);for(let K=-2;K<=2;K++){let ot=K*.22;Ae(O,0,4.512-Math.abs(K)*.123,ot,4.31+Math.abs(K)*.14,.122,.277,Kt)}Ae(O,0,4.67,0,4.48,.082,.15,Dt),Ae(O,0,4.09,0,4.1,.15,.916,Y)}pn(Vt.x1+.26,sa.z,Math.PI/2,!0),pn(Qr.x,Vt.z1-.17,0,Qr.open,{id:"yardSouth",label:Qr.label}),pn(ra.x,Vt.z0-.16,Math.PI,ra.open,{id:"yardNorth",label:ra.label});let us=[Vt.x1+.26,sa.z,Math.PI/2],Nc=S("#a78350",null,.61,.29),Ag=S("#4e382c",l,.69);Ae(us,0,3.98,-.53,2.038,.78,.145,Ag),Ae(us,0,3.982,-.61,1.77,.753,.032,z);for(let d of[3.59,4.37])Ae(us,0,d,-.608,2.11,.039,.096,Nc);for(let d of[-1,1]){let y=d*1.196;Ae(us,y,3.945,-.57,.246,.63,.089,w),Ae(us,y,4.31,-.567,.332,.07,.155,Nc),Ae(us,d*1.56,4.22,-.427,.294,.13,.28,Y),Ae(us,d*1.56,4.13,-.431,.225,.06,.237,Nc),Ae(us,d*1.57,3.65,-.396,.401,.12,.27,B)}for(let d=0;d<12;d++){let y=(d-5.5)*.291;Ae(us,y,4.315,-.654,.093,.083,.05,[Y,Nc,H][d%3])}let wu=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[d,y,T]of r?wu:[wu[0],wu[3]]){let I=new _c("#ffbb78",T,5.6,2);I.position.set(d,1.71,y),n.add(I),Ei(d+.38,.012,y,1.24,m,!1,.73,.11)}let Cg=new Dr(1,1),rp=S("#4e5441",u,.99),op=S("#5c584c",u,.96);for(let d of hn.trees){for(let y=0;y<7;y++){let T=y*2.399+d.variant*.58,I=.14+a(y+d.variant*27)*.11,F=d.x+Math.cos(T)*I,O=d.z+Math.sin(T)*I;Ht(F,.038,O,.093+a(y+19)*.043,.071+a(y+10)*.055,.084,y%3?op:rp,T,Cg,.16,.22)}Ei(d.x,.019,d.z,2.14,m,!1,.67,.34)}let Rg=q1({block:Ht,surface:p,stone:u,wood:l}),oa=[],ap=[],Pg=H1(he.galleries);function cp(d,y,T=0){return T<3&&(Pg(d,y,.22)||W1(oa,d,y))?!1:(T<3&&_.push([d,y,4,.76]),Rg(d,y,T),!0)}function Ls(d,y){ap.push([d,y])}for(let[d,y]of hn.posts)Ls(d,y);let Zn=En.bounds,Eu=Zn.x1+.19,Tu=Zn.z0-.18,Au=Zn.z1+.18;function Fn(d,y,T,I,F=!1){let O=y===I,V=O?T-d:I-y,at=(d+T)*.5,K=(y+I)*.5;tt(at,1.9,K,O?V:.185,3.8,O?.185:V,zt),tt(at,.49,K,O?V:.214,.78,O?.214:V,G),tt(at,.91,K,O?V:.227,.084,O?.227:V,B);let ot=Math.max(1,Math.floor(V/1.13));if(V>.39)for(let _t=0;_t<ot;_t++)for(let qt of[-.118,.118]){let se=((_t+.5)/ot-.5)*V,ie=V/ot-.091;tt(at+(O?se:qt),.47,K+(O?qt:se),O?ie:.043,.47,O?.043:ie,B),tt(at+(O?se:qt*1.22),.47,K+(O?qt*1.22:se),O?ie-.068:.018,.36,O?.018:ie-.068,G)}for(let _t of[3.51,3.65,3.87])tt(at,_t,K,O?V:.22,.075,O?.22:V,_t===3.65?X:B);if(!F)for(let[_t,qt]of[[.23,1],[.77,-1]]){let se=O?d+V*_t:d,ie=O?y:y+V*_t,Me=Math.min(1.05,V*.36);tt(se,2.035,ie,O?Me:.226,1.35,O?.226:Me,G);let Ce=O?[se,ie+.173,Math.PI]:[se+.173,ie,-Math.PI/2],Ee=O?[se,ie-.173,0]:[se-.173,ie,Math.PI/2];en(Ce,Me-.11,1.29,1.39,!0),en(Ee,Me-.11,1.29,1.39,!0)}}for(let d of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Fn(...d);function ur(d,y,T,I){y>3&&oa.push(...d);let F=at=>Array.from(new Set(d.flatMap(K=>[K[at+"0"],K[at+"1"]]))).sort((K,ot)=>K-ot),O=F("x"),V=F("z");for(let at=1;at<O.length;at++)for(let K=1;K<V.length;K++){let[ot,_t,qt,se]=[O[at-1],O[at],V[K-1],V[K]],ie=(ot+_t)*.5,Me=(qt+se)*.5;d.some(Ce=>nn(Ce,ie,Me))&&Ot({x0:ot,x1:_t,z0:qt,z1:se},y,T,I)}}let lp=En.approach.slice(0,4);Yt.push(...En.approach),ur(lp,4.14,.28,G),dt(37.22,-12.95,4.017,4.77,2.45,!0),dt(40.74,-16.35,4.019,4.3,2.62);for(let d=0;d<10;d++)for(let y=0;y<8;y++){let T=34.55+(d+.5)*1.01,I=-19.12+(y+.5)*1;if(!lp.some(O=>nn(O,T,I)))continue;tt(T,4,I,1.02,.105,.17,(y+d)%4===0?w:H)}for(let[d,y,T]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])wn(d,y,T);Yt.push(Zn),$t.push(...En.lawns);for(let d of En.lawns)Ot(d,-.045,.106,de);Ye(Zn.x0-.16,Zn.z0,-18.8),Ye(Zn.x0-.16,-16.08,Zn.z1),pn(Zn.x0-.13,En.entries.toCourt.z,Math.PI/2,!0);let aa=En.exits.east,ca=En.exits.north,la=En.exits.south;Ye(Eu,Zn.z0,aa.z-1.42),Ye(Eu,aa.z+1.42,Zn.z1),We(Tu,Zn.x0,ca.x-1.42),We(Tu,ca.x+1.42,Zn.x1+.19),We(Au,Zn.x0,la.x-1.42),We(Au,la.x+1.42,Zn.x1+.19),pn(Eu,aa.z,Math.PI/2,aa.open),pn(ca.x,Tu,Math.PI,ca.open,{id:"residenceNorth",label:ca.label}),pn(la.x,Au,0,la.open,{id:"residenceSouth",label:la.label}),ni(47.22,-28.54,8.63,3.71),ni(60.35,-4.75,6.65,3.66);for(let[d,y]of En.posts)Ls(d,y);let mi=Mn.bounds,to=Mn.northGate,ha=Mn.eastGate,Cu=mi.z0-.18,Ru=mi.z1+.18,Pu=mi.x1+.18,Iu=mi.x0-.15,ua=54.34,hp=52.92,up=55.76;Yt.push(...Mn.approach),ur(Mn.approach,4.18,.24,G),dt(ua,-28.05,4.061,5.27,2.67);for(let d of[hp,up])Fn(d,-31,d,-24.83);for(let d=0;d<6;d++){let y=-30.61+d*1.03;tt(ua,4.03,y,2.91,.132,.179,d%2?H:Y)}wn(ua,-28.16,18),Yt.push(mi),$t.push(...Mn.lawns);for(let d of Mn.lawns)Ot(d,-.045,.106,de);We(Ru,mi.x0,hp),We(Ru,up,mi.x1),pn(ua,Ru,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),We(Cu,mi.x0,to.x-1.42),We(Cu,to.x+1.42,mi.x1),Ye(Pu,mi.z0,ha.z-1.42),Ye(Pu,ha.z+1.42,mi.z1),pn(to.x,Cu,Math.PI,to.open,{id:"northCourtNorth",label:to.label}),pn(Pu,ha.z,Math.PI/2,ha.open,{id:"northCourtEast",label:ha.label});let fa=Mn.westGate;Ye(Iu,mi.z0,fa.z-1.42),Ye(Iu,fa.z+1.42,mi.z1),pn(Iu,fa.z,-Math.PI/2,fa.open,{id:"northCourtWest",label:fa.label});for(let d=0;d<Mn.arcade.length;d++){let y=Mn.arcade[d];if(tn(46.1,y,3.81),tn(47.24,y,3.81),Mn.arcade[d+1]-y<2.1){let T=y+.98;pi(46.14,T,1.96),tt(46.64,4.35,T,1.73,.27,2,G),tt(46.64,4.52,T,2.06,.17,2.05,Kt)}}ni(47.47,-47.33,8.95,3.92),ni(60.49,-48.16,8.48,3.89);for(let[d,y]of Mn.posts)Ls(d,y);let je=on.bounds,xn=on.pond,eo=on.northGate,fr=on.eastGate,Fc=on.entry.x,fp=52.88,dp=55.8;Yt.push(...on.approach),ur(on.approach,4.23,.23,G),dt(Fc,-48.46,4.114,6.37,2.63);for(let d of[fp,dp])Fn(d,-51.32,d,-44.5);for(let d=0;d<7;d++){let y=-50.94+d*1.03;tt(Fc,4.07,y,2.87,.135,.178,d%3?H:Y)}wn(Fc,-48.23,21),We(je.z1+.15,je.x0,fp),We(je.z1+.15,dp,je.x1),pn(Fc,je.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),We(je.z0-.18,je.x0,eo.x-1.42),We(je.z0-.18,eo.x+1.42,je.x1+.19),Ye(je.x1+.18,je.z0,fr.z-1.42),Ye(je.x1+.18,fr.z+1.42,je.z1),Ye(je.x0-.16,je.z0,je.z1),pn(eo.x,je.z0-.18,Math.PI,eo.open,{id:"gardenNorth",label:eo.label}),pn(je.x1+.18,fr.z,Math.PI/2,fr.open,{id:"gardenEast",label:fr.label});let dr=new Bo;dr.moveTo(je.x0,-je.z0),dr.lineTo(je.x1,-je.z0),dr.lineTo(je.x1,-je.z1),dr.lineTo(je.x0,-je.z1),dr.closePath();let pp=new zr;pp.absellipse(xn.x,-xn.z,xn.rx+.08,xn.rz+.08,0,Math.PI*2,!0),dr.holes.push(pp);let mp=new pc(dr,42),Oc=mp.attributes.uv;for(let d=0;d<Oc.count;d++)Oc.setXY(d,Oc.getX(d)*.12,Oc.getY(d)*.12);let Bc=new Re(mp,de);Bc.rotation.x=-Math.PI*.5,Bc.position.y=.008,Bc.receiveShadow=r,n.add(Bc);let Ig=Su(n,{x:xn.x,z:xn.z,rx:xn.rx+.045,rz:xn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},Mt,{lit:r}),zg=new Dr(1,1);for(let[d,y,T]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let I=xn.x+Math.cos(d)*(xn.rx-.22),F=xn.z+Math.sin(d)*(xn.rz-.27);Ht(I,T*.27-.077,F,y,T*.68,y*.81,d>2&&d<3?Et:xt,d,zg,.12,.34)}for(let d=0;d<56;d++){let y=d/56*Math.PI*2,T=(d+1)/56*Math.PI*2,I=xn.x+Math.cos(y)*(xn.rx+.105),F=xn.x+Math.cos(T)*(xn.rx+.105),O=xn.z+Math.sin(y)*(xn.rz+.105),V=xn.z+Math.sin(T)*(xn.rz+.105),at=Math.hypot(F-I,V-O),K=-Math.atan2(V-O,F-I),ot=(I+F)*.5,_t=(O+V)*.5;tt(ot,-.163,_t,at+.02,.25,.174,Et,K),tt(ot,-.029,_t,at+.009,.132,.197,d%5===0?Et:xt,K),tt(ot,.043,_t,at+.004,.031,.15,Se,K)}let Lg=S("#c0bcab",Nt,.94,0,{side:qe});function gp(d){for(let y of d.paths){let T=[],I=[],F=[];for(let at=0;at<y.length;at++){let[K,ot]=y[at],[_t,qt]=y[Math.max(0,at-1)],[se,ie]=y[Math.min(y.length-1,at+1)],Me=Math.hypot(se-_t,ie-qt),Ce=d.pathHalfWidth;for(let Ee of[-1,1]){let Jn=K+(ie-qt)/Me*Ce*Ee,_n=ot-(se-_t)/Me*Ce*Ee;T.push(Jn,.026,_n),I.push(Jn/4.24,-_n/4.24)}if(at>0){let Ee=at*2;F.push(Ee-2,Ee-1,Ee,Ee,Ee-1,Ee+1)}}let O=new Ve;O.setIndex(F),O.setAttribute("position",new _e(T,3)),O.setAttribute("uv",new _e(I,2)),O.computeVertexNormals();let V=new Re(O,Lg);V.receiveShadow=r,n.add(V)}}gp(on);let zu=on.pavilion,Lu=zu.x,Du=zu.z,Ds=(d,y,T,I,F)=>{let O=new Re(new Mi(y,T,I,6),F);O.rotation.y=Math.PI/6,O.position.set(Lu,d,Du),O.castShadow=r,O.receiveShadow=r,n.add(O)};Ds(-.04,2.38,2.41,.1,xt),Ds(.01,2.35,2.39,.06,Et);for(let[d,y]of zu.columns)tn(d,y);Ds(4.24,2.61,2.62,.16,X),Ds(4.38,2.86,2.89,.12,Dt),Ds(4.55,2.98,3.12,.213,Kt),Ds(4.89,2.35,2.98,.49,Kt),Ds(5.34,1.08,2.36,.41,Kt),Ds(5.62,.4,1.08,.22,Dt),ye(Lu,5.88,Du,.115,.39,rt),wn(Lu,Du,26);for(let[d,y]of on.lamps)Ls(d,y);let kc=new Dr(1,1);for(let[d,y]of on.rocks.entries())Ht(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,d%2?Et:xt,d*.86,kc,.19,.28);ni(48.05,-75.25,8.8,4),ni(60.16,-75.14,8.9,3.85);let In=$n.bounds,Dg=$n.approach,ke=$n.water,Ci=$n.bridge,no=In.x0-.16,pr=In.x1+.18,da=fr.z;Yt.push(Dg);for(let d of[da-1.41,da+1.41])We(d,fr.x,no);Ye(no,In.z0,da-1.42),Ye(no,da+1.42,In.z1),pn(no,da,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),We(In.z0-.16,no,pr),We(In.z1+.16,no,pr);let Bi=$n.eastGate;Ye(pr,In.z0,Bi.z-1.42),Ye(pr,Bi.z+1.42,In.z1);let Gc=(d,y,T,I)=>tt((d+y)/2,-.019,(T+I)/2,y-d,.052,I-T,de);Gc(In.x0,ke.x0,In.z0,In.z1),Gc(ke.x1,In.x1,In.z0,In.z1),Gc(ke.x0,ke.x1,In.z0,ke.z0),Gc(ke.x0,ke.x1,ke.z1,In.z1);let Ug=Su(n,{x:(ke.x0+ke.x1)*.5,z:(ke.z0+ke.z1)*.5,rx:(ke.x1-ke.x0)*.5,rz:(ke.z1-ke.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},Mt,{lit:r});for(let d of[ke.x0,ke.x1])for(let[y,T]of[[ke.z0,Ci.z0],[Ci.z1,ke.z1]]){let I=Math.ceil((T-y)/.76),F=(T-y)/I,O=d===ke.x0?1:-1;for(let at=0;at<I;at++){let K=y+(at+.5)*F;tt(d,-.137,K,.22,.21,F+.005,Et),tt(d+O*.025,-.03,K,.215,.164,F-.013,at%4?xt:Et),tt(d+O*.025,.06,K,.235,.034,F-.006,Se)}let V=d+O*.09;jr(V,y+.23,V,y+Math.min(1.63,(T-y)*.41),{height:.38}),jr(V,T-Math.min(1.74,(T-y)*.42),V,T-.24,{height:.38})}for(let d of[ke.z0,ke.z1]){let y=(ke.x0+ke.x1)*.5;tt(y,-.048,d,ke.x1-ke.x0,.22,.22,xt),tt(y,.064,d,ke.x1-ke.x0+.1,.035,.23,Se),jr(ke.x0+.13,d,ke.x1-.13,d,{height:.38})}gp($n),be(Ci,vr);let Vc=(Ci.z0+Ci.z1)/2,Ng=Ci.z1-Ci.z0,Uu=18,Nu=(Ci.x1-Ci.x0)/Uu;for(let d=0;d<Uu;d++){let y=Ci.x0+(d+.5)*Nu,T=vr(y,Vc),I=Math.atan2(vr(y+.01,Vc)-vr(y-.01,Vc),.02);tt(y,T-.18,Vc,Nu+.016,.31,Ng+.21,Et,0,Bt,0,I);for(let F of[Ci.z0-.077,Ci.z1+.077])tt(y,T+.27,F,Nu+.012,.113,.126,xt,0,Bt,0,I),(d%4===0||d===Uu-1)&&tt(y,T+.143,F,.123,.36,.15,Et)}for(let[d,y]of $n.lamps)Ls(d,y);for(let[d,y]of $n.rocks.entries())Ht(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,d%2?Et:xt,d*.86,kc,.19,.28);let ii=Mr,fe=ii.frame;pn(pr,Bi.z,Math.PI/2,Bi.open,{id:"eastGardenEast",label:Bi.label}),Yt.push(...ii.arms);let Fg=[{x0:Bi.x-.14,x1:fe.west+.02,z0:fe.neckNorth-.18,z1:fe.neckSouth+.2},{x0:fe.west-.18,x1:fe.east+.2,z0:fe.north-.14,z1:fe.south+.17}];ur(Fg,4.52,.23,G),Fn(Bi.x,fe.neckNorth,fe.west,fe.neckNorth),Fn(Bi.x,fe.neckSouth,fe.west,fe.neckSouth),We(fe.south,fe.west,fe.east),Ye(fe.east,fe.north,fe.south);let Hc=fe.south-fe.north,Wc=(fe.north+fe.south)/2;tt(fe.east,3.54,Wc,.265,1.96,Hc,zt),tt(fe.east-.155,3.94,Wc,.128,.21,Hc,G),tt(fe.east-.18,3.86,Wc,.07,.042,Hc,lt),tt(fe.east-.16,2.77,Wc,.08,.102,Hc,B);for(let d=0;d<ii.bays.length;d++){let y=ii.bays[d];tn(fe.west,y),d&&pi(fe.west,(y+ii.bays[d-1])/2,y-ii.bays[d-1]);let T=[fe.east-.14,y,Math.PI/2];Ae(T,0,1.52,.143,1.72,1.79,.154,G),en(T,1.58,1.27,1.03,!0)}let Xc=fe.west+.03,Og=[[fe.north,fe.neckNorth],[fe.neckSouth,fe.south]];for(let[d,y]of Og){if(y-d<.25)continue;let T=(d+y)*.5,I=y-d;tt(Xc,.143,T,.38,.28,I,Et),tt(Xc,.8,T,.225,.129,I,B),tt(Xc,.34,T,.19,.09,I,G);let F=Math.floor(I/.47);for(let O=0;O<F;O++)tt(Xc,.57,d+(O+.5)*I/F,.1,.46,.104,O%5===0?w:B)}for(let d=0;d<15;d++){let y=fe.north+.54+d*1.22;tt(fe.center,4.21,y,3.54,.15,.143,d%3?H:Y)}for(let[d,y]of ii.lanterns.entries())wn(fe.center,y,31+d);wn(91.37,Bi.z,30);let Fu=fe.south-fe.north+.52,qc=(fe.north+fe.south)/2;for(let d of[-1,1]){let y=fe.center+d*1.03;Ht(y,4.91,qc,2.24,.19,Fu,Kt,0,Bt,0,-d*.345),tt(fe.center+d*2.087,4.57,qc,.108,.13,Fu+.07,Dt),tt(91.91,4.64,Bi.z+d*1.72,4.95,.15,.16,Kt)}tt(fe.center,5.25,qc,.198,.16,Fu+.2,Dt),dt(fe.center,qc,4.343,fe.south-fe.north-.49,fe.east-fe.west-.19),We(fe.north,fe.west-.05,ii.end.x-1.42),We(fe.north,ii.end.x+1.42,fe.east+.05),pn(ii.end.x,ii.end.z,Math.PI,ii.end.open,{id:"sideGalleryNorth",label:ii.end.label}),tt(92.1,-.07,-74.7,5.32,.14,14.95,de),Ye(pr,fe.north,In.z0-.16),We(fe.north,pr,fe.west-.04),ni(106.6,-86.86,7.4,4.1);function Yc(d,y,{room:T=!1,id:I,label:F}={}){for(let[O,V,at,K,ot]of[["n",d.z0,d.x0,d.x1,"z"],["s",d.z1,d.x0,d.x1,"z"],["w",d.x0,d.z0,d.z1,"x"],["e",d.x1,d.z0,d.z1,"x"]]){let _t=y.filter(ie=>ie.side===O).sort((ie,Me)=>ie.axis-Me.axis),qt=(ie,Me)=>{if(!(Me-ie<.025))if(T){ot==="z"?Fn(ie,V,Me,V):Fn(V,ie,V,Me);let Ce=ot==="z",Ee=(ie+Me)*.5;tt(Ce?Ee:V,3.98,Ce?V:Ee,Ce?Me-ie:.204,.4,Ce?.204:Me-ie,G),tt(Ce?Ee:V,4.11,Ce?V:Ee,Ce?Me-ie:.234,.046,Ce?.234:Me-ie,lt)}else ot==="z"?We(V,ie,Me):Ye(V,ie,Me)},se=at;for(let ie of _t){qt(se,Math.max(at,ie.axis-1.42)),se=ie.axis+1.42;let Me=ot==="z"?ie.axis:V,Ce=ot==="z"?V:ie.axis,Ee=O==="n"?Math.PI:O==="s"?0:O==="e"?Math.PI/2:-Math.PI/2;ie.skip||pn(Me,Ce,Ee,ie.open,{id:T?I:I&&`${I}:${O}:${ie.axis}`,label:ie.label||F,requires:ie.requires})}qt(se,K)}}function xp(d,y=!1){Yt.push(...d.arms),ur(d.arms,4.32,.22,G);let T=[...new Set(d.arms.flatMap(K=>[K.x0,K.x1]))].sort((K,ot)=>K-ot),I=[...new Set(d.arms.flatMap(K=>[K.z0,K.z1]))].sort((K,ot)=>K-ot),F=(K,ot)=>d.arms.some(_t=>K>_t.x0&&K<_t.x1&&ot>_t.z0&&ot<_t.z1),O=(K,ot,_t)=>[0,d.line.length-1].some(qt=>{let[se,ie]=d.line[qt],[Me,Ce]=d.line[qt?qt-1:1];return _t==="z"?Me===se&&Math.abs(ot-ie)<.6&&Math.abs(K-se)<=d.w:Ce===ie&&Math.abs(K-se)<.6&&Math.abs(ot-ie)<=d.w}),V=(K,ot,_t)=>{if(O((ot+_t)/2,K,"z"))return;let qt=Math.ceil((_t-ot)/4.3);for(let se=0;se<qt;se++)Fn(ot+(_t-ot)*se/qt,K,ot+(_t-ot)*(se+1)/qt,K)},at=(K,ot,_t)=>{if(O(K,(ot+_t)/2,"x"))return;let qt=Math.ceil((_t-ot)/4.3);for(let se=0;se<qt;se++)Fn(K,ot+(_t-ot)*se/qt,K,ot+(_t-ot)*(se+1)/qt)};for(let K of T)for(let ot=1;ot<I.length;ot++){let _t=I[ot-1],qt=I[ot],se=(_t+qt)/2;F(K-.008,se)!==F(K+.008,se)&&at(K,_t,qt)}for(let K of I)for(let ot=1;ot<T.length;ot++){let _t=T[ot-1],qt=T[ot],se=(_t+qt)/2;F(se,K-.008)!==F(se,K+.008)&&V(K,_t,qt)}for(let K=1;K<d.line.length;K++){let[ot,_t]=d.line[K-1],[qt,se]=d.line[K],ie=Math.hypot(ot-qt,_t-se),Me=Math.max(1,Math.floor(ie/1.3));for(let Ee=0;Ee<Me;Ee++){let Jn=(Ee+.5)/Me,_n=ot+(qt-ot)*Jn,ri=_t+(se-_t)*Jn;tt(_n,4.14,ri,ot===qt?d.w*2+.12:.17,.14,ot===qt?.17:d.w*2+.12,Ee%3===0?Y:H)}y?Rn.segment(ot,_t,qt,se,d.w-.08,4.08,{blush:!0}):ie>1.4&&dt((ot+qt)/2,(_t+se)/2,4.192,ie-.39,d.w*2-.21,ot!==qt);let Ce=Math.max(1,Math.floor(ie/5.6));for(let Ee=0;Ee<Ce;Ee++){let Jn=(Ee+.5)/Ce;wn(ot+(qt-ot)*Jn,_t+(se-_t)*Jn,40+K+Ee)}}}let _p=S("#53624f",l,.83),yp=S("#765354",l,.87),Bg=S("#aa865f",l,.91);function Ou(d){let{x:y,z:T,w:I,d:F,kind:O}=d;if(O==="bookWall"){tt(y,1.05,T,I,1.98,.081,G);for(let V of[-1,0,1])tt(y+V*(I*.5-.056),1.01,T,.114,2,F+.06,B);for(let V of[.21,.59,1,1.43,1.89])if(tt(y,V,T,I,.071,F+.16,B),V<1.6)for(let at=0;at<11;at++){let K=y-I*.435+at*I*.086,ot=.165+at*7%5*.021;tt(K,V+.04+ot*.5,T+F*.13,.16+at%4*.025,ot,F*.7,[ge,Z,B,Y][(at+Math.round(V*8))%4])}}else if(O==="rack"){tt(y,1.08,T,I,.16,F,G),tt(y,2.01,T,I+.12,.14,F+.1,B);for(let V of[-1,1])tt(y,1.02,T+V*(F-.11)*.5,I,2.03,.12,G);for(let V of[.23,.61,1.05,1.51])tt(y,V,T,I,.072,F,B);for(let V=0;V<8;V++){let at=T-F*.36+V*F*.103;tt(y,.84+V%2*.025,at,I*.68,.32,.115,[ge,Y,B][V%3]),tt(y,1.27+V%3*.035,at,I*.6,.29,.135,[ge,Z,B][V%3])}}else if(O==="chest")tt(y,.33,T,I,.64,F,G),tt(y,.68,T,I+.07,.11,F+.07,B),tt(y,.41,T+F*.52,I*.16,.12,.038,rt);else if(O==="bed"){tt(y,.23,T,I,.39,F,G),tt(y,.46,T,I-.19,.2,F-.17,_p),tt(y-.55,.6,T+.03,I*.64,.12,F*.83,yp);for(let V of[-1,1])for(let at of[-1,1])tt(y+V*(I*.5-.07),1.25,T+at*(F*.5-.07),.13,2.5,.13,B);tt(y,2.49,T,I+.13,.14,F+.13,B),tt(y-I*.46,1.49,T,.08,1.81,F-.02,mt)}else if(O==="screen"){tt(y,.12,T,I+.2,.19,F+.23,G),tt(y,1.06,T,I,1.65,F,B);for(let V=-1;V<=1;V++)en([y+V*I/3,T+F*.55,Math.PI],I/3-.17,1.25,.44,!0)}else{let V=O==="bench"?.46:.76;tt(y,V,T,I+.065,.12,F+.065,B);for(let at of[-1,1])for(let K of[-1,1])tt(y+at*I*.37,V*.48,T+K*F*.34,.13,V*.98,.13,G);O==="table"&&(tt(y+.37,V+.086,T+.04,.73,.041,.33,ge),tt(y-.67,V+.095,T-.053,.26,.115,.23,ct))}}function kg(d){let y=d.bounds,T=(y.x0+y.x1)/2,I=(y.z0+y.z1)/2,F=y.x1-y.x0,O=y.z1-y.z0;Yc(y,[d.door],{room:!0,id:d.id,label:d.label}),tt(T,4.28,I,F+.66,.28,O+.51,G),tt(T,4.41,I,F+.98,.16,O+.83,Y);for(let V of[-1,1]){let at=(O+1.16)*.5;Ht(T,4.93,I+V*at*.48,F+1.36,.19,at+.24,Kt,0,Bt,V*.26,0),tt(T,4.56,I+V*(at+.08),F+1.44,.14,.12,Dt)}tt(T,5.29,I,F+1.53,.145,.16,Dt),dt(T,I,4.123,F-.57,O-.4,!0);for(let V=y.x0+.95;V<y.x1-.4;V+=1.36)tt(V,4.03,I,.145,.15,O+.3,H);for(let V of[T-F*.23,T+F*.23])Nn(V,I,Math.round(V)%31);if(d.style!=="guard"){let V=d.style==="private"||d.style==="reading"?_p:yp;tt(T,.004,I,F*.53,.032,O*.54,Bg),tt(T,.018,I,F*.53-.2,.022,O*.54-.2,V)}for(let V of d.furniture)Ou(V)}for(let d of gl.links)xp(d);for(let d of gl.courts){let y=d.bounds;Yt.push(y),$t.push(...d.lawns);for(let T of d.lawns)Ot(T,-.045,.106,de);Yc(y,d.gates,{id:d.id});for(let[T,I]of d.lamps)Ls(T,I);for(let T of d.rooms)kg(T)}let Ue=zi,Bu=S("#564739",u,.91),Gg=S("#6d554b",l,.83);function Vg(){Yt.push(...Ue.arms),ur(Ue.arms,4.33,.231,G);let d=[];for(let O of Ue.arms)d.push({x0:O.x0-11.1,x1:O.x1+11.1,z0:O.z0-9.4,z1:O.z1+9.4});ur(d,-.188,.164,Bu),We(-30.63,120.4,232.3),We(-10.35,120.4,234),Ye(234,-81.4,-30.6),Ye(255.12,-80.4,-30.4),Ye(120.41,-29.6,-24.8),We(-41.12,97.32,114.3),ni(132.03,-33.95,9.12,4.85),ni(154.7,-34.86,12.5,5.1),ni(187.14,-34.7,11.8,5),ni(218.83,-7.42,12.1,4.9),ni(260.96,-58.63,9.5,4.9),ni(228.4,-69.3,10.3,5.5);let y=[...new Set(Ue.arms.flatMap(O=>[O.x0,O.x1]))].sort((O,V)=>O-V),T=[...new Set(Ue.arms.flatMap(O=>[O.z0,O.z1]))].sort((O,V)=>O-V),I=(O,V)=>Ue.arms.some(at=>O>at.x0&&O<at.x1&&V>at.z0&&V<at.z1);function F(O,V,at,K){let ot=V-O,_t=(O+V)*.5;if(ot<.015||!K&&Math.abs(at-Ue.line[0][0])<.52&&Math.abs(_t-Ue.line[0][1])<=Ue.w||K&&Math.abs(at-Ue.line.at(-1)[1])<.62&&Math.abs(_t-Ue.line.at(-1)[0])<=Ue.w)return;tt(K?_t:at,.68,K?at:_t,K?ot:.2,1.37,K?.2:ot,zt),tt(K?_t:at,.158,K?at:_t,K?ot:.3,.3,K?.3:ot,Bu),tt(K?_t:at,1.376,K?at:_t,K?ot:.33,.12,K?.33:ot,Se);let qt=Math.max(1,Math.ceil(ot/3.62)),se=ot/qt;for(let ie=0;ie<qt;ie++){let Me=O+(ie+.5)*se,Ce=K?Me:at,Ee=K?at:Me;tt(Ce,.21,Ee,.34,.34,.35,xt),ye(Ce,2.07,Ee,.132,3.54,w),tt(Ce,3.96,Ee,.47,.23,.47,Gg),tt(Ce,4.103,Ee,.53,.105,.52,Y)}tt(K?_t:at,4.09,K?at:_t,K?ot:.24,.23,K?.24:ot,B),tt(K?_t:at,4.263,K?at:_t,K?ot+.07:.52,.112,K?.52:ot+.07,Kt)}for(let O of y)for(let V=1;V<T.length;V++){let at=T[V-1],K=T[V],ot=(at+K)*.5;I(O-.008,ot)!==I(O+.008,ot)&&F(at,K,O,!1)}for(let O of T)for(let V=1;V<y.length;V++){let at=y[V-1],K=y[V],ot=(at+K)*.5;I(ot,O-.008)!==I(ot,O+.008)&&F(at,K,O,!0)}for(let O=1;O<Ue.line.length;O++){let[V,at]=Ue.line[O-1],[K,ot]=Ue.line[O],_t=Math.hypot(K-V,ot-at),qt=Math.max(1,Math.ceil(_t/2.42));for(let ie=0;ie<qt;ie++){let Me=(ie+.5)/qt,Ce=V+(K-V)*Me,Ee=at+(ot-at)*Me;tt(Ce,4.16,Ee,V===K?Ue.w*2+.18:.128,.133,V===K?.128:Ue.w*2+.18,ie%3?H:Y)}O===Ue.line.length-1&&Rn.segment(V,at,K,ot,Ue.w-.1,4.09,{blush:!0});let se=Math.max(1,Math.round(_t/8.1));for(let ie=0;ie<se;ie++){let Me=(ie+.5)/se;wn(V+(K-V)*Me,at+(ot-at)*Me,60+O*7+ie)}}for(let O of Ue.gates.filter(V=>V.id==="cross"||V.id==="screen")){O.axis==="x"?(Ye(O.x,O.z-Ue.w,O.z-1.42),Ye(O.x,O.z+1.42,O.z+Ue.w)):(We(O.z,O.x-Ue.w,O.x-1.42),We(O.z,O.x+1.42,O.x+Ue.w)),pn(O.x,O.z,O.axis==="x"?Math.PI/2:Math.PI,!0);let V=[O.x,O.z,O.axis==="x"?Math.PI/2:Math.PI];Ae(V,0,3.94,-.49,1.87,.3,.103,G),Ae(V,0,3.78,-.56,1.91,.039,.096,lt)}}function Hg(){let d=Ue.court,y=Ue.room,T=Ue.gallery,I=Ue.threshold;Yt.push(d,T),$t.push(...Ue.lawns);for(let _t of Ue.lawns)Ot(_t,-.045,.106,de);Yc(d,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Ue.courtyardEntry,open:!0},{side:"e",axis:Gs.line[0][1],open:!0}]);for(let[_t,qt]of Ue.posts)Ls(_t,qt);for(let _t of[T.x0,T.x1])Fn(_t,T.z0,_t,d.z0,!0);let F=(T.x0+T.x1)*.5,O=T.x1-T.x0,V=(y.z0+d.z0)*.5,at=d.z0-y.z0;oa.push({x0:T.x0-.4,x1:T.x1+.4,z0:y.z0-.26,z1:d.z0+.26}),Fn(T.x0,y.z0,T.x1,y.z0,!0),Fn(T.x0,y.z0,T.x0,T.z0,!0),Fn(T.x1,y.z0,T.x1,T.z0,!0);for(let _t of Ue.adjacentRooms)Fn(_t.bounds.x1,y.z0,_t.bounds.x1,T.z0,!0);let K=[...Ue.adjacentRooms,{id:"shinRoom",x:I,bounds:y}],ot=T.x0;for(let _t of K){Fn(ot,T.z0,_t.x-1.42,T.z0,!0);let qt=_t.id==="shinRoom";pn(_t.x,T.z0,0,!1,{id:_t.id,label:qt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ot=_t.x+1.42}Fn(ot,T.z0,T.x1,T.z0,!0);for(let _t of[y.z0,T.z0,d.z0])tt(F,3.97,_t,O+.075,.43,.186,G),tt(F,4.105,_t,O+.11,.051,.23,H);tt(F,4.28,V,O+.45,.251,at+.43,G);for(let _t of[-1,1])Ht(F,4.86,V+_t*at*.26,O+.8,.154,at*.547+.33,Kt,0,Bt,_t*.275,0);tt(F,5.25,V,O+.9,.138,.146,Dt),Rn.segment(T.x0+.14,-105.6,T.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let _t of[243.68,249.4,254.48])wn(_t,-105.67,Math.round(_t))}function Wg(){let d=Gs,y=d.bounds,[T]=d.line.at(-1);xp(d,!0),Yt.push(y),$t.push(...d.lawns),Yc(y,[{side:"s",axis:T,open:!0},{side:"e",axis:d.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let O of d.lawns)Ot(O,-.045,.106,de);for(let[O,V]of d.lamps)Ls(O,V);for(let[O,V]of d.pillars)tn(O,V,3.54);let I=d.hall;oa.push({x0:I.x-I.w/2-.48,x1:I.x+I.w/2+.48,z0:I.z-I.d/2-.09,z1:I.z+I.d/2+.09}),Rn.segment(I.x-I.w/2+.19,I.z,I.x+I.w/2-.19,I.z,I.d*.5-.28,4.045,{blush:!0}),Yt.push({x0:I.x-I.w/2,x1:I.x+I.w/2,z0:I.z-I.d/2,z1:I.z+I.d/2});for(let O of[-1,1]){let V=I.z+O*I.d*.47;pi(I.x,V,I.w,!0),tt(I.x,3.82,V,I.w+.32,.13,.2,X),tt(I.x,3.93,V,I.w+.45,.094,.24,Y),Ht(I.x,4.52,I.z+O*I.d*.245,I.w+.82,.154,I.d*.525,Kt,0,Bt,O*.275,0),tt(I.x,4.1,I.z+O*I.d*.515,I.w+.96,.102,.164,Dt)}tt(I.x,4.99,I.z,I.w+1,.157,.184,Dt),tt(I.x,4.16,I.z,I.w,.183,I.d,G);for(let[O,V]of[[266.04,-128.88],[274.19,-128.88]])wn(O,V,Math.round(O));for(let O of d.benches)Ou({...O,kind:"bench"});Ou({...d.screen,kind:"screen"});for(let[O,V,at,K]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Ht(O,K*.24,V,at,K*.61,at*.74,xt,.72,kc,.18,.24);ni(265.61,-140.97,7.68,3.89),Ot({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Bu)}Vg(),Hg(),Wg();for(let[d,y]of ap)cp(d,y)&&Ei(d,.028,y,3.63,h,!0,.77);we(),Tg();let Xg=me.length,vp=[],qg=pg({box:tt,block:Ht,cyl:ye,meshPaving:le,surface:S,stone:u,wood:l,meadowMap:te,waterMap:Mt,boxG:Bt,sphere:Tt,shutGate:pn,door:ti,streetLamp:cp,galleryLamp:Ps,ladiesStyle:Rn,guardModel:b,red:w,plinth:Et,pavingMat:ht,scene:n,addGardenPondLife:Su,fullTrees:vp,rockShape:kc,finish:x,planting:kt});for(let d of he.patrol.segments){let y=[d.lo+34,d.hi-37,d.lo+(d.hi-d.lo)*.36,d.lo+(d.hi-d.lo)*.67];for(let[T,I]of y.entries()){let F=d.axis==="x",O=F?I:d.wall+d.inward*.93,V=F?d.wall+d.inward*.93:I;Pi(O,V)===he.patrol.level&&ft(O,he.patrol.level,V,F?d.inward===1?Math.PI:0:d.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+d.id+T,T%2?1:-1)}}zs.mount();let Mp=new Set;function io(d,y,T,I=null,F=!1){let O=d.toFixed(2)+","+y.toFixed(2);Mp.has(O)||(Mp.add(O),kt.record(F?"cypress":"pine",d,y,I??3.72+T%3*.22,T))}io(92.11,-73.72,1),io(92.04,-79.24,2,4.14,!0),io(5.54,4.9,0),io(5.67,-3,1);for(let d of[...hn.trees,...En.trees,...Mn.trees,...on.trees,...$n.trees,...gl.courts.flatMap(y=>y.trees),...zi.trees,...Gs.trees])io(d.x,d.z,d.variant??0);for(let[d,y,T,I]of vp){let F=y>170&&d>62&&d<264,O=y<-278&&d>14&&d<230;io(d,y,I,T,F||O?I%3!==0:I%7===1)}let Yg=[...he.lawns,...hn.lawns,...zi.lawns,...Gs.lawns];for(let[d,y]of Yg.entries()){let T=y.x1-y.x0,I=y.z1-y.z0;if(T<1||I<1)continue;let F=Math.max(2,Math.min(14,Math.ceil(T*I/95)));for(let O=0;O<F;O++){let V=d*197+O*13,at=.14+.72*a(V+142),K=.1+.8*a(V+575),ot=y.x0+T*at,_t=y.z0+I*K;kt.record("grass",ot,_t,.6+.61*a(V+386),V)}d%3===0&&T>2.65&&I>3.1&&kt.record("shrub",y.x0+T*.17,y.z0+I*.75,.9+d%5*.055,d)}dn.dataset.planting=JSON.stringify(kt.mount()),dn.dataset.treeMode="fixed-3d",A(),kt.ready.then(d=>{dn.dataset.treeDetail=d?"ready":"fallback",r&&(vn.shadowMap.needsUpdate=!0)});for(let[d,y]of[[5.49,-3],[5.54,4.9]])tt(d,-.11,y,1.88,.18,1.63,Et),tt(d,-.016,y,1.6,.07,1.35,Z);let bp=new xc("#b8bfd5","#755641",1.21),Sp=new vc("#c4aa8d",.25);n.add(bp,Sp);let Qi=new nr("#a3bedf",1.08);if(Qi.position.set(5,12,2),Qi.target.position.set(0,0,-3),n.add(Qi,Qi.target),r){Qi.castShadow=!0;let d=Qi.shadow.camera;d.left=-14,d.right=14,d.top=18,d.bottom=-18,d.near=.5,d.far=31,Qi.shadow.mapSize.set(1024,1024),Qi.shadow.bias=-15e-5,Qi.shadow.normalBias=.026,vn.shadowMap.autoUpdate=!1,vn.shadowMap.needsUpdate=!0}let ku=new nr("#ffc284",1.06);ku.position.set(-5,5,9),n.add(ku);let pa=new nr("#ebd5af",0);pa.position.set(-5,12,6),n.add(pa);let Gu=new nr("#ffad62",.53);Gu.position.set(1,2,-14),n.add(Gu);let Zg={paving:[ht,Gt,gt],stone:[wt,Et,$,$e,Se,Oe,Be,xt,Lt,op,Rn.finish?.stone],plaster:[zt],lacquer:[w,N,B,Rn.finish?.red],timber:[G,q,H,Rn.finish?.wood],coolWood:[Y,et,Z,Rn.finish?.cool],slate:[Kt,Dt],grass:[de,rp],plain:[Rn.finish?.paint]};for(let[d,y]of Object.entries(Zg))x.register(d,y.flat().filter(Boolean));let Zc=new Map;for(let d=0;d<me.length;d++){let y=me[d];y.newGround=d>=Xg;let T=y.newGround?68:32,I=(y.newGround?"grounds:":"original:")+Math.floor(y.x/T)+","+Math.floor(y.z/T),F=y.g.id+"-"+y.m.id+"-"+I;Zc.has(F)||Zc.set(F,[]),Zc.get(F).push(y)}let ma=new an;for(let d of Zc.values()){let y=new Zi(d[0].g,d[0].m,d.length);d.forEach((T,I)=>{ma.position.set(T.x,T.y,T.z),ma.rotation.set(T.rx,T.rot,T.rz,d[0].newGround?"YXZ":"XYZ"),ma.scale.set(T.w,T.h,T.d),ma.updateMatrix(),y.setMatrixAt(I,ma.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),r&&(y.castShadow=y.material!==gt&&y.material!==$&&y.material!==ht,y.receiveShadow=!0)}L(),n.updateMatrixWorld(!0);let{x:ae,z:oe,yaw:Ze}=Ia.route.spawn,si=-.037,ki=!1,so=0,ro=0,oo=0,ts=null,ao=null,Vu=!1,wp=0,ga=window.PTASHKA_PROGRESS,zn=new URLSearchParams(location.search),Hu=ga?.read(),Jg=zn.get("preview")?.startsWith("guard-"),$g=zn.get("preview")==="planting",Wu=!0;if(Wu&&(ae=208,oe=-394.5,Ze=0),Jg){let d={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1],"guard-temple":[307.05,-37.4,.32,!1]};d[zn.get("preview")]&&([ae,oe,Ze,ki]=d[zn.get("preview")]),zn.get("preview")==="guard-temple"&&zn.get("detail")==="1"&&(ae=306.15,oe=-38.15,Ze=0,si=.12)}if(zn.get("preview")==="ring"&&(ae=20,oe=491,Ze=Math.PI),zn.get("preview")==="umen"&&(ae=162,oe=567,Ze=0),zn.get("preview")==="ladies"&&(ae=292,oe=-138,Ze=0),zn.get("preview")==="service"&&(Ze=Math.PI,ae=-111.5,oe=121),zn.get("preview")==="carving"&&(ae=297,oe=-128,Ze=0,si=.12),zn.get("preview")==="palace"&&(ae=162,oe=311,Ze=0,si=.035),zn.get("preview")==="formal"&&(ae=162,oe=311,Ze=0,si=.035),$g&&(ae=247.34,oe=-94.89,Ze=.819,si=.11),e){let d={room:[249.36,-97.45,0,.03],gallery:[244.7,-88.5,0,.022],pond:[17.57,-13.02,2.96,-.065],formal:[162,311,0,.035],service:[-111.5,121,Math.PI,.018],garden:[162,-367,Math.PI,.025],temple:[307.05,-37.4,.32,.035]};[ae,oe,Ze,si]=d[zn.get("part")]??d.room}function Ep(d){let y=bu[d];ae=y.x,oe=y.z,Ze=y.yaw,si=y.pitch,ki=!1,dn.dataset.gardenStation=String(d),cn("garden-status").textContent=y.label}if(Ep(ne),ee.onclick=()=>{lo(),ne=(ne+1)%bu.length,Ep(ne),J(ae,oe,0,!0),Kc()},!Wu&&zn.get("from")!=="cabinet"&&(zn.get("resume")==="1"||Hu?.active==="walk")){let d=Hu?.walk,y=!!d&&(d.layer==="wall"||d.layer==null&&rm(d.x,d.z))&&Pi(d.x,d.z)!==null,T=d&&(Rm(d)||(Li(d.x,d.z,y)?d:tm(he.ladies,d,(I,F)=>Li(I,F,!1))??$p(he.service,d,(I,F)=>Li(I,F,!1))??Xp(he.formal.ritual,d,(I,F)=>Li(I,F,!1))??Bp(he.residential,d,(I,F)=>Li(I,F,!1))??gg(d.x,d.z,Xt)));T&&Li(T.x,T.z,T===d&&y)&&(ae=T.x,oe=T.z,ki=T===d&&y,Ze=T.yaw??d.yaw,si=Math.max(-.62,Math.min(.59,T.pitch??d.pitch)))}let Jc=!1,$c=0,Tp="";function mr(d=!1){if(Wu)return;let y={x:+ae.toFixed(5),z:+oe.toFixed(5),yaw:+Math.atan2(Math.sin(Ze),Math.cos(Ze)).toFixed(5),pitch:+si.toFixed(5),layer:ki?"wall":"ground",label:cn("place").textContent},T=JSON.stringify(y);!d&&(!Jc||Tp===T)||ga?.save("walk",y,{claim:d})&&(Tp=T,Jc=!0)}function Xu(d){for(let y of Ti)y.access=zm(y.gate,d)}Xu(Hu),addEventListener("storage",d=>{(d.key===ga?.key||d.key===null)&&Xu(ga?.read())}),addEventListener("pageshow",()=>Xu(ga?.read())),J(ae,oe,0,!0),dn.dataset.doorLayout=JSON.stringify(Ti.map(({gate:d})=>[d.id,d.x,d.z,d.axis,d.connected]));let gi=new Set,qu=new Qt,Us=new Qt,co=new Qt,Ap=new Qt,Yu=()=>cn("controls").classList.add("faded"),Kg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];function Cp(){Vu&&(mr(),location.assign(Ia.portals.cabinetDoor.href))}addEventListener("pagehide",()=>mr()),addEventListener("keydown",d=>{$r.open||xa||window.PTPalaceMap?.isOpen||d.altKey||d.ctrlKey||d.metaKey||(d.code==="KeyE"&&!d.repeat&&Cp(),Kg.includes(d.code)&&(d.preventDefault(),gi.add(d.code),Yu()))}),addEventListener("keyup",d=>gi.delete(d.code));let lo=()=>{gi.clear(),co.set(0,0),ts=null,ao=null,so=ro=0,wi.style.setProperty("--jx","0px"),wi.style.setProperty("--jy","0px"),Rs.classList.remove("grabbing")};addEventListener("blur",()=>{mr(),lo()}),document.addEventListener("visibilitychange",()=>{oo=0,document.hidden&&(mr(),lo())}),Rs.addEventListener("pointerdown",d=>{d.button!==0||ts||(ts={id:d.pointerId,x:d.clientX,y:d.clientY},Rs.setPointerCapture(d.pointerId),Rs.classList.add("grabbing"),Yu())}),Rs.addEventListener("pointermove",d=>{ts?.id===d.pointerId&&(Ze-=(d.clientX-ts.x)*.0046,si=Math.max(-.62,Math.min(.59,si-(d.clientY-ts.y)*.00385)),ts.x=d.clientX,ts.y=d.clientY)});let jg=d=>{ts?.id===d.pointerId&&(ts=null,Rs.classList.remove("grabbing"))};for(let d of["pointerup","pointercancel","lostpointercapture"])Rs.addEventListener(d,jg);function Rp(d){let y=wi.getBoundingClientRect(),T=y.width*.335,I=(d.clientX-(y.left+y.width*.5))/T,F=(d.clientY-(y.top+y.height*.5))/T,O=Math.hypot(I,F);O>1&&(I/=O,F/=O);let V=.13,at=Math.min(1,O);if(at<V)so=ro=0;else{let K=(at-V)/(at*(1-V));so=I*K,ro=F*K}wi.style.setProperty("--jx",I*T+"px"),wi.style.setProperty("--jy",F*T+"px")}wi.addEventListener("pointerdown",d=>{ao===null&&(ao=d.pointerId,wi.setPointerCapture(d.pointerId),Rp(d),Yu())}),wi.addEventListener("pointermove",d=>{ao===d.pointerId&&Rp(d)});for(let d of["pointerup","pointercancel","lostpointercapture"])wi.addEventListener(d,y=>{ao===y.pointerId&&(ao=null,so=ro=0,wi.style.setProperty("--jx","0px"),wi.style.setProperty("--jy","0px"))});bg.onclick=Cp,cn("help").onclick=()=>{lo(),$r.showModal()},cn("close").onclick=()=>$r.close(),$r.addEventListener("click",d=>{d.target===$r&&$r.close()});let Zu="",fs=null;function Kc(){let d=Ia.portals.cabinetDoor;Vu=Math.hypot(ae-d.at[0],oe-d.at[2])<2.1&&(Math.cos(Ze)<-.22||oe>8.38);let T=Pa(ae,oe)||xl(ae,oe)||(ae>89.21?pl(ae,oe):null)||(ae>64.38?dl(ae,oe):null)||(oe<-44.28?fl(ae,oe):null)||(oe<-24.62?ul(ae,oe):null)||(ae>34.54?hl(ae,oe):null),I=T||(ae>10.23?gf(ae,oe):null),F=Math.abs(ae)<2.06&&oe>=-15.15&&oe<=9.44||ae>=-2.05&&ae<=10.25&&oe>=-15.05&&oe<=-10.95;fs=!I&&!F?ll(ae,oe,!1,ki):null,fs&&s.far!==170?(s.far=170,s.updateProjectionMatrix(),n.fog.density=.0068,pa.intensity=x.isActive()?0:.84):!fs&&s.far!==70&&(s.far=70,s.updateProjectionMatrix(),n.fog.density=.0265,pa.intensity=0);let O=fs?.id||(zi.labels[T?.id]||pf[T?.id]?T.id:T?.id==="sideGallery"?"sideGallery":T?.id==="eastGardenPassage"?"eastGardenPassage":T?.id==="eastGarden"?T.surface==="bridge"?"eastGardenBridge":"eastGarden":T?.id==="gardenPassage"?"gardenPassage":T?.id==="gardenPavilion"?"gardenPavilion":T?.id==="garden"?"garden":T?.id==="northPassage"?"northPassage":T?.id==="privateCourt"?"privateCourt":T?.id==="eastPassage"?"eastPassage":T?.id==="residence"?"residence":I?.surface==="bridge"?"bridge":I?.surface==="grass"?"lawn":I?"courtyard":ae>8.04?"gate":ae>1.92||oe<-10.9?"turn":oe>6.1?"cabinet":"gallery");Zu!==O&&(Zu=O,cn("place").textContent=fs?.label||{...zi.labels,...pf,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Zu]),bg.hidden=!Vu;let V=Ti.filter(ot=>ot.access==="open"?vl(ae,oe,ot.gate,ot.waiting).near:Math.hypot(ae-ot.gate.x,oe-ot.gate.z)<2.1).sort((ot,_t)=>Math.hypot(ae-ot.gate.x,oe-ot.gate.z)-Math.hypot(ae-_t.gate.x,oe-_t.gate.z))[0],at=O==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":V?V.gate.label+(V.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":V.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":V.access==="portal"?"":V.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):O==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":O==="courtyard"&&ae>33.37&&Math.abs(oe-sa.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":O==="privateCourt"&&oe<-43&&Math.abs(ae-to.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":O==="garden"&&oe<-70.3&&Math.abs(ae-eo.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":O==="eastGarden"&&ae>88.1&&Math.abs(oe-Bi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":O==="sideGallery"&&oe<ii.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":O==="residence"&&oe<-23.45&&Math.abs(ae-ua)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":O==="residence"&&ae>60.1&&Math.abs(oe-aa.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":O==="courtyard"&&oe>-5.68&&Math.abs(ae-Qr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";dn.dataset.surface=fs?.surface||I?.surface||"stone",dn.dataset.district=fs?.id||(O==="eastGardenBridge"?O:T?.id||""),dn.dataset.groundsZone=fs?.zone||"",dn.dataset.groundsLabel=fs?.label||"",dn.dataset.routeDoors=JSON.stringify(Ti.map(ot=>[ot.gate.id,+ot.open.toFixed(3),ot.guards.length,ot.access]));let K=Pt.nearLabel(ae,oe);It.textContent=K||"",It.hidden=!K,at!==tp.textContent&&(tp.textContent=at,tp.hidden=!at)}function Pp(){dn.dataset.position=[ae,oe,Ze].map(d=>d.toFixed(3)).join(","),dn.dataset.eyeHeight=s.position.y.toFixed(3),dn.dataset.walkLayer=ki?"wall":"ground"}let xa=!1,Ip=(d,y,T)=>!T&&!Pt.clear(d,y)||!U(d,y,T)?!1:T||!Ti.some(({gate:I})=>Math.hypot(d-I.x,y-I.z)<.65),Ju=Dm(window.PT_PALACE_PLAN?.zones||[],Ip),zp=cn("travel-veil"),Lp=cn("travel-message");window.PTFastTravel=Object.freeze({options:d=>Ju.filter(y=>y.region===d).map(({id:y,label:T,x:I,z:F})=>({id:y,label:T,x:I,z:F})),async go(d,y){let T=Ju.find(I=>I.region===d&&I.id===y);if(!T||xa||!Li(T.x,T.z,T.wall)||!Ip(T.x,T.z,T.wall))return!1;xa=!0,lo(),Lp.textContent="";try{return zp?.classList.add("crossing"),na||await new Promise(I=>setTimeout(I,150)),ae=T.x,oe=T.z,Ze=T.yaw,si=-.037,ki=T.wall,oo=0,s.position.set(ae,Ko+za(ae,oe,ki),oe),s.rotation.set(si,Ze,0,"YXZ"),J(ae,oe,0,!0),Kc(),Pp(),mr(!0),dn.dataset.arrived=T.id,Lp.textContent="\u0412\u044B \u0437\u0434\u0435\u0441\u044C: "+T.label,na||await new Promise(I=>setTimeout(I,90)),!0}finally{xa=!1,zp?.classList.remove("crossing")}}}),dn.dataset.travelDestinations=String(Ju.length);function Dp(d){if(requestAnimationFrame(Dp),document.hidden){oo=0;return}let y=oo?Math.min((d-oo)/1e3,.12):0;if(oo=d,!$r.open&&!xa&&!window.PTPalaceMap?.isOpen){Ze+=(Number(gi.has("ArrowLeft"))-Number(gi.has("ArrowRight")))*y*1.68;let I=Number(gi.has("KeyW")||gi.has("ArrowUp"))-Number(gi.has("KeyS")||gi.has("ArrowDown"))-ro,F=Number(gi.has("KeyD"))-Number(gi.has("KeyA"))+so;Us.set(F,I),Us.lengthSq()>1&&Us.normalize(),qu.set(-Math.sin(Ze),-Math.cos(Ze)),Ap.set(qu.x*Us.y+Math.cos(Ze)*Us.x,qu.y*Us.y-Math.sin(Ze)*Us.x).multiplyScalar(Um(gi.has("ShiftLeft")||gi.has("ShiftRight"),Math.hypot(so,ro))),J(ae,oe,y);let O=Math.max(1,Math.ceil(y/.016)),V=y/O,at=1-Math.exp(-V/(Us.lengthSq()>.001?.085:.05));for(let K=0;K<O;K++){co.lerp(Ap,at),co.lengthSq()<2e-5&&co.set(0,0);let[ot,_t,qt]=Im(ae,oe,co.x*V,co.y*V,st,ki,U);ae=ot,oe=_t,ki=qt}if(s.position.set(ae,Ko+za(ae,oe,ki),oe),s.rotation.set(si,Ze,0,"YXZ"),d>wp)if(wp=d+90,Kc(),Pp(),!Jc&&$c===0){if(mr(!0),$c=d+800,Jc&&zn.get("from")==="cabinet"){let K=new URL(location.href);K.searchParams.delete("from"),history.replaceState(null,"",K)}}else d>=$c&&($c=d+800,mr())}kt.tick(ae,oe,s.far),Pt.tick(s);for(let[I,F,O]of Q){let V=na?0:Math.sin(d*.0029+F)*.01+Math.sin(d*.0057+F)*.005;O?(I.quaternion.copy(s.quaternion),I.material.opacity=.24+V):I.material.emissiveIntensity=1.75+V}let T=na?null:d;pe(T),Ig(T,ae,oe),Ug(T,ae,oe);for(let I of qg)I(T,ae,oe);na||(Mt.offset.x=d*7e-6%1,Mt.offset.y=d*11e-6%1),x.update(ae,oe),zs.tick(x.tone),vn.render(n,s)}Rs.addEventListener("webglcontextlost",d=>{d.preventDefault(),lo(),cn("unsupported").hidden=!1},{once:!0});let Qg=[...[hn.bounds,on.bounds,$n.bounds].filter(Boolean).map(d=>({b:d,style:"garden"})),{b:zi.court,style:"ladies"},{b:zi.gallery,style:"ladies"},{b:Gs.bounds,style:"residence"}];x.start({bounds:rl,grounds:he,legacyCover:oa,extra:Qg,lamps:_},{hemi:bp,ambient:Sp,moon:Qi,interior:ku,warm:Gu,outdoor:pa}),Kc(),requestAnimationFrame(Dp)}})();
