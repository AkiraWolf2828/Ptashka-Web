var Gh=Object.freeze([{x:156.8,z:509.85,face:-1,r:.89},{x:167.2,z:509.85,face:-1,r:.89},{x:156.8,z:532.05,face:1,r:.89},{x:167.2,z:532.05,face:1,r:.89}]),wv=new Set(["outer-south","outer-north","family-dry","family-union","family-empress"]);function Ev(n){let t=n?.lunch?.returnChapter?.phase;return["returning","reunion","done"].includes(t)?"night":n?.lunch?.dawn?.phase==="departure"?"dawn":null}function Tv({box:n,block:t,sphere:e},i,s,r,o){let{x:a,z:c,face:l}=i,h=(u,p,g,_,m,f,M=s)=>n(a+u,p,c+l*g,_,m,f,M),d=(u,p,g,_,m,f,M=s,v=0)=>t(a+u,p,c+l*g,_,m,f,M,0,e,0,v);h(0,.085,0,1.56,.16,1.56,r),h(0,.33,0,1.38,.34,1.36,s),h(0,.522,0,1.47,.12,1.46,r),h(0,.591,0,1.4,.05,1.41,s),d(0,1.024,-.15,.42,.55,.49),d(0,1.33,.02,.42,.52,.38),d(0,1.61,.12,.43,.44,.34,r),d(0,1.716,.23,.365,.36,.33),d(0,1.584,.427,.231,.111,.166,r),d(0,1.548,.536,.16,.071,.068,s),d(0,1.646,.528,.132,.066,.094,s),d(0,1.659,.599,.064,.041,.045,o),d(0,1.582,.588,.123,.021,.023,o);for(let u of[-1,1])d(u*.09,1.615,.585,.075,.049,.043),d(u*.101,1.593,.603,.04,.026,.018,s),d(u*.153,1.557,.546,.04,.054,.047,r,u*.2);for(let u of[-1,1]){d(u*.255,1.8,.18,.127,.14,.109,s,u*.26),d(u*.233,1.739,.427,.051,.03,.023,o),d(u*.242,1.783,.386,.092,.043,.069,s,u*.29),d(u*.197,1.55,.319,.161,.151,.137,r),d(u*.284,.978,.095,.156,.41,.154,s,-u*.11),d(u*.289,.682,.189,.178,.117,.261),d(u*.328,.815,-.232,.177,.263,.236);for(let p=0;p<3;p++)d(u*.175+u*p*.075,.648,.365,.065,.044,.081,r)}for(let u=0;u<16;u++){let p=u*Math.PI/8;d(.36*Math.sin(p),1.61+.36*Math.cos(p),.17,.076,.073,.086,s)}d(.414,.91,-.312,.102,.28,.112,r,.47)}function hp(n,t){if(t<=n.z0||t>=n.z1)return 0;let e=(t-n.z0)/(n.z1-n.z0);return(n.x1-n.x0>6.4?.89:.64)*Math.sin(Math.PI*e)**2}var up={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},Vs=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Hh=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Wh(n,t,e,i){let s=up[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:h,keypoints:d}=e,{x0:u,x1:p,z0:g,z1:_}=t,m=(u+p)/2,f=p-u,M=_-g,v=g+M*s.split,x=s.rear?g+M*s.rear:null,A=x?[x,v]:[v];for(let[E,C]of A.entries()){let b=s.gate.map(y=>({at:m+y*f,half:1.43}));o(u,C,p,C,b,2.7,.67);for(let[y,P]of b.entries())a(n+":division-"+E+"-"+y,s.names[0],P.at,C,"z",1,y===0),r([[P.at,C-6],[P.at,C+6]],1.37,"residential"),d.push({id:n+":crossing-"+E+"-"+y,x:P.at,z:C-4})}let w=[g,...A,_];for(let E=0;E<w.length-1;E++){let C=w[E],b=w[E+1],y=(C+b)/2,P=s.names[w.length-2-E];if(n==="princes"&&E===1){let R=[u,m-f*.115,m+f*.115,p],D=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let O=0;O<3;O++){let[N,G]=R.slice(O,O+2),B=(N+G)/2;i.push({id:n,room:n+":south-"+O,name:D[O]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:Vs(N,C,G,b),x:B,z:y}),d.push({id:n+":south-"+O,x:B,z:y}),O&&(o(N,C+.5,N,b-.5,[{at:y,half:1.43}],2.2,.58),a(n+":side-"+O,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",N,y,"x",O===1?1:-1))}}else i.push({id:n,room:n+":yard-"+E,name:P,b:Vs(u,C,p,b),x:m,z:y}),d.push({id:n+":yard-"+E,x:m,z:y});r([[u+9,y],[p-9,y]],1.6,"residential");let U=s.gate.map(R=>m+R*f);for(let R of U)r([[R,C],[R,b]],1.68,"residential");r([[m,C+4],[m,b-4]],1.35,"residential");for(let R of[-1,1]){let D=m+R*(f*.39);c(n+":wing-"+E+"-"+R,Vs(D-3.1,y-8,D+3.1,y-2),s.kind,"s",!1);let O=m+R*(f*.31);l(Vs(O-2.7,y+3,O+2.7,b-5),2),h.push([m+R*3.4,y+2]);let N=m+R*(f*.44);r([[N,y+5],[N,b-4]],1.38,"residential",!0)}if(E===0||s.kind==="royal")for(let R of[-1,1]){let D=m+R*f*.11;c(n+":hall-"+E+"-"+R,Vs(D-3.1,y-12,D+3.1,y-4),s.kind)}}return!0}function Xh(n,t,e){let i=n.find(s=>Hh(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Cv(n,t,e){if(!n.some(i=>Hh(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Kr=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),jr=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,dp={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function qh(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Kr(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function fp(n,t,e){let i=n.find(s=>jr(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function Yh(n,t,e){let i=n.find(r=>jr(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Zh(n,t,e,i){let s=dp[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:h,rockeries:d,lanterns:u,keypoints:p,exits:g}=e,_=(t.x0+t.x1)*.5,m=(t.z0+t.z1)*.5,f=t.z1-t.z0,M=t.x1-t.x0,v=t.z0+f*.615,x=t.z0+f*.49,A=n==="ancestral"?Math.max(_-M*.36,291.5):_-M*.36;i.ritual.push({id:n,b:t,x:_,z:m,split:v,...s}),c(n+":principal",Kr(_-M*.305,t.z0+4.4,_+M*.305,t.z0+Math.min(18,f*.252)),"royal","s",!0);for(let C of[-1,1]){let b=_+C*M*.31,y=C<0?A:_+M*.36;if(c(n+":wing:"+C,Kr(b-3.1,t.z1-f*.24,b+3.1,t.z1-3.4),"ritual","n",!1),r([[y,t.z0+f*.41],[y,v-3.3]],1.25,"ceremony",!0),r([[y,v-3.3],[y,v+3.3]],1.23,"ceremony"),r([[y,v+3.3],[y,t.z1-f*.24-1.6]],1.25,"ceremony",!0),r([[y,x],[_,x]],1.29,"ceremony"),u.push([_+C*5.1,v+3.46],[_+C*5.1,v-5.3]),n!=="ancestral"){let P=_+C*M*.215;l(Kr(P-4.1,x-5.2,P+4.1,x+3.1),0),s.garden==="pine"?h.push({x:P+.12,z:x-2.7,s:.92}):d.push({x:P+.21,z:x-1.6,r:1.55,h:1.33})}else{let P={x:_+C*6.6,z:x-2.4,r:.66};i.ritualObjects.push({...P,kind:"bronze"})}}{o(t.x0,v,t.x1,v,[{at:_,half:1.43},{at:A,half:1.43},{at:_+M*.36,half:1.43}],2.24,.46);for(let[C,b]of[[_,"axis"],[A,"west"],[_+M*.36,"east"]])a(n+":inner:"+b,s.back,C,v,"z",1,!1)}r([[_,t.z0+f*.274],[_,t.z1]],2.62,"ceremony");let w=t.z1-(n==="ancestral"?5:Math.min(11,f*.25)),E=t.z1-1.56;for(let C of[-1,1]){if(!g.includes(C<0?"w":"e"))continue;let b=C<0?t.x0:t.x1,y=b-C*2.15;r([[b,w],[y,w],[y,E],[_,E]],1.13,"ceremony")}return p.push({id:n+":ritual-front",x:_,z:v+7},{id:n+":ritual-back",x:_,z:x-3.1}),!0}function Jh(n,t,e){let i=n.find(s=>jr(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Iv(n,t,e){if(!t||!n.some(i=>jr(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Qr=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Mc=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,$h={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Kh=Object.keys($h);function jh(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,h){let[d,u,p,g]=$h[n],_=t.x1-t.x0,m=t.z1-t.z0,f=(t.x0+t.x1)*.5,M=(t.z0+t.z1)*.5,v=Math.min(11,m*.21),x=Math.min(23,_*.32),A=t.z0+2.9,w=t.z1-2.9,E=f-_*.27,C=f+_*.27;e(n+":store",Qr(E-x*.5,A,E+x*.5,A+v),"service","s",!0),e(n+":work",Qr(C-x*.5,w-v,C+x*.5,w),"service","n",!0);let b=[f,t.z1-6.1],y={id:n,b:t,front:d,back:u,x:f,z:M,entry:b};l.push(y),i([[f,t.z0],[f,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[U,R]of[[E,1],[C,-1]]){let D=U+(U<f?-1:1)*x*.42,O=R===1?A+v+3.3:t.z0+4,N=R===1?t.z1-12:w-v-3.3;N-O>6.1&&(i([[D,O],[D,N]],1.63,"service",!0),i([[D,(O+N)/2],[f,(O+N)/2]],1.37,"service"))}let P=[[E,M+m*.095,p],[C,M-m*.095,g]];for(let[U,R,D]of P){let O=Qr(U-3.05,R-2.02,U+3.05,R+2.02);h.push({kind:D,x:U,z:R,b:O}),a.push([U-3.47,R+2.2],[U+3.47,R-2.23])}if(m>45)for(let U of[-1,1]){let R=f+U*_*.12,D=t.z0+m*.22;r(Qr(R-2.2,D-2.05,R+2.2,D+2.05),0),o.push({x:R,z:D,s:.73})}c.push({id:n+":service-front",x:f,z:t.z1-6.1},{id:n+":service-back",x:f,z:t.z0+6.1})}function Qh(n,t,e){let i=n.find(s=>Mc(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function Lv(n,t,e){if(!t||!n.some(s=>Mc(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>Mc(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var eu="east-palaces-2:main",tu="ladyHall",nu="east-palaces-2:south-passage";function pp(n){if(n.kind==="tower")return null;let t=n.kind==="royal",e=n.face==="n"?-1:1,i=Math.min(15,Math.max(3,Math.floor(n.w/(n.monument?8:t?5.5:3.5)))|1),s=n.id===eu,r=n.id===Ve.pavilion,o=n.z+e*n.d/2;return{id:n.id,x:n.x,z:o,side:e,bays:i,live:s,through:r,width:s||r?2.84:Math.min(t?4.6:2.86,(n.w-.8)/i-.27)}}function Uv(n){let t=n.find(i=>i.id===eu);if(!t)return null;let e=pp(t);return Object.freeze({id:tu,label:"\u0426\u0435\u0440\u0435\u043C\u043E\u043D\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u043B \u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D\u0430",x:e.x,z:e.z,axis:"z",connected:!0,portal:tu})}var Ve=Object.freeze({court:"east-palaces-2",pavilion:"east-palaces-2:chamber",x:262,exitZ:-203.6,yaw:Math.PI,path:{x0:259.65,z0:-204.05,x1:264.35,z1:-188.16},exit:{gateZ:-188,wallZ:-183,turnZ:-179.9,streetX:292,half:1.55},plum:[[258.05,-198.94,4.52,421],[266.04,-198.22,4.78,728],[256.15,-194.32,3.54,629],[267.8,-193.91,3.79,532]],canopy:[[254.2,-189.32,6.12,181],[271.36,-189.76,6.53,212]],layered:[["magnolia",249.1,-197.1,5.6,921,1.1],["bamboo",251.05,-191.8,4.35,230,.95],["plum",273.3,-196.4,4.25,684,1.13],["bamboo",274.15,-186.5,4.8,393,1.12],["ginkgo",254.72,-184.95,6.8,315,1.11],["magnolia",270.5,-185.7,5.8,602,1.03]],beds:[{x0:253.65,z0:-202.2,x1:259.34,z1:-191.04},{x0:264.65,z0:-202.2,x1:272.74,z1:-191.04}],rocks:[[257,-200.52,1.02,.58],[267.07,-199.72,1.2,.69],[257.14,-195.18,.72,.44],[267.57,-195.55,.97,.55]]}),Nv=(n,t)=>!(Ve.plum.some(([e,i])=>Math.hypot(n-e,t-i)<.4)||Ve.canopy.some(([e,i])=>Math.hypot(n-e,t-i)<.46)||Ve.layered.some(([e,i,s])=>Math.hypot(n-i,t-s)<(e==="bamboo"?.48:.4))||Ve.rocks.some(([e,i,s])=>Math.hypot(n-e,t-i)<s*.48+.15));var vi=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),iu=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,mp=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function su(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:h,galleries:d,rockeries:u,water:p,keypoints:g},_,m){let f=+n.split("-").at(-1),M=n.startsWith("east"),[v,x]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],A=f%2?"w":"e",w=f%2?"e":"w",E=A==="w"?1:-1,C=e.z1-Math.min(11,(e.z1-e.z0)*.25),b=e.z0+10.2,y=x+.4,P=w==="w"?e.x0:e.x1,U={id:n,name:t,b:e,wing:M?"east-palaces":"west-palaces",frontZ:C,backZ:b,entryX:A==="w"?e.x0:e.x1,wx:P,mid:y,theme:mp[f]};_.push(U);let R=e.x1-e.x0;o(n+":main",vi(v-R*.255,e.z0+2.68,v+R*.255,e.z0+8.13),"ladies","s",!0);let D=n===Ve.court;if(D){o(n+":chamber",vi(v-5.25,e.z1-5,v+5.25,e.z1-1.6),"ladies","n",!1);for(let et of Ve.beds)c(et,0)}else o(n+":chamber",vi(v+E*R*.13-3.1,e.z1-5,v+E*R*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,y,e.x1,y,[{at:v,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",v,y,"z",1,!1);let O=[[U.entryX,C],[v,C],[v,y],[v,b],[P,b]];a(O,1.34,"residence"),a([[v,e.z0+8.14],[v,b]],1.18,"residence");let N=v-E*R*.3,G=y-1.44;a([[N,e.z0+3.7],[N,G]],1.35,"ladies",!0),a([[N,G],[v,G]],.98,"residence");let B=vi(v-R*.26,y+.94,v-R*.1,C-1.43),Y=vi(v+R*.1,y+.94,v+R*.26,C-1.43);for(let et of[B,Y])et.z1-et.z0>.55&&c(et,0);let Z=v+E*R*.3,K=y-2.85,rt=vi(Z-3.3,K-2.2,Z+3.3,K+2);if(c(rt,0),m.plots.push({x:Z,z:K,kind:f===3?"bamboo":f===1?"rock":f===2||f===5?"pond":f===4?"pavilion":"peony",n:f,wing:U.wing}),f===2||f===5){let et=vi(Z-3.04,K-1.84,Z+3.04,K+1.57);p.push({id:n+":pond",b:et})}else f===4?d.push({x:Z-2.2,z:K,a:Z+2.2,b:K,w:1.45,pavilion:!0,carved:!0}):f===1?u.push({x:Z+.7,z:K,r:1.32,h:1.27},{x:Z-1.43,z:K+.35,r:.61,h:.58}):f===0&&l.push({x:Z+1.8,z:K+.68,s:.68});for(let et of[-1,1]){let W=v+et*R*.25;m.benches.push({x:W,z:e.z1-2,w:1.9,d:.56}),D?h.push([v+et*9.3,y-1.2],[v+et*6.8,e.z0+8.8]):h.push([v+et*2.35,y-1.55],[v+et*2.43,e.z0+8.8])}return g.push({id:n+":forecourt",x:v,z:C},{id:n+":back-garden",x:v,z:b}),U}function ru(n,t,e){let i=n.find(r=>iu(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function zv(n,t,e){if(!t||!n.some(i=>iu(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var to=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),en=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var ou=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Sc=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?to(t,r,e,o):to(r,t,o,e)},bc=ou.map(n=>({...n,b:Sc(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),au=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:to(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),Gs=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=ou.find(r=>r.id===n);return{...s,t,id:e,label:i,run:Sc(s,t-1.94,t+1.94,3.74,23.74),landing:Sc(s,t-1.94,t+1.94,1.3,3.76)}}),gp=to(193.25,-426.38,501.5,-423.51),wc={level:8.77,half:1.44,segments:bc,corners:au,stairs:Gs};function xp(n,t){for(let e of bc)if(en(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of Gs){if(en(i,n,t))return 8.77;if(en(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function kv(n,t){return en(gp,n,t)||Gs.slice(0,2).some(e=>en(e.run,n,t)||en(e.landing,n,t))}function cu(n,t){for(let e of au)if(en(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of bc)if(en(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of Gs)if(en(e,n,t)||en(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Vv=(n,t)=>Gs.some(e=>en(e.run,n,t)||en(e.landing,n,t));var lu=[[25.39,-14.51,0,26.03,-14.51],[25.39,-11.27,0,26.03,-11.27],[27.87,-6.27,0,28.51,-6.27],[17.14,-20.3,0,16.45,-19.9],[52.59,-10.91,0,52.17,-14.08],[51.96,-37.43,0,51.68,-37.59],[56.9,-37.42,0,56.65,-37.61],[51.93,-42.46,0,52.23,-42.34],[56.72,-42.44,0,57.03,-42.36],[51.54,-55.89,0,51.42,-56.19],[56.42,-64.35,0,57,-63.59],[80.55,-59.71,0,79.76,-59.81],[70.19,-38.06,0,68.95,-37.73],[71.04,-15.47,0,73.12,-15.47],[71.47,-90.2,0,73.21,-89.97],[78.8,-90.92,0,78.93,-89.97],[515.47,-153,8.77,515.47,-151.72],[21,519.47,8.77,22.28,519.47],[311,519.47,8.77,312.28,519.47],[132.2,473,0,131.57,472.92],[191.8,473,0,192.42,472.83],[132.2,495,0,132.2,496.18],[191.8,495,0,191.8,496.18],[-147.96,-333.01,0,-148.39,-334.04],[-73.98,-348.59,0,-73.74,-348.17],[-114.79,-207.09,0,-114.97,-207.53],[-86.62,165.22,0,-86.38,165.81],[-87.54,287.19,0,-87.24,287.32],[-141.31,410.47,0,-140.99,411.02],[-79.75,399.07,0,-80.05,398.95],[-11.65,-241.65,0,-11.9,-242.58],[68.65,-241.65,0,68.4,-242.58],[-11.65,-196.65,0,-11.9,-197.58],[68.65,-196.65,0,68.4,-197.58],[-11.65,-151.65,0,-11.9,-152.58],[68.65,-151.65,0,68.4,-152.58],[264.35,-236.15,0,264.1,-237.08],[319.65,-236.15,0,319.4,-237.08],[264.35,-199.15,0,264.1,-200.08],[319.65,-199.15,0,319.4,-200.08],[259.65,-162.15,0,259.4,-164.05],[264.35,-162.15,0,264.1,-164.05],[319.65,-162.15,0,319.4,-164.05],[324.35,-162.15,0,324.1,-164.05],[286,-136,0,286.21,-135.23],[286,-114,0,286.32,-114],[166.4,-306.82,0,166.68,-306.66],[-124.6,88.58,0,-124.88,88.42],[129.86,439.3,0,129.86,440.24],[136.14,439.3,0,136.14,440.24],[144.36,439.3,0,144.36,440.24],[150.64,439.3,0,150.64,440.24],[158.86,439.3,0,157.95,440.21],[165.14,439.3,0,166.16,440.08],[173.36,439.3,0,173.36,440.24],[179.64,439.3,0,179.64,440.24],[187.86,439.3,0,187.86,440.24],[194.14,439.3,0,194.14,440.24],[157.6,-497,0,157.6,-497.59],[157.6,-493,0,157.6,-492.41],[166.4,-497,0,166.4,-497.59],[166.4,-493,0,166.4,-492.41],[157.6,590,0,157.6,589.41],[157.6,594,0,157.6,594.59],[166.4,590,0,166.4,589.41],[166.4,594,0,166.4,594.59],[-294,178.6,0,-294.59,178.6],[-290,178.6,0,-289.41,178.6],[-294,187.4,0,-294.59,187.4],[-290,187.4,0,-289.41,187.4],[585,178.6,0,584.41,178.6],[589,178.6,0,589.59,178.6],[585,187.4,0,584.41,187.4],[589,187.4,0,589.59,187.4],[204.48,-398.5,0,204.07,-400.05],[211.52,-398.5,0,211.11,-400.05],[484.48,-398.5,0,484.07,-400.05],[16.48,494.5,0,16.89,496.05],[23.52,494.5,0,23.93,496.05],[306.48,494.5,0,306.89,496.05],[313.52,494.5,0,313.93,496.05],[174,-337,0,174.18,-336.56],[198,-333,0,198,-334.92],[207,-315,0,206.51,-316.18]],hu=(n,t,e)=>[n.toFixed(2),t.toFixed(2),e.toFixed(2)].join(","),_p=new Map(lu.map(([n,t,e,i,s])=>[hu(n,t,e),[i,s]])),vp=(n,t,e=0)=>_p.get(hu(n,t,e))??[n,t],Hs=n=>n.map(([t,e])=>vp(t,e)),eo=new Map,uu=(n,t)=>Math.floor(n/12)+":"+Math.floor(t/12);for(let[,,n,t,e]of lu){let i=uu(t,e);eo.has(i)||eo.set(i,[]),eo.get(i).push([n,t,e])}function Hv(n,t,e=!1,i=null,s=null){for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=eo.get(uu(n+r*12,t+o*12));if(a)for(let[c,l,h]of a){if(c>=3!==e)continue;let d=(n-l)**2+(t-h)**2;if(d<.32**2){let u=i===null||s===null?1/0:(i-l)**2+(s-h)**2;if(!(d>u+5e-4))return!1}}}return!0}var $i=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:Hs([[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]]),exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),Ee=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,yp={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},du={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function qv(n,t){if(!Ee($i.bounds,n,t)&&!Ee(du,n,t)||n<10.58&&!Ee(du,n,t)||$i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||$i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=$i.bridges.find(s=>Ee(s,n,t));if(e)return{id:e.id,surface:"bridge"};if(Ee(yp,n,t))return null;let i=$i.lawns.find(s=>Ee(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Yv(n,t){let e=$i.bridges.find(s=>Ee(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var Ae=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Xs=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],yi=2.16,Mp=Xs.slice(1).map(([n,t],e)=>{let[i,s]=Xs[e],r=e===0?.34:yi,o=e===Xs.length-2?.34:yi;if(n===i){let c=Math.sign(t-s);return Ae(n-yi,n+yi,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Ae(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-yi,t+yi)}),Ec=Ae(240.13,258.53,-104.05,-91.35),Sp=Ae(241.37,257.24,-112.24,-103.98),bp=Ae(240.94,258.05,-107.08,-103.98),io=Ae(252.56,257.86,-112.33,-107.08),no=249.34,Ws=254.48,Tc=Object.freeze({x:255.12,z0:-80.4,z1:-30.4,d:.23}),wp=[{id:"juniorRoomWest",x:243.68,bounds:Ae(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Ae(246.43,252.56,-112.33,-107.08)}],Ge=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),Ep=1.51,fu=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Ep,arms:[Ae(258.18,275.51,-102.51,-99.49),Ae(272.49,275.51,-114.34,-99.49)],bounds:Ae(260,285,-134,-114),lawns:[Ae(261.12,269.02,-126.44,-115.6),Ae(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:Hs([[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]]),hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Tp(n,t){let e=fu;if(e.arms.some(s=>Ee(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!Ee(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>Ee(s,n,t))?"grass":"stone"}}var Ap=Object.freeze({line:Xs,arms:Mp,w:yi,court:Ec,room:io,threshold:Ws,gallery:bp,courtyardEntry:no,adjacentRooms:wp,lawns:[Ae(241.66,246.31,-101.98,-94.48),Ae(252.03,257.07,-102.72,-101.78),Ae(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:Hs([[246.5,-100.36],[252.16,-100.45]]),labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[Ge("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),Ge("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),Ge("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),Ge("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),Ge("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),Ge("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),Ge("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),Ge("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),Ge("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),Ge("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),Ge("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",no,Ec.z0,"z",1),{...Ge("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ws,io.z1,"z",0),portal:"quarters"},Ge("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),Ge("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Xs,[244.7,-95.12],[249.34,-99.7],[no,Ec.z0],[no,-105.65],[Ws,-105.65],[Ws,io.z1]]});function Cp(n,t){let e=Ap;if(e.arms.some(r=>Ee(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return Ee(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:Ee(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-fu.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>Ee(r,n,t))?"grass":"stone"}:Tp(n,t)}function Kv(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!Ee(Sp,t,e)&&!Ee(io,t,e)?null:!Cp(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ws,z:-105.74,yaw:0,pitch:-.04}:null}function jv(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Qv(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ra="177";var Vu=0,Tl=1,Gu=2;var Al=1,Hu=2,An=3,Vn=0,Oe=1,ze=2,Wn=0,Ai=1,Cl=2,Rl=3,Il=4,Wu=5,si=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,ju=203,Co=204,Ro=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,oa=0,aa=1,ca=2,Ci=3,la=4,ha=5,ua=6,da=7,Pl=0,cd=1,ld=2,Xn=0,hd=1,ud=2,dd=3,fd=4,pd=5,md=6,gd=7;var Ll=300,Ui=301,Ni=302,fa=303,pa=304,Ir=306,ds=1e3,ii=1001,Io=1002,We=1003,xd=1004;var Pr=1005;var un=1006,ma=1007;var li=1008;var mn=1009,Dl=1010,Ul=1011,ws=1012,ga=1013,hi=1014,gn=1015,Es=1016,xa=1017,_a=1018,Ts=1020,Nl=35902,Fl=1021,Ol=1022,sn=1023,fs=1026,As=1027,va=1028,ya=1029,zl=1030,Ma=1031;var Sa=1033,Lr=33776,Dr=33777,Ur=33778,Nr=33779,ba=35840,wa=35841,Ea=35842,Ta=35843,Aa=36196,Ca=37492,Ra=37496,Ia=37808,Pa=37809,La=37810,Da=37811,Ua=37812,Na=37813,Fa=37814,Oa=37815,za=37816,Ba=37817,ka=37818,Va=37819,Ga=37820,Ha=37821,Fr=36492,Wa=36494,Xa=36495,Bl=36283,qa=36284,Ya=36285,Za=36286;var sr=2300,Po=2301,Ao=2302,Qc=2400,tl=2401,el=2402;var _d=3200,vd=3201;var kl=0,yd=1,qn="",Ne="srgb",Ri="srgb-linear",rr="linear",oe="srgb";var Ei=7680;var nl=519,Md=512,Sd=513,bd=514,Vl=515,wd=516,Ed=517,Td=518,Ad=519,il=35044,Rp=35048;var Gl="300 es",Sn=2e3,or=2001;var Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,tr=Math.PI/180,ps=180/Math.PI;function Fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Hl(n,t){return(n%t+t)%t}function Ip(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Pp(n,t,e){return n!==t?(e-n)/(t-n):0}function er(n,t,e){return(1-e)*n+e*t}function Lp(n,t,e,i){return er(n,t,1-Math.exp(-e*i))}function Dp(n,t=1){return t-Math.abs(Hl(n,t*2)-t)}function Up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Op(n,t){return n+Math.random()*(t-n)}function zp(n){return n*(.5-Math.random())}function Bp(n){n!==void 0&&(pu=n);let t=pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(n){return n*tr}function Vp(n){return n*ps}function Gp(n){return(n&n-1)===0&&n!==0}function Hp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qp={DEG2RAD:tr,RAD2DEG:ps,generateUUID:Fi,clamp:Zt,euclideanModulo:Hl,mapLinear:Ip,inverseLerp:Pp,lerp:er,damp:Lp,pingpong:Dp,smoothstep:Up,smootherstep:Np,randInt:Fp,randFloat:Op,randFloatSpread:zp,seededRandom:Bp,degToRad:kp,radToDeg:Vp,isPowerOfTwo:Gp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:Ue,denormalize:hs},ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==p||h!==g){let m=1-a,f=c*u+l*p+h*g+d*_,M=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,f*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let x=a*M;if(c=c*m+u*x,l=l*m+p*x,h=h*m+g*x,d=d*m+_*x,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-a*p,t[e+2]=l*g+h*p+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new F,mu=new Hn,qt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],M=s[1],v=s[4],x=s[7],A=s[2],w=s[5],E=s[8];return r[0]=o*_+a*M+c*A,r[3]=o*m+a*v+c*w,r[6]=o*f+a*x+c*E,r[1]=l*_+h*M+d*A,r[4]=l*m+h*v+d*w,r[7]=l*f+h*x+d*E,r[2]=u*_+p*M+g*A,r[5]=u*m+p*v+g*w,r[8]=u*f+p*x+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=e*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new qt;function Wl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ms(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cd(){let n=ms("canvas");return n.style.display="block",n}var gu={};function Ii(n){n in gu||(gu[n]=!0,console.warn(n))}function Rd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Id(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let n={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?rr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ii("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ii("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ri]:{primaries:t,whitePoint:i,transfer:rr,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}var jt=Yp();function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ki,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ki===void 0&&(Ki=ms("canvas")),Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ki}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ms("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(kn(e[i]/255)*255):e[i]=kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rc(s[o].image)):r.push(Rc(s[o]))}else r=Rc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,Ic=new F,Ie=class n extends Gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,r=un,o=li,a=sn,c=mn,l=n.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Fi(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Ll;Ie.DEFAULT_ANISOTROPY=1;var re=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,A=(f+1)/2,w=(h+u)/4,E=(d+_)/4,C=(g+m)/4;return v>x&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=E/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends Gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ie(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Do{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ar=class extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),so.copy(i.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),ro.subVectors(this.max,qs),ji.subVectors(t.a,qs),Qi.subVectors(t.b,qs),ts.subVectors(t.c,qs),$n.subVectors(Qi,ji),Kn.subVectors(ts,Qi),Mi.subVectors(ji,ts);let e=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-Mi.z,Mi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,Mi.z,0,-Mi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-Mi.y,Mi.x,0];return!Pc(e,ji,Qi,ts,ro)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,ji,Qi,ts,ro))?!1:(oo.crossVectors($n,Kn),e=[oo.x,oo.y,oo.z],Pc(e,ji,Qi,ts,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new F,new F,new F,new F,new F,new F,new F,new F],cn=new F,so=new En,ji=new F,Qi=new F,ts=new F,$n=new F,Kn=new F,Mi=new F,qs=new F,ro=new F,oo=new F,Si=new F;function Pc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Si.fromArray(n,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $p=new En,Ys=new F,Lc=new F,ri=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Lc)),this.expandByPoint(Ys.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fn=new F,Dc=new F,ao=new F,jn=new F,Uc=new F,co=new F,Nc=new F,No=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dc.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=jn.dot(this.direction),c=-jn.dot(ao),l=jn.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dc).addScaledVector(ao,u),p}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,i,s,r){Uc.subVectors(e,t),co.subVectors(i,t),Nc.crossVectors(Uc,co);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(co.crossVectors(jn,co));if(c<0)return null;let l=a*this.direction.dot(Uc.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(Nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,c,l,h,d,u,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,p,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,d,u,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,jp)}lookAt(t,e,i){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Qn.crossVectors(i,Ze),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Qn.crossVectors(i,Ze)),Qn.normalize(),lo.crossVectors(Ze,Qn),s[0]=Qn.x,s[4]=lo.x,s[8]=Ze.x,s[1]=Qn.y,s[5]=lo.y,s[9]=Ze.y,s[2]=Qn.z,s[6]=lo.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],M=i[3],v=i[7],x=i[11],A=i[15],w=s[0],E=s[4],C=s[8],b=s[12],y=s[1],P=s[5],U=s[9],R=s[13],D=s[2],O=s[6],N=s[10],G=s[14],B=s[3],Y=s[7],Z=s[11],K=s[15];return r[0]=o*w+a*y+c*D+l*B,r[4]=o*E+a*P+c*O+l*Y,r[8]=o*C+a*U+c*N+l*Z,r[12]=o*b+a*R+c*G+l*K,r[1]=h*w+d*y+u*D+p*B,r[5]=h*E+d*P+u*O+p*Y,r[9]=h*C+d*U+u*N+p*Z,r[13]=h*b+d*R+u*G+p*K,r[2]=g*w+_*y+m*D+f*B,r[6]=g*E+_*P+m*O+f*Y,r[10]=g*C+_*U+m*N+f*Z,r[14]=g*b+_*R+m*G+f*K,r[3]=M*w+v*y+x*D+A*B,r[7]=M*E+v*P+x*O+A*Y,r[11]=M*C+v*U+x*N+A*Z,r[15]=M*b+v*R+x*G+A*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*p-i*c*p)+_*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+e*l*d-e*a*p-r*o*d+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-e*c*d+e*a*u+s*o*d-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],M=d*m*l-_*u*l+_*c*p-a*m*p-d*c*f+a*u*f,v=g*u*l-h*m*l-g*c*p+o*m*p+h*c*f-o*u*f,x=h*_*l-g*d*l+g*a*p-o*_*p-h*a*f+o*d*f,A=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,w=e*M+i*v+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=M*E,t[1]=(_*u*r-d*m*r-_*s*p+i*m*p+d*s*f-i*u*f)*E,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*f+i*c*f)*E,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*p-i*c*p)*E,t[4]=v*E,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*E,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*E,t[8]=x*E,t[9]=(g*d*r-h*_*r-g*i*p+e*_*p+h*i*f-e*d*f)*E,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*f+e*a*f)*E,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*p-e*a*p)*E,t[12]=A*E,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*m+e*d*m)*E,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*E,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*u+e*a*u)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,p=r*h,g=r*d,_=o*h,m=o*d,f=a*d,M=c*l,v=c*h,x=c*d,A=i.x,w=i.y,E=i.z;return s[0]=(1-(_+f))*A,s[1]=(p+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(p-x)*w,s[5]=(1-(u+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(m-M)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);let l=1/r,h=1/o,d=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,e.setFromRotationMatrix(ln),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Sn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(a===Sn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===or)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Sn){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*l,p=(i+s)*h,g,_;if(a===Sn)g=(o+r)*d,_=-2*d;else if(a===or)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},es=new F,ln=new ae,Kp=new F(0,0,0),jp=new F(1,1,1),Qn=new F,lo=new F,Ze=new F,vu=new ae,yu=new Hn,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,Mu=new F,ns=new Hn,On=new ae,ho=new F,Zs=new F,tm=new F,em=new Hn,Su=new F(1,0,0),bu=new F(0,1,0),wu=new F(0,0,1),Eu={type:"added"},nm={type:"removed"},is={type:"childadded",child:null},Fc={type:"childremoved",child:null},me=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new dn,i=new Hn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new qt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ho.copy(t):ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Zs,ho,this.up):On.lookAt(ho,Zs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(On),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};me.DEFAULT_UP=new F(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new F,zn=new F,Oc=new F,Bn=new F,ss=new F,rs=new F,Tu=new F,zc=new F,Bc=new F,kc=new F,Vc=new re,Gc=new re,Hc=new re,ni=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hn.subVectors(s,e),zn.subVectors(i,e),Oc.subVectors(t,e);let o=hn.dot(hn),a=hn.dot(zn),c=hn.dot(Oc),l=zn.dot(zn),h=zn.dot(Oc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Vc.setScalar(0),Gc.setScalar(0),Hc.setScalar(0),Vc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,i),Hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(t,e,i,s){return hn.subVectors(i,e),zn.subVectors(t,e),hn.cross(zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),hn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,i),rs.subVectors(r,i),zc.subVectors(t,i);let c=ss.dot(zc),l=rs.dot(zc);if(c<=0&&l<=0)return e.copy(i);Bc.subVectors(t,s);let h=ss.dot(Bc),d=rs.dot(Bc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(ss,o);kc.subVectors(t,r);let p=ss.dot(kc),g=rs.dot(kc);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(rs,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Tu.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Tu,a);let f=1/(m+_+u);return o=_*f,a=u*f,e.copy(i).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=Hl(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wc(o,r,t+1/3),this.g=Wc(o,r,t),this.b=Wc(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=Ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return jt.workingToColorSpace(Re.copy(this),t),Math.round(Zt(Re.r*255,0,255))*65536+Math.round(Zt(Re.g*255,0,255))*256+Math.round(Zt(Re.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Re.copy(this),e);let i=Re.r,s=Re.g,r=Re.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ne){jt.workingToColorSpace(Re.copy(this),t);let e=Re.r,i=Re.g,s=Re.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(uo);let i=er(ti.h,uo.h,e),s=er(ti.s,uo.s,e),r=er(ti.l,uo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new ht;ht.NAMES=Ld;var im=0,oi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Ai,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Ro,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Co&&(i.blendSrc=this.blendSrc),this.blendDst!==Ro&&(i.blendDst=this.blendDst),this.blendEquation!==si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lr=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new F,fo=new ut,sm=0,He=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=il,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var hr=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ur=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},rm=0,nn=new ae,Xc=new me,os=new F,Je=new En,Js=new En,Se=new F,xe=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,i){return nn.makeTranslation(t,e,i),this.applyMatrix4(nn),this}scale(t,e,i){return nn.makeScale(t,e,i),this.applyMatrix4(nn),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(Je.min,Js.min),Je.expandByPoint(Se),Se.addVectors(Je.max,Js.max),Je.expandByPoint(Se)):(Je.expandByPoint(Js.min),Je.expandByPoint(Js.max))}Je.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Se));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Se.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),Se.add(os)),s=Math.max(s,i.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new F,c[C]=new F;let l=new F,h=new F,d=new F,u=new ut,p=new ut,g=new ut,_=new F,m=new F;function f(C,b,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,y),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(_),a[b].add(_),a[y].add(_),c[C].add(m),c[b].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){let y=M[C],P=y.start,U=y.count;for(let R=P,D=P+U;R<D;R+=3)f(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new F,x=new F,A=new F,w=new F;function E(C){A.fromBufferAttribute(s,C),w.copy(A);let b=a[C];v.copy(b),v.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(w,b);let P=x.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=M.length;C<b;++C){let y=M[C],P=y.start,U=y.count;for(let R=P,D=P+U;R<D;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new He(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new ae,bi=new No,po=new ri,Cu=new F,mo=new F,go=new F,xo=new F,qc=new F,_o=new F,Ru=new F,vo=new F,Xe=class extends me{constructor(t=new xe,e=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(qc.fromBufferAttribute(d,t),o?_o.addScaledVector(qc,h):_o.addScaledVector(qc.sub(e),h))}e.add(_o)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(po.containsPoint(bi.origin)===!1&&(bi.intersectSphere(po,Cu)===null||bi.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Au.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Au),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,A=v;x<A;x+=3){let w=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);s=yo(this,f,t,i,l,h,d,w,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=yo(this,o,t,i,l,h,d,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,A=v;x<A;x+=3){let w=x,E=x+1,C=x+2;s=yo(this,f,t,i,l,h,d,w,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let M=m,v=m+1,x=m+2;s=yo(this,o,t,i,l,h,d,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function om(n,t,e,i,s,r,o,a){let c;if(t.side===Oe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Vn,a),c===null)return null;vo.copy(a),vo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:n}}function yo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,mo),n.getVertexPosition(c,go),n.getVertexPosition(l,xo);let h=om(n,t,e,i,mo,go,xo,Ru);if(h){let d=new F;ni.getBarycoord(Ru,mo,go,xo,d),s&&(h.uv=ni.getInterpolatedAttribute(s,a,c,l,d,new ut)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,c,l,d,new ut)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,c,l,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};ni.getNormal(mo,go,xo,u.normal),h.face=u,h.barycoord=d}return h}var xs=class n extends xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function g(_,m,f,M,v,x,A,w,E,C,b){let y=x/E,P=A/C,U=x/2,R=A/2,D=w/2,O=E+1,N=C+1,G=0,B=0,Y=new F;for(let Z=0;Z<N;Z++){let K=Z*P-R;for(let rt=0;rt<O;rt++){let et=rt*y-U;Y[_]=et*M,Y[m]=K*v,Y[f]=D,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[f]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(rt/E),d.push(1-Z/C),G+=1}}for(let Z=0;Z<C;Z++)for(let K=0;K<E;K++){let rt=u+K+O*Z,et=u+K+O*(Z+1),W=u+(K+1)+O*(Z+1),Q=u+(K+1)+O*Z;c.push(rt,et,Q),c.push(et,W,Q),B+=6}a.addGroup(p,B,b),p+=B,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Oi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pe(n){let t={};for(let e=0;e<n.length;e++){let i=Oi(n[e]);for(let s in i)t[s]=i[s]}return t}function am(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Dd={clone:Oi,merge:Pe},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},dr=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new F,Iu=new ut,Pu=new ut,Fe=class extends dr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},as=-90,cs=1,Fo=class extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(as,cs,t,e);s.layers=this.layers,this.add(s);let r=new Fe(as,cs,t,e);r.layers=this.layers,this.add(r);let o=new Fe(as,cs,t,e);o.layers=this.layers,this.add(o);let a=new Fe(as,cs,t,e);a.layers=this.layers,this.add(a);let c=new Fe(as,cs,t,e);c.layers=this.layers,this.add(c);let l=new Fe(as,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fr=class extends Ie{constructor(t=[],e=Ui,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oo=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Oi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Wn});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=un),new Fo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ti=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sl=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rl=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zo=class extends Ie{constructor(t=null,e=1,i=1,s,r,o,a,c,l=We,h=We,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new ae,Lu=new ae,Mo=[],Du=new En,um=new ae,$s=new Xe,Ks=new ri,Tn=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Du.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Ks.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(i),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Lu.multiplyMatrices(i,ls),$s.matrixWorld=Lu,$s.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){let c=Mo[o];c.instanceId=r,c.object=this,e.push(c)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(s*this.count),s,this.count,va,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yc=new F,dm=new F,fm=new qt,Mn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yc.subVectors(i,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fm.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new ri,So=new F,vs=class{constructor(t=new Mn,e=new Mn,i=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Sn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],M=s[13],v=s[14],x=s[15];if(i[0].setComponents(c-r,u-l,m-p,x-f).normalize(),i[1].setComponents(c+r,u+l,m+p,x+f).normalize(),i[2].setComponents(c+o,u+h,m+g,x+M).normalize(),i[3].setComponents(c-o,u-h,m-g,x-M).normalize(),i[4].setComponents(c-a,u-d,m-_,x-v).normalize(),e===Sn)i[5].setComponents(c+a,u+d,m+_,x+v).normalize();else if(e===or)i[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mr=class extends Ie{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gr=class extends Ie{constructor(t,e,i=hi,s,r,o,a=We,c=We,l,h=fs,d=1){if(h!==fs&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ol=class n extends xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=i+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},al=class n extends xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,_=[],m=i/2,f=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(p,2));function M(){let x=new F,A=new F,w=0,E=(e-t)/i;for(let C=0;C<=r;C++){let b=[],y=C/r,P=y*(e-t)+t;for(let U=0;U<=s;U++){let R=U/s,D=R*c+a,O=Math.sin(D),N=Math.cos(D);A.x=P*O,A.y=-y*i+m,A.z=P*N,d.push(A.x,A.y,A.z),x.set(O,E,N).normalize(),u.push(x.x,x.y,x.z),p.push(R,1-y),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let y=_[b][C],P=_[b+1][C],U=_[b+1][C+1],R=_[b][C+1];(t>0||b!==0)&&(h.push(y,P,R),w+=3),(e>0||b!==r-1)&&(h.push(P,U,R),w+=3)}l.addGroup(f,w,0),f+=w}function v(x){let A=g,w=new ut,E=new F,C=0,b=x===!0?t:e,y=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let D=U/s*c+a,O=Math.cos(D),N=Math.sin(D);E.x=b*N,E.y=m*y,E.z=b*O,d.push(E.x,E.y,E.z),u.push(0,y,0),w.x=O*.5+.5,w.y=N*.5*y+.5,p.push(w.x,w.y),g++}for(let U=0;U<s;U++){let R=A+U,D=P+U;x===!0?h.push(D,D+1,R):h.push(D+1,D,R),C+=3}l.addGroup(f,C,x===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bo=class n extends xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new F,x=new F,A=new F;for(let w=0;w<e.length;w+=3)p(e[w+0],v),p(e[w+1],x),p(e[w+2],A),c(v,x,A,M)}function c(M,v,x,A){let w=A+1,E=[];for(let C=0;C<=w;C++){E[C]=[];let b=M.clone().lerp(x,C/w),y=v.clone().lerp(x,C/w),P=w-C;for(let U=0;U<=P;U++)U===0&&C===w?E[C][U]=b:E[C][U]=b.clone().lerp(y,U/P)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let y=Math.floor(b/2);b%2===0?(u(E[C][y+1]),u(E[C+1][y]),u(E[C][y])):(u(E[C][y+1]),u(E[C+1][y+1]),u(E[C+1][y]))}}function l(M){let v=new F;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let M=new F;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=m(M)/2/Math.PI+.5,A=f(M)/Math.PI+.5;o.push(x,1-A)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],x=o[M+2],A=o[M+4],w=Math.max(v,x,A),E=Math.min(v,x,A);w>.9&&E<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,v){let x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let M=new F,v=new F,x=new F,A=new F,w=new ut,E=new ut,C=new ut;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),w.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),A.copy(M).add(v).add(x).divideScalar(3);let P=m(A);_(w,y+0,M,P),_(E,y+2,v,P),_(C,y+4,x,P)}}function _(M,v,x,A){A<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var $e=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,c=new ae;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Zt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ys=class extends $e{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends ys{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var bo=new F,Zc=new ql,Jc=new ql,$c=new ql,Ms=class extends $e{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),l=bo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Zc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),Jc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),$c.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Jc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),$c.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Zc.calc(c),Jc.calc(c),$c.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function pm(n,t){let e=1-n;return e*e*t}function mm(n,t){return 2*(1-n)*n*t}function gm(n,t){return n*n*t}function nr(n,t,e,i){return pm(n,t)+mm(n,e)+gm(n,i)}function xm(n,t){let e=1-n;return e*e*e*t}function _m(n,t){let e=1-n;return 3*e*e*n*t}function vm(n,t){return 3*(1-n)*n*n*t}function ym(n,t){return n*n*n*t}function ir(n,t,e,i,s){return xm(n,t)+_m(n,e)+vm(n,i)+ym(n,s)}var xr=class extends $e{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends $e{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y),ir(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_r=class extends $e{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends $e{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends $e{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends $e{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y),nr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends $e{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Uu(a,c.x,l.x,h.x,d.x),Uu(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Ms,CubicBezierCurve:xr,CubicBezierCurve3:Vo,EllipseCurve:ys,LineCurve:_r,LineCurve3:Go,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Ho,SplineCurve:yr}),Wo=class extends $e{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new cl[s.type]().fromJSON(s))}return this}},Mr=class extends Wo{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _r(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new vr(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new xr(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new yr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ys(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sr=class extends Mr{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Mr().fromJSON(s))}return this}};function Mm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ud(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Tm(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<s;u+=e){let p=n[u],g=n[u+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return br(r,o,e,a,c,l,0),o}function Ud(n,t,e,i,s){let r;if(s===Om(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Nu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Nu(o/i|0,n[o],n[o+1],r);return r&&Ss(r,r.next)&&(Er(r),r=r.next),r}function Pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ss(e,e.next)||pe(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function br(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Pm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?bm(n,i,s,r):Sm(n)){t.push(c.i,n.i,l.i),Er(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=wm(Pi(n),t),br(n,t,e,i,s,r,2)):o===2&&Em(n,t,e,i,s,r):br(Pi(n),t,e,i,s,r,1);break}}}function Sm(n){let t=n.prev,e=n,i=n.next;if(pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),p=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Qs(s,a,r,c,o,l,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,p=Math.min(a,c,l),g=Math.min(h,d,u),_=Math.max(a,c,l),m=Math.max(h,d,u),f=ll(p,g,t,e,i),M=ll(_,m,t,e,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=f&&x&&x.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qs(a,h,c,d,l,u,v.x,v.y)&&pe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Qs(a,h,c,d,l,u,x.x,x.y)&&pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qs(a,h,c,d,l,u,v.x,v.y)&&pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Qs(a,h,c,d,l,u,x.x,x.y)&&pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ss(i,s)&&Fd(i,e,e.next,s)&&wr(i,s)&&wr(s,i)&&(t.push(i.i,e.i,s.i),Er(e),Er(e.next),e=n=s),e=e.next}while(e!==n);return Pi(e)}function Em(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Um(o,a)){let c=Od(o,a);o=Pi(o,o.next),c=Pi(c,c.next),br(o,t,e,i,s,r,0),br(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Tm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Ud(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Dm(l))}s.sort(Am);for(let r=0;r<s.length;r++)e=Cm(s[r],e);return e}function Am(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Cm(n,t){let e=Rm(n,t);if(!e)return t;let i=Od(e,n);return Pi(i,i.next),Pi(e,e.next)}function Rm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ss(n,e))return e;do{if(Ss(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Nd(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);wr(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Im(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Im(n,t){return pe(n.prev,n,t.prev)<0&&pe(t.next,n,n.next)<0}function Pm(n,t,e,i){let s=n;do s.z===0&&(s.z=ll(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ll(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Dm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Nd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qs(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Nd(n,t,e,i,s,r,o,a)}function Um(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Nm(n,t)&&(wr(n,t)&&wr(t,n)&&Fm(n,t)&&(pe(n.prev,n,t.prev)||pe(n,t.prev,t))||Ss(n,t)&&pe(n.prev,n,n.next)>0&&pe(t.prev,t,t.next)>0)}function pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ss(n,t){return n.x===t.x&&n.y===t.y}function Fd(n,t,e,i){let s=Eo(pe(n,t,e)),r=Eo(pe(n,t,i)),o=Eo(pe(e,i,n)),a=Eo(pe(e,i,t));return!!(s!==r&&o!==a||s===0&&wo(n,e,t)||r===0&&wo(n,i,t)||o===0&&wo(e,n,i)||a===0&&wo(e,t,i))}function wo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Eo(n){return n>0?1:n<0?-1:0}function Nm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wr(n,t){return pe(n.prev,n,n.next)<0?pe(n,t,n.next)>=0&&pe(n,n.prev,t)>=0:pe(n,t,n.prev)<0||pe(n,n.next,t)<0}function Fm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Od(n,t){let e=hl(n.i,n.x,n.y),i=hl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Nu(n,t,e,i){let s=hl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ul=class{static triangulate(t,e,i=2){return Mm(t,e,i)}},bn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Fu(t),Ou(i,t);let o=t.length;e.forEach(Fu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ou(i,e[c]);let a=ul.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Fu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ou(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var dl=class n extends xe{constructor(t=new Sr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:zm,v,x=!1,A,w,E,C;f&&(v=f.getSpacedPoints(h),x=!0,u=!1,A=f.computeFrenetFrames(h,!1),w=new F,E=new F,C=new F),u||(m=0,p=0,g=0,_=0);let b=a.extractPoints(l),y=b.shape,P=b.holes;if(!bn.isClockWise(y)){y=y.reverse();for(let I=0,dt=P.length;I<dt;I++){let st=P[I];bn.isClockWise(st)&&(P[I]=st.reverse())}}function R(I){let st=10000000000000001e-36,pt=I[0];for(let j=1;j<=I.length;j++){let bt=j%I.length,at=I[bt],wt=at.x-pt.x,Ht=at.y-pt.y,L=wt*wt+Ht*Ht,S=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(pt.x),Math.abs(pt.y)),H=st*S*S;if(L<=H){I.splice(bt,1),j--;continue}pt=at}}R(y),P.forEach(R);let D=P.length,O=y;for(let I=0;I<D;I++){let dt=P[I];y=y.concat(dt)}function N(I,dt,st){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(dt,st)}let G=y.length;function B(I,dt,st){let pt,j,bt,at=I.x-dt.x,wt=I.y-dt.y,Ht=st.x-I.x,L=st.y-I.y,S=at*at+wt*wt,H=at*L-wt*Ht;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(S),nt=Math.sqrt(Ht*Ht+L*L),$=dt.x-wt/J,Lt=dt.y+at/J,gt=st.x-L/nt,Rt=st.y+Ht/nt,Dt=((gt-$)*L-(Rt-Lt)*Ht)/(at*L-wt*Ht);pt=$+at*Dt-I.x,j=Lt+wt*Dt-I.y;let it=pt*pt+j*j;if(it<=2)return new ut(pt,j);bt=Math.sqrt(it/2)}else{let J=!1;at>Number.EPSILON?Ht>Number.EPSILON&&(J=!0):at<-Number.EPSILON?Ht<-Number.EPSILON&&(J=!0):Math.sign(wt)===Math.sign(L)&&(J=!0),J?(pt=-wt,j=at,bt=Math.sqrt(S)):(pt=at,j=wt,bt=Math.sqrt(S/2))}return new ut(pt/bt,j/bt)}let Y=[];for(let I=0,dt=O.length,st=dt-1,pt=I+1;I<dt;I++,st++,pt++)st===dt&&(st=0),pt===dt&&(pt=0),Y[I]=B(O[I],O[st],O[pt]);let Z=[],K,rt=Y.concat();for(let I=0,dt=D;I<dt;I++){let st=P[I];K=[];for(let pt=0,j=st.length,bt=j-1,at=pt+1;pt<j;pt++,bt++,at++)bt===j&&(bt=0),at===j&&(at=0),K[pt]=B(st[pt],st[bt],st[at]);Z.push(K),rt=rt.concat(K)}let et;if(m===0)et=bn.triangulateShape(O,P);else{let I=[],dt=[];for(let st=0;st<m;st++){let pt=st/m,j=p*Math.cos(pt*Math.PI/2),bt=g*Math.sin(pt*Math.PI/2)+_;for(let at=0,wt=O.length;at<wt;at++){let Ht=N(O[at],Y[at],bt);Nt(Ht.x,Ht.y,-j),pt===0&&I.push(Ht)}for(let at=0,wt=D;at<wt;at++){let Ht=P[at];K=Z[at];let L=[];for(let S=0,H=Ht.length;S<H;S++){let J=N(Ht[S],K[S],bt);Nt(J.x,J.y,-j),pt===0&&L.push(J)}pt===0&&dt.push(L)}}et=bn.triangulateShape(I,dt)}let W=et.length,Q=g+_;for(let I=0;I<G;I++){let dt=u?N(y[I],rt[I],Q):y[I];x?(E.copy(A.normals[0]).multiplyScalar(dt.x),w.copy(A.binormals[0]).multiplyScalar(dt.y),C.copy(v[0]).add(E).add(w),Nt(C.x,C.y,C.z)):Nt(dt.x,dt.y,0)}for(let I=1;I<=h;I++)for(let dt=0;dt<G;dt++){let st=u?N(y[dt],rt[dt],Q):y[dt];x?(E.copy(A.normals[I]).multiplyScalar(st.x),w.copy(A.binormals[I]).multiplyScalar(st.y),C.copy(v[I]).add(E).add(w),Nt(C.x,C.y,C.z)):Nt(st.x,st.y,d/h*I)}for(let I=m-1;I>=0;I--){let dt=I/m,st=p*Math.cos(dt*Math.PI/2),pt=g*Math.sin(dt*Math.PI/2)+_;for(let j=0,bt=O.length;j<bt;j++){let at=N(O[j],Y[j],pt);Nt(at.x,at.y,d+st)}for(let j=0,bt=P.length;j<bt;j++){let at=P[j];K=Z[j];for(let wt=0,Ht=at.length;wt<Ht;wt++){let L=N(at[wt],K[wt],pt);x?Nt(L.x,L.y+v[h-1].y,v[h-1].x+st):Nt(L.x,L.y,d+st)}}}Mt(),ft();function Mt(){let I=s.length/3;if(u){let dt=0,st=G*dt;for(let pt=0;pt<W;pt++){let j=et[pt];Ct(j[2]+st,j[1]+st,j[0]+st)}dt=h+m*2,st=G*dt;for(let pt=0;pt<W;pt++){let j=et[pt];Ct(j[0]+st,j[1]+st,j[2]+st)}}else{for(let dt=0;dt<W;dt++){let st=et[dt];Ct(st[2],st[1],st[0])}for(let dt=0;dt<W;dt++){let st=et[dt];Ct(st[0]+G*h,st[1]+G*h,st[2]+G*h)}}i.addGroup(I,s.length/3-I,0)}function ft(){let I=s.length/3,dt=0;St(O,dt),dt+=O.length;for(let st=0,pt=P.length;st<pt;st++){let j=P[st];St(j,dt),dt+=j.length}i.addGroup(I,s.length/3-I,1)}function St(I,dt){let st=I.length;for(;--st>=0;){let pt=st,j=st-1;j<0&&(j=I.length-1);for(let bt=0,at=h+m*2;bt<at;bt++){let wt=G*bt,Ht=G*(bt+1),L=dt+pt+wt,S=dt+j+wt,H=dt+j+Ht,J=dt+pt+Ht;ee(L,S,H,J)}}}function Nt(I,dt,st){c.push(I),c.push(dt),c.push(st)}function Ct(I,dt,st){Jt(I),Jt(dt),Jt(st);let pt=s.length/3,j=M.generateTopUV(i,s,pt-3,pt-2,pt-1);kt(j[0]),kt(j[1]),kt(j[2])}function ee(I,dt,st,pt){Jt(I),Jt(dt),Jt(pt),Jt(dt),Jt(st),Jt(pt);let j=s.length/3,bt=M.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);kt(bt[0]),kt(bt[1]),kt(bt[3]),kt(bt[1]),kt(bt[2]),kt(bt[3])}function Jt(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function kt(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cl[s.type]().fromJSON(s)),new n(i,t.options)}},zm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-d),new ut(u,1-g),new ut(_,1-f)]:[new ut(a,1-c),new ut(h,1-d),new ut(p,1-g),new ut(m,1-f)]}};function Bm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tr=class n extends Bo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fl=class n extends xe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new F,u=new ut,p=new F,g=new F,_=new F,m=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=e;M++){let v=i+M*h*s,x=Math.sin(v),A=Math.cos(v);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*x,d.y=t[w].y,d.z=t[w].x*A,o.push(d.x,d.y,d.z),u.x=M/e,u.y=w/(t.length-1),a.push(u.x,u.y);let E=c[3*w+0]*x,C=c[3*w+1],b=c[3*w+0]*A;l.push(E,C,b)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let x=v+M*t.length,A=x,w=x+t.length,E=x+t.length+1,C=x+1;r.push(A,w,C),r.push(E,C,w)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ar=class n extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let M=f*u-o;for(let v=0;v<l;v++){let x=v*d-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){let v=M+l*f,x=M+l*(f+1),A=M+1+l*(f+1),w=M+1+l*f;p.push(v,x,w),p.push(x,A,w)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pl=class n extends xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/s,p=new F,g=new ut;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let f=0;f<i;f++){let M=f+m,v=M,x=M+i+1,A=M+i+2,w=M+1;a.push(v,x,w),a.push(x,A,w)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ml=class n extends xe{constructor(t=new Sr([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function l(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;bn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let M=g[m];bn.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=bn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let M=g[m];p=p.concat(M)}for(let m=0,f=p.length;m<f;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,f=_.length;m<f;m++){let M=_[m],v=M[0]+d,x=M[1]+d,A=M[2]+d;i.push(v,x,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return km(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function km(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var gl=class n extends xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new F,u=new F,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let M=[],v=f/i,x=0;f===0&&o===0?x=.5/e:f===i&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let w=A/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(w+x,1-v),M.push(l++)}h.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){let v=h[f][M+1],x=h[f][M],A=h[f+1][M],w=h[f+1][M+1];(f!==0||o>0)&&p.push(v,x,w),(f!==i-1||c<Math.PI)&&p.push(x,A,w)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xl=class n extends xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new F,d=new F,u=new F;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,M=(s+1)*p+g;o.push(_,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pn=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xo=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function To(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Vm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Li=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends Li{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tl:r=t,a=2*e-i;break;case el:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tl:o=t,c=2*i-e;break;case el:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let A=0;A!==a;++A)r[A]=f*o[h+A]+M*o[l+A]+v*o[c+A]+x*o[d+A];return r}},Zo=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Jo=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Vm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Po;var ai=class extends Ke{constructor(t,e,i){super(t,e,i)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=sr;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="color";var Ko=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="number";var jo=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cr=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Ke{constructor(t,e,i){super(t,e,i)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=sr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Ke{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="vector";var _l={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ta=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},zd=new ta,bs=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends bs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=_l.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ms("img");function c(){h(),_l.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var na=class extends bs{constructor(t){super(t)}load(t,e,i,s){let r=new Ie,o=new ea(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Di=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vl=class extends Di{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Kc=new ae,zu=new F,Bu=new F,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ku=new ae,js=new F,jc=new F,yl=class extends ia{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),i.position.copy(js),jc.copy(i.position),jc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(jc),i.updateMatrixWorld(),s.makeTranslation(-js.x,-js.y,-js.z),ku.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku)}},Ml=class extends Di{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rr=class extends dr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sl=class extends ia{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bl=class extends Di{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wl=class extends Di{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var sa=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yl="\\[\\]\\.:\\/",Gm=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",Hm="[^"+Yl.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Xm=/(WCOD+)?/.source.replace("WCOD",Hm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Zm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),Jm=["material","materials","bones","map"],El=class{constructor(t,e,i){let s=i||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=El;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);function Jl(n,t,e,i){let s=$m(i);switch(e){case Fl:return n*t;case va:return n*t/s.components*s.byteLength;case ya:return n*t/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case Ma:return n*t*2/s.components*s.byteLength;case Ol:return n*t*3/s.components*s.byteLength;case sn:return n*t*4/s.components*s.byteLength;case Sa:return n*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ta:return Math.max(n,16)*Math.max(t,8)/4;case ba:case Ea:return Math.max(n,8)*Math.max(t,8)/2;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bl:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(n){switch(n){case mn:case Dl:return{byteLength:1,components:1};case ws:case Ul:case Es:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case hi:case ga:case gn:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ra);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Km(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,w1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:a0,begin_vertex:c0,beginnormal_vertex:l0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:v0,color_vertex:y0,common:M0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:U0,fog_vertex:N0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:z0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:G0,lights_pars_begin:H0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:$0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:Q0,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:og,map_particle_pars_fragment:ag,metalnessmap_fragment:cg,metalnessmap_pars_fragment:lg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:vg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:wg,opaque_fragment:Eg,packing:Tg,premultiplied_alpha_fragment:Ag,project_vertex:Cg,dithering_fragment:Rg,dithering_pars_fragment:Ig,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Ng,shadowmask_pars_fragment:Fg,skinbase_vertex:Og,skinning_pars_vertex:zg,skinning_vertex:Bg,skinnormal_vertex:kg,specularmap_fragment:Vg,specularmap_pars_fragment:Gg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:$g,background_vert:Kg,background_frag:jg,backgroundCube_vert:Qg,backgroundCube_frag:t1,cube_vert:e1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distanceRGBA_vert:r1,distanceRGBA_frag:o1,equirect_vert:a1,equirect_frag:c1,linedashed_vert:l1,linedashed_frag:h1,meshbasic_vert:u1,meshbasic_frag:d1,meshlambert_vert:f1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:v1,meshphong_frag:y1,meshphysical_vert:M1,meshphysical_frag:S1,meshtoon_vert:b1,meshtoon_frag:w1,points_vert:E1,points_frag:T1,shadow_vert:A1,shadow_frag:C1,sprite_vert:R1,sprite_frag:I1},_t={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Cn={basic:{uniforms:Pe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Pe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ht(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Pe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Pe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Pe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ht(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Pe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Pe([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Pe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Pe([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Pe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Pe([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Pe([_t.common,_t.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Pe([_t.lights,_t.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cn.physical={uniforms:Pe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ja={r:0,b:0,g:0},zi=new dn,P1=new ae;function L1(n,t,e,i,s,r,o){let a=new ht(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,A=g(v);A===null?f(a,c):A&&A.isColor&&(f(A,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Ir)?(h===void 0&&(h=new Xe(new xs(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Oi(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(x.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(zi)),h.material.toneMapped=jt.getTransfer(A.colorSpace)!==oe,(d!==A||u!==A.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Xe(new Ar(2,2),new fn({name:"BackgroundMaterial",uniforms:Oi(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=jt.getTransfer(A.colorSpace)!==oe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=A,u=A.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(Ja,Xl(n)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:m,dispose:M}}function D1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(y,P,U,R,D){let O=!1,N=d(R,U,P);r!==N&&(r=N,l(r.object)),O=p(y,R,U,D),O&&g(y,R,U,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(y,P,U,R),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function d(y,P,U){let R=U.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let O=D[P.id];O===void 0&&(O={},D[P.id]=O);let N=O[R];return N===void 0&&(N=u(c()),O[R]=N),N}function u(y){let P=[],U=[],R=[];for(let D=0;D<e;D++)P[D]=0,U[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,P,U,R){let D=r.attributes,O=P.attributes,N=0,G=U.getAttributes();for(let B in G)if(G[B].location>=0){let Z=D[B],K=O[B];if(K===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),Z===void 0||Z.attribute!==K||K&&Z.data!==K.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function g(y,P,U,R){let D={},O=P.attributes,N=0,G=U.getAttributes();for(let B in G)if(G[B].location>=0){let Z=O[B];Z===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));let K={};K.attribute=Z,Z&&Z.data&&(K.data=Z.data),D[B]=K,N++}r.attributes=D,r.attributesNum=N,r.index=R}function _(){let y=r.newAttributes;for(let P=0,U=y.length;P<U;P++)y[P]=0}function m(y){f(y,0)}function f(y,P){let U=r.newAttributes,R=r.enabledAttributes,D=r.attributeDivisors;U[y]=1,R[y]===0&&(n.enableVertexAttribArray(y),R[y]=1),D[y]!==P&&(n.vertexAttribDivisor(y,P),D[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let U=0,R=P.length;U<R;U++)P[U]!==y[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function v(y,P,U,R,D,O,N){N===!0?n.vertexAttribIPointer(y,P,U,D,O):n.vertexAttribPointer(y,P,U,R,D,O)}function x(y,P,U,R){_();let D=R.attributes,O=U.getAttributes(),N=P.defaultAttributeValues;for(let G in O){let B=O[G];if(B.location>=0){let Y=D[G];if(Y===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){let Z=Y.normalized,K=Y.itemSize,rt=t.get(Y);if(rt===void 0)continue;let et=rt.buffer,W=rt.type,Q=rt.bytesPerElement,Mt=W===n.INT||W===n.UNSIGNED_INT||Y.gpuType===ga;if(Y.isInterleavedBufferAttribute){let ft=Y.data,St=ft.stride,Nt=Y.offset;if(ft.isInstancedInterleavedBuffer){for(let Ct=0;Ct<B.locationSize;Ct++)f(B.location+Ct,ft.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ct=0;Ct<B.locationSize;Ct++)m(B.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Ct=0;Ct<B.locationSize;Ct++)v(B.location+Ct,K/B.locationSize,W,Z,St*Q,(Nt+K/B.locationSize*Ct)*Q,Mt)}else{if(Y.isInstancedBufferAttribute){for(let ft=0;ft<B.locationSize;ft++)f(B.location+ft,Y.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ft=0;ft<B.locationSize;ft++)m(B.location+ft);n.bindBuffer(n.ARRAY_BUFFER,et);for(let ft=0;ft<B.locationSize;ft++)v(B.location+ft,K/B.locationSize,W,Z,K*Q,K/B.locationSize*ft*Q,Mt)}}else if(N!==void 0){let Z=N[G];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}M()}function A(){C();for(let y in i){let P=i[y];for(let U in P){let R=P[U];for(let D in R)h(R[D].object),delete R[D];delete P[U]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let U in P){let R=P[U];for(let D in R)h(R[D].object),delete R[D];delete P[U]}delete i[y.id]}function E(y){for(let P in i){let U=i[P];if(U[y.id]===void 0)continue;let R=U[y.id];for(let D in R)h(R[D].object),delete R[D];delete U[y.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function U1(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,i,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function N1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==sn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==mn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gn&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function F1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Mn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,v=M*4,x=f.clippingState||null;c.value=x,x=h(g,u,v,p);for(let A=0;A!==v;++A)x[A]=e[A];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function O1(n){let t=new WeakMap;function e(o,a){return a===fa?o.mapping=Ui:a===pa&&(o.mapping=Ni),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fa||a===pa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Oo(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Rs=4,Bd=[.125,.215,.35,.446,.526,.582],Vi=20,$l=new Rr,kd=new ht,Kl=null,jl=0,Ql=0,th=!1,ki=(1+Math.sqrt(5))/2,Cs=1/ki,Vd=[new F(-ki,Cs,0),new F(ki,Cs,0),new F(-Cs,0,ki),new F(Cs,0,ki),new F(0,ki,-Cs),new F(0,ki,Cs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],z1=new F,ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=z1}=r;Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,jl,Ql),this._renderer.xr.enabled=th,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ui||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:Es,format:sn,colorSpace:Ri,depthBuffer:!1},s=Gd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(r)),this._blurMaterial=k1(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,i,s,r){let c=new Fe(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(kd),d.toneMapping=Xn,d.autoClear=!1;let g=new lr({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),_=new Xe(new xs,g),m=!1,f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(kd),m=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let x=this._cubeSize;$a(s,v*x,M>2?x:0,x,x),d.setRenderTarget(s),m&&d.render(_,c),d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ui||t.mapping===Ni;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;$a(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,$l)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vd[(s-r-1)%Vd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Xe(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let f=[],M=0;for(let E=0;E<Vi;++E){let C=E/_,b=Math.exp(-C*C/2);f.push(b),E===0?M+=b:E<m&&(M+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let x=this._sizeLods[s],A=3*x*(s>v-Rs?s-v+Rs:0),w=4*(this._cubeSize-x);$a(e,A,w,3*x,2*x),c.setRenderTarget(e),c.render(d,$l)}};function B1(n){let t=[],e=[],i=[],s=n,r=n-Rs+1+Bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Rs?c=Bd[o-n+Rs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let w=0;w<p;w++){let E=w%3*2/3-1,C=w>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(b,_*g*w),v.set(u,m*g*w);let y=[w,w,w,w,w,w];x.set(y,f*g*w)}let A=new xe;A.setAttribute("position",new He(M,_)),A.setAttribute("uv",new He(v,m)),A.setAttribute("faceIndex",new He(x,f)),t.push(A),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gd(n,t,e){let i=new wn(n,t,e);return i.texture.mapping=Ir,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function k1(n,t,e){let i=new Float32Array(Vi),s=new F(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Hd(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Wd(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function V1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===fa||c===pa,h=c===Ui||c===Ni;if(l||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ja(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ja(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function G1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ii("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function H1(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let v=0,x=M.length;v<x;v+=3){let A=M[v+0],w=M[v+1],E=M[v+2];u.push(A,w,w,E,E,A)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let A=v+0,w=v+1,E=v+2;u.push(A,w,w,E,E,A)}}else return;let m=new(Wl(u)?ur:hr)(u,1);m.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function W1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function l(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*o,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(u,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function X1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q1(n,t,e){let i=new WeakMap,s=new re;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*A*4*d),E=new ar(w,x,A,d);E.type=gn,E.needsUpdate=!0;let C=v*4;for(let y=0;y<d;y++){let P=m[y],U=f[y],R=M[y],D=x*A*4*y;for(let O=0;O<P.count;O++){let N=O*C;p===!0&&(s.fromBufferAttribute(P,O),w[D+N+0]=s.x,w[D+N+1]=s.y,w[D+N+2]=s.z,w[D+N+3]=0),g===!0&&(s.fromBufferAttribute(U,O),w[D+N+4]=s.x,w[D+N+5]=s.y,w[D+N+6]=s.z,w[D+N+7]=0),_===!0&&(s.fromBufferAttribute(R,O),w[D+N+8]=s.x,w[D+N+9]=s.y,w[D+N+10]=s.z,w[D+N+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new ut(x,A)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Y1(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var uf=new Ie,Xd=new gr(1,1),df=new ar,ff=new Uo,pf=new fr,qd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),$d=new Float32Array(4);function Ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Me(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Z1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2fv(this.addr,t),Me(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;n.uniform3fv(this.addr,t),Me(e,t)}}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4fv(this.addr,t),Me(e,t)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;$d.set(i),n.uniformMatrix2fv(this.addr,!1,$d),Me(e,i)}}function Q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Jd.set(i),n.uniformMatrix3fv(this.addr,!1,Jd),Me(e,i)}}function tx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Zd.set(i),n.uniformMatrix4fv(this.addr,!1,Zd),Me(e,i)}}function ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2iv(this.addr,t),Me(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3iv(this.addr,t),Me(e,t)}}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4iv(this.addr,t),Me(e,t)}}function rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2uiv(this.addr,t),Me(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3uiv(this.addr,t),Me(e,t)}}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4uiv(this.addr,t),Me(e,t)}}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Xd.compareFunction=Vl,r=Xd):r=uf,e.setTexture2D(t||r,s)}function hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ff,s)}function ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||pf,s)}function dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||df,s)}function fx(n){switch(n){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return K1;case 35674:return j1;case 35675:return Q1;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function px(n,t){n.uniform1fv(this.addr,t)}function mx(n,t){let e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function gx(n,t){let e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function xx(n,t){let e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function _x(n,t){let e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vx(n,t){let e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yx(n,t){let e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mx(n,t){n.uniform1iv(this.addr,t)}function Sx(n,t){n.uniform2iv(this.addr,t)}function bx(n,t){n.uniform3iv(this.addr,t)}function wx(n,t){n.uniform4iv(this.addr,t)}function Ex(n,t){n.uniform1uiv(this.addr,t)}function Tx(n,t){n.uniform2uiv(this.addr,t)}function Ax(n,t){n.uniform3uiv(this.addr,t)}function Cx(n,t){n.uniform4uiv(this.addr,t)}function Rx(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||uf,r[o])}function Ix(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ff,r[o])}function Px(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pf,r[o])}function Lx(n,t,e){let i=this.cache,s=t.length,r=Qa(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||df,r[o])}function Dx(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return _x;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Ex;case 36294:return Tx;case 36295:return Ax;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}var nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dx(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Kd(n,t){n.seq.push(t),n.map[t.id]=t}function Ux(n,t,e){let i=n.name,s=i.length;for(eh.lastIndex=0;;){let r=eh.exec(i),o=eh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Kd(e,l===void 0?new nh(a,n,t):new ih(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new sh(a),Kd(e,d)),e=d}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ux(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function jd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Nx=37297,Fx=0;function Ox(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Qd=new qt;function zx(n){jt._getMatrix(Qd,jt.workingColorSpace,n);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case rr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ox(n.getShaderSource(t),o)}else return s}function Bx(n,t){let e=zx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kx(n,t){let e;switch(t){case hd:e="Linear";break;case ud:e="Reinhard";break;case dd:e="Cineon";break;case fd:e="ACESFilmic";break;case md:e="AgX";break;case gd:e="Neutral";break;case pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new F;function Vx(){jt.getLuminanceCoefficients(Ka);let n=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Hx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Or(n){return n!==""}function ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(Xx,Yx)}var qx=new Map;function Yx(n,t){let e=Yt[t];if(e===void 0){let i=qx.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rh(e)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(Zx,Jx)}function Jx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $x(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Kx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ui:case Ni:t="ENVMAP_TYPE_CUBE";break;case Ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ni:t="ENVMAP_MODE_REFRACTION";break}return t}function Qx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case cd:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function t_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function e_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=$x(e),l=Kx(e),h=jx(e),d=Qx(e),u=t_(e),p=Gx(e),g=Hx(r),_=s.createProgram(),m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),f.length>0&&(f+=`
`)):(m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),f=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),Vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=rh(o),o=ef(o,e),o=nf(o,e),a=rh(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=M+m+o,x=M+f+a,A=jd(s,s.VERTEX_SHADER,v),w=jd(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(_).trim(),R=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(w).trim(),O=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,w);else{let G=tf(s,A,"vertex"),B=tf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+G+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(R===""||D==="")&&(N=!1);N&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:R,prefix:m},fragmentShader:{log:D,prefix:f}})}s.deleteShader(A),s.deleteShader(w),C=new Is(s,_),b=Wx(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Nx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var n_=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ah(t),e.set(t,i)),i}},ah=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};function i_(n,t,e,i,s,r,o){let a=new cr,c=new oh,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,P,U,R){let D=U.fog,O=R.geometry,N=b.isMeshStandardMaterial?U.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),B=G&&G.mapping===Ir?G.image.height:null,Y=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,K=Z!==void 0?Z.length:0,rt=0;O.morphAttributes.position!==void 0&&(rt=1),O.morphAttributes.normal!==void 0&&(rt=2),O.morphAttributes.color!==void 0&&(rt=3);let et,W,Q,Mt;if(Y){let ie=Cn[Y];et=ie.vertexShader,W=ie.fragmentShader}else et=b.vertexShader,W=b.fragmentShader,c.update(b),Q=c.getVertexShaderID(b),Mt=c.getFragmentShaderID(b);let ft=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Nt=R.isInstancedMesh===!0,Ct=R.isBatchedMesh===!0,ee=!!b.map,Jt=!!b.matcap,kt=!!G,I=!!b.aoMap,dt=!!b.lightMap,st=!!b.bumpMap,pt=!!b.normalMap,j=!!b.displacementMap,bt=!!b.emissiveMap,at=!!b.metalnessMap,wt=!!b.roughnessMap,Ht=b.anisotropy>0,L=b.clearcoat>0,S=b.dispersion>0,H=b.iridescence>0,J=b.sheen>0,nt=b.transmission>0,$=Ht&&!!b.anisotropyMap,Lt=L&&!!b.clearcoatMap,gt=L&&!!b.clearcoatNormalMap,Rt=L&&!!b.clearcoatRoughnessMap,Dt=H&&!!b.iridescenceMap,it=H&&!!b.iridescenceThicknessMap,Et=J&&!!b.sheenColorMap,zt=J&&!!b.sheenRoughnessMap,Ot=!!b.specularMap,xt=!!b.specularColorMap,Gt=!!b.specularIntensityMap,z=nt&&!!b.transmissionMap,vt=nt&&!!b.thicknessMap,ot=!!b.gradientMap,At=!!b.alphaMap,ct=b.alphaTest>0,tt=!!b.alphaHash,It=!!b.extensions,Wt=Xn;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let ce={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:W,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ct,batchingColor:Ct&&R._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&R.instanceColor!==null,instancingMorph:Nt&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ri,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:Jt,envMap:kt,envMapMode:kt&&G.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:dt,bumpMap:st,normalMap:pt,displacementMap:u&&j,emissiveMap:bt,normalMapObjectSpace:pt&&b.normalMapType===yd,normalMapTangentSpace:pt&&b.normalMapType===kl,metalnessMap:at,roughnessMap:wt,anisotropy:Ht,anisotropyMap:$,clearcoat:L,clearcoatMap:Lt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:H,iridescenceMap:Dt,iridescenceThicknessMap:it,sheen:J,sheenColorMap:Et,sheenRoughnessMap:zt,specularMap:Ot,specularColorMap:xt,specularIntensityMap:Gt,transmission:nt,transmissionMap:z,thicknessMap:vt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===Ai&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:ct,alphaHash:tt,combine:b.combine,mapUv:ee&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:dt&&_(b.lightMap.channel),bumpMapUv:st&&_(b.bumpMap.channel),normalMapUv:pt&&_(b.normalMap.channel),displacementMapUv:j&&_(b.displacementMap.channel),emissiveMapUv:bt&&_(b.emissiveMap.channel),metalnessMapUv:at&&_(b.metalnessMap.channel),roughnessMapUv:wt&&_(b.roughnessMap.channel),anisotropyMapUv:$&&_(b.anisotropyMap.channel),clearcoatMapUv:Lt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ot&&_(b.specularMap.channel),specularColorMapUv:xt&&_(b.specularColorMap.channel),specularIntensityMapUv:Gt&&_(b.specularIntensityMap.channel),transmissionMapUv:z&&_(b.transmissionMap.channel),thicknessMapUv:vt&&_(b.thicknessMap.channel),alphaMapUv:At&&_(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||Ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(ee||At),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:R.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&jt.getTransfer(b.map.colorSpace)===oe,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&jt.getTransfer(b.emissiveMap.colorSpace)===oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===Oe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function f(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(y,b),v(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function v(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let y=g[b.type],P;if(y){let U=Cn[y];P=Dd.clone(U.uniforms)}else P=b.uniforms;return P}function A(b,y){let P;for(let U=0,R=h.length;U<R;U++){let D=h[U];if(D.cacheKey===y){P=D,++P.usedTimes;break}}return P===void 0&&(P=new e_(n,y,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:C}}function s_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function r_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function of(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function af(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,p,g,_,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function a(d,u,p,g,_,m){let f=o(d,u,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,_,m){let f=o(d,u,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||r_),i.length>1&&i.sort(u||of),s.length>1&&s.sort(u||of)}function h(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function o_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new af,n.set(i,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function a_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ht};break;case"SpotLight":e={position:new F,direction:new F,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function c_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var l_=0;function h_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function u_(n){let t=new a_,e=c_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new ae,o=new ae;function a(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,v=0,x=0,A=0,w=0,E=0;l.sort(h_);for(let b=0,y=l.length;b<y;b++){let P=l[b],U=P.color,R=P.intensity,D=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*R,d+=U.g*R,u+=U.b*R;else if(P.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(P.sh.coefficients[N],R);E++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,B=e.get(P);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=P.shadow.matrix,M++}i.directional[p]=N,p++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(U).multiplyScalar(R),N.distance=D,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,i.spot[_]=N;let G=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,G.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[_]=G.matrix,P.castShadow){let B=e.get(P);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=O,x++}_++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(U).multiplyScalar(R),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=N,m++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let G=P.shadow,B=e.get(P);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=N,g++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(R),N.groundColor.copy(P.groundColor).multiplyScalar(R),i.hemi[f]=N,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=E,i.version=l_++)}function c(l,h){let d=0,u=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let v=l[f];if(v.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function cf(n){let t=new u_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function d_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cf(n),t.set(s,[a])):r>=o.length?(a=new cf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(n,t,e){let i=new vs,s=new ut,r=new ut,o=new re,a=new Xo({depthPacking:vd}),c=new qo,l={},h=e.maxTextureSize,d={[Vn]:Oe,[Oe]:Vn,[ze]:ze},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let f=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Wn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=f!==An&&this.type===An,D=f===An&&this.type!==An;for(let O=0,N=w.length;O<N;O++){let G=w[O],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();if(s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y)),B.map===null||R===!0||D===!0){let K=this.type!==An?{minFilter:We,magFilter:We}:{};B.map!==null&&B.map.dispose(),B.map=new wn(s.x,s.y,K),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let Z=B.getViewportCount();for(let K=0;K<Z;K++){let rt=B.getViewport(K);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),U.viewport(o),B.updateMatrices(G,K),i=B.getFrustum(),x(E,C,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===An&&M(B,C),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,P)};function M(w,E){let C=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,C,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,C,p,_,null)}function v(w,E,C,b){let y=null,P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=y.uuid,R=E.uuid,D=l[U];D===void 0&&(D={},l[U]=D);let O=D[R];O===void 0&&(O=y.clone(),D[R]=O,E.addEventListener("dispose",A)),y=O}if(y.visible=E.visible,y.wireframe=E.wireframe,b===An?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=n.properties.get(y);U.light=C}return y}function x(w,E,C,b,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===An)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let R=t.update(w),D=w.material;if(Array.isArray(D)){let O=R.groups;for(let N=0,G=O.length;N<G;N++){let B=O[N],Y=D[B.materialIndex];if(Y&&Y.visible){let Z=v(w,Y,b,y);w.onBeforeShadow(n,w,E,C,R,Z,B),n.renderBufferDirect(C,null,R,Z,w,B),w.onAfterShadow(n,w,E,C,R,Z,B)}}}else if(D.visible){let O=v(w,D,b,y);w.onBeforeShadow(n,w,E,C,R,O,null),n.renderBufferDirect(C,null,R,O,w,null),w.onAfterShadow(n,w,E,C,R,O,null)}}let U=w.children;for(let R=0,D=U.length;R<D;R++)x(U[R],E,C,b,y)}function A(w){w.target.removeEventListener("dispose",A);for(let C in l){let b=l[C],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var g_={[oa]:aa,[ca]:ua,[la]:da,[Ci]:ha,[aa]:oa,[ua]:ca,[da]:la,[ha]:Ci};function x_(n,t){function e(){let z=!1,vt=new re,ot=null,At=new re(0,0,0,0);return{setMask:function(ct){ot!==ct&&!z&&(n.colorMask(ct,ct,ct,ct),ot=ct)},setLocked:function(ct){z=ct},setClear:function(ct,tt,It,Wt,ce){ce===!0&&(ct*=Wt,tt*=Wt,It*=Wt),vt.set(ct,tt,It,Wt),At.equals(vt)===!1&&(n.clearColor(ct,tt,It,Wt),At.copy(vt))},reset:function(){z=!1,ot=null,At.set(-1,0,0,0)}}}function i(){let z=!1,vt=!1,ot=null,At=null,ct=null;return{setReversed:function(tt){if(vt!==tt){let It=t.get("EXT_clip_control");tt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),vt=tt;let Wt=ct;ct=null,this.setClear(Wt)}},getReversed:function(){return vt},setTest:function(tt){tt?ft(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(tt){ot!==tt&&!z&&(n.depthMask(tt),ot=tt)},setFunc:function(tt){if(vt&&(tt=g_[tt]),At!==tt){switch(tt){case oa:n.depthFunc(n.NEVER);break;case aa:n.depthFunc(n.ALWAYS);break;case ca:n.depthFunc(n.LESS);break;case Ci:n.depthFunc(n.LEQUAL);break;case la:n.depthFunc(n.EQUAL);break;case ha:n.depthFunc(n.GEQUAL);break;case ua:n.depthFunc(n.GREATER);break;case da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=tt}},setLocked:function(tt){z=tt},setClear:function(tt){ct!==tt&&(vt&&(tt=1-tt),n.clearDepth(tt),ct=tt)},reset:function(){z=!1,ot=null,At=null,ct=null,vt=!1}}}function s(){let z=!1,vt=null,ot=null,At=null,ct=null,tt=null,It=null,Wt=null,ce=null;return{setTest:function(ie){z||(ie?ft(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(ie){vt!==ie&&!z&&(n.stencilMask(ie),vt=ie)},setFunc:function(ie,on,Un){(ot!==ie||At!==on||ct!==Un)&&(n.stencilFunc(ie,on,Un),ot=ie,At=on,ct=Un)},setOp:function(ie,on,Un){(tt!==ie||It!==on||Wt!==Un)&&(n.stencilOp(ie,on,Un),tt=ie,It=on,Wt=Un)},setLocked:function(ie){z=ie},setClear:function(ie){ce!==ie&&(n.clearStencil(ie),ce=ie)},reset:function(){z=!1,vt=null,ot=null,At=null,ct=null,tt=null,It=null,Wt=null,ce=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,v=null,x=null,A=null,w=null,E=new ht(0,0,0),C=0,b=!1,y=null,P=null,U=null,R=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=G>=2);let Y=null,Z={},K=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),et=new re().fromArray(K),W=new re().fromArray(rt);function Q(z,vt,ot,At){let ct=new Uint8Array(4),tt=n.createTexture();n.bindTexture(z,tt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<ot;It++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(vt+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return tt}let Mt={};Mt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(n.DEPTH_TEST),o.setFunc(Ci),st(!1),pt(Tl),ft(n.CULL_FACE),I(Wn);function ft(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function St(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Nt(z,vt){return d[z]!==vt?(n.bindFramebuffer(z,vt),d[z]=vt,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ct(z,vt){let ot=p,At=!1;if(z){ot=u.get(vt),ot===void 0&&(ot=[],u.set(vt,ot));let ct=z.textures;if(ot.length!==ct.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,It=ct.length;tt<It;tt++)ot[tt]=n.COLOR_ATTACHMENT0+tt;ot.length=ct.length,At=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,At=!0);At&&n.drawBuffers(ot)}function ee(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let Jt={[si]:n.FUNC_ADD,[Xu]:n.FUNC_SUBTRACT,[qu]:n.FUNC_REVERSE_SUBTRACT};Jt[Yu]=n.MIN,Jt[Zu]=n.MAX;let kt={[Ju]:n.ZERO,[$u]:n.ONE,[Ku]:n.SRC_COLOR,[Co]:n.SRC_ALPHA,[id]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[Qu]:n.DST_ALPHA,[ju]:n.ONE_MINUS_SRC_COLOR,[Ro]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function I(z,vt,ot,At,ct,tt,It,Wt,ce,ie){if(z===Wn){_===!0&&(St(n.BLEND),_=!1);return}if(_===!1&&(ft(n.BLEND),_=!0),z!==Wu){if(z!==m||ie!==b){if((f!==si||x!==si)&&(n.blendEquation(n.FUNC_ADD),f=si,x=si),ie)switch(z){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Il:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,v=null,A=null,w=null,E.set(0,0,0),C=0,m=z,b=ie}return}ct=ct||vt,tt=tt||ot,It=It||At,(vt!==f||ct!==x)&&(n.blendEquationSeparate(Jt[vt],Jt[ct]),f=vt,x=ct),(ot!==M||At!==v||tt!==A||It!==w)&&(n.blendFuncSeparate(kt[ot],kt[At],kt[tt],kt[It]),M=ot,v=At,A=tt,w=It),(Wt.equals(E)===!1||ce!==C)&&(n.blendColor(Wt.r,Wt.g,Wt.b,ce),E.copy(Wt),C=ce),m=z,b=!1}function dt(z,vt){z.side===ze?St(n.CULL_FACE):ft(n.CULL_FACE);let ot=z.side===Oe;vt&&(ot=!ot),st(ot),z.blending===Ai&&z.transparent===!1?I(Wn):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let At=z.stencilWrite;a.setTest(At),At&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function pt(z){z!==Vu?(ft(n.CULL_FACE),z!==P&&(z===Tl?n.cullFace(n.BACK):z===Gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),P=z}function j(z){z!==U&&(N&&n.lineWidth(z),U=z)}function bt(z,vt,ot){z?(ft(n.POLYGON_OFFSET_FILL),(R!==vt||D!==ot)&&(n.polygonOffset(vt,ot),R=vt,D=ot)):St(n.POLYGON_OFFSET_FILL)}function at(z){z?ft(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function wt(z){z===void 0&&(z=n.TEXTURE0+O-1),Y!==z&&(n.activeTexture(z),Y=z)}function Ht(z,vt,ot){ot===void 0&&(Y===null?ot=n.TEXTURE0+O-1:ot=Y);let At=Z[ot];At===void 0&&(At={type:void 0,texture:void 0},Z[ot]=At),(At.type!==z||At.texture!==vt)&&(Y!==ot&&(n.activeTexture(ot),Y=ot),n.bindTexture(z,vt||Mt[z]),At.type=z,At.texture=vt)}function L(){let z=Z[Y];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(z){et.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),et.copy(z))}function zt(z){W.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),W.copy(z))}function Ot(z,vt){let ot=l.get(vt);ot===void 0&&(ot=new WeakMap,l.set(vt,ot));let At=ot.get(z);At===void 0&&(At=n.getUniformBlockIndex(vt,z.name),ot.set(z,At))}function xt(z,vt){let At=l.get(vt).get(z);c.get(vt)!==At&&(n.uniformBlockBinding(vt,At,z.__bindingPointIndex),c.set(vt,At))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,Z={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,v=null,x=null,A=null,w=null,E=new ht(0,0,0),C=0,b=!1,y=null,P=null,U=null,R=null,D=null,et.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:St,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:ee,setBlending:I,setMaterial:dt,setFlipSided:st,setCullFace:pt,setLineWidth:j,setPolygonOffset:bt,setScissorTest:at,activeTexture:wt,bindTexture:Ht,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Dt,texImage3D:it,updateUBOMapping:Ot,uniformBlockBinding:xt,texStorage2D:gt,texStorage3D:Rt,texSubImage2D:J,texSubImage3D:nt,compressedTexSubImage2D:$,compressedTexSubImage3D:Lt,scissor:Et,viewport:zt,reset:Gt}}function __(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return p?new OffscreenCanvas(L,S):ms("canvas")}function _(L,S,H){let J=1,nt=Ht(L);if((nt.width>H||nt.height>H)&&(J=H/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(J*nt.width),Lt=Math.floor(J*nt.height);d===void 0&&(d=g($,Lt));let gt=S?g($,Lt):d;return gt.width=$,gt.height=Lt,gt.getContext("2d").drawImage(L,0,0,$,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Lt+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,S,H,J,nt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=S;if(S===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),S===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),S===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),S===n.RGBA){let Lt=nt?rr:jt.getTransfer(J);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Lt===oe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(L,S){let H;return L?S===null||S===hi||S===Ts?H=n.DEPTH24_STENCIL8:S===gn?H=n.DEPTH32F_STENCIL8:S===ws&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hi||S===Ts?H=n.DEPTH_COMPONENT24:S===gn?H=n.DEPTH_COMPONENT32F:S===ws&&(H=n.DEPTH_COMPONENT16),H}function A(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==We&&L.minFilter!==un?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function w(L){let S=L.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function E(L){let S=L.target;S.removeEventListener("dispose",E),y(S)}function C(L){let S=i.get(L);if(S.__webglInit===void 0)return;let H=L.source,J=u.get(H);if(J){let nt=J[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(L),Object.keys(J).length===0&&u.delete(H)}i.remove(L)}function b(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let H=L.source,J=u.get(H);delete J[S.__cacheKey],o.memory.textures--}function y(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let nt=0;nt<S.__webglFramebuffer[J].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[J][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=L.textures;for(let J=0,nt=H.length;J<nt;J++){let $=i.get(H[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(L)}let P=0;function U(){P=0}function R(){let L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function D(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function O(L,S){let H=i.get(L);if(L.isVideoTexture&&at(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){let J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(H,L,S);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function N(L,S){let H=i.get(L);if(L.version>0&&H.__version!==L.version){Mt(H,L,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function G(L,S){let H=i.get(L);if(L.version>0&&H.__version!==L.version){Mt(H,L,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function B(L,S){let H=i.get(L);if(L.version>0&&H.__version!==L.version){ft(H,L,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Y={[ds]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[Io]:n.MIRRORED_REPEAT},Z={[We]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[ma]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},K={[Md]:n.NEVER,[Ad]:n.ALWAYS,[Sd]:n.LESS,[Vl]:n.LEQUAL,[bd]:n.EQUAL,[Td]:n.GEQUAL,[wd]:n.GREATER,[Ed]:n.NOTEQUAL};function rt(L,S){if(S.type===gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===un||S.magFilter===ma||S.magFilter===Pr||S.magFilter===li||S.minFilter===un||S.minFilter===ma||S.minFilter===Pr||S.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Y[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Z[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==Pr&&S.minFilter!==li||S.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function et(L,S){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",w));let J=S.source,nt=u.get(J);nt===void 0&&(nt={},u.set(J,nt));let $=D(S);if($!==L.__cacheKey){nt[$]===void 0&&(nt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[$].usedTimes++;let Lt=nt[L.__cacheKey];Lt!==void 0&&(nt[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(S)),L.__cacheKey=$,L.__webglTexture=nt[$].texture}return H}function W(L,S,H){return Math.floor(Math.floor(L/H)/S)}function Q(L,S,H,J){let $=L.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,J,S.data);else{$.sort((it,Et)=>it.start-Et.start);let Lt=0;for(let it=1;it<$.length;it++){let Et=$[Lt],zt=$[it],Ot=Et.start+Et.count,xt=W(zt.start,S.width,4),Gt=W(Et.start,S.width,4);zt.start<=Ot+1&&xt===Gt&&W(zt.start+zt.count-1,S.width,4)===xt?Et.count=Math.max(Et.count,zt.start+zt.count-Et.start):(++Lt,$[Lt]=zt)}$.length=Lt+1;let gt=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let it=0,Et=$.length;it<Et;it++){let zt=$[it],Ot=Math.floor(zt.start/4),xt=Math.ceil(zt.count/4),Gt=Ot%S.width,z=Math.floor(Ot/S.width),vt=xt,ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Gt,z,vt,ot,H,J,S.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Mt(L,S,H){let J=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=n.TEXTURE_3D);let nt=et(L,S),$=S.source;e.bindTexture(J,L.__webglTexture,n.TEXTURE0+H);let Lt=i.get($);if($.version!==Lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+H);let gt=jt.getPrimaries(jt.workingColorSpace),Rt=S.colorSpace===qn?null:jt.getPrimaries(S.colorSpace),Dt=S.colorSpace===qn||gt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let it=_(S.image,!1,s.maxTextureSize);it=wt(S,it);let Et=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Ot=v(S.internalFormat,Et,zt,S.colorSpace,S.isVideoTexture);rt(J,S);let xt,Gt=S.mipmaps,z=S.isVideoTexture!==!0,vt=Lt.__version===void 0||nt===!0,ot=$.dataReady,At=A(S,it);if(S.isDepthTexture)Ot=x(S.format===As,S.type),vt&&(z?e.texStorage2D(n.TEXTURE_2D,1,Ot,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Ot,it.width,it.height,0,Et,zt,null));else if(S.isDataTexture)if(Gt.length>0){z&&vt&&e.texStorage2D(n.TEXTURE_2D,At,Ot,Gt[0].width,Gt[0].height);for(let ct=0,tt=Gt.length;ct<tt;ct++)xt=Gt[ct],z?ot&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,xt.width,xt.height,Et,zt,xt.data):e.texImage2D(n.TEXTURE_2D,ct,Ot,xt.width,xt.height,0,Et,zt,xt.data);S.generateMipmaps=!1}else z?(vt&&e.texStorage2D(n.TEXTURE_2D,At,Ot,it.width,it.height),ot&&Q(S,it,Et,zt)):e.texImage2D(n.TEXTURE_2D,0,Ot,it.width,it.height,0,Et,zt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ot,Gt[0].width,Gt[0].height,it.depth);for(let ct=0,tt=Gt.length;ct<tt;ct++)if(xt=Gt[ct],S.format!==sn)if(Et!==null)if(z){if(ot)if(S.layerUpdates.size>0){let It=Jl(xt.width,xt.height,S.format,S.type);for(let Wt of S.layerUpdates){let ce=xt.data.subarray(Wt*It/xt.data.BYTES_PER_ELEMENT,(Wt+1)*It/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Wt,xt.width,xt.height,1,Et,ce)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,it.depth,Et,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Ot,xt.width,xt.height,it.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,it.depth,Et,zt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Ot,xt.width,xt.height,it.depth,0,Et,zt,xt.data)}else{z&&vt&&e.texStorage2D(n.TEXTURE_2D,At,Ot,Gt[0].width,Gt[0].height);for(let ct=0,tt=Gt.length;ct<tt;ct++)xt=Gt[ct],S.format!==sn?Et!==null?z?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,xt.width,xt.height,Et,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Ot,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ot&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,xt.width,xt.height,Et,zt,xt.data):e.texImage2D(n.TEXTURE_2D,ct,Ot,xt.width,xt.height,0,Et,zt,xt.data)}else if(S.isDataArrayTexture)if(z){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ot,it.width,it.height,it.depth),ot)if(S.layerUpdates.size>0){let ct=Jl(it.width,it.height,S.format,S.type);for(let tt of S.layerUpdates){let It=it.data.subarray(tt*ct/it.data.BYTES_PER_ELEMENT,(tt+1)*ct/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,Et,zt,It)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Et,zt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,it.width,it.height,it.depth,0,Et,zt,it.data);else if(S.isData3DTexture)z?(vt&&e.texStorage3D(n.TEXTURE_3D,At,Ot,it.width,it.height,it.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Et,zt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,it.width,it.height,it.depth,0,Et,zt,it.data);else if(S.isFramebufferTexture){if(vt)if(z)e.texStorage2D(n.TEXTURE_2D,At,Ot,it.width,it.height);else{let ct=it.width,tt=it.height;for(let It=0;It<At;It++)e.texImage2D(n.TEXTURE_2D,It,Ot,ct,tt,0,Et,zt,null),ct>>=1,tt>>=1}}else if(Gt.length>0){if(z&&vt){let ct=Ht(Gt[0]);e.texStorage2D(n.TEXTURE_2D,At,Ot,ct.width,ct.height)}for(let ct=0,tt=Gt.length;ct<tt;ct++)xt=Gt[ct],z?ot&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Et,zt,xt):e.texImage2D(n.TEXTURE_2D,ct,Ot,Et,zt,xt);S.generateMipmaps=!1}else if(z){if(vt){let ct=Ht(it);e.texStorage2D(n.TEXTURE_2D,At,Ot,ct.width,ct.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,zt,it)}else e.texImage2D(n.TEXTURE_2D,0,Ot,Et,zt,it);m(S)&&f(J),Lt.__version=$.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ft(L,S,H){if(S.image.length!==6)return;let J=et(L,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);let $=i.get(nt);if(nt.version!==$.__version||J===!0){e.activeTexture(n.TEXTURE0+H);let Lt=jt.getPrimaries(jt.workingColorSpace),gt=S.colorSpace===qn?null:jt.getPrimaries(S.colorSpace),Rt=S.colorSpace===qn||Lt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!Dt&&!it?Et[tt]=_(S.image[tt],!0,s.maxCubemapSize):Et[tt]=it?S.image[tt].image:S.image[tt],Et[tt]=wt(S,Et[tt]);let zt=Et[0],Ot=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Gt=v(S.internalFormat,Ot,xt,S.colorSpace),z=S.isVideoTexture!==!0,vt=$.__version===void 0||J===!0,ot=nt.dataReady,At=A(S,zt);rt(n.TEXTURE_CUBE_MAP,S);let ct;if(Dt){z&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Gt,zt.width,zt.height);for(let tt=0;tt<6;tt++){ct=Et[tt].mipmaps;for(let It=0;It<ct.length;It++){let Wt=ct[It];S.format!==sn?Ot!==null?z?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,0,0,Wt.width,Wt.height,Ot,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,Gt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,0,0,Wt.width,Wt.height,Ot,xt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It,Gt,Wt.width,Wt.height,0,Ot,xt,Wt.data)}}}else{if(ct=S.mipmaps,z&&vt){ct.length>0&&At++;let tt=Ht(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Gt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Ot,xt,Et[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Gt,Et[tt].width,Et[tt].height,0,Ot,xt,Et[tt].data);for(let It=0;It<ct.length;It++){let ce=ct[It].image[tt].image;z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,0,0,ce.width,ce.height,Ot,xt,ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,Gt,ce.width,ce.height,0,Ot,xt,ce.data)}}else{z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,xt,Et[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Gt,Ot,xt,Et[tt]);for(let It=0;It<ct.length;It++){let Wt=ct[It];z?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,0,0,Ot,xt,Wt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,It+1,Gt,Ot,xt,Wt.image[tt])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),$.__version=nt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function St(L,S,H,J,nt,$){let Lt=r.convert(H.format,H.colorSpace),gt=r.convert(H.type),Rt=v(H.internalFormat,Lt,gt,H.colorSpace),Dt=i.get(S),it=i.get(H);if(it.__renderTarget=S,!Dt.__hasExternalTextures){let Et=Math.max(1,S.width>>$),zt=Math.max(1,S.height>>$);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,Rt,Et,zt,S.depth,0,Lt,gt,null):e.texImage2D(nt,$,Rt,Et,zt,0,Lt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),bt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,nt,it.__webglTexture,0,j(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,nt,it.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(L,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let J=S.depthTexture,nt=J&&J.isDepthTexture?J.type:null,$=x(S.stencilBuffer,nt),Lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=j(S);bt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,$,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,L)}else{let J=S.textures;for(let nt=0;nt<J.length;nt++){let $=J[nt],Lt=r.convert($.format,$.colorSpace),gt=r.convert($.type),Rt=v($.internalFormat,Lt,gt,$.colorSpace),Dt=j(S);H&&bt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Rt,S.width,S.height):bt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let nt=J.__webglTexture,$=j(S);if(S.depthTexture.format===fs)bt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===As)bt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ee(L){let S=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let J=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=J}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=L.texture.mipmaps;J&&J.length>0?Ct(S.__webglFramebuffer[0],L):Ct(S.__webglFramebuffer,L)}else if(H){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=n.createRenderbuffer(),Nt(S.__webglDepthbuffer[J],L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}else{let J=L.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Nt(S.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(L,S,H){let J=i.get(L);S!==void 0&&St(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ee(L)}function kt(L){let S=L.texture,H=i.get(L),J=i.get(S);L.addEventListener("dispose",E);let nt=L.textures,$=L.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=S.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[gt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)H.__webglFramebuffer[gt][Rt]=n.createFramebuffer()}else H.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)H.__webglFramebuffer[gt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let gt=0,Rt=nt.length;gt<Rt;gt++){let Dt=i.get(nt[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&bt(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){let Rt=nt[gt];H.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[gt]);let Dt=r.convert(Rt.format,Rt.colorSpace),it=r.convert(Rt.type),Et=v(Rt.internalFormat,Dt,it,Rt.colorSpace,L.isXRRenderTarget===!0),zt=j(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Et,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,H.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),rt(n.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)St(H.__webglFramebuffer[gt][Rt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Rt);else St(H.__webglFramebuffer[gt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(S)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,Rt=nt.length;gt<Rt;gt++){let Dt=nt[gt],it=i.get(Dt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),rt(n.TEXTURE_2D,Dt),St(H.__webglFramebuffer,L,Dt,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),m(Dt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),rt(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)St(H.__webglFramebuffer[Rt],L,S,n.COLOR_ATTACHMENT0,gt,Rt);else St(H.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,gt,0);m(S)&&f(gt),e.unbindTexture()}L.depthBuffer&&ee(L)}function I(L){let S=L.textures;for(let H=0,J=S.length;H<J;H++){let nt=S[H];if(m(nt)){let $=M(L),Lt=i.get(nt).__webglTexture;e.bindTexture($,Lt),f($),e.unbindTexture()}}}let dt=[],st=[];function pt(L){if(L.samples>0){if(bt(L)===!1){let S=L.textures,H=L.width,J=L.height,nt=n.COLOR_BUFFER_BIT,$=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(L),gt=S.length>1;if(gt)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Rt=L.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let it=i.get(S[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,nt,n.NEAREST),c===!0&&(dt.length=0,st.length=0,dt.push(n.COLOR_ATTACHMENT0+Dt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(dt.push($),st.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,st)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let it=i.get(S[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function j(L){return Math.min(s.maxSamples,L.samples)}function bt(L){let S=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function at(L){let S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function wt(L,S){let H=L.colorSpace,J=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Ri&&H!==qn&&(jt.getTransfer(H)===oe?(J!==sn||nt!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=Jt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=St,this.useMultisampledRTT=bt}function v_(n,t){function e(i,s=qn){let r,o=jt.getTransfer(s);if(i===mn)return n.UNSIGNED_BYTE;if(i===xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return n.BYTE;if(i===Ul)return n.SHORT;if(i===ws)return n.UNSIGNED_SHORT;if(i===ga)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===gn)return n.FLOAT;if(i===Es)return n.HALF_FLOAT;if(i===Fl)return n.ALPHA;if(i===Ol)return n.RGB;if(i===sn)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===va)return n.RED;if(i===ya)return n.RED_INTEGER;if(i===zl)return n.RG;if(i===Ma)return n.RG_INTEGER;if(i===Sa)return n.RGBA_INTEGER;if(i===Lr||i===Dr||i===Ur||i===Nr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ba||i===wa||i===Ea||i===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Aa||i===Ca||i===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Aa||i===Ca)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ra)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ia||i===Pa||i===La||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===za||i===Ba||i===ka||i===Va||i===Ga||i===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ia)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ua)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Na)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Va)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ha)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fr||i===Wa||i===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fr)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===qa||i===Ya||i===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fn({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Gn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,_=new ch,m=e.getContextAttributes(),f=null,M=null,v=[],x=[],A=new ut,w=null,E=new Fe;E.viewport=new re;let C=new Fe;C.viewport=new re;let b=[E,C],y=new sa,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=v[W];return Q===void 0&&(Q=new _s,v[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=v[W];return Q===void 0&&(Q=new _s,v[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=v[W];return Q===void 0&&(Q=new _s,v[W]=Q),Q.getHandSpace()};function R(W){let Q=x.indexOf(W.inputSource);if(Q===-1)return;let Mt=v[Q];Mt!==void 0&&(Mt.update(W.inputSource,W.frame,l||o),Mt.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let W=0;W<v.length;W++){let Q=x[W];Q!==null&&(x[W]=null,v[W].disconnect(Q))}P=null,U=null,_.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,M=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,ft=null,St=null;m.depth&&(St=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=m.stencil?As:fs,ft=m.stencil?Ts:hi);let Nt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new wn(u.textureWidth,u.textureHeight,{format:sn,type:mn,depthTexture:new gr(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new wn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(W){for(let Q=0;Q<W.removed.length;Q++){let Mt=W.removed[Q],ft=x.indexOf(Mt);ft>=0&&(x[ft]=null,v[ft].disconnect(Mt))}for(let Q=0;Q<W.added.length;Q++){let Mt=W.added[Q],ft=x.indexOf(Mt);if(ft===-1){for(let Nt=0;Nt<v.length;Nt++)if(Nt>=x.length){x.push(Mt),ft=Nt;break}else if(x[Nt]===null){x[Nt]=Mt,ft=Nt;break}if(ft===-1)break}let St=v[ft];St&&St.connect(Mt)}}let N=new F,G=new F;function B(W,Q,Mt){N.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(Mt.matrixWorld);let ft=N.distanceTo(G),St=Q.projectionMatrix.elements,Nt=Mt.projectionMatrix.elements,Ct=St[14]/(St[10]-1),ee=St[14]/(St[10]+1),Jt=(St[9]+1)/St[5],kt=(St[9]-1)/St[5],I=(St[8]-1)/St[0],dt=(Nt[8]+1)/Nt[0],st=Ct*I,pt=Ct*dt,j=ft/(-I+dt),bt=j*-I;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(bt),W.translateZ(j),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),St[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let at=Ct+j,wt=ee+j,Ht=st-bt,L=pt+(ft-bt),S=Jt*ee/wt*at,H=kt*ee/wt*at;W.projectionMatrix.makePerspective(Ht,L,S,H,at,wt),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Y(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,Mt=W.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),y.near=C.near=E.near=Q,y.far=C.far=E.far=Mt,(P!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,U=y.far),E.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;let ft=W.parent,St=y.cameras;Y(y,ft);for(let Nt=0;Nt<St.length;Nt++)Y(St[Nt],ft);St.length===2?B(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),Z(W,y,ft)};function Z(W,Q,Mt){Mt===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(Mt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ps*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let K=null;function rt(W,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ft=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let Ct=0;Ct<Mt.length;Ct++){let ee=Mt[Ct],Jt=null;if(p!==null)Jt=p.getViewport(ee);else{let I=d.getViewSubImage(u,ee);Jt=I.viewport,Ct===0&&(t.setRenderTargetTextures(M,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(M))}let kt=b[Ct];kt===void 0&&(kt=new Fe,kt.layers.enable(Ct),kt.viewport=new re,b[Ct]=kt),kt.matrix.fromArray(ee.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(ee.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ct===0&&(y.matrix.copy(kt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(kt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Ct=d.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,s.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let ft=x[Mt],St=v[Mt];ft!==null&&St!==void 0&&St.update(ft,Q,l||o)}K&&K(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let et=new hf;et.setAnimationLoop(rt),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},Bi=new dn,S_=new ae;function b_(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Xl(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Oe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Oe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,Bi.copy(x),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(Bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let x=v.program;i.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(M,A);let w=t.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function h(M){let v=d();M.__bindingPointIndex=v;let x=n.createBuffer(),A=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],x=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=x.length;w<E;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,y=C.length;b<y;b++){let P=C[b];if(p(P,w,b,A)===!0){let U=P.__offset,R=Array.isArray(P.value)?P.value:[P.value],D=0;for(let O=0;O<R.length;O++){let N=R[O],G=_(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+D,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,v,x,A){let w=M.value,E=v+"_"+x;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let C=A[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(M){let v=M.uniforms,x=0,A=16;for(let E=0,C=v.length;E<C;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,P=b.length;y<P;y++){let U=b[y],R=Array.isArray(U.value)?U.value:[U.value];for(let D=0,O=R.length;D<O;D++){let N=R[D],G=_(N),B=x%A,Y=B%G.boundary,Z=B+Y;x+=Y,Z!==0&&A-Z<G.storage&&(x+=A-Z),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=G.storage}}}let w=x%A;return w>0&&(x+=A-w),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var lf=class{constructor(t={}){let{canvas:e=Cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Ne;let w=0,E=0,C=null,b=-1,y=null,P=new re,U=new re,R=null,D=new ht(0),O=0,N=e.width,G=e.height,B=1,Y=null,Z=null,K=new re(0,0,N,G),rt=new re(0,0,N,G),et=!1,W=new vs,Q=!1,Mt=!1,ft=new ae,St=new ae,Nt=new F,Ct=new re,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function kt(){return C===null?B:1}let I=i;function dt(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ra}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",tt,!1),I===null){let k="webgl2";if(I=dt(k,T),I===null)throw dt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,pt,j,bt,at,wt,Ht,L,S,H,J,nt,$,Lt,gt,Rt,Dt,it,Et,zt,Ot,xt,Gt,z;function vt(){st=new G1(I),st.init(),xt=new v_(I,st),pt=new N1(I,st,t,xt),j=new x_(I,st),pt.reverseDepthBuffer&&u&&j.buffers.depth.setReversed(!0),bt=new X1(I),at=new s_,wt=new __(I,st,j,at,pt,xt,bt),Ht=new O1(x),L=new V1(x),S=new Km(I),Gt=new D1(I,S),H=new H1(I,S,bt,Gt),J=new Y1(I,H,S,bt),Et=new q1(I,pt,wt),Rt=new F1(at),nt=new i_(x,Ht,L,st,pt,Gt,Rt),$=new b_(x,at),Lt=new o_,gt=new d_(st),it=new L1(x,Ht,L,j,J,p,c),Dt=new m_(x,J,pt),z=new w_(I,bt,pt,j),zt=new U1(I,st,bt),Ot=new W1(I,st,bt),bt.programs=nt.programs,x.capabilities=pt,x.extensions=st,x.properties=at,x.renderLists=Lt,x.shadowMap=Dt,x.state=j,x.info=bt}vt();let ot=new lh(x,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(N,G,!1))},this.getSize=function(T){return T.set(N,G)},this.setSize=function(T,k,X=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,G=k,e.width=Math.floor(T*B),e.height=Math.floor(k*B),X===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(N*B,G*B).floor()},this.setDrawingBufferSize=function(T,k,X){N=T,G=k,B=X,e.width=Math.floor(T*X),e.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,k,X,q){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,k,X,q),j.viewport(P.copy(K).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,k,X,q){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,k,X,q),j.scissor(U.copy(rt).multiplyScalar(B).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){j.setScissorTest(et=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,X=!0){let q=0;if(T){let V=!1;if(C!==null){let lt=C.texture.format;V=lt===Sa||lt===Ma||lt===ya}if(V){let lt=C.texture.type,yt=lt===mn||lt===hi||lt===ws||lt===Ts||lt===xa||lt===_a,Pt=it.getClearColor(),Tt=it.getClearAlpha(),Bt=Pt.r,Vt=Pt.g,Ut=Pt.b;yt?(g[0]=Bt,g[1]=Vt,g[2]=Ut,g[3]=Tt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Bt,_[1]=Vt,_[2]=Ut,_[3]=Tt,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}k&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),it.dispose(),Lt.dispose(),gt.dispose(),at.dispose(),Ht.dispose(),L.dispose(),J.dispose(),Gt.dispose(),z.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Nh),ot.removeEventListener("sessionend",Fh),xi.stop()};function At(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=bt.autoReset,k=Dt.enabled,X=Dt.autoUpdate,q=Dt.needsUpdate,V=Dt.type;vt(),bt.autoReset=T,Dt.enabled=k,Dt.autoUpdate=X,Dt.needsUpdate=q,Dt.type=V}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function It(T){let k=T.target;k.removeEventListener("dispose",It),Wt(k)}function Wt(T){ce(T),at.remove(T)}function ce(T){let k=at.get(T).programs;k!==void 0&&(k.forEach(function(X){nt.releaseProgram(X)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,q,V,lt){k===null&&(k=ee);let yt=V.isMesh&&V.matrixWorld.determinant()<0,Pt=sp(T,k,X,q,V);j.setMaterial(q,yt);let Tt=X.index,Bt=1;if(q.wireframe===!0){if(Tt=H.getWireframeAttribute(X),Tt===void 0)return;Bt=2}let Vt=X.drawRange,Ut=X.attributes.position,$t=Vt.start*Bt,se=(Vt.start+Vt.count)*Bt;lt!==null&&($t=Math.max($t,lt.start*Bt),se=Math.min(se,(lt.start+lt.count)*Bt)),Tt!==null?($t=Math.max($t,0),se=Math.min(se,Tt.count)):Ut!=null&&($t=Math.max($t,0),se=Math.min(se,Ut.count));let fe=se-$t;if(fe<0||fe===1/0)return;Gt.setup(V,q,Pt,X,Tt);let ge,te=zt;if(Tt!==null&&(ge=S.get(Tt),te=Ot,te.setIndex(ge)),V.isMesh)q.wireframe===!0?(j.setLineWidth(q.wireframeLinewidth*kt()),te.setMode(I.LINES)):te.setMode(I.TRIANGLES);else if(V.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),j.setLineWidth(Ft*kt()),V.isLineSegments?te.setMode(I.LINES):V.isLineLoop?te.setMode(I.LINE_LOOP):te.setMode(I.LINE_STRIP)}else V.isPoints?te.setMode(I.POINTS):V.isSprite&&te.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ii("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ft=V._multiDrawStarts,we=V._multiDrawCounts,ne=V._multiDrawCount,an=Tt?S.get(Tt).bytesPerElement:1,Ji=at.get(q).currentProgram.getUniforms();for(let Ye=0;Ye<ne;Ye++)Ji.setValue(I,"_gl_DrawID",Ye),te.render(Ft[Ye]/an,we[Ye])}else if(V.isInstancedMesh)te.renderInstances($t,fe,V.count);else if(X.isInstancedBufferGeometry){let Ft=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,Ft);te.renderInstances($t,fe,we)}else te.render($t,fe)};function ie(T,k,X){T.transparent===!0&&T.side===ze&&T.forceSinglePass===!1?(T.side=Oe,T.needsUpdate=!0,$r(T,k,X),T.side=Vn,T.needsUpdate=!0,$r(T,k,X),T.side=ze):$r(T,k,X)}this.compile=function(T,k,X=null){X===null&&(X=T),f=gt.get(X),f.init(k),v.push(f),X.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),T!==X&&T.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();let q=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let lt=V.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){let Pt=lt[yt];ie(Pt,X,V),q.add(Pt)}else ie(lt,X,V),q.add(lt)}),f=v.pop(),q},this.compileAsync=function(T,k,X=null){let q=this.compile(T,k,X);return new Promise(V=>{function lt(){if(q.forEach(function(yt){at.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){V(T);return}setTimeout(lt,10)}st.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let on=null;function Un(T){on&&on(T)}function Nh(){xi.stop()}function Fh(){xi.start()}let xi=new hf;xi.setAnimationLoop(Un),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(T){on=T,ot.setAnimationLoop(T),T===null?xi.stop():xi.start()},ot.addEventListener("sessionstart",Nh),ot.addEventListener("sessionend",Fh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(k),k=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,k,C),f=gt.get(T,v.length),f.init(k),v.push(f),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W.setFromProjectionMatrix(St),Mt=this.localClippingEnabled,Q=Rt.init(this.clippingPlanes,Mt),m=Lt.get(T,M.length),m.init(),M.push(m),ot.enabled===!0&&ot.isPresenting===!0){let lt=x.xr.getDepthSensingMesh();lt!==null&&vc(lt,k,-1/0,x.sortObjects)}vc(T,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Y,Z),Jt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Jt&&it.addToRenderList(m,T),this.info.render.frame++,Q===!0&&Rt.beginShadows();let X=f.state.shadowsArray;Dt.render(X,T,k),Q===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(f.setupLights(),k.isArrayCamera){let lt=k.cameras;if(V.length>0)for(let yt=0,Pt=lt.length;yt<Pt;yt++){let Tt=lt[yt];zh(q,V,T,Tt)}Jt&&it.render(T);for(let yt=0,Pt=lt.length;yt<Pt;yt++){let Tt=lt[yt];Oh(m,T,Tt,Tt.viewport)}}else V.length>0&&zh(q,V,T,k),Jt&&it.render(T),Oh(m,T,k);C!==null&&E===0&&(wt.updateMultisampleRenderTarget(C),wt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,k),Gt.resetDefaultState(),b=-1,y=null,v.pop(),v.length>0?(f=v[v.length-1],Q===!0&&Rt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function vc(T,k,X,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){q&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);let yt=J.update(T),Pt=T.material;Pt.visible&&m.push(T,yt,Pt,X,Ct.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let yt=J.update(T),Pt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ct.copy(yt.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(Pt)){let Tt=yt.groups;for(let Bt=0,Vt=Tt.length;Bt<Vt;Bt++){let Ut=Tt[Bt],$t=Pt[Ut.materialIndex];$t&&$t.visible&&m.push(T,yt,$t,X,Ct.z,Ut)}}else Pt.visible&&m.push(T,yt,Pt,X,Ct.z,null)}}let lt=T.children;for(let yt=0,Pt=lt.length;yt<Pt;yt++)vc(lt[yt],k,X,q)}function Oh(T,k,X,q){let V=T.opaque,lt=T.transmissive,yt=T.transparent;f.setupLightsView(X),Q===!0&&Rt.setGlobalState(x.clippingPlanes,X),q&&j.viewport(P.copy(q)),V.length>0&&Jr(V,k,X),lt.length>0&&Jr(lt,k,X),yt.length>0&&Jr(yt,k,X),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function zh(T,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new wn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Es:mn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let lt=f.state.transmissionRenderTarget[q.id],yt=q.viewport||P;lt.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);let Pt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(D),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&it.render(X);let Tt=x.toneMapping;x.toneMapping=Xn;let Bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),Q===!0&&Rt.setGlobalState(x.clippingPlanes,q),Jr(T,X,q),wt.updateMultisampleRenderTarget(lt),wt.updateRenderTargetMipmap(lt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ut=0,$t=k.length;Ut<$t;Ut++){let se=k[Ut],fe=se.object,ge=se.geometry,te=se.material,Ft=se.group;if(te.side===ze&&fe.layers.test(q.layers)){let we=te.side;te.side=Oe,te.needsUpdate=!0,Bh(fe,X,q,ge,te,Ft),te.side=we,te.needsUpdate=!0,Vt=!0}}Vt===!0&&(wt.updateMultisampleRenderTarget(lt),wt.updateRenderTargetMipmap(lt))}x.setRenderTarget(Pt),x.setClearColor(D,O),Bt!==void 0&&(q.viewport=Bt),x.toneMapping=Tt}function Jr(T,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,lt=T.length;V<lt;V++){let yt=T[V],Pt=yt.object,Tt=yt.geometry,Bt=yt.group,Vt=yt.material;Vt.allowOverride===!0&&q!==null&&(Vt=q),Pt.layers.test(X.layers)&&Bh(Pt,k,X,Tt,Vt,Bt)}}function Bh(T,k,X,q,V,lt){T.onBeforeRender(x,k,X,q,V,lt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(x,k,X,q,T,lt),V.transparent===!0&&V.side===ze&&V.forceSinglePass===!1?(V.side=Oe,V.needsUpdate=!0,x.renderBufferDirect(X,k,q,V,T,lt),V.side=Vn,V.needsUpdate=!0,x.renderBufferDirect(X,k,q,V,T,lt),V.side=ze):x.renderBufferDirect(X,k,q,V,T,lt),T.onAfterRender(x,k,X,q,V,lt)}function $r(T,k,X){k.isScene!==!0&&(k=ee);let q=at.get(T),V=f.state.lights,lt=f.state.shadowsArray,yt=V.state.version,Pt=nt.getParameters(T,V.state,lt,k,X),Tt=nt.getProgramCacheKey(Pt),Bt=q.programs;q.environment=T.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(T.isMeshStandardMaterial?L:Ht).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",It),Bt=new Map,q.programs=Bt);let Vt=Bt.get(Tt);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===yt)return Vh(T,Pt),Vt}else Pt.uniforms=nt.getUniforms(T),T.onBeforeCompile(Pt,x),Vt=nt.acquireProgram(Pt,Tt),Bt.set(Tt,Vt),q.uniforms=Pt.uniforms;let Ut=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=Rt.uniform),Vh(T,Pt),q.needsLights=op(T),q.lightsStateVersion=yt,q.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function kh(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Vh(T,k){let X=at.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function sp(T,k,X,q,V){k.isScene!==!0&&(k=ee),wt.resetTextureUnits();let lt=k.fog,yt=q.isMeshStandardMaterial?k.environment:null,Pt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ri,Tt=(q.isMeshStandardMaterial?L:Ht).get(q.envMap||yt),Bt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,se=!!X.morphAttributes.color,fe=Xn;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(fe=x.toneMapping);let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,te=ge!==void 0?ge.length:0,Ft=at.get(q),we=f.state.lights;if(Q===!0&&(Mt===!0||T!==y)){let De=T===y&&q.id===b;Rt.setState(q,T,De)}let ne=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==we.state.version||Ft.outputColorSpace!==Pt||V.isBatchedMesh&&Ft.batching===!1||!V.isBatchedMesh&&Ft.batching===!0||V.isBatchedMesh&&Ft.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ft.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ft.instancing===!1||!V.isInstancedMesh&&Ft.instancing===!0||V.isSkinnedMesh&&Ft.skinning===!1||!V.isSkinnedMesh&&Ft.skinning===!0||V.isInstancedMesh&&Ft.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ft.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ft.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ft.instancingMorph===!1&&V.morphTexture!==null||Ft.envMap!==Tt||q.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Rt.numPlanes||Ft.numIntersection!==Rt.numIntersection)||Ft.vertexAlphas!==Bt||Ft.vertexTangents!==Vt||Ft.morphTargets!==Ut||Ft.morphNormals!==$t||Ft.morphColors!==se||Ft.toneMapping!==fe||Ft.morphTargetsCount!==te)&&(ne=!0):(ne=!0,Ft.__version=q.version);let an=Ft.currentProgram;ne===!0&&(an=$r(q,k,V));let Ji=!1,Ye=!1,ks=!1,he=an.getUniforms(),Qe=Ft.uniforms;if(j.useProgram(an.program)&&(Ji=!0,Ye=!0,ks=!0),q.id!==b&&(b=q.id,Ye=!0),Ji||y!==T){j.buffers.depth.getReversed()?(ft.copy(T.projectionMatrix),Id(ft),Pd(ft),he.setValue(I,"projectionMatrix",ft)):he.setValue(I,"projectionMatrix",T.projectionMatrix),he.setValue(I,"viewMatrix",T.matrixWorldInverse);let ke=he.map.cameraPosition;ke!==void 0&&ke.setValue(I,Nt.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&he.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&he.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ye=!0,ks=!0)}if(V.isSkinnedMesh){he.setOptional(I,V,"bindMatrix"),he.setOptional(I,V,"bindMatrixInverse");let De=V.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),he.setValue(I,"boneTexture",De.boneTexture,wt))}V.isBatchedMesh&&(he.setOptional(I,V,"batchingTexture"),he.setValue(I,"batchingTexture",V._matricesTexture,wt),he.setOptional(I,V,"batchingIdTexture"),he.setValue(I,"batchingIdTexture",V._indirectTexture,wt),he.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(I,"batchingColorTexture",V._colorsTexture,wt));let tn=X.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Et.update(V,X,an),(Ye||Ft.receiveShadow!==V.receiveShadow)&&(Ft.receiveShadow=V.receiveShadow,he.setValue(I,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Qe.envMap.value=Tt,Qe.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Qe.envMapIntensity.value=k.environmentIntensity),Ye&&(he.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&rp(Qe,ks),lt&&q.fog===!0&&$.refreshFogUniforms(Qe,lt),$.refreshMaterialUniforms(Qe,q,B,G,f.state.transmissionRenderTarget[T.id]),Is.upload(I,kh(Ft),Qe,wt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Is.upload(I,kh(Ft),Qe,wt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&he.setValue(I,"center",V.center),he.setValue(I,"modelViewMatrix",V.modelViewMatrix),he.setValue(I,"normalMatrix",V.normalMatrix),he.setValue(I,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let De=q.uniformsGroups;for(let ke=0,yc=De.length;ke<yc;ke++){let _i=De[ke];z.update(_i,an),z.bind(_i,an)}}return an}function rp(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function op(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,k,X){let q=at.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),at.get(T.texture).__webglTexture=k,at.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let X=at.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let ap=I.createFramebuffer();this.setRenderTarget=function(T,k=0,X=0){C=T,w=k,E=X;let q=!0,V=null,lt=!1,yt=!1;if(T){let Tt=at.get(T);if(Tt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Tt.__webglFramebuffer===void 0)wt.setupRenderTarget(T);else if(Tt.__hasExternalTextures)wt.rebindTextures(T,at.get(T.texture).__webglTexture,at.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(Tt.__boundDepthTexture!==Ut){if(Ut!==null&&at.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(T)}}let Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(yt=!0);let Vt=at.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?V=Vt[k][X]:V=Vt[k],lt=!0):T.samples>0&&wt.useMultisampledRTT(T)===!1?V=at.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[X]:V=Vt,P.copy(T.viewport),U.copy(T.scissor),R=T.scissorTest}else P.copy(K).multiplyScalar(B).floor(),U.copy(rt).multiplyScalar(B).floor(),R=et;if(X!==0&&(V=ap),j.bindFramebuffer(I.FRAMEBUFFER,V)&&q&&j.drawBuffers(T,V),j.viewport(P),j.scissor(U),j.setScissorTest(R),lt){let Tt=at.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,X)}else if(yt){let Tt=at.get(T.texture),Bt=k;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.__webglTexture,X,Bt)}else if(T!==null&&X!==0){let Tt=at.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tt.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(T,k,X,q,V,lt,yt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){j.bindFramebuffer(I.FRAMEBUFFER,Tt);try{let Bt=T.textures[Pt],Vt=Bt.format,Ut=Bt.type;if(!pt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&X>=0&&X<=T.height-V&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt),I.readPixels(k,X,q,V,xt.convert(Vt),xt.convert(Ut),lt))}finally{let Bt=C!==null?at.get(C).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,q,V,lt,yt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=at.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt)if(k>=0&&k<=T.width-q&&X>=0&&X<=T.height-V){j.bindFramebuffer(I.FRAMEBUFFER,Tt);let Bt=T.textures[Pt],Vt=Bt.format,Ut=Bt.type;if(!pt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,$t),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt),I.readPixels(k,X,q,V,xt.convert(Vt),xt.convert(Ut),0);let se=C!==null?at.get(C).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,se);let fe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Rd(I,fe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,$t),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer($t),I.deleteSync(fe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,X=0){let q=Math.pow(2,-X),V=Math.floor(T.image.width*q),lt=Math.floor(T.image.height*q),yt=k!==null?k.x:0,Pt=k!==null?k.y:0;wt.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,yt,Pt,V,lt),j.unbindTexture()};let cp=I.createFramebuffer(),lp=I.createFramebuffer();this.copyTextureToTexture=function(T,k,X=null,q=null,V=0,lt=null){lt===null&&(V!==0?(Ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=V,V=0):lt=0);let yt,Pt,Tt,Bt,Vt,Ut,$t,se,fe,ge=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(X!==null)yt=X.max.x-X.min.x,Pt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Bt=X.min.x,Vt=X.min.y,Ut=X.isBox3?X.min.z:0;else{let tn=Math.pow(2,-V);yt=Math.floor(ge.width*tn),Pt=Math.floor(ge.height*tn),T.isDataArrayTexture?Tt=ge.depth:T.isData3DTexture?Tt=Math.floor(ge.depth*tn):Tt=1,Bt=0,Vt=0,Ut=0}q!==null?($t=q.x,se=q.y,fe=q.z):($t=0,se=0,fe=0);let te=xt.convert(k.format),Ft=xt.convert(k.type),we;k.isData3DTexture?(wt.setTexture3D(k,0),we=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(wt.setTexture2DArray(k,0),we=I.TEXTURE_2D_ARRAY):(wt.setTexture2D(k,0),we=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let ne=I.getParameter(I.UNPACK_ROW_LENGTH),an=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ji=I.getParameter(I.UNPACK_SKIP_PIXELS),Ye=I.getParameter(I.UNPACK_SKIP_ROWS),ks=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ut);let he=T.isDataArrayTexture||T.isData3DTexture,Qe=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let tn=at.get(T),De=at.get(k),ke=at.get(tn.__renderTarget),yc=at.get(De.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,ke.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let _i=0;_i<Tt;_i++)he&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(T).__webglTexture,V,Ut+_i),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(k).__webglTexture,lt,fe+_i)),I.blitFramebuffer(Bt,Vt,yt,Pt,$t,se,yt,Pt,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||at.has(T)){let tn=at.get(T),De=at.get(k);j.bindFramebuffer(I.READ_FRAMEBUFFER,cp),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,lp);for(let ke=0;ke<Tt;ke++)he?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,V,Ut+ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,V),Qe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.__webglTexture,lt,fe+ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,lt),V!==0?I.blitFramebuffer(Bt,Vt,yt,Pt,$t,se,yt,Pt,I.COLOR_BUFFER_BIT,I.NEAREST):Qe?I.copyTexSubImage3D(we,lt,$t,se,fe+ke,Bt,Vt,yt,Pt):I.copyTexSubImage2D(we,lt,$t,se,Bt,Vt,yt,Pt);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Qe?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(we,lt,$t,se,fe,yt,Pt,Tt,te,Ft,ge.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(we,lt,$t,se,fe,yt,Pt,Tt,te,ge.data):I.texSubImage3D(we,lt,$t,se,fe,yt,Pt,Tt,te,Ft,ge):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,lt,$t,se,yt,Pt,te,Ft,ge.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,lt,$t,se,ge.width,ge.height,te,ge.data):I.texSubImage2D(I.TEXTURE_2D,lt,$t,se,yt,Pt,te,Ft,ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,an),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ji),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ks),lt===0&&k.generateMipmaps&&I.generateMipmap(we),j.unbindTexture()},this.copyTextureToTexture3D=function(T,k,X=null,q=null,V=0){return Ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,X,q,V)},this.initRenderTarget=function(T){at.get(T).__webglFramebuffer===void 0&&wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?wt.setTextureCube(T,0):T.isData3DTexture?wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?wt.setTexture2DArray(T,0):wt.setTexture2D(T,0),j.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,j.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var mf=Object.freeze([18,24,30,37,44,51,58,66,74,84]),E_=.94,T_=Object.freeze({kohaku:{base:"#fff4dd",accent:"#d43f22",fin:"#dec9ad",mark:"redIslands"},sanke:{base:"#f8eedc",accent:"#d0472d",ink:"#282322",fin:"#d7d0bc",mark:"steppingRed"},showa:{base:"#292526",accent:"#dd5430",light:"#eddcc9",fin:"#64615b",mark:"blackRedBands"},yamabuki:{base:"#efbb25",back:"#d8981a",belly:"#f5d091",fin:"#deb95a",finEdge:"#f1d78e",mark:"gold"},asagi:{base:"#729bb6",back:"#46758c",belly:"#bf7960",accent:"#d4775b",ink:"#37556b",fin:"#8db0b6",mark:"blueNet"},shiroUtsuri:{base:"#242936",light:"#f1e7dd",fin:"#777b85",finEdge:"#d6cdc5",mark:"whiteBands"},shiroBekko:{base:"#f1ead6",ink:"#302d33",fin:"#b9b1a6",mark:"blackIslands"},tancho:{base:"#eff0e5",accent:"#cc2926",fin:"#d9ddd9",mark:"redCap"},kujaku:{base:"#b1c8cc",accent:"#cc7147",ink:"#536773",fin:"#b5c8c8",finEdge:"#e5e0d1",mark:"copperNet"},chagoi:{base:"#a48c54",back:"#7d693f",belly:"#cab685",ink:"#635033",fin:"#887a58",mark:"teaNet"}}),Yn=Object.freeze(Object.keys(T_));function be(n,t,e,i,s,r,o,a=34e-5,c=.145){return[e,i,s,r,mf[t]/(100*E_),o,a,n,"koi",c,mf[t]]}var Rn=n=>Math.max(0,Math.min(1,n)),A_=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ls=(n,t,e,i=!0)=>{let s=6;for(let[r,o,a,c]of e)s=Math.min(s,Math.hypot((n-r)/a,A_(t-o)/c));return i&&(s+=Math.sin(t*7+n*51)*.066+Math.cos(t*4-n*28)*.049),Rn((1.065-s)*9)},uh=[[-.232,.24,.082,.92],[-.074,-.39,.109,1.1],[.111,.35,.092,.8],[.221,-.29,.047,.57]],C_=[[-.18,-.34,.041,.72],[.026,.52,.064,.61],[.159,-.24,.043,.55],[-.28,.51,.025,.42]],R_=[[-.245,-.71,.053,.51],[-.107,.12,.068,.51],[.088,-.39,.071,.54],[.181,.55,.036,.44]],dh=(n,t)=>Math.sin(n*22.2+Math.sin(t*1.95)*1.57+Math.cos(n*13-t*3)*.51),xn=(n=0,t=0,e=0,i=0)=>({accent:n,ink:t,light:e,glint:i});function $2(n,t,e){let i=Math.cos(e),s=Rn((i+.26)*1.7),r=Rn((i-0)*1.38),o=t*47,a=e*5.2+Math.floor(o)*.5,c=Math.hypot((o%1+1)%1-.5,((a%1+1)%1-.5)*.81),l=Rn((.5-c)*8)*r;switch(n){case"redIslands":return xn(Ls(t,e,uh));case"steppingRed":return xn(Ls(t,e,uh.slice(1)),Ls(t,e,C_));case"blackRedBands":return xn(Rn((dh(t,e-.85)-.12)*2)*s,0,Rn((dh(t+.106,e)-.19)*2.3)*s*.91);case"whiteBands":return xn(0,0,Rn((dh(t+.03,e)-.01)*3.1)*s);case"blackIslands":return xn(0,Ls(t,e,R_));case"redCap":return xn(Ls(t,e,[[.237,0,.079,.88]],!1));case"blueNet":return xn(Rn((.43-i)*2.9)*Rn((t+.14)*8)*.89,l*.72,0,(1-l)*r*.12);case"copperNet":return xn(Ls(t,e,uh)*.94,l*.62,0,(1-l)*r*.37);case"teaNet":return xn(0,l*.5,0,(1-l)*r*.11);case"gold":return xn(0,0,0,Rn((i-.36)*1.55)*(.42+.23*l));default:return xn()}}var gf=Math.PI*2,Q2=Object.freeze({koi:[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],goldfish:[[-.25,.027,.021],[-.2,.067,.052],[-.13,.123,.093],[-.044,.149,.112],[.046,.134,.107],[.131,.099,.085],[.19,.058,.068],[.229,.028,.04],[.243,.008,.014]],gudgeon:[[-.24,.015,.013],[-.19,.024,.019],[-.12,.044,.032],[-.04,.057,.043],[.054,.058,.046],[.125,.047,.039],[.186,.035,.032],[.225,.015,.02],[.237,.006,.008]]}),tS=[be("kohaku",6,-.02,3.54,1.12,1.27,.28,232e-6,.132),be("tancho",2,.82,-4.5,.62,.75,1.96,42e-5,.126),[-.9,-3.22,.93,1.12,.66,1.65,51e-5,"vermilion","goldfish",.116],[.88,-3.05,.87,1.04,.58,2.88,53e-5,"apricot","goldfish",.101]];function zr(n,t,e,i,{scale:s=.34,phase:r=.7,speed:o=85e-5,count:a=4,depth:c=.137}={}){return Array.from({length:a},(l,h)=>[n+(h%3-1)*.16,t+Math.floor(h/3)*.23-.13,e*(1-h*.036),i*(1-h*.042),s*(1-h*3%5*.045),r-h*.23,o,h%2?"reed":"silver","gudgeon",c+h%3*.017])}function eS(n,t,e,i=!1){let s=Array.from(e).reduce((l,h)=>33*l+h.charCodeAt(0)>>>0,5381),r=s%5/5,o=s%Yn.length,a=i?t*.51:0,c=[be(Yn[o],i?6+s%3:2+s%3,0,-a,n*.57,t*(i?.27:.51),r*gf,3e-4),be(Yn[(o+3)%Yn.length],i?3+s%3:s%3,n*.17,a,n*.35,t*(i?.21:.5),1.1+r,44e-5,.128),[-n*.12,a,n*.39,t*(i?.23:.41),i?.83:.6,1.8+r,46e-5,"vermilion","goldfish",.104],[n*.13,a,n*.38,t*(i?.21:.4),i?.73:.51,3.15+r,48e-5,"apricot","goldfish",.093]];return i&&c.push(...zr(n*.23,-a,n*.35,t*.2,{scale:.42,phase:r*gf})),c}function nS(n,t){let e=t.x1-t.x0,i=t.z1-t.z0,s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=[];if(n==="bridges")for(let[a,c]of[-144,-83,-21,44,125,155,169,199,254,322,386,448].map((l,h)=>[l,h]))o.push([a,r+(c%2?-4.5:4.5),!1,c]);else{let a=i>e,l=Math.max(2,Math.ceil((a?i:e)/92));for(let h=0;h<l;h++){let d=(h+.5)/l;a?o.push([t.x0+(t.x0<0?e-4.8:4.8),t.z0+i*d,!0,h]):o.push([t.x0+e*d,t.z0+(r>0?4.8:i-4.8),!1,h])}a&&t.z0<182&&t.z1>190&&o.push([t.x0+(t.x0<0?e-5.8:5.8),190,!0,0]),!a&&t.x0<162&&t.x1>162&&o.push([168,t.z0+(r>0?4.9:i-4.9),!1,0])}return o.map(([a,c,l,h])=>({x:a,z:c,rx:l?4.2:5.4,rz:l?5.4:4.2,y:-.34,fishOnly:!0,lanes:[be(Yn[(h+(n==="bridges"?2:9)+Math.abs(Math.round(a/40+c/55)))%Yn.length],3+(h+Math.abs(Math.round(a/25)))%7,-.4,-.17,l?1.46:3.9,l?3.9:1.55,h*.93,33e-5,.161),be(Yn[(h+5+Math.abs(Math.round(c/29)))%Yn.length],2+h%5,.45,-.19,l?1.15:2.86,l?3.2:1.25,2.75+h*.53,39e-5,.144),...zr(.51,.44,l?1.19:3,l?3.3:1.1,{scale:.39,phase:h*1.23+.6,depth:.11,count:4})]}))}function iS(n,t,e){let i={"cining-garden:pond":["#efdcb8","#f3e5cc","#d2979e","#f2d3b3"],"qianlong-garden:pond":["#c3839e","#ad607f","#dc9bb8","#e8bdba"],"east-garden-court:pond":["#d998ae","#f3dfc5","#cf7799","#f4dac5"]};if(!i[n])return[[-t*.65,-e*.54,.76,0],[t*.48,e*.5,.69,1]];let s=i[n],r=n==="east-garden-court:pond"?8:12;return Array.from({length:r},(o,a)=>{let c=a%2?1:-1,l=(Math.floor(a/2)+.32)/(r/2),h=a%4<2,d=h?(l*2-1)*t*.72:c*t*(n==="east-garden-court:pond"?.72:.84),u=h?c*e*(.76+a%3*.039):c*e*(.32+l*.53);return[d,u,(n==="east-garden-court:pond"?.68:1.04)+a%3*.13,s[a%4]]})}var tc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),xf=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],_f=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],_e={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:xf,side:_f,portals:[...xf,..._f],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:tc(109,522,215,550),inner:tc(115,464,209,514),bridgeLandings:[tc(124,431,200,440.9),tc(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var fh=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function oS(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=fh(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function aS(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(fh(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(fh(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}var vf=[229,432];var Jn=([n,t])=>[n-vf[0],t-vf[1]],Kt=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Hi=(n,t,e,i)=>Kt(n-229,t-432,e-229,i-432),_n=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,ph=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],P_=(n,t,e,i,s)=>Kt(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var Mf=[Kt(-14,-103,119,24),Kt(108,-32,255,-9),Kt(231,-144,286,-18)],mh=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],Gi=[],Gr=[],kr=[],Sf=[],pi=[],Ds=[],gh=[],Us=[],Ns=[],fi=[],qe=[],Wi=[],bf=[],ec=[],Vr=[],xh=[],yn={},je=[],Hr=[],_h={plots:[],benches:[]},nc=[],vh=[],vn={ritual:[],ritualObjects:[],links:[],paving:[]};function ue(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],h=P_(o,a,c,l,t);pi.push(h),s.push(h),i&&Wi.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&bf.push({line:n,kind:e}),s}var de=(n,t,e="street",i=!1)=>ue(n.map(Jn),t,e,i);function Br(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Kt(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Kt(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));Gi.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function ui(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return Gr.push(c),c}function Be(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:h}of s.slice().sort((d,u)=>d.at-u.at))a?Br(c,t,l-h,t,r,o):Br(n,c,n,l-h,r,o),c=l+h;a?Br(c,t,e,t,r,o):Br(n,c,n,i,r,o)}function Zn(n,t,e="residence",i="s",s=!0){let[r,o]=ph(t),a=t.x1-t.x0,c=t.z1-t.z0;kr.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&Sf.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function di(n,t=3){gh.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;fi.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Wr(n,t,e,i="sn",s="residence"){let r=Hi(...e);yn[n]=t,Ds.push({id:n,b:r,style:s});let[o,a]=ph(r),c=r.x1-r.x0,l=r.z1-r.z0,h=(x,A,w,E,C,b)=>i.includes(x)?(ui(n+":"+x,t,w,E,C,b,x==="s"),ue(C==="z"?[[w,E-3],[w,E+3]]:[[w-3,E],[w+3,E]],1.37),[{at:A,half:1.43}]):[],d=n==="imperial-garden"?162:o,u=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",g=p&&!i.includes("w")?r.z0+10.2:u,_=p&&!i.includes("e")?r.z0+10.2:u,m=()=>h("w",g,r.x0,g,"x",1),f=()=>h("e",_,r.x1,_,"x",-1);if(p&&(i+="we"),Be(r.x0,r.z0,r.x1,r.z0,h("n",d,d,r.z0,"z",1)),n===Ve.court){let x=Ve.exit;Be(r.x0,r.z1,r.x1,r.z1,[{at:o,half:x.half}]),ui(nu,"\u042E\u0436\u043D\u044B\u0439 \u0432\u044B\u0445\u043E\u0434 \u0438\u0437 \u0434\u0432\u043E\u0440\u0430 \u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D\u0430",o,x.gateZ,"z",0,!0,!0),ue([[o,x.gateZ-1],[o,x.turnZ],[x.streetX,x.turnZ]],1.37,"residence")}else Be(r.x0,r.z1,r.x1,r.z1,h("s",d,d,r.z1,"z",-1));if(Be(r.x0,r.z0,r.x0,r.z1,m()),Be(r.x1,r.z0,r.x1,r.z1,f()),p)return su(n,t,r,{wall:Br,edge:Be,gate:ui,hall:Zn,track:ue,lawn:di,trees:fi,lanterns:qe,galleries:Wi,rockeries:Vr,water:Us,keypoints:je},Hr,_h),r;if(Kh.includes(n))return jh(n,r,{hall:Zn,track:ue,galleries:Wi,lawn:di,trees:fi,lanterns:qe,keypoints:je},nc,vh),r;if(Zh(n,r,{track:ue,edge:Be,gate:ui,hall:Zn,lawn:di,trees:fi,rockeries:Vr,lanterns:qe,keypoints:je,exits:i},vn)||(je.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Wh(n,r,{track:ue,edge:Be,gate:ui,hall:Zn,lawn:di,lanterns:qe,keypoints:je},xh))return r;let M=Math.min(c*.57,45),v=Math.min(l*.25,16);if(Zn(n+":main",Kt(o-M/2,r.z0+5,o+M/2,r.z0+5+v),s),c>28&&l>27){let x=Math.min(l*.44,30),A=Math.min(8,c*.17),w=a+1,E=i.includes("w")?4.6:3,C=i.includes("e")?4.6:3;Zn(n+":west",Kt(r.x0+E,w-x/2,r.x0+E+A,w+x/2),s,"s",!1),Zn(n+":east",Kt(r.x1-C-A,w-x/2,r.x1-C,w+x/2),s,"s",!1)}if(c>38&&l>36)for(let x of[-1,1]){let A=o+x*c*.23,w=Kt(A-c*.105,r.z1-l*.32,A+c*.105,r.z1-4);di(w,3)}return qe.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function L_(n,t,e=null){Us.push({id:n,b:t,span:e}),e&&(Ns.push({id:n+":bridge",b:e}),pi.push(e))}function ic(n,t,e,i="sn",s=!1){let r=Wr(n,t,e,i,"garden"),[o,a]=ph(r),c=r.x1-r.x0,l=r.z1-r.z0,h=n==="imperial-garden",d=h?162:o;ue([[d,r.z0],[d,r.z1]],7*.5,"garden");let p=h?o-c*.13:d+(s?-1:1)*c*.22,g=c*.142,_=l*.18,m=Kt(p-g,a-_,p+g,a+_);L_(n+":pond",m,Kt(m.x0-2,a-1.6,m.x1+2,a+1.6)),ue([[d,a],[p+Math.sign(p-d)*(g+4),a]],1.6,"garden");for(let M of[-1,1]){let v=o+M*c*.24;di(Kt(v-c*.16,r.z0+4,v+c*.16,a-_-2),5),di(Kt(v-c*.16,a+_+2,v+c*.16,r.z1-4),5),qe.push([d+M*4.4,a-l*.32],[d+M*4.4,a+l*.32])}let f=h?d+21:d-(s?-1:1)*c*.22;return ue([[d,a],[f,a]],1.5,"garden"),Wi.push({x:f-3,z:a,a:f+3,b:a,w:2.25,pavilion:!0}),r}var Le=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=Hi(Le-i/2,e-s/2,Le+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,h=r?5:9.1,d=Kt(o.x0-c,o.z0-c,o.x1+c,o.z1+c),u=[{face:"s",b:Kt(Le-229-h,d.z1,Le-229+h,d.z1+l)},{face:"n",b:Kt(Le-229-h,d.z0-l,Le-229+h,d.z0)}];ec.push({id:n,top:d,ramps:u,h:a}),Zn(n,o,"royal","s",!1),kr.at(-1).base=a,kr.at(-1).monument=!0;let p=Hi(Le-i/2-14,e-s/2-15,Le+i/2+14,e+s/2+15);Ds.push({id:r?"imperial-family":n,b:p,style:"plaza"}),yn[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,je.push({id:n,x:Le-229,z:e+s/2+4-432})}vn.links=qh(ec,162);vn.paving.push(Hi(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])ue([[n,295],[n,124]],2.15,"ceremony",!0),je.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])vn.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});Wr("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=Gi.length-4;n<Gi.length;n++)n>=0&&(Gi[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=Jn([Le,t]);ui(n,e,i,s,"z",-1,!0),Be(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),Ds.push({id:n,b:Hi(Le-48,t-8,Le+48,t+8),style:"plaza"}),yn[n]=e,je.push({id:n,x:i,z:s+3})}de([[Le,950],[Le,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])qe.push(Jn([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=Jn([n,t]);fi.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])qe.push(Jn([n,t]));de([[Le,44],[Le,9]],5.8,"axis");de([[280,728],[280,793]],2.45,"gallery",!0);de([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])de([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])de([[35,n],[714,n]],2.6,"cross");de([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])de([[n,38],[n,916]],2.25,"cross");var D_=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of D_)Wr(...n);var wf=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of wf)ue(n,1.81,"ceremony");vn.walks=wf;for(let n of vn.ritual)vn.paving.push(n.b);var Ef=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of Ef)ue(n,2.14,"service-lane");for(let n of nc)for(let t of Gr.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;ue([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&Wi.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var U_=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;Wr("west-palaces-"+n,U_[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}de([[259,166],[259,319]],3.25,"ladies",!0);de([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");de([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Hr.filter(t=>t.wing==="west-palaces"))ue([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var N_=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;Wr("east-palaces-"+n,N_[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}de([[521,163],[521,339]],3.4,"east");de([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");de([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Hr.filter(t=>t.wing==="east-palaces"))ue([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");de([[521,338],[521,357],[475,357]],2.1,"cross",!0);var F_=Wi.at(-1);F_.a=Tc.x+Tc.d/2+.065+.78;de([[516,171],[516,265]],1.25,"ladies",!0);de([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])qe.push(Jn([t,n]));ic("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=Jn([n,t]);Vr.push({x:s,z:r,r:e,h:i})}de([[331,61],[331,75],[302,75]],1.5,"garden");ic("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);ic("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");ic("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);de([[391,143],[391,169]],2.75,"garden");de([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);de([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Te=(n,t,e=1.8)=>{let i=Gr.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(Jn)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");ue(s,e,"residential")};Te("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Te("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Te("queen-mother:w",[[39,433],[39,454],[100,454]]);Te("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Te("north-east-princes:e",[[607,124],[607,154]]);Te("qianlong-garden:n",[[665,146],[607,146]]);Te("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Te("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Te("retirement:s",[[664.5,449],[607,449]]);Te("retirement:e",[[716,418],[716,611]]);Te("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Te("princes:e",[[716,554]]);Te("princes:s",[[653,615],[716,615]]);Te("queen-mother:e",[[169,433],[169,522],[152,522]]);Te("cining-garden:e",[[100,522]]);Te("qianlong-garden:w",[[665,234]]);Te("qianlong-garden:e",[[665,234]]);de([[581,417],[607,417],[607,475]],2.25,"cross",!0);var O_=Hi(42,875,711,892);Us.push({id:"bridges",b:O_});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=Hi(n-t,872,n+t,895);Ns.push({id:"golden-water-"+n,b:e,axis:"z"}),pi.push(e)}de([[31,870],[721,870]],2.6,"riverbank");de([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=Jn([t,e]),o=ui(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,_e.fronts[1],{monument:"umen"}),je.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}Be(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Be(-222,521,_e.base.x0,521,[],8.7,4.2);Be(_e.base.x1,521,517,521,[],8.7,4.2);function Tf(...n){let t=Gi.length;Be(...n);for(let e of Gi.slice(t))e.umen=!0}Tf(_e.base.x0,521,_e.base.x1,521,_e.fronts.map(n=>({at:n.x,half:1.43})),8.77,_e.base.d);for(let n of _e.side)Tf(n.x,_e.wing.z0,n.x,_e.wing.z1,[{at:n.z,half:1.43}],8.77,_e.wing.d);for(let n of[..._e.fronts.filter(t=>t.id!=="south-gate"),..._e.side]){let t=ui(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",je.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}pi.push(_e.apron,_e.inner,..._e.bridgeLandings);for(let n of _e.bridgeXs){ue([[n,429],[n,443]],1.35,"ceremonial"),ue([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])qe.push([n+t*3.14,439.3],[n+t*3.14,463.6])}Ds.push({id:"umen-court",b:_e.inner,style:"plaza"},{id:"umen-approach",b:_e.apron,style:"plaza"});yn["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";yn["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Be(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Be(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])Zn("wall-tower",Kt(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])Us.push({id:"moat",b:Kt(n,t,e,i)});var z_=Kt(-305,-508,600,605),Af=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];ue(Af,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Kt(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Kt(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Kt(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Kt(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Ns.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),pi.push(r),ue([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Kt(i-10,s-5,i+10,s+5):Kt(i-5,s-10,i+5,s+10);pi.push(a);for(let c of[-1,1]){let l=c*4.4;qe.push(o==="z"?[i+l,s-2]:[i-2,s+l]),qe.push(o==="z"?[i+l,s+2]:[i+2,s+l])}je.push({id:"embankment-"+n,x:i,z:s})}var Cf=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of Cf){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let h=n===e?n<0?-5:5:0,d=t===i?t<0?-5:5:0;fi.push({x:c+h,z:l+d,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])di(Kt(n,t,e,i),5);for(let n of mh){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;ue(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}yn.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";yn["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of wc.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);je.push({id:s,x:o,z:a}),ue([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),qe.push(r(-3.52,26.5),r(3.52,26.5))}yn.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";yn["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var Rf=Gi.filter(n=>!n.remove),yf=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,B_=mh.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Kt(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Kt(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),k_=kr.flatMap(n=>n.id!==Ve.pavilion?[n.b]:[{...n.b,x1:n.x-Ve.exit.half},{...n.b,x0:n.x+Ve.exit.half}]),V_=Rf.map(n=>n.area).concat(k_,Gh.map(({x:n,z:t,r:e})=>Kt(n-e,t-e,n+e,t+e)),vn.ritualObjects.map(({x:n,z:t,r:e})=>Kt(n-e,t-e,n+e,t+e)),vh.map(n=>n.b),_h.benches.map(({x:n,z:t,w:e,d:i})=>Kt(n-e/2,t-i/2,n+e/2,t+i/2)),Vr.map(({x:n,z:t,r:e})=>Kt(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function sc(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var G_=sc(V_),H_=sc(pi),W_=sc(Ds.map(n=>({...n.b,zone:n}))),X_=sc(fi.map(n=>({...Kt(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),If=z_,vS=Ns.filter(n=>n.id.startsWith("golden-water-"));function yh(n,t,e=!1,i){let s=i!==!1&&cu(n,t);if(s)return e?!0:s;if(!_n(If,n,t)||G_(n,t).some(g=>_n(g,n,t,.14)))return null;for(let g of ec){let _=g.top;if(!_n(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...g.ramps,...g.joins||[]].some(f=>_n(f.b,n,t,.51)))return null}let r=Yh(vn.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=B_.some(g=>_n(g,n,t));if(!o&&Mf.some(g=>_n(g,n,t))||X_(n,t).some(({t:g})=>Math.hypot(g.x-n,g.z-t)<.38))return null;let a=Ns.find(g=>_n(g.b,n,t));if(!a&&Us.some(g=>_n(g.b,n,t,.22)))return null;if(e)return!0;let c=W_(n,t).find(g=>_n(g,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":yf(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Xh(xh,n,t)||ru(Hr,n,t)||Qh(nc,n,t)||Jh(vn.ritual,n,t);if(l)return{...l,surface:gh.some(g=>_n(g,n,t))?"grass":"stone"};let h=Gr.find(g=>Math.hypot(g.x-n,g.z-t)<8),d=Math.min(n+222,517-n,t+425,521-t)<16,u=n<-222||n>517||t<-425||t>521,p=c?.id??(u?"embankment":h?.id.includes("-gate")?h.id:t>467&&Math.abs(n-162)<58?"south-gate":d?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":yf(p==="east-avenue"?"east-palaces":p),label:yn[p]??h?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:H_(n,t).some(g=>_n(g,n,t))||c?.style==="plaza"?"stone":"grass"}}var Fs={umen:_e,patrol:wc,formal:vn,residential:xh,ladies:Hr,ladiesDecor:_h,service:nc,serviceProps:vh,serviceLanes:Ef,terraces:ec,rockeries:Vr,reserves:Mf,thresholds:mh,playable:If,borderWater:Cf,outerWalk:Af,paths:pi,courts:Ds,lawns:gh,water:Us,bridges:Ns,walls:Rf,gates:Gr,halls:kr,doors:Sf,trees:fi,lanterns:qe,galleries:Wi,branches:bf,keypoints:je,labels:yn};var Mh=Math.PI*2,Xr=22,In=48,bh=n=>Math.max(0,Math.min(1,n)),Pf=(n,t)=>(Math.sin(n*13.7+t*24.71)*43758.5453%1+1)%1,q_=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),Sh=[.58,.81,.945,.98,.96,.93,.87,.79,.72,.63,.53,.26],wh=.19;function Lf(n,t){let[e,i,s,r,o]=n,a=r*.82,c=Pf(t,4)*Mh,l=Pf(t,5)*Mh,h=.18*Math.cos(l),d=.18*Math.sin(l),u=[[c,.55,.31,.14,.245],[c+2.17,.71,.39,.11,.235],[c+4.05,.385,.24,.135,.17]],p=[],g=[],_=[],m=[],f=[],M=Math.cos(o),v=Math.sin(o);function x(E,C,b,y,P,U){g.push(E,C,b),m.push(.51+(E-e)*.39/Math.max(1,s)+(b-i)*.15/Math.max(1,s),.13+(C+.08)*.71/a+(b-i)*.11/Math.max(1,s));let R=.95+.043*U-.23*y-.17*(1-bh(P*5)),D=(1-bh(P*3.1))*(.36+.22*U);_.push(R*(1-.105*D),R*(.99+.025*D),R*(.94-.116*D))}for(let E=0;E<Xr;E++){let C=E/Xr,b=C*(Sh.length-1),y=Math.floor(b),P=b-y,U=Sh[y]*(1-P)+Sh[y+1]*P;for(let R=0;R<In;R++){let D=R/In*Mh,O=Math.cos(D*3-.6+l),N=Math.sin(D*5+C*2.9+c),G=Math.sin(D*11+C*19.72+c)*Math.sin(C*24.1+D*7),B=0;for(let[Mt,ft,St,Nt,Ct]of u)B+=Ct*Math.exp(-((q_(D,Mt)/St)**2+((C-ft)/Nt)**2));let Y=Math.sin(C*Math.PI)**.62,Z=1+.088*O+.046*N+.021*G,K=Math.min(1.055,U*Z-B),rt=s*(K*Math.cos(D)+h*Y*.7*C),et=s*(K*Math.sin(D)*.77+d*Y*.64*C),W=a*((.039*O+.022*N+.009*G)*Y+.082*Math.cos(D-l)*C**1.8),Q=-.077+(a+.077)*(C+.078*Math.sin(C*Math.PI))+W;x(e+rt*M-et*v,Q,i+rt*v+et*M,B*2.9,C,O*.61+N*.39),Q>=.09&&Q<=1.72&&p.push([e+rt*M-et*v,i+rt*v+et*M])}}let A=g.length/3,w=A+1;x(e,-.084,i,0,0,0),x(e+s*.075*Math.cos(l),a*.988,i+s*.075*Math.sin(l),0,1,.1);for(let E=0;E<In;E++){let C=(E+1)%In;f.push(A,E,C);for(let b=0;b<Xr-1;b++){let y=b*In+E,P=b*In+C,U=(b+1)*In+E,R=(b+1)*In+C;f.push(y,U,P,P,U,R)}f.push(w,(Xr-1)*In+C,(Xr-1)*In+E)}return{positions:g,colors:_,uv:m,indices:f,h:a,foot:Y_(p)}}function Y_(n){let t=[...n].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),i=[];for(let r of t){for(;i.length>=2&&e(i.at(-2),i.at(-1),r)<=1e-8;)i.pop();i.push(r)}i.pop();let s=[];for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s.at(-2),s.at(-1),o)<=1e-8;)s.pop();s.push(o)}return s.pop(),i.concat(s)}function Df(n,t,e){let i=!0,s=1/0;for(let r=0;r<e.length;r++){let[o,a]=e[r],[c,l]=e[(r+1)%e.length],h=c-o,d=l-a;i&&=h*(t-a)-d*(n-o)>=0;let u=bh(((n-o)*h+(t-a)*d)/(h*h+d*d||1));s=Math.min(s,Math.hypot(n-o-h*u,t-a-d*u))}return i?-s:s}var Z_=Fs.courts.find(n=>n.id==="imperial-garden"),mi=Z_.b,rn=(n,t,e,i)=>Math.hypot(e-n,i-t),Qt=n=>{let t=Math.sin(n*17.163+.82)*43758.5453;return t-Math.floor(t)},Ff=(n,t,e,i=0)=>n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i,Zi=(n,t)=>Ff(n,t,mi),J_=Fs.trees.filter(n=>Zi(n.x,n.z)),$_=Fs.rockeries.filter(n=>Zi(n.x,n.z)),Th=Fs.water.find(n=>n.id==="imperial-garden:pond"),ac={x:183,z:-338.5,r:4.15,n:4,yaw:Math.PI/4,big:!0},cc={x:56.2,z:-348.85,r:2.99,n:8,yaw:Math.PI/8,big:!1},lc={x:37.5,z:-294.95,r:3.26,n:6,yaw:Math.PI/6,big:!1,summer:!0},Uf={x:111,z:-374},Ah=[[87.4,-359.7,.1],[104.1,-317.4,Math.PI],[178.7,-333,Math.PI/2],[202.25,-322.5,Math.PI*.2]],Ch=[[88.7,-366.9,1.52,3.8,.56],[78,-367.7,1.24,2.5,-.22],[72,-365,1.56,2.96,1.7],[155,-347,1.4,2.15,1.14],[186.8,-357.1,1.13,2.42,.14],[184.8,-357.63,.93,1.87,.52],[43.5,-347.6,1.36,2.7,-.34],[123.9,-315.1,.95,1.5,.22]],Of=(n,t)=>[ac,cc,lc].some(e=>rn(n,t,e.x,e.z)<e.r+1.15)||rn(n,t,Uf.x,Uf.z)<3.6||Ah.some(([e,i])=>rn(n,t,e,i)<2.1)||Ch.some(([e,i,s])=>rn(n,t,e,i)<s+.85),oc=(n,t,e=0)=>Ff(n,t,Th.b,e),K_=[{id:"south-entry",w:1.55,points:[[162,-291.1],[162,-301.8],[160.3,-312],[162,-325],[162,-338.5]]},{id:"north-entry",w:1.57,points:[[162,-386],[162,-375.5],[162,-360],[162,-348],[162,-338.5]]},{id:"west-entry",w:1.24,points:[[18.6,-300],[31,-300.7],[44,-301],[55.2,-301],[65,-304.1],[73,-307],[90,-308.2],[97.4,-308.8]]},{id:"south-shore",w:1.15,points:[[55.2,-301],[59.8,-314.3],[70.7,-319.1],[84.3,-318.6],[97.4,-318.65],[108.4,-319.25],[115.7,-319.54],[118,-318.9],[121.5,-317.8],[128,-317.9],[141,-320],[150,-315.7],[160.3,-312]]},{id:"flower-path",w:1.03,points:[[97.4,-308.8],[98,-314.2],[97.4,-318.65]]},{id:"west-bank",w:1.05,points:[[59.8,-314.3],[57.4,-328.1],[60.4,-338.5],[61.5,-345.5],[61.5,-356.8],[57.4,-362.3],[50.3,-365.5],[43.5,-374.5],[51,-382],[60,-382.5],[78,-381.7],[94.3,-377.9]]},{id:"west-bridge",w:1.16,points:[[60.4,-338.5],[62.9,-338.5],[64.89,-338.5]]},{id:"gazebo",w:1,points:[[61.5,-345.5],[60.3,-348.3],[56.2,-348.85],[51.8,-350.4],[50.8,-357],[50.3,-365.5]]},{id:"east-bridge",w:1.18,points:[[124.5,-338.5],[130.9,-338.5],[149.5,-339],[162,-338.5]]},{id:"east-bank",w:1.09,points:[[128,-317.9],[130.9,-328.2],[130.9,-338.5],[131.1,-350.9],[128.3,-359.6],[119,-365.1],[111.4,-367.9],[102,-362.4],[87,-360.9]]},{id:"north-shore",w:1.04,points:[[61.5,-356.8],[69,-359.6],[79,-360.1],[87,-360.9],[102,-362.4],[111.4,-367.9]]},{id:"moon-grove",w:1.12,points:[[94.3,-377.9],[101.7,-374],[111,-374],[125.1,-374],[143.4,-377],[151,-380],[162,-382]]},{id:"pavilion",w:1.32,points:[[162,-338.5],[174,-338.5],[183,-338.5],[189.3,-338.2],[192.7,-341.4],[197,-340.8],[207.9,-337]]},{id:"east-long",w:1.18,points:[[183,-338.5],[181,-328],[184,-318.4],[191,-311.1],[208,-314.8],[219,-313],[219,-305],[225,-300],[226,-300]]},{id:"north-east",w:1.1,points:[[183,-338.5],[180.1,-345.1],[176,-357.2],[172.9,-368.4],[175.4,-376.2],[172,-382],[162,-382]]},{id:"east-grove",w:1.05,points:[[207.9,-337],[207,-346.1],[203.6,-356.9],[199,-369.4],[197,-380.3],[189.1,-382],[172,-382]]},{id:"meadow-cross",w:1.12,points:[[160.3,-312],[170.8,-307],[182.3,-311.1],[191,-311.1]]},{id:"summer-gazebo",w:1.02,points:[[29,-300.64],[31.8,-297.45],[35,-295.33],[37.5,-294.95],[40.6,-295.5],[43,-297.62],[44,-301]]}];function zf(n,t,e,i){let s=i[0]-e[0],r=i[1]-e[1],o=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*r)/(s*s+r*r||1)));return rn(n,t,e[0]+o*s,e[1]+o*r)}var j_=n=>new Ms(n.map(([t,e])=>new F(t,0,e)),!1,"centripetal"),Q_=n=>n.x1>17&&n.x0<227&&n.z1>-388&&n.z0<-289,hc=Fs.paths.filter(Q_).map(n=>({x0:Math.max(mi.x0,n.x0),x1:Math.min(mi.x1,n.x1),z0:Math.max(mi.z0,n.z0),z1:Math.min(mi.z1,n.z1)})),tv=(n,t,e)=>Math.hypot(Math.max(e.x0-n,0,n-e.x1),Math.max(e.z0-t,0,t-e.z1)),Zr=new Map,Os=8,ev=[...hc],Bf=(n,t)=>Math.floor(n/Os)+":"+Math.floor(t/Os);for(let[n,{w:t,points:e}]of K_.entries()){let i=j_(e),s=i.getSpacedPoints(Math.ceil(i.getLength()/.4)).map(r=>[r.x,r.z]);for(let r=1;r<s.length;r++){let o=s[r-1],a=s[r],c=[o,a,t,n],l=8+t;ev.push({x0:Math.min(o[0],a[0])-t-.58,x1:Math.max(o[0],a[0])+t+.58,z0:Math.min(o[1],a[1])-t-.58,z1:Math.max(o[1],a[1])+t+.58});for(let h=Math.floor((Math.min(o[0],a[0])-l)/Os);h<=Math.floor((Math.max(o[0],a[0])+l)/Os);h++)for(let d=Math.floor((Math.min(o[1],a[1])-l)/Os);d<=Math.floor((Math.max(o[1],a[1])+l)/Os);d++){let u=h+":"+d;Zr.has(u)||Zr.set(u,[]),Zr.get(u).push(c)}}}function qr(n,t,e,i=0){let s=(e.x1-e.x0)*.5,r=(e.z1-e.z0)*.5,o=Math.abs(n-(e.x0+s))-s+i,a=Math.abs(t-(e.z0+r))-r+i;return Math.hypot(Math.max(o,0),Math.max(a,0))+Math.min(Math.max(o,a),0)-i}var kf=(n,t,e)=>Math.min(n,t)-Math.max(0,e-Math.abs(n-t))**2/(4*e);function nv(n,t){let e=99,i=99,s=-1,r=-1;for(let[o,a,c,l]of Zr.get(Bf(n,t))||[]){let h=zf(n,t,o,a)-c;l===s?e=Math.min(h,e):l===r?(i=Math.min(h,i),i<e&&([e,i]=[i,e],[s,r]=[r,s])):h<e?(i=e,r=s,e=h,s=l):h<i&&(i=h,r=l)}return kf(e,i,.95)}function iv(n,t){let e=99;for(let r of hc)e=Math.min(e,qr(n,t,r,.23));let i=Math.max(qr(n,t,mi),-qr(n,t,Th.b)),s=qr(n,t,Th.span);return Math.max(kf(nv(n,t),e,.78),Math.min(i,s))}function uc(n,t){let e=iv(n,t);for(let i of hc)e=Math.min(e,tv(n,t,i));return e}var Xi=(n,t,e)=>uc(n,t)>e,sv=[0,0,2,1,1,2,0,1,0,1,1,2,0,2,2,2,2,2];function ES(n,t){let e=[60,60,60];for(let[o,a,c,l]of Zr.get(Bf(n,t))||[]){let h=sv[l]??2;e[h]=Math.min(e[h],zf(n,t,o,a)-c)}for(let o of hc)e[0]=Math.min(e[0],qr(n,t,o,.23)-.035);let i=Math.min(...e),s=e.map(o=>Math.max(0,1-(o-i)/1.24)**2),r=s[0]+s[1]+s[2];return s.map(o=>o/r)}var Rh=[{id:"west-rill",x:27.3,z:-342.4,rx:5.4,rz:8.2,theme:0},{id:"west-gate",x:29,z:-311.4,rx:5.7,rz:4.55,theme:1},{id:"north-moon",x:122.3,z:-382.1,rx:8.3,rz:3.26,theme:0},{id:"north-bamboo",x:200.1,z:-382.45,rx:8.2,rz:2.86,theme:0},{id:"east-maple",x:219.5,z:-358.7,rx:3.99,rz:7.7,theme:2},{id:"east-pond",x:220.3,z:-325.3,rx:3.23,rz:5.22,theme:0},{id:"south-plum",x:79.4,z:-295.91,rx:10.4,rz:3.33,theme:1},{id:"south-peony",x:124.4,z:-296.1,rx:9.55,rz:3.7,theme:1},{id:"south-east",x:199.5,z:-294.1,rx:7.8,rz:2.77,theme:2}],rv=(n,t,e)=>Math.hypot((t-n.x)/n.rx,(e-n.z)/n.rz),Eh=(n,t)=>Rh.some(e=>rv(e,n,t)<.69),rc=(n,t,e,i,s,r,o)=>({x:n,z:t,a:e,b:i,h:s,yaw:r,kind:o});function ov(){let n=[];for(let[t,[e,i,s,r,o]]of Ch.entries()){n.push(rc(e,i,s*.975,s*.72,Math.max(.38,s*.36),o,"monolith-plan"));for(let a=0;a<4;a++){let c=t*.61+a*2.39,l=s*(1.12+.2*Qt(t*63+a)),h=e+Math.cos(c)*l,d=i+Math.sin(c)*l,u=s*(.19+.13*Qt(t*31+a+13));Xi(h,d,u+.32)&&!oc(h,d,u+.18)&&n.push(rc(h,d,u,u*.8,.39+u*.34,c,"scree"))}}for(let[t,{x:e,z:i,r:s,h:r}]of $_.entries()){let o=Math.min(s*.85,Math.max(.5,uc(e,i)-.35)),a=o*(.7+.14*Qt(t+83)),c=Qt(t+86)*Math.PI*2;n.push(rc(e,i,o,a,r*.95,c,"bedrock"));for(let l=0;l<3;l++){let h=t*1.62+l*2.39,d=s*(.67+l*.2),u=e+Math.cos(h)*d,p=i+Math.sin(h)*d,g=s*(.22+.12*Qt(t*61+l));Xi(u,p,g+.38)&&!oc(u,p,g+.18)&&n.push(rc(u,p,g,g*.82,r*(.24+l*.05),h,"scree"))}}return n}var Vf=ov(),av=Ch.map((n,t)=>{let[e,i,s]=n;return{x:e,z:i,r:s,...Lf(n,t)}});function Gf(n,t){for(let e of av)if(rn(n,t,e.x,e.z)<e.r*1.17+wh&&Df(n,t,e.foot)<wh)return!0;for(let e of Vf){if(e.kind==="monolith-plan"||e.h<.27||Math.hypot(n-e.x,t-e.z)>Math.max(e.a,e.b)+.26)continue;let i=Math.cos(e.yaw),s=Math.sin(e.yaw),r=n-e.x,o=t-e.z;if(((r*i+o*s)/(e.a*1.03+.2))**2+((-r*s+o*i)/(e.b*1.03+.2))**2<1)return!0}return!1}var cv=([n,t,e,i,s,r=1])=>({pine:.73,cypress:1.75,ginkgo:.77,sophora:3.72,crabapple:.86,magnolia:.86,bamboo:2.05,peony:.66,maple:1.27,plum:.86}[n]??.9)*r,qi=(n,t,e,i)=>e.every(s=>rn(n,t,s[1],s[2])>i);function Yi(n,t,e=0){return Zi(n,t)&&yh(n,t,!0,!1)&&!oc(n,t,e)&&!Of(n,t)&&[ac,cc,lc].every(i=>rn(n,t,i.x,i.z)>i.r+.8+e)}var Yr=(n,t,e)=>Vf.some(({x:i,z:s,a:r,b:o})=>rn(n,t,i,s)<Math.max(o,r)+e);function zs(n,t,e=.15){let[i,s,r]=n,o=cv(n);return s>19.65&&s<224.1&&r>-385.35&&r<-291.7&&yh(s,r,!0,!1)&&!oc(s,r,o*.62+.32)&&Xi(s,r,o+e)&&!Yr(s,r,o*.47+.4)&&!Of(s,r)&&qi(s,r,t,i==="peony"?.72:i==="bamboo"?1.5:2.3)}function Nf(n,t=[]){let e=[...t],i=[],s=[];for(let o of n)zs(o,e)?(e.push(o),i.push(o)):s.push(o);for(let o of s){let[a,c,l,h,d]=o,u=null;for(let p=1;p<=31&&!u;p++)for(let g=0;g<20&&!u;g++){let _=(g/20+Qt(d+p*.737)*.15)*Math.PI*2,m=[a,c+Math.cos(_)*p*.41,l+Math.sin(_)*p*.41,...o.slice(3)];zs(m,e)&&(u=m)}u&&(e.push(u),i.push(u))}let r=new Map(i.map(o=>[o[4],o]));return n.map(o=>r.get(o[4])).filter(Boolean)}var lv=[[29,99,-385,-357,["pine","cypress","ginkgo","maple","pine","cypress"],14],[28,149,-357,-296,["sophora","magnolia","pine","plum","crabapple","maple","cypress"],12],[96,156,-384,-344,["ginkgo","magnolia","cypress","maple","pine","ginkgo","plum"],13],[169,219,-384,-342,["pine","ginkgo","maple","cypress","plum","crabapple","pine"],14],[169,221,-336,-295,["magnolia","crabapple","sophora","plum","pine","maple","magnolia"],13],[20,48,-332,-296,["maple","pine","magnolia","ginkgo","plum"],10],[49,88,-303,-292,["crabapple","plum","maple","pine","cypress"],9],[208,224,-372,-328,["pine","maple","magnolia","plum"],7]];function Hf(n){let t=Nf(n),e=t.filter(([a])=>a!=="peony"&&a!=="bamboo"),i=["pine","cypress","magnolia","crabapple","pine","ginkgo","cypress","sophora","pine","ginkgo"],s=[];for(let[a,c]of J_.entries()){let l=i[a%i.length],h=(l==="sophora"?4.8:l==="crabapple"?4.35:l==="magnolia"?4.65:5.21)*c.s;s.push([l,c.x,c.z,h,159+a,1,!0])}for(let a of Nf(s,t))t.push(a),e.push(a);for(let[a,[c,l,h,d,u,p]]of lv.entries()){let g=0;for(let _=0;_<550&&g<p;_++){let m=a*919+_*3+860,f=c+(l-c)*Qt(m),M=h+(d-h)*Qt(m+1),v=u[g%u.length],x=(v==="pine"?4.6:v==="crabapple"?3.74:v==="sophora"?4.55:v==="plum"?3.6:v==="maple"?3.9:4.7)+.82*Qt(m+2),A=[v,f,M,x,3e3+a*743+_,1,!0];!Yi(f,M,2.1)||!zs(A,t,.25)||!qi(f,M,e,5.15)||(t.push(A),e.push(A),g++)}}let r=[[52,-311,4,6],[76,-315,3.1,6],[81,-363.9,3.8,6],[100.8,-376.9,3.5,6],[119.5,-360,3,6],[134.5,-344.3,4,6],[174.1,-330.7,3.3,6],[183.8,-321.4,4.5,6],[202,-313.6,4.7,7],[205,-363,4.5,6]],o=[[44,-337],[61,-365],[79,-378],[102,-358.2],[116,-315.7],[137,-356],[173,-365],[192,-349],[208,-332],[212,-302]];for(let[a,[c,l]]of o.entries())Yi(c,l,.8)&&zs(["bamboo",c,l,3.22+Qt(a+448)*1.12,701+a,1,!0],t,.23)&&t.push(["bamboo",c,l,3.22+Qt(a+448)*1.12,701+a,1,!0]);for(let[a,[c,l,h,d]]of r.entries())for(let u=0;u<d*3;u++){let p=a*149+u*3+971,g=Qt(p)*Math.PI*2,_=(.25+.75*Qt(p+1))*h,m=c+Math.cos(g)*_,f=l+Math.sin(g)*_*.67,M=["peony",m,f,.56+Qt(p+2)*.49,971+a*24+u,1,!0];!Yi(m,f,.3)||!zs(M,t,.17)||t.push(M)}for(let[a,c]of Rh.entries()){let l=c.theme===1?["plum","crabapple","magnolia","pine"]:c.theme===2?["maple","maple","cypress","ginkgo"]:["pine","cypress","ginkgo","magnolia"],h=0;for(let d=0;d<42&&h<3;d++){let u=8121+a*129+d*5,p=Qt(u)*Math.PI*2,g=1.04+.48*Qt(u+1),_=c.x+Math.cos(p)*c.rx*g,m=c.z+Math.sin(p)*c.rz*g,f=l[h%l.length],M=[f,_,m,(f==="plum"?3.57:f==="maple"?3.76:4.46)+.45*Qt(u+2),u,1,!0];!zs(M,t,.41)||!qi(_,m,e,4.35)||(t.push(M),e.push(M),h++)}}return t}function TS(n){let t=[[42,-311,9,5,21],[70,-311,6,6,20],[86,-320,14,2,16],[114,-316,15,4,28],[57,-359,6,8,22],[73,-367,14,8,46],[91,-374,13,9,32],[114,-379,14,7,30],[133,-362,11,8,28],[145,-350,11,9,25],[172,-349,10,9,28],[185,-325,12,8,32],[193,-376,21,8,40],[211,-312,11,9,31],[184,-304,12,6,30],[140,-310,13,8,24],[49,-345,6,11,28],[208,-341,9,13,25],[142,-379,13,9,24],[91,-312.5,5.3,4.2,22],[102.8,-313.6,4.8,4,23],[111.7,-313,4.6,3.8,15],[84,-358,9,3,18],[125.6,-355.6,4.5,5.3,24],[199,-331,8.5,4.5,33],[49,-373,9,10,37],[98,-351,6,3,14],[136,-323.6,10,8,33],[143,-361,13,9,35],[158,-332,9,9,34],[181,-351,10,7,33],[172,-376,9,7,34],[209,-376,11,8,36],[214,-344,7,12,35],[201,-308,10,7,33],[190,-317,9,8,27],[218,-303,6,7,26],[77,-294.4,11,4,27],[106,-301,10,7,32],[56,-319,11,8,28],[48,-331,7,8,27],[25,-304.1,5.4,3.8,24],[27.5,-294.5,6.6,2.1,25],[46.9,-295,6.1,2.5,34],[41,-309.4,8.5,4.7,30],[54,-304,12,4,29],[69.8,-296.1,12,3,33],[214,-364,9.3,7.3,36],[218,-353,6.2,6.1,26],[28.5,-321,9.3,7,37]],e=[];for(let[h,[d,u,p,g,_]]of t.entries())for(let m=0;m<_*3;m++){let f=h*327+m*5+33857,M=Qt(f)*Math.PI*2,v=Math.sqrt(Qt(f+1)),x=d+p*v*Math.cos(M),A=u+g*v*Math.sin(M),w=m%3===0||m%8===1,E=w?.62+Qt(f+2)*.74:.23+Qt(f+2)*.4;if(!(Eh(x,A)||!Yi(x,A,.33+E*.22)||!Xi(x,A,E*1.14+.24)||Yr(x,A,E*.4)||!qi(x,A,n,w?.75:.27))&&(e.push([x,A,E,M,w?["shrub","heath","spire"][Math.floor(Qt(f+4)*3)]:m%6===2?"fern":m%5===3?"flower":"grass",f]),e.filter(C=>Math.floor((C[5]-33857)/327)===h).length>=_))break}for(let[h,d]of Rh.entries()){let u=d.theme===0?["shrub","fern","spire","fern","shrub","grass"]:d.theme===1?["heath","heath","shrub","fern","flower","heath"]:["spire","heath","shrub","fern","heath","shrub"],p=Qt(h+57)*Math.PI*2;for(let g=0;g<68;g++){let _=h*500+g*5+15101,m=g/68*Math.PI*2+p,f=.88+Qt(_+2)*.35,M=d.x+Math.cos(m)*d.rx*f,v=d.z+Math.sin(m)*d.rz*f,x=u[g%u.length],A=.39+Qt(_+1)*(x==="spire"||x==="shrub"?1:.54);!Yi(M,v,.35+A*.2)||!Xi(M,v,A*1.14+.24)||Yr(M,v,A*.49)||!qi(M,v,n,.66+A*.29)||e.slice(-225).some(([w,E,C])=>rn(M,v,w,E)<.31+(C+A)*.185)||e.push([M,v,A,m,x,_])}}let i=[["hosta",30.5,-338.8,4,4,13],["hosta",47.1,-347.6,4.3,4.8,13],["hosta",87.5,-371.8,5.4,3.3,13],["hosta",114,-377,5.9,3.9,14],["hosta",181.5,-352.1,4.1,5.2,12],["hosta",218.7,-348,4,6.1,12],["iris",60.6,-355.9,3.8,4.1,13],["iris",69.5,-362.2,4,2.2,14],["iris",104.2,-357.6,5.7,2.4,15],["iris",128,-343.9,4.2,5.9,15],["iris",109.9,-315.6,5.7,2.5,15],["iris",194.8,-345,4.8,4.3,13],["redleaf",74.1,-298.6,9,3.8,8],["redleaf",213.2,-353,4.9,5.5,10],["redleaf",49,-307.2,8,3.8,9],["redleaf",135,-373.6,7.2,4.4,9]];for(let[h,[d,u,p,g,_,m]]of i.entries()){let f=0;for(let M=0;M<m*7&&f<m;M++){let v=M*5+h*779+31025,x=Qt(v)*Math.PI*2,A=Math.sqrt(Qt(v+1)),w=u+Math.cos(x)*g*A,E=p+Math.sin(x)*_*A,C=d==="redleaf"?.64+Qt(v+2)*.49:.43+Qt(v+2)*.42;Eh(w,E)||!Yi(w,E,.35+C*.23)||!Xi(w,E,C*1.14+.24)||Yr(w,E,C*.45)||!qi(w,E,n,.61+C*.26)||e.slice(-225).some(([b,y,P])=>rn(w,E,b,y)<.39+(P+C)*.24)||(e.push([w,E,C,x,d,v]),f++)}}let s=[[29,-359,8.7,9.3,63,0],[34,-324,10.6,8.7,59,1],[26,-315,5.4,6.7,42,1],[52,-304,9.4,5.8,56,1],[67,-295,8.9,3.8,45,2],[97,-296,8.1,3.4,47,1],[101,-308,14,5.6,75,1],[135,-304,10.4,6.8,65,2],[153,-297,6,4,27,0],[182,-296,11.3,4.3,62,1],[209,-296,9.1,4,59,2],[218,-317,6.5,6,43,1],[214,-341,7,7.4,50,0],[217,-361,8,9,62,2],[217,-375,7.6,7.8,59,0],[188,-383,9.8,4,31,0],[164,-382,11.4,4.1,39,0],[141,-378,13.3,7.6,70,2],[108,-382,11,4.8,62,0],[83,-383,12,3.7,58,0],[55,-382,11.3,4.6,58,1],[39,-375,7.9,6.3,45,0],[53,-361,10.2,5.6,49,0],[98,-364,6.2,4.5,44,1],[140,-350,9.8,9.3,56,0],[177,-355,10.4,9.1,65,2],[194,-325,10.2,7.8,65,1],[191.8,-357.6,6.5,4,41,0],[178.9,-361,6.6,4,37,2],[216,-343.1,4.5,4.8,36,1]],r=new Map,o=2.1,a=(h,d)=>Math.floor(h/o)+":"+Math.floor(d/o),c=h=>{let d=a(h[0],h[1]);r.has(d)||r.set(d,[]),r.get(d).push(h)};for(let h of e)c(h);let l=[["fern","hosta","shrub","spire","grass","shrub","hosta","shrub","fern","shrub"],["heath","flower","shrub","heath","redleaf","iris","flower","heath","shrub","flower"],["redleaf","heath","spire","flower","shrub","heath","redleaf","shrub","hosta","fern"]];for(let[h,[d,u,p,g,_,m]]of s.entries()){let f=0;for(let M=0;M<_*11&&f<_;M++){let v=M*8+h*1931+981007,x=Qt(v)*Math.PI*2,A=Math.sqrt(Qt(v+1)),w=d+Math.cos(x)*p*A,E=u+Math.sin(x)*g*A,C=l[m][(M+h)%l[m].length],b=["shrub","heath","spire","redleaf"].includes(C),y=b?.49+Qt(v+2)*.75:.34+Qt(v+2)*.52;if(Eh(w,E)||!Yi(w,E,.31+y*.22)||!Xi(w,E,y*1.14+.24)||Yr(w,E,y*.42)||!qi(w,E,n,.37+y*.31))continue;let P=Math.floor(w/o),U=Math.floor(E/o),R=!1;for(let O=-1;O<=1&&!R;O++)for(let N=-1;N<=1&&!R;N++)(r.get(P+O+":"+(U+N))??[]).some(([B,Y,Z])=>rn(B,Y,w,E)<.35+(Z+y)*(b?.38:.23))&&(R=!0);if(R)continue;let D=[w,E,y,x,C,v];e.push(D),c(D),f++}}return e}var Wf={pine:[10.8,14.4,1.3,1.57,.82],cypress:[10.4,13.7,1.49,1.91,.73],ginkgo:[10.5,14.8,1.5,1.82,.81],magnolia:[8.7,11.1,1.45,1.7,.96],sophora:[8.5,11.25,1.23,1.47,.9],crabapple:[7.6,9.25,1.34,1.62,.9],maple:[7.6,9.65,1.27,1.5,.9]},Xf=(n,t,e)=>n+(t-n)*e,Ih=n=>{let t=Math.sin(24.17+n*17.705)*45758.5453;return t-Math.floor(t)},hv=(n,t,e)=>Math.hypot(n[1]-t,n[2]-e),uv=[{zone:"west",n:10,x:42,z:-345,rx:23,rz:42},{zone:"north",n:14,x:134,z:-374,rx:78,rz:14},{zone:"east",n:10,x:202,z:-340,rx:21,rz:38},{zone:"south",n:9,x:125,z:-306,rx:60,rz:11},{zone:"water",n:12,x:109,z:-337.5,rx:54,rz:25}];function qf(n,t,e){let i=new Map,s=[],r=a=>Math.min(a[1]-t.x0,t.x1-a[1],a[2]-t.z0,t.z1-a[2]),o=n.filter(a=>Wf[a[0]]&&a[6]&&r(a)>4.4&&e(a[1],a[2])>1.45);for(let a of uv){let c=o.filter(l=>Math.hypot((l[1]-a.x)/a.rx,(l[2]-a.z)/a.rz)<1.07);for(let l=0;l<a.n;l++){let h=-1/0,d=null;for(let y of c){let[P,U,R,D,O]=y;if(i.has(y))continue;let N=["crabapple","maple"].includes(P),G=Math.min(23,...s.map(Z=>hv(Z,U,R)));if(G<(P==="sophora"?8.1:6.5))continue;let B=Math.hypot((U-a.x)/a.rx,(R-a.z)/a.rz),Y=G*.53+(N?-1.55:0)+Ih(O+l*1.71)*2.4-B*.74;Y>h&&(h=Y,d=y)}if(!d)break;let[u,p,g,_,m]=d,[f,M,v,x,A]=Wf[u],w=Xf(f,M,Ih(m+31)),E=Xf(v,x,Ih(m+111)),C=(u==="sophora"?.55:.37)*E*(d[5]??1),b={band:a.zone,x:p,z:g,kind:u,seed:m,height:w,stretch:w/_,width:E,crownLift:1+(w/_-1)*A,stemRadius:C,range:119};i.set(d,b),s.push(d)}}return i}var dv=[["pine",87.5,-316.3,4.35,2],["pine",69.7,-317.8,4.05,3],["cypress",83.9,-319.1,5.43,8],["cypress",91,-358,5.62,21],["cypress",130.55,-334,5.63,23],["magnolia",91.55,-316.85,4.33,9],["magnolia",118.3,-316.8,4.4,21],["crabapple",101.85,-317,4.62,14],["crabapple",105.79,-318.2,3.83,33],["sophora",110.9,-314.93,5.06,22],["sophora",126.2,-322.72,5.1,31],["ginkgo",106.03,-313,5.28,23],["ginkgo",121.91,-320,5.6,25],["bamboo",115.7,-318.9,3.55,27],["bamboo",120.3,-319,3.45,22],["bamboo",90.4,-319.9,3.39,29],["peony",95.38,-315.42,.96,31],["peony",96.27,-315.73,.8,34],["peony",99.63,-315.93,.85,37],["peony",98.91,-315.77,.82,43],["peony",90.15,-315.85,.88,46],["peony",101.45,-315.87,.88,49],["peony",112.24,-317.08,.9,51],["peony",113.1,-317.19,.88,54],["peony",89.65,-319.37,.79,61],["peony",97.05,-318.77,.89,65],["pine",145.3,-314,4.78,36,1.31],["cypress",146.1,-298.15,5.67,82,1.29],["sophora",176.8,-314.4,5.37,44,1.3],["magnolia",198,-315.55,4.65,79,1.28],["crabapple",193.45,-298.8,4.88,51,1.26],["ginkgo",204,-303.9,5.8,62,1.27]],Yf=Hf(dv),Ph=qf(Yf,mi,uc),PS=()=>{let n={},t={},e=1/0,i=0;for(let{band:s,kind:r,height:o}of Ph.values())n[s]=(n[s]??0)+1,t[r]=(t[r]??0)+1,e=Math.min(e,o),i=Math.max(i,o);return{count:Ph.size,zones:n,species:t,min:+e.toFixed(1),max:+i.toFixed(1)}},Zf=(n,t)=>Math.floor(n/8)+":"+Math.floor(t/8),dc=new Map;for(let n of Yf){let[t,e,i,s,r,o=1]=n,a=Ph.get(n);if(t==="peony")continue;let c=Zf(e,i),l=t==="bamboo"?.31:t==="sophora"?.55*o:.37*o;dc.has(c)||dc.set(c,[]),dc.get(c).push([e,i,a?.stemRadius??l])}function LS(n,t){if(!Zi(n,t))return!0;for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let s=dc.get(Zf(n+e*8,t+i*8));if(s&&s.some(([r,o,a])=>(n-r)**2+(t-o)**2<=a*a))return!1}return!0}var fv=Math.PI*2;function NS(n,t){if(!Zi(n,t))return!0;if(Ah.some(([e,i,s])=>{let r=Math.cos(s),o=Math.sin(s),a=n-e,c=t-i;return Math.abs(a*r-c*o)<1.3&&Math.abs(a*o+c*r)<.43})||Gf(n,t))return!1;for(let{x:e,z:i,n:s,r,yaw:o,big:a}of[ac,cc,lc]){if(Math.hypot(n-e,t-i)>r+.35)continue;let c=r*(a?.73:.76);for(let l=0;l<s;l++){let h=o+l*fv/s;if(Math.hypot(n-e-c*Math.cos(h),t-i-c*Math.sin(h))<.31)return!1}}return!0}var BS=-.18,pv=[[-28,13,1.66,"#b97596"],[-25.8,14.4,1.28,"#e1b09c"],[-23,13.4,1.55,"#d390a6"],[-26.6,7.3,1.3,"#e4c4ae"],[-22.1,10.2,1.45,"#bd7493"],[-16.4,14.4,1.35,"#d39199"],[-9,14.8,1.7,"#c67598"],[-6.3,14,1.4,"#eab6b7"],[3.1,14.8,1.2,"#c9849e"],[10.4,13.3,1.28,"#d4a19a"],[19.8,14.5,1.75,"#bd819f"],[22.5,12.7,1.64,"#e7babb"],[26.3,13.8,1.41,"#cd88a3"],[27.3,7.7,1.55,"#d489aa"],[25.8,5.25,1.27,"#f1bea9"],[-27.4,-5.7,1.5,"#c380a5"],[-26,-8,1.5,"#dd9bb4"],[-27.8,-11.8,1.54,"#bb769d"],[-23,-14.4,1.58,"#ecd3b0"],[-20.8,-12.1,1.36,"#cf7f9b"],[-12.6,-14,1.8,"#ce85a4"],[-8.9,-14.5,1.34,"#e8baa7"],[2.2,-15,1.64,"#d293ad"],[11.6,-14.6,1.4,"#ca7998"],[21.2,-12.2,1.54,"#e9c2a9"],[23.5,-14.7,1.45,"#d28297"],[27.7,-9.6,1.42,"#d694ac"],[25.9,-6.8,1.75,"#d681a1"],[27.4,-4.2,1.29,"#ebcca9"]],mv=[be("kohaku",9,-21.6,5.3,6.45,2.38,2.8,38e-5,.16),be("sanke",8,10.6,7.4,5.5,2.69,.62,37e-5,.153),be("showa",7,19.1,6.6,7.9,3.1,3,34e-5,.156),be("yamabuki",6,-20.3,-7.3,6.4,3.8,3.26,33e-5,.153),be("asagi",5,17.1,-6.7,8.5,3.28,.52,34e-5,.137),be("shiroUtsuri",4,-17.2,-6.9,5.7,3.35,2.74,37e-5,.134),be("shiroBekko",3,20.2,-11.2,6.3,2.22,2.04,42e-5,.125),be("tancho",2,-24.4,3.31,2.71,1.01,2.1,42e-5,.115),be("kujaku",1,21.7,4,4.1,1.62,.31,4e-4,.104),be("chagoi",0,-26.2,-3.95,2.01,1.15,.85,45e-5,.102),[-18.6,5.6,6.8,2.11,.86,2.33,47e-5,"apricot","goldfish",.114],[17.6,-5.5,7.2,2.6,.8,.12,48e-5,"vermilion","goldfish",.118],[20.1,7.3,7,2.14,.79,.93,41e-5,"apricot","goldfish",.096],...zr(-18,-12,4.7,1.91,{scale:.43,phase:.42}),...zr(16,12.7,4.4,1.75,{scale:.42,phase:2.1})],kS=(n,t,e,i,s,r=0,o=!1)=>{let[a,c,l,h,,d,u]=i,p=d+s*u,g=Math.cos(p),_=Math.sin(p),m=(i[8]==="goldfish"?.184:i[8]==="gudgeon"?.084:.139)*i[4]+.017,f=Math.max(m,i[9]??(o?.135+r%3*.035:.149));return[n+a+l*g,e-f+Math.sin(p*2)*.012,t+c+h*_,Math.atan2(-h*g,-l*_)]};function VS(n,{box:t,cyl:e,surface:i,stone:s,finish:r}){let{b:o,span:a}=n,c=i("#c4b8a4",s,.94),l=i("#d6c6ab",s,.93),h=i("#8e8373",s,.97),d=i("#5d6960",s,.95),u=i("#4d4942",s,.98),p=i("#988160",s,.82,.16),g=["#a29581","#b7ab96","#a89d8a","#c0b29d"].map(v=>i(v,s,.95));r.register("stone",[c,l,h,d,u,...g]),r.register("plain",[p]);let _=(v,x,A,w,E,C,b,y)=>{let P=Math.hypot(A-v,w-x);P>.001&&t((v+A)/2,E,(x+w)/2,P,C,b,y,Math.atan2(x-w,A-v))},m=(v,x,A=!1)=>{let w=A?1.27:1;t(v,.07,x,.32*w,.13,.32*w,h),t(v,.4*w,x,.234*w,.67*w,.234*w,c),t(v,.7*w,x,.272*w,.083*w,.272*w,l),t(v,.77*w,x,.327*w,.072*w,.327*w,c),e(v,.819*w,x,.104*w,.038*w,p),e(v,.846*w,x,.085*w,.035*w,c),e(v,.877*w,x,.065*w,.032*w,l),e(v,.902*w,x,.045*w,.019*w,l)};function f(v,x,A,w,E=!1){let C=Math.hypot(A-v,w-x),b=Math.ceil(C/(E?2.75:3.85)),y=(A-v)/b,P=(w-x)/b,U=E?.74:.64,R=(D,O)=>[v+(D+O)*y,x+(D+O)*P];for(let D=0;D<b;D++){let[O,N]=R(D,0),[G,B]=R(D,1);(D>0||E)&&m(O,N,D===0&&E),_(O,N,G,B,.17,.13,E?.2:.18,h),_(O,N,G,B,U,.103,E?.19:.16,c),_(O,N,G,B,U+.064,.036,E?.22:.18,l),_(O,N,G,B,U-.096,.031,.13,h);for(let[Y,Z]of[.16,.38,.62,.84].entries()){let[K,rt]=R(D,Z);t(K,(U+.22)/2,rt,.071,U-.23,.071,Y%2?h:c),t(K,U-.19,rt,.114,.064,.114,l)}if(E||D%2===0){let[Y,Z]=R(D,.5),K=Math.sign(y),rt=Math.sign(P);for(let[et,W,Q]of[[0,.437,.193],[-.086,.437,.092],[.086,.437,.092],[0,.352,.092],[0,.522,.092]])t(Y+K*et,W,Z+rt*et,Q,.069,.061,h,Math.atan2(-P,y),void 0,0,et===0?Math.PI*.25:0);t(Y,.437,Z,.08,.077,.081,p)}for(let Y of[.32,.68]){let[Z,K]=R(D,Y-.075),[rt,et]=R(D,Y+.075);_(Z,K,rt,et,.35,.035,.069,c),_(Z,K,rt,et,.47,.029,.064,c)}}E&&m(A,w,!0)}let M=[[o.x0,o.z0,o.x1,o.z0],[o.x1,o.z0,o.x1,o.z1],[o.x1,o.z1,o.x0,o.z1],[o.x0,o.z1,o.x0,o.z0]];for(let[v,[x,A,w,E]]of M.entries()){let C=Math.hypot(w-x,E-A),b=(E-A)/C,y=(x-w)/C,P=(N,G)=>[x+(w-x)*N+b*G,A+(E-A)*N+y*G],R=v%2===1?[[0,Math.min((a.z0-A)/(E-A),(a.z1-A)/(E-A))-.045/C],[Math.max((a.z0-A)/(E-A),(a.z1-A)/(E-A))+.045/C,1]]:[[0,1]];for(let[N,G]of R){let[B,Y]=P(N,.01),[Z,K]=P(G,.01);_(B,Y,Z,K,-.27,.53,.27,u),_(B,Y,Z,K,-.097,.094,.36,d),_(B,Y,Z,K,-.012,.094,.34,c);let rt=Math.ceil((G-N)*C/1.26);for(let et=0;et<rt;et++){let W=N+(G-N)*et/rt,Q=N+(G-N)*(et+1)/rt,Mt=.011/C,ft=P(W+Mt,.049),St=P(Q-Mt,.049);if(_(...ft,...St,.054,.096,.34,g[(et+v*3)%g.length]),et%3===0){let Nt=P(W+Mt,.16),Ct=P(Q-Mt,.16);_(...Nt,...Ct,-.16,.024,.1,d)}if(et%6===2){let Nt=P(W+(Q-W)*.18,.165),Ct=P(Q-(Q-W)*.16,.165);_(...Nt,...Ct,-.045,.031,.105,h)}}f(B,Y,Z,K)}let[D,O]=P(0,.01);m(D,O,!0)}for(let v of[a.z0+.15,a.z1-.15])f(a.x0+.1,v,a.x1-.1,v,!0),_(a.x0,v,a.x1,v,-.11,.17,.28,h),_(a.x0,v,a.x1,v,.023,.049,.245,l);return{bridges:1,flowers:pv.length,fish:mv.length,bankSides:4,clearLane:+(a.z1-a.z0-.77).toFixed(2)}}var Ln=Math.PI*2,Pn=2.399963,Lh=[new ht("#736451"),new ht("#7e6a56"),new ht("#6d5f50"),new ht("#80705f")],gv=[new ht("#364c34"),new ht("#516645"),new ht("#627250"),new ht("#455940"),new ht("#344632"),new ht("#757c52")],WS=[new ht("#374f46"),new ht("#4c6250"),new ht("#536c56"),new ht("#3c5647"),new ht("#30473d")],xv=[new ht("#4b6141"),new ht("#697b48"),new ht("#566a44"),new ht("#768455")],XS=[new ht("#a96375"),new ht("#c78191"),new ht("#e0b0af"),new ht("#c77b8b")],qS=[new ht("#606c50"),new ht("#738258"),new ht("#57684c"),new ht("#8c8d60")],mt=(n,t,e)=>new F(n,t,e),_v=(n,t,e)=>n+(t-n)*e,Dh=(n,t,e)=>n.clone().lerp(t,e);function gi(n){return n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}function gc(n){let t=n|0;return()=>gi(++t)}var Jf=[0,0],$f=[0,1],Kf=[1,0],vv=[1,1],Bs=class{constructor(){this.p=[],this.c=[],this.uv=[]}tri(t,e,i,s=gv[0],r=1,o=Jf,a=$f,c=Kf){this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z),this.uv.push(...o,...a,...c);for(let l=0;l<3;l++)this.c.push(s.r*r,s.g*r,s.b*r)}quad(t,e,i,s,r,o=1,a=Jf,c=$f,l=Kf,h=vv){this.tri(t,e,i,r,o,a,c,l),this.tri(i,e,s,r,o,l,c,h)}geom(t=!1){let e=new xe;if(e.setAttribute("position",new Xt(this.p,3)),e.setAttribute("color",new Xt(this.c,3)),e.setAttribute("uv",new Xt(this.uv,2)),e.computeVertexNormals(),t){let i=e.getAttribute("normal"),s=new Map,r=[];for(let o=0;o<i.count;o++){let a=this.p.slice(3*o,3*o+3).map(c=>Math.round(c*1e5)).join(",");s.has(a)||s.set(a,mt(0,0,0)),s.get(a).add(mt(i.getX(o),i.getY(o),i.getZ(o))),r.push(a)}for(let o=0;o<i.count;o++){let a=s.get(r[o]).clone().normalize().multiplyScalar(.82);a.addScaledVector(mt(i.getX(o),i.getY(o),i.getZ(o)),.18).normalize(),i.setXYZ(o,a.x,a.y,a.z)}i.needsUpdate=!0}return e.computeBoundingBox(),e.computeBoundingSphere(),e}};function jf(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=gc(333);t.fillStyle="#eee6d4",t.fillRect(0,0,n.width,n.height);for(let s=0;s<360;s++){let r=e()*128,o=e()*256,a=8+e()*46;t.strokeStyle=s%4?"#5e4d3852":"#fff9e88a",t.lineWidth=.25+e()*1.55,t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+(e()-.5)*5,o+a*.32,r+(e()-.5)*5,o+a*.73,r+(e()-.5)*4,o+a),t.stroke()}let i=new mr(n);return i.colorSpace=Ne,i.wrapS=i.wrapT=ds,i.anisotropy=4,i}function mc(n,t,e,i,s,r=Lh){let o=t.at(-1).clone().sub(t[0]).normalize(),a=Math.abs(o.y)>.8?mt(0,0,1):mt(0,1,0),c=[];for(let l=0;l<t.length;l++){let h=t[Math.min(t.length-1,l+1)].clone().sub(t[Math.max(0,l-1)]).normalize(),d=h.clone().cross(a).normalize(),u=h.clone().cross(d).normalize();c.push(Array.from({length:i},(p,g)=>{let _=g*Ln/i,m=e[l]*(.86+.25*gi(s*17+g*11+(l?s:0)));return t[l].clone().addScaledVector(d,m*Math.cos(_)).addScaledVector(u,m*Math.sin(_))}))}for(let l=0;l<c.length-1;l++)for(let h=0;h<i;h++){let d=(h+1)%i,u=r[(s+h*3)%r.length],p=.83+.24*gi(s+h*5),g=h/i,_=(h+1)/i,m=t[l].y*.53,f=t[l+1].y*.53;n.quad(c[l][h],c[l][d],c[l+1][h],c[l+1][d],u,.96+.1*(p-.85),[g,m],[_,m],[g,f],[_,f])}for(let l=0;l<i;l++)n.tri(c.at(-1)[l],c.at(-1)[(l+1)%i],t.at(-1),r[0],.78)}function yv(n,t,e,i,s,r,o,a=!1){let c=gc(r),l=o?8:5,h=new ht(a?"#c3d6c6":"#d7dbc5"),d=new ht("#e5dfc9");for(let u=0;u<l;u++){let p=u*Pn+c()*.8,g=Math.cos(p),_=Math.sin(p),m=u===0?0:Math.sqrt(u/l)*(.69+c()*.24),f=t.x+e*g*m,M=t.y+(c()-.53)*i*1.14,v=t.z+s*_*m,x=e*(.51+c()*.32),A=(a?.74:.61)*s*(.52+c()*.51),w=.4+c()*.49,E=-_,C=g,b=i*(.23+c()*.28),y=4,P=3,U=h.clone().lerp(d,.15+.46*c()),R=[];for(let D=0;D<=P;D++){let O=D/P,N=O*2-1;for(let G=0;G<=y;G++){let B=G/y,Y=B*2-1,Z=(1-Y*Y)*b+Math.sin(G*1.77+u*3.1)*.025;R.push([mt(f+g*x*Y+E*A*N*Math.cos(w),M+A*N*Math.sin(w)+Z,v+_*x*Y+C*A*N*Math.cos(w)),[u%2?B:1-B,O]])}}for(let D=0;D<P;D++)for(let O=0;O<y;O++){let N=D*(y+1)+O,[G,B]=R[N],[Y,Z]=R[N+1],[K,rt]=R[N+y+1],[et,W]=R[N+y+2];n.quad(G,Y,K,et,U,.85+.14*Math.sin(u+r),B,Z,rt,W)}}}function Qf(n){let t=gc(n),e=(t()<.5?-1:1)*(.35+t()*.43),i=(t()-.5)*.51,s=[mt(0,-.074,0),mt(.07*e,.37,.025),mt(.25*e,1.1,.18*i),mt(-.22*e,1.83,-.27*i),mt(.42*e,2.5,i*.56),mt(.91*e,3.1,i*.9),mt(.65*e,3.62,i),mt(.58*e,3.84,i*.76)],r=[],o=[];for(let a=0;a<9;a++){let c=2+Math.min(4,Math.floor(a*.62)),l=s[c].clone(),h=a*Pn+n*.061+(t()-.5)*.55,d=Math.cos(h),u=Math.sin(h),p=_v(2.07,.75,a/8)*(.74+t()*.36),g=.29+t()*.54,_=mt(l.x+d*p*.33,l.y+.13,l.z+u*p*.26),m=mt(l.x+d*p*.75,l.y+g*.54,l.z+u*p*.68),f=mt(l.x+d*p,l.y+g,l.z+u*p);r.push({pts:[l,_,m,f],r:[.105-a*.0075,.074-a*.005,.037,.009]});for(let M=0;M<4;M++){let v=Dh(_,f,.3+M*.17),x=h+(M%2?1:-1)*(.42+t()*.98),A=.27+t()*.54,w=mt(v.x+Math.cos(x)*A,v.y+.14+t()*.25,v.z+Math.sin(x)*A);M%2===0&&r.push({pts:[v,Dh(v,w,.56),w],r:[.031,.02,.005]}),o.push({p:w,rx:.41+t()*.31,ry:.15+t()*.19,rz:.35+t()*.26})}}return o.push({p:mt(.56*e,3.94,i),rx:.63,ry:.27,rz:.6}),{pts:s,arms:r,caps:o}}function Mv(n,t){let e=new Bs,i=new Bs,s=Qf(n);mc(e,s.pts,[.255,.204,.167,.136,.111,.075,.042,.016],t?9:5,n);for(let r=0;r<5;r++){let o=r*Ln/5+gi(n)*Ln,a=.43+gi(r+n)*.35,c=mt(Math.cos(o)*a,-.025,Math.sin(o)*a);mc(e,[mt(0,.27,0),Dh(mt(0,.28,0),c,.58),c],[.14,.074,.012],t?6:3,n+r)}for(let[r,o]of s.arms.entries())(t||r%3===0)&&mc(e,o.pts,o.r,t?6:4,n+r);for(let[r,o]of s.caps.entries())yv(i,o.p,o.rx,o.ry,o.rz,n*81+r*19,t);return[e.geom(t),i.geom()]}function YS(n,t,e,i,s,r,o=1,a=null){let c=(Math.abs(r|0)+(a?.[10]??0))%4,l=c*127+13,h=r*733+Math.round(e*23+i*43),d=s/4.27,u=new pn({map:jf(),vertexColors:!0,roughness:.96});t.register("plain",[u]);let[p]=Mv(l,!0),g=new Tn(p,u,1),_=new me;_.position.set(e,-.055,i),_.rotation.set(0,gi(h)*Ln,0),_.scale.set(o*d*(.88+.2*gi(h+18))*(a?.[1]??1),d*(a?.[3]??1),o*d*(.86+.21*gi(h+61))*(a?.[2]??1)),_.updateMatrix(),g.setMatrixAt(0,_.matrix),g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.castShadow=!0,g.receiveShadow=!0,n.add(g);let m=Qf(l),f=m.caps.filter((x,A)=>A%4===1||A%4===3||A===36).map(x=>({...x,p:x.p.clone(),terminal:!1})),M=m.arms.map(x=>{let A=x.pts.length===4,w=x.pts.at(-1),E=w.clone().sub(x.pts.at(-2)).normalize();return{p:w.clone().addScaledVector(E,.035).add(mt(0,.044,0)),tip:w.clone(),rx:A?.48:.35,ry:A?.25:.19,rz:A?.42:.31,terminal:!0}});return{clusters:[...f,...M].map(x=>({...x,p:x.p.applyMatrix4(_.matrix),tip:x.tip?.applyMatrix4(_.matrix)})),scale:d,terminals:M.length}}var fc=null,pc=null;function ZS(n,t,e,i,s,r,o,a=1,c=null){let l=new Bs,h=new Bs,d=[],u=gc(o*131+31),p=Ln*(o*.21051%1),g=Math.cos(p),_=Math.sin(p),m=U=>{if(!c)return U;let R=Math.max(0,Math.min(1,(U.y-r*.31)/(r*.62)));return mt(U.x*c[1]+g*c[4]*R**1.65,U.y*c[3],U.z*c[2]+_*c[4]*R**1.65)},f=(U,R,D,O=!0)=>{let N=m(U);d.push({p:mt(i+N.x*a,N.y,s+N.z*a),w:R*(c?.[5]??1),h:D*(c?.[6]??1),phase:Ln*u(),lower:O})},M=(U,R,D=0,O=Lh)=>mc(l,c?U.map(m):U,R,6,o+D,O),v=e==="ginkgo"?[new ht("#7f6d54"),new ht("#78664f"),new ht("#82775d")]:e==="magnolia"?[new ht("#867d6a"),new ht("#7e725e"),new ht("#8d806b")]:Lh,x=(U,R,D)=>U.clone().lerp(R,D);if(e==="bamboo"){let U=[new ht("#667b47"),new ht("#40583b"),new ht("#828b48")];for(let R=0;R<11;R++){let D=R*Pn+o*.68,O=.19+.56*u(),N=Math.cos(D)*O,G=Math.sin(D)*O,B=r*(.74+.34*u()),Y=.38+u()*.38,Z=[mt(N,-.01,G),mt(N+Math.cos(D)*.045,B*.38,G+Math.sin(D)*.062),mt(N+Math.cos(D)*Y*.46,B*.72,G+Math.sin(D)*Y*.46),mt(N+Math.cos(D)*Y,B,G+Math.sin(D)*Y)];M(Z,[.046,.043,.039,.013],R,U);for(let K=2;K<8;K++){let rt=K/8,et=rt<.38?x(Z[0],Z[1],rt/.38):rt<.72?x(Z[1],Z[2],(rt-.38)/.34):x(Z[2],Z[3],(rt-.72)/.28);if(M([et.clone().add(mt(0,-.021,0)),et.clone().add(mt(0,.026,0))],[.05,.042],R+K,U),!(K<4))for(let W=0;W<2;W++){let Q=D+W*2.7+K*.87,Mt=.23+u()*.4,ft=et.clone().add(mt(Math.cos(Q)*Mt,.1+u()*.12,Math.sin(Q)*Mt));M([et,ft],[.01,.002],R+K+W,U);for(let St=0;St<5;St++){let Nt=x(et,ft,.34+St*.15),Ct=Q+(St%2?1:-1)*.92,ee=Math.cos(Ct),Jt=Math.sin(Ct),kt=.17+.22*u(),I=.021+.012*u(),dt=Nt.clone().add(mt(ee*kt*.42,.056,Jt*kt*.42)),st=Nt.clone().add(mt(ee*kt,-.08*u(),Jt*kt));h.quad(Nt,dt.clone().add(mt(-Jt*I,0,ee*I)),dt.clone().add(mt(Jt*I,0,-ee*I)),st,xv[(St+R)%4],.94+K%3*.07)}}}}pc||(pc=new pn({vertexColors:!0,side:ze,roughness:.89}),t.register("plain",[pc]));for(let R of[l.geom(!0),h.geom()]){let D=new Tn(R,pc,1),O=new me;O.position.set(i,0,s),O.updateMatrix(),D.setMatrixAt(0,O.matrix),D.computeBoundingSphere(),D.receiveShadow=!0,n.add(D)}return d}let A=(u()-.52)*.85,w=(u()-.48)*.53,E=e==="sophora",C=E?[mt(0,-.045,0),mt(-.15,r*.145,.085),mt(.04,r*.32,.16),mt(.26,r*.52,-.04),mt(.14,r*.75,-.16)]:[mt(0,-.046,0),mt(.09*A,r*.22,.08*w),mt(A*.53,r*.53,-w*.48),mt(A,r*.79,w*.77),mt(A*.83,r*.94,w)],b=E?[new ht("#605248"),new ht("#4b423b"),new ht("#695a49")]:v;M(C,E?[.4,.325,.302,.173,.035]:[.2,.172,.12,.064,.019],0,b);for(let U=0;U<5;U++){let R=U*1.26+o*.42,D=(E?.71:.39)+.34*u(),O=mt(Math.cos(R)*D,-.026,Math.sin(R)*D);M([mt(0,.19,0),x(C[0],O,.47).add(mt(0,.05,0)),O],E?[.24,.104,.015]:[.116,.061,.009],U,b)}if(E){for(let U=0;U<8;U++){let R=o*.61+U*Ln/8+(u()-.5)*.24,D=Math.cos(R),O=Math.sin(R),N=r*(.51+.105*u()),G=.751+.127*u()-.034*D,B=C[U%3===0?1:2],Y=(et,W)=>mt(D*N*et+.14*Math.sin(U+et*5),r*W,O*N*et-.12*Math.sin(U+et*4)),Z=Y(.37,G-.24),K=Y(.71,G-.106),rt=Y(1,G-.235);M([B,Y(.16,G-.38),Z,K,rt],[.165+.044*u(),.128,.087,.033,.004],U,b);for(let et of[-1,1]){let W=.61+u()*.12,Q=Y(W,G-.101),Mt=Q.clone().add(mt(-O*.56*et,.06,D*.56*et)),ft=rt.clone().add(mt(-O*.53*et,-.58-u()*.44,D*.53*et));M([Z,Q,Mt,ft],[.073,.056,.034,.005],U+et,b),f(Y(W,G+.012),1.6+u()*.4,r*(.32+.045*u()),!0),f(ft.clone().add(mt(0,-r*(.105+.065*u()),0)),1.21+u()*.46,r*(.5+.14*u()),!1)}f(Y(.41,G+.062),1.74+u()*.38,r*.305,!0),f(rt.clone().add(mt(0,-.24-u()*.21,0)),1.39+u()*.29,r*(.47+.06*u()),!1)}for(let U=0;U<8;U++){let R=o*.61+(U+.5)*Ln/8,D=r*(.31+.075*Math.sin(U*Pn+o));f(mt(Math.cos(R)*D,r*(.6+.044*Math.sin(U+o)),Math.sin(R)*D),1.52+u()*.33,r*(.42+.065*u()),!1)}for(let U=0;U<7;U++){let R=U*Pn+o*.275,D=.53+.93*u();f(mt(Math.cos(R)*D,r*(.88+.06*u())-.12*D,Math.sin(R)*D),1.59+u()*.7,r*(.3+.055*u()),U<4)}}else if(e==="cypress"){for(let U=0;U<8;U++){let R=U/7,D=r*((c?.[10]===1?.26:.225)+.101*U),O=1.19*(1-Math.pow(R,c?.[10]===0?1.66:1.35)*.8),N=U>4?3:5;for(let G=0;G<N;G++){let B=o*.4+U*Pn+G*Ln/N,Y=O*(.62+.23*u()),Z=Math.cos(B),K=Math.sin(B),rt=mt(A*.53*R,D-.19,w*R*.48),et=mt(rt.x+Z*Y,D+.03+.26*u(),rt.z+K*Y),W=mt(et.x+Z*.13,et.y+.26+.22*u(),et.z+K*.13);M([rt,x(rt,et,.54).add(mt(0,-.09,0)),et,W],[.075-U*.006,.045,.02,.004],U+G,v),f(W,.69+O*.69,.88+O*.68,U<5&&G%2===0)}}f(mt(A*.8,r*.965,w),.76,1.01,!0)}else if(e==="ginkgo"){let U=[new ht("#716354"),new ht("#837665"),new ht("#666050")];for(let R=0;R<10;R++){let D=R*Pn+o*.4+(u()-.5)*.24,O=R/9,N=Math.cos(D),G=Math.sin(D),B=mt(A*.4*O,r*(.28+.46*O),w*.31*O),Y=(.85+.65*u())*(1-O*(c?.[10]===1?.61:.46)),Z=mt(B.x+N*Y,r*(.57+.32*O)+.43*u(),B.z+G*Y),K=x(B,Z,.52).add(mt(N*Y*.13,-.09,G*Y*.13));M([B,K,x(K,Z,.6),Z],[.108-O*.051,.063,.034,.007],R,U);for(let rt of[-1,1]){let et=x(K,Z,rt>0?.68:.39),W=et.clone().add(mt(-G*.4*rt+N*.23,.21+.23*u(),N*.4*rt+G*.23));M([et,x(et,W,.45),W],[.036,.016,.004],R+rt,U),f(W,1.12+.4*u(),.99+.37*u(),rt>0&&R<7)}f(Z.clone().add(mt(0,.15,0)),1.29+.37*u(),1.14+.24*u(),R%2===0)}f(C.at(-1),1.35,1.16,!0)}else if(e==="magnolia"){let U=[new ht("#7f7868"),new ht("#837867"),new ht("#6d644f")];for(let R=0;R<7;R++){let D=o*.62+R*Ln/7+(u()-.5)*.4,O=Math.cos(D),N=Math.sin(D),G=1.48+.65*u(),B=r*(.56+.25*u()),Y=mt(A*.18,r*((c?.[10]===1?.35:.25)+.06*(R%3)),w*.12),Z=mt(O*G*.39,B-.53,N*G*.39),K=mt(O*G,B,N*G);M([Y,x(Y,Z,.45),Z,x(Z,K,.54),K],[.143-R*.009,.091,.063,.038,.007],R,U);for(let rt of[-1,1]){let et=x(Z,K,rt>0?.65:.4),W=.38+.25*u(),Q=et.clone().add(mt(-N*W*rt+O*.16,.16+.49*u(),O*W*rt+N*.16));M([et,x(et,Q,.55),Q],[.037,.021,.004],R+rt,U),f(Q,1.18+.43*u(),1.1+.35*u(),rt<0)}f(K.clone().add(mt(0,.12,0)),1.48+.43*u(),1.19+.23*u(),!0)}for(let R=0;R<4;R++){let D=R*Pn+o*.14;f(mt(Math.cos(D)*.69,r*(.83+.08*u()),Math.sin(D)*.69),1.55+.41*u(),1.2+.22*u(),R%2===0)}}else{let U=[new ht("#645544"),new ht("#726353"),new ht("#655548")];for(let R=0;R<8;R++){let D=o*.52+R*Pn+(u()-.5)*.58,O=Math.cos(D),N=Math.sin(D),G=(1.03+.67*u())*(R%3===0?1.26:1),B=r*(.51+.33*u()),Y=mt(A*.18,r*(.23+.055*(R%4)),w*.12),Z=mt(O*G*.42,B-.27,N*G*.42),K=mt(O*G,B,N*G);M([Y,x(Y,Z,.51).add(mt(-N*.1,-.1,O*.1)),Z,x(Z,K,.6),K],[.136-R*.007,.097,.061,.033,.005],R,U);for(let rt of[-1,1]){let et=x(Z,K,rt>0?.63:.36),W=.38+.48*u(),Q=et.clone().add(mt(-N*W*rt+O*.23,.02+.45*u(),O*W*rt+N*.23));M([et,x(et,Q,.49).add(mt(0,-.11,0)),Q],[.037,.023,.004],R+rt,U),f(Q,1.15+.4*u(),.88+.39*u(),rt>0)}f(K.clone().add(mt(0,.11,0)),1.37+.54*u(),.97+.16*u(),R%2===0)}for(let R=0;R<5;R++){let D=R*Pn+o*.18;f(mt(Math.cos(D)*.78,r*(.73+.16*u()),Math.sin(D)*.78),1.3+.54*u(),1.01+.3*u(),R%2===0)}}fc||(fc=new pn({map:jf(),vertexColors:!0,roughness:.97}),t.register("plain",[fc]));let y=new Tn(l.geom(!0),fc,1),P=new me;return P.position.set(i,0,s),P.scale.set(a,1,a),P.updateMatrix(),y.setMatrixAt(0,P.matrix),y.computeBoundingSphere(),y.castShadow=!0,y.receiveShadow=!0,n.add(y),d}var _c=Math.PI*2,Dn=n=>{let t=Math.sin(n*17.163+.82)*43758.5453;return t-Math.floor(t)},tp=null,ep=null,np=null,xc=null,Uh=null;function ip(n,t){let e=new xe;return e.setAttribute("position",new Xt(n,3)),e.setAttribute("color",new Xt(t,3)),e.computeVertexNormals(),e}function Sv(){let n=[],t=[],e=[[-.62,.38],[-.48,.57],[-.76,.86],[-.39,.76],[-.52,1.16],[-.19,.88],[-.1,1.4],[.08,.94],[.3,1.39],[.29,.89],[.72,1.15],[.52,.71],[.9,.73],[.55,.46],[.67,.27],[.3,.29],[.16,.11],[-.08,.09],[-.4,.27]];for(let i=0;i<e.length;i++){let s=e[i],r=e[(i+1)%e.length],o=.82+.17*Dn(i+9),a=.88+.16*Dn(i+27);n.push(.07,.036,.44,s[0],Math.sin(s[1]*3)*.1,s[1],r[0],Math.sin(r[1]*3)*.1,r[1]),t.push(1,.95,.89,o,o*.87,o*.83,a,a*.9,a*.86)}return n.push(.015,.006,-.28,-.015,.006,-.28,.028,.018,.2,-.015,.006,-.28,-.028,.018,.2,.028,.018,.2),t.push(...Array(6).fill([.56,.36,.25]).flat()),ip(n,t)}function bv(){let n=[],t=[];for(let i=0;i<5;i++){let s=i*_c/5,r=Math.cos(s),o=Math.sin(s);for(let a=0;a<6;a++){let c=a*_c/6,l=(a+1)*_c/6,h=d=>[r*(.42+.45*Math.cos(d))-o*.29*Math.sin(d),.075+.05*Math.cos(d),o*(.42+.45*Math.cos(d))+r*.29*Math.sin(d)];n.push(r*.42,.044,o*.42,...h(c),...h(l)),t.push(.98,.68,.71,1,.95,.83,.97,.86,.81)}}return ip(n,t)}function KS(n,t,e,i,s,r){let o=e==="maple";xc||(tp=Sv(),ep=bv(),np=new Tr(1,1),xc=new pn({vertexColors:!0,side:ze,roughness:.82,emissive:"#5e2418",emissiveIntensity:.23}),Uh=new pn({vertexColors:!0,side:ze,roughness:.74,emissive:"#71342e",emissiveIntensity:.19}),t.register("plain",[xc,Uh]));let a=o?33:23,c=new Tn(o?tp:ep,o?xc:Uh,i.length*a),l=o?null:new Tn(np,new pn({color:"#e4b774",roughness:.89}),i.length*5),h=(o?["#c95538","#984340","#d7653b","#b85234","#8d473c","#df7950"]:["#ffd4c5","#f1a4a8","#fcdbc8","#ee879b","#f2c2bb"]).map(p=>{let g=new ht(p);return r&&(!o&&r[10]===1?g.lerp(new ht("#fff1dc"),.53):g.offsetHSL(r[7],r[8],r[9])),g}),d=new me,u=new me;for(let[p,g]of i.entries())for(let _=0;_<a;_++){let m=s*2971+p*521+_*7,f=_/a*_c*1.618+Dn(m),M=.18+.82*Math.sqrt(Dn(m+1)),v=g.w*(o?.53:.43),x=g.h*(o?.44:.37),A=g.p.x+v*M*Math.cos(f),w=g.p.z+v*M*Math.sin(f),E=g.p.y+(Dn(m+2)-.54)*x,C=o?.112+Dn(m+3)*.127:.063+Dn(m+3)*.054;d.position.set(A,E,w),d.rotation.set((Dn(m+4)-.5)*1.8,f,(Dn(m+5)-.5)*1.75),d.scale.set(C*(.85+.22*Dn(m+5)),C,C),d.updateMatrix(),c.setMatrixAt(p*a+_,d.matrix),c.setColorAt(p*a+_,h[(_+p*2+s)%h.length]),l&&_<5&&(u.position.copy(d.position).addScalar(.004),u.scale.setScalar(C*.28),u.updateMatrix(),l.setMatrixAt(p*5+_,u.matrix))}c.computeBoundingSphere(),c.receiveShadow=!0,n.add(c),l&&(l.computeBoundingSphere(),n.add(l))}export{Gh as a,wv as b,Ev as c,Tv as d,hp as e,Wh as f,Xh as g,Cv as h,qh as i,fp as j,Yh as k,Zh as l,Jh as m,Iv as n,Kh as o,jh as p,Qh as q,Lv as r,tu as s,nu as t,pp as u,Uv as v,Ve as w,Nv as x,su as y,ru as z,zv as A,_e as B,wc as C,xp as D,kv as E,cu as F,Vv as G,vp as H,Hs as I,Hv as J,$i as K,Ee as L,qv as M,Yv as N,Tc as O,fu as P,Ap as Q,Cp as R,Kv as S,jv as T,Qv as U,oS as V,aS as W,Hu as X,ze as Y,Cl as Z,fd as _,fa as $,ds as aa,ii as ba,un as ca,li as da,Ne as ea,Rp as fa,qp as ga,ut as ha,F as ia,re as ja,me as ka,ht as la,lr as ma,He as na,Xt as oa,xe as pa,Xe as qa,xs as ra,Fe as sa,Ti as ta,sl as ua,rl as va,pr as wa,Tn as xa,mr as ya,ol as za,al as Aa,Mr as Ba,Sr as Ca,dl as Da,Tr as Ea,fl as Fa,Ar as Ga,pl as Ha,ml as Ia,gl as Ja,xl as Ka,pn as La,na as Ma,vl as Na,Ml as Oa,bl as Pa,wl as Qa,lf as Ra,T_ as Sa,Yn as Ta,be as Ua,$2 as Va,Q2 as Wa,tS as Xa,zr as Ya,eS as Za,nS as _a,iS as $a,BS as ab,pv as bb,mv as cb,kS as db,VS as eb,YS as fb,ZS as gb,KS as hb,yh as ib,Fs as jb,mi as kb,Zi as lb,Th as mb,ac as nb,cc as ob,lc as pb,Ah as qb,K_ as rb,ev as sb,iv as tb,uc as ub,ES as vb,Rh as wb,Eh as xb,Vf as yb,av as zb,Gf as Ab,Yi as Bb,TS as Cb,Yf as Db,Ph as Eb,PS as Fb,LS as Gb,NS as Hb};
