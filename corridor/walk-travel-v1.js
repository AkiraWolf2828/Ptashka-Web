(()=>{var eg={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},Ko=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),tp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function ep(n,t,e,i){let s=eg[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:f}=e,{x0:g,x1:d,z0:x,z1:v}=t,m=(g+d)/2,p=d-g,C=v-x,M=x+C*s.split,S=s.rear?x+C*s.rear:null,G=S?[S,M]:[M];for(let[L,U]of G.entries()){let E=s.gate.map(b=>({at:m+b*p,half:1.43}));o(g,U,d,U,E,2.7,.67);for(let[b,B]of E.entries())a(n+":division-"+L+"-"+b,s.names[0],B.at,U,"z",1,b===0),r([[B.at,U-6],[B.at,U+6]],1.37,"residential"),f.push({id:n+":crossing-"+L+"-"+b,x:B.at,z:U-4})}let R=[x,...G,v];for(let L=0;L<R.length-1;L++){let U=R[L],E=R[L+1],b=(U+E)/2,B=s.names[R.length-2-L];if(n==="princes"&&L===1){let X=[g,m-p*.115,m+p*.115,d],j=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let ot=0;ot<3;ot++){let[Q,xt]=X.slice(ot,ot+2),et=(Q+xt)/2;i.push({id:n,room:n+":south-"+ot,name:j[ot]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:Ko(Q,U,xt,E),x:et,z:b}),f.push({id:n+":south-"+ot,x:et,z:b}),ot&&(o(Q,U+.5,Q,E-.5,[{at:b,half:1.43}],2.2,.58),a(n+":side-"+ot,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",Q,b,"x",ot===1?1:-1))}}else i.push({id:n,room:n+":yard-"+L,name:B,b:Ko(g,U,d,E),x:m,z:b}),f.push({id:n+":yard-"+L,x:m,z:b});r([[g+9,b],[d-9,b]],1.6,"residential");let q=s.gate.map(X=>m+X*p);for(let X of q)r([[X,U],[X,E]],1.68,"residential");r([[m,U+4],[m,E-4]],1.35,"residential");for(let X of[-1,1]){let j=m+X*(p*.39);c(n+":wing-"+L+"-"+X,Ko(j-3.1,b-8,j+3.1,b-2),s.kind,"s",!1);let ot=m+X*(p*.31);l(Ko(ot-2.7,b+3,ot+2.7,E-5),2),u.push([m+X*3.4,b+2]);let Q=m+X*(p*.44);r([[Q,b+5],[Q,E-4]],1.38,"residential",!0)}if(L===0||s.kind==="royal")for(let X of[-1,1]){let j=m+X*p*.11;c(n+":hall-"+L+"-"+X,Ko(j-3.1,b-12,j+3.1,b-4),s.kind)}}return!0}function np(n,t,e){let i=n.find(s=>tp(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function ip(n,t,e){if(!n.some(i=>tp(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Lc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),zc=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,ng={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function sp(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Lc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function rp(n,t,e){let i=n.find(s=>zc(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function op(n,t,e){let i=n.find(r=>zc(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function ap(n,t,e,i){let s=ng[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:f,lanterns:g,keypoints:d,exits:x}=e,v=(t.x0+t.x1)*.5,m=(t.z0+t.z1)*.5,p=t.z1-t.z0,C=t.x1-t.x0,M=t.z0+p*.615,S=t.z0+p*.49,G=n==="ancestral"?Math.max(v-C*.36,291.5):v-C*.36;i.ritual.push({id:n,b:t,x:v,z:m,split:M,...s}),c(n+":principal",Lc(v-C*.305,t.z0+4.4,v+C*.305,t.z0+Math.min(18,p*.252)),"royal","s",!0);for(let U of[-1,1]){let E=v+U*C*.31,b=U<0?G:v+C*.36;if(c(n+":wing:"+U,Lc(E-3.1,t.z1-p*.24,E+3.1,t.z1-3.4),"ritual","n",!1),r([[b,t.z0+p*.41],[b,M-3.3]],1.25,"ceremony",!0),r([[b,M-3.3],[b,M+3.3]],1.23,"ceremony"),r([[b,M+3.3],[b,t.z1-p*.24-1.6]],1.25,"ceremony",!0),r([[b,S],[v,S]],1.29,"ceremony"),g.push([v+U*5.1,M+3.46],[v+U*5.1,M-5.3]),n!=="ancestral"){let B=v+U*C*.215;l(Lc(B-4.1,S-5.2,B+4.1,S+3.1),0),s.garden==="pine"?u.push({x:B+.12,z:S-2.7,s:.92}):f.push({x:B+.21,z:S-1.6,r:1.55,h:1.33})}else{let B={x:v+U*6.6,z:S-2.4,r:.66};i.ritualObjects.push({...B,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:v,half:1.43},{at:G,half:1.43},{at:v+C*.36,half:1.43}],2.24,.46);for(let[U,E]of[[v,"axis"],[G,"west"],[v+C*.36,"east"]])a(n+":inner:"+E,s.back,U,M,"z",1,!1)}r([[v,t.z0+p*.274],[v,t.z1]],2.62,"ceremony");let R=t.z1-(n==="ancestral"?5:Math.min(11,p*.25)),L=t.z1-1.56;for(let U of[-1,1]){if(!x.includes(U<0?"w":"e"))continue;let E=U<0?t.x0:t.x1,b=E-U*2.15;r([[E,R],[b,R],[b,L],[v,L]],1.13,"ceremony")}return d.push({id:n+":ritual-front",x:v,z:M+7},{id:n+":ritual-back",x:v,z:S-3.1}),!0}function cp(n,t,e){let i=n.find(s=>zc(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function lp(n,t,e){if(!t||!n.some(i=>zc(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Dc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ru=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,hp={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},up=Object.keys(hp);function fp(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[f,g,d,x]=hp[n],v=t.x1-t.x0,m=t.z1-t.z0,p=(t.x0+t.x1)*.5,C=(t.z0+t.z1)*.5,M=Math.min(11,m*.21),S=Math.min(23,v*.32),G=t.z0+2.9,R=t.z1-2.9,L=p-v*.27,U=p+v*.27;e(n+":store",Dc(L-S*.5,G,L+S*.5,G+M),"service","s",!0),e(n+":work",Dc(U-S*.5,R-M,U+S*.5,R),"service","n",!0);let E=[p,t.z1-6.1],b={id:n,b:t,front:f,back:g,x:p,z:C,entry:E};l.push(b),i([[p,t.z0],[p,t.z1]],Math.min(v*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[q,X]of[[L,1],[U,-1]]){let j=q+(q<p?-1:1)*S*.42,ot=X===1?G+M+3.3:t.z0+4,Q=X===1?t.z1-12:R-M-3.3;Q-ot>6.1&&(i([[j,ot],[j,Q]],1.63,"service",!0),i([[j,(ot+Q)/2],[p,(ot+Q)/2]],1.37,"service"))}let B=[[L,C+m*.095,d],[U,C-m*.095,x]];for(let[q,X,j]of B){let ot=Dc(q-3.05,X-2.02,q+3.05,X+2.02);u.push({kind:j,x:q,z:X,b:ot}),a.push([q-3.47,X+2.2],[q+3.47,X-2.23])}if(m>45)for(let q of[-1,1]){let X=p+q*v*.12,j=t.z0+m*.22;r(Dc(X-2.2,j-2.05,X+2.2,j+2.05),0),o.push({x:X,z:j,s:.73})}c.push({id:n+":service-front",x:p,z:t.z1-6.1},{id:n+":service-back",x:p,z:t.z0+6.1})}function dp(n,t,e){let i=n.find(s=>Ru(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function pp(n,t,e){if(!t||!n.some(s=>Ru(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>Ru(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var Wr=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),mp=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,ig=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function gp(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:f,rockeries:g,water:d,keypoints:x},v,m){let p=+n.split("-").at(-1),C=n.startsWith("east"),[M,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],G=p%2?"w":"e",R=p%2?"e":"w",L=G==="w"?1:-1,U=e.z1-Math.min(11,(e.z1-e.z0)*.25),E=e.z0+10.2,b=S+.4,B=R==="w"?e.x0:e.x1,q={id:n,name:t,b:e,wing:C?"east-palaces":"west-palaces",frontZ:U,backZ:E,entryX:G==="w"?e.x0:e.x1,wx:B,mid:b,theme:ig[p]};v.push(q);let X=e.x1-e.x0;o(n+":main",Wr(M-X*.255,e.z0+2.68,M+X*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",Wr(M+L*X*.13-3.1,e.z1-5,M+L*X*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,b,e.x1,b,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,b,"z",1,!1);let j=[[q.entryX,U],[M,U],[M,b],[M,E],[B,E]];a(j,1.34,"residence"),a([[M,e.z0+8.14],[M,E]],1.18,"residence");let ot=M-L*X*.3,Q=b-1.44;a([[ot,e.z0+3.7],[ot,Q]],1.35,"ladies",!0),a([[ot,Q],[M,Q]],.98,"residence");let xt=Wr(M-X*.26,b+.94,M-X*.1,U-1.43),et=Wr(M+X*.1,b+.94,M+X*.26,U-1.43);for(let Zt of[xt,et])Zt.z1-Zt.z0>.55&&c(Zt,0);let ht=M+L*X*.3,St=b-2.85,Rt=Wr(ht-3.3,St-2.2,ht+3.3,St+2);if(c(Rt,0),m.plots.push({x:ht,z:St,kind:p===3?"bamboo":p===1?"rock":p===2||p===5?"pond":p===4?"pavilion":"peony",n:p,wing:q.wing}),p===2||p===5){let Zt=Wr(ht-3.04,St-1.84,ht+3.04,St+1.57);d.push({id:n+":pond",b:Zt})}else p===4?f.push({x:ht-2.2,z:St,a:ht+2.2,b:St,w:1.45,pavilion:!0,carved:!0}):p===1?g.push({x:ht+.7,z:St,r:1.32,h:1.27},{x:ht-1.43,z:St+.35,r:.61,h:.58}):p===0&&l.push({x:ht+1.8,z:St+.68,s:.68});for(let Zt of[-1,1]){let Yt=M+Zt*X*.25;m.benches.push({x:Yt,z:e.z1-2,w:1.9,d:.56}),u.push([M+Zt*2.35,b-1.55],[M+Zt*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z:U},{id:n+":back-garden",x:M,z:E}),q}function xp(n,t,e){let i=n.find(r=>mp(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function _p(n,t,e){if(!t||!n.some(i=>mp(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Uc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),vp=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],yp=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],cn={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:vp,side:yp,portals:[...vp,...yp],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Uc(109,522,215,550),inner:Uc(115,464,209,514),bridgeLandings:[Uc(124,431,200,440.9),Uc(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var Nc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),gi=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var Mp=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Iu=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?Nc(t,r,e,o):Nc(r,t,o,e)},Pu=Mp.map(n=>({...n,b:Iu(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),Sp=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:Nc(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),jo=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=Mp.find(r=>r.id===n);return{...s,t,id:e,label:i,run:Iu(s,t-1.94,t+1.94,3.74,23.74),landing:Iu(s,t-1.94,t+1.94,1.3,3.76)}}),sg=Nc(193.25,-426.38,501.5,-423.51),Lu={level:8.77,half:1.44,segments:Pu,corners:Sp,stairs:jo};function xi(n,t){for(let e of Pu)if(gi(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of jo){if(gi(i,n,t))return 8.77;if(gi(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function bp(n,t){return gi(sg,n,t)||jo.slice(0,2).some(e=>gi(e.run,n,t)||gi(e.landing,n,t))}function wp(n,t){for(let e of Sp)if(gi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Pu)if(gi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of jo)if(gi(e,n,t)||gi(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var zu=(n,t)=>jo.some(e=>gi(e.run,n,t)||gi(e.landing,n,t));var Ep=[229,432];var Ap={x0:-338,x1:633,z0:-541,z1:638},ns=([n,t])=>[n-Ep[0],t-Ep[1]],ze=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),ir=(n,t,e,i)=>ze(n-229,t-432,e-229,i-432),si=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,Du=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],rg=(n,t,e,i,s)=>ze(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var Cp=[ze(-14,-103,119,24),ze(108,-32,255,-9),ze(231,-144,286,-18)],Uu=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],nr=[],na=[],ta=[],Rp=[],Cs=[],qr=[],Nu=[],Yr=[],ia=[],As=[],Kn=[],Xr=[],Ip=[],sa=[],ea=[],Fu=[],Ri={},ri=[],ra=[],Ou={plots:[],benches:[]},Fc=[],Bu=[],_i={ritual:[],ritualObjects:[],links:[],paving:[]};function nn(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=rg(o,a,c,l,t);Cs.push(u),s.push(u),i&&Xr.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&Ip.push({line:n,kind:e}),s}var tn=(n,t,e="street",i=!1)=>nn(n.map(ns),t,e,i);function Qo(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?ze(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):ze(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));nr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function er(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return na.push(c),c}function $n(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((f,g)=>f.at-g.at))a?Qo(c,t,l-u,t,r,o):Qo(n,c,n,l-u,r,o),c=l+u;a?Qo(c,t,e,t,r,o):Qo(n,c,n,i,r,o)}function es(n,t,e="residence",i="s",s=!0){let[r,o]=Du(t),a=t.x1-t.x0,c=t.z1-t.z0;ta.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&Rp.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function Ts(n,t=3){Nu.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;As.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function oa(n,t,e,i="sn",s="residence"){let r=ir(...e);Ri[n]=t,qr.push({id:n,b:r,style:s});let[o,a]=Du(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,G,R,L,U,E)=>i.includes(S)?(er(n+":"+S,t,R,L,U,E,S==="s"),nn(U==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:G,half:1.43}]):[],f=n==="imperial-garden"?162:o,g=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),d=s==="ladies",x=d&&!i.includes("w")?r.z0+10.2:g,v=d&&!i.includes("e")?r.z0+10.2:g,m=()=>u("w",x,r.x0,x,"x",1),p=()=>u("e",v,r.x1,v,"x",-1);if(d&&(i+="we"),$n(r.x0,r.z0,r.x1,r.z0,u("n",f,f,r.z0,"z",1)),$n(r.x0,r.z1,r.x1,r.z1,u("s",f,f,r.z1,"z",-1)),$n(r.x0,r.z0,r.x0,r.z1,m()),$n(r.x1,r.z0,r.x1,r.z1,p()),d)return gp(n,t,r,{wall:Qo,edge:$n,gate:er,hall:es,track:nn,lawn:Ts,trees:As,lanterns:Kn,galleries:Xr,rockeries:ea,water:Yr,keypoints:ri},ra,Ou),r;if(up.includes(n))return fp(n,r,{hall:es,track:nn,galleries:Xr,lawn:Ts,trees:As,lanterns:Kn,keypoints:ri},Fc,Bu),r;if(ap(n,r,{track:nn,edge:$n,gate:er,hall:es,lawn:Ts,trees:As,rockeries:ea,lanterns:Kn,keypoints:ri,exits:i},_i)||(ri.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||ep(n,r,{track:nn,edge:$n,gate:er,hall:es,lawn:Ts,lanterns:Kn,keypoints:ri},Fu))return r;let C=Math.min(c*.57,45),M=Math.min(l*.25,16);if(es(n+":main",ze(o-C/2,r.z0+5,o+C/2,r.z0+5+M),s),c>28&&l>27){let S=Math.min(l*.44,30),G=Math.min(8,c*.17),R=a+1,L=i.includes("w")?4.6:3,U=i.includes("e")?4.6:3;es(n+":west",ze(r.x0+L,R-S/2,r.x0+L+G,R+S/2),s,"s",!1),es(n+":east",ze(r.x1-U-G,R-S/2,r.x1-U,R+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let G=o+S*c*.23,R=ze(G-c*.105,r.z1-l*.32,G+c*.105,r.z1-4);Ts(R,3)}return Kn.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function og(n,t,e=null){Yr.push({id:n,b:t,span:e}),e&&(ia.push({id:n+":bridge",b:e}),Cs.push(e))}function Oc(n,t,e,i="sn",s=!1){let r=oa(n,t,e,i,"garden"),[o,a]=Du(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",f=u?162:o;nn([[f,r.z0],[f,r.z1]],7*.5,"garden");let d=u?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,v=l*.18,m=ze(d-x,a-v,d+x,a+v);og(n+":pond",m,ze(m.x0-2,a-1.6,m.x1+2,a+1.6)),nn([[f,a],[d+Math.sign(d-f)*(x+4),a]],1.6,"garden");for(let C of[-1,1]){let M=o+C*c*.24;Ts(ze(M-c*.16,r.z0+4,M+c*.16,a-v-2),5),Ts(ze(M-c*.16,a+v+2,M+c*.16,r.z1-4),5),Kn.push([f+C*4.4,a-l*.32],[f+C*4.4,a+l*.32])}let p=u?f+21:f-(s?-1:1)*c*.22;return nn([[f,a],[p,a]],1.5,"garden"),Xr.push({x:p-3,z:a,a:p+3,b:a,w:2.25,pavilion:!0}),r}var Ln=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=ir(Ln-i/2,e-s/2,Ln+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,f=ze(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:ze(Ln-229-u,f.z1,Ln-229+u,f.z1+l)},{face:"n",b:ze(Ln-229-u,f.z0-l,Ln-229+u,f.z0)}];sa.push({id:n,top:f,ramps:g,h:a}),es(n,o,"royal","s",!1),ta.at(-1).base=a,ta.at(-1).monument=!0;let d=ir(Ln-i/2-14,e-s/2-15,Ln+i/2+14,e+s/2+15);qr.push({id:r?"imperial-family":n,b:d,style:"plaza"}),Ri[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,ri.push({id:n,x:Ln-229,z:e+s/2+4-432})}_i.links=sp(sa,162);_i.paving.push(ir(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])nn([[n,295],[n,124]],2.15,"ceremony",!0),ri.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])_i.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});oa("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=nr.length-4;n<nr.length;n++)n>=0&&(nr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=ns([Ln,t]);er(n,e,i,s,"z",-1,!0),$n(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),qr.push({id:n,b:ir(Ln-48,t-8,Ln+48,t+8),style:"plaza"}),Ri[n]=e,ri.push({id:n,x:i,z:s+3})}tn([[Ln,950],[Ln,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])Kn.push(ns([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=ns([n,t]);As.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])Kn.push(ns([n,t]));tn([[Ln,44],[Ln,9]],5.8,"axis");tn([[280,728],[280,793]],2.45,"gallery",!0);tn([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])tn([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])tn([[35,n],[714,n]],2.6,"cross");tn([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])tn([[n,38],[n,916]],2.25,"cross");var ag=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of ag)oa(...n);var Pp=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of Pp)nn(n,1.81,"ceremony");_i.walks=Pp;for(let n of _i.ritual)_i.paving.push(n.b);var Lp=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of Lp)nn(n,2.14,"service-lane");for(let n of Fc)for(let t of na.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;nn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&Xr.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var cg=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;oa("west-palaces-"+n,cg[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}tn([[259,166],[259,319]],3.25,"ladies",!0);tn([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");tn([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of ra.filter(t=>t.wing==="west-palaces"))nn([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var lg=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;oa("east-palaces-"+n,lg[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}tn([[521,163],[521,339]],3.4,"east");tn([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");tn([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of ra.filter(t=>t.wing==="east-palaces"))nn([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");tn([[521,338],[521,357],[475,357]],2.1,"cross",!0);tn([[516,171],[516,265]],1.25,"ladies",!0);tn([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])Kn.push(ns([t,n]));Oc("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=ns([n,t]);ea.push({x:s,z:r,r:e,h:i})}tn([[331,61],[331,75],[302,75]],1.5,"garden");Oc("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);Oc("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");Oc("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);tn([[391,143],[391,169]],2.75,"garden");tn([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);tn([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var An=(n,t,e=1.8)=>{let i=na.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(ns)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");nn(s,e,"residential")};An("queen-mother:s",[[106.5,454],[100,454],[100,464]]);An("queen-mother:n",[[106.5,304],[168,304],[168,270]]);An("queen-mother:w",[[39,433],[39,454],[100,454]]);An("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);An("north-east-princes:e",[[607,124],[607,154]]);An("qianlong-garden:n",[[665,146],[607,146]]);An("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);An("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);An("retirement:s",[[664.5,449],[607,449]]);An("retirement:e",[[716,418],[716,611]]);An("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);An("princes:e",[[716,554]]);An("princes:s",[[653,615],[716,615]]);An("queen-mother:e",[[169,433],[169,522],[152,522]]);An("cining-garden:e",[[100,522]]);An("qianlong-garden:w",[[665,234]]);An("qianlong-garden:e",[[665,234]]);tn([[581,417],[607,417],[607,475]],2.25,"cross",!0);var hg=ir(42,875,711,892);Yr.push({id:"bridges",b:hg});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=ir(n-t,872,n+t,895);ia.push({id:"golden-water-"+n,b:e,axis:"z"}),Cs.push(e)}tn([[31,870],[721,870]],2.6,"riverbank");tn([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=ns([t,e]),o=er(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,cn.fronts[1],{monument:"umen"}),ri.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}$n(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);$n(-222,521,cn.base.x0,521,[],8.7,4.2);$n(cn.base.x1,521,517,521,[],8.7,4.2);function zp(...n){let t=nr.length;$n(...n);for(let e of nr.slice(t))e.umen=!0}zp(cn.base.x0,521,cn.base.x1,521,cn.fronts.map(n=>({at:n.x,half:1.43})),8.77,cn.base.d);for(let n of cn.side)zp(n.x,cn.wing.z0,n.x,cn.wing.z1,[{at:n.z,half:1.43}],8.77,cn.wing.d);for(let n of[...cn.fronts.filter(t=>t.id!=="south-gate"),...cn.side]){let t=er(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",ri.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Cs.push(cn.apron,cn.inner,...cn.bridgeLandings);for(let n of cn.bridgeXs){nn([[n,429],[n,443]],1.35,"ceremonial"),nn([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])Kn.push([n+t*3.14,439.3],[n+t*3.14,463.6])}qr.push({id:"umen-court",b:cn.inner,style:"plaza"},{id:"umen-approach",b:cn.apron,style:"plaza"});Ri["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ri["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";$n(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);$n(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])es("wall-tower",ze(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])Yr.push({id:"moat",b:ze(n,t,e,i)});var ug=ze(-305,-508,600,605),Dp=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];nn(Dp,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,ze(159.7,-487,164.3,-429.5)],["south",162,521,162,592,ze(159.7,548.2,164.3,584)],["west",-222,183,-292,183,ze(-284,180.7,-226.5,185.3)],["east",517,183,587,183,ze(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";ia.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Cs.push(r),nn([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?ze(i-10,s-5,i+10,s+5):ze(i-5,s-10,i+5,s+10);Cs.push(a);for(let c of[-1,1]){let l=c*4.4;Kn.push(o==="z"?[i+l,s-2]:[i-2,s+l]),Kn.push(o==="z"?[i+l,s+2]:[i+2,s+l])}ri.push({id:"embankment-"+n,x:i,z:s})}var Up=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of Up){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;As.push({x:c+u,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Ts(ze(n,t,e,i),5);for(let n of Uu){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;nn(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Ri.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ri["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of Lu.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);ri.push({id:s,x:o,z:a}),nn([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),Kn.push(r(-3.52,26.5),r(3.52,26.5))}Ri.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ri["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var Np=nr.filter(n=>!n.remove),Tp=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,fg=Uu.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?ze(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):ze(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),dg=Np.map(n=>n.area).concat(ta.map(n=>n.b),_i.ritualObjects.map(({x:n,z:t,r:e})=>ze(n-e,t-e,n+e,t+e)),Bu.map(n=>n.b),Ou.benches.map(({x:n,z:t,w:e,d:i})=>ze(n-e/2,t-i/2,n+e/2,t+i/2)),ea.map(({x:n,z:t,r:e})=>ze(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function Bc(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var pg=Bc(dg),mg=Bc(Cs),gg=Bc(qr.map(n=>({...n.b,zone:n}))),xg=Bc(As.map(n=>({...ze(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),Fp=ug;function kc(n,t,e=!1,i){let s=i!==!1&&wp(n,t);if(s)return e?!0:s;if(!si(Fp,n,t)||pg(n,t).some(x=>si(x,n,t,.14)))return null;for(let x of sa){let v=x.top;if(!si(v,n,t,.23))continue;if((n<v.x0+.37||n>v.x1-.37||t<v.z0+.37||t>v.z1-.37)&&![...x.ramps,...x.joins||[]].some(p=>si(p.b,n,t,.51)))return null}let r=op(_i.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=fg.some(x=>si(x,n,t));if(!o&&Cp.some(x=>si(x,n,t))||xg(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=ia.find(x=>si(x.b,n,t));if(!a&&Yr.some(x=>si(x.b,n,t,.22)))return null;if(e)return!0;let c=gg(n,t).find(x=>si(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":Tp(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=np(Fu,n,t)||xp(ra,n,t)||dp(Fc,n,t)||cp(_i.ritual,n,t);if(l)return{...l,surface:Nu.some(x=>si(x,n,t))?"grass":"stone"};let u=na.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,g=n<-222||n>517||t<-425||t>521,d=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:d,zone:d.startsWith("umen-")?"south-gate":Tp(d==="east-avenue"?"east-palaces":d),label:Ri[d]??u?.label??(d==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:mg(n,t).some(x=>si(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function Op(n,t,e){let i=e===!1?null:xi(n,t);if(i!==null)return i;let s=rp(_i.links,n,t);if(s!==null)return s;for(let r of sa){if(si(r.top,n,t))return r.h;for(let o of r.ramps)if(si(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var ae={umen:cn,patrol:Lu,formal:_i,residential:Fu,ladies:ra,ladiesDecor:Ou,service:Fc,serviceProps:Bu,serviceLanes:Lp,terraces:sa,rockeries:ea,reserves:Cp,thresholds:Uu,playable:Fp,borderWater:Up,outerWalk:Dp,paths:Cs,courts:qr,lawns:Nu,water:Yr,bridges:ia,walls:Np,gates:na,halls:ta,doors:Rp,trees:As,lanterns:Kn,galleries:Xr,branches:Ip,keypoints:ri,labels:Ri};var ln=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),Ke=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,_g={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},Bp={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function kp(n,t){if(!Ke(ln.bounds,n,t)&&!Ke(Bp,n,t)||n<10.58&&!Ke(Bp,n,t)||ln.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||ln.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=ln.bridges.find(s=>Ke(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(Ke(_g,n,t))return null;let i=ln.lawns.find(s=>Ke(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Rs(n,t){let e=ln.bridges.find(s=>Ke(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var Sn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Gc(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=Sn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var xn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Vc(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=xn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var sr={x:60.39,z:-61.95,r:1.88},sn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...sr,columns:Array.from({length:6},(n,t)=>[sr.x+Math.cos(t*Math.PI/3+Math.PI/6)*sr.r,sr.z+Math.sin(t*Math.PI/3+Math.PI/6)*sr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function ku(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-u*f))}return i}function Hc(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=sn;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-sr.x,t-sr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>ku(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var Gp=sn.eastGate,jn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:Gp.z-1.11,z1:Gp.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Zr=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Wc(n,t){let e=jn,i=e.bridge;if(!Zr(e.bounds,n,t))return Zr(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!Zr(e.approach,e.approach.x1,t))return null;if(Zr(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Zr({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>ku(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function rr(n,t){let e=jn.bridge;if(!Zr(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var vg=jn.eastGate,Wp=94.46,Xp=97.42,Gu=-82.52,Vp=-64.22,Hp=(Wp+Xp)/2,or=Object.freeze({entry:vg,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Gu+.12,z1:Vp-.12}],frame:{west:Wp,east:Xp,north:Gu,south:Vp,center:Hp,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:Hp,z:Gu,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Xc(n,t){let e=or;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Ye=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),zn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Dn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function Is(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let d=Math.sign(o-l);return Ye(r-i,r+i,Math.min(l-d*u,o+d*f),Math.max(l-d*u,o+d*f))}let g=Math.sign(r-c);return Ye(Math.min(c-g*u,r+g*f),Math.max(c-g*u,r+g*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var qc=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ye(16.7,48.2,-.68,17.92),gates:[zn("n",26.92),zn("e",4.25),zn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Ye(18.14,23.93,1.3,7.85),Ye(35.35,45.55,1.12,3),Ye(33.8,45.55,6.35,9.2)],trees:[Dn(20.3,5.08,1),Dn(38.57,2,2),Dn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Ye(19.2,31.72,10,16.62),door:zn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Ye(36.03,45.51,11.02,16.53),door:zn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Ye(9.84,40.02,-43.96,-25.34),gates:[zn("s",18.25),zn("e",-36.73),zn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Ye(11.98,15.92,-32.95,-26.96),Ye(21.05,28.42,-32.67,-27.14),Ye(33,38.67,-34.51,-27.22),Ye(27.5,35.86,-42.42,-38.76)],trees:[Dn(13.71,-29.3,3),Dn(26.45,-29.53,0),Dn(35.29,-31.32,2),Dn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Ye(11.53,25.24,-42.35,-34.62),door:zn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Ye(68.22,93.49,-49.76,-11.72),gates:[zn("w",-17.44),zn("w",-36.73),zn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Ye(70.14,76.37,-48.12,-39.42),Ye(79.8,91.74,-47.62,-38.86),Ye(69.53,72.19,-32.22,-22.05),Ye(80.04,91.09,-18.96,-13.02)],trees:[Dn(72.57,-44.12,1),Dn(87.87,-43.83,0),Dn(70.69,-27.49,4),Dn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Ye(79.03,91.63,-29.82,-20.3),door:zn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ye(53.03,100.29,-94.76,-85.35),gates:[zn("s",54.34),zn("s",95.94),zn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Ye(57.28,69.94,-93.47,-90.96),Ye(79.25,92.89,-93.47,-90.96),Ye(61.35,71.22,-88.16,-86.29),Ye(78.81,91.72,-88.16,-86.29)],trees:[Dn(60.32,-92.05,4),Dn(67.59,-92.07,0),Dn(82.57,-92.06,2),Dn(90.03,-92.03,3),Dn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Vu=[Is("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Is("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Is("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Is("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Is("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Is("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Is("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Is("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Yc=Object.freeze({courts:qc,links:Vu}),Hu=Object.fromEntries([...qc,...Vu,...qc.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),qp=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),yg=(n,t,e)=>n==="w"||n==="e"?e:t,Yp=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(yg(n,e,i)-t.axis)<1.13;function Zc(n,t){for(let e of Vu)if(e.arms.some(i=>Ke(i,n,t)))return{id:e.id,surface:"stone"};for(let e of qc){let i=e.bounds;if(Ke(i,n,t)){if(qp(i,n,t,.32).some(s=>!e.gates.some(r=>Yp(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(Ke(Ye(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!qp(r,n,t,.21).every(a=>Yp(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>Ke(s,n,t))?"grass":"stone"}}}return null}var Un=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),ca=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],ar=2.16,Mg=ca.slice(1).map(([n,t],e)=>{let[i,s]=ca[e],r=e===0?.34:ar,o=e===ca.length-2?.34:ar;if(n===i){let c=Math.sign(t-s);return Un(n-ar,n+ar,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Un(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-ar,t+ar)}),Wu=Un(240.13,258.53,-104.05,-91.35),Sg=Un(241.37,257.24,-112.24,-103.98),bg=Un(240.94,258.05,-107.08,-103.98),$c=Un(252.56,257.86,-112.33,-107.08),Jc=249.34,aa=254.48,wg=[{id:"juniorRoomWest",x:243.68,bounds:Un(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Un(246.43,252.56,-112.33,-107.08)}],Qn=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),Eg=1.51,Jr=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Eg,arms:[Un(258.18,275.51,-102.51,-99.49),Un(272.49,275.51,-114.34,-99.49)],bounds:Un(260,285,-134,-114),lawns:[Un(261.12,269.02,-126.44,-115.6),Un(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Tg(n,t){let e=Jr;if(e.arms.some(s=>Ke(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!Ke(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>Ke(s,n,t))?"grass":"stone"}}var is=Object.freeze({line:ca,arms:Mg,w:ar,court:Wu,room:$c,threshold:aa,gallery:bg,courtyardEntry:Jc,adjacentRooms:wg,lawns:[Un(241.66,246.31,-101.98,-94.48),Un(252.03,257.07,-102.72,-101.78),Un(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[Qn("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),Qn("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),Qn("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),Qn("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),Qn("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),Qn("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),Qn("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),Qn("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),Qn("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),Qn("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),Qn("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Jc,Wu.z0,"z",1),{...Qn("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",aa,$c.z1,"z",0),portal:"quarters"},Qn("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),Qn("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...ca,[244.7,-95.12],[249.34,-99.7],[Jc,Wu.z0],[Jc,-105.65],[aa,-105.65],[aa,$c.z1]]});function la(n,t){let e=is;if(e.arms.some(r=>Ke(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return Ke(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:Ke(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Jr.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>Ke(r,n,t))?"grass":"stone"}:Tg(n,t)}function Zp(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!Ke(Sg,t,e)&&!Ke($c,t,e)?null:!la(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:aa,z:-105.74,yaw:0,pitch:-.04}:null}function Kc(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Jp(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var ha={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:Sn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:Sn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:xn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:sn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:sn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:or.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[ln.exits.east.x,0,ln.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[Sn.entries.toCourt.x,0,Sn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[xn.entry.x,0,xn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[sn.entry.x,0,sn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[sn.eastGate.x,0,sn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[or.entry.x,0,or.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Ag=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,Xu=kp;var ua=(n,t,e)=>Rs(n,t)+rr(n,t)+Op(n,t,e);function vi(n,t,e){return e===!0?xi(n,t)!==null:e===!1&&zu(n,t)&&(xi(n,t)??0)>.19?!1:!!la(n,t)||!!Zc(n,t)||!!Xc(n,t)||!!Wc(n,t)||!!Hc(n,t)||!!Vc(n,t)||!!Gc(n,t)||!!Xu(n,t)||ha.rooms.gallery.walkable.some(i=>Ag(i,n,t))||!!kc(n,t,!0,e)}function $p(n,t,e,i,s=()=>!0,r=!1,o=()=>!0){function a(c,l){let u=xi(c,l),f=r?xi(n,t):null;if(r){if(u!==null&&Math.abs(u-(f??0))<.21){o(c,l,!0,n,t,r)&&(n=c,t=l);return}if((f??0)>.19)return}if(u!==null&&u<.19&&zu(c,l)){o(c,l,!0,n,t,r)&&(n=c,t=l,r=!0);return}vi(c,l,!1)&&s(c,l)&&o(c,l,!1,n,t,r)&&(n=c,t=l,r=!1)}return a(n+e,t),a(n,t+i),[n,t,r]}function Kp(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function jp(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var fa=new Map(ae.keypoints.map(n=>[n.id,n])),Rg=[["north","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F"],["east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F"],["south","\u042E\u0436\u043D\u0430\u044F"],["west","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F"]],Ig={"north-gate":[162,-414,0],"south-gate":[162,534,0],"west-gate":[-210,183,Math.PI/2],"east-gate":[505,183,-Math.PI/2],"north-wall":[208,-424.4,-Math.PI/2,!0],emperor:[0,7.77,Math.PI],"grand-plaza":[162,355,0],"inner-gate":[162,17,0],"taihe-gate":[162,390,Math.PI],bridges:[162,469,Math.PI],"west-palaces":[-14,-234,0],"east-palaces":[254.48,-105.65,0],"imperial-family":[162,-41,0],embankment:[162,592,0]},Pg={northwest:"northwest:service-front","archives-inner":"archives-inner:service-front",kitchen:"kitchen:service-front",workshops:"workshops:service-front","east-service":"east-service:service-front",attendants:"attendants:service-front","guards-west":"guards-west:service-front","west-culture":"west-culture:ritual-front","east-culture":"east-culture:ritual-front",ancestral:"ancestral:ritual-front"},Lg={"north-wall":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434","east-palaces":"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435","west-palaces":"\u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u0446\u043E\u0432",emperor:"\u0423 \u0434\u0432\u0435\u0440\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430","imperial-family":"\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u041D\u0435\u0431\u0435\u0441\u043D\u043E\u0439 \u0447\u0438\u0441\u0442\u043E\u0442\u044B",embankment:"\u042E\u0436\u043D\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",bridges:"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043C\u043E\u0441\u0442\u0430\u043C \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B"},zg=[["emperor","emperor:inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440 \u0443 \u043F\u0440\u0443\u0434\u0430",16,-12.95,-Math.PI/2],["emperor","emperor:residence","\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",53.7,-17.44,-Math.PI/2],["emperor","emperor:private","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",56.25,-29.3,0],["emperor","emperor:garden","\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",54.34,-54.39,0],["emperor","emperor:east","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",72.58,-66.52,-Math.PI/2],["emperor","emperor:gallery","\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",95.94,-71.7,0],["east-palaces","shin:entrance","\u0412\u0445\u043E\u0434 \u0432\u043E \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",244.7,-87.5,0],["east-palaces","shin:waiting","\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-122,0]];function Dg(n,t,e,i){let s=(r,o)=>vi(r,o,e)&&(!e||xi(r,o)!==null)&&i(r,o,e)&&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([a,c])=>vi(r+a,o+c,e)&&i(r+a,o+c,e));if(s(n,t))return[n,t];for(let r of[.45,.85,1.3,2,2.7,3.8])for(let o=0;o<16;o++){let a=o*Math.PI/8,c=n+Math.sin(a)*r,l=t+Math.cos(a)*r;if(s(c,l))return[c,l]}return null}function Qp(n,t=()=>!0){if(!!0)return[];let e=new Map(n.map(r=>[r.id,r.title])),i=[];function s(r,o,a,c,l,u=0,f=!1){if(!e.has(r)||![c,l,u].every(Number.isFinite))return;let g=Dg(c,l,f,t);g&&i.push(Object.freeze({id:o,region:r,label:a,x:g[0],z:g[1],yaw:u,wall:f}))}for(let[r,o]of e){let a=fa.get(Pg[r]??r),c=Ig[r]??(a&&[a.x,a.z,0]);c&&s(r,r,Lg[r]??o,...c)}for(let r of zg)s(...r);for(let r of ae.ladies){let o=fa.get(r.id+":forecourt"),a=fa.get(r.id+":back-garden");s(r.wing,r.id+":forecourt",r.name+" \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",o.x,o.z,0),s(r.wing,r.id+":back-garden",r.name+" \xB7 \u0441\u0430\u0434",a.x,a.z,0)}for(let[r,o,a]of[["family-union","\u0414\u0432\u043E\u0440 \u0417\u0430\u043B\u0430 \u0441\u043E\u044E\u0437\u0430",0],["family-empress","\u0414\u0432\u043E\u0440 \u0417\u0435\u043C\u043D\u043E\u0433\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u0438\u044F",0]]){let c=fa.get(r);s("imperial-family",r,o,c.x,c.z,a)}for(let[r,o]of Rg){let a=fa.get("embankment-"+r);if(r!=="south"&&s("embankment","embankment-"+r,o+" \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",a.x,a.z,r==="north"?Math.PI:r==="east"?Math.PI/2:-Math.PI/2),r==="north")continue;let c=ae.patrol.segments.find(u=>u.id===r),l=c.lo+(c.hi-c.lo)*.52;s("north-wall","wall-"+r,o+" \u0441\u0442\u0435\u043D\u0430",c.axis==="x"?l:c.wall,c.axis==="x"?c.wall:l,c.axis==="x"?-Math.PI/2:Math.PI,!0)}return i}function tm(n,t){let e=Math.max(0,Math.min(1,(t-.84)/.16));return n?5.7:3+2.7*e*e*(3-2*e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jl="177";var Rm=0,Pf=1,Im=2;var Lf=1,Ql=2,Yi=3,hs=0,qn=1,hn=2,ds=0,dr=1,wo=2,zf=3,Df=4,Pm=5,Bs=100,Lm=101,zm=102,Dm=103,Um=104,Nm=200,Fm=201,Om=202,Bm=203,Ml=204,Sl=205,km=206,Gm=207,Vm=208,Hm=209,Wm=210,Xm=211,qm=212,Ym=213,Zm=214,th=0,eh=1,nh=2,pr=3,ih=4,sh=5,rh=6,oh=7,Uf=0,Jm=1,$m=2,ps=0,Km=1,jm=2,Qm=3,ah=4,t0=5,e0=6,n0=7;var Nf=300,br=301,wr=302,Eo=303,ch=304,tc=306,Mi=1e3,Os=1001,bl=1002,ei=1003,i0=1004;var ec=1005;var zi=1006,lh=1007;var Zi=1008;var Ni=1009,Ff=1010,Of=1011,To=1012,hh=1013,Ys=1014,Fi=1015,Ao=1016,uh=1017,fh=1018,Co=1020,Bf=35902,kf=1021,Gf=1022,Si=1023,fo=1026,Ro=1027,dh=1028,ph=1029,Vf=1030,mh=1031;var gh=1033,nc=33776,ic=33777,sc=33778,rc=33779,xh=35840,_h=35841,vh=35842,yh=35843,Mh=36196,Sh=37492,bh=37496,wh=37808,Eh=37809,Th=37810,Ah=37811,Ch=37812,Rh=37813,Ih=37814,Ph=37815,Lh=37816,zh=37817,Dh=37818,Uh=37819,Nh=37820,Fh=37821,oc=36492,Oh=36494,Bh=36495,Hf=36283,kh=36284,Gh=36285,Vh=36286;var Ea=2300,wl=2301,yl=2302,vf=2400,yf=2401,Mf=2402;var s0=3200,r0=3201;var Wf=0,o0=1,ms="",Ne="srgb",mr="srgb-linear",Ta="linear",ke="srgb";var fr=7680;var Sf=519,a0=512,c0=513,l0=514,Xf=515,h0=516,u0=517,f0=518,d0=519,bf=35044;var qf="300 es",Hi=2e3,Aa=2001;var us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],em=1234567,Ma=Math.PI/180,po=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Yf(n,t){return(n%t+t)%t}function Ug(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ng(n,t,e){return n!==t?(e-n)/(t-n):0}function Sa(n,t,e){return(1-e)*n+e*t}function Fg(n,t,e,i){return Sa(n,t,1-Math.exp(-e*i))}function Og(n,t=1){return t-Math.abs(Yf(n,t*2)-t)}function Bg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Gg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vg(n,t){return n+Math.random()*(t-n)}function Hg(n){return n*(.5-Math.random())}function Wg(n){n!==void 0&&(em=n);let t=em+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xg(n){return n*Ma}function qg(n){return n*po}function Yg(n){return(n&n-1)===0&&n!==0}function Zg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $g(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),g=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*g,a*l);break;case"YZY":n.set(c*g,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*g,a*u,a*l);break;case"XZX":n.set(a*u,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zf={DEG2RAD:Ma,RAD2DEG:po,generateUUID:Er,clamp:Ce,euclideanModulo:Yf,mapLinear:Ug,inverseLerp:Ng,lerp:Sa,damp:Fg,pingpong:Og,smoothstep:Bg,smootherstep:kg,randInt:Gg,randFloat:Vg,randFloatSpread:Hg,seededRandom:Wg,degToRad:Xg,radToDeg:qg,isPowerOfTwo:Yg,ceilPowerOfTwo:Zg,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:$g,normalize:Hn,denormalize:lo},qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],g=r[o+0],d=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=g,t[e+1]=d,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==g||l!==d||u!==x){let m=1-a,p=c*g+l*d+u*x+f*v,C=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let G=Math.sqrt(M),R=Math.atan2(G,p*C);m=Math.sin(m*R)/G,a=Math.sin(a*R)/G}let S=a*C;if(c=c*m+g*S,l=l*m+d*S,u=u*m+x*S,f=f*m+v*S,m===1-a){let G=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=G,l*=G,u*=G,f*=G}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],g=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*d-l*g,t[e+1]=c*x+u*g+l*f-a*d,t[e+2]=l*x+u*d+a*g-c*f,t[e+3]=u*x-a*f-c*g-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),g=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*f+l*d*x,this._y=l*d*f-g*u*x,this._z=l*u*x+g*d*f,this._w=l*u*f-g*d*x;break;case"YXZ":this._x=g*u*f+l*d*x,this._y=l*d*f-g*u*x,this._z=l*u*x-g*d*f,this._w=l*u*f+g*d*x;break;case"ZXY":this._x=g*u*f-l*d*x,this._y=l*d*f+g*u*x,this._z=l*u*x+g*d*f,this._w=l*u*f-g*d*x;break;case"ZYX":this._x=g*u*f-l*d*x,this._y=l*d*f+g*u*x,this._z=l*u*x-g*d*f,this._w=l*u*f+g*d*x;break;case"YZX":this._x=g*u*f+l*d*x,this._y=l*d*f+g*u*x,this._z=l*u*x-g*d*f,this._w=l*u*f-g*d*x;break;case"XZY":this._x=g*u*f-l*d*x,this._y=l*d*f-g*u*x,this._z=l*u*x+g*d*f,this._w=l*u*f+g*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],g=i+a+f;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*f+this._w*g,this._x=i*f+this._x*g,this._y=s*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qu.copy(this).projectOnVector(t),this.sub(qu)}reflect(t){return this.sub(qu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qu=new K,nm=new fs,Se=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],g=i[2],d=i[5],x=i[8],v=s[0],m=s[3],p=s[6],C=s[1],M=s[4],S=s[7],G=s[2],R=s[5],L=s[8];return r[0]=o*v+a*C+c*G,r[3]=o*m+a*M+c*R,r[6]=o*p+a*S+c*L,r[1]=l*v+u*C+f*G,r[4]=l*m+u*M+f*R,r[7]=l*p+u*S+f*L,r[2]=g*v+d*C+x*G,r[5]=g*m+d*M+x*R,r[8]=g*p+d*S+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,g=a*c-u*r,d=l*r-o*c,x=e*f+i*g+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=g*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yu.makeScale(t,e)),this}rotate(t){return this.premultiply(Yu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new Se;function Jf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p0(){let n=mo("canvas");return n.style.display="block",n}var im={};function gr(n){n in im||(im[n]=!0,console.warn(n))}function m0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function g0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function x0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var sm=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=ho(s.r),s.g=ho(s.g),s.b=ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:t,whitePoint:i,transfer:Ta,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}var De=Kg();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $r,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$r===void 0&&($r=mo("canvas")),$r.width=t.width,$r.height=t.height;let s=$r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jg=0,go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zu(s[o].image)):r.push(Zu(s[o]))}else r=Zu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,Ju=new K,Bn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Os,s=Os,r=zi,o=Zi,a=Si,c=Ni,l=n.DEFAULT_ANISOTROPY,u=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Er(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Nf;Bn.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],g=c[1],d=c[5],x=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(d+1)/2,G=(p+1)/2,R=(u+g)/4,L=(f+v)/4,U=(x+m)/4;return M>S&&M>G?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):S>G?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=R/s,r=U/s):G<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),i=L/r,s=U/r),this.set(i,s,r,e),this}let C=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(f-v)/C,this.z=(g-u)/C,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Bn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends Tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ca=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jc.copy(i.boundingBox)),jc.applyMatrix4(t.matrixWorld),this.union(jc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),Qc.subVectors(this.max,da),Kr.subVectors(t.a,da),jr.subVectors(t.b,da),Qr.subVectors(t.c,da),Ps.subVectors(jr,Kr),Ls.subVectors(Qr,jr),cr.subVectors(Kr,Qr);let e=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-cr.z,cr.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,cr.z,0,-cr.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-cr.y,cr.x,0];return!$u(e,Kr,jr,Qr,Qc)||(e=[1,0,0,0,1,0,0,0,1],!$u(e,Kr,jr,Qr,Qc))?!1:(tl.crossVectors(Ps,Ls),e=[tl.x,tl.y,tl.z],$u(e,Kr,jr,Qr,Qc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new K,new K,new K,new K,new K,new K,new K,new K],Ii=new K,jc=new Xi,Kr=new K,jr=new K,Qr=new K,Ps=new K,Ls=new K,cr=new K,da=new K,Qc=new K,tl=new K,lr=new K;function $u(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){lr.fromArray(n,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),c=t.dot(lr),l=e.dot(lr),u=i.dot(lr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tx=new Xi,pa=new K,Ku=new K,ks=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ku.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(Ku)),this.expandByPoint(pa.copy(t.center).sub(Ku))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rs=new K,ju=new K,el=new K,zs=new K,Qu=new K,nl=new K,tf=new K,Cl=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ju.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),zs.copy(this.origin).sub(ju);let r=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=zs.dot(this.direction),c=-zs.dot(el),l=zs.lengthSq(),u=Math.abs(1-o*o),f,g,d,x;if(u>0)if(f=o*c-a,g=o*a-c,x=r*u,f>=0)if(g>=-x)if(g<=x){let v=1/u;f*=v,g*=v,d=f*(f+o*g+2*a)+g*(o*f+g+2*c)+l}else g=r,f=Math.max(0,-(o*g+a)),d=-f*f+g*(g+2*c)+l;else g=-r,f=Math.max(0,-(o*g+a)),d=-f*f+g*(g+2*c)+l;else g<=-x?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+g*(g+2*c)+l):g<=x?(f=0,g=Math.min(Math.max(-r,-c),r),d=g*(g+2*c)+l):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+g*(g+2*c)+l);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),d=-f*f+g*(g+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ju).addScaledVector(el,g),d}intersectSphere(t,e){rs.subVectors(t.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return l>=0?(i=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(i=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-g.z)*f,c=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,c=(t.min.z-g.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,i,s,r){Qu.subVectors(e,t),nl.subVectors(i,t),tf.crossVectors(Qu,nl);let o=this.direction.dot(tf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zs.subVectors(this.origin,t);let c=a*this.direction.dot(nl.crossVectors(zs,nl));if(c<0)return null;let l=a*this.direction.dot(Qu.cross(zs));if(l<0||c+l>o)return null;let u=-a*zs.dot(tf);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,g,d,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,g,d,x,v,m)}set(t,e,i,s,r,o,a,c,l,u,f,g,d,x,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=g,p[3]=d,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/to.setFromMatrixColumn(t,0).length(),r=1/to.setFromMatrixColumn(t,1).length(),o=1/to.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*u,d=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=g-v*l,e[9]=-a*c,e[2]=v-g*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,d=c*f,x=l*u,v=l*f;e[0]=g+v*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=v+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,d=c*f,x=l*u,v=l*f;e[0]=g-v*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=v-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,d=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=x*l-d,e[8]=g*l+v,e[1]=c*f,e[5]=v*l+g,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,d=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-g*f,e[8]=x*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+x,e[10]=g-v*f}else if(t.order==="XZY"){let g=o*c,d=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=g*f+v,e[5]=o*u,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ex,t,nx)}lookAt(t,e,i){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ds.crossVectors(i,oi),Ds.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ds.crossVectors(i,oi)),Ds.normalize(),il.crossVectors(oi,Ds),s[0]=Ds.x,s[4]=il.x,s[8]=oi.x,s[1]=Ds.y,s[5]=il.y,s[9]=oi.y,s[2]=Ds.z,s[6]=il.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],g=i[9],d=i[13],x=i[2],v=i[6],m=i[10],p=i[14],C=i[3],M=i[7],S=i[11],G=i[15],R=s[0],L=s[4],U=s[8],E=s[12],b=s[1],B=s[5],q=s[9],X=s[13],j=s[2],ot=s[6],Q=s[10],xt=s[14],et=s[3],ht=s[7],St=s[11],Rt=s[15];return r[0]=o*R+a*b+c*j+l*et,r[4]=o*L+a*B+c*ot+l*ht,r[8]=o*U+a*q+c*Q+l*St,r[12]=o*E+a*X+c*xt+l*Rt,r[1]=u*R+f*b+g*j+d*et,r[5]=u*L+f*B+g*ot+d*ht,r[9]=u*U+f*q+g*Q+d*St,r[13]=u*E+f*X+g*xt+d*Rt,r[2]=x*R+v*b+m*j+p*et,r[6]=x*L+v*B+m*ot+p*ht,r[10]=x*U+v*q+m*Q+p*St,r[14]=x*E+v*X+m*xt+p*Rt,r[3]=C*R+M*b+S*j+G*et,r[7]=C*L+M*B+S*ot+G*ht,r[11]=C*U+M*q+S*Q+G*St,r[15]=C*E+M*X+S*xt+G*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],g=t[10],d=t[14],x=t[3],v=t[7],m=t[11],p=t[15];return x*(+r*c*f-s*l*f-r*a*g+i*l*g+s*a*d-i*c*d)+v*(+e*c*d-e*l*g+r*o*g-s*o*d+s*l*u-r*c*u)+m*(+e*l*f-e*a*d-r*o*f+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-e*c*f+e*a*g+s*o*f-i*o*g+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],g=t[10],d=t[11],x=t[12],v=t[13],m=t[14],p=t[15],C=f*m*l-v*g*l+v*c*d-a*m*d-f*c*p+a*g*p,M=x*g*l-u*m*l-x*c*d+o*m*d+u*c*p-o*g*p,S=u*v*l-x*f*l+x*a*d-o*v*d-u*a*p+o*f*p,G=x*f*c-u*v*c-x*a*g+o*v*g+u*a*m-o*f*m,R=e*C+i*M+s*S+r*G;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=C*L,t[1]=(v*g*r-f*m*r-v*s*d+i*m*d+f*s*p-i*g*p)*L,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*L,t[3]=(f*c*r-a*g*r-f*s*l+i*g*l+a*s*d-i*c*d)*L,t[4]=M*L,t[5]=(u*m*r-x*g*r+x*s*d-e*m*d-u*s*p+e*g*p)*L,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*L,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*d+e*c*d)*L,t[8]=S*L,t[9]=(x*f*r-u*v*r-x*i*d+e*v*d+u*i*p-e*f*p)*L,t[10]=(o*v*r-x*a*r+x*i*l-e*v*l-o*i*p+e*a*p)*L,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*d-e*a*d)*L,t[12]=G*L,t[13]=(u*v*s-x*f*s+x*i*g-e*v*g-u*i*m+e*f*m)*L,t[14]=(x*a*s-o*v*s-x*i*c+e*v*c+o*i*m-e*a*m)*L,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*g+e*a*g)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,g=r*l,d=r*u,x=r*f,v=o*u,m=o*f,p=a*f,C=c*l,M=c*u,S=c*f,G=i.x,R=i.y,L=i.z;return s[0]=(1-(v+p))*G,s[1]=(d+S)*G,s[2]=(x-M)*G,s[3]=0,s[4]=(d-S)*R,s[5]=(1-(g+p))*R,s[6]=(m+C)*R,s[7]=0,s[8]=(x+M)*L,s[9]=(m-C)*L,s[10]=(1-(g+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=to.set(s[0],s[1],s[2]).length(),o=to.set(s[4],s[5],s[6]).length(),a=to.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let l=1/r,u=1/o,f=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Hi){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),g=(i+s)/(i-s),d,x;if(a===Hi)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Aa)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Hi){let c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(o-r),g=(e+t)*l,d=(i+s)*u,x,v;if(a===Hi)x=(o+r)*f,v=-2*f;else if(a===Aa)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},to=new K,Pi=new We,ex=new K(0,0,0),nx=new K(1,1,1),Ds=new K,il=new K,oi=new K,om=new We,am=new fs,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return om.makeRotationFromQuaternion(t),this.setFromRotationMatrix(om,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return am.setFromEuler(this),this.setFromQuaternion(am,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ix=0,cm=new K,eo=new fs,os=new We,sl=new K,ma=new K,sx=new K,rx=new fs,lm=new K(1,0,0),hm=new K(0,1,0),um=new K(0,0,1),fm={type:"added"},ox={type:"removed"},no={type:"childadded",child:null},ef={type:"childremoved",child:null},_n=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Di,i=new fs,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Se}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(lm,t)}rotateY(t){return this.rotateOnAxis(hm,t)}rotateZ(t){return this.rotateOnAxis(um,t)}translateOnAxis(t,e){return cm.copy(t).applyQuaternion(this.quaternion),this.position.add(cm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lm,t)}translateY(t){return this.translateOnAxis(hm,t)}translateZ(t){return this.translateOnAxis(um,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ma,sl,this.up):os.lookAt(sl,ma,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(os),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fm),no.child=t,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ox),ef.child=t,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fm),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,sx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),g=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),g.length>0&&(i.skeletons=g),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new K(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new K,as=new K,nf=new K,cs=new K,io=new K,so=new K,dm=new K,sf=new K,rf=new K,of=new K,af=new Be,cf=new Be,lf=new Be,Fs=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),as.subVectors(i,e),nf.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(as),c=Li.dot(nf),l=as.dot(as),u=as.dot(nf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,d=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return af.setScalar(0),cf.setScalar(0),lf.setScalar(0),af.fromBufferAttribute(t,e),cf.fromBufferAttribute(t,i),lf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(af,r.x),o.addScaledVector(cf,r.y),o.addScaledVector(lf,r.z),o}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),as.subVectors(t,e),Li.cross(as).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Li.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;io.subVectors(s,i),so.subVectors(r,i),sf.subVectors(t,i);let c=io.dot(sf),l=so.dot(sf);if(c<=0&&l<=0)return e.copy(i);rf.subVectors(t,s);let u=io.dot(rf),f=so.dot(rf);if(u>=0&&f<=u)return e.copy(s);let g=c*f-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(io,o);of.subVectors(t,r);let d=io.dot(of),x=so.dot(of);if(x>=0&&d<=x)return e.copy(r);let v=d*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(so,a);let m=u*x-d*f;if(m<=0&&f-u>=0&&d-x>=0)return dm.subVectors(r,s),a=(f-u)/(f-u+(d-x)),e.copy(s).addScaledVector(dm,a);let p=1/(m+v+g);return o=v*p,a=g*p,e.copy(i).addScaledVector(io,o).addScaledVector(so,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},rl={h:0,s:0,l:0};function hf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=Yf(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hf(o,r,t+1/3),this.g=hf(o,r,t),this.b=hf(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=_0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return De.workingToColorSpace(Fn.copy(this),t),Math.round(Ce(Fn.r*255,0,255))*65536+Math.round(Ce(Fn.g*255,0,255))*256+Math.round(Ce(Fn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Fn.copy(this),e);let i=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Ne){De.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,i=Fn.g,s=Fn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(rl);let i=Sa(Us.h,rl.h,e),s=Sa(Us.s,rl.s,e),r=Sa(Us.l,rl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ue;ue.NAMES=_0;var ax=0,Gs=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=dr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=Sl,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ml&&(i.blendSrc=this.blendSrc),this.blendDst!==Sl&&(i.blendDst=this.blendDst),this.blendEquation!==Bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wn=class extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pn=new K,ol=new qt,cx=0,ti=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bf,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ol.fromBufferAttribute(this,e),ol.applyMatrix3(t),this.setXY(e,ol.x,ol.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=lo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bf&&(t.usage=this.usage),t}};var Ia=class extends ti{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pa=class extends ti{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends ti{constructor(t,e,i){super(new Float32Array(t),e,i)}},lx=0,yi=new We,uf=new _n,ro=new K,ai=new Xi,ga=new Xi,bn=new K,Ze=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?Pa:Ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return uf.lookAt(t),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ai.min,ga.min),ai.expandByPoint(bn),bn.addVectors(ai.max,ga.max),ai.expandByPoint(bn)):(ai.expandByPoint(ga.min),ai.expandByPoint(ga.max))}ai.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)bn.fromBufferAttribute(a,l),c&&(ro.fromBufferAttribute(t,l),bn.add(ro)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new K,c[U]=new K;let l=new K,u=new K,f=new K,g=new qt,d=new qt,x=new qt,v=new K,m=new K;function p(U,E,b){l.fromBufferAttribute(i,U),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,b),g.fromBufferAttribute(r,U),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,b),u.sub(l),f.sub(l),d.sub(g),x.sub(g);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(B),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(B),a[U].add(v),a[E].add(v),a[b].add(v),c[U].add(m),c[E].add(m),c[b].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let U=0,E=C.length;U<E;++U){let b=C[U],B=b.start,q=b.count;for(let X=B,j=B+q;X<j;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new K,S=new K,G=new K,R=new K;function L(U){G.fromBufferAttribute(s,U),R.copy(G);let E=a[U];M.copy(E),M.sub(G.multiplyScalar(G.dot(E))).normalize(),S.crossVectors(R,E);let B=S.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,B)}for(let U=0,E=C.length;U<E;++U){let b=C[U],B=b.start,q=b.count;for(let X=B,j=B+q;X<j;X+=3)L(t.getX(X+0)),L(t.getX(X+1)),L(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ti(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,d=i.count;g<d;g++)i.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let g=0,d=t.count;g<d;g+=3){let x=t.getX(g+0),v=t.getX(g+1),m=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,g=new l.constructor(c.length*u),d=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)g[x++]=l[d++]}return new ti(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let g=l[u],d=t(g,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,g=l.length;f<g;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let g=0,d=f.length;g<d;g++)u.push(f[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pm=new We,hr=new Cl,al=new ks,mm=new K,cl=new K,ll=new K,hl=new K,ff=new K,ul=new K,gm=new K,fl=new K,be=class extends _n{constructor(t=new Ze,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(ff.fromBufferAttribute(f,t),o?ul.addScaledVector(ff,u):ul.addScaledVector(ff.sub(e),u))}e.add(ul)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),hr.copy(t.ray).recast(t.near),!(al.containsPoint(hr.origin)===!1&&(hr.intersectSphere(al,mm)===null||hr.origin.distanceToSquared(mm)>(t.far-t.near)**2))&&(pm.copy(r).invert(),hr.copy(t.ray).applyMatrix4(pm),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,g=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],p=o[m.materialIndex],C=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=C,G=M;S<G;S+=3){let R=a.getX(S),L=a.getX(S+1),U=a.getX(S+2);s=dl(this,p,t,i,l,u,f,R,L,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=x,p=v;m<p;m+=3){let C=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=dl(this,o,t,i,l,u,f,C,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],p=o[m.materialIndex],C=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=C,G=M;S<G;S+=3){let R=S,L=S+1,U=S+2;s=dl(this,p,t,i,l,u,f,R,L,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=x,p=v;m<p;m+=3){let C=m,M=m+1,S=m+2;s=dl(this,o,t,i,l,u,f,C,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hx(n,t,e,i,s,r,o,a){let c;if(t.side===qn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===hs,a),c===null)return null;fl.copy(a),fl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(fl);return l<e.near||l>e.far?null:{distance:l,point:fl.clone(),object:n}}function dl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,cl),n.getVertexPosition(c,ll),n.getVertexPosition(l,hl);let u=hx(n,t,e,i,cl,ll,hl,gm);if(u){let f=new K;Fs.getBarycoord(gm,cl,ll,hl,f),s&&(u.uv=Fs.getInterpolatedAttribute(s,a,c,l,f,new qt)),r&&(u.uv1=Fs.getInterpolatedAttribute(r,a,c,l,f,new qt)),o&&(u.normal=Fs.getInterpolatedAttribute(o,a,c,l,f,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};Fs.getNormal(cl,ll,hl,g.normal),u.face=g,u.barycoord=f}return u}var Vs=class n extends Ze{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],g=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function x(v,m,p,C,M,S,G,R,L,U,E){let b=S/L,B=G/U,q=S/2,X=G/2,j=R/2,ot=L+1,Q=U+1,xt=0,et=0,ht=new K;for(let St=0;St<Q;St++){let Rt=St*B-X;for(let Zt=0;Zt<ot;Zt++){let Yt=Zt*b-q;ht[v]=Yt*C,ht[m]=Rt*M,ht[p]=j,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[p]=R>0?1:-1,u.push(ht.x,ht.y,ht.z),f.push(Zt/L),f.push(1-St/U),xt+=1}}for(let St=0;St<U;St++)for(let Rt=0;Rt<L;Rt++){let Zt=g+Rt+ot*St,Yt=g+Rt+ot*(St+1),lt=g+(Rt+1)+ot*(St+1),Mt=g+(Rt+1)+ot*St;c.push(Zt,Yt,Mt),c.push(Yt,lt,Mt),et+=6}a.addGroup(d,et,E),d+=et,g+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function ux(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $f(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var v0={clone:Tr,merge:kn},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},La=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new K,xm=new qt,_m=new qt,Cn=class extends La{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,xm,_m),e.subVectors(_m,xm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},oo=-90,ao=1,Rl=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(oo,ao,t,e);s.layers=this.layers,this.add(s);let r=new Cn(oo,ao,t,e);r.layers=this.layers,this.add(r);let o=new Cn(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new Cn(oo,ao,t,e);a.layers=this.layers,this.add(a);let c=new Cn(oo,ao,t,e);c.layers=this.layers,this.add(c);let l=new Cn(oo,ao,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,g,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},za=class extends Bn{constructor(t=[],e=br,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Il=class extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:ds});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=zi),new Rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},On=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],g=u.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&g>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new On;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Da=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ua=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Pl=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ei,u=ei,f,g){super(null,o,a,c,l,u,s,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Na=class extends ti{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},co=new We,vm=new We,pl=[],ym=new Xi,mx=new We,xa=new be,_a=new ks,_o=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,co),ym.copy(t.boundingBox).applyMatrix4(co),this.boundingBox.union(ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,co),_a.copy(t.boundingSphere).applyMatrix4(co),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,co),vm.multiplyMatrices(i,co),xa.matrixWorld=vm,xa.raycast(t,pl);for(let o=0,a=pl.length;o<a;o++){let c=pl[o];c.instanceId=r,c.object=this,e.push(c)}pl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pl(new Float32Array(s*this.count),s,this.count,dh,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},df=new K,gx=new K,xx=new Se,Vi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=df.subVectors(i,e).cross(gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(df),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xx.getNormalMatrix(t),s=this.coplanarPoint(df).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new ks,ml=new K,vo=class{constructor(t=new Vi,e=new Vi,i=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],g=s[7],d=s[8],x=s[9],v=s[10],m=s[11],p=s[12],C=s[13],M=s[14],S=s[15];if(i[0].setComponents(c-r,g-l,m-d,S-p).normalize(),i[1].setComponents(c+r,g+l,m+d,S+p).normalize(),i[2].setComponents(c+o,g+u,m+x,S+C).normalize(),i[3].setComponents(c-o,g-u,m-x,S-C).normalize(),i[4].setComponents(c-a,g-f,m-v,S-M).normalize(),e===Hi)i[5].setComponents(c+a,g+f,m+v,S+M).normalize();else if(e===Aa)i[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ml.x=s.normal.x>0?t.max.x:t.min.x,ml.y=s.normal.y>0?t.max.y:t.min.y,ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rn=class extends Bn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends Bn{constructor(t,e,i=Ys,s,r,o,a=ei,c=ei,l,u=fo,f=1){if(u!==fo&&u!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Oa=class n extends Ze{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new qt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ci=class n extends Ze{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],g=[],d=[],x=0,v=[],m=i/2,p=0;C(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(d,2));function C(){let S=new K,G=new K,R=0,L=(e-t)/i;for(let U=0;U<=r;U++){let E=[],b=U/r,B=b*(e-t)+t;for(let q=0;q<=s;q++){let X=q/s,j=X*c+a,ot=Math.sin(j),Q=Math.cos(j);G.x=B*ot,G.y=-b*i+m,G.z=B*Q,f.push(G.x,G.y,G.z),S.set(ot,L,Q).normalize(),g.push(S.x,S.y,S.z),d.push(X,1-b),E.push(x++)}v.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let b=v[E][U],B=v[E+1][U],q=v[E+1][U+1],X=v[E][U+1];(t>0||E!==0)&&(u.push(b,B,X),R+=3),(e>0||E!==r-1)&&(u.push(B,q,X),R+=3)}l.addGroup(p,R,0),p+=R}function M(S){let G=x,R=new qt,L=new K,U=0,E=S===!0?t:e,b=S===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*b,0),g.push(0,b,0),d.push(.5,.5),x++;let B=x;for(let q=0;q<=s;q++){let j=q/s*c+a,ot=Math.cos(j),Q=Math.sin(j);L.x=E*Q,L.y=m*b,L.z=E*ot,f.push(L.x,L.y,L.z),g.push(0,b,0),R.x=ot*.5+.5,R.y=Q*.5*b+.5,d.push(R.x,R.y),x++}for(let q=0;q<s;q++){let X=G+q,j=B+q;S===!0?u.push(j,j+1,X):u.push(j+1,j,X),U+=3}l.addGroup(p,U,S===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ll=class n extends Ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let M=new K,S=new K,G=new K;for(let R=0;R<e.length;R+=3)d(e[R+0],M),d(e[R+1],S),d(e[R+2],G),c(M,S,G,C)}function c(C,M,S,G){let R=G+1,L=[];for(let U=0;U<=R;U++){L[U]=[];let E=C.clone().lerp(S,U/R),b=M.clone().lerp(S,U/R),B=R-U;for(let q=0;q<=B;q++)q===0&&U===R?L[U][q]=E:L[U][q]=E.clone().lerp(b,q/B)}for(let U=0;U<R;U++)for(let E=0;E<2*(R-U)-1;E++){let b=Math.floor(E/2);E%2===0?(g(L[U][b+1]),g(L[U+1][b]),g(L[U][b])):(g(L[U][b+1]),g(L[U+1][b+1]),g(L[U+1][b]))}}function l(C){let M=new K;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(C),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let C=new K;for(let M=0;M<r.length;M+=3){C.x=r[M+0],C.y=r[M+1],C.z=r[M+2];let S=m(C)/2/Math.PI+.5,G=p(C)/Math.PI+.5;o.push(S,1-G)}x(),f()}function f(){for(let C=0;C<o.length;C+=6){let M=o[C+0],S=o[C+2],G=o[C+4],R=Math.max(M,S,G),L=Math.min(M,S,G);R>.9&&L<.1&&(M<.2&&(o[C+0]+=1),S<.2&&(o[C+2]+=1),G<.2&&(o[C+4]+=1))}}function g(C){r.push(C.x,C.y,C.z)}function d(C,M){let S=C*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function x(){let C=new K,M=new K,S=new K,G=new K,R=new qt,L=new qt,U=new qt;for(let E=0,b=0;E<r.length;E+=9,b+=6){C.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),R.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),G.copy(C).add(M).add(S).divideScalar(3);let B=m(G);v(R,b+0,C,B),v(L,b+2,M,B),v(U,b+4,S,B)}}function v(C,M,S,G){G<0&&C.x===1&&(o[M]=C.x-1),S.x===0&&S.z===0&&(o[M]=G/2/Math.PI+.5)}function m(C){return Math.atan2(C.z,-C.x)}function p(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],g=i[s+1]-u,d=(o-u)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new K,s=[],r=[],o=[],a=new K,c=new We;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),g<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yo=class extends li{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new qt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=c-this.aX,d=l-this.aY;c=g*u-d*f+this.aX,l=g*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends yo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;g*=u,d*=u,s(o,a,g,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var gl=new K,pf=new Kf,mf=new Kf,gf=new Kf,Dl=class extends li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new K){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(gl.subVectors(s[0],s[1]).add(s[0]),l=gl);let f=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(g),d),m=Math.pow(g.distanceToSquared(u),d);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),pf.initNonuniformCatmullRom(l.x,f.x,g.x,u.x,x,v,m),mf.initNonuniformCatmullRom(l.y,f.y,g.y,u.y,x,v,m),gf.initNonuniformCatmullRom(l.z,f.z,g.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(l.x,f.x,g.x,u.x,this.tension),mf.initCatmullRom(l.y,f.y,g.y,u.y,this.tension),gf.initCatmullRom(l.z,f.z,g.z,u.z,this.tension));return i.set(pf.calc(c),mf.calc(c),gf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function _x(n,t){let e=1-n;return e*e*t}function vx(n,t){return 2*(1-n)*n*t}function yx(n,t){return n*n*t}function ba(n,t,e,i){return _x(n,t)+vx(n,e)+yx(n,i)}function Mx(n,t){let e=1-n;return e*e*e*t}function Sx(n,t){let e=1-n;return 3*e*e*n*t}function bx(n,t){return 3*(1-n)*n*n*t}function wx(n,t){return n*n*n*t}function wa(n,t,e,i,s){return Mx(n,t)+Sx(n,e)+bx(n,i)+wx(n,s)}var Ba=class extends li{constructor(t=new qt,e=new qt,i=new qt,s=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new qt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(t,s.x,r.x,o.x,a.x),wa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends li{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(t,s.x,r.x,o.x,a.x),wa(t,s.y,r.y,o.y,a.y),wa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends li{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends li{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends li{constructor(t=new qt,e=new qt,i=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new qt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ba(t,s.x,r.x,o.x),ba(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends li{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ba(t,s.x,r.x,o.x),ba(t,s.y,r.y,o.y),ba(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Mm(a,c.x,l.x,u.x,f.x),Mm(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new qt().fromArray(s))}return this}},Sm=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Dl,CubicBezierCurve:Ba,CubicBezierCurve3:Ul,EllipseCurve:yo,LineCurve:ka,LineCurve3:Nl,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Fl,SplineCurve:Va}),Ol=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sm[s.type]().fromJSON(s))}return this}},xr=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ka(this.currentPoint.clone(),new qt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ga(this.currentPoint.clone(),new qt(t,e),new qt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ba(this.currentPoint.clone(),new qt(t,e),new qt(i,s),new qt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Va(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new yo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mo=class extends xr{constructor(t){super(t),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new xr().fromJSON(s))}return this}};function Ex(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=y0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Ix(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let g=e;g<s;g+=e){let d=n[g],x=n[g+1];d<a&&(a=d),x<c&&(c=x),d>u&&(u=d),x>f&&(f=x)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ha(r,o,e,a,c,l,0),o}function y0(n,t,e,i,s){let r;if(s===Gx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=bm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=bm(o/i|0,n[o],n[o+1],r);return r&&So(r,r.next)&&(Xa(r),r=r.next),r}function _r(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(So(e,e.next)||rn(e.prev,e,e.next)===0)){if(Xa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ha(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ux(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ax(n,i,s,r):Tx(n)){t.push(c.i,n.i,l.i),Xa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Cx(_r(n),t),Ha(n,t,e,i,s,r,2)):o===2&&Rx(n,t,e,i,s,r):Ha(_r(n),t,e,i,s,r,1);break}}}function Tx(n){let t=n.prev,e=n,i=n.next;if(rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),g=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=f&&x.y<=d&&ya(s,a,r,c,o,l,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ax(n,t,e,i){let s=n.prev,r=n,o=n.next;if(rn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,g=o.y,d=Math.min(a,c,l),x=Math.min(u,f,g),v=Math.max(a,c,l),m=Math.max(u,f,g),p=wf(d,x,t,e,i),C=wf(v,m,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=p&&S&&S.z<=C;){if(M.x>=d&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ya(a,u,c,f,l,g,M.x,M.y)&&rn(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&ya(a,u,c,f,l,g,S.x,S.y)&&rn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ya(a,u,c,f,l,g,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=C;){if(S.x>=d&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&ya(a,u,c,f,l,g,S.x,S.y)&&rn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Cx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!So(i,s)&&S0(i,e,e.next,s)&&Wa(i,s)&&Wa(s,i)&&(t.push(i.i,e.i,s.i),Xa(e),Xa(e.next),e=n=s),e=e.next}while(e!==n);return _r(e)}function Rx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ox(o,a)){let c=b0(o,a);o=_r(o,o.next),c=_r(c,c.next),Ha(o,t,e,i,s,r,0),Ha(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ix(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=y0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Fx(l))}s.sort(Px);for(let r=0;r<s.length;r++)e=Lx(s[r],e);return e}function Px(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Lx(n,t){let e=zx(n,t);if(!e)return t;let i=b0(e,n);return _r(i,i.next),_r(e,e.next)}function zx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(So(n,e))return e;do{if(So(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&M0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Wa(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Dx(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Dx(n,t){return rn(n.prev,n,t.prev)<0&&rn(t.next,n,n.next)<0}function Ux(n,t,e,i){let s=n;do s.z===0&&(s.z=wf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Nx(s)}function Nx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function wf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function M0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ya(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&M0(n,t,e,i,s,r,o,a)}function Ox(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bx(n,t)&&(Wa(n,t)&&Wa(t,n)&&kx(n,t)&&(rn(n.prev,n,t.prev)||rn(n,t.prev,t))||So(n,t)&&rn(n.prev,n,n.next)>0&&rn(t.prev,t,t.next)>0)}function rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function So(n,t){return n.x===t.x&&n.y===t.y}function S0(n,t,e,i){let s=_l(rn(n,t,e)),r=_l(rn(n,t,i)),o=_l(rn(e,i,n)),a=_l(rn(e,i,t));return!!(s!==r&&o!==a||s===0&&xl(n,e,t)||r===0&&xl(n,i,t)||o===0&&xl(e,n,i)||a===0&&xl(e,t,i))}function xl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _l(n){return n>0?1:n<0?-1:0}function Bx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&S0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Wa(n,t){return rn(n.prev,n,n.next)<0?rn(n,t,n.next)>=0&&rn(n,n.prev,t)>=0:rn(n,t,n.prev)<0||rn(n,n.next,t)<0}function kx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function b0(n,t){let e=Ef(n.i,n.x,n.y),i=Ef(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bm(n,t,e,i){let s=Ef(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ef(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Tf=class{static triangulate(t,e,i=2){return Ex(t,e,i)}},uo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wm(t),Em(i,t);let o=t.length;e.forEach(wm);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Em(i,e[c]);let a=Tf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Em(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Hs=class n extends Ll{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xn=class n extends Ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,g=e/c,d=[],x=[],v=[],m=[];for(let p=0;p<u;p++){let C=p*g-o;for(let M=0;M<l;M++){let S=M*f-r;x.push(S,-C,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<a;C++){let M=C+l*p,S=C+l*(p+1),G=C+1+l*(p+1),R=C+1+l*p;d.push(M,S,R),d.push(S,G,R)}this.setIndex(d),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},qa=class n extends Ze{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,g=(e-t)/s,d=new K,x=new qt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,u.push(x.x,x.y)}f+=g}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let C=p+m,M=C,S=C+i+1,G=C+i+2,R=C+1;a.push(M,S,R),a.push(S,G,R)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ya=class n extends Ze{constructor(t=new Mo([new qt(0,.5),new qt(-.5,-.5),new qt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(o,2));function l(u){let f=s.length/3,g=u.extractPoints(e),d=g.shape,x=g.holes;uo.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=x.length;m<p;m++){let C=x[m];uo.isClockWise(C)===!0&&(x[m]=C.reverse())}let v=uo.triangulateShape(d,x);for(let m=0,p=x.length;m<p;m++){let C=x[m];d=d.concat(C)}for(let m=0,p=d.length;m<p;m++){let C=d[m];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let m=0,p=v.length;m<p;m++){let C=v[m],M=C[0]+f,S=C[1]+f,G=C[2]+f;i.push(M,S,G),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Vx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var qi=class n extends Ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new K,g=new K,d=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let C=[],M=p/i,S=0;p===0&&o===0?S=.5/e:p===i&&c===Math.PI&&(S=-.5/e);for(let G=0;G<=e;G++){let R=G/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),m.push(R+S,1-M),C.push(l++)}u.push(C)}for(let p=0;p<i;p++)for(let C=0;C<e;C++){let M=u[p][C+1],S=u[p][C],G=u[p+1][C],R=u[p+1][C+1];(p!==0||o>0)&&d.push(M,S,R),(p!==i-1||c<Math.PI)&&d.push(S,G,R)}this.setIndex(d),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Za=class n extends Ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,f=new K,g=new K;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let v=x/s*r,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let v=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,C=(s+1)*d+x;o.push(v,m,C),o.push(m,p,C)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var vr=class extends Gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wf,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bl=class extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vf,endingEnd:vf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=t,a=2*e-i;break;case Mf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yf:o=t,c=2*i-e;break;case Mf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,p=-g*m+2*g*v-g*x,C=(1+g)*m+(-1.5-2*g)*v+(-.5+g)*x+1,M=(-1-d)*m+(1.5+d)*v+.5*x,S=d*m-d*v;for(let G=0;G!==a;++G)r[G]=p*o[u+G]+C*o[l+G]+M*o[c+G]+S*o[f+G];return r}},Vl=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*f+o[c+g]*u;return r}},Hl=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vl(e,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vl(t.times,Array),values:vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Hx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,g=f-i,d=f+i;for(let x=0;x!==i;++x){let v=e[f+x];if(v!==e[g+x]||v!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,g=o*i;for(let d=0;d!==i;++d)e[g+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=wl;var Ws=class extends hi{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ea;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)fs.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ja=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends hi{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ea;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="vector";var Af={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Zl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=l.length;f<g;f+=2){let d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null}}},w0=new Zl,bo=class{constructor(t){this.manager=t!==void 0?t:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends bo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Af.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=mo("img");function c(){u(),Af.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Mr=class extends bo{constructor(t){super(t)}load(t,e,i,s){let r=new Bn,o=new Jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Sr=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$a=class extends Sr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xf=new We,Tm=new K,Am=new K,$l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Tm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tm),Am.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Am),e.updateMatrixWorld(),xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cm=new We,va=new K,_f=new K,Cf=class extends $l{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),va.setFromMatrixPosition(t.matrixWorld),i.position.copy(va),_f.copy(i.position),_f.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(_f),i.updateMatrixWorld(),s.makeTranslation(-va.x,-va.y,-va.z),Cm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cm)}},Ka=class extends Sr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ja=class extends La{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rf=class extends $l{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Qa=class extends Sr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Kl=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jf="\\[\\]\\.:\\/",Wx=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",Xx="[^"+jf.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",Qf),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),$x=new RegExp("^"+qx+Yx+Zx+Jx+"$"),Kx=["material","materials","bones","map"],If=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=If;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wS=new Float32Array(1);function td(n,t,e,i){let s=jx(i);switch(e){case kf:return n*t;case dh:return n*t/s.components*s.byteLength;case ph:return n*t/s.components*s.byteLength;case Vf:return n*t*2/s.components*s.byteLength;case mh:return n*t*2/s.components*s.byteLength;case Gf:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case gh:return n*t*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _h:case yh:return Math.max(n,16)*Math.max(t,8)/4;case xh:case vh:return Math.max(n,8)*Math.max(t,8)/2;case Mh:case Sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case Oh:case Bh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hf:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jx(n){switch(n){case Ni:case Ff:return{byteLength:1,components:1};case To:case Of:case Ao:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case Ys:case hh:case Fi:return{byteLength:4,components:1};case Bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Z0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qx(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,x)=>d.start-x.start);let g=0;for(let d=1;d<f.length;d++){let x=f[g],v=f[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++g,f[g]=v)}f.length=g+1;for(let d=0,x=f.length;d<x;d++){let v=f[d];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var t_=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b_=`#define PI 3.141592653589793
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
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,t2=`#if defined( RE_IndirectDiffuse )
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
#endif`,e2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l2=`#if defined( USE_POINTS_UV )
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
#endif`,h2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m2=`#ifdef USE_MORPHTARGETS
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
#endif`,g2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S2=`#ifdef USE_NORMALMAP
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
#endif`,b2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O2=`float getShadowMask() {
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
}`,B2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k2=`#ifdef USE_SKINNING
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
#endif`,G2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V2=`#ifdef USE_SKINNING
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
#endif`,H2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y2=`#ifdef USE_TRANSMISSION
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
#endif`,Z2=`#ifdef USE_TRANSMISSION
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
#endif`,J2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q2=`varying vec2 vUv;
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
}`,vv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,Sv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Iv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:t_,alphahash_pars_fragment:e_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:s_,alphatest_pars_fragment:r_,aomap_fragment:o_,aomap_pars_fragment:a_,batching_pars_vertex:c_,batching_vertex:l_,begin_vertex:h_,beginnormal_vertex:u_,bsdfs:f_,iridescence_fragment:d_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:x_,clipping_planes_vertex:__,color_fragment:v_,color_pars_fragment:y_,color_pars_vertex:M_,color_vertex:S_,common:b_,cube_uv_reflection_fragment:w_,defaultnormal_vertex:E_,displacementmap_pars_vertex:T_,displacementmap_vertex:A_,emissivemap_fragment:C_,emissivemap_pars_fragment:R_,colorspace_fragment:I_,colorspace_pars_fragment:P_,envmap_fragment:L_,envmap_common_pars_fragment:z_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:q_,envmap_vertex:N_,fog_vertex:F_,fog_pars_vertex:O_,fog_fragment:B_,fog_pars_fragment:k_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:V_,lights_lambert_fragment:H_,lights_lambert_pars_fragment:W_,lights_pars_begin:X_,lights_toon_fragment:Y_,lights_toon_pars_fragment:Z_,lights_phong_fragment:J_,lights_phong_pars_fragment:$_,lights_physical_fragment:K_,lights_physical_pars_fragment:j_,lights_fragment_begin:Q_,lights_fragment_maps:t2,lights_fragment_end:e2,logdepthbuf_fragment:n2,logdepthbuf_pars_fragment:i2,logdepthbuf_pars_vertex:s2,logdepthbuf_vertex:r2,map_fragment:o2,map_pars_fragment:a2,map_particle_fragment:c2,map_particle_pars_fragment:l2,metalnessmap_fragment:h2,metalnessmap_pars_fragment:u2,morphinstance_vertex:f2,morphcolor_vertex:d2,morphnormal_vertex:p2,morphtarget_pars_vertex:m2,morphtarget_vertex:g2,normal_fragment_begin:x2,normal_fragment_maps:_2,normal_pars_fragment:v2,normal_pars_vertex:y2,normal_vertex:M2,normalmap_pars_fragment:S2,clearcoat_normal_fragment_begin:b2,clearcoat_normal_fragment_maps:w2,clearcoat_pars_fragment:E2,iridescence_pars_fragment:T2,opaque_fragment:A2,packing:C2,premultiplied_alpha_fragment:R2,project_vertex:I2,dithering_fragment:P2,dithering_pars_fragment:L2,roughnessmap_fragment:z2,roughnessmap_pars_fragment:D2,shadowmap_pars_fragment:U2,shadowmap_pars_vertex:N2,shadowmap_vertex:F2,shadowmask_pars_fragment:O2,skinbase_vertex:B2,skinning_pars_vertex:k2,skinning_vertex:G2,skinnormal_vertex:V2,specularmap_fragment:H2,specularmap_pars_fragment:W2,tonemapping_fragment:X2,tonemapping_pars_fragment:q2,transmission_fragment:Y2,transmission_pars_fragment:Z2,uv_pars_fragment:J2,uv_pars_vertex:$2,uv_vertex:K2,worldpos_vertex:j2,background_vert:Q2,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distanceRGBA_vert:av,distanceRGBA_frag:cv,equirect_vert:lv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:_v,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:Sv,meshphysical_vert:bv,meshphysical_frag:wv,meshtoon_vert:Ev,meshtoon_frag:Tv,points_vert:Av,points_frag:Cv,shadow_vert:Rv,shadow_frag:Iv,sprite_vert:Pv,sprite_frag:Lv},kt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ue(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:kn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:kn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ue(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:kn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:kn([kt.points,kt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:kn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:kn([kt.common,kt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:kn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:kn([kt.sprite,kt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:kn([kt.common,kt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:kn([kt.lights,kt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Hh={r:0,b:0,g:0},Ar=new Di,zv=new We;function Dv(n,t,e,i,s,r,o){let a=new ue(0),c=r===!0?0:1,l,u,f=null,g=0,d=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1,G=x(M);G===null?p(a,c):G&&G.isColor&&(p(G,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,S){let G=x(S);G&&(G.isCubeTexture||G.mapping===tc)?(u===void 0&&(u=new be(new Vs(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Tr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ar.copy(S.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Ar)),u.material.toneMapped=De.getTransfer(G.colorSpace)!==ke,(f!==G||g!==G.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=G,g=G.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(l===void 0&&(l=new be(new Xn(2,2),new Ui({name:"BackgroundMaterial",uniforms:Tr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=G,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=De.getTransfer(G.colorSpace)!==ke,G.matrixAutoUpdate===!0&&G.updateMatrix(),l.material.uniforms.uvTransform.value.copy(G.matrix),(f!==G||g!==G.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=G,g=G.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,S){M.getRGB(Hh,$f(n)),i.buffers.color.setClear(Hh.r,Hh.g,Hh.b,S,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:C}}function Uv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,o=!1;function a(b,B,q,X,j){let ot=!1,Q=f(X,q,B);r!==Q&&(r=Q,l(r.object)),ot=d(b,X,q,j),ot&&x(b,X,q,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,S(b,B,q,X),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,B,q){let X=q.wireframe===!0,j=i[b.id];j===void 0&&(j={},i[b.id]=j);let ot=j[B.id];ot===void 0&&(ot={},j[B.id]=ot);let Q=ot[X];return Q===void 0&&(Q=g(c()),ot[X]=Q),Q}function g(b){let B=[],q=[],X=[];for(let j=0;j<e;j++)B[j]=0,q[j]=0,X[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:X,object:b,attributes:{},index:null}}function d(b,B,q,X){let j=r.attributes,ot=B.attributes,Q=0,xt=q.getAttributes();for(let et in xt)if(xt[et].location>=0){let St=j[et],Rt=ot[et];if(Rt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor)),St===void 0||St.attribute!==Rt||Rt&&St.data!==Rt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==X}function x(b,B,q,X){let j={},ot=B.attributes,Q=0,xt=q.getAttributes();for(let et in xt)if(xt[et].location>=0){let St=ot[et];St===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));let Rt={};Rt.attribute=St,St&&St.data&&(Rt.data=St.data),j[et]=Rt,Q++}r.attributes=j,r.attributesNum=Q,r.index=X}function v(){let b=r.newAttributes;for(let B=0,q=b.length;B<q;B++)b[B]=0}function m(b){p(b,0)}function p(b,B){let q=r.newAttributes,X=r.enabledAttributes,j=r.attributeDivisors;q[b]=1,X[b]===0&&(n.enableVertexAttribArray(b),X[b]=1),j[b]!==B&&(n.vertexAttribDivisor(b,B),j[b]=B)}function C(){let b=r.newAttributes,B=r.enabledAttributes;for(let q=0,X=B.length;q<X;q++)B[q]!==b[q]&&(n.disableVertexAttribArray(q),B[q]=0)}function M(b,B,q,X,j,ot,Q){Q===!0?n.vertexAttribIPointer(b,B,q,j,ot):n.vertexAttribPointer(b,B,q,X,j,ot)}function S(b,B,q,X){v();let j=X.attributes,ot=q.getAttributes(),Q=B.defaultAttributeValues;for(let xt in ot){let et=ot[xt];if(et.location>=0){let ht=j[xt];if(ht===void 0&&(xt==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),xt==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ht!==void 0){let St=ht.normalized,Rt=ht.itemSize,Zt=t.get(ht);if(Zt===void 0)continue;let Yt=Zt.buffer,lt=Zt.type,Mt=Zt.bytesPerElement,Gt=lt===n.INT||lt===n.UNSIGNED_INT||ht.gpuType===hh;if(ht.isInterleavedBufferAttribute){let Pt=ht.data,Ut=Pt.stride,Qt=ht.offset;if(Pt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<et.locationSize;Wt++)p(et.location+Wt,Pt.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Wt=0;Wt<et.locationSize;Wt++)m(et.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let Wt=0;Wt<et.locationSize;Wt++)M(et.location+Wt,Rt/et.locationSize,lt,St,Ut*Mt,(Qt+Rt/et.locationSize*Wt)*Mt,Gt)}else{if(ht.isInstancedBufferAttribute){for(let Pt=0;Pt<et.locationSize;Pt++)p(et.location+Pt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Pt=0;Pt<et.locationSize;Pt++)m(et.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let Pt=0;Pt<et.locationSize;Pt++)M(et.location+Pt,Rt/et.locationSize,lt,St,Rt*Mt,Rt/et.locationSize*Pt*Mt,Gt)}}else if(Q!==void 0){let St=Q[xt];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(et.location,St);break;case 3:n.vertexAttrib3fv(et.location,St);break;case 4:n.vertexAttrib4fv(et.location,St);break;default:n.vertexAttrib1fv(et.location,St)}}}}C()}function G(){U();for(let b in i){let B=i[b];for(let q in B){let X=B[q];for(let j in X)u(X[j].object),delete X[j];delete B[q]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let B=i[b.id];for(let q in B){let X=B[q];for(let j in X)u(X[j].object),delete X[j];delete B[q]}delete i[b.id]}function L(b){for(let B in i){let q=i[B];if(q[b.id]===void 0)continue;let X=q[b.id];for(let j in X)u(X[j].object),delete X[j];delete q[b.id]}}function U(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:G,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:C}}function Nv(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=u[x];e.update(d,i,1)}function c(l,u,f,g){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,g,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v]*g[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Si&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let U=L===Ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ni&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Fi&&!U)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:G,maxSamples:R}}function Ov(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vi,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let d=f.length!==0||g||i!==0||s;return s=g,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,d){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let C=r?0:i,M=C*4,S=p.clippingState||null;c.value=S,S=u(x,g,M,d);for(let G=0;G!==M;++G)S[G]=e[G];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,g,d,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let p=d+v*4,C=g.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=d;M!==v;++M,S+=4)o.copy(f[M]).applyMatrix4(C,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Bv(n){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=br:a===ch&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===ch)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Il(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Po=4,E0=[.125,.215,.35,.446,.526,.582],Ir=20,ed=new ja,T0=new ue,nd=null,id=0,sd=0,rd=!1,Rr=(1+Math.sqrt(5))/2,Io=1/Rr,A0=[new K(-Rr,Io,0),new K(Rr,Io,0),new K(-Io,0,Rr),new K(Io,0,Rr),new K(0,Rr,-Io),new K(0,Rr,Io),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],kv=new K,qh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=kv}=r;nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nd,id,sd),this._renderer.xr.enabled=rd,t.scissorTest=!1,Wh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:Ao,format:Si,colorSpace:mr,depthBuffer:!1},s=C0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=C0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gv(r)),this._blurMaterial=Vv(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,ed)}_sceneToCubeUV(t,e,i,s,r){let c=new Cn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,d=f.toneMapping;f.getClearColor(T0),f.toneMapping=ps,f.autoClear=!1;let x=new Wn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),v=new be(new Vs,x),m=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,m=!0):(x.color.copy(T0),m=!0);for(let C=0;C<6;C++){let M=C%3;M===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[C],r.y,r.z)):M===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[C]));let S=this._cubeSize;Wh(s,M*S,C>2?S:0,S,S),f.setRenderTarget(s),m&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=g,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===br||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Wh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ed)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=A0[(s-r-1)%A0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new be(this._lodPlanes[s],l),g=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ir-1),v=r/x,m=isFinite(r)?1+Math.floor(u*v):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ir}`);let p=[],C=0;for(let L=0;L<Ir;++L){let U=L/v,E=Math.exp(-U*U/2);p.push(E),L===0?C+=E:L<m&&(C+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/C;g.envMap.value=t.texture,g.samples.value=m,g.weights.value=p,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:M}=this;g.dTheta.value=x,g.mipInt.value=M-i;let S=this._sizeLods[s],G=3*S*(s>M-Po?s-M+Po:0),R=4*(this._cubeSize-S);Wh(e,G,R,3*S,2*S),c.setRenderTarget(e),c.render(f,ed)}};function Gv(n){let t=[],e=[],i=[],s=n,r=n-Po+1+E0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Po?c=E0[o-n+Po-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,g=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,x=6,v=3,m=2,p=1,C=new Float32Array(v*x*d),M=new Float32Array(m*x*d),S=new Float32Array(p*x*d);for(let R=0;R<d;R++){let L=R%3*2/3-1,U=R>2?0:-1,E=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];C.set(E,v*x*R),M.set(g,m*x*R);let b=[R,R,R,R,R,R];S.set(b,p*x*R)}let G=new Ze;G.setAttribute("position",new ti(C,v)),G.setAttribute("uv",new ti(M,m)),G.setAttribute("faceIndex",new ti(S,p)),t.push(G),s>Po&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function C0(n,t,e){let i=new Wi(n,t,e);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vv(n,t,e){let i=new Float32Array(Ir),s=new K(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:md(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function R0(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:md(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function I0(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function md(){return`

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
	`}function Hv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Eo||c===ch,u=c===br||c===wr;if(l||u){let f=t.get(a),g=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new qh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new qh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Wv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xv(n,t,e,i){let s={},r=new WeakMap;function o(f){let g=f.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let d=r.get(g);d&&(t.remove(d),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(f,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(f){let g=f.attributes;for(let d in g)t.update(g[d],n.ARRAY_BUFFER)}function l(f){let g=[],d=f.index,x=f.attributes.position,v=0;if(d!==null){let C=d.array;v=d.version;for(let M=0,S=C.length;M<S;M+=3){let G=C[M+0],R=C[M+1],L=C[M+2];g.push(G,R,R,L,L,G)}}else if(x!==void 0){let C=x.array;v=x.version;for(let M=0,S=C.length/3-1;M<S;M+=3){let G=M+0,R=M+1,L=M+2;g.push(G,R,R,L,L,G)}}else return;let m=new(Jf(g)?Pa:Ia)(g,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let g=r.get(f);if(g){let d=f.index;d!==null&&g.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function qv(n,t,e){let i;function s(g){i=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,d){n.drawElements(i,d,r,g*o),e.update(d,i,1)}function l(g,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,g*o,x),e.update(d,i,x))}function u(g,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,g,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function f(g,d,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g.length;p++)l(g[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,g,0,v,0,x);let p=0;for(let C=0;C<x;C++)p+=d[C]*v[C];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Yv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zv(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,g=i.get(a);if(g===void 0||g.count!==f){let E=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",E)};g!==void 0&&g.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,G=1;S>t.maxTextureSize&&(G=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*G*4*f),L=new Ca(R,S,G,f);L.type=Fi,L.needsUpdate=!0;let U=M*4;for(let b=0;b<f;b++){let B=m[b],q=p[b],X=C[b],j=S*G*4*b;for(let ot=0;ot<B.count;ot++){let Q=ot*U;d===!0&&(s.fromBufferAttribute(B,ot),R[j+Q+0]=s.x,R[j+Q+1]=s.y,R[j+Q+2]=s.z,R[j+Q+3]=0),x===!0&&(s.fromBufferAttribute(q,ot),R[j+Q+4]=s.x,R[j+Q+5]=s.y,R[j+Q+6]=s.z,R[j+Q+7]=0),v===!0&&(s.fromBufferAttribute(X,ot),R[j+Q+8]=s.x,R[j+Q+9]=s.y,R[j+Q+10]=s.z,R[j+Q+11]=X.itemSize===4?s.w:1)}}g={count:f,texture:L,size:new qt(S,G)},i.set(a,g),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function Jv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var J0=new Bn,P0=new Fa(1,1),$0=new Ca,K0=new Al,j0=new za,L0=[],z0=[],D0=new Float32Array(16),U0=new Float32Array(9),N0=new Float32Array(4);function zo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=L0[s];if(r===void 0&&(r=new Float32Array(s),L0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function yn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zh(n,t){let e=z0[t];e===void 0&&(e=new Int32Array(t),z0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),yn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),yn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),yn(e,t)}}function ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,i))return;N0.set(i),n.uniformMatrix2fv(this.addr,!1,N0),yn(e,i)}}function ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,i))return;U0.set(i),n.uniformMatrix3fv(this.addr,!1,U0),yn(e,i)}}function ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,i))return;D0.set(i),n.uniformMatrix4fv(this.addr,!1,D0),yn(e,i)}}function iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),yn(e,t)}}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),yn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),yn(e,t)}}function ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),yn(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),yn(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),yn(e,t)}}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(P0.compareFunction=Xf,r=P0):r=J0,e.setTexture2D(t||r,s)}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||K0,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||j0,s)}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$0,s)}function my(n){switch(n){case 5126:return $v;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,t){n.uniform1fv(this.addr,t)}function xy(n,t){let e=zo(t,this.size,2);n.uniform2fv(this.addr,e)}function _y(n,t){let e=zo(t,this.size,3);n.uniform3fv(this.addr,e)}function vy(n,t){let e=zo(t,this.size,4);n.uniform4fv(this.addr,e)}function yy(n,t){let e=zo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function My(n,t){let e=zo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sy(n,t){let e=zo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function by(n,t){n.uniform1iv(this.addr,t)}function wy(n,t){n.uniform2iv(this.addr,t)}function Ey(n,t){n.uniform3iv(this.addr,t)}function Ty(n,t){n.uniform4iv(this.addr,t)}function Ay(n,t){n.uniform1uiv(this.addr,t)}function Cy(n,t){n.uniform2uiv(this.addr,t)}function Ry(n,t){n.uniform3uiv(this.addr,t)}function Iy(n,t){n.uniform4uiv(this.addr,t)}function Py(n,t,e){let i=this.cache,s=t.length,r=Zh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||J0,r[o])}function Ly(n,t,e){let i=this.cache,s=t.length,r=Zh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||K0,r[o])}function zy(n,t,e){let i=this.cache,s=t.length,r=Zh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||j0,r[o])}function Dy(n,t,e){let i=this.cache,s=t.length,r=Zh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$0,r[o])}function Uy(n){switch(n){case 5126:return gy;case 35664:return xy;case 35665:return _y;case 35666:return vy;case 35674:return yy;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return by;case 35667:case 35671:return wy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Cy;case 36295:return Ry;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Dy}}var ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},od=/(\w+)(\])?(\[|\.)?/g;function F0(n,t){n.seq.push(t),n.map[t.id]=t}function Ny(n,t,e){let i=n.name,s=i.length;for(od.lastIndex=0;;){let r=od.exec(i),o=od.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){F0(e,l===void 0?new ad(a,n,t):new cd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new ld(a),F0(e,f)),e=f}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ny(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function O0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fy=37297,Oy=0;function By(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var B0=new Se;function ky(n){De._getMatrix(B0,De.workingColorSpace,n);let t=`mat3( ${B0.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function k0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+By(n.getShaderSource(t),o)}else return s}function Gy(n,t){let e=ky(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vy(n,t){let e;switch(t){case Km:e="Linear";break;case jm:e="Reinhard";break;case Qm:e="Cineon";break;case ah:e="ACESFilmic";break;case e0:e="AgX";break;case n0:e="Neutral";break;case t0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xh=new K;function Hy(){De.getLuminanceCoefficients(Xh);let n=Xh.x.toFixed(4),t=Xh.y.toFixed(4),e=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function Xy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ac(n){return n!==""}function G0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function V0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(n){return n.replace(Yy,Jy)}var Zy=new Map;function Jy(n,t){let e=we[t];if(e===void 0){let i=Zy.get(t);if(i!==void 0)e=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hd(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H0(n){return n.replace($y,Ky)}function Ky(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function W0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function jy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Qy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case wr:t="ENVMAP_TYPE_CUBE";break;case tc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wr:t="ENVMAP_MODE_REFRACTION";break}return t}function eM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uf:t="ENVMAP_BLENDING_MULTIPLY";break;case Jm:t="ENVMAP_BLENDING_MIX";break;case $m:t="ENVMAP_BLENDING_ADD";break}return t}function nM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function iM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=jy(e),l=Qy(e),u=tM(e),f=eM(e),g=nM(e),d=Wy(e),x=Xy(r),v=s.createProgram(),m,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ac).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ac).join(`
`),p.length>0&&(p+=`
`)):(m=[W0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),p=[W0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?we.tonemapping_pars_fragment:"",e.toneMapping!==ps?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Gy("linearToOutputTexel",e.outputColorSpace),Hy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ac).join(`
`)),o=hd(o),o=G0(o,e),o=V0(o,e),a=hd(a),a=G0(a,e),a=V0(a,e),o=H0(o),a=H0(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=C+m+o,S=C+p+a,G=O0(s,s.VERTEX_SHADER,M),R=O0(s,s.FRAGMENT_SHADER,S);s.attachShader(v,G),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(B){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(G).trim(),j=s.getShaderInfoLog(R).trim(),ot=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,G,R);else{let xt=k0(s,G,"vertex"),et=k0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+q+`
`+xt+`
`+et)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||j==="")&&(Q=!1);Q&&(B.diagnostics={runnable:ot,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(G),s.deleteShader(R),U=new Lo(s,v),E=qy(s,v)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Fy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=G,this.fragmentShader=R,this}var sM=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fd(t),e.set(t,i)),i}},fd=class{constructor(t){this.id=sM++,this.code=t,this.usedTimes=0}};function rM(n,t,e,i,s,r,o){let a=new Ra,c=new ud,l=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,b,B,q,X){let j=q.fog,ot=X.geometry,Q=E.isMeshStandardMaterial?q.environment:null,xt=(E.isMeshStandardMaterial?e:t).get(E.envMap||Q),et=xt&&xt.mapping===tc?xt.image.height:null,ht=x[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let St=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Rt=St!==void 0?St.length:0,Zt=0;ot.morphAttributes.position!==void 0&&(Zt=1),ot.morphAttributes.normal!==void 0&&(Zt=2),ot.morphAttributes.color!==void 0&&(Zt=3);let Yt,lt,Mt,Gt;if(ht){let oe=Ji[ht];Yt=oe.vertexShader,lt=oe.fragmentShader}else Yt=E.vertexShader,lt=E.fragmentShader,c.update(E),Mt=c.getVertexShaderID(E),Gt=c.getFragmentShaderID(E);let Pt=n.getRenderTarget(),Ut=n.state.buffers.depth.getReversed(),Qt=X.isInstancedMesh===!0,Wt=X.isBatchedMesh===!0,he=!!E.map,ve=!!E.matcap,xe=!!xt,Z=!!E.aoMap,re=!!E.lightMap,Pe=!!E.bumpMap,Ee=!!E.normalMap,$t=!!E.displacementMap,ge=!!E.emissiveMap,te=!!E.metalnessMap,_e=!!E.roughnessMap,Ie=E.anisotropy>0,V=E.clearcoat>0,A=E.dispersion>0,st=E.iridescence>0,yt=E.sheen>0,Et=E.transmission>0,pt=Ie&&!!E.anisotropyMap,Kt=V&&!!E.clearcoatMap,zt=V&&!!E.clearcoatNormalMap,Jt=V&&!!E.clearcoatRoughnessMap,jt=st&&!!E.iridescenceMap,Tt=st&&!!E.iridescenceThicknessMap,Xt=yt&&!!E.sheenColorMap,ce=yt&&!!E.sheenRoughnessMap,ee=!!E.specularMap,bt=!!E.specularColorMap,J=!!E.specularIntensityMap,$=Et&&!!E.transmissionMap,Nt=Et&&!!E.thicknessMap,mt=!!E.gradientMap,Ft=!!E.alphaMap,At=E.alphaTest>0,_t=!!E.alphaHash,Vt=!!E.extensions,fe=ps;E.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Re={shaderID:ht,shaderType:E.type,shaderName:E.name,vertexShader:Yt,fragmentShader:lt,defines:E.defines,customVertexShaderID:Mt,customFragmentShaderID:Gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&X._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&X.instanceColor!==null,instancingMorph:Qt&&X.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:mr,alphaToCoverage:!!E.alphaToCoverage,map:he,matcap:ve,envMap:xe,envMapMode:xe&&xt.mapping,envMapCubeUVHeight:et,aoMap:Z,lightMap:re,bumpMap:Pe,normalMap:Ee,displacementMap:g&&$t,emissiveMap:ge,normalMapObjectSpace:Ee&&E.normalMapType===o0,normalMapTangentSpace:Ee&&E.normalMapType===Wf,metalnessMap:te,roughnessMap:_e,anisotropy:Ie,anisotropyMap:pt,clearcoat:V,clearcoatMap:Kt,clearcoatNormalMap:zt,clearcoatRoughnessMap:Jt,dispersion:A,iridescence:st,iridescenceMap:jt,iridescenceThicknessMap:Tt,sheen:yt,sheenColorMap:Xt,sheenRoughnessMap:ce,specularMap:ee,specularColorMap:bt,specularIntensityMap:J,transmission:Et,transmissionMap:$,thicknessMap:Nt,gradientMap:mt,opaque:E.transparent===!1&&E.blending===dr&&E.alphaToCoverage===!1,alphaMap:Ft,alphaTest:At,alphaHash:_t,combine:E.combine,mapUv:he&&v(E.map.channel),aoMapUv:Z&&v(E.aoMap.channel),lightMapUv:re&&v(E.lightMap.channel),bumpMapUv:Pe&&v(E.bumpMap.channel),normalMapUv:Ee&&v(E.normalMap.channel),displacementMapUv:$t&&v(E.displacementMap.channel),emissiveMapUv:ge&&v(E.emissiveMap.channel),metalnessMapUv:te&&v(E.metalnessMap.channel),roughnessMapUv:_e&&v(E.roughnessMap.channel),anisotropyMapUv:pt&&v(E.anisotropyMap.channel),clearcoatMapUv:Kt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(E.sheenRoughnessMap.channel),specularMapUv:ee&&v(E.specularMap.channel),specularColorMapUv:bt&&v(E.specularColorMap.channel),specularIntensityMapUv:J&&v(E.specularIntensityMap.channel),transmissionMapUv:$&&v(E.transmissionMap.channel),thicknessMapUv:Nt&&v(E.thicknessMap.channel),alphaMapUv:Ft&&v(E.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Ee||Ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ot.attributes.uv&&(he||Ft),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ut,skinning:X.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:he&&E.map.isVideoTexture===!0&&De.getTransfer(E.map.colorSpace)===ke,decodeVideoTextureEmissive:ge&&E.emissiveMap.isVideoTexture===!0&&De.getTransfer(E.emissiveMap.colorSpace)===ke,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===hn,flipSided:E.side===qn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)b.push(B),b.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(C(b,E),M(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function C(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function M(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function S(E){let b=x[E.type],B;if(b){let q=Ji[b];B=v0.clone(q.uniforms)}else B=E.uniforms;return B}function G(E,b){let B;for(let q=0,X=u.length;q<X;q++){let j=u[q];if(j.cacheKey===b){B=j,++B.usedTimes;break}}return B===void 0&&(B=new iM(n,b,E,r),u.push(B)),B}function R(E){if(--E.usedTimes===0){let b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function L(E){c.remove(E)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:G,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:U}}function oM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function aM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function X0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function q0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,g,d,x,v,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:g,material:d,groupOrder:x,renderOrder:f.renderOrder,z:v,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=g,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,g,d,x,v,m){let p=o(f,g,d,x,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,g,d,x,v,m){let p=o(f,g,d,x,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,g){e.length>1&&e.sort(f||aM),i.length>1&&i.sort(g||X0),s.length>1&&s.sort(g||X0)}function u(){for(let f=t,g=n.length;f<g;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function cM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new q0,n.set(i,[o])):s>=r.length?(o=new q0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function lM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new ue};break;case"SpotLight":e={position:new K,direction:new K,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function hM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var uM=0;function fM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dM(n){let t=new lM,e=hM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let s=new K,r=new We,o=new We;function a(l){let u=0,f=0,g=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,x=0,v=0,m=0,p=0,C=0,M=0,S=0,G=0,R=0,L=0;l.sort(fM);for(let E=0,b=l.length;E<b;E++){let B=l[E],q=B.color,X=B.intensity,j=B.distance,ot=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=q.r*X,f+=q.g*X,g+=q.b*X;else if(B.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(B.sh.coefficients[Q],X);L++}else if(B.isDirectionalLight){let Q=t.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let xt=B.shadow,et=e.get(B);et.shadowIntensity=xt.intensity,et.shadowBias=xt.bias,et.shadowNormalBias=xt.normalBias,et.shadowRadius=xt.radius,et.shadowMapSize=xt.mapSize,i.directionalShadow[d]=et,i.directionalShadowMap[d]=ot,i.directionalShadowMatrix[d]=B.shadow.matrix,C++}i.directional[d]=Q,d++}else if(B.isSpotLight){let Q=t.get(B);Q.position.setFromMatrixPosition(B.matrixWorld),Q.color.copy(q).multiplyScalar(X),Q.distance=j,Q.coneCos=Math.cos(B.angle),Q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Q.decay=B.decay,i.spot[v]=Q;let xt=B.shadow;if(B.map&&(i.spotLightMap[G]=B.map,G++,xt.updateMatrices(B),B.castShadow&&R++),i.spotLightMatrix[v]=xt.matrix,B.castShadow){let et=e.get(B);et.shadowIntensity=xt.intensity,et.shadowBias=xt.bias,et.shadowNormalBias=xt.normalBias,et.shadowRadius=xt.radius,et.shadowMapSize=xt.mapSize,i.spotShadow[v]=et,i.spotShadowMap[v]=ot,S++}v++}else if(B.isRectAreaLight){let Q=t.get(B);Q.color.copy(q).multiplyScalar(X),Q.halfWidth.set(B.width*.5,0,0),Q.halfHeight.set(0,B.height*.5,0),i.rectArea[m]=Q,m++}else if(B.isPointLight){let Q=t.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),Q.distance=B.distance,Q.decay=B.decay,B.castShadow){let xt=B.shadow,et=e.get(B);et.shadowIntensity=xt.intensity,et.shadowBias=xt.bias,et.shadowNormalBias=xt.normalBias,et.shadowRadius=xt.radius,et.shadowMapSize=xt.mapSize,et.shadowCameraNear=xt.camera.near,et.shadowCameraFar=xt.camera.far,i.pointShadow[x]=et,i.pointShadowMap[x]=ot,i.pointShadowMatrix[x]=B.shadow.matrix,M++}i.point[x]=Q,x++}else if(B.isHemisphereLight){let Q=t.get(B);Q.skyColor.copy(B.color).multiplyScalar(X),Q.groundColor.copy(B.groundColor).multiplyScalar(X),i.hemi[p]=Q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==d||U.pointLength!==x||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==C||U.numPointShadows!==M||U.numSpotShadows!==S||U.numSpotMaps!==G||U.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+G-R,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,U.directionalLength=d,U.pointLength=x,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=C,U.numPointShadows=M,U.numSpotShadows=S,U.numSpotMaps=G,U.numLightProbes=L,i.version=uM++)}function c(l,u){let f=0,g=0,d=0,x=0,v=0,m=u.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){let M=l[p];if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Y0(n){let t=new dM(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Y0(n),t.set(s,[a])):r>=o.length?(a=new Y0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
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
}`;function xM(n,t,e){let i=new vo,s=new qt,r=new qt,o=new Be,a=new Bl({depthPacking:r0}),c=new kl,l={},u=e.maxTextureSize,f={[hs]:qn,[qn]:hs,[hn]:hn},g=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ze;x.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new be(x,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lf;let p=this.type;this.render=function(R,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ds),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let X=p!==Yi&&this.type===Yi,j=p===Yi&&this.type!==Yi;for(let ot=0,Q=R.length;ot<Q;ot++){let xt=R[ot],et=xt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let ht=et.getFrameExtents();if(s.multiply(ht),r.copy(et.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ht.x),s.x=r.x*ht.x,et.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ht.y),s.y=r.y*ht.y,et.mapSize.y=r.y)),et.map===null||X===!0||j===!0){let Rt=this.type!==Yi?{minFilter:ei,magFilter:ei}:{};et.map!==null&&et.map.dispose(),et.map=new Wi(s.x,s.y,Rt),et.map.texture.name=xt.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();let St=et.getViewportCount();for(let Rt=0;Rt<St;Rt++){let Zt=et.getViewport(Rt);o.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),q.viewport(o),et.updateMatrices(xt,Rt),i=et.getFrustum(),S(L,U,et.camera,xt,this.type)}et.isPointLightShadow!==!0&&this.type===Yi&&C(et,U),et.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,b,B)};function C(R,L){let U=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Wi(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,U,g,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,U,d,v,null)}function M(R,L,U,E){let b=null,B=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)b=B;else if(b=U.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let q=b.uuid,X=L.uuid,j=l[q];j===void 0&&(j={},l[q]=j);let ot=j[X];ot===void 0&&(ot=b.clone(),j[X]=ot,L.addEventListener("dispose",G)),b=ot}if(b.visible=L.visible,b.wireframe=L.wireframe,E===Yi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:f[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=n.properties.get(b);q.light=U}return b}function S(R,L,U,E,b){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Yi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let X=t.update(R),j=R.material;if(Array.isArray(j)){let ot=X.groups;for(let Q=0,xt=ot.length;Q<xt;Q++){let et=ot[Q],ht=j[et.materialIndex];if(ht&&ht.visible){let St=M(R,ht,E,b);R.onBeforeShadow(n,R,L,U,X,St,et),n.renderBufferDirect(U,null,X,St,R,et),R.onAfterShadow(n,R,L,U,X,St,et)}}}else if(j.visible){let ot=M(R,j,E,b);R.onBeforeShadow(n,R,L,U,X,ot,null),n.renderBufferDirect(U,null,X,ot,R,null),R.onAfterShadow(n,R,L,U,X,ot,null)}}let q=R.children;for(let X=0,j=q.length;X<j;X++)S(q[X],L,U,E,b)}function G(R){R.target.removeEventListener("dispose",G);for(let U in l){let E=l[U],b=R.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var _M={[th]:eh,[nh]:rh,[ih]:oh,[pr]:sh,[eh]:th,[rh]:nh,[oh]:ih,[sh]:pr};function vM(n,t){function e(){let $=!1,Nt=new Be,mt=null,Ft=new Be(0,0,0,0);return{setMask:function(At){mt!==At&&!$&&(n.colorMask(At,At,At,At),mt=At)},setLocked:function(At){$=At},setClear:function(At,_t,Vt,fe,Re){Re===!0&&(At*=fe,_t*=fe,Vt*=fe),Nt.set(At,_t,Vt,fe),Ft.equals(Nt)===!1&&(n.clearColor(At,_t,Vt,fe),Ft.copy(Nt))},reset:function(){$=!1,mt=null,Ft.set(-1,0,0,0)}}}function i(){let $=!1,Nt=!1,mt=null,Ft=null,At=null;return{setReversed:function(_t){if(Nt!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Nt=_t;let fe=At;At=null,this.setClear(fe)}},getReversed:function(){return Nt},setTest:function(_t){_t?Pt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(_t){mt!==_t&&!$&&(n.depthMask(_t),mt=_t)},setFunc:function(_t){if(Nt&&(_t=_M[_t]),Ft!==_t){switch(_t){case th:n.depthFunc(n.NEVER);break;case eh:n.depthFunc(n.ALWAYS);break;case nh:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case ih:n.depthFunc(n.EQUAL);break;case sh:n.depthFunc(n.GEQUAL);break;case rh:n.depthFunc(n.GREATER);break;case oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=_t}},setLocked:function(_t){$=_t},setClear:function(_t){At!==_t&&(Nt&&(_t=1-_t),n.clearDepth(_t),At=_t)},reset:function(){$=!1,mt=null,Ft=null,At=null,Nt=!1}}}function s(){let $=!1,Nt=null,mt=null,Ft=null,At=null,_t=null,Vt=null,fe=null,Re=null;return{setTest:function(oe){$||(oe?Pt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(oe){Nt!==oe&&!$&&(n.stencilMask(oe),Nt=oe)},setFunc:function(oe,In,gn){(mt!==oe||Ft!==In||At!==gn)&&(n.stencilFunc(oe,In,gn),mt=oe,Ft=In,At=gn)},setOp:function(oe,In,gn){(_t!==oe||Vt!==In||fe!==gn)&&(n.stencilOp(oe,In,gn),_t=oe,Vt=In,fe=gn)},setLocked:function(oe){$=oe},setClear:function(oe){Re!==oe&&(n.clearStencil(oe),Re=oe)},reset:function(){$=!1,Nt=null,mt=null,Ft=null,At=null,_t=null,Vt=null,fe=null,Re=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},g=new WeakMap,d=[],x=null,v=!1,m=null,p=null,C=null,M=null,S=null,G=null,R=null,L=new ue(0,0,0),U=0,E=!1,b=null,B=null,q=null,X=null,j=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,xt=0,et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(et)[1]),Q=xt>=1):et.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Q=xt>=2);let ht=null,St={},Rt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),Yt=new Be().fromArray(Rt),lt=new Be().fromArray(Zt);function Mt($,Nt,mt,Ft){let At=new Uint8Array(4),_t=n.createTexture();n.bindTexture($,_t),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<mt;Vt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Nt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return _t}let Gt={};Gt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pt(n.DEPTH_TEST),o.setFunc(pr),Pe(!1),Ee(Pf),Pt(n.CULL_FACE),Z(ds);function Pt($){u[$]!==!0&&(n.enable($),u[$]=!0)}function Ut($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Qt($,Nt){return f[$]!==Nt?(n.bindFramebuffer($,Nt),f[$]=Nt,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Nt),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Wt($,Nt){let mt=d,Ft=!1;if($){mt=g.get(Nt),mt===void 0&&(mt=[],g.set(Nt,mt));let At=$.textures;if(mt.length!==At.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Vt=At.length;_t<Vt;_t++)mt[_t]=n.COLOR_ATTACHMENT0+_t;mt.length=At.length,Ft=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(mt)}function he($){return x!==$?(n.useProgram($),x=$,!0):!1}let ve={[Bs]:n.FUNC_ADD,[Lm]:n.FUNC_SUBTRACT,[zm]:n.FUNC_REVERSE_SUBTRACT};ve[Dm]=n.MIN,ve[Um]=n.MAX;let xe={[Nm]:n.ZERO,[Fm]:n.ONE,[Om]:n.SRC_COLOR,[Ml]:n.SRC_ALPHA,[Wm]:n.SRC_ALPHA_SATURATE,[Vm]:n.DST_COLOR,[km]:n.DST_ALPHA,[Bm]:n.ONE_MINUS_SRC_COLOR,[Sl]:n.ONE_MINUS_SRC_ALPHA,[Hm]:n.ONE_MINUS_DST_COLOR,[Gm]:n.ONE_MINUS_DST_ALPHA,[Xm]:n.CONSTANT_COLOR,[qm]:n.ONE_MINUS_CONSTANT_COLOR,[Ym]:n.CONSTANT_ALPHA,[Zm]:n.ONE_MINUS_CONSTANT_ALPHA};function Z($,Nt,mt,Ft,At,_t,Vt,fe,Re,oe){if($===ds){v===!0&&(Ut(n.BLEND),v=!1);return}if(v===!1&&(Pt(n.BLEND),v=!0),$!==Pm){if($!==m||oe!==E){if((p!==Bs||S!==Bs)&&(n.blendEquation(n.FUNC_ADD),p=Bs,S=Bs),oe)switch($){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFunc(n.ONE,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Df:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Df:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}C=null,M=null,G=null,R=null,L.set(0,0,0),U=0,m=$,E=oe}return}At=At||Nt,_t=_t||mt,Vt=Vt||Ft,(Nt!==p||At!==S)&&(n.blendEquationSeparate(ve[Nt],ve[At]),p=Nt,S=At),(mt!==C||Ft!==M||_t!==G||Vt!==R)&&(n.blendFuncSeparate(xe[mt],xe[Ft],xe[_t],xe[Vt]),C=mt,M=Ft,G=_t,R=Vt),(fe.equals(L)===!1||Re!==U)&&(n.blendColor(fe.r,fe.g,fe.b,Re),L.copy(fe),U=Re),m=$,E=!1}function re($,Nt){$.side===hn?Ut(n.CULL_FACE):Pt(n.CULL_FACE);let mt=$.side===qn;Nt&&(mt=!mt),Pe(mt),$.blending===dr&&$.transparent===!1?Z(ds):Z($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ft=$.stencilWrite;a.setTest(Ft),Ft&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ge($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function Ee($){$!==Rm?(Pt(n.CULL_FACE),$!==B&&($===Pf?n.cullFace(n.BACK):$===Im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),B=$}function $t($){$!==q&&(Q&&n.lineWidth($),q=$)}function ge($,Nt,mt){$?(Pt(n.POLYGON_OFFSET_FILL),(X!==Nt||j!==mt)&&(n.polygonOffset(Nt,mt),X=Nt,j=mt)):Ut(n.POLYGON_OFFSET_FILL)}function te($){$?Pt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function _e($){$===void 0&&($=n.TEXTURE0+ot-1),ht!==$&&(n.activeTexture($),ht=$)}function Ie($,Nt,mt){mt===void 0&&(ht===null?mt=n.TEXTURE0+ot-1:mt=ht);let Ft=St[mt];Ft===void 0&&(Ft={type:void 0,texture:void 0},St[mt]=Ft),(Ft.type!==$||Ft.texture!==Nt)&&(ht!==mt&&(n.activeTexture(mt),ht=mt),n.bindTexture($,Nt||Gt[$]),Ft.type=$,Ft.texture=Nt)}function V(){let $=St[ht];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function st(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Et(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Jt(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function jt(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Tt(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Xt($){Yt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Yt.copy($))}function ce($){lt.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),lt.copy($))}function ee($,Nt){let mt=l.get(Nt);mt===void 0&&(mt=new WeakMap,l.set(Nt,mt));let Ft=mt.get($);Ft===void 0&&(Ft=n.getUniformBlockIndex(Nt,$.name),mt.set($,Ft))}function bt($,Nt){let Ft=l.get(Nt).get($);c.get(Nt)!==Ft&&(n.uniformBlockBinding(Nt,Ft,$.__bindingPointIndex),c.set(Nt,Ft))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ht=null,St={},f={},g=new WeakMap,d=[],x=null,v=!1,m=null,p=null,C=null,M=null,S=null,G=null,R=null,L=new ue(0,0,0),U=0,E=!1,b=null,B=null,q=null,X=null,j=null,Yt.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pt,disable:Ut,bindFramebuffer:Qt,drawBuffers:Wt,useProgram:he,setBlending:Z,setMaterial:re,setFlipSided:Pe,setCullFace:Ee,setLineWidth:$t,setPolygonOffset:ge,setScissorTest:te,activeTexture:_e,bindTexture:Ie,unbindTexture:V,compressedTexImage2D:A,compressedTexImage3D:st,texImage2D:jt,texImage3D:Tt,updateUBOMapping:ee,uniformBlockBinding:bt,texStorage2D:zt,texStorage3D:Jt,texSubImage2D:yt,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:Kt,scissor:Xt,viewport:ce,reset:J}}function yM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap,f,g=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(V,A){return d?new OffscreenCanvas(V,A):mo("canvas")}function v(V,A,st){let yt=1,Et=Ie(V);if((Et.width>st||Et.height>st)&&(yt=st/Math.max(Et.width,Et.height)),yt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let pt=Math.floor(yt*Et.width),Kt=Math.floor(yt*Et.height);f===void 0&&(f=x(pt,Kt));let zt=A?x(pt,Kt):f;return zt.width=pt,zt.height=Kt,zt.getContext("2d").drawImage(V,0,0,pt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+pt+"x"+Kt+")."),zt}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),V;return V}function m(V){return V.generateMipmaps}function p(V){n.generateMipmap(V)}function C(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(V,A,st,yt,Et=!1){if(V!==null){if(n[V]!==void 0)return n[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let pt=A;if(A===n.RED&&(st===n.FLOAT&&(pt=n.R32F),st===n.HALF_FLOAT&&(pt=n.R16F),st===n.UNSIGNED_BYTE&&(pt=n.R8)),A===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.R8UI),st===n.UNSIGNED_SHORT&&(pt=n.R16UI),st===n.UNSIGNED_INT&&(pt=n.R32UI),st===n.BYTE&&(pt=n.R8I),st===n.SHORT&&(pt=n.R16I),st===n.INT&&(pt=n.R32I)),A===n.RG&&(st===n.FLOAT&&(pt=n.RG32F),st===n.HALF_FLOAT&&(pt=n.RG16F),st===n.UNSIGNED_BYTE&&(pt=n.RG8)),A===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RG8UI),st===n.UNSIGNED_SHORT&&(pt=n.RG16UI),st===n.UNSIGNED_INT&&(pt=n.RG32UI),st===n.BYTE&&(pt=n.RG8I),st===n.SHORT&&(pt=n.RG16I),st===n.INT&&(pt=n.RG32I)),A===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),st===n.UNSIGNED_INT&&(pt=n.RGB32UI),st===n.BYTE&&(pt=n.RGB8I),st===n.SHORT&&(pt=n.RGB16I),st===n.INT&&(pt=n.RGB32I)),A===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),st===n.UNSIGNED_INT&&(pt=n.RGBA32UI),st===n.BYTE&&(pt=n.RGBA8I),st===n.SHORT&&(pt=n.RGBA16I),st===n.INT&&(pt=n.RGBA32I)),A===n.RGB&&st===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),A===n.RGBA){let Kt=Et?Ta:De.getTransfer(yt);st===n.FLOAT&&(pt=n.RGBA32F),st===n.HALF_FLOAT&&(pt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(pt=Kt===ke?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function S(V,A){let st;return V?A===null||A===Ys||A===Co?st=n.DEPTH24_STENCIL8:A===Fi?st=n.DEPTH32F_STENCIL8:A===To&&(st=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ys||A===Co?st=n.DEPTH_COMPONENT24:A===Fi?st=n.DEPTH_COMPONENT32F:A===To&&(st=n.DEPTH_COMPONENT16),st}function G(V,A){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==ei&&V.minFilter!==zi?Math.log2(Math.max(A.width,A.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?A.mipmaps.length:1}function R(V){let A=V.target;A.removeEventListener("dispose",R),U(A),A.isVideoTexture&&u.delete(A)}function L(V){let A=V.target;A.removeEventListener("dispose",L),b(A)}function U(V){let A=i.get(V);if(A.__webglInit===void 0)return;let st=V.source,yt=g.get(st);if(yt){let Et=yt[A.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&E(V),Object.keys(yt).length===0&&g.delete(st)}i.remove(V)}function E(V){let A=i.get(V);n.deleteTexture(A.__webglTexture);let st=V.source,yt=g.get(st);delete yt[A.__cacheKey],o.memory.textures--}function b(V){let A=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(A.__webglFramebuffer[yt]))for(let Et=0;Et<A.__webglFramebuffer[yt].length;Et++)n.deleteFramebuffer(A.__webglFramebuffer[yt][Et]);else n.deleteFramebuffer(A.__webglFramebuffer[yt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[yt])}else{if(Array.isArray(A.__webglFramebuffer))for(let yt=0;yt<A.__webglFramebuffer.length;yt++)n.deleteFramebuffer(A.__webglFramebuffer[yt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let yt=0;yt<A.__webglColorRenderbuffer.length;yt++)A.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[yt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let st=V.textures;for(let yt=0,Et=st.length;yt<Et;yt++){let pt=i.get(st[yt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(st[yt])}i.remove(V)}let B=0;function q(){B=0}function X(){let V=B;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),B+=1,V}function j(V){let A=[];return A.push(V.wrapS),A.push(V.wrapT),A.push(V.wrapR||0),A.push(V.magFilter),A.push(V.minFilter),A.push(V.anisotropy),A.push(V.internalFormat),A.push(V.format),A.push(V.type),A.push(V.generateMipmaps),A.push(V.premultiplyAlpha),A.push(V.flipY),A.push(V.unpackAlignment),A.push(V.colorSpace),A.join()}function ot(V,A){let st=i.get(V);if(V.isVideoTexture&&te(V),V.isRenderTargetTexture===!1&&V.version>0&&st.__version!==V.version){let yt=V.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(st,V,A);return}}e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+A)}function Q(V,A){let st=i.get(V);if(V.version>0&&st.__version!==V.version){Gt(st,V,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+A)}function xt(V,A){let st=i.get(V);if(V.version>0&&st.__version!==V.version){Gt(st,V,A);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+A)}function et(V,A){let st=i.get(V);if(V.version>0&&st.__version!==V.version){Pt(st,V,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+A)}let ht={[Mi]:n.REPEAT,[Os]:n.CLAMP_TO_EDGE,[bl]:n.MIRRORED_REPEAT},St={[ei]:n.NEAREST,[i0]:n.NEAREST_MIPMAP_NEAREST,[ec]:n.NEAREST_MIPMAP_LINEAR,[zi]:n.LINEAR,[lh]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},Rt={[a0]:n.NEVER,[d0]:n.ALWAYS,[c0]:n.LESS,[Xf]:n.LEQUAL,[l0]:n.EQUAL,[f0]:n.GEQUAL,[h0]:n.GREATER,[u0]:n.NOTEQUAL};function Zt(V,A){if(A.type===Fi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===zi||A.magFilter===lh||A.magFilter===ec||A.magFilter===Zi||A.minFilter===zi||A.minFilter===lh||A.minFilter===ec||A.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,ht[A.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,ht[A.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,ht[A.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,St[A.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,Rt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==ec&&A.minFilter!==Zi||A.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Yt(V,A){let st=!1;V.__webglInit===void 0&&(V.__webglInit=!0,A.addEventListener("dispose",R));let yt=A.source,Et=g.get(yt);Et===void 0&&(Et={},g.set(yt,Et));let pt=j(A);if(pt!==V.__cacheKey){Et[pt]===void 0&&(Et[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),Et[pt].usedTimes++;let Kt=Et[V.__cacheKey];Kt!==void 0&&(Et[V.__cacheKey].usedTimes--,Kt.usedTimes===0&&E(A)),V.__cacheKey=pt,V.__webglTexture=Et[pt].texture}return st}function lt(V,A,st){return Math.floor(Math.floor(V/st)/A)}function Mt(V,A,st,yt){let pt=V.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,st,yt,A.data);else{pt.sort((Tt,Xt)=>Tt.start-Xt.start);let Kt=0;for(let Tt=1;Tt<pt.length;Tt++){let Xt=pt[Kt],ce=pt[Tt],ee=Xt.start+Xt.count,bt=lt(ce.start,A.width,4),J=lt(Xt.start,A.width,4);ce.start<=ee+1&&bt===J&&lt(ce.start+ce.count-1,A.width,4)===bt?Xt.count=Math.max(Xt.count,ce.start+ce.count-Xt.start):(++Kt,pt[Kt]=ce)}pt.length=Kt+1;let zt=n.getParameter(n.UNPACK_ROW_LENGTH),Jt=n.getParameter(n.UNPACK_SKIP_PIXELS),jt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Tt=0,Xt=pt.length;Tt<Xt;Tt++){let ce=pt[Tt],ee=Math.floor(ce.start/4),bt=Math.ceil(ce.count/4),J=ee%A.width,$=Math.floor(ee/A.width),Nt=bt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,J,$,Nt,mt,st,yt,A.data)}V.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,zt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,jt)}}function Gt(V,A,st){let yt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(yt=n.TEXTURE_3D);let Et=Yt(V,A),pt=A.source;e.bindTexture(yt,V.__webglTexture,n.TEXTURE0+st);let Kt=i.get(pt);if(pt.version!==Kt.__version||Et===!0){e.activeTexture(n.TEXTURE0+st);let zt=De.getPrimaries(De.workingColorSpace),Jt=A.colorSpace===ms?null:De.getPrimaries(A.colorSpace),jt=A.colorSpace===ms||zt===Jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Tt=v(A.image,!1,s.maxTextureSize);Tt=_e(A,Tt);let Xt=r.convert(A.format,A.colorSpace),ce=r.convert(A.type),ee=M(A.internalFormat,Xt,ce,A.colorSpace,A.isVideoTexture);Zt(yt,A);let bt,J=A.mipmaps,$=A.isVideoTexture!==!0,Nt=Kt.__version===void 0||Et===!0,mt=pt.dataReady,Ft=G(A,Tt);if(A.isDepthTexture)ee=S(A.format===Ro,A.type),Nt&&($?e.texStorage2D(n.TEXTURE_2D,1,ee,Tt.width,Tt.height):e.texImage2D(n.TEXTURE_2D,0,ee,Tt.width,Tt.height,0,Xt,ce,null));else if(A.isDataTexture)if(J.length>0){$&&Nt&&e.texStorage2D(n.TEXTURE_2D,Ft,ee,J[0].width,J[0].height);for(let At=0,_t=J.length;At<_t;At++)bt=J[At],$?mt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,bt.width,bt.height,Xt,ce,bt.data):e.texImage2D(n.TEXTURE_2D,At,ee,bt.width,bt.height,0,Xt,ce,bt.data);A.generateMipmaps=!1}else $?(Nt&&e.texStorage2D(n.TEXTURE_2D,Ft,ee,Tt.width,Tt.height),mt&&Mt(A,Tt,Xt,ce)):e.texImage2D(n.TEXTURE_2D,0,ee,Tt.width,Tt.height,0,Xt,ce,Tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,ee,J[0].width,J[0].height,Tt.depth);for(let At=0,_t=J.length;At<_t;At++)if(bt=J[At],A.format!==Si)if(Xt!==null)if($){if(mt)if(A.layerUpdates.size>0){let Vt=td(bt.width,bt.height,A.format,A.type);for(let fe of A.layerUpdates){let Re=bt.data.subarray(fe*Vt/bt.data.BYTES_PER_ELEMENT,(fe+1)*Vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,fe,bt.width,bt.height,1,Xt,Re)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,bt.width,bt.height,Tt.depth,Xt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,ee,bt.width,bt.height,Tt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,bt.width,bt.height,Tt.depth,Xt,ce,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,ee,bt.width,bt.height,Tt.depth,0,Xt,ce,bt.data)}else{$&&Nt&&e.texStorage2D(n.TEXTURE_2D,Ft,ee,J[0].width,J[0].height);for(let At=0,_t=J.length;At<_t;At++)bt=J[At],A.format!==Si?Xt!==null?$?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,bt.width,bt.height,Xt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,At,ee,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?mt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,bt.width,bt.height,Xt,ce,bt.data):e.texImage2D(n.TEXTURE_2D,At,ee,bt.width,bt.height,0,Xt,ce,bt.data)}else if(A.isDataArrayTexture)if($){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,ee,Tt.width,Tt.height,Tt.depth),mt)if(A.layerUpdates.size>0){let At=td(Tt.width,Tt.height,A.format,A.type);for(let _t of A.layerUpdates){let Vt=Tt.data.subarray(_t*At/Tt.data.BYTES_PER_ELEMENT,(_t+1)*At/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,Tt.width,Tt.height,1,Xt,ce,Vt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Xt,ce,Tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,Tt.width,Tt.height,Tt.depth,0,Xt,ce,Tt.data);else if(A.isData3DTexture)$?(Nt&&e.texStorage3D(n.TEXTURE_3D,Ft,ee,Tt.width,Tt.height,Tt.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Xt,ce,Tt.data)):e.texImage3D(n.TEXTURE_3D,0,ee,Tt.width,Tt.height,Tt.depth,0,Xt,ce,Tt.data);else if(A.isFramebufferTexture){if(Nt)if($)e.texStorage2D(n.TEXTURE_2D,Ft,ee,Tt.width,Tt.height);else{let At=Tt.width,_t=Tt.height;for(let Vt=0;Vt<Ft;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,ee,At,_t,0,Xt,ce,null),At>>=1,_t>>=1}}else if(J.length>0){if($&&Nt){let At=Ie(J[0]);e.texStorage2D(n.TEXTURE_2D,Ft,ee,At.width,At.height)}for(let At=0,_t=J.length;At<_t;At++)bt=J[At],$?mt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Xt,ce,bt):e.texImage2D(n.TEXTURE_2D,At,ee,Xt,ce,bt);A.generateMipmaps=!1}else if($){if(Nt){let At=Ie(Tt);e.texStorage2D(n.TEXTURE_2D,Ft,ee,At.width,At.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,ce,Tt)}else e.texImage2D(n.TEXTURE_2D,0,ee,Xt,ce,Tt);m(A)&&p(yt),Kt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function Pt(V,A,st){if(A.image.length!==6)return;let yt=Yt(V,A),Et=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+st);let pt=i.get(Et);if(Et.version!==pt.__version||yt===!0){e.activeTexture(n.TEXTURE0+st);let Kt=De.getPrimaries(De.workingColorSpace),zt=A.colorSpace===ms?null:De.getPrimaries(A.colorSpace),Jt=A.colorSpace===ms||Kt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let jt=A.isCompressedTexture||A.image[0].isCompressedTexture,Tt=A.image[0]&&A.image[0].isDataTexture,Xt=[];for(let _t=0;_t<6;_t++)!jt&&!Tt?Xt[_t]=v(A.image[_t],!0,s.maxCubemapSize):Xt[_t]=Tt?A.image[_t].image:A.image[_t],Xt[_t]=_e(A,Xt[_t]);let ce=Xt[0],ee=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),J=M(A.internalFormat,ee,bt,A.colorSpace),$=A.isVideoTexture!==!0,Nt=pt.__version===void 0||yt===!0,mt=Et.dataReady,Ft=G(A,ce);Zt(n.TEXTURE_CUBE_MAP,A);let At;if(jt){$&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,J,ce.width,ce.height);for(let _t=0;_t<6;_t++){At=Xt[_t].mipmaps;for(let Vt=0;Vt<At.length;Vt++){let fe=At[Vt];A.format!==Si?ee!==null?$?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,fe.width,fe.height,ee,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,J,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,fe.width,fe.height,ee,bt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,J,fe.width,fe.height,0,ee,bt,fe.data)}}}else{if(At=A.mipmaps,$&&Nt){At.length>0&&Ft++;let _t=Ie(Xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,J,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Tt){$?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Xt[_t].width,Xt[_t].height,ee,bt,Xt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,J,Xt[_t].width,Xt[_t].height,0,ee,bt,Xt[_t].data);for(let Vt=0;Vt<At.length;Vt++){let Re=At[Vt].image[_t].image;$?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,Re.width,Re.height,ee,bt,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,J,Re.width,Re.height,0,ee,bt,Re.data)}}else{$?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ee,bt,Xt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,J,ee,bt,Xt[_t]);for(let Vt=0;Vt<At.length;Vt++){let fe=At[Vt];$?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,ee,bt,fe.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,J,ee,bt,fe.image[_t])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),pt.__version=Et.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function Ut(V,A,st,yt,Et,pt){let Kt=r.convert(st.format,st.colorSpace),zt=r.convert(st.type),Jt=M(st.internalFormat,Kt,zt,st.colorSpace),jt=i.get(A),Tt=i.get(st);if(Tt.__renderTarget=A,!jt.__hasExternalTextures){let Xt=Math.max(1,A.width>>pt),ce=Math.max(1,A.height>>pt);Et===n.TEXTURE_3D||Et===n.TEXTURE_2D_ARRAY?e.texImage3D(Et,pt,Jt,Xt,ce,A.depth,0,Kt,zt,null):e.texImage2D(Et,pt,Jt,Xt,ce,0,Kt,zt,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),ge(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,Et,Tt.__webglTexture,0,$t(A)):(Et===n.TEXTURE_2D||Et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,Et,Tt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(V,A,st){if(n.bindRenderbuffer(n.RENDERBUFFER,V),A.depthBuffer){let yt=A.depthTexture,Et=yt&&yt.isDepthTexture?yt.type:null,pt=S(A.stencilBuffer,Et),Kt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=$t(A);ge(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,pt,A.width,A.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,pt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Kt,n.RENDERBUFFER,V)}else{let yt=A.textures;for(let Et=0;Et<yt.length;Et++){let pt=yt[Et],Kt=r.convert(pt.format,pt.colorSpace),zt=r.convert(pt.type),Jt=M(pt.internalFormat,Kt,zt,pt.colorSpace),jt=$t(A);st&&ge(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Jt,A.width,A.height):ge(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,Jt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Jt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(V,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let yt=i.get(A.depthTexture);yt.__renderTarget=A,(!yt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ot(A.depthTexture,0);let Et=yt.__webglTexture,pt=$t(A);if(A.depthTexture.format===fo)ge(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Et,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Et,0);else if(A.depthTexture.format===Ro)ge(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Et,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function he(V){let A=i.get(V),st=V.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==V.depthTexture){let yt=V.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),yt){let Et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,yt.removeEventListener("dispose",Et)};yt.addEventListener("dispose",Et),A.__depthDisposeCallback=Et}A.__boundDepthTexture=yt}if(V.depthTexture&&!A.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");let yt=V.texture.mipmaps;yt&&yt.length>0?Wt(A.__webglFramebuffer[0],V):Wt(A.__webglFramebuffer,V)}else if(st){A.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[yt]),A.__webglDepthbuffer[yt]===void 0)A.__webglDepthbuffer[yt]=n.createRenderbuffer(),Qt(A.__webglDepthbuffer[yt],V,!1);else{let Et=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,pt)}}else{let yt=V.texture.mipmaps;if(yt&&yt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Qt(A.__webglDepthbuffer,V,!1);else{let Et=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(V,A,st){let yt=i.get(V);A!==void 0&&Ut(yt.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&he(V)}function xe(V){let A=V.texture,st=i.get(V),yt=i.get(A);V.addEventListener("dispose",L);let Et=V.textures,pt=V.isWebGLCubeRenderTarget===!0,Kt=Et.length>1;if(Kt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=A.version,o.memory.textures++),pt){st.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer[zt]=[];for(let Jt=0;Jt<A.mipmaps.length;Jt++)st.__webglFramebuffer[zt][Jt]=n.createFramebuffer()}else st.__webglFramebuffer[zt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer=[];for(let zt=0;zt<A.mipmaps.length;zt++)st.__webglFramebuffer[zt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Kt)for(let zt=0,Jt=Et.length;zt<Jt;zt++){let jt=i.get(Et[zt]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(V.samples>0&&ge(V)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let zt=0;zt<Et.length;zt++){let Jt=Et[zt];st.__webglColorRenderbuffer[zt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[zt]);let jt=r.convert(Jt.format,Jt.colorSpace),Tt=r.convert(Jt.type),Xt=M(Jt.internalFormat,jt,Tt,Jt.colorSpace,V.isXRRenderTarget===!0),ce=$t(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Xt,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,st.__webglColorRenderbuffer[zt])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(st.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,A);for(let zt=0;zt<6;zt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Jt=0;Jt<A.mipmaps.length;Jt++)Ut(st.__webglFramebuffer[zt][Jt],V,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Jt);else Ut(st.__webglFramebuffer[zt],V,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);m(A)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let zt=0,Jt=Et.length;zt<Jt;zt++){let jt=Et[zt],Tt=i.get(jt);e.bindTexture(n.TEXTURE_2D,Tt.__webglTexture),Zt(n.TEXTURE_2D,jt),Ut(st.__webglFramebuffer,V,jt,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,0),m(jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let zt=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(zt=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(zt,yt.__webglTexture),Zt(zt,A),A.mipmaps&&A.mipmaps.length>0)for(let Jt=0;Jt<A.mipmaps.length;Jt++)Ut(st.__webglFramebuffer[Jt],V,A,n.COLOR_ATTACHMENT0,zt,Jt);else Ut(st.__webglFramebuffer,V,A,n.COLOR_ATTACHMENT0,zt,0);m(A)&&p(zt),e.unbindTexture()}V.depthBuffer&&he(V)}function Z(V){let A=V.textures;for(let st=0,yt=A.length;st<yt;st++){let Et=A[st];if(m(Et)){let pt=C(V),Kt=i.get(Et).__webglTexture;e.bindTexture(pt,Kt),p(pt),e.unbindTexture()}}}let re=[],Pe=[];function Ee(V){if(V.samples>0){if(ge(V)===!1){let A=V.textures,st=V.width,yt=V.height,Et=n.COLOR_BUFFER_BIT,pt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Kt=i.get(V),zt=A.length>1;if(zt)for(let jt=0;jt<A.length;jt++)e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);let Jt=V.texture.mipmaps;Jt&&Jt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let jt=0;jt<A.length;jt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Et|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Et|=n.STENCIL_BUFFER_BIT)),zt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Kt.__webglColorRenderbuffer[jt]);let Tt=i.get(A[jt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,st,yt,0,0,st,yt,Et,n.NEAREST),c===!0&&(re.length=0,Pe.length=0,re.push(n.COLOR_ATTACHMENT0+jt),V.depthBuffer&&V.resolveDepthBuffer===!1&&(re.push(pt),Pe.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),zt)for(let jt=0;jt<A.length;jt++){e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.RENDERBUFFER,Kt.__webglColorRenderbuffer[jt]);let Tt=i.get(A[jt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let A=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function $t(V){return Math.min(s.maxSamples,V.samples)}function ge(V){let A=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function te(V){let A=o.render.frame;u.get(V)!==A&&(u.set(V,A),V.update())}function _e(V,A){let st=V.colorSpace,yt=V.format,Et=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||st!==mr&&st!==ms&&(De.getTransfer(st)===ke?(yt!==Si||Et!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),A}function Ie(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.setTexture2D=ot,this.setTexture2DArray=Q,this.setTexture3D=xt,this.setTextureCube=et,this.rebindTextures=ve,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=ge}function MM(n,t){function e(i,s=ms){let r,o=De.getTransfer(s);if(i===Ni)return n.UNSIGNED_BYTE;if(i===uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ff)return n.BYTE;if(i===Of)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===Ys)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Ao)return n.HALF_FLOAT;if(i===kf)return n.ALPHA;if(i===Gf)return n.RGB;if(i===Si)return n.RGBA;if(i===fo)return n.DEPTH_COMPONENT;if(i===Ro)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===ph)return n.RED_INTEGER;if(i===Vf)return n.RG;if(i===mh)return n.RG_INTEGER;if(i===gh)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xh||i===_h||i===vh||i===yh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mh||i===Sh||i===bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mh||i===Sh)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wh||i===Eh||i===Th||i===Ah||i===Ch||i===Rh||i===Ih||i===Ph||i===Lh||i===zh||i===Dh||i===Uh||i===Nh||i===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===Oh||i===Bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hf||i===kh||i===Gh||i===Vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ui({vertexShader:SM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,g=null,d=null,x=null,v=new dd,m=e.getContextAttributes(),p=null,C=null,M=[],S=[],G=new qt,R=null,L=new Cn;L.viewport=new Be;let U=new Cn;U.viewport=new Be;let E=[L,U],b=new Kl,B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let Mt=M[lt];return Mt===void 0&&(Mt=new xo,M[lt]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(lt){let Mt=M[lt];return Mt===void 0&&(Mt=new xo,M[lt]=Mt),Mt.getGripSpace()},this.getHand=function(lt){let Mt=M[lt];return Mt===void 0&&(Mt=new xo,M[lt]=Mt),Mt.getHandSpace()};function X(lt){let Mt=S.indexOf(lt.inputSource);if(Mt===-1)return;let Gt=M[Mt];Gt!==void 0&&(Gt.update(lt.inputSource,lt.frame,l||o),Gt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function j(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ot);for(let lt=0;lt<M.length;lt++){let Mt=S[lt];Mt!==null&&(S[lt]=null,M[lt].disconnect(Mt))}B=null,q=null,v.reset(),t.setRenderTarget(p),d=null,g=null,f=null,s=null,C=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,Pt=null,Ut=null;m.depth&&(Ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=m.stencil?Ro:fo,Pt=m.stencil?Co:Ys);let Qt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(Qt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),C=new Wi(g.textureWidth,g.textureHeight,{format:Si,type:Ni,depthTexture:new Fa(g.textureWidth,g.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new Wi(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ot(lt){for(let Mt=0;Mt<lt.removed.length;Mt++){let Gt=lt.removed[Mt],Pt=S.indexOf(Gt);Pt>=0&&(S[Pt]=null,M[Pt].disconnect(Gt))}for(let Mt=0;Mt<lt.added.length;Mt++){let Gt=lt.added[Mt],Pt=S.indexOf(Gt);if(Pt===-1){for(let Qt=0;Qt<M.length;Qt++)if(Qt>=S.length){S.push(Gt),Pt=Qt;break}else if(S[Qt]===null){S[Qt]=Gt,Pt=Qt;break}if(Pt===-1)break}let Ut=M[Pt];Ut&&Ut.connect(Gt)}}let Q=new K,xt=new K;function et(lt,Mt,Gt){Q.setFromMatrixPosition(Mt.matrixWorld),xt.setFromMatrixPosition(Gt.matrixWorld);let Pt=Q.distanceTo(xt),Ut=Mt.projectionMatrix.elements,Qt=Gt.projectionMatrix.elements,Wt=Ut[14]/(Ut[10]-1),he=Ut[14]/(Ut[10]+1),ve=(Ut[9]+1)/Ut[5],xe=(Ut[9]-1)/Ut[5],Z=(Ut[8]-1)/Ut[0],re=(Qt[8]+1)/Qt[0],Pe=Wt*Z,Ee=Wt*re,$t=Pt/(-Z+re),ge=$t*-Z;if(Mt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(ge),lt.translateZ($t),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Ut[10]===-1)lt.projectionMatrix.copy(Mt.projectionMatrix),lt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{let te=Wt+$t,_e=he+$t,Ie=Pe-ge,V=Ee+(Pt-ge),A=ve*he/_e*te,st=xe*he/_e*te;lt.projectionMatrix.makePerspective(Ie,V,A,st,te,_e),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function ht(lt,Mt){Mt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(Mt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let Mt=lt.near,Gt=lt.far;v.texture!==null&&(v.depthNear>0&&(Mt=v.depthNear),v.depthFar>0&&(Gt=v.depthFar)),b.near=U.near=L.near=Mt,b.far=U.far=L.far=Gt,(B!==b.near||q!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),B=b.near,q=b.far),L.layers.mask=lt.layers.mask|2,U.layers.mask=lt.layers.mask|4,b.layers.mask=L.layers.mask|U.layers.mask;let Pt=lt.parent,Ut=b.cameras;ht(b,Pt);for(let Qt=0;Qt<Ut.length;Qt++)ht(Ut[Qt],Pt);Ut.length===2?et(b,L,U):b.projectionMatrix.copy(L.projectionMatrix),St(lt,b,Pt)};function St(lt,Mt,Gt){Gt===null?lt.matrix.copy(Mt.matrixWorld):(lt.matrix.copy(Gt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(Mt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(Mt.projectionMatrix),lt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=po*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(g===null&&d===null))return c},this.setFoveation=function(lt){c=lt,g!==null&&(g.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Rt=null;function Zt(lt,Mt){if(u=Mt.getViewerPose(l||o),x=Mt,u!==null){let Gt=u.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Pt=!1;Gt.length!==b.cameras.length&&(b.cameras.length=0,Pt=!0);for(let Wt=0;Wt<Gt.length;Wt++){let he=Gt[Wt],ve=null;if(d!==null)ve=d.getViewport(he);else{let Z=f.getViewSubImage(g,he);ve=Z.viewport,Wt===0&&(t.setRenderTargetTextures(C,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(C))}let xe=E[Wt];xe===void 0&&(xe=new Cn,xe.layers.enable(Wt),xe.viewport=new Be,E[Wt]=xe),xe.matrix.fromArray(he.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(he.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ve.x,ve.y,ve.width,ve.height),Wt===0&&(b.matrix.copy(xe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Pt===!0&&b.cameras.push(xe)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Wt=f.getDepthInformation(Gt[0]);Wt&&Wt.isValid&&Wt.texture&&v.init(t,Wt,s.renderState)}}for(let Gt=0;Gt<M.length;Gt++){let Pt=S[Gt],Ut=M[Gt];Pt!==null&&Ut!==void 0&&Ut.update(Pt,Mt,l||o)}Rt&&Rt(lt,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),x=null}let Yt=new Z0;Yt.setAnimationLoop(Zt),this.setAnimationLoop=function(lt){Rt=lt},this.dispose=function(){}}},Cr=new Di,wM=new We;function EM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,C,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),g(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,C,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let C=t.get(p),M=C.envMap,S=C.envMapRotation;M&&(m.envMap.value=M,Cr.copy(S),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(Cr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,C,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function g(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let C=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function TM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,M){let S=M.program;i.uniformBlockBinding(C,S)}function l(C,M){let S=s[C.id];S===void 0&&(x(C),S=u(C),s[C.id]=S,C.addEventListener("dispose",m));let G=M.program;i.updateUBOMapping(C,G);let R=t.render.frame;r[C.id]!==R&&(g(C),r[C.id]=R)}function u(C){let M=f();C.__bindingPointIndex=M;let S=n.createBuffer(),G=C.__size,R=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,G,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){let M=s[C.id],S=C.uniforms,G=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=S.length;R<L;R++){let U=Array.isArray(S[R])?S[R]:[S[R]];for(let E=0,b=U.length;E<b;E++){let B=U[E];if(d(B,R,E,G)===!0){let q=B.__offset,X=Array.isArray(B.value)?B.value:[B.value],j=0;for(let ot=0;ot<X.length;ot++){let Q=X[ot],xt=v(Q);typeof Q=="number"||typeof Q=="boolean"?(B.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,q+j,B.__data)):Q.isMatrix3?(B.__data[0]=Q.elements[0],B.__data[1]=Q.elements[1],B.__data[2]=Q.elements[2],B.__data[3]=0,B.__data[4]=Q.elements[3],B.__data[5]=Q.elements[4],B.__data[6]=Q.elements[5],B.__data[7]=0,B.__data[8]=Q.elements[6],B.__data[9]=Q.elements[7],B.__data[10]=Q.elements[8],B.__data[11]=0):(Q.toArray(B.__data,j),j+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(C,M,S,G){let R=C.value,L=M+"_"+S;if(G[L]===void 0)return typeof R=="number"||typeof R=="boolean"?G[L]=R:G[L]=R.clone(),!0;{let U=G[L];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return G[L]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function x(C){let M=C.uniforms,S=0,G=16;for(let L=0,U=M.length;L<U;L++){let E=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,B=E.length;b<B;b++){let q=E[b],X=Array.isArray(q.value)?q.value:[q.value];for(let j=0,ot=X.length;j<ot;j++){let Q=X[j],xt=v(Q),et=S%G,ht=et%xt.boundary,St=et+ht;S+=ht,St!==0&&G-St<xt.storage&&(S+=G-St),q.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=xt.storage}}}let R=S%G;return R>0&&(S+=G-R),C.__size=S,C.__cache={},this}function v(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function m(C){let M=C.target;M.removeEventListener("dispose",m);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Yh=class{constructor(t={}){let{canvas:e=p0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,C=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,G=!1;this._outputColorSpace=Ne;let R=0,L=0,U=null,E=-1,b=null,B=new Be,q=new Be,X=null,j=new ue(0),ot=0,Q=e.width,xt=e.height,et=1,ht=null,St=null,Rt=new Be(0,0,Q,xt),Zt=new Be(0,0,Q,xt),Yt=!1,lt=new vo,Mt=!1,Gt=!1,Pt=new We,Ut=new We,Qt=new K,Wt=new Be,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function xe(){return U===null?et:1}let Z=i;function re(_,P){return e.getContext(_,P)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jl}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Z===null){let P="webgl2";if(Z=re(P,_),Z===null)throw re(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Pe,Ee,$t,ge,te,_e,Ie,V,A,st,yt,Et,pt,Kt,zt,Jt,jt,Tt,Xt,ce,ee,bt,J,$;function Nt(){Pe=new Wv(Z),Pe.init(),bt=new MM(Z,Pe),Ee=new Fv(Z,Pe,t,bt),$t=new vM(Z,Pe),Ee.reverseDepthBuffer&&g&&$t.buffers.depth.setReversed(!0),ge=new Yv(Z),te=new oM,_e=new yM(Z,Pe,$t,te,Ee,bt,ge),Ie=new Bv(S),V=new Hv(S),A=new Qx(Z),J=new Uv(Z,A),st=new Xv(Z,A,ge,J),yt=new Jv(Z,st,A,ge),Xt=new Zv(Z,Ee,_e),Jt=new Ov(te),Et=new rM(S,Ie,V,Pe,Ee,J,Jt),pt=new EM(S,te),Kt=new cM,zt=new pM(Pe),Tt=new Dv(S,Ie,V,$t,yt,d,c),jt=new xM(S,yt,Ee),$=new TM(Z,ge,Ee,$t),ce=new Nv(Z,Pe,ge),ee=new qv(Z,Pe,ge),ge.programs=Et.programs,S.capabilities=Ee,S.extensions=Pe,S.properties=te,S.renderLists=Kt,S.shadowMap=jt,S.state=$t,S.info=ge}Nt();let mt=new pd(S,Z);this.xr=mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let _=Pe.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Pe.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(_){_!==void 0&&(et=_,this.setSize(Q,xt,!1))},this.getSize=function(_){return _.set(Q,xt)},this.setSize=function(_,P,N=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=_,xt=P,e.width=Math.floor(_*et),e.height=Math.floor(P*et),N===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(Q*et,xt*et).floor()},this.setDrawingBufferSize=function(_,P,N){Q=_,xt=P,et=N,e.width=Math.floor(_*N),e.height=Math.floor(P*N),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(B)},this.getViewport=function(_){return _.copy(Rt)},this.setViewport=function(_,P,N,H){_.isVector4?Rt.set(_.x,_.y,_.z,_.w):Rt.set(_,P,N,H),$t.viewport(B.copy(Rt).multiplyScalar(et).round())},this.getScissor=function(_){return _.copy(Zt)},this.setScissor=function(_,P,N,H){_.isVector4?Zt.set(_.x,_.y,_.z,_.w):Zt.set(_,P,N,H),$t.scissor(q.copy(Zt).multiplyScalar(et).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(_){$t.setScissorTest(Yt=_)},this.setOpaqueSort=function(_){ht=_},this.setTransparentSort=function(_){St=_},this.getClearColor=function(_){return _.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,N=!0){let H=0;if(_){let F=!1;if(U!==null){let rt=U.texture.format;F=rt===gh||rt===mh||rt===ph}if(F){let rt=U.texture.type,it=rt===Ni||rt===Ys||rt===To||rt===Co||rt===uh||rt===fh,nt=Tt.getClearColor(),at=Tt.getClearAlpha(),gt=nt.r,wt=nt.g,ut=nt.b;it?(x[0]=gt,x[1]=wt,x[2]=ut,x[3]=at,Z.clearBufferuiv(Z.COLOR,0,x)):(v[0]=gt,v[1]=wt,v[2]=ut,v[3]=at,Z.clearBufferiv(Z.COLOR,0,v))}else H|=Z.COLOR_BUFFER_BIT}P&&(H|=Z.DEPTH_BUFFER_BIT),N&&(H|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Tt.dispose(),Kt.dispose(),zt.dispose(),te.dispose(),Ie.dispose(),V.dispose(),yt.dispose(),J.dispose(),$.dispose(),Et.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",$i),mt.removeEventListener("sessionend",wi),Xe.stop()};function Ft(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let _=ge.autoReset,P=jt.enabled,N=jt.autoUpdate,H=jt.needsUpdate,F=jt.type;Nt(),ge.autoReset=_,jt.enabled=P,jt.autoUpdate=N,jt.needsUpdate=H,jt.type=F}function _t(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Vt(_){let P=_.target;P.removeEventListener("dispose",Vt),fe(P)}function fe(_){Re(_),te.remove(_)}function Re(_){let P=te.get(_).programs;P!==void 0&&(P.forEach(function(N){Et.releaseProgram(N)}),_.isShaderMaterial&&Et.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,N,H,F,rt){P===null&&(P=he);let it=F.isMesh&&F.matrixWorld.determinant()<0,nt=vs(_,P,N,H,F);$t.setMaterial(H,it);let at=N.index,gt=1;if(H.wireframe===!0){if(at=st.getWireframeAttribute(N),at===void 0)return;gt=2}let wt=N.drawRange,ut=N.attributes.position,dt=wt.start*gt,vt=(wt.start+wt.count)*gt;rt!==null&&(dt=Math.max(dt,rt.start*gt),vt=Math.min(vt,(rt.start+rt.count)*gt)),at!==null?(dt=Math.max(dt,0),vt=Math.min(vt,at.count)):ut!=null&&(dt=Math.max(dt,0),vt=Math.min(vt,ut.count));let Ct=vt-dt;if(Ct<0||Ct===1/0)return;J.setup(F,H,nt,N,at);let It,Ot=ce;if(at!==null&&(It=A.get(at),Ot=ee,Ot.setIndex(It)),F.isMesh)H.wireframe===!0?($t.setLineWidth(H.wireframeLinewidth*xe()),Ot.setMode(Z.LINES)):Ot.setMode(Z.TRIANGLES);else if(F.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),$t.setLineWidth(Dt*xe()),F.isLineSegments?Ot.setMode(Z.LINES):F.isLineLoop?Ot.setMode(Z.LINE_LOOP):Ot.setMode(Z.LINE_STRIP)}else F.isPoints?Ot.setMode(Z.POINTS):F.isSprite&&Ot.setMode(Z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Ot.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Dt=F._multiDrawStarts,de=F._multiDrawCounts,le=F._multiDrawCount,en=at?A.get(at).bytesPerElement:1,Je=te.get(H).currentProgram.getUniforms();for(let Fe=0;Fe<le;Fe++)Je.setValue(Z,"_gl_DrawID",Fe),Ot.render(Dt[Fe]/en,de[Fe])}else if(F.isInstancedMesh)Ot.renderInstances(dt,Ct,F.count);else if(N.isInstancedBufferGeometry){let Dt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,de=Math.min(N.instanceCount,Dt);Ot.renderInstances(dt,Ct,de)}else Ot.render(dt,Ct)};function oe(_,P,N){_.transparent===!0&&_.side===hn&&_.forceSinglePass===!1?(_.side=qn,_.needsUpdate=!0,Oi(_,P,N),_.side=hs,_.needsUpdate=!0,Oi(_,P,N),_.side=hn):Oi(_,P,N)}this.compile=function(_,P,N=null){N===null&&(N=_),p=zt.get(N),p.init(P),M.push(p),N.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),_!==N&&_.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let rt=F.material;if(rt)if(Array.isArray(rt))for(let it=0;it<rt.length;it++){let nt=rt[it];oe(nt,N,F),H.add(nt)}else oe(rt,N,F),H.add(rt)}),p=M.pop(),H},this.compileAsync=function(_,P,N=null){let H=this.compile(_,P,N);return new Promise(F=>{function rt(){if(H.forEach(function(it){te.get(it).currentProgram.isReady()&&H.delete(it)}),H.size===0){F(_);return}setTimeout(rt,10)}Pe.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let In=null;function gn(_){In&&In(_)}function $i(){Xe.stop()}function wi(){Xe.start()}let Xe=new Z0;Xe.setAnimationLoop(gn),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(_){In=_,mt.setAnimationLoop(_),_===null?Xe.stop():Xe.start()},mt.addEventListener("sessionstart",$i),mt.addEventListener("sessionend",wi),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(P),P=mt.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,P,U),p=zt.get(_,M.length),p.init(P),M.push(p),Ut.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),lt.setFromProjectionMatrix(Ut),Gt=this.localClippingEnabled,Mt=Jt.init(this.clippingPlanes,Gt),m=Kt.get(_,C.length),m.init(),C.push(m),mt.enabled===!0&&mt.isPresenting===!0){let rt=S.xr.getDepthSensingMesh();rt!==null&&Ei(rt,P,-1/0,S.sortObjects)}Ei(_,P,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ht,St),ve=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ve&&Tt.addToRenderList(m,_),this.info.render.frame++,Mt===!0&&Jt.beginShadows();let N=p.state.shadowsArray;jt.render(N,_,P),Mt===!0&&Jt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(p.setupLights(),P.isArrayCamera){let rt=P.cameras;if(F.length>0)for(let it=0,nt=rt.length;it<nt;it++){let at=rt[it];di(H,F,_,at)}ve&&Tt.render(_);for(let it=0,nt=rt.length;it<nt;it++){let at=rt[it];fi(m,_,at,at.viewport)}}else F.length>0&&di(H,F,_,P),ve&&Tt.render(_),fi(m,_,P);U!==null&&L===0&&(_e.updateMultisampleRenderTarget(U),_e.updateRenderTargetMipmap(U)),_.isScene===!0&&_.onAfterRender(S,_,P),J.resetDefaultState(),E=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],Mt===!0&&Jt.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function Ei(_,P,N,H){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||lt.intersectsSprite(_)){H&&Wt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ut);let it=yt.update(_),nt=_.material;nt.visible&&m.push(_,it,nt,N,Wt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||lt.intersectsObject(_))){let it=yt.update(_),nt=_.material;if(H&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Wt.copy(_.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Wt.copy(it.boundingSphere.center)),Wt.applyMatrix4(_.matrixWorld).applyMatrix4(Ut)),Array.isArray(nt)){let at=it.groups;for(let gt=0,wt=at.length;gt<wt;gt++){let ut=at[gt],dt=nt[ut.materialIndex];dt&&dt.visible&&m.push(_,it,dt,N,Wt.z,ut)}}else nt.visible&&m.push(_,it,nt,N,Wt.z,null)}}let rt=_.children;for(let it=0,nt=rt.length;it<nt;it++)Ei(rt[it],P,N,H)}function fi(_,P,N,H){let F=_.opaque,rt=_.transmissive,it=_.transparent;p.setupLightsView(N),Mt===!0&&Jt.setGlobalState(S.clippingPlanes,N),H&&$t.viewport(B.copy(H)),F.length>0&&Ki(F,P,N),rt.length>0&&Ki(rt,P,N),it.length>0&&Ki(it,P,N),$t.buffers.depth.setTest(!0),$t.buffers.depth.setMask(!0),$t.buffers.color.setMask(!0),$t.setPolygonOffset(!1)}function di(_,P,N,H){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Wi(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Ao:Ni,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let rt=p.state.transmissionRenderTarget[H.id],it=H.viewport||B;rt.setSize(it.z*S.transmissionResolutionScale,it.w*S.transmissionResolutionScale);let nt=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(j),ot=S.getClearAlpha(),ot<1&&S.setClearColor(16777215,.5),S.clear(),ve&&Tt.render(N);let at=S.toneMapping;S.toneMapping=ps;let gt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Mt===!0&&Jt.setGlobalState(S.clippingPlanes,H),Ki(_,N,H),_e.updateMultisampleRenderTarget(rt),_e.updateRenderTargetMipmap(rt),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ut=0,dt=P.length;ut<dt;ut++){let vt=P[ut],Ct=vt.object,It=vt.geometry,Ot=vt.material,Dt=vt.group;if(Ot.side===hn&&Ct.layers.test(H.layers)){let de=Ot.side;Ot.side=qn,Ot.needsUpdate=!0,Js(Ct,N,H,It,Ot,Dt),Ot.side=de,Ot.needsUpdate=!0,wt=!0}}wt===!0&&(_e.updateMultisampleRenderTarget(rt),_e.updateRenderTargetMipmap(rt))}S.setRenderTarget(nt),S.setClearColor(j,ot),gt!==void 0&&(H.viewport=gt),S.toneMapping=at}function Ki(_,P,N){let H=P.isScene===!0?P.overrideMaterial:null;for(let F=0,rt=_.length;F<rt;F++){let it=_[F],nt=it.object,at=it.geometry,gt=it.group,wt=it.material;wt.allowOverride===!0&&H!==null&&(wt=H),nt.layers.test(N.layers)&&Js(nt,P,N,at,wt,gt)}}function Js(_,P,N,H,F,rt){_.onBeforeRender(S,P,N,H,F,rt),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(S,P,N,H,_,rt),F.transparent===!0&&F.side===hn&&F.forceSinglePass===!1?(F.side=qn,F.needsUpdate=!0,S.renderBufferDirect(N,P,H,F,_,rt),F.side=hs,F.needsUpdate=!0,S.renderBufferDirect(N,P,H,F,_,rt),F.side=hn):S.renderBufferDirect(N,P,H,F,_,rt),_.onAfterRender(S,P,N,H,F,rt)}function Oi(_,P,N){P.isScene!==!0&&(P=he);let H=te.get(_),F=p.state.lights,rt=p.state.shadowsArray,it=F.state.version,nt=Et.getParameters(_,F.state,rt,P,N),at=Et.getProgramCacheKey(nt),gt=H.programs;H.environment=_.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(_.isMeshStandardMaterial?V:Ie).get(_.envMap||H.environment),H.envMapRotation=H.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,gt===void 0&&(_.addEventListener("dispose",Vt),gt=new Map,H.programs=gt);let wt=gt.get(at);if(wt!==void 0){if(H.currentProgram===wt&&H.lightsStateVersion===it)return Bi(_,nt),wt}else nt.uniforms=Et.getUniforms(_),_.onBeforeCompile(nt,S),wt=Et.acquireProgram(nt,at),gt.set(at,wt),H.uniforms=nt.uniforms;let ut=H.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ut.clippingPlanes=Jt.uniform),Bi(_,nt),H.needsLights=Ms(_),H.lightsStateVersion=it,H.needsLights&&(ut.ambientLightColor.value=F.state.ambient,ut.lightProbe.value=F.state.probe,ut.directionalLights.value=F.state.directional,ut.directionalLightShadows.value=F.state.directionalShadow,ut.spotLights.value=F.state.spot,ut.spotLightShadows.value=F.state.spotShadow,ut.rectAreaLights.value=F.state.rectArea,ut.ltc_1.value=F.state.rectAreaLTC1,ut.ltc_2.value=F.state.rectAreaLTC2,ut.pointLights.value=F.state.point,ut.pointLightShadows.value=F.state.pointShadow,ut.hemisphereLights.value=F.state.hemi,ut.directionalShadowMap.value=F.state.directionalShadowMap,ut.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ut.spotShadowMap.value=F.state.spotShadowMap,ut.spotLightMatrix.value=F.state.spotLightMatrix,ut.spotLightMap.value=F.state.spotLightMap,ut.pointShadowMap.value=F.state.pointShadowMap,ut.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=wt,H.uniformsList=null,wt}function _s(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=Lo.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function Bi(_,P){let N=te.get(_);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.batchingColor=P.batchingColor,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.instancingMorph=P.instancingMorph,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function vs(_,P,N,H,F){P.isScene!==!0&&(P=he),_e.resetTextureUnits();let rt=P.fog,it=H.isMeshStandardMaterial?P.environment:null,nt=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:mr,at=(H.isMeshStandardMaterial?V:Ie).get(H.envMap||it),gt=H.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,wt=!!N.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ut=!!N.morphAttributes.position,dt=!!N.morphAttributes.normal,vt=!!N.morphAttributes.color,Ct=ps;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ct=S.toneMapping);let It=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ot=It!==void 0?It.length:0,Dt=te.get(H),de=p.state.lights;if(Mt===!0&&(Gt===!0||_!==b)){let un=_===b&&H.id===E;Jt.setState(H,_,un)}let le=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==de.state.version||Dt.outputColorSpace!==nt||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==at||H.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Jt.numPlanes||Dt.numIntersection!==Jt.numIntersection)||Dt.vertexAlphas!==gt||Dt.vertexTangents!==wt||Dt.morphTargets!==ut||Dt.morphNormals!==dt||Dt.morphColors!==vt||Dt.toneMapping!==Ct||Dt.morphTargetsCount!==Ot)&&(le=!0):(le=!0,Dt.__version=H.version);let en=Dt.currentProgram;le===!0&&(en=Oi(H,P,F));let Je=!1,Fe=!1,Ge=!1,Te=en.getUniforms(),Ae=Dt.uniforms;if($t.useProgram(en.program)&&(Je=!0,Fe=!0,Ge=!0),H.id!==E&&(E=H.id,Fe=!0),Je||b!==_){$t.buffers.depth.getReversed()?(Pt.copy(_.projectionMatrix),g0(Pt),x0(Pt),Te.setValue(Z,"projectionMatrix",Pt)):Te.setValue(Z,"projectionMatrix",_.projectionMatrix),Te.setValue(Z,"viewMatrix",_.matrixWorldInverse);let wn=Te.map.cameraPosition;wn!==void 0&&wn.setValue(Z,Qt.setFromMatrixPosition(_.matrixWorld)),Ee.logarithmicDepthBuffer&&Te.setValue(Z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Te.setValue(Z,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,Fe=!0,Ge=!0)}if(F.isSkinnedMesh){Te.setOptional(Z,F,"bindMatrix"),Te.setOptional(Z,F,"bindMatrixInverse");let un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Te.setValue(Z,"boneTexture",un.boneTexture,_e))}F.isBatchedMesh&&(Te.setOptional(Z,F,"batchingTexture"),Te.setValue(Z,"batchingTexture",F._matricesTexture,_e),Te.setOptional(Z,F,"batchingIdTexture"),Te.setValue(Z,"batchingIdTexture",F._indirectTexture,_e),Te.setOptional(Z,F,"batchingColorTexture"),F._colorsTexture!==null&&Te.setValue(Z,"batchingColorTexture",F._colorsTexture,_e));let Ve=N.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&Xt.update(F,N,en),(Fe||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,Te.setValue(Z,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ae.envMap.value=at,Ae.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(Ae.envMapIntensity.value=P.environmentIntensity),Fe&&(Te.setValue(Z,"toneMappingExposure",S.toneMappingExposure),Dt.needsLights&&ys(Ae,Ge),rt&&H.fog===!0&&pt.refreshFogUniforms(Ae,rt),pt.refreshMaterialUniforms(Ae,H,et,xt,p.state.transmissionRenderTarget[_.id]),Lo.upload(Z,_s(Dt),Ae,_e)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Lo.upload(Z,_s(Dt),Ae,_e),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Te.setValue(Z,"center",F.center),Te.setValue(Z,"modelViewMatrix",F.modelViewMatrix),Te.setValue(Z,"normalMatrix",F.normalMatrix),Te.setValue(Z,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let un=H.uniformsGroups;for(let wn=0,Ss=un.length;wn<Ss;wn++){let on=un[wn];$.update(on,en),$.bind(on,en)}}return en}function ys(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function Ms(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(_,P,N){let H=te.get(_);H.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),te.get(_.texture).__webglTexture=P,te.get(_.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:N,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let N=te.get(_);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0};let I=Z.createFramebuffer();this.setRenderTarget=function(_,P=0,N=0){U=_,R=P,L=N;let H=!0,F=null,rt=!1,it=!1;if(_){let at=te.get(_);if(at.__useDefaultFramebuffer!==void 0)$t.bindFramebuffer(Z.FRAMEBUFFER,null),H=!1;else if(at.__webglFramebuffer===void 0)_e.setupRenderTarget(_);else if(at.__hasExternalTextures)_e.rebindTextures(_,te.get(_.texture).__webglTexture,te.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ut=_.depthTexture;if(at.__boundDepthTexture!==ut){if(ut!==null&&te.has(ut)&&(_.width!==ut.image.width||_.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(_)}}let gt=_.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(it=!0);let wt=te.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(wt[P])?F=wt[P][N]:F=wt[P],rt=!0):_.samples>0&&_e.useMultisampledRTT(_)===!1?F=te.get(_).__webglMultisampledFramebuffer:Array.isArray(wt)?F=wt[N]:F=wt,B.copy(_.viewport),q.copy(_.scissor),X=_.scissorTest}else B.copy(Rt).multiplyScalar(et).floor(),q.copy(Zt).multiplyScalar(et).floor(),X=Yt;if(N!==0&&(F=I),$t.bindFramebuffer(Z.FRAMEBUFFER,F)&&H&&$t.drawBuffers(_,F),$t.viewport(B),$t.scissor(q),$t.setScissorTest(X),rt){let at=te.get(_.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+P,at.__webglTexture,N)}else if(it){let at=te.get(_.texture),gt=P;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,at.__webglTexture,N,gt)}else if(_!==null&&N!==0){let at=te.get(_.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,at.__webglTexture,N)}E=-1},this.readRenderTargetPixels=function(_,P,N,H,F,rt,it,nt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=te.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at){$t.bindFramebuffer(Z.FRAMEBUFFER,at);try{let gt=_.textures[nt],wt=gt.format,ut=gt.type;if(!Ee.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-H&&N>=0&&N<=_.height-F&&(_.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+nt),Z.readPixels(P,N,H,F,bt.convert(wt),bt.convert(ut),rt))}finally{let gt=U!==null?te.get(U).__webglFramebuffer:null;$t.bindFramebuffer(Z.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(_,P,N,H,F,rt,it,nt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=te.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at)if(P>=0&&P<=_.width-H&&N>=0&&N<=_.height-F){$t.bindFramebuffer(Z.FRAMEBUFFER,at);let gt=_.textures[nt],wt=gt.format,ut=gt.type;if(!Ee.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.bufferData(Z.PIXEL_PACK_BUFFER,rt.byteLength,Z.STREAM_READ),_.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+nt),Z.readPixels(P,N,H,F,bt.convert(wt),bt.convert(ut),0);let vt=U!==null?te.get(U).__webglFramebuffer:null;$t.bindFramebuffer(Z.FRAMEBUFFER,vt);let Ct=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await m0(Z,Ct,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,rt),Z.deleteBuffer(dt),Z.deleteSync(Ct),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,N=0){let H=Math.pow(2,-N),F=Math.floor(_.image.width*H),rt=Math.floor(_.image.height*H),it=P!==null?P.x:0,nt=P!==null?P.y:0;_e.setTexture2D(_,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,N,0,0,it,nt,F,rt),$t.unbindTexture()};let O=Z.createFramebuffer(),W=Z.createFramebuffer();this.copyTextureToTexture=function(_,P,N=null,H=null,F=0,rt=null){rt===null&&(F!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let it,nt,at,gt,wt,ut,dt,vt,Ct,It=_.isCompressedTexture?_.mipmaps[rt]:_.image;if(N!==null)it=N.max.x-N.min.x,nt=N.max.y-N.min.y,at=N.isBox3?N.max.z-N.min.z:1,gt=N.min.x,wt=N.min.y,ut=N.isBox3?N.min.z:0;else{let Ve=Math.pow(2,-F);it=Math.floor(It.width*Ve),nt=Math.floor(It.height*Ve),_.isDataArrayTexture?at=It.depth:_.isData3DTexture?at=Math.floor(It.depth*Ve):at=1,gt=0,wt=0,ut=0}H!==null?(dt=H.x,vt=H.y,Ct=H.z):(dt=0,vt=0,Ct=0);let Ot=bt.convert(P.format),Dt=bt.convert(P.type),de;P.isData3DTexture?(_e.setTexture3D(P,0),de=Z.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(_e.setTexture2DArray(P,0),de=Z.TEXTURE_2D_ARRAY):(_e.setTexture2D(P,0),de=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,P.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,P.unpackAlignment);let le=Z.getParameter(Z.UNPACK_ROW_LENGTH),en=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Je=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Fe=Z.getParameter(Z.UNPACK_SKIP_ROWS),Ge=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,It.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,It.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,gt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,wt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ut);let Te=_.isDataArrayTexture||_.isData3DTexture,Ae=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let Ve=te.get(_),un=te.get(P),wn=te.get(Ve.__renderTarget),Ss=te.get(un.__renderTarget);$t.bindFramebuffer(Z.READ_FRAMEBUFFER,wn.__webglFramebuffer),$t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let on=0;on<at;on++)Te&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(_).__webglTexture,F,ut+on),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(P).__webglTexture,rt,Ct+on)),Z.blitFramebuffer(gt,wt,it,nt,dt,vt,it,nt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);$t.bindFramebuffer(Z.READ_FRAMEBUFFER,null),$t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||te.has(_)){let Ve=te.get(_),un=te.get(P);$t.bindFramebuffer(Z.READ_FRAMEBUFFER,O),$t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let wn=0;wn<at;wn++)Te?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.__webglTexture,F,ut+wn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ve.__webglTexture,F),Ae?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,un.__webglTexture,rt,Ct+wn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,un.__webglTexture,rt),F!==0?Z.blitFramebuffer(gt,wt,it,nt,dt,vt,it,nt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ae?Z.copyTexSubImage3D(de,rt,dt,vt,Ct+wn,gt,wt,it,nt):Z.copyTexSubImage2D(de,rt,dt,vt,gt,wt,it,nt);$t.bindFramebuffer(Z.READ_FRAMEBUFFER,null),$t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ae?_.isDataTexture||_.isData3DTexture?Z.texSubImage3D(de,rt,dt,vt,Ct,it,nt,at,Ot,Dt,It.data):P.isCompressedArrayTexture?Z.compressedTexSubImage3D(de,rt,dt,vt,Ct,it,nt,at,Ot,It.data):Z.texSubImage3D(de,rt,dt,vt,Ct,it,nt,at,Ot,Dt,It):_.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,rt,dt,vt,it,nt,Ot,Dt,It.data):_.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,rt,dt,vt,It.width,It.height,Ot,It.data):Z.texSubImage2D(Z.TEXTURE_2D,rt,dt,vt,it,nt,Ot,Dt,It);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,le),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,en),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Je),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Fe),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ge),rt===0&&P.generateMipmaps&&Z.generateMipmap(de),$t.unbindTexture()},this.copyTextureToTexture3D=function(_,P,N=null,H=null,F=0){return gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,P,N,H,F)},this.initRenderTarget=function(_){te.get(_).__webglFramebuffer===void 0&&_e.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?_e.setTextureCube(_,0):_.isData3DTexture?_e.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?_e.setTexture2DArray(_,0):_e.setTexture2D(_,0),$t.unbindTexture()},this.resetState=function(){R=0,L=0,U=null,$t.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var gd=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function Q0(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function t1(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%gd.length}function e1(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}var cc=1.5399999999999998;var n1=(n,t)=>{let e=t?n>>2:n%2?2:n/2%2,i=t?4:e===2?8:4,s=t?1:2,r=t?n%4:Math.floor(e===2?n/2:n/4),o=r%i/i,a=(s-1-Math.floor(r/i))/s,c=t?2:1,l=.75/(i*228),u=.75/(s*528);return Object.freeze({page:e,cols:i,rows:s,scale:c,val:r,left:o+l,right:o+1/i-l,bottom:a+u,top:a+1/s-u})},i1=Object.freeze(Array.from({length:32},(n,t)=>n1(t,!1))),s1=Object.freeze(Array.from({length:32},(n,t)=>n1(t,!0)));function r1(n,t,e){let i=new Map,s=[],r=new Set,o=new Mr,a=document.getElementById("escort-detail-toggle"),c=new URLSearchParams(location.search),l=!!a&&c.get("preview")==="guard-temple"&&c.get("detail")==="1",u=new Map,f=l,g=0;l&&(a.hidden=!1,a.onclick=()=>{f=!f,a.setAttribute("aria-pressed",String(f)),a.textContent=f?"\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0434\u0440":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u0434\u0440"});function d(E){let b=u.get(E);return b||(b={t:null,error:!1,touched:g},u.set(E,b),S("./textures/escort-close-v1/"+E+".webp").then(B=>b.t=B,()=>b.error=!0)),b.touched=g,b}let x=document.createElement("canvas");x.width=x.height=64;let v=x.getContext("2d"),m=v.createRadialGradient(32,32,1,32,32,31);m.addColorStop(0,"#241b17bb"),m.addColorStop(.4,"#241b1768"),m.addColorStop(1,"#241b1700"),v.fillStyle=m,v.fillRect(0,0,64,64);let p=new Rn(x);p.colorSpace=Ne;let C=new Xn(.8,.56).rotateX(-Math.PI/2),M=new Wn({map:p,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),S=E=>o.loadAsync(E).then(b=>(b.colorSpace=Ne,b));function G(E,b){let B=E+":"+b;if(!i.has(B)){let q={t:null,error:!1};i.set(B,q);let ot=E==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][b]:"./textures/palace-guards-v1/"+E+"-"+b+".webp";S(ot).then(Q=>q.t=Q,()=>{q.error=!0})}return i.get(B)}function R(E,b,B,q,X,j,ot){if(!X)return!1;let Q=[E.toFixed(2),b.toFixed(2),B.toFixed(2)].join(":");if(r.has(Q))return!1;r.add(Q);let xt=t1(j,ot),et=gd[xt],ht=X==="boundary"?18:24,St=510,Rt=528,Zt=228,Yt=et.height/(St-ht),lt=Rt*Yt,Mt=new Xn(Zt*Yt*et.width,lt);Mt.translate(0,(St-Rt/2)*Yt,0);let Gt=new Wn({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new ue(1,1,1)}),Pt=new be(Mt,Gt);Pt.position.set(E,b+.012,B),Pt.visible=!1;let Ut=new be(C,M);return Ut.position.set(E,b+.028,B),Ut.rotation.y=q,Ut.visible=!1,n.add(Pt,Ut),s.push({x:E,y:b,z:B,heading:q,kit:X,index:xt,p:et,g:Mt,m:Gt,sprite:Pt,shadow:Ut,frame:-1,atlas:-1,detailPost:l&&j==="ancestral:principal"}),!0}function L(E=null){let b=0,B=0,q=0,X=null,j=1/0,ot=!1;g++;let Q=Math.min(t.far,55),xt=-Math.sin(t.rotation.y),et=-Math.cos(t.rotation.y);for(let ht of s){let St=t.position.x-ht.x,Rt=t.position.z-ht.z,Zt=t.position.y-cc-ht.y,Yt=St*St+Rt*Rt;if(Yt>=Q*Q||Math.abs(Zt)>4.4||-St*xt-Rt*et<-2){ht.sprite.visible=!1,ht.shadow.visible=!1;continue}if(b++,b<=35&&Yt<625)for(let Wt=0;Wt<3;Wt++)G(ht.kit,Wt);let lt=Math.atan2(St,Rt),Mt=e1(ht.heading-lt,ht.frame),Gt=i1[Mt],Pt=Gt.page,Ut=G(ht.kit,Pt);if(Ut.error&&(Ut=G("boundary",Pt),q++),!Ut.t){ht.sprite.visible=!1,ht.shadow.visible=!1;continue}if(ht.detailPost&&f&&Yt<2.55*2.55){let Wt=s1[Mt],he=Wt.page,ve=d(he);ve.t&&(Ut=ve,Gt=Wt,ot=!0),!ve.error&&Mt%4===0&&d((he+7)%8),!ve.error&&Mt%4===3&&d((he+1)%8)}if(ht.sprite.rotation.y=lt,ht.sprite.visible=!0,ht.shadow.visible=!0,B++,Yt<j&&(j=Yt,X=ht.kit+"-"+ht.index+":"+Mt),ht.frame!==Mt||ht.m.map!==Ut.t){ht.m.map||(ht.m.needsUpdate=!0),ht.m.map=Ut.t;let{left:Wt,right:he,top:ve,bottom:xe}=Gt,Z=ht.g.attributes.uv;Z.setXY(0,Wt,ve),Z.setXY(1,he,ve),Z.setXY(2,Wt,xe),Z.setXY(3,he,xe),Z.needsUpdate=!0,ht.frame=Mt,ht.atlas=Gt.page}let Qt=E??[.84,.81,.82];ht.m.color.setRGB(...ht.p.shade.map((Wt,he)=>Zf.clamp(Wt*Qt[he],0,1.4)))}if(l){e.dataset.guardDetail=ot?"high":"base";let ht=[...u.entries()].filter(([,St])=>St.t||St.error).sort((St,Rt)=>St[1].touched-Rt[1].touched);for(;ht.length>3;){let[St,Rt]=ht.shift();s.some(Zt=>Zt.m.map===Rt.t)||(Rt.t?.dispose(),u.delete(St))}}e.dataset.guardVisible=String(B),e.dataset.guardNearest=X||"",e.dataset.guardFailed=String(q)}function U(){let E={};for(let b of s)E[b.kit]=(E[b.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(E)}return{add:R,tick:L,mount:U,posts:s}}var AM=new Map([["cabinet/-1/-1.93/8.52",[-1.48,8.52]],["cabinet/1/1.93/8.52",[1.48,8.52]],["yard/1/10.93/-14.88",[12.28,-14.88]],["southCourt:s:33.1/-1/31.17/18.70",[31.17,16.1]],["southCourt:s:33.1/1/35.03/18.70",[35.03,16.1]],["archiveCourt:n:31.1/-1/33.03/-44.74",[33.03,-42.64]],["archiveCourt:n:31.1/1/29.17/-44.74",[29.17,-42.64]],["chamberCourt/1/67.44/-15.51",[67.44,-17.61]],["upperCourt:n:75.24/-1/77.17/-95.54",[77.17,-92.94]],["upperCourt:n:75.24/1/73.31/-95.54",[73.31,-92.94]],["cross/1/139.04/-22.33",[138.51,-21.8]],["screen/1/242.77/-53.90",[243.3,-54.43]],["shinCourt/-1/242.77/-90.57",[243.3,-90.04]],["shinCourt/1/246.63/-90.57",[246.1,-90.04]],["waitingGarden:e:-131.2/-1/285.78/-129.27",[288.38,-129.27]],["waitingGarden:e:-131.2/1/285.78/-133.13",[288.38,-133.13]],["waitingCourt:e:-124/-1/285.78/-122.07",[287.13,-122.07]],["waitingCourt:e:-124/1/285.78/-125.93",[287.13,-125.93]],["formal-162:-32.900000000000006/-1/160.07/-32.12",[161.55,-33.6]],["formal-162:-32.900000000000006/1/163.93/-32.12",[165.41,-33.6]],["inner-gate/-1/160.07/7.22",[160.07,6.47]],["inner-gate/1/163.93/7.22",[163.93,6.47]],["taihe-gate/-1/160.07/397.22",[160.07,396.47]],["taihe-gate/1/163.93/397.22",[163.93,396.47]],["princes:side-1/1/412.59/111.15",[413.34,111.15]],["princes:side-2/1/435.41/111.15",[434.66,111.15]]]);function o1(n,t,e,i){return AM.get(`${n}/${t}/${e.toFixed(2)}/${i.toFixed(2)}`)??[e,i]}function a1(n,t){return(e,i,s,r,o,a)=>{let c;for(let[l,u,f]of n){let g=e-l,d=i-f;if(Math.abs(g)>=.9||Math.abs(d)>=.9)continue;let x=g*g+d*d;if(!(x>=.81)&&(c??=t(e,i,s),!(Math.abs(u-c)>=.55))){if(a===s&&Number.isFinite(r)&&Number.isFinite(o)){let v=r-l,m=o-f,p=v*v+m*m;if(p<.81&&x>=p&&Math.abs(u-t(r,o,s))<.55)continue}return!1}}return!0}}var xd=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function Jh(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=xd(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function $h(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(xd(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(xd(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function _d(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function c1(n){let t=Jh(n),e=n.map(s=>$h(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,u=s-a.x,f=r-a.z,g=u*c+f*l,d=u*l-f*c;return g>=-(a.trimStart?0:.78)-o&&g<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(d)<=_d(a)+o})}function l1(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var CM="#38575b",Kh="#527875",Pr="#cfb286",Zs="#e6d3ac",jh="#b77f6d",RM="#495975";function vd(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?RM:CM,r.fillRect(0,0,i,s);let o=(d,x,v=2)=>{r.strokeStyle=x,r.lineWidth=v,r.strokeRect(d,d,i-d*2,s-d*2)};for(let[d,x,v]of[[4,Zs,3],[11,Pr,5],[19,Kh,10],[28,jh,4],[33,Zs,1.8],[39,Pr,2],[49,Zs,1.2]])o(d,x,v);function a(d,x,v,m,p,C=0){r.beginPath(),r.ellipse(d,x,v,m,0,0,Math.PI*2),r.fillStyle=p,r.fill(),C&&(r.strokeStyle=Pr,r.lineWidth=C,r.stroke())}function c(d,x,v,m,p){r.save(),r.translate(d,x),r.rotate(v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-m*.88,-m*.85,-m*.69,-m*1.72,0,-m*1.97),r.bezierCurveTo(m*.76,-m*1.67,m*.8,-m*.67,0,0),r.fillStyle=p,r.fill(),r.lineWidth=1.5,r.strokeStyle=Pr,r.stroke(),r.beginPath(),r.moveTo(0,-m*.4),r.quadraticCurveTo(m*.13,-m,m*.025,-m*1.65),r.strokeStyle=Zs,r.lineWidth=1,r.stroke(),r.restore()}function l(d,x,v){for(let m=0;m<8;m++)c(d,x,m*Math.PI/4,v,[Zs,Kh,jh,Kh][m%4]);for(let m=0;m<6;m++)c(d,x,m*Math.PI/3+.15,v*.63,m%2?jh:Pr);a(d,x,v*.24,v*.24,Pr,1.7),a(d,x,v*.1,v*.1,Zs)}function u(d,x,v,m=1){r.save(),r.translate(d,x),r.rotate(v),r.scale(m,m),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Pr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,Kh),c(55,4,2.4,10,jh),c(23,23,2.2,10,Zs),r.restore()}let f=(d,x,v,m,p=23)=>{r.beginPath(),r.roundRect(d,x,v,m,[p,p,p,p]),r.strokeStyle=Zs,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let d of[70,i-70])for(let x of[81,s-81])l(d,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let d=0;d<4;d++){let x=d*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let d of[75,437])for(let x of[75,437])l(d,x,12)}for(let d=0;d<11e3;d++){let x=Math.sin(d*51.41+4.2)*9754.012%1,v=Math.sin(d*13.8+9)*5347.58%1;r.fillStyle=d%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(v)*s,d%4*.52+.36,d%3*.65+.55)}let g=new Rn(e);return g.colorSpace=Ne,g.anisotropy=4,g}function IM(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,f=c-o,g=Math.hypot(u,f);if(g<5e-4)return;let d=-f/g,x=u/g,v=5,m=(p,C,M)=>{let S=p*2*Math.PI/v;return[C+d*l*Math.cos(S),M+x*l*Math.cos(S),l*Math.sin(S)]};for(let p=0;p<v;p++)t(m(p,r,o),m(p+1,r,o),m(p,a,c),m(p+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ze;return s.setAttribute("position",new me(n,3)),s.computeVertexNormals(),s}function h1({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=vd(!0),c=vd(),l=vd(!1,!0),u=[c,l].map(R=>i("#eadcc4",R,.83,.03,{emissive:"#d6c6ab",emissiveMap:R,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),d=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),v=i("#b7b7a3",r,.9),m=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),p=i("#9f826b",s,.86),C=IM();function M(R,L,U,E,b,B=3.35,{trim:q=!0,steps:X=!0,blush:j=!1}={}){let ot=Math.hypot(U-R,E-L);if(ot<2.1)return;let Q=Math.atan2(L-E,U-R),xt=Math.cos(Q),et=Math.sin(Q),ht=(lt,Mt)=>[R+xt*lt+et*Mt,L-et*lt+xt*Mt],St=(lt,Mt,Gt,Pt,Ut,Qt,Wt)=>{let[he,ve]=ht(lt,Gt);n(he,Mt,ve,Pt,Ut,Qt,Wt,Q)},Rt=Math.max(1,Math.ceil(ot/2.83)),Zt=ot/Rt,Yt=b*2;for(let lt=0;lt<Rt;lt++){let Mt=(lt+.5)*Zt;St(Mt,B-.032,0,Zt-.062,.053,Yt-.08,u[lt%2]),St(lt*Zt+.046,B-.13,0,.146,.212,Yt+.12,x),St(lt*Zt+.046,B-.237,0,.093,.037,Yt+.1,m);for(let Gt of[-1,1]){let Pt=Gt*(b-.094),Ut=Math.min(.59,(Zt-.35)*.27);St(Mt,B-.2,Pt,Zt-.17,.225,.07,f);for(let Qt of[-1,1])St(Mt+Qt*(Zt*.5-.176),B-.36,Pt,.103,.38,.2,d),St(Mt+Qt*(Zt*.5-.176),B-.503,Pt,.168,.085,.23,m);if(q)for(let Qt of[-1,0,1]){let[Wt,he]=ht(Mt+Qt*Ut,Pt);t(Wt,B-.495,he,Ut*.89,.158,.52,m,Q,C)}}}for(let lt of[-1,1]){let Mt=lt*(b+.006);St(ot/2,B-.087,Mt,ot-.08,.075,.103,m),St(ot/2,B-.34,Mt,ot-.1,.076,.112,j?g:x),q&&St(ot/2,B-.598,Mt,ot-.16,.053,.088,p)}}function S(R,L,U=3.38,E=!1){n(R,.133,L,.39,.244,.39,v),e(R,(U+.24)*.5,L,.124,U-.24,E?d:g),n(R,U-.16,L,.31,.167,.35,x),n(R,U-.035,L,.39,.085,.42,m)}function G(R,L,U,E,b=3.35){let B=Math.min(U-.21,1.56),q=2*B;n(R,b-.032,L,q,.053,q,u[0]);for(let[X,[j,ot,Q]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(R+j*B,b-.084,L+ot*B,q+.07,.08,.105,m,Q),!E[X]){n(R+j*(U-.22),b-.18,L+ot*(U-.22),2*U-.43,.22,.11,f,Q);for(let xt of[-1,0,1])t(R+j*(U-.25)+ot*xt*.67,b-.37,L+ot*(U-.25)-j*xt*.67,.61,.151,.48,m,Q,C)}}return{segment:M,column:S,corner:G}}function u1({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,m,p)=>s[x].push(...v,...m,...p),o=(x,v,m,p,C)=>{r(x,v,m,p),r(x,p,m,C)},a=Math.PI*2,c=(x,v,m)=>[Math.cos(v)*x,m,Math.sin(v)*x];function l(x,v,m=6,p=Math.PI/6){for(let C=1;C<v.length;C++)for(let M=0;M<m;M++){let S=M*a/m+p,G=(M+1)*a/m+p,[R,L]=v[C-1],[U,E]=v[C];o(x,c(L,S,R),c(E,S,U),c(L,G,R),c(E,G,U))}for(let[C,[M,S]]of v.entries())if(C===0||C===v.length-1)for(let G=0;G<m;G++){let R=c(S,G*a/m+p,M),L=c(S,(G+1)*a/m+p,M);C===0?r(x,[0,M,0],R,L):r(x,[0,M,0],L,R)}}function u(x,v,m,p,C=5){let M=m.map((B,q)=>B-v[q]),S=Math.hypot(...M);if(S<1e-4)return;for(let B=0;B<3;B++)M[B]/=S;let G=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(B,q)=>[B[1]*q[2]-B[2]*q[1],B[2]*q[0]-B[0]*q[2],B[0]*q[1]-B[1]*q[0]],L=R(M,G),U=Math.hypot(...L);for(let B=0;B<3;B++)L[B]/=U;let E=R(M,L),b=(B,q)=>q.map((X,j)=>X+p*(L[j]*Math.cos(B*a/C)+E[j]*Math.sin(B*a/C)));for(let B=0;B<C;B++)o(x,b(B,v),b(B+1,v),b(B,m),b(B+1,m))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let p=(C,M)=>{let S=c(f,v,M),G=c(f,m,M),R=S.map((L,U)=>L+(G[U]-L)*C);return R[0]*=1.006,R[2]*=1.006,R};for(let[C,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let S=(C+M)/2;u("metal",p(C,2.84),p(S,2.97),.009,4),u("metal",p(S,2.97),p(M,2.84),.009,4),u("metal",p(C,2.84),p(S,2.74),.009,4),u("metal",p(S,2.74),p(M,2.84),.009,4)}for(let[C,M,S]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",p(C,2.24),p(C,S),.009,4),u("metal",p(C,S),p(M,2.24),.009,4);for(let[C,M,S,G]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(S,v,C),c(G,v+.12,M),.049),u("metal",c(S-.014,v,C+.022),c(G-.017,v+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let p=1;p<m.length;p++){let[C,M]=m[p],[S,G]=m[p-1];u("gold",c(S,v,G),c(C,v,M),p<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},d=Object.entries(s).map(([x,v])=>{let m=new Ze,p=[];for(let C=0;C<v.length;C+=3)p.push(v[C]+v[C+2],v[C+1]);return m.setAttribute("position",new me(v,3)),m.setAttribute("uv",new me(p,2)),m.computeVertexNormals(),[m,g[x]]});return(x,v,m=0)=>{for(let[p,C]of d)n(x,m,v,.86,.86,.86,C,0,p)}}function f1({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,g,d,x,v)=>i[f].push(...g,...d,...x,...x,...d,...v),r=(f,g,d)=>[Math.cos(g)*f,d,Math.sin(g)*f],o=Math.PI*2;function a(f,g,d=6,x=Math.PI/6){for(let v=1;v<g.length;v++)for(let m=0;m<d;m++){let p=m*o/d+x,C=(m+1)*o/d+x,[M,S]=g[v-1],[G,R]=g[v];s(f,r(S,p,M),r(R,p,G),r(S,C,M),r(R,C,G))}}function c(f,g,d,x,v=5){let m=d.map((U,E)=>U-g[E]),p=Math.hypot(...m);if(p<1e-4)return;for(let U=0;U<3;U++)m[U]/=p;let C=Math.abs(m[1])<.9?[0,1,0]:[1,0,0],M=(U,E)=>[U[1]*E[2]-U[2]*E[1],U[2]*E[0]-U[0]*E[2],U[0]*E[1]-U[1]*E[0]],S=M(m,C),G=Math.hypot(...S);for(let U=0;U<3;U++)S[U]/=G;let R=M(m,S),L=(U,E)=>E.map((b,B)=>b+x*(S[B]*Math.cos(U*o/v)+R[B]*Math.sin(U*o/v)));for(let U=0;U<v;U++)s(f,L(U,g),L(U+1,g),L(U,d),L(U+1,d))}for(let f=0;f<5;f++)for(let g=0;g<8;g++){let d=g*o/8,x=(g+1)*o/8,v=m=>[f%2?0:Math.cos(m)*.018,-.028-f*.049+Math.sin(m)*.033,f%2?Math.cos(m)*.018:0];c("frame",v(d),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let g=f*o/6+Math.PI/6,d=(f+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(S,G,R=.324)=>{let L=r(R,g,G),U=r(R,d,G);return L.map((E,b)=>E+(U[b]-E)*S)};for(let[S,G]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(S+G)*.5;c("gilt",x(S,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(G,-.345),.006,4),c("gilt",x(S,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(G,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let S=1;S<v.length;S++)c("gilt",r(v[S-1][0],g,v[S-1][1]),r(v[S][0],g,v[S][1]),.015,5);let[m,p,C]=r(.423,g,-.383),M=S=>[m,S,C];c("thread",M(p),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let S=0;S<5;S++)c("thread",[m+Math.cos(S*o/5)*.021,-1.272,C+Math.sin(S*o/5)*.021],[m+Math.cos(S*o/5)*.024,-1.309,C+Math.sin(S*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([f,g])=>{let d=new Ze,x=[];for(let v=0;v<g.length;v+=3)x.push(g[v]+g[v+2],g[v+1]);return d.setAttribute("position",new me(g,3)),d.setAttribute("uv",new me(x,2)),d.computeVertexNormals(),[d,l[f]]});return(f,g,d=3.98)=>{for(let[x,v]of u)n(f,d,g,.89,.89,.89,v,0,x)}}var bi=.16,yd=3.54,PM=n=>n.pavilion?1.14:.68;function p1(n){let t=_d(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=PM(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function Do(){return{v:[],idx:[],uv:[]}}function Lr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var d1=([n,t,e])=>[n/2.5,-e/2.5];function m1(n){let t=p1(n),e={top:Do(),underside:Do(),fascia:Do()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,g,d,x=0)=>[r+i*f-s*g,yd+d-x,o+s*f+i*g],u=0;for(let f=1;f<t.length;f++){let[g,d]=t[f-1],[x,v]=t[f],m=u;u+=Math.hypot(x-g,v-d);let p=M=>[l(a,g,d,M),l(a,x,v,M),l(c,x,v,M),l(c,g,d,M)],C=[[a/2.5,m/2.5],[a/2.5,u/2.5],[c/2.5,u/2.5],[c/2.5,m/2.5]];Lr(e.top,p(0),C),Lr(e.underside,p(bi),C,!0);for(let[M,S,G]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])S||Lr(e.fascia,[l(M,g,d),l(M,x,v),l(M,x,v,bi),l(M,g,d,bi)],[[g,d],[x,v],[x,v-bi],[g,d-bi]],G)}for(let f of[0,t.length-1]){let[g,d]=t[f];Lr(e.fascia,[l(a,g,d),l(c,g,d),l(c,g,d,bi),l(a,g,d,bi)],[[a,0],[c,0],[c,-bi],[a,-bi]],f!==0)}return e}function g1({x:n,z:t,r:e,arms:i}){let s={top:Do(),underside:Do(),fascia:Do()},r=[n,yd+.68,t],o=c=>[c[0],c[1]-bi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,u]]of a.entries()){let f=i[c],g=f?p1({w:f}):[[-e,0],[e,0]];g[0][0]>-e+.001&&g.unshift([-e,0]),g.at(-1)[0]<e-.001&&g.push([e,0]);let d=g.map(([x,v])=>[n+l*e+u*x,yd+v,t+u*e-l*x]);for(let x=1;x<d.length;x++){let v=d[x-1],m=d[x],p=[v,m,r];Lr(s.top,p,p.map(d1)),Lr(s.underside,p.map(o),p.map(d1),!0),(!f||g[x-1][0]<-f-.745||g[x][0]>f+.745)&&Lr(s.fascia,[v,o(v),o(m),m],[[0,0],[0,bi],[1,bi],[1,0]])}}return s}function lc(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],f=(l+u)/2,g=null;for(let d=1;d<=s.length;d++){let x=(s[d-1]+s[d])/2,v=d<s.length&&n.some(m=>a(x,f,m))&&!t.some(m=>a(x,f,m));v&&g===null&&(g=s[d-1]),!v&&g!==null&&(o.push({x0:g,x1:s[d-1],z0:l,z1:u}),g=null)}}return o}function x1(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:f,shutGate:g,door:d,streetLamp:x,galleryLamp:v,ladiesStyle:m,guardModel:p,red:C,plinth:M,pavingMat:S,scene:G,addGardenPondLife:R,fullTrees:L,rockShape:U}=n,E=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),b=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),B=S,q=r("#aa9f89",o,.89),X=r("#d0c3a6",o,.86),j=r("#874e42",o,.96),ot=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),Q=r("#bb674a",a,.76),xt=r("#534731",o,.86),et=r("#8e7042",a,.72),ht=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),St=r("#8f7045",o,.84),Rt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),Zt=r("#2d2424",a,.96),Yt=r("#674d3d",a,.92),lt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),Mt=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Gt=r("#4d4438",a,1),Pt=["#455c45","#54684c","#69765a","#747851"].map(I=>r(I,null,1)),Ut=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),Qt=(I,O,W,_)=>{let P=[],N=[];for(let H of lc(I,O)){let F=P.length/3;P.push(H.x0,W,H.z0,H.x0,W,H.z1,H.x1,W,H.z0,H.x1,W,H.z1),N.push(F,F+1,F+2,F+1,F+3,F+2)}P.length&&s(P,N,_)},Wt=ae.water.map(I=>I.b),he=ae.paths.concat(ae.courts.filter(I=>I.style!=="garden").map(I=>I.b)),ve=[...ae.reserves,...Wt,...ae.lawns],xe=lc(he,[...ve,...ae.formal.paving]),Z=r("#696b6c",B.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});Qt(xe,[],-.008,B),Qt(ae.formal.paving,ve,-.009,Z),Qt(ae.thresholds.flatMap(I=>I.line.slice(1).map(([O,W],_)=>{let[P,N]=I.line[_];return{x0:Math.min(O,P)-(O===P?1.31:0),x1:Math.max(O,P)+(O===P?1.31:0),z0:Math.min(W,N)-(W===N?1.31:0),z1:Math.max(W,N)+(W===N?1.31:0)}})),[],.001,B),Qt(ae.lawns,ae.reserves,-.017,b),Qt([Ap],[...ae.reserves,...Wt],-.057,E);let re=(I,O,W,_,P,N,H,F)=>{let rt=Math.hypot(W-I,_-O);rt>.005&&t((I+W)/2,H+P/2,(O+_)/2,rt,P,N,F,Math.atan2(O-_,W-I))};function Pe(I){let O=I.h>5,W=I.h,_=I.d;if(re(I.x,I.z,I.a,I.b,W-.5,_,.02,j),re(I.x,I.z,I.a,I.b,O?1.16:.65,_+.18,.02,q),re(I.x,I.z,I.a,I.b,.13,_+.26,W-.61,Yt),re(I.x,I.z,I.a,I.b,O?.38:.19,_+.49,W-.45,xt),O){let P=Math.max(1,Math.ceil(Math.hypot(I.a-I.x,I.b-I.z)/18));for(let N=0;N<P;N++){let H=(N+.52)/P,F=I.x+(I.a-I.x)*H,rt=I.z+(I.b-I.z)*H;t(F,W-.16,rt,.94,.33,.94,j)}}}for(let I of ae.walls)I.umen||Pe(I);let Ee=ae.reserves,$t=[...new Set(Ee.flatMap(I=>[I.x0,I.x1]))].sort((I,O)=>I-O),ge=[...new Set(Ee.flatMap(I=>[I.z0,I.z1]))].sort((I,O)=>I-O),te=(I,O)=>Ee.some(W=>I>W.x0&&I<W.x1&&O>W.z0&&O<W.z1);function _e(I,O,W,_){let P=[];for(let{line:H}of ae.thresholds)for(let F=1;F<H.length;F++){let[rt,it]=H[F-1],[nt,at]=H[F];_&&rt===nt&&Math.min(it,at)<=I&&Math.max(it,at)>=I&&P.push(rt),!_&&it===at&&Math.min(rt,nt)<=I&&Math.max(rt,nt)>=I&&P.push(it)}let N=O;for(let H of P.filter(F=>F>O-1.6&&F<W+1.6).sort((F,rt)=>F-rt)){let F=Math.min(W,H-1.72);F>N&&(_?re(N,I,F,I,2.4,.51,0,j):re(I,N,I,F,2.4,.51,0,j)),N=Math.max(N,H+1.72)}W>N&&(_?(re(N,I,W,I,2.4,.51,0,j),re(N,I,W,I,.17,.73,2.42,xt)):(re(I,N,I,W,2.4,.51,0,j),re(I,N,I,W,.17,.73,2.42,xt)))}for(let I of $t)for(let O=1;O<ge.length;O++){let W=ge[O-1],_=ge[O],P=(W+_)/2;te(I-.01,P)!==te(I+.01,P)&&_e(I,W,_,!1)}for(let I of ge)for(let O=1;O<$t.length;O++){let W=$t[O-1],_=$t[O],P=(W+_)/2;te(P,I-.01)!==te(P,I+.01)&&_e(I,W,_,!0)}function Ie(I,O,W,_,P,N,H,F=0,rt=!1,it=!1){let nt=_*.5;for(let at of[-1,1]){let gt=nt+.67,wt=nt*.44,ut=(Je,Fe)=>[I+Math.sin(F)*at*Je,Fe,O+Math.cos(F)*at*Je],[dt,vt,Ct]=ut((gt+wt)/2,P+N*.26),[It,Ot,Dt]=ut(wt/2,P+N*.76);e(dt,vt,Ct,W+1.6,.24,Math.hypot(gt-wt,N*.52)+.08,H,F,u,at*Math.atan2(N*.52,gt-wt)),e(It,Ot,Dt,W+.98,.24,Math.hypot(wt,N*.48)+.09,H,F,u,at*Math.atan2(N*.48,wt));let[de,le,en]=ut(gt-.03,P+.045);if(t(de,le,en,W+1.63,.18,.17,et,F),rt){let Je=Math.max(8,Math.min(96,Math.ceil(W/1.05)));for(let Fe=0;Fe<Je;Fe++){let Ge=(Fe+.5-Je/2)*(W+.7)/Je,Te=Math.cos(F)*Ge,Ae=-Math.sin(F)*Ge;e(dt+Te,vt+.13,Ct+Ae,.055,.04,Math.hypot(gt-wt,N*.52),St,F,u,at*Math.atan2(N*.52,gt-wt)),e(It+Te,P+N*.76+.13,Dt+Ae,.055,.04,Math.hypot(wt,N*.48),St,F,u,at*Math.atan2(N*.48,wt))}}for(let Je of[-1,1]){let Fe=de+Je*(W+.98)*.5*Math.cos(F),Ge=en-Je*(W+.98)*.5*Math.sin(F);e(Fe,P+.225,Ge,.52,.22,.33,et,F,u,0,.24*Je)}}if(t(I,P+N+.12,O,W+1.12,.24,.25,et,F),it){let at=Math.cos(F),gt=Math.sin(F);for(let wt of[-1,1]){let ut=wt*(W*.5-.045),dt=[],vt=[];for(let[It,Ot]of[[-nt,-.17],[nt,-.17],[nt,.14*N],[nt*.44,.52*N],[0,N],[-nt*.44,.52*N],[-nt,.14*N]])dt.push(I+ut*at+It*gt,P+Ot,O-ut*gt+It*at),vt.push((It+nt)/3,(Ot+.17)/3);let Ct=[];for(let It=1;It<6;It++)Ct.push(...wt>0?[0,It+1,It]:[0,It,It+1]);s(dt,Ct,ot,vt)}}}function V(I,O,W,_,P){re(I,O,W,_,.16,.28,P+.71,X),re(I,O,W,_,.14,.27,P+.1,q);let N=Math.max(1,Math.ceil(Math.hypot(W-I,_-O)/3.2));for(let H=0;H<=N;H++){let F=H/N,rt=I+(W-I)*F,it=O+(_-O)*F;t(rt,P+.43,it,.21,.84,.21,X),t(rt,P+.88,it,.28,.14,.28,q)}}for(let I of ae.terraces){let{top:O,h:W,ramps:_}=I,P=(O.x0+O.x1)/2,N=(O.z0+O.z1)/2,H=O.x1-O.x0,F=O.z1-O.z0,rt=I.id.startsWith("outer");for(let it=0;it<3;it++){let nt=(2-it)*(rt?1.18:.32),at=(it+.5)*W/3;if(t(P,at,N,H+nt,W/3-.016,F+nt,rt||it===1?X:q),rt)for(let gt of[-1,1]){let wt=N+gt*(F+nt)*.5,ut=P+gt*(H+nt)*.5;re(P-(H+nt)*.5,wt,P+(H+nt)*.5,wt,.112,.24,at+W/6-.09,q),re(ut,N-(F+nt)*.5,ut,N+(F+nt)*.5,.112,.24,at+W/6-.09,q);for(let dt=0;dt<Math.floor(H/4.2);dt++){let vt=P-H*.47+(dt+.5)*4.2;t(vt,at-.08,wt+gt*.021,3.54,.43,.06,X),t(vt,at-.3,wt+gt*.04,3.68,.041,.086,q)}}}Qt([O],[],W+.012,B);for(let it of[O.x0+.14,O.x1-.14])V(it,O.z0+.12,it,O.z1-.12,W);for(let{face:it,b:nt}of _){let at=it==="s"?O.z1-.13:O.z0+.13;V(O.x0+.13,at,nt.x0-.15,at,W),V(nt.x1+.15,at,O.x1-.13,at,W);let gt=nt.z1-nt.z0,wt=Math.ceil(W/.155);for(let dt=0;dt<wt;dt++){let vt=(dt+.5)/wt,Ct=(dt+1)*W/wt,It=it==="s"?nt.z1-vt*gt:nt.z0+vt*gt;t(P,Ct/2,It,nt.x1-nt.x0,Ct,gt/wt-.014,X)}for(let dt of[nt.x0+.09,nt.x1-.09]){let vt=(it==="s"?1:-1)*Math.atan2(W,gt);e(dt,W/2+.63,(nt.z0+nt.z1)/2,.23,.17,Math.hypot(W,gt),X,0,u,vt);for(let Ct=0;Ct<5;Ct++){let It=Ct/5,Ot=it==="s"?nt.z1-It*gt:nt.z0+It*gt;t(dt,It*W+.29,Ot,.21,.6,.21,q)}}let ut=it==="s"?nt.z1+1.5:nt.z0-1.5;for(let dt of[-1,1])p([P,ut,it==="s"?0:Math.PI,1],dt,{id:"formal-"+P+":"+ut})}for(let{face:it,b:nt}of I.joins||[]){let at=it==="s"?O.z1-.13:O.z0+.13;V(O.x0+.13,at,nt.x0-.15,at,W),V(nt.x1+.15,at,O.x1-.13,at,W)}}for(let{b:I,h0:O,h1:W}of ae.formal.links){let _=I.x1-I.x0,P=(I.x0+I.x1)*.5,N=Math.max(1,Math.ceil(Math.abs(W-O)/.145)),H=(I.z1-I.z0)/N;for(let F=0;F<N;F++){let rt=O+(W-O)*(F+.5)/N,it=I.z0+(F+.5)*H;t(P,rt*.5-.028,it,_,rt+.008,H-.003,X),Qt([{x0:I.x0+.09,x1:I.x1-.09,z0:it-H*.5+.002,z1:it+H*.5-.002}],[],rt+.012,B)}for(let F of[I.x0+.12,I.x1-.12]){let rt=W-O,it=I.z1-I.z0,nt=-Math.atan2(rt,it);e(F,(O+W)*.5+.81,(I.z0+I.z1)*.5,.24,.135,Math.hypot(it,rt),X,0,u,nt);let at=Math.ceil(it/2.5);for(let gt=0;gt<=at;gt++){let wt=gt/at,ut=I.z0+wt*it,dt=O+wt*rt;t(F,dt+.412,ut,.24,.808,.24,X),t(F,dt+.9,ut,.3,.13,.3,q)}}}let{level:A,segments:st,stairs:yt,corners:Et}=ae.patrol,pt=r("#a78369",o,.91),Kt=r("#b7a08a",o,.82),zt=(I,O,W,_,P,N=.31)=>re(I,O,W,_,.128,N,P,Kt),Jt=(I,O,W)=>I.axis==="x"?[O,I.wall+I.inward*W]:[I.wall+I.inward*W,O],jt=(I,O,W,_)=>t((I.x0+I.x1)*.5,O,(I.z0+I.z1)*.5,I.x1-I.x0,W,I.z1-I.z0,_),Tt=(I,O,W,_,P=!1)=>{if(W-O<.08)return;let N=Jt(I,O,_),H=Jt(I,W,_);re(...N,...H,P?.68:.76,P?.44:.35,A,j),zt(...N,...H,A+(P?.68:.76),P?.57:.43)};for(let I of st){let{lo:O,hi:W,b:_}=I;jt(_,A-.12,.237,pt),Tt(I,O-1.58,W+1.58,-1.55,!0);for(let N=O+1.8;N<W-.6;N+=3.05){let[H,F]=Jt(I,N,-1.55),rt=I.axis==="x";t(H,A+.91,F,rt?1.26:.51,.46,rt?.51:1.26,j),t(H,A+1.16,F,rt?1.35:.6,.105,rt?.6:1.35,Kt)}let P=O+1.56;for(let N of yt.filter(H=>H.wall===I.wall&&H.axis===I.axis).sort((H,F)=>H.t-F.t))Tt(I,P,N.t-2.13,1.55),P=N.t+2.13;Tt(I,P,W-1.56,1.55);for(let N=O+11;N<W-6;N+=29){let[H,F]=Jt(I,N,1.53);x(H,F,A)}}Qt(st.map(I=>I.b),[],A+.012,B);for(let I of yt){let{t:O,axis:W,inward:_,run:P,landing:N}=I,H=(vt,Ct)=>Jt(I,O+vt,Ct),F=W==="x";jt(N,A/2-.022,A,j),Qt([N],[...st.map(vt=>vt.b)],A+.012,B);let rt=58,it=20/rt,nt=A/rt;for(let vt=0;vt<rt;vt++){let Ct=nt*(vt+1),It=23.74-(vt+.5)*it,[Ot,Dt]=H(0,It),[de,le]=H(0,It+it*.4);t(Ot,Ct*.5-.041,Dt,F?4.25:it-.004,Ct+.08,F?it-.004:4.25,pt),t(de,Ct-.022,le,F?4.255:.059,.059,F?.059:4.255,Kt)}for(let vt of[-2.08,2.08]){let[Ct,It]=H(vt,13.74),Ot=Math.atan2(A,20)*_,Dt=F?0:Math.PI/2;e(Ct,A*.5+.39,It,.39,.73,Math.hypot(20,A)+.12,j,Dt,u,Ot),e(Ct,A*.5+.78,It,.5,.13,Math.hypot(20,A)+.12,Kt,Dt,u,Ot);let de=H(vt,1.31),le=H(vt,3.75);re(...de,...le,.76,.37,A,j),zt(...de,...le,A+.76,.47);for(let[en,Je]of[[23.78,0],[3.74,A]]){let[Fe,Ge]=H(vt,en);t(Fe,Je+.54,Ge,.6,1.07,.59,X),t(Fe,Je+1.102,Ge,.7,.136,.69,Kt)}}let[at,gt]=H(0,25.25),wt=F?_>0?0:Math.PI:_>0?Math.PI/2:-Math.PI/2;for(let vt of[-1,1])p([at,gt,wt,1],vt,{id:"wall-"+I.id});let[ut,dt]=H(0,27.5);Qt([{x0:ut-(F?5:3.75),z0:dt-(F?3.75:5),x1:ut+(F?5:3.75),z1:dt+(F?3.75:5)}],[],.018,B)}for(let{x:I,z:O}of Et){for(let W of[-2.11,2.11])for(let _ of[-2.11,2.11])t(I+W,A+.22,O+_,.66,.42,.66,X),i(I+W,A+1.85,O+_,.21,3.37,Q);t(I,A+3.46,O,5.25,.25,5.25,et),Ie(I,O,5.98,5.52,A+3.65,1.33,Rt,0,!0),Ie(I,O,4,3.76,A+4.9,1.21,Rt,Math.PI/2)}for(let I of ae.halls){let{x:O,z:W,w:_,d:P,kind:N}=I,H=N==="royal",F=N==="tower",rt=N==="ladies",it=I.base||0,nt=it+(H?1.05:F?3.5:rt?.43:.32);if(F){t(O,3.36,W,_,6.73,P,j),t(O,.45,W,_+.32,.91,P+.32,q);continue}let at=I.id==="outer-middle",gt=I.id==="outer-north",wt=I.id==="outer-south",ut=at?5.8:gt?7.4:I.monument?9.8:H?5.1:F?5:3.34;t(O,(nt+it)*.5-.04,W,_+1.56,nt-it,P+1.55,q),t(O,nt+ut*.5,W,_-.95,ut,P-.95,ot);let dt=Math.min(15,Math.max(3,Math.floor(_/(I.monument?8:H?5.5:3.5)))|1);for(let vt of[-1,1]){let Ct=W+vt*P*.497,It=(_-.8)/dt;for(let Ot=0;Ot<=dt;Ot++){let Dt=O+(Ot-dt*.5)*It;if(i(Dt,nt+ut*.49,Ct,H?.25:.14,ut,Q),t(Dt,nt+.16,Ct,.52,.31,.52,X),Ot===dt)continue;let de=Dt+It*.5;t(de,nt+ut*.56,Ct-vt*.1,It-.47,ut*.59,.16,Yt);for(let le of[-.25,.25])t(de+It*le,nt+ut*.56,Ct-vt*.194,.057,ut*.56,.045,Q);(I.monument||rt)&&Ot%2===0&&(t(de,nt+ut*.2,Ct-vt*.055,It-.28,.1,.08,X),t(de,nt+ut*.86,Ct-vt*.035,It-.24,.23,.24,et));for(let le of[.28,.58,.82])t(de,nt+ut*le,Ct-vt*.205,It-.39,.064,.045,Q)}t(O,nt+ut-.09,Ct,_+.42,.23,.27,et)}if(I.monument)for(let vt of[-1,1]){let Ct=W+vt*(P*.5+.15),It=nt+ut-.52;t(O,It,Ct,_+.3,.39,.45,lt),t(O,It+.22,Ct,_+.36,.088,.47,et);for(let Ot=0;Ot<dt;Ot++){let Dt=O+(Ot-(dt-1)*.5)*_/dt;t(Dt,It-.24,Ct,.52,.33,.62,et);for(let de of[-.26,0,.26])t(Dt+de,It+.03,Ct+.31*vt,.075,.22,.11,lt);Ot%2===0&&(wt||gt||at?v(Dt,Ct+vt*.38,It-.36):(i(Dt,It-.87,Ct+vt*.29,.14,.56,et),t(Dt,It-1.11,Ct+vt*.29,.4,.48,.39,Mt)))}}if(at){let vt=nt+ut+.14,Ct=[],It=[],Ot=[],Dt=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let de=1;de<Dt.length;de++)for(let le of[0,1])for(let en of[-1,1]){let Je=Dt[de-1],Fe=Dt[de],Ge=Ct.length/3,Te=(Ve,un)=>[O+_*.5*Ve[1]*(le?en:un),vt+Ve[0],W+P*.5*Ve[1]*(le?un:en)];for(let Ve of[Te(Je,-1),Te(Je,1),Te(Fe,-1),Te(Fe,1)])Ct.push(...Ve),Ot.push(Ve[0]*.15,Ve[2]*.15);let Ae=le?en===1:en===-1;It.push(...Ae?[Ge,Ge+2,Ge+1,Ge+1,Ge+2,Ge+3]:[Ge,Ge+1,Ge+2,Ge+1,Ge+3,Ge+2])}s(Ct,It,Rt,Ot);for(let de of[-1,1])t(O,vt-.03,W+de*P*.527,_*1.065,.16,.28,et),t(O+de*_*.527,vt-.03,W,.28,.16,P*1.065,et);i(O,vt+4.22,W,.27,.39,et),i(O,vt+4.49,W,.13,.2,Rt)}else if(Ie(O,W,_,P,nt+ut+.12,gt?3.48:I.monument?4.4:H?2.45:1.55,H||F?Rt:rt?lt:xt,0,!!I.monument||rt,!0),H||F){let vt=nt+ut+(gt?3.61:I.monument?4.78:H?1.87:1.27);I.monument&&t(O,vt-.92,W,_*.78,1.85,P*.68,ot),Ie(O,W,_*.82,P*(I.monument?.72:.62),vt,gt?2.57:H?3.25:1.64,Rt,0,!!I.monument)}if(H)for(let vt=0;vt<4;vt++)t(O,it+.105+vt*.198,W+P/2+1.4-vt*.26,Math.min(_*.31,23),.24+vt*.15,.36,X)}let Xt=Jh(ae.galleries),ce=(I,O)=>{for(let[W,_]of Object.entries(I))_.idx.length&&s(_.v,_.idx,W==="top"?O:W==="fascia"?et:ht,_.uv)};for(let I of Xt.values()){let{x:O,z:W,r:_,carved:P,arms:N}=I;ce(g1(I),P?lt:xt),t(O,3.43,W,2*_,.16,2*_,ht),P&&m.corner(O,W,_,N);for(let[H,F]of[[-1,0],[1,2]])for(let[rt,it]of[[-1,3],[1,1]]){if(N[F]||N[it])continue;let nt=O+H*(_-.31),at=W+rt*(_-.31);P?m.column(nt,at,3.36,W<-175):(i(nt,1.73,at,.112,3.4,Q),t(nt,.15,at,.32,.28,.32,q))}}for(let I of ae.galleries){let{x:O,z:W,a:_,b:P,w:N,pavilion:H,carved:F,L:rt,trimStart:it,trimEnd:nt}=$h(I,Xt);if(rt<.56)continue;let at=Math.atan2(W-P,_-O),gt=(_+O)/2,wt=(P+W)/2;ce(m1({...I,x:O,z:W,a:_,b:P,L:rt,trimStart:it,trimEnd:nt}),F?lt:xt),t(gt,3.43,wt,rt+(it||nt?0:.04),.16,N*2+.37,ht,at),F&&m.segment(O,W,_,P,N,3.35,{blush:O%2>1});for(let dt of[-1,1]){let vt=(N+.11)*dt;t(gt+Math.sin(at)*vt,3.31,wt+Math.cos(at)*vt,rt+(it||nt?0:.23),.17,.22,Q,at)}if(rt<2.1)continue;let ut=Math.max(1,Math.ceil(rt/(H?2.8:5.7)));for(let dt=0;dt<=ut;dt++){let vt=(dt+.07)/(ut+.14),Ct=O+(_-O)*vt,It=W+(P-W)*vt;if(F||t(Ct,3.32,It,.17,.21,N*2+.38,et,at),dt%2===0&&dt!==ut&&rt>2.2){let Ot=1.77/rt;v(Ct+(_-O)*Ot,It+(P-W)*Ot,3.35)}for(let Ot of[-1,1]){let Dt=(N+.11)*Ot,de=O+(_-O)*vt+Math.sin(at)*Dt,le=W+(P-W)*vt+Math.cos(at)*Dt;F?m.column(de,le,3.39,W<-175):(i(de,1.73,le,.112,3.4,Q),t(de,.15,le,.32,.28,.32,q))}}}let ee=ae.umen,bt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),J=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),$=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Nt=r("#c59756",a,.69);for(let I of ae.walls.filter(O=>O.umen))re(I.x,I.z,I.a,I.b,8.52,I.d,0,bt),re(I.x,I.z,I.a,I.b,.64,I.d+.3,-.025,q),re(I.x,I.z,I.a,I.b,.115,I.d+.32,.62,X),re(I.x,I.z,I.a,I.b,.34,I.d+.4,8.43,Kt);for(let I of ee.portals){let O=I.axis==="z",W=O?ee.base.d:ee.wing.d,_=1.43,P=3.54,N=18,H=[],F=[],rt=[],it=(at,gt,wt)=>[I.x+(O?at:wt),gt,I.z+(O?wt:at)],nt=(at,gt,wt=!1)=>{let ut=H.length/3;for(let dt of at)H.push(...dt),rt.push(dt[O?0:2]/4.24,(wt?dt[O?2:0]:dt[1])/4.24);F.push(...gt?[ut,ut+2,ut+1,ut+1,ut+2,ut+3]:[ut,ut+1,ut+2,ut+1,ut+3,ut+2])};for(let at=0;at<N;at++){let gt=-_*Math.cos(Math.PI*at/N),wt=-_*Math.cos(Math.PI*(at+1)/N),ut=P+Math.sqrt(Math.max(0,_*_-gt*gt)),dt=P+Math.sqrt(Math.max(0,_*_-wt*wt)),vt=W*.5;for(let Ct of[-1,1])nt([it(gt,ut,Ct*vt),it(wt,dt,Ct*vt),it(gt,8.77,Ct*vt),it(wt,8.77,Ct*vt)],Ct<0===O);nt([it(gt,ut,-vt),it(wt,dt,-vt),it(gt,ut,vt),it(wt,dt,vt)],!O,!0)}s(H,F,bt,rt);for(let at of[-1,1]){let gt=at*(W*.5+.011);for(let dt of[-1,1]){let vt=I.x+(O?dt*1.57:gt),Ct=I.z+(O?gt:dt*1.57);t(vt,1.8,Ct,.28,3.54,O?.23:.33,J),t(vt,3.51,Ct,.39,.19,.39,X)}for(let dt=0;dt<15;dt++){let vt=(dt+.5)*Math.PI/15,Ct=_+.16,It=Ct*Math.cos(vt),Ot=P+Ct*Math.sin(vt),Dt=I.x+(O?It:gt),de=I.z+(O?gt:It);e(Dt,Ot,de,.312,.329,.205,dt===7?X:J,O?0:-Math.PI/2,u,0,vt)}let wt=I.z+(O?gt*1.027:0),ut=I.x+(O?0:gt*1.03);for(let dt of[-2.4,2.4])t(ut+(O?dt:0),3.49,wt+(O?0:dt),.35,.48,.35,Mt),t(ut+(O?dt:0),3.77,wt+(O?0:dt),.46,.079,.46,et)}d([I.x,I.z,O?0:Math.PI/2],{outer:!0,open:!0})}function mt(I,O,W,_,P,N=0,H=!1){let F=(nt,at)=>[I+Math.cos(N)*nt+Math.sin(N)*at,O-Math.sin(N)*nt+Math.cos(N)*at],rt=H?11:5,it=H?5.3:3.85;t(I,P+.1,O,W+.7,.21,_+.55,q,N),t(I,P+it+.035,O,W+.57,.21,_+.52,ht,N);for(let nt of[-1,1])for(let at=0;at<=rt;at++){let gt=(at/rt-.5)*W,[wt,ut]=F(gt,nt*_*.44);i(wt,P+it*.5,ut,H?.21:.16,it,$),t(wt,P+.17,ut,.66,.29,.66,X,N);let dt=nt*_*.453;if(at===0)for(let[vt,Ct]of[[it-.22,lt],[it+.105,Nt],[it+.28,et]]){let[It,Ot]=F(0,dt);t(It,P+vt,Ot,W+.47,.135,.32,Ct,N)}for(let vt of[-.22,.22]){let[Ct,It]=F(gt+vt,nt*(_*.45+.09));t(Ct,P+it-.38,It,.185,.34,.52,lt,N)}if(at%2===1&&at!==rt||!H&&at===2){let[vt,Ct]=F(gt+.77,nt*_*.44);t(vt,P+it-1.11,Ct,.32,.49,.32,Mt,N),t(vt,P+it-.815,Ct,.37,.09,.38,et,N)}}if(Ie(I,O,W,_,P+it+.31,H?2.36:1.55,Rt,N,!0),H){t(I,P+it+1.66,O,W*.82,1.68,_*.66,ot,N),Ie(I,O,W*.88,_*.73,P+it+2.42,2.19,Rt,N,!0);let[nt,at]=F(0,_*.47);t(nt,P+it-.52,at,4,.83,.31,lt,N),t(nt,P+it-.52,at+.17,3.44,.52,.06,Nt,N)}}mt(162,521,48.8,12.42,8.79,0,!0);for(let I of[122,202])mt(I,528,19.5,6.45,8.77,Math.PI/2),mt(I,543,12.1,10.48,8.77,0),Ie(I,543,10.2,8.8,14.4,1.8,Rt,Math.PI/2,!0);let Ft=ee.apron;for(let[I,O,W,_]of[[Ft.x0,529,Ft.x0,Ft.z1],[Ft.x1,529,Ft.x1,Ft.z1],[Ft.x0,Ft.z1,159.55,Ft.z1],[164.45,Ft.z1,Ft.x1,Ft.z1]])re(I,O,W,_,.56,.47,-.29,q);for(let I of[442.3,460.7]){let O=124;for(let W of ee.bridgeXs){let _=W===162?4.04:3.1;W-_>O&&V(O,I,W-_,I,.015),O=W+_}V(O,I,200,I,.015)}for(let I of[473,484,495,505])for(let O of[132.2,191.8])x(O,I);for(let I of ae.gates){if(I.monument==="umen"){let W=I.axis==="x"?Math.PI/2:0;for(let _ of[-1,1])for(let P of[-1,1])p([I.x,I.z,W,P],_,{...I,distance:I.axis==="x"?3.69:7.7});continue}let O=I.axis==="x"?Math.PI/2:0;if(g(I.x,I.z,O,I.connected,{id:I.id,label:I.label,requires:I.requires||[]}),I.id==="taihe-gate"||I.id==="inner-gate"){t(I.x,4.52,I.z,23.5,.27,5.6,et),Ie(I.x,I.z,22.9,5,4.68,1.85,Rt);for(let W of[-9,-5,5,9])i(I.x+W,2.24,I.z-1.48,.18,4.43,Q),t(I.x+W,3.55,I.z-1.5,.38,.48,.37,Mt)}if(I.perimeter){let W=I.axis==="x",_=W?13:15;Ie(I.x,I.z,_,7.2,12.25,2.1,Rt,O),t(I.x,7.699,I.z,W?5.55:_-.9,2.1,W?_-.9:5.55,ot);for(let P of[-1,1])for(let N of[-1,1]){let H=I.x+(W?N*2.83:P*5.28),F=I.z+(W?P*5.28:N*2.83);i(H,A+1.71,F,.22,3.45,Q)}}}for(let{x:I,z:O,face:W,id:_,kind:P}of ae.doors){let N=P==="royal"&&W==="s"&&_.endsWith(":principal")?{lateral:4.15,distance:2.05}:{};p([I,O+(W==="s"?.42:-.42),W==="s"?0:Math.PI,1],1,{id:_,...N,privateFacade:P==="ladies"||_?.startsWith("queen-mother")})}let At=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],_t=r("#586745",null,.94),Vt=r("#76625a",o,.9);function fe(I,O,W,_){i(I,W*.5,O,.026,W,_t);for(let P=0;P<5;P++){let N=P*Math.PI*.4;e(I+Math.cos(N)*_*.45,W+Math.sin(N)*_*.2,O+Math.sin(N)*_*.45,_*.49,_*.39,_*.47,At[P%3],N,U,.19,.11)}e(I,W,O,_*.26,_*.24,_*.27,X,0,U)}for(let I of ae.ladiesDecor.benches){let{x:O,z:W,w:_,d:P}=I;t(O,.49,W,_,.16,P+.18,X);for(let N of[-1,1])t(O+N*(_*.5-.34),.231,W,.43,.45,P,q)}for(let{x:I,z:O,kind:W,n:_}of ae.ladiesDecor.plots){if(W==="bamboo")for(let P=0;P<14;P++){let N=2.399*P,H=.21+1.63*Math.sqrt(P/14),F=I+Math.cos(N)*H,rt=O+Math.sin(N)*H*.77,it=1.86+P%5*.24;i(F,it*.5,rt,.038,it,_t);for(let nt=0;nt<4;nt++){let at=N+nt*1.73,gt=it*(.51+.115*nt);e(F+Math.cos(at)*.21,gt,rt+Math.sin(at)*.21,.56,.052,.18,_t,at,U,.12,.19)}}else if(W==="peony"||W==="pavilion")for(let P=0;P<10;P++){let N=2.399*P,H=.45+.21*P,F=I+Math.cos(N)*H,rt=O+Math.sin(N)*H*.67;e(F,.24,rt,.47,.45,.39,_t,N,U),fe(F,rt,.52+P%3*.07,.23)}if(W!=="pond")for(let P of[-1,1]){let N=I+P*2.85,H=O+1.93;i(N,.24,H,.29,.45,Vt),i(N,.45,H,.34,.11,q),fe(N,H,.79,.27)}}for(let[I,O]of ae.rockeries.entries()){let W=I%3===0?X:q;e(O.x,O.h*.42,O.z,O.r,O.h,O.r*.82,W,I*1.12,U,.19,.15);for(let _=0;_<3;_++){let P=I+_*2.39,N=O.r*(_*.16+.32);e(O.x+Math.cos(P)*O.r*.48,O.h*(.19+_*.105),O.z+Math.sin(P)*O.r*.42,N,O.h*(.47+_*.055),N*.77,W,P,U,.17,-.28)}}for(let[I,O]of ae.trees.entries())if(L.push([O.x,O.z,4.35*O.s+I%5*.24,I]),I%4===0)for(let W=0;W<3;W++){let _=W*2.39+I,P=.37+W*.29;e(O.x+Math.cos(_)*1.24,.15+P*.21,O.z+Math.sin(_)*1.24,P,.29+P*.3,P*.82,q,_,U,.19,.12)}for(let[I,O]of ae.lanterns)x(I,O);let Re=r("#99704f",a,.88),oe=r("#624634",a,.93),In=r("#95654b",o,.9),gn=r("#6c796d",o,.82),$i=r("#9a8b69",null,.94),wi=r("#665747",null,.92);function Xe(I,O,W,_=.84,P=.6,N=.53){t(I,W+N/2,O,_,N,P,Re);for(let H of[-1,1])t(I+H*_*.383,W+N*.51,O,.09,N+.04,P+.045,oe),t(I,W+N+.018,O+H*P*.37,_+.04,.047,.096,oe);for(let H of[-1,0,1])t(I+H*_*.21,W+N*.52,O+P*.501,.014,N*.92,.012,oe)}function Ei(I,O,W=1,_=In){let P=[.64,.81,.95,1,.95,.77,.48,.52];for(let N=0;N<P.length;N++)i(I,W*(.064+N*.113),O,P[N]*.32*W,.124*W,N===P.length-1?oe:_);i(I,W*.876,O,.122*W,.025,Yt)}function fi(I,O,W,_=.76){e(I,_*.38,O,_,_*.8,_*.8,$i,W,U,.1,.11),i(I,_*.71,O,.146*_,.11,wi)}function di(I,O,W,_){t(I,.52,O,W,.16,_,Ki);for(let P of[-1,1])t(I+P*(W*.5-.24),.232,O,.23,.47,_*.79,oe)}let Ki=r("#77543d",a,.81);function Js(I,O){t(I,.6,O,2.1,.19,1.18,Re),t(I,.45,O,.34,.19,1.68,oe);for(let W of[-1,1]){let _=O+W*.75;i(I,.44,_,.49,.14,oe,"z"),i(I,.44,_+W*.08,.37,.075,Re,"z");for(let P=0;P<6;P++)e(I,.44,_+W*.13,.065,.66,.067,oe,0,u,0,P*Math.PI/6);i(I,.44,_+W*.15,.107,.081,Nt,"z"),t(I+.93,.69,O+W*.34,2.85,.075,.09,oe)}Xe(I-.62,O,.71,.64,.56,.47)}for(let{kind:I,x:O,z:W}of ae.serviceProps)if(I==="cargo"||I==="food"){Xe(O-1.42,W-.59,0,1.17,.82,.62),Xe(O-.21,W-.52,0,.98,.79,.51),Xe(O-1.45,W-.59,.62,.75,.66,.47);for(let _=0;_<3;_++)fi(O+_*.56,W+.55,_*.71,.81-.07*_);I==="food"&&(Ei(O+1.6,W-.61,.91,gn),Ei(O+2.25,W-.47,.65),fi(O+1.6,W+.57,1.32,.68))}else if(I==="jar"){let _=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let P=0;P<_.length;P++){let[N,H,F]=_[P];Ei(O+N,W+H,F,P%3?In:gn)}for(let P of[-2.27,2.24])Xe(O+P,W+.65,0,.64,.61,.41)}else if(I==="cart")Js(O,W),fi(O-1.68,W+.71,.81,.79),fi(O-2.27,W+.63,.36,.78);else if(I==="records")di(O,W,3.8,1.01),Xe(O-1.13,W,.6,.84,.69,.32),Xe(O+.21,W,.6,.91,.72,.28),fi(O+1.18,W,.12,.58),t(O,.5,W-1.18,4.2,.15,.37,oe);else if(I==="timber"){for(let _=0;_<8;_++)t(O+_%2*.11,.22+Math.floor(_/2)*.135,W-1.04+_%2*.26,4.45,.133,.24,Re);for(let _ of[-1,1])t(O+_*1.45,.13,W-.88,.22,.21,.77,oe);di(O,W+.69,3.8,.66)}else if(I==="workbench"){di(O,W,4.65,.91),t(O-1.3,.65,W-.16,1.75,.083,.32,Re),Xe(O+.82,W,.61,.68,.54,.27);for(let _ of[-2.42,2.32])fi(O+_,W+.71,_,.72)}else di(O-.22,W-.59,4.4,.74),di(O-.22,W+.51,4.4,.74),Xe(O+2.5,W,0,.68,.58,.4);let Oi=r("#756345",null,.65,.38);for(let{x:I,z:O,r:W}of ae.formal.ritualObjects){t(I,.133,O,W*1.72,.24,W*1.71,X);for(let _=0;_<3;_++){let P=_*Math.PI*2/3;i(I+Math.cos(P)*W*.38,.396,O+Math.sin(P)*W*.38,.087,.52,Oi)}for(let _=0;_<7;_++){let P=.55+_*.118,N=W*(.44+.4*Math.sin(_/6*Math.PI*.66));i(I,P,O,N,.133,Oi)}i(I,1.345,O,W*.77,.125,Oi),i(I,1.426,O,W*.55,.079,Yt)}let _s=[];for(let I of ae.water){let{b:O,id:W}=I,_=O.x1-O.x0,P=O.z1-O.z0,N=(O.x0+O.x1)/2,H=(O.z0+O.z1)/2;if(W.endsWith(":pond")){let F=_/2,rt=P/2;Qt([O],[],-.57,Ut),_s.push(R(G,{x:N,z:H,rx:F,rz:rt,y:-.18,clusters:[[-F*.65,-rt*.54,.76,0],[F*.48,rt*.5,.69,1]],lanes:[[0,0,F*.57,rt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[it,nt,at,gt]of[[O.x0,O.z0,O.x1,O.z0],[O.x0,O.z1,O.x1,O.z1],[O.x0,O.z0,O.x0,O.z1],[O.x1,O.z0,O.x1,O.z1]])re(it,nt,at,gt,.13,.24,-.05,X)}else if(Qt([O],[],-.34,Ut),W==="bridges")for(let F of[O.z0,O.z1])re(O.x0,F,O.x1,F,.38,.32,-.28,q)}for(let[I,O,W,_]of ae.borderWater){let P=I===W,N=P?183:162;P?(re(I,O,W,N-2.38,.29,.45,-.04,q),re(W,N+2.38,W,_,.29,.45,-.04,q)):(re(I,O,N-2.38,_,.29,.45,-.04,q),re(N+2.38,_,W,_,.29,.45,-.04,q))}let{x0:Bi,x1:vs,z0:ys,z1:Ms}=ae.playable;for(let[I,O,W,_]of[[Bi,ys,vs,ys],[vs,ys,vs,Ms],[Bi,Ms,vs,Ms],[Bi,ys,Bi,Ms]]){re(I,O,W,_,.47,.59,-.04,q);let P=Math.ceil(Math.hypot(W-I,_-O)/8);for(let N=0;N<=P;N++){let H=N/P,F=I+(W-I)*H,rt=O+(_-O)*H;t(F,.33,rt,.52,.73,.52,X)}re(I,O,W,_,.095,.24,.68,X)}for(let{b:I,axis:O,overMoat:W,id:_}of ae.bridges){let P=(I.x0+I.x1)/2,N=(I.z0+I.z1)/2,H=I.x1-I.x0,F=I.z1-I.z0;t(P,-.17,N,H,.36,F,q),Qt([I],[],.023,B);for(let rt of[-1,1])if(O==="z"){let it=P+rt*(H*.5-.14),nt=_.startsWith("golden-water-");re(it,I.z0,it,I.z1,nt?.145:.12,nt?.24:.17,.57,X),nt&&re(it,I.z0,it,I.z1,.16,.28,.05,J);let at=W?Math.ceil(F/2.5):nt?11:7;for(let gt=0;gt<at;gt++){let wt=I.z0+(gt+.5)*F/at;t(it,.287,wt,nt?.26:.22,.58,nt?.24:.22,X),nt&&(t(it,.695,wt,.3,.15,.29,X),(gt===0||gt===at-1)&&(t(it,.52,wt,.39,1.05,.4,q),i(it,1.1,wt,.18,.2,X)))}}else{let it=N+rt*(F*.5-.13);re(I.x0,it,I.x1,it,.12,.17,.57,X);let nt=W?Math.ceil(H/2.5):7;for(let at=0;at<nt;at++)t(I.x0+(at+.5)*H/nt,.28,it,.22,.57,.22,X)}}return _s}var _1={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function v1(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<_1.z0||t>_1.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function LM(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var gs=(n,t={})=>new vr({color:n,roughness:.84,...t});function zr(n,t,e,i){let s=new Ze;return s.setIndex(t),s.setAttribute("position",new me(n,3)),i&&s.setAttribute("color",new me(i,3)),s.computeVertexNormals(),new be(s,e)}function y1(n={}){let t=new On,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new ue(n.base??"#f4dec2"),c=new ue(n.spots??"#e57432"),l=new ue("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[m,p,C]=e[x],M=v/o*Math.PI*2;i.push(m,Math.cos(M)*p,Math.sin(M)*C);let S=4;for(let[L,U,E,b]of u){let B=Math.atan2(Math.sin(M-U),Math.cos(M-U));S=Math.min(S,Math.hypot((m-L)/E,B/b)+Math.sin(M*7+m*51)*.066+Math.cos(M*4-m*28)*.06)}let G=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(m*193+Math.sin(M*7)*.49)*Math.sin(M*51+m*66);if(G.multiplyScalar(.98+.053*R),m>.19&&m<.25&&Math.cos(M)>.94&&G.lerp(l,.2),r.push(G.r,G.g,G.b),x){let L=(x-1)*o+v,U=(x-1)*o+(v+1)%o;s.push(L,L+o,U,U,L+o,U+o)}}let f=zr(i,s,gs("#fff",{vertexColors:!0,side:hn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let g=gs("#d6a177",{side:hn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),d=new On;d.position.x=-.37,d.add(zr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(d);for(let x of[-1,1]){let v=zr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(v);let m=new be(new qi(.016,10,7),gs("#31211d",{roughness:.57}));m.position.set(.248,.038,x*.081),t.add(m)}return t.add(zr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:d}}function M1(n,t,e){let i=new On,s=[],r=[],o=[],a=.21,c=60,l=10,u=new ue(e%2?"#3e623d":"#557747"),f=new ue("#87a36e"),g=new ue("#7d7250"),d=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let m=x/l,p=t+a+d*v/c,C=n*m*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),M=.004+.012*m*m*Math.sin(v*.25)-.004*m;s.push(Math.cos(p)*C,M,Math.sin(p)*C);let S=u.clone().lerp(g,m**8*.27),G=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+m*.47)),30)*(.4+m*.6);if(S.lerp(f,G*.27+Math.sin(v*.3+m*7)**2*.093),o.push(S.r,S.g,S.b),x&&v){let R=x*(c+1)+v,L=(x-1)*(c+1)+v;r.push(L-1,L,R-1,L,R,R-1)}}return i.add(zr(s,r,gs("#fff",{vertexColors:!0,side:hn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function S1(n="#d68698"){let t=new On,e=new On,i=gs("#fff",{vertexColors:!0,side:hn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=gs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new be(new qi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,f=.018+.009*(l%3),g=new be(new qi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*f,.067+.004*(l%3),Math.cos(u)*f),e.add(g)}let o=new ue("#f6e5cb"),a=new ue(n),c=new ue("#e9b69f");for(let[l,u,f,g,d]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],m=[];for(let M=0;M<l;M++){let S=d+M/l*Math.PI*2+.046*Math.sin(M*2.3),G=x.length/3,R=Math.cos(S),L=Math.sin(S),U=1+.088*Math.sin(M*2.41);for(let E=0;E<=12;E++){let b=E/12,B=.025+u*b*U,q=f*(.036+.964*Math.sin(Math.PI*b)**.73);for(let X=0;X<=6;X++){let j=X/6*2-1,ot=.017+g*b**1.18+j*j*.021*Math.sin(b*Math.PI)-.017*Math.pow(b,6);x.push(R*B-L*q*j,ot,L*B+R*q*j);let Q=Math.exp(-j*j*62)*.07,xt=o.clone().lerp(c,(1-b)**3*.52).lerp(a,.06+.4*Math.pow(b,2.1)+Math.abs(j)**3*.25+Q);if(m.push(xt.r,xt.g,xt.b),E&&X){let et=G+E*7+X,ht=et-7;v.push(ht-1,ht,et-1,ht,et,et-1)}}}}e.add(zr(x,v,i,m))}return t.add(e),t}function zM(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new Rn(i);o.colorSpace=Ne,o.minFilter=Zi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,f,g],d)=>{let x=new be(new Xn(f,g),new Wn({map:o,color:d%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(d-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(u?0:Math.sin(l*.00115+f*.79)*.022)}}function b1(n,t,e,i,s,r,o){let a=new be(t(),gs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new be(t(),gs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function w1(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;b1(n,()=>new Xn(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=zM(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([d,x,v,m],p)=>{let C=M1(v,m,p);return C.position.set(d,o+.012,x),n.add(C),C}),u=S1();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:f,tail:g}=y1();return n.add(f),d=>{let x=d===null,v=d??0,m=LM(v,x);f.position.set(m.x,m.y,m.z),f.rotation.y=m.yaw,g.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let p=0;p<l.length;p++)l[p].position.y=o+.013+(x?0:Math.sin(v*.0012+p)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function Qh(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:f}=t;b1(n,()=>{let R=l?new Oa(1,72):new Xn(2,2);return R.scale(o,a,1),R},s,r,c,e,i);let d=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[R,L]of d)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<d.length;R++){let L=2*R,U=2*((R+1)%d.length);v.push(L,L+1,U,U,L+1,U+1)}let m=zr(x,v,gs("#3c4642",{side:hn,emissive:"#122326",emissiveIntensity:.31}));n.add(m);let p=[],C=[],M=[];for(let[R,L]of u.entries()){let[U,E,b,B]=L;for(let[X,j]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ot,Q,xt]=j,et=M1(xt*b,1.3*(R+X),R+X);et.position.set(s+U+ot*b,c+.012,r+E+Q*b),n.add(et),p.push(et)}let q=S1(B);q.scale.setScalar(b),q.position.set(s+U,c+.035,r+E),n.add(q),C.push(q)}let S=new qa(.91,1,44);for(let[R,L]of f.entries()){let U=y1(R%2?{base:"#e4b466",spots:"#c75d38"}:{});U.fish.scale.setScalar(L[4]),n.add(U.fish);let E=new be(S,new Wn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:hn}));E.rotation.x=-Math.PI*.5,E.position.y=c+.005,E.renderOrder=2,n.add(E),M.push({...U,lane:L,wake:E})}let G=!1;return(R,L=s,U=r)=>{if(G&&Math.hypot(L-s,U-r)>34)return;G=!0;let E=R===null,b=R??0;for(let[B,{fish:q,tail:X,wake:j,lane:ot}]of M.entries()){let[Q,xt,et,ht,St,Rt,Zt]=ot,Yt=Rt+b*Zt,lt=Math.cos(Yt),Mt=Math.sin(Yt);q.position.set(s+Q+et*lt,c-.133+Math.sin(Yt*2)*.012,r+xt+ht*Mt),q.rotation.y=Math.atan2(-ht*lt,-et*Mt),X.rotation.y=E?.08:Math.sin(b*.0069+B*1.1)*.29;let Gt=(b*7e-4+B*.37)%1;j.position.x=q.position.x,j.position.z=q.position.z,j.scale.setScalar((.12+.22*Gt)*St),j.material.opacity=(1-Gt)*.19}for(let[B,q]of p.entries())q.position.y=c+.013+(E?0:Math.sin(b*.0012+B)*.005);for(let[B,q]of C.entries())q.position.y=c+.035+(E?0:Math.sin(b*.00135+B*.7)*.006)}}var mn=n=>document.getElementById(n),xs=mn("view"),Gn=mn("walk"),Dr=mn("guide"),ui=mn("stick"),Md=mn("portal"),E1=mn("enter"),Uo=matchMedia("(prefers-reduced-motion: reduce)").matches,Mn;try{Mn=new Yh({canvas:xs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{mn("unsupported").hidden=!1,mn("controls").hidden=!0,mn("help").hidden=!0,ui.style.display="none"}if(Mn)try{DM()}catch(n){mn("unsupported").hidden=!1,mn("controls").hidden=!0,mn("help").hidden=!0,ui.style.display="none",console.error(n)}function DM(){let n=new Ua;n.background=new ue("#425064"),n.fog=new Da("#425064",.0265);let t=new Cn(65,1,.065,70);t.rotation.order="YXZ",Mn.outputColorSpace=Ne,Mn.toneMapping=ah,Mn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(Mn.shadowMap.enabled=!0,Mn.shadowMap.type=Ql);let i=()=>{let h=Gn.clientWidth,y=Gn.clientHeight;!h||!y||(t.aspect=h/y,t.fov=h<y?74:61,t.updateProjectionMatrix(),Mn.setPixelRatio(Math.min(devicePixelRatio,h<y?1.5:1.55)),Mn.setSize(h,y,!1))};addEventListener("resize",i),i();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let y=document.createElement("canvas");y.width=y.height=256;let w=y.getContext("2d");if(h==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let z=0;z<520;z++){let D=s(z)*256,k=s(z+100)*256;w.strokeStyle=z%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+s(z+65)*1.25,w.beginPath(),w.moveTo(D,k),w.bezierCurveTo(D-3,k+50,D+4,k+125,D-1,k+210),w.stroke()}for(let z=0;z<3800;z++)w.fillStyle=z%2?"#25140b0d":"#fff0c20c",w.fillRect(s(z+1e3)*256,s(z+1943)*256,s(z+19)*5+1,s(z+83)*2+1)}else if(h==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let z=0;z<7e3;z++){let D=s(z+583)*.1;w.fillStyle=z%2?"rgba(25,27,34,"+D+")":"rgba(255,235,204,"+D+")";let k=1+s(z+443)*5;w.fillRect(s(z+1e3)*256,s(z+1943)*256,k,k*.77)}for(let z=0;z<14;z++){let D=w.createRadialGradient(s(z+14)*256,s(z+21)*256,0,s(z+14)*256,s(z+21)*256,45);D.addColorStop(0,z%2?"#f7dab821":"#181f2a2a"),D.addColorStop(1,"#71666f00"),w.fillStyle=D,w.fillRect(0,0,256,256)}}else{let z=w.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),z.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),z.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),w.fillStyle=z,w.fillRect(0,0,256,256)}let T=new Rn(y);return T.colorSpace=Ne,T.wrapS=T.wrapT=Mi,T.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy()),T}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Mr,f=0;Gn.dataset.artCount="0";function g(){e&&(Mn.shadowMap.needsUpdate=!0),Gn.dataset.artCount=String(++f)}function d(h,y,{bump:w=0,repeatX:T=1,repeatY:z=1}={}){return u.load("textures/"+h,D=>{D.colorSpace=Ne,D.wrapS=D.wrapT=Mi,D.repeat.set(T,z),D.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());for(let k of y)k.map=D,w>0&&(k.bumpMap=D,k.bumpScale=w),k.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let y=h.getContext("2d"),w=y.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),y.fillStyle=w,y.fillRect(0,0,128,256);for(let z=0;z<3900;z++)y.fillStyle=z%3?"#5e3a221d":"#fff4d818",y.fillRect(s(z+700)*128,s(z+21)*256,.6+s(z+38)*1.3,1+s(z+447)*5);let T=new Rn(h);return T.colorSpace=Ne,T.wrapS=Mi,T}let v=document.createElement("canvas");v.width=1024,v.height=512;let m=v.getContext("2d"),p=m.createLinearGradient(0,0,0,512);for(let[h,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])p.addColorStop(h,y);m.fillStyle=p,m.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let y=s(h+518)*1024,w=165+s(h+701)*100,T=12+s(h+629)*84,z=m.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),z.addColorStop(1,"#51596400"),m.save(),m.translate(y,w),m.scale(T,3+s(h+859)*7),m.fillStyle=z,m.fillRect(-1,-1,2,2),m.restore()}let C=new Rn(v);C.colorSpace=Ne,C.mapping=Eo,n.background=C;let M=(h,y=null,w=.76,T=0,z={})=>new vr({color:h,map:y,roughness:w,metalness:T,...z}),S=M("#d6b3ab",o,.47),G=M("#e0b7a0",o,.54),R=M("#66504a",o,.57),L=M("#d7b092",o,.49),U=M("#58483b",o,.61),E=M("#91735b",o,.59),b=M("#427575",o,.73),B=M("#3d515e",o),q=M("#748d6a",o,.75),X=M("#cf9849",null,.51,.32),j=M("#5d513d",null,.44,.49),ot=M("#c4bcb0",a,.73),Q=M("#9f9690",a,.74),xt=M("#8e7770",a,.89),et=document.createElement("canvas");et.width=et.height=512;let ht=et.getContext("2d");ht.fillStyle="#a5a29a",ht.fillRect(0,0,512,512),ht.globalAlpha=.34,ht.drawImage(a.image,0,0,512,512),ht.globalAlpha=1;for(let h=0;h<24;h++){let y=s(h+307)*512,w=s(h+408)*512,T=22+s(h+587)*65,z=ht.createRadialGradient(y,w,0,y,w,T);z.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),z.addColorStop(1,"#00000000"),ht.fillStyle=z,ht.fillRect(y-T,w-T,T*2,T*2)}for(let h=0;h<4;h++){let y=h*128,w=h%2?128:0;for(let T=-1;T<2;T++){let z=T*256+w,D=h*2+(T+2)%2+2e3;ht.fillStyle=s(D)>.5?"#d9d3c712":"#635f5816",ht.fillRect(z,y,256,128),ht.fillStyle="#46423b34",ht.fillRect(z,y,256,2),ht.fillRect(z,y,2,128),ht.fillStyle="#e7ded124",ht.fillRect(z,y+2,256,1),ht.fillRect(z+2,y,1,128)}}let St=new Rn(et);St.colorSpace=Ne,St.wrapS=St.wrapT=Mi,St.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());let Rt=M("#c6c1b6",St,.94),Zt=M("#bcb7aa",St,.92),Yt=[],lt=[];function Mt(h,y,w=Rt,T=null){let z=new Ze,D=T||[];if(!T)for(let tt=0;tt<h.length;tt+=3)D.push(h[tt]/4.24,-h[tt+2]/4.24);z.setIndex(y),z.setAttribute("position",new me(h,3)),z.setAttribute("uv",new me(D,2)),z.computeVertexNormals();let k=new be(z,w);k.receiveShadow=e,n.add(k)}function Gt(){let h=[],y=[];for(let w of lc(Yt,lt)){let T=h.length/3,z=.004;h.push(w.x0,z,w.z0,w.x0,z,w.z1,w.x1,z,w.z0,w.x1,z,w.z1),y.push(T,T+1,T+2,T+1,T+3,T+2)}Mt(h,y)}function Pt(h,y){let w=[],T=[];for(let D=0;D<=32;D++){let k=h.x0+(h.x1-h.x0)*D/32,tt=(h.z0+h.z1)/2,Y=y(k,tt)+.032;if(w.push(k,Y,h.z0,k,Y,h.z1),D){let ct=D*2;T.push(ct-2,ct-1,ct,ct-1,ct+1,ct)}}Mt(w,T,Zt)}let Ut=M("#777878",a,.84),Qt=M("#777d80",a,.86),Wt=document.createElement("canvas");Wt.width=Wt.height=256;let he=Wt.getContext("2d");he.fillStyle="#46533b",he.fillRect(0,0,256,256);for(let h=0;h<26;h++){let y=s(h+871)*256,w=s(h+187)*256,T=21+s(h+31)*26,z=he.createRadialGradient(y,w,0,y,w,T);z.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),z.addColorStop(1,"#0000"),he.fillStyle=z,he.fillRect(y-T,w-T,T*2,T*2)}for(let h=0;h<3600;h++){let y=s(h+100)*256,w=s(h+1387)*256;he.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],he.lineWidth=.6+s(h+57)*.8,he.beginPath(),he.moveTo(y,w),he.lineTo(y+s(h+11)*3-1.6,w+s(h+576)*3.9),he.stroke()}let ve=new Rn(Wt);ve.colorSpace=Ne,ve.wrapS=ve.wrapT=Mi,ve.repeat.set(3.1,2.4),ve.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy());let xe=M("#aab78e",ve,1),Z=x(),re=M("#b9a184",Z,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:Z}),Pe=M("#e9c78e",Z,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:Z}),Ee=M("#f3d9b8",null,.52,.09),$t=M("#f4d0a6",null,.62,.08),ge=M("#e5b97c",null,.53,.13);d("lacquer.webp",[S,G,L],{bump:.02}),d("stone.webp",[ot,Q],{bump:.019}),d("plaster.webp",[xt],{bump:.014}),d("filigree.webp",[Ee,ge,$t],{bump:.01});let te=M("#843a2b",null,.88),_e=M("#813d42",o,.88),Ie=M("#af8852",null,.62,.18),V=M("#343e46",null,.83),A=M("#6e6445",null,.79),st=new Vs(1,1,1),yt=new ci(1,1,1,16),Et=new qi(1,16,10),pt=new Xn(1,1),Kt=new ci(.226,.315,1,6),zt=new ci(.245,.224,1,6),Jt=new ci(.208,.177,.455,6),jt=[],Tt=[],Xt=[],ce=[],ee=[];function bt(h,y,w,T,z,D,k,tt=0,Y=st,ct=0,ft=0){jt.push({x:h,y,z:w,w:T,h:z,d:D,m:k,rot:tt,g:Y,rx:ct,rz:ft})}function J(...h){bt(...h)}function $(h,y,w,T,z,D,k="y"){bt(h,y,w,T,z,T,D,0,yt,k==="z"?Math.PI/2:0,k==="x"?Math.PI/2:0)}function Nt(h,y,w){let[T,z,D]=h;return[T+Math.cos(D)*y+Math.sin(D)*w,z-Math.sin(D)*y+Math.cos(D)*w]}function mt(h,y,w,T,z,D,k,tt,Y=0){let[ct,ft]=Nt(h,y,T);J(ct,w,ft,z,D,k,tt,h[2]+Y)}function Ft(h,y,w,T,z,D,k=0){let tt=new be(new Za(T,z,5,20),D);return tt.position.set(h,y,w),tt.rotation.y=k,n.add(tt),tt}function At(h,y,w,T,z,D=!1,k=1,tt=0){let Y=new Wn({map:z,transparent:!0,opacity:D?.37:.56,color:D?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...D?{blending:wo}:{}}),ct=new be(pt,Y);ct.position.set(h,y,w),ct.rotation.x=-Math.PI/2,ct.rotation.z=tt,ct.scale.set(T*k,T,1),ct.renderOrder=D?2:1,n.add(ct)}function _t(h,y,w=4.03){J(h,.119,y,.66,.23,.66,Q),J(h,.255,y,.57,.1,.57,ot),$(h,.385,y,.268,.17,j),$(h,2.1,y,.223,3.54,S),$(h,3.78,y,.238,.14,L),J(h,3.98,y,.67,.26,.67,G);for(let[T,z,D]of[[.78,4.12,b],[.63,4.23,q],[.87,4.32,R]])J(h,z,y,T,.12,T,D);At(h,.014,y,1.42,l),$(h,.422,y,.252,.04,X),$(h,3.719,y,.253,.034,X);for(let T of[.552,3.64]){let z=new be(new ci(.226,.226,.143,23,1,!0),Ee);z.position.set(h,T,y),n.add(z)}}function Vt(h,y,w,T,z=!0){let D=Math.min(.072,y*.092,w*.095),k=D*.72;z&&mt(h,0,T+w/2,.055,y,w,.05,re);for(let Y of[T,T+w])mt(h,0,Y,0,y+D,.072,.097,R),mt(h,0,Y,-.054,y-D,.012,.014,ge);for(let Y of[-1,1])mt(h,Y*y*.5,T+w*.5,0,D,w,.096,L),mt(h,Y*y*.5,T+w*.5,-.053,D*.19,w-.07,.014,ge);let tt=y>1.75?7:y>1.04?5:3;for(let Y=1;Y<=tt;Y++){let ct=y*(Y/(tt+1)-.5);mt(h,ct,T+w*.5,0,k*.58,w-.066,.059,L)}for(let Y of[.205,.795])mt(h,0,T+w*Y,-.013,y-D,k*.7,.091,R)}let fe=f1({block:bt,surface:M,wood:o}),Re=h1({box:J,block:bt,cyl:$,surface:M,wood:o,stone:a,boxG:st});function oe(h,y,w){fe(h,y,3.98),At(h-.12,.022,y,3.52,c,!0,.86)}function In(h,y,w){let z=w*.77;$(h,3.88,y,.015,.55,j),bt(h,3.14+.3,y,1,.125,1,R,.26,Kt),bt(h,3.14-.265,y,.91,.086,.91,R,.26,zt);let D=new be(Jt,Pe.clone());D.position.set(h,3.14,y),D.rotation.y=.26,n.add(D),Tt.push([D,z]),bt(h,3.14+.215,y,1.02,.049,1.02,Ie,.26,zt),bt(h,3.14-.224,y,.87,.037,.87,Ie,.26,zt);for(let tt=0;tt<6;tt++){let Y=tt*Math.PI/3+.26;$(h+Math.sin(Y)*.214,3.14,y+Math.cos(Y)*.214,.014,.47,L)}$(h,3.14+.39,y,.065,.09,Ie),$(h,3.14-.34,y,.052,.09,Ie),$(h,3.14-.43,y,.034,.14,te),$(h,3.14-.545,y,.031,.13,_e),$(h,3.14-.625,y,.023,.079,Ie);let k=new be(new Xn(1.09,1.09),new Wn({map:c,transparent:!0,opacity:.27,blending:wo,depthWrite:!1}));k.position.set(h,3.14,y),n.add(k),Tt.push([k,z,!0]),At(h-.12,.022,y,3.72,c,!0,.86)}function gn(h,y,w,T=!1){for(let[z,D,k]of[[3.89,.13,X],[4.01,.26,R],[4.17,.102,b],[4.26,.085,q],[4.39,.2,S]])J(h,z,y,T?w:D,.1,T?D:w,k);for(let z of[-1,1]){let D=z*.137;J(h+(T?0:D),4.082,y+(T?D:0),T?w-.16:.035,.194,T?.035:w-.16,Ee),J(h+(T?0:D*1.12),4.225,y+(T?D*1.12:0),T?w-.16:.022,.048,T?.022:w-.16,ge)}}function $i(h,y={}){let{outer:w=!1}=y;ae.thresholds.find(k=>Math.hypot(h[0]-k.x,h[1]-k.z)<.09)&&(y={...y,open:!0});let z=jp(h,y,I(h[0],h[1])),D=w?S:L;for(let k of[-1,1])mt(h,k*1.41,1.77,0,.2,3.54,.34,D),mt(h,k*1.41,.2,0,.37,.31,.39,Q);mt(h,0,3.38,0,3.03,.22,.41,D),mt(h,0,3.54,0,3.26,.145,.49,X),mt(h,0,3.71,0,3.3,.155,.48,b),mt(h,0,.065,0,2.64,.12,.43,E),vs(h,z)}J(0,-.17,-2.61,4.52,.27,24.76,Ut),J(5.22,-.171,-12.95,10.48,.27,4.57,Ut),Yt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),J(-2.27,.005,-2.64,.13,.025,24.5,Qt),J(2.27,.005,-.59,.13,.025,20.56,Qt),J(4.1,.005,-15.19,12.76,.025,.13,Qt),J(6.34,.005,-10.71,8.2,.025,.13,Qt);let wi=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of wi)_t(-2.2,h),h>=-9.08&&_t(2.2,h);_t(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])_t(h,-15.18),h>2.2&&_t(h,-10.73);for(let h=0;h<wi.length-1;h++){let y=(wi[h]+wi[h+1])/2,w=wi[h]-wi[h+1];if(J(-2.32,1.88,y,.19,3.7,w,xt),J(-2.31,4.082,y,.2,.727,w,R),J(-2.19,.47,y,.11,.73,w-.19,S),J(-2.15,.85,y,.13,.1,w-.28,L),Vt([-2.16,y,-Math.PI/2],w-.62,1.88,1.04,!0),J(-2.086,3.112,y,.077,.32,w-.37,Ee),J(-2.082,3.289,y,.067,.039,w-.34,X),At(-.65,.018,y+.035,3.1,c,!0,1.06,.08),gn(-2.16,y,w),y>-10.4){gn(2.16,y,w),J(2.21,.5,y,.22,.11,w-.3,L),J(2.21,.14,y,.22,.12,w-.28,Q);for(let T=-2;T<=2;T++)J(2.21,.34,y+T*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let y=h<-14?2.16:2.28,w=10.14;for(let T=0;T<3;T++){let z=y+(w-y)*T/3,D=y+(w-y)*(T+1)/3,k=(z+D)/2,tt=D-z;if(gn(k,h,tt,!0),h<-14)J(k,1.9,h,tt,3.72,.17,xt),J(k,.44,h,tt-.2,.72,.15,S),Vt([k,h+.17,Math.PI],tt-.58,1.78,1.04,!0);else{J(k,.51,h,tt-.24,.12,.24,L),J(k,.12,h,tt-.27,.12,.22,Q);for(let Y=-2;Y<=2;Y++)J(k+Y*.43,.33,h,.083,.32,.083,R)}}}J(0,1.84,-15.22,4.51,3.68,.22,xt),Vt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),J(0,4.054,-15.16,4.51,.79,.18,R),J(0,3.814,-15.03,4.22,.216,.104,Ee),J(0,3.971,-14.99,4.43,.04,.06,X);for(let h of[-1,1])J(h*1.8,1.67,9.47,.94,3.34,.2,S),J(h*1.43,1.65,10.1,.19,3.3,1.34,L);J(0,3.9,9.47,4.51,1.46,.2,R),J(0,-.074,10.16,2.88,.15,1.52,Ut),J(0,3.33,10.16,2.88,.17,1.52,L),J(0,1.64,10.94,2.89,3.31,.16,R),Vt([0,10.79,0],2.42,1.78,1.03,!0);let Xe=[],Ei=new Map,fi=new Set,di=r1(n,t,Gn),Ki=[],Js=a1(Ki,ua);function Oi(h,y){let w=is.court;return h>w.x0+.1&&h<w.x1-.1&&y>w.z0+.1&&y<w.z1-.1||ae.ladies.some(({b:T})=>h>T.x0+.1&&h<T.x1-.1&&y>T.z0+.1&&y<T.z1-.1)||ae.courts.some(({id:T,b:z})=>T==="queen-mother"&&h>z.x0+.1&&h<z.x1-.1&&y>z.z0+.1&&y<z.z1-.1)}function _s(h,y,w,T,z,D,k){return y<3&&Oi(h,w)||!di.add(h,y,w,T,z,D,k)?null:(Ki.push([h,y,w]),[h,w])}function Bi(h,y,w={}){let T=Q0(w);if(!T)return null;let z=T==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(w.id||"")?-h[3]:h[3],D=String(w.id||h.slice(0,2).join(",")),[k,tt]=Nt(h,y*(w.lateral??1.93),z*(w.distance??(w.perimeter?3.15:.78))),[Y,ct]=o1(D,y,k,tt);return _s(Y,w.y??ua(Y,ct,!1),ct,h[2]+(z<0?Math.PI:0),T,D,y)}function vs(h,y){if(fi.has(y.id))return;fi.add(y.id);let w=new On,T=[],z=[],D=[];w.position.set(y.x,0,y.z),w.rotation.y=h[2];let k=(tt,Y,ct,ft,Lt,Bt,Ht,pe)=>{let Me=new _n;Me.position.set(Y,ct,ft),Me.scale.set(Lt,Bt,Ht),tt.add(Me);let ye=ae.gates.some(Jn=>Jn.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",Tn=pe.id+"|"+ye,dn=Ei.get(Tn);dn||(dn={mat:pe,parts:[],mesh:null},Ei.set(Tn,dn));let Zn={node:Me,batch:dn,i:dn.parts.length};dn.parts.push(Zn),D.push(Zn)};for(let tt of[-1,1]){let Y=new On;Y.position.x=tt*1.28,w.add(Y),T.push({pivot:Y,side:tt});let ct=-tt*.64;k(Y,ct,1.657,0,1.267,2.994,.119,S),y.portal&&tt===1&&k(Y,-1.279,1.657,0,.061,2.994,.142,L);for(let ft of[-1,1]){let Lt=ft*.068;k(Y,ct,1,Lt,1.046,1.015,.026,L),k(Y,ct,2.43,Lt,1.046,1.007,.026,L);for(let Bt of[1.5,1.69,2.92])k(Y,ct,Bt,Lt,1.206,.047,.081,R);for(let Bt of[-1,1])k(Y,ct+Bt*.503,2.43,Lt,.031,1.02,.051,ge),k(Y,ct+Bt*.491,1,Lt,.025,.99,.047,E);for(let Bt of[-.31,0,.31])k(Y,ct+Bt,2.43,Lt,.031,.896,.051,R);k(Y,-tt*1.03,1.387,Lt,.126,.163,.052,Ie),k(Y,-tt*1.036,1.347,ft*.107,.059,.071,.047,j)}}if(y.guardSide&&y.monument!=="umen")for(let tt of y.pair?[-1,1]:[1]){let Y=Bi([...h,y.guardSide],tt,y);Y&&z.push(Y)}w.updateMatrixWorld(!0),Xe.push({gate:y,group:w,parts:D,angle:h[2],hinges:T,guards:z,open:0,waiting:!1,swing:1,access:"unbuilt"})}function ys(){for(let h of Ei.values()){let y=new _o(st,h.mat,h.parts.length);for(let w of h.parts)y.setMatrixAt(w.i,w.node.matrixWorld);y.receiveShadow=e,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,h.mesh=y,n.add(y)}}function Ms(h){for(let{pivot:y,side:w}of h.hinges)y.rotation.y=w*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:y,batch:w,i:T}of h.parts)w.mesh.setMatrixAt(T,y.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0}function I(h,y){return is.gates.find(w=>Math.hypot(h-w.x,y-w.z)<.15)||ae.gates.find(w=>Math.hypot(h-w.x,y-w.z)<.1)||ae.thresholds.filter(w=>Math.hypot(h-w.x,y-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function O(h,y,w,T=!1){for(let z of Xe){if(!z.open&&!z.waiting&&Math.abs(z.gate.x-h)>4.4&&z.access!=="portal"||!z.open&&!z.waiting&&Math.abs(z.gate.z-y)>4.4&&z.access!=="portal")continue;let D=Kc(h,y,z.gate,z.waiting),k=z.access==="open"&&(D.near||!D.clear&&z.open>.55);if(k&&!z.waiting&&z.open<.02){let Y=(h-z.gate.x)*Math.sin(z.angle)+(y-z.gate.z)*Math.cos(z.angle);z.swing=z.gate.id==="cabinet"||Y<=0?1:-1}z.waiting=k;let tt=Jp(z.open,k,w,Uo||T);z.open!==tt&&(z.open=tt,Ms(z))}}function W(h,y){return Xe.every(w=>{let T=w.gate;if(Math.abs(T.x-h)>3.2||Math.abs(T.z-y)>3.2)return!0;let z=Kc(h,y,T);return(T.id==="cross"||T.id==="screen")&&Math.abs(z.along)<.19&&Math.abs(z.cross)>1.23&&Math.abs(z.cross)<is.w+.06?!1:w.access==="open"&&w.open>=.78||z.clear})}$i([0,9.3,0]),$i([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])oe(-.1,h,h+8);oe(4.3,-12.95,6),oe(8.35,-12.95,7);let _=M("#625e57",o,.86),P=M("#536a69",o,.86);function N(h,y,w,T,z,D=!1){if(T<.33||z<.44)return;let k=(Y,ct,ft,Lt,Bt,Ht,pe=0)=>J(h+(D?ct:Y),w+pe,y+(D?Y:ct),D?Bt:Lt,ft,D?Lt:Bt,Ht);k(0,0,.048,z*.64,T,_);for(let Y of[-1,1])k(Y*z*.33,0,.071,.085,T,P,-.014),k(Y*z*.371,0,.094,.035,T,ge,-.022);let tt=Math.max(1,Math.floor(T/2.8));for(let Y=0;Y<tt;Y++){let ct=(Y+.5)*T/tt-T*.5;k(0,ct,.088,z*.71,.175,R,-.017),k(0,ct,.096,z*.59,.047,P,-.021)}}J(0,4.56,-2.66,4.7,.26,24.8,R),J(6.26,4.56,-12.95,8.1,.26,4.6,R),N(0,-2.57,4.404,23.72,4.4),N(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let y=9.18-.714*h;J(0,4.35,y,4.66,.136,.105,h%4===0?b:E),h%4===0&&J(0,4.22,y,4.68,.07,.25,R)}for(let h=0;h<12;h++){let y=2.24+h*.707;J(y,4.35,-12.95,.1,.133,4.64,h%4===0?b:E),h%4===0&&J(y,4.24,-12.95,.19,.09,4.56,R)}let H=M("#737d81",a);d("stone.webp",[H],{bump:.012,repeatX:8,repeatY:8}),J(6.8,-.52,3.6,8.9,.61,20.5,H),J(6.77,-.534,-8.7,8.91,.54,4.35,H);let F=M("#aeaa9b",a,.61),rt=M("#686c6c",a,.8),it=document.createElement("canvas");it.width=256,it.height=128;let nt=it.getContext("2d"),at=nt.createLinearGradient(0,0,256,128);at.addColorStop(0,"#1c3032"),at.addColorStop(.52,"#304448"),at.addColorStop(1,"#243c40"),nt.fillStyle=at,nt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let y=s(h+4)*256,w=s(h+25)*128,T=6+s(h+378)*26;nt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",nt.lineWidth=.25+s(h+51)*.65,nt.beginPath(),nt.moveTo(y,w),nt.quadraticCurveTo(y+T*.6,w+1.6,y+T,w-.47),nt.stroke()}let gt=new Rn(it);gt.colorSpace=Ne,gt.wrapS=gt.wrapT=Mi,gt.repeat.set(2.2,1.8);let wt=(h,y,w,T)=>J((h.x0+h.x1)*.5,y,(h.z0+h.z1)*.5,h.x1-h.x0,w,h.z1-h.z0,T),ut=ln.bounds,dt=ln.pool,vt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...vt,x1:dt.x0},{...vt,x0:dt.x1},{x0:dt.x0,x1:dt.x1,z0:vt.z0,z1:dt.z0},{x0:dt.x0,x1:dt.x1,z0:dt.z1,z1:vt.z1}])wt(h,-.34,.34,H);Yt.push(ut),lt.push(dt,...ln.lawns);for(let h of ln.lawns)wt(h,-.045,.106,xe);let Ct=w1(n,dt,gt,{lit:e}),It=M("#c0b9ab",a,.77),Ot=M("#928773",a,.83),Dt=M("#a1865f",a,.71,.13),de=M("#8b7c65",a,.89),le=new ci(.093,.099,1,16),en=new qi(1,8,6);function Je(h,y,w,T){bt(h,y,w,.99,.029,.99,de,0,le,Math.PI/2),bt(h,y,w+T*.021,.027,.03,.023,Dt,0,Et);for(let z=0;z<5;z++){let D=z*Math.PI*2/5;bt(h+Math.cos(D)*.045,y+Math.sin(D)*.045,w+T*.022,.028,.015,.016,Dt,0,en,0,D)}}let Fe=new ci(.071,.109,1,6),Ge=new ci(.087,.054,1,8);function Te(h,y,w,T,{bridge:z=!1,height:D=.43,finish:k=()=>0}={}){let tt=w-h,Y=T-y,ct=Math.hypot(tt,Y);if(ct<.075)return;let ft=-Math.atan2(Y,tt),Lt=tt/ct,Bt=Y/ct,Ht=z?.5:.65,pe=Math.max(1,Math.round(ct/Ht)),Me=ct/pe,ye=(D-.119)/.311,Tn=dn=>.119+(dn-.119)*ye;for(let dn=0;dn<pe;dn++){let Zn=(dn+.5)*Me,Jn=h+Zn*Lt,Ci=y+Zn*Bt,Tu=k(Jn,Ci),Au=z?Math.atan2(k(Jn+.015,Ci)-k(Jn-.015,Ci),.03):0;bt(Jn,Tu+D,Ci,Me+(z?.012:.003),.101,.129,It,ft,st,0,Au),bt(Jn,Tu+D-.067,Ci,Me-.009,.035,.109,Ot,ft,st,0,Au),bt(Jn,Tu+.119,Ci,Me-.011,.059,.139,F,ft,st,0,Au);for(let tg of[-1,1]){let Qd=Zn+tg*Me*.24,Ic=h+Qd*Lt,Pc=y+Qd*Bt,Cu=k(Ic,Pc);bt(Ic,Cu+Tn(.204),Pc,.98,.131*ye,.98,It,ft,Fe),bt(Ic,Cu+Tn(.284),Pc,1,.088*ye,1,Ot,ft,Ge),J(Ic,Cu+Tn(.352),Pc,.111,.075*ye,.111,F,ft)}}for(let dn of[0,ct]){let Zn=h+dn*Lt,Jn=y+dn*Bt,Ci=k(Zn,Jn);J(Zn,Ci+.096,Jn,.24,.14,.24,F,ft),J(Zn,Ci+D*.56,Jn,.183,D*.76,.183,It,ft),J(Zn,Ci+D+.032,Jn,.235,.079,.235,Ot,ft),bt(Zn,Ci+D+.113,Jn,.106,.074,.106,It,ft,Et)}}let Ae=ln.bridges[0],Ve=(Ae.z0+Ae.z1)/2,un=Ae.z1-Ae.z0;for(let h of[dt.x0,dt.x1]){let y=(dt.z0+dt.z1)/2,w=dt.z1-dt.z0,T=h===dt.x0?.062:-.062;J(h,-.258,y,.29,.61,w+.13,rt),J(h,.056,y,.291,.113,w+.18,F),J(h,.118,y,.326,.047,w+.18,Ot);for(let[z,D]of[[dt.z0+.2,Ae.z0-.43],[Ae.z1+.39,-10.51],[-9.21,dt.z1-.21]])Te(h+T,z,h+T,D)}for(let h of[dt.z0,dt.z1]){let y=(dt.x0+dt.x1)*.5,w=dt.x1-dt.x0,T=h===dt.z0?.073:-.073;J(y,-.258,h,w,.6,.24,rt),J(y,.057,h,w-.19,.112,.29,F),J(y,.116,h,w-.23,.047,.31,Ot),Te(dt.x0+.24,h+T,dt.x1-.24,h+T)}Pt(Ae,Rs);let wn=21,Ss=(Ae.x1-Ae.x0)/wn;for(let h=0;h<wn;h++){let y=Ae.x0+(h+.5)*Ss,w=Rs(y,Ve),T=Math.atan2(Rs(y+.01,Ve)-Rs(y-.01,Ve),.02);bt(y,w-.209,Ve,Ss+.022,.362,un+.3,rt,0,st,0,T);for(let z of[Ae.z0-.155,Ae.z1+.155])bt(y,w-.062,z,Ss-.013,.173,.129,h%4?F:It,0,st,0,T),bt(y,w+.028,z,Ss+.004,.044,.159,Ot,0,st,0,T),h%3===1&&Je(y,w-.033,z+(z>Ve?.071:-.071),z>Ve?1:-1)}for(let h of[Ae.z0-.106,Ae.z1+.106]){let y=T=>Rs(T,Ve),w=[Ae.x0+.05,Ae.x0+1.5,(Ae.x0+Ae.x1)*.5,Ae.x1-1.5,Ae.x1-.05];Te(w[0],h,w.at(-1),h,{bridge:!0,height:.69,finish:y});for(let T of w.slice(1,-1)){let z=y(T);J(T,z+.379,h,.162,.757,.206,It),J(T,z+.749,h,.224,.098,.253,Ot),bt(T,z+.831,h,.122,.109,.122,It,0,Et)}}function on(h,y,w,T){J(h,-.05,y,w+.6,.42,T+.75,Q),J(h,1.53,y,w,2.7,T,xt);let z=y+T/2+.065;for(let k=-Math.floor(w/2);k<=Math.floor(w/2);k+=2)J(h+k,1.43,z,.15,2.63,.18,S),Vt([h+k+.82,z,Math.PI],1.28,1.71,.76,!0);let D=Math.atan2(1.06,T/2);for(let k of[-1,1])bt(h,3.34,y+k*T*.26,w+.85,.16,Math.hypot(T/2,1.06)+.65,V,0,st,k*D),J(h,2.83,y+k*(T/2+.35),w+.94,.16,.17,A);J(h,3.91,y,w+.46,.17,.15,A)}let hc=document.createElement("canvas");hc.width=512,hc.height=128;let pi=hc.getContext("2d");pi.fillStyle="#938e80",pi.fillRect(0,0,512,128),pi.globalAlpha=.38,pi.drawImage(a.image,0,0,512,128),pi.globalAlpha=1;for(let h=0;h<2;h++){let y=h*64,w=h*64;for(let T=-1;T<4;T++){let z=T*128+w;pi.fillStyle=T%3?"#615b5015":"#e0d7b921",pi.fillRect(z,y,128,64),pi.fillStyle="#504b413e",pi.fillRect(z,y,128,2),pi.fillRect(z,y,2,64),pi.fillStyle="#d5cec01f",pi.fillRect(z+2,y,1,64)}}let No=new Rn(hc);No.colorSpace=Ne,No.wrapS=No.wrapT=Mi,No.anisotropy=Math.min(8,Mn.capabilities.getMaxAnisotropy());let T1=M("#ada99e",No,.94,0,{side:hn}),uc=[],Sd=[],bd=[];function A1(h,y,w,T){for(let z of[-1,1]){let D=z*.218,k=.035,tt=.375,Y=w*.5,ct=uc.length/3,ft=T?h-Y:y-Y,Lt=ft+w;T?uc.push(ft,k,y+D,Lt,k,y+D,ft,tt,y+D,Lt,tt,y+D):uc.push(h+D,k,ft,h+D,k,Lt,h+D,tt,ft,h+D,tt,Lt),Sd.push(ft/2.86,0,Lt/2.86,0,ft/2.86,1,Lt/2.86,1),bd.push(ct,ct+1,ct+2,ct+2,ct+1,ct+3)}}function C1(){let h=new Ze;h.setIndex(bd),h.setAttribute("position",new me(uc,3)),h.setAttribute("uv",new me(Sd,2)),h.computeVertexNormals();let y=new be(h,T1);y.receiveShadow=e,n.add(y)}function wd(h,y,w,T){if(w<.08)return;let z=(k,tt,Y,ct,ft,Lt)=>J(h+(T?k:0),tt,y+(T?0:k),T?Y:ft,ct,T?ft:Y,Lt);z(0,.202,w,.4,.408,Q),A1(h,y,w,T),z(0,.415,w,.087,.445,F),z(0,2.38,w,.051,.365,L),z(0,2.528,w+.035,.073,.485,E);for(let k of[-1,1])J(h+(T?0:k*.255),2.581,y+(T?k*.255:0),T?w+.04:.14,.07,T?.14:w+.04,A);let D=Math.floor(w/3.25);for(let k=1;k<=D;k++)z((k/(D+1)-.5)*w,.21,.115,.38,.451,F)}function He(h,y,w){let T=(y+w)/2,z=w-y;J(h,1.18,T,.29,2.52,z,xt),wd(h,T,z,!1),J(h,2.52,T,.53,.17,z+.12,V),J(h-.13,2.43,T,.17,.061,z+.1,A)}function Oe(h,y,w){let T=(y+w)/2,z=w-y;J(T,1.18,h,z,2.52,.29,xt),wd(T,h,z,!0),J(T,2.52,h,z+.12,.17,.53,V),J(T,2.42,h+.13,z+.1,.058,.17,A)}let Fo=ln.exits.east,Ur=ln.exits.south,Oo=ln.exits.north;He(ut.x1+.3,ut.z0,Fo.z-1.42),He(ut.x1+.3,Fo.z+1.42,ut.z1),Oe(ut.z1-.24,ut.x0,Ur.x-1.42),Oe(ut.z1-.24,Ur.x+1.42,ut.x1+.34),Oe(ut.z0-.23,ut.x0,Oo.x-1.42),Oe(ut.z0-.23,Oo.x+1.42,ut.x1+.34),He(ut.x0+.225,ut.z0,-14.91),He(ut.x0+.225,-10.97,ut.z1);function an(h,y,w,T=!1,z={}){let D=[h,y,w];$i(D,{outer:!0,open:T,...z});let k=Math.cos(w),tt=-Math.sin(w);for(let Y of[-1,1])_t(h+Y*1.76*k,y+Y*1.76*tt,4.03);for(let Y=-2;Y<=2;Y++){let ct=Y*.22;mt(D,0,4.512-Math.abs(Y)*.123,ct,4.31+Math.abs(Y)*.14,.122,.277,V)}mt(D,0,4.67,0,4.48,.082,.15,A),mt(D,0,4.09,0,4.1,.15,.916,b)}an(ut.x1+.26,Fo.z,Math.PI/2,!0),an(Ur.x,ut.z1-.17,0,Ur.open,{id:"yardSouth",label:Ur.label}),an(Oo.x,ut.z0-.16,Math.PI,Oo.open,{id:"yardNorth",label:Oo.label});let ji=[ut.x1+.26,Fo.z,Math.PI/2],fc=M("#a78350",null,.61,.29),R1=M("#4e382c",o,.69);mt(ji,0,3.98,-.53,2.038,.78,.145,R1),mt(ji,0,3.982,-.61,1.77,.753,.032,$t);for(let h of[3.59,4.37])mt(ji,0,h,-.608,2.11,.039,.096,fc);for(let h of[-1,1]){let y=h*1.196;mt(ji,y,3.945,-.57,.246,.63,.089,S),mt(ji,y,4.31,-.567,.332,.07,.155,fc),mt(ji,h*1.56,4.22,-.427,.294,.13,.28,b),mt(ji,h*1.56,4.13,-.431,.225,.06,.237,fc),mt(ji,h*1.57,3.65,-.396,.401,.12,.27,L)}for(let h=0;h<12;h++){let y=(h-5.5)*.291;mt(ji,y,4.315,-.654,.093,.083,.05,[b,fc,E][h%3])}let tu=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,y,w]of e?tu:[tu[0],tu[3]]){let T=new Ka("#ffbb78",w,5.6,2);T.position.set(h,1.71,y),n.add(T),At(h+.38,.012,y,1.24,l,!1,.73,.11)}let I1=new Hs(1,1),P1=M("#4e5441",a,.99),L1=M("#5c584c",a,.96);for(let h of ln.trees){for(let y=0;y<7;y++){let w=y*2.399+h.variant*.58,T=.14+s(y+h.variant*27)*.11,z=h.x+Math.cos(w)*T,D=h.z+Math.sin(w)*T;bt(z,.038,D,.093+s(y+19)*.043,.071+s(y+10)*.055,.084,y%3?L1:P1,w,I1,.16,.22)}At(h.x,.019,h.z,2.14,l,!1,.67,.34)}let z1=u1({block:bt,surface:M,stone:a,wood:o}),dc=[],Ed=[],D1=c1(ae.galleries);function Td(h,y,w=0){return w<3&&(D1(h,y,.22)||l1(dc,h,y))?!1:(z1(h,y,w),!0)}function bs(h,y){Ed.push([h,y])}for(let[h,y]of ln.posts)bs(h,y);let Vn=Sn.bounds,eu=Vn.x1+.19,nu=Vn.z0-.18,iu=Vn.z1+.18;function Pn(h,y,w,T,z=!1){let D=y===T,k=D?w-h:T-y,tt=(h+w)*.5,Y=(y+T)*.5;J(tt,1.9,Y,D?k:.185,3.8,D?.185:k,xt),J(tt,.49,Y,D?k:.214,.78,D?.214:k,R),J(tt,.91,Y,D?k:.227,.084,D?.227:k,L);let ct=Math.max(1,Math.floor(k/1.13));if(k>.39)for(let ft=0;ft<ct;ft++)for(let Lt of[-.118,.118]){let Bt=((ft+.5)/ct-.5)*k,Ht=k/ct-.091;J(tt+(D?Bt:Lt),.47,Y+(D?Lt:Bt),D?Ht:.043,.47,D?.043:Ht,L),J(tt+(D?Bt:Lt*1.22),.47,Y+(D?Lt*1.22:Bt),D?Ht-.068:.018,.36,D?.018:Ht-.068,R)}for(let ft of[3.51,3.65,3.87])J(tt,ft,Y,D?k:.22,.075,D?.22:k,ft===3.65?Ee:L);if(!z)for(let[ft,Lt]of[[.23,1],[.77,-1]]){let Bt=D?h+k*ft:h,Ht=D?y:y+k*ft,pe=Math.min(1.05,k*.36);J(Bt,2.035,Ht,D?pe:.226,1.35,D?.226:pe,R);let Me=D?[Bt,Ht+.173,Math.PI]:[Bt+.173,Ht,-Math.PI/2],ye=D?[Bt,Ht-.173,0]:[Bt-.173,Ht,Math.PI/2];Vt(Me,pe-.11,1.29,1.39,!0),Vt(ye,pe-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Pn(...h);function $s(h,y,w,T){y>3&&dc.push(...h);let z=tt=>Array.from(new Set(h.flatMap(Y=>[Y[tt+"0"],Y[tt+"1"]]))).sort((Y,ct)=>Y-ct),D=z("x"),k=z("z");for(let tt=1;tt<D.length;tt++)for(let Y=1;Y<k.length;Y++){let[ct,ft,Lt,Bt]=[D[tt-1],D[tt],k[Y-1],k[Y]],Ht=(ct+ft)*.5,pe=(Lt+Bt)*.5;h.some(Me=>Ke(Me,Ht,pe))&&wt({x0:ct,x1:ft,z0:Lt,z1:Bt},y,w,T)}}let Ad=Sn.approach.slice(0,4);Yt.push(...Sn.approach),$s(Ad,4.14,.28,R),N(37.22,-12.95,4.017,4.77,2.45,!0),N(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let y=0;y<8;y++){let w=34.55+(h+.5)*1.01,T=-19.12+(y+.5)*1;if(!Ad.some(D=>Ke(D,w,T)))continue;J(w,4,T,1.02,.105,.17,(y+h)%4===0?S:E)}for(let[h,y,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])oe(h,y,w);Yt.push(Vn),lt.push(...Sn.lawns);for(let h of Sn.lawns)wt(h,-.045,.106,xe);He(Vn.x0-.16,Vn.z0,-18.8),He(Vn.x0-.16,-16.08,Vn.z1),an(Vn.x0-.13,Sn.entries.toCourt.z,Math.PI/2,!0);let Bo=Sn.exits.east,ko=Sn.exits.north,Go=Sn.exits.south;He(eu,Vn.z0,Bo.z-1.42),He(eu,Bo.z+1.42,Vn.z1),Oe(nu,Vn.x0,ko.x-1.42),Oe(nu,ko.x+1.42,Vn.x1+.19),Oe(iu,Vn.x0,Go.x-1.42),Oe(iu,Go.x+1.42,Vn.x1+.19),an(eu,Bo.z,Math.PI/2,Bo.open),an(ko.x,nu,Math.PI,ko.open,{id:"residenceNorth",label:ko.label}),an(Go.x,iu,0,Go.open,{id:"residenceSouth",label:Go.label}),on(47.22,-28.54,8.63,3.71),on(60.35,-4.75,6.65,3.66);for(let[h,y]of Sn.posts)bs(h,y);let ni=xn.bounds,Nr=xn.northGate,Vo=xn.eastGate,su=ni.z0-.18,ru=ni.z1+.18,ou=ni.x1+.18,au=ni.x0-.15,Ho=54.34,Cd=52.92,Rd=55.76;Yt.push(...xn.approach),$s(xn.approach,4.18,.24,R),N(Ho,-28.05,4.061,5.27,2.67);for(let h of[Cd,Rd])Pn(h,-31,h,-24.83);for(let h=0;h<6;h++){let y=-30.61+h*1.03;J(Ho,4.03,y,2.91,.132,.179,h%2?E:b)}oe(Ho,-28.16,18),Yt.push(ni),lt.push(...xn.lawns);for(let h of xn.lawns)wt(h,-.045,.106,xe);Oe(ru,ni.x0,Cd),Oe(ru,Rd,ni.x1),an(Ho,ru,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Oe(su,ni.x0,Nr.x-1.42),Oe(su,Nr.x+1.42,ni.x1),He(ou,ni.z0,Vo.z-1.42),He(ou,Vo.z+1.42,ni.z1),an(Nr.x,su,Math.PI,Nr.open,{id:"northCourtNorth",label:Nr.label}),an(ou,Vo.z,Math.PI/2,Vo.open,{id:"northCourtEast",label:Vo.label});let Wo=xn.westGate;He(au,ni.z0,Wo.z-1.42),He(au,Wo.z+1.42,ni.z1),an(au,Wo.z,-Math.PI/2,Wo.open,{id:"northCourtWest",label:Wo.label});for(let h=0;h<xn.arcade.length;h++){let y=xn.arcade[h];if(_t(46.1,y,3.81),_t(47.24,y,3.81),xn.arcade[h+1]-y<2.1){let w=y+.98;gn(46.14,w,1.96),J(46.64,4.35,w,1.73,.27,2,R),J(46.64,4.52,w,2.06,.17,2.05,V)}}on(47.47,-47.33,8.95,3.92),on(60.49,-48.16,8.48,3.89);for(let[h,y]of xn.posts)bs(h,y);let qe=sn.bounds,fn=sn.pond,Fr=sn.northGate,Ks=sn.eastGate,pc=sn.entry.x,Id=52.88,Pd=55.8;Yt.push(...sn.approach),$s(sn.approach,4.23,.23,R),N(pc,-48.46,4.114,6.37,2.63);for(let h of[Id,Pd])Pn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let y=-50.94+h*1.03;J(pc,4.07,y,2.87,.135,.178,h%3?E:b)}oe(pc,-48.23,21),Oe(qe.z1+.15,qe.x0,Id),Oe(qe.z1+.15,Pd,qe.x1),an(pc,qe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Oe(qe.z0-.18,qe.x0,Fr.x-1.42),Oe(qe.z0-.18,Fr.x+1.42,qe.x1+.19),He(qe.x1+.18,qe.z0,Ks.z-1.42),He(qe.x1+.18,Ks.z+1.42,qe.z1),He(qe.x0-.16,qe.z0,qe.z1),an(Fr.x,qe.z0-.18,Math.PI,Fr.open,{id:"gardenNorth",label:Fr.label}),an(qe.x1+.18,Ks.z,Math.PI/2,Ks.open,{id:"gardenEast",label:Ks.label});let js=new Mo;js.moveTo(qe.x0,-qe.z0),js.lineTo(qe.x1,-qe.z0),js.lineTo(qe.x1,-qe.z1),js.lineTo(qe.x0,-qe.z1),js.closePath();let Ld=new xr;Ld.absellipse(fn.x,-fn.z,fn.rx+.08,fn.rz+.08,0,Math.PI*2,!0),js.holes.push(Ld);let zd=new Ya(js,42),mc=zd.attributes.uv;for(let h=0;h<mc.count;h++)mc.setXY(h,mc.getX(h)*.12,mc.getY(h)*.12);let gc=new be(zd,xe);gc.rotation.x=-Math.PI*.5,gc.position.y=.008,gc.receiveShadow=e,n.add(gc);let U1=Qh(n,{x:fn.x,z:fn.z,rx:fn.rx+.045,rz:fn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},gt,{lit:e}),N1=new Hs(1,1);for(let[h,y,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let T=fn.x+Math.cos(h)*(fn.rx-.22),z=fn.z+Math.sin(h)*(fn.rz-.27);bt(T,w*.27-.077,z,y,w*.68,y*.81,h>2&&h<3?Q:F,h,N1,.12,.34)}for(let h=0;h<56;h++){let y=h/56*Math.PI*2,w=(h+1)/56*Math.PI*2,T=fn.x+Math.cos(y)*(fn.rx+.105),z=fn.x+Math.cos(w)*(fn.rx+.105),D=fn.z+Math.sin(y)*(fn.rz+.105),k=fn.z+Math.sin(w)*(fn.rz+.105),tt=Math.hypot(z-T,k-D),Y=-Math.atan2(k-D,z-T),ct=(T+z)*.5,ft=(D+k)*.5;J(ct,-.163,ft,tt+.02,.25,.174,Q,Y),J(ct,-.029,ft,tt+.009,.132,.197,h%5===0?Q:F,Y),J(ct,.043,ft,tt+.004,.031,.15,It,Y)}let F1=M("#c0bcab",St,.94,0,{side:hn});function Dd(h){for(let y of h.paths){let w=[],T=[],z=[];for(let tt=0;tt<y.length;tt++){let[Y,ct]=y[tt],[ft,Lt]=y[Math.max(0,tt-1)],[Bt,Ht]=y[Math.min(y.length-1,tt+1)],pe=Math.hypot(Bt-ft,Ht-Lt),Me=h.pathHalfWidth;for(let ye of[-1,1]){let Tn=Y+(Ht-Lt)/pe*Me*ye,dn=ct-(Bt-ft)/pe*Me*ye;w.push(Tn,.026,dn),T.push(Tn/4.24,-dn/4.24)}if(tt>0){let ye=tt*2;z.push(ye-2,ye-1,ye,ye,ye-1,ye+1)}}let D=new Ze;D.setIndex(z),D.setAttribute("position",new me(w,3)),D.setAttribute("uv",new me(T,2)),D.computeVertexNormals();let k=new be(D,F1);k.receiveShadow=e,n.add(k)}}Dd(sn);let cu=sn.pavilion,lu=cu.x,hu=cu.z,ws=(h,y,w,T,z)=>{let D=new be(new ci(y,w,T,6),z);D.rotation.y=Math.PI/6,D.position.set(lu,h,hu),D.castShadow=e,D.receiveShadow=e,n.add(D)};ws(-.04,2.38,2.41,.1,F),ws(.01,2.35,2.39,.06,Q);for(let[h,y]of cu.columns)_t(h,y);ws(4.24,2.61,2.62,.16,Ee),ws(4.38,2.86,2.89,.12,A),ws(4.55,2.98,3.12,.213,V),ws(4.89,2.35,2.98,.49,V),ws(5.34,1.08,2.36,.41,V),ws(5.62,.4,1.08,.22,A),$(lu,5.88,hu,.115,.39,X),oe(lu,hu,26);for(let[h,y]of sn.lamps)bs(h,y);let xc=new Hs(1,1);for(let[h,y]of sn.rocks.entries())bt(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,h%2?Q:F,h*.86,xc,.19,.28);on(48.05,-75.25,8.8,4),on(60.16,-75.14,8.9,3.85);let En=jn.bounds,O1=jn.approach,Ue=jn.water,mi=jn.bridge,Or=En.x0-.16,Qs=En.x1+.18,Xo=Ks.z;Yt.push(O1);for(let h of[Xo-1.41,Xo+1.41])Oe(h,Ks.x,Or);He(Or,En.z0,Xo-1.42),He(Or,Xo+1.42,En.z1),an(Or,Xo,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Oe(En.z0-.16,Or,Qs),Oe(En.z1+.16,Or,Qs);let Ti=jn.eastGate;He(Qs,En.z0,Ti.z-1.42),He(Qs,Ti.z+1.42,En.z1);let _c=(h,y,w,T)=>J((h+y)/2,-.019,(w+T)/2,y-h,.052,T-w,xe);_c(En.x0,Ue.x0,En.z0,En.z1),_c(Ue.x1,En.x1,En.z0,En.z1),_c(Ue.x0,Ue.x1,En.z0,Ue.z0),_c(Ue.x0,Ue.x1,Ue.z1,En.z1);let B1=Qh(n,{x:(Ue.x0+Ue.x1)*.5,z:(Ue.z0+Ue.z1)*.5,rx:(Ue.x1-Ue.x0)*.5,rz:(Ue.z1-Ue.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},gt,{lit:e});for(let h of[Ue.x0,Ue.x1])for(let[y,w]of[[Ue.z0,mi.z0],[mi.z1,Ue.z1]]){let T=Math.ceil((w-y)/.76),z=(w-y)/T,D=h===Ue.x0?1:-1;for(let tt=0;tt<T;tt++){let Y=y+(tt+.5)*z;J(h,-.137,Y,.22,.21,z+.005,Q),J(h+D*.025,-.03,Y,.215,.164,z-.013,tt%4?F:Q),J(h+D*.025,.06,Y,.235,.034,z-.006,It)}let k=h+D*.09;Te(k,y+.23,k,y+Math.min(1.63,(w-y)*.41),{height:.38}),Te(k,w-Math.min(1.74,(w-y)*.42),k,w-.24,{height:.38})}for(let h of[Ue.z0,Ue.z1]){let y=(Ue.x0+Ue.x1)*.5;J(y,-.048,h,Ue.x1-Ue.x0,.22,.22,F),J(y,.064,h,Ue.x1-Ue.x0+.1,.035,.23,It),Te(Ue.x0+.13,h,Ue.x1-.13,h,{height:.38})}Dd(jn),Pt(mi,rr);let vc=(mi.z0+mi.z1)/2,k1=mi.z1-mi.z0,uu=18,fu=(mi.x1-mi.x0)/uu;for(let h=0;h<uu;h++){let y=mi.x0+(h+.5)*fu,w=rr(y,vc),T=Math.atan2(rr(y+.01,vc)-rr(y-.01,vc),.02);J(y,w-.18,vc,fu+.016,.31,k1+.21,Q,0,st,0,T);for(let z of[mi.z0-.077,mi.z1+.077])J(y,w+.27,z,fu+.012,.113,.126,F,0,st,0,T),(h%4===0||h===uu-1)&&J(y,w+.143,z,.123,.36,.15,Q)}for(let[h,y]of jn.lamps)bs(h,y);for(let[h,y]of jn.rocks.entries())bt(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,h%2?Q:F,h*.86,xc,.19,.28);let Yn=or,ie=Yn.frame;an(Qs,Ti.z,Math.PI/2,Ti.open,{id:"eastGardenEast",label:Ti.label}),Yt.push(...Yn.arms);let G1=[{x0:Ti.x-.14,x1:ie.west+.02,z0:ie.neckNorth-.18,z1:ie.neckSouth+.2},{x0:ie.west-.18,x1:ie.east+.2,z0:ie.north-.14,z1:ie.south+.17}];$s(G1,4.52,.23,R),Pn(Ti.x,ie.neckNorth,ie.west,ie.neckNorth),Pn(Ti.x,ie.neckSouth,ie.west,ie.neckSouth),Oe(ie.south,ie.west,ie.east),He(ie.east,ie.north,ie.south);let yc=ie.south-ie.north,Mc=(ie.north+ie.south)/2;J(ie.east,3.54,Mc,.265,1.96,yc,xt),J(ie.east-.155,3.94,Mc,.128,.21,yc,R),J(ie.east-.18,3.86,Mc,.07,.042,yc,ge),J(ie.east-.16,2.77,Mc,.08,.102,yc,L);for(let h=0;h<Yn.bays.length;h++){let y=Yn.bays[h];_t(ie.west,y),h&&gn(ie.west,(y+Yn.bays[h-1])/2,y-Yn.bays[h-1]);let w=[ie.east-.14,y,Math.PI/2];mt(w,0,1.52,.143,1.72,1.79,.154,R),Vt(w,1.58,1.27,1.03,!0)}let Sc=ie.west+.03,V1=[[ie.north,ie.neckNorth],[ie.neckSouth,ie.south]];for(let[h,y]of V1){if(y-h<.25)continue;let w=(h+y)*.5,T=y-h;J(Sc,.143,w,.38,.28,T,Q),J(Sc,.8,w,.225,.129,T,L),J(Sc,.34,w,.19,.09,T,R);let z=Math.floor(T/.47);for(let D=0;D<z;D++)J(Sc,.57,h+(D+.5)*T/z,.1,.46,.104,D%5===0?S:L)}for(let h=0;h<15;h++){let y=ie.north+.54+h*1.22;J(ie.center,4.21,y,3.54,.15,.143,h%3?E:b)}for(let[h,y]of Yn.lanterns.entries())oe(ie.center,y,31+h);oe(91.37,Ti.z,30);let du=ie.south-ie.north+.52,bc=(ie.north+ie.south)/2;for(let h of[-1,1]){let y=ie.center+h*1.03;bt(y,4.91,bc,2.24,.19,du,V,0,st,0,-h*.345),J(ie.center+h*2.087,4.57,bc,.108,.13,du+.07,A),J(91.91,4.64,Ti.z+h*1.72,4.95,.15,.16,V)}J(ie.center,5.25,bc,.198,.16,du+.2,A),N(ie.center,bc,4.343,ie.south-ie.north-.49,ie.east-ie.west-.19),Oe(ie.north,ie.west-.05,Yn.end.x-1.42),Oe(ie.north,Yn.end.x+1.42,ie.east+.05),an(Yn.end.x,Yn.end.z,Math.PI,Yn.end.open,{id:"sideGalleryNorth",label:Yn.end.label}),J(92.1,-.07,-74.7,5.32,.14,14.95,xe),He(Qs,ie.north,En.z0-.16),Oe(ie.north,Qs,ie.west-.04),on(106.6,-86.86,7.4,4.1);function wc(h,y,{room:w=!1,id:T,label:z}={}){for(let[D,k,tt,Y,ct]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ft=y.filter(Ht=>Ht.side===D).sort((Ht,pe)=>Ht.axis-pe.axis),Lt=(Ht,pe)=>{if(!(pe-Ht<.025))if(w){ct==="z"?Pn(Ht,k,pe,k):Pn(k,Ht,k,pe);let Me=ct==="z",ye=(Ht+pe)*.5;J(Me?ye:k,3.98,Me?k:ye,Me?pe-Ht:.204,.4,Me?.204:pe-Ht,R),J(Me?ye:k,4.11,Me?k:ye,Me?pe-Ht:.234,.046,Me?.234:pe-Ht,ge)}else ct==="z"?Oe(k,Ht,pe):He(k,Ht,pe)},Bt=tt;for(let Ht of ft){Lt(Bt,Math.max(tt,Ht.axis-1.42)),Bt=Ht.axis+1.42;let pe=ct==="z"?Ht.axis:k,Me=ct==="z"?k:Ht.axis,ye=D==="n"?Math.PI:D==="s"?0:D==="e"?Math.PI/2:-Math.PI/2;Ht.skip||an(pe,Me,ye,Ht.open,{id:w?T:T&&`${T}:${D}:${Ht.axis}`,label:Ht.label||z,requires:Ht.requires})}Lt(Bt,Y)}}function Ud(h,y=!1){Yt.push(...h.arms),$s(h.arms,4.32,.22,R);let w=[...new Set(h.arms.flatMap(Y=>[Y.x0,Y.x1]))].sort((Y,ct)=>Y-ct),T=[...new Set(h.arms.flatMap(Y=>[Y.z0,Y.z1]))].sort((Y,ct)=>Y-ct),z=(Y,ct)=>h.arms.some(ft=>Y>ft.x0&&Y<ft.x1&&ct>ft.z0&&ct<ft.z1),D=(Y,ct,ft)=>[0,h.line.length-1].some(Lt=>{let[Bt,Ht]=h.line[Lt],[pe,Me]=h.line[Lt?Lt-1:1];return ft==="z"?pe===Bt&&Math.abs(ct-Ht)<.6&&Math.abs(Y-Bt)<=h.w:Me===Ht&&Math.abs(Y-Bt)<.6&&Math.abs(ct-Ht)<=h.w}),k=(Y,ct,ft)=>{if(D((ct+ft)/2,Y,"z"))return;let Lt=Math.ceil((ft-ct)/4.3);for(let Bt=0;Bt<Lt;Bt++)Pn(ct+(ft-ct)*Bt/Lt,Y,ct+(ft-ct)*(Bt+1)/Lt,Y)},tt=(Y,ct,ft)=>{if(D(Y,(ct+ft)/2,"x"))return;let Lt=Math.ceil((ft-ct)/4.3);for(let Bt=0;Bt<Lt;Bt++)Pn(Y,ct+(ft-ct)*Bt/Lt,Y,ct+(ft-ct)*(Bt+1)/Lt)};for(let Y of w)for(let ct=1;ct<T.length;ct++){let ft=T[ct-1],Lt=T[ct],Bt=(ft+Lt)/2;z(Y-.008,Bt)!==z(Y+.008,Bt)&&tt(Y,ft,Lt)}for(let Y of T)for(let ct=1;ct<w.length;ct++){let ft=w[ct-1],Lt=w[ct],Bt=(ft+Lt)/2;z(Bt,Y-.008)!==z(Bt,Y+.008)&&k(Y,ft,Lt)}for(let Y=1;Y<h.line.length;Y++){let[ct,ft]=h.line[Y-1],[Lt,Bt]=h.line[Y],Ht=Math.hypot(ct-Lt,ft-Bt),pe=Math.max(1,Math.floor(Ht/1.3));for(let ye=0;ye<pe;ye++){let Tn=(ye+.5)/pe,dn=ct+(Lt-ct)*Tn,Zn=ft+(Bt-ft)*Tn;J(dn,4.14,Zn,ct===Lt?h.w*2+.12:.17,.14,ct===Lt?.17:h.w*2+.12,ye%3===0?b:E)}y?Re.segment(ct,ft,Lt,Bt,h.w-.08,4.08,{blush:!0}):Ht>1.4&&N((ct+Lt)/2,(ft+Bt)/2,4.192,Ht-.39,h.w*2-.21,ct!==Lt);let Me=Math.max(1,Math.floor(Ht/5.6));for(let ye=0;ye<Me;ye++){let Tn=(ye+.5)/Me;oe(ct+(Lt-ct)*Tn,ft+(Bt-ft)*Tn,40+Y+ye)}}}let Nd=M("#53624f",o,.83),Fd=M("#765354",o,.87),H1=M("#aa865f",o,.91);function pu(h){let{x:y,z:w,w:T,d:z,kind:D}=h;if(D==="bookWall"){J(y,1.05,w,T,1.98,.081,R);for(let k of[-1,0,1])J(y+k*(T*.5-.056),1.01,w,.114,2,z+.06,L);for(let k of[.21,.59,1,1.43,1.89])if(J(y,k,w,T,.071,z+.16,L),k<1.6)for(let tt=0;tt<11;tt++){let Y=y-T*.435+tt*T*.086,ct=.165+tt*7%5*.021;J(Y,k+.04+ct*.5,w+z*.13,.16+tt%4*.025,ct,z*.7,[re,q,L,b][(tt+Math.round(k*8))%4])}}else if(D==="rack"){J(y,1.08,w,T,.16,z,R),J(y,2.01,w,T+.12,.14,z+.1,L);for(let k of[-1,1])J(y,1.02,w+k*(z-.11)*.5,T,2.03,.12,R);for(let k of[.23,.61,1.05,1.51])J(y,k,w,T,.072,z,L);for(let k=0;k<8;k++){let tt=w-z*.36+k*z*.103;J(y,.84+k%2*.025,tt,T*.68,.32,.115,[re,b,L][k%3]),J(y,1.27+k%3*.035,tt,T*.6,.29,.135,[re,q,L][k%3])}}else if(D==="chest")J(y,.33,w,T,.64,z,R),J(y,.68,w,T+.07,.11,z+.07,L),J(y,.41,w+z*.52,T*.16,.12,.038,X);else if(D==="bed"){J(y,.23,w,T,.39,z,R),J(y,.46,w,T-.19,.2,z-.17,Nd),J(y-.55,.6,w+.03,T*.64,.12,z*.83,Fd);for(let k of[-1,1])for(let tt of[-1,1])J(y+k*(T*.5-.07),1.25,w+tt*(z*.5-.07),.13,2.5,.13,L);J(y,2.49,w,T+.13,.14,z+.13,L),J(y-T*.46,1.49,w,.08,1.81,z-.02,te)}else if(D==="screen"){J(y,.12,w,T+.2,.19,z+.23,R),J(y,1.06,w,T,1.65,z,L);for(let k=-1;k<=1;k++)Vt([y+k*T/3,w+z*.55,Math.PI],T/3-.17,1.25,.44,!0)}else{let k=D==="bench"?.46:.76;J(y,k,w,T+.065,.12,z+.065,L);for(let tt of[-1,1])for(let Y of[-1,1])J(y+tt*T*.37,k*.48,w+Y*z*.34,.13,k*.98,.13,R);D==="table"&&(J(y+.37,k+.086,w+.04,.73,.041,.33,re),J(y-.67,k+.095,w-.053,.26,.115,.23,j))}}function W1(h){let y=h.bounds,w=(y.x0+y.x1)/2,T=(y.z0+y.z1)/2,z=y.x1-y.x0,D=y.z1-y.z0;wc(y,[h.door],{room:!0,id:h.id,label:h.label}),J(w,4.28,T,z+.66,.28,D+.51,R),J(w,4.41,T,z+.98,.16,D+.83,b);for(let k of[-1,1]){let tt=(D+1.16)*.5;bt(w,4.93,T+k*tt*.48,z+1.36,.19,tt+.24,V,0,st,k*.26,0),J(w,4.56,T+k*(tt+.08),z+1.44,.14,.12,A)}J(w,5.29,T,z+1.53,.145,.16,A),N(w,T,4.123,z-.57,D-.4,!0);for(let k=y.x0+.95;k<y.x1-.4;k+=1.36)J(k,4.03,T,.145,.15,D+.3,E);for(let k of[w-z*.23,w+z*.23])In(k,T,Math.round(k)%31);if(h.style!=="guard"){let k=h.style==="private"||h.style==="reading"?Nd:Fd;J(w,.004,T,z*.53,.032,D*.54,H1),J(w,.018,T,z*.53-.2,.022,D*.54-.2,k)}for(let k of h.furniture)pu(k)}for(let h of Yc.links)Ud(h);for(let h of Yc.courts){let y=h.bounds;Yt.push(y),lt.push(...h.lawns);for(let w of h.lawns)wt(w,-.045,.106,xe);wc(y,h.gates,{id:h.id});for(let[w,T]of h.lamps)bs(w,T);for(let w of h.rooms)W1(w)}let Le=is,mu=M("#564739",a,.91),X1=M("#6d554b",o,.83);function q1(){Yt.push(...Le.arms),$s(Le.arms,4.33,.231,R);let h=[];for(let D of Le.arms)h.push({x0:D.x0-11.1,x1:D.x1+11.1,z0:D.z0-9.4,z1:D.z1+9.4});$s(h,-.188,.164,mu),Oe(-30.63,120.4,232.3),Oe(-10.35,120.4,234),He(234,-81.4,-30.6),He(255.12,-80.4,-30.4),He(120.41,-29.6,-24.8),Oe(-41.12,97.32,114.3),on(132.03,-33.95,9.12,4.85),on(154.7,-34.86,12.5,5.1),on(187.14,-34.7,11.8,5),on(218.83,-7.42,12.1,4.9),on(260.96,-58.63,9.5,4.9),on(228.4,-69.3,10.3,5.5);let y=[...new Set(Le.arms.flatMap(D=>[D.x0,D.x1]))].sort((D,k)=>D-k),w=[...new Set(Le.arms.flatMap(D=>[D.z0,D.z1]))].sort((D,k)=>D-k),T=(D,k)=>Le.arms.some(tt=>D>tt.x0&&D<tt.x1&&k>tt.z0&&k<tt.z1);function z(D,k,tt,Y){let ct=k-D,ft=(D+k)*.5;if(ct<.015||!Y&&Math.abs(tt-Le.line[0][0])<.52&&Math.abs(ft-Le.line[0][1])<=Le.w||Y&&Math.abs(tt-Le.line.at(-1)[1])<.62&&Math.abs(ft-Le.line.at(-1)[0])<=Le.w)return;J(Y?ft:tt,.68,Y?tt:ft,Y?ct:.2,1.37,Y?.2:ct,xt),J(Y?ft:tt,.158,Y?tt:ft,Y?ct:.3,.3,Y?.3:ct,mu),J(Y?ft:tt,1.376,Y?tt:ft,Y?ct:.33,.12,Y?.33:ct,It);let Lt=Math.max(1,Math.ceil(ct/3.62)),Bt=ct/Lt;for(let Ht=0;Ht<Lt;Ht++){let pe=D+(Ht+.5)*Bt,Me=Y?pe:tt,ye=Y?tt:pe;J(Me,.21,ye,.34,.34,.35,F),$(Me,2.07,ye,.132,3.54,S),J(Me,3.96,ye,.47,.23,.47,X1),J(Me,4.103,ye,.53,.105,.52,b)}J(Y?ft:tt,4.09,Y?tt:ft,Y?ct:.24,.23,Y?.24:ct,L),J(Y?ft:tt,4.263,Y?tt:ft,Y?ct+.07:.52,.112,Y?.52:ct+.07,V)}for(let D of y)for(let k=1;k<w.length;k++){let tt=w[k-1],Y=w[k],ct=(tt+Y)*.5;T(D-.008,ct)!==T(D+.008,ct)&&z(tt,Y,D,!1)}for(let D of w)for(let k=1;k<y.length;k++){let tt=y[k-1],Y=y[k],ct=(tt+Y)*.5;T(ct,D-.008)!==T(ct,D+.008)&&z(tt,Y,D,!0)}for(let D=1;D<Le.line.length;D++){let[k,tt]=Le.line[D-1],[Y,ct]=Le.line[D],ft=Math.hypot(Y-k,ct-tt),Lt=Math.max(1,Math.ceil(ft/2.42));for(let Ht=0;Ht<Lt;Ht++){let pe=(Ht+.5)/Lt,Me=k+(Y-k)*pe,ye=tt+(ct-tt)*pe;J(Me,4.16,ye,k===Y?Le.w*2+.18:.128,.133,k===Y?.128:Le.w*2+.18,Ht%3?E:b)}D===Le.line.length-1&&Re.segment(k,tt,Y,ct,Le.w-.1,4.09,{blush:!0});let Bt=Math.max(1,Math.round(ft/8.1));for(let Ht=0;Ht<Bt;Ht++){let pe=(Ht+.5)/Bt;oe(k+(Y-k)*pe,tt+(ct-tt)*pe,60+D*7+Ht)}}for(let D of Le.gates.filter(k=>k.id==="cross"||k.id==="screen")){D.axis==="x"?(He(D.x,D.z-Le.w,D.z-1.42),He(D.x,D.z+1.42,D.z+Le.w)):(Oe(D.z,D.x-Le.w,D.x-1.42),Oe(D.z,D.x+1.42,D.x+Le.w)),an(D.x,D.z,D.axis==="x"?Math.PI/2:Math.PI,!0);let k=[D.x,D.z,D.axis==="x"?Math.PI/2:Math.PI];mt(k,0,3.94,-.49,1.87,.3,.103,R),mt(k,0,3.78,-.56,1.91,.039,.096,ge)}}function Y1(){let h=Le.court,y=Le.room,w=Le.gallery,T=Le.threshold;Yt.push(h,w),lt.push(...Le.lawns);for(let ft of Le.lawns)wt(ft,-.045,.106,xe);wc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Le.courtyardEntry,open:!0},{side:"e",axis:Jr.line[0][1],open:!0}]);for(let[ft,Lt]of Le.posts)bs(ft,Lt);for(let ft of[w.x0,w.x1])Pn(ft,w.z0,ft,h.z0,!0);let z=(w.x0+w.x1)*.5,D=w.x1-w.x0,k=(y.z0+h.z0)*.5,tt=h.z0-y.z0;dc.push({x0:w.x0-.4,x1:w.x1+.4,z0:y.z0-.26,z1:h.z0+.26}),Pn(w.x0,y.z0,w.x1,y.z0,!0),Pn(w.x0,y.z0,w.x0,w.z0,!0),Pn(w.x1,y.z0,w.x1,w.z0,!0);for(let ft of Le.adjacentRooms)Pn(ft.bounds.x1,y.z0,ft.bounds.x1,w.z0,!0);let Y=[...Le.adjacentRooms,{id:"shinRoom",x:T,bounds:y}],ct=w.x0;for(let ft of Y){Pn(ct,w.z0,ft.x-1.42,w.z0,!0);let Lt=ft.id==="shinRoom";an(ft.x,w.z0,0,!1,{id:ft.id,label:Lt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ct=ft.x+1.42}Pn(ct,w.z0,w.x1,w.z0,!0);for(let ft of[y.z0,w.z0,h.z0])J(z,3.97,ft,D+.075,.43,.186,R),J(z,4.105,ft,D+.11,.051,.23,E);J(z,4.28,k,D+.45,.251,tt+.43,R);for(let ft of[-1,1])bt(z,4.86,k+ft*tt*.26,D+.8,.154,tt*.547+.33,V,0,st,ft*.275,0);J(z,5.25,k,D+.9,.138,.146,A),Re.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ft of[243.68,249.4,254.48])oe(ft,-105.67,Math.round(ft))}function Z1(){let h=Jr,y=h.bounds,[w]=h.line.at(-1);Ud(h,!0),Yt.push(y),lt.push(...h.lawns),wc(y,[{side:"s",axis:w,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let D of h.lawns)wt(D,-.045,.106,xe);for(let[D,k]of h.lamps)bs(D,k);for(let[D,k]of h.pillars)_t(D,k,3.54);let T=h.hall;dc.push({x0:T.x-T.w/2-.48,x1:T.x+T.w/2+.48,z0:T.z-T.d/2-.09,z1:T.z+T.d/2+.09}),Re.segment(T.x-T.w/2+.19,T.z,T.x+T.w/2-.19,T.z,T.d*.5-.28,4.045,{blush:!0}),Yt.push({x0:T.x-T.w/2,x1:T.x+T.w/2,z0:T.z-T.d/2,z1:T.z+T.d/2});for(let D of[-1,1]){let k=T.z+D*T.d*.47;gn(T.x,k,T.w,!0),J(T.x,3.82,k,T.w+.32,.13,.2,Ee),J(T.x,3.93,k,T.w+.45,.094,.24,b),bt(T.x,4.52,T.z+D*T.d*.245,T.w+.82,.154,T.d*.525,V,0,st,D*.275,0),J(T.x,4.1,T.z+D*T.d*.515,T.w+.96,.102,.164,A)}J(T.x,4.99,T.z,T.w+1,.157,.184,A),J(T.x,4.16,T.z,T.w,.183,T.d,R);for(let[D,k]of[[266.04,-128.88],[274.19,-128.88]])oe(D,k,Math.round(D));for(let D of h.benches)pu({...D,kind:"bench"});pu({...h.screen,kind:"screen"});for(let[D,k,tt,Y]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])bt(D,Y*.24,k,tt,Y*.61,tt*.74,F,.72,xc,.18,.24);on(265.61,-140.97,7.68,3.89),wt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,mu)}q1(),Y1(),Z1();for(let[h,y]of Ed)Td(h,y)&&At(h,.028,y,3.63,c,!0,.77);Gt(),C1();let J1=jt.length,Od=[],$1=x1({box:J,block:bt,cyl:$,meshPaving:Mt,surface:M,stone:a,wood:o,meadowMap:ve,waterMap:gt,boxG:st,sphere:Et,shutGate:an,door:$i,streetLamp:Td,galleryLamp:fe,ladiesStyle:Re,guardModel:Bi,red:S,plinth:Q,pavingMat:Rt,scene:n,addGardenPondLife:Qh,fullTrees:Od,rockShape:xc});for(let h of ae.patrol.segments){let y=[h.lo+34,h.hi-37,h.lo+(h.hi-h.lo)*.36,h.lo+(h.hi-h.lo)*.67];for(let[w,T]of y.entries()){let z=h.axis==="x",D=z?T:h.wall+h.inward*.93,k=z?h.wall+h.inward*.93:T;xi(D,k)===ae.patrol.level&&_s(D,ae.patrol.level,k,z?h.inward===1?Math.PI:0:h.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+h.id+w,w%2?1:-1)}}di.mount();let gu=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>M(h,null,1)),K1=new Hs(1,1),Bd=U.clone();function qo(h,y,w){Xt.push([h,y,w]),$(h,1.2,y,.115,2.64,Bd);for(let T=0;T<6;T++){let z=T*2.39+w,D=h+Math.cos(z)*(.75+.43*s(T+10)),k=y+Math.sin(z)*(.59+.45*s(T+117)),tt=2.42+s(T+1)*1.25,Y=new K(h,1.66+s(T+35)*.7,y),ct=new K(D,tt,k),ft=ct.clone().sub(Y),Lt=new be(yt,U);Lt.position.copy(Y.clone().addScaledVector(ft,.5)),Lt.scale.set(.047,ft.length(),.047),Lt.quaternion.setFromUnitVectors(new K(0,1,0),ft.normalize()),n.add(Lt),ce.push(Lt);for(let Bt=0;Bt<20;Bt++){let Ht=Bt*2.39,pe=.22+s(Bt+T*37+w*9)*.58,Me=D+Math.sin(Ht)*pe,ye=k+Math.cos(Ht)*pe,Tn=tt+s(Bt+72+T*59)*.62-.29;bt(Me,Tn,ye,.22+s(Bt+52)*.28,.16+s(Bt+73)*.2,.26+s(Bt+624)*.16,gu[(w+T+Bt)%gu.length],Ht,K1)}}}qo(92.11,-73.72,1),qo(92.04,-79.24,2),qo(5.54,4.9,0),qo(5.67,-3,1);for(let h of[...ln.trees,...Sn.trees,...xn.trees,...sn.trees,...jn.trees,...Yc.courts.flatMap(y=>y.trees),...is.trees,...Jr.trees])qo(h.x,h.z,h.variant);for(let[h,y]of[[5.49,-3],[5.54,4.9]])J(h,-.11,y,1.88,.18,1.63,Q),J(h,-.016,y,1.6,.07,1.35,q);n.add(new $a("#b8bfd5","#755641",1.21),new Qa("#c4aa8d",.25));let Qi=new qs("#a3bedf",1.08);if(Qi.position.set(5,12,2),Qi.target.position.set(0,0,-3),n.add(Qi,Qi.target),e){Qi.castShadow=!0;let h=Qi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Qi.shadow.mapSize.set(1024,1024),Qi.shadow.bias=-15e-5,Qi.shadow.normalBias=.026,Mn.shadowMap.autoUpdate=!1,Mn.shadowMap.needsUpdate=!0}let kd=new qs("#ffc284",1.06);kd.position.set(-5,5,9),n.add(kd);let Ec=new qs("#ebd5af",0);Ec.position.set(-5,12,6),n.add(Ec);let Gd=new qs("#ffad62",.53);Gd.position.set(1,2,-14),n.add(Gd);let Tc=new Map;for(let h=0;h<jt.length;h++){let y=jt[h];y.newGround=h>=J1;let w=y.newGround?68:32,T=(y.newGround?"grounds:":"original:")+Math.floor(y.x/w)+","+Math.floor(y.z/w),z=y.g.id+"-"+y.m.id+"-"+T;Tc.has(z)||Tc.set(z,[]),Tc.get(z).push(y)}let Yo=new _n;for(let h of Tc.values()){let y=new _o(h[0].g,h[0].m,h.length);h.forEach((w,T)=>{Yo.position.set(w.x,w.y,w.z),Yo.rotation.set(w.rx,w.rot,w.rz,h[0].newGround?"YXZ":"XYZ"),Yo.scale.set(w.w,w.h,w.d),Yo.updateMatrix(),y.setMatrixAt(T,Yo.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),e&&(y.castShadow=y.material!==H&&y.material!==Ut&&y.material!==Rt,y.receiveShadow=!0),(gu.includes(y.material)||y.material===Bd)&&ee.push(y)}let xu=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ne,h.anisotropy=Math.min(5,Mn.capabilities.getMaxAnisotropy());let y=new Wn({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:hn,toneMapped:!1});for(let[w,T,z]of Xt){let D=3.63+z%3*.22,k=h.image.width/h.image.height,tt=new be(pt,y);tt.position.set(w,D*.5-.045,T),tt.scale.set(D*k*(z%2?-1:1),D,1),n.add(tt),xu.push(tt)}for(let[w,T,z,D]of Od){let k=new be(pt,y);k.position.set(w,z*.5-.053,T),k.scale.set(z*(h.image.width/h.image.height)*(D%2?-1:1),z,1),n.add(k),xu.push(k)}for(let w of[...ee,...ce])w.visible=!1;g()},void 0,()=>{}),ys(),n.updateMatrixWorld(!0);let{x:se,z:ne,yaw:$e}=ha.route.spawn,Ai=-.037,ki=!1,Br=0,kr=0,Gr=0,Gi=null,Vr=null,_u=!1,Vd=0,Zo=window.PTASHKA_PROGRESS,Qe=new URLSearchParams(location.search),vu=Zo?.read(),Hd=Qe.get("preview")?.startsWith("guard-"),Ac=Hd||Qe.get("preview")==="patrol"||Qe.get("preview")==="ring"||Qe.get("preview")==="umen"||Qe.get("preview")==="ladies"||Qe.get("preview")==="service"||Qe.get("preview")==="carving"||Qe.get("preview")==="formal"||Qe.get("preview")==="palace";if(Ac&&(se=208,ne=-394.5,$e=0),Hd){let h={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1],"guard-temple":[307.05,-37.4,.32,!1]};h[Qe.get("preview")]&&([se,ne,$e,ki]=h[Qe.get("preview")]),Qe.get("preview")==="guard-temple"&&Qe.get("detail")==="1"&&(se=306.15,ne=-38.15,$e=0,Ai=.12)}if(Qe.get("preview")==="ring"&&(se=20,ne=491,$e=Math.PI),Qe.get("preview")==="umen"&&(se=162,ne=567,$e=0),Qe.get("preview")==="ladies"&&(se=292,ne=-138,$e=0),Qe.get("preview")==="service"&&($e=Math.PI,se=-111.5,ne=121),Qe.get("preview")==="carving"&&(se=297,ne=-128,$e=0,Ai=.12),Qe.get("preview")==="palace"&&(se=162,ne=311,$e=0,Ai=.035),Qe.get("preview")==="formal"&&(se=162,ne=311,$e=0,Ai=.035),!Ac&&Qe.get("start")==="umen"&&(se=162,ne=514,$e=0),!Ac&&Qe.get("from")!=="cabinet"&&(Qe.get("resume")==="1"||vu?.active==="walk")){let h=vu?.walk,y=!!h&&(h.layer==="wall"||h.layer==null&&bp(h.x,h.z))&&xi(h.x,h.z)!==null,w=h&&(Zp(h)||(vi(h.x,h.z,y)?h:_p(ae.ladies,h,(T,z)=>vi(T,z,!1))??pp(ae.service,h,(T,z)=>vi(T,z,!1))??lp(ae.formal.ritual,h,(T,z)=>vi(T,z,!1))??ip(ae.residential,h,(T,z)=>vi(T,z,!1))??v1(h.x,h.z,dt)));w&&vi(w.x,w.z,w===h&&y)&&(se=w.x,ne=w.z,ki=w===h&&y,$e=w.yaw??h.yaw,Ai=Math.max(-.62,Math.min(.59,w.pitch??h.pitch)))}let Cc=!1,Rc=0,Wd="";function tr(h=!1){if(Ac)return;let y={x:+se.toFixed(5),z:+ne.toFixed(5),yaw:+Math.atan2(Math.sin($e),Math.cos($e)).toFixed(5),pitch:+Ai.toFixed(5),layer:ki?"wall":"ground",label:mn("place").textContent},w=JSON.stringify(y);!h&&(!Cc||Wd===w)||Zo?.save("walk",y,{claim:h})&&(Wd=w,Cc=!0)}function yu(h){for(let y of Xe)y.access=Kp(y.gate,h)}yu(vu),addEventListener("storage",h=>{(h.key===Zo?.key||h.key===null)&&yu(Zo?.read())}),addEventListener("pageshow",()=>yu(Zo?.read())),O(se,ne,0,!0),Gn.dataset.doorLayout=JSON.stringify(Xe.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let ii=new Set,Mu=new qt,Es=new qt,Hr=new qt,Xd=new qt,Su=()=>mn("controls").classList.add("faded"),j1=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];function qd(){_u&&(tr(),location.assign(ha.portals.cabinetDoor.href))}addEventListener("pagehide",()=>tr()),addEventListener("keydown",h=>{Dr.open||$o||window.PTPalaceMap?.isOpen||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&qd(),j1.includes(h.code)&&(h.preventDefault(),ii.add(h.code),Su()))}),addEventListener("keyup",h=>ii.delete(h.code));let Jo=()=>{ii.clear(),Hr.set(0,0),Gi=null,Vr=null,Br=kr=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"),xs.classList.remove("grabbing")};addEventListener("blur",()=>{tr(),Jo()}),document.addEventListener("visibilitychange",()=>{Gr=0,document.hidden&&(tr(),Jo())}),xs.addEventListener("pointerdown",h=>{h.button!==0||Gi||(Gi={id:h.pointerId,x:h.clientX,y:h.clientY},xs.setPointerCapture(h.pointerId),xs.classList.add("grabbing"),Su())}),xs.addEventListener("pointermove",h=>{Gi?.id===h.pointerId&&($e-=(h.clientX-Gi.x)*.0046,Ai=Math.max(-.62,Math.min(.59,Ai-(h.clientY-Gi.y)*.00385)),Gi.x=h.clientX,Gi.y=h.clientY)});let Q1=h=>{Gi?.id===h.pointerId&&(Gi=null,xs.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])xs.addEventListener(h,Q1);function Yd(h){let y=ui.getBoundingClientRect(),w=y.width*.335,T=(h.clientX-(y.left+y.width*.5))/w,z=(h.clientY-(y.top+y.height*.5))/w,D=Math.hypot(T,z);D>1&&(T/=D,z/=D);let k=.13,tt=Math.min(1,D);if(tt<k)Br=kr=0;else{let Y=(tt-k)/(tt*(1-k));Br=T*Y,kr=z*Y}ui.style.setProperty("--jx",T*w+"px"),ui.style.setProperty("--jy",z*w+"px")}ui.addEventListener("pointerdown",h=>{Vr===null&&(Vr=h.pointerId,ui.setPointerCapture(h.pointerId),Yd(h),Su())}),ui.addEventListener("pointermove",h=>{Vr===h.pointerId&&Yd(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])ui.addEventListener(h,y=>{Vr===y.pointerId&&(Vr=null,Br=kr=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"))});E1.onclick=qd,mn("help").onclick=()=>{Jo(),Dr.showModal()},mn("close").onclick=()=>Dr.close(),Dr.addEventListener("click",h=>{h.target===Dr&&Dr.close()});let bu="",ts=null;function wu(){let h=ha.portals.cabinetDoor;_u=Math.hypot(se-h.at[0],ne-h.at[2])<2.1&&(Math.cos($e)<-.22||ne>8.38);let w=la(se,ne)||Zc(se,ne)||(se>89.21?Xc(se,ne):null)||(se>64.38?Wc(se,ne):null)||(ne<-44.28?Hc(se,ne):null)||(ne<-24.62?Vc(se,ne):null)||(se>34.54?Gc(se,ne):null),T=w||(se>10.23?Xu(se,ne):null),z=Math.abs(se)<2.06&&ne>=-15.15&&ne<=9.44||se>=-2.05&&se<=10.25&&ne>=-15.05&&ne<=-10.95;ts=!T&&!z?kc(se,ne,!1,ki):null,ts&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),n.fog.density=.0068,Ec.intensity=.84):!ts&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),n.fog.density=.0265,Ec.intensity=0);let D=ts?.id||(is.labels[w?.id]||Hu[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":T?.surface==="bridge"?"bridge":T?.surface==="grass"?"lawn":T?"courtyard":se>8.04?"gate":se>1.92||ne<-10.9?"turn":ne>6.1?"cabinet":"gallery");bu!==D&&(bu=D,mn("place").textContent=ts?.label||{...is.labels,...Hu,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[bu]),E1.hidden=!_u;let k=Xe.filter(Y=>Y.access==="open"?Kc(se,ne,Y.gate,Y.waiting).near:Math.hypot(se-Y.gate.x,ne-Y.gate.z)<2.1).sort((Y,ct)=>Math.hypot(se-Y.gate.x,ne-Y.gate.z)-Math.hypot(se-ct.gate.x,ne-ct.gate.z))[0],tt=D==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":k?k.gate.label+(k.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":k.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":k.access==="portal"?"":k.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):D==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":D==="courtyard"&&se>33.37&&Math.abs(ne-Fo.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":D==="privateCourt"&&ne<-43&&Math.abs(se-Nr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":D==="garden"&&ne<-70.3&&Math.abs(se-Fr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":D==="eastGarden"&&se>88.1&&Math.abs(ne-Ti.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":D==="sideGallery"&&ne<Yn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":D==="residence"&&ne<-23.45&&Math.abs(se-Ho)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":D==="residence"&&se>60.1&&Math.abs(ne-Bo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":D==="courtyard"&&ne>-5.68&&Math.abs(se-Ur.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";Gn.dataset.surface=ts?.surface||T?.surface||"stone",Gn.dataset.district=ts?.id||(D==="eastGardenBridge"?D:w?.id||""),Gn.dataset.groundsZone=ts?.zone||"",Gn.dataset.groundsLabel=ts?.label||"",Gn.dataset.routeDoors=JSON.stringify(Xe.map(Y=>[Y.gate.id,+Y.open.toFixed(3),Y.guards.length,Y.access])),tt!==Md.textContent&&(Md.textContent=tt,Md.hidden=!tt)}function Zd(){Gn.dataset.position=[se,ne,$e].map(h=>h.toFixed(3)).join(","),Gn.dataset.eyeHeight=t.position.y.toFixed(3),Gn.dataset.walkLayer=ki?"wall":"ground"}let $o=!1,Jd=(h,y,w)=>Js(h,y,w)?w||!Xe.some(({gate:T})=>Math.hypot(h-T.x,y-T.z)<.65):!1,Eu=Qp(window.PT_PALACE_PLAN?.zones||[],Jd),$d=mn("travel-veil"),Kd=mn("travel-message");window.PTFastTravel=Object.freeze({options:h=>Eu.filter(y=>y.region===h).map(({id:y,label:w,x:T,z})=>({id:y,label:w,x:T,z})),async go(h,y){let w=Eu.find(T=>T.region===h&&T.id===y);if(!w||$o||!vi(w.x,w.z,w.wall)||!Jd(w.x,w.z,w.wall))return!1;$o=!0,Jo(),Kd.textContent="";try{return $d?.classList.add("crossing"),Uo||await new Promise(T=>setTimeout(T,150)),se=w.x,ne=w.z,$e=w.yaw,Ai=-.037,ki=w.wall,Gr=0,t.position.set(se,cc+ua(se,ne,ki),ne),t.rotation.set(Ai,$e,0,"YXZ"),O(se,ne,0,!0),wu(),Zd(),tr(!0),Gn.dataset.arrived=w.id,Kd.textContent="\u0412\u044B \u0437\u0434\u0435\u0441\u044C: "+w.label,Uo||await new Promise(T=>setTimeout(T,90)),!0}finally{$o=!1,$d?.classList.remove("crossing")}}}),Gn.dataset.travelDestinations=String(Eu.length);function jd(h){if(requestAnimationFrame(jd),document.hidden){Gr=0;return}let y=Gr?Math.min((h-Gr)/1e3,.12):0;if(Gr=h,!Dr.open&&!$o&&!window.PTPalaceMap?.isOpen){$e+=(Number(ii.has("ArrowLeft"))-Number(ii.has("ArrowRight")))*y*1.68;let T=Number(ii.has("KeyW")||ii.has("ArrowUp"))-Number(ii.has("KeyS")||ii.has("ArrowDown"))-kr,z=Number(ii.has("KeyD"))-Number(ii.has("KeyA"))+Br;Es.set(z,T),Es.lengthSq()>1&&Es.normalize(),Mu.set(-Math.sin($e),-Math.cos($e)),Xd.set(Mu.x*Es.y+Math.cos($e)*Es.x,Mu.y*Es.y-Math.sin($e)*Es.x).multiplyScalar(tm(ii.has("ShiftLeft")||ii.has("ShiftRight"),Math.hypot(Br,kr))),O(se,ne,y);let D=Math.max(1,Math.ceil(y/.016)),k=y/D,tt=1-Math.exp(-k/(Es.lengthSq()>.001?.085:.05));for(let Y=0;Y<D;Y++){Hr.lerp(Xd,tt),Hr.lengthSq()<2e-5&&Hr.set(0,0);let[ct,ft,Lt]=$p(se,ne,Hr.x*k,Hr.y*k,W,ki,Js);se=ct,ne=ft,ki=Lt}if(t.position.set(se,cc+ua(se,ne,ki),ne),t.rotation.set(Ai,$e,0,"YXZ"),h>Vd)if(Vd=h+90,wu(),Zd(),!Cc&&Rc===0){if(tr(!0),Rc=h+800,Cc&&Qe.get("from")==="cabinet"){let Y=new URL(location.href);Y.searchParams.delete("from"),history.replaceState(null,"",Y)}}else h>=Rc&&(Rc=h+800,tr())}for(let T of xu)T.rotation.y=Math.atan2(t.position.x-T.position.x,t.position.z-T.position.z);for(let[T,z,D]of Tt){let k=Uo?0:Math.sin(h*.0029+z)*.01+Math.sin(h*.0057+z)*.005;D?(T.quaternion.copy(t.quaternion),T.material.opacity=.24+k):T.material.emissiveIntensity=1.75+k}let w=Uo?null:h;Ct(w),U1(w,se,ne),B1(w,se,ne);for(let T of $1)T(w,se,ne);Uo||(gt.offset.x=h*7e-6%1,gt.offset.y=h*11e-6%1),di.tick(),Mn.render(n,t)}xs.addEventListener("webglcontextlost",h=>{h.preventDefault(),Jo(),mn("unsupported").hidden=!1},{once:!0}),wu(),requestAnimationFrame(jd)}})();
