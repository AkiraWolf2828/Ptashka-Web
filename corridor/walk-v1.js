(()=>{var uc=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),gi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var mf=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],iu=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?uc(t,r,e,o):uc(r,t,o,e)},su=mf.map(i=>({...i,b:iu(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),gf=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:uc(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Uo=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=mf.find(r=>r.id===i);return{...s,t,id:e,label:n,run:iu(s,t-1.94,t+1.94,3.74,23.74),landing:iu(s,t-1.94,t+1.94,1.3,3.76)}}),L0=uc(193.25,-426.38,501.5,-423.51),ru={level:8.77,half:1.44,segments:su,corners:gf,stairs:Uo};function $i(i,t){for(let e of su)if(gi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Uo){if(gi(n,i,t))return 8.77;if(gi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function xf(i,t){return gi(L0,i,t)||Uo.slice(0,2).some(e=>gi(e.run,i,t)||gi(e.landing,i,t))}function _f(i,t){for(let e of gf)if(gi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of su)if(gi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Uo)if(gi(e,i,t)||gi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var ou=(i,t)=>Uo.some(e=>gi(e.run,i,t)||gi(e.landing,i,t));var Tr=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),yf=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,D0=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function vf(i,t,e,{wall:n,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:d,rockeries:p,water:f,keypoints:_},b,g){let m=+i.split("-").at(-1),P=i.startsWith("east"),[v,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],B=m%2?"w":"e",I=m%2?"e":"w",z=B==="w"?1:-1,F=e.z1-Math.min(11,(e.z1-e.z0)*.25),E=e.z0+10.2,M=S+.4,V=I==="w"?e.x0:e.x1,j={id:i,name:t,b:e,wing:P?"east-palaces":"west-palaces",frontZ:F,backZ:E,entryX:B==="w"?e.x0:e.x1,wx:V,mid:M,theme:D0[m]};b.push(j);let J=e.x1-e.x0;o(i+":main",Tr(v-J*.255,e.z0+2.68,v+J*.255,e.z0+8.13),"ladies","s",!0),o(i+":chamber",Tr(v+z*J*.13-3.1,e.z1-5,v+z*J*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,M,e.x1,M,[{at:v,half:1.43}],2.19,.42),r(i+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",v,M,"z",1,!1);let tt=[[j.entryX,F],[v,F],[v,M],[v,E],[V,E]];a(tt,1.34,"residence"),a([[v,e.z0+8.14],[v,E]],1.18,"residence");let ht=v-z*J*.3,et=M-1.44;a([[ht,e.z0+3.7],[ht,et]],1.35,"residence",!0),a([[ht,et],[v,et]],.98,"residence");let _t=Tr(v-J*.26,M+.94,v-J*.1,F-1.43),it=Tr(v+J*.1,M+.94,v+J*.26,F-1.43);for(let se of[_t,it])se.z1-se.z0>.55&&c(se,0);let yt=v+z*J*.3,At=M-2.85,Yt=Tr(yt-3.3,At-2.2,yt+3.3,At+2);if(c(Yt,0),g.plots.push({x:yt,z:At,kind:m===3?"bamboo":m===1?"rock":m===2||m===5?"pond":m===4?"pavilion":"peony",n:m,wing:j.wing}),m===2||m===5){let se=Tr(yt-3.04,At-1.84,yt+3.04,At+1.57);f.push({id:i+":pond",b:se})}else m===4?d.push({x:yt-2.2,z:At,a:yt+2.2,b:At,w:1.45,pavilion:!0}):m===1?p.push({x:yt+.7,z:At,r:1.32,h:1.27},{x:yt-1.43,z:At+.35,r:.61,h:.58}):m===0&&l.push({x:yt+1.8,z:At+.68,s:.68});for(let se of[-1,1]){let fe=v+se*J*.25;g.benches.push({x:fe,z:e.z1-2,w:1.9,d:.56}),u.push([v+se*2.35,M-1.55],[v+se*2.43,e.z0+8.8])}return _.push({id:i+":forecourt",x:v,z:F},{id:i+":back-garden",x:v,z:E}),j}function Mf(i,t,e){let n=i.find(r=>yf(r.b,t,e));if(!n)return null;let s=e<n.mid;return{id:n.id+(s?":garden":":courtyard"),zone:n.wing,label:n.name+" \xB7 "+(s?n.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Sf(i,t,e){if(!t||!i.some(n=>yf(n.b,t.x,t.z)))return null;for(let n=.25;n<12;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}var dc=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),bf=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],wf=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],un={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:bf,side:wf,portals:[...bf,...wf],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:dc(109,522,215,550),inner:dc(115,464,209,514),bridgeLandings:[dc(124,431,200,440.9),dc(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var Ef=[229,432];var Af={x0:-338,x1:633,z0:-541,z1:638},_s=([i,t])=>[i-Ef[0],t-Ef[1]],Oe=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Cr=(i,t,e,n)=>Oe(i-229,t-432,e-229,n-432),ri=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,au=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],U0=(i,t,e,n,s)=>Oe(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var Cf=[Oe(-14,-103,119,24),Oe(108,-32,255,-9),Oe(231,-144,286,-18)],cu=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],Xs=[],lu=[],No=[],Rf=[],xs=[],Rr=[],hu=[],Ir=[],Bo=[],Pr=[],Ci=[],fc=[],If=[],pc=[],mc=[],Ri={},Ki=[],ko=[],uu={plots:[],benches:[]};function Xn(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=U0(o,a,c,l,t);xs.push(u),s.push(u),n&&fc.push({x:o,z:a,a:c,b:l,w:t})}return e!=="street"&&If.push({line:i,kind:e}),s}var je=(i,t,e="street",n=!1)=>Xn(i.map(_s),t,e,n);function zo(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Oe(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Oe(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));Xs.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function Fo(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return lu.push(c),c}function xi(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((d,p)=>d.at-p.at))a?zo(c,t,l-u,t,r,o):zo(i,c,i,l-u,r,o),c=l+u;a?zo(c,t,e,t,r,o):zo(i,c,i,n,r,o)}function Ar(i,t,e="residence",n="s",s=!0){let[r,o]=au(t),a=t.x1-t.x0,c=t.z1-t.z0;No.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&Rf.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function Oo(i,t=3){hu.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;Pr.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Vo(i,t,e,n="sn",s="residence"){let r=Cr(...e);Ri[i]=t,Rr.push({id:i,b:r,style:s});let[o,a]=au(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,B,I,z,F,E)=>n.includes(S)?(Fo(i+":"+S,t,I,z,F,E,S==="s"),Xn(F==="z"?[[I,z-3],[I,z+3]]:[[I-3,z],[I+3,z]],1.37),[{at:B,half:1.43}]):[],d=i==="imperial-garden"?162:o,p=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),f=s==="ladies",_=f&&!n.includes("w")?r.z0+10.2:p,b=f&&!n.includes("e")?r.z0+10.2:p,g=()=>u("w",_,r.x0,_,"x",1),m=()=>u("e",b,r.x1,b,"x",-1);if(f&&(n+="we"),xi(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),xi(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),xi(r.x0,r.z0,r.x0,r.z1,g()),xi(r.x1,r.z0,r.x1,r.z1,m()),f)return vf(i,t,r,{wall:zo,edge:xi,gate:Fo,hall:Ar,track:Xn,lawn:Oo,trees:Pr,lanterns:Ci,galleries:fc,rockeries:mc,water:Ir,keypoints:Ki},ko,uu),r;if(Ki.push({id:i,x:o,z:r.z1-4}),s==="garden"||s==="plaza")return r;let P=Math.min(c*.57,45),v=Math.min(l*.25,16);if(Ar(i+":main",Oe(o-P/2,r.z0+5,o+P/2,r.z0+5+v),s),c>28&&l>27){let S=Math.min(l*.44,30),B=Math.min(8,c*.17),I=a+1,z=n.includes("w")?4.6:3,F=n.includes("e")?4.6:3;Ar(i+":west",Oe(r.x0+z,I-S/2,r.x0+z+B,I+S/2),s,"s",!1),Ar(i+":east",Oe(r.x1-F-B,I-S/2,r.x1-F,I+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let B=o+S*c*.23,I=Oe(B-c*.105,r.z1-l*.32,B+c*.105,r.z1-4);Oo(I,3)}return Ci.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function z0(i,t,e=null){Ir.push({id:i,b:t,span:e}),e&&(Bo.push({id:i+":bridge",b:e}),xs.push(e))}function gc(i,t,e,n="sn",s=!1){let r=Vo(i,t,e,n,"garden"),[o,a]=au(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",d=u?162:o;Xn([[d,r.z0],[d,r.z1]],7*.5,"garden");let f=u?o-c*.13:d+(s?-1:1)*c*.22,_=c*.142,b=l*.18,g=Oe(f-_,a-b,f+_,a+b);z0(i+":pond",g,Oe(g.x0-2,a-1.6,g.x1+2,a+1.6)),Xn([[d,a],[f+Math.sign(f-d)*(_+4),a]],1.6,"garden");for(let P of[-1,1]){let v=o+P*c*.24;Oo(Oe(v-c*.16,r.z0+4,v+c*.16,a-b-2),5),Oo(Oe(v-c*.16,a+b+2,v+c*.16,r.z1-4),5),Ci.push([d+P*4.4,a-l*.32],[d+P*4.4,a+l*.32])}let m=u?d+21:d-(s?-1:1)*c*.22;return Xn([[d,a],[m,a]],1.5,"garden"),fc.push({x:m-3,z:a,a:m+3,b:a,w:2.25,pavilion:!0}),r}var Dn=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=Cr(Dn-n/2,e-s/2,Dn+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Oe(o.x0-c,o.z0-c,o.x1+c,o.z1+c),p=[{face:"s",b:Oe(Dn-229-u,d.z1,Dn-229+u,d.z1+l)},{face:"n",b:Oe(Dn-229-u,d.z0-l,Dn-229+u,d.z0)}];pc.push({id:i,top:d,ramps:p,h:a}),Ar(i,o,"royal","s",!1),No.at(-1).base=a,No.at(-1).monument=!0;let f=Cr(Dn-n/2-14,e-s/2-15,Dn+n/2+14,e+s/2+15);Rr.push({id:r?"imperial-family":i,b:f,style:"plaza"}),Ri[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,Ki.push({id:i,x:Dn-229,z:e+s/2+4-432})}Vo("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=Xs.length-4;i<Xs.length;i++)i>=0&&(Xs[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=_s([Dn,t]);Fo(i,e,n,s,"z",-1,!0),xi(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),Rr.push({id:i,b:Cr(Dn-48,t-8,Dn+48,t+8),style:"plaza"}),Ri[i]=e,Ki.push({id:i,x:n,z:s+3})}je([[Dn,950],[Dn,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])Ci.push(_s([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=_s([i,t]);Pr.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])Ci.push(_s([i,t]));je([[Dn,44],[Dn,9]],5.8,"axis");je([[280,728],[280,793]],2.45,"gallery",!0);je([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])je([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])je([[35,i],[714,i]],2.6,"cross");je([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])je([[i,38],[i,916]],2.25,"cross");var N0=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"se","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"se","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"se","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"sn","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"sn","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"se","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"sw","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nw","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"sw","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"sn","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"sw","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"sw","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"sn","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of N0)Vo(...i);var F0=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;Vo("west-palaces-"+i,F0[i],[t,e,t+62,e+35],i%2?"w":"e","ladies")}je([[259,166],[259,319]],3.25,"street",!0);je([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");je([[259,161],[242,156],[242,112]],1.65,"garden");for(let i of ko.filter(t=>t.wing==="west-palaces"))Xn([[i.wx,i.backZ],[i.wx<30?-54:110,i.backZ]],1.32,"residence");var O0=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;Vo("east-palaces-"+i,O0[i],[t,e,t+40,e+30],i%2?"w":"e","ladies")}je([[521,163],[521,339]],3.4,"east");je([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");je([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let i of ko.filter(t=>t.wing==="east-palaces"))Xn([[i.wx,i.backZ],[i.wx<292?234:347,i.backZ]],1.32,"residence");je([[521,338],[521,357],[475,357]],2.1,"cross",!0);je([[516,171],[516,265]],1.25,"gallery",!0);je([[526,273],[526,335]],1.25,"gallery",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])Ci.push(_s([t,i]));gc("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=_s([i,t]);mc.push({x:s,z:r,r:e,h:n})}je([[331,61],[331,75],[302,75]],1.5,"garden");gc("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);gc("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"sn");gc("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);je([[391,143],[391,169]],2.75,"garden");je([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);je([[665,245],[665,278]],2.15,"garden",!0);je([[101,451],[101,466]],2.25,"garden",!0);je([[159,414],[169,414],[169,501],[152,501]],2.1,"garden");je([[581,417],[607,417],[607,475]],2.25,"cross",!0);var B0=Cr(42,875,711,892);Ir.push({id:"bridges",b:B0});for(let i of[362,376.5,391,405.5,420]){let t=i===391?3.72:2.8,e=Cr(i-t,872,i+t,895);Bo.push({id:"golden-water-"+i,b:e,axis:"z"}),xs.push(e)}je([[31,870],[721,870]],2.6,"riverbank");je([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=_s([t,e]),o=Fo(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,i==="south-gate"&&Object.assign(o,un.fronts[1],{monument:"umen"}),Ki.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}xi(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);xi(-222,521,un.base.x0,521,[],8.7,4.2);xi(un.base.x1,521,517,521,[],8.7,4.2);function Pf(...i){let t=Xs.length;xi(...i);for(let e of Xs.slice(t))e.umen=!0}Pf(un.base.x0,521,un.base.x1,521,un.fronts.map(i=>({at:i.x,half:1.43})),8.77,un.base.d);for(let i of un.side)Pf(i.x,un.wing.z0,i.x,un.wing.z1,[{at:i.z,half:1.43}],8.77,un.wing.d);for(let i of[...un.fronts.filter(t=>t.id!=="south-gate"),...un.side]){let t=Fo(i.id,i.label,i.x,i.z,i.axis,i.axis==="x"?i.x<162?-1:1:-1,!0);t.monument="umen",Ki.push({id:i.id,x:i.x,z:i.axis==="z"?i.z-8:i.z})}xs.push(un.apron,un.inner,...un.bridgeLandings);for(let i of un.bridgeXs){Xn([[i,429],[i,443]],1.35,"ceremonial"),Xn([[i,460],[i,475]],1.35,"ceremonial");for(let t of[-1,1])Ci.push([i+t*3.14,439.3],[i+t*3.14,463.6])}Rr.push({id:"umen-court",b:un.inner,style:"plaza"},{id:"umen-approach",b:un.apron,style:"plaza"});Ri["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ri["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";xi(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);xi(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])Ar("wall-tower",Oe(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])Ir.push({id:"moat",b:Oe(i,t,e,n)});var k0=Oe(-305,-508,600,605),Lf=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];Xn(Lf,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Oe(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Oe(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Oe(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Oe(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Bo.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),xs.push(r),Xn([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Oe(n-10,s-5,n+10,s+5):Oe(n-5,s-10,n+5,s+10);xs.push(a);for(let c of[-1,1]){let l=c*4.4;Ci.push(o==="z"?[n+l,s-2]:[n-2,s+l]),Ci.push(o==="z"?[n+l,s+2]:[n+2,s+l])}Ki.push({id:"embankment-"+i,x:n,z:s})}var Df=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of Df){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,d=t===n?t<0?-5:5:0;Pr.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Oo(Oe(i,t,e,n),5);for(let i of cu)Xn(i.line,1.34,"original",!0);Ri.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ri["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of ru.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);Ki.push({id:s,x:o,z:a}),Xn([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),Ci.push(r(-3.52,26.5),r(3.52,26.5))}Ri.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ri["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var Uf=Xs.filter(i=>!i.remove),Tf=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,V0=cu.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Oe(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Oe(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),G0=Uf.map(i=>i.area).concat(No.map(i=>i.b),uu.benches.map(({x:i,z:t,w:e,d:n})=>Oe(i-e/2,t-n/2,i+e/2,t+n/2)),mc.map(({x:i,z:t,r:e})=>Oe(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function xc(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var H0=xc(G0),W0=xc(xs),X0=xc(Rr.map(i=>({...i.b,zone:i}))),q0=xc(Pr.map(i=>({...Oe(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),zf=k0;function _c(i,t,e=!1,n){let s=n!==!1&&_f(i,t);if(s)return e?!0:s;if(!ri(zf,i,t)||H0(i,t).some(f=>ri(f,i,t,.14)))return null;for(let f of pc){let _=f.top;if(!ri(_,i,t,.23))continue;if((i<_.x0+.37||i>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&!f.ramps.some(g=>ri(g.b,i,t,.51)))return null}let r=V0.some(f=>ri(f,i,t));if(!r&&Cf.some(f=>ri(f,i,t))||q0(i,t).some(({t:f})=>Math.hypot(f.x-i,f.z-t)<.38))return null;let o=Bo.find(f=>ri(f.b,i,t));if(!o&&Ir.some(f=>ri(f.b,i,t,.22)))return null;if(e)return!0;let a=X0(i,t).find(f=>ri(f,i,t))?.zone;if(o?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(o)return{id:o.id.startsWith("golden-")?"bridges":a?.id??"grounds",zone:o.id.startsWith("golden-")?"bridges":Tf(a?.id??"grounds"),label:o.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let c=Mf(ko,i,t);if(c)return{...c,surface:hu.some(f=>ri(f,i,t))?"grass":"stone"};let l=lu.find(f=>Math.hypot(f.x-i,f.z-t)<8),u=Math.min(i+222,517-i,t+425,521-t)<16,d=i<-222||i>517||t<-425||t>521,p=a?.id??(d?"embankment":l?.id.includes("-gate")?l.id:t>467&&Math.abs(i-162)<58?"south-gate":u?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":Tf(p==="east-avenue"?"east-palaces":p),label:Ri[p]??l?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":r?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:W0(i,t).some(f=>ri(f,i,t))||a?.style==="plaza"?"stone":"grass"}}function Nf(i,t,e){let n=e===!1?null:$i(i,t);if(n!==null)return n;for(let s of pc){if(ri(s.top,i,t))return s.h;for(let r of s.ramps)if(ri(r.b,i,t)){let o=(t-r.b.z0)/(r.b.z1-r.b.z0);return s.h*(r.face==="s"?1-o:o)}}return 0}var De={umen:un,patrol:ru,ladies:ko,ladiesDecor:uu,terraces:pc,rockeries:mc,reserves:Cf,thresholds:cu,playable:zf,borderWater:Df,outerWalk:Lf,paths:xs,courts:Rr,lawns:hu,water:Ir,bridges:Bo,walls:Uf,gates:lu,halls:No,doors:Rf,trees:Pr,lanterns:Ci,galleries:fc,branches:If,keypoints:Ki,labels:Ri};function Go(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,p=null;for(let f=1;f<=s.length;f++){let _=(s[f-1]+s[f])/2,b=f<s.length&&i.some(g=>a(_,d,g))&&!t.some(g=>a(_,d,g));b&&p===null&&(p=s[f-1]),!b&&p!==null&&(o.push({x0:p,x1:s[f-1],z0:l,z1:u}),p=null)}}return o}function Ff(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:p,door:f,guardModel:_,red:b,plinth:g,pavingMat:m,scene:P,addGardenPondLife:v,fullTrees:S,rockShape:B}=i,I=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),z=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),F=m,E=r("#aa9f89",o,.89),M=r("#d0c3a6",o,.86),V=r("#874e42",o,.96),j=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),J=r("#bb674a",a,.76),tt=r("#534731",o,.86),ht=r("#8e7042",a,.72),et=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),_t=r("#8f7045",o,.84),it=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),yt=r("#2d2424",a,.96),At=r("#674d3d",a,.92),Yt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),se=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),fe=r("#4d4438",a,1),dt=["#455c45","#54684c","#69765a","#747851"].map(T=>r(T,null,1)),Et=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),Bt=(T,U,X,$)=>{let nt=[],rt=[];for(let xt of Go(T,U)){let pt=nt.length/3;nt.push(xt.x0,X,xt.z0,xt.x0,X,xt.z1,xt.x1,X,xt.z0,xt.x1,X,xt.z1),rt.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}nt.length&&s(nt,rt,$)},Ut=De.water.map(T=>T.b),ie=De.paths.concat(De.courts.filter(T=>T.style!=="garden").map(T=>T.b)),Ae=Go(ie,[...De.reserves,...Ut,...De.lawns]);Bt(Ae,[],-.008,F),Bt(De.thresholds.flatMap(T=>T.line.slice(1).map(([U,X],$)=>{let[nt,rt]=T.line[$];return{x0:Math.min(U,nt)-(U===nt?1.31:0),x1:Math.max(U,nt)+(U===nt?1.31:0),z0:Math.min(X,rt)-(X===rt?1.31:0),z1:Math.max(X,rt)+(X===rt?1.31:0)}})),[],.001,F),Bt(De.lawns,De.reserves,-.017,z),Bt([Af],[...De.reserves,...Ut],-.057,I);let Rt=(T,U,X,$,nt,rt,xt,pt)=>{let St=Math.hypot(X-T,$-U);St>.005&&t((T+X)/2,xt+nt/2,(U+$)/2,St,nt,rt,pt,Math.atan2(U-$,X-T))};function Ce(T){let U=T.h>5,X=T.h,$=T.d;if(Rt(T.x,T.z,T.a,T.b,X-.5,$,.02,V),Rt(T.x,T.z,T.a,T.b,U?1.16:.65,$+.18,.02,E),Rt(T.x,T.z,T.a,T.b,.13,$+.26,X-.61,At),Rt(T.x,T.z,T.a,T.b,U?.38:.19,$+.49,X-.45,tt),U){let nt=Math.max(1,Math.ceil(Math.hypot(T.a-T.x,T.b-T.z)/18));for(let rt=0;rt<nt;rt++){let xt=(rt+.52)/nt,pt=T.x+(T.a-T.x)*xt,St=T.z+(T.b-T.z)*xt;t(pt,X-.16,St,.94,.33,.94,V)}}}for(let T of De.walls)T.umen||Ce(T);let Ue=De.reserves,ye=[...new Set(Ue.flatMap(T=>[T.x0,T.x1]))].sort((T,U)=>T-U),H=[...new Set(Ue.flatMap(T=>[T.z0,T.z1]))].sort((T,U)=>T-U),$e=(T,U)=>Ue.some(X=>T>X.x0&&T<X.x1&&U>X.z0&&U<X.z1);function Re(T,U,X,$){let nt=[];for(let{line:xt}of De.thresholds)for(let pt=1;pt<xt.length;pt++){let[St,bt]=xt[pt-1],[Nt,Ct]=xt[pt];$&&St===Nt&&Math.min(bt,Ct)<=T&&Math.max(bt,Ct)>=T&&nt.push(St),!$&&bt===Ct&&Math.min(St,Nt)<=T&&Math.max(St,Nt)>=T&&nt.push(bt)}let rt=U;for(let xt of nt.filter(pt=>pt>U-1.6&&pt<X+1.6).sort((pt,St)=>pt-St)){let pt=Math.min(X,xt-1.72);pt>rt&&($?Rt(rt,T,pt,T,2.4,.51,0,V):Rt(T,rt,T,pt,2.4,.51,0,V)),rt=Math.max(rt,xt+1.72)}X>rt&&($?(Rt(rt,T,X,T,2.4,.51,0,V),Rt(rt,T,X,T,.17,.73,2.42,tt)):(Rt(T,rt,T,X,2.4,.51,0,V),Rt(T,rt,T,X,.17,.73,2.42,tt)))}for(let T of ye)for(let U=1;U<H.length;U++){let X=H[U-1],$=H[U],nt=(X+$)/2;$e(T-.01,nt)!==$e(T+.01,nt)&&Re(T,X,$,!1)}for(let T of H)for(let U=1;U<ye.length;U++){let X=ye[U-1],$=ye[U],nt=(X+$)/2;$e(nt,T-.01)!==$e(nt,T+.01)&&Re(T,X,$,!0)}function ve(T,U,X,$,nt,rt,xt,pt=0,St=!1){let bt=$*.5;for(let Nt of[-1,1]){let Ct=bt+.67,Ft=bt*.44,Zt=(C,Z)=>[T+Math.sin(pt)*Nt*C,Z,U+Math.cos(pt)*Nt*C],[ne,re,Ht]=Zt((Ct+Ft)/2,nt+rt*.26),[de,Ge,rn]=Zt(Ft/2,nt+rt*.76);e(ne,re,Ht,X+1.6,.24,Math.hypot(Ct-Ft,rt*.52)+.08,xt,pt,u,Nt*Math.atan2(rt*.52,Ct-Ft)),e(de,Ge,rn,X+.98,.24,Math.hypot(Ft,rt*.48)+.09,xt,pt,u,Nt*Math.atan2(rt*.48,Ft));let[ei,ni,bi]=Zt(Ct-.03,nt+.045);if(t(ei,ni,bi,X+1.63,.18,.17,ht,pt),St){let C=Math.max(8,Math.min(96,Math.ceil(X/1.05)));for(let Z=0;Z<C;Z++){let Q=(Z+.5-C/2)*(X+.7)/C,st=Math.cos(pt)*Q,Y=-Math.sin(pt)*Q;e(ne+st,re+.13,Ht+Y,.055,.04,Math.hypot(Ct-Ft,rt*.52),_t,pt,u,Nt*Math.atan2(rt*.52,Ct-Ft)),e(de+st,nt+rt*.76+.13,rn+Y,.055,.04,Math.hypot(Ft,rt*.48),_t,pt,u,Nt*Math.atan2(rt*.48,Ft))}}for(let C of[-1,1]){let Z=ei+C*(X+.98)*.5*Math.cos(pt),Q=bi-C*(X+.98)*.5*Math.sin(pt);e(Z,nt+.225,Q,.52,.22,.33,ht,pt,u,0,.24*C)}}t(T,nt+rt+.12,U,X+1.12,.24,.25,ht,pt)}function Jt(T,U,X,$,nt){Rt(T,U,X,$,.16,.28,nt+.71,M),Rt(T,U,X,$,.14,.27,nt+.1,E);let rt=Math.max(1,Math.ceil(Math.hypot(X-T,$-U)/3.2));for(let xt=0;xt<=rt;xt++){let pt=xt/rt,St=T+(X-T)*pt,bt=U+($-U)*pt;t(St,nt+.43,bt,.21,.84,.21,M),t(St,nt+.88,bt,.28,.14,.28,E)}}for(let T of De.terraces){let{top:U,h:X,ramps:$}=T,nt=(U.x0+U.x1)/2,rt=(U.z0+U.z1)/2,xt=U.x1-U.x0,pt=U.z1-U.z0;for(let St=0;St<3;St++){let bt=(2-St)*.32;t(nt,(St+.5)*X/3,rt,xt+bt,X/3-.016,pt+bt,St===1?M:E)}Bt([U],[],X+.012,F);for(let St of[U.x0+.14,U.x1-.14])Jt(St,U.z0+.12,St,U.z1-.12,X);for(let{face:St,b:bt}of $){let Nt=St==="s"?U.z1-.13:U.z0+.13;Jt(U.x0+.13,Nt,bt.x0-.15,Nt,X),Jt(bt.x1+.15,Nt,U.x1-.13,Nt,X);let Ct=bt.z1-bt.z0,Ft=Math.ceil(X/.155);for(let ne=0;ne<Ft;ne++){let re=(ne+.5)/Ft,Ht=(ne+1)*X/Ft,de=St==="s"?bt.z1-re*Ct:bt.z0+re*Ct;t(nt,Ht/2,de,bt.x1-bt.x0,Ht,Ct/Ft-.014,M)}for(let ne of[bt.x0+.09,bt.x1-.09]){let re=(St==="s"?1:-1)*Math.atan2(X,Ct);e(ne,X/2+.63,(bt.z0+bt.z1)/2,.23,.17,Math.hypot(X,Ct),M,0,u,re);for(let Ht=0;Ht<5;Ht++){let de=Ht/5,Ge=St==="s"?bt.z1-de*Ct:bt.z0+de*Ct;t(ne,de*X+.29,Ge,.21,.6,.21,E)}}let Zt=St==="s"?bt.z1+1.5:bt.z0-1.5;_([nt,Zt,St==="s"?0:Math.PI,1],-1),_([nt,Zt,St==="s"?0:Math.PI,1],1)}}let{level:Vt,segments:oe,stairs:Me,corners:Ie}=De.patrol,N=r("#a78369",o,.91),w=r("#b7a08a",o,.82),K=(T,U,X,$,nt,rt=.31)=>Rt(T,U,X,$,.128,rt,nt,w),ft=(T,U,X)=>T.axis==="x"?[U,T.wall+T.inward*X]:[T.wall+T.inward*X,U],gt=(T,U,X,$)=>t((T.x0+T.x1)*.5,U,(T.z0+T.z1)*.5,T.x1-T.x0,X,T.z1-T.z0,$),lt=(T,U,X,$,nt=!1)=>{if(X-U<.08)return;let rt=ft(T,U,$),xt=ft(T,X,$);Rt(...rt,...xt,nt?.68:.76,nt?.44:.35,Vt,V),K(...rt,...xt,Vt+(nt?.68:.76),nt?.57:.43)};for(let T of oe){let{lo:U,hi:X,b:$}=T;gt($,Vt-.12,.237,N),lt(T,U-1.58,X+1.58,-1.55,!0);for(let rt=U+1.8;rt<X-.6;rt+=3.05){let[xt,pt]=ft(T,rt,-1.55),St=T.axis==="x";t(xt,Vt+.91,pt,St?1.26:.51,.46,St?.51:1.26,V),t(xt,Vt+1.16,pt,St?1.35:.6,.105,St?.6:1.35,w)}let nt=U+1.56;for(let rt of Me.filter(xt=>xt.wall===T.wall&&xt.axis===T.axis).sort((xt,pt)=>xt.t-pt.t))lt(T,nt,rt.t-2.13,1.55),nt=rt.t+2.13;lt(T,nt,X-1.56,1.55);for(let rt=U+11;rt<X-6;rt+=29){let[xt,pt]=ft(T,rt,1.53);t(xt,Vt+.27,pt,.32,.49,.3,E),n(xt,Vt+1.04,pt,.067,1.9,J),t(xt,Vt+1.75,pt,.3,.34,.29,se),t(xt,Vt+1.97,pt,.46,.112,.44,tt)}}Bt(oe.map(T=>T.b),[],Vt+.012,F);for(let T of Me){let{t:U,axis:X,inward:$,run:nt,landing:rt}=T,xt=(Ht,de)=>ft(T,U+Ht,de),pt=X==="x";gt(rt,Vt/2-.022,Vt,V),Bt([rt],[...oe.map(Ht=>Ht.b)],Vt+.012,F);let St=58,bt=20/St,Nt=Vt/St;for(let Ht=0;Ht<St;Ht++){let de=Nt*(Ht+1),Ge=23.74-(Ht+.5)*bt,[rn,ei]=xt(0,Ge),[ni,bi]=xt(0,Ge+bt*.4);t(rn,de*.5-.041,ei,pt?4.25:bt-.004,de+.08,pt?bt-.004:4.25,N),t(ni,de-.022,bi,pt?4.255:.059,.059,pt?.059:4.255,w)}for(let Ht of[-2.08,2.08]){let[de,Ge]=xt(Ht,13.74),rn=Math.atan2(Vt,20)*$,ei=pt?0:Math.PI/2;e(de,Vt*.5+.39,Ge,.39,.73,Math.hypot(20,Vt)+.12,V,ei,u,rn),e(de,Vt*.5+.78,Ge,.5,.13,Math.hypot(20,Vt)+.12,w,ei,u,rn);let ni=xt(Ht,1.31),bi=xt(Ht,3.75);Rt(...ni,...bi,.76,.37,Vt,V),K(...ni,...bi,Vt+.76,.47);for(let[C,Z]of[[23.78,0],[3.74,Vt]]){let[Q,st]=xt(Ht,C);t(Q,Z+.54,st,.6,1.07,.59,M),t(Q,Z+1.102,st,.7,.136,.69,w)}}let[Ct,Ft]=xt(0,25.25),Zt=pt?$>0?0:Math.PI:$>0?Math.PI/2:-Math.PI/2;_([Ct,Ft,Zt,1],-1),_([Ct,Ft,Zt,1],1);let[ne,re]=xt(0,27.5);Bt([{x0:ne-(pt?5:3.75),z0:re-(pt?3.75:5),x1:ne+(pt?5:3.75),z1:re+(pt?3.75:5)}],[],.018,F)}for(let{x:T,z:U}of Ie){for(let X of[-2.11,2.11])for(let $ of[-2.11,2.11])t(T+X,Vt+.22,U+$,.66,.42,.66,M),n(T+X,Vt+1.85,U+$,.21,3.37,J);t(T,Vt+3.46,U,5.25,.25,5.25,ht),ve(T,U,5.98,5.52,Vt+3.65,1.33,it,0,!0),ve(T,U,4,3.76,Vt+4.9,1.21,it,Math.PI/2)}for(let T of De.halls){let{x:U,z:X,w:$,d:nt,kind:rt}=T,xt=rt==="royal",pt=rt==="tower",St=rt==="ladies",bt=T.base||0,Nt=bt+(xt?1.05:pt?3.5:St?.43:.32);if(pt){t(U,3.36,X,$,6.73,nt,V),t(U,.45,X,$+.32,.91,nt+.32,E);continue}let Ct=T.monument?9.8:xt?5.1:pt?5:3.34;t(U,(Nt+bt)*.5-.04,X,$+1.56,Nt-bt,nt+1.55,E),t(U,Nt+Ct*.5,X,$-.95,Ct,nt-.95,j);let Ft=Math.min(15,Math.max(3,Math.floor($/(T.monument?8:xt?5.5:3.5)))|1);for(let Zt of[-1,1]){let ne=X+Zt*nt*.497,re=($-.8)/Ft;for(let Ht=0;Ht<=Ft;Ht++){let de=U+(Ht-Ft*.5)*re;if(n(de,Nt+Ct*.49,ne,xt?.25:.14,Ct,J),t(de,Nt+.16,ne,.52,.31,.52,M),Ht===Ft)continue;let Ge=de+re*.5;t(Ge,Nt+Ct*.56,ne-Zt*.1,re-.47,Ct*.59,.16,At);for(let rn of[-.25,.25])t(Ge+re*rn,Nt+Ct*.56,ne-Zt*.194,.057,Ct*.56,.045,J);(T.monument||St)&&Ht%2===0&&(t(Ge,Nt+Ct*.2,ne-Zt*.055,re-.28,.1,.08,M),t(Ge,Nt+Ct*.86,ne-Zt*.035,re-.24,.23,.24,ht));for(let rn of[.28,.58,.82])t(Ge,Nt+Ct*rn,ne-Zt*.205,re-.39,.064,.045,J)}t(U,Nt+Ct-.09,ne,$+.42,.23,.27,ht)}if(T.monument)for(let Zt of[-1,1]){let ne=X+Zt*(nt*.5+.15),re=Nt+Ct-.52;t(U,re,ne,$+.3,.39,.45,Yt),t(U,re+.22,ne,$+.36,.088,.47,ht);for(let Ht=0;Ht<Ft;Ht++){let de=U+(Ht-(Ft-1)*.5)*$/Ft;t(de,re-.24,ne,.52,.33,.62,ht);for(let Ge of[-.26,0,.26])t(de+Ge,re+.03,ne+.31*Zt,.075,.22,.11,Yt);Ht%2===0&&(n(de,re-.87,ne+Zt*.29,.14,.56,ht),t(de,re-1.11,ne+Zt*.29,.4,.48,.39,se))}}if(ve(U,X,$,nt,Nt+Ct+.12,T.monument?4.4:xt?2.45:1.55,xt||pt?it:St?Yt:tt,0,!!T.monument||St),xt||pt){let Zt=Nt+Ct+(T.monument?4.78:xt?1.87:1.27);T.monument&&t(U,Zt-.92,X,$*.78,1.85,nt*.68,j),ve(U,X,$*.82,nt*(T.monument?.72:.62),Zt,xt?3.25:1.64,it,0,!!T.monument)}if(xt)for(let Zt=0;Zt<4;Zt++)t(U,bt+.105+Zt*.198,X+nt/2+1.4-Zt*.26,Math.min($*.31,23),.24+Zt*.15,.36,M)}for(let T of De.galleries){let{x:U,z:X,a:$,b:nt,w:rt,pavilion:xt}=T,pt=Math.hypot($-U,nt-X);if(pt<2.2)continue;let St=Math.atan2(X-nt,$-U),bt=($+U)/2,Nt=(nt+X)/2;ve(bt,Nt,pt,xt?5.3:rt*2+.15,3.54,xt?1.14:.68,tt,St),t(bt,3.43,Nt,pt+.04,.16,rt*2+.37,et,St);for(let Ft of[-1,1]){let Zt=(rt+.11)*Ft;t(bt+Math.sin(St)*Zt,3.31,Nt+Math.cos(St)*Zt,pt+.23,.17,.22,J,St)}let Ct=Math.max(1,Math.ceil(pt/(xt?2.8:5.7)));for(let Ft=0;Ft<=Ct;Ft++){let Zt=(Ft+.07)/(Ct+.14),ne=U+($-U)*Zt,re=X+(nt-X)*Zt;if(t(ne,3.32,re,.17,.21,rt*2+.38,ht,St),Ft%2===0&&Ft!==Ct){let Ht=1.77/pt;t(ne+($-U)*Ht,3,re+(nt-X)*Ht,.284,.45,.28,se,St),t(ne+($-U)*Ht,3.235,re+(nt-X)*Ht,.33,.079,.32,J,St)}for(let Ht of[-1,1]){let de=(rt+.11)*Ht,Ge=U+($-U)*Zt+Math.sin(St)*de,rn=X+(nt-X)*Zt+Math.cos(St)*de;n(Ge,1.73,rn,.112,3.4,J),t(Ge,.15,rn,.32,.28,.32,E)}}}let Kt=De.umen,It=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),$t=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Qt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),vt=r("#c59756",a,.69);for(let T of De.walls.filter(U=>U.umen))Rt(T.x,T.z,T.a,T.b,8.52,T.d,0,It),Rt(T.x,T.z,T.a,T.b,.64,T.d+.3,-.025,E),Rt(T.x,T.z,T.a,T.b,.115,T.d+.32,.62,M),Rt(T.x,T.z,T.a,T.b,.34,T.d+.4,8.43,w);for(let T of Kt.portals){let U=T.axis==="z",X=U?Kt.base.d:Kt.wing.d,$=1.43,nt=3.54,rt=18,xt=[],pt=[],St=[],bt=(Ct,Ft,Zt)=>[T.x+(U?Ct:Zt),Ft,T.z+(U?Zt:Ct)],Nt=(Ct,Ft,Zt=!1)=>{let ne=xt.length/3;for(let re of Ct)xt.push(...re),St.push(re[U?0:2]/4.24,(Zt?re[U?2:0]:re[1])/4.24);pt.push(...Ft?[ne,ne+2,ne+1,ne+1,ne+2,ne+3]:[ne,ne+1,ne+2,ne+1,ne+3,ne+2])};for(let Ct=0;Ct<rt;Ct++){let Ft=-$*Math.cos(Math.PI*Ct/rt),Zt=-$*Math.cos(Math.PI*(Ct+1)/rt),ne=nt+Math.sqrt(Math.max(0,$*$-Ft*Ft)),re=nt+Math.sqrt(Math.max(0,$*$-Zt*Zt)),Ht=X*.5;for(let de of[-1,1])Nt([bt(Ft,ne,de*Ht),bt(Zt,re,de*Ht),bt(Ft,8.77,de*Ht),bt(Zt,8.77,de*Ht)],de<0===U);Nt([bt(Ft,ne,-Ht),bt(Zt,re,-Ht),bt(Ft,ne,Ht),bt(Zt,re,Ht)],!U,!0)}s(xt,pt,It,St);for(let Ct of[-1,1]){let Ft=Ct*(X*.5+.011);for(let re of[-1,1]){let Ht=T.x+(U?re*1.57:Ft),de=T.z+(U?Ft:re*1.57);t(Ht,1.8,de,.28,3.54,U?.23:.33,$t),t(Ht,3.51,de,.39,.19,.39,M)}for(let re=0;re<15;re++){let Ht=(re+.5)*Math.PI/15,de=$+.16,Ge=de*Math.cos(Ht),rn=nt+de*Math.sin(Ht),ei=T.x+(U?Ge:Ft),ni=T.z+(U?Ft:Ge);e(ei,rn,ni,.312,.329,.205,re===7?M:$t,U?0:-Math.PI/2,u,0,Ht)}let Zt=T.z+(U?Ft*1.027:0),ne=T.x+(U?0:Ft*1.03);for(let re of[-2.4,2.4])t(ne+(U?re:0),3.49,Zt+(U?0:re),.35,.48,.35,se),t(ne+(U?re:0),3.77,Zt+(U?0:re),.46,.079,.46,ht)}f([T.x,T.z,U?0:Math.PI/2],{outer:!0,open:!0})}function kt(T,U,X,$,nt,rt=0,xt=!1){let pt=(Nt,Ct)=>[T+Math.cos(rt)*Nt+Math.sin(rt)*Ct,U-Math.sin(rt)*Nt+Math.cos(rt)*Ct],St=xt?11:5,bt=xt?5.3:3.85;t(T,nt+.1,U,X+.7,.21,$+.55,E,rt),t(T,nt+bt+.035,U,X+.57,.21,$+.52,et,rt);for(let Nt of[-1,1])for(let Ct=0;Ct<=St;Ct++){let Ft=(Ct/St-.5)*X,[Zt,ne]=pt(Ft,Nt*$*.44);n(Zt,nt+bt*.5,ne,xt?.21:.16,bt,Qt),t(Zt,nt+.17,ne,.66,.29,.66,M,rt);let re=Nt*$*.453;if(Ct===0)for(let[Ht,de]of[[bt-.22,Yt],[bt+.105,vt],[bt+.28,ht]]){let[Ge,rn]=pt(0,re);t(Ge,nt+Ht,rn,X+.47,.135,.32,de,rt)}for(let Ht of[-.22,.22]){let[de,Ge]=pt(Ft+Ht,Nt*($*.45+.09));t(de,nt+bt-.38,Ge,.185,.34,.52,Yt,rt)}if(Ct%2===1&&Ct!==St||!xt&&Ct===2){let[Ht,de]=pt(Ft+.77,Nt*$*.44);t(Ht,nt+bt-1.11,de,.32,.49,.32,se,rt),t(Ht,nt+bt-.815,de,.37,.09,.38,ht,rt)}}if(ve(T,U,X,$,nt+bt+.31,xt?2.36:1.55,it,rt,!0),xt){t(T,nt+bt+1.66,U,X*.82,1.68,$*.66,j,rt),ve(T,U,X*.88,$*.73,nt+bt+2.42,2.19,it,rt,!0);let[Nt,Ct]=pt(0,$*.47);t(Nt,nt+bt-.52,Ct,4,.83,.31,Yt,rt),t(Nt,nt+bt-.52,Ct+.17,3.44,.52,.06,vt,rt)}}kt(162,521,48.8,12.42,8.79,0,!0);for(let T of[122,202])kt(T,528,19.5,6.45,8.77,Math.PI/2),kt(T,543,12.1,10.48,8.77,0),ve(T,543,10.2,8.8,14.4,1.8,it,Math.PI/2,!0);let te=Kt.apron;for(let[T,U,X,$]of[[te.x0,529,te.x0,te.z1],[te.x1,529,te.x1,te.z1],[te.x0,te.z1,159.55,te.z1],[164.45,te.z1,te.x1,te.z1]])Rt(T,U,X,$,.56,.47,-.29,E);for(let T of[442.3,460.7]){let U=124;for(let X of Kt.bridgeXs){let $=X===162?4.04:3.1;X-$>U&&Jt(U,T,X-$,T,.015),U=X+$}Jt(U,T,200,T,.015)}for(let T of[473,484,495,505])for(let U of[132.2,191.8])t(U,.15,T,.55,.27,.54,M),n(U,1.28,T,.086,2.25,Qt),t(U,2.42,T,.39,.56,.38,se),t(U,2.76,T,.59,.11,.58,tt);for(let T of De.gates){if(T.monument==="umen")continue;let U=T.axis==="x"?Math.PI/2:0;if(p(T.x,T.z,U,T.connected,{id:T.id,label:T.label,requires:T.requires||[]}),T.id==="taihe-gate"||T.id==="inner-gate"){t(T.x,4.52,T.z,23.5,.27,5.6,ht),ve(T.x,T.z,22.9,5,4.68,1.85,it);for(let X of[-9,-5,5,9])n(T.x+X,2.24,T.z-1.48,.18,4.43,J),t(T.x+X,3.55,T.z-1.5,.38,.48,.37,se)}if(T.perimeter){let X=T.axis==="x",$=X?13:15;ve(T.x,T.z,$,7.2,12.25,2.1,it,U),t(T.x,7.699,T.z,X?5.55:$-.9,2.1,X?$-.9:5.55,j);for(let nt of[-1,1])for(let rt of[-1,1]){let xt=T.x+(X?rt*2.83:nt*5.28),pt=T.z+(X?nt*5.28:rt*2.83);n(xt,Vt+1.71,pt,.22,3.45,J)}}}for(let{x:T,z:U,face:X}of De.doors)_([T,U+(X==="s"?.42:-.42),X==="s"?0:Math.PI,1],1);let he=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],mt=r("#586745",null,.94),W=r("#76625a",o,.9);function G(T,U,X,$){n(T,X*.5,U,.026,X,mt);for(let nt=0;nt<5;nt++){let rt=nt*Math.PI*.4;e(T+Math.cos(rt)*$*.45,X+Math.sin(rt)*$*.2,U+Math.sin(rt)*$*.45,$*.49,$*.39,$*.47,he[nt%3],rt,B,.19,.11)}e(T,X,U,$*.26,$*.24,$*.27,M,0,B)}for(let T of De.ladiesDecor.benches){let{x:U,z:X,w:$,d:nt}=T;t(U,.49,X,$,.16,nt+.18,M);for(let rt of[-1,1])t(U+rt*($*.5-.34),.231,X,.43,.45,nt,E)}for(let{x:T,z:U,kind:X,n:$}of De.ladiesDecor.plots){if(X==="bamboo")for(let nt=0;nt<14;nt++){let rt=2.399*nt,xt=.21+1.63*Math.sqrt(nt/14),pt=T+Math.cos(rt)*xt,St=U+Math.sin(rt)*xt*.77,bt=1.86+nt%5*.24;n(pt,bt*.5,St,.038,bt,mt);for(let Nt=0;Nt<4;Nt++){let Ct=rt+Nt*1.73,Ft=bt*(.51+.115*Nt);e(pt+Math.cos(Ct)*.21,Ft,St+Math.sin(Ct)*.21,.56,.052,.18,mt,Ct,B,.12,.19)}}else if(X==="peony"||X==="pavilion")for(let nt=0;nt<10;nt++){let rt=2.399*nt,xt=.45+.21*nt,pt=T+Math.cos(rt)*xt,St=U+Math.sin(rt)*xt*.67;e(pt,.24,St,.47,.45,.39,mt,rt,B),G(pt,St,.52+nt%3*.07,.23)}if(X!=="pond")for(let nt of[-1,1]){let rt=T+nt*2.85,xt=U+1.93;n(rt,.24,xt,.29,.45,W),n(rt,.45,xt,.34,.11,E),G(rt,xt,.79,.27)}}for(let[T,U]of De.rockeries.entries()){let X=T%3===0?M:E;e(U.x,U.h*.42,U.z,U.r,U.h,U.r*.82,X,T*1.12,B,.19,.15);for(let $=0;$<3;$++){let nt=T+$*2.39,rt=U.r*($*.16+.32);e(U.x+Math.cos(nt)*U.r*.48,U.h*(.19+$*.105),U.z+Math.sin(nt)*U.r*.42,rt,U.h*(.47+$*.055),rt*.77,X,nt,B,.17,-.28)}}for(let[T,U]of De.trees.entries())if(S.push([U.x,U.z,4.35*U.s+T%5*.24,T]),T%4===0)for(let X=0;X<3;X++){let $=X*2.39+T,nt=.37+X*.29;e(U.x+Math.cos($)*1.24,.15+nt*.21,U.z+Math.sin($)*1.24,nt,.29+nt*.3,nt*.82,E,$,B,.19,.12)}for(let[T,U]of De.lanterns)t(T,.11,U,.41,.21,.41,E),n(T,1.05,U,.061,1.9,J),t(T,2.03,U,.27,.39,.27,se),t(T,2.255,U,.39,.085,.38,tt),t(T,1.802,U,.34,.068,.34,J);let Pt=[];for(let T of De.water){let{b:U,id:X}=T,$=U.x1-U.x0,nt=U.z1-U.z0,rt=(U.x0+U.x1)/2,xt=(U.z0+U.z1)/2;if(X.endsWith(":pond")){let pt=$/2,St=nt/2;Bt([U],[],-.57,Et),Pt.push(v(P,{x:rt,z:xt,rx:pt,rz:St,y:-.18,clusters:[[-pt*.65,-St*.54,.76,0],[pt*.48,St*.5,.69,1]],lanes:[[0,0,pt*.57,St*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[bt,Nt,Ct,Ft]of[[U.x0,U.z0,U.x1,U.z0],[U.x0,U.z1,U.x1,U.z1],[U.x0,U.z0,U.x0,U.z1],[U.x1,U.z0,U.x1,U.z1]])Rt(bt,Nt,Ct,Ft,.13,.24,-.05,M)}else if(Bt([U],[],-.34,Et),X==="bridges")for(let pt of[U.z0,U.z1])Rt(U.x0,pt,U.x1,pt,.38,.32,-.28,E)}for(let[T,U,X,$]of De.borderWater){let nt=T===X,rt=nt?183:162;nt?(Rt(T,U,X,rt-2.38,.29,.45,-.04,E),Rt(X,rt+2.38,X,$,.29,.45,-.04,E)):(Rt(T,U,rt-2.38,$,.29,.45,-.04,E),Rt(rt+2.38,$,X,$,.29,.45,-.04,E))}let{x0:ct,x1:qt,z0:Mt,z1:ut}=De.playable;for(let[T,U,X,$]of[[ct,Mt,qt,Mt],[qt,Mt,qt,ut],[ct,ut,qt,ut],[ct,Mt,ct,ut]]){Rt(T,U,X,$,.47,.59,-.04,E);let nt=Math.ceil(Math.hypot(X-T,$-U)/8);for(let rt=0;rt<=nt;rt++){let xt=rt/nt,pt=T+(X-T)*xt,St=U+($-U)*xt;t(pt,.33,St,.52,.73,.52,M)}Rt(T,U,X,$,.095,.24,.68,M)}for(let{b:T,axis:U,overMoat:X,id:$}of De.bridges){let nt=(T.x0+T.x1)/2,rt=(T.z0+T.z1)/2,xt=T.x1-T.x0,pt=T.z1-T.z0;t(nt,-.17,rt,xt,.36,pt,E),Bt([T],[],.023,F);for(let St of[-1,1])if(U==="z"){let bt=nt+St*(xt*.5-.14),Nt=$.startsWith("golden-water-");Rt(bt,T.z0,bt,T.z1,Nt?.145:.12,Nt?.24:.17,.57,M),Nt&&Rt(bt,T.z0,bt,T.z1,.16,.28,.05,$t);let Ct=X?Math.ceil(pt/2.5):Nt?11:7;for(let Ft=0;Ft<Ct;Ft++){let Zt=T.z0+(Ft+.5)*pt/Ct;t(bt,.287,Zt,Nt?.26:.22,.58,Nt?.24:.22,M),Nt&&(t(bt,.695,Zt,.3,.15,.29,M),(Ft===0||Ft===Ct-1)&&(t(bt,.52,Zt,.39,1.05,.4,E),n(bt,1.1,Zt,.18,.2,M)))}}else{let bt=rt+St*(pt*.5-.13);Rt(T.x0,bt,T.x1,bt,.12,.17,.57,M);let Nt=X?Math.ceil(xt/2.5):7;for(let Ct=0;Ct<Nt;Ct++)t(T.x0+(Ct+.5)*xt/Nt,.28,bt,.22,.57,.22,M)}}return Pt}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vl="177";var up=0,ju=1,dp=2;var Qu=1,Ml=2,Wi=3,ss=0,Yn=1,fn=2,as=0,Ks=1,io=2,td=3,ed=4,fp=5,As=100,pp=101,mp=102,gp=103,xp=104,_p=200,yp=201,vp=202,Mp=203,Gc=204,Hc=205,Sp=206,bp=207,wp=208,Ep=209,Tp=210,Ap=211,Cp=212,Rp=213,Ip=214,Sl=0,bl=1,wl=2,js=3,El=4,Tl=5,Al=6,Cl=7,nd=0,Pp=1,Lp=2,cs=0,Dp=1,Up=2,zp=3,Rl=4,Np=5,Fp=6,Op=7;var id=300,or=301,ar=302,so=303,Il=304,Ia=306,yi=1e3,Ts=1001,Wc=1002,jn=1003,Bp=1004;var Pa=1005;var Di=1006,Pl=1007;var Xi=1008;var Ni=1009,sd=1010,rd=1011,ro=1012,Ll=1013,zs=1014,Fi=1015,oo=1016,Dl=1017,Ul=1018,ao=1020,od=35902,ad=1021,cd=1022,Si=1023,Yr=1026,co=1027,zl=1028,Nl=1029,ld=1030,Fl=1031;var Ol=1033,La=33776,Da=33777,Ua=33778,za=33779,Bl=35840,kl=35841,Vl=35842,Gl=35843,Hl=36196,Wl=37492,Xl=37496,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,jl=37814,Ql=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,Na=36492,oh=36494,ah=36495,hd=36283,ch=36284,lh=36285,hh=36286;var ta=2300,Xc=2301,Vc=2302,ku=2400,Vu=2401,Gu=2402;var kp=3200,Vp=3201;var ud=0,Gp=1,ls="",Qe="srgb",Qs="srgb-linear",ea="linear",Ye="srgb";var $s=7680;var Hu=519,Hp=512,Wp=513,Xp=514,dd=515,qp=516,Yp=517,Zp=518,Jp=519,Wu=35044;var fd="300 es",ki=2e3,na=2001;var rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var du=Math.PI/180,qc=180/Math.PI;function lo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Y0(i,t){return(i%t+t)%t}function fu(i,t,e){return(1-e)*i+e*t}function Ho(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},os=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],_=r[o+2],b=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=_,t[e+3]=b;return}if(d!==b||c!==p||l!==f||u!==_){let g=1-a,m=c*p+l*f+u*_+d*b,P=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let B=Math.sqrt(v),I=Math.atan2(B,m*P);g=Math.sin(g*I)/B,a=Math.sin(a*I)/B}let S=a*P;if(c=c*g+p*S,l=l*g+f*S,u=u*g+_*S,d=d*g+b*S,g===1-a){let B=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=B,l*=B,u*=B,d*=B}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],p=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+u*d+c*f-l*p,t[e+1]=c*_+u*p+l*d-a*f,t[e+2]=l*_+u*f+a*p-c*d,t[e+3]=u*_-a*d-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),p=c(n/2),f=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=p*u*d+l*f*_,this._y=l*f*d-p*u*_,this._z=l*u*_+p*f*d,this._w=l*u*d-p*f*_;break;case"YXZ":this._x=p*u*d+l*f*_,this._y=l*f*d-p*u*_,this._z=l*u*_-p*f*d,this._w=l*u*d+p*f*_;break;case"ZXY":this._x=p*u*d-l*f*_,this._y=l*f*d+p*u*_,this._z=l*u*_+p*f*d,this._w=l*u*d-p*f*_;break;case"ZYX":this._x=p*u*d-l*f*_,this._y=l*f*d+p*u*_,this._z=l*u*_-p*f*d,this._w=l*u*d+p*f*_;break;case"YZX":this._x=p*u*d+l*f*_,this._y=l*f*d+p*u*_,this._z=l*u*_-p*f*d,this._w=l*u*d-p*f*_;break;case"XZY":this._x=p*u*d-l*f*_,this._y=l*f*d-p*u*_,this._z=l*u*_+p*f*d,this._w=l*u*d+p*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new q,Of=new os,be=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],p=n[2],f=n[5],_=n[8],b=s[0],g=s[3],m=s[6],P=s[1],v=s[4],S=s[7],B=s[2],I=s[5],z=s[8];return r[0]=o*b+a*P+c*B,r[3]=o*g+a*v+c*I,r[6]=o*m+a*S+c*z,r[1]=l*b+u*P+d*B,r[4]=l*g+u*v+d*I,r[7]=l*m+u*S+d*z,r[2]=p*b+f*P+_*B,r[5]=p*g+f*v+_*I,r[8]=p*m+f*S+_*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,p=a*c-u*r,f=l*r-o*c,_=e*d+n*p+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=d*b,t[1]=(s*l-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=p*b,t[4]=(u*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=f*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mu.makeScale(t,e)),this}rotate(t){return this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mu=new be;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=Zr("canvas");return i.style.display="block",i}var Bf={};function tr(i){i in Bf||(Bf[i]=!0,console.warn(i))}function Kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var kf=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?ea:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:kf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:kf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Be=Z0();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,Yc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=Zr("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $0=0,xu=new q,Fn=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=Di,o=Xi,a=Si,c=Ni,l=i.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=lo(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=id;Fn.DEFAULT_ANISOTROPY=1;var qe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],p=c[1],f=c[5],_=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+b)<.1&&Math.abs(_+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,S=(f+1)/2,B=(m+1)/2,I=(u+p)/4,z=(d+b)/4,F=(_+g)/4;return v>S&&v>B?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=I/n,r=z/n):S>B?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=F/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=z/r,s=F/r),this.set(n,s,r,e),this}let P=Math.sqrt((g-_)*(g-_)+(d-b)*(d-b)+(p-u)*(p-u));return Math.abs(P)<.001&&(P=1),this.x=(g-_)/P,this.y=(d-b)/P,this.z=(p-u)/P,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Fn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends Zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),vc.subVectors(this.max,Wo),Dr.subVectors(t.a,Wo),Ur.subVectors(t.b,Wo),zr.subVectors(t.c,Wo),ys.subVectors(Ur,Dr),vs.subVectors(zr,Ur),qs.subVectors(Dr,zr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-qs.z,qs.y,ys.z,0,-ys.x,vs.z,0,-vs.x,qs.z,0,-qs.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-qs.y,qs.x,0];return!_u(e,Dr,Ur,zr,vc)||(e=[1,0,0,0,1,0,0,0,1],!_u(e,Dr,Ur,zr,vc))?!1:(Mc.crossVectors(ys,vs),e=[Mc.x,Mc.y,Mc.z],_u(e,Dr,Ur,zr,vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new q,new q,new q,new q,new q,new q,new q,new q],Ii=new q,yc=new Gi,Dr=new q,Ur=new q,zr=new q,ys=new q,vs=new q,qs=new q,Wo=new q,vc=new q,Mc=new q,Ys=new q;function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=t.dot(Ys),l=e.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var K0=new Gi,Xo=new q,yu=new q,Cs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):K0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(yu)),this.expandByPoint(Xo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qi=new q,vu=new q,Sc=new q,Ms=new q,Mu=new q,bc=new q,Su=new q,$c=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vu.copy(t).add(e).multiplyScalar(.5),Sc.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(vu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sc),a=Ms.dot(this.direction),c=-Ms.dot(Sc),l=Ms.lengthSq(),u=Math.abs(1-o*o),d,p,f,_;if(u>0)if(d=o*c-a,p=o*a-c,_=r*u,d>=0)if(p>=-_)if(p<=_){let b=1/u;d*=b,p*=b,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-_?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=_?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vu).addScaledVector(Sc,p),f}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){Mu.subVectors(e,t),bc.subVectors(n,t),Su.crossVectors(Mu,bc);let o=this.direction.dot(Su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let c=a*this.direction.dot(bc.crossVectors(Ms,bc));if(c<0)return null;let l=a*this.direction.dot(Mu.cross(Ms));if(l<0||c+l>o)return null;let u=-a*Ms.dot(Su);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,p,f,_,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,p,f,_,b,g)}set(t,e,n,s,r,o,a,c,l,u,d,p,f,_,b,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=p,m[3]=f,m[7]=_,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,f=o*d,_=a*u,b=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+_*l,e[5]=p-b*l,e[9]=-a*c,e[2]=b-p*l,e[6]=_+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,f=c*d,_=l*u,b=l*d;e[0]=p+b*a,e[4]=_*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-_,e[6]=b+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,f=c*d,_=l*u,b=l*d;e[0]=p-b*a,e[4]=-o*d,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*u,e[9]=b-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,f=o*d,_=a*u,b=a*d;e[0]=c*u,e[4]=_*l-f,e[8]=p*l+b,e[1]=c*d,e[5]=b*l+p,e[9]=f*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,_=a*c,b=a*l;e[0]=c*u,e[4]=b-p*d,e[8]=_*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*d+_,e[10]=p-b*d}else if(t.order==="XZY"){let p=o*c,f=o*l,_=a*c,b=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=p*d+b,e[5]=o*u,e[9]=f*d-_,e[2]=_*d-f,e[6]=a*u,e[10]=b*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ss.crossVectors(n,oi),Ss.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ss.crossVectors(n,oi)),Ss.normalize(),wc.crossVectors(oi,Ss),s[0]=Ss.x,s[4]=wc.x,s[8]=oi.x,s[1]=Ss.y,s[5]=wc.y,s[9]=oi.y,s[2]=Ss.z,s[6]=wc.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],p=n[9],f=n[13],_=n[2],b=n[6],g=n[10],m=n[14],P=n[3],v=n[7],S=n[11],B=n[15],I=s[0],z=s[4],F=s[8],E=s[12],M=s[1],V=s[5],j=s[9],J=s[13],tt=s[2],ht=s[6],et=s[10],_t=s[14],it=s[3],yt=s[7],At=s[11],Yt=s[15];return r[0]=o*I+a*M+c*tt+l*it,r[4]=o*z+a*V+c*ht+l*yt,r[8]=o*F+a*j+c*et+l*At,r[12]=o*E+a*J+c*_t+l*Yt,r[1]=u*I+d*M+p*tt+f*it,r[5]=u*z+d*V+p*ht+f*yt,r[9]=u*F+d*j+p*et+f*At,r[13]=u*E+d*J+p*_t+f*Yt,r[2]=_*I+b*M+g*tt+m*it,r[6]=_*z+b*V+g*ht+m*yt,r[10]=_*F+b*j+g*et+m*At,r[14]=_*E+b*J+g*_t+m*Yt,r[3]=P*I+v*M+S*tt+B*it,r[7]=P*z+v*V+S*ht+B*yt,r[11]=P*F+v*j+S*et+B*At,r[15]=P*E+v*J+S*_t+B*Yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],p=t[10],f=t[14],_=t[3],b=t[7],g=t[11],m=t[15];return _*(+r*c*d-s*l*d-r*a*p+n*l*p+s*a*f-n*c*f)+b*(+e*c*f-e*l*p+r*o*p-s*o*f+s*l*u-r*c*u)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*u-n*l*u)+m*(-s*a*u-e*c*d+e*a*p+s*o*d-n*o*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],p=t[10],f=t[11],_=t[12],b=t[13],g=t[14],m=t[15],P=d*g*l-b*p*l+b*c*f-a*g*f-d*c*m+a*p*m,v=_*p*l-u*g*l-_*c*f+o*g*f+u*c*m-o*p*m,S=u*b*l-_*d*l+_*a*f-o*b*f-u*a*m+o*d*m,B=_*d*c-u*b*c-_*a*p+o*b*p+u*a*g-o*d*g,I=e*P+n*v+s*S+r*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=P*z,t[1]=(b*p*r-d*g*r-b*s*f+n*g*f+d*s*m-n*p*m)*z,t[2]=(a*g*r-b*c*r+b*s*l-n*g*l-a*s*m+n*c*m)*z,t[3]=(d*c*r-a*p*r-d*s*l+n*p*l+a*s*f-n*c*f)*z,t[4]=v*z,t[5]=(u*g*r-_*p*r+_*s*f-e*g*f-u*s*m+e*p*m)*z,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*m-e*c*m)*z,t[7]=(o*p*r-u*c*r+u*s*l-e*p*l-o*s*f+e*c*f)*z,t[8]=S*z,t[9]=(_*d*r-u*b*r-_*n*f+e*b*f+u*n*m-e*d*m)*z,t[10]=(o*b*r-_*a*r+_*n*l-e*b*l-o*n*m+e*a*m)*z,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*f-e*a*f)*z,t[12]=B*z,t[13]=(u*b*s-_*d*s+_*n*p-e*b*p-u*n*g+e*d*g)*z,t[14]=(_*a*s-o*b*s-_*n*c+e*b*c+o*n*g-e*a*g)*z,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*p+e*a*p)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,p=r*l,f=r*u,_=r*d,b=o*u,g=o*d,m=a*d,P=c*l,v=c*u,S=c*d,B=n.x,I=n.y,z=n.z;return s[0]=(1-(b+m))*B,s[1]=(f+S)*B,s[2]=(_-v)*B,s[3]=0,s[4]=(f-S)*I,s[5]=(1-(p+m))*I,s[6]=(g+P)*I,s[7]=0,s[8]=(_+v)*z,s[9]=(g-P)*z,s[10]=(1-(p+b))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let l=1/r,u=1/o,d=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ki){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,_;if(a===ki)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===na)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ki){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),p=(e+t)*l,f=(n+s)*u,_,b;if(a===ki)_=(o+r)*d,b=-2*d;else if(a===na)_=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Nr=new q,Pi=new Je,j0=new q(0,0,0),Q0=new q(1,1,1),Ss=new q,wc=new q,oi=new q,Gf=new Je,Hf=new os,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,Wf=new q,Fr=new os,ts=new Je,Ec=new q,qo=new q,eg=new q,ng=new os,Xf=new q(1,0,0),qf=new q(0,1,0),Yf=new q(0,0,1),Zf={type:"added"},ig={type:"removed"},Or={type:"childadded",child:null},bu={type:"childremoved",child:null},yn=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Ui,n=new os,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new be}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(qf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(qf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ec.copy(t):Ec.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(qo,Ec,this.up):ts.lookAt(Ec,qo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(ts),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),Or.child=t,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),bu.child=t,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new q(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new q,es=new q,wu=new q,ns=new q,Br=new q,kr=new q,Jf=new q,Eu=new q,Tu=new q,Au=new q,Cu=new qe,Ru=new qe,Iu=new qe,Es=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),es.subVectors(n,e),wu.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(es),c=Li.dot(wu),l=es.dot(es),u=es.dot(wu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(l*c-a*u)*p,_=(o*u-a*c)*p;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(o,ns.y),c.addScaledVector(a,ns.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cu.setScalar(0),Ru.setScalar(0),Iu.setScalar(0),Cu.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,n),Iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cu,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Iu,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),es.subVectors(t,e),Li.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Li.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),kr.subVectors(r,n),Eu.subVectors(t,n);let c=Br.dot(Eu),l=kr.dot(Eu);if(c<=0&&l<=0)return e.copy(n);Tu.subVectors(t,s);let u=Br.dot(Tu),d=kr.dot(Tu);if(u>=0&&d<=u)return e.copy(s);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Br,o);Au.subVectors(t,r);let f=Br.dot(Au),_=kr.dot(Au);if(_>=0&&f<=_)return e.copy(r);let b=f*l-c*_;if(b<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(kr,a);let g=u*_-f*d;if(g<=0&&d-u>=0&&f-_>=0)return Jf.subVectors(r,s),a=(d-u)/(d-u+(f-_)),e.copy(s).addScaledVector(Jf,a);let m=1/(g+b+p);return o=b*m,a=p*m,e.copy(n).addScaledVector(Br,o).addScaledVector(kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Pu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Y0(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pu(o,r,t+1/3),this.g=Pu(o,r,t),this.b=Pu(o,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=tm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Be.workingToColorSpace(zn.copy(this),t),Math.round(Pe(zn.r*255,0,255))*65536+Math.round(Pe(zn.g*255,0,255))*256+Math.round(Pe(zn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Qe){Be.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Tc);let n=fu(bs.h,Tc.h,e),s=fu(bs.s,Tc.s,e),r=fu(bs.l,Tc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new xe;xe.NAMES=tm;var sg=0,Rs=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=Ks,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Hc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new q,Ac=new Xt,rg=0,Kn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ho(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ho(e,this.array)),e}setX(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ho(e,this.array)),e}setY(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ho(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ho(e,this.array)),e}setW(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),n=$n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),n=$n(n,this.array),s=$n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),n=$n(n,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wu&&(t.usage=this.usage),t}};var ra=class extends Kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends Kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},og=0,_i=new Je,Lu=new yn,Vr=new q,ai=new Gi,Yo=new Gi,wn=new q,dn=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?oa:ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ai.min,Yo.min),ai.expandByPoint(wn),wn.addVectors(ai.max,Yo.max),ai.expandByPoint(wn)):(ai.expandByPoint(Yo.min),ai.expandByPoint(Yo.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(t,l),wn.add(Vr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new q,c[F]=new q;let l=new q,u=new q,d=new q,p=new Xt,f=new Xt,_=new Xt,b=new q,g=new q;function m(F,E,M){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),u.sub(l),d.sub(l),f.sub(p),_.sub(p);let V=1/(f.x*_.y-_.x*f.y);isFinite(V)&&(b.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(V),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(V),a[F].add(b),a[E].add(b),a[M].add(b),c[F].add(g),c[E].add(g),c[M].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let F=0,E=P.length;F<E;++F){let M=P[F],V=M.start,j=M.count;for(let J=V,tt=V+j;J<tt;J+=3)m(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let v=new q,S=new q,B=new q,I=new q;function z(F){B.fromBufferAttribute(s,F),I.copy(B);let E=a[F];v.copy(E),v.sub(B.multiplyScalar(B.dot(E))).normalize(),S.crossVectors(I,E);let V=S.dot(c[F])<0?-1:1;o.setXYZW(F,v.x,v.y,v.z,V)}for(let F=0,E=P.length;F<E;++F){let M=P[F],V=M.start,j=M.count;for(let J=V,tt=V+j;J<tt;J+=3)z(t.getX(J+0)),z(t.getX(J+1)),z(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,d=new q;if(t)for(let p=0,f=t.count;p<f;p+=3){let _=t.getX(p+0),b=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u),f=0,_=0;for(let b=0,g=c.length;b<g;b++){a.isInterleavedBufferAttribute?f=c[b]*a.data.stride+a.offset:f=c[b]*u;for(let m=0;m<u;m++)p[_++]=l[f++]}return new Kn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let p=l[u],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new Je,Zs=new $c,Cc=new Cs,Kf=new q,Rc=new q,Ic=new q,Pc=new q,Du=new q,Lc=new q,jf=new q,Dc=new q,Le=class extends yn{constructor(t=new dn,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Du.fromBufferAttribute(d,t),o?Lc.addScaledVector(Du,u):Lc.addScaledVector(Du.sub(e),u))}e.add(Lc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(Cc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Cc,Kf)===null||Zs.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&($f.copy(r).invert(),Zs.copy(t.ray).applyMatrix4($f),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=p.length;_<b;_++){let g=p[_],m=o[g.materialIndex],P=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=P,B=v;S<B;S+=3){let I=a.getX(S),z=a.getX(S+1),F=a.getX(S+2);s=Uc(this,m,t,n,l,u,d,I,z,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let g=_,m=b;g<m;g+=3){let P=a.getX(g),v=a.getX(g+1),S=a.getX(g+2);s=Uc(this,o,t,n,l,u,d,P,v,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,b=p.length;_<b;_++){let g=p[_],m=o[g.materialIndex],P=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let S=P,B=v;S<B;S+=3){let I=S,z=S+1,F=S+2;s=Uc(this,m,t,n,l,u,d,I,z,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=_,m=b;g<m;g+=3){let P=g,v=g+1,S=g+2;s=Uc(this,o,t,n,l,u,d,P,v,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ag(i,t,e,n,s,r,o,a){let c;if(t.side===Yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ss,a),c===null)return null;Dc.copy(a),Dc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dc);return l<e.near||l>e.far?null:{distance:l,point:Dc.clone(),object:i}}function Uc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Rc),i.getVertexPosition(c,Ic),i.getVertexPosition(l,Pc);let u=ag(i,t,e,n,Rc,Ic,Pc,jf);if(u){let d=new q;Es.getBarycoord(jf,Rc,Ic,Pc,d),s&&(u.uv=Es.getInterpolatedAttribute(s,a,c,l,d,new Xt)),r&&(u.uv1=Es.getInterpolatedAttribute(r,a,c,l,d,new Xt)),o&&(u.normal=Es.getInterpolatedAttribute(o,a,c,l,d,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new q,materialIndex:0};Es.getNormal(Rc,Ic,Pc,p.normal),u.face=p,u.barycoord=d}return u}var Is=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],p=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function _(b,g,m,P,v,S,B,I,z,F,E){let M=S/z,V=B/F,j=S/2,J=B/2,tt=I/2,ht=z+1,et=F+1,_t=0,it=0,yt=new q;for(let At=0;At<et;At++){let Yt=At*V-J;for(let se=0;se<ht;se++){let fe=se*M-j;yt[b]=fe*P,yt[g]=Yt*v,yt[m]=tt,l.push(yt.x,yt.y,yt.z),yt[b]=0,yt[g]=0,yt[m]=I>0?1:-1,u.push(yt.x,yt.y,yt.z),d.push(se/z),d.push(1-At/F),_t+=1}}for(let At=0;At<F;At++)for(let Yt=0;Yt<z;Yt++){let se=p+Yt+ht*At,fe=p+Yt+ht*(At+1),dt=p+(Yt+1)+ht*(At+1),Et=p+(Yt+1)+ht*At;c.push(se,fe,Et),c.push(fe,dt,Et),it+=6}a.addGroup(f,it,E),f+=it,p+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function cg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var em={clone:cr,merge:On},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},aa=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new q,Qf=new Xt,tp=new Xt,Pn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(du*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qc*2*Math.atan(Math.tan(du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,tp),e.subVectors(tp,Qf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(du*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Hr=1,Kc=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Gr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Gr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Gr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(Gr,Hr,t,e);a.layers=this.layers,this.add(a);let c=new Pn(Gr,Hr,t,e);c.layers=this.layers,this.add(c);let l=new Pn(Gr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ca=class extends Fn{constructor(t=[],e=or,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:as});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Di),new Kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Nn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&p>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},la=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ha=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qc=class extends Fn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=jn,u=jn,d,p){super(null,o,a,c,l,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends Kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Je,ep=new Je,zc=[],np=new Gi,dg=new Je,Zo=new Le,Jo=new Cs,Kr=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),np.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Jo.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),ep.multiplyMatrices(n,Wr),Zo.matrixWorld=ep,Zo.raycast(t,zc);for(let o=0,a=zc.length;o<a;o++){let c=zc[o];c.instanceId=r,c.object=this,e.push(c)}zc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qc(new Float32Array(s*this.count),s,this.count,zl,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uu=new q,fg=new q,pg=new be,Bi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uu.subVectors(n,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pg.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Cs,Nc=new q,jr=class{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],p=s[7],f=s[8],_=s[9],b=s[10],g=s[11],m=s[12],P=s[13],v=s[14],S=s[15];if(n[0].setComponents(c-r,p-l,g-f,S-m).normalize(),n[1].setComponents(c+r,p+l,g+f,S+m).normalize(),n[2].setComponents(c+o,p+u,g+_,S+P).normalize(),n[3].setComponents(c-o,p-u,g-_,S-P).normalize(),n[4].setComponents(c-a,p-d,g-b,S-v).normalize(),e===ki)n[5].setComponents(c+a,p+d,g+b,S+v).normalize();else if(e===na)n[5].setComponents(a,d,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nc.x=s.normal.x>0?t.max.x:t.min.x,Nc.y=s.normal.y>0?t.max.y:t.min.y,Nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ci=class extends Fn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends Fn{constructor(t,e,n=zs,s,r,o,a=jn,c=jn,l,u=Yr,d=1){if(u!==Yr&&u!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var fa=class i extends dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new q,u=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qn=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],f=[],_=0,b=[],g=n/2,m=0;P(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(p,3)),this.setAttribute("uv",new we(f,2));function P(){let S=new q,B=new q,I=0,z=(e-t)/n;for(let F=0;F<=r;F++){let E=[],M=F/r,V=M*(e-t)+t;for(let j=0;j<=s;j++){let J=j/s,tt=J*c+a,ht=Math.sin(tt),et=Math.cos(tt);B.x=V*ht,B.y=-M*n+g,B.z=V*et,d.push(B.x,B.y,B.z),S.set(ht,z,et).normalize(),p.push(S.x,S.y,S.z),f.push(J,1-M),E.push(_++)}b.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let M=b[E][F],V=b[E+1][F],j=b[E+1][F+1],J=b[E][F+1];(t>0||E!==0)&&(u.push(M,V,J),I+=3),(e>0||E!==r-1)&&(u.push(V,j,J),I+=3)}l.addGroup(m,I,0),m+=I}function v(S){let B=_,I=new Xt,z=new q,F=0,E=S===!0?t:e,M=S===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,g*M,0),p.push(0,M,0),f.push(.5,.5),_++;let V=_;for(let j=0;j<=s;j++){let tt=j/s*c+a,ht=Math.cos(tt),et=Math.sin(tt);z.x=E*et,z.y=g*M,z.z=E*ht,d.push(z.x,z.y,z.z),p.push(0,M,0),I.x=ht*.5+.5,I.y=et*.5*M+.5,f.push(I.x,I.y),_++}for(let j=0;j<s;j++){let J=B+j,tt=V+j;S===!0?u.push(tt,tt+1,J):u.push(tt+1,tt,J),F+=3}l.addGroup(m,F,S===!0?1:2),m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tl=class i extends dn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let v=new q,S=new q,B=new q;for(let I=0;I<e.length;I+=3)f(e[I+0],v),f(e[I+1],S),f(e[I+2],B),c(v,S,B,P)}function c(P,v,S,B){let I=B+1,z=[];for(let F=0;F<=I;F++){z[F]=[];let E=P.clone().lerp(S,F/I),M=v.clone().lerp(S,F/I),V=I-F;for(let j=0;j<=V;j++)j===0&&F===I?z[F][j]=E:z[F][j]=E.clone().lerp(M,j/V)}for(let F=0;F<I;F++)for(let E=0;E<2*(I-F)-1;E++){let M=Math.floor(E/2);E%2===0?(p(z[F][M+1]),p(z[F+1][M]),p(z[F][M])):(p(z[F][M+1]),p(z[F+1][M+1]),p(z[F+1][M]))}}function l(P){let v=new q;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(P),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function u(){let P=new q;for(let v=0;v<r.length;v+=3){P.x=r[v+0],P.y=r[v+1],P.z=r[v+2];let S=g(P)/2/Math.PI+.5,B=m(P)/Math.PI+.5;o.push(S,1-B)}_(),d()}function d(){for(let P=0;P<o.length;P+=6){let v=o[P+0],S=o[P+2],B=o[P+4],I=Math.max(v,S,B),z=Math.min(v,S,B);I>.9&&z<.1&&(v<.2&&(o[P+0]+=1),S<.2&&(o[P+2]+=1),B<.2&&(o[P+4]+=1))}}function p(P){r.push(P.x,P.y,P.z)}function f(P,v){let S=P*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function _(){let P=new q,v=new q,S=new q,B=new q,I=new Xt,z=new Xt,F=new Xt;for(let E=0,M=0;E<r.length;E+=9,M+=6){P.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),I.set(o[M+0],o[M+1]),z.set(o[M+2],o[M+3]),F.set(o[M+4],o[M+5]),B.copy(P).add(v).add(S).divideScalar(3);let V=g(B);b(I,M+0,P,V),b(z,M+2,v,V),b(F,M+4,S,V)}}function b(P,v,S,B){B<0&&P.x===1&&(o[v]=P.x-1),S.x===0&&S.z===0&&(o[v]=B/2/Math.PI+.5)}function g(P){return Math.atan2(P.z,-P.x)}function m(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],o=[],a=new q,c=new Je;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*d+this.aX,l=p*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fc=new q,zu=new gd,Nu=new gd,Fu=new gd,nl=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),l=Fc);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(u),f);b<1e-4&&(b=1),_<1e-4&&(_=b),g<1e-4&&(g=b),zu.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,_,b,g),Nu.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,_,b,g),Fu.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,_,b,g)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),Nu.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),Fu.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return n.set(zu.calc(c),Nu.calc(c),Fu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ip(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function mg(i,t){let e=1-i;return e*e*t}function gg(i,t){return 2*(1-i)*i*t}function xg(i,t){return i*i*t}function jo(i,t,e,n){return mg(i,t)+gg(i,e)+xg(i,n)}function _g(i,t){let e=1-i;return e*e*e*t}function yg(i,t){let e=1-i;return 3*e*e*i*t}function vg(i,t){return 3*(1-i)*i*i*t}function Mg(i,t){return i*i*i*t}function Qo(i,t,e,n,s){return _g(i,t)+yg(i,e)+vg(i,n)+Mg(i,s)}var pa=class extends li{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qo(t,s.x,r.x,o.x,a.x),Qo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends li{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qo(t,s.x,r.x,o.x,a.x),Qo(t,s.y,r.y,o.y,a.y),Qo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends li{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends li{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends li{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jo(t,s.x,r.x,o.x),jo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends li{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jo(t,s.x,r.x,o.x),jo(t,s.y,r.y,o.y),jo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ip(a,c.x,l.x,u.x,d.x),ip(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},sp=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:nl,CubicBezierCurve:pa,CubicBezierCurve3:il,EllipseCurve:Qr,LineCurve:ma,LineCurve3:sl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:rl,SplineCurve:xa}),ol=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sp[s.type]().fromJSON(s))}return this}},er=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ma(this.currentPoint.clone(),new Xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ga(this.currentPoint.clone(),new Xt(t,e),new Xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new pa(this.currentPoint.clone(),new Xt(t,e),new Xt(n,s),new Xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},to=class extends er{constructor(t){super(t),this.uuid=lo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new er().fromJSON(s))}return this}};function Sg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let p=e;p<s;p+=e){let f=i[p],_=i[p+1];f<a&&(a=f),_<c&&(c=_),f>u&&(u=f),_>d&&(d=_)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return _a(r,o,e,a,c,l,0),o}function nm(i,t,e,n,s){let r;if(s===Og(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=rp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=rp(o/n|0,i[o],i[o+1],r);return r&&eo(r,r.next)&&(va(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||on(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _a(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?wg(i,n,s,r):bg(i)){t.push(c.i,i.i,l.i),va(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Eg(nr(i),t),_a(i,t,e,n,s,r,2)):o===2&&Tg(i,t,e,n,s,r):_a(nr(i),t,e,n,s,r,1);break}}}function bg(i){let t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),p=Math.max(s,r,o),f=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=p&&_.y>=d&&_.y<=f&&Ko(s,a,r,c,o,l,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function wg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,p=o.y,f=Math.min(a,c,l),_=Math.min(u,d,p),b=Math.max(a,c,l),g=Math.max(u,d,p),m=Xu(f,_,t,e,n),P=Xu(b,g,t,e,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=m&&S&&S.z<=P;){if(v.x>=f&&v.x<=b&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Ko(a,u,c,d,l,p,v.x,v.y)&&on(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=f&&S.x<=b&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&Ko(a,u,c,d,l,p,S.x,S.y)&&on(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=b&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Ko(a,u,c,d,l,p,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=P;){if(S.x>=f&&S.x<=b&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&Ko(a,u,c,d,l,p,S.x,S.y)&&on(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Eg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!eo(n,s)&&sm(n,e,e.next,s)&&ya(n,s)&&ya(s,n)&&(t.push(n.i,e.i,s.i),va(e),va(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function Tg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zg(o,a)){let c=rm(o,a);o=nr(o,o.next),c=nr(c,c.next),_a(o,t,e,n,s,r,0),_a(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ag(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=nm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ug(l))}s.sort(Cg);for(let r=0;r<s.length;r++)e=Rg(s[r],e);return e}function Cg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rg(i,t){let e=Ig(i,t);if(!e)return t;let n=rm(e,i);return nr(n,n.next),nr(e,e.next)}function Ig(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(eo(i,e))return e;do{if(eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&im(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ya(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Pg(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Pg(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function Lg(i,t,e,n){let s=i;do s.z===0&&(s.z=Xu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Xu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ug(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function im(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ko(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&im(i,t,e,n,s,r,o,a)}function zg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ng(i,t)&&(ya(i,t)&&ya(t,i)&&Fg(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||eo(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function eo(i,t){return i.x===t.x&&i.y===t.y}function sm(i,t,e,n){let s=Bc(on(i,t,e)),r=Bc(on(i,t,n)),o=Bc(on(e,n,i)),a=Bc(on(e,n,t));return!!(s!==r&&o!==a||s===0&&Oc(i,e,t)||r===0&&Oc(i,n,t)||o===0&&Oc(e,i,n)||a===0&&Oc(e,t,n))}function Oc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bc(i){return i>0?1:i<0?-1:0}function Ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ya(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function Fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rm(i,t){let e=qu(i.i,i.x,i.y),n=qu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rp(i,t,e,n){let s=qu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Yu=class{static triangulate(t,e,n=2){return Sg(t,e,n)}},qr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];op(t),ap(n,t);let o=t.length;e.forEach(op);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ap(n,e[c]);let a=Yu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function op(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ap(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ps=class i extends tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mi=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,p=e/c,f=[],_=[],b=[],g=[];for(let m=0;m<u;m++){let P=m*p-o;for(let v=0;v<l;v++){let S=v*d-r;_.push(S,-P,0),b.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let P=0;P<a;P++){let v=P+l*m,S=P+l*(m+1),B=P+1+l*(m+1),I=P+1+l*m;f.push(v,S,I),f.push(S,B,I)}this.setIndex(f),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(b,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ma=class i extends dn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,p=(e-t)/s,f=new q,_=new Xt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,u.push(_.x,_.y)}d+=p}for(let b=0;b<s;b++){let g=b*(n+1);for(let m=0;m<n;m++){let P=m+g,v=P,S=P+n+1,B=P+n+2,I=P+1;a.push(v,S,I),a.push(S,B,I)}}this.setIndex(a),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sa=class i extends dn{constructor(t=new to([new Xt(0,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(o,2));function l(u){let d=s.length/3,p=u.extractPoints(e),f=p.shape,_=p.holes;qr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=_.length;g<m;g++){let P=_[g];qr.isClockWise(P)===!0&&(_[g]=P.reverse())}let b=qr.triangulateShape(f,_);for(let g=0,m=_.length;g<m;g++){let P=_[g];f=f.concat(P)}for(let g=0,m=f.length;g<m;g++){let P=f[g];s.push(P.x,P.y,0),r.push(0,0,1),o.push(P.x,P.y)}for(let g=0,m=b.length;g<m;g++){let P=b[g],v=P[0]+d,S=P[1]+d,B=P[2]+d;n.push(v,S,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Bg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Hi=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new q,p=new q,f=[],_=[],b=[],g=[];for(let m=0;m<=n;m++){let P=[],v=m/n,S=0;m===0&&o===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let B=0;B<=e;B++){let I=B/e;d.x=-t*Math.cos(s+I*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+I*r)*Math.sin(o+v*a),_.push(d.x,d.y,d.z),p.copy(d).normalize(),b.push(p.x,p.y,p.z),g.push(I+S,1-v),P.push(l++)}u.push(P)}for(let m=0;m<n;m++)for(let P=0;P<e;P++){let v=u[m][P+1],S=u[m][P],B=u[m+1][P],I=u[m+1][P+1];(m!==0||o>0)&&f.push(v,S,I),(m!==n-1||c<Math.PI)&&f.push(S,B,I)}this.setIndex(f),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(b,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ba=class i extends dn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new q,d=new q,p=new q;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let b=_/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(b),d.y=(t+e*Math.cos(g))*Math.sin(b),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(_/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let b=(s+1)*f+_-1,g=(s+1)*(f-1)+_-1,m=(s+1)*(f-1)+_,P=(s+1)*f+_;o.push(b,g,P),o.push(g,m,P)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ir=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var al=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ll=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vu:r=t,a=2*e-n;break;case Gu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vu:o=t,c=2*n-e;break;case Gu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),b=_*_,g=b*_,m=-p*g+2*p*b-p*_,P=(1+p)*g+(-1.5-2*p)*b+(-.5+p)*_+1,v=(-1-f)*g+(1.5+f)*b+.5*_,S=f*g-f*b;for(let B=0;B!==a;++B)r[B]=m*o[u+B]+P*o[l+B]+v*o[c+B]+S*o[d+B];return r}},hl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*u;return r}},ul=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(e,this.TimeBufferType),this.values=kc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Xc:e=this.InterpolantFactoryMethodLinear;break;case Vc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&kg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,p=d-n,f=d+n;for(let _=0;_!==n;++_){let b=e[d+_];if(b!==e[p+_]||b!==e[f+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Xc;var Ls=class extends hi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ta;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="color";var fl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="number";var pl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)os.slerpFlat(r,0,o,l-a,o,l,c);return r}},wa=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends hi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ta;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="vector";var Zu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],_=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}},om=new gl,no=class{constructor(t){this.manager=t!==void 0?t:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var xl=class extends no{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Zu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Zr("img");function c(){u(),Zu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ea=class extends no{constructor(t){super(t)}load(t,e,n,s){let r=new Fn,o=new xl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},rr=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ta=class extends rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ou=new Je,cp=new q,lp=new q,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hp=new Je,$o=new q,Bu=new q,Ju=class extends _l{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$o.setFromMatrixPosition(t.matrixWorld),n.position.copy($o),Bu.copy(n.position),Bu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bu),n.updateMatrixWorld(),s.makeTranslation(-$o.x,-$o.y,-$o.z),hp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp)}},Aa=class extends rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ca=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$u=class extends _l{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ra=class extends rr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var yl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xd="\\[\\]\\.:\\/",Vg=new RegExp("["+xd+"]","g"),_d="[^"+xd+"]",Gg="[^"+xd.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",_d),Wg=/(WCOD+)?/.source.replace("WCOD",Gg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),Yg=new RegExp("^"+Hg+Wg+Xg+qg+"$"),Zg=["material","materials","bones","map"],Ku=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=Yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Ku;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);function yd(i,t,e,n){let s=Jg(n);switch(e){case ad:return i*t;case zl:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case ld:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case Si:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Gl:return Math.max(i,16)*Math.max(t,8)/4;case Bl:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hd:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lh:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(i){switch(i){case Ni:case sd:return{byteLength:1,components:1};case ro:case rd:case oo:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case zs:case Ll:case Fi:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Im(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $g(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,_)=>f.start-_.start);let p=0;for(let f=1;f<d.length;f++){let _=d[p],b=d[f];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++p,d[p]=b)}d.length=p+1;for(let f=0,_=d.length;f<_;f++){let b=d[f];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,s1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,J1=`struct PhysicalMaterial {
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
}`,$1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Kg,alphahash_pars_fragment:jg,alphamap_fragment:Qg,alphamap_pars_fragment:t1,alphatest_fragment:e1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:s1,batching_pars_vertex:r1,batching_vertex:o1,begin_vertex:a1,beginnormal_vertex:c1,bsdfs:l1,iridescence_fragment:h1,bumpmap_pars_fragment:u1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:x1,color_pars_vertex:_1,color_vertex:y1,common:v1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:S1,displacementmap_pars_vertex:b1,displacementmap_vertex:w1,emissivemap_fragment:E1,emissivemap_pars_fragment:T1,colorspace_fragment:A1,colorspace_pars_fragment:C1,envmap_fragment:R1,envmap_common_pars_fragment:I1,envmap_pars_fragment:P1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:H1,envmap_vertex:D1,fog_vertex:U1,fog_pars_vertex:z1,fog_fragment:N1,fog_pars_fragment:F1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:V1,lights_pars_begin:G1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:q1,lights_phong_pars_fragment:Y1,lights_physical_fragment:Z1,lights_physical_pars_fragment:J1,lights_fragment_begin:$1,lights_fragment_maps:K1,lights_fragment_end:j1,logdepthbuf_fragment:Q1,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:wx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Ux,shadowmask_pars_fragment:zx,skinbase_vertex:Nx,skinning_pars_vertex:Fx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:kx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Hx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:t_,cube_frag:e_,depth_vert:n_,depth_frag:i_,distanceRGBA_vert:s_,distanceRGBA_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:c_,linedashed_frag:l_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:d_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:y_,meshphysical_vert:v_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:w_,points_frag:E_,shadow_vert:T_,shadow_frag:A_,sprite_vert:C_,sprite_frag:R_},zt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},qi={basic:{uniforms:On([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:On([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:On([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:On([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:On([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:On([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:On([zt.points,zt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:On([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:On([zt.common,zt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:On([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:On([zt.sprite,zt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:On([zt.common,zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:On([zt.lights,zt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};qi.physical={uniforms:On([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var uh={r:0,b:0,g:0},lr=new Ui,I_=new Je;function P_(i,t,e,n,s,r,o){let a=new xe(0),c=r===!0?0:1,l,u,d=null,p=0,f=null;function _(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?e:t).get(S)),S}function b(v){let S=!1,B=_(v);B===null?m(a,c):B&&B.isColor&&(m(B,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,S){let B=_(S);B&&(B.isCubeTexture||B.mapping===Ia)?(u===void 0&&(u=new Le(new Is(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:cr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,z,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(S.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(lr)),u.material.toneMapped=Be.getTransfer(B.colorSpace)!==Ye,(d!==B||p!==B.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=B,p=B.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new Le(new Mi(2,2),new zi({name:"BackgroundMaterial",uniforms:cr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Be.getTransfer(B.colorSpace)!==Ye,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(d!==B||p!==B.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=B,p=B.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(uh,md(i)),n.buffers.color.setClear(uh.r,uh.g,uh.b,S,o)}function P(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:b,addToRenderList:g,dispose:P}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,V,j,J,tt){let ht=!1,et=d(J,j,V);r!==et&&(r=et,l(r.object)),ht=f(M,J,j,tt),ht&&_(M,J,j,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,S(M,V,j,J),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,V,j){let J=j.wireframe===!0,tt=n[M.id];tt===void 0&&(tt={},n[M.id]=tt);let ht=tt[V.id];ht===void 0&&(ht={},tt[V.id]=ht);let et=ht[J];return et===void 0&&(et=p(c()),ht[J]=et),et}function p(M){let V=[],j=[],J=[];for(let tt=0;tt<e;tt++)V[tt]=0,j[tt]=0,J[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:j,attributeDivisors:J,object:M,attributes:{},index:null}}function f(M,V,j,J){let tt=r.attributes,ht=V.attributes,et=0,_t=j.getAttributes();for(let it in _t)if(_t[it].location>=0){let At=tt[it],Yt=ht[it];if(Yt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(Yt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(Yt=M.instanceColor)),At===void 0||At.attribute!==Yt||Yt&&At.data!==Yt.data)return!0;et++}return r.attributesNum!==et||r.index!==J}function _(M,V,j,J){let tt={},ht=V.attributes,et=0,_t=j.getAttributes();for(let it in _t)if(_t[it].location>=0){let At=ht[it];At===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(At=M.instanceColor));let Yt={};Yt.attribute=At,At&&At.data&&(Yt.data=At.data),tt[it]=Yt,et++}r.attributes=tt,r.attributesNum=et,r.index=J}function b(){let M=r.newAttributes;for(let V=0,j=M.length;V<j;V++)M[V]=0}function g(M){m(M,0)}function m(M,V){let j=r.newAttributes,J=r.enabledAttributes,tt=r.attributeDivisors;j[M]=1,J[M]===0&&(i.enableVertexAttribArray(M),J[M]=1),tt[M]!==V&&(i.vertexAttribDivisor(M,V),tt[M]=V)}function P(){let M=r.newAttributes,V=r.enabledAttributes;for(let j=0,J=V.length;j<J;j++)V[j]!==M[j]&&(i.disableVertexAttribArray(j),V[j]=0)}function v(M,V,j,J,tt,ht,et){et===!0?i.vertexAttribIPointer(M,V,j,tt,ht):i.vertexAttribPointer(M,V,j,J,tt,ht)}function S(M,V,j,J){b();let tt=J.attributes,ht=j.getAttributes(),et=V.defaultAttributeValues;for(let _t in ht){let it=ht[_t];if(it.location>=0){let yt=tt[_t];if(yt===void 0&&(_t==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),_t==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),yt!==void 0){let At=yt.normalized,Yt=yt.itemSize,se=t.get(yt);if(se===void 0)continue;let fe=se.buffer,dt=se.type,Et=se.bytesPerElement,Bt=dt===i.INT||dt===i.UNSIGNED_INT||yt.gpuType===Ll;if(yt.isInterleavedBufferAttribute){let Ut=yt.data,ie=Ut.stride,Ae=yt.offset;if(Ut.isInstancedInterleavedBuffer){for(let Rt=0;Rt<it.locationSize;Rt++)m(it.location+Rt,Ut.meshPerAttribute);M.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Rt=0;Rt<it.locationSize;Rt++)g(it.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Rt=0;Rt<it.locationSize;Rt++)v(it.location+Rt,Yt/it.locationSize,dt,At,ie*Et,(Ae+Yt/it.locationSize*Rt)*Et,Bt)}else{if(yt.isInstancedBufferAttribute){for(let Ut=0;Ut<it.locationSize;Ut++)m(it.location+Ut,yt.meshPerAttribute);M.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ut=0;Ut<it.locationSize;Ut++)g(it.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Ut=0;Ut<it.locationSize;Ut++)v(it.location+Ut,Yt/it.locationSize,dt,At,Yt*Et,Yt/it.locationSize*Ut*Et,Bt)}}else if(et!==void 0){let At=et[_t];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(it.location,At);break;case 3:i.vertexAttrib3fv(it.location,At);break;case 4:i.vertexAttrib4fv(it.location,At);break;default:i.vertexAttrib1fv(it.location,At)}}}}P()}function B(){F();for(let M in n){let V=n[M];for(let j in V){let J=V[j];for(let tt in J)u(J[tt].object),delete J[tt];delete V[j]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let V=n[M.id];for(let j in V){let J=V[j];for(let tt in J)u(J[tt].object),delete J[tt];delete V[j]}delete n[M.id]}function z(M){for(let V in n){let j=n[V];if(j[M.id]===void 0)continue;let J=j[M.id];for(let tt in J)u(J[tt].object),delete J[tt];delete j[M.id]}}function F(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:g,disableUnusedAttributes:P}}function D_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let _=0;_<d;_++)f+=u[_];e.update(f,n,1)}function c(l,u,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)o(l[_],u[_],p[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,d);let _=0;for(let b=0;b<d;b++)_+=u[b]*p[b];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function U_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(z){return!(z!==Si&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){let F=z===oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Ni&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Fi&&!F)}function c(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:P,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:B,maxSamples:I}}function z_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bi,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,f){let _=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):l();else{let P=r?0:n,v=P*4,S=m.clippingState||null;c.value=S,S=u(_,p,v,f);for(let B=0;B!==v;++B)S[B]=e[B];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=P}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,f,_){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,_!==!0||g===null){let m=f+b*4,P=p.matrixWorldInverse;a.getNormalMatrix(P),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,S=f;v!==b;++v,S+=4)o.copy(d[v]).applyMatrix4(P,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function N_(i){let t=new WeakMap;function e(o,a){return a===so?o.mapping=or:a===Il&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===so||a===Il)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var uo=4,am=[.125,.215,.35,.446,.526,.582],dr=20,vd=new Ca,cm=new xe,Md=null,Sd=0,bd=0,wd=!1,ur=(1+Math.sqrt(5))/2,ho=1/ur,lm=[new q(-ur,ho,0),new q(ur,ho,0),new q(-ho,0,ur),new q(ho,0,ur),new q(0,ur,-ho),new q(0,ur,ho),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],F_=new q,ph=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=F_}=r;Md=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Md,Sd,bd),this._renderer.xr.enabled=wd,t.scissorTest=!1,dh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Md=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:oo,format:Si,colorSpace:Qs,depthBuffer:!1},s=hm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O_(r)),this._blurMaterial=B_(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,vd)}_sceneToCubeUV(t,e,n,s,r){let c=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(cm),d.toneMapping=cs,d.autoClear=!1;let _=new vi({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),b=new Le(new Is,_),g=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,g=!0):(_.color.copy(cm),g=!0);for(let P=0;P<6;P++){let v=P%3;v===0?(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[P],r.y,r.z)):v===1?(c.up.set(0,0,l[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[P],r.z)):(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[P]));let S=this._cubeSize;dh(s,v*S,P>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(b,c),d.render(t,c)}b.geometry.dispose(),b.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=um());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;dh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lm[(s-r-1)%lm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Le(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),b=r/_,g=isFinite(r)?1+Math.floor(u*b):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let m=[],P=0;for(let z=0;z<dr;++z){let F=z/b,E=Math.exp(-F*F/2);m.push(E),z===0?P+=E:z<g&&(P+=2*E)}for(let z=0;z<m.length;z++)m[z]=m[z]/P;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=_,p.mipInt.value=v-n;let S=this._sizeLods[s],B=3*S*(s>v-uo?s-v+uo:0),I=4*(this._cubeSize-S);dh(e,B,I,3*S,2*S),c.setRenderTarget(e),c.render(d,vd)}};function O_(i){let t=[],e=[],n=[],s=i,r=i-uo+1+am.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-uo?c=am[o-i+uo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,_=6,b=3,g=2,m=1,P=new Float32Array(b*_*f),v=new Float32Array(g*_*f),S=new Float32Array(m*_*f);for(let I=0;I<f;I++){let z=I%3*2/3-1,F=I>2?0:-1,E=[z,F,0,z+2/3,F,0,z+2/3,F+1,0,z,F,0,z+2/3,F+1,0,z,F+1,0];P.set(E,b*_*I),v.set(p,g*_*I);let M=[I,I,I,I,I,I];S.set(M,m*_*I)}let B=new dn;B.setAttribute("position",new Kn(P,b)),B.setAttribute("uv",new Kn(v,g)),B.setAttribute("faceIndex",new Kn(S,m)),t.push(B),s>uo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hm(i,t,e){let n=new Vi(i,t,e);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function B_(i,t,e){let n=new Float32Array(dr),s=new q(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function um(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function dm(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Ud(){return`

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
	`}function k_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===so||c===Il,u=c===or||c===ar;if(l||u){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new ph(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new ph(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function V_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function l(d){let p=[],f=d.index,_=d.attributes.position,b=0;if(f!==null){let P=f.array;b=f.version;for(let v=0,S=P.length;v<S;v+=3){let B=P[v+0],I=P[v+1],z=P[v+2];p.push(B,I,I,z,z,B)}}else if(_!==void 0){let P=_.array;b=_.version;for(let v=0,S=P.length/3-1;v<S;v+=3){let B=v+0,I=v+1,z=v+2;p.push(B,I,I,z,z,B)}}else return;let g=new(pd(p)?oa:ra)(p,1);g.version=b;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function u(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function H_(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function l(p,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,p*o,_),e.update(f,n,_))}function u(p,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,_);let g=0;for(let m=0;m<_;m++)g+=f[m];e.update(g,n,1)}function d(p,f,_,b){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)l(p[m]/o,f[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,b,0,_);let m=0;for(let P=0;P<_;P++)m+=f[P]*b[P];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function W_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,t,e){let n=new WeakMap,s=new qe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let E=function(){z.dispose(),n.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],v=0;f===!0&&(v=1),_===!0&&(v=2),b===!0&&(v=3);let S=a.attributes.position.count*v,B=1;S>t.maxTextureSize&&(B=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let I=new Float32Array(S*B*4*d),z=new ia(I,S,B,d);z.type=Fi,z.needsUpdate=!0;let F=v*4;for(let M=0;M<d;M++){let V=g[M],j=m[M],J=P[M],tt=S*B*4*M;for(let ht=0;ht<V.count;ht++){let et=ht*F;f===!0&&(s.fromBufferAttribute(V,ht),I[tt+et+0]=s.x,I[tt+et+1]=s.y,I[tt+et+2]=s.z,I[tt+et+3]=0),_===!0&&(s.fromBufferAttribute(j,ht),I[tt+et+4]=s.x,I[tt+et+5]=s.y,I[tt+et+6]=s.z,I[tt+et+7]=0),b===!0&&(s.fromBufferAttribute(J,ht),I[tt+et+8]=s.x,I[tt+et+9]=s.y,I[tt+et+10]=s.z,I[tt+et+11]=J.itemSize===4?s.w:1)}}p={count:d,texture:z,size:new Xt(S,B)},n.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function q_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Pm=new Fn,fm=new da(1,1),Lm=new ia,Dm=new Jc,Um=new ca,pm=[],mm=[],gm=new Float32Array(16),xm=new Float32Array(9),_m=new Float32Array(4);function po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pm[s];if(r===void 0&&(r=new Float32Array(s),pm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gh(i,t){let e=mm[t];e===void 0&&(e=new Int32Array(t),mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;_m.set(n),i.uniformMatrix2fv(this.addr,!1,_m),Mn(e,n)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;xm.set(n),i.uniformMatrix3fv(this.addr,!1,xm),Mn(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;gm.set(n),i.uniformMatrix4fv(this.addr,!1,gm),Mn(e,n)}}function ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fm.compareFunction=dd,r=fm):r=Pm,e.setTexture2D(t||r,s)}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dm,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Um,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lm,s)}function dy(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return $_;case 35674:return K_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(i,t){i.uniform1fv(this.addr,t)}function py(i,t){let e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function my(i,t){let e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function gy(i,t){let e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function xy(i,t){let e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _y(i,t){let e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){let e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vy(i,t){i.uniform1iv(this.addr,t)}function My(i,t){i.uniform2iv(this.addr,t)}function Sy(i,t){i.uniform3iv(this.addr,t)}function by(i,t){i.uniform4iv(this.addr,t)}function wy(i,t){i.uniform1uiv(this.addr,t)}function Ey(i,t){i.uniform2uiv(this.addr,t)}function Ty(i,t){i.uniform3uiv(this.addr,t)}function Ay(i,t){i.uniform4uiv(this.addr,t)}function Cy(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Pm,r[o])}function Ry(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dm,r[o])}function Iy(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Um,r[o])}function Py(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lm,r[o])}function Ly(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return _y;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return by;case 5125:return wy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Py}}var Td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},Ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},Cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function ym(i,t){i.seq.push(t),i.map[t.id]=t}function Dy(i,t,e){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ym(e,l===void 0?new Td(a,i,t):new Ad(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Cd(a),ym(e,d)),e=d}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uy=37297,zy=0;function Ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mm=new be;function Fy(i){Be._getMatrix(Mm,Be.workingColorSpace,i);let t=`mat3( ${Mm.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ny(i.getShaderSource(t),o)}else return s}function Oy(i,t){let e=Fy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function By(i,t){let e;switch(t){case Dp:e="Linear";break;case Up:e="Reinhard";break;case zp:e="Cineon";break;case Rl:e="ACESFilmic";break;case Fp:e="AgX";break;case Op:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fh=new q;function ky(){Be.getLuminanceCoefficients(fh);let i=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Gy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fa(i){return i!==""}function bm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(i){return i.replace(Wy,qy)}var Xy=new Map;function qy(i,t){let e=Te[t];if(e===void 0){let n=Xy.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rd(e)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(i){return i.replace(Yy,Zy)}function Zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function $y(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case Ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ky(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ar:t="ENVMAP_MODE_REFRACTION";break}return t}function jy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Pp:t="ENVMAP_BLENDING_MIX";break;case Lp:t="ENVMAP_BLENDING_ADD";break}return t}function Qy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function tv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jy(e),l=$y(e),u=Ky(e),d=jy(e),p=Qy(e),f=Vy(e),_=Gy(r),b=s.createProgram(),g,m,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Fa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(g=[Tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[Tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?Te.tonemapping_pars_fragment:"",e.toneMapping!==cs?By("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),o=Rd(o),o=bm(o,e),o=wm(o,e),a=Rd(a),a=bm(a,e),a=wm(a,e),o=Em(o),a=Em(a),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=P+g+o,S=P+m+a,B=vm(s,s.VERTEX_SHADER,v),I=vm(s,s.FRAGMENT_SHADER,S);s.attachShader(b,B),s.attachShader(b,I),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function z(V){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(b).trim(),J=s.getShaderInfoLog(B).trim(),tt=s.getShaderInfoLog(I).trim(),ht=!0,et=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ht=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,B,I);else{let _t=Sm(s,B,"vertex"),it=Sm(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+j+`
`+_t+`
`+it)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(J===""||tt==="")&&(et=!1);et&&(V.diagnostics={runnable:ht,programLog:j,vertexShader:{log:J,prefix:g},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(B),s.deleteShader(I),F=new fo(s,b),E=Hy(s,b)}let F;this.getUniforms=function(){return F===void 0&&z(this),F};let E;this.getAttributes=function(){return E===void 0&&z(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,Uy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zy++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=I,this}var ev=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pd(t),e.set(t,n)),n}},Pd=class{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}};function nv(i,t,e,n,s,r,o){let a=new sa,c=new Id,l=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,M,V,j,J){let tt=j.fog,ht=J.geometry,et=E.isMeshStandardMaterial?j.environment:null,_t=(E.isMeshStandardMaterial?e:t).get(E.envMap||et),it=_t&&_t.mapping===Ia?_t.image.height:null,yt=_[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let At=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Yt=At!==void 0?At.length:0,se=0;ht.morphAttributes.position!==void 0&&(se=1),ht.morphAttributes.normal!==void 0&&(se=2),ht.morphAttributes.color!==void 0&&(se=3);let fe,dt,Et,Bt;if(yt){let $=qi[yt];fe=$.vertexShader,dt=$.fragmentShader}else fe=E.vertexShader,dt=E.fragmentShader,c.update(E),Et=c.getVertexShaderID(E),Bt=c.getFragmentShaderID(E);let Ut=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Ae=J.isInstancedMesh===!0,Rt=J.isBatchedMesh===!0,Ce=!!E.map,Ue=!!E.matcap,ye=!!_t,H=!!E.aoMap,$e=!!E.lightMap,Re=!!E.bumpMap,ve=!!E.normalMap,Jt=!!E.displacementMap,Vt=!!E.emissiveMap,oe=!!E.metalnessMap,Me=!!E.roughnessMap,Ie=E.anisotropy>0,N=E.clearcoat>0,w=E.dispersion>0,K=E.iridescence>0,ft=E.sheen>0,gt=E.transmission>0,lt=Ie&&!!E.anisotropyMap,Kt=N&&!!E.clearcoatMap,It=N&&!!E.clearcoatNormalMap,$t=N&&!!E.clearcoatRoughnessMap,Qt=K&&!!E.iridescenceMap,vt=K&&!!E.iridescenceThicknessMap,kt=ft&&!!E.sheenColorMap,te=ft&&!!E.sheenRoughnessMap,he=!!E.specularMap,mt=!!E.specularColorMap,W=!!E.specularIntensityMap,G=gt&&!!E.transmissionMap,Pt=gt&&!!E.thicknessMap,ct=!!E.gradientMap,qt=!!E.alphaMap,Mt=E.alphaTest>0,ut=!!E.alphaHash,T=!!E.extensions,U=cs;E.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(U=i.toneMapping);let X={shaderID:yt,shaderType:E.type,shaderName:E.name,vertexShader:fe,fragmentShader:dt,defines:E.defines,customVertexShaderID:Et,customFragmentShaderID:Bt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&J._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&J.instanceColor!==null,instancingMorph:Ae&&J.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:Qs,alphaToCoverage:!!E.alphaToCoverage,map:Ce,matcap:Ue,envMap:ye,envMapMode:ye&&_t.mapping,envMapCubeUVHeight:it,aoMap:H,lightMap:$e,bumpMap:Re,normalMap:ve,displacementMap:p&&Jt,emissiveMap:Vt,normalMapObjectSpace:ve&&E.normalMapType===Gp,normalMapTangentSpace:ve&&E.normalMapType===ud,metalnessMap:oe,roughnessMap:Me,anisotropy:Ie,anisotropyMap:lt,clearcoat:N,clearcoatMap:Kt,clearcoatNormalMap:It,clearcoatRoughnessMap:$t,dispersion:w,iridescence:K,iridescenceMap:Qt,iridescenceThicknessMap:vt,sheen:ft,sheenColorMap:kt,sheenRoughnessMap:te,specularMap:he,specularColorMap:mt,specularIntensityMap:W,transmission:gt,transmissionMap:G,thicknessMap:Pt,gradientMap:ct,opaque:E.transparent===!1&&E.blending===Ks&&E.alphaToCoverage===!1,alphaMap:qt,alphaTest:Mt,alphaHash:ut,combine:E.combine,mapUv:Ce&&b(E.map.channel),aoMapUv:H&&b(E.aoMap.channel),lightMapUv:$e&&b(E.lightMap.channel),bumpMapUv:Re&&b(E.bumpMap.channel),normalMapUv:ve&&b(E.normalMap.channel),displacementMapUv:Jt&&b(E.displacementMap.channel),emissiveMapUv:Vt&&b(E.emissiveMap.channel),metalnessMapUv:oe&&b(E.metalnessMap.channel),roughnessMapUv:Me&&b(E.roughnessMap.channel),anisotropyMapUv:lt&&b(E.anisotropyMap.channel),clearcoatMapUv:Kt&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:It&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:te&&b(E.sheenRoughnessMap.channel),specularMapUv:he&&b(E.specularMap.channel),specularColorMapUv:mt&&b(E.specularColorMap.channel),specularIntensityMapUv:W&&b(E.specularIntensityMap.channel),transmissionMapUv:G&&b(E.transmissionMap.channel),thicknessMapUv:Pt&&b(E.thicknessMap.channel),alphaMapUv:qt&&b(E.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(ve||Ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ht.attributes.uv&&(Ce||qt),fog:!!tt,useFog:E.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ie,skinning:J.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:U,decodeVideoTexture:Ce&&E.map.isVideoTexture===!0&&Be.getTransfer(E.map.colorSpace)===Ye,decodeVideoTextureEmissive:Vt&&E.emissiveMap.isVideoTexture===!0&&Be.getTransfer(E.emissiveMap.colorSpace)===Ye,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===fn,flipSided:E.side===Yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:T&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(T&&E.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return X.vertexUv1s=l.has(1),X.vertexUv2s=l.has(2),X.vertexUv3s=l.has(3),l.clear(),X}function m(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let V in E.defines)M.push(V),M.push(E.defines[V]);return E.isRawShaderMaterial===!1&&(P(M,E),v(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function P(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function v(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function S(E){let M=_[E.type],V;if(M){let j=qi[M];V=em.clone(j.uniforms)}else V=E.uniforms;return V}function B(E,M){let V;for(let j=0,J=u.length;j<J;j++){let tt=u[j];if(tt.cacheKey===M){V=tt,++V.usedTimes;break}}return V===void 0&&(V=new tv(i,M,E,r),u.push(V)),V}function I(E){if(--E.usedTimes===0){let M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function z(E){c.remove(E)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:B,releaseProgram:I,releaseShaderCache:z,programs:u,dispose:F}}function iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,f,_,b,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:p,material:f,groupOrder:_,renderOrder:d.renderOrder,z:b,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=f,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=b,m.group=g),t++,m}function a(d,p,f,_,b,g){let m=o(d,p,f,_,b,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,p,f,_,b,g){let m=o(d,p,f,_,b,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,p){e.length>1&&e.sort(d||sv),n.length>1&&n.sort(p||Am),s.length>1&&s.sort(p||Am)}function u(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cm,i.set(n,[o])):s>=r.length?(o=new Cm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new xe};break;case"SpotLight":e={position:new q,direction:new q,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cv=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new ov,e=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new Je,o=new Je;function a(l){let u=0,d=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,_=0,b=0,g=0,m=0,P=0,v=0,S=0,B=0,I=0,z=0;l.sort(lv);for(let E=0,M=l.length;E<M;E++){let V=l[E],j=V.color,J=V.intensity,tt=V.distance,ht=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=j.r*J,d+=j.g*J,p+=j.b*J;else if(V.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(V.sh.coefficients[et],J);z++}else if(V.isDirectionalLight){let et=t.get(V);if(et.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let _t=V.shadow,it=e.get(V);it.shadowIntensity=_t.intensity,it.shadowBias=_t.bias,it.shadowNormalBias=_t.normalBias,it.shadowRadius=_t.radius,it.shadowMapSize=_t.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=ht,n.directionalShadowMatrix[f]=V.shadow.matrix,P++}n.directional[f]=et,f++}else if(V.isSpotLight){let et=t.get(V);et.position.setFromMatrixPosition(V.matrixWorld),et.color.copy(j).multiplyScalar(J),et.distance=tt,et.coneCos=Math.cos(V.angle),et.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),et.decay=V.decay,n.spot[b]=et;let _t=V.shadow;if(V.map&&(n.spotLightMap[B]=V.map,B++,_t.updateMatrices(V),V.castShadow&&I++),n.spotLightMatrix[b]=_t.matrix,V.castShadow){let it=e.get(V);it.shadowIntensity=_t.intensity,it.shadowBias=_t.bias,it.shadowNormalBias=_t.normalBias,it.shadowRadius=_t.radius,it.shadowMapSize=_t.mapSize,n.spotShadow[b]=it,n.spotShadowMap[b]=ht,S++}b++}else if(V.isRectAreaLight){let et=t.get(V);et.color.copy(j).multiplyScalar(J),et.halfWidth.set(V.width*.5,0,0),et.halfHeight.set(0,V.height*.5,0),n.rectArea[g]=et,g++}else if(V.isPointLight){let et=t.get(V);if(et.color.copy(V.color).multiplyScalar(V.intensity),et.distance=V.distance,et.decay=V.decay,V.castShadow){let _t=V.shadow,it=e.get(V);it.shadowIntensity=_t.intensity,it.shadowBias=_t.bias,it.shadowNormalBias=_t.normalBias,it.shadowRadius=_t.radius,it.shadowMapSize=_t.mapSize,it.shadowCameraNear=_t.camera.near,it.shadowCameraFar=_t.camera.far,n.pointShadow[_]=it,n.pointShadowMap[_]=ht,n.pointShadowMatrix[_]=V.shadow.matrix,v++}n.point[_]=et,_++}else if(V.isHemisphereLight){let et=t.get(V);et.skyColor.copy(V.color).multiplyScalar(J),et.groundColor.copy(V.groundColor).multiplyScalar(J),n.hemi[m]=et,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==f||F.pointLength!==_||F.spotLength!==b||F.rectAreaLength!==g||F.hemiLength!==m||F.numDirectionalShadows!==P||F.numPointShadows!==v||F.numSpotShadows!==S||F.numSpotMaps!==B||F.numLightProbes!==z)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+B-I,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=z,F.directionalLength=f,F.pointLength=_,F.spotLength=b,F.rectAreaLength=g,F.hemiLength=m,F.numDirectionalShadows=P,F.numPointShadows=v,F.numSpotShadows=S,F.numSpotMaps=B,F.numLightProbes=z,n.version=cv++)}function c(l,u){let d=0,p=0,f=0,_=0,b=0,g=u.matrixWorldInverse;for(let m=0,P=l.length;m<P;m++){let v=l[m];if(v.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(v.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),b++}}}return{setup:a,setupView:c,state:n}}function Rm(i){let t=new hv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rm(i),t.set(s,[a])):r>=o.length?(a=new Rm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function pv(i,t,e){let n=new jr,s=new Xt,r=new Xt,o=new qe,a=new al({depthPacking:Vp}),c=new cl,l={},u=e.maxTextureSize,d={[ss]:Yn,[Yn]:ss,[fn]:fn},p=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let _=new dn;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Le(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let m=this.type;this.render=function(I,z,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),j=i.state;j.setBlending(as),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let J=m!==Wi&&this.type===Wi,tt=m===Wi&&this.type!==Wi;for(let ht=0,et=I.length;ht<et;ht++){let _t=I[ht],it=_t.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let yt=it.getFrameExtents();if(s.multiply(yt),r.copy(it.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/yt.x),s.x=r.x*yt.x,it.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/yt.y),s.y=r.y*yt.y,it.mapSize.y=r.y)),it.map===null||J===!0||tt===!0){let Yt=this.type!==Wi?{minFilter:jn,magFilter:jn}:{};it.map!==null&&it.map.dispose(),it.map=new Vi(s.x,s.y,Yt),it.map.texture.name=_t.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();let At=it.getViewportCount();for(let Yt=0;Yt<At;Yt++){let se=it.getViewport(Yt);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),j.viewport(o),it.updateMatrices(_t,Yt),n=it.getFrustum(),S(z,F,it.camera,_t,this.type)}it.isPointLightShadow!==!0&&this.type===Wi&&P(it,F),it.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,M,V)};function P(I,z){let F=t.update(b);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Vi(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(z,null,F,p,b,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(z,null,F,f,b,null)}function v(I,z,F,E){let M=null,V=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)M=V;else if(M=F.isPointLight===!0?c:a,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let j=M.uuid,J=z.uuid,tt=l[j];tt===void 0&&(tt={},l[j]=tt);let ht=tt[J];ht===void 0&&(ht=M.clone(),tt[J]=ht,z.addEventListener("dispose",B)),M=ht}if(M.visible=z.visible,M.wireframe=z.wireframe,E===Wi?M.side=z.shadowSide!==null?z.shadowSide:z.side:M.side=z.shadowSide!==null?z.shadowSide:d[z.side],M.alphaMap=z.alphaMap,M.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,M.map=z.map,M.clipShadows=z.clipShadows,M.clippingPlanes=z.clippingPlanes,M.clipIntersection=z.clipIntersection,M.displacementMap=z.displacementMap,M.displacementScale=z.displacementScale,M.displacementBias=z.displacementBias,M.wireframeLinewidth=z.wireframeLinewidth,M.linewidth=z.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let j=i.properties.get(M);j.light=F}return M}function S(I,z,F,E,M){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Wi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);let J=t.update(I),tt=I.material;if(Array.isArray(tt)){let ht=J.groups;for(let et=0,_t=ht.length;et<_t;et++){let it=ht[et],yt=tt[it.materialIndex];if(yt&&yt.visible){let At=v(I,yt,E,M);I.onBeforeShadow(i,I,z,F,J,At,it),i.renderBufferDirect(F,null,J,At,I,it),I.onAfterShadow(i,I,z,F,J,At,it)}}}else if(tt.visible){let ht=v(I,tt,E,M);I.onBeforeShadow(i,I,z,F,J,ht,null),i.renderBufferDirect(F,null,J,ht,I,null),I.onAfterShadow(i,I,z,F,J,ht,null)}}let j=I.children;for(let J=0,tt=j.length;J<tt;J++)S(j[J],z,F,E,M)}function B(I){I.target.removeEventListener("dispose",B);for(let F in l){let E=l[F],M=I.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var mv={[Sl]:bl,[wl]:Al,[El]:Cl,[js]:Tl,[bl]:Sl,[Al]:wl,[Cl]:El,[Tl]:js};function gv(i,t){function e(){let G=!1,Pt=new qe,ct=null,qt=new qe(0,0,0,0);return{setMask:function(Mt){ct!==Mt&&!G&&(i.colorMask(Mt,Mt,Mt,Mt),ct=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,ut,T,U,X){X===!0&&(Mt*=U,ut*=U,T*=U),Pt.set(Mt,ut,T,U),qt.equals(Pt)===!1&&(i.clearColor(Mt,ut,T,U),qt.copy(Pt))},reset:function(){G=!1,ct=null,qt.set(-1,0,0,0)}}}function n(){let G=!1,Pt=!1,ct=null,qt=null,Mt=null;return{setReversed:function(ut){if(Pt!==ut){let T=t.get("EXT_clip_control");ut?T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT):T.clipControlEXT(T.LOWER_LEFT_EXT,T.NEGATIVE_ONE_TO_ONE_EXT),Pt=ut;let U=Mt;Mt=null,this.setClear(U)}},getReversed:function(){return Pt},setTest:function(ut){ut?Ut(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(ut){ct!==ut&&!G&&(i.depthMask(ut),ct=ut)},setFunc:function(ut){if(Pt&&(ut=mv[ut]),qt!==ut){switch(ut){case Sl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=ut}},setLocked:function(ut){G=ut},setClear:function(ut){Mt!==ut&&(Pt&&(ut=1-ut),i.clearDepth(ut),Mt=ut)},reset:function(){G=!1,ct=null,qt=null,Mt=null,Pt=!1}}}function s(){let G=!1,Pt=null,ct=null,qt=null,Mt=null,ut=null,T=null,U=null,X=null;return{setTest:function($){G||($?Ut(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function($){Pt!==$&&!G&&(i.stencilMask($),Pt=$)},setFunc:function($,nt,rt){(ct!==$||qt!==nt||Mt!==rt)&&(i.stencilFunc($,nt,rt),ct=$,qt=nt,Mt=rt)},setOp:function($,nt,rt){(ut!==$||T!==nt||U!==rt)&&(i.stencilOp($,nt,rt),ut=$,T=nt,U=rt)},setLocked:function($){G=$},setClear:function($){X!==$&&(i.clearStencil($),X=$)},reset:function(){G=!1,Pt=null,ct=null,qt=null,Mt=null,ut=null,T=null,U=null,X=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},p=new WeakMap,f=[],_=null,b=!1,g=null,m=null,P=null,v=null,S=null,B=null,I=null,z=new xe(0,0,0),F=0,E=!1,M=null,V=null,j=null,J=null,tt=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,_t=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(it)[1]),et=_t>=1):it.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),et=_t>=2);let yt=null,At={},Yt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),fe=new qe().fromArray(Yt),dt=new qe().fromArray(se);function Et(G,Pt,ct,qt){let Mt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(G,ut),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let T=0;T<ct;T++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Pt+T,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return ut}let Bt={};Bt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ut(i.DEPTH_TEST),o.setFunc(js),Re(!1),ve(ju),Ut(i.CULL_FACE),H(as);function Ut(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ie(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Ae(G,Pt){return d[G]!==Pt?(i.bindFramebuffer(G,Pt),d[G]=Pt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Pt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Rt(G,Pt){let ct=f,qt=!1;if(G){ct=p.get(Pt),ct===void 0&&(ct=[],p.set(Pt,ct));let Mt=G.textures;if(ct.length!==Mt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,T=Mt.length;ut<T;ut++)ct[ut]=i.COLOR_ATTACHMENT0+ut;ct.length=Mt.length,qt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,qt=!0);qt&&i.drawBuffers(ct)}function Ce(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let Ue={[As]:i.FUNC_ADD,[pp]:i.FUNC_SUBTRACT,[mp]:i.FUNC_REVERSE_SUBTRACT};Ue[gp]=i.MIN,Ue[xp]=i.MAX;let ye={[_p]:i.ZERO,[yp]:i.ONE,[vp]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[Sp]:i.DST_ALPHA,[Mp]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Ep]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[Ap]:i.CONSTANT_COLOR,[Cp]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function H(G,Pt,ct,qt,Mt,ut,T,U,X,$){if(G===as){b===!0&&(ie(i.BLEND),b=!1);return}if(b===!1&&(Ut(i.BLEND),b=!0),G!==fp){if(G!==g||$!==E){if((m!==As||S!==As)&&(i.blendEquation(i.FUNC_ADD),m=As,S=As),$)switch(G){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}P=null,v=null,B=null,I=null,z.set(0,0,0),F=0,g=G,E=$}return}Mt=Mt||Pt,ut=ut||ct,T=T||qt,(Pt!==m||Mt!==S)&&(i.blendEquationSeparate(Ue[Pt],Ue[Mt]),m=Pt,S=Mt),(ct!==P||qt!==v||ut!==B||T!==I)&&(i.blendFuncSeparate(ye[ct],ye[qt],ye[ut],ye[T]),P=ct,v=qt,B=ut,I=T),(U.equals(z)===!1||X!==F)&&(i.blendColor(U.r,U.g,U.b,X),z.copy(U),F=X),g=G,E=!1}function $e(G,Pt){G.side===fn?ie(i.CULL_FACE):Ut(i.CULL_FACE);let ct=G.side===Yn;Pt&&(ct=!ct),Re(ct),G.blending===Ks&&G.transparent===!1?H(as):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let qt=G.stencilWrite;a.setTest(qt),qt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Vt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ut(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function ve(G){G!==up?(Ut(i.CULL_FACE),G!==V&&(G===ju?i.cullFace(i.BACK):G===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),V=G}function Jt(G){G!==j&&(et&&i.lineWidth(G),j=G)}function Vt(G,Pt,ct){G?(Ut(i.POLYGON_OFFSET_FILL),(J!==Pt||tt!==ct)&&(i.polygonOffset(Pt,ct),J=Pt,tt=ct)):ie(i.POLYGON_OFFSET_FILL)}function oe(G){G?Ut(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Me(G){G===void 0&&(G=i.TEXTURE0+ht-1),yt!==G&&(i.activeTexture(G),yt=G)}function Ie(G,Pt,ct){ct===void 0&&(yt===null?ct=i.TEXTURE0+ht-1:ct=yt);let qt=At[ct];qt===void 0&&(qt={type:void 0,texture:void 0},At[ct]=qt),(qt.type!==G||qt.texture!==Pt)&&(yt!==ct&&(i.activeTexture(ct),yt=ct),i.bindTexture(G,Pt||Bt[G]),qt.type=G,qt.texture=Pt)}function N(){let G=At[yt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(G){fe.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),fe.copy(G))}function te(G){dt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),dt.copy(G))}function he(G,Pt){let ct=l.get(Pt);ct===void 0&&(ct=new WeakMap,l.set(Pt,ct));let qt=ct.get(G);qt===void 0&&(qt=i.getUniformBlockIndex(Pt,G.name),ct.set(G,qt))}function mt(G,Pt){let qt=l.get(Pt).get(G);c.get(Pt)!==qt&&(i.uniformBlockBinding(Pt,qt,G.__bindingPointIndex),c.set(Pt,qt))}function W(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},yt=null,At={},d={},p=new WeakMap,f=[],_=null,b=!1,g=null,m=null,P=null,v=null,S=null,B=null,I=null,z=new xe(0,0,0),F=0,E=!1,M=null,V=null,j=null,J=null,tt=null,fe.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ut,disable:ie,bindFramebuffer:Ae,drawBuffers:Rt,useProgram:Ce,setBlending:H,setMaterial:$e,setFlipSided:Re,setCullFace:ve,setLineWidth:Jt,setPolygonOffset:Vt,setScissorTest:oe,activeTexture:Me,bindTexture:Ie,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:K,texImage2D:Qt,texImage3D:vt,updateUBOMapping:he,uniformBlockBinding:mt,texStorage2D:It,texStorage3D:$t,texSubImage2D:ft,texSubImage3D:gt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Kt,scissor:kt,viewport:te,reset:W}}function xv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,w){return f?new OffscreenCanvas(N,w):Zr("canvas")}function b(N,w,K){let ft=1,gt=Ie(N);if((gt.width>K||gt.height>K)&&(ft=K/Math.max(gt.width,gt.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let lt=Math.floor(ft*gt.width),Kt=Math.floor(ft*gt.height);d===void 0&&(d=_(lt,Kt));let It=w?_(lt,Kt):d;return It.width=lt,It.height=Kt,It.getContext("2d").drawImage(N,0,0,lt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+lt+"x"+Kt+")."),It}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,w,K,ft,gt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let lt=w;if(w===i.RED&&(K===i.FLOAT&&(lt=i.R32F),K===i.HALF_FLOAT&&(lt=i.R16F),K===i.UNSIGNED_BYTE&&(lt=i.R8)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.R8UI),K===i.UNSIGNED_SHORT&&(lt=i.R16UI),K===i.UNSIGNED_INT&&(lt=i.R32UI),K===i.BYTE&&(lt=i.R8I),K===i.SHORT&&(lt=i.R16I),K===i.INT&&(lt=i.R32I)),w===i.RG&&(K===i.FLOAT&&(lt=i.RG32F),K===i.HALF_FLOAT&&(lt=i.RG16F),K===i.UNSIGNED_BYTE&&(lt=i.RG8)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RG8UI),K===i.UNSIGNED_SHORT&&(lt=i.RG16UI),K===i.UNSIGNED_INT&&(lt=i.RG32UI),K===i.BYTE&&(lt=i.RG8I),K===i.SHORT&&(lt=i.RG16I),K===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),K===i.UNSIGNED_INT&&(lt=i.RGB32UI),K===i.BYTE&&(lt=i.RGB8I),K===i.SHORT&&(lt=i.RGB16I),K===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),K===i.UNSIGNED_INT&&(lt=i.RGBA32UI),K===i.BYTE&&(lt=i.RGBA8I),K===i.SHORT&&(lt=i.RGBA16I),K===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),w===i.RGBA){let Kt=gt?ea:Be.getTransfer(ft);K===i.FLOAT&&(lt=i.RGBA32F),K===i.HALF_FLOAT&&(lt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(lt=Kt===Ye?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function S(N,w){let K;return N?w===null||w===zs||w===ao?K=i.DEPTH24_STENCIL8:w===Fi?K=i.DEPTH32F_STENCIL8:w===ro&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zs||w===ao?K=i.DEPTH_COMPONENT24:w===Fi?K=i.DEPTH_COMPONENT32F:w===ro&&(K=i.DEPTH_COMPONENT16),K}function B(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==jn&&N.minFilter!==Di?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function I(N){let w=N.target;w.removeEventListener("dispose",I),F(w),w.isVideoTexture&&u.delete(w)}function z(N){let w=N.target;w.removeEventListener("dispose",z),M(w)}function F(N){let w=n.get(N);if(w.__webglInit===void 0)return;let K=N.source,ft=p.get(K);if(ft){let gt=ft[w.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&E(N),Object.keys(ft).length===0&&p.delete(K)}n.remove(N)}function E(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let K=N.source,ft=p.get(K);delete ft[w.__cacheKey],o.memory.textures--}function M(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let gt=0;gt<w.__webglFramebuffer[ft].length;gt++)i.deleteFramebuffer(w.__webglFramebuffer[ft][gt]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=N.textures;for(let ft=0,gt=K.length;ft<gt;ft++){let lt=n.get(K[ft]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(K[ft])}n.remove(N)}let V=0;function j(){V=0}function J(){let N=V;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function tt(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ht(N,w){let K=n.get(N);if(N.isVideoTexture&&oe(N),N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){let ft=N.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(K,N,w);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function et(N,w){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Bt(K,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function _t(N,w){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Bt(K,N,w);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function it(N,w){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Ut(K,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let yt={[yi]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Wc]:i.MIRRORED_REPEAT},At={[jn]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[Pa]:i.NEAREST_MIPMAP_LINEAR,[Di]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Yt={[Hp]:i.NEVER,[Jp]:i.ALWAYS,[Wp]:i.LESS,[dd]:i.LEQUAL,[Xp]:i.EQUAL,[Zp]:i.GEQUAL,[qp]:i.GREATER,[Yp]:i.NOTEQUAL};function se(N,w){if(w.type===Fi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Di||w.magFilter===Pl||w.magFilter===Pa||w.magFilter===Xi||w.minFilter===Di||w.minFilter===Pl||w.minFilter===Pa||w.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,yt[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,yt[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,yt[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,At[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,At[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jn||w.minFilter!==Pa&&w.minFilter!==Xi||w.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function fe(N,w){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",I));let ft=w.source,gt=p.get(ft);gt===void 0&&(gt={},p.set(ft,gt));let lt=tt(w);if(lt!==N.__cacheKey){gt[lt]===void 0&&(gt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),gt[lt].usedTimes++;let Kt=gt[N.__cacheKey];Kt!==void 0&&(gt[N.__cacheKey].usedTimes--,Kt.usedTimes===0&&E(w)),N.__cacheKey=lt,N.__webglTexture=gt[lt].texture}return K}function dt(N,w,K){return Math.floor(Math.floor(N/K)/w)}function Et(N,w,K,ft){let lt=N.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,ft,w.data);else{lt.sort((vt,kt)=>vt.start-kt.start);let Kt=0;for(let vt=1;vt<lt.length;vt++){let kt=lt[Kt],te=lt[vt],he=kt.start+kt.count,mt=dt(te.start,w.width,4),W=dt(kt.start,w.width,4);te.start<=he+1&&mt===W&&dt(te.start+te.count-1,w.width,4)===mt?kt.count=Math.max(kt.count,te.start+te.count-kt.start):(++Kt,lt[Kt]=te)}lt.length=Kt+1;let It=i.getParameter(i.UNPACK_ROW_LENGTH),$t=i.getParameter(i.UNPACK_SKIP_PIXELS),Qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let vt=0,kt=lt.length;vt<kt;vt++){let te=lt[vt],he=Math.floor(te.start/4),mt=Math.ceil(te.count/4),W=he%w.width,G=Math.floor(he/w.width),Pt=mt,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,W),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,W,G,Pt,ct,K,ft,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,It),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,Qt)}}function Bt(N,w,K){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let gt=fe(N,w),lt=w.source;e.bindTexture(ft,N.__webglTexture,i.TEXTURE0+K);let Kt=n.get(lt);if(lt.version!==Kt.__version||gt===!0){e.activeTexture(i.TEXTURE0+K);let It=Be.getPrimaries(Be.workingColorSpace),$t=w.colorSpace===ls?null:Be.getPrimaries(w.colorSpace),Qt=w.colorSpace===ls||It===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let vt=b(w.image,!1,s.maxTextureSize);vt=Me(w,vt);let kt=r.convert(w.format,w.colorSpace),te=r.convert(w.type),he=v(w.internalFormat,kt,te,w.colorSpace,w.isVideoTexture);se(ft,w);let mt,W=w.mipmaps,G=w.isVideoTexture!==!0,Pt=Kt.__version===void 0||gt===!0,ct=lt.dataReady,qt=B(w,vt);if(w.isDepthTexture)he=S(w.format===co,w.type),Pt&&(G?e.texStorage2D(i.TEXTURE_2D,1,he,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,he,vt.width,vt.height,0,kt,te,null));else if(w.isDataTexture)if(W.length>0){G&&Pt&&e.texStorage2D(i.TEXTURE_2D,qt,he,W[0].width,W[0].height);for(let Mt=0,ut=W.length;Mt<ut;Mt++)mt=W[Mt],G?ct&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,mt.width,mt.height,kt,te,mt.data):e.texImage2D(i.TEXTURE_2D,Mt,he,mt.width,mt.height,0,kt,te,mt.data);w.generateMipmaps=!1}else G?(Pt&&e.texStorage2D(i.TEXTURE_2D,qt,he,vt.width,vt.height),ct&&Et(w,vt,kt,te)):e.texImage2D(i.TEXTURE_2D,0,he,vt.width,vt.height,0,kt,te,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,he,W[0].width,W[0].height,vt.depth);for(let Mt=0,ut=W.length;Mt<ut;Mt++)if(mt=W[Mt],w.format!==Si)if(kt!==null)if(G){if(ct)if(w.layerUpdates.size>0){let T=yd(mt.width,mt.height,w.format,w.type);for(let U of w.layerUpdates){let X=mt.data.subarray(U*T/mt.data.BYTES_PER_ELEMENT,(U+1)*T/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,U,mt.width,mt.height,1,kt,X)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,vt.depth,kt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,he,mt.width,mt.height,vt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,mt.width,mt.height,vt.depth,kt,te,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,he,mt.width,mt.height,vt.depth,0,kt,te,mt.data)}else{G&&Pt&&e.texStorage2D(i.TEXTURE_2D,qt,he,W[0].width,W[0].height);for(let Mt=0,ut=W.length;Mt<ut;Mt++)mt=W[Mt],w.format!==Si?kt!==null?G?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,mt.width,mt.height,kt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,he,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ct&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,mt.width,mt.height,kt,te,mt.data):e.texImage2D(i.TEXTURE_2D,Mt,he,mt.width,mt.height,0,kt,te,mt.data)}else if(w.isDataArrayTexture)if(G){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,he,vt.width,vt.height,vt.depth),ct)if(w.layerUpdates.size>0){let Mt=yd(vt.width,vt.height,w.format,w.type);for(let ut of w.layerUpdates){let T=vt.data.subarray(ut*Mt/vt.data.BYTES_PER_ELEMENT,(ut+1)*Mt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,vt.width,vt.height,1,kt,te,T)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,kt,te,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,he,vt.width,vt.height,vt.depth,0,kt,te,vt.data);else if(w.isData3DTexture)G?(Pt&&e.texStorage3D(i.TEXTURE_3D,qt,he,vt.width,vt.height,vt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,kt,te,vt.data)):e.texImage3D(i.TEXTURE_3D,0,he,vt.width,vt.height,vt.depth,0,kt,te,vt.data);else if(w.isFramebufferTexture){if(Pt)if(G)e.texStorage2D(i.TEXTURE_2D,qt,he,vt.width,vt.height);else{let Mt=vt.width,ut=vt.height;for(let T=0;T<qt;T++)e.texImage2D(i.TEXTURE_2D,T,he,Mt,ut,0,kt,te,null),Mt>>=1,ut>>=1}}else if(W.length>0){if(G&&Pt){let Mt=Ie(W[0]);e.texStorage2D(i.TEXTURE_2D,qt,he,Mt.width,Mt.height)}for(let Mt=0,ut=W.length;Mt<ut;Mt++)mt=W[Mt],G?ct&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,kt,te,mt):e.texImage2D(i.TEXTURE_2D,Mt,he,kt,te,mt);w.generateMipmaps=!1}else if(G){if(Pt){let Mt=Ie(vt);e.texStorage2D(i.TEXTURE_2D,qt,he,Mt.width,Mt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,te,vt)}else e.texImage2D(i.TEXTURE_2D,0,he,kt,te,vt);g(w)&&m(ft),Kt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ut(N,w,K){if(w.image.length!==6)return;let ft=fe(N,w),gt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let lt=n.get(gt);if(gt.version!==lt.__version||ft===!0){e.activeTexture(i.TEXTURE0+K);let Kt=Be.getPrimaries(Be.workingColorSpace),It=w.colorSpace===ls?null:Be.getPrimaries(w.colorSpace),$t=w.colorSpace===ls||Kt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,kt=[];for(let ut=0;ut<6;ut++)!Qt&&!vt?kt[ut]=b(w.image[ut],!0,s.maxCubemapSize):kt[ut]=vt?w.image[ut].image:w.image[ut],kt[ut]=Me(w,kt[ut]);let te=kt[0],he=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),W=v(w.internalFormat,he,mt,w.colorSpace),G=w.isVideoTexture!==!0,Pt=lt.__version===void 0||ft===!0,ct=gt.dataReady,qt=B(w,te);se(i.TEXTURE_CUBE_MAP,w);let Mt;if(Qt){G&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,W,te.width,te.height);for(let ut=0;ut<6;ut++){Mt=kt[ut].mipmaps;for(let T=0;T<Mt.length;T++){let U=Mt[T];w.format!==Si?he!==null?G?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T,0,0,U.width,U.height,he,U.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T,W,U.width,U.height,0,U.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T,0,0,U.width,U.height,he,mt,U.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T,W,U.width,U.height,0,he,mt,U.data)}}}else{if(Mt=w.mipmaps,G&&Pt){Mt.length>0&&qt++;let ut=Ie(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,W,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(vt){G?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,kt[ut].width,kt[ut].height,he,mt,kt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,W,kt[ut].width,kt[ut].height,0,he,mt,kt[ut].data);for(let T=0;T<Mt.length;T++){let X=Mt[T].image[ut].image;G?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T+1,0,0,X.width,X.height,he,mt,X.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T+1,W,X.width,X.height,0,he,mt,X.data)}}else{G?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,he,mt,kt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,W,he,mt,kt[ut]);for(let T=0;T<Mt.length;T++){let U=Mt[T];G?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T+1,0,0,he,mt,U.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,T+1,W,he,mt,U.image[ut])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),lt.__version=gt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ie(N,w,K,ft,gt,lt){let Kt=r.convert(K.format,K.colorSpace),It=r.convert(K.type),$t=v(K.internalFormat,Kt,It,K.colorSpace),Qt=n.get(w),vt=n.get(K);if(vt.__renderTarget=w,!Qt.__hasExternalTextures){let kt=Math.max(1,w.width>>lt),te=Math.max(1,w.height>>lt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,lt,$t,kt,te,w.depth,0,Kt,It,null):e.texImage2D(gt,lt,$t,kt,te,0,Kt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,gt,vt.__webglTexture,0,Jt(w)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,gt,vt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(N,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ft=w.depthTexture,gt=ft&&ft.isDepthTexture?ft.type:null,lt=S(w.stencilBuffer,gt),Kt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=Jt(w);Vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,lt,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,N)}else{let ft=w.textures;for(let gt=0;gt<ft.length;gt++){let lt=ft[gt],Kt=r.convert(lt.format,lt.colorSpace),It=r.convert(lt.type),$t=v(lt.internalFormat,Kt,It,lt.colorSpace),Qt=Jt(w);K&&Vt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,$t,w.width,w.height):Vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,$t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$t,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(w.depthTexture);ft.__renderTarget=w,(!ft.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ht(w.depthTexture,0);let gt=ft.__webglTexture,lt=Jt(w);if(w.depthTexture.format===Yr)Vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(w.depthTexture.format===co)Vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Ce(N){let w=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ft=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let gt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",gt)};ft.addEventListener("dispose",gt),w.__depthDisposeCallback=gt}w.__boundDepthTexture=ft}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ft=N.texture.mipmaps;ft&&ft.length>0?Rt(w.__webglFramebuffer[0],N):Rt(w.__webglFramebuffer,N)}else if(K){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ae(w.__webglDepthbuffer[ft],N,!1);else{let gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,lt)}}else{let ft=N.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ae(w.__webglDepthbuffer,N,!1);else{let gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(N,w,K){let ft=n.get(N);w!==void 0&&ie(ft.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ce(N)}function ye(N){let w=N.texture,K=n.get(N),ft=n.get(w);N.addEventListener("dispose",z);let gt=N.textures,lt=N.isWebGLCubeRenderTarget===!0,Kt=gt.length>1;if(Kt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,o.memory.textures++),lt){K.__webglFramebuffer=[];for(let It=0;It<6;It++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[It]=[];for(let $t=0;$t<w.mipmaps.length;$t++)K.__webglFramebuffer[It][$t]=i.createFramebuffer()}else K.__webglFramebuffer[It]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let It=0;It<w.mipmaps.length;It++)K.__webglFramebuffer[It]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let It=0,$t=gt.length;It<$t;It++){let Qt=n.get(gt[It]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Vt(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let It=0;It<gt.length;It++){let $t=gt[It];K.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[It]);let Qt=r.convert($t.format,$t.colorSpace),vt=r.convert($t.type),kt=v($t.internalFormat,Qt,vt,$t.colorSpace,N.isXRRenderTarget===!0),te=Jt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,kt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,K.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let It=0;It<6;It++)if(w.mipmaps&&w.mipmaps.length>0)for(let $t=0;$t<w.mipmaps.length;$t++)ie(K.__webglFramebuffer[It][$t],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,$t);else ie(K.__webglFramebuffer[It],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let It=0,$t=gt.length;It<$t;It++){let Qt=gt[It],vt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),se(i.TEXTURE_2D,Qt),ie(K.__webglFramebuffer,N,Qt,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),g(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(It=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,ft.__webglTexture),se(It,w),w.mipmaps&&w.mipmaps.length>0)for(let $t=0;$t<w.mipmaps.length;$t++)ie(K.__webglFramebuffer[$t],N,w,i.COLOR_ATTACHMENT0,It,$t);else ie(K.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,It,0);g(w)&&m(It),e.unbindTexture()}N.depthBuffer&&Ce(N)}function H(N){let w=N.textures;for(let K=0,ft=w.length;K<ft;K++){let gt=w[K];if(g(gt)){let lt=P(N),Kt=n.get(gt).__webglTexture;e.bindTexture(lt,Kt),m(lt),e.unbindTexture()}}}let $e=[],Re=[];function ve(N){if(N.samples>0){if(Vt(N)===!1){let w=N.textures,K=N.width,ft=N.height,gt=i.COLOR_BUFFER_BIT,lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(N),It=w.length>1;if(It)for(let Qt=0;Qt<w.length;Qt++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);let $t=N.texture.mipmaps;$t&&$t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Qt=0;Qt<w.length;Qt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Qt]);let vt=n.get(w[Qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,K,ft,0,0,K,ft,gt,i.NEAREST),c===!0&&($e.length=0,Re.length=0,$e.push(i.COLOR_ATTACHMENT0+Qt),N.depthBuffer&&N.resolveDepthBuffer===!1&&($e.push(lt),Re.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Qt=0;Qt<w.length;Qt++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Qt]);let vt=n.get(w[Qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Jt(N){return Math.min(s.maxSamples,N.samples)}function Vt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function oe(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Me(N,w){let K=N.colorSpace,ft=N.format,gt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Qs&&K!==ls&&(Be.getTransfer(K)===Ye?(ft!==Si||gt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function Ie(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=j,this.setTexture2D=ht,this.setTexture2DArray=et,this.setTexture3D=_t,this.setTextureCube=it,this.rebindTextures=Ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Vt}function _v(i,t){function e(n,s=ls){let r,o=Be.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===oo)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===cd)return i.RGB;if(n===Si)return i.RGBA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===co)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===ld)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===La||n===Da||n===Ua||n===za)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===kl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Wl)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th||n===eh||n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===oh||n===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===ch||n===lh||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zi({vertexShader:yv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,f=null,_=null,b=new Ld,g=e.getContextAttributes(),m=null,P=null,v=[],S=[],B=new Xt,I=null,z=new Pn;z.viewport=new qe;let F=new Pn;F.viewport=new qe;let E=[z,F],M=new yl,V=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let Et=v[dt];return Et===void 0&&(Et=new $r,v[dt]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(dt){let Et=v[dt];return Et===void 0&&(Et=new $r,v[dt]=Et),Et.getGripSpace()},this.getHand=function(dt){let Et=v[dt];return Et===void 0&&(Et=new $r,v[dt]=Et),Et.getHandSpace()};function J(dt){let Et=S.indexOf(dt.inputSource);if(Et===-1)return;let Bt=v[Et];Bt!==void 0&&(Bt.update(dt.inputSource,dt.frame,l||o),Bt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function tt(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ht);for(let dt=0;dt<v.length;dt++){let Et=S[dt];Et!==null&&(S[dt]=null,v[dt].disconnect(Et))}V=null,j=null,b.reset(),t.setRenderTarget(m),f=null,p=null,d=null,s=null,P=null,fe.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){a=dt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(dt){l=dt},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ht),g.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Ut=null,ie=null;g.depth&&(ie=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=g.stencil?co:Yr,Ut=g.stencil?ao:zs);let Ae={colorFormat:e.RGBA8,depthFormat:ie,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Ae),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),P=new Vi(p.textureWidth,p.textureHeight,{format:Si,type:Ni,depthTexture:new da(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Bt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),P=new Vi(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ht(dt){for(let Et=0;Et<dt.removed.length;Et++){let Bt=dt.removed[Et],Ut=S.indexOf(Bt);Ut>=0&&(S[Ut]=null,v[Ut].disconnect(Bt))}for(let Et=0;Et<dt.added.length;Et++){let Bt=dt.added[Et],Ut=S.indexOf(Bt);if(Ut===-1){for(let Ae=0;Ae<v.length;Ae++)if(Ae>=S.length){S.push(Bt),Ut=Ae;break}else if(S[Ae]===null){S[Ae]=Bt,Ut=Ae;break}if(Ut===-1)break}let ie=v[Ut];ie&&ie.connect(Bt)}}let et=new q,_t=new q;function it(dt,Et,Bt){et.setFromMatrixPosition(Et.matrixWorld),_t.setFromMatrixPosition(Bt.matrixWorld);let Ut=et.distanceTo(_t),ie=Et.projectionMatrix.elements,Ae=Bt.projectionMatrix.elements,Rt=ie[14]/(ie[10]-1),Ce=ie[14]/(ie[10]+1),Ue=(ie[9]+1)/ie[5],ye=(ie[9]-1)/ie[5],H=(ie[8]-1)/ie[0],$e=(Ae[8]+1)/Ae[0],Re=Rt*H,ve=Rt*$e,Jt=Ut/(-H+$e),Vt=Jt*-H;if(Et.matrixWorld.decompose(dt.position,dt.quaternion,dt.scale),dt.translateX(Vt),dt.translateZ(Jt),dt.matrixWorld.compose(dt.position,dt.quaternion,dt.scale),dt.matrixWorldInverse.copy(dt.matrixWorld).invert(),ie[10]===-1)dt.projectionMatrix.copy(Et.projectionMatrix),dt.projectionMatrixInverse.copy(Et.projectionMatrixInverse);else{let oe=Rt+Jt,Me=Ce+Jt,Ie=Re-Vt,N=ve+(Ut-Vt),w=Ue*Ce/Me*oe,K=ye*Ce/Me*oe;dt.projectionMatrix.makePerspective(Ie,N,w,K,oe,Me),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert()}}function yt(dt,Et){Et===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(Et.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let Et=dt.near,Bt=dt.far;b.texture!==null&&(b.depthNear>0&&(Et=b.depthNear),b.depthFar>0&&(Bt=b.depthFar)),M.near=F.near=z.near=Et,M.far=F.far=z.far=Bt,(V!==M.near||j!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),V=M.near,j=M.far),z.layers.mask=dt.layers.mask|2,F.layers.mask=dt.layers.mask|4,M.layers.mask=z.layers.mask|F.layers.mask;let Ut=dt.parent,ie=M.cameras;yt(M,Ut);for(let Ae=0;Ae<ie.length;Ae++)yt(ie[Ae],Ut);ie.length===2?it(M,z,F):M.projectionMatrix.copy(z.projectionMatrix),At(dt,M,Ut)};function At(dt,Et,Bt){Bt===null?dt.matrix.copy(Et.matrixWorld):(dt.matrix.copy(Bt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(Et.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(Et.projectionMatrix),dt.projectionMatrixInverse.copy(Et.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=qc*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(dt){c=dt,p!==null&&(p.fixedFoveation=dt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=dt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let Yt=null;function se(dt,Et){if(u=Et.getViewerPose(l||o),_=Et,u!==null){let Bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(P,f.framebuffer),t.setRenderTarget(P));let Ut=!1;Bt.length!==M.cameras.length&&(M.cameras.length=0,Ut=!0);for(let Rt=0;Rt<Bt.length;Rt++){let Ce=Bt[Rt],Ue=null;if(f!==null)Ue=f.getViewport(Ce);else{let H=d.getViewSubImage(p,Ce);Ue=H.viewport,Rt===0&&(t.setRenderTargetTextures(P,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(P))}let ye=E[Rt];ye===void 0&&(ye=new Pn,ye.layers.enable(Rt),ye.viewport=new qe,E[Rt]=ye),ye.matrix.fromArray(Ce.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ce.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Rt===0&&(M.matrix.copy(ye.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ut===!0&&M.cameras.push(ye)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Rt=d.getDepthInformation(Bt[0]);Rt&&Rt.isValid&&Rt.texture&&b.init(t,Rt,s.renderState)}}for(let Bt=0;Bt<v.length;Bt++){let Ut=S[Bt],ie=v[Bt];Ut!==null&&ie!==void 0&&ie.update(Ut,Et,l||o)}Yt&&Yt(dt,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),_=null}let fe=new Im;fe.setAnimationLoop(se),this.setAnimationLoop=function(dt){Yt=dt},this.dispose=function(){}}},hr=new Ui,Mv=new Je;function Sv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,md(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,P,v,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,P,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let P=t.get(m),v=P.envMap,S=P.envMapRotation;v&&(g.envMap.value=v,hr.copy(S),hr.x*=-1,hr.y*=-1,hr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(hr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,P,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*P,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,P){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=P.texture,g.transmissionSamplerSize.value.set(P.width,P.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let P=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(P.matrixWorld),g.nearDistance.value=P.shadow.camera.near,g.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(P,v){let S=v.program;n.uniformBlockBinding(P,S)}function l(P,v){let S=s[P.id];S===void 0&&(_(P),S=u(P),s[P.id]=S,P.addEventListener("dispose",g));let B=v.program;n.updateUBOMapping(P,B);let I=t.render.frame;r[P.id]!==I&&(p(P),r[P.id]=I)}function u(P){let v=d();P.__bindingPointIndex=v;let S=i.createBuffer(),B=P.__size,I=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,B,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function d(){for(let P=0;P<a;P++)if(o.indexOf(P)===-1)return o.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(P){let v=s[P.id],S=P.uniforms,B=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,z=S.length;I<z;I++){let F=Array.isArray(S[I])?S[I]:[S[I]];for(let E=0,M=F.length;E<M;E++){let V=F[E];if(f(V,I,E,B)===!0){let j=V.__offset,J=Array.isArray(V.value)?V.value:[V.value],tt=0;for(let ht=0;ht<J.length;ht++){let et=J[ht],_t=b(et);typeof et=="number"||typeof et=="boolean"?(V.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,j+tt,V.__data)):et.isMatrix3?(V.__data[0]=et.elements[0],V.__data[1]=et.elements[1],V.__data[2]=et.elements[2],V.__data[3]=0,V.__data[4]=et.elements[3],V.__data[5]=et.elements[4],V.__data[6]=et.elements[5],V.__data[7]=0,V.__data[8]=et.elements[6],V.__data[9]=et.elements[7],V.__data[10]=et.elements[8],V.__data[11]=0):(et.toArray(V.__data,tt),tt+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(P,v,S,B){let I=P.value,z=v+"_"+S;if(B[z]===void 0)return typeof I=="number"||typeof I=="boolean"?B[z]=I:B[z]=I.clone(),!0;{let F=B[z];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return B[z]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function _(P){let v=P.uniforms,S=0,B=16;for(let z=0,F=v.length;z<F;z++){let E=Array.isArray(v[z])?v[z]:[v[z]];for(let M=0,V=E.length;M<V;M++){let j=E[M],J=Array.isArray(j.value)?j.value:[j.value];for(let tt=0,ht=J.length;tt<ht;tt++){let et=J[tt],_t=b(et),it=S%B,yt=it%_t.boundary,At=it+yt;S+=yt,At!==0&&B-At<_t.storage&&(S+=B-At),j.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=S,S+=_t.storage}}}let I=S%B;return I>0&&(S+=B-I),P.__size=S,P.__cache={},this}function b(P){let v={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(v.boundary=4,v.storage=4):P.isVector2?(v.boundary=8,v.storage=8):P.isVector3||P.isColor?(v.boundary=16,v.storage=12):P.isVector4?(v.boundary=16,v.storage=16):P.isMatrix3?(v.boundary=48,v.storage=48):P.isMatrix4?(v.boundary=64,v.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),v}function g(P){let v=P.target;v.removeEventListener("dispose",g);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let P in s)i.deleteBuffer(s[P]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var mh=class{constructor(t={}){let{canvas:e=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),b=new Int32Array(4),g=null,m=null,P=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,B=!1;this._outputColorSpace=Qe;let I=0,z=0,F=null,E=-1,M=null,V=new qe,j=new qe,J=null,tt=new xe(0),ht=0,et=e.width,_t=e.height,it=1,yt=null,At=null,Yt=new qe(0,0,et,_t),se=new qe(0,0,et,_t),fe=!1,dt=new jr,Et=!1,Bt=!1,Ut=new Je,ie=new Je,Ae=new q,Rt=new qe,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function ye(){return F===null?it:1}let H=n;function $e(C,Z){return e.getContext(C,Z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),H===null){let Z="webgl2";if(H=$e(Z,C),H===null)throw $e(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Re,ve,Jt,Vt,oe,Me,Ie,N,w,K,ft,gt,lt,Kt,It,$t,Qt,vt,kt,te,he,mt,W,G;function Pt(){Re=new V_(H),Re.init(),mt=new _v(H,Re),ve=new U_(H,Re,t,mt),Jt=new gv(H,Re),ve.reverseDepthBuffer&&p&&Jt.buffers.depth.setReversed(!0),Vt=new W_(H),oe=new iv,Me=new xv(H,Re,Jt,oe,ve,mt,Vt),Ie=new N_(S),N=new k_(S),w=new $g(H),W=new L_(H,w),K=new G_(H,w,Vt,W),ft=new q_(H,K,w,Vt),kt=new X_(H,ve,Me),$t=new z_(oe),gt=new nv(S,Ie,N,Re,ve,W,$t),lt=new Sv(S,oe),Kt=new rv,It=new uv(Re),vt=new P_(S,Ie,N,Jt,ft,f,c),Qt=new pv(S,ft,ve),G=new bv(H,Vt,ve,Jt),te=new D_(H,Re,Vt),he=new H_(H,Re,Vt),Vt.programs=gt.programs,S.capabilities=ve,S.extensions=Re,S.properties=oe,S.renderLists=Kt,S.shadowMap=Qt,S.state=Jt,S.info=Vt}Pt();let ct=new Dd(S,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=Re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(C){C!==void 0&&(it=C,this.setSize(et,_t,!1))},this.getSize=function(C){return C.set(et,_t)},this.setSize=function(C,Z,Q=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=C,_t=Z,e.width=Math.floor(C*it),e.height=Math.floor(Z*it),Q===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(et*it,_t*it).floor()},this.setDrawingBufferSize=function(C,Z,Q){et=C,_t=Z,it=Q,e.width=Math.floor(C*Q),e.height=Math.floor(Z*Q),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(Yt)},this.setViewport=function(C,Z,Q,st){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,Z,Q,st),Jt.viewport(V.copy(Yt).multiplyScalar(it).round())},this.getScissor=function(C){return C.copy(se)},this.setScissor=function(C,Z,Q,st){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,Z,Q,st),Jt.scissor(j.copy(se).multiplyScalar(it).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){Jt.setScissorTest(fe=C)},this.setOpaqueSort=function(C){yt=C},this.setTransparentSort=function(C){At=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,Q=!0){let st=0;if(C){let Y=!1;if(F!==null){let wt=F.texture.format;Y=wt===Ol||wt===Fl||wt===Nl}if(Y){let wt=F.texture.type,Lt=wt===Ni||wt===zs||wt===ro||wt===ao||wt===Dl||wt===Ul,Gt=vt.getClearColor(),Wt=vt.getClearAlpha(),ae=Gt.r,le=Gt.g,Dt=Gt.b;Lt?(_[0]=ae,_[1]=le,_[2]=Dt,_[3]=Wt,H.clearBufferuiv(H.COLOR,0,_)):(b[0]=ae,b[1]=le,b[2]=Dt,b[3]=Wt,H.clearBufferiv(H.COLOR,0,b))}else st|=H.COLOR_BUFFER_BIT}Z&&(st|=H.DEPTH_BUFFER_BIT),Q&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),vt.dispose(),Kt.dispose(),It.dispose(),oe.dispose(),Ie.dispose(),N.dispose(),ft.dispose(),W.dispose(),G.dispose(),gt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",xt),ct.removeEventListener("sessionend",pt),St.stop()};function qt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let C=Vt.autoReset,Z=Qt.enabled,Q=Qt.autoUpdate,st=Qt.needsUpdate,Y=Qt.type;Pt(),Vt.autoReset=C,Qt.enabled=Z,Qt.autoUpdate=Q,Qt.needsUpdate=st,Qt.type=Y}function ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function T(C){let Z=C.target;Z.removeEventListener("dispose",T),U(Z)}function U(C){X(C),oe.remove(C)}function X(C){let Z=oe.get(C).programs;Z!==void 0&&(Z.forEach(function(Q){gt.releaseProgram(Q)}),C.isShaderMaterial&&gt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,Q,st,Y,wt){Z===null&&(Z=Ce);let Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Gt=de(C,Z,Q,st,Y);Jt.setMaterial(st,Lt);let Wt=Q.index,ae=1;if(st.wireframe===!0){if(Wt=K.getWireframeAttribute(Q),Wt===void 0)return;ae=2}let le=Q.drawRange,Dt=Q.attributes.position,jt=le.start*ae,ze=(le.start+le.count)*ae;wt!==null&&(jt=Math.max(jt,wt.start*ae),ze=Math.min(ze,(wt.start+wt.count)*ae)),Wt!==null?(jt=Math.max(jt,0),ze=Math.min(ze,Wt.count)):Dt!=null&&(jt=Math.max(jt,0),ze=Math.min(ze,Dt.count));let en=ze-jt;if(en<0||en===1/0)return;W.setup(Y,st,Gt,Q,Wt);let Ne,Ee=te;if(Wt!==null&&(Ne=w.get(Wt),Ee=he,Ee.setIndex(Ne)),Y.isMesh)st.wireframe===!0?(Jt.setLineWidth(st.wireframeLinewidth*ye()),Ee.setMode(H.LINES)):Ee.setMode(H.TRIANGLES);else if(Y.isLine){let ue=st.linewidth;ue===void 0&&(ue=1),Jt.setLineWidth(ue*ye()),Y.isLineSegments?Ee.setMode(H.LINES):Y.isLineLoop?Ee.setMode(H.LINE_LOOP):Ee.setMode(H.LINE_STRIP)}else Y.isPoints?Ee.setMode(H.POINTS):Y.isSprite&&Ee.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ue=Y._multiDrawStarts,_n=Y._multiDrawCounts,ke=Y._multiDrawCount,ii=Wt?w.get(Wt).bytesPerElement:1,ds=oe.get(st).currentProgram.getUniforms();for(let Gn=0;Gn<ke;Gn++)ds.setValue(H,"_gl_DrawID",Gn),Ee.render(ue[Gn]/ii,_n[Gn])}else if(Y.isInstancedMesh)Ee.renderInstances(jt,en,Y.count);else if(Q.isInstancedBufferGeometry){let ue=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,_n=Math.min(Q.instanceCount,ue);Ee.renderInstances(jt,en,_n)}else Ee.render(jt,en)};function $(C,Z,Q){C.transparent===!0&&C.side===fn&&C.forceSinglePass===!1?(C.side=Yn,C.needsUpdate=!0,ne(C,Z,Q),C.side=ss,C.needsUpdate=!0,ne(C,Z,Q),C.side=fn):ne(C,Z,Q)}this.compile=function(C,Z,Q=null){Q===null&&(Q=C),m=It.get(Q),m.init(Z),v.push(m),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==Q&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let st=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let Gt=wt[Lt];$(Gt,Q,Y),st.add(Gt)}else $(wt,Q,Y),st.add(wt)}),m=v.pop(),st},this.compileAsync=function(C,Z,Q=null){let st=this.compile(C,Z,Q);return new Promise(Y=>{function wt(){if(st.forEach(function(Lt){oe.get(Lt).currentProgram.isReady()&&st.delete(Lt)}),st.size===0){Y(C);return}setTimeout(wt,10)}Re.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let nt=null;function rt(C){nt&&nt(C)}function xt(){St.stop()}function pt(){St.start()}let St=new Im;St.setAnimationLoop(rt),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(C){nt=C,ct.setAnimationLoop(C),C===null?St.stop():St.start()},ct.addEventListener("sessionstart",xt),ct.addEventListener("sessionend",pt),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Z),Z=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,Z,F),m=It.get(C,v.length),m.init(Z),v.push(m),ie.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),dt.setFromProjectionMatrix(ie),Bt=this.localClippingEnabled,Et=$t.init(this.clippingPlanes,Bt),g=Kt.get(C,P.length),g.init(),P.push(g),ct.enabled===!0&&ct.isPresenting===!0){let wt=S.xr.getDepthSensingMesh();wt!==null&&bt(wt,Z,-1/0,S.sortObjects)}bt(C,Z,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(yt,At),Ue=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ue&&vt.addToRenderList(g,C),this.info.render.frame++,Et===!0&&$t.beginShadows();let Q=m.state.shadowsArray;Qt.render(Q,C,Z),Et===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,Y=g.transmissive;if(m.setupLights(),Z.isArrayCamera){let wt=Z.cameras;if(Y.length>0)for(let Lt=0,Gt=wt.length;Lt<Gt;Lt++){let Wt=wt[Lt];Ct(st,Y,C,Wt)}Ue&&vt.render(C);for(let Lt=0,Gt=wt.length;Lt<Gt;Lt++){let Wt=wt[Lt];Nt(g,C,Wt,Wt.viewport)}}else Y.length>0&&Ct(st,Y,C,Z),Ue&&vt.render(C),Nt(g,C,Z);F!==null&&z===0&&(Me.updateMultisampleRenderTarget(F),Me.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(S,C,Z),W.resetDefaultState(),E=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],Et===!0&&$t.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,P.pop(),P.length>0?g=P[P.length-1]:g=null};function bt(C,Z,Q,st){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||dt.intersectsSprite(C)){st&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);let Lt=ft.update(C),Gt=C.material;Gt.visible&&g.push(C,Lt,Gt,Q,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||dt.intersectsObject(C))){let Lt=ft.update(C),Gt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Rt.copy(Lt.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(Gt)){let Wt=Lt.groups;for(let ae=0,le=Wt.length;ae<le;ae++){let Dt=Wt[ae],jt=Gt[Dt.materialIndex];jt&&jt.visible&&g.push(C,Lt,jt,Q,Rt.z,Dt)}}else Gt.visible&&g.push(C,Lt,Gt,Q,Rt.z,null)}}let wt=C.children;for(let Lt=0,Gt=wt.length;Lt<Gt;Lt++)bt(wt[Lt],Z,Q,st)}function Nt(C,Z,Q,st){let Y=C.opaque,wt=C.transmissive,Lt=C.transparent;m.setupLightsView(Q),Et===!0&&$t.setGlobalState(S.clippingPlanes,Q),st&&Jt.viewport(V.copy(st)),Y.length>0&&Ft(Y,Z,Q),wt.length>0&&Ft(wt,Z,Q),Lt.length>0&&Ft(Lt,Z,Q),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function Ct(C,Z,Q,st){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[st.id]===void 0&&(m.state.transmissionRenderTarget[st.id]=new Vi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?oo:Ni,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let wt=m.state.transmissionRenderTarget[st.id],Lt=st.viewport||V;wt.setSize(Lt.z*S.transmissionResolutionScale,Lt.w*S.transmissionResolutionScale);let Gt=S.getRenderTarget();S.setRenderTarget(wt),S.getClearColor(tt),ht=S.getClearAlpha(),ht<1&&S.setClearColor(16777215,.5),S.clear(),Ue&&vt.render(Q);let Wt=S.toneMapping;S.toneMapping=cs;let ae=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),m.setupLightsView(st),Et===!0&&$t.setGlobalState(S.clippingPlanes,st),Ft(C,Q,st),Me.updateMultisampleRenderTarget(wt),Me.updateRenderTargetMipmap(wt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Dt=0,jt=Z.length;Dt<jt;Dt++){let ze=Z[Dt],en=ze.object,Ne=ze.geometry,Ee=ze.material,ue=ze.group;if(Ee.side===fn&&en.layers.test(st.layers)){let _n=Ee.side;Ee.side=Yn,Ee.needsUpdate=!0,Zt(en,Q,st,Ne,Ee,ue),Ee.side=_n,Ee.needsUpdate=!0,le=!0}}le===!0&&(Me.updateMultisampleRenderTarget(wt),Me.updateRenderTargetMipmap(wt))}S.setRenderTarget(Gt),S.setClearColor(tt,ht),ae!==void 0&&(st.viewport=ae),S.toneMapping=Wt}function Ft(C,Z,Q){let st=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,wt=C.length;Y<wt;Y++){let Lt=C[Y],Gt=Lt.object,Wt=Lt.geometry,ae=Lt.group,le=Lt.material;le.allowOverride===!0&&st!==null&&(le=st),Gt.layers.test(Q.layers)&&Zt(Gt,Z,Q,Wt,le,ae)}}function Zt(C,Z,Q,st,Y,wt){C.onBeforeRender(S,Z,Q,st,Y,wt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(S,Z,Q,st,C,wt),Y.transparent===!0&&Y.side===fn&&Y.forceSinglePass===!1?(Y.side=Yn,Y.needsUpdate=!0,S.renderBufferDirect(Q,Z,st,Y,C,wt),Y.side=ss,Y.needsUpdate=!0,S.renderBufferDirect(Q,Z,st,Y,C,wt),Y.side=fn):S.renderBufferDirect(Q,Z,st,Y,C,wt),C.onAfterRender(S,Z,Q,st,Y,wt)}function ne(C,Z,Q){Z.isScene!==!0&&(Z=Ce);let st=oe.get(C),Y=m.state.lights,wt=m.state.shadowsArray,Lt=Y.state.version,Gt=gt.getParameters(C,Y.state,wt,Z,Q),Wt=gt.getProgramCacheKey(Gt),ae=st.programs;st.environment=C.isMeshStandardMaterial?Z.environment:null,st.fog=Z.fog,st.envMap=(C.isMeshStandardMaterial?N:Ie).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,ae===void 0&&(C.addEventListener("dispose",T),ae=new Map,st.programs=ae);let le=ae.get(Wt);if(le!==void 0){if(st.currentProgram===le&&st.lightsStateVersion===Lt)return Ht(C,Gt),le}else Gt.uniforms=gt.getUniforms(C),C.onBeforeCompile(Gt,S),le=gt.acquireProgram(Gt,Wt),ae.set(Wt,le),st.uniforms=Gt.uniforms;let Dt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=$t.uniform),Ht(C,Gt),st.needsLights=rn(C),st.lightsStateVersion=Lt,st.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.directionalShadowMap.value=Y.state.directionalShadowMap,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotShadowMap.value=Y.state.spotShadowMap,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMap.value=Y.state.pointShadowMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),st.currentProgram=le,st.uniformsList=null,le}function re(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=fo.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Ht(C,Z){let Q=oe.get(C);Q.outputColorSpace=Z.outputColorSpace,Q.batching=Z.batching,Q.batchingColor=Z.batchingColor,Q.instancing=Z.instancing,Q.instancingColor=Z.instancingColor,Q.instancingMorph=Z.instancingMorph,Q.skinning=Z.skinning,Q.morphTargets=Z.morphTargets,Q.morphNormals=Z.morphNormals,Q.morphColors=Z.morphColors,Q.morphTargetsCount=Z.morphTargetsCount,Q.numClippingPlanes=Z.numClippingPlanes,Q.numIntersection=Z.numClipIntersection,Q.vertexAlphas=Z.vertexAlphas,Q.vertexTangents=Z.vertexTangents,Q.toneMapping=Z.toneMapping}function de(C,Z,Q,st,Y){Z.isScene!==!0&&(Z=Ce),Me.resetTextureUnits();let wt=Z.fog,Lt=st.isMeshStandardMaterial?Z.environment:null,Gt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Qs,Wt=(st.isMeshStandardMaterial?N:Ie).get(st.envMap||Lt),ae=st.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,le=!!Q.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Dt=!!Q.morphAttributes.position,jt=!!Q.morphAttributes.normal,ze=!!Q.morphAttributes.color,en=cs;st.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(en=S.toneMapping);let Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ee=Ne!==void 0?Ne.length:0,ue=oe.get(st),_n=m.state.lights;if(Et===!0&&(Bt===!0||C!==M)){let An=C===M&&st.id===E;$t.setState(st,C,An)}let ke=!1;st.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==_n.state.version||ue.outputColorSpace!==Gt||Y.isBatchedMesh&&ue.batching===!1||!Y.isBatchedMesh&&ue.batching===!0||Y.isBatchedMesh&&ue.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ue.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ue.instancing===!1||!Y.isInstancedMesh&&ue.instancing===!0||Y.isSkinnedMesh&&ue.skinning===!1||!Y.isSkinnedMesh&&ue.skinning===!0||Y.isInstancedMesh&&ue.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ue.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ue.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ue.instancingMorph===!1&&Y.morphTexture!==null||ue.envMap!==Wt||st.fog===!0&&ue.fog!==wt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==$t.numPlanes||ue.numIntersection!==$t.numIntersection)||ue.vertexAlphas!==ae||ue.vertexTangents!==le||ue.morphTargets!==Dt||ue.morphNormals!==jt||ue.morphColors!==ze||ue.toneMapping!==en||ue.morphTargetsCount!==Ee)&&(ke=!0):(ke=!0,ue.__version=st.version);let ii=ue.currentProgram;ke===!0&&(ii=ne(st,Z,Y));let ds=!1,Gn=!1,Bs=!1,He=ii.getUniforms(),Fe=ue.uniforms;if(Jt.useProgram(ii.program)&&(ds=!0,Gn=!0,Bs=!0),st.id!==E&&(E=st.id,Gn=!0),ds||M!==C){Jt.buffers.depth.getReversed()?(Ut.copy(C.projectionMatrix),jp(Ut),Qp(Ut),He.setValue(H,"projectionMatrix",Ut)):He.setValue(H,"projectionMatrix",C.projectionMatrix),He.setValue(H,"viewMatrix",C.matrixWorldInverse);let Cn=He.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,Ae.setFromMatrixPosition(C.matrixWorld)),ve.logarithmicDepthBuffer&&He.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&He.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Gn=!0,Bs=!0)}if(Y.isSkinnedMesh){He.setOptional(H,Y,"bindMatrix"),He.setOptional(H,Y,"bindMatrixInverse");let An=Y.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),He.setValue(H,"boneTexture",An.boneTexture,Me))}Y.isBatchedMesh&&(He.setOptional(H,Y,"batchingTexture"),He.setValue(H,"batchingTexture",Y._matricesTexture,Me),He.setOptional(H,Y,"batchingIdTexture"),He.setValue(H,"batchingIdTexture",Y._indirectTexture,Me),He.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&He.setValue(H,"batchingColorTexture",Y._colorsTexture,Me));let mn=Q.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&kt.update(Y,Q,ii),(Gn||ue.receiveShadow!==Y.receiveShadow)&&(ue.receiveShadow=Y.receiveShadow,He.setValue(H,"receiveShadow",Y.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Fe.envMap.value=Wt,Fe.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Z.environment!==null&&(Fe.envMapIntensity.value=Z.environmentIntensity),Gn&&(He.setValue(H,"toneMappingExposure",S.toneMappingExposure),ue.needsLights&&Ge(Fe,Bs),wt&&st.fog===!0&&lt.refreshFogUniforms(Fe,wt),lt.refreshMaterialUniforms(Fe,st,it,_t,m.state.transmissionRenderTarget[C.id]),fo.upload(H,re(ue),Fe,Me)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(fo.upload(H,re(ue),Fe,Me),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&He.setValue(H,"center",Y.center),He.setValue(H,"modelViewMatrix",Y.modelViewMatrix),He.setValue(H,"normalMatrix",Y.normalMatrix),He.setValue(H,"modelMatrix",Y.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let An=st.uniformsGroups;for(let Cn=0,fs=An.length;Cn<fs;Cn++){let cn=An[Cn];G.update(cn,ii),G.bind(cn,ii)}}return ii}function Ge(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function rn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,Z,Q){let st=oe.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),oe.get(C.texture).__webglTexture=Z,oe.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:Q,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let Q=oe.get(C);Q.__webglFramebuffer=Z,Q.__useDefaultFramebuffer=Z===void 0};let ei=H.createFramebuffer();this.setRenderTarget=function(C,Z=0,Q=0){F=C,I=Z,z=Q;let st=!0,Y=null,wt=!1,Lt=!1;if(C){let Wt=oe.get(C);if(Wt.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(H.FRAMEBUFFER,null),st=!1;else if(Wt.__webglFramebuffer===void 0)Me.setupRenderTarget(C);else if(Wt.__hasExternalTextures)Me.rebindTextures(C,oe.get(C.texture).__webglTexture,oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Dt=C.depthTexture;if(Wt.__boundDepthTexture!==Dt){if(Dt!==null&&oe.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(C)}}let ae=C.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Lt=!0);let le=oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[Z])?Y=le[Z][Q]:Y=le[Z],wt=!0):C.samples>0&&Me.useMultisampledRTT(C)===!1?Y=oe.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?Y=le[Q]:Y=le,V.copy(C.viewport),j.copy(C.scissor),J=C.scissorTest}else V.copy(Yt).multiplyScalar(it).floor(),j.copy(se).multiplyScalar(it).floor(),J=fe;if(Q!==0&&(Y=ei),Jt.bindFramebuffer(H.FRAMEBUFFER,Y)&&st&&Jt.drawBuffers(C,Y),Jt.viewport(V),Jt.scissor(j),Jt.setScissorTest(J),wt){let Wt=oe.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Wt.__webglTexture,Q)}else if(Lt){let Wt=oe.get(C.texture),ae=Z;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.__webglTexture,Q,ae)}else if(C!==null&&Q!==0){let Wt=oe.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Wt.__webglTexture,Q)}E=-1},this.readRenderTargetPixels=function(C,Z,Q,st,Y,wt,Lt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Wt=Wt[Lt]),Wt){Jt.bindFramebuffer(H.FRAMEBUFFER,Wt);try{let ae=C.textures[Gt],le=ae.format,Dt=ae.type;if(!ve.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-st&&Q>=0&&Q<=C.height-Y&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Gt),H.readPixels(Z,Q,st,Y,mt.convert(le),mt.convert(Dt),wt))}finally{let ae=F!==null?oe.get(F).__webglFramebuffer:null;Jt.bindFramebuffer(H.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(C,Z,Q,st,Y,wt,Lt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Wt=Wt[Lt]),Wt)if(Z>=0&&Z<=C.width-st&&Q>=0&&Q<=C.height-Y){Jt.bindFramebuffer(H.FRAMEBUFFER,Wt);let ae=C.textures[Gt],le=ae.format,Dt=ae.type;if(!ve.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,jt),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Gt),H.readPixels(Z,Q,st,Y,mt.convert(le),mt.convert(Dt),0);let ze=F!==null?oe.get(F).__webglFramebuffer:null;Jt.bindFramebuffer(H.FRAMEBUFFER,ze);let en=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Kp(H,en,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,jt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.deleteBuffer(jt),H.deleteSync(en),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,Q=0){let st=Math.pow(2,-Q),Y=Math.floor(C.image.width*st),wt=Math.floor(C.image.height*st),Lt=Z!==null?Z.x:0,Gt=Z!==null?Z.y:0;Me.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Lt,Gt,Y,wt),Jt.unbindTexture()};let ni=H.createFramebuffer(),bi=H.createFramebuffer();this.copyTextureToTexture=function(C,Z,Q=null,st=null,Y=0,wt=null){wt===null&&(Y!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=Y,Y=0):wt=0);let Lt,Gt,Wt,ae,le,Dt,jt,ze,en,Ne=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(Q!==null)Lt=Q.max.x-Q.min.x,Gt=Q.max.y-Q.min.y,Wt=Q.isBox3?Q.max.z-Q.min.z:1,ae=Q.min.x,le=Q.min.y,Dt=Q.isBox3?Q.min.z:0;else{let mn=Math.pow(2,-Y);Lt=Math.floor(Ne.width*mn),Gt=Math.floor(Ne.height*mn),C.isDataArrayTexture?Wt=Ne.depth:C.isData3DTexture?Wt=Math.floor(Ne.depth*mn):Wt=1,ae=0,le=0,Dt=0}st!==null?(jt=st.x,ze=st.y,en=st.z):(jt=0,ze=0,en=0);let Ee=mt.convert(Z.format),ue=mt.convert(Z.type),_n;Z.isData3DTexture?(Me.setTexture3D(Z,0),_n=H.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Me.setTexture2DArray(Z,0),_n=H.TEXTURE_2D_ARRAY):(Me.setTexture2D(Z,0),_n=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);let ke=H.getParameter(H.UNPACK_ROW_LENGTH),ii=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ds=H.getParameter(H.UNPACK_SKIP_PIXELS),Gn=H.getParameter(H.UNPACK_SKIP_ROWS),Bs=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ne.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ne.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ae),H.pixelStorei(H.UNPACK_SKIP_ROWS,le),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Dt);let He=C.isDataArrayTexture||C.isData3DTexture,Fe=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let mn=oe.get(C),An=oe.get(Z),Cn=oe.get(mn.__renderTarget),fs=oe.get(An.__renderTarget);Jt.bindFramebuffer(H.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let cn=0;cn<Wt;cn++)He&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,oe.get(C).__webglTexture,Y,Dt+cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,oe.get(Z).__webglTexture,wt,en+cn)),H.blitFramebuffer(ae,le,Lt,Gt,jt,ze,Lt,Gt,H.DEPTH_BUFFER_BIT,H.NEAREST);Jt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||oe.has(C)){let mn=oe.get(C),An=oe.get(Z);Jt.bindFramebuffer(H.READ_FRAMEBUFFER,ni),Jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,bi);for(let Cn=0;Cn<Wt;Cn++)He?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mn.__webglTexture,Y,Dt+Cn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mn.__webglTexture,Y),Fe?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,An.__webglTexture,wt,en+Cn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,An.__webglTexture,wt),Y!==0?H.blitFramebuffer(ae,le,Lt,Gt,jt,ze,Lt,Gt,H.COLOR_BUFFER_BIT,H.NEAREST):Fe?H.copyTexSubImage3D(_n,wt,jt,ze,en+Cn,ae,le,Lt,Gt):H.copyTexSubImage2D(_n,wt,jt,ze,ae,le,Lt,Gt);Jt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fe?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(_n,wt,jt,ze,en,Lt,Gt,Wt,Ee,ue,Ne.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D(_n,wt,jt,ze,en,Lt,Gt,Wt,Ee,Ne.data):H.texSubImage3D(_n,wt,jt,ze,en,Lt,Gt,Wt,Ee,ue,Ne):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,jt,ze,Lt,Gt,Ee,ue,Ne.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,jt,ze,Ne.width,Ne.height,Ee,Ne.data):H.texSubImage2D(H.TEXTURE_2D,wt,jt,ze,Lt,Gt,Ee,ue,Ne);H.pixelStorei(H.UNPACK_ROW_LENGTH,ke),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ii),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ds),H.pixelStorei(H.UNPACK_SKIP_ROWS,Gn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Bs),wt===0&&Z.generateMipmaps&&H.generateMipmap(_n),Jt.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,Q=null,st=null,Y=0){return tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,Q,st,Y)},this.initRenderTarget=function(C){oe.get(C).__webglFramebuffer===void 0&&Me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Me.setTextureCube(C,0):C.isData3DTexture?Me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Me.setTexture2DArray(C,0):Me.setTexture2D(C,0),Jt.unbindTexture()},this.resetState=function(){I=0,z=0,F=null,Jt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var pn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),sn=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,wv={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},zm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function Nm(i,t){if(!sn(pn.bounds,i,t)&&!sn(zm,i,t)||i<10.58&&!sn(zm,i,t)||pn.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||pn.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=pn.bridges.find(s=>sn(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(sn(wv,i,t))return null;let n=pn.lawns.find(s=>sn(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Ns(i,t){let e=pn.bridges.find(s=>sn(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var En=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function xh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=En;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var Sn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function _h(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=Sn;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var fr={x:60.39,z:-61.95,r:1.88},an=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...fr,columns:Array.from({length:6},(i,t)=>[fr.x+Math.cos(t*Math.PI/3+Math.PI/6)*fr.r,fr.z+Math.sin(t*Math.PI/3+Math.PI/6)*fr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function zd(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function yh(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=an;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-fr.x,t-fr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>zd(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var Fm=an.eastGate,Qn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:Fm.z-1.11,z1:Fm.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),mo=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function vh(i,t){let e=Qn,n=e.bridge;if(!mo(e.bounds,i,t))return mo(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!mo(e.approach,e.approach.x1,t))return null;if(mo(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return mo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>zd(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function pr(i,t){let e=Qn.bridge;if(!mo(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var Ev=Qn.eastGate,km=94.46,Vm=97.42,Nd=-82.52,Om=-64.22,Bm=(km+Vm)/2,mr=Object.freeze({entry:Ev,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Nd+.12,z1:Om-.12}],frame:{west:km,east:Vm,north:Nd,south:Om,center:Bm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:Bm,z:Nd,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Mh(i,t){let e=mr;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var tn=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Bn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),kn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function Fs(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let f=Math.sign(o-l);return tn(r-n,r+n,Math.min(l-f*u,o+f*d),Math.max(l-f*u,o+f*d))}let p=Math.sign(r-c);return tn(Math.min(c-p*u,r+p*d),Math.max(c-p*u,r+p*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var Sh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:tn(16.7,48.2,-.68,17.92),gates:[Bn("n",26.92),Bn("e",4.25),Bn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[tn(18.14,23.93,1.3,7.85),tn(35.35,45.55,1.12,3),tn(33.8,45.55,6.35,9.2)],trees:[kn(20.3,5.08,1),kn(38.57,2,2),kn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:tn(19.2,31.72,10,16.62),door:Bn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:tn(36.03,45.51,11.02,16.53),door:Bn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:tn(9.84,40.02,-43.96,-25.34),gates:[Bn("s",18.25),Bn("e",-36.73),Bn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[tn(11.98,15.92,-32.95,-26.96),tn(21.05,28.42,-32.67,-27.14),tn(33,38.67,-34.51,-27.22),tn(27.5,35.86,-42.42,-38.76)],trees:[kn(13.71,-29.3,3),kn(26.45,-29.53,0),kn(35.29,-31.32,2),kn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:tn(11.53,25.24,-42.35,-34.62),door:Bn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:tn(68.22,93.49,-49.76,-11.72),gates:[Bn("w",-17.44),Bn("w",-36.73),Bn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[tn(70.14,76.37,-48.12,-39.42),tn(79.8,91.74,-47.62,-38.86),tn(69.53,72.19,-32.22,-22.05),tn(80.04,91.09,-18.96,-13.02)],trees:[kn(72.57,-44.12,1),kn(87.87,-43.83,0),kn(70.69,-27.49,4),kn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:tn(79.03,91.63,-29.82,-20.3),door:Bn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:tn(53.03,100.29,-94.76,-85.35),gates:[Bn("s",54.34),Bn("s",95.94),Bn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[tn(57.28,69.94,-93.47,-90.96),tn(79.25,92.89,-93.47,-90.96),tn(61.35,71.22,-88.16,-86.29),tn(78.81,91.72,-88.16,-86.29)],trees:[kn(60.32,-92.05,4),kn(67.59,-92.07,0),kn(82.57,-92.06,2),kn(90.03,-92.03,3),kn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Fd=[Fs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Fs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Fs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Fs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Fs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Fs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Fs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Fs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],bh=Object.freeze({courts:Sh,links:Fd}),Od=Object.fromEntries([...Sh,...Fd,...Sh.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),Gm=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),Tv=(i,t,e)=>i==="w"||i==="e"?e:t,Hm=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(Tv(i,e,n)-t.axis)<1.13;function wh(i,t){for(let e of Fd)if(e.arms.some(n=>sn(n,i,t)))return{id:e.id,surface:"stone"};for(let e of Sh){let n=e.bounds;if(sn(n,i,t)){if(Gm(n,i,t,.32).some(s=>!e.gates.some(r=>Hm(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(sn(tn(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!Gm(r,i,t,.21).every(a=>Hm(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>sn(s,i,t))?"grass":"stone"}}}return null}var Vn=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Ba=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],gr=2.16,Av=Ba.slice(1).map(([i,t],e)=>{let[n,s]=Ba[e],r=e===0?.34:gr,o=e===Ba.length-2?.34:gr;if(i===n){let c=Math.sign(t-s);return Vn(i-gr,i+gr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return Vn(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-gr,t+gr)}),Bd=Vn(240.13,258.53,-104.05,-91.35),Cv=Vn(241.37,257.24,-112.24,-103.98),Rv=Vn(240.94,258.05,-107.08,-103.98),Th=Vn(252.56,257.86,-112.33,-107.08),Eh=249.34,Oa=254.48,Iv=[{id:"juniorRoomWest",x:243.68,bounds:Vn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Vn(246.43,252.56,-112.33,-107.08)}],ti=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),Pv=1.51,go=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Pv,arms:[Vn(258.18,275.51,-102.51,-99.49),Vn(272.49,275.51,-114.34,-99.49)],bounds:Vn(260,285,-134,-114),lawns:[Vn(261.12,269.02,-126.44,-115.6),Vn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Lv(i,t){let e=go;if(e.arms.some(s=>sn(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!sn(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>sn(s,i,t))?"grass":"stone"}}var Os=Object.freeze({line:Ba,arms:Av,w:gr,court:Bd,room:Th,threshold:Oa,gallery:Rv,courtyardEntry:Eh,adjacentRooms:Iv,lawns:[Vn(241.66,246.31,-101.98,-94.48),Vn(252.03,257.07,-102.72,-101.78),Vn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ti("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ti("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ti("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ti("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ti("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ti("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ti("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ti("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ti("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ti("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ti("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Eh,Bd.z0,"z",1),{...ti("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Oa,Th.z1,"z",0),portal:"quarters"},ti("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ti("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ba,[244.7,-95.12],[249.34,-99.7],[Eh,Bd.z0],[Eh,-105.65],[Oa,-105.65],[Oa,Th.z1]]});function ka(i,t){let e=Os;if(e.arms.some(r=>sn(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return sn(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:sn(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-go.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>sn(r,i,t))?"grass":"stone"}:Lv(i,t)}function Wm(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!sn(Cv,t,e)&&!sn(Th,t,e)?null:!ka(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Oa,z:-105.74,yaw:0,pitch:-.04}:null}function Ah(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Xm(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var Va={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:En.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:En.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:Sn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:an.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:an.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:mr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[pn.exits.east.x,0,pn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[En.entries.toCourt.x,0,En.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[Sn.entry.x,0,Sn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[an.entry.x,0,an.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[an.eastGate.x,0,an.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[mr.entry.x,0,mr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Dv=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,kd=Nm;var qm=(i,t,e)=>Ns(i,t)+pr(i,t)+Nf(i,t,e);function Ga(i,t,e){return e===!0?$i(i,t)!==null:e===!1&&ou(i,t)&&($i(i,t)??0)>.19?!1:!!ka(i,t)||!!wh(i,t)||!!Mh(i,t)||!!vh(i,t)||!!yh(i,t)||!!_h(i,t)||!!xh(i,t)||!!kd(i,t)||Va.rooms.gallery.walkable.some(n=>Dv(n,i,t))||!!_c(i,t,!0,e)}function Ym(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=$i(a,c),u=r?$i(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&ou(a,c)){i=a,t=c,r=!0;return}Ga(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function Zm(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function Jm(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var $m={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function Km(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<$m.z0||t>$m.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Uv(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var hs=(i,t={})=>new ir({color:i,roughness:.84,...t});function xr(i,t,e,n){let s=new dn;return s.setIndex(t),s.setAttribute("position",new we(i,3)),n&&s.setAttribute("color",new we(n,3)),s.computeVertexNormals(),new Le(s,e)}function jm(i={}){let t=new Nn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new xe(i.base??"#f4dec2"),c=new xe(i.spots??"#e57432"),l=new xe("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let _=0;_<e.length;_++)for(let b=0;b<o;b++){let[g,m,P]=e[_],v=b/o*Math.PI*2;n.push(g,Math.cos(v)*m,Math.sin(v)*P);let S=4;for(let[z,F,E,M]of u){let V=Math.atan2(Math.sin(v-F),Math.cos(v-F));S=Math.min(S,Math.hypot((g-z)/E,V/M)+Math.sin(v*7+g*51)*.066+Math.cos(v*4-g*28)*.06)}let B=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),I=Math.sin(g*193+Math.sin(v*7)*.49)*Math.sin(v*51+g*66);if(B.multiplyScalar(.98+.053*I),g>.19&&g<.25&&Math.cos(v)>.94&&B.lerp(l,.2),r.push(B.r,B.g,B.b),_){let z=(_-1)*o+b,F=(_-1)*o+(b+1)%o;s.push(z,z+o,F,F,z+o,F+o)}}let d=xr(n,s,hs("#fff",{vertexColors:!0,side:fn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let p=hs("#d6a177",{side:fn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),f=new Nn;f.position.x=-.37,f.add(xr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],p)),t.add(f);for(let _ of[-1,1]){let b=xr([.14,-.024,_*.075,-.04,-.055,_*.11,-.16,-.042,_*.235,-.01,-.029,_*.191],[0,1,2,0,2,3],p);t.add(b);let g=new Le(new Hi(.016,10,7),hs("#31211d",{roughness:.57}));g.position.set(.248,.038,_*.081),t.add(g)}return t.add(xr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],p)),{fish:t,tail:f}}function Qm(i,t,e){let n=new Nn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new xe(e%2?"#3e623d":"#557747"),d=new xe("#87a36e"),p=new xe("#7d7250"),f=Math.PI*2-a*2;for(let _=0;_<=l;_++)for(let b=0;b<=c;b++){let g=_/l,m=t+a+f*b/c,P=i*g*(.973+Math.cos(b*.39)*.032+Math.sin(b*.11)*.02),v=.004+.012*g*g*Math.sin(b*.25)-.004*g;s.push(Math.cos(m)*P,v,Math.sin(m)*P);let S=u.clone().lerp(p,g**8*.27),B=Math.pow(Math.max(0,Math.cos(b*Math.PI/6+g*.47)),30)*(.4+g*.6);if(S.lerp(d,B*.27+Math.sin(b*.3+g*7)**2*.093),o.push(S.r,S.g,S.b),_&&b){let I=_*(c+1)+b,z=(_-1)*(c+1)+b;r.push(z-1,z,I-1,z,I,I-1)}}return n.add(xr(s,r,hs("#fff",{vertexColors:!0,side:fn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function t0(i="#d68698"){let t=new Nn,e=new Nn,n=hs("#fff",{vertexColors:!0,side:fn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=hs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Le(new Hi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),p=new Le(new Hi(.0037,7,5),s);p.scale.y=1.38,p.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(p)}let o=new xe("#f6e5cb"),a=new xe(i),c=new xe("#e9b69f");for(let[l,u,d,p,f]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let _=[],b=[],g=[];for(let v=0;v<l;v++){let S=f+v/l*Math.PI*2+.046*Math.sin(v*2.3),B=_.length/3,I=Math.cos(S),z=Math.sin(S),F=1+.088*Math.sin(v*2.41);for(let E=0;E<=12;E++){let M=E/12,V=.025+u*M*F,j=d*(.036+.964*Math.sin(Math.PI*M)**.73);for(let J=0;J<=6;J++){let tt=J/6*2-1,ht=.017+p*M**1.18+tt*tt*.021*Math.sin(M*Math.PI)-.017*Math.pow(M,6);_.push(I*V-z*j*tt,ht,z*V+I*j*tt);let et=Math.exp(-tt*tt*62)*.07,_t=o.clone().lerp(c,(1-M)**3*.52).lerp(a,.06+.4*Math.pow(M,2.1)+Math.abs(tt)**3*.25+et);if(g.push(_t.r,_t.g,_t.b),E&&J){let it=B+E*7+J,yt=it-7;b.push(yt-1,yt,it-1,yt,it,it-1)}}}}e.add(xr(_,b,n,g))}return t.add(e),t}function zv(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new ci(n);o.colorSpace=Qe,o.minFilter=Xi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,p],f)=>{let _=new Le(new Mi(d,p),new vi({map:o,color:f%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return _.position.set(l,e+.002,u),_.rotation.x=-Math.PI*.5,_.rotation.z=.13*(f-1.42),_.renderOrder=3,i.add(_),_});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function e0(i,t,e,n,s,r,o){let a=new Le(t(),hs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new Le(t(),hs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function n0(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;e0(i,()=>new Mi(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=zv(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([f,_,b,g],m)=>{let P=Qm(b,g,m);return P.position.set(f,o+.012,_),i.add(P),P}),u=t0();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:p}=jm();return i.add(d),f=>{let _=f===null,b=f??0,g=Uv(b,_);d.position.set(g.x,g.y,g.z),d.rotation.y=g.yaw,p.rotation.y=_?.09:Math.sin(b*.0072)*.34,a(b,_);for(let m=0;m<l.length;m++)l[m].position.y=o+.013+(_?0:Math.sin(b*.0012+m)*.005);u.position.y=o+.026+(_?0:Math.sin(b*.00135+.7)*.006)}}function Ch(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;e0(i,()=>{let I=l?new fa(1,72):new Mi(2,2);return I.scale(o,a,1),I},s,r,c,e,n);let f=l?Array.from({length:72},(I,z)=>[o*Math.cos(z*Math.PI/36),a*Math.sin(z*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],_=[],b=[];for(let[I,z]of f)_.push(s+I,c+.012,r+z,s+I,c-.477,r+z);for(let I=0;I<f.length;I++){let z=2*I,F=2*((I+1)%f.length);b.push(z,z+1,F,F,z+1,F+1)}let g=xr(_,b,hs("#3c4642",{side:fn,emissive:"#122326",emissiveIntensity:.31}));i.add(g);let m=[],P=[],v=[];for(let[I,z]of u.entries()){let[F,E,M,V]=z;for(let[J,tt]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ht,et,_t]=tt,it=Qm(_t*M,1.3*(I+J),I+J);it.position.set(s+F+ht*M,c+.012,r+E+et*M),i.add(it),m.push(it)}let j=t0(V);j.scale.setScalar(M),j.position.set(s+F,c+.035,r+E),i.add(j),P.push(j)}let S=new Ma(.91,1,44);for(let[I,z]of d.entries()){let F=jm(I%2?{base:"#e4b466",spots:"#c75d38"}:{});F.fish.scale.setScalar(z[4]),i.add(F.fish);let E=new Le(S,new vi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:fn}));E.rotation.x=-Math.PI*.5,E.position.y=c+.005,E.renderOrder=2,i.add(E),v.push({...F,lane:z,wake:E})}let B=!1;return(I,z=s,F=r)=>{if(B&&Math.hypot(z-s,F-r)>34)return;B=!0;let E=I===null,M=I??0;for(let[V,{fish:j,tail:J,wake:tt,lane:ht}]of v.entries()){let[et,_t,it,yt,At,Yt,se]=ht,fe=Yt+M*se,dt=Math.cos(fe),Et=Math.sin(fe);j.position.set(s+et+it*dt,c-.133+Math.sin(fe*2)*.012,r+_t+yt*Et),j.rotation.y=Math.atan2(-yt*dt,-it*Et),J.rotation.y=E?.08:Math.sin(M*.0069+V*1.1)*.29;let Bt=(M*7e-4+V*.37)%1;tt.position.x=j.position.x,tt.position.z=j.position.z,tt.scale.setScalar((.12+.22*Bt)*At),tt.material.opacity=(1-Bt)*.19}for(let[V,j]of m.entries())j.position.y=c+.013+(E?0:Math.sin(M*.0012+V)*.005);for(let[V,j]of P.entries())j.position.y=c+.035+(E?0:Math.sin(M*.00135+V*.7)*.006)}}var Tn=i=>document.getElementById(i),us=Tn("view"),ui=Tn("walk"),_r=Tn("guide"),di=Tn("stick"),Vd=Tn("portal"),i0=Tn("enter"),Rh=matchMedia("(prefers-reduced-motion: reduce)").matches,bn;try{bn=new mh({canvas:us,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{Tn("unsupported").hidden=!1,Tn("controls").hidden=!0,Tn("help").hidden=!0,di.style.display="none"}if(bn)try{Nv()}catch(i){Tn("unsupported").hidden=!1,Tn("controls").hidden=!0,Tn("help").hidden=!0,di.style.display="none",console.error(i)}function Nv(){let i=new ha;i.background=new xe("#425064"),i.fog=new la("#425064",.0265);let t=new Pn(65,1,.065,70);t.rotation.order="YXZ",bn.outputColorSpace=Qe,bn.toneMapping=Rl,bn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(bn.shadowMap.enabled=!0,bn.shadowMap.type=Ml);let n=()=>{let h=ui.clientWidth,x=ui.clientHeight;!h||!x||(t.aspect=h/x,t.fov=h<x?74:61,t.updateProjectionMatrix(),bn.setPixelRatio(Math.min(devicePixelRatio,h<x?1.5:1.55)),bn.setSize(h,x,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let x=document.createElement("canvas");x.width=x.height=256;let y=x.getContext("2d");if(h==="wood"){y.fillStyle="#98644d",y.fillRect(0,0,256,256);for(let L=0;L<520;L++){let R=s(L)*256,D=s(L+100)*256;y.strokeStyle=L%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",y.lineWidth=.25+s(L+65)*1.25,y.beginPath(),y.moveTo(R,D),y.bezierCurveTo(R-3,D+50,R+4,D+125,R-1,D+210),y.stroke()}for(let L=0;L<3800;L++)y.fillStyle=L%2?"#25140b0d":"#fff0c20c",y.fillRect(s(L+1e3)*256,s(L+1943)*256,s(L+19)*5+1,s(L+83)*2+1)}else if(h==="stone"){y.fillStyle="#8c8a83",y.fillRect(0,0,256,256);for(let L=0;L<7e3;L++){let R=s(L+583)*.1;y.fillStyle=L%2?"rgba(25,27,34,"+R+")":"rgba(255,235,204,"+R+")";let D=1+s(L+443)*5;y.fillRect(s(L+1e3)*256,s(L+1943)*256,D,D*.77)}for(let L=0;L<14;L++){let R=y.createRadialGradient(s(L+14)*256,s(L+21)*256,0,s(L+14)*256,s(L+21)*256,45);R.addColorStop(0,L%2?"#f7dab821":"#181f2a2a"),R.addColorStop(1,"#71666f00"),y.fillStyle=R,y.fillRect(0,0,256,256)}}else{let L=y.createRadialGradient(128,128,0,128,128,128);L.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),L.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),L.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),y.fillStyle=L,y.fillRect(0,0,256,256)}let A=new ci(x);return A.colorSpace=Qe,A.wrapS=A.wrapT=yi,A.anisotropy=Math.min(5,bn.capabilities.getMaxAnisotropy()),A}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Ea,d=0;ui.dataset.artCount="0";function p(){e&&(bn.shadowMap.needsUpdate=!0),ui.dataset.artCount=String(++d)}function f(h,x,{bump:y=0,repeatX:A=1,repeatY:L=1}={}){return u.load("textures/"+h,R=>{R.colorSpace=Qe,R.wrapS=R.wrapT=yi,R.repeat.set(A,L),R.anisotropy=Math.min(8,bn.capabilities.getMaxAnisotropy());for(let D of x)D.map=R,y>0&&(D.bumpMap=R,D.bumpScale=y),D.needsUpdate=!0;p()},void 0,()=>{})}function _(){let h=document.createElement("canvas");h.width=128,h.height=256;let x=h.getContext("2d"),y=x.createRadialGradient(63,132,5,63,132,132);y.addColorStop(0,"#fff2cb"),y.addColorStop(.44,"#eec18b"),y.addColorStop(.78,"#b27650"),y.addColorStop(1,"#754027"),x.fillStyle=y,x.fillRect(0,0,128,256);for(let L=0;L<3900;L++)x.fillStyle=L%3?"#5e3a221d":"#fff4d818",x.fillRect(s(L+700)*128,s(L+21)*256,.6+s(L+38)*1.3,1+s(L+447)*5);let A=new ci(h);return A.colorSpace=Qe,A.wrapS=yi,A}let b=document.createElement("canvas");b.width=1024,b.height=512;let g=b.getContext("2d"),m=g.createLinearGradient(0,0,0,512);for(let[h,x]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])m.addColorStop(h,x);g.fillStyle=m,g.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let x=s(h+518)*1024,y=165+s(h+701)*100,A=12+s(h+629)*84,L=g.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),L.addColorStop(1,"#51596400"),g.save(),g.translate(x,y),g.scale(A,3+s(h+859)*7),g.fillStyle=L,g.fillRect(-1,-1,2,2),g.restore()}let P=new ci(b);P.colorSpace=Qe,P.mapping=so,i.background=P;let v=(h,x=null,y=.76,A=0,L={})=>new ir({color:h,map:x,roughness:y,metalness:A,...L}),S=v("#d6b3ab",o,.47),B=v("#e0b7a0",o,.54),I=v("#66504a",o,.57),z=v("#d7b092",o,.49),F=v("#58483b",o,.61),E=v("#91735b",o,.59),M=v("#427575",o,.73),V=v("#3d515e",o),j=v("#748d6a",o,.75),J=v("#cf9849",null,.51,.32),tt=v("#5d513d",null,.44,.49),ht=v("#c4bcb0",a,.73),et=v("#9f9690",a,.74),_t=v("#8e7770",a,.89),it=document.createElement("canvas");it.width=it.height=512;let yt=it.getContext("2d");yt.fillStyle="#a5a29a",yt.fillRect(0,0,512,512),yt.globalAlpha=.34,yt.drawImage(a.image,0,0,512,512),yt.globalAlpha=1;for(let h=0;h<24;h++){let x=s(h+307)*512,y=s(h+408)*512,A=22+s(h+587)*65,L=yt.createRadialGradient(x,y,0,x,y,A);L.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),L.addColorStop(1,"#00000000"),yt.fillStyle=L,yt.fillRect(x-A,y-A,A*2,A*2)}for(let h=0;h<4;h++){let x=h*128,y=h%2?128:0;for(let A=-1;A<2;A++){let L=A*256+y,R=h*2+(A+2)%2+2e3;yt.fillStyle=s(R)>.5?"#d9d3c712":"#635f5816",yt.fillRect(L,x,256,128),yt.fillStyle="#46423b34",yt.fillRect(L,x,256,2),yt.fillRect(L,x,2,128),yt.fillStyle="#e7ded124",yt.fillRect(L,x+2,256,1),yt.fillRect(L+2,x,1,128)}}let At=new ci(it);At.colorSpace=Qe,At.wrapS=At.wrapT=yi,At.anisotropy=Math.min(8,bn.capabilities.getMaxAnisotropy());let Yt=v("#c6c1b6",At,.94),se=v("#bcb7aa",At,.92),fe=[],dt=[];function Et(h,x,y=Yt,A=null){let L=new dn,R=A||[];if(!A)for(let O=0;O<h.length;O+=3)R.push(h[O]/4.24,-h[O+2]/4.24);L.setIndex(x),L.setAttribute("position",new we(h,3)),L.setAttribute("uv",new we(R,2)),L.computeVertexNormals();let D=new Le(L,y);D.receiveShadow=e,i.add(D)}function Bt(){let h=[],x=[];for(let y of Go(fe,dt)){let A=h.length/3,L=.004;h.push(y.x0,L,y.z0,y.x0,L,y.z1,y.x1,L,y.z0,y.x1,L,y.z1),x.push(A,A+1,A+2,A+1,A+3,A+2)}Et(h,x)}function Ut(h,x){let y=[],A=[];for(let R=0;R<=32;R++){let D=h.x0+(h.x1-h.x0)*R/32,O=(h.z0+h.z1)/2,k=x(D,O)+.032;if(y.push(D,k,h.z0,D,k,h.z1),R){let ot=R*2;A.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}Et(y,A,se)}let ie=v("#777878",a,.84),Ae=v("#777d80",a,.86),Rt=document.createElement("canvas");Rt.width=Rt.height=256;let Ce=Rt.getContext("2d");Ce.fillStyle="#46533b",Ce.fillRect(0,0,256,256);for(let h=0;h<26;h++){let x=s(h+871)*256,y=s(h+187)*256,A=21+s(h+31)*26,L=Ce.createRadialGradient(x,y,0,x,y,A);L.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),L.addColorStop(1,"#0000"),Ce.fillStyle=L,Ce.fillRect(x-A,y-A,A*2,A*2)}for(let h=0;h<3600;h++){let x=s(h+100)*256,y=s(h+1387)*256;Ce.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Ce.lineWidth=.6+s(h+57)*.8,Ce.beginPath(),Ce.moveTo(x,y),Ce.lineTo(x+s(h+11)*3-1.6,y+s(h+576)*3.9),Ce.stroke()}let Ue=new ci(Rt);Ue.colorSpace=Qe,Ue.wrapS=Ue.wrapT=yi,Ue.repeat.set(3.1,2.4),Ue.anisotropy=Math.min(5,bn.capabilities.getMaxAnisotropy());let ye=v("#aab78e",Ue,1),H=_(),$e=v("#b9a184",H,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:H}),Re=v("#e9c78e",H,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:H}),ve=v("#f3d9b8",null,.52,.09),Jt=v("#f4d0a6",null,.62,.08),Vt=v("#e5b97c",null,.53,.13);f("lacquer.webp",[S,B,z],{bump:.02}),f("stone.webp",[ht,et],{bump:.019}),f("plaster.webp",[_t],{bump:.014}),f("filigree.webp",[ve,Vt,Jt],{bump:.01});let oe=v("#843a2b",null,.88),Me=v("#813d42",o,.88),Ie=v("#af8852",null,.62,.18),N=v("#343e46",null,.83),w=v("#6e6445",null,.79),K=new Is(1,1,1),ft=new qn(1,1,1,16),gt=new Hi(1,16,10),lt=new Mi(1,1),Kt=new qn(.226,.315,1,6),It=new qn(.245,.224,1,6),$t=new qn(.208,.177,.455,6),Qt=[],vt=[],kt=[],te=[],he=[];function mt(h,x,y,A,L,R,D,O=0,k=K,ot=0,at=0){Qt.push({x:h,y:x,z:y,w:A,h:L,d:R,m:D,rot:O,g:k,rx:ot,rz:at})}function W(...h){mt(...h)}function G(h,x,y,A,L,R,D="y"){mt(h,x,y,A,L,A,R,0,ft,D==="z"?Math.PI/2:0,D==="x"?Math.PI/2:0)}function Pt(h,x,y){let[A,L,R]=h;return[A+Math.cos(R)*x+Math.sin(R)*y,L-Math.sin(R)*x+Math.cos(R)*y]}function ct(h,x,y,A,L,R,D,O,k=0){let[ot,at]=Pt(h,x,A);W(ot,y,at,L,R,D,O,h[2]+k)}function qt(h,x,y,A,L,R,D=0){let O=new Le(new ba(A,L,5,20),R);return O.position.set(h,x,y),O.rotation.y=D,i.add(O),O}function Mt(h,x,y,A,L,R=!1,D=1,O=0){let k=new vi({map:L,transparent:!0,opacity:R?.37:.56,color:R?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...R?{blending:io}:{}}),ot=new Le(lt,k);ot.position.set(h,x,y),ot.rotation.x=-Math.PI/2,ot.rotation.z=O,ot.scale.set(A*D,A,1),ot.renderOrder=R?2:1,i.add(ot)}function ut(h,x,y=4.03){W(h,.119,x,.66,.23,.66,et),W(h,.255,x,.57,.1,.57,ht),G(h,.385,x,.268,.17,tt),G(h,2.1,x,.223,3.54,S),G(h,3.78,x,.238,.14,z),W(h,3.98,x,.67,.26,.67,B);for(let[A,L,R]of[[.78,4.12,M],[.63,4.23,j],[.87,4.32,I]])W(h,L,x,A,.12,A,R);Mt(h,.014,x,1.42,l),G(h,.422,x,.252,.04,J),G(h,3.719,x,.253,.034,J);for(let A of[.552,3.64]){let L=new Le(new qn(.226,.226,.143,23,1,!0),ve);L.position.set(h,A,x),i.add(L)}}function T(h,x,y,A,L=!0){let R=Math.min(.072,x*.092,y*.095),D=R*.72;L&&ct(h,0,A+y/2,.055,x,y,.05,$e);for(let k of[A,A+y])ct(h,0,k,0,x+R,.072,.097,I),ct(h,0,k,-.054,x-R,.012,.014,Vt);for(let k of[-1,1])ct(h,k*x*.5,A+y*.5,0,R,y,.096,z),ct(h,k*x*.5,A+y*.5,-.053,R*.19,y-.07,.014,Vt);let O=x>1.75?7:x>1.04?5:3;for(let k=1;k<=O;k++){let ot=x*(k/(O+1)-.5);ct(h,ot,A+y*.5,0,D*.58,y-.066,.059,z)}for(let k of[.205,.795])ct(h,0,A+y*k,-.013,x-R,D*.7,.091,I)}function U(h,x,y){let L=y*.77;G(h,3.88,x,.015,.55,tt),mt(h,3.14+.3,x,1,.125,1,I,.26,Kt),mt(h,3.14-.265,x,.91,.086,.91,I,.26,It);let R=new Le($t,Re.clone());R.position.set(h,3.14,x),R.rotation.y=.26,i.add(R),vt.push([R,L]),mt(h,3.14+.215,x,1.02,.049,1.02,Ie,.26,It),mt(h,3.14-.224,x,.87,.037,.87,Ie,.26,It);for(let O=0;O<6;O++){let k=O*Math.PI/3+.26;G(h+Math.sin(k)*.214,3.14,x+Math.cos(k)*.214,.014,.47,z)}G(h,3.14+.39,x,.065,.09,Ie),G(h,3.14-.34,x,.052,.09,Ie),G(h,3.14-.43,x,.034,.14,oe),G(h,3.14-.545,x,.031,.13,Me),G(h,3.14-.625,x,.023,.079,Ie);let D=new Le(new Mi(1.09,1.09),new vi({map:c,transparent:!0,opacity:.27,blending:io,depthWrite:!1}));D.position.set(h,3.14,x),i.add(D),vt.push([D,L,!0]),Mt(h-.12,.022,x,3.72,c,!0,.86)}function X(h,x,y,A=!1){for(let[L,R,D]of[[3.89,.13,J],[4.01,.26,I],[4.17,.102,M],[4.26,.085,j],[4.39,.2,S]])W(h,L,x,A?y:R,.1,A?R:y,D);for(let L of[-1,1]){let R=L*.137;W(h+(A?0:R),4.082,x+(A?R:0),A?y-.16:.035,.194,A?.035:y-.16,ve),W(h+(A?0:R*1.12),4.225,x+(A?R*1.12:0),A?y-.16:.022,.048,A?.022:y-.16,Vt)}}function $(h,x={}){let{outer:y=!1}=x;De.thresholds.find(D=>Math.hypot(h[0]-D.x,h[1]-D.z)<.09)&&(x={...x,open:!0});let L=Jm(h,x,ei(h[0],h[1])),R=y?S:z;for(let D of[-1,1])ct(h,D*1.41,1.77,0,.2,3.54,.34,R),ct(h,D*1.41,.2,0,.37,.31,.39,et);ct(h,0,3.38,0,3.03,.22,.41,R),ct(h,0,3.54,0,3.26,.145,.49,J),ct(h,0,3.71,0,3.3,.155,.48,M),ct(h,0,.065,0,2.64,.12,.43,E),de(h,L)}W(0,-.17,-2.61,4.52,.27,24.76,ie),W(5.22,-.171,-12.95,10.48,.27,4.57,ie),fe.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),W(-2.27,.005,-2.64,.13,.025,24.5,Ae),W(2.27,.005,-.59,.13,.025,20.56,Ae),W(4.1,.005,-15.19,12.76,.025,.13,Ae),W(6.34,.005,-10.71,8.2,.025,.13,Ae);let nt=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of nt)ut(-2.2,h),h>=-9.08&&ut(2.2,h);ut(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])ut(h,-15.18),h>2.2&&ut(h,-10.73);for(let h=0;h<nt.length-1;h++){let x=(nt[h]+nt[h+1])/2,y=nt[h]-nt[h+1];if(W(-2.32,1.88,x,.19,3.7,y,_t),W(-2.31,4.082,x,.2,.727,y,I),W(-2.19,.47,x,.11,.73,y-.19,S),W(-2.15,.85,x,.13,.1,y-.28,z),T([-2.16,x,-Math.PI/2],y-.62,1.88,1.04,!0),W(-2.086,3.112,x,.077,.32,y-.37,ve),W(-2.082,3.289,x,.067,.039,y-.34,J),Mt(-.65,.018,x+.035,3.1,c,!0,1.06,.08),X(-2.16,x,y),x>-10.4){X(2.16,x,y),W(2.21,.5,x,.22,.11,y-.3,z),W(2.21,.14,x,.22,.12,y-.28,et);for(let A=-2;A<=2;A++)W(2.21,.34,x+A*.44,.078,.34,.085,I)}}for(let h of[-15.21,-10.73]){let x=h<-14?2.16:2.28,y=10.14;for(let A=0;A<3;A++){let L=x+(y-x)*A/3,R=x+(y-x)*(A+1)/3,D=(L+R)/2,O=R-L;if(X(D,h,O,!0),h<-14)W(D,1.9,h,O,3.72,.17,_t),W(D,.44,h,O-.2,.72,.15,S),T([D,h+.17,Math.PI],O-.58,1.78,1.04,!0);else{W(D,.51,h,O-.24,.12,.24,z),W(D,.12,h,O-.27,.12,.22,et);for(let k=-2;k<=2;k++)W(D+k*.43,.33,h,.083,.32,.083,I)}}}W(0,1.84,-15.22,4.51,3.68,.22,_t),T([0,-14.99,Math.PI],2.65,1.78,1.03,!0),W(0,4.054,-15.16,4.51,.79,.18,I),W(0,3.814,-15.03,4.22,.216,.104,ve),W(0,3.971,-14.99,4.43,.04,.06,J);for(let h of[-1,1])W(h*1.8,1.67,9.47,.94,3.34,.2,S),W(h*1.43,1.65,10.1,.19,3.3,1.34,z);W(0,3.9,9.47,4.51,1.46,.2,I),W(0,-.074,10.16,2.88,.15,1.52,ie),W(0,3.33,10.16,2.88,.17,1.52,z),W(0,1.64,10.94,2.89,3.31,.16,I),T([0,10.79,0],2.42,1.78,1.03,!0);let rt=[],xt=new Map,pt=v("#474954",o,.88),St=v("#4b2824",o,.79),bt=v("#534a41",null,.59,.16),Nt=v("#a7836f",null,.91),Ct=v("#846650",null,.91),Ft=v("#261d1e",null,.93),Zt=new qn(.91,.7,1,7),ne=new qn(.79,1,1,9),re=new Set;function Ht(h,x){let[y,A]=Pt(h,x*1.93,h[3]*.71),L=[y,A,h[2]+(h[3]<0?Math.PI:0)],R=(O,k,ot,at,Tt,ee,Ot)=>ct(L,O,k,ot,at,Tt,ee,Ot),D=(O,k,ot,at,Tt,ee,Ot,pe=gt,me=0,Se=0)=>{let[Wn,ln]=Pt(L,O,ot);mt(Wn,k,ln,at,Tt,ee,Ot,L[2],pe,me,Se)};for(let O of[-1,1])R(O*.105,.042,.032,.136,.075,.237,tt),D(O*.105,.114,.055,.076,.092,.139,pt),D(O*.108,.199,-.026,.061,.14,.066,tt);R(-.117,.295,0,.123,.064,.148,Ie),R(.117,.295,0,.123,.064,.148,Ie),D(0,.64,-.006,.288,.68,.193,pt,Zt),D(0,1.08,-.012,.33,.52,.201,St,Zt);for(let O=0;O<6;O++)for(let k of[-.178,.175]){let ot=.891+O*.068,at=.266+.012*O;R(0,ot,k,at,.049,.044,O%2?bt:St);for(let Tt of[-1,1])R(Tt*at*.34,ot,k+Math.sign(k)*.027,.023,.024,.016,Ie)}for(let O of[-1,1])D(O*.192,1.25,-.004,.113,.139,.151,St),D(O*.216,1.254,.064,.088,.072,.089,bt),D(O*.202,1.025,.06,.094,.212,.086,pt,gt,0,O*.26),D(O*.109,.848,.178,.043,.066,.059,Nt);R(0,.871,.035,.347,.091,.315,St),R(0,.876,.199,.092,.057,.032,Ie),D(0,1.357,.004,.064,.074,.061,Ct),D(0,1.515,.03,.106,.133,.105,Nt),D(0,1.48,.112,.032,.049,.036,Ct);for(let O of[-1,1])D(O*.107,1.512,.031,.023,.037,.026,Ct),R(O*.041,1.537,.126,.026,.008,.013,Ft);return D(0,1.616,.023,.116,.112,.114,Ft),D(0,1.658,.025,.129,.125,.125,St,ne),R(0,1.611,.042,.26,.034,.251,tt),D(0,1.733,.024,.047,.065,.044,St),R(0,1.65,.145,.041,.046,.017,Ie),[y,A]}function de(h,x){if(re.has(x.id))return;re.add(x.id);let y=new Nn,A=[],L=[],R=[];y.position.set(x.x,0,x.z),y.rotation.y=h[2];let D=(O,k,ot,at,Tt,ee,Ot,pe)=>{let me=new yn;me.position.set(k,ot,at),me.scale.set(Tt,ee,Ot),O.add(me);let Se=De.gates.some(Jn=>Jn.id===x.id)?Math.floor(x.x/66)+","+Math.floor(x.z/66):"legacy",Wn=pe.id+"|"+Se,ln=xt.get(Wn);ln||(ln={mat:pe,parts:[],mesh:null},xt.set(Wn,ln));let mi={node:me,batch:ln,i:ln.parts.length};ln.parts.push(mi),R.push(mi)};for(let O of[-1,1]){let k=new Nn;k.position.x=O*1.28,y.add(k),A.push({pivot:k,side:O});let ot=-O*.64;D(k,ot,1.657,0,1.267,2.994,.119,S),x.portal&&O===1&&D(k,-1.279,1.657,0,.061,2.994,.142,z);for(let at of[-1,1]){let Tt=at*.068;D(k,ot,1,Tt,1.046,1.015,.026,z),D(k,ot,2.43,Tt,1.046,1.007,.026,z);for(let ee of[1.5,1.69,2.92])D(k,ot,ee,Tt,1.206,.047,.081,I);for(let ee of[-1,1])D(k,ot+ee*.503,2.43,Tt,.031,1.02,.051,Vt),D(k,ot+ee*.491,1,Tt,.025,.99,.047,E);for(let ee of[-.31,0,.31])D(k,ot+ee,2.43,Tt,.031,.896,.051,I);D(k,-O*1.03,1.387,Tt,.126,.163,.052,Ie),D(k,-O*1.036,1.347,at*.107,.059,.071,.047,tt)}}if(x.guardSide)for(let O of x.pair?[-1,1]:[1])L.push(Ht([...h,x.guardSide],O));y.updateMatrixWorld(!0),rt.push({gate:x,group:y,parts:R,angle:h[2],hinges:A,guards:L,open:0,waiting:!1,swing:1,access:"unbuilt"})}function Ge(){for(let h of xt.values()){let x=new Kr(K,h.mat,h.parts.length);for(let y of h.parts)x.setMatrixAt(y.i,y.node.matrixWorld);x.receiveShadow=e,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.boundingSphere.radius+=1.55,h.mesh=x,i.add(x)}}function rn(h){for(let{pivot:x,side:y}of h.hinges)x.rotation.y=y*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:x,batch:y,i:A}of h.parts)y.mesh.setMatrixAt(A,x.matrixWorld),y.mesh.instanceMatrix.needsUpdate=!0}function ei(h,x){return Os.gates.find(y=>Math.hypot(h-y.x,x-y.z)<.15)||De.gates.find(y=>Math.hypot(h-y.x,x-y.z)<.1)||De.thresholds.filter(y=>Math.hypot(h-y.x,x-y.z)<.1).map(y=>({...y,label:y.name,guardSide:1,pair:!0}))[0]}function ni(h,x,y,A=!1){for(let L of rt){if(!L.open&&!L.waiting&&Math.abs(L.gate.x-h)>4.4&&L.access!=="portal"||!L.open&&!L.waiting&&Math.abs(L.gate.z-x)>4.4&&L.access!=="portal")continue;let R=Ah(h,x,L.gate,L.waiting),D=L.access==="open"&&(R.near||!R.clear&&L.open>.55);if(D&&!L.waiting&&L.open<.02){let k=(h-L.gate.x)*Math.sin(L.angle)+(x-L.gate.z)*Math.cos(L.angle);L.swing=L.gate.id==="cabinet"||k<=0?1:-1}L.waiting=D;let O=Xm(L.open,D,y,Rh||A);L.open!==O&&(L.open=O,rn(L))}}function bi(h,x){return rt.every(y=>{let A=y.gate;if(Math.abs(A.x-h)>3.2||Math.abs(A.z-x)>3.2)return!0;let L=Ah(h,x,A);return(A.id==="cross"||A.id==="screen")&&Math.abs(L.along)<.19&&Math.abs(L.cross)>1.23&&Math.abs(L.cross)<Os.w+.06?!1:(y.access==="open"&&y.open>=.78||L.clear)&&y.guards.every(([D,O])=>Math.hypot(h-D,x-O)>.27)})}$([0,9.3,0]),$([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])U(-.1,h,h+8);U(4.3,-12.95,6),U(8.35,-12.95,7);let C=v("#625e57",o,.86),Z=v("#536a69",o,.86);function Q(h,x,y,A,L,R=!1){if(A<.33||L<.44)return;let D=(k,ot,at,Tt,ee,Ot,pe=0)=>W(h+(R?ot:k),y+pe,x+(R?k:ot),R?ee:Tt,at,R?Tt:ee,Ot);D(0,0,.048,L*.64,A,C);for(let k of[-1,1])D(k*L*.33,0,.071,.085,A,Z,-.014),D(k*L*.371,0,.094,.035,A,Vt,-.022);let O=Math.max(1,Math.floor(A/2.8));for(let k=0;k<O;k++){let ot=(k+.5)*A/O-A*.5;D(0,ot,.088,L*.71,.175,I,-.017),D(0,ot,.096,L*.59,.047,Z,-.021)}}W(0,4.56,-2.66,4.7,.26,24.8,I),W(6.26,4.56,-12.95,8.1,.26,4.6,I),Q(0,-2.57,4.404,23.72,4.4),Q(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let x=9.18-.714*h;W(0,4.35,x,4.66,.136,.105,h%4===0?M:E),h%4===0&&W(0,4.22,x,4.68,.07,.25,I)}for(let h=0;h<12;h++){let x=2.24+h*.707;W(x,4.35,-12.95,.1,.133,4.64,h%4===0?M:E),h%4===0&&W(x,4.24,-12.95,.19,.09,4.56,I)}let st=v("#737d81",a);f("stone.webp",[st],{bump:.012,repeatX:8,repeatY:8}),W(6.8,-.52,3.6,8.9,.61,20.5,st),W(6.77,-.534,-8.7,8.91,.54,4.35,st);let Y=v("#aeaa9b",a,.61),wt=v("#686c6c",a,.8),Lt=document.createElement("canvas");Lt.width=256,Lt.height=128;let Gt=Lt.getContext("2d"),Wt=Gt.createLinearGradient(0,0,256,128);Wt.addColorStop(0,"#1c3032"),Wt.addColorStop(.52,"#304448"),Wt.addColorStop(1,"#243c40"),Gt.fillStyle=Wt,Gt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let x=s(h+4)*256,y=s(h+25)*128,A=6+s(h+378)*26;Gt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",Gt.lineWidth=.25+s(h+51)*.65,Gt.beginPath(),Gt.moveTo(x,y),Gt.quadraticCurveTo(x+A*.6,y+1.6,x+A,y-.47),Gt.stroke()}let ae=new ci(Lt);ae.colorSpace=Qe,ae.wrapS=ae.wrapT=yi,ae.repeat.set(2.2,1.8);let le=(h,x,y,A)=>W((h.x0+h.x1)*.5,x,(h.z0+h.z1)*.5,h.x1-h.x0,y,h.z1-h.z0,A),Dt=pn.bounds,jt=pn.pool,ze={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...ze,x1:jt.x0},{...ze,x0:jt.x1},{x0:jt.x0,x1:jt.x1,z0:ze.z0,z1:jt.z0},{x0:jt.x0,x1:jt.x1,z0:jt.z1,z1:ze.z1}])le(h,-.34,.34,st);fe.push(Dt),dt.push(jt,...pn.lawns);for(let h of pn.lawns)le(h,-.045,.106,ye);let en=n0(i,jt,ae,{lit:e}),Ne=v("#c0b9ab",a,.77),Ee=v("#928773",a,.83),ue=v("#a1865f",a,.71,.13),_n=v("#8b7c65",a,.89),ke=new qn(.093,.099,1,16),ii=new Hi(1,8,6);function ds(h,x,y,A){mt(h,x,y,.99,.029,.99,_n,0,ke,Math.PI/2),mt(h,x,y+A*.021,.027,.03,.023,ue,0,gt);for(let L=0;L<5;L++){let R=L*Math.PI*2/5;mt(h+Math.cos(R)*.045,x+Math.sin(R)*.045,y+A*.022,.028,.015,.016,ue,0,ii,0,R)}}let Gn=new qn(.071,.109,1,6),Bs=new qn(.087,.054,1,8);function He(h,x,y,A,{bridge:L=!1,height:R=.43,finish:D=()=>0}={}){let O=y-h,k=A-x,ot=Math.hypot(O,k);if(ot<.075)return;let at=-Math.atan2(k,O),Tt=O/ot,ee=k/ot,Ot=L?.5:.65,pe=Math.max(1,Math.round(ot/Ot)),me=ot/pe,Se=(R-.119)/.311,Wn=ln=>.119+(ln-.119)*Se;for(let ln=0;ln<pe;ln++){let mi=(ln+.5)*me,Jn=h+mi*Tt,Ai=x+mi*ee,tu=D(Jn,Ai),eu=L?Math.atan2(D(Jn+.015,Ai)-D(Jn-.015,Ai),.03):0;mt(Jn,tu+R,Ai,me+(L?.012:.003),.101,.129,Ne,at,K,0,eu),mt(Jn,tu+R-.067,Ai,me-.009,.035,.109,Ee,at,K,0,eu),mt(Jn,tu+.119,Ai,me-.011,.059,.139,Y,at,K,0,eu);for(let P0 of[-1,1]){let pf=mi+P0*me*.24,lc=h+pf*Tt,hc=x+pf*ee,nu=D(lc,hc);mt(lc,nu+Wn(.204),hc,.98,.131*Se,.98,Ne,at,Gn),mt(lc,nu+Wn(.284),hc,1,.088*Se,1,Ee,at,Bs),W(lc,nu+Wn(.352),hc,.111,.075*Se,.111,Y,at)}}for(let ln of[0,ot]){let mi=h+ln*Tt,Jn=x+ln*ee,Ai=D(mi,Jn);W(mi,Ai+.096,Jn,.24,.14,.24,Y,at),W(mi,Ai+R*.56,Jn,.183,R*.76,.183,Ne,at),W(mi,Ai+R+.032,Jn,.235,.079,.235,Ee,at),mt(mi,Ai+R+.113,Jn,.106,.074,.106,Ne,at,gt)}}let Fe=pn.bridges[0],mn=(Fe.z0+Fe.z1)/2,An=Fe.z1-Fe.z0;for(let h of[jt.x0,jt.x1]){let x=(jt.z0+jt.z1)/2,y=jt.z1-jt.z0,A=h===jt.x0?.062:-.062;W(h,-.258,x,.29,.61,y+.13,wt),W(h,.056,x,.291,.113,y+.18,Y),W(h,.118,x,.326,.047,y+.18,Ee);for(let[L,R]of[[jt.z0+.2,Fe.z0-.43],[Fe.z1+.39,-10.51],[-9.21,jt.z1-.21]])He(h+A,L,h+A,R)}for(let h of[jt.z0,jt.z1]){let x=(jt.x0+jt.x1)*.5,y=jt.x1-jt.x0,A=h===jt.z0?.073:-.073;W(x,-.258,h,y,.6,.24,wt),W(x,.057,h,y-.19,.112,.29,Y),W(x,.116,h,y-.23,.047,.31,Ee),He(jt.x0+.24,h+A,jt.x1-.24,h+A)}Ut(Fe,Ns);let Cn=21,fs=(Fe.x1-Fe.x0)/Cn;for(let h=0;h<Cn;h++){let x=Fe.x0+(h+.5)*fs,y=Ns(x,mn),A=Math.atan2(Ns(x+.01,mn)-Ns(x-.01,mn),.02);mt(x,y-.209,mn,fs+.022,.362,An+.3,wt,0,K,0,A);for(let L of[Fe.z0-.155,Fe.z1+.155])mt(x,y-.062,L,fs-.013,.173,.129,h%4?Y:Ne,0,K,0,A),mt(x,y+.028,L,fs+.004,.044,.159,Ee,0,K,0,A),h%3===1&&ds(x,y-.033,L+(L>mn?.071:-.071),L>mn?1:-1)}for(let h of[Fe.z0-.106,Fe.z1+.106]){let x=A=>Ns(A,mn),y=[Fe.x0+.05,Fe.x0+1.5,(Fe.x0+Fe.x1)*.5,Fe.x1-1.5,Fe.x1-.05];He(y[0],h,y.at(-1),h,{bridge:!0,height:.69,finish:x});for(let A of y.slice(1,-1)){let L=x(A);W(A,L+.379,h,.162,.757,.206,Ne),W(A,L+.749,h,.224,.098,.253,Ee),mt(A,L+.831,h,.122,.109,.122,Ne,0,gt)}}function cn(h,x,y,A){W(h,-.05,x,y+.6,.42,A+.75,et),W(h,1.53,x,y,2.7,A,_t);let L=x+A/2+.065;for(let D=-Math.floor(y/2);D<=Math.floor(y/2);D+=2)W(h+D,1.43,L,.15,2.63,.18,S),T([h+D+.82,L,Math.PI],1.28,1.71,.76,!0);let R=Math.atan2(1.06,A/2);for(let D of[-1,1])mt(h,3.34,x+D*A*.26,y+.85,.16,Math.hypot(A/2,1.06)+.65,N,0,K,D*R),W(h,2.83,x+D*(A/2+.35),y+.94,.16,.17,w);W(h,3.91,x,y+.46,.17,.15,w)}let Ha=document.createElement("canvas");Ha.width=512,Ha.height=128;let fi=Ha.getContext("2d");fi.fillStyle="#938e80",fi.fillRect(0,0,512,128),fi.globalAlpha=.38,fi.drawImage(a.image,0,0,512,128),fi.globalAlpha=1;for(let h=0;h<2;h++){let x=h*64,y=h*64;for(let A=-1;A<4;A++){let L=A*128+y;fi.fillStyle=A%3?"#615b5015":"#e0d7b921",fi.fillRect(L,x,128,64),fi.fillStyle="#504b413e",fi.fillRect(L,x,128,2),fi.fillRect(L,x,2,64),fi.fillStyle="#d5cec01f",fi.fillRect(L+2,x,1,64)}}let xo=new ci(Ha);xo.colorSpace=Qe,xo.wrapS=xo.wrapT=yi,xo.anisotropy=Math.min(8,bn.capabilities.getMaxAnisotropy());let s0=v("#ada99e",xo,.94,0,{side:fn}),Wa=[],Gd=[],Hd=[];function r0(h,x,y,A){for(let L of[-1,1]){let R=L*.218,D=.035,O=.375,k=y*.5,ot=Wa.length/3,at=A?h-k:x-k,Tt=at+y;A?Wa.push(at,D,x+R,Tt,D,x+R,at,O,x+R,Tt,O,x+R):Wa.push(h+R,D,at,h+R,D,Tt,h+R,O,at,h+R,O,Tt),Gd.push(at/2.86,0,Tt/2.86,0,at/2.86,1,Tt/2.86,1),Hd.push(ot,ot+1,ot+2,ot+2,ot+1,ot+3)}}function o0(){let h=new dn;h.setIndex(Hd),h.setAttribute("position",new we(Wa,3)),h.setAttribute("uv",new we(Gd,2)),h.computeVertexNormals();let x=new Le(h,s0);x.receiveShadow=e,i.add(x)}function Wd(h,x,y,A){if(y<.08)return;let L=(D,O,k,ot,at,Tt)=>W(h+(A?D:0),O,x+(A?0:D),A?k:at,ot,A?at:k,Tt);L(0,.202,y,.4,.408,et),r0(h,x,y,A),L(0,.415,y,.087,.445,Y),L(0,2.38,y,.051,.365,z),L(0,2.528,y+.035,.073,.485,E);for(let D of[-1,1])W(h+(A?0:D*.255),2.581,x+(A?D*.255:0),A?y+.04:.14,.07,A?.14:y+.04,w);let R=Math.floor(y/3.25);for(let D=1;D<=R;D++)L((D/(R+1)-.5)*y,.21,.115,.38,.451,Y)}function Ze(h,x,y){let A=(x+y)/2,L=y-x;W(h,1.18,A,.29,2.52,L,_t),Wd(h,A,L,!1),W(h,2.52,A,.53,.17,L+.12,N),W(h-.13,2.43,A,.17,.061,L+.1,w)}function Xe(h,x,y){let A=(x+y)/2,L=y-x;W(A,1.18,h,L,2.52,.29,_t),Wd(A,h,L,!0),W(A,2.52,h,L+.12,.17,.53,N),W(A,2.42,h+.13,L+.1,.058,.17,w)}let _o=pn.exits.east,yr=pn.exits.south,yo=pn.exits.north;Ze(Dt.x1+.3,Dt.z0,_o.z-1.42),Ze(Dt.x1+.3,_o.z+1.42,Dt.z1),Xe(Dt.z1-.24,Dt.x0,yr.x-1.42),Xe(Dt.z1-.24,yr.x+1.42,Dt.x1+.34),Xe(Dt.z0-.23,Dt.x0,yo.x-1.42),Xe(Dt.z0-.23,yo.x+1.42,Dt.x1+.34),Ze(Dt.x0+.225,Dt.z0,-14.91),Ze(Dt.x0+.225,-10.97,Dt.z1);function hn(h,x,y,A=!1,L={}){let R=[h,x,y];$(R,{outer:!0,open:A,...L});let D=Math.cos(y),O=-Math.sin(y);for(let k of[-1,1])ut(h+k*1.76*D,x+k*1.76*O,4.03);for(let k=-2;k<=2;k++){let ot=k*.22;ct(R,0,4.512-Math.abs(k)*.123,ot,4.31+Math.abs(k)*.14,.122,.277,N)}ct(R,0,4.67,0,4.48,.082,.15,w),ct(R,0,4.09,0,4.1,.15,.916,M)}hn(Dt.x1+.26,_o.z,Math.PI/2,!0),hn(yr.x,Dt.z1-.17,0,yr.open,{id:"yardSouth",label:yr.label}),hn(yo.x,Dt.z0-.16,Math.PI,yo.open,{id:"yardNorth",label:yo.label});let Yi=[Dt.x1+.26,_o.z,Math.PI/2],Xa=v("#a78350",null,.61,.29),a0=v("#4e382c",o,.69);ct(Yi,0,3.98,-.53,2.038,.78,.145,a0),ct(Yi,0,3.982,-.61,1.77,.753,.032,Jt);for(let h of[3.59,4.37])ct(Yi,0,h,-.608,2.11,.039,.096,Xa);for(let h of[-1,1]){let x=h*1.196;ct(Yi,x,3.945,-.57,.246,.63,.089,S),ct(Yi,x,4.31,-.567,.332,.07,.155,Xa),ct(Yi,h*1.56,4.22,-.427,.294,.13,.28,M),ct(Yi,h*1.56,4.13,-.431,.225,.06,.237,Xa),ct(Yi,h*1.57,3.65,-.396,.401,.12,.27,z)}for(let h=0;h<12;h++){let x=(h-5.5)*.291;ct(Yi,x,4.315,-.654,.093,.083,.05,[M,Xa,E][h%3])}let Ih=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,x,y]of e?Ih:[Ih[0],Ih[3]]){let A=new Aa("#ffbb78",y,5.6,2);A.position.set(h,1.71,x),i.add(A),Mt(h+.38,.012,x,1.24,l,!1,.73,.11)}let c0=new Ps(1,1),l0=v("#4e5441",a,.99),h0=v("#5c584c",a,.96);for(let h of pn.trees){for(let x=0;x<7;x++){let y=x*2.399+h.variant*.58,A=.14+s(x+h.variant*27)*.11,L=h.x+Math.cos(y)*A,R=h.z+Math.sin(y)*A;mt(L,.038,R,.093+s(x+19)*.043,.071+s(x+10)*.055,.084,x%3?h0:l0,y,c0,.16,.22)}Mt(h.x,.019,h.z,2.14,l,!1,.67,.34)}function ps(h,x){W(h,.076,x,.39,.14,.38,et),W(h,.19,x,.36,.15,.35,Y),W(h,.29,x,.28,.1,.27,et),G(h,.79,x,.092,1.11,I),G(h,.362,x,.115,.097,Ie),G(h,1.276,x,.121,.092,z),G(h,1.324,x,.15,.063,Ie),mt(h,1.354,x,.86,.075,.86,I,.26,It),mt(h,1.555,x,.85,.82,.85,Re,.26,$t);for(let y=0;y<6;y++){let A=y*Math.PI/3+.26;G(h+Math.sin(A)*.178,1.56,x+Math.cos(A)*.178,.012,.38,I)}mt(h,1.777,x,.96,.092,.96,Ie,.26,It),mt(h,1.854,x,1.1,.139,1.1,N,.26,Kt),G(h,1.961,x,.051,.075,Ie),Mt(h,.028,x,3.63,c,!0,.77)}for(let[h,x]of pn.posts)ps(h,x);let Hn=En.bounds,Ph=Hn.x1+.19,Lh=Hn.z0-.18,Dh=Hn.z1+.18;function Ln(h,x,y,A,L=!1){let R=x===A,D=R?y-h:A-x,O=(h+y)*.5,k=(x+A)*.5;W(O,1.9,k,R?D:.185,3.8,R?.185:D,_t),W(O,.49,k,R?D:.214,.78,R?.214:D,I),W(O,.91,k,R?D:.227,.084,R?.227:D,z);let ot=Math.max(1,Math.floor(D/1.13));if(D>.39)for(let at=0;at<ot;at++)for(let Tt of[-.118,.118]){let ee=((at+.5)/ot-.5)*D,Ot=D/ot-.091;W(O+(R?ee:Tt),.47,k+(R?Tt:ee),R?Ot:.043,.47,R?.043:Ot,z),W(O+(R?ee:Tt*1.22),.47,k+(R?Tt*1.22:ee),R?Ot-.068:.018,.36,R?.018:Ot-.068,I)}for(let at of[3.51,3.65,3.87])W(O,at,k,R?D:.22,.075,R?.22:D,at===3.65?ve:z);if(!L)for(let[at,Tt]of[[.23,1],[.77,-1]]){let ee=R?h+D*at:h,Ot=R?x:x+D*at,pe=Math.min(1.05,D*.36);W(ee,2.035,Ot,R?pe:.226,1.35,R?.226:pe,I);let me=R?[ee,Ot+.173,Math.PI]:[ee+.173,Ot,-Math.PI/2],Se=R?[ee,Ot-.173,0]:[ee-.173,Ot,Math.PI/2];T(me,pe-.11,1.29,1.39,!0),T(Se,pe-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Ln(...h);function ks(h,x,y,A){let L=O=>Array.from(new Set(h.flatMap(k=>[k[O+"0"],k[O+"1"]]))).sort((k,ot)=>k-ot),R=L("x"),D=L("z");for(let O=1;O<R.length;O++)for(let k=1;k<D.length;k++){let[ot,at,Tt,ee]=[R[O-1],R[O],D[k-1],D[k]],Ot=(ot+at)*.5,pe=(Tt+ee)*.5;h.some(me=>sn(me,Ot,pe))&&le({x0:ot,x1:at,z0:Tt,z1:ee},x,y,A)}}let Xd=En.approach.slice(0,4);fe.push(...En.approach),ks(Xd,4.14,.28,I),Q(37.22,-12.95,4.017,4.77,2.45,!0),Q(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let x=0;x<8;x++){let y=34.55+(h+.5)*1.01,A=-19.12+(x+.5)*1;if(!Xd.some(R=>sn(R,y,A)))continue;W(y,4,A,1.02,.105,.17,(x+h)%4===0?S:E)}for(let[h,x,y]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])U(h,x,y);fe.push(Hn),dt.push(...En.lawns);for(let h of En.lawns)le(h,-.045,.106,ye);Ze(Hn.x0-.16,Hn.z0,-18.8),Ze(Hn.x0-.16,-16.08,Hn.z1),hn(Hn.x0-.13,En.entries.toCourt.z,Math.PI/2,!0);let vo=En.exits.east,Mo=En.exits.north,So=En.exits.south;Ze(Ph,Hn.z0,vo.z-1.42),Ze(Ph,vo.z+1.42,Hn.z1),Xe(Lh,Hn.x0,Mo.x-1.42),Xe(Lh,Mo.x+1.42,Hn.x1+.19),Xe(Dh,Hn.x0,So.x-1.42),Xe(Dh,So.x+1.42,Hn.x1+.19),hn(Ph,vo.z,Math.PI/2,vo.open),hn(Mo.x,Lh,Math.PI,Mo.open,{id:"residenceNorth",label:Mo.label}),hn(So.x,Dh,0,So.open,{id:"residenceSouth",label:So.label}),cn(47.22,-28.54,8.63,3.71),cn(60.35,-4.75,6.65,3.66);for(let[h,x]of En.posts)ps(h,x);let si=Sn.bounds,vr=Sn.northGate,bo=Sn.eastGate,Uh=si.z0-.18,zh=si.z1+.18,Nh=si.x1+.18,Fh=si.x0-.15,wo=54.34,qd=52.92,Yd=55.76;fe.push(...Sn.approach),ks(Sn.approach,4.18,.24,I),Q(wo,-28.05,4.061,5.27,2.67);for(let h of[qd,Yd])Ln(h,-31,h,-24.83);for(let h=0;h<6;h++){let x=-30.61+h*1.03;W(wo,4.03,x,2.91,.132,.179,h%2?E:M)}U(wo,-28.16,18),fe.push(si),dt.push(...Sn.lawns);for(let h of Sn.lawns)le(h,-.045,.106,ye);Xe(zh,si.x0,qd),Xe(zh,Yd,si.x1),hn(wo,zh,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Xe(Uh,si.x0,vr.x-1.42),Xe(Uh,vr.x+1.42,si.x1),Ze(Nh,si.z0,bo.z-1.42),Ze(Nh,bo.z+1.42,si.z1),hn(vr.x,Uh,Math.PI,vr.open,{id:"northCourtNorth",label:vr.label}),hn(Nh,bo.z,Math.PI/2,bo.open,{id:"northCourtEast",label:bo.label});let Eo=Sn.westGate;Ze(Fh,si.z0,Eo.z-1.42),Ze(Fh,Eo.z+1.42,si.z1),hn(Fh,Eo.z,-Math.PI/2,Eo.open,{id:"northCourtWest",label:Eo.label});for(let h=0;h<Sn.arcade.length;h++){let x=Sn.arcade[h];if(ut(46.1,x,3.81),ut(47.24,x,3.81),Sn.arcade[h+1]-x<2.1){let y=x+.98;X(46.14,y,1.96),W(46.64,4.35,y,1.73,.27,2,I),W(46.64,4.52,y,2.06,.17,2.05,N)}}cn(47.47,-47.33,8.95,3.92),cn(60.49,-48.16,8.48,3.89);for(let[h,x]of Sn.posts)ps(h,x);let Ke=an.bounds,gn=an.pond,Mr=an.northGate,Vs=an.eastGate,qa=an.entry.x,Zd=52.88,Jd=55.8;fe.push(...an.approach),ks(an.approach,4.23,.23,I),Q(qa,-48.46,4.114,6.37,2.63);for(let h of[Zd,Jd])Ln(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let x=-50.94+h*1.03;W(qa,4.07,x,2.87,.135,.178,h%3?E:M)}U(qa,-48.23,21),Xe(Ke.z1+.15,Ke.x0,Zd),Xe(Ke.z1+.15,Jd,Ke.x1),hn(qa,Ke.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Xe(Ke.z0-.18,Ke.x0,Mr.x-1.42),Xe(Ke.z0-.18,Mr.x+1.42,Ke.x1+.19),Ze(Ke.x1+.18,Ke.z0,Vs.z-1.42),Ze(Ke.x1+.18,Vs.z+1.42,Ke.z1),Ze(Ke.x0-.16,Ke.z0,Ke.z1),hn(Mr.x,Ke.z0-.18,Math.PI,Mr.open,{id:"gardenNorth",label:Mr.label}),hn(Ke.x1+.18,Vs.z,Math.PI/2,Vs.open,{id:"gardenEast",label:Vs.label});let Gs=new to;Gs.moveTo(Ke.x0,-Ke.z0),Gs.lineTo(Ke.x1,-Ke.z0),Gs.lineTo(Ke.x1,-Ke.z1),Gs.lineTo(Ke.x0,-Ke.z1),Gs.closePath();let $d=new er;$d.absellipse(gn.x,-gn.z,gn.rx+.08,gn.rz+.08,0,Math.PI*2,!0),Gs.holes.push($d);let Kd=new Sa(Gs,42),Ya=Kd.attributes.uv;for(let h=0;h<Ya.count;h++)Ya.setXY(h,Ya.getX(h)*.12,Ya.getY(h)*.12);let Za=new Le(Kd,ye);Za.rotation.x=-Math.PI*.5,Za.position.y=.008,Za.receiveShadow=e,i.add(Za);let u0=Ch(i,{x:gn.x,z:gn.z,rx:gn.rx+.045,rz:gn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},ae,{lit:e}),d0=new Ps(1,1);for(let[h,x,y]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let A=gn.x+Math.cos(h)*(gn.rx-.22),L=gn.z+Math.sin(h)*(gn.rz-.27);mt(A,y*.27-.077,L,x,y*.68,x*.81,h>2&&h<3?et:Y,h,d0,.12,.34)}for(let h=0;h<56;h++){let x=h/56*Math.PI*2,y=(h+1)/56*Math.PI*2,A=gn.x+Math.cos(x)*(gn.rx+.105),L=gn.x+Math.cos(y)*(gn.rx+.105),R=gn.z+Math.sin(x)*(gn.rz+.105),D=gn.z+Math.sin(y)*(gn.rz+.105),O=Math.hypot(L-A,D-R),k=-Math.atan2(D-R,L-A),ot=(A+L)*.5,at=(R+D)*.5;W(ot,-.163,at,O+.02,.25,.174,et,k),W(ot,-.029,at,O+.009,.132,.197,h%5===0?et:Y,k),W(ot,.043,at,O+.004,.031,.15,Ne,k)}let f0=v("#c0bcab",At,.94,0,{side:fn});function jd(h){for(let x of h.paths){let y=[],A=[],L=[];for(let O=0;O<x.length;O++){let[k,ot]=x[O],[at,Tt]=x[Math.max(0,O-1)],[ee,Ot]=x[Math.min(x.length-1,O+1)],pe=Math.hypot(ee-at,Ot-Tt),me=h.pathHalfWidth;for(let Se of[-1,1]){let Wn=k+(Ot-Tt)/pe*me*Se,ln=ot-(ee-at)/pe*me*Se;y.push(Wn,.026,ln),A.push(Wn/4.24,-ln/4.24)}if(O>0){let Se=O*2;L.push(Se-2,Se-1,Se,Se,Se-1,Se+1)}}let R=new dn;R.setIndex(L),R.setAttribute("position",new we(y,3)),R.setAttribute("uv",new we(A,2)),R.computeVertexNormals();let D=new Le(R,f0);D.receiveShadow=e,i.add(D)}}jd(an);let Oh=an.pavilion,Bh=Oh.x,kh=Oh.z,ms=(h,x,y,A,L)=>{let R=new Le(new qn(x,y,A,6),L);R.rotation.y=Math.PI/6,R.position.set(Bh,h,kh),R.castShadow=e,R.receiveShadow=e,i.add(R)};ms(-.04,2.38,2.41,.1,Y),ms(.01,2.35,2.39,.06,et);for(let[h,x]of Oh.columns)ut(h,x);ms(4.24,2.61,2.62,.16,ve),ms(4.38,2.86,2.89,.12,w),ms(4.55,2.98,3.12,.213,N),ms(4.89,2.35,2.98,.49,N),ms(5.34,1.08,2.36,.41,N),ms(5.62,.4,1.08,.22,w),G(Bh,5.88,kh,.115,.39,J),U(Bh,kh,26);for(let[h,x]of an.lamps)ps(h,x);let Ja=new Ps(1,1);for(let[h,x]of an.rocks.entries())mt(x.x,x.h*.34,x.z,x.r,x.h*.67,x.r*.77,h%2?et:Y,h*.86,Ja,.19,.28);cn(48.05,-75.25,8.8,4),cn(60.16,-75.14,8.9,3.85);let Rn=Qn.bounds,p0=Qn.approach,We=Qn.water,pi=Qn.bridge,Sr=Rn.x0-.16,Hs=Rn.x1+.18,To=Vs.z;fe.push(p0);for(let h of[To-1.41,To+1.41])Xe(h,Vs.x,Sr);Ze(Sr,Rn.z0,To-1.42),Ze(Sr,To+1.42,Rn.z1),hn(Sr,To,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Xe(Rn.z0-.16,Sr,Hs),Xe(Rn.z1+.16,Sr,Hs);let wi=Qn.eastGate;Ze(Hs,Rn.z0,wi.z-1.42),Ze(Hs,wi.z+1.42,Rn.z1);let $a=(h,x,y,A)=>W((h+x)/2,-.019,(y+A)/2,x-h,.052,A-y,ye);$a(Rn.x0,We.x0,Rn.z0,Rn.z1),$a(We.x1,Rn.x1,Rn.z0,Rn.z1),$a(We.x0,We.x1,Rn.z0,We.z0),$a(We.x0,We.x1,We.z1,Rn.z1);let m0=Ch(i,{x:(We.x0+We.x1)*.5,z:(We.z0+We.z1)*.5,rx:(We.x1-We.x0)*.5,rz:(We.z1-We.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},ae,{lit:e});for(let h of[We.x0,We.x1])for(let[x,y]of[[We.z0,pi.z0],[pi.z1,We.z1]]){let A=Math.ceil((y-x)/.76),L=(y-x)/A,R=h===We.x0?1:-1;for(let O=0;O<A;O++){let k=x+(O+.5)*L;W(h,-.137,k,.22,.21,L+.005,et),W(h+R*.025,-.03,k,.215,.164,L-.013,O%4?Y:et),W(h+R*.025,.06,k,.235,.034,L-.006,Ne)}let D=h+R*.09;He(D,x+.23,D,x+Math.min(1.63,(y-x)*.41),{height:.38}),He(D,y-Math.min(1.74,(y-x)*.42),D,y-.24,{height:.38})}for(let h of[We.z0,We.z1]){let x=(We.x0+We.x1)*.5;W(x,-.048,h,We.x1-We.x0,.22,.22,Y),W(x,.064,h,We.x1-We.x0+.1,.035,.23,Ne),He(We.x0+.13,h,We.x1-.13,h,{height:.38})}jd(Qn),Ut(pi,pr);let Ka=(pi.z0+pi.z1)/2,g0=pi.z1-pi.z0,Vh=18,Gh=(pi.x1-pi.x0)/Vh;for(let h=0;h<Vh;h++){let x=pi.x0+(h+.5)*Gh,y=pr(x,Ka),A=Math.atan2(pr(x+.01,Ka)-pr(x-.01,Ka),.02);W(x,y-.18,Ka,Gh+.016,.31,g0+.21,et,0,K,0,A);for(let L of[pi.z0-.077,pi.z1+.077])W(x,y+.27,L,Gh+.012,.113,.126,Y,0,K,0,A),(h%4===0||h===Vh-1)&&W(x,y+.143,L,.123,.36,.15,et)}for(let[h,x]of Qn.lamps)ps(h,x);for(let[h,x]of Qn.rocks.entries())mt(x.x,x.h*.39,x.z,x.r,x.h*.71,x.r*.85,h%2?et:Y,h*.86,Ja,.19,.28);let Zn=mr,ce=Zn.frame;hn(Hs,wi.z,Math.PI/2,wi.open,{id:"eastGardenEast",label:wi.label}),fe.push(...Zn.arms);let x0=[{x0:wi.x-.14,x1:ce.west+.02,z0:ce.neckNorth-.18,z1:ce.neckSouth+.2},{x0:ce.west-.18,x1:ce.east+.2,z0:ce.north-.14,z1:ce.south+.17}];ks(x0,4.52,.23,I),Ln(wi.x,ce.neckNorth,ce.west,ce.neckNorth),Ln(wi.x,ce.neckSouth,ce.west,ce.neckSouth),Xe(ce.south,ce.west,ce.east),Ze(ce.east,ce.north,ce.south);let ja=ce.south-ce.north,Qa=(ce.north+ce.south)/2;W(ce.east,3.54,Qa,.265,1.96,ja,_t),W(ce.east-.155,3.94,Qa,.128,.21,ja,I),W(ce.east-.18,3.86,Qa,.07,.042,ja,Vt),W(ce.east-.16,2.77,Qa,.08,.102,ja,z);for(let h=0;h<Zn.bays.length;h++){let x=Zn.bays[h];ut(ce.west,x),h&&X(ce.west,(x+Zn.bays[h-1])/2,x-Zn.bays[h-1]);let y=[ce.east-.14,x,Math.PI/2];ct(y,0,1.52,.143,1.72,1.79,.154,I),T(y,1.58,1.27,1.03,!0)}let tc=ce.west+.03,_0=[[ce.north,ce.neckNorth],[ce.neckSouth,ce.south]];for(let[h,x]of _0){if(x-h<.25)continue;let y=(h+x)*.5,A=x-h;W(tc,.143,y,.38,.28,A,et),W(tc,.8,y,.225,.129,A,z),W(tc,.34,y,.19,.09,A,I);let L=Math.floor(A/.47);for(let R=0;R<L;R++)W(tc,.57,h+(R+.5)*A/L,.1,.46,.104,R%5===0?S:z)}for(let h=0;h<15;h++){let x=ce.north+.54+h*1.22;W(ce.center,4.21,x,3.54,.15,.143,h%3?E:M)}for(let[h,x]of Zn.lanterns.entries())U(ce.center,x,31+h);U(91.37,wi.z,30);let Hh=ce.south-ce.north+.52,ec=(ce.north+ce.south)/2;for(let h of[-1,1]){let x=ce.center+h*1.03;mt(x,4.91,ec,2.24,.19,Hh,N,0,K,0,-h*.345),W(ce.center+h*2.087,4.57,ec,.108,.13,Hh+.07,w),W(91.91,4.64,wi.z+h*1.72,4.95,.15,.16,N)}W(ce.center,5.25,ec,.198,.16,Hh+.2,w),Q(ce.center,ec,4.343,ce.south-ce.north-.49,ce.east-ce.west-.19),Xe(ce.north,ce.west-.05,Zn.end.x-1.42),Xe(ce.north,Zn.end.x+1.42,ce.east+.05),hn(Zn.end.x,Zn.end.z,Math.PI,Zn.end.open,{id:"sideGalleryNorth",label:Zn.end.label}),W(92.1,-.07,-74.7,5.32,.14,14.95,ye),Ze(Hs,ce.north,Rn.z0-.16),Xe(ce.north,Hs,ce.west-.04),cn(106.6,-86.86,7.4,4.1);function nc(h,x,{room:y=!1,id:A,label:L}={}){for(let[R,D,O,k,ot]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let at=x.filter(Ot=>Ot.side===R).sort((Ot,pe)=>Ot.axis-pe.axis),Tt=(Ot,pe)=>{if(!(pe-Ot<.025))if(y){ot==="z"?Ln(Ot,D,pe,D):Ln(D,Ot,D,pe);let me=ot==="z",Se=(Ot+pe)*.5;W(me?Se:D,3.98,me?D:Se,me?pe-Ot:.204,.4,me?.204:pe-Ot,I),W(me?Se:D,4.11,me?D:Se,me?pe-Ot:.234,.046,me?.234:pe-Ot,Vt)}else ot==="z"?Xe(D,Ot,pe):Ze(D,Ot,pe)},ee=O;for(let Ot of at){Tt(ee,Math.max(O,Ot.axis-1.42)),ee=Ot.axis+1.42;let pe=ot==="z"?Ot.axis:D,me=ot==="z"?D:Ot.axis,Se=R==="n"?Math.PI:R==="s"?0:R==="e"?Math.PI/2:-Math.PI/2;Ot.skip||hn(pe,me,Se,Ot.open,{id:y?A:A&&`${A}:${R}:${Ot.axis}`,label:Ot.label||L,requires:Ot.requires})}Tt(ee,k)}}function Qd(h){fe.push(...h.arms),ks(h.arms,4.32,.22,I);let x=[...new Set(h.arms.flatMap(O=>[O.x0,O.x1]))].sort((O,k)=>O-k),y=[...new Set(h.arms.flatMap(O=>[O.z0,O.z1]))].sort((O,k)=>O-k),A=(O,k)=>h.arms.some(ot=>O>ot.x0&&O<ot.x1&&k>ot.z0&&k<ot.z1),L=(O,k,ot)=>[0,h.line.length-1].some(at=>{let[Tt,ee]=h.line[at],[Ot,pe]=h.line[at?at-1:1];return ot==="z"?Ot===Tt&&Math.abs(k-ee)<.6&&Math.abs(O-Tt)<=h.w:pe===ee&&Math.abs(O-Tt)<.6&&Math.abs(k-ee)<=h.w}),R=(O,k,ot)=>{if(L((k+ot)/2,O,"z"))return;let at=Math.ceil((ot-k)/4.3);for(let Tt=0;Tt<at;Tt++)Ln(k+(ot-k)*Tt/at,O,k+(ot-k)*(Tt+1)/at,O)},D=(O,k,ot)=>{if(L(O,(k+ot)/2,"x"))return;let at=Math.ceil((ot-k)/4.3);for(let Tt=0;Tt<at;Tt++)Ln(O,k+(ot-k)*Tt/at,O,k+(ot-k)*(Tt+1)/at)};for(let O of x)for(let k=1;k<y.length;k++){let ot=y[k-1],at=y[k],Tt=(ot+at)/2;A(O-.008,Tt)!==A(O+.008,Tt)&&D(O,ot,at)}for(let O of y)for(let k=1;k<x.length;k++){let ot=x[k-1],at=x[k],Tt=(ot+at)/2;A(Tt,O-.008)!==A(Tt,O+.008)&&R(O,ot,at)}for(let O=1;O<h.line.length;O++){let[k,ot]=h.line[O-1],[at,Tt]=h.line[O],ee=Math.hypot(k-at,ot-Tt),Ot=Math.max(1,Math.floor(ee/1.3));for(let me=0;me<Ot;me++){let Se=(me+.5)/Ot,Wn=k+(at-k)*Se,ln=ot+(Tt-ot)*Se;W(Wn,4.14,ln,k===at?h.w*2+.12:.17,.14,k===at?.17:h.w*2+.12,me%3===0?M:E)}ee>1.4&&Q((k+at)/2,(ot+Tt)/2,4.192,ee-.39,h.w*2-.21,k!==at);let pe=Math.max(1,Math.floor(ee/5.6));for(let me=0;me<pe;me++){let Se=(me+.5)/pe;U(k+(at-k)*Se,ot+(Tt-ot)*Se,40+O+me)}}}let tf=v("#53624f",o,.83),ef=v("#765354",o,.87),y0=v("#aa865f",o,.91);function Wh(h){let{x,z:y,w:A,d:L,kind:R}=h;if(R==="bookWall"){W(x,1.05,y,A,1.98,.081,I);for(let D of[-1,0,1])W(x+D*(A*.5-.056),1.01,y,.114,2,L+.06,z);for(let D of[.21,.59,1,1.43,1.89])if(W(x,D,y,A,.071,L+.16,z),D<1.6)for(let O=0;O<11;O++){let k=x-A*.435+O*A*.086,ot=.165+O*7%5*.021;W(k,D+.04+ot*.5,y+L*.13,.16+O%4*.025,ot,L*.7,[$e,j,z,M][(O+Math.round(D*8))%4])}}else if(R==="rack"){W(x,1.08,y,A,.16,L,I),W(x,2.01,y,A+.12,.14,L+.1,z);for(let D of[-1,1])W(x,1.02,y+D*(L-.11)*.5,A,2.03,.12,I);for(let D of[.23,.61,1.05,1.51])W(x,D,y,A,.072,L,z);for(let D=0;D<8;D++){let O=y-L*.36+D*L*.103;W(x,.84+D%2*.025,O,A*.68,.32,.115,[$e,M,z][D%3]),W(x,1.27+D%3*.035,O,A*.6,.29,.135,[$e,j,z][D%3])}}else if(R==="chest")W(x,.33,y,A,.64,L,I),W(x,.68,y,A+.07,.11,L+.07,z),W(x,.41,y+L*.52,A*.16,.12,.038,J);else if(R==="bed"){W(x,.23,y,A,.39,L,I),W(x,.46,y,A-.19,.2,L-.17,tf),W(x-.55,.6,y+.03,A*.64,.12,L*.83,ef);for(let D of[-1,1])for(let O of[-1,1])W(x+D*(A*.5-.07),1.25,y+O*(L*.5-.07),.13,2.5,.13,z);W(x,2.49,y,A+.13,.14,L+.13,z),W(x-A*.46,1.49,y,.08,1.81,L-.02,oe)}else if(R==="screen"){W(x,.12,y,A+.2,.19,L+.23,I),W(x,1.06,y,A,1.65,L,z);for(let D=-1;D<=1;D++)T([x+D*A/3,y+L*.55,Math.PI],A/3-.17,1.25,.44,!0)}else{let D=R==="bench"?.46:.76;W(x,D,y,A+.065,.12,L+.065,z);for(let O of[-1,1])for(let k of[-1,1])W(x+O*A*.37,D*.48,y+k*L*.34,.13,D*.98,.13,I);R==="table"&&(W(x+.37,D+.086,y+.04,.73,.041,.33,$e),W(x-.67,D+.095,y-.053,.26,.115,.23,tt))}}function v0(h){let x=h.bounds,y=(x.x0+x.x1)/2,A=(x.z0+x.z1)/2,L=x.x1-x.x0,R=x.z1-x.z0;nc(x,[h.door],{room:!0,id:h.id,label:h.label}),W(y,4.28,A,L+.66,.28,R+.51,I),W(y,4.41,A,L+.98,.16,R+.83,M);for(let D of[-1,1]){let O=(R+1.16)*.5;mt(y,4.93,A+D*O*.48,L+1.36,.19,O+.24,N,0,K,D*.26,0),W(y,4.56,A+D*(O+.08),L+1.44,.14,.12,w)}W(y,5.29,A,L+1.53,.145,.16,w),Q(y,A,4.123,L-.57,R-.4,!0);for(let D=x.x0+.95;D<x.x1-.4;D+=1.36)W(D,4.03,A,.145,.15,R+.3,E);for(let D of[y-L*.23,y+L*.23])U(D,A,Math.round(D)%31);if(h.style!=="guard"){let D=h.style==="private"||h.style==="reading"?tf:ef;W(y,.004,A,L*.53,.032,R*.54,y0),W(y,.018,A,L*.53-.2,.022,R*.54-.2,D)}for(let D of h.furniture)Wh(D)}for(let h of bh.links)Qd(h);for(let h of bh.courts){let x=h.bounds;fe.push(x),dt.push(...h.lawns);for(let y of h.lawns)le(y,-.045,.106,ye);nc(x,h.gates,{id:h.id});for(let[y,A]of h.lamps)ps(y,A);for(let y of h.rooms)v0(y)}let Ve=Os,Xh=v("#564739",a,.91),M0=v("#6d554b",o,.83);function S0(){fe.push(...Ve.arms),ks(Ve.arms,4.33,.231,I);let h=[];for(let R of Ve.arms)h.push({x0:R.x0-11.1,x1:R.x1+11.1,z0:R.z0-9.4,z1:R.z1+9.4});ks(h,-.188,.164,Xh),Xe(-30.63,120.4,232.3),Xe(-10.35,120.4,234),Ze(234,-81.4,-30.6),Ze(255.12,-80.4,-30.4),Ze(120.41,-29.6,-24.8),Xe(-41.12,97.32,114.3),cn(132.03,-33.95,9.12,4.85),cn(154.7,-34.86,12.5,5.1),cn(187.14,-34.7,11.8,5),cn(218.83,-7.42,12.1,4.9),cn(260.96,-58.63,9.5,4.9),cn(228.4,-69.3,10.3,5.5);let x=[...new Set(Ve.arms.flatMap(R=>[R.x0,R.x1]))].sort((R,D)=>R-D),y=[...new Set(Ve.arms.flatMap(R=>[R.z0,R.z1]))].sort((R,D)=>R-D),A=(R,D)=>Ve.arms.some(O=>R>O.x0&&R<O.x1&&D>O.z0&&D<O.z1);function L(R,D,O,k){let ot=D-R,at=(R+D)*.5;if(ot<.015||!k&&Math.abs(O-Ve.line[0][0])<.52&&Math.abs(at-Ve.line[0][1])<=Ve.w||k&&Math.abs(O-Ve.line.at(-1)[1])<.62&&Math.abs(at-Ve.line.at(-1)[0])<=Ve.w)return;W(k?at:O,.68,k?O:at,k?ot:.2,1.37,k?.2:ot,_t),W(k?at:O,.158,k?O:at,k?ot:.3,.3,k?.3:ot,Xh),W(k?at:O,1.376,k?O:at,k?ot:.33,.12,k?.33:ot,Ne);let Tt=Math.max(1,Math.ceil(ot/3.62)),ee=ot/Tt;for(let Ot=0;Ot<Tt;Ot++){let pe=R+(Ot+.5)*ee,me=k?pe:O,Se=k?O:pe;W(me,.21,Se,.34,.34,.35,Y),G(me,2.07,Se,.132,3.54,S),W(me,3.96,Se,.47,.23,.47,M0),W(me,4.103,Se,.53,.105,.52,M)}W(k?at:O,4.09,k?O:at,k?ot:.24,.23,k?.24:ot,z),W(k?at:O,4.263,k?O:at,k?ot+.07:.52,.112,k?.52:ot+.07,N)}for(let R of x)for(let D=1;D<y.length;D++){let O=y[D-1],k=y[D],ot=(O+k)*.5;A(R-.008,ot)!==A(R+.008,ot)&&L(O,k,R,!1)}for(let R of y)for(let D=1;D<x.length;D++){let O=x[D-1],k=x[D],ot=(O+k)*.5;A(ot,R-.008)!==A(ot,R+.008)&&L(O,k,R,!0)}for(let R=1;R<Ve.line.length;R++){let[D,O]=Ve.line[R-1],[k,ot]=Ve.line[R],at=Math.hypot(k-D,ot-O),Tt=Math.max(1,Math.ceil(at/2.42));for(let Ot=0;Ot<Tt;Ot++){let pe=(Ot+.5)/Tt,me=D+(k-D)*pe,Se=O+(ot-O)*pe;W(me,4.16,Se,D===k?Ve.w*2+.18:.128,.133,D===k?.128:Ve.w*2+.18,Ot%3?E:M)}let ee=Math.max(1,Math.round(at/8.1));for(let Ot=0;Ot<ee;Ot++){let pe=(Ot+.5)/ee;U(D+(k-D)*pe,O+(ot-O)*pe,60+R*7+Ot)}}for(let R of Ve.gates.filter(D=>D.id==="cross"||D.id==="screen")){R.axis==="x"?(Ze(R.x,R.z-Ve.w,R.z-1.42),Ze(R.x,R.z+1.42,R.z+Ve.w)):(Xe(R.z,R.x-Ve.w,R.x-1.42),Xe(R.z,R.x+1.42,R.x+Ve.w)),hn(R.x,R.z,R.axis==="x"?Math.PI/2:Math.PI,!0);let D=[R.x,R.z,R.axis==="x"?Math.PI/2:Math.PI];ct(D,0,3.94,-.49,1.87,.3,.103,I),ct(D,0,3.78,-.56,1.91,.039,.096,Vt)}}function b0(){let h=Ve.court,x=Ve.room,y=Ve.gallery,A=Ve.threshold;fe.push(h,y),dt.push(...Ve.lawns);for(let at of Ve.lawns)le(at,-.045,.106,ye);nc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Ve.courtyardEntry,open:!0},{side:"e",axis:go.line[0][1],open:!0}]);for(let[at,Tt]of Ve.posts)ps(at,Tt);for(let at of[y.x0,y.x1])Ln(at,y.z0,at,h.z0,!0);let L=(y.x0+y.x1)*.5,R=y.x1-y.x0,D=(x.z0+h.z0)*.5,O=h.z0-x.z0;Ln(y.x0,x.z0,y.x1,x.z0,!0),Ln(y.x0,x.z0,y.x0,y.z0,!0),Ln(y.x1,x.z0,y.x1,y.z0,!0);for(let at of Ve.adjacentRooms)Ln(at.bounds.x1,x.z0,at.bounds.x1,y.z0,!0);let k=[...Ve.adjacentRooms,{id:"shinRoom",x:A,bounds:x}],ot=y.x0;for(let at of k){Ln(ot,y.z0,at.x-1.42,y.z0,!0);let Tt=at.id==="shinRoom";hn(at.x,y.z0,0,!1,{id:at.id,label:Tt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ot=at.x+1.42}Ln(ot,y.z0,y.x1,y.z0,!0);for(let at of[x.z0,y.z0,h.z0])W(L,3.97,at,R+.075,.43,.186,I),W(L,4.105,at,R+.11,.051,.23,E);W(L,4.28,D,R+.45,.251,O+.43,I);for(let at of[-1,1])mt(L,4.86,D+at*O*.26,R+.8,.154,O*.547+.33,N,0,K,at*.275,0);W(L,5.25,D,R+.9,.138,.146,w),Q(L,-105.6,4.11,R-.35,2.54,!0);for(let at of[243.68,249.4,254.48])U(at,-105.67,Math.round(at))}function w0(){let h=go,x=h.bounds,[y]=h.line.at(-1);Qd(h),fe.push(x),dt.push(...h.lawns),nc(x,[{side:"s",axis:y,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let R of h.lawns)le(R,-.045,.106,ye);for(let[R,D]of h.lamps)ps(R,D);for(let[R,D]of h.pillars)ut(R,D,3.54);let A=h.hall;fe.push({x0:A.x-A.w/2,x1:A.x+A.w/2,z0:A.z-A.d/2,z1:A.z+A.d/2});for(let R of[-1,1]){let D=A.z+R*A.d*.47;X(A.x,D,A.w,!0),W(A.x,3.82,D,A.w+.32,.13,.2,ve),W(A.x,3.93,D,A.w+.45,.094,.24,M),mt(A.x,4.52,A.z+R*A.d*.245,A.w+.82,.154,A.d*.525,N,0,K,R*.275,0),W(A.x,4.1,A.z+R*A.d*.515,A.w+.96,.102,.164,w)}W(A.x,4.99,A.z,A.w+1,.157,.184,w),W(A.x,4.16,A.z,A.w,.183,A.d,I),Q(A.x,A.z,4.014,A.w-.34,A.d-.26,!0);for(let[R,D]of[[266.04,-128.88],[274.19,-128.88]])U(R,D,Math.round(R));for(let R of h.benches)Wh({...R,kind:"bench"});Wh({...h.screen,kind:"screen"});for(let[R,D,O,k]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])mt(R,k*.24,D,O,k*.61,O*.74,Y,.72,Ja,.18,.24);cn(265.61,-140.97,7.68,3.89),le({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Xh)}S0(),b0(),w0(),Bt(),o0();let E0=Qt.length,nf=[],T0=Ff({box:W,block:mt,cyl:G,meshPaving:Et,surface:v,stone:a,wood:o,meadowMap:Ue,waterMap:ae,boxG:K,sphere:gt,shutGate:hn,door:$,guardModel:Ht,red:S,plinth:et,pavingMat:Yt,scene:i,addGardenPondLife:Ch,fullTrees:nf,rockShape:Ja}),qh=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>v(h,null,1)),A0=new Ps(1,1),sf=F.clone();function Ao(h,x,y){kt.push([h,x,y]),G(h,1.2,x,.115,2.64,sf);for(let A=0;A<6;A++){let L=A*2.39+y,R=h+Math.cos(L)*(.75+.43*s(A+10)),D=x+Math.sin(L)*(.59+.45*s(A+117)),O=2.42+s(A+1)*1.25,k=new q(h,1.66+s(A+35)*.7,x),ot=new q(R,O,D),at=ot.clone().sub(k),Tt=new Le(ft,F);Tt.position.copy(k.clone().addScaledVector(at,.5)),Tt.scale.set(.047,at.length(),.047),Tt.quaternion.setFromUnitVectors(new q(0,1,0),at.normalize()),i.add(Tt),te.push(Tt);for(let ee=0;ee<20;ee++){let Ot=ee*2.39,pe=.22+s(ee+A*37+y*9)*.58,me=R+Math.sin(Ot)*pe,Se=D+Math.cos(Ot)*pe,Wn=O+s(ee+72+A*59)*.62-.29;mt(me,Wn,Se,.22+s(ee+52)*.28,.16+s(ee+73)*.2,.26+s(ee+624)*.16,qh[(y+A+ee)%qh.length],Ot,A0)}}}Ao(92.11,-73.72,1),Ao(92.04,-79.24,2),Ao(5.54,4.9,0),Ao(5.67,-3,1);for(let h of[...pn.trees,...En.trees,...Sn.trees,...an.trees,...Qn.trees,...bh.courts.flatMap(x=>x.trees),...Os.trees,...go.trees])Ao(h.x,h.z,h.variant);for(let[h,x]of[[5.49,-3],[5.54,4.9]])W(h,-.11,x,1.88,.18,1.63,et),W(h,-.016,x,1.6,.07,1.35,j);i.add(new Ta("#b8bfd5","#755641",1.21),new Ra("#c4aa8d",.25));let Zi=new Us("#a3bedf",1.08);if(Zi.position.set(5,12,2),Zi.target.position.set(0,0,-3),i.add(Zi,Zi.target),e){Zi.castShadow=!0;let h=Zi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Zi.shadow.mapSize.set(1024,1024),Zi.shadow.bias=-15e-5,Zi.shadow.normalBias=.026,bn.shadowMap.autoUpdate=!1,bn.shadowMap.needsUpdate=!0}let rf=new Us("#ffc284",1.06);rf.position.set(-5,5,9),i.add(rf);let ic=new Us("#ebd5af",0);ic.position.set(-5,12,6),i.add(ic);let of=new Us("#ffad62",.53);of.position.set(1,2,-14),i.add(of);let sc=new Map;for(let h=0;h<Qt.length;h++){let x=Qt[h];x.newGround=h>=E0;let y=x.newGround?Math.floor(x.x/68)+","+Math.floor(x.z/68):"original",A=x.g.id+"-"+x.m.id+"-"+y;sc.has(A)||sc.set(A,[]),sc.get(A).push(x)}let Co=new yn;for(let h of sc.values()){let x=new Kr(h[0].g,h[0].m,h.length);h.forEach((y,A)=>{Co.position.set(y.x,y.y,y.z),Co.rotation.set(y.rx,y.rot,y.rz,h[0].newGround?"YXZ":"XYZ"),Co.scale.set(y.w,y.h,y.d),Co.updateMatrix(),x.setMatrixAt(A,Co.matrix)}),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x),e&&(x.castShadow=x.material!==st&&x.material!==ie&&x.material!==Yt,x.receiveShadow=!0),(qh.includes(x.material)||x.material===sf)&&he.push(x)}let Yh=[];u.load("textures/pine.webp",h=>{h.colorSpace=Qe,h.anisotropy=Math.min(5,bn.capabilities.getMaxAnisotropy());let x=new vi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:fn,toneMapped:!1});for(let[y,A,L]of kt){let R=3.63+L%3*.22,D=h.image.width/h.image.height,O=new Le(lt,x);O.position.set(y,R*.5-.045,A),O.scale.set(R*D*(L%2?-1:1),R,1),i.add(O),Yh.push(O)}for(let[y,A,L,R]of nf){let D=new Le(lt,x);D.position.set(y,L*.5-.053,A),D.scale.set(L*(h.image.width/h.image.height)*(R%2?-1:1),L,1),i.add(D),Yh.push(D)}for(let y of[...he,...te])y.visible=!1;p()},void 0,()=>{}),Ge(),i.updateMatrixWorld(!0);let{x:_e,z:ge,yaw:In}=Va.route.spawn,Ro=-.037,Ws=!1,Io=0,Po=0,Lo=0,Oi=null,br=null,Zh=!1,af=0,Do=window.PTASHKA_PROGRESS,Ei=new URLSearchParams(location.search),Jh=Do?.read(),rc=Ei.get("preview")==="patrol"||Ei.get("preview")==="ring"||Ei.get("preview")==="umen"||Ei.get("preview")==="ladies";if(rc&&(_e=208,ge=-394.5,In=0),Ei.get("preview")==="ring"&&(_e=20,ge=491,In=Math.PI),Ei.get("preview")==="umen"&&(_e=162,ge=567,In=0),Ei.get("preview")==="ladies"&&(_e=292,ge=-138,In=0),!rc&&Ei.get("start")==="umen"&&(_e=162,ge=514,In=0),!rc&&Ei.get("from")!=="cabinet"&&(Ei.get("resume")==="1"||Jh?.active==="walk")){let h=Jh?.walk,x=!!h&&(h.layer==="wall"||h.layer==null&&xf(h.x,h.z))&&$i(h.x,h.z)!==null,y=h&&(Wm(h)||(Ga(h.x,h.z,x)?h:Sf(De.ladies,h,(A,L)=>Ga(A,L,!1))??Km(h.x,h.z,jt)));y&&Ga(y.x,y.z,y===h&&x)&&(_e=y.x,ge=y.z,Ws=y===h&&x,In=y.yaw??h.yaw,Ro=Math.max(-.62,Math.min(.59,y.pitch??h.pitch)))}let oc=!1,ac=0,cf="";function wr(h=!1){if(rc)return;let x={x:+_e.toFixed(5),z:+ge.toFixed(5),yaw:+Math.atan2(Math.sin(In),Math.cos(In)).toFixed(5),pitch:+Ro.toFixed(5),layer:Ws?"wall":"ground",label:Tn("place").textContent},y=JSON.stringify(x);!h&&(!oc||cf===y)||Do?.save("walk",x,{claim:h})&&(cf=y,oc=!0)}function $h(h){for(let x of rt)x.access=Zm(x.gate,h)}$h(Jh),addEventListener("storage",h=>{(h.key===Do?.key||h.key===null)&&$h(Do?.read())}),addEventListener("pageshow",()=>$h(Do?.read())),ni(_e,ge,0,!0),ui.dataset.doorLayout=JSON.stringify(rt.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let C0=1.67,Ti=new Set,Kh=new Xt,gs=new Xt,Er=new Xt,lf=new Xt,jh=()=>Tn("controls").classList.add("faded"),R0=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function hf(){Zh&&(wr(),location.assign(Va.portals.cabinetDoor.href))}addEventListener("pagehide",()=>wr()),addEventListener("keydown",h=>{_r.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&hf(),R0.includes(h.code)&&(h.preventDefault(),Ti.add(h.code),jh()))}),addEventListener("keyup",h=>Ti.delete(h.code));let cc=()=>{Ti.clear(),Er.set(0,0),Oi=null,br=null,Io=Po=0,di.style.setProperty("--jx","0px"),di.style.setProperty("--jy","0px"),us.classList.remove("grabbing")};addEventListener("blur",()=>{wr(),cc()}),document.addEventListener("visibilitychange",()=>{Lo=0,document.hidden&&(wr(),cc())}),us.addEventListener("pointerdown",h=>{h.button!==0||Oi||(Oi={id:h.pointerId,x:h.clientX,y:h.clientY},us.setPointerCapture(h.pointerId),us.classList.add("grabbing"),jh())}),us.addEventListener("pointermove",h=>{Oi?.id===h.pointerId&&(In-=(h.clientX-Oi.x)*.0046,Ro=Math.max(-.62,Math.min(.59,Ro-(h.clientY-Oi.y)*.00385)),Oi.x=h.clientX,Oi.y=h.clientY)});let I0=h=>{Oi?.id===h.pointerId&&(Oi=null,us.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])us.addEventListener(h,I0);function uf(h){let x=di.getBoundingClientRect(),y=x.width*.335,A=(h.clientX-(x.left+x.width*.5))/y,L=(h.clientY-(x.top+x.height*.5))/y,R=Math.hypot(A,L);R>1&&(A/=R,L/=R);let D=.13,O=Math.min(1,R);if(O<D)Io=Po=0;else{let k=(O-D)/(O*(1-D));Io=A*k,Po=L*k}di.style.setProperty("--jx",A*y+"px"),di.style.setProperty("--jy",L*y+"px")}di.addEventListener("pointerdown",h=>{br===null&&(br=h.pointerId,di.setPointerCapture(h.pointerId),uf(h),jh())}),di.addEventListener("pointermove",h=>{br===h.pointerId&&uf(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])di.addEventListener(h,x=>{br===x.pointerId&&(br=null,Io=Po=0,di.style.setProperty("--jx","0px"),di.style.setProperty("--jy","0px"))});i0.onclick=hf,Tn("help").onclick=()=>{cc(),_r.showModal()},Tn("close").onclick=()=>_r.close(),_r.addEventListener("click",h=>{h.target===_r&&_r.close()});let Qh="",Ji=null;function df(){let h=Va.portals.cabinetDoor;Zh=Math.hypot(_e-h.at[0],ge-h.at[2])<2.1&&(Math.cos(In)<-.22||ge>8.38);let y=ka(_e,ge)||wh(_e,ge)||(_e>89.21?Mh(_e,ge):null)||(_e>64.38?vh(_e,ge):null)||(ge<-44.28?yh(_e,ge):null)||(ge<-24.62?_h(_e,ge):null)||(_e>34.54?xh(_e,ge):null),A=y||(_e>10.23?kd(_e,ge):null),L=Math.abs(_e)<2.06&&ge>=-15.15&&ge<=9.44||_e>=-2.05&&_e<=10.25&&ge>=-15.05&&ge<=-10.95;Ji=!A&&!L?_c(_e,ge,!1,Ws):null,Ji&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,ic.intensity=.84):!Ji&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,ic.intensity=0);let R=Ji?.id||(Os.labels[y?.id]||Od[y?.id]?y.id:y?.id==="sideGallery"?"sideGallery":y?.id==="eastGardenPassage"?"eastGardenPassage":y?.id==="eastGarden"?y.surface==="bridge"?"eastGardenBridge":"eastGarden":y?.id==="gardenPassage"?"gardenPassage":y?.id==="gardenPavilion"?"gardenPavilion":y?.id==="garden"?"garden":y?.id==="northPassage"?"northPassage":y?.id==="privateCourt"?"privateCourt":y?.id==="eastPassage"?"eastPassage":y?.id==="residence"?"residence":A?.surface==="bridge"?"bridge":A?.surface==="grass"?"lawn":A?"courtyard":_e>8.04?"gate":_e>1.92||ge<-10.9?"turn":ge>6.1?"cabinet":"gallery");Qh!==R&&(Qh=R,Tn("place").textContent=Ji?.label||{...Os.labels,...Od,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Qh]),i0.hidden=!Zh;let D=rt.filter(k=>k.access==="open"?Ah(_e,ge,k.gate,k.waiting).near:Math.hypot(_e-k.gate.x,ge-k.gate.z)<2.1).sort((k,ot)=>Math.hypot(_e-k.gate.x,ge-k.gate.z)-Math.hypot(_e-ot.gate.x,ge-ot.gate.z))[0],O=R==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":D?D.gate.label+(D.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":D.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":D.access==="portal"?"":D.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):R==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":R==="courtyard"&&_e>33.37&&Math.abs(ge-_o.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":R==="privateCourt"&&ge<-43&&Math.abs(_e-vr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":R==="garden"&&ge<-70.3&&Math.abs(_e-Mr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":R==="eastGarden"&&_e>88.1&&Math.abs(ge-wi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":R==="sideGallery"&&ge<Zn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":R==="residence"&&ge<-23.45&&Math.abs(_e-wo)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":R==="residence"&&_e>60.1&&Math.abs(ge-vo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":R==="courtyard"&&ge>-5.68&&Math.abs(_e-yr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";ui.dataset.surface=Ji?.surface||A?.surface||"stone",ui.dataset.district=Ji?.id||(R==="eastGardenBridge"?R:y?.id||""),ui.dataset.groundsZone=Ji?.zone||"",ui.dataset.groundsLabel=Ji?.label||"",ui.dataset.routeDoors=JSON.stringify(rt.map(k=>[k.gate.id,+k.open.toFixed(3),k.guards.length,k.access])),O!==Vd.textContent&&(Vd.textContent=O,Vd.hidden=!O)}function ff(h){if(requestAnimationFrame(ff),document.hidden){Lo=0;return}let x=Lo?Math.min((h-Lo)/1e3,.12):0;if(Lo=h,!_r.open){In+=(Number(Ti.has("ArrowLeft"))-Number(Ti.has("ArrowRight")))*x*1.68;let A=Number(Ti.has("KeyW")||Ti.has("ArrowUp"))-Number(Ti.has("KeyS")||Ti.has("ArrowDown"))-Po,L=Number(Ti.has("KeyD"))-Number(Ti.has("KeyA"))+Io;gs.set(L,A),gs.lengthSq()>1&&gs.normalize(),Kh.set(-Math.sin(In),-Math.cos(In)),lf.set(Kh.x*gs.y+Math.cos(In)*gs.x,Kh.y*gs.y-Math.sin(In)*gs.x).multiplyScalar(3),ni(_e,ge,x);let R=Math.max(1,Math.ceil(x/.016)),D=x/R,O=1-Math.exp(-D/(gs.lengthSq()>.001?.085:.05));for(let k=0;k<R;k++){Er.lerp(lf,O),Er.lengthSq()<2e-5&&Er.set(0,0);let[ot,at,Tt]=Ym(_e,ge,Er.x*D,Er.y*D,bi,Ws);_e=ot,ge=at,Ws=Tt}if(t.position.set(_e,C0+qm(_e,ge,Ws),ge),t.rotation.set(Ro,In,0,"YXZ"),h>af)if(af=h+90,df(),ui.dataset.position=[_e,ge,In].map(k=>k.toFixed(3)).join(","),ui.dataset.eyeHeight=t.position.y.toFixed(3),ui.dataset.walkLayer=Ws?"wall":"ground",!oc&&ac===0){if(wr(!0),ac=h+800,oc&&Ei.get("from")==="cabinet"){let k=new URL(location.href);k.searchParams.delete("from"),history.replaceState(null,"",k)}}else h>=ac&&(ac=h+800,wr())}for(let A of Yh)A.rotation.y=Math.atan2(t.position.x-A.position.x,t.position.z-A.position.z);for(let[A,L,R]of vt){let D=Rh?0:Math.sin(h*.0029+L)*.01+Math.sin(h*.0057+L)*.005;R?(A.quaternion.copy(t.quaternion),A.material.opacity=.24+D):A.material.emissiveIntensity=1.75+D}let y=Rh?null:h;en(y),u0(y,_e,ge),m0(y,_e,ge);for(let A of T0)A(y,_e,ge);Rh||(ae.offset.x=h*7e-6%1,ae.offset.y=h*11e-6%1),bn.render(i,t)}us.addEventListener("webglcontextlost",h=>{h.preventDefault(),cc(),Tn("unsupported").hidden=!1},{once:!0}),df(),requestAnimationFrame(ff)}})();
