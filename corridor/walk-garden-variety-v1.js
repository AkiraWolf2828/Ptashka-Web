(()=>{var Qg={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},_a=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Up=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Np(n,t,e,i){let s=Qg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:h,keypoints:f}=e,{x0:u,x1:p,z0:x,z1:_}=t,m=(u+p)/2,g=p-u,T=_-x,v=x+T*s.split,b=s.rear?x+T*s.rear:null,N=b?[b,v]:[v];for(let[R,P]of N.entries()){let S=s.gate.map(E=>({at:m+E*g,half:1.43}));o(u,P,p,P,S,2.7,.67);for(let[E,D]of S.entries())a(n+":division-"+R+"-"+E,s.names[0],D.at,P,"z",1,E===0),r([[D.at,P-6],[D.at,P+6]],1.37,"residential"),f.push({id:n+":crossing-"+R+"-"+E,x:D.at,z:P-4})}let C=[x,...N,_];for(let R=0;R<C.length-1;R++){let P=C[R],S=C[R+1],E=(P+S)/2,D=s.names[C.length-2-R];if(n==="princes"&&R===1){let B=[u,m-g*.115,m+g*.115,p],q=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let V=0;V<3;V++){let[X,et]=B.slice(V,V+2),J=(X+et)/2;i.push({id:n,room:n+":south-"+V,name:q[V]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:_a(X,P,et,S),x:J,z:E}),f.push({id:n+":south-"+V,x:J,z:E}),V&&(o(X,P+.5,X,S-.5,[{at:E,half:1.43}],2.2,.58),a(n+":side-"+V,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",X,E,"x",V===1?1:-1))}}else i.push({id:n,room:n+":yard-"+R,name:D,b:_a(u,P,p,S),x:m,z:E}),f.push({id:n+":yard-"+R,x:m,z:E});r([[u+9,E],[p-9,E]],1.6,"residential");let H=s.gate.map(B=>m+B*g);for(let B of H)r([[B,P],[B,S]],1.68,"residential");r([[m,P+4],[m,S-4]],1.35,"residential");for(let B of[-1,1]){let q=m+B*(g*.39);c(n+":wing-"+R+"-"+B,_a(q-3.1,E-8,q+3.1,E-2),s.kind,"s",!1);let V=m+B*(g*.31);l(_a(V-2.7,E+3,V+2.7,S-5),2),h.push([m+B*3.4,E+2]);let X=m+B*(g*.44);r([[X,E+5],[X,S-4]],1.38,"residential",!0)}if(R===0||s.kind==="royal")for(let B of[-1,1]){let q=m+B*g*.11;c(n+":hall-"+R+"-"+B,_a(q-3.1,E-12,q+3.1,E-4),s.kind)}}return!0}function Fp(n,t,e){let i=n.find(s=>Up(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Op(n,t,e){if(!n.some(i=>Up(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Qc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),tl=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,tx={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Bp(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Qc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function kp(n,t,e){let i=n.find(s=>tl(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function Gp(n,t,e){let i=n.find(r=>tl(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Vp(n,t,e,i){let s=tx[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:h,rockeries:f,lanterns:u,keypoints:p,exits:x}=e,_=(t.x0+t.x1)*.5,m=(t.z0+t.z1)*.5,g=t.z1-t.z0,T=t.x1-t.x0,v=t.z0+g*.615,b=t.z0+g*.49,N=n==="ancestral"?Math.max(_-T*.36,291.5):_-T*.36;i.ritual.push({id:n,b:t,x:_,z:m,split:v,...s}),c(n+":principal",Qc(_-T*.305,t.z0+4.4,_+T*.305,t.z0+Math.min(18,g*.252)),"royal","s",!0);for(let P of[-1,1]){let S=_+P*T*.31,E=P<0?N:_+T*.36;if(c(n+":wing:"+P,Qc(S-3.1,t.z1-g*.24,S+3.1,t.z1-3.4),"ritual","n",!1),r([[E,t.z0+g*.41],[E,v-3.3]],1.25,"ceremony",!0),r([[E,v-3.3],[E,v+3.3]],1.23,"ceremony"),r([[E,v+3.3],[E,t.z1-g*.24-1.6]],1.25,"ceremony",!0),r([[E,b],[_,b]],1.29,"ceremony"),u.push([_+P*5.1,v+3.46],[_+P*5.1,v-5.3]),n!=="ancestral"){let D=_+P*T*.215;l(Qc(D-4.1,b-5.2,D+4.1,b+3.1),0),s.garden==="pine"?h.push({x:D+.12,z:b-2.7,s:.92}):f.push({x:D+.21,z:b-1.6,r:1.55,h:1.33})}else{let D={x:_+P*6.6,z:b-2.4,r:.66};i.ritualObjects.push({...D,kind:"bronze"})}}{o(t.x0,v,t.x1,v,[{at:_,half:1.43},{at:N,half:1.43},{at:_+T*.36,half:1.43}],2.24,.46);for(let[P,S]of[[_,"axis"],[N,"west"],[_+T*.36,"east"]])a(n+":inner:"+S,s.back,P,v,"z",1,!1)}r([[_,t.z0+g*.274],[_,t.z1]],2.62,"ceremony");let C=t.z1-(n==="ancestral"?5:Math.min(11,g*.25)),R=t.z1-1.56;for(let P of[-1,1]){if(!x.includes(P<0?"w":"e"))continue;let S=P<0?t.x0:t.x1,E=S-P*2.15;r([[S,C],[E,C],[E,R],[_,R]],1.13,"ceremony")}return p.push({id:n+":ritual-front",x:_,z:v+7},{id:n+":ritual-back",x:_,z:b-3.1}),!0}function Hp(n,t,e){let i=n.find(s=>tl(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Wp(n,t,e){if(!t||!n.some(i=>tl(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var el=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),ju=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Xp={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},qp=Object.keys(Xp);function Yp(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,h){let[f,u,p,x]=Xp[n],_=t.x1-t.x0,m=t.z1-t.z0,g=(t.x0+t.x1)*.5,T=(t.z0+t.z1)*.5,v=Math.min(11,m*.21),b=Math.min(23,_*.32),N=t.z0+2.9,C=t.z1-2.9,R=g-_*.27,P=g+_*.27;e(n+":store",el(R-b*.5,N,R+b*.5,N+v),"service","s",!0),e(n+":work",el(P-b*.5,C-v,P+b*.5,C),"service","n",!0);let S=[g,t.z1-6.1],E={id:n,b:t,front:f,back:u,x:g,z:T,entry:S};l.push(E),i([[g,t.z0],[g,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[H,B]of[[R,1],[P,-1]]){let q=H+(H<g?-1:1)*b*.42,V=B===1?N+v+3.3:t.z0+4,X=B===1?t.z1-12:C-v-3.3;X-V>6.1&&(i([[q,V],[q,X]],1.63,"service",!0),i([[q,(V+X)/2],[g,(V+X)/2]],1.37,"service"))}let D=[[R,T+m*.095,p],[P,T-m*.095,x]];for(let[H,B,q]of D){let V=el(H-3.05,B-2.02,H+3.05,B+2.02);h.push({kind:q,x:H,z:B,b:V}),a.push([H-3.47,B+2.2],[H+3.47,B-2.23])}if(m>45)for(let H of[-1,1]){let B=g+H*_*.12,q=t.z0+m*.22;r(el(B-2.2,q-2.05,B+2.2,q+2.05),0),o.push({x:B,z:q,s:.73})}c.push({id:n+":service-front",x:g,z:t.z1-6.1},{id:n+":service-back",x:g,z:t.z0+6.1})}function Zp(n,t,e){let i=n.find(s=>ju(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function Jp(n,t,e){if(!t||!n.some(s=>ju(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>ju(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var ho=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),$p=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,ex=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Kp(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:h,galleries:f,rockeries:u,water:p,keypoints:x},_,m){let g=+n.split("-").at(-1),T=n.startsWith("east"),[v,b]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],N=g%2?"w":"e",C=g%2?"e":"w",R=N==="w"?1:-1,P=e.z1-Math.min(11,(e.z1-e.z0)*.25),S=e.z0+10.2,E=b+.4,D=C==="w"?e.x0:e.x1,H={id:n,name:t,b:e,wing:T?"east-palaces":"west-palaces",frontZ:P,backZ:S,entryX:N==="w"?e.x0:e.x1,wx:D,mid:E,theme:ex[g]};_.push(H);let B=e.x1-e.x0;o(n+":main",ho(v-B*.255,e.z0+2.68,v+B*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",ho(v+R*B*.13-3.1,e.z1-5,v+R*B*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,E,e.x1,E,[{at:v,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",v,E,"z",1,!1);let q=[[H.entryX,P],[v,P],[v,E],[v,S],[D,S]];a(q,1.34,"residence"),a([[v,e.z0+8.14],[v,S]],1.18,"residence");let V=v-R*B*.3,X=E-1.44;a([[V,e.z0+3.7],[V,X]],1.35,"ladies",!0),a([[V,X],[v,X]],.98,"residence");let et=ho(v-B*.26,E+.94,v-B*.1,P-1.43),J=ho(v+B*.1,E+.94,v+B*.26,P-1.43);for(let Et of[et,J])Et.z1-Et.z0>.55&&c(Et,0);let ct=v+R*B*.3,ht=E-2.85,bt=ho(ct-3.3,ht-2.2,ct+3.3,ht+2);if(c(bt,0),m.plots.push({x:ct,z:ht,kind:g===3?"bamboo":g===1?"rock":g===2||g===5?"pond":g===4?"pavilion":"peony",n:g,wing:H.wing}),g===2||g===5){let Et=ho(ct-3.04,ht-1.84,ct+3.04,ht+1.57);p.push({id:n+":pond",b:Et})}else g===4?f.push({x:ct-2.2,z:ht,a:ct+2.2,b:ht,w:1.45,pavilion:!0,carved:!0}):g===1?u.push({x:ct+.7,z:ht,r:1.32,h:1.27},{x:ct-1.43,z:ht+.35,r:.61,h:.58}):g===0&&l.push({x:ct+1.8,z:ht+.68,s:.68});for(let Et of[-1,1]){let Nt=v+Et*B*.25;m.benches.push({x:Nt,z:e.z1-2,w:1.9,d:.56}),h.push([v+Et*2.35,E-1.55],[v+Et*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:v,z:P},{id:n+":back-garden",x:v,z:S}),H}function jp(n,t,e){let i=n.find(r=>$p(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Qp(n,t,e){if(!t||!n.some(i=>$p(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var nl=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),tm=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],em=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],mn={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:tm,side:em,portals:[...tm,...em],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:nl(109,522,215,550),inner:nl(115,464,209,514),bridgeLandings:[nl(124,431,200,440.9),nl(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var il=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ci=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var nm=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Qu=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?il(t,r,e,o):il(r,t,o,e)},tf=nm.map(n=>({...n,b:Qu(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),im=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:il(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),ya=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=nm.find(r=>r.id===n);return{...s,t,id:e,label:i,run:Qu(s,t-1.94,t+1.94,3.74,23.74),landing:Qu(s,t-1.94,t+1.94,1.3,3.76)}}),nx=il(193.25,-426.38,501.5,-423.51),ef={level:8.77,half:1.44,segments:tf,corners:im,stairs:ya};function Ri(n,t){for(let e of tf)if(Ci(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of ya){if(Ci(i,n,t))return 8.77;if(Ci(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function sm(n,t){return Ci(nx,n,t)||ya.slice(0,2).some(e=>Ci(e.run,n,t)||Ci(e.landing,n,t))}function rm(n,t){for(let e of im)if(Ci(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of tf)if(Ci(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of ya)if(Ci(e,n,t)||Ci(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var nf=(n,t)=>ya.some(e=>Ci(e.run,n,t)||Ci(e.landing,n,t));var om=[229,432];var sl={x0:-338,x1:633,z0:-541,z1:638},gs=([n,t])=>[n-om[0],t-om[1]],Ne=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),xr=(n,t,e,i)=>Ne(n-229,t-432,e-229,i-432),_i=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,sf=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],ix=(n,t,e,i,s)=>Ne(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var cm=[Ne(-14,-103,119,24),Ne(108,-32,255,-9),Ne(231,-144,286,-18)],rf=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],gr=[],Sa=[],Ma=[],lm=[],Os=[],fo=[],of=[],po=[],wa=[],Fs=[],li=[],uo=[],hm=[],Ea=[],ba=[],af=[],Vi={},yi=[],Ta=[],cf={plots:[],benches:[]},rl=[],lf=[],Pi={ritual:[],ritualObjects:[],links:[],paving:[]};function cn(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],h=ix(o,a,c,l,t);Os.push(h),s.push(h),i&&uo.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&hm.push({line:n,kind:e}),s}var nn=(n,t,e="street",i=!1)=>cn(n.map(gs),t,e,i);function va(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Ne(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Ne(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));gr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function mr(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return Sa.push(c),c}function ci(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:h}of s.slice().sort((f,u)=>f.at-u.at))a?va(c,t,l-h,t,r,o):va(n,c,n,l-h,r,o),c=l+h;a?va(c,t,e,t,r,o):va(n,c,n,i,r,o)}function ms(n,t,e="residence",i="s",s=!0){let[r,o]=sf(t),a=t.x1-t.x0,c=t.z1-t.z0;Ma.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&lm.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function Ns(n,t=3){of.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Fs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Aa(n,t,e,i="sn",s="residence"){let r=xr(...e);Vi[n]=t,fo.push({id:n,b:r,style:s});let[o,a]=sf(r),c=r.x1-r.x0,l=r.z1-r.z0,h=(b,N,C,R,P,S)=>i.includes(b)?(mr(n+":"+b,t,C,R,P,S,b==="s"),cn(P==="z"?[[C,R-3],[C,R+3]]:[[C-3,R],[C+3,R]],1.37),[{at:N,half:1.43}]):[],f=n==="imperial-garden"?162:o,u=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",x=p&&!i.includes("w")?r.z0+10.2:u,_=p&&!i.includes("e")?r.z0+10.2:u,m=()=>h("w",x,r.x0,x,"x",1),g=()=>h("e",_,r.x1,_,"x",-1);if(p&&(i+="we"),ci(r.x0,r.z0,r.x1,r.z0,h("n",f,f,r.z0,"z",1)),ci(r.x0,r.z1,r.x1,r.z1,h("s",f,f,r.z1,"z",-1)),ci(r.x0,r.z0,r.x0,r.z1,m()),ci(r.x1,r.z0,r.x1,r.z1,g()),p)return Kp(n,t,r,{wall:va,edge:ci,gate:mr,hall:ms,track:cn,lawn:Ns,trees:Fs,lanterns:li,galleries:uo,rockeries:ba,water:po,keypoints:yi},Ta,cf),r;if(qp.includes(n))return Yp(n,r,{hall:ms,track:cn,galleries:uo,lawn:Ns,trees:Fs,lanterns:li,keypoints:yi},rl,lf),r;if(Vp(n,r,{track:cn,edge:ci,gate:mr,hall:ms,lawn:Ns,trees:Fs,rockeries:ba,lanterns:li,keypoints:yi,exits:i},Pi)||(yi.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Np(n,r,{track:cn,edge:ci,gate:mr,hall:ms,lawn:Ns,lanterns:li,keypoints:yi},af))return r;let T=Math.min(c*.57,45),v=Math.min(l*.25,16);if(ms(n+":main",Ne(o-T/2,r.z0+5,o+T/2,r.z0+5+v),s),c>28&&l>27){let b=Math.min(l*.44,30),N=Math.min(8,c*.17),C=a+1,R=i.includes("w")?4.6:3,P=i.includes("e")?4.6:3;ms(n+":west",Ne(r.x0+R,C-b/2,r.x0+R+N,C+b/2),s,"s",!1),ms(n+":east",Ne(r.x1-P-N,C-b/2,r.x1-P,C+b/2),s,"s",!1)}if(c>38&&l>36)for(let b of[-1,1]){let N=o+b*c*.23,C=Ne(N-c*.105,r.z1-l*.32,N+c*.105,r.z1-4);Ns(C,3)}return li.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function sx(n,t,e=null){po.push({id:n,b:t,span:e}),e&&(wa.push({id:n+":bridge",b:e}),Os.push(e))}function ol(n,t,e,i="sn",s=!1){let r=Aa(n,t,e,i,"garden"),[o,a]=sf(r),c=r.x1-r.x0,l=r.z1-r.z0,h=n==="imperial-garden",f=h?162:o;cn([[f,r.z0],[f,r.z1]],7*.5,"garden");let p=h?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,_=l*.18,m=Ne(p-x,a-_,p+x,a+_);sx(n+":pond",m,Ne(m.x0-2,a-1.6,m.x1+2,a+1.6)),cn([[f,a],[p+Math.sign(p-f)*(x+4),a]],1.6,"garden");for(let T of[-1,1]){let v=o+T*c*.24;Ns(Ne(v-c*.16,r.z0+4,v+c*.16,a-_-2),5),Ns(Ne(v-c*.16,a+_+2,v+c*.16,r.z1-4),5),li.push([f+T*4.4,a-l*.32],[f+T*4.4,a+l*.32])}let g=h?f+21:f-(s?-1:1)*c*.22;return cn([[f,a],[g,a]],1.5,"garden"),uo.push({x:g-3,z:a,a:g+3,b:a,w:2.25,pavilion:!0}),r}var kn=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=xr(kn-i/2,e-s/2,kn+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,h=r?5:9.1,f=Ne(o.x0-c,o.z0-c,o.x1+c,o.z1+c),u=[{face:"s",b:Ne(kn-229-h,f.z1,kn-229+h,f.z1+l)},{face:"n",b:Ne(kn-229-h,f.z0-l,kn-229+h,f.z0)}];Ea.push({id:n,top:f,ramps:u,h:a}),ms(n,o,"royal","s",!1),Ma.at(-1).base=a,Ma.at(-1).monument=!0;let p=xr(kn-i/2-14,e-s/2-15,kn+i/2+14,e+s/2+15);fo.push({id:r?"imperial-family":n,b:p,style:"plaza"}),Vi[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,yi.push({id:n,x:kn-229,z:e+s/2+4-432})}Pi.links=Bp(Ea,162);Pi.paving.push(xr(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])cn([[n,295],[n,124]],2.15,"ceremony",!0),yi.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Pi.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});Aa("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=gr.length-4;n<gr.length;n++)n>=0&&(gr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=gs([kn,t]);mr(n,e,i,s,"z",-1,!0),ci(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),fo.push({id:n,b:xr(kn-48,t-8,kn+48,t+8),style:"plaza"}),Vi[n]=e,yi.push({id:n,x:i,z:s+3})}nn([[kn,950],[kn,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])li.push(gs([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=gs([n,t]);Fs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])li.push(gs([n,t]));nn([[kn,44],[kn,9]],5.8,"axis");nn([[280,728],[280,793]],2.45,"gallery",!0);nn([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])nn([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])nn([[35,n],[714,n]],2.6,"cross");nn([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])nn([[n,38],[n,916]],2.25,"cross");var rx=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of rx)Aa(...n);var um=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of um)cn(n,1.81,"ceremony");Pi.walks=um;for(let n of Pi.ritual)Pi.paving.push(n.b);var fm=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of fm)cn(n,2.14,"service-lane");for(let n of rl)for(let t of Sa.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;cn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&uo.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var ox=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;Aa("west-palaces-"+n,ox[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}nn([[259,166],[259,319]],3.25,"ladies",!0);nn([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");nn([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Ta.filter(t=>t.wing==="west-palaces"))cn([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var ax=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;Aa("east-palaces-"+n,ax[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}nn([[521,163],[521,339]],3.4,"east");nn([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");nn([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Ta.filter(t=>t.wing==="east-palaces"))cn([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");nn([[521,338],[521,357],[475,357]],2.1,"cross",!0);nn([[516,171],[516,265]],1.25,"ladies",!0);nn([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])li.push(gs([t,n]));ol("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=gs([n,t]);ba.push({x:s,z:r,r:e,h:i})}nn([[331,61],[331,75],[302,75]],1.5,"garden");ol("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);ol("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");ol("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);nn([[391,143],[391,169]],2.75,"garden");nn([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);nn([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var zn=(n,t,e=1.8)=>{let i=Sa.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(gs)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");cn(s,e,"residential")};zn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);zn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);zn("queen-mother:w",[[39,433],[39,454],[100,454]]);zn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);zn("north-east-princes:e",[[607,124],[607,154]]);zn("qianlong-garden:n",[[665,146],[607,146]]);zn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);zn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);zn("retirement:s",[[664.5,449],[607,449]]);zn("retirement:e",[[716,418],[716,611]]);zn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);zn("princes:e",[[716,554]]);zn("princes:s",[[653,615],[716,615]]);zn("queen-mother:e",[[169,433],[169,522],[152,522]]);zn("cining-garden:e",[[100,522]]);zn("qianlong-garden:w",[[665,234]]);zn("qianlong-garden:e",[[665,234]]);nn([[581,417],[607,417],[607,475]],2.25,"cross",!0);var cx=xr(42,875,711,892);po.push({id:"bridges",b:cx});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=xr(n-t,872,n+t,895);wa.push({id:"golden-water-"+n,b:e,axis:"z"}),Os.push(e)}nn([[31,870],[721,870]],2.6,"riverbank");nn([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=gs([t,e]),o=mr(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,mn.fronts[1],{monument:"umen"}),yi.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}ci(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);ci(-222,521,mn.base.x0,521,[],8.7,4.2);ci(mn.base.x1,521,517,521,[],8.7,4.2);function dm(...n){let t=gr.length;ci(...n);for(let e of gr.slice(t))e.umen=!0}dm(mn.base.x0,521,mn.base.x1,521,mn.fronts.map(n=>({at:n.x,half:1.43})),8.77,mn.base.d);for(let n of mn.side)dm(n.x,mn.wing.z0,n.x,mn.wing.z1,[{at:n.z,half:1.43}],8.77,mn.wing.d);for(let n of[...mn.fronts.filter(t=>t.id!=="south-gate"),...mn.side]){let t=mr(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",yi.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Os.push(mn.apron,mn.inner,...mn.bridgeLandings);for(let n of mn.bridgeXs){cn([[n,429],[n,443]],1.35,"ceremonial"),cn([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])li.push([n+t*3.14,439.3],[n+t*3.14,463.6])}fo.push({id:"umen-court",b:mn.inner,style:"plaza"},{id:"umen-approach",b:mn.apron,style:"plaza"});Vi["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Vi["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";ci(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);ci(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ms("wall-tower",Ne(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])po.push({id:"moat",b:Ne(n,t,e,i)});var lx=Ne(-305,-508,600,605),pm=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];cn(pm,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Ne(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ne(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ne(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ne(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";wa.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Os.push(r),cn([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Ne(i-10,s-5,i+10,s+5):Ne(i-5,s-10,i+5,s+10);Os.push(a);for(let c of[-1,1]){let l=c*4.4;li.push(o==="z"?[i+l,s-2]:[i-2,s+l]),li.push(o==="z"?[i+l,s+2]:[i+2,s+l])}yi.push({id:"embankment-"+n,x:i,z:s})}var mm=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of mm){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let h=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;Fs.push({x:c+h,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Ns(Ne(n,t,e,i),5);for(let n of rf){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;cn(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Vi.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Vi["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of ef.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);yi.push({id:s,x:o,z:a}),cn([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),li.push(r(-3.52,26.5),r(3.52,26.5))}Vi.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Vi["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var gm=gr.filter(n=>!n.remove),am=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,hx=rf.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Ne(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ne(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),ux=gm.map(n=>n.area).concat(Ma.map(n=>n.b),Pi.ritualObjects.map(({x:n,z:t,r:e})=>Ne(n-e,t-e,n+e,t+e)),lf.map(n=>n.b),cf.benches.map(({x:n,z:t,w:e,d:i})=>Ne(n-e/2,t-i/2,n+e/2,t+i/2)),ba.map(({x:n,z:t,r:e})=>Ne(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function al(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var fx=al(ux),dx=al(Os),px=al(fo.map(n=>({...n.b,zone:n}))),mx=al(Fs.map(n=>({...Ne(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),xm=lx;function cl(n,t,e=!1,i){let s=i!==!1&&rm(n,t);if(s)return e?!0:s;if(!_i(xm,n,t)||fx(n,t).some(x=>_i(x,n,t,.14)))return null;for(let x of Ea){let _=x.top;if(!_i(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(g=>_i(g.b,n,t,.51)))return null}let r=Gp(Pi.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=hx.some(x=>_i(x,n,t));if(!o&&cm.some(x=>_i(x,n,t))||mx(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=wa.find(x=>_i(x.b,n,t));if(!a&&po.some(x=>_i(x.b,n,t,.22)))return null;if(e)return!0;let c=px(n,t).find(x=>_i(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":am(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Fp(af,n,t)||jp(Ta,n,t)||Zp(rl,n,t)||Hp(Pi.ritual,n,t);if(l)return{...l,surface:of.some(x=>_i(x,n,t))?"grass":"stone"};let h=Sa.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,u=n<-222||n>517||t<-425||t>521,p=c?.id??(u?"embankment":h?.id.includes("-gate")?h.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":am(p==="east-avenue"?"east-palaces":p),label:Vi[p]??h?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:dx(n,t).some(x=>_i(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function _m(n,t,e){let i=e===!1?null:Ri(n,t);if(i!==null)return i;let s=kp(Pi.links,n,t);if(s!==null)return s;for(let r of Ea){if(_i(r.top,n,t))return r.h;for(let o of r.ramps)if(_i(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var le={umen:mn,patrol:ef,formal:Pi,residential:af,ladies:Ta,ladiesDecor:cf,service:rl,serviceProps:lf,serviceLanes:fm,terraces:Ea,rockeries:ba,reserves:cm,thresholds:rf,playable:xm,borderWater:mm,outerWalk:pm,paths:Os,courts:fo,lawns:of,water:po,bridges:wa,walls:gm,gates:Sa,halls:Ma,doors:lm,trees:Fs,lanterns:li,galleries:uo,branches:hm,keypoints:yi,labels:Vi};var ln=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),tn=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,gx={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},ym={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function vm(n,t){if(!tn(ln.bounds,n,t)&&!tn(ym,n,t)||n<10.58&&!tn(ym,n,t)||ln.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||ln.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=ln.bridges.find(s=>tn(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(tn(gx,n,t))return null;let i=ln.lawns.find(s=>tn(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Bs(n,t){let e=ln.bridges.find(s=>tn(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var En=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function ll(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=En;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var bn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function hl(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=bn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var _r={x:60.39,z:-61.95,r:1.88},sn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{..._r,columns:Array.from({length:6},(n,t)=>[_r.x+Math.cos(t*Math.PI/3+Math.PI/6)*_r.r,_r.z+Math.sin(t*Math.PI/3+Math.PI/6)*_r.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function hf(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,h=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*h)/(l*l+h*h)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-h*f))}return i}function ul(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=sn;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-_r.x,t-_r.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>hf(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var Mm=sn.eastGate,jn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:Mm.z-1.11,z1:Mm.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),mo=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function fl(n,t){let e=jn,i=e.bridge;if(!mo(e.bounds,n,t))return mo(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!mo(e.approach,e.approach.x1,t))return null;if(mo(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return mo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>hf(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function yr(n,t){let e=jn.bridge;if(!mo(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var xx=jn.eastGate,wm=94.46,Em=97.42,uf=-82.52,bm=-64.22,Sm=(wm+Em)/2,vr=Object.freeze({entry:xx,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:uf+.12,z1:bm-.12}],frame:{west:wm,east:Em,north:uf,south:bm,center:Sm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:Sm,z:uf,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function dl(n,t){let e=vr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var je=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Gn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Vn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function ks(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],h=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let p=Math.sign(o-l);return je(r-i,r+i,Math.min(l-p*h,o+p*f),Math.max(l-p*h,o+p*f))}let u=Math.sign(r-c);return je(Math.min(c-u*h,r+u*f),Math.max(c-u*h,r+u*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var pl=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:je(16.7,48.2,-.68,17.92),gates:[Gn("n",26.92),Gn("e",4.25),Gn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[je(18.14,23.93,1.3,7.85),je(35.35,45.55,1.12,3),je(33.8,45.55,6.35,9.2)],trees:[Vn(20.3,5.08,1),Vn(38.57,2,2),Vn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:je(19.2,31.72,10,16.62),door:Gn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:je(36.03,45.51,11.02,16.53),door:Gn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:je(9.84,40.02,-43.96,-25.34),gates:[Gn("s",18.25),Gn("e",-36.73),Gn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[je(11.98,15.92,-32.95,-26.96),je(21.05,28.42,-32.67,-27.14),je(33,38.67,-34.51,-27.22),je(27.5,35.86,-42.42,-38.76)],trees:[Vn(13.71,-29.3,3),Vn(26.45,-29.53,0),Vn(35.29,-31.32,2),Vn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:je(11.53,25.24,-42.35,-34.62),door:Gn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:je(68.22,93.49,-49.76,-11.72),gates:[Gn("w",-17.44),Gn("w",-36.73),Gn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[je(70.14,76.37,-48.12,-39.42),je(79.8,91.74,-47.62,-38.86),je(69.53,72.19,-32.22,-22.05),je(80.04,91.09,-18.96,-13.02)],trees:[Vn(72.57,-44.12,1),Vn(87.87,-43.83,0),Vn(70.69,-27.49,4),Vn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:je(79.03,91.63,-29.82,-20.3),door:Gn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:je(53.03,100.29,-94.76,-85.35),gates:[Gn("s",54.34),Gn("s",95.94),Gn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[je(57.28,69.94,-93.47,-90.96),je(79.25,92.89,-93.47,-90.96),je(61.35,71.22,-88.16,-86.29),je(78.81,91.72,-88.16,-86.29)],trees:[Vn(60.32,-92.05,4),Vn(67.59,-92.07,0),Vn(82.57,-92.06,2),Vn(90.03,-92.03,3),Vn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],ff=[ks("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),ks("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),ks("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),ks("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),ks("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),ks("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),ks("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),ks("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],ml=Object.freeze({courts:pl,links:ff}),df=Object.fromEntries([...pl,...ff,...pl.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),Tm=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),_x=(n,t,e)=>n==="w"||n==="e"?e:t,Am=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(_x(n,e,i)-t.axis)<1.13;function gl(n,t){for(let e of ff)if(e.arms.some(i=>tn(i,n,t)))return{id:e.id,surface:"stone"};for(let e of pl){let i=e.bounds;if(tn(i,n,t)){if(Tm(i,n,t,.32).some(s=>!e.gates.some(r=>Am(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(tn(je(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!Tm(r,n,t,.21).every(a=>Am(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>tn(s,n,t))?"grass":"stone"}}}return null}var Hn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Ra=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Mr=2.16,yx=Ra.slice(1).map(([n,t],e)=>{let[i,s]=Ra[e],r=e===0?.34:Mr,o=e===Ra.length-2?.34:Mr;if(n===i){let c=Math.sign(t-s);return Hn(n-Mr,n+Mr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Hn(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-Mr,t+Mr)}),pf=Hn(240.13,258.53,-104.05,-91.35),vx=Hn(241.37,257.24,-112.24,-103.98),Mx=Hn(240.94,258.05,-107.08,-103.98),_l=Hn(252.56,257.86,-112.33,-107.08),xl=249.34,Ca=254.48,bx=[{id:"juniorRoomWest",x:243.68,bounds:Hn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Hn(246.43,252.56,-112.33,-107.08)}],hi=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),Sx=1.51,Gs=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Sx,arms:[Hn(258.18,275.51,-102.51,-99.49),Hn(272.49,275.51,-114.34,-99.49)],bounds:Hn(260,285,-134,-114),lawns:[Hn(261.12,269.02,-126.44,-115.6),Hn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function wx(n,t){let e=Gs;if(e.arms.some(s=>tn(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!tn(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>tn(s,n,t))?"grass":"stone"}}var Ii=Object.freeze({line:Ra,arms:yx,w:Mr,court:pf,room:_l,threshold:Ca,gallery:Mx,courtyardEntry:xl,adjacentRooms:bx,lawns:[Hn(241.66,246.31,-101.98,-94.48),Hn(252.03,257.07,-102.72,-101.78),Hn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[hi("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),hi("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),hi("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),hi("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),hi("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),hi("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),hi("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),hi("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),hi("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),hi("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),hi("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",xl,pf.z0,"z",1),{...hi("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ca,_l.z1,"z",0),portal:"quarters"},hi("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),hi("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ra,[244.7,-95.12],[249.34,-99.7],[xl,pf.z0],[xl,-105.65],[Ca,-105.65],[Ca,_l.z1]]});function Pa(n,t){let e=Ii;if(e.arms.some(r=>tn(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return tn(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:tn(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Gs.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>tn(r,n,t))?"grass":"stone"}:wx(n,t)}function Cm(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!tn(vx,t,e)&&!tn(_l,t,e)?null:!Pa(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ca,z:-105.74,yaw:0,pitch:-.04}:null}function yl(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Rm(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var Ia={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:En.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:En.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:bn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:sn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:sn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:vr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[ln.exits.east.x,0,ln.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[En.entries.toCourt.x,0,En.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[bn.entry.x,0,bn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[sn.entry.x,0,sn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[sn.eastGate.x,0,sn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[vr.entry.x,0,vr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Ex=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,mf=vm;var za=(n,t,e)=>Bs(n,t)+yr(n,t)+_m(n,t,e);function zi(n,t,e){return e===!0?Ri(n,t)!==null:e===!1&&nf(n,t)&&(Ri(n,t)??0)>.19?!1:!!Pa(n,t)||!!gl(n,t)||!!dl(n,t)||!!fl(n,t)||!!ul(n,t)||!!hl(n,t)||!!ll(n,t)||!!mf(n,t)||Ia.rooms.gallery.walkable.some(i=>Ex(i,n,t))||!!cl(n,t,!0,e)}function Pm(n,t,e,i,s=()=>!0,r=!1,o=()=>!0){function a(c,l){let h=Ri(c,l),f=r?Ri(n,t):null;if(r){if(h!==null&&Math.abs(h-(f??0))<.21){o(c,l,!0,n,t,r)&&(n=c,t=l);return}if((f??0)>.19)return}if(h!==null&&h<.19&&nf(c,l)){o(c,l,!0,n,t,r)&&(n=c,t=l,r=!0);return}zi(c,l,!1)&&s(c,l)&&o(c,l,!1,n,t,r)&&(n=c,t=l,r=!1)}return a(n+e,t),a(n,t+i),[n,t,r]}function Im(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function zm(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,h=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:h,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var La=new Map(le.keypoints.map(n=>[n.id,n])),Ax=[["north","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F"],["east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F"],["south","\u042E\u0436\u043D\u0430\u044F"],["west","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F"]],Cx={"north-gate":[162,-414,0],"south-gate":[162,534,0],"west-gate":[-210,183,Math.PI/2],"east-gate":[505,183,-Math.PI/2],"north-wall":[208,-424.4,-Math.PI/2,!0],emperor:[0,7.77,Math.PI],"grand-plaza":[162,355,0],"inner-gate":[162,17,0],"taihe-gate":[162,390,Math.PI],bridges:[162,469,Math.PI],"west-palaces":[-14,-234,0],"east-palaces":[254.48,-105.65,0],"imperial-family":[162,-41,0],embankment:[162,592,0]},Rx={northwest:"northwest:service-front","archives-inner":"archives-inner:service-front",kitchen:"kitchen:service-front",workshops:"workshops:service-front","east-service":"east-service:service-front",attendants:"attendants:service-front","guards-west":"guards-west:service-front","west-culture":"west-culture:ritual-front","east-culture":"east-culture:ritual-front",ancestral:"ancestral:ritual-front"},Px={"north-wall":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434","east-palaces":"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435","west-palaces":"\u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u0446\u043E\u0432",emperor:"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430","imperial-family":"\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u041D\u0435\u0431\u0435\u0441\u043D\u043E\u0439 \u0447\u0438\u0441\u0442\u043E\u0442\u044B",embankment:"\u042E\u0436\u043D\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",bridges:"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043C\u043E\u0441\u0442\u0430\u043C \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B"},Ix=[["emperor","emperor:inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440 \u0443 \u043F\u0440\u0443\u0434\u0430",16,-12.95,-Math.PI/2],["emperor","emperor:residence","\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",53.7,-17.44,-Math.PI/2],["emperor","emperor:private","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",56.25,-29.3,0],["emperor","emperor:garden","\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",54.34,-54.39,0],["emperor","emperor:east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",72.58,-66.52,-Math.PI/2],["emperor","emperor:gallery","\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",95.94,-71.7,0],["east-palaces","shin:entrance","\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",244.7,-87.5,0],["east-palaces","shin:waiting","\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-122,0]];function zx(n,t,e,i){let s=(r,o)=>zi(r,o,e)&&(!e||Ri(r,o)!==null)&&i(r,o,e)&&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([a,c])=>zi(r+a,o+c,e)&&i(r+a,o+c,e));if(s(n,t))return[n,t];for(let r of[.45,.85,1.3,2,2.7,3.8])for(let o=0;o<16;o++){let a=o*Math.PI/8,c=n+Math.sin(a)*r,l=t+Math.cos(a)*r;if(s(c,l))return[c,l]}return null}function Lm(n,t=()=>!0){if(!!0)return[];let e=new Map(n.map(r=>[r.id,r.title])),i=[];function s(r,o,a,c,l,h=0,f=!1){if(!e.has(r)||![c,l,h].every(Number.isFinite))return;let u=zx(c,l,f,t);u&&i.push(Object.freeze({id:o,region:r,label:a,x:u[0],z:u[1],yaw:h,wall:f}))}for(let[r,o]of e){let a=La.get(Rx[r]??r),c=Cx[r]??(a&&[a.x,a.z,0]);c&&s(r,r,Px[r]??o,...c)}for(let r of Ix)s(...r);for(let r of le.ladies){let o=La.get(r.id+":forecourt"),a=La.get(r.id+":back-garden");s(r.wing,r.id+":forecourt",r.name+" \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",o.x,o.z,0),s(r.wing,r.id+":back-garden",r.name+" \xB7 \u0441\u0430\u0434",a.x,a.z,0)}for(let[r,o,a]of[["family-union","\u0414\u0432\u043E\u0440 \u0417\u0430\u043B\u0430 \u0441\u043E\u044E\u0437\u0430",0],["family-empress","\u0414\u0432\u043E\u0440 \u0417\u0435\u043C\u043D\u043E\u0433\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u0438\u044F",0]]){let c=La.get(r);s("imperial-family",r,o,c.x,c.z,a)}for(let[r,o]of Ax){let a=La.get("embankment-"+r);if(r!=="south"&&s("embankment","embankment-"+r,o+" \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",a.x,a.z,r==="north"?Math.PI:r==="east"?Math.PI/2:-Math.PI/2),r==="north")continue;let c=le.patrol.segments.find(h=>h.id===r),l=c.lo+(c.hi-c.lo)*.52;s("north-wall","wall-"+r,o+" \u0441\u0442\u0435\u043D\u0430",c.axis==="x"?l:c.wall,c.axis==="x"?c.wall:l,c.axis==="x"?-Math.PI/2:Math.PI,!0)}return i}function Dm(n,t){let e=Math.max(0,Math.min(1,(t-.84)/.16));return n?5.7:3+2.7*e*e*(3-2*e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vh="177";var l0=0,td=1,h0=2;var ed=1,Mh=2,os=3,Ss=0,ti=1,Xe=2,Ts=0,Ar=1,Vo=2,nd=3,id=4,u0=5,$s=100,f0=101,d0=102,p0=103,m0=104,g0=200,x0=201,_0=202,y0=203,Hl=204,Wl=205,v0=206,M0=207,b0=208,S0=209,w0=210,E0=211,T0=212,A0=213,C0=214,bh=0,Sh=1,wh=2,Cr=3,Eh=4,Th=5,Ah=6,Ch=7,sd=0,R0=1,P0=2,As=0,I0=1,z0=2,L0=3,Rh=4,D0=5,U0=6,N0=7;var rd=300,Nr=301,Fr=302,ir=303,Ph=304,Mc=306,qn=1e3,Js=1001,Xl=1002,fi=1003,F0=1004;var bc=1005;var di=1006,Ih=1007;var as=1008;var $i=1009,od=1010,ad=1011,Ho=1012,zh=1013,sr=1014,Ki=1015,Wo=1016,Lh=1017,Dh=1018,Xo=1020,cd=35902,ld=1021,hd=1022,Di=1023,zo=1026,qo=1027,Uh=1028,Nh=1029,ud=1030,Fh=1031;var Oh=1033,Sc=33776,wc=33777,Ec=33778,Tc=33779,Bh=35840,kh=35841,Gh=35842,Vh=35843,Hh=36196,Wh=37492,Xh=37496,qh=37808,Yh=37809,Zh=37810,Jh=37811,$h=37812,Kh=37813,jh=37814,Qh=37815,tu=37816,eu=37817,nu=37818,iu=37819,su=37820,ru=37821,Ac=36492,ou=36494,au=36495,fd=36283,cu=36284,lu=36285,hu=36286;var qa=2300,ql=2301,Vl=2302,Vf=2400,Hf=2401,Wf=2402;var O0=3200,B0=3201;var dd=0,k0=1,Cs="",Pe="srgb",Rr="srgb-linear",Ya="linear",We="srgb";var Tr=7680;var Xf=519,G0=512,V0=513,H0=514,pd=515,W0=516,X0=517,q0=518,Y0=519,qf=35044;var md="300 es",ns=2e3,Za=2001;var ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Um=1234567,Va=Math.PI/180,Lo=180/Math.PI;function Or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function gd(n,t){return(n%t+t)%t}function Lx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Dx(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function Ux(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function Nx(n,t=1){return t-Math.abs(gd(n,t*2)-t)}function Fx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ox(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kx(n,t){return n+Math.random()*(t-n)}function Gx(n){return n*(.5-Math.random())}function Vx(n){n!==void 0&&(Um=n);let t=Um+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hx(n){return n*Va}function Wx(n){return n*Lo}function Xx(n){return(n&n-1)===0&&n!==0}function qx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ro(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xd={DEG2RAD:Va,RAD2DEG:Lo,generateUUID:Or,clamp:Ie,euclideanModulo:gd,mapLinear:Lx,inverseLerp:Dx,lerp:Ha,damp:Ux,pingpong:Nx,smoothstep:Fx,smootherstep:Ox,randInt:Bx,randFloat:kx,randFloatSpread:Gx,seededRandom:Vx,degToRad:Hx,radToDeg:Wx,isPowerOfTwo:Xx,ceilPowerOfTwo:qx,floorPowerOfTwo:Yx,setQuaternionFromProperEuler:Zx,normalize:Qn,denormalize:Ro},jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Es=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==u||l!==p||h!==x){let m=1-a,g=c*u+l*p+h*x+f*_,T=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let N=Math.sqrt(v),C=Math.atan2(N,g*T);m=Math.sin(m*C)/N,a=Math.sin(a*C)/N}let b=a*T;if(c=c*m+u*b,l=l*m+p*b,h=h*m+x*b,f=f*m+_*b,m===1-a){let N=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=N,l*=N,h*=N,f*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*p-l*u,t[e+1]=c*x+h*u+l*f-a*p,t[e+2]=l*x+h*p+a*u-c*f,t[e+3]=h*x-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*x,this._y=l*p*f-u*h*x,this._z=l*h*x+u*p*f,this._w=l*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+l*p*x,this._y=l*p*f-u*h*x,this._z=l*h*x-u*p*f,this._w=l*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-l*p*x,this._y=l*p*f+u*h*x,this._z=l*h*x+u*p*f,this._w=l*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-l*p*x,this._y=l*p*f+u*h*x,this._z=l*h*x-u*p*f,this._w=l*h*f+u*p*x;break;case"YZX":this._x=u*h*f+l*p*x,this._y=l*p*f+u*h*x,this._z=l*h*x-u*p*f,this._w=l*h*f-u*p*x;break;case"XZY":this._x=u*h*f-l*p*x,this._y=l*p*f-u*h*x,this._z=l*h*x+u*p*f,this._w=l*h*f+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gf.copy(this).projectOnVector(t),this.sub(gf)}reflect(t){return this.sub(gf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gf=new Q,Nm=new Es,Ee=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],x=i[8],_=s[0],m=s[3],g=s[6],T=s[1],v=s[4],b=s[7],N=s[2],C=s[5],R=s[8];return r[0]=o*_+a*T+c*N,r[3]=o*m+a*v+c*C,r[6]=o*g+a*b+c*R,r[1]=l*_+h*T+f*N,r[4]=l*m+h*v+f*C,r[7]=l*g+h*b+f*R,r[2]=u*_+p*T+x*N,r[5]=u*m+p*v+x*C,r[8]=u*g+p*b+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,x=e*f+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xf.makeScale(t,e)),this}rotate(t){return this.premultiply(xf.makeRotation(-t)),this}translate(t,e){return this.premultiply(xf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xf=new Ee;function _d(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z0(){let n=Do("canvas");return n.style.display="block",n}var Fm={};function Pr(n){n in Fm||(Fm[n]=!0,console.warn(n))}function J0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function $0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function K0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Om=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bm=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jx(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:t,whitePoint:i,transfer:Ya,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:We,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}var Fe=Jx();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var go,Yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{go===void 0&&(go=Do("canvas")),go.width=t.width,go.height=t.height;let s=go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=go}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bs(e[i]/255)*255):e[i]=bs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$x=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_f(s[o].image)):r.push(_f(s[o]))}else r=_f(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _f(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kx=0,yf=new Q,Yn=class n extends ws{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Js,s=Js,r=di,o=as,a=Di,c=$i,l=n.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Or(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=rd;Yn.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],x=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(p+1)/2,N=(g+1)/2,C=(h+u)/4,R=(f+_)/4,P=(x+m)/4;return v>b&&v>N?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=C/i,r=R/i):b>N?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=C/s,r=P/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=R/r,s=P/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(f-_)/T,this.z=(u-h)/T,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends ws{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Yn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class extends Zl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ja=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vl.copy(i.boundingBox)),vl.applyMatrix4(t.matrixWorld),this.union(vl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Da),Ml.subVectors(this.max,Da),xo.subVectors(t.a,Da),_o.subVectors(t.b,Da),yo.subVectors(t.c,Da),Vs.subVectors(_o,xo),Hs.subVectors(yo,_o),br.subVectors(xo,yo);let e=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-br.z,br.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,br.z,0,-br.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-br.y,br.x,0];return!vf(e,xo,_o,yo,Ml)||(e=[1,0,0,0,1,0,0,0,1],!vf(e,xo,_o,yo,Ml))?!1:(bl.crossVectors(Vs,Hs),e=[bl.x,bl.y,bl.z],vf(e,xo,_o,yo,Ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Hi=new Q,vl=new ss,xo=new Q,_o=new Q,yo=new Q,Vs=new Q,Hs=new Q,br=new Q,Da=new Q,Ml=new Q,bl=new Q,Sr=new Q;function vf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Sr.fromArray(n,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),c=t.dot(Sr),l=e.dot(Sr),h=i.dot(Sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jx=new ss,Ua=new Q,Mf=new Q,Ks=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(Mf)),this.expandByPoint(Ua.copy(t.center).sub(Mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_s=new Q,bf=new Q,Sl=new Q,Ws=new Q,Sf=new Q,wl=new Q,wf=new Q,$l=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bf.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),Ws.copy(this.origin).sub(bf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sl),a=Ws.dot(this.direction),c=-Ws.dot(Sl),l=Ws.lengthSq(),h=Math.abs(1-o*o),f,u,p,x;if(h>0)if(f=o*c-a,u=o*a-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bf).addScaledVector(Sl,u),p}intersectSphere(t,e){_s.subVectors(t.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,i,s,r){Sf.subVectors(e,t),wl.subVectors(i,t),wf.crossVectors(Sf,wl);let o=this.direction.dot(wf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,t);let c=a*this.direction.dot(wl.crossVectors(Ws,wl));if(c<0)return null;let l=a*this.direction.dot(Sf.cross(Ws));if(l<0||c+l>o)return null;let h=-a*Ws.dot(wf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,u,p,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,p,x,_,m)}set(t,e,i,s,r,o,a,c,l,h,f,u,p,x,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=x,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),o=1/vo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,x=l*h,_=l*f;e[0]=u+_*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,x=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,p=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=x*l-p,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=x*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,p=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qx,t,t2)}lookAt(t,e,i){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Xs.crossVectors(i,vi),Xs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Xs.crossVectors(i,vi)),Xs.normalize(),El.crossVectors(vi,Xs),s[0]=Xs.x,s[4]=El.x,s[8]=vi.x,s[1]=Xs.y,s[5]=El.y,s[9]=vi.y,s[2]=Xs.z,s[6]=El.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],x=i[2],_=i[6],m=i[10],g=i[14],T=i[3],v=i[7],b=i[11],N=i[15],C=s[0],R=s[4],P=s[8],S=s[12],E=s[1],D=s[5],H=s[9],B=s[13],q=s[2],V=s[6],X=s[10],et=s[14],J=s[3],ct=s[7],ht=s[11],bt=s[15];return r[0]=o*C+a*E+c*q+l*J,r[4]=o*R+a*D+c*V+l*ct,r[8]=o*P+a*H+c*X+l*ht,r[12]=o*S+a*B+c*et+l*bt,r[1]=h*C+f*E+u*q+p*J,r[5]=h*R+f*D+u*V+p*ct,r[9]=h*P+f*H+u*X+p*ht,r[13]=h*S+f*B+u*et+p*bt,r[2]=x*C+_*E+m*q+g*J,r[6]=x*R+_*D+m*V+g*ct,r[10]=x*P+_*H+m*X+g*ht,r[14]=x*S+_*B+m*et+g*bt,r[3]=T*C+v*E+b*q+N*J,r[7]=T*R+v*D+b*V+N*ct,r[11]=T*P+v*H+b*X+N*ht,r[15]=T*S+v*B+b*et+N*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],_=t[7],m=t[11],g=t[15];return x*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*p-i*c*p)+_*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*h-i*l*h)+g*(-s*a*h-e*c*f+e*a*u+s*o*f-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],_=t[13],m=t[14],g=t[15],T=f*m*l-_*u*l+_*c*p-a*m*p-f*c*g+a*u*g,v=x*u*l-h*m*l-x*c*p+o*m*p+h*c*g-o*u*g,b=h*_*l-x*f*l+x*a*p-o*_*p-h*a*g+o*f*g,N=x*f*c-h*_*c-x*a*u+o*_*u+h*a*m-o*f*m,C=e*T+i*v+s*b+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=T*R,t[1]=(_*u*r-f*m*r-_*s*p+i*m*p+f*s*g-i*u*g)*R,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*g+i*c*g)*R,t[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*p-i*c*p)*R,t[4]=v*R,t[5]=(h*m*r-x*u*r+x*s*p-e*m*p-h*s*g+e*u*g)*R,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*g-e*c*g)*R,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*R,t[8]=b*R,t[9]=(x*f*r-h*_*r-x*i*p+e*_*p+h*i*g-e*f*g)*R,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*g+e*a*g)*R,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*p-e*a*p)*R,t[12]=N*R,t[13]=(h*_*s-x*f*s+x*i*u-e*_*u-h*i*m+e*f*m)*R,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*m-e*a*m)*R,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*u+e*a*u)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,x=r*f,_=o*h,m=o*f,g=a*f,T=c*l,v=c*h,b=c*f,N=i.x,C=i.y,R=i.z;return s[0]=(1-(_+g))*N,s[1]=(p+b)*N,s[2]=(x-v)*N,s[3]=0,s[4]=(p-b)*C,s[5]=(1-(u+g))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(x+v)*R,s[9]=(m-T)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vo.set(s[0],s[1],s[2]).length(),o=vo.set(s[4],s[5],s[6]).length(),a=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wi.copy(this);let l=1/r,h=1/o,f=1/a;return Wi.elements[0]*=l,Wi.elements[1]*=l,Wi.elements[2]*=l,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=f,Wi.elements[9]*=f,Wi.elements[10]*=f,e.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ns){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(a===ns)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Za)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ns){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*l,p=(i+s)*h,x,_;if(a===ns)x=(o+r)*f,_=-2*f;else if(a===Za)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vo=new Q,Wi=new Ze,Qx=new Q(0,0,0),t2=new Q(1,1,1),Xs=new Q,El=new Q,vi=new Q,km=new Ze,Gm=new Es,qi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return km.makeRotationFromQuaternion(t),this.setFromRotationMatrix(km,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e2=0,Vm=new Q,Mo=new Es,ys=new Ze,Tl=new Q,Na=new Q,n2=new Q,i2=new Es,Hm=new Q(1,0,0),Wm=new Q(0,1,0),Xm=new Q(0,0,1),qm={type:"added"},s2={type:"removed"},bo={type:"childadded",child:null},Ef={type:"childremoved",child:null},rn=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new qi,i=new Es,s=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Ee}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(Hm,t)}rotateY(t){return this.rotateOnAxis(Wm,t)}rotateZ(t){return this.rotateOnAxis(Xm,t)}translateOnAxis(t,e){return Vm.copy(t).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hm,t)}translateY(t){return this.translateOnAxis(Wm,t)}translateZ(t){return this.translateOnAxis(Xm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Tl.copy(t):Tl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Na,Tl,this.up):ys.lookAt(Tl,Na,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(ys),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qm),bo.child=t,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s2),Ef.child=t,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qm),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,n2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,i2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new Q(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new Q,vs=new Q,Tf=new Q,Ms=new Q,So=new Q,wo=new Q,Ym=new Q,Af=new Q,Cf=new Q,Rf=new Q,Pf=new Be,If=new Be,zf=new Be,Zs=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xi.subVectors(s,e),vs.subVectors(i,e),Tf.subVectors(t,e);let o=Xi.dot(Xi),a=Xi.dot(vs),c=Xi.dot(Tf),l=vs.dot(vs),h=vs.dot(Tf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(o,Ms.y),c.addScaledVector(a,Ms.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pf.setScalar(0),If.setScalar(0),zf.setScalar(0),Pf.fromBufferAttribute(t,e),If.fromBufferAttribute(t,i),zf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pf,r.x),o.addScaledVector(If,r.y),o.addScaledVector(zf,r.z),o}static isFrontFacing(t,e,i,s){return Xi.subVectors(i,e),vs.subVectors(t,e),Xi.cross(vs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Xi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;So.subVectors(s,i),wo.subVectors(r,i),Af.subVectors(t,i);let c=So.dot(Af),l=wo.dot(Af);if(c<=0&&l<=0)return e.copy(i);Cf.subVectors(t,s);let h=So.dot(Cf),f=wo.dot(Cf);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(So,o);Rf.subVectors(t,r);let p=So.dot(Rf),x=wo.dot(Rf);if(x>=0&&p<=x)return e.copy(r);let _=p*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(wo,a);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return Ym.subVectors(r,s),a=(f-h)/(f-h+(p-x)),e.copy(s).addScaledVector(Ym,a);let g=1/(m+_+u);return o=_*g,a=u*g,e.copy(i).addScaledVector(So,o).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Lf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=gd(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lf(o,r,t+1/3),this.g=Lf(o,r,t),this.b=Lf(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let i=j0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Fe.workingToColorSpace(Xn.copy(this),t),Math.round(Ie(Xn.r*255,0,255))*65536+Math.round(Ie(Xn.g*255,0,255))*256+Math.round(Ie(Xn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Xn.copy(this),e);let i=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Xn.copy(this),e),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=Pe){Fe.workingToColorSpace(Xn.copy(this),t);let e=Xn.r,i=Xn.g,s=Xn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qs),this.setHSL(qs.h+t,qs.s+e,qs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qs),t.getHSL(Al);let i=Ha(qs.h,Al.h,e),s=Ha(qs.s,Al.s,e),r=Ha(qs.l,Al.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Rt;Rt.NAMES=j0;var r2=0,js=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Ar,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zn=class extends js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new Q,Cl=new jt,o2=0,ui=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qf,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cl.fromBufferAttribute(this,e),Cl.applyMatrix3(t),this.setXY(e,Cl.x,Cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ro(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ro(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ro(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ro(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ro(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qn(e,this.array),i=Qn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qn(e,this.array),i=Qn(i,this.array),s=Qn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qn(e,this.array),i=Qn(i,this.array),s=Qn(s,this.array),r=Qn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qf&&(t.usage=this.usage),t}};var Ka=class extends ui{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ja=class extends ui{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends ui{constructor(t,e,i){super(new Float32Array(t),e,i)}},a2=0,Li=new Ze,Df=new rn,Eo=new Q,Mi=new ss,Fa=new ss,Tn=new Q,Ge=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?ja:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return Df.lookAt(t),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(Mi.min,Fa.min),Mi.expandByPoint(Tn),Tn.addVectors(Mi.max,Fa.max),Mi.expandByPoint(Tn)):(Mi.expandByPoint(Fa.min),Mi.expandByPoint(Fa.max))}Mi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tn.fromBufferAttribute(a,l),c&&(Eo.fromBufferAttribute(t,l),Tn.add(Eo)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new Q,c[P]=new Q;let l=new Q,h=new Q,f=new Q,u=new jt,p=new jt,x=new jt,_=new Q,m=new Q;function g(P,S,E){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,E),h.sub(l),f.sub(l),p.sub(u),x.sub(u);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),a[P].add(_),a[S].add(_),a[E].add(_),c[P].add(m),c[S].add(m),c[E].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,S=T.length;P<S;++P){let E=T[P],D=E.start,H=E.count;for(let B=D,q=D+H;B<q;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new Q,b=new Q,N=new Q,C=new Q;function R(P){N.fromBufferAttribute(s,P),C.copy(N);let S=a[P];v.copy(S),v.sub(N.multiplyScalar(N.dot(S))).normalize(),b.crossVectors(C,S);let D=b.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,S=T.length;P<S;++P){let E=T[P],D=E.start,H=E.count;for(let B=D,q=D+H;B<q;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,c=new Q,l=new Q,h=new Q,f=new Q;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let g=0;g<h;g++)u[x++]=l[p++]}return new ui(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zm=new Ze,wr=new $l,Rl=new Ks,Jm=new Q,Pl=new Q,Il=new Q,zl=new Q,Uf=new Q,Ll=new Q,$m=new Q,Dl=new Q,Ce=class extends rn{constructor(t=new Ge,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ll.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Uf.fromBufferAttribute(f,t),o?Ll.addScaledVector(Uf,h):Ll.addScaledVector(Uf.sub(e),h))}e.add(Ll)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(Rl.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Rl,Jm)===null||wr.origin.distanceToSquared(Jm)>(t.far-t.near)**2))&&(Zm.copy(r).invert(),wr.copy(t.ray).applyMatrix4(Zm),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],g=o[m.materialIndex],T=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,N=v;b<N;b+=3){let C=a.getX(b),R=a.getX(b+1),P=a.getX(b+2);s=Ul(this,g,t,i,l,h,f,C,R,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=x,g=_;m<g;m+=3){let T=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=Ul(this,o,t,i,l,h,f,T,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],g=o[m.materialIndex],T=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,N=v;b<N;b+=3){let C=b,R=b+1,P=b+2;s=Ul(this,g,t,i,l,h,f,C,R,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=x,g=_;m<g;m+=3){let T=m,v=m+1,b=m+2;s=Ul(this,o,t,i,l,h,f,T,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function c2(n,t,e,i,s,r,o,a){let c;if(t.side===ti?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ss,a),c===null)return null;Dl.copy(a),Dl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Dl);return l<e.near||l>e.far?null:{distance:l,point:Dl.clone(),object:n}}function Ul(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Pl),n.getVertexPosition(c,Il),n.getVertexPosition(l,zl);let h=c2(n,t,e,i,Pl,Il,zl,$m);if(h){let f=new Q;Zs.getBarycoord($m,Pl,Il,zl,f),s&&(h.uv=Zs.getInterpolatedAttribute(s,a,c,l,f,new jt)),r&&(h.uv1=Zs.getInterpolatedAttribute(r,a,c,l,f,new jt)),o&&(h.normal=Zs.getInterpolatedAttribute(o,a,c,l,f,new Q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new Q,materialIndex:0};Zs.getNormal(Pl,Il,zl,u.normal),h.face=u,h.barycoord=f}return h}var Qs=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function x(_,m,g,T,v,b,N,C,R,P,S){let E=b/R,D=N/P,H=b/2,B=N/2,q=C/2,V=R+1,X=P+1,et=0,J=0,ct=new Q;for(let ht=0;ht<X;ht++){let bt=ht*D-B;for(let Et=0;Et<V;Et++){let Nt=Et*E-H;ct[_]=Nt*T,ct[m]=bt*v,ct[g]=q,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[g]=C>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(Et/R),f.push(1-ht/P),et+=1}}for(let ht=0;ht<P;ht++)for(let bt=0;bt<R;bt++){let Et=u+bt+V*ht,Nt=u+bt+V*(ht+1),ft=u+(bt+1)+V*(ht+1),xt=u+(bt+1)+V*ht;c.push(Et,Nt,xt),c.push(Nt,ft,xt),J+=6}a.addGroup(p,J,S),p+=J,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Jn(n){let t={};for(let e=0;e<n.length;e++){let i=Br(n[e]);for(let s in i)t[s]=i[s]}return t}function l2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Q0={clone:Br,merge:Jn},h2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h2,this.fragmentShader=u2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=l2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ys=new Q,Km=new jt,jm=new jt,Ln=class extends Qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,Km,jm),e.subVectors(jm,Km)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},To=-90,Ao=1,Kl=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(To,Ao,t,e);s.layers=this.layers,this.add(s);let r=new Ln(To,Ao,t,e);r.layers=this.layers,this.add(r);let o=new Ln(To,Ao,t,e);o.layers=this.layers,this.add(o);let a=new Ln(To,Ao,t,e);a.layers=this.layers,this.add(a);let c=new Ln(To,Ao,t,e);c.layers=this.layers,this.add(c);let l=new Ln(To,Ao,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},tc=class extends Yn{constructor(t=[],e=Nr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jl=class extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qs(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Ts});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=di),new Kl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},An=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},f2={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&u>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ec=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nc=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ql=class extends Yn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=fi,h=fi,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends ui{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Co=new Ze,Qm=new Ze,Nl=[],t0=new ss,d2=new Ze,Oa=new Ce,Ba=new Ks,Zi=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,d2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),t0.copy(t.boundingBox).applyMatrix4(Co),this.boundingBox.union(t0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),Ba.copy(t.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),Qm.multiplyMatrices(i,Co),Oa.matrixWorld=Qm,Oa.raycast(t,Nl);for(let o=0,a=Nl.length;o<a;o++){let c=Nl[o];c.instanceId=r,c.object=this,e.push(c)}Nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ql(new Float32Array(s*this.count),s,this.count,Uh,Ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nf=new Q,p2=new Q,m2=new Ee,es=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nf.subVectors(i,e).cross(p2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Nf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||m2.getNormalMatrix(t),s=this.coplanarPoint(Nf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new Ks,Fl=new Q,Fo=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],x=s[9],_=s[10],m=s[11],g=s[12],T=s[13],v=s[14],b=s[15];if(i[0].setComponents(c-r,u-l,m-p,b-g).normalize(),i[1].setComponents(c+r,u+l,m+p,b+g).normalize(),i[2].setComponents(c+o,u+h,m+x,b+T).normalize(),i[3].setComponents(c-o,u-h,m-x,b-T).normalize(),i[4].setComponents(c-a,u-f,m-_,b-v).normalize(),e===ns)i[5].setComponents(c+a,u+f,m+_,b+v).normalize();else if(e===Za)i[5].setComponents(a,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){return Er.center.set(0,0,0),Er.radius=.7071067811865476,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fl.x=s.normal.x>0?t.max.x:t.min.x,Fl.y=s.normal.y>0?t.max.y:t.min.y,Fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends Yn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sc=class extends Yn{constructor(t,e,i=sr,s,r,o,a=fi,c=fi,l,h=zo,f=1){if(h!==zo&&h!==qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var rc=class n extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Q,h=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bi=class n extends Ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,_=[],m=i/2,g=0;T(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(p,2));function T(){let b=new Q,N=new Q,C=0,R=(e-t)/i;for(let P=0;P<=r;P++){let S=[],E=P/r,D=E*(e-t)+t;for(let H=0;H<=s;H++){let B=H/s,q=B*c+a,V=Math.sin(q),X=Math.cos(q);N.x=D*V,N.y=-E*i+m,N.z=D*X,f.push(N.x,N.y,N.z),b.set(V,R,X).normalize(),u.push(b.x,b.y,b.z),p.push(B,1-E),S.push(x++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let E=_[S][P],D=_[S+1][P],H=_[S+1][P+1],B=_[S][P+1];(t>0||S!==0)&&(h.push(E,D,B),C+=3),(e>0||S!==r-1)&&(h.push(D,H,B),C+=3)}l.addGroup(g,C,0),g+=C}function v(b){let N=x,C=new jt,R=new Q,P=0,S=b===!0?t:e,E=b===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),x++;let D=x;for(let H=0;H<=s;H++){let q=H/s*c+a,V=Math.cos(q),X=Math.sin(q);R.x=S*X,R.y=m*E,R.z=S*V,f.push(R.x,R.y,R.z),u.push(0,E,0),C.x=V*.5+.5,C.y=X*.5*E+.5,p.push(C.x,C.y),x++}for(let H=0;H<s;H++){let B=N+H,q=D+H;b===!0?h.push(q,q+1,B):h.push(q+1,q,B),P+=3}l.addGroup(g,P,b===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var th=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let v=new Q,b=new Q,N=new Q;for(let C=0;C<e.length;C+=3)p(e[C+0],v),p(e[C+1],b),p(e[C+2],N),c(v,b,N,T)}function c(T,v,b,N){let C=N+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let S=T.clone().lerp(b,P/C),E=v.clone().lerp(b,P/C),D=C-P;for(let H=0;H<=D;H++)H===0&&P===C?R[P][H]=S:R[P][H]=S.clone().lerp(E,H/D)}for(let P=0;P<C;P++)for(let S=0;S<2*(C-P)-1;S++){let E=Math.floor(S/2);S%2===0?(u(R[P][E+1]),u(R[P+1][E]),u(R[P][E])):(u(R[P][E+1]),u(R[P+1][E+1]),u(R[P+1][E]))}}function l(T){let v=new Q;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(T),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let T=new Q;for(let v=0;v<r.length;v+=3){T.x=r[v+0],T.y=r[v+1],T.z=r[v+2];let b=m(T)/2/Math.PI+.5,N=g(T)/Math.PI+.5;o.push(b,1-N)}x(),f()}function f(){for(let T=0;T<o.length;T+=6){let v=o[T+0],b=o[T+2],N=o[T+4],C=Math.max(v,b,N),R=Math.min(v,b,N);C>.9&&R<.1&&(v<.2&&(o[T+0]+=1),b<.2&&(o[T+2]+=1),N<.2&&(o[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function p(T,v){let b=T*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function x(){let T=new Q,v=new Q,b=new Q,N=new Q,C=new jt,R=new jt,P=new jt;for(let S=0,E=0;S<r.length;S+=9,E+=6){T.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),C.set(o[E+0],o[E+1]),R.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),N.copy(T).add(v).add(b).divideScalar(3);let D=m(N);_(C,E+0,T,D),_(R,E+2,v,D),_(P,E+4,b,D)}}function _(T,v,b,N){N<0&&T.x===1&&(o[v]=T.x-1),b.x===0&&b.z===0&&(o[v]=N/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new jt:new Q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Q,s=[],r=[],o=[],a=new Q,c=new Ze;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new Q)}r[0]=new Q,o[0]=new Q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Oo=class extends Si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new jt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eh=class extends Oo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ol=new Q,Ff=new vd,Of=new vd,Bf=new vd,nh=class extends Si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Q){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ol.subVectors(s[0],s[1]).add(s[0]),l=Ol);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),Ff.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,x,_,m),Of.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,x,_,m),Bf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Of.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Bf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(Ff.calc(c),Of.calc(c),Bf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function e0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function g2(n,t){let e=1-n;return e*e*t}function x2(n,t){return 2*(1-n)*n*t}function _2(n,t){return n*n*t}function Wa(n,t,e,i){return g2(n,t)+x2(n,e)+_2(n,i)}function y2(n,t){let e=1-n;return e*e*e*t}function v2(n,t){let e=1-n;return 3*e*e*n*t}function M2(n,t){return 3*(1-n)*n*n*t}function b2(n,t){return n*n*n*t}function Xa(n,t,e,i,s){return y2(n,t)+v2(n,e)+M2(n,i)+b2(n,s)}var oc=class extends Si{constructor(t=new jt,e=new jt,i=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new jt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(t,s.x,r.x,o.x,a.x),Xa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ih=class extends Si{constructor(t=new Q,e=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xa(t,s.x,r.x,o.x,a.x),Xa(t,s.y,r.y,o.y,a.y),Xa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends Si{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sh=class extends Si{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Si{constructor(t=new jt,e=new jt,i=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new jt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rh=class extends Si{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y),Wa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(e0(a,c.x,l.x,h.x,f.x),e0(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},n0=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:nh,CubicBezierCurve:oc,CubicBezierCurve3:ih,EllipseCurve:Oo,LineCurve:ac,LineCurve3:sh,QuadraticBezierCurve:cc,QuadraticBezierCurve3:rh,SplineCurve:lc}),oh=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new n0[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new n0[s.type]().fromJSON(s))}return this}},Ir=class extends oh{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ac(this.currentPoint.clone(),new jt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new cc(this.currentPoint.clone(),new jt(t,e),new jt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new oc(this.currentPoint.clone(),new jt(t,e),new jt(i,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new lc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Oo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bo=class extends Ir{constructor(t){super(t),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ir().fromJSON(s))}return this}};function S2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=t1(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=C2(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let p=n[u],x=n[u+1];p<a&&(a=p),x<c&&(c=x),p>h&&(h=p),x>f&&(f=x)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return hc(r,o,e,a,c,l,0),o}function t1(n,t,e,i,s){let r;if(s===B2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=i0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=i0(o/i|0,n[o],n[o+1],r);return r&&ko(r,r.next)&&(fc(r),r=r.next),r}function zr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ko(e,e.next)||hn(e.prev,e,e.next)===0)){if(fc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function hc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&L2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?E2(n,i,s,r):w2(n)){t.push(c.i,n.i,l.i),fc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=T2(zr(n),t),hc(n,t,e,i,s,r,2)):o===2&&A2(n,t,e,i,s,r):hc(zr(n),t,e,i,s,r,1);break}}}function w2(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),p=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=p&&Ga(s,a,r,c,o,l,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function E2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(hn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,c,l),x=Math.min(h,f,u),_=Math.max(a,c,l),m=Math.max(h,f,u),g=Yf(p,x,t,e,i),T=Yf(_,m,t,e,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=g&&b&&b.z<=T;){if(v.x>=p&&v.x<=_&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&Ga(a,h,c,f,l,u,v.x,v.y)&&hn(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=_&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&Ga(a,h,c,f,l,u,b.x,b.y)&&hn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=_&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&Ga(a,h,c,f,l,u,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=T;){if(b.x>=p&&b.x<=_&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&Ga(a,h,c,f,l,u,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function T2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ko(i,s)&&n1(i,e,e.next,s)&&uc(i,s)&&uc(s,i)&&(t.push(i.i,e.i,s.i),fc(e),fc(e.next),e=n=s),e=e.next}while(e!==n);return zr(e)}function A2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N2(o,a)){let c=i1(o,a);o=zr(o,o.next),c=zr(c,c.next),hc(o,t,e,i,s,r,0),hc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function C2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=t1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(U2(l))}s.sort(R2);for(let r=0;r<s.length;r++)e=P2(s[r],e);return e}function R2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function P2(n,t){let e=I2(n,t);if(!e)return t;let i=i1(e,n);return zr(i,i.next),zr(e,e.next)}function I2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ko(n,e))return e;do{if(ko(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&e1(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);uc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&z2(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function z2(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function L2(n,t,e,i){let s=n;do s.z===0&&(s.z=Yf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,D2(s)}function D2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Yf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function U2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function e1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ga(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&e1(n,t,e,i,s,r,o,a)}function N2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!F2(n,t)&&(uc(n,t)&&uc(t,n)&&O2(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||ko(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ko(n,t){return n.x===t.x&&n.y===t.y}function n1(n,t,e,i){let s=kl(hn(n,t,e)),r=kl(hn(n,t,i)),o=kl(hn(e,i,n)),a=kl(hn(e,i,t));return!!(s!==r&&o!==a||s===0&&Bl(n,e,t)||r===0&&Bl(n,i,t)||o===0&&Bl(e,n,i)||a===0&&Bl(e,t,i))}function Bl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function kl(n){return n>0?1:n<0?-1:0}function F2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&n1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uc(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function O2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function i1(n,t){let e=Zf(n.i,n.x,n.y),i=Zf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function i0(n,t,e,i){let s=Zf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Jf=class{static triangulate(t,e,i=2){return S2(t,e,i)}},Io=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];s0(t),r0(i,t);let o=t.length;e.forEach(s0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,r0(i,e[c]);let a=Jf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function s0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function r0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Lr=class n extends th{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Dn=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,p=[],x=[],_=[],m=[];for(let g=0;g<h;g++){let T=g*u-o;for(let v=0;v<l;v++){let b=v*f-r;x.push(b,-T,0),_.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let T=0;T<a;T++){let v=T+l*g,b=T+l*(g+1),N=T+1+l*(g+1),C=T+1+l*g;p.push(v,b,C),p.push(b,N,C)}this.setIndex(p),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},dc=class n extends Ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/s,p=new Q,x=new jt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let g=r+m/i*o;p.x=f*Math.cos(g),p.y=f*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let g=0;g<i;g++){let T=g+m,v=T,b=T+i+1,N=T+i+2,C=T+1;a.push(v,b,C),a.push(b,N,C)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pc=class n extends Ge{constructor(t=new Bo([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(o,2));function l(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,x=u.holes;Io.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=x.length;m<g;m++){let T=x[m];Io.isClockWise(T)===!0&&(x[m]=T.reverse())}let _=Io.triangulateShape(p,x);for(let m=0,g=x.length;m<g;m++){let T=x[m];p=p.concat(T)}for(let m=0,g=p.length;m<g;m++){let T=p[m];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let m=0,g=_.length;m<g;m++){let T=_[m],v=T[0]+f,b=T[1]+f,N=T[2]+f;i.push(v,b,N),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return k2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function k2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var rs=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new Q,u=new Q,p=[],x=[],_=[],m=[];for(let g=0;g<=i;g++){let T=[],v=g/i,b=0;g===0&&o===0?b=.5/e:g===i&&c===Math.PI&&(b=-.5/e);for(let N=0;N<=e;N++){let C=N/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(C+b,1-v),T.push(l++)}h.push(T)}for(let g=0;g<i;g++)for(let T=0;T<e;T++){let v=h[g][T+1],b=h[g][T],N=h[g+1][T],C=h[g+1][T+1];(g!==0||o>0)&&p.push(v,b,C),(g!==i-1||c<Math.PI)&&p.push(b,N,C)}this.setIndex(p),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mc=class n extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new Q,f=new Q,u=new Q;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let _=x/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let _=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,g=(s+1)*(p-1)+x,T=(s+1)*p+x;o.push(_,m,T),o.push(m,g,T)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pi=class extends js{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dd,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ah=class extends js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ch=class extends js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function G2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends Dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vf,endingEnd:Vf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hf:r=t,a=2*e-i;break;case Wf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Hf:o=t,c=2*i-e;break;case Wf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),_=x*x,m=_*x,g=-u*m+2*u*_-u*x,T=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,v=(-1-p)*m+(1.5+p)*_+.5*x,b=p*m-p*_;for(let N=0;N!==a;++N)r[N]=g*o[h+N]+T*o[l+N]+v*o[c+N]+b*o[f+N];return r}},hh=class extends Dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},uh=class extends Dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gl(e,this.TimeBufferType),this.values=Gl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gl(t.times,Array),values:Gl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case ql:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&G2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,u=f-i,p=f+i;for(let x=0;x!==i;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=ql;var tr=class extends wi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=qa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};fh.prototype.ValueTypeName="color";var dh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};dh.prototype.ValueTypeName="number";var ph=class extends Dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Es.slerpFlat(r,0,o,l-a,o,l,c);return r}},gc=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};gc.prototype.ValueTypeName="quaternion";gc.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends wi{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=qa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};mh.prototype.ValueTypeName="vector";var $f={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},gh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},s1=new gh,Go=class{constructor(t){this.manager=t!==void 0?t:s1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var xh=class extends Go{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=$f.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Do("img");function c(){h(),$f.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ji=class extends Go{constructor(t){super(t)}load(t,e,i,s){let r=new Yn,o=new xh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ur=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xc=class extends Ur{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},kf=new Ze,o0=new Q,a0=new Q,_h=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;o0.setFromMatrixPosition(t.matrixWorld),e.position.copy(o0),a0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(a0),e.updateMatrixWorld(),kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var c0=new Ze,ka=new Q,Gf=new Q,Kf=class extends _h{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ka.setFromMatrixPosition(t.matrixWorld),i.position.copy(ka),Gf.copy(i.position),Gf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Gf),i.updateMatrixWorld(),s.makeTranslation(-ka.x,-ka.y,-ka.z),c0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(c0)}},_c=class extends Ur{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends Qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jf=class extends _h{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},vc=class extends Ur{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var yh=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Md="\\[\\]\\.:\\/",V2=new RegExp("["+Md+"]","g"),bd="[^"+Md+"]",H2="[^"+Md.replace("\\.","")+"]",W2=/((?:WC+[\/:])*)/.source.replace("WC",bd),X2=/(WCOD+)?/.source.replace("WCOD",H2),q2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),Y2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),Z2=new RegExp("^"+W2+X2+q2+Y2+"$"),J2=["material","materials","bones","map"],Qf=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V2,"")}static parseTrackName(t){let e=Z2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Qf;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X3=new Float32Array(1);function Sd(n,t,e,i){let s=$2(i);switch(e){case ld:return n*t;case Uh:return n*t/s.components*s.byteLength;case Nh:return n*t/s.components*s.byteLength;case ud:return n*t*2/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case hd:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case Oh:return n*t*4/s.components*s.byteLength;case Sc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kh:case Vh:return Math.max(n,16)*Math.max(t,8)/4;case Bh:case Gh:return Math.max(n,8)*Math.max(t,8)/2;case Hh:case Wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ac:case ou:case au:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fd:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lu:case hu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $2(n){switch(n){case $i:case od:return{byteLength:1,components:1};case Ho:case ad:case Wo:return{byteLength:2,components:1};case Lh:case Dh:return{byteLength:2,components:4};case sr:case zh:case Ki:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function C1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K2(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){let x=f[u],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let _=f[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var j2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q2=`#ifdef USE_ALPHAHASH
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
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s_=`#ifdef USE_AOMAP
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
#endif`,r_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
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
#endif`,a_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M_=`#define PI 3.141592653589793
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
} // validated`,b_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S_=`vec3 transformedNormal = objectNormal;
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
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B_=`#ifdef USE_GRADIENTMAP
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
}`,k_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H_=`uniform bool receiveShadow;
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
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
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
#endif`,$_=`struct PhysicalMaterial {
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
}`,K_=`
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ay=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,by=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,bv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,wv=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:j2,alphahash_pars_fragment:Q2,alphamap_fragment:t_,alphamap_pars_fragment:e_,alphatest_fragment:n_,alphatest_pars_fragment:i_,aomap_fragment:s_,aomap_pars_fragment:r_,batching_pars_vertex:o_,batching_vertex:a_,begin_vertex:c_,beginnormal_vertex:l_,bsdfs:h_,iridescence_fragment:u_,bumpmap_pars_fragment:f_,clipping_planes_fragment:d_,clipping_planes_pars_fragment:p_,clipping_planes_pars_vertex:m_,clipping_planes_vertex:g_,color_fragment:x_,color_pars_fragment:__,color_pars_vertex:y_,color_vertex:v_,common:M_,cube_uv_reflection_fragment:b_,defaultnormal_vertex:S_,displacementmap_pars_vertex:w_,displacementmap_vertex:E_,emissivemap_fragment:T_,emissivemap_pars_fragment:A_,colorspace_fragment:C_,colorspace_pars_fragment:R_,envmap_fragment:P_,envmap_common_pars_fragment:I_,envmap_pars_fragment:z_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:W_,envmap_vertex:D_,fog_vertex:U_,fog_pars_vertex:N_,fog_fragment:F_,fog_pars_fragment:O_,gradientmap_pars_fragment:B_,lightmap_pars_fragment:k_,lights_lambert_fragment:G_,lights_lambert_pars_fragment:V_,lights_pars_begin:H_,lights_toon_fragment:X_,lights_toon_pars_fragment:q_,lights_phong_fragment:Y_,lights_phong_pars_fragment:Z_,lights_physical_fragment:J_,lights_physical_pars_fragment:$_,lights_fragment_begin:K_,lights_fragment_maps:j_,lights_fragment_end:Q_,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:oy,map_particle_pars_fragment:ay,metalnessmap_fragment:cy,metalnessmap_pars_fragment:ly,morphinstance_vertex:hy,morphcolor_vertex:uy,morphnormal_vertex:fy,morphtarget_pars_vertex:dy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:_y,normal_vertex:yy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:by,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:wy,opaque_fragment:Ey,packing:Ty,premultiplied_alpha_fragment:Ay,project_vertex:Cy,dithering_fragment:Ry,dithering_pars_fragment:Py,roughnessmap_fragment:Iy,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Dy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Ny,skinbase_vertex:Fy,skinning_pars_vertex:Oy,skinning_vertex:By,skinnormal_vertex:ky,specularmap_fragment:Gy,specularmap_pars_fragment:Vy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:$y,background_vert:Ky,background_frag:jy,backgroundCube_vert:Qy,backgroundCube_frag:tv,cube_vert:ev,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:rv,distanceRGBA_frag:ov,equirect_vert:av,equirect_frag:cv,linedashed_vert:lv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:fv,meshlambert_vert:dv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:xv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:vv,meshphysical_vert:Mv,meshphysical_frag:bv,meshtoon_vert:Sv,meshtoon_frag:wv,points_vert:Ev,points_frag:Tv,shadow_vert:Av,shadow_frag:Cv,sprite_vert:Rv,sprite_frag:Pv},Yt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},cs={basic:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Jn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Jn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Jn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Jn([Yt.points,Yt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Jn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Jn([Yt.common,Yt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Jn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Jn([Yt.sprite,Yt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:Jn([Yt.common,Yt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:Jn([Yt.lights,Yt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};cs.physical={uniforms:Jn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var uu={r:0,b:0,g:0},kr=new qi,Iv=new Ze;function zv(n,t,e,i,s,r,o){let a=new Rt(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function x(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function _(v){let b=!1,N=x(v);N===null?g(a,c):N&&N.isColor&&(g(N,1),b=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,b){let N=x(b);N&&(N.isCubeTexture||N.mapping===Mc)?(h===void 0&&(h=new Ce(new Qs(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Br(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),kr.copy(b.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(kr)),h.material.toneMapped=Fe.getTransfer(N.colorSpace)!==We,(f!==N||u!==N.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=N,u=N.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(l===void 0&&(l=new Ce(new Dn(2,2),new Yi({name:"BackgroundMaterial",uniforms:Br(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=N,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(N.colorSpace)!==We,N.matrixAutoUpdate===!0&&N.updateMatrix(),l.material.uniforms.uvTransform.value.copy(N.matrix),(f!==N||u!==N.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=N,u=N.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(uu,yd(n)),i.buffers.color.setClear(uu.r,uu.g,uu.b,b,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:_,addToRenderList:m,dispose:T}}function Lv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(E,D,H,B,q){let V=!1,X=f(B,H,D);r!==X&&(r=X,l(r.object)),V=p(E,B,H,q),V&&x(E,B,H,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(E,D,H,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,D,H){let B=H.wireframe===!0,q=i[E.id];q===void 0&&(q={},i[E.id]=q);let V=q[D.id];V===void 0&&(V={},q[D.id]=V);let X=V[B];return X===void 0&&(X=u(c()),V[B]=X),X}function u(E){let D=[],H=[],B=[];for(let q=0;q<e;q++)D[q]=0,H[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:B,object:E,attributes:{},index:null}}function p(E,D,H,B){let q=r.attributes,V=D.attributes,X=0,et=H.getAttributes();for(let J in et)if(et[J].location>=0){let ht=q[J],bt=V[J];if(bt===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function x(E,D,H,B){let q={},V=D.attributes,X=0,et=H.getAttributes();for(let J in et)if(et[J].location>=0){let ht=V[J];ht===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),q[J]=bt,X++}r.attributes=q,r.attributesNum=X,r.index=B}function _(){let E=r.newAttributes;for(let D=0,H=E.length;D<H;D++)E[D]=0}function m(E){g(E,0)}function g(E,D){let H=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;H[E]=1,B[E]===0&&(n.enableVertexAttribArray(E),B[E]=1),q[E]!==D&&(n.vertexAttribDivisor(E,D),q[E]=D)}function T(){let E=r.newAttributes,D=r.enabledAttributes;for(let H=0,B=D.length;H<B;H++)D[H]!==E[H]&&(n.disableVertexAttribArray(H),D[H]=0)}function v(E,D,H,B,q,V,X){X===!0?n.vertexAttribIPointer(E,D,H,q,V):n.vertexAttribPointer(E,D,H,B,q,V)}function b(E,D,H,B){_();let q=B.attributes,V=H.getAttributes(),X=D.defaultAttributeValues;for(let et in V){let J=V[et];if(J.location>=0){let ct=q[et];if(ct===void 0&&(et==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),et==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor)),ct!==void 0){let ht=ct.normalized,bt=ct.itemSize,Et=t.get(ct);if(Et===void 0)continue;let Nt=Et.buffer,ft=Et.type,xt=Et.bytesPerElement,Bt=ft===n.INT||ft===n.UNSIGNED_INT||ct.gpuType===zh;if(ct.isInterleavedBufferAttribute){let lt=ct.data,Ht=lt.stride,Zt=ct.offset;if(lt.isInstancedInterleavedBuffer){for(let $t=0;$t<J.locationSize;$t++)g(J.location+$t,lt.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let $t=0;$t<J.locationSize;$t++)m(J.location+$t);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let $t=0;$t<J.locationSize;$t++)v(J.location+$t,bt/J.locationSize,ft,ht,Ht*xt,(Zt+bt/J.locationSize*$t)*xt,Bt)}else{if(ct.isInstancedBufferAttribute){for(let lt=0;lt<J.locationSize;lt++)g(J.location+lt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let lt=0;lt<J.locationSize;lt++)m(J.location+lt);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let lt=0;lt<J.locationSize;lt++)v(J.location+lt,bt/J.locationSize,ft,ht,bt*xt,bt/J.locationSize*lt*xt,Bt)}}else if(X!==void 0){let ht=X[et];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(J.location,ht);break;case 3:n.vertexAttrib3fv(J.location,ht);break;case 4:n.vertexAttrib4fv(J.location,ht);break;default:n.vertexAttrib1fv(J.location,ht)}}}}T()}function N(){P();for(let E in i){let D=i[E];for(let H in D){let B=D[H];for(let q in B)h(B[q].object),delete B[q];delete D[H]}delete i[E]}}function C(E){if(i[E.id]===void 0)return;let D=i[E.id];for(let H in D){let B=D[H];for(let q in B)h(B[q].object),delete B[q];delete D[H]}delete i[E.id]}function R(E){for(let D in i){let H=i[D];if(H[E.id]===void 0)continue;let B=H[E.id];for(let q in B)h(B[q].object),delete B[q];delete H[E.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Dv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];e.update(p,i,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],h[x],u[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let x=0;for(let _=0;_<f;_++)x+=h[_]*u[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Uv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Di&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Wo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==$i&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ki&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:N,maxSamples:C}}function Nv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new es,a=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let T=r?0:i,v=T*4,b=g.clippingState||null;c.value=b,b=h(x,u,v,p);for(let N=0;N!==v;++N)b[N]=e[N];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,x){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let g=p+_*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,b=p;v!==_;++v,b+=4)o.copy(f[v]).applyMatrix4(T,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Fv(n){let t=new WeakMap;function e(o,a){return a===ir?o.mapping=Nr:a===Ph&&(o.mapping=Fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ir||a===Ph)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zo=4,r1=[.125,.215,.35,.446,.526,.582],Hr=20,wd=new yc,o1=new Rt,Ed=null,Td=0,Ad=0,Cd=!1,Vr=(1+Math.sqrt(5))/2,Yo=1/Vr,a1=[new Q(-Vr,Yo,0),new Q(Vr,Yo,0),new Q(-Yo,0,Vr),new Q(Yo,0,Vr),new Q(0,Vr,-Yo),new Q(0,Vr,Yo),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Ov=new Q,pu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ov}=r;Ed=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ed,Td,Ad),this._renderer.xr.enabled=Cd,t.scissorTest=!1,fu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ed=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Wo,format:Di,colorSpace:Rr,depthBuffer:!1},s=c1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c1(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bv(r)),this._blurMaterial=kv(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,wd)}_sceneToCubeUV(t,e,i,s,r){let c=new Ln(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(o1),f.toneMapping=As,f.autoClear=!1;let x=new Zn({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),_=new Ce(new Qs,x),m=!1,g=t.background;g?g.isColor&&(x.color.copy(g),t.background=null,m=!0):(x.color.copy(o1),m=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):v===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let b=this._cubeSize;fu(s,v*b,T>2?b:0,b,b),f.setRenderTarget(s),m&&f.render(_,c),f.render(t,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Nr||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=h1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=l1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;fu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,wd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=a1[(s-r-1)%a1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ce(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hr-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):Hr;m>Hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hr}`);let g=[],T=0;for(let R=0;R<Hr;++R){let P=R/_,S=Math.exp(-P*P/2);g.push(S),R===0?T+=S:R<m&&(T+=2*S)}for(let R=0;R<g.length;R++)g[R]=g[R]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-i;let b=this._sizeLods[s],N=3*b*(s>v-Zo?s-v+Zo:0),C=4*(this._cubeSize-b);fu(e,N,C,3*b,2*b),c.setRenderTarget(e),c.render(f,wd)}};function Bv(n){let t=[],e=[],i=[],s=n,r=n-Zo+1+r1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zo?c=r1[o-n+Zo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,x=6,_=3,m=2,g=1,T=new Float32Array(_*x*p),v=new Float32Array(m*x*p),b=new Float32Array(g*x*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,P=C>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];T.set(S,_*x*C),v.set(u,m*x*C);let E=[C,C,C,C,C,C];b.set(E,g*x*C)}let N=new Ge;N.setAttribute("position",new ui(T,_)),N.setAttribute("uv",new ui(v,m)),N.setAttribute("faceIndex",new ui(b,g)),t.push(N),s>Zo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function c1(n,t,e){let i=new is(n,t,e);return i.texture.mapping=Mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fu(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function kv(n,t,e){let i=new Float32Array(Hr),s=new Q(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Od(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function l1(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Od(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function h1(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Od(){return`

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
	`}function Gv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ir||c===Ph,h=c===Nr||c===Fr;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new pu(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new pu(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,x=f.attributes.position,_=0;if(p!==null){let T=p.array;_=p.version;for(let v=0,b=T.length;v<b;v+=3){let N=T[v+0],C=T[v+1],R=T[v+2];u.push(N,C,C,R,R,N)}}else if(x!==void 0){let T=x.array;_=x.version;for(let v=0,b=T.length/3-1;v<b;v+=3){let N=v+0,C=v+1,R=v+2;u.push(N,C,C,R,R,N)}}else return;let m=new(_d(u)?ja:Ka)(u,1);m.version=_;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Wv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function l(u,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,u*o,x),e.update(p,i,x))}function h(u,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,x);let m=0;for(let g=0;g<x;g++)m+=p[g];e.update(m,i,1)}function f(u,p,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/o,p[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,_,0,x);let g=0;for(let T=0;T<x;T++)g+=p[T]*_[T];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Xv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qv(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,N=1;b>t.maxTextureSize&&(N=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let C=new Float32Array(b*N*4*f),R=new Ja(C,b,N,f);R.type=Ki,R.needsUpdate=!0;let P=v*4;for(let E=0;E<f;E++){let D=m[E],H=g[E],B=T[E],q=b*N*4*E;for(let V=0;V<D.count;V++){let X=V*P;p===!0&&(s.fromBufferAttribute(D,V),C[q+X+0]=s.x,C[q+X+1]=s.y,C[q+X+2]=s.z,C[q+X+3]=0),x===!0&&(s.fromBufferAttribute(H,V),C[q+X+4]=s.x,C[q+X+5]=s.y,C[q+X+6]=s.z,C[q+X+7]=0),_===!0&&(s.fromBufferAttribute(B,V),C[q+X+8]=s.x,C[q+X+9]=s.y,C[q+X+10]=s.z,C[q+X+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new jt(b,N)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Yv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var R1=new Yn,u1=new sc(1,1),P1=new Ja,I1=new Jl,z1=new tc,f1=[],d1=[],p1=new Float32Array(16),m1=new Float32Array(9),g1=new Float32Array(4);function $o(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=f1[s];if(r===void 0&&(r=new Float32Array(s),f1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gu(n,t){let e=d1[t];e===void 0&&(e=new Int32Array(t),d1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2fv(this.addr,t),wn(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;n.uniform3fv(this.addr,t),wn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4fv(this.addr,t),wn(e,t)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,i))return;g1.set(i),n.uniformMatrix2fv(this.addr,!1,g1),wn(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,i))return;m1.set(i),n.uniformMatrix3fv(this.addr,!1,m1),wn(e,i)}}function tM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,i))return;p1.set(i),n.uniformMatrix4fv(this.addr,!1,p1),wn(e,i)}}function eM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function nM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2iv(this.addr,t),wn(e,t)}}function iM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3iv(this.addr,t),wn(e,t)}}function sM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4iv(this.addr,t),wn(e,t)}}function rM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2uiv(this.addr,t),wn(e,t)}}function aM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3uiv(this.addr,t),wn(e,t)}}function cM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4uiv(this.addr,t),wn(e,t)}}function lM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(u1.compareFunction=pd,r=u1):r=R1,e.setTexture2D(t||r,s)}function hM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||I1,s)}function uM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||z1,s)}function fM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||P1,s)}function dM(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return tM;case 5124:case 35670:return eM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return oM;case 36295:return aM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return fM}}function pM(n,t){n.uniform1fv(this.addr,t)}function mM(n,t){let e=$o(t,this.size,2);n.uniform2fv(this.addr,e)}function gM(n,t){let e=$o(t,this.size,3);n.uniform3fv(this.addr,e)}function xM(n,t){let e=$o(t,this.size,4);n.uniform4fv(this.addr,e)}function _M(n,t){let e=$o(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yM(n,t){let e=$o(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vM(n,t){let e=$o(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function MM(n,t){n.uniform1iv(this.addr,t)}function bM(n,t){n.uniform2iv(this.addr,t)}function SM(n,t){n.uniform3iv(this.addr,t)}function wM(n,t){n.uniform4iv(this.addr,t)}function EM(n,t){n.uniform1uiv(this.addr,t)}function TM(n,t){n.uniform2uiv(this.addr,t)}function AM(n,t){n.uniform3uiv(this.addr,t)}function CM(n,t){n.uniform4uiv(this.addr,t)}function RM(n,t,e){let i=this.cache,s=t.length,r=gu(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||R1,r[o])}function PM(n,t,e){let i=this.cache,s=t.length,r=gu(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||I1,r[o])}function IM(n,t,e){let i=this.cache,s=t.length,r=gu(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||z1,r[o])}function zM(n,t,e){let i=this.cache,s=t.length,r=gu(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||P1,r[o])}function LM(n){switch(n){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return xM;case 35674:return _M;case 35675:return yM;case 35676:return vM;case 5124:case 35670:return MM;case 35667:case 35671:return bM;case 35668:case 35672:return SM;case 35669:case 35673:return wM;case 5125:return EM;case 36294:return TM;case 36295:return AM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return zM}}var Pd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dM(e.type)}},Id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=LM(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function x1(n,t){n.seq.push(t),n.map[t.id]=t}function DM(n,t,e){let i=n.name,s=i.length;for(Rd.lastIndex=0;;){let r=Rd.exec(i),o=Rd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){x1(e,l===void 0?new Pd(a,n,t):new Id(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new zd(a),x1(e,f)),e=f}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);DM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function _1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var UM=37297,NM=0;function FM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var y1=new Ee;function OM(n){Fe._getMatrix(y1,Fe.workingColorSpace,n);let t=`mat3( ${y1.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case Ya:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function v1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+FM(n.getShaderSource(t),o)}else return s}function BM(n,t){let e=OM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kM(n,t){let e;switch(t){case I0:e="Linear";break;case z0:e="Reinhard";break;case L0:e="Cineon";break;case Rh:e="ACESFilmic";break;case U0:e="AgX";break;case N0:e="Neutral";break;case D0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var du=new Q;function GM(){Fe.getLuminanceCoefficients(du);let n=du.x.toFixed(4),t=du.y.toFixed(4),e=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function HM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function WM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cc(n){return n!==""}function M1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function b1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(n){return n.replace(XM,YM)}var qM=new Map;function YM(n,t){let e=Re[t];if(e===void 0){let i=qM.get(t);if(i!==void 0)e=Re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ld(e)}var ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(n){return n.replace(ZM,JM)}function JM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function w1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $M(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function KM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case Mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fr:t="ENVMAP_MODE_REFRACTION";break}return t}function QM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case R0:t="ENVMAP_BLENDING_MIX";break;case P0:t="ENVMAP_BLENDING_ADD";break}return t}function tb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function eb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=$M(e),l=KM(e),h=jM(e),f=QM(e),u=tb(e),p=VM(e),x=HM(r),_=s.createProgram(),m,g,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cc).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cc).join(`
`),g.length>0&&(g+=`
`)):(m=[w1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),g=[w1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==As?"#define TONE_MAPPING":"",e.toneMapping!==As?Re.tonemapping_pars_fragment:"",e.toneMapping!==As?kM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,BM("linearToOutputTexel",e.outputColorSpace),GM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cc).join(`
`)),o=Ld(o),o=M1(o,e),o=b1(o,e),a=Ld(a),a=M1(a,e),a=b1(a,e),o=S1(o),a=S1(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=T+m+o,b=T+g+a,N=_1(s,s.VERTEX_SHADER,v),C=_1(s,s.FRAGMENT_SHADER,b);s.attachShader(_,N),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(N).trim(),q=s.getShaderInfoLog(C).trim(),V=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,N,C);else{let et=v1(s,N,"vertex"),J=v1(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+et+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||q==="")&&(X=!1);X&&(D.diagnostics={runnable:V,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:g}})}s.deleteShader(N),s.deleteShader(C),P=new Jo(s,_),S=WM(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,UM)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=NM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=C,this}var nb=0,Dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ud(t),e.set(t,i)),i}},Ud=class{constructor(t){this.id=nb++,this.code=t,this.usedTimes=0}};function ib(n,t,e,i,s,r,o){let a=new $a,c=new Dd,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,E,D,H,B){let q=H.fog,V=B.geometry,X=S.isMeshStandardMaterial?H.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),J=et&&et.mapping===Mc?et.image.height:null,ct=x[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bt=ht!==void 0?ht.length:0,Et=0;V.morphAttributes.position!==void 0&&(Et=1),V.morphAttributes.normal!==void 0&&(Et=2),V.morphAttributes.color!==void 0&&(Et=3);let Nt,ft,xt,Bt;if(ct){let ze=cs[ct];Nt=ze.vertexShader,ft=ze.fragmentShader}else Nt=S.vertexShader,ft=S.fragmentShader,c.update(S),xt=c.getVertexShaderID(S),Bt=c.getFragmentShaderID(S);let lt=n.getRenderTarget(),Ht=n.state.buffers.depth.getReversed(),Zt=B.isInstancedMesh===!0,$t=B.isBatchedMesh===!0,ce=!!S.map,Se=!!S.matcap,ve=!!et,$=!!S.aoMap,Je=!!S.lightMap,_e=!!S.bumpMap,qt=!!S.normalMap,Qt=!!S.displacementMap,fe=!!S.emissiveMap,se=!!S.metalnessMap,me=!!S.roughnessMap,Ve=S.anisotropy>0,Y=S.clearcoat>0,z=S.dispersion>0,at=S.iridescence>0,gt=S.sheen>0,Ct=S.transmission>0,yt=Ve&&!!S.anisotropyMap,Jt=Y&&!!S.clearcoatMap,Ft=Y&&!!S.clearcoatNormalMap,Gt=Y&&!!S.clearcoatRoughnessMap,ae=at&&!!S.iridescenceMap,Tt=at&&!!S.iridescenceThicknessMap,Kt=gt&&!!S.sheenColorMap,ge=gt&&!!S.sheenRoughnessMap,he=!!S.specularMap,Wt=!!S.specularColorMap,de=!!S.specularIntensityMap,tt=Ct&&!!S.transmissionMap,Vt=Ct&&!!S.thicknessMap,Pt=!!S.gradientMap,te=!!S.alphaMap,zt=S.alphaTest>0,Mt=!!S.alphaHash,Dt=!!S.extensions,K=As;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(K=n.toneMapping);let Me={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:ft,defines:S.defines,customVertexShaderID:xt,customFragmentShaderID:Bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:$t,batchingColor:$t&&B._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&B.instanceColor!==null,instancingMorph:Zt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Rr,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:Se,envMap:ve,envMapMode:ve&&et.mapping,envMapCubeUVHeight:J,aoMap:$,lightMap:Je,bumpMap:_e,normalMap:qt,displacementMap:u&&Qt,emissiveMap:fe,normalMapObjectSpace:qt&&S.normalMapType===k0,normalMapTangentSpace:qt&&S.normalMapType===dd,metalnessMap:se,roughnessMap:me,anisotropy:Ve,anisotropyMap:yt,clearcoat:Y,clearcoatMap:Jt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:Gt,dispersion:z,iridescence:at,iridescenceMap:ae,iridescenceThicknessMap:Tt,sheen:gt,sheenColorMap:Kt,sheenRoughnessMap:ge,specularMap:he,specularColorMap:Wt,specularIntensityMap:de,transmission:Ct,transmissionMap:tt,thicknessMap:Vt,gradientMap:Pt,opaque:S.transparent===!1&&S.blending===Ar&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:zt,alphaHash:Mt,combine:S.combine,mapUv:ce&&_(S.map.channel),aoMapUv:$&&_(S.aoMap.channel),lightMapUv:Je&&_(S.lightMap.channel),bumpMapUv:_e&&_(S.bumpMap.channel),normalMapUv:qt&&_(S.normalMap.channel),displacementMapUv:Qt&&_(S.displacementMap.channel),emissiveMapUv:fe&&_(S.emissiveMap.channel),metalnessMapUv:se&&_(S.metalnessMap.channel),roughnessMapUv:me&&_(S.roughnessMap.channel),anisotropyMapUv:yt&&_(S.anisotropyMap.channel),clearcoatMapUv:Jt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(S.sheenRoughnessMap.channel),specularMapUv:he&&_(S.specularMap.channel),specularColorMapUv:Wt&&_(S.specularColorMap.channel),specularIntensityMapUv:de&&_(S.specularIntensityMap.channel),transmissionMapUv:tt&&_(S.transmissionMap.channel),thicknessMapUv:Vt&&_(S.thicknessMap.channel),alphaMapUv:te&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(qt||Ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(ce||te),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ht,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Et,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&Fe.getTransfer(S.map.colorSpace)===We,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(S.emissiveMap.colorSpace)===We,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xe,flipSided:S.side===ti,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function g(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)E.push(D),E.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(E,S),v(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function T(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let E=x[S.type],D;if(E){let H=cs[E];D=Q0.clone(H.uniforms)}else D=S.uniforms;return D}function N(S,E){let D;for(let H=0,B=h.length;H<B;H++){let q=h[H];if(q.cacheKey===E){D=q,++D.usedTimes;break}}return D===void 0&&(D=new eb(n,E,S,r),h.push(D)),D}function C(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:b,acquireProgram:N,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function sb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function E1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function T1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,p,x,_,m){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:p,groupOrder:x,renderOrder:f.renderOrder,z:_,group:m},n[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=p,g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=_,g.group=m),t++,g}function a(f,u,p,x,_,m){let g=o(f,u,p,x,_,m);p.transmission>0?i.push(g):p.transparent===!0?s.push(g):e.push(g)}function c(f,u,p,x,_,m){let g=o(f,u,p,x,_,m);p.transmission>0?i.unshift(g):p.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,u){e.length>1&&e.sort(f||rb),i.length>1&&i.sort(u||E1),s.length>1&&s.sort(u||E1)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ob(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new T1,n.set(i,[o])):s>=r.length?(o=new T1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ab(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new Rt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lb=0;function hb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ub(n){let t=new ab,e=cb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);let s=new Q,r=new Ze,o=new Ze;function a(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,x=0,_=0,m=0,g=0,T=0,v=0,b=0,N=0,C=0,R=0;l.sort(hb);for(let S=0,E=l.length;S<E;S++){let D=l[S],H=D.color,B=D.intensity,q=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*B,f+=H.g*B,u+=H.b*B;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],B);R++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let et=D.shadow,J=e.get(D);J.shadowIntensity=et.intensity,J.shadowBias=et.bias,J.shadowNormalBias=et.normalBias,J.shadowRadius=et.radius,J.shadowMapSize=et.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=X,p++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(H).multiplyScalar(B),X.distance=q,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[_]=X;let et=D.shadow;if(D.map&&(i.spotLightMap[N]=D.map,N++,et.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[_]=et.matrix,D.castShadow){let J=e.get(D);J.shadowIntensity=et.intensity,J.shadowBias=et.bias,J.shadowNormalBias=et.normalBias,J.shadowRadius=et.radius,J.shadowMapSize=et.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=V,b++}_++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(H).multiplyScalar(B),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=X,m++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let et=D.shadow,J=e.get(D);J.shadowIntensity=et.intensity,J.shadowBias=et.bias,J.shadowNormalBias=et.normalBias,J.shadowRadius=et.radius,J.shadowMapSize=et.mapSize,J.shadowCameraNear=et.camera.near,J.shadowCameraFar=et.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=D.shadow.matrix,v++}i.point[x]=X,x++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(B),X.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[g]=X,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==g||P.numDirectionalShadows!==T||P.numPointShadows!==v||P.numSpotShadows!==b||P.numSpotMaps!==N||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=g,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.directionalLength=p,P.pointLength=x,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=g,P.numDirectionalShadows=T,P.numPointShadows=v,P.numSpotShadows=b,P.numSpotMaps=N,P.numLightProbes=R,i.version=lb++)}function c(l,h){let f=0,u=0,p=0,x=0,_=0,m=h.matrixWorldInverse;for(let g=0,T=l.length;g<T;g++){let v=l[g];if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let b=i.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function A1(n){let t=new ub(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new A1(n),t.set(s,[a])):r>=o.length?(a=new A1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`;function mb(n,t,e){let i=new Fo,s=new jt,r=new jt,o=new Be,a=new ah({depthPacking:B0}),c=new ch,l={},h=e.maxTextureSize,f={[Ss]:ti,[ti]:Ss,[Xe]:Xe},u=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:db,fragmentShader:pb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ge;x.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ce(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let g=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=n.getRenderTarget(),E=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ts),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=g!==os&&this.type===os,q=g===os&&this.type!==os;for(let V=0,X=C.length;V<X;V++){let et=C[V],J=et.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ct=J.getFrameExtents();if(s.multiply(ct),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,J.mapSize.y=r.y)),J.map===null||B===!0||q===!0){let bt=this.type!==os?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new is(s.x,s.y,bt),J.map.texture.name=et.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let ht=J.getViewportCount();for(let bt=0;bt<ht;bt++){let Et=J.getViewport(bt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),H.viewport(o),J.updateMatrices(et,bt),i=J.getFrustum(),b(R,P,J.camera,et,this.type)}J.isPointLightShadow!==!0&&this.type===os&&T(J,P),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,D)};function T(C,R){let P=t.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new is(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,P,u,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,P,p,_,null)}function v(C,R,P,S){let E=null,D=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)E=D;else if(E=P.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let H=E.uuid,B=R.uuid,q=l[H];q===void 0&&(q={},l[H]=q);let V=q[B];V===void 0&&(V=E.clone(),q[B]=V,R.addEventListener("dispose",N)),E=V}if(E.visible=R.visible,E.wireframe=R.wireframe,S===os?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:f[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=n.properties.get(E);H.light=P}return E}function b(C,R,P,S,E){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===os)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let B=t.update(C),q=C.material;if(Array.isArray(q)){let V=B.groups;for(let X=0,et=V.length;X<et;X++){let J=V[X],ct=q[J.materialIndex];if(ct&&ct.visible){let ht=v(C,ct,S,E);C.onBeforeShadow(n,C,R,P,B,ht,J),n.renderBufferDirect(P,null,B,ht,C,J),C.onAfterShadow(n,C,R,P,B,ht,J)}}}else if(q.visible){let V=v(C,q,S,E);C.onBeforeShadow(n,C,R,P,B,V,null),n.renderBufferDirect(P,null,B,V,C,null),C.onAfterShadow(n,C,R,P,B,V,null)}}let H=C.children;for(let B=0,q=H.length;B<q;B++)b(H[B],R,P,S,E)}function N(C){C.target.removeEventListener("dispose",N);for(let P in l){let S=l[P],E=C.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var gb={[bh]:Sh,[wh]:Ah,[Eh]:Ch,[Cr]:Th,[Sh]:bh,[Ah]:wh,[Ch]:Eh,[Th]:Cr};function xb(n,t){function e(){let tt=!1,Vt=new Be,Pt=null,te=new Be(0,0,0,0);return{setMask:function(zt){Pt!==zt&&!tt&&(n.colorMask(zt,zt,zt,zt),Pt=zt)},setLocked:function(zt){tt=zt},setClear:function(zt,Mt,Dt,K,Me){Me===!0&&(zt*=K,Mt*=K,Dt*=K),Vt.set(zt,Mt,Dt,K),te.equals(Vt)===!1&&(n.clearColor(zt,Mt,Dt,K),te.copy(Vt))},reset:function(){tt=!1,Pt=null,te.set(-1,0,0,0)}}}function i(){let tt=!1,Vt=!1,Pt=null,te=null,zt=null;return{setReversed:function(Mt){if(Vt!==Mt){let Dt=t.get("EXT_clip_control");Mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Vt=Mt;let K=zt;zt=null,this.setClear(K)}},getReversed:function(){return Vt},setTest:function(Mt){Mt?lt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(Mt){Pt!==Mt&&!tt&&(n.depthMask(Mt),Pt=Mt)},setFunc:function(Mt){if(Vt&&(Mt=gb[Mt]),te!==Mt){switch(Mt){case bh:n.depthFunc(n.NEVER);break;case Sh:n.depthFunc(n.ALWAYS);break;case wh:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Eh:n.depthFunc(n.EQUAL);break;case Th:n.depthFunc(n.GEQUAL);break;case Ah:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=Mt}},setLocked:function(Mt){tt=Mt},setClear:function(Mt){zt!==Mt&&(Vt&&(Mt=1-Mt),n.clearDepth(Mt),zt=Mt)},reset:function(){tt=!1,Pt=null,te=null,zt=null,Vt=!1}}}function s(){let tt=!1,Vt=null,Pt=null,te=null,zt=null,Mt=null,Dt=null,K=null,Me=null;return{setTest:function(ze){tt||(ze?lt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(ze){Vt!==ze&&!tt&&(n.stencilMask(ze),Vt=ze)},setFunc:function(ze,be,mi){(Pt!==ze||te!==be||zt!==mi)&&(n.stencilFunc(ze,be,mi),Pt=ze,te=be,zt=mi)},setOp:function(ze,be,mi){(Mt!==ze||Dt!==be||K!==mi)&&(n.stencilOp(ze,be,mi),Mt=ze,Dt=be,K=mi)},setLocked:function(ze){tt=ze},setClear:function(ze){Me!==ze&&(n.clearStencil(ze),Me=ze)},reset:function(){tt=!1,Vt=null,Pt=null,te=null,zt=null,Mt=null,Dt=null,K=null,Me=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],x=null,_=!1,m=null,g=null,T=null,v=null,b=null,N=null,C=null,R=new Rt(0,0,0),P=0,S=!1,E=null,D=null,H=null,B=null,q=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,et=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=et>=1):J.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=et>=2);let ct=null,ht={},bt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),Nt=new Be().fromArray(bt),ft=new Be().fromArray(Et);function xt(tt,Vt,Pt,te){let zt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(tt,Mt),n.texParameteri(tt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(tt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<Pt;Dt++)tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?n.texImage3D(Vt,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(Vt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Mt}let Bt={};Bt[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(Cr),_e(!1),qt(td),lt(n.CULL_FACE),$(Ts);function lt(tt){h[tt]!==!0&&(n.enable(tt),h[tt]=!0)}function Ht(tt){h[tt]!==!1&&(n.disable(tt),h[tt]=!1)}function Zt(tt,Vt){return f[tt]!==Vt?(n.bindFramebuffer(tt,Vt),f[tt]=Vt,tt===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Vt),tt===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Vt),!0):!1}function $t(tt,Vt){let Pt=p,te=!1;if(tt){Pt=u.get(Vt),Pt===void 0&&(Pt=[],u.set(Vt,Pt));let zt=tt.textures;if(Pt.length!==zt.length||Pt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Dt=zt.length;Mt<Dt;Mt++)Pt[Mt]=n.COLOR_ATTACHMENT0+Mt;Pt.length=zt.length,te=!0}}else Pt[0]!==n.BACK&&(Pt[0]=n.BACK,te=!0);te&&n.drawBuffers(Pt)}function ce(tt){return x!==tt?(n.useProgram(tt),x=tt,!0):!1}let Se={[$s]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[d0]:n.FUNC_REVERSE_SUBTRACT};Se[p0]=n.MIN,Se[m0]=n.MAX;let ve={[g0]:n.ZERO,[x0]:n.ONE,[_0]:n.SRC_COLOR,[Hl]:n.SRC_ALPHA,[w0]:n.SRC_ALPHA_SATURATE,[b0]:n.DST_COLOR,[v0]:n.DST_ALPHA,[y0]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[M0]:n.ONE_MINUS_DST_ALPHA,[E0]:n.CONSTANT_COLOR,[T0]:n.ONE_MINUS_CONSTANT_COLOR,[A0]:n.CONSTANT_ALPHA,[C0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(tt,Vt,Pt,te,zt,Mt,Dt,K,Me,ze){if(tt===Ts){_===!0&&(Ht(n.BLEND),_=!1);return}if(_===!1&&(lt(n.BLEND),_=!0),tt!==u0){if(tt!==m||ze!==S){if((g!==$s||b!==$s)&&(n.blendEquation(n.FUNC_ADD),g=$s,b=$s),ze)switch(tt){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFunc(n.ONE,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}T=null,v=null,N=null,C=null,R.set(0,0,0),P=0,m=tt,S=ze}return}zt=zt||Vt,Mt=Mt||Pt,Dt=Dt||te,(Vt!==g||zt!==b)&&(n.blendEquationSeparate(Se[Vt],Se[zt]),g=Vt,b=zt),(Pt!==T||te!==v||Mt!==N||Dt!==C)&&(n.blendFuncSeparate(ve[Pt],ve[te],ve[Mt],ve[Dt]),T=Pt,v=te,N=Mt,C=Dt),(K.equals(R)===!1||Me!==P)&&(n.blendColor(K.r,K.g,K.b,Me),R.copy(K),P=Me),m=tt,S=!1}function Je(tt,Vt){tt.side===Xe?Ht(n.CULL_FACE):lt(n.CULL_FACE);let Pt=tt.side===ti;Vt&&(Pt=!Pt),_e(Pt),tt.blending===Ar&&tt.transparent===!1?$(Ts):$(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let te=tt.stencilWrite;a.setTest(te),te&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),fe(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(tt){E!==tt&&(tt?n.frontFace(n.CW):n.frontFace(n.CCW),E=tt)}function qt(tt){tt!==l0?(lt(n.CULL_FACE),tt!==D&&(tt===td?n.cullFace(n.BACK):tt===h0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),D=tt}function Qt(tt){tt!==H&&(X&&n.lineWidth(tt),H=tt)}function fe(tt,Vt,Pt){tt?(lt(n.POLYGON_OFFSET_FILL),(B!==Vt||q!==Pt)&&(n.polygonOffset(Vt,Pt),B=Vt,q=Pt)):Ht(n.POLYGON_OFFSET_FILL)}function se(tt){tt?lt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function me(tt){tt===void 0&&(tt=n.TEXTURE0+V-1),ct!==tt&&(n.activeTexture(tt),ct=tt)}function Ve(tt,Vt,Pt){Pt===void 0&&(ct===null?Pt=n.TEXTURE0+V-1:Pt=ct);let te=ht[Pt];te===void 0&&(te={type:void 0,texture:void 0},ht[Pt]=te),(te.type!==tt||te.texture!==Vt)&&(ct!==Pt&&(n.activeTexture(Pt),ct=Pt),n.bindTexture(tt,Vt||Bt[tt]),te.type=tt,te.texture=Vt)}function Y(){let tt=ht[ct];tt!==void 0&&tt.type!==void 0&&(n.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function z(){try{n.compressedTexImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function gt(){try{n.texSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ct(){try{n.texSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ft(){try{n.texStorage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Gt(){try{n.texStorage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ae(){try{n.texImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Tt(){try{n.texImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Kt(tt){Nt.equals(tt)===!1&&(n.scissor(tt.x,tt.y,tt.z,tt.w),Nt.copy(tt))}function ge(tt){ft.equals(tt)===!1&&(n.viewport(tt.x,tt.y,tt.z,tt.w),ft.copy(tt))}function he(tt,Vt){let Pt=l.get(Vt);Pt===void 0&&(Pt=new WeakMap,l.set(Vt,Pt));let te=Pt.get(tt);te===void 0&&(te=n.getUniformBlockIndex(Vt,tt.name),Pt.set(tt,te))}function Wt(tt,Vt){let te=l.get(Vt).get(tt);c.get(Vt)!==te&&(n.uniformBlockBinding(Vt,te,tt.__bindingPointIndex),c.set(Vt,te))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,ht={},f={},u=new WeakMap,p=[],x=null,_=!1,m=null,g=null,T=null,v=null,b=null,N=null,C=null,R=new Rt(0,0,0),P=0,S=!1,E=null,D=null,H=null,B=null,q=null,Nt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ht,bindFramebuffer:Zt,drawBuffers:$t,useProgram:ce,setBlending:$,setMaterial:Je,setFlipSided:_e,setCullFace:qt,setLineWidth:Qt,setPolygonOffset:fe,setScissorTest:se,activeTexture:me,bindTexture:Ve,unbindTexture:Y,compressedTexImage2D:z,compressedTexImage3D:at,texImage2D:ae,texImage3D:Tt,updateUBOMapping:he,uniformBlockBinding:Wt,texStorage2D:Ft,texStorage3D:Gt,texSubImage2D:gt,texSubImage3D:Ct,compressedTexSubImage2D:yt,compressedTexSubImage3D:Jt,scissor:Kt,viewport:ge,reset:de}}function _b(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(Y,z){return p?new OffscreenCanvas(Y,z):Do("canvas")}function _(Y,z,at){let gt=1,Ct=Ve(Y);if((Ct.width>at||Ct.height>at)&&(gt=at/Math.max(Ct.width,Ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let yt=Math.floor(gt*Ct.width),Jt=Math.floor(gt*Ct.height);f===void 0&&(f=x(yt,Jt));let Ft=z?x(yt,Jt):f;return Ft.width=yt,Ft.height=Jt,Ft.getContext("2d").drawImage(Y,0,0,yt,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+yt+"x"+Jt+")."),Ft}else return"data"in Y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),Y;return Y}function m(Y){return Y.generateMipmaps}function g(Y){n.generateMipmap(Y)}function T(Y){return Y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?n.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(Y,z,at,gt,Ct=!1){if(Y!==null){if(n[Y]!==void 0)return n[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let yt=z;if(z===n.RED&&(at===n.FLOAT&&(yt=n.R32F),at===n.HALF_FLOAT&&(yt=n.R16F),at===n.UNSIGNED_BYTE&&(yt=n.R8)),z===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.R8UI),at===n.UNSIGNED_SHORT&&(yt=n.R16UI),at===n.UNSIGNED_INT&&(yt=n.R32UI),at===n.BYTE&&(yt=n.R8I),at===n.SHORT&&(yt=n.R16I),at===n.INT&&(yt=n.R32I)),z===n.RG&&(at===n.FLOAT&&(yt=n.RG32F),at===n.HALF_FLOAT&&(yt=n.RG16F),at===n.UNSIGNED_BYTE&&(yt=n.RG8)),z===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RG8UI),at===n.UNSIGNED_SHORT&&(yt=n.RG16UI),at===n.UNSIGNED_INT&&(yt=n.RG32UI),at===n.BYTE&&(yt=n.RG8I),at===n.SHORT&&(yt=n.RG16I),at===n.INT&&(yt=n.RG32I)),z===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(yt=n.RGB16UI),at===n.UNSIGNED_INT&&(yt=n.RGB32UI),at===n.BYTE&&(yt=n.RGB8I),at===n.SHORT&&(yt=n.RGB16I),at===n.INT&&(yt=n.RGB32I)),z===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(yt=n.RGBA16UI),at===n.UNSIGNED_INT&&(yt=n.RGBA32UI),at===n.BYTE&&(yt=n.RGBA8I),at===n.SHORT&&(yt=n.RGBA16I),at===n.INT&&(yt=n.RGBA32I)),z===n.RGB&&at===n.UNSIGNED_INT_5_9_9_9_REV&&(yt=n.RGB9_E5),z===n.RGBA){let Jt=Ct?Ya:Fe.getTransfer(gt);at===n.FLOAT&&(yt=n.RGBA32F),at===n.HALF_FLOAT&&(yt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(yt=Jt===We?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function b(Y,z){let at;return Y?z===null||z===sr||z===Xo?at=n.DEPTH24_STENCIL8:z===Ki?at=n.DEPTH32F_STENCIL8:z===Ho&&(at=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===sr||z===Xo?at=n.DEPTH_COMPONENT24:z===Ki?at=n.DEPTH_COMPONENT32F:z===Ho&&(at=n.DEPTH_COMPONENT16),at}function N(Y,z){return m(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==fi&&Y.minFilter!==di?Math.log2(Math.max(z.width,z.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?z.mipmaps.length:1}function C(Y){let z=Y.target;z.removeEventListener("dispose",C),P(z),z.isVideoTexture&&h.delete(z)}function R(Y){let z=Y.target;z.removeEventListener("dispose",R),E(z)}function P(Y){let z=i.get(Y);if(z.__webglInit===void 0)return;let at=Y.source,gt=u.get(at);if(gt){let Ct=gt[z.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&S(Y),Object.keys(gt).length===0&&u.delete(at)}i.remove(Y)}function S(Y){let z=i.get(Y);n.deleteTexture(z.__webglTexture);let at=Y.source,gt=u.get(at);delete gt[z.__cacheKey],o.memory.textures--}function E(Y){let z=i.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),i.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(z.__webglFramebuffer[gt]))for(let Ct=0;Ct<z.__webglFramebuffer[gt].length;Ct++)n.deleteFramebuffer(z.__webglFramebuffer[gt][Ct]);else n.deleteFramebuffer(z.__webglFramebuffer[gt]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[gt])}else{if(Array.isArray(z.__webglFramebuffer))for(let gt=0;gt<z.__webglFramebuffer.length;gt++)n.deleteFramebuffer(z.__webglFramebuffer[gt]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let gt=0;gt<z.__webglColorRenderbuffer.length;gt++)z.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[gt]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let at=Y.textures;for(let gt=0,Ct=at.length;gt<Ct;gt++){let yt=i.get(at[gt]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(at[gt])}i.remove(Y)}let D=0;function H(){D=0}function B(){let Y=D;return Y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures),D+=1,Y}function q(Y){let z=[];return z.push(Y.wrapS),z.push(Y.wrapT),z.push(Y.wrapR||0),z.push(Y.magFilter),z.push(Y.minFilter),z.push(Y.anisotropy),z.push(Y.internalFormat),z.push(Y.format),z.push(Y.type),z.push(Y.generateMipmaps),z.push(Y.premultiplyAlpha),z.push(Y.flipY),z.push(Y.unpackAlignment),z.push(Y.colorSpace),z.join()}function V(Y,z){let at=i.get(Y);if(Y.isVideoTexture&&se(Y),Y.isRenderTargetTexture===!1&&Y.version>0&&at.__version!==Y.version){let gt=Y.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(at,Y,z);return}}e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+z)}function X(Y,z){let at=i.get(Y);if(Y.version>0&&at.__version!==Y.version){Bt(at,Y,z);return}e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+z)}function et(Y,z){let at=i.get(Y);if(Y.version>0&&at.__version!==Y.version){Bt(at,Y,z);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+z)}function J(Y,z){let at=i.get(Y);if(Y.version>0&&at.__version!==Y.version){lt(at,Y,z);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+z)}let ct={[qn]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,[Xl]:n.MIRRORED_REPEAT},ht={[fi]:n.NEAREST,[F0]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Ih]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},bt={[G0]:n.NEVER,[Y0]:n.ALWAYS,[V0]:n.LESS,[pd]:n.LEQUAL,[H0]:n.EQUAL,[q0]:n.GEQUAL,[W0]:n.GREATER,[X0]:n.NOTEQUAL};function Et(Y,z){if(z.type===Ki&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===di||z.magFilter===Ih||z.magFilter===bc||z.magFilter===as||z.minFilter===di||z.minFilter===Ih||z.minFilter===bc||z.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(Y,n.TEXTURE_WRAP_S,ct[z.wrapS]),n.texParameteri(Y,n.TEXTURE_WRAP_T,ct[z.wrapT]),(Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Y,n.TEXTURE_WRAP_R,ct[z.wrapR]),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,ht[z.magFilter]),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,ht[z.minFilter]),z.compareFunction&&(n.texParameteri(Y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Y,n.TEXTURE_COMPARE_FUNC,bt[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===fi||z.minFilter!==bc&&z.minFilter!==as||z.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(Y,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function Nt(Y,z){let at=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,z.addEventListener("dispose",C));let gt=z.source,Ct=u.get(gt);Ct===void 0&&(Ct={},u.set(gt,Ct));let yt=q(z);if(yt!==Y.__cacheKey){Ct[yt]===void 0&&(Ct[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,at=!0),Ct[yt].usedTimes++;let Jt=Ct[Y.__cacheKey];Jt!==void 0&&(Ct[Y.__cacheKey].usedTimes--,Jt.usedTimes===0&&S(z)),Y.__cacheKey=yt,Y.__webglTexture=Ct[yt].texture}return at}function ft(Y,z,at){return Math.floor(Math.floor(Y/at)/z)}function xt(Y,z,at,gt){let yt=Y.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,z.width,z.height,at,gt,z.data);else{yt.sort((Tt,Kt)=>Tt.start-Kt.start);let Jt=0;for(let Tt=1;Tt<yt.length;Tt++){let Kt=yt[Jt],ge=yt[Tt],he=Kt.start+Kt.count,Wt=ft(ge.start,z.width,4),de=ft(Kt.start,z.width,4);ge.start<=he+1&&Wt===de&&ft(ge.start+ge.count-1,z.width,4)===Wt?Kt.count=Math.max(Kt.count,ge.start+ge.count-Kt.start):(++Jt,yt[Jt]=ge)}yt.length=Jt+1;let Ft=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,z.width);for(let Tt=0,Kt=yt.length;Tt<Kt;Tt++){let ge=yt[Tt],he=Math.floor(ge.start/4),Wt=Math.ceil(ge.count/4),de=he%z.width,tt=Math.floor(he/z.width),Vt=Wt,Pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,de),n.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,de,tt,Vt,Pt,at,gt,z.data)}Y.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function Bt(Y,z,at){let gt=n.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),z.isData3DTexture&&(gt=n.TEXTURE_3D);let Ct=Nt(Y,z),yt=z.source;e.bindTexture(gt,Y.__webglTexture,n.TEXTURE0+at);let Jt=i.get(yt);if(yt.version!==Jt.__version||Ct===!0){e.activeTexture(n.TEXTURE0+at);let Ft=Fe.getPrimaries(Fe.workingColorSpace),Gt=z.colorSpace===Cs?null:Fe.getPrimaries(z.colorSpace),ae=z.colorSpace===Cs||Ft===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Tt=_(z.image,!1,s.maxTextureSize);Tt=me(z,Tt);let Kt=r.convert(z.format,z.colorSpace),ge=r.convert(z.type),he=v(z.internalFormat,Kt,ge,z.colorSpace,z.isVideoTexture);Et(gt,z);let Wt,de=z.mipmaps,tt=z.isVideoTexture!==!0,Vt=Jt.__version===void 0||Ct===!0,Pt=yt.dataReady,te=N(z,Tt);if(z.isDepthTexture)he=b(z.format===qo,z.type),Vt&&(tt?e.texStorage2D(n.TEXTURE_2D,1,he,Tt.width,Tt.height):e.texImage2D(n.TEXTURE_2D,0,he,Tt.width,Tt.height,0,Kt,ge,null));else if(z.isDataTexture)if(de.length>0){tt&&Vt&&e.texStorage2D(n.TEXTURE_2D,te,he,de[0].width,de[0].height);for(let zt=0,Mt=de.length;zt<Mt;zt++)Wt=de[zt],tt?Pt&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,Wt.width,Wt.height,Kt,ge,Wt.data):e.texImage2D(n.TEXTURE_2D,zt,he,Wt.width,Wt.height,0,Kt,ge,Wt.data);z.generateMipmaps=!1}else tt?(Vt&&e.texStorage2D(n.TEXTURE_2D,te,he,Tt.width,Tt.height),Pt&&xt(z,Tt,Kt,ge)):e.texImage2D(n.TEXTURE_2D,0,he,Tt.width,Tt.height,0,Kt,ge,Tt.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){tt&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,he,de[0].width,de[0].height,Tt.depth);for(let zt=0,Mt=de.length;zt<Mt;zt++)if(Wt=de[zt],z.format!==Di)if(Kt!==null)if(tt){if(Pt)if(z.layerUpdates.size>0){let Dt=Sd(Wt.width,Wt.height,z.format,z.type);for(let K of z.layerUpdates){let Me=Wt.data.subarray(K*Dt/Wt.data.BYTES_PER_ELEMENT,(K+1)*Dt/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,K,Wt.width,Wt.height,1,Kt,Me)}z.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,0,Wt.width,Wt.height,Tt.depth,Kt,Wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,zt,he,Wt.width,Wt.height,Tt.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,0,Wt.width,Wt.height,Tt.depth,Kt,ge,Wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,zt,he,Wt.width,Wt.height,Tt.depth,0,Kt,ge,Wt.data)}else{tt&&Vt&&e.texStorage2D(n.TEXTURE_2D,te,he,de[0].width,de[0].height);for(let zt=0,Mt=de.length;zt<Mt;zt++)Wt=de[zt],z.format!==Di?Kt!==null?tt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,zt,0,0,Wt.width,Wt.height,Kt,Wt.data):e.compressedTexImage2D(n.TEXTURE_2D,zt,he,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Pt&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,Wt.width,Wt.height,Kt,ge,Wt.data):e.texImage2D(n.TEXTURE_2D,zt,he,Wt.width,Wt.height,0,Kt,ge,Wt.data)}else if(z.isDataArrayTexture)if(tt){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,he,Tt.width,Tt.height,Tt.depth),Pt)if(z.layerUpdates.size>0){let zt=Sd(Tt.width,Tt.height,z.format,z.type);for(let Mt of z.layerUpdates){let Dt=Tt.data.subarray(Mt*zt/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*zt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,Tt.width,Tt.height,1,Kt,ge,Dt)}z.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Kt,ge,Tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,he,Tt.width,Tt.height,Tt.depth,0,Kt,ge,Tt.data);else if(z.isData3DTexture)tt?(Vt&&e.texStorage3D(n.TEXTURE_3D,te,he,Tt.width,Tt.height,Tt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Kt,ge,Tt.data)):e.texImage3D(n.TEXTURE_3D,0,he,Tt.width,Tt.height,Tt.depth,0,Kt,ge,Tt.data);else if(z.isFramebufferTexture){if(Vt)if(tt)e.texStorage2D(n.TEXTURE_2D,te,he,Tt.width,Tt.height);else{let zt=Tt.width,Mt=Tt.height;for(let Dt=0;Dt<te;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,he,zt,Mt,0,Kt,ge,null),zt>>=1,Mt>>=1}}else if(de.length>0){if(tt&&Vt){let zt=Ve(de[0]);e.texStorage2D(n.TEXTURE_2D,te,he,zt.width,zt.height)}for(let zt=0,Mt=de.length;zt<Mt;zt++)Wt=de[zt],tt?Pt&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,Kt,ge,Wt):e.texImage2D(n.TEXTURE_2D,zt,he,Kt,ge,Wt);z.generateMipmaps=!1}else if(tt){if(Vt){let zt=Ve(Tt);e.texStorage2D(n.TEXTURE_2D,te,he,zt.width,zt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Kt,ge,Tt)}else e.texImage2D(n.TEXTURE_2D,0,he,Kt,ge,Tt);m(z)&&g(gt),Jt.__version=yt.version,z.onUpdate&&z.onUpdate(z)}Y.__version=z.version}function lt(Y,z,at){if(z.image.length!==6)return;let gt=Nt(Y,z),Ct=z.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+at);let yt=i.get(Ct);if(Ct.version!==yt.__version||gt===!0){e.activeTexture(n.TEXTURE0+at);let Jt=Fe.getPrimaries(Fe.workingColorSpace),Ft=z.colorSpace===Cs?null:Fe.getPrimaries(z.colorSpace),Gt=z.colorSpace===Cs||Jt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let ae=z.isCompressedTexture||z.image[0].isCompressedTexture,Tt=z.image[0]&&z.image[0].isDataTexture,Kt=[];for(let Mt=0;Mt<6;Mt++)!ae&&!Tt?Kt[Mt]=_(z.image[Mt],!0,s.maxCubemapSize):Kt[Mt]=Tt?z.image[Mt].image:z.image[Mt],Kt[Mt]=me(z,Kt[Mt]);let ge=Kt[0],he=r.convert(z.format,z.colorSpace),Wt=r.convert(z.type),de=v(z.internalFormat,he,Wt,z.colorSpace),tt=z.isVideoTexture!==!0,Vt=yt.__version===void 0||gt===!0,Pt=Ct.dataReady,te=N(z,ge);Et(n.TEXTURE_CUBE_MAP,z);let zt;if(ae){tt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,de,ge.width,ge.height);for(let Mt=0;Mt<6;Mt++){zt=Kt[Mt].mipmaps;for(let Dt=0;Dt<zt.length;Dt++){let K=zt[Dt];z.format!==Di?he!==null?tt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,K.width,K.height,he,K.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,de,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,0,0,K.width,K.height,he,Wt,K.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt,de,K.width,K.height,0,he,Wt,K.data)}}}else{if(zt=z.mipmaps,tt&&Vt){zt.length>0&&te++;let Mt=Ve(Kt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,de,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){tt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Kt[Mt].width,Kt[Mt].height,he,Wt,Kt[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,de,Kt[Mt].width,Kt[Mt].height,0,he,Wt,Kt[Mt].data);for(let Dt=0;Dt<zt.length;Dt++){let Me=zt[Dt].image[Mt].image;tt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,Me.width,Me.height,he,Wt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,de,Me.width,Me.height,0,he,Wt,Me.data)}}else{tt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,he,Wt,Kt[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,de,he,Wt,Kt[Mt]);for(let Dt=0;Dt<zt.length;Dt++){let K=zt[Dt];tt?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,0,0,he,Wt,K.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Dt+1,de,he,Wt,K.image[Mt])}}}m(z)&&g(n.TEXTURE_CUBE_MAP),yt.__version=Ct.version,z.onUpdate&&z.onUpdate(z)}Y.__version=z.version}function Ht(Y,z,at,gt,Ct,yt){let Jt=r.convert(at.format,at.colorSpace),Ft=r.convert(at.type),Gt=v(at.internalFormat,Jt,Ft,at.colorSpace),ae=i.get(z),Tt=i.get(at);if(Tt.__renderTarget=z,!ae.__hasExternalTextures){let Kt=Math.max(1,z.width>>yt),ge=Math.max(1,z.height>>yt);Ct===n.TEXTURE_3D||Ct===n.TEXTURE_2D_ARRAY?e.texImage3D(Ct,yt,Gt,Kt,ge,z.depth,0,Jt,Ft,null):e.texImage2D(Ct,yt,Gt,Kt,ge,0,Jt,Ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,Y),fe(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Ct,Tt.__webglTexture,0,Qt(z)):(Ct===n.TEXTURE_2D||Ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,Ct,Tt.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(Y,z,at){if(n.bindRenderbuffer(n.RENDERBUFFER,Y),z.depthBuffer){let gt=z.depthTexture,Ct=gt&&gt.isDepthTexture?gt.type:null,yt=b(z.stencilBuffer,Ct),Jt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=Qt(z);fe(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,yt,z.width,z.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,yt,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,yt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Jt,n.RENDERBUFFER,Y)}else{let gt=z.textures;for(let Ct=0;Ct<gt.length;Ct++){let yt=gt[Ct],Jt=r.convert(yt.format,yt.colorSpace),Ft=r.convert(yt.type),Gt=v(yt.internalFormat,Jt,Ft,yt.colorSpace),ae=Qt(z);at&&fe(z)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Gt,z.width,z.height):fe(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,Gt,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,z.width,z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(Y,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,Y),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=i.get(z.depthTexture);gt.__renderTarget=z,(!gt.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),V(z.depthTexture,0);let Ct=gt.__webglTexture,yt=Qt(z);if(z.depthTexture.format===zo)fe(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ct,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ct,0);else if(z.depthTexture.format===qo)fe(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ct,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function ce(Y){let z=i.get(Y),at=Y.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==Y.depthTexture){let gt=Y.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),gt){let Ct=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,gt.removeEventListener("dispose",Ct)};gt.addEventListener("dispose",Ct),z.__depthDisposeCallback=Ct}z.__boundDepthTexture=gt}if(Y.depthTexture&&!z.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");let gt=Y.texture.mipmaps;gt&&gt.length>0?$t(z.__webglFramebuffer[0],Y):$t(z.__webglFramebuffer,Y)}else if(at){z.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[gt]),z.__webglDepthbuffer[gt]===void 0)z.__webglDepthbuffer[gt]=n.createRenderbuffer(),Zt(z.__webglDepthbuffer[gt],Y,!1);else{let Ct=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=z.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,yt)}}else{let gt=Y.texture.mipmaps;if(gt&&gt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=n.createRenderbuffer(),Zt(z.__webglDepthbuffer,Y,!1);else{let Ct=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,yt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(Y,z,at){let gt=i.get(Y);z!==void 0&&Ht(gt.__webglFramebuffer,Y,Y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&ce(Y)}function ve(Y){let z=Y.texture,at=i.get(Y),gt=i.get(z);Y.addEventListener("dispose",R);let Ct=Y.textures,yt=Y.isWebGLCubeRenderTarget===!0,Jt=Ct.length>1;if(Jt||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=z.version,o.memory.textures++),yt){at.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(z.mipmaps&&z.mipmaps.length>0){at.__webglFramebuffer[Ft]=[];for(let Gt=0;Gt<z.mipmaps.length;Gt++)at.__webglFramebuffer[Ft][Gt]=n.createFramebuffer()}else at.__webglFramebuffer[Ft]=n.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ft=0;Ft<z.mipmaps.length;Ft++)at.__webglFramebuffer[Ft]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(Jt)for(let Ft=0,Gt=Ct.length;Ft<Gt;Ft++){let ae=i.get(Ct[Ft]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(Y.samples>0&&fe(Y)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Ct.length;Ft++){let Gt=Ct[Ft];at.__webglColorRenderbuffer[Ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[Ft]);let ae=r.convert(Gt.format,Gt.colorSpace),Tt=r.convert(Gt.type),Kt=v(Gt.internalFormat,ae,Tt,Gt.colorSpace,Y.isXRRenderTarget===!0),ge=Qt(Y);n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Kt,Y.width,Y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,at.__webglColorRenderbuffer[Ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),Y.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),Zt(at.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),Et(n.TEXTURE_CUBE_MAP,z);for(let Ft=0;Ft<6;Ft++)if(z.mipmaps&&z.mipmaps.length>0)for(let Gt=0;Gt<z.mipmaps.length;Gt++)Ht(at.__webglFramebuffer[Ft][Gt],Y,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Gt);else Ht(at.__webglFramebuffer[Ft],Y,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);m(z)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let Ft=0,Gt=Ct.length;Ft<Gt;Ft++){let ae=Ct[Ft],Tt=i.get(ae);e.bindTexture(n.TEXTURE_2D,Tt.__webglTexture),Et(n.TEXTURE_2D,ae),Ht(at.__webglFramebuffer,Y,ae,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,0),m(ae)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let Ft=n.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Ft=Y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ft,gt.__webglTexture),Et(Ft,z),z.mipmaps&&z.mipmaps.length>0)for(let Gt=0;Gt<z.mipmaps.length;Gt++)Ht(at.__webglFramebuffer[Gt],Y,z,n.COLOR_ATTACHMENT0,Ft,Gt);else Ht(at.__webglFramebuffer,Y,z,n.COLOR_ATTACHMENT0,Ft,0);m(z)&&g(Ft),e.unbindTexture()}Y.depthBuffer&&ce(Y)}function $(Y){let z=Y.textures;for(let at=0,gt=z.length;at<gt;at++){let Ct=z[at];if(m(Ct)){let yt=T(Y),Jt=i.get(Ct).__webglTexture;e.bindTexture(yt,Jt),g(yt),e.unbindTexture()}}}let Je=[],_e=[];function qt(Y){if(Y.samples>0){if(fe(Y)===!1){let z=Y.textures,at=Y.width,gt=Y.height,Ct=n.COLOR_BUFFER_BIT,yt=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Jt=i.get(Y),Ft=z.length>1;if(Ft)for(let ae=0;ae<z.length;ae++)e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer);let Gt=Y.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let ae=0;ae<z.length;ae++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(Ct|=n.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(Ct|=n.STENCIL_BUFFER_BIT)),Ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[ae]);let Tt=i.get(z[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,at,gt,0,0,at,gt,Ct,n.NEAREST),c===!0&&(Je.length=0,_e.length=0,Je.push(n.COLOR_ATTACHMENT0+ae),Y.depthBuffer&&Y.resolveDepthBuffer===!1&&(Je.push(yt),_e.push(yt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,_e)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ft)for(let ae=0;ae<z.length;ae++){e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[ae]);let Tt=i.get(z[ae]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&c){let z=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[z])}}}function Qt(Y){return Math.min(s.maxSamples,Y.samples)}function fe(Y){let z=i.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function se(Y){let z=o.render.frame;h.get(Y)!==z&&(h.set(Y,z),Y.update())}function me(Y,z){let at=Y.colorSpace,gt=Y.format,Ct=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||at!==Rr&&at!==Cs&&(Fe.getTransfer(at)===We?(gt!==Di||Ct!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),z}function Ve(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(l.width=Y.naturalWidth||Y.width,l.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(l.width=Y.displayWidth,l.height=Y.displayHeight):(l.width=Y.width,l.height=Y.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=et,this.setTextureCube=J,this.rebindTextures=Se,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=fe}function yb(n,t){function e(i,s=Cs){let r,o=Fe.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===Lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.BYTE;if(i===ad)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===zh)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===hd)return n.RGB;if(i===Di)return n.RGBA;if(i===zo)return n.DEPTH_COMPONENT;if(i===qo)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Nh)return n.RED_INTEGER;if(i===ud)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Oh)return n.RGBA_INTEGER;if(i===Sc||i===wc||i===Ec||i===Tc)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bh||i===kh||i===Gh||i===Vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hh||i===Wh||i===Xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hh||i===Wh)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===iu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===su)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ru)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===ou||i===au)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fd||i===cu||i===lu||i===hu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yi({vertexShader:vb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fd=class extends ws{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,x=null,_=new Nd,m=e.getContextAttributes(),g=null,T=null,v=[],b=[],N=new jt,C=null,R=new Ln;R.viewport=new Be;let P=new Ln;P.viewport=new Be;let S=[R,P],E=new yh,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let xt=v[ft];return xt===void 0&&(xt=new No,v[ft]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ft){let xt=v[ft];return xt===void 0&&(xt=new No,v[ft]=xt),xt.getGripSpace()},this.getHand=function(ft){let xt=v[ft];return xt===void 0&&(xt=new No,v[ft]=xt),xt.getHandSpace()};function B(ft){let xt=b.indexOf(ft.inputSource);if(xt===-1)return;let Bt=v[xt];Bt!==void 0&&(Bt.update(ft.inputSource,ft.frame,l||o),Bt.dispatchEvent({type:ft.type,data:ft.inputSource}))}function q(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",V);for(let ft=0;ft<v.length;ft++){let xt=b[ft];xt!==null&&(b[ft]=null,v[ft].disconnect(xt))}D=null,H=null,_.reset(),t.setRenderTarget(g),p=null,u=null,f=null,s=null,T=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){a=ft,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ft){l=ft},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",q),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(N),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,lt=null,Ht=null;m.depth&&(Ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=m.stencil?qo:zo,lt=m.stencil?Xo:sr);let Zt={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new is(u.textureWidth,u.textureHeight,{format:Di,type:$i,depthTexture:new sc(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new is(p.framebufferWidth,p.framebufferHeight,{format:Di,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(ft){for(let xt=0;xt<ft.removed.length;xt++){let Bt=ft.removed[xt],lt=b.indexOf(Bt);lt>=0&&(b[lt]=null,v[lt].disconnect(Bt))}for(let xt=0;xt<ft.added.length;xt++){let Bt=ft.added[xt],lt=b.indexOf(Bt);if(lt===-1){for(let Zt=0;Zt<v.length;Zt++)if(Zt>=b.length){b.push(Bt),lt=Zt;break}else if(b[Zt]===null){b[Zt]=Bt,lt=Zt;break}if(lt===-1)break}let Ht=v[lt];Ht&&Ht.connect(Bt)}}let X=new Q,et=new Q;function J(ft,xt,Bt){X.setFromMatrixPosition(xt.matrixWorld),et.setFromMatrixPosition(Bt.matrixWorld);let lt=X.distanceTo(et),Ht=xt.projectionMatrix.elements,Zt=Bt.projectionMatrix.elements,$t=Ht[14]/(Ht[10]-1),ce=Ht[14]/(Ht[10]+1),Se=(Ht[9]+1)/Ht[5],ve=(Ht[9]-1)/Ht[5],$=(Ht[8]-1)/Ht[0],Je=(Zt[8]+1)/Zt[0],_e=$t*$,qt=$t*Je,Qt=lt/(-$+Je),fe=Qt*-$;if(xt.matrixWorld.decompose(ft.position,ft.quaternion,ft.scale),ft.translateX(fe),ft.translateZ(Qt),ft.matrixWorld.compose(ft.position,ft.quaternion,ft.scale),ft.matrixWorldInverse.copy(ft.matrixWorld).invert(),Ht[10]===-1)ft.projectionMatrix.copy(xt.projectionMatrix),ft.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let se=$t+Qt,me=ce+Qt,Ve=_e-fe,Y=qt+(lt-fe),z=Se*ce/me*se,at=ve*ce/me*se;ft.projectionMatrix.makePerspective(Ve,Y,z,at,se,me),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert()}}function ct(ft,xt){xt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(xt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let xt=ft.near,Bt=ft.far;_.texture!==null&&(_.depthNear>0&&(xt=_.depthNear),_.depthFar>0&&(Bt=_.depthFar)),E.near=P.near=R.near=xt,E.far=P.far=R.far=Bt,(D!==E.near||H!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,H=E.far),R.layers.mask=ft.layers.mask|2,P.layers.mask=ft.layers.mask|4,E.layers.mask=R.layers.mask|P.layers.mask;let lt=ft.parent,Ht=E.cameras;ct(E,lt);for(let Zt=0;Zt<Ht.length;Zt++)ct(Ht[Zt],lt);Ht.length===2?J(E,R,P):E.projectionMatrix.copy(R.projectionMatrix),ht(ft,E,lt)};function ht(ft,xt,Bt){Bt===null?ft.matrix.copy(xt.matrixWorld):(ft.matrix.copy(Bt.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(xt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(xt.projectionMatrix),ft.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=Lo*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ft){c=ft,u!==null&&(u.fixedFoveation=ft),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ft)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let bt=null;function Et(ft,xt){if(h=xt.getViewerPose(l||o),x=xt,h!==null){let Bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let lt=!1;Bt.length!==E.cameras.length&&(E.cameras.length=0,lt=!0);for(let $t=0;$t<Bt.length;$t++){let ce=Bt[$t],Se=null;if(p!==null)Se=p.getViewport(ce);else{let $=f.getViewSubImage(u,ce);Se=$.viewport,$t===0&&(t.setRenderTargetTextures(T,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(T))}let ve=S[$t];ve===void 0&&(ve=new Ln,ve.layers.enable($t),ve.viewport=new Be,S[$t]=ve),ve.matrix.fromArray(ce.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(ce.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Se.x,Se.y,Se.width,Se.height),$t===0&&(E.matrix.copy(ve.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),lt===!0&&E.cameras.push(ve)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let $t=f.getDepthInformation(Bt[0]);$t&&$t.isValid&&$t.texture&&_.init(t,$t,s.renderState)}}for(let Bt=0;Bt<v.length;Bt++){let lt=b[Bt],Ht=v[Bt];lt!==null&&Ht!==void 0&&Ht.update(lt,xt,l||o)}bt&&bt(ft,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),x=null}let Nt=new C1;Nt.setAnimationLoop(Et),this.setAnimationLoop=function(ft){bt=ft},this.dispose=function(){}}},Gr=new qi,bb=new Ze;function Sb(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,yd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,v,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,T,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ti&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ti&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=t.get(g),v=T.envMap,b=T.envMapRotation;v&&(m.envMap.value=v,Gr.copy(b),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),m.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(Gr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,T,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,T){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ti&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let T=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wb(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,v){let b=v.program;i.uniformBlockBinding(T,b)}function l(T,v){let b=s[T.id];b===void 0&&(x(T),b=h(T),s[T.id]=b,T.addEventListener("dispose",m));let N=v.program;i.updateUBOMapping(T,N);let C=t.render.frame;r[T.id]!==C&&(u(T),r[T.id]=C)}function h(T){let v=f();T.__bindingPointIndex=v;let b=n.createBuffer(),N=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,N,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let v=s[T.id],b=T.uniforms,N=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,R=b.length;C<R;C++){let P=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,E=P.length;S<E;S++){let D=P[S];if(p(D,C,S,N)===!0){let H=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],q=0;for(let V=0;V<B.length;V++){let X=B[V],et=_(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,H+q,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,v,b,N){let C=T.value,R=v+"_"+b;if(N[R]===void 0)return typeof C=="number"||typeof C=="boolean"?N[R]=C:N[R]=C.clone(),!0;{let P=N[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return N[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function x(T){let v=T.uniforms,b=0,N=16;for(let R=0,P=v.length;R<P;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,D=S.length;E<D;E++){let H=S[E],B=Array.isArray(H.value)?H.value:[H.value];for(let q=0,V=B.length;q<V;q++){let X=B[q],et=_(X),J=b%N,ct=J%et.boundary,ht=J+ct;b+=ct,ht!==0&&N-ht<et.storage&&(b+=N-ht),H.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=et.storage}}}let C=b%N;return C>0&&(b+=N-C),T.__size=b,T.__cache={},this}function _(T){let v={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(v.boundary=4,v.storage=4):T.isVector2?(v.boundary=8,v.storage=8):T.isVector3||T.isColor?(v.boundary=16,v.storage=12):T.isVector4?(v.boundary=16,v.storage=16):T.isMatrix3?(v.boundary=48,v.storage=48):T.isMatrix4?(v.boundary=64,v.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),v}function m(T){let v=T.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var mu=class{constructor(t={}){let{canvas:e=Z0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,T=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,N=!1;this._outputColorSpace=Pe;let C=0,R=0,P=null,S=-1,E=null,D=new Be,H=new Be,B=null,q=new Rt(0),V=0,X=e.width,et=e.height,J=1,ct=null,ht=null,bt=new Be(0,0,X,et),Et=new Be(0,0,X,et),Nt=!1,ft=new Fo,xt=!1,Bt=!1,lt=new Ze,Ht=new Ze,Zt=new Q,$t=new Be,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function ve(){return P===null?J:1}let $=i;function Je(U,it){return e.getContext(U,it)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vh}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),$===null){let it="webgl2";if($=Je(it,U),$===null)throw Je(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let _e,qt,Qt,fe,se,me,Ve,Y,z,at,gt,Ct,yt,Jt,Ft,Gt,ae,Tt,Kt,ge,he,Wt,de,tt;function Vt(){_e=new Vv($),_e.init(),Wt=new yb($,_e),qt=new Uv($,_e,t,Wt),Qt=new xb($,_e),qt.reverseDepthBuffer&&u&&Qt.buffers.depth.setReversed(!0),fe=new Xv($),se=new sb,me=new _b($,_e,Qt,se,qt,Wt,fe),Ve=new Fv(b),Y=new Gv(b),z=new K2($),de=new Lv($,z),at=new Hv($,z,fe,de),gt=new Yv($,at,z,fe),Kt=new qv($,qt,me),Gt=new Nv(se),Ct=new ib(b,Ve,Y,_e,qt,de,Gt),yt=new Sb(b,se),Jt=new ob,Ft=new fb(_e),Tt=new zv(b,Ve,Y,Qt,gt,p,c),ae=new mb(b,gt,qt),tt=new wb($,fe,qt,Qt),ge=new Dv($,_e,fe),he=new Wv($,_e,fe),fe.programs=Ct.programs,b.capabilities=qt,b.extensions=_e,b.properties=se,b.renderLists=Jt,b.shadowMap=ae,b.state=Qt,b.info=fe}Vt();let Pt=new Fd(b,$);this.xr=Pt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let U=_e.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=_e.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(U){U!==void 0&&(J=U,this.setSize(X,et,!1))},this.getSize=function(U){return U.set(X,et)},this.setSize=function(U,it,dt=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=U,et=it,e.width=Math.floor(U*J),e.height=Math.floor(it*J),dt===!0&&(e.style.width=U+"px",e.style.height=it+"px"),this.setViewport(0,0,U,it)},this.getDrawingBufferSize=function(U){return U.set(X*J,et*J).floor()},this.setDrawingBufferSize=function(U,it,dt){X=U,et=it,J=dt,e.width=Math.floor(U*dt),e.height=Math.floor(it*dt),this.setViewport(0,0,U,it)},this.getCurrentViewport=function(U){return U.copy(D)},this.getViewport=function(U){return U.copy(bt)},this.setViewport=function(U,it,dt,M){U.isVector4?bt.set(U.x,U.y,U.z,U.w):bt.set(U,it,dt,M),Qt.viewport(D.copy(bt).multiplyScalar(J).round())},this.getScissor=function(U){return U.copy(Et)},this.setScissor=function(U,it,dt,M){U.isVector4?Et.set(U.x,U.y,U.z,U.w):Et.set(U,it,dt,M),Qt.scissor(H.copy(Et).multiplyScalar(J).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(U){Qt.setScissorTest(Nt=U)},this.setOpaqueSort=function(U){ct=U},this.setTransparentSort=function(U){ht=U},this.getClearColor=function(U){return U.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(U=!0,it=!0,dt=!0){let M=0;if(U){let w=!1;if(P!==null){let L=P.texture.format;w=L===Oh||L===Fh||L===Nh}if(w){let L=P.texture.type,k=L===$i||L===sr||L===Ho||L===Xo||L===Lh||L===Dh,W=Tt.getClearColor(),Z=Tt.getClearAlpha(),st=W.r,nt=W.g,pt=W.b;k?(x[0]=st,x[1]=nt,x[2]=pt,x[3]=Z,$.clearBufferuiv($.COLOR,0,x)):(_[0]=st,_[1]=nt,_[2]=pt,_[3]=Z,$.clearBufferiv($.COLOR,0,_))}else M|=$.COLOR_BUFFER_BIT}it&&(M|=$.DEPTH_BUFFER_BIT),dt&&(M|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(M)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Tt.dispose(),Jt.dispose(),Ft.dispose(),se.dispose(),Ve.dispose(),Y.dispose(),gt.dispose(),de.dispose(),tt.dispose(),Ct.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",ni),Pt.removeEventListener("sessionend",Un),an.stop()};function te(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let U=fe.autoReset,it=ae.enabled,dt=ae.autoUpdate,M=ae.needsUpdate,w=ae.type;Vt(),fe.autoReset=U,ae.enabled=it,ae.autoUpdate=dt,ae.needsUpdate=M,ae.type=w}function Mt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Dt(U){let it=U.target;it.removeEventListener("dispose",Dt),K(it)}function K(U){Me(U),se.remove(U)}function Me(U){let it=se.get(U).programs;it!==void 0&&(it.forEach(function(dt){Ct.releaseProgram(dt)}),U.isShaderMaterial&&Ct.releaseShaderCache(U))}this.renderBufferDirect=function(U,it,dt,M,w,L){it===null&&(it=ce);let k=w.isMesh&&w.matrixWorld.determinant()<0,W=On(U,it,dt,M,w);Qt.setMaterial(M,k);let Z=dt.index,st=1;if(M.wireframe===!0){if(Z=at.getWireframeAttribute(dt),Z===void 0)return;st=2}let nt=dt.drawRange,pt=dt.attributes.position,mt=nt.start*st,ut=(nt.start+nt.count)*st;L!==null&&(mt=Math.max(mt,L.start*st),ut=Math.min(ut,(L.start+L.count)*st)),Z!==null?(mt=Math.max(mt,0),ut=Math.min(ut,Z.count)):pt!=null&&(mt=Math.max(mt,0),ut=Math.min(ut,pt.count));let St=ut-mt;if(St<0||St===1/0)return;de.setup(w,M,W,dt,Z);let Ut,It=ge;if(Z!==null&&(Ut=z.get(Z),It=he,It.setIndex(Ut)),w.isMesh)M.wireframe===!0?(Qt.setLineWidth(M.wireframeLinewidth*ve()),It.setMode($.LINES)):It.setMode($.TRIANGLES);else if(w.isLine){let wt=M.linewidth;wt===void 0&&(wt=1),Qt.setLineWidth(wt*ve()),w.isLineSegments?It.setMode($.LINES):w.isLineLoop?It.setMode($.LINE_LOOP):It.setMode($.LINE_STRIP)}else w.isPoints?It.setMode($.POINTS):w.isSprite&&It.setMode($.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))It.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{let wt=w._multiDrawStarts,Ot=w._multiDrawCounts,vt=w._multiDrawCount,Lt=Z?z.get(Z).bytesPerElement:1,kt=se.get(M).currentProgram.getUniforms();for(let pe=0;pe<vt;pe++)kt.setValue($,"_gl_DrawID",pe),It.render(wt[pe]/Lt,Ot[pe])}else if(w.isInstancedMesh)It.renderInstances(mt,St,w.count);else if(dt.isInstancedBufferGeometry){let wt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Ot=Math.min(dt.instanceCount,wt);It.renderInstances(mt,St,Ot)}else It.render(mt,St)};function ze(U,it,dt){U.transparent===!0&&U.side===Xe&&U.forceSinglePass===!1?(U.side=ti,U.needsUpdate=!0,dn(U,it,dt),U.side=Ss,U.needsUpdate=!0,dn(U,it,dt),U.side=Xe):dn(U,it,dt)}this.compile=function(U,it,dt=null){dt===null&&(dt=U),g=Ft.get(dt),g.init(it),v.push(g),dt.traverseVisible(function(w){w.isLight&&w.layers.test(it.layers)&&(g.pushLight(w),w.castShadow&&g.pushShadow(w))}),U!==dt&&U.traverseVisible(function(w){w.isLight&&w.layers.test(it.layers)&&(g.pushLight(w),w.castShadow&&g.pushShadow(w))}),g.setupLights();let M=new Set;return U.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;let L=w.material;if(L)if(Array.isArray(L))for(let k=0;k<L.length;k++){let W=L[k];ze(W,dt,w),M.add(W)}else ze(L,dt,w),M.add(L)}),g=v.pop(),M},this.compileAsync=function(U,it,dt=null){let M=this.compile(U,it,dt);return new Promise(w=>{function L(){if(M.forEach(function(k){se.get(k).currentProgram.isReady()&&M.delete(k)}),M.size===0){w(U);return}setTimeout(L,10)}_e.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let be=null;function mi(U){be&&be(U)}function ni(){an.stop()}function Un(){an.start()}let an=new C1;an.setAnimationLoop(mi),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(U){be=U,Pt.setAnimationLoop(U),U===null?an.stop():an.start()},Pt.addEventListener("sessionstart",ni),Pt.addEventListener("sessionend",Un),this.render=function(U,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(it),it=Pt.getCamera()),U.isScene===!0&&U.onBeforeRender(b,U,it,P),g=Ft.get(U,v.length),g.init(it),v.push(g),Ht.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),ft.setFromProjectionMatrix(Ht),Bt=this.localClippingEnabled,xt=Gt.init(this.clippingPlanes,Bt),m=Jt.get(U,T.length),m.init(),T.push(m),Pt.enabled===!0&&Pt.isPresenting===!0){let L=b.xr.getDepthSensingMesh();L!==null&&Cn(L,it,-1/0,b.sortObjects)}Cn(U,it,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ct,ht),Se=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Se&&Tt.addToRenderList(m,U),this.info.render.frame++,xt===!0&&Gt.beginShadows();let dt=g.state.shadowsArray;ae.render(dt,U,it),xt===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let M=m.opaque,w=m.transmissive;if(g.setupLights(),it.isArrayCamera){let L=it.cameras;if(w.length>0)for(let k=0,W=L.length;k<W;k++){let Z=L[k];Nn(M,w,U,Z)}Se&&Tt.render(U);for(let k=0,W=L.length;k<W;k++){let Z=L[k];zs(m,U,Z,Z.viewport)}}else w.length>0&&Nn(M,w,U,it),Se&&Tt.render(U),zs(m,U,it);P!==null&&R===0&&(me.updateMultisampleRenderTarget(P),me.updateRenderTargetMipmap(P)),U.isScene===!0&&U.onAfterRender(b,U,it),de.resetDefaultState(),S=-1,E=null,v.pop(),v.length>0?(g=v[v.length-1],xt===!0&&Gt.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Cn(U,it,dt,M){if(U.visible===!1)return;if(U.layers.test(it.layers)){if(U.isGroup)dt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(it);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ft.intersectsSprite(U)){M&&$t.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ht);let k=gt.update(U),W=U.material;W.visible&&m.push(U,k,W,dt,$t.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ft.intersectsObject(U))){let k=gt.update(U),W=U.material;if(M&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$t.copy(U.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),$t.copy(k.boundingSphere.center)),$t.applyMatrix4(U.matrixWorld).applyMatrix4(Ht)),Array.isArray(W)){let Z=k.groups;for(let st=0,nt=Z.length;st<nt;st++){let pt=Z[st],mt=W[pt.materialIndex];mt&&mt.visible&&m.push(U,k,mt,dt,$t.z,pt)}}else W.visible&&m.push(U,k,W,dt,$t.z,null)}}let L=U.children;for(let k=0,W=L.length;k<W;k++)Cn(L[k],it,dt,M)}function zs(U,it,dt,M){let w=U.opaque,L=U.transmissive,k=U.transparent;g.setupLightsView(dt),xt===!0&&Gt.setGlobalState(b.clippingPlanes,dt),M&&Qt.viewport(D.copy(M)),w.length>0&&gn(w,it,dt),L.length>0&&gn(L,it,dt),k.length>0&&gn(k,it,dt),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function Nn(U,it,dt,M){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[M.id]===void 0&&(g.state.transmissionRenderTarget[M.id]=new is(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Wo:$i,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let L=g.state.transmissionRenderTarget[M.id],k=M.viewport||D;L.setSize(k.z*b.transmissionResolutionScale,k.w*b.transmissionResolutionScale);let W=b.getRenderTarget();b.setRenderTarget(L),b.getClearColor(q),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),Se&&Tt.render(dt);let Z=b.toneMapping;b.toneMapping=As;let st=M.viewport;if(M.viewport!==void 0&&(M.viewport=void 0),g.setupLightsView(M),xt===!0&&Gt.setGlobalState(b.clippingPlanes,M),gn(U,dt,M),me.updateMultisampleRenderTarget(L),me.updateRenderTargetMipmap(L),_e.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,mt=it.length;pt<mt;pt++){let ut=it[pt],St=ut.object,Ut=ut.geometry,It=ut.material,wt=ut.group;if(It.side===Xe&&St.layers.test(M.layers)){let Ot=It.side;It.side=ti,It.needsUpdate=!0,$r(St,dt,M,Ut,It,wt),It.side=Ot,It.needsUpdate=!0,nt=!0}}nt===!0&&(me.updateMultisampleRenderTarget(L),me.updateRenderTargetMipmap(L))}b.setRenderTarget(W),b.setClearColor(q,V),st!==void 0&&(M.viewport=st),b.toneMapping=Z}function gn(U,it,dt){let M=it.isScene===!0?it.overrideMaterial:null;for(let w=0,L=U.length;w<L;w++){let k=U[w],W=k.object,Z=k.geometry,st=k.group,nt=k.material;nt.allowOverride===!0&&M!==null&&(nt=M),W.layers.test(dt.layers)&&$r(W,it,dt,Z,nt,st)}}function $r(U,it,dt,M,w,L){U.onBeforeRender(b,it,dt,M,w,L),U.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),w.onBeforeRender(b,it,dt,M,U,L),w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=ti,w.needsUpdate=!0,b.renderBufferDirect(dt,it,M,w,U,L),w.side=Ss,w.needsUpdate=!0,b.renderBufferDirect(dt,it,M,w,U,L),w.side=Xe):b.renderBufferDirect(dt,it,M,w,U,L),U.onAfterRender(b,it,dt,M,w,L)}function dn(U,it,dt){it.isScene!==!0&&(it=ce);let M=se.get(U),w=g.state.lights,L=g.state.shadowsArray,k=w.state.version,W=Ct.getParameters(U,w.state,L,it,dt),Z=Ct.getProgramCacheKey(W),st=M.programs;M.environment=U.isMeshStandardMaterial?it.environment:null,M.fog=it.fog,M.envMap=(U.isMeshStandardMaterial?Y:Ve).get(U.envMap||M.environment),M.envMapRotation=M.environment!==null&&U.envMap===null?it.environmentRotation:U.envMapRotation,st===void 0&&(U.addEventListener("dispose",Dt),st=new Map,M.programs=st);let nt=st.get(Z);if(nt!==void 0){if(M.currentProgram===nt&&M.lightsStateVersion===k)return Fn(U,W),nt}else W.uniforms=Ct.getUniforms(U),U.onBeforeCompile(W,b),nt=Ct.acquireProgram(W,Z),st.set(Z,nt),M.uniforms=W.uniforms;let pt=M.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(pt.clippingPlanes=Gt.uniform),Fn(U,W),M.needsLights=Kr(U),M.lightsStateVersion=k,M.needsLights&&(pt.ambientLightColor.value=w.state.ambient,pt.lightProbe.value=w.state.probe,pt.directionalLights.value=w.state.directional,pt.directionalLightShadows.value=w.state.directionalShadow,pt.spotLights.value=w.state.spot,pt.spotLightShadows.value=w.state.spotShadow,pt.rectAreaLights.value=w.state.rectArea,pt.ltc_1.value=w.state.rectAreaLTC1,pt.ltc_2.value=w.state.rectAreaLTC2,pt.pointLights.value=w.state.point,pt.pointLightShadows.value=w.state.pointShadow,pt.hemisphereLights.value=w.state.hemi,pt.directionalShadowMap.value=w.state.directionalShadowMap,pt.directionalShadowMatrix.value=w.state.directionalShadowMatrix,pt.spotShadowMap.value=w.state.spotShadowMap,pt.spotLightMatrix.value=w.state.spotLightMatrix,pt.spotLightMap.value=w.state.spotLightMap,pt.pointShadowMap.value=w.state.pointShadowMap,pt.pointShadowMatrix.value=w.state.pointShadowMatrix),M.currentProgram=nt,M.uniformsList=null,nt}function Oi(U){if(U.uniformsList===null){let it=U.currentProgram.getUniforms();U.uniformsList=Jo.seqWithValue(it.seq,U.uniforms)}return U.uniformsList}function Fn(U,it){let dt=se.get(U);dt.outputColorSpace=it.outputColorSpace,dt.batching=it.batching,dt.batchingColor=it.batchingColor,dt.instancing=it.instancing,dt.instancingColor=it.instancingColor,dt.instancingMorph=it.instancingMorph,dt.skinning=it.skinning,dt.morphTargets=it.morphTargets,dt.morphNormals=it.morphNormals,dt.morphColors=it.morphColors,dt.morphTargetsCount=it.morphTargetsCount,dt.numClippingPlanes=it.numClippingPlanes,dt.numIntersection=it.numClipIntersection,dt.vertexAlphas=it.vertexAlphas,dt.vertexTangents=it.vertexTangents,dt.toneMapping=it.toneMapping}function On(U,it,dt,M,w){it.isScene!==!0&&(it=ce),me.resetTextureUnits();let L=it.fog,k=M.isMeshStandardMaterial?it.environment:null,W=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rr,Z=(M.isMeshStandardMaterial?Y:Ve).get(M.envMap||k),st=M.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,nt=!!dt.attributes.tangent&&(!!M.normalMap||M.anisotropy>0),pt=!!dt.morphAttributes.position,mt=!!dt.morphAttributes.normal,ut=!!dt.morphAttributes.color,St=As;M.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(St=b.toneMapping);let Ut=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,It=Ut!==void 0?Ut.length:0,wt=se.get(M),Ot=g.state.lights;if(xt===!0&&(Bt===!0||U!==E)){let Le=U===E&&M.id===S;Gt.setState(M,U,Le)}let vt=!1;M.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ot.state.version||wt.outputColorSpace!==W||w.isBatchedMesh&&wt.batching===!1||!w.isBatchedMesh&&wt.batching===!0||w.isBatchedMesh&&wt.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&wt.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&wt.instancing===!1||!w.isInstancedMesh&&wt.instancing===!0||w.isSkinnedMesh&&wt.skinning===!1||!w.isSkinnedMesh&&wt.skinning===!0||w.isInstancedMesh&&wt.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&wt.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&wt.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&wt.instancingMorph===!1&&w.morphTexture!==null||wt.envMap!==Z||M.fog===!0&&wt.fog!==L||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Gt.numPlanes||wt.numIntersection!==Gt.numIntersection)||wt.vertexAlphas!==st||wt.vertexTangents!==nt||wt.morphTargets!==pt||wt.morphNormals!==mt||wt.morphColors!==ut||wt.toneMapping!==St||wt.morphTargetsCount!==It)&&(vt=!0):(vt=!0,wt.__version=M.version);let Lt=wt.currentProgram;vt===!0&&(Lt=dn(M,it,w));let kt=!1,pe=!1,De=!1,ne=Lt.getUniforms(),Te=wt.uniforms;if(Qt.useProgram(Lt.program)&&(kt=!0,pe=!0,De=!0),M.id!==S&&(S=M.id,pe=!0),kt||E!==U){Qt.buffers.depth.getReversed()?(lt.copy(U.projectionMatrix),$0(lt),K0(lt),ne.setValue($,"projectionMatrix",lt)):ne.setValue($,"projectionMatrix",U.projectionMatrix),ne.setValue($,"viewMatrix",U.matrixWorldInverse);let ke=ne.map.cameraPosition;ke!==void 0&&ke.setValue($,Zt.setFromMatrixPosition(U.matrixWorld)),qt.logarithmicDepthBuffer&&ne.setValue($,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(M.isMeshPhongMaterial||M.isMeshToonMaterial||M.isMeshLambertMaterial||M.isMeshBasicMaterial||M.isMeshStandardMaterial||M.isShaderMaterial)&&ne.setValue($,"isOrthographic",U.isOrthographicCamera===!0),E!==U&&(E=U,pe=!0,De=!0)}if(w.isSkinnedMesh){ne.setOptional($,w,"bindMatrix"),ne.setOptional($,w,"bindMatrixInverse");let Le=w.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ne.setValue($,"boneTexture",Le.boneTexture,me))}w.isBatchedMesh&&(ne.setOptional($,w,"batchingTexture"),ne.setValue($,"batchingTexture",w._matricesTexture,me),ne.setOptional($,w,"batchingIdTexture"),ne.setValue($,"batchingIdTexture",w._indirectTexture,me),ne.setOptional($,w,"batchingColorTexture"),w._colorsTexture!==null&&ne.setValue($,"batchingColorTexture",w._colorsTexture,me));let Qe=dt.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&Kt.update(w,dt,Lt),(pe||wt.receiveShadow!==w.receiveShadow)&&(wt.receiveShadow=w.receiveShadow,ne.setValue($,"receiveShadow",w.receiveShadow)),M.isMeshGouraudMaterial&&M.envMap!==null&&(Te.envMap.value=Z,Te.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1),M.isMeshStandardMaterial&&M.envMap===null&&it.environment!==null&&(Te.envMapIntensity.value=it.environmentIntensity),pe&&(ne.setValue($,"toneMappingExposure",b.toneMappingExposure),wt.needsLights&&ar(Te,De),L&&M.fog===!0&&yt.refreshFogUniforms(Te,L),yt.refreshMaterialUniforms(Te,M,J,et,g.state.transmissionRenderTarget[U.id]),Jo.upload($,Oi(wt),Te,me)),M.isShaderMaterial&&M.uniformsNeedUpdate===!0&&(Jo.upload($,Oi(wt),Te,me),M.uniformsNeedUpdate=!1),M.isSpriteMaterial&&ne.setValue($,"center",w.center),ne.setValue($,"modelViewMatrix",w.modelViewMatrix),ne.setValue($,"normalMatrix",w.normalMatrix),ne.setValue($,"modelMatrix",w.matrixWorld),M.isShaderMaterial||M.isRawShaderMaterial){let Le=M.uniformsGroups;for(let ke=0,$e=Le.length;ke<$e;ke++){let Rn=Le[ke];tt.update(Rn,Lt),tt.bind(Rn,Lt)}}return Lt}function ar(U,it){U.ambientLightColor.needsUpdate=it,U.lightProbe.needsUpdate=it,U.directionalLights.needsUpdate=it,U.directionalLightShadows.needsUpdate=it,U.pointLights.needsUpdate=it,U.pointLightShadows.needsUpdate=it,U.spotLights.needsUpdate=it,U.spotLightShadows.needsUpdate=it,U.rectAreaLights.needsUpdate=it,U.hemisphereLights.needsUpdate=it}function Kr(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(U,it,dt){let M=se.get(U);M.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,M.__autoAllocateDepthBuffer===!1&&(M.__useRenderToTexture=!1),se.get(U.texture).__webglTexture=it,se.get(U.depthTexture).__webglTexture=M.__autoAllocateDepthBuffer?void 0:dt,M.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,it){let dt=se.get(U);dt.__webglFramebuffer=it,dt.__useDefaultFramebuffer=it===void 0};let ls=$.createFramebuffer();this.setRenderTarget=function(U,it=0,dt=0){P=U,C=it,R=dt;let M=!0,w=null,L=!1,k=!1;if(U){let Z=se.get(U);if(Z.__useDefaultFramebuffer!==void 0)Qt.bindFramebuffer($.FRAMEBUFFER,null),M=!1;else if(Z.__webglFramebuffer===void 0)me.setupRenderTarget(U);else if(Z.__hasExternalTextures)me.rebindTextures(U,se.get(U.texture).__webglTexture,se.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let pt=U.depthTexture;if(Z.__boundDepthTexture!==pt){if(pt!==null&&se.has(pt)&&(U.width!==pt.image.width||U.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(U)}}let st=U.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(k=!0);let nt=se.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(nt[it])?w=nt[it][dt]:w=nt[it],L=!0):U.samples>0&&me.useMultisampledRTT(U)===!1?w=se.get(U).__webglMultisampledFramebuffer:Array.isArray(nt)?w=nt[dt]:w=nt,D.copy(U.viewport),H.copy(U.scissor),B=U.scissorTest}else D.copy(bt).multiplyScalar(J).floor(),H.copy(Et).multiplyScalar(J).floor(),B=Nt;if(dt!==0&&(w=ls),Qt.bindFramebuffer($.FRAMEBUFFER,w)&&M&&Qt.drawBuffers(U,w),Qt.viewport(D),Qt.scissor(H),Qt.setScissorTest(B),L){let Z=se.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+it,Z.__webglTexture,dt)}else if(k){let Z=se.get(U.texture),st=it;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Z.__webglTexture,dt,st)}else if(U!==null&&dt!==0){let Z=se.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Z.__webglTexture,dt)}S=-1},this.readRenderTargetPixels=function(U,it,dt,M,w,L,k,W=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=se.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&k!==void 0&&(Z=Z[k]),Z){Qt.bindFramebuffer($.FRAMEBUFFER,Z);try{let st=U.textures[W],nt=st.format,pt=st.type;if(!qt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=U.width-M&&dt>=0&&dt<=U.height-w&&(U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+W),$.readPixels(it,dt,M,w,Wt.convert(nt),Wt.convert(pt),L))}finally{let st=P!==null?se.get(P).__webglFramebuffer:null;Qt.bindFramebuffer($.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(U,it,dt,M,w,L,k,W=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=se.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&k!==void 0&&(Z=Z[k]),Z)if(it>=0&&it<=U.width-M&&dt>=0&&dt<=U.height-w){Qt.bindFramebuffer($.FRAMEBUFFER,Z);let st=U.textures[W],nt=st.format,pt=st.type;if(!qt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,mt),$.bufferData($.PIXEL_PACK_BUFFER,L.byteLength,$.STREAM_READ),U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+W),$.readPixels(it,dt,M,w,Wt.convert(nt),Wt.convert(pt),0);let ut=P!==null?se.get(P).__webglFramebuffer:null;Qt.bindFramebuffer($.FRAMEBUFFER,ut);let St=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await J0($,St,4),$.bindBuffer($.PIXEL_PACK_BUFFER,mt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,L),$.deleteBuffer(mt),$.deleteSync(St),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,it=null,dt=0){let M=Math.pow(2,-dt),w=Math.floor(U.image.width*M),L=Math.floor(U.image.height*M),k=it!==null?it.x:0,W=it!==null?it.y:0;me.setTexture2D(U,0),$.copyTexSubImage2D($.TEXTURE_2D,dt,0,0,k,W,w,L),Qt.unbindTexture()};let cr=$.createFramebuffer(),hs=$.createFramebuffer();this.copyTextureToTexture=function(U,it,dt=null,M=null,w=0,L=null){L===null&&(w!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),L=w,w=0):L=0);let k,W,Z,st,nt,pt,mt,ut,St,Ut=U.isCompressedTexture?U.mipmaps[L]:U.image;if(dt!==null)k=dt.max.x-dt.min.x,W=dt.max.y-dt.min.y,Z=dt.isBox3?dt.max.z-dt.min.z:1,st=dt.min.x,nt=dt.min.y,pt=dt.isBox3?dt.min.z:0;else{let Qe=Math.pow(2,-w);k=Math.floor(Ut.width*Qe),W=Math.floor(Ut.height*Qe),U.isDataArrayTexture?Z=Ut.depth:U.isData3DTexture?Z=Math.floor(Ut.depth*Qe):Z=1,st=0,nt=0,pt=0}M!==null?(mt=M.x,ut=M.y,St=M.z):(mt=0,ut=0,St=0);let It=Wt.convert(it.format),wt=Wt.convert(it.type),Ot;it.isData3DTexture?(me.setTexture3D(it,0),Ot=$.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(me.setTexture2DArray(it,0),Ot=$.TEXTURE_2D_ARRAY):(me.setTexture2D(it,0),Ot=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,it.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,it.unpackAlignment);let vt=$.getParameter($.UNPACK_ROW_LENGTH),Lt=$.getParameter($.UNPACK_IMAGE_HEIGHT),kt=$.getParameter($.UNPACK_SKIP_PIXELS),pe=$.getParameter($.UNPACK_SKIP_ROWS),De=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ut.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ut.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,st),$.pixelStorei($.UNPACK_SKIP_ROWS,nt),$.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let ne=U.isDataArrayTexture||U.isData3DTexture,Te=it.isDataArrayTexture||it.isData3DTexture;if(U.isDepthTexture){let Qe=se.get(U),Le=se.get(it),ke=se.get(Qe.__renderTarget),$e=se.get(Le.__renderTarget);Qt.bindFramebuffer($.READ_FRAMEBUFFER,ke.__webglFramebuffer),Qt.bindFramebuffer($.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Rn=0;Rn<Z;Rn++)ne&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(U).__webglTexture,w,pt+Rn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(it).__webglTexture,L,St+Rn)),$.blitFramebuffer(st,nt,k,W,mt,ut,k,W,$.DEPTH_BUFFER_BIT,$.NEAREST);Qt.bindFramebuffer($.READ_FRAMEBUFFER,null),Qt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(w!==0||U.isRenderTargetTexture||se.has(U)){let Qe=se.get(U),Le=se.get(it);Qt.bindFramebuffer($.READ_FRAMEBUFFER,cr),Qt.bindFramebuffer($.DRAW_FRAMEBUFFER,hs);for(let ke=0;ke<Z;ke++)ne?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qe.__webglTexture,w,pt+ke):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Qe.__webglTexture,w),Te?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Le.__webglTexture,L,St+ke):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Le.__webglTexture,L),w!==0?$.blitFramebuffer(st,nt,k,W,mt,ut,k,W,$.COLOR_BUFFER_BIT,$.NEAREST):Te?$.copyTexSubImage3D(Ot,L,mt,ut,St+ke,st,nt,k,W):$.copyTexSubImage2D(Ot,L,mt,ut,st,nt,k,W);Qt.bindFramebuffer($.READ_FRAMEBUFFER,null),Qt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Te?U.isDataTexture||U.isData3DTexture?$.texSubImage3D(Ot,L,mt,ut,St,k,W,Z,It,wt,Ut.data):it.isCompressedArrayTexture?$.compressedTexSubImage3D(Ot,L,mt,ut,St,k,W,Z,It,Ut.data):$.texSubImage3D(Ot,L,mt,ut,St,k,W,Z,It,wt,Ut):U.isDataTexture?$.texSubImage2D($.TEXTURE_2D,L,mt,ut,k,W,It,wt,Ut.data):U.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,L,mt,ut,Ut.width,Ut.height,It,Ut.data):$.texSubImage2D($.TEXTURE_2D,L,mt,ut,k,W,It,wt,Ut);$.pixelStorei($.UNPACK_ROW_LENGTH,vt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Lt),$.pixelStorei($.UNPACK_SKIP_PIXELS,kt),$.pixelStorei($.UNPACK_SKIP_ROWS,pe),$.pixelStorei($.UNPACK_SKIP_IMAGES,De),L===0&&it.generateMipmaps&&$.generateMipmap(Ot),Qt.unbindTexture()},this.copyTextureToTexture3D=function(U,it,dt=null,M=null,w=0){return Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,it,dt,M,w)},this.initRenderTarget=function(U){se.get(U).__webglFramebuffer===void 0&&me.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?me.setTextureCube(U,0):U.isData3DTexture?me.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?me.setTexture2DArray(U,0):me.setTexture2D(U,0),Qt.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,Qt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Bd=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function L1(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function D1(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%Bd.length}function kd(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}var Ko=1.5399999999999998;var U1=(n,t)=>{let e=t?n>>2:n%2?2:n/2%2,i=t?4:e===2?8:4,s=t?1:2,r=t?n%4:Math.floor(e===2?n/2:n/4),o=r%i/i,a=(s-1-Math.floor(r/i))/s,c=t?2:1,l=.75/(i*228),h=.75/(s*528);return Object.freeze({page:e,cols:i,rows:s,scale:c,val:r,left:o+l,right:o+1/i-l,bottom:a+h,top:a+1/s-h})},N1=Object.freeze(Array.from({length:32},(n,t)=>U1(t,!1))),Gd=Object.freeze(Array.from({length:32},(n,t)=>U1(t,!0)));var Rc=n=>`./textures/character-close-v2/${n}/`,Vd=Object.freeze({boundary:Rc("boundary"),cabinet:Rc("cabinet"),court:Rc("court"),gate:Rc("gate"),patrol:Rc("patrol"),escort:"./textures/escort-close-v1/"}),F1=2.55,O1=2.9;function B1(n,t,e){let i=new Map,s=[],r=new Set,o=new Ji,a=document.getElementById("escort-detail-toggle"),c=new URLSearchParams(location.search),l=!!a&&c.get("preview")==="guard-temple"&&c.get("detail")==="1",h=new Map,f=matchMedia("(any-pointer:coarse)").matches,u=f?3:4,p=f?2:3,x=!0,_=0,m=0;l&&(a.hidden=!1,a.onclick=()=>{x=!x,a.setAttribute("aria-pressed",String(x)),a.textContent=x?"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0434\u0440":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u0434\u0440"});function g(B,q,V){let X=B+":"+q,et=Vd[B];if(!et)return null;let J=h.get(X);if(!J){if(m>=2)return null;if(h.size>=u){let ct=[...h.entries()].filter(([ht,bt])=>!V.has(ht)&&!bt.pending&&bt.touched<_-1).sort((ht,bt)=>ht[1].touched-bt[1].touched)[0];if(!ct)return null;ct[1].t?.dispose(),h.delete(ct[0])}J={t:null,error:!1,pending:!0,touched:_},h.set(X,J),m++,P(et+q+".webp").then(ct=>J.t=ct,()=>J.error=!0).finally(()=>{J.pending=!1,m--})}return J.touched=_,J}let T=document.createElement("canvas");T.width=T.height=64;let v=T.getContext("2d"),b=v.createRadialGradient(32,32,1,32,32,31);b.addColorStop(0,"#241b17bb"),b.addColorStop(.4,"#241b1768"),b.addColorStop(1,"#241b1700"),v.fillStyle=b,v.fillRect(0,0,64,64);let N=new un(T);N.colorSpace=Pe;let C=new Dn(.8,.56).rotateX(-Math.PI/2),R=new Zn({map:N,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),P=B=>o.loadAsync(B).then(q=>(q.colorSpace=Pe,q));function S(B,q){let V=B+":"+q;if(!i.has(V)){let X={t:null,error:!1};i.set(V,X);let ct=B==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][q]:"./textures/palace-guards-v1/"+B+"-"+q+".webp";P(ct).then(ht=>X.t=ht,()=>{X.error=!0})}return i.get(V)}function E(B,q,V,X,et,J,ct){if(!et)return!1;let ht=[B.toFixed(2),q.toFixed(2),V.toFixed(2)].join(":");if(r.has(ht))return!1;r.add(ht);let bt=D1(J,ct),Et=Bd[bt],Nt=et==="boundary"?18:24,ft=510,xt=528,Bt=228,lt=Et.height/(ft-Nt),Ht=xt*lt,Zt=new Dn(Bt*lt*Et.width,Ht);Zt.translate(0,(ft-xt/2)*lt,0);let $t=new Zn({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new Rt(1,1,1)}),ce=new Ce(Zt,$t);ce.position.set(B,q+.012,V),ce.visible=!1;let Se=new Ce(C,R);return Se.position.set(B,q+.028,V),Se.rotation.y=X,Se.visible=!1,n.add(ce,Se),s.push({x:B,y:q,z:V,heading:X,kit:et,index:bt,p:Et,g:Zt,m:$t,sprite:ce,shadow:Se,frame:-1,atlas:-1,detailPost:l&&J==="ancestral:principal",high:!1}),!0}function D(B=null){let q=0,V=0,X=0,et=null,J=1/0,ct=!1;_++;let ht=Math.min(t.far,55),bt=-Math.sin(t.rotation.y),Et=-Math.cos(t.rotation.y),Nt=[];for(let lt of s){if(!Vd[lt.kit]||l&&!x&&lt.detailPost)continue;let Ht=t.position.x-lt.x,Zt=t.position.z-lt.z,$t=Ht*Ht+Zt*Zt,ce=lt.high?O1:F1;if($t>=ce*ce||Math.abs(t.position.y-Ko-lt.y)>.75||-Ht*bt-Zt*Et<-.12)continue;let Se=kd(lt.heading-Math.atan2(Ht,Zt),lt.frame),ve=Gd[Se].page;Nt.push({a:lt,d2:$t,f:Se,group:ve,key:lt.kit+":"+ve,tex:null})}Nt.sort((lt,Ht)=>lt.d2-Ht.d2),Nt.length=Math.min(Nt.length,p);let ft=new Set(Nt.map(lt=>lt.key)),xt=new Map;for(let lt of Nt)lt.tex=g(lt.a.kit,lt.group,ft),xt.set(lt.a,lt);for(let lt of Nt)lt.tex?.t&&lt.f%4===0?g(lt.a.kit,(lt.group+7)%8,ft):lt.tex?.t&&lt.f%4===3&&g(lt.a.kit,(lt.group+1)%8,ft);let Bt=new Set;for(let lt of s){let Ht=t.position.x-lt.x,Zt=t.position.z-lt.z,$t=t.position.y-Ko-lt.y,ce=Ht*Ht+Zt*Zt;if(ce>=ht*ht||Math.abs($t)>4.4||-Ht*bt-Zt*Et<-2){lt.sprite.visible=!1,lt.shadow.visible=!1,lt.high=!1;continue}if(q++,q<=35&&ce<625)for(let fe=0;fe<3;fe++)S(lt.kit,fe);let Se=Math.atan2(Ht,Zt),ve=kd(lt.heading-Se,lt.frame),$=N1[ve],Je=$.page,_e=S(lt.kit,Je);if(_e.error&&(_e=S("boundary",Je),X++),!_e.t){lt.sprite.visible=!1,lt.shadow.visible=!1,lt.high=!1;continue}let qt=xt.get(lt);if(lt.high=!!qt?.tex?.t,lt.high&&(_e=qt.tex,$=Gd[ve],Bt.add(lt.kit),lt.detailPost&&(ct=!0)),lt.sprite.rotation.y=Se,lt.sprite.visible=!0,lt.shadow.visible=!0,V++,ce<J&&(J=ce,et=lt.kit+"-"+lt.index+":"+ve),lt.frame!==ve||lt.m.map!==_e.t){lt.m.map||(lt.m.needsUpdate=!0),lt.m.map=_e.t;let{left:fe,right:se,top:me,bottom:Ve}=$,Y=lt.g.attributes.uv;Y.setXY(0,fe,me),Y.setXY(1,se,me),Y.setXY(2,fe,Ve),Y.setXY(3,se,Ve),Y.needsUpdate=!0,lt.frame=ve,lt.atlas=$.page}let Qt=typeof B=="function"?B(lt.x,lt.z):B??[.84,.81,.82];lt.m.color.setRGB(...lt.p.shade.map((fe,se)=>xd.clamp(fe*Qt[se],0,1.4)))}l&&(e.dataset.guardDetail=ct?"high":"base"),e.dataset.guardDetailKinds=[...Bt].join(","),e.dataset.guardVisible=String(V),e.dataset.guardNearest=et||"",e.dataset.guardFailed=String(X)}function H(){let B={};for(let q of s)B[q.kit]=(B[q.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(B)}return{add:E,tick:D,mount:H,posts:s}}var Eb=new Map([["cabinet/-1/-1.93/8.52",[-1.48,8.52]],["cabinet/1/1.93/8.52",[1.48,8.52]],["yard/1/10.93/-14.88",[12.28,-14.88]],["southCourt:s:33.1/-1/31.17/18.70",[31.17,16.1]],["southCourt:s:33.1/1/35.03/18.70",[35.03,16.1]],["archiveCourt:n:31.1/-1/33.03/-44.74",[33.03,-42.64]],["archiveCourt:n:31.1/1/29.17/-44.74",[29.17,-42.64]],["chamberCourt/1/67.44/-15.51",[67.44,-17.61]],["upperCourt:n:75.24/-1/77.17/-95.54",[77.17,-92.94]],["upperCourt:n:75.24/1/73.31/-95.54",[73.31,-92.94]],["cross/1/139.04/-22.33",[138.51,-21.8]],["screen/1/242.77/-53.90",[243.3,-54.43]],["shinCourt/-1/242.77/-90.57",[243.3,-90.04]],["shinCourt/1/246.63/-90.57",[246.1,-90.04]],["waitingGarden:e:-131.2/-1/285.78/-129.27",[288.38,-129.27]],["waitingGarden:e:-131.2/1/285.78/-133.13",[288.38,-133.13]],["waitingCourt:e:-124/-1/285.78/-122.07",[287.13,-122.07]],["waitingCourt:e:-124/1/285.78/-125.93",[287.13,-125.93]],["formal-162:-32.900000000000006/-1/160.07/-32.12",[161.55,-33.6]],["formal-162:-32.900000000000006/1/163.93/-32.12",[165.41,-33.6]],["inner-gate/-1/160.07/7.22",[160.07,6.47]],["inner-gate/1/163.93/7.22",[163.93,6.47]],["taihe-gate/-1/160.07/397.22",[160.07,396.47]],["taihe-gate/1/163.93/397.22",[163.93,396.47]],["princes:side-1/1/412.59/111.15",[413.34,111.15]],["princes:side-2/1/435.41/111.15",[434.66,111.15]]]);function k1(n,t,e,i){return Eb.get(`${n}/${t}/${e.toFixed(2)}/${i.toFixed(2)}`)??[e,i]}function G1(n,t){return(e,i,s,r,o,a)=>{let c;for(let[l,h,f]of n){let u=e-l,p=i-f;if(Math.abs(u)>=.9||Math.abs(p)>=.9)continue;let x=u*u+p*p;if(!(x>=.81)&&(c??=t(e,i,s),!(Math.abs(h-c)>=.55))){if(a===s&&Number.isFinite(r)&&Number.isFinite(o)){let _=r-l,m=o-f,g=_*_+m*m;if(g<.81&&x>=g&&Math.abs(h-t(r,o,s))<.55)continue}return!1}}return!0}}var Hd=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function jo(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Hd(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function Qo(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Hd(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Hd(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Pc(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function V1(n){let t=jo(n),e=n.map(s=>Qo(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,h=s-a.x,f=r-a.z,u=h*c+f*l,p=h*l-f*c;return u>=-(a.trimStart?0:.78)-o&&u<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(p)<=Pc(a)+o})}function H1(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var Tb="#38575b",xu="#527875",Wr="#cfb286",rr="#e6d3ac",_u="#b77f6d",Ab="#495975";function Wd(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Ab:Tb,r.fillRect(0,0,i,s);let o=(p,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(p,p,i-p*2,s-p*2)};for(let[p,x,_]of[[4,rr,3],[11,Wr,5],[19,xu,10],[28,_u,4],[33,rr,1.8],[39,Wr,2],[49,rr,1.2]])o(p,x,_);function a(p,x,_,m,g,T=0){r.beginPath(),r.ellipse(p,x,_,m,0,0,Math.PI*2),r.fillStyle=g,r.fill(),T&&(r.strokeStyle=Wr,r.lineWidth=T,r.stroke())}function c(p,x,_,m,g){r.save(),r.translate(p,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-m*.88,-m*.85,-m*.69,-m*1.72,0,-m*1.97),r.bezierCurveTo(m*.76,-m*1.67,m*.8,-m*.67,0,0),r.fillStyle=g,r.fill(),r.lineWidth=1.5,r.strokeStyle=Wr,r.stroke(),r.beginPath(),r.moveTo(0,-m*.4),r.quadraticCurveTo(m*.13,-m,m*.025,-m*1.65),r.strokeStyle=rr,r.lineWidth=1,r.stroke(),r.restore()}function l(p,x,_){for(let m=0;m<8;m++)c(p,x,m*Math.PI/4,_,[rr,xu,_u,xu][m%4]);for(let m=0;m<6;m++)c(p,x,m*Math.PI/3+.15,_*.63,m%2?_u:Wr);a(p,x,_*.24,_*.24,Wr,1.7),a(p,x,_*.1,_*.1,rr)}function h(p,x,_,m=1){r.save(),r.translate(p,x),r.rotate(_),r.scale(m,m),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Wr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,xu),c(55,4,2.4,10,_u),c(23,23,2.2,10,rr),r.restore()}let f=(p,x,_,m,g=23)=>{r.beginPath(),r.roundRect(p,x,_,m,[g,g,g,g]),r.strokeStyle=rr,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),h(136,128,-.18,1.7),h(i-136,128,Math.PI+.18,1.7),h(239,120,.72,.92),h(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let p of[70,i-70])for(let x of[81,s-81])l(p,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let p=0;p<4;p++){let x=p*Math.PI/2;h(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let p of[75,437])for(let x of[75,437])l(p,x,12)}for(let p=0;p<11e3;p++){let x=Math.sin(p*51.41+4.2)*9754.012%1,_=Math.sin(p*13.8+9)*5347.58%1;r.fillStyle=p%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(_)*s,p%4*.52+.36,p%3*.65+.55)}let u=new un(e);return u.colorSpace=Pe,u.anisotropy=4,u}function Cb(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let h=a-r,f=c-o,u=Math.hypot(h,f);if(u<5e-4)return;let p=-f/u,x=h/u,_=5,m=(g,T,v)=>{let b=g*2*Math.PI/_;return[T+p*l*Math.cos(b),v+x*l*Math.cos(b),l*Math.sin(b)]};for(let g=0;g<_;g++)t(m(g,r,o),m(g+1,r,o),m(g,a,c),m(g+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let h=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(h)),a*.14+.153*Math.sin(h)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ge;return s.setAttribute("position",new xe(n,3)),s.computeVertexNormals(),s}function W1({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=Wd(!0),c=Wd(),l=Wd(!1,!0),h=[c,l].map(C=>i("#eadcc4",C,.83,.03,{emissive:"#d6c6ab",emissiveMap:C,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),u=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),p=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=i("#b7b7a3",r,.9),m=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),g=i("#9f826b",s,.86),T=Cb();function v(C,R,P,S,E,D=3.35,{trim:H=!0,steps:B=!0,blush:q=!1}={}){let V=Math.hypot(P-C,S-R);if(V<2.1)return;let X=Math.atan2(R-S,P-C),et=Math.cos(X),J=Math.sin(X),ct=(ft,xt)=>[C+et*ft+J*xt,R-J*ft+et*xt],ht=(ft,xt,Bt,lt,Ht,Zt,$t)=>{let[ce,Se]=ct(ft,Bt);n(ce,xt,Se,lt,Ht,Zt,$t,X)},bt=Math.max(1,Math.ceil(V/2.83)),Et=V/bt,Nt=E*2;for(let ft=0;ft<bt;ft++){let xt=(ft+.5)*Et;ht(xt,D-.032,0,Et-.062,.053,Nt-.08,h[ft%2]),ht(ft*Et+.046,D-.13,0,.146,.212,Nt+.12,x),ht(ft*Et+.046,D-.237,0,.093,.037,Nt+.1,m);for(let Bt of[-1,1]){let lt=Bt*(E-.094),Ht=Math.min(.59,(Et-.35)*.27);ht(xt,D-.2,lt,Et-.17,.225,.07,f);for(let Zt of[-1,1])ht(xt+Zt*(Et*.5-.176),D-.36,lt,.103,.38,.2,p),ht(xt+Zt*(Et*.5-.176),D-.503,lt,.168,.085,.23,m);if(H)for(let Zt of[-1,0,1]){let[$t,ce]=ct(xt+Zt*Ht,lt);t($t,D-.495,ce,Ht*.89,.158,.52,m,X,T)}}}for(let ft of[-1,1]){let xt=ft*(E+.006);ht(V/2,D-.087,xt,V-.08,.075,.103,m),ht(V/2,D-.34,xt,V-.1,.076,.112,q?u:x),H&&ht(V/2,D-.598,xt,V-.16,.053,.088,g)}}function b(C,R,P=3.38,S=!1){n(C,.133,R,.39,.244,.39,_),e(C,(P+.24)*.5,R,.124,P-.24,S?p:u),n(C,P-.16,R,.31,.167,.35,x),n(C,P-.035,R,.39,.085,.42,m)}function N(C,R,P,S,E=3.35){let D=Math.min(P-.21,1.56),H=2*D;n(C,E-.032,R,H,.053,H,h[0]);for(let[B,[q,V,X]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(C+q*D,E-.084,R+V*D,H+.07,.08,.105,m,X),!S[B]){n(C+q*(P-.22),E-.18,R+V*(P-.22),2*P-.43,.22,.11,f,X);for(let et of[-1,0,1])t(C+q*(P-.25)+V*et*.67,E-.37,R+V*(P-.25)-q*et*.67,.61,.151,.48,m,X,T)}}return{segment:v,column:b,corner:N,finish:{stone:[_],red:[u],wood:[g],cool:[p,x],paint:[...h,f,m]}}}function X1({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,m,g)=>s[x].push(..._,...m,...g),o=(x,_,m,g,T)=>{r(x,_,m,g),r(x,g,m,T)},a=Math.PI*2,c=(x,_,m)=>[Math.cos(_)*x,m,Math.sin(_)*x];function l(x,_,m=6,g=Math.PI/6){for(let T=1;T<_.length;T++)for(let v=0;v<m;v++){let b=v*a/m+g,N=(v+1)*a/m+g,[C,R]=_[T-1],[P,S]=_[T];o(x,c(R,b,C),c(S,b,P),c(R,N,C),c(S,N,P))}for(let[T,[v,b]]of _.entries())if(T===0||T===_.length-1)for(let N=0;N<m;N++){let C=c(b,N*a/m+g,v),R=c(b,(N+1)*a/m+g,v);T===0?r(x,[0,v,0],C,R):r(x,[0,v,0],R,C)}}function h(x,_,m,g,T=5){let v=m.map((D,H)=>D-_[H]),b=Math.hypot(...v);if(b<1e-4)return;for(let D=0;D<3;D++)v[D]/=b;let N=Math.abs(v[1])<.9?[0,1,0]:[1,0,0],C=(D,H)=>[D[1]*H[2]-D[2]*H[1],D[2]*H[0]-D[0]*H[2],D[0]*H[1]-D[1]*H[0]],R=C(v,N),P=Math.hypot(...R);for(let D=0;D<3;D++)R[D]/=P;let S=C(v,R),E=(D,H)=>H.map((B,q)=>B+g*(R[q]*Math.cos(D*a/T)+S[q]*Math.sin(D*a/T)));for(let D=0;D<T;D++)o(x,E(D,_),E(D+1,_),E(D,m),E(D+1,m))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,m=(x+1)*a/6+Math.PI/6;h("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let g=(T,v)=>{let b=c(f,_,v),N=c(f,m,v),C=b.map((R,P)=>R+(N[P]-R)*T);return C[0]*=1.006,C[2]*=1.006,C};for(let[T,v]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let b=(T+v)/2;h("metal",g(T,2.84),g(b,2.97),.009,4),h("metal",g(b,2.97),g(v,2.84),.009,4),h("metal",g(T,2.84),g(b,2.74),.009,4),h("metal",g(b,2.74),g(v,2.84),.009,4)}for(let[T,v,b]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])h("metal",g(T,2.24),g(T,b),.009,4),h("metal",g(T,b),g(v,2.24),.009,4);for(let[T,v,b,N]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])h("gold",c(b,_,T),c(N,_+.12,v),.049),h("metal",c(b-.014,_,T+.022),c(N-.017,_+.12,v+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,m=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let g=1;g<m.length;g++){let[T,v]=m[g],[b,N]=m[g-1];h("gold",c(b,_,N),c(T,_,v),g<4?.031:.034,6)}}let u={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},p=Object.entries(s).map(([x,_])=>{let m=new Ge,g=[];for(let T=0;T<_.length;T+=3)g.push(_[T]+_[T+2],_[T+1]);return m.setAttribute("position",new xe(_,3)),m.setAttribute("uv",new xe(g,2)),m.computeVertexNormals(),[m,u[x]]});return(x,_,m=0)=>{for(let[g,T]of p)n(x,m,_,.86,.86,.86,T,0,g)}}function q1({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,u,p,x,_)=>i[f].push(...u,...p,...x,...x,...p,..._),r=(f,u,p)=>[Math.cos(u)*f,p,Math.sin(u)*f],o=Math.PI*2;function a(f,u,p=6,x=Math.PI/6){for(let _=1;_<u.length;_++)for(let m=0;m<p;m++){let g=m*o/p+x,T=(m+1)*o/p+x,[v,b]=u[_-1],[N,C]=u[_];s(f,r(b,g,v),r(C,g,N),r(b,T,v),r(C,T,N))}}function c(f,u,p,x,_=5){let m=p.map((P,S)=>P-u[S]),g=Math.hypot(...m);if(g<1e-4)return;for(let P=0;P<3;P++)m[P]/=g;let T=Math.abs(m[1])<.9?[0,1,0]:[1,0,0],v=(P,S)=>[P[1]*S[2]-P[2]*S[1],P[2]*S[0]-P[0]*S[2],P[0]*S[1]-P[1]*S[0]],b=v(m,T),N=Math.hypot(...b);for(let P=0;P<3;P++)b[P]/=N;let C=v(m,b),R=(P,S)=>S.map((E,D)=>E+x*(b[D]*Math.cos(P*o/_)+C[D]*Math.sin(P*o/_)));for(let P=0;P<_;P++)s(f,R(P,u),R(P+1,u),R(P,p),R(P+1,p))}for(let f=0;f<5;f++)for(let u=0;u<8;u++){let p=u*o/8,x=(u+1)*o/8,_=m=>[f%2?0:Math.cos(m)*.018,-.028-f*.049+Math.sin(m)*.033,f%2?Math.cos(m)*.018:0];c("frame",_(p),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let u=f*o/6+Math.PI/6,p=(f+1)*o/6+Math.PI/6;c("frame",r(.289,u,-.967),r(.324,u,-.353),.023),c("gilt",r(.313,u,-.94),r(.345,u,-.389),.0085);let x=(b,N,C=.324)=>{let R=r(C,u,N),P=r(C,p,N);return R.map((S,E)=>S+(P[E]-S)*b)};for(let[b,N]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let C=(b+N)*.5;c("gilt",x(b,-.345),x(C,-.306),.006,4),c("gilt",x(C,-.306),x(N,-.345),.006,4),c("gilt",x(b,-.96),x(C,-.919,.296),.006,4),c("gilt",x(C,-.919,.296),x(N,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let b=1;b<_.length;b++)c("gilt",r(_[b-1][0],u,_[b-1][1]),r(_[b][0],u,_[b][1]),.015,5);let[m,g,T]=r(.423,u,-.383),v=b=>[m,b,T];c("thread",v(g),v(-1.04),.007,5),c("gilt",v(-.735),v(-.695),.015,6),c("thread",v(-.891),v(-.73),.022,6),c("gilt",v(-1.022),v(-.985),.015,6),c("thread",v(-1.283),v(-1.015),.023,8);for(let b=0;b<5;b++)c("thread",[m+Math.cos(b*o/5)*.021,-1.272,T+Math.sin(b*o/5)*.021],[m+Math.cos(b*o/5)*.024,-1.309,T+Math.sin(b*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},h=Object.entries(i).map(([f,u])=>{let p=new Ge,x=[];for(let _=0;_<u.length;_+=3)x.push(u[_]+u[_+2],u[_+1]);return p.setAttribute("position",new xe(u,3)),p.setAttribute("uv",new xe(x,2)),p.computeVertexNormals(),[p,l[f]]});return(f,u,p=3.98)=>{for(let[x,_]of h)n(f,p,u,.89,.89,.89,_,0,x)}}var Rb={paving:["paving","#b0a695","#898478",.59,.88,4.9],stone:["stone","#b1a08a","#938f87",.47,.84,2.1],plaster:["limewash","#c6b7a3","#b29e8a",.67,.95,3.8],oxide:["limewash","#a46b55","#b29e8a",.42,.9,3.8],lacquer:["lacquer","#946057","#876a58",.46,.75,2.7],timber:["lacquer","#745e4c","#876a58",.41,.84,3.1],coolWood:["lacquer","#657974","#876a58",.24,.84,2.5],slate:["ceramic","#66706e","#707d7c",.48,.76,2.9],glazed:["ceramic","#bb914e","#707d7c",.3,.65,2.5]},Y1={day:{sky:["#8e9db0","#b1b8bd","#d3c5ae","#a19588","#686878"],fog:"#adb0b3",hemi:"#eee5d8",ground:"#938270",sun:"#fff0cd",ambient:"#e9d4bf",power:1.75,hemiPower:1.43,ambientPower:.26,near:.58,exposure:1.12,lamp:.18,guard:[.96,.935,.912],sunAt:[-15,24,12],plant:"#b9b6a4"},dusk:{sky:["#626a8a","#8d8193","#e5b29a","#9b7c88","#53566d"],fog:"#8c8190",hemi:"#ddd0d6",ground:"#76636e",sun:"#ffc58e",ambient:"#b8a7b9",power:1.28,hemiPower:1.13,ambientPower:.22,near:.47,exposure:1.12,lamp:.59,guard:[.87,.8,.83],sunAt:[-17,12,8],plant:"#9892a2"},night:{sky:["#233251","#3a4965","#68708b","#4a4b67","#353950"],fog:"#475670",hemi:"#aab9da",ground:"#675f72",sun:"#a0afd2",ambient:"#c0b9d1",power:.56,hemiPower:.87,ambientPower:.21,near:.38,exposure:1.16,lamp:1,guard:[.7,.74,.85],sunAt:[-12,21,10],plant:"#777e99"}},Pb={plaza:1,royal:.9,ladies:.54,residence:.48,garden:.27,service:0},Ui=1024,Ib=Math.PI*2,Xr=(n,t)=>(n-t.x0)*Ui/(t.x1-t.x0),qr=(n,t)=>(n-t.z0)*Ui/(t.z1-t.z0);function Xd(n,t,e,i,s=0){n.fillStyle=i,n.fillRect(Xr(e.x0-s,t),qr(e.z0-s,t),Xr(e.x1+s,t)-Xr(e.x0-s,t),qr(e.z1+s,t)-qr(e.z0-s,t))}function zb({bounds:n,grounds:t,legacyCover:e=[],extra:i=[],lamps:s=[]}){let r=document.createElement("canvas");r.width=r.height=Ui;let o=r.getContext("2d",{willReadFrequently:!0});o.fillStyle="rgb(0,0,85)",o.fillRect(0,0,Ui,Ui);for(let f of[...i,...t.courts]){let u=Math.round((Pb[f.style]??.36)*255);Xd(o,n,f.b,`rgb(0,0,${u})`,1.5)}o.globalCompositeOperation="lighter";let a=jo(t.galleries);for(let f of a.values())Xd(o,n,{x0:f.x-f.r,z0:f.z-f.r,x1:f.x+f.r,z1:f.z+f.r},"rgb(187,0,0)");for(let f of t.galleries){let u=Qo(f,a);if(u.L<.56)continue;let p=(u.a-u.x)/u.L,x=(u.b-u.z)/u.L,_=Pc(u),m=u.trimStart?0:.73,g=u.trimEnd?0:.73,T=[[u.x-p*m-x*_,u.z-x*m+p*_],[u.a+p*g-x*_,u.b+x*g+p*_],[u.a+p*g+x*_,u.b+x*g-p*_],[u.x-p*m+x*_,u.z-x*m-p*_]];o.fillStyle="rgb(187,0,0)",o.beginPath();for(let[v,[b,N]]of T.entries())o[v?"lineTo":"moveTo"](Xr(b,n),qr(N,n));o.closePath(),o.fill()}for(let f of e)Xd(o,n,f,"rgb(173,0,0)");for(let[f,u,p,x=1]of s){let _=Xr(f,n),m=qr(u,n),g=Xr(f+p,n)-_,T=qr(u+p,n)-m;o.save(),o.translate(_,m),o.scale(g,T);let v=o.createRadialGradient(0,0,0,0,0,1);v.addColorStop(0,`rgba(0,239,0,${x})`),v.addColorStop(.38,`rgba(0,168,0,${x*.72})`),v.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=v,o.beginPath(),o.arc(0,0,1,0,Ib),o.fill(),o.restore()}let c=o.getImageData(0,0,Ui,Ui).data,l=new un(r);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=di,l.magFilter=di;function h(f,u){let p=Math.max(0,Math.min(Ui-1.00001,Xr(f,n)-.5)),x=Math.max(0,Math.min(Ui-1.00001,qr(u,n)-.5)),_=Math.floor(p),m=Math.floor(x),g=p-_,T=x-m,v=(m*Ui+_)*4;return[0,1,2].map(b=>((c[v+b]*(1-g)+c[v+4+b]*g)*(1-T)+(c[v+Ui*4+b]*(1-g)+c[v+Ui*4+4+b]*g)*T)/255)}return{texture:l,sample:h}}function Lb(n){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);for(let[a,c]of[0,.28,.49,.59,1].entries())i.addColorStop(c,n.sky[a]);e.fillStyle=i,e.fillRect(0,0,512,256);let s=174,r=()=>(s=1664525*s+1013904223>>>0)/4294967296;for(let a=0;a<130;a++){let c=r()*512,l=56+r()*74,h=16+r()*53,f=e.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,a%5?"#fff3df08":"#75839c13"),f.addColorStop(1,"#ffffff00"),e.save(),e.translate(c,l),e.scale(h,2+r()*7),e.fillStyle=f,e.fillRect(-1,-1,2,2),e.restore()}let o=new un(t);return o.colorSpace=Pe,o.mapping=ir,o}function Z1(n,t,e,i,{phase:s="day",enabled:r=!0}={}){let o=Y1[s]??Y1.day,a={value:0},c={value:o.lamp},l={value:null},h={value:new Be},f=new Map,u=[],p=e.querySelector("#finish-compare"),x=r,_=!1,m=null,g=null,T=null,v=null,b=[.84,.81,.82],N=new Map;function C(V,X){for(let et of X.flat().filter(Boolean))f.has(et)||f.set(et,V)}function R(V){V&&!u.some(X=>X[0]===V)&&u.push([V,V.emissiveIntensity])}function P(V,X,et){let J=Rb[X],ct=J??["paving","#ffffff","#898478",0,.86,5],ht=V.onBeforeCompile;V.onBeforeCompile=function(bt,Et){ht&&ht.call(V,bt,Et),Object.assign(bt.uniforms,{courtActive:a,courtLampPower:c,courtField:l,courtBounds:h,courtColor:{value:new Rt(ct[1])},courtReference:{value:new Rt(ct[2])},courtDetail:{value:et[ct[0]]},courtValues:{value:new Q(ct[3],ct[4],1/ct[5])},courtRole:{value:X==="plaster"||X==="oxide"?1:X==="paving"?2:X==="grass"?3:0}}),bt.vertexShader=`varying vec3 vCourtWorld;
`+bt.vertexShader.replace("#include <project_vertex>",`
    vec4 cw = vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      cw = instanceMatrix*cw;
    #endif
    vCourtWorld=(modelMatrix*cw).xyz;
    #include <project_vertex>`),bt.fragmentShader=`varying vec3 vCourtWorld; uniform float courtActive,courtLampPower,courtRole; uniform vec4 courtBounds; uniform vec3 courtColor,courtReference,courtValues; uniform sampler2D courtDetail,courtField; vec3 courtFieldValue;
`+bt.fragmentShader,bt.fragmentShader=bt.fragmentShader.replace("#include <map_fragment>",`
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
    }`),bt.fragmentShader=bt.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    if(courtActive>0.5&&courtValues.x>0.001)roughnessFactor=mix(roughnessFactor,courtValues.y,courtValues.x);`),bt.fragmentShader=bt.fragmentShader.replace("#include <opaque_fragment>",`
    if(courtActive>0.5){
      float shade=courtFieldValue.r*(1.0-smoothstep(2.4,4.4,vCourtWorld.y));
      float hearth=courtFieldValue.g*courtLampPower;
      outgoingLight*=mix(vec3(1.),vec3(.73,.76,.80),shade);
      outgoingLight+=diffuseColor.rgb*vec3(.32,.20,.095)*hearth;
    }
    #include <opaque_fragment>`)},V.customProgramCacheKey=()=>"palace-finish-registered-v1",V.needsUpdate=!0}function S(){if(!g||!_)return;a.value=x?1:0,e.dataset.palaceFinish=x?"ready":"original",p&&(p.setAttribute("aria-pressed",String(x)),p.textContent=x?"\u041D\u043E\u0432\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435":"\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435");let{hemi:V,ambient:X,moon:et,interior:J,warm:ct,outdoor:ht}=g,bt=o;if(x){t.background=v,t.fog.color.set(bt.fog),n.toneMappingExposure=bt.exposure,V.color.set(bt.hemi),V.groundColor.set(bt.ground),V.intensity=bt.hemiPower,X.color.set(bt.ambient),X.intensity=bt.ambientPower,et.color.set(bt.sun),et.intensity=bt.power,J.intensity=bt.near,ct.intensity=bt.near*.69,ht.intensity=0;for(let[Et,Nt]of u)Et.emissiveIntensity=Nt*(.25+.85*bt.lamp)}else{t.background=T.bg,t.fog.color.copy(T.fog),n.toneMappingExposure=T.exposure;for(let[Nt,{color:ft,ground:xt,power:Bt}]of Object.entries(T.lights)){let lt=g[Nt];lt.color.copy(ft),xt&&lt.groundColor.copy(xt),lt.intensity=Bt}ht.intensity=e.dataset.groundsZone?.84:0,et.position.copy(T.sunPosition),et.target.position.copy(T.sunTarget);let Et=et.shadow.camera;Object.assign(Et,T.shadow),Et.updateProjectionMatrix(),et.target.updateMatrixWorld(!0),n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0);for(let[Nt,ft]of u)Nt.emissiveIntensity=ft}D=null}async function E(V,X){g=X,T={bg:t.background,fog:t.fog.color.clone(),exposure:n.toneMappingExposure,sunPosition:g.moon.position.clone(),sunTarget:g.moon.target.position.clone(),shadow:Object.fromEntries(["left","right","bottom","top","near","far"].map(et=>[et,g.moon.shadow.camera[et]])),lights:Object.fromEntries(Object.entries(g).map(([et,J])=>[et,{color:J.color.clone(),ground:J.groundColor?.clone(),power:J.intensity}]))},e.dataset.palaceFinish="loading";try{let et=Object.fromEntries(await Promise.all(["paving","stone","limewash","lacquer","ceramic"].map(async ct=>{let ht=await i.loadAsync("./textures/guard-pilot/"+ct+".webp");return ht.colorSpace=Pe,ht.wrapS=ht.wrapT=qn,ht.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),[ct,ht]})));m=zb(V),l.value=m.texture;let J=V.bounds;h.value.set(J.x0,J.z0,1/(J.x1-J.x0),1/(J.z1-J.z0));for(let[ct,ht]of f)P(ct,ht,et);v=Lb(o),_=!0,S(),e.dataset.palaceMaterialCount=String(f.size),e.dataset.palaceLightPhase=s,p&&new URLSearchParams(location.search).get("preview")==="finish"&&(p.hidden=!1,p.onclick=()=>{x=!x,S()})}catch(et){e.dataset.palaceFinish="fallback",console.warn("Palace surfaces kept in their original finish.",et)}}let D=null;function H(V,X){if(!_||!x)return;let et=g.moon,J=Math.round(V/10)*10,ct=Math.round(X/10)*10;if(D?.[0]===J&&D?.[1]===ct)return;D=[J,ct];let[ht,bt,Et]=o.sunAt;if(et.position.set(J+ht,bt,ct+Et),et.target.position.set(J,0,ct),et.target.updateMatrixWorld(!0),n.shadowMap.enabled){let Nt=et.shadow.camera;Nt.left=-17,Nt.right=17,Nt.bottom=-17,Nt.top=17,Nt.near=.5,Nt.far=57,Nt.updateProjectionMatrix(),n.shadowMap.needsUpdate=!0}}function B(V,X){if(!_||!x)return b;let et=V+":"+X;if(N.has(et))return N.get(et);let[J,ct]=m.sample(V,X),ht=ct*o.lamp,bt=o.guard.map((Et,Nt)=>Math.min(1.15,Et*(1-J*[.235,.218,.193][Nt])+ht*[.26,.15,.06][Nt]));return N.set(et,bt),bt}function q(){return _&&x?o.plant:"#b7bcc5"}return{register:C,fixture:R,start:E,update:H,tone:B,plantColor:q,isActive:()=>_&&x}}var Ni=Math.PI*2,ei=2.399963,qd=[new Rt("#736451"),new Rt("#7e6a56"),new Rt("#6d5f50"),new Rt("#80705f")],Db=[new Rt("#364c34"),new Rt("#516645"),new Rt("#627250"),new Rt("#455940"),new Rt("#344632"),new Rt("#757c52")],d4=[new Rt("#374f46"),new Rt("#4c6250"),new Rt("#536c56"),new Rt("#3c5647"),new Rt("#30473d")],Yd=[new Rt("#4b6141"),new Rt("#697b48"),new Rt("#566a44"),new Rt("#768455")],Ub=[new Rt("#a96375"),new Rt("#c78191"),new Rt("#e0b0af"),new Rt("#c77b8b")],Nb=[new Rt("#606c50"),new Rt("#738258"),new Rt("#57684c"),new Rt("#8c8d60")],At=(n,t,e)=>new Q(n,t,e),Fb=(n,t,e)=>n+(t-n)*e,Zd=(n,t,e)=>n.clone().lerp(t,e);function ji(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function or(n){let t=n|0;return()=>ji(++t)}var J1=[0,0],$1=[0,1],K1=[1,0],Ob=[1,1],Rs=class{constructor(){this.p=[],this.c=[],this.uv=[]}tri(t,e,i,s=Db[0],r=1,o=J1,a=$1,c=K1){this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z),this.uv.push(...o,...a,...c);for(let l=0;l<3;l++)this.c.push(s.r*r,s.g*r,s.b*r)}quad(t,e,i,s,r,o=1,a=J1,c=$1,l=K1,h=Ob){this.tri(t,e,i,r,o,a,c,l),this.tri(i,e,s,r,o,l,c,h)}geom(t=!1){let e=new Ge;if(e.setAttribute("position",new xe(this.p,3)),e.setAttribute("color",new xe(this.c,3)),e.setAttribute("uv",new xe(this.uv,2)),e.computeVertexNormals(),t){let i=e.getAttribute("normal"),s=new Map,r=[];for(let o=0;o<i.count;o++){let a=this.p.slice(3*o,3*o+3).map(c=>Math.round(c*1e5)).join(",");s.has(a)||s.set(a,At(0,0,0)),s.get(a).add(At(i.getX(o),i.getY(o),i.getZ(o))),r.push(a)}for(let o=0;o<i.count;o++){let a=s.get(r[o]).clone().normalize().multiplyScalar(.82);a.addScaledVector(At(i.getX(o),i.getY(o),i.getZ(o)),.18).normalize(),i.setXYZ(o,a.x,a.y,a.z)}i.needsUpdate=!0}return e.computeBoundingBox(),e.computeBoundingSphere(),e}};function Bb(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=or(321);t.lineCap="round";for(let s=0;s<39;s++){let r=(s+.6)/40,o=229-193*r,a=s%3*.74;for(let c of[-1,1]){let l=(29+25*Math.sin(r*Math.PI)-r*18)*(.68+.44*e()),h=64+c*(7+e()*l),f=o-6-e()*(22+22*r),u=Math.floor(192+60*e());t.strokeStyle=`rgba(${u},${u},${Math.round(u*.94)},${.42+e()*.56})`,t.lineWidth=1.36+e()*1.5,t.beginPath(),t.moveTo(64+c*e()*4,o+a),t.quadraticCurveTo(64+c*l*.62,o-4,h,f),t.stroke()}}t.strokeStyle="rgba(151,141,108,.94)",t.lineWidth=1.6,t.beginPath(),t.moveTo(64,239),t.quadraticCurveTo(67,132,64,27),t.stroke();let i=new un(n);return i.colorSpace=Pe,i.anisotropy=4,i}function $d(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=or(333);t.fillStyle="#eee6d4",t.fillRect(0,0,n.width,n.height);for(let s=0;s<360;s++){let r=e()*128,o=e()*256,a=8+e()*46;t.strokeStyle=s%4?"#5e4d3852":"#fff9e88a",t.lineWidth=.25+e()*1.55,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+(e()-.5)*5,o+a*.32,r+(e()-.5)*5,o+a*.73,r+(e()-.5)*4,o+a),t.stroke()}let i=new un(n);return i.colorSpace=Pe,i.wrapS=i.wrapT=qn,i.anisotropy=4,i}function ta(n,t,e,i,s,r=qd){let o=t.at(-1).clone().sub(t[0]).normalize(),a=Math.abs(o.y)>.8?At(0,0,1):At(0,1,0),c=[];for(let l=0;l<t.length;l++){let h=t[Math.min(t.length-1,l+1)].clone().sub(t[Math.max(0,l-1)]).normalize(),f=h.clone().cross(a).normalize(),u=h.clone().cross(f).normalize();c.push(Array.from({length:i},(p,x)=>{let _=x*Ni/i,m=e[l]*(.86+.25*ji(s*17+x*11+(l?s:0)));return t[l].clone().addScaledVector(f,m*Math.cos(_)).addScaledVector(u,m*Math.sin(_))}))}for(let l=0;l<c.length-1;l++)for(let h=0;h<i;h++){let f=(h+1)%i,u=r[(s+h*3)%r.length],p=.83+.24*ji(s+h*5),x=h/i,_=(h+1)/i,m=t[l].y*.53,g=t[l+1].y*.53;n.quad(c[l][h],c[l][f],c[l+1][h],c[l+1][f],u,.96+.1*(p-.85),[x,m],[_,m],[x,g],[_,g])}for(let l=0;l<i;l++)n.tri(c.at(-1)[l],c.at(-1)[(l+1)%i],t.at(-1),r[0],.78)}function j1(n,t,e,i,s,r,o,a,c=!1){let l=a?6:3;for(let h=0;h<l;h++){let f=i+h*ei+.41*o(),u=Math.cos(f),p=Math.sin(f),x=e*(.48+o()*.68),_=x*(.12+o()*.18),m=t.x+(o()-.5)*e*.35,g=t.y+(o()-.56)*e*.3,T=t.z+(o()-.5)*e*.35,v=x*(.13+o()*.29),b=s[Math.floor(o()*s.length)],N=At(m-u*x*.21,g-v*.28,T-p*x*.21),C=At(m+u*x*.38,g+v*.32,T+p*x*.38),R=At(m+u*x,g+v,T+p*x);if(c){let P=_*1.46,S=(o()-.5)*P*.93,E=At(N.x-p*P*.44,N.y+S*.3,N.z+u*P*.44),D=At(N.x+p*P*.44,N.y-S*.3,N.z-u*P*.44),H=At(C.x-p*P,C.y+S,C.z+u*P),B=At(C.x+p*P,C.y-S,C.z-u*P),q=At(R.x-p*P*.63,R.y+S*.4,R.z+u*P*.63),V=At(R.x+p*P*.63,R.y-S*.4,R.z-u*P*.63);n.quad(E,D,H,B,b,r,[0,0],[1,0],[0,.49],[1,.49]),n.quad(H,B,q,V,b,r,[0,.49],[1,.49],[0,1],[1,1])}else n.quad(N,At(C.x-p*_,C.y-.032,C.z+u*_),At(C.x+p*_,C.y+.018,C.z-u*_),R,b,r),a&&n.tri(N,At(C.x-p*_*.16,C.y+_*.93,C.z+u*_*.16),R,b,r*1.1)}}function kb(n,t,e,i,s,r,o,a,c=!1){let l=or(o),h=a?c?28:25:c?11:10;for(let f=0;f<h;f++){let u=f*ei+l()*.7,p=2*l()-1,x=Math.pow(l(),.33),_=Math.sqrt(1-p*p)*x,m=At(t.x+e*Math.cos(u)*_,t.y+i*p*x,t.z+s*Math.sin(u)*_),g=(.155+.25*l())*Math.sqrt(e*s)*1.5;j1(n,m,g,u,r,.82+.31*((p+1)*.5),l,a,c)}}function Jd(n,t,e,i,s,r,o,a=!1){let c=or(r),l=o?8:5,h=new Rt(a?"#c3d6c6":"#d7dbc5"),f=new Rt("#e5dfc9");for(let u=0;u<l;u++){let p=u*ei+c()*.8,x=Math.cos(p),_=Math.sin(p),m=u===0?0:Math.sqrt(u/l)*(.69+c()*.24),g=t.x+e*x*m,T=t.y+(c()-.53)*i*1.14,v=t.z+s*_*m,b=e*(.51+c()*.32),N=(a?.74:.61)*s*(.52+c()*.51),C=.4+c()*.49,R=-_,P=x,S=i*(.23+c()*.28),E=4,D=3,H=h.clone().lerp(f,.15+.46*c()),B=[];for(let q=0;q<=D;q++){let V=q/D,X=V*2-1;for(let et=0;et<=E;et++){let J=et/E,ct=J*2-1,ht=(1-ct*ct)*S+Math.sin(et*1.77+u*3.1)*.025;B.push([At(g+x*b*ct+R*N*X*Math.cos(C),T+N*X*Math.sin(C)+ht,v+_*b*ct+P*N*X*Math.cos(C)),[u%2?J:1-J,V]])}}for(let q=0;q<D;q++)for(let V=0;V<E;V++){let X=q*(E+1)+V,[et,J]=B[X],[ct,ht]=B[X+1],[bt,Et]=B[X+E+1],[Nt,ft]=B[X+E+2];n.quad(et,ct,bt,Nt,H,.85+.14*Math.sin(u+r),J,ht,Et,ft)}}}function Q1(n){let t=or(n),e=(t()<.5?-1:1)*(.35+t()*.43),i=(t()-.5)*.51,s=[At(0,-.074,0),At(.07*e,.37,.025),At(.25*e,1.1,.18*i),At(-.22*e,1.83,-.27*i),At(.42*e,2.5,i*.56),At(.91*e,3.1,i*.9),At(.65*e,3.62,i),At(.58*e,3.84,i*.76)],r=[],o=[];for(let a=0;a<9;a++){let c=2+Math.min(4,Math.floor(a*.62)),l=s[c].clone(),h=a*ei+n*.061+(t()-.5)*.55,f=Math.cos(h),u=Math.sin(h),p=Fb(2.07,.75,a/8)*(.74+t()*.36),x=.29+t()*.54,_=At(l.x+f*p*.33,l.y+.13,l.z+u*p*.26),m=At(l.x+f*p*.75,l.y+x*.54,l.z+u*p*.68),g=At(l.x+f*p,l.y+x,l.z+u*p);r.push({pts:[l,_,m,g],r:[.105-a*.0075,.074-a*.005,.037,.009]});for(let T=0;T<4;T++){let v=Zd(_,g,.3+T*.17),b=h+(T%2?1:-1)*(.42+t()*.98),N=.27+t()*.54,C=At(v.x+Math.cos(b)*N,v.y+.14+t()*.25,v.z+Math.sin(b)*N);T%2===0&&r.push({pts:[v,Zd(v,C,.56),C],r:[.031,.02,.005]}),o.push({p:C,rx:.41+t()*.31,ry:.15+t()*.19,rz:.35+t()*.26})}}return o.push({p:At(.56*e,3.94,i),rx:.63,ry:.27,rz:.6}),{pts:s,arms:r,caps:o}}function tg(n,t){let e=new Rs,i=new Rs,s=Q1(n);ta(e,s.pts,[.255,.204,.167,.136,.111,.075,.042,.016],t?9:5,n);for(let r=0;r<5;r++){let o=r*Ni/5+ji(n)*Ni,a=.43+ji(r+n)*.35,c=At(Math.cos(o)*a,-.025,Math.sin(o)*a);ta(e,[At(0,.27,0),Zd(At(0,.28,0),c,.58),c],[.14,.074,.012],t?6:3,n+r)}for(let[r,o]of s.arms.entries())(t||r%3===0)&&ta(e,o.pts,o.r,t?6:4,n+r);for(let[r,o]of s.caps.entries())Jd(i,o.p,o.rx,o.ry,o.rz,n*81+r*19,t);return[e.geom(t),i.geom()]}function Gb(n,t){let e=new Rs,i=new Rs,s=or(n),r=(s()-.5)*.49,o=[At(0,-.055,0),At(.045,.76,0),At(r*.53,1.8,.09),At(r*.97,3.14,-.07),At(r,4.35,-.1)];ta(e,o,[.2,.16,.115,.07,.009],t?8:5,n);for(let a=0;a<9;a++){let c=1.05+a*.36,l=Math.pow(1-a/9,.69),h=a<6?4:3;for(let f=0;f<h;f++){let u=a*ei+f*Ni/h+n*.06,p=(.26+s()*.27)*l,x=Math.cos(u),_=Math.sin(u),m=At(r*(.3+a*.08)+p*x,c+(s()-.5)*.22,p*_);ta(e,[At(r*(.3+a*.08),c-.22,0),m],[.045*l+.014,.008],4,n+f+a),Jd(i,m,.32+.44*l,.37+.17*l,.27+.36*l,n*92+a*77+f*23,t,!0)}}return Jd(i,At(r,4.23,-.1),.28,.34,.28,n*65,t,!0),[e.geom(t),i.geom()]}function Vb(n,t){let e=new Rs,i=or(t);if(n==="shrub")for(let s=0;s<7;s++){let r=s*ei,o=s*.058;kb(e,At(Math.cos(r)*o,.23+i()*.22,Math.sin(r)*o),.22,.19,.24,Yd,s*98+t,!0)}else{let s=n==="flower";for(let r=0;r<(s?7:11);r++){let o=r*ei,a=.055+.2*i(),c=Math.cos(o)*a,l=Math.sin(o)*a,h=(s?.32:.126)+i()*(s?.32:.16),f=Math.cos(o),u=Math.sin(o),p=.012+i()*.013,x=At(c,0,l),_=At(c+f*h*.26,h*.56,l+u*h*.26),m=At(c+f*h*.48,h,l+u*h*.48);if(e.quad(x,At(_.x-u*p,_.y,_.z+f*p),At(_.x+u*p,_.y,_.z-f*p),m,Nb[r%4]),s){j1(e,_,.14,o,Yd,.91,i,!1);for(let g=0;g<6;g++){let T=g*Ni/6+o,v=.035+i()*.025,b=T-.44,N=T+.44,C=At(m.x+Math.cos(b)*v,m.y+.022,m.z+Math.sin(b)*v),R=At(m.x+Math.cos(N)*v,m.y+.021,m.z+Math.sin(N)*v),P=At(m.x+Math.cos(T)*v*1.15,m.y+.031,m.z+Math.sin(T)*v*1.15);e.quad(m,C,R,P,Ub[(t+r+g)%4])}}}}return e.geom()}function eg(n,t,e){let i=new pi({vertexColors:!0,side:Xe,roughness:.93}),s=new pi({map:Bb(),alphaTest:.27,vertexColors:!0,side:Xe,roughness:.96}),r=new Ji().loadAsync("./textures/planting-v1/pine-spray.webp").then(m=>(m.colorSpace=Pe,m.anisotropy=4,s.map.dispose(),s.map=m,s.needsUpdate=!0,!0)).catch(()=>!1),o=new pi({map:$d(),vertexColors:!0,roughness:.96});t.register("plain",[i,s,o]);let a=new Map,c=new Map,l=[],h=e?25:19,f=h*h,u=(h+6)**2;function p(m,g,T,v,b){let N=m==="pine"?4:3,C=Math.abs(b|0)%N,R=m+"|"+C+"|"+Math.floor(g/24)+","+Math.floor(T/24);a.has(R)||a.set(R,{kind:m,form:C,spots:[]}),a.get(R).spots.push({x:g,z:T,height:v,index:b})}function x(){let m=new rn,g={pine:0,cypress:0,grass:0,shrub:0,flower:0};for(let{kind:T,form:v,spots:b}of a.values()){let N=T+"|"+v,C=T==="pine"||T==="cypress";if(!c.has(N)){let B=T==="pine"?tg:Gb;c.set(N,C?[B(v*127+13,!0),B(v*127+13,!1)]:[[Vb(T,v*127+11)]])}let R=c.get(N),P=[];for(let[B,q]of R.entries()){let V=[];for(let[X,et]of q.entries()){let J=new Zi(et,C?X===0?o:X===1?s:i:i,b.length);for(let[ct,ht]of b.entries()){let bt=ht.index*733+Math.round(ht.x*23+ht.z*43),Et=C?ht.height/(T==="pine"?4.27:4.49):ht.height;m.position.set(ht.x,C?-.055:.014,ht.z),m.rotation.set(0,ji(bt)*Ni,0),m.scale.set(Et*(.88+.2*ji(bt+18)),Et,Et*(.86+.21*ji(bt+61))),m.updateMatrix(),J.setMatrixAt(ct,m.matrix)}J.instanceMatrix.needsUpdate=!0,J.computeBoundingSphere(),J.castShadow=e&&C&&(X===0||B===0),J.receiveShadow=e,J.visible=!C||B===1,n.add(J),V.push(J)}P.push(V)}g[T]+=b.length;let S=Math.min(...b.map(B=>B.x)),E=Math.max(...b.map(B=>B.x)),D=Math.min(...b.map(B=>B.z)),H=Math.max(...b.map(B=>B.z));l.push({x0:S,x1:E,z0:D,z1:H,list:P,tree:C,near:!1})}return g}function _(m,g,T){for(let v of l){let b=Math.max(v.x0-m,0,m-v.x1),N=Math.max(v.z0-g,0,g-v.z1),C=b*b+N*N;if(v.tree){let R=C<(v.near?u:f);v.near=R;for(let P of v.list[0])P.visible=R;for(let P of v.list[1])P.visible=!R&&C<(T+13)**2}else{let R=C<(e?53:37)**2;for(let P of v.list[0])P.visible=R}}}return{record:p,mount:x,tick:_,ready:r}}function ng(n,t,e,i,s,r){let o=Math.abs(r|0)%4,a=o*127+13,c=r*733+Math.round(e*23+i*43),l=s/4.27,h=new pi({map:$d(),vertexColors:!0,roughness:.96});t.register("plain",[h]);let[f]=tg(a,!0),u=new Zi(f,h,1),p=new rn;p.position.set(e,-.055,i),p.rotation.set(0,ji(c)*Ni,0),p.scale.set(l*(.88+.2*ji(c+18)),l,l*(.86+.21*ji(c+61))),p.updateMatrix(),u.setMatrixAt(0,p.matrix),u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),u.castShadow=!0,u.receiveShadow=!0,n.add(u);let x=Q1(a),_=x.caps.filter((T,v)=>v%4===1||v%4===3||v===36).map(T=>({...T,p:T.p.clone(),terminal:!1})),m=x.arms.map(T=>{let v=T.pts.length===4,b=T.pts.at(-1),N=b.clone().sub(T.pts.at(-2)).normalize();return{p:b.clone().addScaledVector(N,.035).add(At(0,.044,0)),tip:b.clone(),rx:v?.48:.35,ry:v?.25:.19,rz:v?.42:.31,terminal:!0}});return{clusters:[..._,...m].map(T=>({...T,p:T.p.applyMatrix4(p.matrix),tip:T.tip?.applyMatrix4(p.matrix)})),scale:l,terminals:m.length}}var yu=null,vu=null;function ig(n,t,e,i,s,r,o){let a=new Rs,c=new Rs,l=[],h=or(o*131+31),f=(C,R,P,S=!0)=>{l.push({p:C.clone().add(At(i,0,s)),w:R,h:P,phase:Ni*h(),lower:S})},u=(C,R,P=0,S=qd)=>ta(a,C,R,6,o+P,S),p=e==="ginkgo"?[new Rt("#7f6d54"),new Rt("#78664f"),new Rt("#82775d")]:e==="magnolia"?[new Rt("#867d6a"),new Rt("#7e725e"),new Rt("#8d806b")]:qd,x=(C,R,P)=>C.clone().lerp(R,P);if(e==="bamboo"){let C=[new Rt("#667b47"),new Rt("#40583b"),new Rt("#828b48")];for(let R=0;R<11;R++){let P=R*ei+o*.68,S=.19+.56*h(),E=Math.cos(P)*S,D=Math.sin(P)*S,H=r*(.74+.34*h()),B=.38+h()*.38,q=[At(E,-.01,D),At(E+Math.cos(P)*.045,H*.38,D+Math.sin(P)*.062),At(E+Math.cos(P)*B*.46,H*.72,D+Math.sin(P)*B*.46),At(E+Math.cos(P)*B,H,D+Math.sin(P)*B)];u(q,[.046,.043,.039,.013],R,C);for(let V=2;V<8;V++){let X=V/8,et=X<.38?x(q[0],q[1],X/.38):X<.72?x(q[1],q[2],(X-.38)/.34):x(q[2],q[3],(X-.72)/.28);if(u([et.clone().add(At(0,-.021,0)),et.clone().add(At(0,.026,0))],[.05,.042],R+V,C),!(V<4))for(let J=0;J<2;J++){let ct=P+J*2.7+V*.87,ht=.23+h()*.4,bt=et.clone().add(At(Math.cos(ct)*ht,.1+h()*.12,Math.sin(ct)*ht));u([et,bt],[.01,.002],R+V+J,C);for(let Et=0;Et<5;Et++){let Nt=x(et,bt,.34+Et*.15),ft=ct+(Et%2?1:-1)*.92,xt=Math.cos(ft),Bt=Math.sin(ft),lt=.17+.22*h(),Ht=.021+.012*h(),Zt=Nt.clone().add(At(xt*lt*.42,.056,Bt*lt*.42)),$t=Nt.clone().add(At(xt*lt,-.08*h(),Bt*lt));c.quad(Nt,Zt.clone().add(At(-Bt*Ht,0,xt*Ht)),Zt.clone().add(At(Bt*Ht,0,-xt*Ht)),$t,Yd[(Et+R)%4],.94+V%3*.07)}}}}vu||(vu=new pi({vertexColors:!0,side:Xe,roughness:.89}),t.register("plain",[vu]));for(let R of[a.geom(!0),c.geom()]){let P=new Zi(R,vu,1),S=new rn;S.position.set(i,0,s),S.updateMatrix(),P.setMatrixAt(0,S.matrix),P.computeBoundingSphere(),P.receiveShadow=!0,n.add(P)}return l}let _=(h()-.52)*.85,m=(h()-.48)*.53,g=e==="sophora",T=g?[At(0,-.045,0),At(-.15,r*.145,.085),At(.04,r*.32,.16),At(.26,r*.52,-.04),At(.14,r*.75,-.16)]:[At(0,-.046,0),At(.09*_,r*.22,.08*m),At(_*.53,r*.53,-m*.48),At(_,r*.79,m*.77),At(_*.83,r*.94,m)],v=g?[new Rt("#605248"),new Rt("#4b423b"),new Rt("#695a49")]:p;u(T,g?[.4,.325,.302,.173,.035]:[.2,.172,.12,.064,.019],0,v);for(let C=0;C<5;C++){let R=C*1.26+o*.42,P=(g?.71:.39)+.34*h(),S=At(Math.cos(R)*P,-.026,Math.sin(R)*P);u([At(0,.19,0),x(T[0],S,.47).add(At(0,.05,0)),S],g?[.24,.104,.015]:[.116,.061,.009],C,v)}if(g){for(let C=0;C<8;C++){let R=o*.61+C*Ni/8+(h()-.5)*.24,P=Math.cos(R),S=Math.sin(R),E=r*(.51+.105*h()),D=.751+.127*h()-.034*P,H=T[C%3===0?1:2],B=(et,J)=>At(P*E*et+.14*Math.sin(C+et*5),r*J,S*E*et-.12*Math.sin(C+et*4)),q=B(.37,D-.24),V=B(.71,D-.106),X=B(1,D-.235);u([H,B(.16,D-.38),q,V,X],[.165+.044*h(),.128,.087,.033,.004],C,v);for(let et of[-1,1]){let J=.61+h()*.12,ct=B(J,D-.101),ht=ct.clone().add(At(-S*.56*et,.06,P*.56*et)),bt=X.clone().add(At(-S*.53*et,-.58-h()*.44,P*.53*et));u([q,ct,ht,bt],[.073,.056,.034,.005],C+et,v),f(B(J,D+.012),1.6+h()*.4,r*(.32+.045*h()),!0),f(bt.clone().add(At(0,-r*(.105+.065*h()),0)),1.21+h()*.46,r*(.5+.14*h()),!1)}f(B(.41,D+.062),1.74+h()*.38,r*.305,!0),f(X.clone().add(At(0,-.24-h()*.21,0)),1.39+h()*.29,r*(.47+.06*h()),!1)}for(let C=0;C<8;C++){let R=o*.61+(C+.5)*Ni/8,P=r*(.31+.075*Math.sin(C*ei+o));f(At(Math.cos(R)*P,r*(.6+.044*Math.sin(C+o)),Math.sin(R)*P),1.52+h()*.33,r*(.42+.065*h()),!1)}for(let C=0;C<7;C++){let R=C*ei+o*.275,P=.53+.93*h();f(At(Math.cos(R)*P,r*(.88+.06*h())-.12*P,Math.sin(R)*P),1.59+h()*.7,r*(.3+.055*h()),C<4)}}else if(e==="cypress"){for(let C=0;C<8;C++){let R=C/7,P=r*(.225+.101*C),S=1.19*(1-Math.pow(R,1.35)*.8),E=C>4?3:5;for(let D=0;D<E;D++){let H=o*.4+C*ei+D*Ni/E,B=S*(.62+.23*h()),q=Math.cos(H),V=Math.sin(H),X=At(_*.53*R,P-.19,m*R*.48),et=At(X.x+q*B,P+.03+.26*h(),X.z+V*B),J=At(et.x+q*.13,et.y+.26+.22*h(),et.z+V*.13);u([X,x(X,et,.54).add(At(0,-.09,0)),et,J],[.075-C*.006,.045,.02,.004],C+D,p),f(J,.69+S*.69,.88+S*.68,C<5&&D%2===0)}}f(At(_*.8,r*.965,m),.76,1.01,!0)}else if(e==="ginkgo"){let C=[new Rt("#716354"),new Rt("#837665"),new Rt("#666050")];for(let R=0;R<10;R++){let P=R*ei+o*.4+(h()-.5)*.24,S=R/9,E=Math.cos(P),D=Math.sin(P),H=At(_*.4*S,r*(.28+.46*S),m*.31*S),B=(.85+.65*h())*(1-S*.46),q=At(H.x+E*B,r*(.57+.32*S)+.43*h(),H.z+D*B),V=x(H,q,.52).add(At(E*B*.13,-.09,D*B*.13));u([H,V,x(V,q,.6),q],[.108-S*.051,.063,.034,.007],R,C);for(let X of[-1,1]){let et=x(V,q,X>0?.68:.39),J=et.clone().add(At(-D*.4*X+E*.23,.21+.23*h(),E*.4*X+D*.23));u([et,x(et,J,.45),J],[.036,.016,.004],R+X,C),f(J,1.12+.4*h(),.99+.37*h(),X>0&&R<7)}f(q.clone().add(At(0,.15,0)),1.29+.37*h(),1.14+.24*h(),R%2===0)}f(T.at(-1),1.35,1.16,!0)}else if(e==="magnolia"){let C=[new Rt("#7f7868"),new Rt("#837867"),new Rt("#6d644f")];for(let R=0;R<7;R++){let P=o*.62+R*Ni/7+(h()-.5)*.4,S=Math.cos(P),E=Math.sin(P),D=1.48+.65*h(),H=r*(.56+.25*h()),B=At(_*.18,r*(.25+.06*(R%3)),m*.12),q=At(S*D*.39,H-.53,E*D*.39),V=At(S*D,H,E*D);u([B,x(B,q,.45),q,x(q,V,.54),V],[.143-R*.009,.091,.063,.038,.007],R,C);for(let X of[-1,1]){let et=x(q,V,X>0?.65:.4),J=.38+.25*h(),ct=et.clone().add(At(-E*J*X+S*.16,.16+.49*h(),S*J*X+E*.16));u([et,x(et,ct,.55),ct],[.037,.021,.004],R+X,C),f(ct,1.18+.43*h(),1.1+.35*h(),X<0)}f(V.clone().add(At(0,.12,0)),1.48+.43*h(),1.19+.23*h(),!0)}for(let R=0;R<4;R++){let P=R*ei+o*.14;f(At(Math.cos(P)*.69,r*(.83+.08*h()),Math.sin(P)*.69),1.55+.41*h(),1.2+.22*h(),R%2===0)}}else{let C=[new Rt("#645544"),new Rt("#726353"),new Rt("#655548")];for(let R=0;R<8;R++){let P=o*.52+R*ei+(h()-.5)*.58,S=Math.cos(P),E=Math.sin(P),D=(1.03+.67*h())*(R%3===0?1.26:1),H=r*(.51+.33*h()),B=At(_*.18,r*(.23+.055*(R%4)),m*.12),q=At(S*D*.42,H-.27,E*D*.42),V=At(S*D,H,E*D);u([B,x(B,q,.51).add(At(-E*.1,-.1,S*.1)),q,x(q,V,.6),V],[.136-R*.007,.097,.061,.033,.005],R,C);for(let X of[-1,1]){let et=x(q,V,X>0?.63:.36),J=.38+.48*h(),ct=et.clone().add(At(-E*J*X+S*.23,.02+.45*h(),S*J*X+E*.23));u([et,x(et,ct,.49).add(At(0,-.11,0)),ct],[.037,.023,.004],R+X,C),f(ct,1.15+.4*h(),.88+.39*h(),X>0)}f(V.clone().add(At(0,.11,0)),1.37+.54*h(),.97+.16*h(),R%2===0)}for(let R=0;R<5;R++){let P=R*ei+o*.18;f(At(Math.cos(P)*.78,r*(.73+.16*h()),Math.sin(P)*.78),1.3+.54*h(),1.01+.3*h(),R%2===0)}}yu||(yu=new pi({map:$d(),vertexColors:!0,roughness:.97}),t.register("plain",[yu]));let b=new Zi(a.geom(!0),yu,1),N=new rn;return N.position.set(i,0,s),N.updateMatrix(),b.setMatrixAt(0,N.matrix),b.computeBoundingSphere(),b.castShadow=!0,b.receiveShadow=!0,n.add(b),l}var Mu=Object.freeze([{label:"\u0421\u043E\u0441\u043D\u0430 \u0438 \u043A\u0438\u0442\u0430\u0439\u0441\u043A\u0430\u044F \u0442\u0443\u044F",x:84.65,z:-309.4,yaw:-.018,pitch:.085},{label:"\u041C\u0430\u0433\u043D\u043E\u043B\u0438\u0438 \u0438 \u0446\u0432\u0435\u0442\u0443\u0449\u0438\u0435 \u044F\u0431\u043B\u043E\u043D\u0438",x:96.35,z:-306.9,yaw:-.018,pitch:.07},{label:"\u041F\u043B\u0430\u043A\u0443\u0447\u0430\u044F \u0441\u043E\u0444\u043E\u0440\u0430 \u0438 \u0431\u0430\u043C\u0431\u0443\u043A",x:114,z:-308.32,yaw:.38,pitch:.092},{label:"\u0413\u0438\u043D\u043A\u0433\u043E \u0438 \u0446\u0432\u0435\u0442\u0443\u0449\u0430\u044F \u044F\u0431\u043B\u043E\u043D\u044F",x:105.4,z:-305.15,yaw:-.016,pitch:.086}]),Kd=[["pine",87.5,-316.3,4.35,2],["pine",69.7,-317.8,4.05,3],["cypress",83.9,-319.1,5.43,8],["cypress",91,-358,5.62,21],["cypress",130.55,-334,5.63,23],["magnolia",91.55,-316.85,4.33,9],["magnolia",118.3,-316.8,4.4,21],["crabapple",101.85,-317,4.62,14],["crabapple",105.79,-318.2,3.83,33],["sophora",110.9,-314.93,5.06,22],["sophora",126.2,-322.72,5.1,31],["ginkgo",106.03,-313,5.28,23],["ginkgo",121.91,-320,5.6,25],["bamboo",115.7,-318.9,3.55,27],["bamboo",120.3,-319,3.45,22],["bamboo",90.4,-319.9,3.39,29],["peony",95.38,-315.42,.96,31],["peony",96.27,-315.73,.8,34],["peony",99.63,-315.93,.85,37],["peony",98.91,-315.77,.82,43],["peony",90.15,-315.85,.88,46],["peony",101.45,-315.87,.88,49],["peony",112.24,-317.08,.9,51],["peony",113.1,-317.19,.88,54],["peony",89.65,-319.37,.79,61],["peony",97.05,-318.77,.89,65]],Hb={pine:"\u0421\u043E\u0441\u043D\u0430",cypress:"\u041A\u0438\u0442\u0430\u0439\u0441\u043A\u0430\u044F \u0442\u0443\u044F",sophora:"\u041F\u043B\u0430\u043A\u0443\u0447\u0430\u044F \u0441\u043E\u0444\u043E\u0440\u0430",magnolia:"\u041C\u0430\u0433\u043D\u043E\u043B\u0438\u044F",crabapple:"\u0414\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u0430\u044F \u044F\u0431\u043B\u043E\u043D\u044F",ginkgo:"\u0413\u0438\u043D\u043A\u0433\u043E",bamboo:"\u0411\u0430\u043C\u0431\u0443\u043A",peony:"\u041F\u0438\u043E\u043D"},sg={cypress:["evergreen",0],sophora:["evergreen",1],crabapple:["flowers",0],magnolia:["flowers",1],ginkgo:["ginkgo",0],peony:["ginkgo",1]},Wb=Math.PI*2,Xb=2.399963,qb={pine:["#c4d2ad","#a6b993","#b9cc9e"],cypress:["#adc0a1","#9aae91","#b5c29b"],ginkgo:["#e1cc91","#c9bc73","#dacf8f"],magnolia:["#dddcc3","#c5cbb4","#ddd9c8"],crabapple:["#dfc5cc","#c5b2b1","#dbc8c5"],peony:["#ead7dd","#d4c3ce","#e6d3db"]};function rg(n,t,e=.07){let i=new Dn(n,t,3,2),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)/n*2,a=s.getY(r)/t*2;s.setZ(r,t*(e*(1-o*o)-.062*a*a)),s.setY(r,s.getY(r)+t*.055*Math.sin(o*2.7))}return i.computeVertexNormals(),i}function Yb(n,t,e=-1,i=0){let s=n==="pine"?16:4,r=Wb/s,o=t+i,a=Math.atan2(Math.sin(o-e*r),Math.cos(o-e*r));return e>=0&&Math.abs(a)<=r*.5+.02?e:(Math.round(o/r)%s+s)%s}function Zb(n,t){let e=n==="pine",i=e?"pine"+(t>>3):sg[n][0],s=e?t%8:t,r=s%4,o=e?Math.floor(s/4):sg[n][1],a=.75/1536,c=.75/(e?448:552);return{page:i,x:r/4+a,y:(1-o)/2+c,w:.25-2*a,h:.5-2*c}}function og(n,t,e){for(let i=0;i<n.count;i++)n.setXY(i,e.x+t[i*2]*e.w,e.y+t[i*2+1]*e.h);n.needsUpdate=!0}function Jb(n){n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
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
  `)},n.customProgramCacheKey=()=>"peony-matte-v1"}function $b(n){n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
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
  `)},n.customProgramCacheKey=()=>"ginkgo-matte-v1"}function ag(n,t,e){let i=new An,s=new Ji,r=[],o={};n.add(i);let a={};for(let[u,p,x,_,m]of Kd){a[u]=(a[u]||0)+1;let g=[];if(u==="pine"){let T=ng(i,t,p,x,_,m);g=T.clusters.map((v,b)=>({p:v.p,w:(v.rx*(v.terminal?1.85:2.66)+v.rz*.48)*T.scale,h:(v.ry*.72+(v.terminal?.44:.75))*T.scale,phase:.71*b,lower:!v.terminal}))}else if(u==="peony")for(let T=0;T<5;T++){let v=Xb*T+m*.32,b=.11+.29*Math.sqrt(T/5);g.push({p:new Q(p+Math.cos(v)*b,_*(.25+.065*T),x+Math.sin(v)*b),w:_*.78,h:_*.67,phase:v,lower:!1})}else g=ig(i,t,u,p,x,_,m);for(let[T,v]of g.entries()){let b=new Rt(u==="sophora"?T%4===0?"#889d7a":T%4===1?"#6c836c":"#789077":qb[u][(T+m)%3]),N=new Zn({color:b.clone(),alphaTest:u==="peony"?.57:u==="ginkgo"?.55:u==="sophora"?.23:.27,toneMapped:!1,side:Xe});u==="peony"&&Jb(N),u==="ginkgo"&&$b(N);let C=new Ce(rg(v.w,v.h),N);C.position.copy(v.p),C.rotation.order="YXZ",C.visible=!1,i.add(C);let R=null,P=null;v.lower&&(R=new Ce(rg(v.w*.74,v.h*.85,.04),N),R.position.copy(v.p),R.position.y-=v.h*.22,R.rotation.order="YXZ",R.rotation.set(-1.06,(T*3+m)%19*.36,.06*Math.sin(T)),R.visible=!1,i.add(R),P=R.geometry.attributes.uv.array.slice()),r.push({kind:u,...v,mesh:C,m:N,c:b,underneath:R,uv2:P,raw:C.geometry.attributes.uv.array.slice(),k:-1})}}let c=Promise.all([["pine0","../pine-trial-v1/needles-0.webp"],["pine1","../pine-trial-v1/needles-1.webp"],...["evergreen","flowers","ginkgo"].map(u=>[u,u+".webp"])].map(([u,p])=>s.loadAsync("./textures/garden-variety-v1/"+p).then(x=>{x.colorSpace=Pe,x.anisotropy=4,o[u]=x}))).then(()=>(e.dataset.gardenVariety="ready",e.dataset.gardenPlants=JSON.stringify(a),e.dataset.gardenCrownLayers=JSON.stringify(r.reduce((u,p)=>(u[p.kind]=(u[p.kind]||0)+1,u),{})),!0),()=>(e.dataset.gardenVariety="missing",!1));function l(u){if(!o.pine0||!o.pine1||!o.flowers||!o.evergreen||!o.ginkgo)return;let p=u.position.x,x=u.position.z;for(let _ of r){let m=_.p,g=p-m.x,T=x-m.z,v=g*g+T*T,b=v<55*55;if(_.mesh.visible=b,_.underneath&&(_.underneath.visible=b),!b)continue;let N=Math.atan2(g,T),C=Math.atan2(u.position.y-m.y,Math.max(.7,Math.sqrt(v)));_.mesh.rotation.set(-Math.max(-.42,Math.min(.42,C)),N,.08*Math.sin(_.phase));let R=t.tone(m.x,m.z);_.m.color.setRGB(_.c.r*R[0],_.c.g*R[1],_.c.b*R[2]);let P=Yb(_.kind,N,_.k,_.phase);if(_.k===P)continue;let S=Zb(_.kind,P);_.m.map||(_.m.needsUpdate=!0),_.m.map=o[S.page],og(_.mesh.geometry.attributes.uv,_.raw,S),_.underneath&&og(_.underneath.geometry.attributes.uv,_.uv2,S),_.k=P}}function h(u,p){return Kd.every(([x,_,m])=>x==="peony"||Math.hypot(_-u,m-p)>(x==="bamboo"?.31:x==="sophora"?.55:.37))}function f(u,p){let x=3.1,_=null;for(let[m,g,T]of Kd){let v=Math.hypot(g-u,T-p);v<x&&(x=v,_=Hb[m])}return _}return{ready:c,tick:l,clear:h,nearLabel:f}}var Fi=.16,jd=3.54,Kb=n=>n.pavilion?1.14:.68;function lg(n){let t=Pc(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=Kb(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function ea(){return{v:[],idx:[],uv:[]}}function Yr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var cg=([n,t,e])=>[n/2.5,-e/2.5];function hg(n){let t=lg(n),e={top:ea(),underside:ea(),fascia:ea()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,u,p,x=0)=>[r+i*f-s*u,jd+p-x,o+s*f+i*u],h=0;for(let f=1;f<t.length;f++){let[u,p]=t[f-1],[x,_]=t[f],m=h;h+=Math.hypot(x-u,_-p);let g=v=>[l(a,u,p,v),l(a,x,_,v),l(c,x,_,v),l(c,u,p,v)],T=[[a/2.5,m/2.5],[a/2.5,h/2.5],[c/2.5,h/2.5],[c/2.5,m/2.5]];Yr(e.top,g(0),T),Yr(e.underside,g(Fi),T,!0);for(let[v,b,N]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])b||Yr(e.fascia,[l(v,u,p),l(v,x,_),l(v,x,_,Fi),l(v,u,p,Fi)],[[u,p],[x,_],[x,_-Fi],[u,p-Fi]],N)}for(let f of[0,t.length-1]){let[u,p]=t[f];Yr(e.fascia,[l(a,u,p),l(c,u,p),l(c,u,p,Fi),l(a,u,p,Fi)],[[a,0],[c,0],[c,-Fi],[a,-Fi]],f!==0)}return e}function ug({x:n,z:t,r:e,arms:i}){let s={top:ea(),underside:ea(),fascia:ea()},r=[n,jd+.68,t],o=c=>[c[0],c[1]-Fi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,h]]of a.entries()){let f=i[c],u=f?lg({w:f}):[[-e,0],[e,0]];u[0][0]>-e+.001&&u.unshift([-e,0]),u.at(-1)[0]<e-.001&&u.push([e,0]);let p=u.map(([x,_])=>[n+l*e+h*x,jd+_,t+h*e-l*x]);for(let x=1;x<p.length;x++){let _=p[x-1],m=p[x],g=[_,m,r];Yr(s.top,g,g.map(cg)),Yr(s.underside,g.map(o),g.map(cg),!0),(!f||u[x-1][0]<-f-.745||u[x][0]>f+.745)&&Yr(s.fascia,[_,o(_),o(m),m],[[0,0],[0,Fi],[1,Fi],[1,0]])}}return s}function Ic(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,h)=>l-h),s=i("x"),r=i("z"),o=[],a=(c,l,h)=>h.x0<c&&c<h.x1&&h.z0<l&&l<h.z1;for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],f=(l+h)/2,u=null;for(let p=1;p<=s.length;p++){let x=(s[p-1]+s[p])/2,_=p<s.length&&n.some(m=>a(x,f,m))&&!t.some(m=>a(x,f,m));_&&u===null&&(u=s[p-1]),!_&&u!==null&&(o.push({x0:u,x1:s[p-1],z0:l,z1:h}),u=null)}}return o}function fg(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:h,sphere:f,shutGate:u,door:p,streetLamp:x,galleryLamp:_,ladiesStyle:m,guardModel:g,red:T,plinth:v,pavingMat:b,scene:N,addGardenPondLife:C,fullTrees:R,rockShape:P,finish:S,planting:E}=n,D=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),H=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),B=b,q=r("#aa9f89",o,.89),V=r("#d0c3a6",o,.86),X=r("#874e42",o,.96),et=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),J=r("#bb674a",a,.76),ct=r("#534731",o,.86),ht=r("#8e7042",a,.72),bt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Et=r("#8f7045",o,.84),Nt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),ft=r("#2d2424",a,.96),xt=r("#674d3d",a,.92),Bt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),lt=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Ht=r("#4d4438",a,1),Zt=["#455c45","#54684c","#69765a","#747851"].map(M=>r(M,null,1)),$t=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ce=(M,w,L,k)=>{let W=[],Z=[];for(let st of Ic(M,w)){let nt=W.length/3;W.push(st.x0,L,st.z0,st.x0,L,st.z1,st.x1,L,st.z0,st.x1,L,st.z1),Z.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}W.length&&s(W,Z,k)},Se=le.water.map(M=>M.b),ve=le.paths.concat(le.courts.filter(M=>M.style!=="garden").map(M=>M.b)),$=[...le.reserves,...Se,...le.lawns],Je=Ic(ve,[...$,...le.formal.paving]),_e=r("#696b6c",B.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});if(S){let M={paving:[_e],stone:[q,V],oxide:[X],lacquer:[et,J],timber:[xt,bt,ht,ft,Ht],coolWood:[Bt],slate:[ct,Et],glazed:[Nt],grass:[D,H],plain:[...Zt,$t]};for(let[w,L]of Object.entries(M))S.register(w,L);S.fixture(lt)}ce(Je,[],-.008,B),ce(le.formal.paving,$,-.009,_e),ce(le.thresholds.flatMap(M=>M.line.slice(1).map(([w,L],k)=>{let[W,Z]=M.line[k];return{x0:Math.min(w,W)-(w===W?1.31:0),x1:Math.max(w,W)+(w===W?1.31:0),z0:Math.min(L,Z)-(L===Z?1.31:0),z1:Math.max(L,Z)+(L===Z?1.31:0)}})),[],.001,B),ce(le.lawns,le.reserves,-.017,H),ce([sl],[...le.reserves,...Se],-.057,D);let qt=(M,w,L,k,W,Z,st,nt)=>{let pt=Math.hypot(L-M,k-w);pt>.005&&t((M+L)/2,st+W/2,(w+k)/2,pt,W,Z,nt,Math.atan2(w-k,L-M))};function Qt(M){let w=M.h>5,L=M.h,k=M.d;if(qt(M.x,M.z,M.a,M.b,L-.5,k,.02,X),qt(M.x,M.z,M.a,M.b,w?1.16:.65,k+.18,.02,q),qt(M.x,M.z,M.a,M.b,.13,k+.26,L-.61,xt),qt(M.x,M.z,M.a,M.b,w?.38:.19,k+.49,L-.45,ct),w){let W=Math.max(1,Math.ceil(Math.hypot(M.a-M.x,M.b-M.z)/18));for(let Z=0;Z<W;Z++){let st=(Z+.52)/W,nt=M.x+(M.a-M.x)*st,pt=M.z+(M.b-M.z)*st;t(nt,L-.16,pt,.94,.33,.94,X)}}}for(let M of le.walls)M.umen||Qt(M);let fe=le.reserves,se=[...new Set(fe.flatMap(M=>[M.x0,M.x1]))].sort((M,w)=>M-w),me=[...new Set(fe.flatMap(M=>[M.z0,M.z1]))].sort((M,w)=>M-w),Ve=(M,w)=>fe.some(L=>M>L.x0&&M<L.x1&&w>L.z0&&w<L.z1);function Y(M,w,L,k){let W=[];for(let{line:st}of le.thresholds)for(let nt=1;nt<st.length;nt++){let[pt,mt]=st[nt-1],[ut,St]=st[nt];k&&pt===ut&&Math.min(mt,St)<=M&&Math.max(mt,St)>=M&&W.push(pt),!k&&mt===St&&Math.min(pt,ut)<=M&&Math.max(pt,ut)>=M&&W.push(mt)}let Z=w;for(let st of W.filter(nt=>nt>w-1.6&&nt<L+1.6).sort((nt,pt)=>nt-pt)){let nt=Math.min(L,st-1.72);nt>Z&&(k?qt(Z,M,nt,M,2.4,.51,0,X):qt(M,Z,M,nt,2.4,.51,0,X)),Z=Math.max(Z,st+1.72)}L>Z&&(k?(qt(Z,M,L,M,2.4,.51,0,X),qt(Z,M,L,M,.17,.73,2.42,ct)):(qt(M,Z,M,L,2.4,.51,0,X),qt(M,Z,M,L,.17,.73,2.42,ct)))}for(let M of se)for(let w=1;w<me.length;w++){let L=me[w-1],k=me[w],W=(L+k)/2;Ve(M-.01,W)!==Ve(M+.01,W)&&Y(M,L,k,!1)}for(let M of me)for(let w=1;w<se.length;w++){let L=se[w-1],k=se[w],W=(L+k)/2;Ve(W,M-.01)!==Ve(W,M+.01)&&Y(M,L,k,!0)}function z(M,w,L,k,W,Z,st,nt=0,pt=!1,mt=!1){let ut=k*.5;for(let St of[-1,1]){let Ut=ut+.67,It=ut*.44,wt=(Le,ke)=>[M+Math.sin(nt)*St*Le,ke,w+Math.cos(nt)*St*Le],[Ot,vt,Lt]=wt((Ut+It)/2,W+Z*.26),[kt,pe,De]=wt(It/2,W+Z*.76);e(Ot,vt,Lt,L+1.6,.24,Math.hypot(Ut-It,Z*.52)+.08,st,nt,h,St*Math.atan2(Z*.52,Ut-It)),e(kt,pe,De,L+.98,.24,Math.hypot(It,Z*.48)+.09,st,nt,h,St*Math.atan2(Z*.48,It));let[ne,Te,Qe]=wt(Ut-.03,W+.045);if(t(ne,Te,Qe,L+1.63,.18,.17,ht,nt),pt){let Le=Math.max(8,Math.min(96,Math.ceil(L/1.05)));for(let ke=0;ke<Le;ke++){let $e=(ke+.5-Le/2)*(L+.7)/Le,Rn=Math.cos(nt)*$e,jr=-Math.sin(nt)*$e;e(Ot+Rn,vt+.13,Lt+jr,.055,.04,Math.hypot(Ut-It,Z*.52),Et,nt,h,St*Math.atan2(Z*.52,Ut-It)),e(kt+Rn,W+Z*.76+.13,De+jr,.055,.04,Math.hypot(It,Z*.48),Et,nt,h,St*Math.atan2(Z*.48,It))}}for(let Le of[-1,1]){let ke=ne+Le*(L+.98)*.5*Math.cos(nt),$e=Qe-Le*(L+.98)*.5*Math.sin(nt);e(ke,W+.225,$e,.52,.22,.33,ht,nt,h,0,.24*Le)}}if(t(M,W+Z+.12,w,L+1.12,.24,.25,ht,nt),mt){let St=Math.cos(nt),Ut=Math.sin(nt);for(let It of[-1,1]){let wt=It*(L*.5-.045),Ot=[],vt=[];for(let[kt,pe]of[[-ut,-.17],[ut,-.17],[ut,.14*Z],[ut*.44,.52*Z],[0,Z],[-ut*.44,.52*Z],[-ut,.14*Z]])Ot.push(M+wt*St+kt*Ut,W+pe,w-wt*Ut+kt*St),vt.push((kt+ut)/3,(pe+.17)/3);let Lt=[];for(let kt=1;kt<6;kt++)Lt.push(...It>0?[0,kt+1,kt]:[0,kt,kt+1]);s(Ot,Lt,et,vt)}}}function at(M,w,L,k,W){qt(M,w,L,k,.16,.28,W+.71,V),qt(M,w,L,k,.14,.27,W+.1,q);let Z=Math.max(1,Math.ceil(Math.hypot(L-M,k-w)/3.2));for(let st=0;st<=Z;st++){let nt=st/Z,pt=M+(L-M)*nt,mt=w+(k-w)*nt;t(pt,W+.43,mt,.21,.84,.21,V),t(pt,W+.88,mt,.28,.14,.28,q)}}for(let M of le.terraces){let{top:w,h:L,ramps:k}=M,W=(w.x0+w.x1)/2,Z=(w.z0+w.z1)/2,st=w.x1-w.x0,nt=w.z1-w.z0,pt=M.id.startsWith("outer");for(let mt=0;mt<3;mt++){let ut=(2-mt)*(pt?1.18:.32),St=(mt+.5)*L/3;if(t(W,St,Z,st+ut,L/3-.016,nt+ut,pt||mt===1?V:q),pt)for(let Ut of[-1,1]){let It=Z+Ut*(nt+ut)*.5,wt=W+Ut*(st+ut)*.5;qt(W-(st+ut)*.5,It,W+(st+ut)*.5,It,.112,.24,St+L/6-.09,q),qt(wt,Z-(nt+ut)*.5,wt,Z+(nt+ut)*.5,.112,.24,St+L/6-.09,q);for(let Ot=0;Ot<Math.floor(st/4.2);Ot++){let vt=W-st*.47+(Ot+.5)*4.2;t(vt,St-.08,It+Ut*.021,3.54,.43,.06,V),t(vt,St-.3,It+Ut*.04,3.68,.041,.086,q)}}}ce([w],[],L+.012,B);for(let mt of[w.x0+.14,w.x1-.14])at(mt,w.z0+.12,mt,w.z1-.12,L);for(let{face:mt,b:ut}of k){let St=mt==="s"?w.z1-.13:w.z0+.13;at(w.x0+.13,St,ut.x0-.15,St,L),at(ut.x1+.15,St,w.x1-.13,St,L);let Ut=ut.z1-ut.z0,It=Math.ceil(L/.155);for(let Ot=0;Ot<It;Ot++){let vt=(Ot+.5)/It,Lt=(Ot+1)*L/It,kt=mt==="s"?ut.z1-vt*Ut:ut.z0+vt*Ut;t(W,Lt/2,kt,ut.x1-ut.x0,Lt,Ut/It-.014,V)}for(let Ot of[ut.x0+.09,ut.x1-.09]){let vt=(mt==="s"?1:-1)*Math.atan2(L,Ut);e(Ot,L/2+.63,(ut.z0+ut.z1)/2,.23,.17,Math.hypot(L,Ut),V,0,h,vt);for(let Lt=0;Lt<5;Lt++){let kt=Lt/5,pe=mt==="s"?ut.z1-kt*Ut:ut.z0+kt*Ut;t(Ot,kt*L+.29,pe,.21,.6,.21,q)}}let wt=mt==="s"?ut.z1+1.5:ut.z0-1.5;for(let Ot of[-1,1])g([W,wt,mt==="s"?0:Math.PI,1],Ot,{id:"formal-"+W+":"+wt})}for(let{face:mt,b:ut}of M.joins||[]){let St=mt==="s"?w.z1-.13:w.z0+.13;at(w.x0+.13,St,ut.x0-.15,St,L),at(ut.x1+.15,St,w.x1-.13,St,L)}}for(let{b:M,h0:w,h1:L}of le.formal.links){let k=M.x1-M.x0,W=(M.x0+M.x1)*.5,Z=Math.max(1,Math.ceil(Math.abs(L-w)/.145)),st=(M.z1-M.z0)/Z;for(let nt=0;nt<Z;nt++){let pt=w+(L-w)*(nt+.5)/Z,mt=M.z0+(nt+.5)*st;t(W,pt*.5-.028,mt,k,pt+.008,st-.003,V),ce([{x0:M.x0+.09,x1:M.x1-.09,z0:mt-st*.5+.002,z1:mt+st*.5-.002}],[],pt+.012,B)}for(let nt of[M.x0+.12,M.x1-.12]){let pt=L-w,mt=M.z1-M.z0,ut=-Math.atan2(pt,mt);e(nt,(w+L)*.5+.81,(M.z0+M.z1)*.5,.24,.135,Math.hypot(mt,pt),V,0,h,ut);let St=Math.ceil(mt/2.5);for(let Ut=0;Ut<=St;Ut++){let It=Ut/St,wt=M.z0+It*mt,Ot=w+It*pt;t(nt,Ot+.412,wt,.24,.808,.24,V),t(nt,Ot+.9,wt,.3,.13,.3,q)}}}let{level:gt,segments:Ct,stairs:yt,corners:Jt}=le.patrol,Ft=r("#a78369",o,.91),Gt=r("#b7a08a",o,.82),ae=(M,w,L,k,W,Z=.31)=>qt(M,w,L,k,.128,Z,W,Gt),Tt=(M,w,L)=>M.axis==="x"?[w,M.wall+M.inward*L]:[M.wall+M.inward*L,w],Kt=(M,w,L,k)=>t((M.x0+M.x1)*.5,w,(M.z0+M.z1)*.5,M.x1-M.x0,L,M.z1-M.z0,k),ge=(M,w,L,k,W=!1)=>{if(L-w<.08)return;let Z=Tt(M,w,k),st=Tt(M,L,k);qt(...Z,...st,W?.68:.76,W?.44:.35,gt,X),ae(...Z,...st,gt+(W?.68:.76),W?.57:.43)};for(let M of Ct){let{lo:w,hi:L,b:k}=M;Kt(k,gt-.12,.237,Ft),ge(M,w-1.58,L+1.58,-1.55,!0);for(let Z=w+1.8;Z<L-.6;Z+=3.05){let[st,nt]=Tt(M,Z,-1.55),pt=M.axis==="x";t(st,gt+.91,nt,pt?1.26:.51,.46,pt?.51:1.26,X),t(st,gt+1.16,nt,pt?1.35:.6,.105,pt?.6:1.35,Gt)}let W=w+1.56;for(let Z of yt.filter(st=>st.wall===M.wall&&st.axis===M.axis).sort((st,nt)=>st.t-nt.t))ge(M,W,Z.t-2.13,1.55),W=Z.t+2.13;ge(M,W,L-1.56,1.55);for(let Z=w+11;Z<L-6;Z+=29){let[st,nt]=Tt(M,Z,1.53);x(st,nt,gt)}}ce(Ct.map(M=>M.b),[],gt+.012,B);for(let M of yt){let{t:w,axis:L,inward:k,run:W,landing:Z}=M,st=(vt,Lt)=>Tt(M,w+vt,Lt),nt=L==="x";Kt(Z,gt/2-.022,gt,X),ce([Z],[...Ct.map(vt=>vt.b)],gt+.012,B);let pt=58,mt=20/pt,ut=gt/pt;for(let vt=0;vt<pt;vt++){let Lt=ut*(vt+1),kt=23.74-(vt+.5)*mt,[pe,De]=st(0,kt),[ne,Te]=st(0,kt+mt*.4);t(pe,Lt*.5-.041,De,nt?4.25:mt-.004,Lt+.08,nt?mt-.004:4.25,Ft),t(ne,Lt-.022,Te,nt?4.255:.059,.059,nt?.059:4.255,Gt)}for(let vt of[-2.08,2.08]){let[Lt,kt]=st(vt,13.74),pe=Math.atan2(gt,20)*k,De=nt?0:Math.PI/2;e(Lt,gt*.5+.39,kt,.39,.73,Math.hypot(20,gt)+.12,X,De,h,pe),e(Lt,gt*.5+.78,kt,.5,.13,Math.hypot(20,gt)+.12,Gt,De,h,pe);let ne=st(vt,1.31),Te=st(vt,3.75);qt(...ne,...Te,.76,.37,gt,X),ae(...ne,...Te,gt+.76,.47);for(let[Qe,Le]of[[23.78,0],[3.74,gt]]){let[ke,$e]=st(vt,Qe);t(ke,Le+.54,$e,.6,1.07,.59,V),t(ke,Le+1.102,$e,.7,.136,.69,Gt)}}let[St,Ut]=st(0,25.25),It=nt?k>0?0:Math.PI:k>0?Math.PI/2:-Math.PI/2;for(let vt of[-1,1])g([St,Ut,It,1],vt,{id:"wall-"+M.id});let[wt,Ot]=st(0,27.5);ce([{x0:wt-(nt?5:3.75),z0:Ot-(nt?3.75:5),x1:wt+(nt?5:3.75),z1:Ot+(nt?3.75:5)}],[],.018,B)}for(let{x:M,z:w}of Jt){for(let L of[-2.11,2.11])for(let k of[-2.11,2.11])t(M+L,gt+.22,w+k,.66,.42,.66,V),i(M+L,gt+1.85,w+k,.21,3.37,J);t(M,gt+3.46,w,5.25,.25,5.25,ht),z(M,w,5.98,5.52,gt+3.65,1.33,Nt,0,!0),z(M,w,4,3.76,gt+4.9,1.21,Nt,Math.PI/2)}for(let M of le.halls){let{x:w,z:L,w:k,d:W,kind:Z}=M,st=Z==="royal",nt=Z==="tower",pt=Z==="ladies",mt=M.base||0,ut=mt+(st?1.05:nt?3.5:pt?.43:.32);if(nt){t(w,3.36,L,k,6.73,W,X),t(w,.45,L,k+.32,.91,W+.32,q);continue}let St=M.id==="outer-middle",Ut=M.id==="outer-north",It=M.id==="outer-south",wt=St?5.8:Ut?7.4:M.monument?9.8:st?5.1:nt?5:3.34;t(w,(ut+mt)*.5-.04,L,k+1.56,ut-mt,W+1.55,q),t(w,ut+wt*.5,L,k-.95,wt,W-.95,et);let Ot=Math.min(15,Math.max(3,Math.floor(k/(M.monument?8:st?5.5:3.5)))|1);for(let vt of[-1,1]){let Lt=L+vt*W*.497,kt=(k-.8)/Ot;for(let pe=0;pe<=Ot;pe++){let De=w+(pe-Ot*.5)*kt;if(i(De,ut+wt*.49,Lt,st?.25:.14,wt,J),t(De,ut+.16,Lt,.52,.31,.52,V),pe===Ot)continue;let ne=De+kt*.5;t(ne,ut+wt*.56,Lt-vt*.1,kt-.47,wt*.59,.16,xt);for(let Te of[-.25,.25])t(ne+kt*Te,ut+wt*.56,Lt-vt*.194,.057,wt*.56,.045,J);(M.monument||pt)&&pe%2===0&&(t(ne,ut+wt*.2,Lt-vt*.055,kt-.28,.1,.08,V),t(ne,ut+wt*.86,Lt-vt*.035,kt-.24,.23,.24,ht));for(let Te of[.28,.58,.82])t(ne,ut+wt*Te,Lt-vt*.205,kt-.39,.064,.045,J)}t(w,ut+wt-.09,Lt,k+.42,.23,.27,ht)}if(M.monument)for(let vt of[-1,1]){let Lt=L+vt*(W*.5+.15),kt=ut+wt-.52;t(w,kt,Lt,k+.3,.39,.45,Bt),t(w,kt+.22,Lt,k+.36,.088,.47,ht);for(let pe=0;pe<Ot;pe++){let De=w+(pe-(Ot-1)*.5)*k/Ot;t(De,kt-.24,Lt,.52,.33,.62,ht);for(let ne of[-.26,0,.26])t(De+ne,kt+.03,Lt+.31*vt,.075,.22,.11,Bt);pe%2===0&&(It||Ut||St?_(De,Lt+vt*.38,kt-.36):(i(De,kt-.87,Lt+vt*.29,.14,.56,ht),t(De,kt-1.11,Lt+vt*.29,.4,.48,.39,lt)))}}if(St){let vt=ut+wt+.14,Lt=[],kt=[],pe=[],De=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let ne=1;ne<De.length;ne++)for(let Te of[0,1])for(let Qe of[-1,1]){let Le=De[ne-1],ke=De[ne],$e=Lt.length/3,Rn=(us,fs)=>[w+k*.5*us[1]*(Te?Qe:fs),vt+us[0],L+W*.5*us[1]*(Te?fs:Qe)];for(let us of[Rn(Le,-1),Rn(Le,1),Rn(ke,-1),Rn(ke,1)])Lt.push(...us),pe.push(us[0]*.15,us[2]*.15);let jr=Te?Qe===1:Qe===-1;kt.push(...jr?[$e,$e+2,$e+1,$e+1,$e+2,$e+3]:[$e,$e+1,$e+2,$e+1,$e+3,$e+2])}s(Lt,kt,Nt,pe);for(let ne of[-1,1])t(w,vt-.03,L+ne*W*.527,k*1.065,.16,.28,ht),t(w+ne*k*.527,vt-.03,L,.28,.16,W*1.065,ht);i(w,vt+4.22,L,.27,.39,ht),i(w,vt+4.49,L,.13,.2,Nt)}else if(z(w,L,k,W,ut+wt+.12,Ut?3.48:M.monument?4.4:st?2.45:1.55,st||nt?Nt:pt?Bt:ct,0,!!M.monument||pt,!0),st||nt){let vt=ut+wt+(Ut?3.61:M.monument?4.78:st?1.87:1.27);M.monument&&t(w,vt-.92,L,k*.78,1.85,W*.68,et),z(w,L,k*.82,W*(M.monument?.72:.62),vt,Ut?2.57:st?3.25:1.64,Nt,0,!!M.monument)}if(st)for(let vt=0;vt<4;vt++)t(w,mt+.105+vt*.198,L+W/2+1.4-vt*.26,Math.min(k*.31,23),.24+vt*.15,.36,V)}let he=jo(le.galleries),Wt=(M,w)=>{for(let[L,k]of Object.entries(M))k.idx.length&&s(k.v,k.idx,L==="top"?w:L==="fascia"?ht:bt,k.uv)};for(let M of he.values()){let{x:w,z:L,r:k,carved:W,arms:Z}=M;Wt(ug(M),W?Bt:ct),t(w,3.43,L,2*k,.16,2*k,bt),W&&m.corner(w,L,k,Z);for(let[st,nt]of[[-1,0],[1,2]])for(let[pt,mt]of[[-1,3],[1,1]]){if(Z[nt]||Z[mt])continue;let ut=w+st*(k-.31),St=L+pt*(k-.31);W?m.column(ut,St,3.36,L<-175):(i(ut,1.73,St,.112,3.4,J),t(ut,.15,St,.32,.28,.32,q))}}for(let M of le.galleries){let{x:w,z:L,a:k,b:W,w:Z,pavilion:st,carved:nt,L:pt,trimStart:mt,trimEnd:ut}=Qo(M,he);if(pt<.56)continue;let St=Math.atan2(L-W,k-w),Ut=(k+w)/2,It=(W+L)/2;Wt(hg({...M,x:w,z:L,a:k,b:W,L:pt,trimStart:mt,trimEnd:ut}),nt?Bt:ct),t(Ut,3.43,It,pt+(mt||ut?0:.04),.16,Z*2+.37,bt,St),nt&&m.segment(w,L,k,W,Z,3.35,{blush:w%2>1});for(let Ot of[-1,1]){let vt=(Z+.11)*Ot;t(Ut+Math.sin(St)*vt,3.31,It+Math.cos(St)*vt,pt+(mt||ut?0:.23),.17,.22,J,St)}if(pt<2.1)continue;let wt=Math.max(1,Math.ceil(pt/(st?2.8:5.7)));for(let Ot=0;Ot<=wt;Ot++){let vt=(Ot+.07)/(wt+.14),Lt=w+(k-w)*vt,kt=L+(W-L)*vt;if(nt||t(Lt,3.32,kt,.17,.21,Z*2+.38,ht,St),Ot%2===0&&Ot!==wt&&pt>2.2){let pe=1.77/pt;_(Lt+(k-w)*pe,kt+(W-L)*pe,3.35)}for(let pe of[-1,1]){let De=(Z+.11)*pe,ne=w+(k-w)*vt+Math.sin(St)*De,Te=L+(W-L)*vt+Math.cos(St)*De;nt?m.column(ne,Te,3.39,L<-175):(i(ne,1.73,Te,.112,3.4,J),t(ne,.15,Te,.32,.28,.32,q))}}}let de=le.umen,tt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Vt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Pt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),te=r("#c59756",a,.69);for(let M of le.walls.filter(w=>w.umen))qt(M.x,M.z,M.a,M.b,8.52,M.d,0,tt),qt(M.x,M.z,M.a,M.b,.64,M.d+.3,-.025,q),qt(M.x,M.z,M.a,M.b,.115,M.d+.32,.62,V),qt(M.x,M.z,M.a,M.b,.34,M.d+.4,8.43,Gt);for(let M of de.portals){let w=M.axis==="z",L=w?de.base.d:de.wing.d,k=1.43,W=3.54,Z=18,st=[],nt=[],pt=[],mt=(St,Ut,It)=>[M.x+(w?St:It),Ut,M.z+(w?It:St)],ut=(St,Ut,It=!1)=>{let wt=st.length/3;for(let Ot of St)st.push(...Ot),pt.push(Ot[w?0:2]/4.24,(It?Ot[w?2:0]:Ot[1])/4.24);nt.push(...Ut?[wt,wt+2,wt+1,wt+1,wt+2,wt+3]:[wt,wt+1,wt+2,wt+1,wt+3,wt+2])};for(let St=0;St<Z;St++){let Ut=-k*Math.cos(Math.PI*St/Z),It=-k*Math.cos(Math.PI*(St+1)/Z),wt=W+Math.sqrt(Math.max(0,k*k-Ut*Ut)),Ot=W+Math.sqrt(Math.max(0,k*k-It*It)),vt=L*.5;for(let Lt of[-1,1])ut([mt(Ut,wt,Lt*vt),mt(It,Ot,Lt*vt),mt(Ut,8.77,Lt*vt),mt(It,8.77,Lt*vt)],Lt<0===w);ut([mt(Ut,wt,-vt),mt(It,Ot,-vt),mt(Ut,wt,vt),mt(It,Ot,vt)],!w,!0)}s(st,nt,tt,pt);for(let St of[-1,1]){let Ut=St*(L*.5+.011);for(let Ot of[-1,1]){let vt=M.x+(w?Ot*1.57:Ut),Lt=M.z+(w?Ut:Ot*1.57);t(vt,1.8,Lt,.28,3.54,w?.23:.33,Vt),t(vt,3.51,Lt,.39,.19,.39,V)}for(let Ot=0;Ot<15;Ot++){let vt=(Ot+.5)*Math.PI/15,Lt=k+.16,kt=Lt*Math.cos(vt),pe=W+Lt*Math.sin(vt),De=M.x+(w?kt:Ut),ne=M.z+(w?Ut:kt);e(De,pe,ne,.312,.329,.205,Ot===7?V:Vt,w?0:-Math.PI/2,h,0,vt)}let It=M.z+(w?Ut*1.027:0),wt=M.x+(w?0:Ut*1.03);for(let Ot of[-2.4,2.4])t(wt+(w?Ot:0),3.49,It+(w?0:Ot),.35,.48,.35,lt),t(wt+(w?Ot:0),3.77,It+(w?0:Ot),.46,.079,.46,ht)}p([M.x,M.z,w?0:Math.PI/2],{outer:!0,open:!0})}function zt(M,w,L,k,W,Z=0,st=!1){let nt=(ut,St)=>[M+Math.cos(Z)*ut+Math.sin(Z)*St,w-Math.sin(Z)*ut+Math.cos(Z)*St],pt=st?11:5,mt=st?5.3:3.85;t(M,W+.1,w,L+.7,.21,k+.55,q,Z),t(M,W+mt+.035,w,L+.57,.21,k+.52,bt,Z);for(let ut of[-1,1])for(let St=0;St<=pt;St++){let Ut=(St/pt-.5)*L,[It,wt]=nt(Ut,ut*k*.44);i(It,W+mt*.5,wt,st?.21:.16,mt,Pt),t(It,W+.17,wt,.66,.29,.66,V,Z);let Ot=ut*k*.453;if(St===0)for(let[vt,Lt]of[[mt-.22,Bt],[mt+.105,te],[mt+.28,ht]]){let[kt,pe]=nt(0,Ot);t(kt,W+vt,pe,L+.47,.135,.32,Lt,Z)}for(let vt of[-.22,.22]){let[Lt,kt]=nt(Ut+vt,ut*(k*.45+.09));t(Lt,W+mt-.38,kt,.185,.34,.52,Bt,Z)}if(St%2===1&&St!==pt||!st&&St===2){let[vt,Lt]=nt(Ut+.77,ut*k*.44);t(vt,W+mt-1.11,Lt,.32,.49,.32,lt,Z),t(vt,W+mt-.815,Lt,.37,.09,.38,ht,Z)}}if(z(M,w,L,k,W+mt+.31,st?2.36:1.55,Nt,Z,!0),st){t(M,W+mt+1.66,w,L*.82,1.68,k*.66,et,Z),z(M,w,L*.88,k*.73,W+mt+2.42,2.19,Nt,Z,!0);let[ut,St]=nt(0,k*.47);t(ut,W+mt-.52,St,4,.83,.31,Bt,Z),t(ut,W+mt-.52,St+.17,3.44,.52,.06,te,Z)}}zt(162,521,48.8,12.42,8.79,0,!0);for(let M of[122,202])zt(M,528,19.5,6.45,8.77,Math.PI/2),zt(M,543,12.1,10.48,8.77,0),z(M,543,10.2,8.8,14.4,1.8,Nt,Math.PI/2,!0);let Mt=de.apron;for(let[M,w,L,k]of[[Mt.x0,529,Mt.x0,Mt.z1],[Mt.x1,529,Mt.x1,Mt.z1],[Mt.x0,Mt.z1,159.55,Mt.z1],[164.45,Mt.z1,Mt.x1,Mt.z1]])qt(M,w,L,k,.56,.47,-.29,q);for(let M of[442.3,460.7]){let w=124;for(let L of de.bridgeXs){let k=L===162?4.04:3.1;L-k>w&&at(w,M,L-k,M,.015),w=L+k}at(w,M,200,M,.015)}for(let M of[473,484,495,505])for(let w of[132.2,191.8])x(w,M);for(let M of le.gates){if(M.monument==="umen"){let L=M.axis==="x"?Math.PI/2:0;for(let k of[-1,1])for(let W of[-1,1])g([M.x,M.z,L,W],k,{...M,distance:M.axis==="x"?3.69:7.7});continue}let w=M.axis==="x"?Math.PI/2:0;if(u(M.x,M.z,w,M.connected,{id:M.id,label:M.label,requires:M.requires||[]}),M.id==="taihe-gate"||M.id==="inner-gate"){t(M.x,4.52,M.z,23.5,.27,5.6,ht),z(M.x,M.z,22.9,5,4.68,1.85,Nt);for(let L of[-9,-5,5,9])i(M.x+L,2.24,M.z-1.48,.18,4.43,J),t(M.x+L,3.55,M.z-1.5,.38,.48,.37,lt)}if(M.perimeter){let L=M.axis==="x",k=L?13:15;z(M.x,M.z,k,7.2,12.25,2.1,Nt,w),t(M.x,7.699,M.z,L?5.55:k-.9,2.1,L?k-.9:5.55,et);for(let W of[-1,1])for(let Z of[-1,1]){let st=M.x+(L?Z*2.83:W*5.28),nt=M.z+(L?W*5.28:Z*2.83);i(st,gt+1.71,nt,.22,3.45,J)}}}for(let{x:M,z:w,face:L,id:k,kind:W}of le.doors){let Z=W==="royal"&&L==="s"&&k.endsWith(":principal")?{lateral:4.15,distance:2.05}:{};g([M,w+(L==="s"?.42:-.42),L==="s"?0:Math.PI,1],1,{id:k,...Z,privateFacade:W==="ladies"||k?.startsWith("queen-mother")})}let Dt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],K=r("#586745",null,.94),Me=r("#76625a",o,.9);function ze(M,w,L,k){i(M,L*.5,w,.026,L,K);for(let W=0;W<5;W++){let Z=W*Math.PI*.4;e(M+Math.cos(Z)*k*.45,L+Math.sin(Z)*k*.2,w+Math.sin(Z)*k*.45,k*.49,k*.39,k*.47,Dt[W%3],Z,P,.19,.11)}e(M,L,w,k*.26,k*.24,k*.27,V,0,P)}for(let M of le.ladiesDecor.benches){let{x:w,z:L,w:k,d:W}=M;t(w,.49,L,k,.16,W+.18,V);for(let Z of[-1,1])t(w+Z*(k*.5-.34),.231,L,.43,.45,W,q)}for(let{x:M,z:w,kind:L,n:k}of le.ladiesDecor.plots){if(L==="bamboo")for(let W=0;W<14;W++){let Z=2.399*W,st=.21+1.63*Math.sqrt(W/14),nt=M+Math.cos(Z)*st,pt=w+Math.sin(Z)*st*.77,mt=1.86+W%5*.24;i(nt,mt*.5,pt,.038,mt,K);for(let ut=0;ut<4;ut++){let St=Z+ut*1.73,Ut=mt*(.51+.115*ut);e(nt+Math.cos(St)*.21,Ut,pt+Math.sin(St)*.21,.56,.052,.18,K,St,P,.12,.19)}}else if(L==="peony"||L==="pavilion")for(let W=0;W<9;W++){let Z=2.399*W,st=.38+.21*W,nt=M+Math.cos(Z)*st,pt=w+Math.sin(Z)*st*.67;E?(E.record("shrub",nt,pt,.73+W%3*.12,3*k+W),E.record("flower",nt,pt,.91+W%3*.09,k+W)):(e(nt,.24,pt,.47,.45,.39,K,Z,P),ze(nt,pt,.52+W%3*.07,.23))}if(L==="bamboo"&&E)for(let W of[-1,1])E.record("grass",M+W*1.12,w+.66,.94,k+(W>0?1:0)),E.record("shrub",M+W*.76,w-.83,.65,k+(W>0?3:2));if(L!=="pond")for(let W of[-1,1]){let Z=M+W*2.85,st=w+1.93;i(Z,.24,st,.29,.45,Me),i(Z,.45,st,.34,.11,q),ze(Z,st,.79,.27)}}let be=[r("#55694c",null,.94,0,{side:Xe}),r("#707c51",null,.94,0,{side:Xe})],mi=[];for(let M=0;M<9;M++){let w=M*2.39996,L=Math.cos(w),k=Math.sin(w),W=.245+M%4*.047,Z=.045+M%3*.008,st=-k*Z,nt=L*Z,pt=L*.17,mt=k*.17;mi.push(L*.075-st,0,k*.075-nt,L*.075+st,0,k*.075+nt,pt+st*.57,W*.6,mt+nt*.57,L*.075-st,0,k*.075-nt,pt+st*.57,W*.6,mt+nt*.57,pt-st*.5,W*.59,mt-nt*.5,pt-st*.5,W*.59,mt-nt*.5,pt+st*.57,W*.6,mt+nt*.57,pt+L*.085,W,mt+k*.085)}let ni=new Ge;ni.setAttribute("position",new xe(mi,3)),ni.computeVertexNormals(),S?.register("plain",be);let Un=le.courts.filter(M=>M.style==="garden"||M.style==="ladies").map(M=>M.b);for(let[M,w]of le.rockeries.entries()){let L=M%3===0?V:q;e(w.x,w.h*.42,w.z,w.r,w.h,w.r*.82,L,M*1.12,P,.19,.15);for(let k=0;k<3;k++){let W=M+k*2.39,Z=w.r*(k*.16+.32);e(w.x+Math.cos(W)*w.r*.48,w.h*(.19+k*.105),w.z+Math.sin(W)*w.r*.42,Z,w.h*(.47+k*.055),Z*.77,L,W,P,.17,-.28)}if(Un.some(k=>w.x>k.x0&&w.x<k.x1&&w.z>k.z0&&w.z<k.z1))for(let k=0;k<7;k++){let W=M*.61+k*.78,Z=.41+(M+k*3)%7*.069,st=w.r*(.5+k%3*.095);e(w.x+Math.cos(W)*st,.012,w.z+Math.sin(W)*st,Z,Z,Z,be[(M+k)%2],W,ni)}}for(let[M,w]of le.trees.entries())if(R.push([w.x,w.z,4.35*w.s+M%5*.24,M]),M%4===0)for(let L=0;L<3;L++){let k=L*2.39+M,W=.37+L*.29;e(w.x+Math.cos(k)*1.24,.15+W*.21,w.z+Math.sin(k)*1.24,W,.29+W*.3,W*.82,q,k,P,.19,.12)}for(let[M,w]of le.lanterns)x(M,w);let an=r("#99704f",a,.88),Cn=r("#624634",a,.93),zs=r("#95654b",o,.9),Nn=r("#6c796d",o,.82),gn=r("#9a8b69",null,.94),$r=r("#665747",null,.92);function dn(M,w,L,k=.84,W=.6,Z=.53){t(M,L+Z/2,w,k,Z,W,an);for(let st of[-1,1])t(M+st*k*.383,L+Z*.51,w,.09,Z+.04,W+.045,Cn),t(M,L+Z+.018,w+st*W*.37,k+.04,.047,.096,Cn);for(let st of[-1,0,1])t(M+st*k*.21,L+Z*.52,w+W*.501,.014,Z*.92,.012,Cn)}function Oi(M,w,L=1,k=zs){let W=[.64,.81,.95,1,.95,.77,.48,.52];for(let Z=0;Z<W.length;Z++)i(M,L*(.064+Z*.113),w,W[Z]*.32*L,.124*L,Z===W.length-1?Cn:k);i(M,L*.876,w,.122*L,.025,xt)}function Fn(M,w,L,k=.76){e(M,k*.38,w,k,k*.8,k*.8,gn,L,P,.1,.11),i(M,k*.71,w,.146*k,.11,$r)}function On(M,w,L,k){t(M,.52,w,L,.16,k,ar);for(let W of[-1,1])t(M+W*(L*.5-.24),.232,w,.23,.47,k*.79,Cn)}let ar=r("#77543d",a,.81);function Kr(M,w){t(M,.6,w,2.1,.19,1.18,an),t(M,.45,w,.34,.19,1.68,Cn);for(let L of[-1,1]){let k=w+L*.75;i(M,.44,k,.49,.14,Cn,"z"),i(M,.44,k+L*.08,.37,.075,an,"z");for(let W=0;W<6;W++)e(M,.44,k+L*.13,.065,.66,.067,Cn,0,h,0,W*Math.PI/6);i(M,.44,k+L*.15,.107,.081,te,"z"),t(M+.93,.69,w+L*.34,2.85,.075,.09,Cn)}dn(M-.62,w,.71,.64,.56,.47)}for(let{kind:M,x:w,z:L}of le.serviceProps)if(M==="cargo"||M==="food"){dn(w-1.42,L-.59,0,1.17,.82,.62),dn(w-.21,L-.52,0,.98,.79,.51),dn(w-1.45,L-.59,.62,.75,.66,.47);for(let k=0;k<3;k++)Fn(w+k*.56,L+.55,k*.71,.81-.07*k);M==="food"&&(Oi(w+1.6,L-.61,.91,Nn),Oi(w+2.25,L-.47,.65),Fn(w+1.6,L+.57,1.32,.68))}else if(M==="jar"){let k=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let W=0;W<k.length;W++){let[Z,st,nt]=k[W];Oi(w+Z,L+st,nt,W%3?zs:Nn)}for(let W of[-2.27,2.24])dn(w+W,L+.65,0,.64,.61,.41)}else if(M==="cart")Kr(w,L),Fn(w-1.68,L+.71,.81,.79),Fn(w-2.27,L+.63,.36,.78);else if(M==="records")On(w,L,3.8,1.01),dn(w-1.13,L,.6,.84,.69,.32),dn(w+.21,L,.6,.91,.72,.28),Fn(w+1.18,L,.12,.58),t(w,.5,L-1.18,4.2,.15,.37,Cn);else if(M==="timber"){for(let k=0;k<8;k++)t(w+k%2*.11,.22+Math.floor(k/2)*.135,L-1.04+k%2*.26,4.45,.133,.24,an);for(let k of[-1,1])t(w+k*1.45,.13,L-.88,.22,.21,.77,Cn);On(w,L+.69,3.8,.66)}else if(M==="workbench"){On(w,L,4.65,.91),t(w-1.3,.65,L-.16,1.75,.083,.32,an),dn(w+.82,L,.61,.68,.54,.27);for(let k of[-2.42,2.32])Fn(w+k,L+.71,k,.72)}else On(w-.22,L-.59,4.4,.74),On(w-.22,L+.51,4.4,.74),dn(w+2.5,L,0,.68,.58,.4);let ls=r("#756345",null,.65,.38);for(let{x:M,z:w,r:L}of le.formal.ritualObjects){t(M,.133,w,L*1.72,.24,L*1.71,V);for(let k=0;k<3;k++){let W=k*Math.PI*2/3;i(M+Math.cos(W)*L*.38,.396,w+Math.sin(W)*L*.38,.087,.52,ls)}for(let k=0;k<7;k++){let W=.55+k*.118,Z=L*(.44+.4*Math.sin(k/6*Math.PI*.66));i(M,W,w,Z,.133,ls)}i(M,1.345,w,L*.77,.125,ls),i(M,1.426,w,L*.55,.079,xt)}let cr=[];for(let M of le.water){let{b:w,id:L}=M,k=w.x1-w.x0,W=w.z1-w.z0,Z=(w.x0+w.x1)/2,st=(w.z0+w.z1)/2;if(L.endsWith(":pond")){let nt=k/2,pt=W/2;ce([w],[],-.57,$t),cr.push(C(N,{x:Z,z:st,rx:nt,rz:pt,y:-.18,clusters:[[-nt*.65,-pt*.54,.76,0],[nt*.48,pt*.5,.69,1]],lanes:[[0,0,nt*.57,pt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[mt,ut,St,Ut]of[[w.x0,w.z0,w.x1,w.z0],[w.x0,w.z1,w.x1,w.z1],[w.x0,w.z0,w.x0,w.z1],[w.x1,w.z0,w.x1,w.z1]])qt(mt,ut,St,Ut,.13,.24,-.05,V)}else if(ce([w],[],-.34,$t),L==="bridges")for(let nt of[w.z0,w.z1])qt(w.x0,nt,w.x1,nt,.38,.32,-.28,q)}for(let[M,w,L,k]of le.borderWater){let W=M===L,Z=W?183:162;W?(qt(M,w,L,Z-2.38,.29,.45,-.04,q),qt(L,Z+2.38,L,k,.29,.45,-.04,q)):(qt(M,w,Z-2.38,k,.29,.45,-.04,q),qt(Z+2.38,k,L,k,.29,.45,-.04,q))}let{x0:hs,x1:U,z0:it,z1:dt}=le.playable;for(let[M,w,L,k]of[[hs,it,U,it],[U,it,U,dt],[hs,dt,U,dt],[hs,it,hs,dt]]){qt(M,w,L,k,.47,.59,-.04,q);let W=Math.ceil(Math.hypot(L-M,k-w)/8);for(let Z=0;Z<=W;Z++){let st=Z/W,nt=M+(L-M)*st,pt=w+(k-w)*st;t(nt,.33,pt,.52,.73,.52,V)}qt(M,w,L,k,.095,.24,.68,V)}for(let{b:M,axis:w,overMoat:L,id:k}of le.bridges){let W=(M.x0+M.x1)/2,Z=(M.z0+M.z1)/2,st=M.x1-M.x0,nt=M.z1-M.z0;t(W,-.17,Z,st,.36,nt,q),ce([M],[],.023,B);for(let pt of[-1,1])if(w==="z"){let mt=W+pt*(st*.5-.14),ut=k.startsWith("golden-water-");qt(mt,M.z0,mt,M.z1,ut?.145:.12,ut?.24:.17,.57,V),ut&&qt(mt,M.z0,mt,M.z1,.16,.28,.05,Vt);let St=L?Math.ceil(nt/2.5):ut?11:7;for(let Ut=0;Ut<St;Ut++){let It=M.z0+(Ut+.5)*nt/St;t(mt,.287,It,ut?.26:.22,.58,ut?.24:.22,V),ut&&(t(mt,.695,It,.3,.15,.29,V),(Ut===0||Ut===St-1)&&(t(mt,.52,It,.39,1.05,.4,q),i(mt,1.1,It,.18,.2,V)))}}else{let mt=Z+pt*(nt*.5-.13);qt(M.x0,mt,M.x1,mt,.12,.17,.57,V);let ut=L?Math.ceil(st/2.5):7;for(let St=0;St<ut;St++)t(M.x0+(St+.5)*st/ut,.28,mt,.22,.57,.22,V)}}return cr}var dg={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function pg(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<dg.z0||t>dg.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function jb(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var Ps=(n,t={})=>new pi({color:n,roughness:.84,...t});function Zr(n,t,e,i){let s=new Ge;return s.setIndex(t),s.setAttribute("position",new xe(n,3)),i&&s.setAttribute("color",new xe(i,3)),s.computeVertexNormals(),new Ce(s,e)}function mg(n={}){let t=new An,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new Rt(n.base??"#f4dec2"),c=new Rt(n.spots??"#e57432"),l=new Rt("#7f301d"),h=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[m,g,T]=e[x],v=_/o*Math.PI*2;i.push(m,Math.cos(v)*g,Math.sin(v)*T);let b=4;for(let[R,P,S,E]of h){let D=Math.atan2(Math.sin(v-P),Math.cos(v-P));b=Math.min(b,Math.hypot((m-R)/S,D/E)+Math.sin(v*7+m*51)*.066+Math.cos(v*4-m*28)*.06)}let N=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-b)*8))),C=Math.sin(m*193+Math.sin(v*7)*.49)*Math.sin(v*51+m*66);if(N.multiplyScalar(.98+.053*C),m>.19&&m<.25&&Math.cos(v)>.94&&N.lerp(l,.2),r.push(N.r,N.g,N.b),x){let R=(x-1)*o+_,P=(x-1)*o+(_+1)%o;s.push(R,R+o,P,P,R+o,P+o)}}let f=Zr(i,s,Ps("#fff",{vertexColors:!0,side:Xe,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let u=Ps("#d6a177",{side:Xe,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new An;p.position.x=-.37,p.add(Zr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],u)),t.add(p);for(let x of[-1,1]){let _=Zr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],u);t.add(_);let m=new Ce(new rs(.016,10,7),Ps("#31211d",{roughness:.57}));m.position.set(.248,.038,x*.081),t.add(m)}return t.add(Zr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],u)),{fish:t,tail:p}}function gg(n,t,e){let i=new An,s=[],r=[],o=[],a=.21,c=60,l=10,h=new Rt(e%2?"#3e623d":"#557747"),f=new Rt("#87a36e"),u=new Rt("#7d7250"),p=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let m=x/l,g=t+a+p*_/c,T=n*m*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),v=.004+.012*m*m*Math.sin(_*.25)-.004*m;s.push(Math.cos(g)*T,v,Math.sin(g)*T);let b=h.clone().lerp(u,m**8*.27),N=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+m*.47)),30)*(.4+m*.6);if(b.lerp(f,N*.27+Math.sin(_*.3+m*7)**2*.093),o.push(b.r,b.g,b.b),x&&_){let C=x*(c+1)+_,R=(x-1)*(c+1)+_;r.push(R-1,R,C-1,R,C,C-1)}}return i.add(Zr(s,r,Ps("#fff",{vertexColors:!0,side:Xe,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function xg(n="#d68698"){let t=new An,e=new An,i=Ps("#fff",{vertexColors:!0,side:Xe,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=Ps("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ce(new rs(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let h=l*2.39996,f=.018+.009*(l%3),u=new Ce(new rs(.0037,7,5),s);u.scale.y=1.38,u.position.set(Math.sin(h)*f,.067+.004*(l%3),Math.cos(h)*f),e.add(u)}let o=new Rt("#f6e5cb"),a=new Rt(n),c=new Rt("#e9b69f");for(let[l,h,f,u,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],m=[];for(let v=0;v<l;v++){let b=p+v/l*Math.PI*2+.046*Math.sin(v*2.3),N=x.length/3,C=Math.cos(b),R=Math.sin(b),P=1+.088*Math.sin(v*2.41);for(let S=0;S<=12;S++){let E=S/12,D=.025+h*E*P,H=f*(.036+.964*Math.sin(Math.PI*E)**.73);for(let B=0;B<=6;B++){let q=B/6*2-1,V=.017+u*E**1.18+q*q*.021*Math.sin(E*Math.PI)-.017*Math.pow(E,6);x.push(C*D-R*H*q,V,R*D+C*H*q);let X=Math.exp(-q*q*62)*.07,et=o.clone().lerp(c,(1-E)**3*.52).lerp(a,.06+.4*Math.pow(E,2.1)+Math.abs(q)**3*.25+X);if(m.push(et.r,et.g,et.b),S&&B){let J=N+S*7+B,ct=J-7;_.push(ct-1,ct,J-1,ct,J,J-1)}}}}e.add(Zr(x,_,i,m))}return t.add(e),t}function Qb(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let h=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+h+")",s.fillRect(0,l*4,128,4)}let o=new un(i);o.colorSpace=Pe,o.minFilter=as;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,h,f,u],p)=>{let x=new Ce(new Dn(f,u),new Zn({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,h),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(p-1.42),x.renderOrder=3,n.add(x),x});return(l,h)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(h?0:Math.sin(l*.00115+f*.79)*.022)}}function _g(n,t,e,i,s,r,o){let a=new Ce(t(),Ps("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Ce(t(),Ps("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function yg(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;_g(n,()=>new Dn(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=Qb(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,x,_,m],g)=>{let T=gg(_,m,g);return T.position.set(p,o+.012,x),n.add(T),T}),h=xg();h.position.set(20.24,o+.025,-10.14),n.add(h);let{fish:f,tail:u}=mg();return n.add(f),p=>{let x=p===null,_=p??0,m=jb(_,x);f.position.set(m.x,m.y,m.z),f.rotation.y=m.yaw,u.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let g=0;g<l.length;g++)l[g].position.y=o+.013+(x?0:Math.sin(_*.0012+g)*.005);h.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function bu(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:h,lanes:f}=t;_g(n,()=>{let C=l?new rc(1,72):new Dn(2,2);return C.scale(o,a,1),C},s,r,c,e,i);let p=l?Array.from({length:72},(C,R)=>[o*Math.cos(R*Math.PI/36),a*Math.sin(R*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[C,R]of p)x.push(s+C,c+.012,r+R,s+C,c-.477,r+R);for(let C=0;C<p.length;C++){let R=2*C,P=2*((C+1)%p.length);_.push(R,R+1,P,P,R+1,P+1)}let m=Zr(x,_,Ps("#3c4642",{side:Xe,emissive:"#122326",emissiveIntensity:.31}));n.add(m);let g=[],T=[],v=[];for(let[C,R]of h.entries()){let[P,S,E,D]=R;for(let[B,q]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[V,X,et]=q,J=gg(et*E,1.3*(C+B),C+B);J.position.set(s+P+V*E,c+.012,r+S+X*E),n.add(J),g.push(J)}let H=xg(D);H.scale.setScalar(E),H.position.set(s+P,c+.035,r+S),n.add(H),T.push(H)}let b=new dc(.91,1,44);for(let[C,R]of f.entries()){let P=mg(C%2?{base:"#e4b466",spots:"#c75d38"}:{});P.fish.scale.setScalar(R[4]),n.add(P.fish);let S=new Ce(b,new Zn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:Xe}));S.rotation.x=-Math.PI*.5,S.position.y=c+.005,S.renderOrder=2,n.add(S),v.push({...P,lane:R,wake:S})}let N=!1;return(C,R=s,P=r)=>{if(N&&Math.hypot(R-s,P-r)>34)return;N=!0;let S=C===null,E=C??0;for(let[D,{fish:H,tail:B,wake:q,lane:V}]of v.entries()){let[X,et,J,ct,ht,bt,Et]=V,Nt=bt+E*Et,ft=Math.cos(Nt),xt=Math.sin(Nt);H.position.set(s+X+J*ft,c-.133+Math.sin(Nt*2)*.012,r+et+ct*xt),H.rotation.y=Math.atan2(-ct*ft,-J*xt),B.rotation.y=S?.08:Math.sin(E*.0069+D*1.1)*.29;let Bt=(E*7e-4+D*.37)%1;q.position.x=H.position.x,q.position.z=H.position.z,q.scale.setScalar((.12+.22*Bt)*ht),q.material.opacity=(1-Bt)*.19}for(let[D,H]of g.entries())H.position.y=c+.013+(S?0:Math.sin(E*.0012+D)*.005);for(let[D,H]of T.entries())H.position.y=c+.035+(S?0:Math.sin(E*.00135+D*.7)*.006)}}var on=n=>document.getElementById(n),Is=on("view"),fn=on("walk"),Jr=on("guide"),Ei=on("stick"),Qd=on("portal"),vg=on("enter"),na=matchMedia("(prefers-reduced-motion: reduce)").matches,Mn;try{Mn=new mu({canvas:Is,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{on("unsupported").hidden=!1,on("controls").hidden=!0,on("help").hidden=!0,Ei.style.display="none"}if(Mn)try{t3()}catch(n){on("unsupported").hidden=!1,on("controls").hidden=!0,on("help").hidden=!0,Ei.style.display="none",console.error(n)}function t3(){let n=new nc;n.background=new Rt("#425064"),n.fog=new ec("#425064",.0265);let t=new URLSearchParams(location.search),e=t.get("preview")==="finish",i=e&&["day","dusk","night"].includes(t.get("light"))?t.get("light"):"day",s=new Ln(65,1,.065,70);s.rotation.order="YXZ",Mn.outputColorSpace=Pe,Mn.toneMapping=Rh,Mn.toneMappingExposure=1.31;let r=!matchMedia("(any-pointer:coarse)").matches;r&&(Mn.shadowMap.enabled=!0,Mn.shadowMap.type=Mh);let o=()=>{let d=fn.clientWidth,y=fn.clientHeight;!d||!y||(s.aspect=d/y,s.fov=d<y?74:61,s.updateProjectionMatrix(),Mn.setPixelRatio(Math.min(devicePixelRatio,d<y?1.5:1.55)),Mn.setSize(d,y,!1))};addEventListener("resize",o),o();let a=d=>Math.sin(d*113.8+3.1)*9123.891%1*.5+.5;function c(d){let y=document.createElement("canvas");y.width=y.height=256;let A=y.getContext("2d");if(d==="wood"){A.fillStyle="#98644d",A.fillRect(0,0,256,256);for(let F=0;F<520;F++){let O=a(F)*256,G=a(F+100)*256;A.strokeStyle=F%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",A.lineWidth=.25+a(F+65)*1.25,A.beginPath(),A.moveTo(O,G),A.bezierCurveTo(O-3,G+50,O+4,G+125,O-1,G+210),A.stroke()}for(let F=0;F<3800;F++)A.fillStyle=F%2?"#25140b0d":"#fff0c20c",A.fillRect(a(F+1e3)*256,a(F+1943)*256,a(F+19)*5+1,a(F+83)*2+1)}else if(d==="stone"){A.fillStyle="#8c8a83",A.fillRect(0,0,256,256);for(let F=0;F<7e3;F++){let O=a(F+583)*.1;A.fillStyle=F%2?"rgba(25,27,34,"+O+")":"rgba(255,235,204,"+O+")";let G=1+a(F+443)*5;A.fillRect(a(F+1e3)*256,a(F+1943)*256,G,G*.77)}for(let F=0;F<14;F++){let O=A.createRadialGradient(a(F+14)*256,a(F+21)*256,0,a(F+14)*256,a(F+21)*256,45);O.addColorStop(0,F%2?"#f7dab821":"#181f2a2a"),O.addColorStop(1,"#71666f00"),A.fillStyle=O,A.fillRect(0,0,256,256)}}else{let F=A.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,d==="glow"?"#ffb65cba":"#05090dc9"),F.addColorStop(.33,d==="glow"?"#ed89363f":"#08060a80"),F.addColorStop(1,d==="glow"?"#ce610600":"#00000000"),A.fillStyle=F,A.fillRect(0,0,256,256)}let I=new un(y);return I.colorSpace=Pe,I.wrapS=I.wrapT=qn,I.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy()),I}let l=c("wood"),h=c("stone"),f=c("glow"),u=c("shadow"),p=new Ji,x=Z1(Mn,n,fn,p,{phase:i,enabled:!e||t.get("coat")!=="before"}),_=[],m=(...d)=>{let y=S(...d);return d[4]?.emissiveIntensity>=.5&&x.fixture(y),y},g=0;fn.dataset.artCount="0";function T(){r&&(Mn.shadowMap.needsUpdate=!0),fn.dataset.artCount=String(++g)}function v(d,y,{bump:A=0,repeatX:I=1,repeatY:F=1}={}){return p.load("textures/"+d,O=>{O.colorSpace=Pe,O.wrapS=O.wrapT=qn,O.repeat.set(I,F),O.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());for(let G of y)G.map=O,A>0&&(G.bumpMap=O,G.bumpScale=A),G.needsUpdate=!0;T()},void 0,()=>{})}function b(){let d=document.createElement("canvas");d.width=128,d.height=256;let y=d.getContext("2d"),A=y.createRadialGradient(63,132,5,63,132,132);A.addColorStop(0,"#fff2cb"),A.addColorStop(.44,"#eec18b"),A.addColorStop(.78,"#b27650"),A.addColorStop(1,"#754027"),y.fillStyle=A,y.fillRect(0,0,128,256);for(let F=0;F<3900;F++)y.fillStyle=F%3?"#5e3a221d":"#fff4d818",y.fillRect(a(F+700)*128,a(F+21)*256,.6+a(F+38)*1.3,1+a(F+447)*5);let I=new un(d);return I.colorSpace=Pe,I.wrapS=qn,I}let N=document.createElement("canvas");N.width=1024,N.height=512;let C=N.getContext("2d"),R=C.createLinearGradient(0,0,0,512);for(let[d,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])R.addColorStop(d,y);C.fillStyle=R,C.fillRect(0,0,1024,512);for(let d=0;d<330;d++){let y=a(d+518)*1024,A=165+a(d+701)*100,I=12+a(d+629)*84,F=C.createRadialGradient(0,0,0,0,0,1);F.addColorStop(0,d%3?"#aab0be0b":"#161f360c"),F.addColorStop(1,"#51596400"),C.save(),C.translate(y,A),C.scale(I,3+a(d+859)*7),C.fillStyle=F,C.fillRect(-1,-1,2,2),C.restore()}let P=new un(N);P.colorSpace=Pe,P.mapping=ir,n.background=P;let S=(d,y=null,A=.76,I=0,F={})=>new pi({color:d,map:y,roughness:A,metalness:I,...F}),E=S("#d6b3ab",l,.47),D=S("#e0b7a0",l,.54),H=S("#66504a",l,.57),B=S("#d7b092",l,.49),q=S("#58483b",l,.61),V=S("#91735b",l,.59),X=S("#427575",l,.73),et=S("#3d515e",l),J=S("#748d6a",l,.75),ct=S("#cf9849",null,.51,.32),ht=S("#5d513d",null,.44,.49),bt=S("#c4bcb0",h,.73),Et=S("#9f9690",h,.74),Nt=S("#8e7770",h,.89),ft=document.createElement("canvas");ft.width=ft.height=512;let xt=ft.getContext("2d");xt.fillStyle="#a5a29a",xt.fillRect(0,0,512,512),xt.globalAlpha=.34,xt.drawImage(h.image,0,0,512,512),xt.globalAlpha=1;for(let d=0;d<24;d++){let y=a(d+307)*512,A=a(d+408)*512,I=22+a(d+587)*65,F=xt.createRadialGradient(y,A,0,y,A,I);F.addColorStop(0,d%3?"#ece0bd1f":"#6d6c641b"),F.addColorStop(1,"#00000000"),xt.fillStyle=F,xt.fillRect(y-I,A-I,I*2,I*2)}for(let d=0;d<4;d++){let y=d*128,A=d%2?128:0;for(let I=-1;I<2;I++){let F=I*256+A,O=d*2+(I+2)%2+2e3;xt.fillStyle=a(O)>.5?"#d9d3c712":"#635f5816",xt.fillRect(F,y,256,128),xt.fillStyle="#46423b34",xt.fillRect(F,y,256,2),xt.fillRect(F,y,2,128),xt.fillStyle="#e7ded124",xt.fillRect(F,y+2,256,1),xt.fillRect(F+2,y,1,128)}}let Bt=new un(ft);Bt.colorSpace=Pe,Bt.wrapS=Bt.wrapT=qn,Bt.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());let lt=S("#c6c1b6",Bt,.94),Ht=S("#bcb7aa",Bt,.92),Zt=[],$t=[];function ce(d,y,A=lt,I=null){let F=new Ge,O=I||[];if(!I)for(let ot=0;ot<d.length;ot+=3)O.push(d[ot]/4.24,-d[ot+2]/4.24);F.setIndex(y),F.setAttribute("position",new xe(d,3)),F.setAttribute("uv",new xe(O,2)),F.computeVertexNormals();let G=new Ce(F,A);G.receiveShadow=r,n.add(G)}function Se(){let d=[],y=[];for(let A of Ic(Zt,$t)){let I=d.length/3,F=.004;d.push(A.x0,F,A.z0,A.x0,F,A.z1,A.x1,F,A.z0,A.x1,F,A.z1),y.push(I,I+1,I+2,I+1,I+3,I+2)}ce(d,y)}function ve(d,y){let A=[],I=[];for(let O=0;O<=32;O++){let G=d.x0+(d.x1-d.x0)*O/32,ot=(d.z0+d.z1)/2,j=y(G,ot)+.032;if(A.push(G,j,d.z0,G,j,d.z1),O){let rt=O*2;I.push(rt-2,rt-1,rt,rt-1,rt+1,rt)}}ce(A,I,Ht)}let $=S("#777878",h,.84),Je=S("#777d80",h,.86),_e=document.createElement("canvas");_e.width=_e.height=256;let qt=_e.getContext("2d");qt.fillStyle="#46533b",qt.fillRect(0,0,256,256);for(let d=0;d<26;d++){let y=a(d+871)*256,A=a(d+187)*256,I=21+a(d+31)*26,F=qt.createRadialGradient(y,A,0,y,A,I);F.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][d%4]),F.addColorStop(1,"#0000"),qt.fillStyle=F,qt.fillRect(y-I,A-I,I*2,I*2)}for(let d=0;d<3600;d++){let y=a(d+100)*256,A=a(d+1387)*256;qt.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][d%4],qt.lineWidth=.6+a(d+57)*.8,qt.beginPath(),qt.moveTo(y,A),qt.lineTo(y+a(d+11)*3-1.6,A+a(d+576)*3.9),qt.stroke()}let Qt=new un(_e);Qt.colorSpace=Pe,Qt.wrapS=Qt.wrapT=qn,Qt.repeat.set(3.1,2.4),Qt.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy());let fe=S("#aab78e",Qt,1),se=b(),me=S("#b9a184",se,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:se}),Ve=S("#e9c78e",se,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:se}),Y=S("#f3d9b8",null,.52,.09),z=S("#f4d0a6",null,.62,.08),at=S("#e5b97c",null,.53,.13);v("lacquer.webp",[E,D,B],{bump:.02}),v("stone.webp",[bt,Et],{bump:.019}),v("plaster.webp",[Nt],{bump:.014}),v("filigree.webp",[Y,at,z],{bump:.01});let gt=S("#843a2b",null,.88),Ct=S("#813d42",l,.88),yt=S("#af8852",null,.62,.18),Jt=S("#343e46",null,.83),Ft=S("#6e6445",null,.79),Gt=new Qs(1,1,1),ae=new bi(1,1,1,16),Tt=new rs(1,16,10),Kt=new Dn(1,1),ge=new bi(.226,.315,1,6),he=new bi(.245,.224,1,6),Wt=new bi(.208,.177,.455,6),de=[],tt=[],Vt=eg(n,x,r),Pt=ag(n,x,fn),te=on("garden-next"),zt=on("garden-plant"),Mt=new URLSearchParams(location.search).get("view")==="ginkgo"?3:0;Pt.ready.then(d=>{on("garden-status").textContent=d?Mu[Mt].label:"\u0420\u0438\u0441\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0437\u0435\u043B\u0435\u043D\u044C \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C"});function Dt(d,y,A,I,F,O,G,ot=0,j=Gt,rt=0,_t=0){de.push({x:d,y,z:A,w:I,h:F,d:O,m:G,rot:ot,g:j,rx:rt,rz:_t})}function K(...d){Dt(...d)}function Me(d,y,A,I,F,O,G="y"){Dt(d,y,A,I,F,I,O,0,ae,G==="z"?Math.PI/2:0,G==="x"?Math.PI/2:0)}function ze(d,y,A){let[I,F,O]=d;return[I+Math.cos(O)*y+Math.sin(O)*A,F-Math.sin(O)*y+Math.cos(O)*A]}function be(d,y,A,I,F,O,G,ot,j=0){let[rt,_t]=ze(d,y,I);K(rt,A,_t,F,O,G,ot,d[2]+j)}function mi(d,y,A,I,F,O,G=0){let ot=new Ce(new mc(I,F,5,20),O);return ot.position.set(d,y,A),ot.rotation.y=G,n.add(ot),ot}function ni(d,y,A,I,F,O=!1,G=1,ot=0){let j=new Zn({map:F,transparent:!0,opacity:O?.37:.56,color:O?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...O?{blending:Vo}:{}}),rt=new Ce(Kt,j);rt.position.set(d,y,A),rt.rotation.x=-Math.PI/2,rt.rotation.z=ot,rt.scale.set(I*G,I,1),rt.renderOrder=O?2:1,n.add(rt)}function Un(d,y,A=4.03){K(d,.119,y,.66,.23,.66,Et),K(d,.255,y,.57,.1,.57,bt),Me(d,.385,y,.268,.17,ht),Me(d,2.1,y,.223,3.54,E),Me(d,3.78,y,.238,.14,B),K(d,3.98,y,.67,.26,.67,D);for(let[I,F,O]of[[.78,4.12,X],[.63,4.23,J],[.87,4.32,H]])K(d,F,y,I,.12,I,O);ni(d,.014,y,1.42,u),Me(d,.422,y,.252,.04,ct),Me(d,3.719,y,.253,.034,ct);for(let I of[.552,3.64]){let F=new Ce(new bi(.226,.226,.143,23,1,!0),Y);F.position.set(d,I,y),n.add(F)}}function an(d,y,A,I,F=!0){let O=Math.min(.072,y*.092,A*.095),G=O*.72;F&&be(d,0,I+A/2,.055,y,A,.05,me);for(let j of[I,I+A])be(d,0,j,0,y+O,.072,.097,H),be(d,0,j,-.054,y-O,.012,.014,at);for(let j of[-1,1])be(d,j*y*.5,I+A*.5,0,O,A,.096,B),be(d,j*y*.5,I+A*.5,-.053,O*.19,A-.07,.014,at);let ot=y>1.75?7:y>1.04?5:3;for(let j=1;j<=ot;j++){let rt=y*(j/(ot+1)-.5);be(d,rt,I+A*.5,0,G*.58,A-.066,.059,B)}for(let j of[.205,.795])be(d,0,I+A*j,-.013,y-O,G*.7,.091,H)}let Cn=q1({block:Dt,surface:m,wood:l});function zs(d,y,A){_.push([d,y,3.8,.87]),Cn(d,y,A)}let Nn=W1({box:K,block:Dt,cyl:Me,surface:S,wood:l,stone:h,boxG:Gt});function gn(d,y,A){zs(d,y,3.98),ni(d-.12,.022,y,3.52,f,!0,.86)}function $r(d,y,A){let F=A*.77;Me(d,3.88,y,.015,.55,ht),Dt(d,3.14+.3,y,1,.125,1,H,.26,ge),Dt(d,3.14-.265,y,.91,.086,.91,H,.26,he);let O=new Ce(Wt,Ve.clone());O.position.set(d,3.14,y),O.rotation.y=.26,n.add(O),tt.push([O,F]),_.push([d,y,3.5,.76]),Dt(d,3.14+.215,y,1.02,.049,1.02,yt,.26,he),Dt(d,3.14-.224,y,.87,.037,.87,yt,.26,he);for(let ot=0;ot<6;ot++){let j=ot*Math.PI/3+.26;Me(d+Math.sin(j)*.214,3.14,y+Math.cos(j)*.214,.014,.47,B)}Me(d,3.14+.39,y,.065,.09,yt),Me(d,3.14-.34,y,.052,.09,yt),Me(d,3.14-.43,y,.034,.14,gt),Me(d,3.14-.545,y,.031,.13,Ct),Me(d,3.14-.625,y,.023,.079,yt);let G=new Ce(new Dn(1.09,1.09),new Zn({map:f,transparent:!0,opacity:.27,blending:Vo,depthWrite:!1}));G.position.set(d,3.14,y),n.add(G),tt.push([G,F,!0]),ni(d-.12,.022,y,3.72,f,!0,.86)}function dn(d,y,A,I=!1){for(let[F,O,G]of[[3.89,.13,ct],[4.01,.26,H],[4.17,.102,X],[4.26,.085,J],[4.39,.2,E]])K(d,F,y,I?A:O,.1,I?O:A,G);for(let F of[-1,1]){let O=F*.137;K(d+(I?0:O),4.082,y+(I?O:0),I?A-.16:.035,.194,I?.035:A-.16,Y),K(d+(I?0:O*1.12),4.225,y+(I?O*1.12:0),I?A-.16:.022,.048,I?.022:A-.16,at)}}function Oi(d,y={}){let{outer:A=!1}=y;le.thresholds.find(G=>Math.hypot(d[0]-G.x,d[1]-G.z)<.09)&&(y={...y,open:!0});let F=zm(d,y,k(d[0],d[1])),O=A?E:B;for(let G of[-1,1])be(d,G*1.41,1.77,0,.2,3.54,.34,O),be(d,G*1.41,.2,0,.37,.31,.39,Et);be(d,0,3.38,0,3.03,.22,.41,O),be(d,0,3.54,0,3.26,.145,.49,ct),be(d,0,3.71,0,3.3,.155,.48,X),be(d,0,.065,0,2.64,.12,.43,V),M(d,F)}K(0,-.17,-2.61,4.52,.27,24.76,$),K(5.22,-.171,-12.95,10.48,.27,4.57,$),Zt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),K(-2.27,.005,-2.64,.13,.025,24.5,Je),K(2.27,.005,-.59,.13,.025,20.56,Je),K(4.1,.005,-15.19,12.76,.025,.13,Je),K(6.34,.005,-10.71,8.2,.025,.13,Je);let Fn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let d of Fn)Un(-2.2,d),d>=-9.08&&Un(2.2,d);Un(2.2,-10.75);for(let d of[2.2,4.9,7.6,10.17])Un(d,-15.18),d>2.2&&Un(d,-10.73);for(let d=0;d<Fn.length-1;d++){let y=(Fn[d]+Fn[d+1])/2,A=Fn[d]-Fn[d+1];if(K(-2.32,1.88,y,.19,3.7,A,Nt),K(-2.31,4.082,y,.2,.727,A,H),K(-2.19,.47,y,.11,.73,A-.19,E),K(-2.15,.85,y,.13,.1,A-.28,B),an([-2.16,y,-Math.PI/2],A-.62,1.88,1.04,!0),K(-2.086,3.112,y,.077,.32,A-.37,Y),K(-2.082,3.289,y,.067,.039,A-.34,ct),ni(-.65,.018,y+.035,3.1,f,!0,1.06,.08),dn(-2.16,y,A),y>-10.4){dn(2.16,y,A),K(2.21,.5,y,.22,.11,A-.3,B),K(2.21,.14,y,.22,.12,A-.28,Et);for(let I=-2;I<=2;I++)K(2.21,.34,y+I*.44,.078,.34,.085,H)}}for(let d of[-15.21,-10.73]){let y=d<-14?2.16:2.28,A=10.14;for(let I=0;I<3;I++){let F=y+(A-y)*I/3,O=y+(A-y)*(I+1)/3,G=(F+O)/2,ot=O-F;if(dn(G,d,ot,!0),d<-14)K(G,1.9,d,ot,3.72,.17,Nt),K(G,.44,d,ot-.2,.72,.15,E),an([G,d+.17,Math.PI],ot-.58,1.78,1.04,!0);else{K(G,.51,d,ot-.24,.12,.24,B),K(G,.12,d,ot-.27,.12,.22,Et);for(let j=-2;j<=2;j++)K(G+j*.43,.33,d,.083,.32,.083,H)}}}K(0,1.84,-15.22,4.51,3.68,.22,Nt),an([0,-14.99,Math.PI],2.65,1.78,1.03,!0),K(0,4.054,-15.16,4.51,.79,.18,H),K(0,3.814,-15.03,4.22,.216,.104,Y),K(0,3.971,-14.99,4.43,.04,.06,ct);for(let d of[-1,1])K(d*1.8,1.67,9.47,.94,3.34,.2,E),K(d*1.43,1.65,10.1,.19,3.3,1.34,B);K(0,3.9,9.47,4.51,1.46,.2,H),K(0,-.074,10.16,2.88,.15,1.52,$),K(0,3.33,10.16,2.88,.17,1.52,B),K(0,1.64,10.94,2.89,3.31,.16,H),an([0,10.79,0],2.42,1.78,1.03,!0);let On=[],ar=new Map,Kr=new Set,ls=B1(n,s,fn),cr=[],hs=G1(cr,za);function U(d,y){let A=Ii.court;return d>A.x0+.1&&d<A.x1-.1&&y>A.z0+.1&&y<A.z1-.1||le.ladies.some(({b:I})=>d>I.x0+.1&&d<I.x1-.1&&y>I.z0+.1&&y<I.z1-.1)||le.courts.some(({id:I,b:F})=>I==="queen-mother"&&d>F.x0+.1&&d<F.x1-.1&&y>F.z0+.1&&y<F.z1-.1)}function it(d,y,A,I,F,O,G){return y<3&&U(d,A)||!ls.add(d,y,A,I,F,O,G)?null:(cr.push([d,y,A]),[d,A])}function dt(d,y,A={}){let I=L1(A);if(!I)return null;let F=I==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(A.id||"")?-d[3]:d[3],O=String(A.id||d.slice(0,2).join(",")),[G,ot]=ze(d,y*(A.lateral??1.93),F*(A.distance??(A.perimeter?3.15:.78))),[j,rt]=k1(O,y,G,ot);return it(j,A.y??za(j,rt,!1),rt,d[2]+(F<0?Math.PI:0),I,O,y)}function M(d,y){if(Kr.has(y.id))return;Kr.add(y.id);let A=new An,I=[],F=[],O=[];A.position.set(y.x,0,y.z),A.rotation.y=d[2];let G=(ot,j,rt,_t,Xt,ie,ee,ye)=>{let Ae=new rn;Ae.position.set(j,rt,_t),Ae.scale.set(Xt,ie,ee),ot.add(Ae);let we=le.gates.some(ai=>ai.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",Kn=ye.id+"|"+we,yn=ar.get(Kn);yn||(yn={mat:ye,parts:[],mesh:null},ar.set(Kn,yn));let oi={node:Ae,batch:yn,i:yn.parts.length};yn.parts.push(oi),O.push(oi)};for(let ot of[-1,1]){let j=new An;j.position.x=ot*1.28,A.add(j),I.push({pivot:j,side:ot});let rt=-ot*.64;G(j,rt,1.657,0,1.267,2.994,.119,E),y.portal&&ot===1&&G(j,-1.279,1.657,0,.061,2.994,.142,B);for(let _t of[-1,1]){let Xt=_t*.068;G(j,rt,1,Xt,1.046,1.015,.026,B),G(j,rt,2.43,Xt,1.046,1.007,.026,B);for(let ie of[1.5,1.69,2.92])G(j,rt,ie,Xt,1.206,.047,.081,H);for(let ie of[-1,1])G(j,rt+ie*.503,2.43,Xt,.031,1.02,.051,at),G(j,rt+ie*.491,1,Xt,.025,.99,.047,V);for(let ie of[-.31,0,.31])G(j,rt+ie,2.43,Xt,.031,.896,.051,H);G(j,-ot*1.03,1.387,Xt,.126,.163,.052,yt),G(j,-ot*1.036,1.347,_t*.107,.059,.071,.047,ht)}}if(y.guardSide&&y.monument!=="umen")for(let ot of y.pair?[-1,1]:[1]){let j=dt([...d,y.guardSide],ot,y);j&&F.push(j)}A.updateMatrixWorld(!0),On.push({gate:y,group:A,parts:O,angle:d[2],hinges:I,guards:F,open:0,waiting:!1,swing:1,access:"unbuilt"})}function w(){for(let d of ar.values()){let y=new Zi(Gt,d.mat,d.parts.length);for(let A of d.parts)y.setMatrixAt(A.i,A.node.matrixWorld);y.receiveShadow=r,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,d.mesh=y,n.add(y)}}function L(d){for(let{pivot:y,side:A}of d.hinges)y.rotation.y=A*d.swing*d.open*Math.PI*.5;d.group.updateMatrixWorld(!0);for(let{node:y,batch:A,i:I}of d.parts)A.mesh.setMatrixAt(I,y.matrixWorld),A.mesh.instanceMatrix.needsUpdate=!0}function k(d,y){return Ii.gates.find(A=>Math.hypot(d-A.x,y-A.z)<.15)||le.gates.find(A=>Math.hypot(d-A.x,y-A.z)<.1)||le.thresholds.filter(A=>Math.hypot(d-A.x,y-A.z)<.1).map(A=>({...A,label:A.name,guardSide:1,pair:!0}))[0]}function W(d,y,A,I=!1){for(let F of On){if(!F.open&&!F.waiting&&Math.abs(F.gate.x-d)>4.4&&F.access!=="portal"||!F.open&&!F.waiting&&Math.abs(F.gate.z-y)>4.4&&F.access!=="portal")continue;let O=yl(d,y,F.gate,F.waiting),G=F.access==="open"&&(O.near||!O.clear&&F.open>.55);if(G&&!F.waiting&&F.open<.02){let j=(d-F.gate.x)*Math.sin(F.angle)+(y-F.gate.z)*Math.cos(F.angle);F.swing=F.gate.id==="cabinet"||j<=0?1:-1}F.waiting=G;let ot=Rm(F.open,G,A,na||I);F.open!==ot&&(F.open=ot,L(F))}}function Z(d,y){return Pt.clear(d,y)?On.every(A=>{let I=A.gate;if(Math.abs(I.x-d)>3.2||Math.abs(I.z-y)>3.2)return!0;let F=yl(d,y,I);return(I.id==="cross"||I.id==="screen")&&Math.abs(F.along)<.19&&Math.abs(F.cross)>1.23&&Math.abs(F.cross)<Ii.w+.06?!1:A.access==="open"&&A.open>=.78||F.clear}):!1}Oi([0,9.3,0]),Oi([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let d of[-2.4,-7.2,-12.4,4.25])gn(-.1,d,d+8);gn(4.3,-12.95,6),gn(8.35,-12.95,7);let st=S("#625e57",l,.86),nt=S("#536a69",l,.86);function pt(d,y,A,I,F,O=!1){if(I<.33||F<.44)return;let G=(j,rt,_t,Xt,ie,ee,ye=0)=>K(d+(O?rt:j),A+ye,y+(O?j:rt),O?ie:Xt,_t,O?Xt:ie,ee);G(0,0,.048,F*.64,I,st);for(let j of[-1,1])G(j*F*.33,0,.071,.085,I,nt,-.014),G(j*F*.371,0,.094,.035,I,at,-.022);let ot=Math.max(1,Math.floor(I/2.8));for(let j=0;j<ot;j++){let rt=(j+.5)*I/ot-I*.5;G(0,rt,.088,F*.71,.175,H,-.017),G(0,rt,.096,F*.59,.047,nt,-.021)}}K(0,4.56,-2.66,4.7,.26,24.8,H),K(6.26,4.56,-12.95,8.1,.26,4.6,H),pt(0,-2.57,4.404,23.72,4.4),pt(6.36,-12.95,4.396,7.66,4.31,!0);for(let d=0;d<34;d++){let y=9.18-.714*d;K(0,4.35,y,4.66,.136,.105,d%4===0?X:V),d%4===0&&K(0,4.22,y,4.68,.07,.25,H)}for(let d=0;d<12;d++){let y=2.24+d*.707;K(y,4.35,-12.95,.1,.133,4.64,d%4===0?X:V),d%4===0&&K(y,4.24,-12.95,.19,.09,4.56,H)}let mt=S("#737d81",h);v("stone.webp",[mt],{bump:.012,repeatX:8,repeatY:8}),K(6.8,-.52,3.6,8.9,.61,20.5,mt),K(6.77,-.534,-8.7,8.91,.54,4.35,mt);let ut=S("#aeaa9b",h,.61),St=S("#686c6c",h,.8),Ut=document.createElement("canvas");Ut.width=256,Ut.height=128;let It=Ut.getContext("2d"),wt=It.createLinearGradient(0,0,256,128);wt.addColorStop(0,"#1c3032"),wt.addColorStop(.52,"#304448"),wt.addColorStop(1,"#243c40"),It.fillStyle=wt,It.fillRect(0,0,256,128);for(let d=0;d<320;d++){let y=a(d+4)*256,A=a(d+25)*128,I=6+a(d+378)*26;It.strokeStyle=d%4?"#99bbc115":"#e7d4a924",It.lineWidth=.25+a(d+51)*.65,It.beginPath(),It.moveTo(y,A),It.quadraticCurveTo(y+I*.6,A+1.6,y+I,A-.47),It.stroke()}let Ot=new un(Ut);Ot.colorSpace=Pe,Ot.wrapS=Ot.wrapT=qn,Ot.repeat.set(2.2,1.8);let vt=(d,y,A,I)=>K((d.x0+d.x1)*.5,y,(d.z0+d.z1)*.5,d.x1-d.x0,A,d.z1-d.z0,I),Lt=ln.bounds,kt=ln.pool,pe={x0:6,x1:30,z0:-26.5,z1:4.5};for(let d of[{...pe,x1:kt.x0},{...pe,x0:kt.x1},{x0:kt.x0,x1:kt.x1,z0:pe.z0,z1:kt.z0},{x0:kt.x0,x1:kt.x1,z0:kt.z1,z1:pe.z1}])vt(d,-.34,.34,mt);Zt.push(Lt),$t.push(kt,...ln.lawns);for(let d of ln.lawns)vt(d,-.045,.106,fe);let De=yg(n,kt,Ot,{lit:r}),ne=S("#c0b9ab",h,.77),Te=S("#928773",h,.83),Qe=S("#a1865f",h,.71,.13),Le=S("#8b7c65",h,.89),ke=new bi(.093,.099,1,16),$e=new rs(1,8,6);function Rn(d,y,A,I){Dt(d,y,A,.99,.029,.99,Le,0,ke,Math.PI/2),Dt(d,y,A+I*.021,.027,.03,.023,Qe,0,Tt);for(let F=0;F<5;F++){let O=F*Math.PI*2/5;Dt(d+Math.cos(O)*.045,y+Math.sin(O)*.045,A+I*.022,.028,.015,.016,Qe,0,$e,0,O)}}let jr=new bi(.071,.109,1,6),us=new bi(.087,.054,1,8);function fs(d,y,A,I,{bridge:F=!1,height:O=.43,finish:G=()=>0}={}){let ot=A-d,j=I-y,rt=Math.hypot(ot,j);if(rt<.075)return;let _t=-Math.atan2(j,ot),Xt=ot/rt,ie=j/rt,ee=F?.5:.65,ye=Math.max(1,Math.round(rt/ee)),Ae=rt/ye,we=(O-.119)/.311,Kn=yn=>.119+(yn-.119)*we;for(let yn=0;yn<ye;yn++){let oi=(yn+.5)*Ae,ai=d+oi*Xt,Gi=y+oi*ie,Ju=G(ai,Gi),$u=F?Math.atan2(G(ai+.015,Gi)-G(ai-.015,Gi),.03):0;Dt(ai,Ju+O,Gi,Ae+(F?.012:.003),.101,.129,ne,_t,Gt,0,$u),Dt(ai,Ju+O-.067,Gi,Ae-.009,.035,.109,Te,_t,Gt,0,$u),Dt(ai,Ju+.119,Gi,Ae-.011,.059,.139,ut,_t,Gt,0,$u);for(let jg of[-1,1]){let Dp=oi+jg*Ae*.24,Kc=d+Dp*Xt,jc=y+Dp*ie,Ku=G(Kc,jc);Dt(Kc,Ku+Kn(.204),jc,.98,.131*we,.98,ne,_t,jr),Dt(Kc,Ku+Kn(.284),jc,1,.088*we,1,Te,_t,us),K(Kc,Ku+Kn(.352),jc,.111,.075*we,.111,ut,_t)}}for(let yn of[0,rt]){let oi=d+yn*Xt,ai=y+yn*ie,Gi=G(oi,ai);K(oi,Gi+.096,ai,.24,.14,.24,ut,_t),K(oi,Gi+O*.56,ai,.183,O*.76,.183,ne,_t),K(oi,Gi+O+.032,ai,.235,.079,.235,Te,_t),Dt(oi,Gi+O+.113,ai,.106,.074,.106,ne,_t,Tt)}}let xn=ln.bridges[0],lr=(xn.z0+xn.z1)/2,Mg=xn.z1-xn.z0;for(let d of[kt.x0,kt.x1]){let y=(kt.z0+kt.z1)/2,A=kt.z1-kt.z0,I=d===kt.x0?.062:-.062;K(d,-.258,y,.29,.61,A+.13,St),K(d,.056,y,.291,.113,A+.18,ut),K(d,.118,y,.326,.047,A+.18,Te);for(let[F,O]of[[kt.z0+.2,xn.z0-.43],[xn.z1+.39,-10.51],[-9.21,kt.z1-.21]])fs(d+I,F,d+I,O)}for(let d of[kt.z0,kt.z1]){let y=(kt.x0+kt.x1)*.5,A=kt.x1-kt.x0,I=d===kt.z0?.073:-.073;K(y,-.258,d,A,.6,.24,St),K(y,.057,d,A-.19,.112,.29,ut),K(y,.116,d,A-.23,.047,.31,Te),fs(kt.x0+.24,d+I,kt.x1-.24,d+I)}ve(xn,Bs);let tp=21,zc=(xn.x1-xn.x0)/tp;for(let d=0;d<tp;d++){let y=xn.x0+(d+.5)*zc,A=Bs(y,lr),I=Math.atan2(Bs(y+.01,lr)-Bs(y-.01,lr),.02);Dt(y,A-.209,lr,zc+.022,.362,Mg+.3,St,0,Gt,0,I);for(let F of[xn.z0-.155,xn.z1+.155])Dt(y,A-.062,F,zc-.013,.173,.129,d%4?ut:ne,0,Gt,0,I),Dt(y,A+.028,F,zc+.004,.044,.159,Te,0,Gt,0,I),d%3===1&&Rn(y,A-.033,F+(F>lr?.071:-.071),F>lr?1:-1)}for(let d of[xn.z0-.106,xn.z1+.106]){let y=I=>Bs(I,lr),A=[xn.x0+.05,xn.x0+1.5,(xn.x0+xn.x1)*.5,xn.x1-1.5,xn.x1-.05];fs(A[0],d,A.at(-1),d,{bridge:!0,height:.69,finish:y});for(let I of A.slice(1,-1)){let F=y(I);K(I,F+.379,d,.162,.757,.206,ne),K(I,F+.749,d,.224,.098,.253,Te),Dt(I,F+.831,d,.122,.109,.122,ne,0,Tt)}}function ii(d,y,A,I){K(d,-.05,y,A+.6,.42,I+.75,Et),K(d,1.53,y,A,2.7,I,Nt);let F=y+I/2+.065;for(let G=-Math.floor(A/2);G<=Math.floor(A/2);G+=2)K(d+G,1.43,F,.15,2.63,.18,E),an([d+G+.82,F,Math.PI],1.28,1.71,.76,!0);let O=Math.atan2(1.06,I/2);for(let G of[-1,1])Dt(d,3.34,y+G*I*.26,A+.85,.16,Math.hypot(I/2,1.06)+.65,Jt,0,Gt,G*O),K(d,2.83,y+G*(I/2+.35),A+.94,.16,.17,Ft);K(d,3.91,y,A+.46,.17,.15,Ft)}let Lc=document.createElement("canvas");Lc.width=512,Lc.height=128;let Ti=Lc.getContext("2d");Ti.fillStyle="#938e80",Ti.fillRect(0,0,512,128),Ti.globalAlpha=.38,Ti.drawImage(h.image,0,0,512,128),Ti.globalAlpha=1;for(let d=0;d<2;d++){let y=d*64,A=d*64;for(let I=-1;I<4;I++){let F=I*128+A;Ti.fillStyle=I%3?"#615b5015":"#e0d7b921",Ti.fillRect(F,y,128,64),Ti.fillStyle="#504b413e",Ti.fillRect(F,y,128,2),Ti.fillRect(F,y,2,64),Ti.fillStyle="#d5cec01f",Ti.fillRect(F+2,y,1,64)}}let ia=new un(Lc);ia.colorSpace=Pe,ia.wrapS=ia.wrapT=qn,ia.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());let bg=S("#ada99e",ia,.94,0,{side:Xe}),Dc=[],ep=[],np=[];function Sg(d,y,A,I){for(let F of[-1,1]){let O=F*.218,G=.035,ot=.375,j=A*.5,rt=Dc.length/3,_t=I?d-j:y-j,Xt=_t+A;I?Dc.push(_t,G,y+O,Xt,G,y+O,_t,ot,y+O,Xt,ot,y+O):Dc.push(d+O,G,_t,d+O,G,Xt,d+O,ot,_t,d+O,ot,Xt),ep.push(_t/2.86,0,Xt/2.86,0,_t/2.86,1,Xt/2.86,1),np.push(rt,rt+1,rt+2,rt+2,rt+1,rt+3)}}function wg(){let d=new Ge;d.setIndex(np),d.setAttribute("position",new xe(Dc,3)),d.setAttribute("uv",new xe(ep,2)),d.computeVertexNormals();let y=new Ce(d,bg);y.receiveShadow=r,n.add(y)}function ip(d,y,A,I){if(A<.08)return;let F=(G,ot,j,rt,_t,Xt)=>K(d+(I?G:0),ot,y+(I?0:G),I?j:_t,rt,I?_t:j,Xt);F(0,.202,A,.4,.408,Et),Sg(d,y,A,I),F(0,.415,A,.087,.445,ut),F(0,2.38,A,.051,.365,B),F(0,2.528,A+.035,.073,.485,V);for(let G of[-1,1])K(d+(I?0:G*.255),2.581,y+(I?G*.255:0),I?A+.04:.14,.07,I?.14:A+.04,Ft);let O=Math.floor(A/3.25);for(let G=1;G<=O;G++)F((G/(O+1)-.5)*A,.21,.115,.38,.451,ut)}function qe(d,y,A){let I=(y+A)/2,F=A-y;K(d,1.18,I,.29,2.52,F,Nt),ip(d,I,F,!1),K(d,2.52,I,.53,.17,F+.12,Jt),K(d-.13,2.43,I,.17,.061,F+.1,Ft)}function He(d,y,A){let I=(y+A)/2,F=A-y;K(I,1.18,d,F,2.52,.29,Nt),ip(I,d,F,!0),K(I,2.52,d,F+.12,.17,.53,Jt),K(I,2.42,d+.13,F+.1,.058,.17,Ft)}let sa=ln.exits.east,Qr=ln.exits.south,ra=ln.exits.north;qe(Lt.x1+.3,Lt.z0,sa.z-1.42),qe(Lt.x1+.3,sa.z+1.42,Lt.z1),He(Lt.z1-.24,Lt.x0,Qr.x-1.42),He(Lt.z1-.24,Qr.x+1.42,Lt.x1+.34),He(Lt.z0-.23,Lt.x0,ra.x-1.42),He(Lt.z0-.23,ra.x+1.42,Lt.x1+.34),qe(Lt.x0+.225,Lt.z0,-14.91),qe(Lt.x0+.225,-10.97,Lt.z1);function pn(d,y,A,I=!1,F={}){let O=[d,y,A];Oi(O,{outer:!0,open:I,...F});let G=Math.cos(A),ot=-Math.sin(A);for(let j of[-1,1])Un(d+j*1.76*G,y+j*1.76*ot,4.03);for(let j=-2;j<=2;j++){let rt=j*.22;be(O,0,4.512-Math.abs(j)*.123,rt,4.31+Math.abs(j)*.14,.122,.277,Jt)}be(O,0,4.67,0,4.48,.082,.15,Ft),be(O,0,4.09,0,4.1,.15,.916,X)}pn(Lt.x1+.26,sa.z,Math.PI/2,!0),pn(Qr.x,Lt.z1-.17,0,Qr.open,{id:"yardSouth",label:Qr.label}),pn(ra.x,Lt.z0-.16,Math.PI,ra.open,{id:"yardNorth",label:ra.label});let ds=[Lt.x1+.26,sa.z,Math.PI/2],Uc=S("#a78350",null,.61,.29),Eg=S("#4e382c",l,.69);be(ds,0,3.98,-.53,2.038,.78,.145,Eg),be(ds,0,3.982,-.61,1.77,.753,.032,z);for(let d of[3.59,4.37])be(ds,0,d,-.608,2.11,.039,.096,Uc);for(let d of[-1,1]){let y=d*1.196;be(ds,y,3.945,-.57,.246,.63,.089,E),be(ds,y,4.31,-.567,.332,.07,.155,Uc),be(ds,d*1.56,4.22,-.427,.294,.13,.28,X),be(ds,d*1.56,4.13,-.431,.225,.06,.237,Uc),be(ds,d*1.57,3.65,-.396,.401,.12,.27,B)}for(let d=0;d<12;d++){let y=(d-5.5)*.291;be(ds,y,4.315,-.654,.093,.083,.05,[X,Uc,V][d%3])}let Su=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[d,y,A]of r?Su:[Su[0],Su[3]]){let I=new _c("#ffbb78",A,5.6,2);I.position.set(d,1.71,y),n.add(I),ni(d+.38,.012,y,1.24,u,!1,.73,.11)}let Tg=new Lr(1,1),sp=S("#4e5441",h,.99),rp=S("#5c584c",h,.96);for(let d of ln.trees){for(let y=0;y<7;y++){let A=y*2.399+d.variant*.58,I=.14+a(y+d.variant*27)*.11,F=d.x+Math.cos(A)*I,O=d.z+Math.sin(A)*I;Dt(F,.038,O,.093+a(y+19)*.043,.071+a(y+10)*.055,.084,y%3?rp:sp,A,Tg,.16,.22)}ni(d.x,.019,d.z,2.14,u,!1,.67,.34)}let Ag=X1({block:Dt,surface:m,stone:h,wood:l}),oa=[],op=[],Cg=V1(le.galleries);function ap(d,y,A=0){return A<3&&(Cg(d,y,.22)||H1(oa,d,y))?!1:(A<3&&_.push([d,y,4,.76]),Ag(d,y,A),!0)}function Ls(d,y){op.push([d,y])}for(let[d,y]of ln.posts)Ls(d,y);let $n=En.bounds,wu=$n.x1+.19,Eu=$n.z0-.18,Tu=$n.z1+.18;function Bn(d,y,A,I,F=!1){let O=y===I,G=O?A-d:I-y,ot=(d+A)*.5,j=(y+I)*.5;K(ot,1.9,j,O?G:.185,3.8,O?.185:G,Nt),K(ot,.49,j,O?G:.214,.78,O?.214:G,H),K(ot,.91,j,O?G:.227,.084,O?.227:G,B);let rt=Math.max(1,Math.floor(G/1.13));if(G>.39)for(let _t=0;_t<rt;_t++)for(let Xt of[-.118,.118]){let ie=((_t+.5)/rt-.5)*G,ee=G/rt-.091;K(ot+(O?ie:Xt),.47,j+(O?Xt:ie),O?ee:.043,.47,O?.043:ee,B),K(ot+(O?ie:Xt*1.22),.47,j+(O?Xt*1.22:ie),O?ee-.068:.018,.36,O?.018:ee-.068,H)}for(let _t of[3.51,3.65,3.87])K(ot,_t,j,O?G:.22,.075,O?.22:G,_t===3.65?Y:B);if(!F)for(let[_t,Xt]of[[.23,1],[.77,-1]]){let ie=O?d+G*_t:d,ee=O?y:y+G*_t,ye=Math.min(1.05,G*.36);K(ie,2.035,ee,O?ye:.226,1.35,O?.226:ye,H);let Ae=O?[ie,ee+.173,Math.PI]:[ie+.173,ee,-Math.PI/2],we=O?[ie,ee-.173,0]:[ie-.173,ee,Math.PI/2];an(Ae,ye-.11,1.29,1.39,!0),an(we,ye-.11,1.29,1.39,!0)}}for(let d of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Bn(...d);function hr(d,y,A,I){y>3&&oa.push(...d);let F=ot=>Array.from(new Set(d.flatMap(j=>[j[ot+"0"],j[ot+"1"]]))).sort((j,rt)=>j-rt),O=F("x"),G=F("z");for(let ot=1;ot<O.length;ot++)for(let j=1;j<G.length;j++){let[rt,_t,Xt,ie]=[O[ot-1],O[ot],G[j-1],G[j]],ee=(rt+_t)*.5,ye=(Xt+ie)*.5;d.some(Ae=>tn(Ae,ee,ye))&&vt({x0:rt,x1:_t,z0:Xt,z1:ie},y,A,I)}}let cp=En.approach.slice(0,4);Zt.push(...En.approach),hr(cp,4.14,.28,H),pt(37.22,-12.95,4.017,4.77,2.45,!0),pt(40.74,-16.35,4.019,4.3,2.62);for(let d=0;d<10;d++)for(let y=0;y<8;y++){let A=34.55+(d+.5)*1.01,I=-19.12+(y+.5)*1;if(!cp.some(O=>tn(O,A,I)))continue;K(A,4,I,1.02,.105,.17,(y+d)%4===0?E:V)}for(let[d,y,A]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])gn(d,y,A);Zt.push($n),$t.push(...En.lawns);for(let d of En.lawns)vt(d,-.045,.106,fe);qe($n.x0-.16,$n.z0,-18.8),qe($n.x0-.16,-16.08,$n.z1),pn($n.x0-.13,En.entries.toCourt.z,Math.PI/2,!0);let aa=En.exits.east,ca=En.exits.north,la=En.exits.south;qe(wu,$n.z0,aa.z-1.42),qe(wu,aa.z+1.42,$n.z1),He(Eu,$n.x0,ca.x-1.42),He(Eu,ca.x+1.42,$n.x1+.19),He(Tu,$n.x0,la.x-1.42),He(Tu,la.x+1.42,$n.x1+.19),pn(wu,aa.z,Math.PI/2,aa.open),pn(ca.x,Eu,Math.PI,ca.open,{id:"residenceNorth",label:ca.label}),pn(la.x,Tu,0,la.open,{id:"residenceSouth",label:la.label}),ii(47.22,-28.54,8.63,3.71),ii(60.35,-4.75,6.65,3.66);for(let[d,y]of En.posts)Ls(d,y);let gi=bn.bounds,to=bn.northGate,ha=bn.eastGate,Au=gi.z0-.18,Cu=gi.z1+.18,Ru=gi.x1+.18,Pu=gi.x0-.15,ua=54.34,lp=52.92,hp=55.76;Zt.push(...bn.approach),hr(bn.approach,4.18,.24,H),pt(ua,-28.05,4.061,5.27,2.67);for(let d of[lp,hp])Bn(d,-31,d,-24.83);for(let d=0;d<6;d++){let y=-30.61+d*1.03;K(ua,4.03,y,2.91,.132,.179,d%2?V:X)}gn(ua,-28.16,18),Zt.push(gi),$t.push(...bn.lawns);for(let d of bn.lawns)vt(d,-.045,.106,fe);He(Cu,gi.x0,lp),He(Cu,hp,gi.x1),pn(ua,Cu,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),He(Au,gi.x0,to.x-1.42),He(Au,to.x+1.42,gi.x1),qe(Ru,gi.z0,ha.z-1.42),qe(Ru,ha.z+1.42,gi.z1),pn(to.x,Au,Math.PI,to.open,{id:"northCourtNorth",label:to.label}),pn(Ru,ha.z,Math.PI/2,ha.open,{id:"northCourtEast",label:ha.label});let fa=bn.westGate;qe(Pu,gi.z0,fa.z-1.42),qe(Pu,fa.z+1.42,gi.z1),pn(Pu,fa.z,-Math.PI/2,fa.open,{id:"northCourtWest",label:fa.label});for(let d=0;d<bn.arcade.length;d++){let y=bn.arcade[d];if(Un(46.1,y,3.81),Un(47.24,y,3.81),bn.arcade[d+1]-y<2.1){let A=y+.98;dn(46.14,A,1.96),K(46.64,4.35,A,1.73,.27,2,H),K(46.64,4.52,A,2.06,.17,2.05,Jt)}}ii(47.47,-47.33,8.95,3.92),ii(60.49,-48.16,8.48,3.89);for(let[d,y]of bn.posts)Ls(d,y);let Ke=sn.bounds,_n=sn.pond,eo=sn.northGate,ur=sn.eastGate,Nc=sn.entry.x,up=52.88,fp=55.8;Zt.push(...sn.approach),hr(sn.approach,4.23,.23,H),pt(Nc,-48.46,4.114,6.37,2.63);for(let d of[up,fp])Bn(d,-51.32,d,-44.5);for(let d=0;d<7;d++){let y=-50.94+d*1.03;K(Nc,4.07,y,2.87,.135,.178,d%3?V:X)}gn(Nc,-48.23,21),He(Ke.z1+.15,Ke.x0,up),He(Ke.z1+.15,fp,Ke.x1),pn(Nc,Ke.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),He(Ke.z0-.18,Ke.x0,eo.x-1.42),He(Ke.z0-.18,eo.x+1.42,Ke.x1+.19),qe(Ke.x1+.18,Ke.z0,ur.z-1.42),qe(Ke.x1+.18,ur.z+1.42,Ke.z1),qe(Ke.x0-.16,Ke.z0,Ke.z1),pn(eo.x,Ke.z0-.18,Math.PI,eo.open,{id:"gardenNorth",label:eo.label}),pn(Ke.x1+.18,ur.z,Math.PI/2,ur.open,{id:"gardenEast",label:ur.label});let fr=new Bo;fr.moveTo(Ke.x0,-Ke.z0),fr.lineTo(Ke.x1,-Ke.z0),fr.lineTo(Ke.x1,-Ke.z1),fr.lineTo(Ke.x0,-Ke.z1),fr.closePath();let dp=new Ir;dp.absellipse(_n.x,-_n.z,_n.rx+.08,_n.rz+.08,0,Math.PI*2,!0),fr.holes.push(dp);let pp=new pc(fr,42),Fc=pp.attributes.uv;for(let d=0;d<Fc.count;d++)Fc.setXY(d,Fc.getX(d)*.12,Fc.getY(d)*.12);let Oc=new Ce(pp,fe);Oc.rotation.x=-Math.PI*.5,Oc.position.y=.008,Oc.receiveShadow=r,n.add(Oc);let Rg=bu(n,{x:_n.x,z:_n.z,rx:_n.rx+.045,rz:_n.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},Ot,{lit:r}),Pg=new Lr(1,1);for(let[d,y,A]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let I=_n.x+Math.cos(d)*(_n.rx-.22),F=_n.z+Math.sin(d)*(_n.rz-.27);Dt(I,A*.27-.077,F,y,A*.68,y*.81,d>2&&d<3?Et:ut,d,Pg,.12,.34)}for(let d=0;d<56;d++){let y=d/56*Math.PI*2,A=(d+1)/56*Math.PI*2,I=_n.x+Math.cos(y)*(_n.rx+.105),F=_n.x+Math.cos(A)*(_n.rx+.105),O=_n.z+Math.sin(y)*(_n.rz+.105),G=_n.z+Math.sin(A)*(_n.rz+.105),ot=Math.hypot(F-I,G-O),j=-Math.atan2(G-O,F-I),rt=(I+F)*.5,_t=(O+G)*.5;K(rt,-.163,_t,ot+.02,.25,.174,Et,j),K(rt,-.029,_t,ot+.009,.132,.197,d%5===0?Et:ut,j),K(rt,.043,_t,ot+.004,.031,.15,ne,j)}let Ig=S("#c0bcab",Bt,.94,0,{side:Xe});function mp(d){for(let y of d.paths){let A=[],I=[],F=[];for(let ot=0;ot<y.length;ot++){let[j,rt]=y[ot],[_t,Xt]=y[Math.max(0,ot-1)],[ie,ee]=y[Math.min(y.length-1,ot+1)],ye=Math.hypot(ie-_t,ee-Xt),Ae=d.pathHalfWidth;for(let we of[-1,1]){let Kn=j+(ee-Xt)/ye*Ae*we,yn=rt-(ie-_t)/ye*Ae*we;A.push(Kn,.026,yn),I.push(Kn/4.24,-yn/4.24)}if(ot>0){let we=ot*2;F.push(we-2,we-1,we,we,we-1,we+1)}}let O=new Ge;O.setIndex(F),O.setAttribute("position",new xe(A,3)),O.setAttribute("uv",new xe(I,2)),O.computeVertexNormals();let G=new Ce(O,Ig);G.receiveShadow=r,n.add(G)}}mp(sn);let Iu=sn.pavilion,zu=Iu.x,Lu=Iu.z,Ds=(d,y,A,I,F)=>{let O=new Ce(new bi(y,A,I,6),F);O.rotation.y=Math.PI/6,O.position.set(zu,d,Lu),O.castShadow=r,O.receiveShadow=r,n.add(O)};Ds(-.04,2.38,2.41,.1,ut),Ds(.01,2.35,2.39,.06,Et);for(let[d,y]of Iu.columns)Un(d,y);Ds(4.24,2.61,2.62,.16,Y),Ds(4.38,2.86,2.89,.12,Ft),Ds(4.55,2.98,3.12,.213,Jt),Ds(4.89,2.35,2.98,.49,Jt),Ds(5.34,1.08,2.36,.41,Jt),Ds(5.62,.4,1.08,.22,Ft),Me(zu,5.88,Lu,.115,.39,ct),gn(zu,Lu,26);for(let[d,y]of sn.lamps)Ls(d,y);let Bc=new Lr(1,1);for(let[d,y]of sn.rocks.entries())Dt(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,d%2?Et:ut,d*.86,Bc,.19,.28);ii(48.05,-75.25,8.8,4),ii(60.16,-75.14,8.9,3.85);let Pn=jn.bounds,zg=jn.approach,Oe=jn.water,Ai=jn.bridge,no=Pn.x0-.16,dr=Pn.x1+.18,da=ur.z;Zt.push(zg);for(let d of[da-1.41,da+1.41])He(d,ur.x,no);qe(no,Pn.z0,da-1.42),qe(no,da+1.42,Pn.z1),pn(no,da,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),He(Pn.z0-.16,no,dr),He(Pn.z1+.16,no,dr);let Bi=jn.eastGate;qe(dr,Pn.z0,Bi.z-1.42),qe(dr,Bi.z+1.42,Pn.z1);let kc=(d,y,A,I)=>K((d+y)/2,-.019,(A+I)/2,y-d,.052,I-A,fe);kc(Pn.x0,Oe.x0,Pn.z0,Pn.z1),kc(Oe.x1,Pn.x1,Pn.z0,Pn.z1),kc(Oe.x0,Oe.x1,Pn.z0,Oe.z0),kc(Oe.x0,Oe.x1,Oe.z1,Pn.z1);let Lg=bu(n,{x:(Oe.x0+Oe.x1)*.5,z:(Oe.z0+Oe.z1)*.5,rx:(Oe.x1-Oe.x0)*.5,rz:(Oe.z1-Oe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},Ot,{lit:r});for(let d of[Oe.x0,Oe.x1])for(let[y,A]of[[Oe.z0,Ai.z0],[Ai.z1,Oe.z1]]){let I=Math.ceil((A-y)/.76),F=(A-y)/I,O=d===Oe.x0?1:-1;for(let ot=0;ot<I;ot++){let j=y+(ot+.5)*F;K(d,-.137,j,.22,.21,F+.005,Et),K(d+O*.025,-.03,j,.215,.164,F-.013,ot%4?ut:Et),K(d+O*.025,.06,j,.235,.034,F-.006,ne)}let G=d+O*.09;fs(G,y+.23,G,y+Math.min(1.63,(A-y)*.41),{height:.38}),fs(G,A-Math.min(1.74,(A-y)*.42),G,A-.24,{height:.38})}for(let d of[Oe.z0,Oe.z1]){let y=(Oe.x0+Oe.x1)*.5;K(y,-.048,d,Oe.x1-Oe.x0,.22,.22,ut),K(y,.064,d,Oe.x1-Oe.x0+.1,.035,.23,ne),fs(Oe.x0+.13,d,Oe.x1-.13,d,{height:.38})}mp(jn),ve(Ai,yr);let Gc=(Ai.z0+Ai.z1)/2,Dg=Ai.z1-Ai.z0,Du=18,Uu=(Ai.x1-Ai.x0)/Du;for(let d=0;d<Du;d++){let y=Ai.x0+(d+.5)*Uu,A=yr(y,Gc),I=Math.atan2(yr(y+.01,Gc)-yr(y-.01,Gc),.02);K(y,A-.18,Gc,Uu+.016,.31,Dg+.21,Et,0,Gt,0,I);for(let F of[Ai.z0-.077,Ai.z1+.077])K(y,A+.27,F,Uu+.012,.113,.126,ut,0,Gt,0,I),(d%4===0||d===Du-1)&&K(y,A+.143,F,.123,.36,.15,Et)}for(let[d,y]of jn.lamps)Ls(d,y);for(let[d,y]of jn.rocks.entries())Dt(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,d%2?Et:ut,d*.86,Bc,.19,.28);let si=vr,ue=si.frame;pn(dr,Bi.z,Math.PI/2,Bi.open,{id:"eastGardenEast",label:Bi.label}),Zt.push(...si.arms);let Ug=[{x0:Bi.x-.14,x1:ue.west+.02,z0:ue.neckNorth-.18,z1:ue.neckSouth+.2},{x0:ue.west-.18,x1:ue.east+.2,z0:ue.north-.14,z1:ue.south+.17}];hr(Ug,4.52,.23,H),Bn(Bi.x,ue.neckNorth,ue.west,ue.neckNorth),Bn(Bi.x,ue.neckSouth,ue.west,ue.neckSouth),He(ue.south,ue.west,ue.east),qe(ue.east,ue.north,ue.south);let Vc=ue.south-ue.north,Hc=(ue.north+ue.south)/2;K(ue.east,3.54,Hc,.265,1.96,Vc,Nt),K(ue.east-.155,3.94,Hc,.128,.21,Vc,H),K(ue.east-.18,3.86,Hc,.07,.042,Vc,at),K(ue.east-.16,2.77,Hc,.08,.102,Vc,B);for(let d=0;d<si.bays.length;d++){let y=si.bays[d];Un(ue.west,y),d&&dn(ue.west,(y+si.bays[d-1])/2,y-si.bays[d-1]);let A=[ue.east-.14,y,Math.PI/2];be(A,0,1.52,.143,1.72,1.79,.154,H),an(A,1.58,1.27,1.03,!0)}let Wc=ue.west+.03,Ng=[[ue.north,ue.neckNorth],[ue.neckSouth,ue.south]];for(let[d,y]of Ng){if(y-d<.25)continue;let A=(d+y)*.5,I=y-d;K(Wc,.143,A,.38,.28,I,Et),K(Wc,.8,A,.225,.129,I,B),K(Wc,.34,A,.19,.09,I,H);let F=Math.floor(I/.47);for(let O=0;O<F;O++)K(Wc,.57,d+(O+.5)*I/F,.1,.46,.104,O%5===0?E:B)}for(let d=0;d<15;d++){let y=ue.north+.54+d*1.22;K(ue.center,4.21,y,3.54,.15,.143,d%3?V:X)}for(let[d,y]of si.lanterns.entries())gn(ue.center,y,31+d);gn(91.37,Bi.z,30);let Nu=ue.south-ue.north+.52,Xc=(ue.north+ue.south)/2;for(let d of[-1,1]){let y=ue.center+d*1.03;Dt(y,4.91,Xc,2.24,.19,Nu,Jt,0,Gt,0,-d*.345),K(ue.center+d*2.087,4.57,Xc,.108,.13,Nu+.07,Ft),K(91.91,4.64,Bi.z+d*1.72,4.95,.15,.16,Jt)}K(ue.center,5.25,Xc,.198,.16,Nu+.2,Ft),pt(ue.center,Xc,4.343,ue.south-ue.north-.49,ue.east-ue.west-.19),He(ue.north,ue.west-.05,si.end.x-1.42),He(ue.north,si.end.x+1.42,ue.east+.05),pn(si.end.x,si.end.z,Math.PI,si.end.open,{id:"sideGalleryNorth",label:si.end.label}),K(92.1,-.07,-74.7,5.32,.14,14.95,fe),qe(dr,ue.north,Pn.z0-.16),He(ue.north,dr,ue.west-.04),ii(106.6,-86.86,7.4,4.1);function qc(d,y,{room:A=!1,id:I,label:F}={}){for(let[O,G,ot,j,rt]of[["n",d.z0,d.x0,d.x1,"z"],["s",d.z1,d.x0,d.x1,"z"],["w",d.x0,d.z0,d.z1,"x"],["e",d.x1,d.z0,d.z1,"x"]]){let _t=y.filter(ee=>ee.side===O).sort((ee,ye)=>ee.axis-ye.axis),Xt=(ee,ye)=>{if(!(ye-ee<.025))if(A){rt==="z"?Bn(ee,G,ye,G):Bn(G,ee,G,ye);let Ae=rt==="z",we=(ee+ye)*.5;K(Ae?we:G,3.98,Ae?G:we,Ae?ye-ee:.204,.4,Ae?.204:ye-ee,H),K(Ae?we:G,4.11,Ae?G:we,Ae?ye-ee:.234,.046,Ae?.234:ye-ee,at)}else rt==="z"?He(G,ee,ye):qe(G,ee,ye)},ie=ot;for(let ee of _t){Xt(ie,Math.max(ot,ee.axis-1.42)),ie=ee.axis+1.42;let ye=rt==="z"?ee.axis:G,Ae=rt==="z"?G:ee.axis,we=O==="n"?Math.PI:O==="s"?0:O==="e"?Math.PI/2:-Math.PI/2;ee.skip||pn(ye,Ae,we,ee.open,{id:A?I:I&&`${I}:${O}:${ee.axis}`,label:ee.label||F,requires:ee.requires})}Xt(ie,j)}}function gp(d,y=!1){Zt.push(...d.arms),hr(d.arms,4.32,.22,H);let A=[...new Set(d.arms.flatMap(j=>[j.x0,j.x1]))].sort((j,rt)=>j-rt),I=[...new Set(d.arms.flatMap(j=>[j.z0,j.z1]))].sort((j,rt)=>j-rt),F=(j,rt)=>d.arms.some(_t=>j>_t.x0&&j<_t.x1&&rt>_t.z0&&rt<_t.z1),O=(j,rt,_t)=>[0,d.line.length-1].some(Xt=>{let[ie,ee]=d.line[Xt],[ye,Ae]=d.line[Xt?Xt-1:1];return _t==="z"?ye===ie&&Math.abs(rt-ee)<.6&&Math.abs(j-ie)<=d.w:Ae===ee&&Math.abs(j-ie)<.6&&Math.abs(rt-ee)<=d.w}),G=(j,rt,_t)=>{if(O((rt+_t)/2,j,"z"))return;let Xt=Math.ceil((_t-rt)/4.3);for(let ie=0;ie<Xt;ie++)Bn(rt+(_t-rt)*ie/Xt,j,rt+(_t-rt)*(ie+1)/Xt,j)},ot=(j,rt,_t)=>{if(O(j,(rt+_t)/2,"x"))return;let Xt=Math.ceil((_t-rt)/4.3);for(let ie=0;ie<Xt;ie++)Bn(j,rt+(_t-rt)*ie/Xt,j,rt+(_t-rt)*(ie+1)/Xt)};for(let j of A)for(let rt=1;rt<I.length;rt++){let _t=I[rt-1],Xt=I[rt],ie=(_t+Xt)/2;F(j-.008,ie)!==F(j+.008,ie)&&ot(j,_t,Xt)}for(let j of I)for(let rt=1;rt<A.length;rt++){let _t=A[rt-1],Xt=A[rt],ie=(_t+Xt)/2;F(ie,j-.008)!==F(ie,j+.008)&&G(j,_t,Xt)}for(let j=1;j<d.line.length;j++){let[rt,_t]=d.line[j-1],[Xt,ie]=d.line[j],ee=Math.hypot(rt-Xt,_t-ie),ye=Math.max(1,Math.floor(ee/1.3));for(let we=0;we<ye;we++){let Kn=(we+.5)/ye,yn=rt+(Xt-rt)*Kn,oi=_t+(ie-_t)*Kn;K(yn,4.14,oi,rt===Xt?d.w*2+.12:.17,.14,rt===Xt?.17:d.w*2+.12,we%3===0?X:V)}y?Nn.segment(rt,_t,Xt,ie,d.w-.08,4.08,{blush:!0}):ee>1.4&&pt((rt+Xt)/2,(_t+ie)/2,4.192,ee-.39,d.w*2-.21,rt!==Xt);let Ae=Math.max(1,Math.floor(ee/5.6));for(let we=0;we<Ae;we++){let Kn=(we+.5)/Ae;gn(rt+(Xt-rt)*Kn,_t+(ie-_t)*Kn,40+j+we)}}}let xp=S("#53624f",l,.83),_p=S("#765354",l,.87),Fg=S("#aa865f",l,.91);function Fu(d){let{x:y,z:A,w:I,d:F,kind:O}=d;if(O==="bookWall"){K(y,1.05,A,I,1.98,.081,H);for(let G of[-1,0,1])K(y+G*(I*.5-.056),1.01,A,.114,2,F+.06,B);for(let G of[.21,.59,1,1.43,1.89])if(K(y,G,A,I,.071,F+.16,B),G<1.6)for(let ot=0;ot<11;ot++){let j=y-I*.435+ot*I*.086,rt=.165+ot*7%5*.021;K(j,G+.04+rt*.5,A+F*.13,.16+ot%4*.025,rt,F*.7,[me,J,B,X][(ot+Math.round(G*8))%4])}}else if(O==="rack"){K(y,1.08,A,I,.16,F,H),K(y,2.01,A,I+.12,.14,F+.1,B);for(let G of[-1,1])K(y,1.02,A+G*(F-.11)*.5,I,2.03,.12,H);for(let G of[.23,.61,1.05,1.51])K(y,G,A,I,.072,F,B);for(let G=0;G<8;G++){let ot=A-F*.36+G*F*.103;K(y,.84+G%2*.025,ot,I*.68,.32,.115,[me,X,B][G%3]),K(y,1.27+G%3*.035,ot,I*.6,.29,.135,[me,J,B][G%3])}}else if(O==="chest")K(y,.33,A,I,.64,F,H),K(y,.68,A,I+.07,.11,F+.07,B),K(y,.41,A+F*.52,I*.16,.12,.038,ct);else if(O==="bed"){K(y,.23,A,I,.39,F,H),K(y,.46,A,I-.19,.2,F-.17,xp),K(y-.55,.6,A+.03,I*.64,.12,F*.83,_p);for(let G of[-1,1])for(let ot of[-1,1])K(y+G*(I*.5-.07),1.25,A+ot*(F*.5-.07),.13,2.5,.13,B);K(y,2.49,A,I+.13,.14,F+.13,B),K(y-I*.46,1.49,A,.08,1.81,F-.02,gt)}else if(O==="screen"){K(y,.12,A,I+.2,.19,F+.23,H),K(y,1.06,A,I,1.65,F,B);for(let G=-1;G<=1;G++)an([y+G*I/3,A+F*.55,Math.PI],I/3-.17,1.25,.44,!0)}else{let G=O==="bench"?.46:.76;K(y,G,A,I+.065,.12,F+.065,B);for(let ot of[-1,1])for(let j of[-1,1])K(y+ot*I*.37,G*.48,A+j*F*.34,.13,G*.98,.13,H);O==="table"&&(K(y+.37,G+.086,A+.04,.73,.041,.33,me),K(y-.67,G+.095,A-.053,.26,.115,.23,ht))}}function Og(d){let y=d.bounds,A=(y.x0+y.x1)/2,I=(y.z0+y.z1)/2,F=y.x1-y.x0,O=y.z1-y.z0;qc(y,[d.door],{room:!0,id:d.id,label:d.label}),K(A,4.28,I,F+.66,.28,O+.51,H),K(A,4.41,I,F+.98,.16,O+.83,X);for(let G of[-1,1]){let ot=(O+1.16)*.5;Dt(A,4.93,I+G*ot*.48,F+1.36,.19,ot+.24,Jt,0,Gt,G*.26,0),K(A,4.56,I+G*(ot+.08),F+1.44,.14,.12,Ft)}K(A,5.29,I,F+1.53,.145,.16,Ft),pt(A,I,4.123,F-.57,O-.4,!0);for(let G=y.x0+.95;G<y.x1-.4;G+=1.36)K(G,4.03,I,.145,.15,O+.3,V);for(let G of[A-F*.23,A+F*.23])$r(G,I,Math.round(G)%31);if(d.style!=="guard"){let G=d.style==="private"||d.style==="reading"?xp:_p;K(A,.004,I,F*.53,.032,O*.54,Fg),K(A,.018,I,F*.53-.2,.022,O*.54-.2,G)}for(let G of d.furniture)Fu(G)}for(let d of ml.links)gp(d);for(let d of ml.courts){let y=d.bounds;Zt.push(y),$t.push(...d.lawns);for(let A of d.lawns)vt(A,-.045,.106,fe);qc(y,d.gates,{id:d.id});for(let[A,I]of d.lamps)Ls(A,I);for(let A of d.rooms)Og(A)}let Ue=Ii,Ou=S("#564739",h,.91),Bg=S("#6d554b",l,.83);function kg(){Zt.push(...Ue.arms),hr(Ue.arms,4.33,.231,H);let d=[];for(let O of Ue.arms)d.push({x0:O.x0-11.1,x1:O.x1+11.1,z0:O.z0-9.4,z1:O.z1+9.4});hr(d,-.188,.164,Ou),He(-30.63,120.4,232.3),He(-10.35,120.4,234),qe(234,-81.4,-30.6),qe(255.12,-80.4,-30.4),qe(120.41,-29.6,-24.8),He(-41.12,97.32,114.3),ii(132.03,-33.95,9.12,4.85),ii(154.7,-34.86,12.5,5.1),ii(187.14,-34.7,11.8,5),ii(218.83,-7.42,12.1,4.9),ii(260.96,-58.63,9.5,4.9),ii(228.4,-69.3,10.3,5.5);let y=[...new Set(Ue.arms.flatMap(O=>[O.x0,O.x1]))].sort((O,G)=>O-G),A=[...new Set(Ue.arms.flatMap(O=>[O.z0,O.z1]))].sort((O,G)=>O-G),I=(O,G)=>Ue.arms.some(ot=>O>ot.x0&&O<ot.x1&&G>ot.z0&&G<ot.z1);function F(O,G,ot,j){let rt=G-O,_t=(O+G)*.5;if(rt<.015||!j&&Math.abs(ot-Ue.line[0][0])<.52&&Math.abs(_t-Ue.line[0][1])<=Ue.w||j&&Math.abs(ot-Ue.line.at(-1)[1])<.62&&Math.abs(_t-Ue.line.at(-1)[0])<=Ue.w)return;K(j?_t:ot,.68,j?ot:_t,j?rt:.2,1.37,j?.2:rt,Nt),K(j?_t:ot,.158,j?ot:_t,j?rt:.3,.3,j?.3:rt,Ou),K(j?_t:ot,1.376,j?ot:_t,j?rt:.33,.12,j?.33:rt,ne);let Xt=Math.max(1,Math.ceil(rt/3.62)),ie=rt/Xt;for(let ee=0;ee<Xt;ee++){let ye=O+(ee+.5)*ie,Ae=j?ye:ot,we=j?ot:ye;K(Ae,.21,we,.34,.34,.35,ut),Me(Ae,2.07,we,.132,3.54,E),K(Ae,3.96,we,.47,.23,.47,Bg),K(Ae,4.103,we,.53,.105,.52,X)}K(j?_t:ot,4.09,j?ot:_t,j?rt:.24,.23,j?.24:rt,B),K(j?_t:ot,4.263,j?ot:_t,j?rt+.07:.52,.112,j?.52:rt+.07,Jt)}for(let O of y)for(let G=1;G<A.length;G++){let ot=A[G-1],j=A[G],rt=(ot+j)*.5;I(O-.008,rt)!==I(O+.008,rt)&&F(ot,j,O,!1)}for(let O of A)for(let G=1;G<y.length;G++){let ot=y[G-1],j=y[G],rt=(ot+j)*.5;I(rt,O-.008)!==I(rt,O+.008)&&F(ot,j,O,!0)}for(let O=1;O<Ue.line.length;O++){let[G,ot]=Ue.line[O-1],[j,rt]=Ue.line[O],_t=Math.hypot(j-G,rt-ot),Xt=Math.max(1,Math.ceil(_t/2.42));for(let ee=0;ee<Xt;ee++){let ye=(ee+.5)/Xt,Ae=G+(j-G)*ye,we=ot+(rt-ot)*ye;K(Ae,4.16,we,G===j?Ue.w*2+.18:.128,.133,G===j?.128:Ue.w*2+.18,ee%3?V:X)}O===Ue.line.length-1&&Nn.segment(G,ot,j,rt,Ue.w-.1,4.09,{blush:!0});let ie=Math.max(1,Math.round(_t/8.1));for(let ee=0;ee<ie;ee++){let ye=(ee+.5)/ie;gn(G+(j-G)*ye,ot+(rt-ot)*ye,60+O*7+ee)}}for(let O of Ue.gates.filter(G=>G.id==="cross"||G.id==="screen")){O.axis==="x"?(qe(O.x,O.z-Ue.w,O.z-1.42),qe(O.x,O.z+1.42,O.z+Ue.w)):(He(O.z,O.x-Ue.w,O.x-1.42),He(O.z,O.x+1.42,O.x+Ue.w)),pn(O.x,O.z,O.axis==="x"?Math.PI/2:Math.PI,!0);let G=[O.x,O.z,O.axis==="x"?Math.PI/2:Math.PI];be(G,0,3.94,-.49,1.87,.3,.103,H),be(G,0,3.78,-.56,1.91,.039,.096,at)}}function Gg(){let d=Ue.court,y=Ue.room,A=Ue.gallery,I=Ue.threshold;Zt.push(d,A),$t.push(...Ue.lawns);for(let _t of Ue.lawns)vt(_t,-.045,.106,fe);qc(d,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Ue.courtyardEntry,open:!0},{side:"e",axis:Gs.line[0][1],open:!0}]);for(let[_t,Xt]of Ue.posts)Ls(_t,Xt);for(let _t of[A.x0,A.x1])Bn(_t,A.z0,_t,d.z0,!0);let F=(A.x0+A.x1)*.5,O=A.x1-A.x0,G=(y.z0+d.z0)*.5,ot=d.z0-y.z0;oa.push({x0:A.x0-.4,x1:A.x1+.4,z0:y.z0-.26,z1:d.z0+.26}),Bn(A.x0,y.z0,A.x1,y.z0,!0),Bn(A.x0,y.z0,A.x0,A.z0,!0),Bn(A.x1,y.z0,A.x1,A.z0,!0);for(let _t of Ue.adjacentRooms)Bn(_t.bounds.x1,y.z0,_t.bounds.x1,A.z0,!0);let j=[...Ue.adjacentRooms,{id:"shinRoom",x:I,bounds:y}],rt=A.x0;for(let _t of j){Bn(rt,A.z0,_t.x-1.42,A.z0,!0);let Xt=_t.id==="shinRoom";pn(_t.x,A.z0,0,!1,{id:_t.id,label:Xt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),rt=_t.x+1.42}Bn(rt,A.z0,A.x1,A.z0,!0);for(let _t of[y.z0,A.z0,d.z0])K(F,3.97,_t,O+.075,.43,.186,H),K(F,4.105,_t,O+.11,.051,.23,V);K(F,4.28,G,O+.45,.251,ot+.43,H);for(let _t of[-1,1])Dt(F,4.86,G+_t*ot*.26,O+.8,.154,ot*.547+.33,Jt,0,Gt,_t*.275,0);K(F,5.25,G,O+.9,.138,.146,Ft),Nn.segment(A.x0+.14,-105.6,A.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let _t of[243.68,249.4,254.48])gn(_t,-105.67,Math.round(_t))}function Vg(){let d=Gs,y=d.bounds,[A]=d.line.at(-1);gp(d,!0),Zt.push(y),$t.push(...d.lawns),qc(y,[{side:"s",axis:A,open:!0},{side:"e",axis:d.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let O of d.lawns)vt(O,-.045,.106,fe);for(let[O,G]of d.lamps)Ls(O,G);for(let[O,G]of d.pillars)Un(O,G,3.54);let I=d.hall;oa.push({x0:I.x-I.w/2-.48,x1:I.x+I.w/2+.48,z0:I.z-I.d/2-.09,z1:I.z+I.d/2+.09}),Nn.segment(I.x-I.w/2+.19,I.z,I.x+I.w/2-.19,I.z,I.d*.5-.28,4.045,{blush:!0}),Zt.push({x0:I.x-I.w/2,x1:I.x+I.w/2,z0:I.z-I.d/2,z1:I.z+I.d/2});for(let O of[-1,1]){let G=I.z+O*I.d*.47;dn(I.x,G,I.w,!0),K(I.x,3.82,G,I.w+.32,.13,.2,Y),K(I.x,3.93,G,I.w+.45,.094,.24,X),Dt(I.x,4.52,I.z+O*I.d*.245,I.w+.82,.154,I.d*.525,Jt,0,Gt,O*.275,0),K(I.x,4.1,I.z+O*I.d*.515,I.w+.96,.102,.164,Ft)}K(I.x,4.99,I.z,I.w+1,.157,.184,Ft),K(I.x,4.16,I.z,I.w,.183,I.d,H);for(let[O,G]of[[266.04,-128.88],[274.19,-128.88]])gn(O,G,Math.round(O));for(let O of d.benches)Fu({...O,kind:"bench"});Fu({...d.screen,kind:"screen"});for(let[O,G,ot,j]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Dt(O,j*.24,G,ot,j*.61,ot*.74,ut,.72,Bc,.18,.24);ii(265.61,-140.97,7.68,3.89),vt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Ou)}kg(),Gg(),Vg();for(let[d,y]of op)ap(d,y)&&ni(d,.028,y,3.63,f,!0,.77);Se(),wg();let Hg=de.length,yp=[],Wg=fg({box:K,block:Dt,cyl:Me,meshPaving:ce,surface:S,stone:h,wood:l,meadowMap:Qt,waterMap:Ot,boxG:Gt,sphere:Tt,shutGate:pn,door:Oi,streetLamp:ap,galleryLamp:zs,ladiesStyle:Nn,guardModel:dt,red:E,plinth:Et,pavingMat:lt,scene:n,addGardenPondLife:bu,fullTrees:yp,rockShape:Bc,finish:x,planting:Vt});for(let d of le.patrol.segments){let y=[d.lo+34,d.hi-37,d.lo+(d.hi-d.lo)*.36,d.lo+(d.hi-d.lo)*.67];for(let[A,I]of y.entries()){let F=d.axis==="x",O=F?I:d.wall+d.inward*.93,G=F?d.wall+d.inward*.93:I;Ri(O,G)===le.patrol.level&&it(O,le.patrol.level,G,F?d.inward===1?Math.PI:0:d.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+d.id+A,A%2?1:-1)}}ls.mount();let vp=new Set;function io(d,y,A,I=null,F=!1){let O=d.toFixed(2)+","+y.toFixed(2);vp.has(O)||(vp.add(O),Vt.record(F?"cypress":"pine",d,y,I??3.72+A%3*.22,A))}io(92.11,-73.72,1),io(92.04,-79.24,2,4.14,!0),io(5.54,4.9,0),io(5.67,-3,1);for(let d of[...ln.trees,...En.trees,...bn.trees,...sn.trees,...jn.trees,...ml.courts.flatMap(y=>y.trees),...Ii.trees,...Gs.trees])io(d.x,d.z,d.variant??0);for(let[d,y,A,I]of yp){let F=y>170&&d>62&&d<264,O=y<-278&&d>14&&d<230;io(d,y,I,A,F||O?I%3!==0:I%7===1)}let Xg=[...le.lawns,...ln.lawns,...Ii.lawns,...Gs.lawns];for(let[d,y]of Xg.entries()){let A=y.x1-y.x0,I=y.z1-y.z0;if(A<1||I<1)continue;let F=Math.max(2,Math.min(14,Math.ceil(A*I/95)));for(let O=0;O<F;O++){let G=d*197+O*13,ot=.14+.72*a(G+142),j=.1+.8*a(G+575),rt=y.x0+A*ot,_t=y.z0+I*j;Vt.record("grass",rt,_t,.6+.61*a(G+386),G)}d%3===0&&A>2.65&&I>3.1&&Vt.record("shrub",y.x0+A*.17,y.z0+I*.75,.9+d%5*.055,d)}fn.dataset.planting=JSON.stringify(Vt.mount()),fn.dataset.treeMode="fixed-3d",T(),Vt.ready.then(d=>{fn.dataset.treeDetail=d?"ready":"fallback",r&&(Mn.shadowMap.needsUpdate=!0)});for(let[d,y]of[[5.49,-3],[5.54,4.9]])K(d,-.11,y,1.88,.18,1.63,Et),K(d,-.016,y,1.6,.07,1.35,J);let Mp=new xc("#b8bfd5","#755641",1.21),bp=new vc("#c4aa8d",.25);n.add(Mp,bp);let Qi=new nr("#a3bedf",1.08);if(Qi.position.set(5,12,2),Qi.target.position.set(0,0,-3),n.add(Qi,Qi.target),r){Qi.castShadow=!0;let d=Qi.shadow.camera;d.left=-14,d.right=14,d.top=18,d.bottom=-18,d.near=.5,d.far=31,Qi.shadow.mapSize.set(1024,1024),Qi.shadow.bias=-15e-5,Qi.shadow.normalBias=.026,Mn.shadowMap.autoUpdate=!1,Mn.shadowMap.needsUpdate=!0}let Bu=new nr("#ffc284",1.06);Bu.position.set(-5,5,9),n.add(Bu);let pa=new nr("#ebd5af",0);pa.position.set(-5,12,6),n.add(pa);let ku=new nr("#ffad62",.53);ku.position.set(1,2,-14),n.add(ku);let qg={paving:[lt,Ht,mt],stone:[bt,Et,$,Je,ne,Te,Le,ut,St,rp,Nn.finish?.stone],plaster:[Nt],lacquer:[E,D,B,Nn.finish?.red],timber:[H,q,V,Nn.finish?.wood],coolWood:[X,et,J,Nn.finish?.cool],slate:[Jt,Ft],grass:[fe,sp],plain:[Nn.finish?.paint]};for(let[d,y]of Object.entries(qg))x.register(d,y.flat().filter(Boolean));let Yc=new Map;for(let d=0;d<de.length;d++){let y=de[d];y.newGround=d>=Hg;let A=y.newGround?68:32,I=(y.newGround?"grounds:":"original:")+Math.floor(y.x/A)+","+Math.floor(y.z/A),F=y.g.id+"-"+y.m.id+"-"+I;Yc.has(F)||Yc.set(F,[]),Yc.get(F).push(y)}let ma=new rn;for(let d of Yc.values()){let y=new Zi(d[0].g,d[0].m,d.length);d.forEach((A,I)=>{ma.position.set(A.x,A.y,A.z),ma.rotation.set(A.rx,A.rot,A.rz,d[0].newGround?"YXZ":"XYZ"),ma.scale.set(A.w,A.h,A.d),ma.updateMatrix(),y.setMatrixAt(I,ma.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),r&&(y.castShadow=y.material!==mt&&y.material!==$&&y.material!==lt,y.receiveShadow=!0)}w(),n.updateMatrixWorld(!0);let{x:oe,z:re,yaw:Ye}=Ia.route.spawn,ri=-.037,ki=!1,so=0,ro=0,oo=0,ts=null,ao=null,Gu=!1,Sp=0,ga=window.PTASHKA_PROGRESS,In=new URLSearchParams(location.search),Vu=ga?.read(),Yg=In.get("preview")?.startsWith("guard-"),Zg=In.get("preview")==="planting",Hu=!0;if(Hu&&(oe=208,re=-394.5,Ye=0),Yg){let d={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1],"guard-temple":[307.05,-37.4,.32,!1]};d[In.get("preview")]&&([oe,re,Ye,ki]=d[In.get("preview")]),In.get("preview")==="guard-temple"&&In.get("detail")==="1"&&(oe=306.15,re=-38.15,Ye=0,ri=.12)}if(In.get("preview")==="ring"&&(oe=20,re=491,Ye=Math.PI),In.get("preview")==="umen"&&(oe=162,re=567,Ye=0),In.get("preview")==="ladies"&&(oe=292,re=-138,Ye=0),In.get("preview")==="service"&&(Ye=Math.PI,oe=-111.5,re=121),In.get("preview")==="carving"&&(oe=297,re=-128,Ye=0,ri=.12),In.get("preview")==="palace"&&(oe=162,re=311,Ye=0,ri=.035),In.get("preview")==="formal"&&(oe=162,re=311,Ye=0,ri=.035),Zg&&(oe=247.34,re=-94.89,Ye=.819,ri=.11),e){let d={room:[249.36,-97.45,0,.03],gallery:[244.7,-88.5,0,.022],pond:[17.57,-13.02,2.96,-.065],formal:[162,311,0,.035],service:[-111.5,121,Math.PI,.018],garden:[162,-367,Math.PI,.025],temple:[307.05,-37.4,.32,.035]};[oe,re,Ye,ri]=d[In.get("part")]??d.room}function wp(d){let y=Mu[d];oe=y.x,re=y.z,Ye=y.yaw,ri=y.pitch,ki=!1,fn.dataset.gardenStation=String(d),on("garden-status").textContent=y.label}if(wp(Mt),te.onclick=()=>{lo(),Mt=(Mt+1)%Mu.length,wp(Mt),W(oe,re,0,!0),$c()},!Hu&&In.get("from")!=="cabinet"&&(In.get("resume")==="1"||Vu?.active==="walk")){let d=Vu?.walk,y=!!d&&(d.layer==="wall"||d.layer==null&&sm(d.x,d.z))&&Ri(d.x,d.z)!==null,A=d&&(Cm(d)||(zi(d.x,d.z,y)?d:Qp(le.ladies,d,(I,F)=>zi(I,F,!1))??Jp(le.service,d,(I,F)=>zi(I,F,!1))??Wp(le.formal.ritual,d,(I,F)=>zi(I,F,!1))??Op(le.residential,d,(I,F)=>zi(I,F,!1))??pg(d.x,d.z,kt)));A&&zi(A.x,A.z,A===d&&y)&&(oe=A.x,re=A.z,ki=A===d&&y,Ye=A.yaw??d.yaw,ri=Math.max(-.62,Math.min(.59,A.pitch??d.pitch)))}let Zc=!1,Jc=0,Ep="";function pr(d=!1){if(Hu)return;let y={x:+oe.toFixed(5),z:+re.toFixed(5),yaw:+Math.atan2(Math.sin(Ye),Math.cos(Ye)).toFixed(5),pitch:+ri.toFixed(5),layer:ki?"wall":"ground",label:on("place").textContent},A=JSON.stringify(y);!d&&(!Zc||Ep===A)||ga?.save("walk",y,{claim:d})&&(Ep=A,Zc=!0)}function Wu(d){for(let y of On)y.access=Im(y.gate,d)}Wu(Vu),addEventListener("storage",d=>{(d.key===ga?.key||d.key===null)&&Wu(ga?.read())}),addEventListener("pageshow",()=>Wu(ga?.read())),W(oe,re,0,!0),fn.dataset.doorLayout=JSON.stringify(On.map(({gate:d})=>[d.id,d.x,d.z,d.axis,d.connected]));let xi=new Set,Xu=new jt,Us=new jt,co=new jt,Tp=new jt,qu=()=>on("controls").classList.add("faded"),Jg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];function Ap(){Gu&&(pr(),location.assign(Ia.portals.cabinetDoor.href))}addEventListener("pagehide",()=>pr()),addEventListener("keydown",d=>{Jr.open||xa||window.PTPalaceMap?.isOpen||d.altKey||d.ctrlKey||d.metaKey||(d.code==="KeyE"&&!d.repeat&&Ap(),Jg.includes(d.code)&&(d.preventDefault(),xi.add(d.code),qu()))}),addEventListener("keyup",d=>xi.delete(d.code));let lo=()=>{xi.clear(),co.set(0,0),ts=null,ao=null,so=ro=0,Ei.style.setProperty("--jx","0px"),Ei.style.setProperty("--jy","0px"),Is.classList.remove("grabbing")};addEventListener("blur",()=>{pr(),lo()}),document.addEventListener("visibilitychange",()=>{oo=0,document.hidden&&(pr(),lo())}),Is.addEventListener("pointerdown",d=>{d.button!==0||ts||(ts={id:d.pointerId,x:d.clientX,y:d.clientY},Is.setPointerCapture(d.pointerId),Is.classList.add("grabbing"),qu())}),Is.addEventListener("pointermove",d=>{ts?.id===d.pointerId&&(Ye-=(d.clientX-ts.x)*.0046,ri=Math.max(-.62,Math.min(.59,ri-(d.clientY-ts.y)*.00385)),ts.x=d.clientX,ts.y=d.clientY)});let $g=d=>{ts?.id===d.pointerId&&(ts=null,Is.classList.remove("grabbing"))};for(let d of["pointerup","pointercancel","lostpointercapture"])Is.addEventListener(d,$g);function Cp(d){let y=Ei.getBoundingClientRect(),A=y.width*.335,I=(d.clientX-(y.left+y.width*.5))/A,F=(d.clientY-(y.top+y.height*.5))/A,O=Math.hypot(I,F);O>1&&(I/=O,F/=O);let G=.13,ot=Math.min(1,O);if(ot<G)so=ro=0;else{let j=(ot-G)/(ot*(1-G));so=I*j,ro=F*j}Ei.style.setProperty("--jx",I*A+"px"),Ei.style.setProperty("--jy",F*A+"px")}Ei.addEventListener("pointerdown",d=>{ao===null&&(ao=d.pointerId,Ei.setPointerCapture(d.pointerId),Cp(d),qu())}),Ei.addEventListener("pointermove",d=>{ao===d.pointerId&&Cp(d)});for(let d of["pointerup","pointercancel","lostpointercapture"])Ei.addEventListener(d,y=>{ao===y.pointerId&&(ao=null,so=ro=0,Ei.style.setProperty("--jx","0px"),Ei.style.setProperty("--jy","0px"))});vg.onclick=Ap,on("help").onclick=()=>{lo(),Jr.showModal()},on("close").onclick=()=>Jr.close(),Jr.addEventListener("click",d=>{d.target===Jr&&Jr.close()});let Yu="",ps=null;function $c(){let d=Ia.portals.cabinetDoor;Gu=Math.hypot(oe-d.at[0],re-d.at[2])<2.1&&(Math.cos(Ye)<-.22||re>8.38);let A=Pa(oe,re)||gl(oe,re)||(oe>89.21?dl(oe,re):null)||(oe>64.38?fl(oe,re):null)||(re<-44.28?ul(oe,re):null)||(re<-24.62?hl(oe,re):null)||(oe>34.54?ll(oe,re):null),I=A||(oe>10.23?mf(oe,re):null),F=Math.abs(oe)<2.06&&re>=-15.15&&re<=9.44||oe>=-2.05&&oe<=10.25&&re>=-15.05&&re<=-10.95;ps=!I&&!F?cl(oe,re,!1,ki):null,ps&&s.far!==170?(s.far=170,s.updateProjectionMatrix(),n.fog.density=.0068,pa.intensity=x.isActive()?0:.84):!ps&&s.far!==70&&(s.far=70,s.updateProjectionMatrix(),n.fog.density=.0265,pa.intensity=0);let O=ps?.id||(Ii.labels[A?.id]||df[A?.id]?A.id:A?.id==="sideGallery"?"sideGallery":A?.id==="eastGardenPassage"?"eastGardenPassage":A?.id==="eastGarden"?A.surface==="bridge"?"eastGardenBridge":"eastGarden":A?.id==="gardenPassage"?"gardenPassage":A?.id==="gardenPavilion"?"gardenPavilion":A?.id==="garden"?"garden":A?.id==="northPassage"?"northPassage":A?.id==="privateCourt"?"privateCourt":A?.id==="eastPassage"?"eastPassage":A?.id==="residence"?"residence":I?.surface==="bridge"?"bridge":I?.surface==="grass"?"lawn":I?"courtyard":oe>8.04?"gate":oe>1.92||re<-10.9?"turn":re>6.1?"cabinet":"gallery");Yu!==O&&(Yu=O,on("place").textContent=ps?.label||{...Ii.labels,...df,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Yu]),vg.hidden=!Gu;let G=On.filter(rt=>rt.access==="open"?yl(oe,re,rt.gate,rt.waiting).near:Math.hypot(oe-rt.gate.x,re-rt.gate.z)<2.1).sort((rt,_t)=>Math.hypot(oe-rt.gate.x,re-rt.gate.z)-Math.hypot(oe-_t.gate.x,re-_t.gate.z))[0],ot=O==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":G?G.gate.label+(G.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":G.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":G.access==="portal"?"":G.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):O==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":O==="courtyard"&&oe>33.37&&Math.abs(re-sa.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":O==="privateCourt"&&re<-43&&Math.abs(oe-to.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":O==="garden"&&re<-70.3&&Math.abs(oe-eo.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":O==="eastGarden"&&oe>88.1&&Math.abs(re-Bi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":O==="sideGallery"&&re<si.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":O==="residence"&&re<-23.45&&Math.abs(oe-ua)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":O==="residence"&&oe>60.1&&Math.abs(re-aa.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":O==="courtyard"&&re>-5.68&&Math.abs(oe-Qr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";fn.dataset.surface=ps?.surface||I?.surface||"stone",fn.dataset.district=ps?.id||(O==="eastGardenBridge"?O:A?.id||""),fn.dataset.groundsZone=ps?.zone||"",fn.dataset.groundsLabel=ps?.label||"",fn.dataset.routeDoors=JSON.stringify(On.map(rt=>[rt.gate.id,+rt.open.toFixed(3),rt.guards.length,rt.access]));let j=Pt.nearLabel(oe,re);zt.textContent=j||"",zt.hidden=!j,ot!==Qd.textContent&&(Qd.textContent=ot,Qd.hidden=!ot)}function Rp(){fn.dataset.position=[oe,re,Ye].map(d=>d.toFixed(3)).join(","),fn.dataset.eyeHeight=s.position.y.toFixed(3),fn.dataset.walkLayer=ki?"wall":"ground"}let xa=!1,Pp=(d,y,A)=>!A&&!Pt.clear(d,y)||!hs(d,y,A)?!1:A||!On.some(({gate:I})=>Math.hypot(d-I.x,y-I.z)<.65),Zu=Lm(window.PT_PALACE_PLAN?.zones||[],Pp),Ip=on("travel-veil"),zp=on("travel-message");window.PTFastTravel=Object.freeze({options:d=>Zu.filter(y=>y.region===d).map(({id:y,label:A,x:I,z:F})=>({id:y,label:A,x:I,z:F})),async go(d,y){let A=Zu.find(I=>I.region===d&&I.id===y);if(!A||xa||!zi(A.x,A.z,A.wall)||!Pp(A.x,A.z,A.wall))return!1;xa=!0,lo(),zp.textContent="";try{return Ip?.classList.add("crossing"),na||await new Promise(I=>setTimeout(I,150)),oe=A.x,re=A.z,Ye=A.yaw,ri=-.037,ki=A.wall,oo=0,s.position.set(oe,Ko+za(oe,re,ki),re),s.rotation.set(ri,Ye,0,"YXZ"),W(oe,re,0,!0),$c(),Rp(),pr(!0),fn.dataset.arrived=A.id,zp.textContent="\u0412\u044B \u0437\u0434\u0435\u0441\u044C: "+A.label,na||await new Promise(I=>setTimeout(I,90)),!0}finally{xa=!1,Ip?.classList.remove("crossing")}}}),fn.dataset.travelDestinations=String(Zu.length);function Lp(d){if(requestAnimationFrame(Lp),document.hidden){oo=0;return}let y=oo?Math.min((d-oo)/1e3,.12):0;if(oo=d,!Jr.open&&!xa&&!window.PTPalaceMap?.isOpen){Ye+=(Number(xi.has("ArrowLeft"))-Number(xi.has("ArrowRight")))*y*1.68;let I=Number(xi.has("KeyW")||xi.has("ArrowUp"))-Number(xi.has("KeyS")||xi.has("ArrowDown"))-ro,F=Number(xi.has("KeyD"))-Number(xi.has("KeyA"))+so;Us.set(F,I),Us.lengthSq()>1&&Us.normalize(),Xu.set(-Math.sin(Ye),-Math.cos(Ye)),Tp.set(Xu.x*Us.y+Math.cos(Ye)*Us.x,Xu.y*Us.y-Math.sin(Ye)*Us.x).multiplyScalar(Dm(xi.has("ShiftLeft")||xi.has("ShiftRight"),Math.hypot(so,ro))),W(oe,re,y);let O=Math.max(1,Math.ceil(y/.016)),G=y/O,ot=1-Math.exp(-G/(Us.lengthSq()>.001?.085:.05));for(let j=0;j<O;j++){co.lerp(Tp,ot),co.lengthSq()<2e-5&&co.set(0,0);let[rt,_t,Xt]=Pm(oe,re,co.x*G,co.y*G,Z,ki,hs);oe=rt,re=_t,ki=Xt}if(s.position.set(oe,Ko+za(oe,re,ki),re),s.rotation.set(ri,Ye,0,"YXZ"),d>Sp)if(Sp=d+90,$c(),Rp(),!Zc&&Jc===0){if(pr(!0),Jc=d+800,Zc&&In.get("from")==="cabinet"){let j=new URL(location.href);j.searchParams.delete("from"),history.replaceState(null,"",j)}}else d>=Jc&&(Jc=d+800,pr())}Vt.tick(oe,re,s.far),Pt.tick(s);for(let[I,F,O]of tt){let G=na?0:Math.sin(d*.0029+F)*.01+Math.sin(d*.0057+F)*.005;O?(I.quaternion.copy(s.quaternion),I.material.opacity=.24+G):I.material.emissiveIntensity=1.75+G}let A=na?null:d;De(A),Rg(A,oe,re),Lg(A,oe,re);for(let I of Wg)I(A,oe,re);na||(Ot.offset.x=d*7e-6%1,Ot.offset.y=d*11e-6%1),x.update(oe,re),ls.tick(x.tone),Mn.render(n,s)}Is.addEventListener("webglcontextlost",d=>{d.preventDefault(),lo(),on("unsupported").hidden=!1},{once:!0});let Kg=[...[ln.bounds,sn.bounds,jn.bounds].filter(Boolean).map(d=>({b:d,style:"garden"})),{b:Ii.court,style:"ladies"},{b:Ii.gallery,style:"ladies"},{b:Gs.bounds,style:"residence"}];x.start({bounds:sl,grounds:le,legacyCover:oa,extra:Kg,lamps:_},{hemi:Mp,ambient:bp,moon:Qi,interior:Bu,warm:ku,outdoor:pa}),$c(),requestAnimationFrame(Lp)}})();
