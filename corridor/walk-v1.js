(()=>{var Qa=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),oi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var lf=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],$h=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?Qa(t,r,e,o):Qa(r,t,o,e)},Kh=lf.map(i=>({...i,b:$h(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),hf=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:Qa(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Mo=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=lf.find(r=>r.id===i);return{...s,t,id:e,label:n,run:$h(s,t-1.94,t+1.94,3.74,23.74),landing:$h(s,t-1.94,t+1.94,1.3,3.76)}}),v0=Qa(193.25,-426.38,501.5,-423.51),jh={level:8.77,half:1.44,segments:Kh,corners:hf,stairs:Mo};function Fi(i,t){for(let e of Kh)if(oi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Mo){if(oi(n,i,t))return 8.77;if(oi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function uf(i,t){return oi(v0,i,t)||Mo.slice(0,2).some(e=>oi(e.run,i,t)||oi(e.landing,i,t))}function df(i,t){for(let e of hf)if(oi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Kh)if(oi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Mo)if(oi(e,i,t)||oi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Qh=(i,t)=>Mo.some(e=>oi(e.run,i,t)||oi(e.landing,i,t));var ff=[229,432];var mf={x0:-338,x1:633,z0:-541,z1:638},as=([i,t])=>[i-ff[0],t-ff[1]],Ce=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),xr=(i,t,e,n)=>Ce(i-229,t-432,e-229,n-432),ai=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,tu=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],M0=(i,t,e,n,s)=>Ce(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var gf=[Ce(-14,-103,119,24),Ce(108,-32,255,-9),Ce(231,-144,286,-18)],eu=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]}],So=[],nu=[],wo=[],xf=[],Ns=[],Eo=[],_f=[],To=[],Ao=[],Co=[],Bi=[],iu=[],yf=[],nc=[],su=[],ki={},zs=[];function Ei(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=M0(o,a,c,l,t);Ns.push(u),s.push(u),n&&iu.push({x:o,z:a,a:c,b:l,w:t})}return e!=="street"&&yf.push({line:i,kind:e}),s}var Ke=(i,t,e="street",n=!1)=>Ei(i.map(as),t,e,n);function tc(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Ce(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Ce(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));So.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function ru(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return nu.push(c),c}function Oi(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((d,f)=>d.at-f.at))a?tc(c,t,l-u,t,r,o):tc(i,c,i,l-u,r,o),c=l+u;a?tc(c,t,e,t,r,o):tc(i,c,i,n,r,o)}function bo(i,t,e="residence",n="s",s=!0){let[r,o]=tu(t),a=t.x1-t.x0,c=t.z1-t.z0;wo.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&xf.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function ec(i,t=3){_f.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;Co.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Ro(i,t,e,n="sn",s="residence"){let r=xr(...e);ki[i]=t,Eo.push({id:i,b:r,style:s});let[o,a]=tu(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(M,g,m,I,v,b)=>n.includes(M)?(ru(i+":"+M,t,m,I,v,b,M==="s"),Ei(v==="z"?[[m,I-3],[m,I+3]]:[[m-3,I],[m+3,I]],1.37),[{at:g,half:1.43}]):[],d=i==="imperial-garden"?162:o,f=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25);if(Oi(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),Oi(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),Oi(r.x0,r.z0,r.x0,r.z1,u("w",f,r.x0,f,"x",1)),Oi(r.x1,r.z0,r.x1,r.z1,u("e",f,r.x1,f,"x",-1)),zs.push({id:i,x:o,z:r.z1-4}),s==="garden"||s==="plaza")return r;let p=Math.min(c*.57,45),_=Math.min(l*.25,16);if(bo(i+":main",Ce(o-p/2,r.z0+5,o+p/2,r.z0+5+_),s),c>28&&l>27){let M=Math.min(l*.44,30),g=Math.min(8,c*.17),m=a+1,I=n.includes("w")?4.6:3,v=n.includes("e")?4.6:3;bo(i+":west",Ce(r.x0+I,m-M/2,r.x0+I+g,m+M/2),s,"s",!1),bo(i+":east",Ce(r.x1-v-g,m-M/2,r.x1-v,m+M/2),s,"s",!1)}if(c>38&&l>36)for(let M of[-1,1]){let g=o+M*c*.23,m=Ce(g-c*.105,r.z1-l*.32,g+c*.105,r.z1-4);ec(m,3)}return Bi.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function S0(i,t,e=null){To.push({id:i,b:t,span:e}),e&&(Ao.push({id:i+":bridge",b:e}),Ns.push(e))}function ic(i,t,e,n="sn",s=!1){let r=Ro(i,t,e,n,"garden"),[o,a]=tu(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",d=u?162:o;Ei([[d,r.z0],[d,r.z1]],7*.5,"garden");let p=u?o-c*.13:d+(s?-1:1)*c*.22,_=c*.142,M=l*.18,g=Ce(p-_,a-M,p+_,a+M);S0(i+":pond",g,Ce(g.x0-2,a-1.6,g.x1+2,a+1.6)),Ei([[d,a],[p+Math.sign(p-d)*(_+4),a]],1.6,"garden");for(let I of[-1,1]){let v=o+I*c*.24;ec(Ce(v-c*.16,r.z0+4,v+c*.16,a-M-2),5),ec(Ce(v-c*.16,a+M+2,v+c*.16,r.z1-4),5),Bi.push([d+I*4.4,a-l*.32],[d+I*4.4,a+l*.32])}let m=u?d+21:d-(s?-1:1)*c*.22;return Ei([[d,a],[m,a]],1.5,"garden"),iu.push({x:m-3,z:a,a:m+3,b:a,w:2.25,pavilion:!0}),r}var Sn=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=xr(Sn-n/2,e-s/2,Sn+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Ce(o.x0-c,o.z0-c,o.x1+c,o.z1+c),f=[{face:"s",b:Ce(Sn-229-u,d.z1,Sn-229+u,d.z1+l)},{face:"n",b:Ce(Sn-229-u,d.z0-l,Sn-229+u,d.z0)}];nc.push({id:i,top:d,ramps:f,h:a}),bo(i,o,"royal","s",!1),wo.at(-1).base=a,wo.at(-1).monument=!0;let p=xr(Sn-n/2-14,e-s/2-15,Sn+n/2+14,e+s/2+15);Eo.push({id:r?"imperial-family":i,b:p,style:"plaza"}),ki[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,zs.push({id:i,x:Sn-229,z:e+s/2+4-432})}Ro("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=So.length-4;i<So.length;i++)i>=0&&(So[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=as([Sn,t]);ru(i,e,n,s,"z",-1,!0),Oi(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),Eo.push({id:i,b:xr(Sn-48,t-8,Sn+48,t+8),style:"plaza"}),ki[i]=e,zs.push({id:i,x:n,z:s+3})}Ke([[Sn,950],[Sn,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])Bi.push(as([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=as([i,t]);Co.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])Bi.push(as([i,t]));Ke([[Sn,44],[Sn,9]],5.8,"axis");Ke([[280,728],[280,793]],2.45,"gallery",!0);Ke([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])Ke([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])Ke([[35,i],[714,i]],2.6,"cross");Ke([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])Ke([[i,38],[i,916]],2.25,"cross");var b0=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"se","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"se","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"se","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"sn","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"sn","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"se","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"sw","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nw","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"sw","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"sn","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"sw","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"sw","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"sn","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of b0)Ro(...i);var w0=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;Ro("west-palaces-"+i,w0[i],[t,e,t+62,e+35],i%2?"w":"e")}Ke([[259,166],[259,319]],3.25,"street",!0);var E0=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;Ro("east-palaces-"+i,E0[i],[t,e,t+40,e+30],i%2?"w":"e")}Ke([[521,163],[521,339]],3.4,"east");Ke([[516,171],[516,265]],1.25,"gallery",!0);Ke([[526,273],[526,335]],1.25,"gallery",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])Bi.push(as([t,i]));ic("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=as([i,t]);su.push({x:s,z:r,r:e,h:n})}Ke([[331,61],[331,75],[302,75]],1.5,"garden");ic("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);ic("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"sn");ic("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Ke([[391,143],[391,169]],2.75,"garden");Ke([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Ke([[665,245],[665,278]],2.15,"garden",!0);Ke([[101,451],[101,466]],2.25,"garden",!0);Ke([[159,414],[169,414],[169,501],[152,501]],2.1,"garden");Ke([[581,417],[607,417],[607,475]],2.25,"cross",!0);var T0=xr(42,875,711,892);To.push({id:"bridges",b:T0});for(let i of[362,376.5,391,405.5,420]){let t=xr(i-2.8,872,i+2.8,895);Ao.push({id:"golden-water-"+i,b:t,axis:"z"}),Ns.push(t)}Ke([[31,870],[721,870]],2.6,"riverbank");Ke([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=as([t,e]),o=ru(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,zs.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}Oi(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Oi(-222,521,517,521,[{at:162,half:1.43}],8.7,4.2);Oi(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Oi(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])bo("wall-tower",Ce(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])To.push({id:"moat",b:Ce(i,t,e,n)});var A0=Ce(-305,-508,600,605),vf=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];Ei(vf,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Ce(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ce(159.7,526.5,164.3,584)],["west",-222,183,-292,183,Ce(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ce(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Ao.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),Ns.push(r),Ei([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Ce(n-10,s-5,n+10,s+5):Ce(n-5,s-10,n+5,s+10);Ns.push(a);for(let c of[-1,1]){let l=c*4.4;Bi.push(o==="z"?[n+l,s-2]:[n-2,s+l]),Bi.push(o==="z"?[n+l,s+2]:[n+2,s+l])}zs.push({id:"embankment-"+i,x:n,z:s})}var Mf=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of Mf){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,d=t===n?t<0?-5:5:0;Co.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])ec(Ce(i,t,e,n),5);for(let i of eu)Ei(i.line,1.34,"original",!0);ki.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";ki["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of jh.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);zs.push({id:s,x:o,z:a}),Ei([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),Bi.push(r(-3.52,26.5),r(3.52,26.5))}ki.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";ki["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var Sf=So.filter(i=>!i.remove),pf=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,C0=eu.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Ce(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ce(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),R0=Sf.map(i=>i.area).concat(wo.map(i=>i.b),su.map(({x:i,z:t,r:e})=>Ce(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function sc(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var I0=sc(R0),P0=sc(Ns),L0=sc(Eo.map(i=>({...i.b,zone:i}))),D0=sc(Co.map(i=>({...Ce(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),bf=A0;function rc(i,t,e=!1,n){let s=n!==!1&&df(i,t);if(s)return e?!0:s;if(!ai(bf,i,t)||I0(i,t).some(f=>ai(f,i,t,.14)))return null;for(let f of nc){let p=f.top;if(!ai(p,i,t,.23))continue;if((i<p.x0+.37||i>p.x1-.37||t<p.z0+.37||t>p.z1-.37)&&!f.ramps.some(M=>ai(M.b,i,t,.51)))return null}let r=C0.some(f=>ai(f,i,t));if(!r&&gf.some(f=>ai(f,i,t))||D0(i,t).some(({t:f})=>Math.hypot(f.x-i,f.z-t)<.38))return null;let o=Ao.find(f=>ai(f.b,i,t));if(!o&&To.some(f=>ai(f.b,i,t,.22)))return null;if(e)return!0;let a=L0(i,t).find(f=>ai(f,i,t))?.zone;if(o?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(o)return{id:o.id.startsWith("golden-")?"bridges":a?.id??"grounds",zone:o.id.startsWith("golden-")?"bridges":pf(a?.id??"grounds"),label:o.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let c=nu.find(f=>Math.hypot(f.x-i,f.z-t)<8),l=Math.min(i+222,517-i,t+425,521-t)<16,u=i<-222||i>517||t<-425||t>521,d=a?.id??(u?"embankment":c?.id.includes("-gate")?c.id:t>467&&Math.abs(i-162)<58?"south-gate":l?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:d,zone:pf(d==="east-avenue"?"east-palaces":d),label:ki[d]??c?.label??(d==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":r?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:P0(i,t).some(f=>ai(f,i,t))||a?.style==="plaza"?"stone":"grass"}}function wf(i,t,e){let n=e===!1?null:Fi(i,t);if(n!==null)return n;for(let s of nc){if(ai(s.top,i,t))return s.h;for(let r of s.ramps)if(ai(r.b,i,t)){let o=(t-r.b.z0)/(r.b.z1-r.b.z0);return s.h*(r.face==="s"?1-o:o)}}return 0}var Pe={patrol:jh,terraces:nc,rockeries:su,reserves:gf,thresholds:eu,playable:bf,borderWater:Mf,outerWalk:vf,paths:Ns,courts:Eo,lawns:_f,water:To,bridges:Ao,walls:Sf,gates:nu,halls:wo,doors:xf,trees:Co,lanterns:Bi,galleries:iu,branches:yf,keypoints:zs,labels:ki};function Io(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,f=null;for(let p=1;p<=s.length;p++){let _=(s[p-1]+s[p])/2,M=p<s.length&&i.some(g=>a(_,d,g))&&!t.some(g=>a(_,d,g));M&&f===null&&(f=s[p-1]),!M&&f!==null&&(o.push({x0:f,x1:s[p-1],z0:l,z1:u}),f=null)}}return o}function Ef(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:f,guardModel:p,red:_,plinth:M,pavingMat:g,scene:m,addGardenPondLife:I,fullTrees:v,rockShape:b}=i,G=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),L=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),z=g,B=r("#aa9f89",o,.89),T=r("#d0c3a6",o,.86),S=r("#874e42",o,.96),H=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),j=r("#bb674a",a,.76),tt=r("#534731",o,.86),et=r("#8e7042",a,.72),xt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),rt=r("#8f7045",o,.84),_t=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),lt=r("#2d2424",a,.96),yt=r("#674d3d",a,.92),Tt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),Ft=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),le=r("#4d4438",a,1),te=["#455c45","#54684c","#69765a","#747851"].map(C=>r(C,null,1)),ft=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),vt=(C,O,Z,it)=>{let X=[],P=[];for(let U of Io(C,O)){let Q=X.length/3;X.push(U.x0,Z,U.z0,U.x0,Z,U.z1,U.x1,Z,U.z0,U.x1,Z,U.z1),P.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}X.length&&s(X,P,it)},Gt=Pe.water.map(C=>C.b),It=Pe.paths.concat(Pe.courts.filter(C=>C.style!=="garden").map(C=>C.b)),Wt=Io(It,[...Pe.reserves,...Gt,...Pe.lawns]);vt(Wt,[],-.008,z),vt(Pe.thresholds.flatMap(C=>C.line.slice(1).map(([O,Z],it)=>{let[X,P]=C.line[it];return{x0:Math.min(O,X)-(O===X?1.31:0),x1:Math.max(O,X)+(O===X?1.31:0),z0:Math.min(Z,P)-(Z===P?1.31:0),z1:Math.max(Z,P)+(Z===P?1.31:0)}})),[],.001,z),vt(Pe.lawns,Pe.reserves,-.017,L),vt([mf],[...Pe.reserves,...Gt],-.057,G);let Ht=(C,O,Z,it,X,P,U,Q)=>{let Y=Math.hypot(Z-C,it-O);Y>.005&&t((C+Z)/2,U+X/2,(O+it)/2,Y,X,P,Q,Math.atan2(O-it,Z-C))};function Kt(C){let O=C.h>5,Z=C.h,it=C.d;if(Ht(C.x,C.z,C.a,C.b,Z-.5,it,.02,S),Ht(C.x,C.z,C.a,C.b,O?1.16:.65,it+.18,.02,B),Ht(C.x,C.z,C.a,C.b,.13,it+.26,Z-.61,yt),Ht(C.x,C.z,C.a,C.b,O?.38:.19,it+.49,Z-.45,tt),O){let X=Math.max(1,Math.ceil(Math.hypot(C.a-C.x,C.b-C.z)/18));for(let P=0;P<X;P++){let U=(P+.52)/X,Q=C.x+(C.a-C.x)*U,Y=C.z+(C.b-C.z)*U;t(Q,Z-.16,Y,.94,.33,.94,S)}}}for(let C of Pe.walls)Kt(C);let ge=Pe.reserves,Me=[...new Set(ge.flatMap(C=>[C.x0,C.x1]))].sort((C,O)=>C-O),ie=[...new Set(ge.flatMap(C=>[C.z0,C.z1]))].sort((C,O)=>C-O),W=(C,O)=>ge.some(Z=>C>Z.x0&&C<Z.x1&&O>Z.z0&&O<Z.z1);function He(C,O,Z,it){let X=[];for(let{line:U}of Pe.thresholds)for(let Q=1;Q<U.length;Q++){let[Y,dt]=U[Q-1],[at,nt]=U[Q];it&&Y===at&&Math.min(dt,nt)<=C&&Math.max(dt,nt)>=C&&X.push(Y),!it&&dt===nt&&Math.min(Y,at)<=C&&Math.max(Y,at)>=C&&X.push(dt)}let P=O;for(let U of X.filter(Q=>Q>O-1.6&&Q<Z+1.6).sort((Q,Y)=>Q-Y)){let Q=Math.min(Z,U-1.72);Q>P&&(it?Ht(P,C,Q,C,2.4,.51,0,S):Ht(C,P,C,Q,2.4,.51,0,S)),P=Math.max(P,U+1.72)}Z>P&&(it?(Ht(P,C,Z,C,2.4,.51,0,S),Ht(P,C,Z,C,.17,.73,2.42,tt)):(Ht(C,P,C,Z,2.4,.51,0,S),Ht(C,P,C,Z,.17,.73,2.42,tt)))}for(let C of Me)for(let O=1;O<ie.length;O++){let Z=ie[O-1],it=ie[O],X=(Z+it)/2;W(C-.01,X)!==W(C+.01,X)&&He(C,Z,it,!1)}for(let C of ie)for(let O=1;O<Me.length;O++){let Z=Me[O-1],it=Me[O],X=(Z+it)/2;W(X,C-.01)!==W(X,C+.01)&&He(C,Z,it,!0)}function he(C,O,Z,it,X,P,U,Q=0,Y=!1){let dt=it*.5;for(let at of[-1,1]){let nt=dt+.67,pt=dt*.44,St=(on,fn)=>[C+Math.sin(Q)*at*on,fn,O+Math.cos(Q)*at*on],[Ot,Xt,qt]=St((nt+pt)/2,X+P*.26),[re,We,rn]=St(pt/2,X+P*.76);e(Ot,Xt,qt,Z+1.6,.24,Math.hypot(nt-pt,P*.52)+.08,U,Q,u,at*Math.atan2(P*.52,nt-pt)),e(re,We,rn,Z+.98,.24,Math.hypot(pt,P*.48)+.09,U,Q,u,at*Math.atan2(P*.48,pt));let[Ye,Wn,Xn]=St(nt-.03,X+.045);if(t(Ye,Wn,Xn,Z+1.63,.18,.17,et,Q),Y){let on=Math.max(8,Math.min(96,Math.ceil(Z/1.05)));for(let fn=0;fn<on;fn++){let qn=(fn+.5-on/2)*(Z+.7)/on,ni=Math.cos(Q)*qn,es=-Math.sin(Q)*qn;e(Ot+ni,Xt+.13,qt+es,.055,.04,Math.hypot(nt-pt,P*.52),rt,Q,u,at*Math.atan2(P*.52,nt-pt)),e(re+ni,X+P*.76+.13,rn+es,.055,.04,Math.hypot(pt,P*.48),rt,Q,u,at*Math.atan2(P*.48,pt))}}for(let on of[-1,1]){let fn=Ye+on*(Z+.98)*.5*Math.cos(Q),qn=Xn-on*(Z+.98)*.5*Math.sin(Q);e(fn,X+.225,qn,.52,.22,.33,et,Q,u,0,.24*on)}}t(C,X+P+.12,O,Z+1.12,.24,.25,et,Q)}function xe(C,O,Z,it,X){Ht(C,O,Z,it,.16,.28,X+.71,T),Ht(C,O,Z,it,.14,.27,X+.1,B);let P=Math.max(1,Math.ceil(Math.hypot(Z-C,it-O)/3.2));for(let U=0;U<=P;U++){let Q=U/P,Y=C+(Z-C)*Q,dt=O+(it-O)*Q;t(Y,X+.43,dt,.21,.84,.21,T),t(Y,X+.88,dt,.28,.14,.28,B)}}for(let C of Pe.terraces){let{top:O,h:Z,ramps:it}=C,X=(O.x0+O.x1)/2,P=(O.z0+O.z1)/2,U=O.x1-O.x0,Q=O.z1-O.z0;for(let Y=0;Y<3;Y++){let dt=(2-Y)*.32;t(X,(Y+.5)*Z/3,P,U+dt,Z/3-.016,Q+dt,Y===1?T:B)}vt([O],[],Z+.012,z);for(let Y of[O.x0+.14,O.x1-.14])xe(Y,O.z0+.12,Y,O.z1-.12,Z);for(let{face:Y,b:dt}of it){let at=Y==="s"?O.z1-.13:O.z0+.13;xe(O.x0+.13,at,dt.x0-.15,at,Z),xe(dt.x1+.15,at,O.x1-.13,at,Z);let nt=dt.z1-dt.z0,pt=Math.ceil(Z/.155);for(let Ot=0;Ot<pt;Ot++){let Xt=(Ot+.5)/pt,qt=(Ot+1)*Z/pt,re=Y==="s"?dt.z1-Xt*nt:dt.z0+Xt*nt;t(X,qt/2,re,dt.x1-dt.x0,qt,nt/pt-.014,T)}for(let Ot of[dt.x0+.09,dt.x1-.09]){let Xt=(Y==="s"?1:-1)*Math.atan2(Z,nt);e(Ot,Z/2+.63,(dt.z0+dt.z1)/2,.23,.17,Math.hypot(Z,nt),T,0,u,Xt);for(let qt=0;qt<5;qt++){let re=qt/5,We=Y==="s"?dt.z1-re*nt:dt.z0+re*nt;t(Ot,re*Z+.29,We,.21,.6,.21,B)}}let St=Y==="s"?dt.z1+1.5:dt.z0-1.5;p([X,St,Y==="s"?0:Math.PI,1],-1),p([X,St,Y==="s"?0:Math.PI,1],1)}}let{level:bt,segments:se,stairs:Zt,corners:ce}=Pe.patrol,_e=r("#a78369",o,.91),F=r("#b7a08a",o,.82),w=(C,O,Z,it,X,P=.31)=>Ht(C,O,Z,it,.128,P,X,F),K=(C,O,Z)=>C.axis==="x"?[O,C.wall+C.inward*Z]:[C.wall+C.inward*Z,O],mt=(C,O,Z,it)=>t((C.x0+C.x1)*.5,O,(C.z0+C.z1)*.5,C.x1-C.x0,Z,C.z1-C.z0,it),gt=(C,O,Z,it,X=!1)=>{if(Z-O<.08)return;let P=K(C,O,it),U=K(C,Z,it);Ht(...P,...U,X?.68:.76,X?.44:.35,bt,S),w(...P,...U,bt+(X?.68:.76),X?.57:.43)};for(let C of se){let{lo:O,hi:Z,b:it}=C;mt(it,bt-.12,.237,_e),gt(C,O-1.58,Z+1.58,-1.55,!0);for(let P=O+1.8;P<Z-.6;P+=3.05){let[U,Q]=K(C,P,-1.55),Y=C.axis==="x";t(U,bt+.91,Q,Y?1.26:.51,.46,Y?.51:1.26,S),t(U,bt+1.16,Q,Y?1.35:.6,.105,Y?.6:1.35,F)}let X=O+1.56;for(let P of Zt.filter(U=>U.wall===C.wall&&U.axis===C.axis).sort((U,Q)=>U.t-Q.t))gt(C,X,P.t-2.13,1.55),X=P.t+2.13;gt(C,X,Z-1.56,1.55);for(let P=O+11;P<Z-6;P+=29){let[U,Q]=K(C,P,1.53);t(U,bt+.27,Q,.32,.49,.3,B),n(U,bt+1.04,Q,.067,1.9,j),t(U,bt+1.75,Q,.3,.34,.29,Ft),t(U,bt+1.97,Q,.46,.112,.44,tt)}}vt(se.map(C=>C.b),[],bt+.012,z);for(let C of Zt){let{t:O,axis:Z,inward:it,run:X,landing:P}=C,U=(qt,re)=>K(C,O+qt,re),Q=Z==="x";mt(P,bt/2-.022,bt,S),vt([P],[...se.map(qt=>qt.b)],bt+.012,z);let Y=58,dt=20/Y,at=bt/Y;for(let qt=0;qt<Y;qt++){let re=at*(qt+1),We=23.74-(qt+.5)*dt,[rn,Ye]=U(0,We),[Wn,Xn]=U(0,We+dt*.4);t(rn,re*.5-.041,Ye,Q?4.25:dt-.004,re+.08,Q?dt-.004:4.25,_e),t(Wn,re-.022,Xn,Q?4.255:.059,.059,Q?.059:4.255,F)}for(let qt of[-2.08,2.08]){let[re,We]=U(qt,13.74),rn=Math.atan2(bt,20)*it,Ye=Q?0:Math.PI/2;e(re,bt*.5+.39,We,.39,.73,Math.hypot(20,bt)+.12,S,Ye,u,rn),e(re,bt*.5+.78,We,.5,.13,Math.hypot(20,bt)+.12,F,Ye,u,rn);let Wn=U(qt,1.31),Xn=U(qt,3.75);Ht(...Wn,...Xn,.76,.37,bt,S),w(...Wn,...Xn,bt+.76,.47);for(let[on,fn]of[[23.78,0],[3.74,bt]]){let[qn,ni]=U(qt,on);t(qn,fn+.54,ni,.6,1.07,.59,T),t(qn,fn+1.102,ni,.7,.136,.69,F)}}let[nt,pt]=U(0,25.25),St=Q?it>0?0:Math.PI:it>0?Math.PI/2:-Math.PI/2;p([nt,pt,St,1],-1),p([nt,pt,St,1],1);let[Ot,Xt]=U(0,27.5);vt([{x0:Ot-(Q?5:3.75),z0:Xt-(Q?3.75:5),x1:Ot+(Q?5:3.75),z1:Xt+(Q?3.75:5)}],[],.018,z)}for(let{x:C,z:O}of ce){for(let Z of[-2.11,2.11])for(let it of[-2.11,2.11])t(C+Z,bt+.22,O+it,.66,.42,.66,T),n(C+Z,bt+1.85,O+it,.21,3.37,j);t(C,bt+3.46,O,5.25,.25,5.25,et),he(C,O,5.98,5.52,bt+3.65,1.33,_t,0,!0),he(C,O,4,3.76,bt+4.9,1.21,_t,Math.PI/2)}for(let C of Pe.halls){let{x:O,z:Z,w:it,d:X,kind:P}=C,U=P==="royal",Q=P==="tower",Y=C.base||0,dt=Y+(U?1.05:Q?3.5:.32);if(Q){t(O,3.36,Z,it,6.73,X,S),t(O,.45,Z,it+.32,.91,X+.32,B);continue}let at=C.monument?9.8:U?5.1:Q?5:3.34;t(O,(dt+Y)*.5-.04,Z,it+1.56,dt-Y,X+1.55,B),t(O,dt+at*.5,Z,it-.95,at,X-.95,H);let nt=Math.min(15,Math.max(3,Math.floor(it/(C.monument?8:U?5.5:3.5)))|1);for(let pt of[-1,1]){let St=Z+pt*X*.497,Ot=(it-.8)/nt;for(let Xt=0;Xt<=nt;Xt++){let qt=O+(Xt-nt*.5)*Ot;if(n(qt,dt+at*.49,St,U?.25:.14,at,j),t(qt,dt+.16,St,.52,.31,.52,T),Xt===nt)continue;let re=qt+Ot*.5;t(re,dt+at*.56,St-pt*.1,Ot-.47,at*.59,.16,yt);for(let We of[-.25,.25])t(re+Ot*We,dt+at*.56,St-pt*.194,.057,at*.56,.045,j);C.monument&&Xt%2===0&&(t(re,dt+at*.2,St-pt*.055,Ot-.28,.1,.08,T),t(re,dt+at*.86,St-pt*.035,Ot-.24,.23,.24,et));for(let We of[.28,.58,.82])t(re,dt+at*We,St-pt*.205,Ot-.39,.064,.045,j)}t(O,dt+at-.09,St,it+.42,.23,.27,et)}if(C.monument)for(let pt of[-1,1]){let St=Z+pt*(X*.5+.15),Ot=dt+at-.52;t(O,Ot,St,it+.3,.39,.45,Tt),t(O,Ot+.22,St,it+.36,.088,.47,et);for(let Xt=0;Xt<nt;Xt++){let qt=O+(Xt-(nt-1)*.5)*it/nt;t(qt,Ot-.24,St,.52,.33,.62,et);for(let re of[-.26,0,.26])t(qt+re,Ot+.03,St+.31*pt,.075,.22,.11,Tt);Xt%2===0&&(n(qt,Ot-.87,St+pt*.29,.14,.56,et),t(qt,Ot-1.11,St+pt*.29,.4,.48,.39,Ft))}}if(he(O,Z,it,X,dt+at+.12,C.monument?4.4:U?2.45:1.55,U||Q?_t:tt,0,!!C.monument),U||Q){let pt=dt+at+(C.monument?4.78:U?1.87:1.27);C.monument&&t(O,pt-.92,Z,it*.78,1.85,X*.68,H),he(O,Z,it*.82,X*(C.monument?.72:.62),pt,U?3.25:1.64,_t,0,!!C.monument)}if(U)for(let pt=0;pt<4;pt++)t(O,Y+.105+pt*.198,Z+X/2+1.4-pt*.26,Math.min(it*.31,23),.24+pt*.15,.36,T)}for(let C of Pe.galleries){let{x:O,z:Z,a:it,b:X,w:P,pavilion:U}=C,Q=Math.hypot(it-O,X-Z);if(Q<2.2)continue;let Y=Math.atan2(Z-X,it-O),dt=(it+O)/2,at=(X+Z)/2;he(dt,at,Q,U?5.3:P*2+.15,3.54,U?1.14:.68,tt,Y),t(dt,3.43,at,Q+.04,.16,P*2+.37,xt,Y);for(let pt of[-1,1]){let St=(P+.11)*pt;t(dt+Math.sin(Y)*St,3.31,at+Math.cos(Y)*St,Q+.23,.17,.22,j,Y)}let nt=Math.max(1,Math.ceil(Q/(U?2.8:5.7)));for(let pt=0;pt<=nt;pt++){let St=(pt+.07)/(nt+.14),Ot=O+(it-O)*St,Xt=Z+(X-Z)*St;if(t(Ot,3.32,Xt,.17,.21,P*2+.38,et,Y),pt%2===0&&pt!==nt){let qt=1.77/Q;t(Ot+(it-O)*qt,3,Xt+(X-Z)*qt,.284,.45,.28,Ft,Y),t(Ot+(it-O)*qt,3.235,Xt+(X-Z)*qt,.33,.079,.32,j,Y)}for(let qt of[-1,1]){let re=(P+.11)*qt,We=O+(it-O)*St+Math.sin(Y)*re,rn=Z+(X-Z)*St+Math.cos(Y)*re;n(We,1.73,rn,.112,3.4,j),t(We,.15,rn,.32,.28,.32,B)}}}for(let C of Pe.gates){let O=C.axis==="x"?Math.PI/2:0;if(f(C.x,C.z,O,C.connected,{id:C.id,label:C.label,requires:C.requires||[]}),C.id==="taihe-gate"||C.id==="inner-gate"){t(C.x,4.52,C.z,23.5,.27,5.6,et),he(C.x,C.z,22.9,5,4.68,1.85,_t);for(let Z of[-9,-5,5,9])n(C.x+Z,2.24,C.z-1.48,.18,4.43,j),t(C.x+Z,3.55,C.z-1.5,.38,.48,.37,Ft)}if(C.perimeter){let Z=C.axis==="x",it=Z?13:15;he(C.x,C.z,it,7.2,12.25,2.1,_t,O),t(C.x,7.699,C.z,Z?5.55:it-.9,2.1,Z?it-.9:5.55,H);for(let X of[-1,1])for(let P of[-1,1]){let U=C.x+(Z?P*2.83:X*5.28),Q=C.z+(Z?X*5.28:P*2.83);n(U,bt+1.71,Q,.22,3.45,j)}}}for(let{x:C,z:O,face:Z}of Pe.doors)p([C,O+(Z==="s"?.42:-.42),Z==="s"?0:Math.PI,1],1);for(let[C,O]of Pe.rockeries.entries()){let Z=C%3===0?T:B;e(O.x,O.h*.42,O.z,O.r,O.h,O.r*.82,Z,C*1.12,b,.19,.15);for(let it=0;it<3;it++){let X=C+it*2.39,P=O.r*(it*.16+.32);e(O.x+Math.cos(X)*O.r*.48,O.h*(.19+it*.105),O.z+Math.sin(X)*O.r*.42,P,O.h*(.47+it*.055),P*.77,Z,X,b,.17,-.28)}}for(let[C,O]of Pe.trees.entries())if(v.push([O.x,O.z,4.35*O.s+C%5*.24,C]),C%4===0)for(let Z=0;Z<3;Z++){let it=Z*2.39+C,X=.37+Z*.29;e(O.x+Math.cos(it)*1.24,.15+X*.21,O.z+Math.sin(it)*1.24,X,.29+X*.3,X*.82,B,it,b,.19,.12)}for(let[C,O]of Pe.lanterns)t(C,.11,O,.41,.21,.41,B),n(C,1.05,O,.061,1.9,j),t(C,2.03,O,.27,.39,.27,Ft),t(C,2.255,O,.39,.085,.38,tt),t(C,1.802,O,.34,.068,.34,j);let ut=[];for(let C of Pe.water){let{b:O,id:Z}=C,it=O.x1-O.x0,X=O.z1-O.z0,P=(O.x0+O.x1)/2,U=(O.z0+O.z1)/2;if(Z.endsWith(":pond")){let Q=it/2,Y=X/2;vt([O],[],-.57,ft),ut.push(I(m,{x:P,z:U,rx:Q,rz:Y,y:-.18,clusters:[[-Q*.65,-Y*.54,.76,0],[Q*.48,Y*.5,.69,1]],lanes:[[0,0,Q*.57,Y*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[dt,at,nt,pt]of[[O.x0,O.z0,O.x1,O.z0],[O.x0,O.z1,O.x1,O.z1],[O.x0,O.z0,O.x0,O.z1],[O.x1,O.z0,O.x1,O.z1]])Ht(dt,at,nt,pt,.13,.24,-.05,T)}else if(vt([O],[],-.34,ft),Z==="bridges")for(let Q of[O.z0,O.z1])Ht(O.x0,Q,O.x1,Q,.38,.32,-.28,B)}for(let[C,O,Z,it]of Pe.borderWater){let X=C===Z,P=X?183:162;X?(Ht(C,O,Z,P-2.38,.29,.45,-.04,B),Ht(Z,P+2.38,Z,it,.29,.45,-.04,B)):(Ht(C,O,P-2.38,it,.29,.45,-.04,B),Ht(P+2.38,it,Z,it,.29,.45,-.04,B))}let{x0:kt,x1:Et,z0:Nt,z1:zt}=Pe.playable;for(let[C,O,Z,it]of[[kt,Nt,Et,Nt],[Et,Nt,Et,zt],[kt,zt,Et,zt],[kt,Nt,kt,zt]]){Ht(C,O,Z,it,.47,.59,-.04,B);let X=Math.ceil(Math.hypot(Z-C,it-O)/8);for(let P=0;P<=X;P++){let U=P/X,Q=C+(Z-C)*U,Y=O+(it-O)*U;t(Q,.33,Y,.52,.73,.52,T)}Ht(C,O,Z,it,.095,.24,.68,T)}for(let{b:C,axis:O,overMoat:Z}of Pe.bridges){let it=(C.x0+C.x1)/2,X=(C.z0+C.z1)/2,P=C.x1-C.x0,U=C.z1-C.z0;t(it,-.17,X,P,.36,U,B),vt([C],[],.023,z);for(let Q of[-1,1])if(O==="z"){let Y=it+Q*(P*.5-.14);Ht(Y,C.z0,Y,C.z1,.12,.17,.57,T);let dt=Z?Math.ceil(U/2.5):7;for(let at=0;at<dt;at++)t(Y,.287,C.z0+(at+.5)*U/dt,.22,.58,.22,T)}else{let Y=X+Q*(U*.5-.13);Ht(C.x0,Y,C.x1,Y,.12,.17,.57,T);let dt=Z?Math.ceil(P/2.5):7;for(let at=0;at<dt;at++)t(C.x0+(at+.5)*P/dt,.28,Y,.22,.57,.22,T)}}return ut}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var al="177";var Qf=0,qu=1,tp=2;var Yu=1,cl=2,Pi=3,Yi=0,zn=1,Qe=2,$i=0,Gs=1,Hr=2,Zu=3,Ju=4,ep=5,gs=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,Rc=204,Ic=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=211,gp=212,xp=213,_p=214,ll=0,hl=1,ul=2,Hs=3,dl=4,fl=5,pl=6,ml=7,$u=0,yp=1,vp=2,Ki=0,Mp=1,Sp=2,bp=3,gl=4,wp=5,Ep=6,Tp=7;var Ku=300,Ks=301,js=302,Wr=303,xl=304,_a=306,li=1e3,ms=1001,Pc=1002,Vn=1003,Ap=1004;var ya=1005;var yi=1006,_l=1007;var Li=1008;var Si=1009,ju=1010,Qu=1011,Xr=1012,yl=1013,ws=1014,bi=1015,qr=1016,vl=1017,Ml=1018,Yr=1020,td=35902,ed=1021,nd=1022,di=1023,Dr=1026,Zr=1027,Sl=1028,bl=1029,id=1030,wl=1031;var El=1033,va=33776,Ma=33777,Sa=33778,ba=33779,Tl=35840,Al=35841,Cl=35842,Rl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,zl=37811,Fl=37812,Ol=37813,Bl=37814,kl=37815,Vl=37816,Gl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,wa=36492,Yl=36494,Zl=36495,sd=36283,Jl=36284,$l=36285,Kl=36286;var Go=2300,Lc=2301,Cc=2302,Uu=2400,Nu=2401,zu=2402;var Cp=3200,Rp=3201;var rd=0,Ip=1,ji="",Oe="srgb",Ws="srgb-linear",Ho="linear",Ue="srgb";var Vs=7680;var Fu=519,Pp=512,Lp=513,Dp=514,od=515,Up=516,Np=517,zp=518,Fp=519,Ou=35044;var ad="300 es",Ai=2e3,Wo=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ou=Math.PI/180,Dc=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function U0(i,t){return(i%t+t)%t}function au(i,t,e){return(1-e)*i+e*t}function Po(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ji=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=M;return}if(d!==M||c!==f||l!==p||u!==_){let g=1-a,m=c*f+l*p+u*_+d*M,I=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let G=Math.sqrt(v),L=Math.atan2(G,m*I);g=Math.sin(g*L)/G,a=Math.sin(a*L)/G}let b=a*I;if(c=c*g+f*b,l=l*g+p*b,u=u*g+_*b,d=d*g+M*b,g===1-a){let G=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=G,l*=G,u*=G,d*=G}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+u*d+c*p-l*f,t[e+1]=c*_+u*f+l*d-a*p,t[e+2]=l*_+u*p+a*f-c*d,t[e+3]=u*_-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"YZX":this._x=f*u*d+l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d-f*p*_;break;case"XZY":this._x=f*u*d-l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cu.copy(this).projectOnVector(t),this.sub(cu)}reflect(t){return this.sub(cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new q,Tf=new Ji,de=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],M=s[0],g=s[3],m=s[6],I=s[1],v=s[4],b=s[7],G=s[2],L=s[5],z=s[8];return r[0]=o*M+a*I+c*G,r[3]=o*g+a*v+c*L,r[6]=o*m+a*b+c*z,r[1]=l*M+u*I+d*G,r[4]=l*g+u*v+d*L,r[7]=l*m+u*b+d*z,r[2]=f*M+p*I+_*G,r[5]=f*g+p*v+_*L,r[8]=f*m+p*b+_*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=d*M,t[1]=(s*l-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lu.makeScale(t,e)),this}rotate(t){return this.premultiply(lu.makeRotation(-t)),this}translate(t,e){return this.premultiply(lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lu=new de;function cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=Ur("canvas");return i.style.display="block",i}var Af={};function Xs(i){i in Af||(Af[i]=!0,console.warn(i))}function Bp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function kp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Cf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:t,whitePoint:n,transfer:Ho,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var Ee=N0();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ur("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},z0=0,Nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hu(s[o].image)):r.push(hu(s[o]))}else r=hu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F0=0,uu=new q,Tn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ms,s=ms,r=yi,o=Li,a=di,c=Si,l=i.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Jr(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ku;Tn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],M=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(p+1)/2,G=(m+1)/2,L=(u+f)/4,z=(d+M)/4,B=(_+g)/4;return v>b&&v>G?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=L/n,r=z/n):b>G?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=L/s,r=B/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=z/r,s=B/r),this.set(n,s,r,e),this}let I=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(I)<.001&&(I=1),this.x=(g-_)/I,this.y=(d-M)/I,this.z=(f-u)/I,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oc.copy(n.boundingBox)),oc.applyMatrix4(t.matrixWorld),this.union(oc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),ac.subVectors(this.max,Lo),yr.subVectors(t.a,Lo),vr.subVectors(t.b,Lo),Mr.subVectors(t.c,Lo),cs.subVectors(vr,yr),ls.subVectors(Mr,vr),Fs.subVectors(yr,Mr);let e=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Fs.z,Fs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Fs.z,0,-Fs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Fs.y,Fs.x,0];return!du(e,yr,vr,Mr,ac)||(e=[1,0,0,0,1,0,0,0,1],!du(e,yr,vr,Mr,ac))?!1:(cc.crossVectors(cs,ls),e=[cc.x,cc.y,cc.z],du(e,yr,vr,Mr,ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new q,new q,new q,new q,new q,new q,new q,new q],gi=new q,oc=new Ri,yr=new q,vr=new q,Mr=new q,cs=new q,ls=new q,Fs=new q,Lo=new q,ac=new q,cc=new q,Os=new q;function du(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=t.dot(Os),l=e.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var O0=new Ri,Do=new q,fu=new q,xs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(fu)),this.expandByPoint(Do.copy(t.center).sub(fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gi=new q,pu=new q,lc=new q,hs=new q,mu=new q,hc=new q,gu=new q,Fc=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pu.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(pu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=hs.dot(this.direction),c=-hs.dot(lc),l=hs.lengthSq(),u=Math.abs(1-o*o),d,f,p,_;if(u>0)if(d=o*c-a,f=o*a-c,_=r*u,d>=0)if(f>=-_)if(f<=_){let M=1/u;d*=M,f*=M,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pu).addScaledVector(lc,f),p}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){mu.subVectors(e,t),hc.subVectors(n,t),gu.crossVectors(mu,hc);let o=this.direction.dot(gu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,t);let c=a*this.direction.dot(hc.crossVectors(hs,hc));if(c<0)return null;let l=a*this.direction.dot(mu.cross(hs));if(l<0||c+l>o)return null;let u=-a*hs.dot(gu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,f,p,_,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,M,g)}set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*d,_=a*u,M=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+_*l,e[5]=f-M*l,e[9]=-a*c,e[2]=M-f*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,_=l*u,M=l*d;e[0]=f+M*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=M+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,_=l*u,M=l*d;e[0]=f-M*a,e[4]=-o*d,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=M-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,p=o*d,_=a*u,M=a*d;e[0]=c*u,e[4]=_*l-p,e[8]=f*l+M,e[1]=c*d,e[5]=M*l+f,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,_=a*c,M=a*l;e[0]=c*u,e[4]=M-f*d,e[8]=_*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+_,e[10]=f-M*d}else if(t.order==="XZY"){let f=o*c,p=o*l,_=a*c,M=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+M,e[5]=o*u,e[9]=p*d-_,e[2]=_*d-p,e[6]=a*u,e[10]=M*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B0,t,k0)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),us.crossVectors(n,Jn),us.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),us.crossVectors(n,Jn)),us.normalize(),uc.crossVectors(Jn,us),s[0]=us.x,s[4]=uc.x,s[8]=Jn.x,s[1]=us.y,s[5]=uc.y,s[9]=Jn.y,s[2]=us.z,s[6]=uc.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],M=n[6],g=n[10],m=n[14],I=n[3],v=n[7],b=n[11],G=n[15],L=s[0],z=s[4],B=s[8],T=s[12],S=s[1],H=s[5],j=s[9],tt=s[13],et=s[2],xt=s[6],rt=s[10],_t=s[14],lt=s[3],yt=s[7],Tt=s[11],Ft=s[15];return r[0]=o*L+a*S+c*et+l*lt,r[4]=o*z+a*H+c*xt+l*yt,r[8]=o*B+a*j+c*rt+l*Tt,r[12]=o*T+a*tt+c*_t+l*Ft,r[1]=u*L+d*S+f*et+p*lt,r[5]=u*z+d*H+f*xt+p*yt,r[9]=u*B+d*j+f*rt+p*Tt,r[13]=u*T+d*tt+f*_t+p*Ft,r[2]=_*L+M*S+g*et+m*lt,r[6]=_*z+M*H+g*xt+m*yt,r[10]=_*B+M*j+g*rt+m*Tt,r[14]=_*T+M*tt+g*_t+m*Ft,r[3]=I*L+v*S+b*et+G*lt,r[7]=I*z+v*H+b*xt+G*yt,r[11]=I*B+v*j+b*rt+G*Tt,r[15]=I*T+v*tt+b*_t+G*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],_=t[3],M=t[7],g=t[11],m=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+M*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+g*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+m*(-s*a*u-e*c*d+e*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],_=t[12],M=t[13],g=t[14],m=t[15],I=d*g*l-M*f*l+M*c*p-a*g*p-d*c*m+a*f*m,v=_*f*l-u*g*l-_*c*p+o*g*p+u*c*m-o*f*m,b=u*M*l-_*d*l+_*a*p-o*M*p-u*a*m+o*d*m,G=_*d*c-u*M*c-_*a*f+o*M*f+u*a*g-o*d*g,L=e*I+n*v+s*b+r*G;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=I*z,t[1]=(M*f*r-d*g*r-M*s*p+n*g*p+d*s*m-n*f*m)*z,t[2]=(a*g*r-M*c*r+M*s*l-n*g*l-a*s*m+n*c*m)*z,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*z,t[4]=v*z,t[5]=(u*g*r-_*f*r+_*s*p-e*g*p-u*s*m+e*f*m)*z,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*m-e*c*m)*z,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*p+e*c*p)*z,t[8]=b*z,t[9]=(_*d*r-u*M*r-_*n*p+e*M*p+u*n*m-e*d*m)*z,t[10]=(o*M*r-_*a*r+_*n*l-e*M*l-o*n*m+e*a*m)*z,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*p-e*a*p)*z,t[12]=G*z,t[13]=(u*M*s-_*d*s+_*n*f-e*M*f-u*n*g+e*d*g)*z,t[14]=(_*a*s-o*M*s-_*n*c+e*M*c+o*n*g-e*a*g)*z,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*f+e*a*f)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,_=r*d,M=o*u,g=o*d,m=a*d,I=c*l,v=c*u,b=c*d,G=n.x,L=n.y,z=n.z;return s[0]=(1-(M+m))*G,s[1]=(p+b)*G,s[2]=(_-v)*G,s[3]=0,s[4]=(p-b)*L,s[5]=(1-(f+m))*L,s[6]=(g+I)*L,s[7]=0,s[8]=(_+v)*z,s[9]=(g-I)*z,s[10]=(1-(f+M))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),a=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);let l=1/r,u=1/o,d=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,e.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===Ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Wo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),f=(e+t)*l,p=(n+s)*u,_,M;if(a===Ai)_=(o+r)*d,M=-2*d;else if(a===Wo)_=r*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=M,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sr=new q,xi=new ze,B0=new q(0,0,0),k0=new q(1,1,1),us=new q,uc=new q,Jn=new q,If=new ze,Pf=new Ji,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},V0=0,Lf=new q,br=new Ji,Hi=new ze,dc=new q,Uo=new q,G0=new q,H0=new Ji,Df=new q(1,0,0),Uf=new q(0,1,0),Nf=new q(0,0,1),zf={type:"added"},W0={type:"removed"},wr={type:"childadded",child:null},xu={type:"childremoved",child:null},cn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new vi,n=new Ji,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new de}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dc.copy(t):dc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Uo,dc,this.up):Hi.lookAt(dc,Uo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Hi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),wr.child=t,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),xu.child=t,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,G0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,H0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new q(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new q,Wi=new q,_u=new q,Xi=new q,Er=new q,Tr=new q,Ff=new q,yu=new q,vu=new q,Mu=new q,Su=new De,bu=new De,wu=new De,ps=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Wi.subVectors(n,e),_u.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Wi),c=_i.dot(_u),l=Wi.dot(Wi),u=Wi.dot(_u),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Su.setScalar(0),bu.setScalar(0),wu.setScalar(0),Su.fromBufferAttribute(t,e),bu.fromBufferAttribute(t,n),wu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(bu,r.y),o.addScaledVector(wu,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Wi.subVectors(t,e),_i.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),_i.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Tr.subVectors(r,n),yu.subVectors(t,n);let c=Er.dot(yu),l=Tr.dot(yu);if(c<=0&&l<=0)return e.copy(n);vu.subVectors(t,s);let u=Er.dot(vu),d=Tr.dot(vu);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Er,o);Mu.subVectors(t,r);let p=Er.dot(Mu),_=Tr.dot(Mu);if(_>=0&&p<=_)return e.copy(r);let M=p*l-c*_;if(M<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Tr,a);let g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return Ff.subVectors(r,s),a=(d-u)/(d-u+(p-_)),e.copy(s).addScaledVector(Ff,a);let m=1/(g+M+f);return o=M*m,a=f*m,e.copy(n).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Eu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=U0(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eu(o,r,t+1/3),this.g=Eu(o,r,t),this.b=Eu(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Ee.workingToColorSpace(wn.copy(this),t),Math.round(ye(wn.r*255,0,255))*65536+Math.round(ye(wn.g*255,0,255))*256+Math.round(ye(wn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Oe){Ee.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(fc);let n=au(ds.h,fc.h,e),s=au(ds.s,fc.s,e),r=au(ds.l,fc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ne;ne.NAMES=Gp;var X0=0,_s=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Gs,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Ic,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hi=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=$u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new q,pc=new Ut,q0=0,kn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pc.fromBufferAttribute(this,e),pc.applyMatrix3(t),this.setXY(e,pc.x,pc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Po(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Po(e,this.array)),e}setX(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Po(e,this.array)),e}setY(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Po(e,this.array)),e}setW(t,e){return this.normalized&&(e=Bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Bn(e,this.array),n=Bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Bn(e,this.array),n=Bn(n,this.array),s=Bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Bn(e,this.array),n=Bn(n,this.array),s=Bn(s,this.array),r=Bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ou&&(t.usage=this.usage),t}};var Yo=class extends kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zo=class extends kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Y0=0,ci=new ze,Tu=new cn,Ar=new q,$n=new Ri,No=new Ri,pn=new q,je=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?Zo:Yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Tu.lookAt(t),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors($n.min,No.min),$n.expandByPoint(pn),pn.addVectors($n.max,No.max),$n.expandByPoint(pn)):($n.expandByPoint(No.min),$n.expandByPoint(No.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)pn.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(t,l),pn.add(Ar)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new q,c[B]=new q;let l=new q,u=new q,d=new q,f=new Ut,p=new Ut,_=new Ut,M=new q,g=new q;function m(B,T,S){l.fromBufferAttribute(n,B),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,S),u.sub(l),d.sub(l),p.sub(f),_.sub(f);let H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(H),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(H),a[B].add(M),a[T].add(M),a[S].add(M),c[B].add(g),c[T].add(g),c[S].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,T=I.length;B<T;++B){let S=I[B],H=S.start,j=S.count;for(let tt=H,et=H+j;tt<et;tt+=3)m(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let v=new q,b=new q,G=new q,L=new q;function z(B){G.fromBufferAttribute(s,B),L.copy(G);let T=a[B];v.copy(T),v.sub(G.multiplyScalar(G.dot(T))).normalize(),b.crossVectors(L,T);let H=b.dot(c[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,H)}for(let B=0,T=I.length;B<T;++B){let S=I[B],H=S.start,j=S.count;for(let tt=H,et=H+j;tt<et;tt+=3)z(t.getX(tt+0)),z(t.getX(tt+1)),z(t.getX(tt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,d=new q;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*u;for(let m=0;m<u;m++)f[_++]=l[p++]}return new kn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new ze,Bs=new Fc,mc=new xs,Bf=new q,gc=new q,xc=new q,_c=new q,Au=new q,yc=new q,kf=new q,vc=new q,ve=class extends cn{constructor(t=new je,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Au.fromBufferAttribute(d,t),o?yc.addScaledVector(Au,u):yc.addScaledVector(Au.sub(e),u))}e.add(yc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(mc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(mc,Bf)===null||Bs.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(Of.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let g=f[_],m=o[g.materialIndex],I=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=I,G=v;b<G;b+=3){let L=a.getX(b),z=a.getX(b+1),B=a.getX(b+2);s=Mc(this,m,t,n,l,u,d,L,z,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){let I=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);s=Mc(this,o,t,n,l,u,d,I,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let g=f[_],m=o[g.materialIndex],I=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let b=I,G=v;b<G;b+=3){let L=b,z=b+1,B=b+2;s=Mc(this,m,t,n,l,u,d,L,z,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){let I=g,v=g+1,b=g+2;s=Mc(this,o,t,n,l,u,d,I,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Z0(i,t,e,n,s,r,o,a){let c;if(t.side===zn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;vc.copy(a),vc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vc);return l<e.near||l>e.far?null:{distance:l,point:vc.clone(),object:i}}function Mc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,gc),i.getVertexPosition(c,xc),i.getVertexPosition(l,_c);let u=Z0(i,t,e,n,gc,xc,_c,kf);if(u){let d=new q;ps.getBarycoord(kf,gc,xc,_c,d),s&&(u.uv=ps.getInterpolatedAttribute(s,a,c,l,d,new Ut)),r&&(u.uv1=ps.getInterpolatedAttribute(r,a,c,l,d,new Ut)),o&&(u.normal=ps.getInterpolatedAttribute(o,a,c,l,d,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};ps.getNormal(gc,xc,_c,f.normal),u.face=f,u.barycoord=d}return u}var ys=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function _(M,g,m,I,v,b,G,L,z,B,T){let S=b/z,H=G/B,j=b/2,tt=G/2,et=L/2,xt=z+1,rt=B+1,_t=0,lt=0,yt=new q;for(let Tt=0;Tt<rt;Tt++){let Ft=Tt*H-tt;for(let le=0;le<xt;le++){let te=le*S-j;yt[M]=te*I,yt[g]=Ft*v,yt[m]=et,l.push(yt.x,yt.y,yt.z),yt[M]=0,yt[g]=0,yt[m]=L>0?1:-1,u.push(yt.x,yt.y,yt.z),d.push(le/z),d.push(1-Tt/B),_t+=1}}for(let Tt=0;Tt<B;Tt++)for(let Ft=0;Ft<z;Ft++){let le=f+Ft+xt*Tt,te=f+Ft+xt*(Tt+1),ft=f+(Ft+1)+xt*(Tt+1),vt=f+(Ft+1)+xt*Tt;c.push(le,te,vt),c.push(te,ft,vt),lt+=6}a.addGroup(p,lt,T),p+=lt,f+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function J0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Hp={clone:Qs,merge:An},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=J0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new q,Vf=new Ut,Gf=new Ut,vn=class extends Jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ou*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dc*2*Math.atan(Math.tan(ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,Vf,Gf),e.subVectors(Gf,Vf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ou*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cr=-90,Rr=1,Oc=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new vn(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new vn(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new vn(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let c=new vn(Cr,Rr,t,e);c.layers=this.layers,this.add(c);let l=new vn(Cr,Rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$o=class extends Tn{constructor(t=[],e=Ks,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:$i});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=yi),new Oc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},En=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),m=this._getHandJoint(l,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ko=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jo=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var kc=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Vn,u=Vn,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new ze,Hf=new ze,Sc=[],Wf=new Ri,Q0=new ze,zo=new ve,Fo=new xs,Fr=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Wf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Fo.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Hf.multiplyMatrices(n,Ir),zo.matrixWorld=Hf,zo.raycast(t,Sc);for(let o=0,a=Sc.length;o<a;o++){let c=Sc[o];c.instanceId=r,c.object=this,e.push(c)}Sc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kc(new Float32Array(s*this.count),s,this.count,Sl,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cu=new q,tg=new q,eg=new de,Ti=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cu.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(Cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new xs,bc=new q,Or=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],M=s[10],g=s[11],m=s[12],I=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,g-p,b-m).normalize(),n[1].setComponents(c+r,f+l,g+p,b+m).normalize(),n[2].setComponents(c+o,f+u,g+_,b+I).normalize(),n[3].setComponents(c-o,f-u,g-_,b-I).normalize(),n[4].setComponents(c-a,f-d,g-M,b-v).normalize(),e===Ai)n[5].setComponents(c+a,f+d,g+M,b+v).normalize();else if(e===Wo)n[5].setComponents(a,d,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bc.x=s.normal.x>0?t.max.x:t.min.x,bc.y=s.normal.y>0?t.max.y:t.min.y,bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kn=class extends Tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends Tn{constructor(t,e,n=ws,s,r,o,a=Vn,c=Vn,l,u=Dr,d=1){if(u!==Dr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ea=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new q,u=new Ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],_=0,M=[],g=n/2,m=0;I(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function I(){let b=new q,G=new q,L=0,z=(e-t)/n;for(let B=0;B<=r;B++){let T=[],S=B/r,H=S*(e-t)+t;for(let j=0;j<=s;j++){let tt=j/s,et=tt*c+a,xt=Math.sin(et),rt=Math.cos(et);G.x=H*xt,G.y=-S*n+g,G.z=H*rt,d.push(G.x,G.y,G.z),b.set(xt,z,rt).normalize(),f.push(b.x,b.y,b.z),p.push(tt,1-S),T.push(_++)}M.push(T)}for(let B=0;B<s;B++)for(let T=0;T<r;T++){let S=M[T][B],H=M[T+1][B],j=M[T+1][B+1],tt=M[T][B+1];(t>0||T!==0)&&(u.push(S,H,tt),L+=3),(e>0||T!==r-1)&&(u.push(H,j,tt),L+=3)}l.addGroup(m,L,0),m+=L}function v(b){let G=_,L=new Ut,z=new q,B=0,T=b===!0?t:e,S=b===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,g*S,0),f.push(0,S,0),p.push(.5,.5),_++;let H=_;for(let j=0;j<=s;j++){let et=j/s*c+a,xt=Math.cos(et),rt=Math.sin(et);z.x=T*rt,z.y=g*S,z.z=T*xt,d.push(z.x,z.y,z.z),f.push(0,S,0),L.x=xt*.5+.5,L.y=rt*.5*S+.5,p.push(L.x,L.y),_++}for(let j=0;j<s;j++){let tt=G+j,et=H+j;b===!0?u.push(et,et+1,tt):u.push(et+1,et,tt),B+=3}l.addGroup(m,B,b===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vc=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(I){let v=new q,b=new q,G=new q;for(let L=0;L<e.length;L+=3)p(e[L+0],v),p(e[L+1],b),p(e[L+2],G),c(v,b,G,I)}function c(I,v,b,G){let L=G+1,z=[];for(let B=0;B<=L;B++){z[B]=[];let T=I.clone().lerp(b,B/L),S=v.clone().lerp(b,B/L),H=L-B;for(let j=0;j<=H;j++)j===0&&B===L?z[B][j]=T:z[B][j]=T.clone().lerp(S,j/H)}for(let B=0;B<L;B++)for(let T=0;T<2*(L-B)-1;T++){let S=Math.floor(T/2);T%2===0?(f(z[B][S+1]),f(z[B+1][S]),f(z[B][S])):(f(z[B][S+1]),f(z[B+1][S+1]),f(z[B+1][S]))}}function l(I){let v=new q;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(I),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function u(){let I=new q;for(let v=0;v<r.length;v+=3){I.x=r[v+0],I.y=r[v+1],I.z=r[v+2];let b=g(I)/2/Math.PI+.5,G=m(I)/Math.PI+.5;o.push(b,1-G)}_(),d()}function d(){for(let I=0;I<o.length;I+=6){let v=o[I+0],b=o[I+2],G=o[I+4],L=Math.max(v,b,G),z=Math.min(v,b,G);L>.9&&z<.1&&(v<.2&&(o[I+0]+=1),b<.2&&(o[I+2]+=1),G<.2&&(o[I+4]+=1))}}function f(I){r.push(I.x,I.y,I.z)}function p(I,v){let b=I*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function _(){let I=new q,v=new q,b=new q,G=new q,L=new Ut,z=new Ut,B=new Ut;for(let T=0,S=0;T<r.length;T+=9,S+=6){I.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),L.set(o[S+0],o[S+1]),z.set(o[S+2],o[S+3]),B.set(o[S+4],o[S+5]),G.copy(I).add(v).add(b).divideScalar(3);let H=g(G);M(L,S+0,I,H),M(z,S+2,v,H),M(B,S+4,b,H)}}function M(I,v,b,G){G<0&&I.x===1&&(o[v]=I.x-1),b.x===0&&b.z===0&&(o[v]=G/2/Math.PI+.5)}function g(I){return Math.atan2(I.z,-I.x)}function m(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ut:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],o=[],a=new q,c=new ze;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gc=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wc=new q,Ru=new hd,Iu=new hd,Pu=new hd,Hc=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(wc.subVectors(s[0],s[1]).add(s[0]),l=wc);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=wc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),Ru.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,_,M,g),Iu.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,_,M,g),Pu.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,_,M,g)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Iu.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Pu.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Ru.calc(c),Iu.calc(c),Pu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ng(i,t){let e=1-i;return e*e*t}function ig(i,t){return 2*(1-i)*i*t}function sg(i,t){return i*i*t}function ko(i,t,e,n){return ng(i,t)+ig(i,e)+sg(i,n)}function rg(i,t){let e=1-i;return e*e*e*t}function og(i,t){let e=1-i;return 3*e*e*i*t}function ag(i,t){return 3*(1-i)*i*i*t}function cg(i,t){return i*i*i*t}function Vo(i,t,e,n,s){return rg(i,t)+og(i,e)+ag(i,n)+cg(i,s)}var na=class extends jn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends jn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y),Vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends jn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends jn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends jn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends jn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Xf(a,c.x,l.x,u.x,d.x),Xf(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},qf=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Hc,CubicBezierCurve:na,CubicBezierCurve3:Wc,EllipseCurve:Br,LineCurve:ia,LineCurve3:Xc,QuadraticBezierCurve:sa,QuadraticBezierCurve3:qc,SplineCurve:ra}),Yc=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new qf[s.type]().fromJSON(s))}return this}},qs=class extends Yc{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new na(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Br(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kr=class extends qs{constructor(t){super(t),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qs().fromJSON(s))}return this}};function lg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=pg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=e;f<s;f+=e){let p=i[f],_=i[f+1];p<a&&(a=p),_<c&&(c=_),p>u&&(u=p),_>d&&(d=_)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return oa(r,o,e,a,c,l,0),o}function Wp(i,t,e,n,s){let r;if(s===Eg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Yf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Yf(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(ca(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ug(i,n,s,r):hg(i)){t.push(c.i,i.i,l.i),ca(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=dg(Ys(i),t),oa(i,t,e,n,s,r,2)):o===2&&fg(i,t,e,n,s,r):oa(Ys(i),t,e,n,s,r,1);break}}}function hg(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=p&&Bo(s,a,r,c,o,l,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ug(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,p=Math.min(a,c,l),_=Math.min(u,d,f),M=Math.max(a,c,l),g=Math.max(u,d,f),m=Bu(p,_,t,e,n),I=Bu(M,g,t,e,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=m&&b&&b.z<=I;){if(v.x>=p&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Bo(a,u,c,d,l,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=M&&b.y>=_&&b.y<=g&&b!==s&&b!==o&&Bo(a,u,c,d,l,f,b.x,b.y)&&Xe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Bo(a,u,c,d,l,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=I;){if(b.x>=p&&b.x<=M&&b.y>=_&&b.y<=g&&b!==s&&b!==o&&Bo(a,u,c,d,l,f,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&qp(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),ca(e),ca(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sg(o,a)){let c=Yp(o,a);o=Ys(o,o.next),c=Ys(c,c.next),oa(o,t,e,n,s,r,0),oa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Wp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Mg(l))}s.sort(mg);for(let r=0;r<s.length;r++)e=gg(s[r],e);return e}function mg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gg(i,t){let e=xg(i,t);if(!e)return t;let n=Yp(e,i);return Ys(n,n.next),Ys(e,e.next)}function xg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Xp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&_g(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function _g(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function yg(i,t,e,n){let s=i;do s.z===0&&(s.z=Bu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Bo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Xp(i,t,e,n,s,r,o,a)}function Sg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bg(i,t)&&(aa(i,t)&&aa(t,i)&&wg(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Vr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function qp(i,t,e,n){let s=Tc(Xe(i,t,e)),r=Tc(Xe(i,t,n)),o=Tc(Xe(e,n,i)),a=Tc(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ec(i,e,t)||r===0&&Ec(i,n,t)||o===0&&Ec(e,i,n)||a===0&&Ec(e,t,n))}function Ec(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tc(i){return i>0?1:i<0?-1:0}function bg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yp(i,t){let e=ku(i.i,i.x,i.y),n=ku(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yf(i,t,e,n){let s=ku(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ku(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vu=class{static triangulate(t,e,n=2){return lg(t,e,n)}},Lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zf(t),Jf(n,t);let o=t.length;e.forEach(Zf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Jf(n,e[c]);let a=Vu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vs=class i extends Vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ui=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,f=e/c,p=[],_=[],M=[],g=[];for(let m=0;m<u;m++){let I=m*f-o;for(let v=0;v<l;v++){let b=v*d-r;_.push(b,-I,0),M.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let I=0;I<a;I++){let v=I+l*m,b=I+l*(m+1),G=I+1+l*(m+1),L=I+1+l*m;p.push(v,b,L),p.push(b,G,L)}this.setIndex(p),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},la=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,f=(e-t)/s,p=new q,_=new Ut;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){let m=r+g/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}d+=f}for(let M=0;M<s;M++){let g=M*(n+1);for(let m=0;m<n;m++){let I=m+g,v=I,b=I+n+1,G=I+n+2,L=I+1;a.push(v,b,L),a.push(b,G,L)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ha=class i extends je{constructor(t=new kr([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(u){let d=s.length/3,f=u.extractPoints(e),p=f.shape,_=f.holes;Lr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=_.length;g<m;g++){let I=_[g];Lr.isClockWise(I)===!0&&(_[g]=I.reverse())}let M=Lr.triangulateShape(p,_);for(let g=0,m=_.length;g<m;g++){let I=_[g];p=p.concat(I)}for(let g=0,m=p.length;g<m;g++){let I=p[g];s.push(I.x,I.y,0),r.push(0,0,1),o.push(I.x,I.y)}for(let g=0,m=M.length;g<m;g++){let I=M[g],v=I[0]+d,b=I[1]+d,G=I[2]+d;n.push(v,b,G),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Tg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ii=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new q,f=new q,p=[],_=[],M=[],g=[];for(let m=0;m<=n;m++){let I=[],v=m/n,b=0;m===0&&o===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let G=0;G<=e;G++){let L=G/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+v*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(L+b,1-v),I.push(l++)}u.push(I)}for(let m=0;m<n;m++)for(let I=0;I<e;I++){let v=u[m][I+1],b=u[m][I],G=u[m+1][I],L=u[m+1][I+1];(m!==0||o>0)&&p.push(v,b,L),(m!==n-1||c<Math.PI)&&p.push(b,G,L)}this.setIndex(p),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ua=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new q,d=new q,f=new q;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let M=_/s*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let M=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,I=(s+1)*p+_;o.push(M,g,I),o.push(g,m,I)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zs=class extends _s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rd,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zc=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ac(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$c=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:r=t,a=2*e-n;break;case zu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nu:o=t,c=2*n-e;break;case zu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,m=-f*g+2*f*M-f*_,I=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*_+1,v=(-1-p)*g+(1.5+p)*M+.5*_,b=p*g-p*M;for(let G=0;G!==a;++G)r[G]=m*o[u+G]+I*o[l+G]+v*o[c+G]+b*o[d+G];return r}},Kc=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},jc=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ac(e,this.TimeBufferType),this.values=Ac(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ac(t.times,Array),values:Ac(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case Lc:e=this.InterpolantFactoryMethodLinear;break;case Cc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ag(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let M=e[d+_];if(M!==e[f+_]||M!==e[p+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Lc;var Ms=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Go;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Qc.prototype.ValueTypeName="color";var tl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="number";var el=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ji.slerpFlat(r,0,o,l-a,o,l,c);return r}},da=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Go;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="vector";var Gu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null}}},Zp=new il,Gr=class{constructor(t){this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends Gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Gu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ur("img");function c(){u(),Gu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var fa=class extends Gr{constructor(t){super(t)}load(t,e,n,s){let r=new Tn,o=new sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},$s=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},pa=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lu=new ze,$f=new q,Kf=new q,rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),Kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kf),e.updateMatrixWorld(),Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jf=new ze,Oo=new q,Du=new q,Hu=class extends rl{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Oo),Du.copy(n.position),Du.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Du),n.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf)}},ma=class extends $s{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ga=class extends Jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wu=class extends rl{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},xa=class extends $s{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ol=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ud="\\[\\]\\.:\\/",Cg=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Rg="[^"+ud.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",dd),Pg=/(WCOD+)?/.source.replace("WCOD",Rg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),Ug=new RegExp("^"+Ig+Pg+Lg+Dg+"$"),Ng=["material","materials","bones","map"],Xu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Xu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);function fd(i,t,e,n){let s=zg(n);switch(e){case ed:return i*t;case Sl:return i*t/s.components*s.byteLength;case bl:return i*t/s.components*s.byteLength;case id:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sd:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case Si:case ju:return{byteLength:1,components:1};case Xr:case Qu:case qr:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case ws:case yl:case bi:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _m(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fg(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let M=d[p];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l1=`vec3 transformedNormal = objectNormal;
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
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R1=`uniform bool receiveShadow;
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
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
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
#endif`,z1=`struct PhysicalMaterial {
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
}`,F1=`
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
#endif`,O1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sx=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Og,alphahash_pars_fragment:Bg,alphamap_fragment:kg,alphamap_pars_fragment:Vg,alphatest_fragment:Gg,alphatest_pars_fragment:Hg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:$g,iridescence_fragment:Kg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:e1,clipping_planes_vertex:n1,color_fragment:i1,color_pars_fragment:s1,color_pars_vertex:r1,color_vertex:o1,common:a1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:l1,displacementmap_pars_vertex:h1,displacementmap_vertex:u1,emissivemap_fragment:d1,emissivemap_pars_fragment:f1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:x1,envmap_pars_fragment:_1,envmap_pars_vertex:y1,envmap_physical_pars_fragment:I1,envmap_vertex:v1,fog_vertex:M1,fog_pars_vertex:S1,fog_fragment:b1,fog_pars_fragment:w1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:T1,lights_lambert_fragment:A1,lights_lambert_pars_fragment:C1,lights_pars_begin:R1,lights_toon_fragment:P1,lights_toon_pars_fragment:L1,lights_phong_fragment:D1,lights_phong_pars_fragment:U1,lights_physical_fragment:N1,lights_physical_pars_fragment:z1,lights_fragment_begin:F1,lights_fragment_maps:O1,lights_fragment_end:B1,logdepthbuf_fragment:k1,logdepthbuf_pars_fragment:V1,logdepthbuf_pars_vertex:G1,logdepthbuf_vertex:H1,map_fragment:W1,map_pars_fragment:X1,map_particle_fragment:q1,map_particle_pars_fragment:Y1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:J1,morphinstance_vertex:$1,morphcolor_vertex:K1,morphnormal_vertex:j1,morphtarget_pars_vertex:Q1,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:lx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:vx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Sx,skinbase_vertex:bx,skinning_pars_vertex:wx,skinning_vertex:Ex,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Cx,tonemapping_fragment:Rx,tonemapping_pars_fragment:Ix,transmission_fragment:Px,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Ux,uv_vertex:Nx,worldpos_vertex:zx,background_vert:Fx,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:kx,cube_vert:Vx,cube_frag:Gx,depth_vert:Hx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:$x,meshbasic_vert:Kx,meshbasic_frag:jx,meshlambert_vert:Qx,meshlambert_frag:t_,meshmatcap_vert:e_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:a_,meshphysical_frag:c_,meshtoon_vert:l_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Rt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Di={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ne(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ne(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Di.physical={uniforms:An([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var jl={r:0,b:0,g:0},tr=new vi,x_=new ze;function __(i,t,e,n,s,r,o){let a=new ne(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function _(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function M(v){let b=!1,G=_(v);G===null?m(a,c):G&&G.isColor&&(m(G,1),b=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let G=_(b);G&&(G.isCubeTexture||G.mapping===_a)?(u===void 0&&(u=new ve(new ys(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Qs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,z,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),tr.copy(b.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(tr)),u.material.toneMapped=Ee.getTransfer(G.colorSpace)!==Ue,(d!==G||f!==G.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=G,f=G.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(l===void 0&&(l=new ve(new ui(2,2),new Mi({name:"BackgroundMaterial",uniforms:Qs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=G,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(G.colorSpace)!==Ue,G.matrixAutoUpdate===!0&&G.updateMatrix(),l.material.uniforms.uvTransform.value.copy(G.matrix),(d!==G||f!==G.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=G,f=G.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(jl,ld(i)),n.buffers.color.setClear(jl.r,jl.g,jl.b,b,o)}function I(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:M,addToRenderList:g,dispose:I}}function y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,H,j,tt,et){let xt=!1,rt=d(tt,j,H);r!==rt&&(r=rt,l(r.object)),xt=p(S,tt,j,et),xt&&_(S,tt,j,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(xt||o)&&(o=!1,b(S,H,j,tt),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,H,j){let tt=j.wireframe===!0,et=n[S.id];et===void 0&&(et={},n[S.id]=et);let xt=et[H.id];xt===void 0&&(xt={},et[H.id]=xt);let rt=xt[tt];return rt===void 0&&(rt=f(c()),xt[tt]=rt),rt}function f(S){let H=[],j=[],tt=[];for(let et=0;et<e;et++)H[et]=0,j[et]=0,tt[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:tt,object:S,attributes:{},index:null}}function p(S,H,j,tt){let et=r.attributes,xt=H.attributes,rt=0,_t=j.getAttributes();for(let lt in _t)if(_t[lt].location>=0){let Tt=et[lt],Ft=xt[lt];if(Ft===void 0&&(lt==="instanceMatrix"&&S.instanceMatrix&&(Ft=S.instanceMatrix),lt==="instanceColor"&&S.instanceColor&&(Ft=S.instanceColor)),Tt===void 0||Tt.attribute!==Ft||Ft&&Tt.data!==Ft.data)return!0;rt++}return r.attributesNum!==rt||r.index!==tt}function _(S,H,j,tt){let et={},xt=H.attributes,rt=0,_t=j.getAttributes();for(let lt in _t)if(_t[lt].location>=0){let Tt=xt[lt];Tt===void 0&&(lt==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),lt==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor));let Ft={};Ft.attribute=Tt,Tt&&Tt.data&&(Ft.data=Tt.data),et[lt]=Ft,rt++}r.attributes=et,r.attributesNum=rt,r.index=tt}function M(){let S=r.newAttributes;for(let H=0,j=S.length;H<j;H++)S[H]=0}function g(S){m(S,0)}function m(S,H){let j=r.newAttributes,tt=r.enabledAttributes,et=r.attributeDivisors;j[S]=1,tt[S]===0&&(i.enableVertexAttribArray(S),tt[S]=1),et[S]!==H&&(i.vertexAttribDivisor(S,H),et[S]=H)}function I(){let S=r.newAttributes,H=r.enabledAttributes;for(let j=0,tt=H.length;j<tt;j++)H[j]!==S[j]&&(i.disableVertexAttribArray(j),H[j]=0)}function v(S,H,j,tt,et,xt,rt){rt===!0?i.vertexAttribIPointer(S,H,j,et,xt):i.vertexAttribPointer(S,H,j,tt,et,xt)}function b(S,H,j,tt){M();let et=tt.attributes,xt=j.getAttributes(),rt=H.defaultAttributeValues;for(let _t in xt){let lt=xt[_t];if(lt.location>=0){let yt=et[_t];if(yt===void 0&&(_t==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),_t==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),yt!==void 0){let Tt=yt.normalized,Ft=yt.itemSize,le=t.get(yt);if(le===void 0)continue;let te=le.buffer,ft=le.type,vt=le.bytesPerElement,Gt=ft===i.INT||ft===i.UNSIGNED_INT||yt.gpuType===yl;if(yt.isInterleavedBufferAttribute){let It=yt.data,Wt=It.stride,Ht=yt.offset;if(It.isInstancedInterleavedBuffer){for(let Kt=0;Kt<lt.locationSize;Kt++)m(lt.location+Kt,It.meshPerAttribute);S.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Kt=0;Kt<lt.locationSize;Kt++)g(lt.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Kt=0;Kt<lt.locationSize;Kt++)v(lt.location+Kt,Ft/lt.locationSize,ft,Tt,Wt*vt,(Ht+Ft/lt.locationSize*Kt)*vt,Gt)}else{if(yt.isInstancedBufferAttribute){for(let It=0;It<lt.locationSize;It++)m(lt.location+It,yt.meshPerAttribute);S.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let It=0;It<lt.locationSize;It++)g(lt.location+It);i.bindBuffer(i.ARRAY_BUFFER,te);for(let It=0;It<lt.locationSize;It++)v(lt.location+It,Ft/lt.locationSize,ft,Tt,Ft*vt,Ft/lt.locationSize*It*vt,Gt)}}else if(rt!==void 0){let Tt=rt[_t];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(lt.location,Tt);break;case 3:i.vertexAttrib3fv(lt.location,Tt);break;case 4:i.vertexAttrib4fv(lt.location,Tt);break;default:i.vertexAttrib1fv(lt.location,Tt)}}}}I()}function G(){B();for(let S in n){let H=n[S];for(let j in H){let tt=H[j];for(let et in tt)u(tt[et].object),delete tt[et];delete H[j]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;let H=n[S.id];for(let j in H){let tt=H[j];for(let et in tt)u(tt[et].object),delete tt[et];delete H[j]}delete n[S.id]}function z(S){for(let H in n){let j=n[H];if(j[S.id]===void 0)continue;let tt=j[S.id];for(let et in tt)u(tt[et].object),delete tt[et];delete j[S.id]}}function B(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:T,dispose:G,releaseStatesOfGeometry:L,releaseStatesOfProgram:z,initAttributes:M,enableAttribute:g,disableUnusedAttributes:I}}function v_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];e.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let _=0;for(let M=0;M<d;M++)_+=u[M]*f[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function M_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(z){return!(z!==di&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){let B=z===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Si&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==bi&&!B)}function c(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:I,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:G,maxSamples:L}}function S_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ti,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):l();else{let I=r?0:n,v=I*4,b=m.clippingState||null;c.value=b,b=u(_,f,v,p);for(let G=0;G!==v;++G)b[G]=e[G];m.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,p,_){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=c.value,_!==!0||g===null){let m=p+M*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,b=p;v!==M;++v,b+=4)o.copy(d[v]).applyMatrix4(I,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function b_(i){let t=new WeakMap;function e(o,a){return a===Wr?o.mapping=Ks:a===xl&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wr||a===xl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kr=4,Jp=[.125,.215,.35,.446,.526,.582],ir=20,pd=new ga,$p=new ne,md=null,gd=0,xd=0,_d=!1,nr=(1+Math.sqrt(5))/2,$r=1/nr,Kp=[new q(-nr,$r,0),new q(nr,$r,0),new q(-$r,0,nr),new q($r,0,nr),new q(0,nr,-$r),new q(0,nr,$r),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],w_=new q,eh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=w_}=r;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(md,gd,xd),this._renderer.xr.enabled=_d,t.scissorTest=!1,Ql(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:qr,format:di,colorSpace:Ws,depthBuffer:!1},s=jp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=T_(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,pd)}_sceneToCubeUV(t,e,n,s,r){let c=new vn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor($p),d.toneMapping=Ki,d.autoClear=!1;let _=new hi({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),M=new ve(new ys,_),g=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,g=!0):(_.color.copy($p),g=!0);for(let I=0;I<6;I++){let v=I%3;v===0?(c.up.set(0,l[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[I],r.y,r.z)):v===1?(c.up.set(0,0,l[I]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[I],r.z)):(c.up.set(0,l[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[I]));let b=this._cubeSize;Ql(s,v*b,I>2?b:0,b,b),d.setRenderTarget(s),g&&d.render(M,c),d.render(t,c)}M.geometry.dispose(),M.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ql(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,pd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kp[(s-r-1)%Kp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ve(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ir-1),M=r/_,g=isFinite(r)?1+Math.floor(u*M):ir;g>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let m=[],I=0;for(let z=0;z<ir;++z){let B=z/M,T=Math.exp(-B*B/2);m.push(T),z===0?I+=T:z<g&&(I+=2*T)}for(let z=0;z<m.length;z++)m[z]=m[z]/I;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-n;let b=this._sizeLods[s],G=3*b*(s>v-Kr?s-v+Kr:0),L=4*(this._cubeSize-b);Ql(e,G,L,3*b,2*b),c.setRenderTarget(e),c.render(d,pd)}};function E_(i){let t=[],e=[],n=[],s=i,r=i-Kr+1+Jp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Kr?c=Jp[o-i+Kr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,M=3,g=2,m=1,I=new Float32Array(M*_*p),v=new Float32Array(g*_*p),b=new Float32Array(m*_*p);for(let L=0;L<p;L++){let z=L%3*2/3-1,B=L>2?0:-1,T=[z,B,0,z+2/3,B,0,z+2/3,B+1,0,z,B,0,z+2/3,B+1,0,z,B+1,0];I.set(T,M*_*L),v.set(f,g*_*L);let S=[L,L,L,L,L,L];b.set(S,m*_*L)}let G=new je;G.setAttribute("position",new kn(I,M)),G.setAttribute("uv",new kn(v,g)),G.setAttribute("faceIndex",new kn(b,m)),t.push(G),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jp(i,t,e){let n=new Ci(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ql(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T_(i,t,e){let n=new Float32Array(ir),s=new q(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Qp(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function tm(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Cd(){return`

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
	`}function A_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wr||c===xl,u=c===Ks||c===js;if(l||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new eh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new eh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,_=d.attributes.position,M=0;if(p!==null){let I=p.array;M=p.version;for(let v=0,b=I.length;v<b;v+=3){let G=I[v+0],L=I[v+1],z=I[v+2];f.push(G,L,L,z,z,G)}}else if(_!==void 0){let I=_.array;M=_.version;for(let v=0,b=I.length/3-1;v<b;v+=3){let G=v+0,L=v+1,z=v+2;f.push(G,L,L,z,z,G)}}else return;let g=new(cd(f)?Zo:Yo)(f,1);g.version=M;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function I_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,n,1)}function d(f,p,_,M){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],M[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,M,0,_);let m=0;for(let I=0;I<_;I++)m+=p[I]*M[I];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function P_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){z.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],v=0;p===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let b=a.attributes.position.count*v,G=1;b>t.maxTextureSize&&(G=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let L=new Float32Array(b*G*4*d),z=new Xo(L,b,G,d);z.type=bi,z.needsUpdate=!0;let B=v*4;for(let S=0;S<d;S++){let H=g[S],j=m[S],tt=I[S],et=b*G*4*S;for(let xt=0;xt<H.count;xt++){let rt=xt*B;p===!0&&(s.fromBufferAttribute(H,xt),L[et+rt+0]=s.x,L[et+rt+1]=s.y,L[et+rt+2]=s.z,L[et+rt+3]=0),_===!0&&(s.fromBufferAttribute(j,xt),L[et+rt+4]=s.x,L[et+rt+5]=s.y,L[et+rt+6]=s.z,L[et+rt+7]=0),M===!0&&(s.fromBufferAttribute(tt,xt),L[et+rt+8]=s.x,L[et+rt+9]=s.y,L[et+rt+10]=s.z,L[et+rt+11]=tt.itemSize===4?s.w:1)}}f={count:d,texture:z,size:new Ut(b,G)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function D_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ym=new Tn,em=new ta(1,1),vm=new Xo,Mm=new zc,Sm=new $o,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),om=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;om.set(n),i.uniformMatrix2fv(this.addr,!1,om),hn(e,n)}}function B_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;rm.set(n),i.uniformMatrix3fv(this.addr,!1,rm),hn(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;sm.set(n),i.uniformMatrix4fv(this.addr,!1,sm),hn(e,n)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function X_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(em.compareFunction=od,r=em):r=ym,e.setTexture2D(t||r,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mm,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sm,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vm,s)}function Q_(i){switch(i){case 5126:return U_;case 35664:return N_;case 35665:return z_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return k_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return j_}}function ty(i,t){i.uniform1fv(this.addr,t)}function ey(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function ny(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function iy(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function sy(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ry(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oy(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ay(i,t){i.uniform1iv(this.addr,t)}function cy(i,t){i.uniform2iv(this.addr,t)}function ly(i,t){i.uniform3iv(this.addr,t)}function hy(i,t){i.uniform4iv(this.addr,t)}function uy(i,t){i.uniform1uiv(this.addr,t)}function dy(i,t){i.uniform2uiv(this.addr,t)}function fy(i,t){i.uniform3uiv(this.addr,t)}function py(i,t){i.uniform4uiv(this.addr,t)}function my(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ym,r[o])}function gy(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mm,r[o])}function xy(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sm,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vm,r[o])}function yy(i){switch(i){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return _y}}var vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q_(e.type)}},Md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yy(e.type)}},Sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;function am(i,t){i.seq.push(t),i.map[t.id]=t}function vy(i,t,e){let n=i.name,s=n.length;for(yd.lastIndex=0;;){let r=yd.exec(n),o=yd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){am(e,l===void 0?new vd(a,i,t):new Md(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Sd(a),am(e,d)),e=d}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);vy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var My=37297,Sy=0;function by(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lm=new de;function wy(i){Ee._getMatrix(lm,Ee.workingColorSpace,i);let t=`mat3( ${lm.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Ho:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+by(i.getShaderSource(t),o)}else return s}function Ey(i,t){let e=wy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ty(i,t){let e;switch(t){case Mp:e="Linear";break;case Sp:e="Reinhard";break;case bp:e="Cineon";break;case gl:e="ACESFilmic";break;case Ep:e="AgX";break;case Tp:e="Neutral";break;case wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var th=new q;function Ay(){Ee.getLuminanceCoefficients(th);let i=th.x.toFixed(4),t=th.y.toFixed(4),e=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Iy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function um(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(Py,Dy)}var Ly=new Map;function Dy(i,t){let e=me[t];if(e===void 0){let n=Ly.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bd(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(i){return i.replace(Uy,Ny)}function Ny(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Fy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case js:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Oy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function By(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $u:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case vp:t="ENVMAP_BLENDING_ADD";break}return t}function ky(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Vy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zy(e),l=Fy(e),u=Oy(e),d=By(e),f=ky(e),p=Cy(e),_=Ry(r),M=s.createProgram(),g,m,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ea).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(g=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?me.tonemapping_pars_fragment:"",e.toneMapping!==Ki?Ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Ey("linearToOutputTexel",e.outputColorSpace),Ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=bd(o),o=um(o,e),o=dm(o,e),a=bd(a),a=um(a,e),a=dm(a,e),o=fm(o),a=fm(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=I+g+o,b=I+m+a,G=cm(s,s.VERTEX_SHADER,v),L=cm(s,s.FRAGMENT_SHADER,b);s.attachShader(M,G),s.attachShader(M,L),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function z(H){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(M).trim(),tt=s.getShaderInfoLog(G).trim(),et=s.getShaderInfoLog(L).trim(),xt=!0,rt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(xt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,G,L);else{let _t=hm(s,G,"vertex"),lt=hm(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+j+`
`+_t+`
`+lt)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(tt===""||et==="")&&(rt=!1);rt&&(H.diagnostics={runnable:xt,programLog:j,vertexShader:{log:tt,prefix:g},fragmentShader:{log:et,prefix:m}})}s.deleteShader(G),s.deleteShader(L),B=new jr(s,M),T=Iy(s,M)}let B;this.getUniforms=function(){return B===void 0&&z(this),B};let T;this.getAttributes=function(){return T===void 0&&z(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,My)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=G,this.fragmentShader=L,this}var Gy=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ed(t),e.set(t,n)),n}},Ed=class{constructor(t){this.id=Gy++,this.code=t,this.usedTimes=0}};function Hy(i,t,e,n,s,r,o){let a=new qo,c=new wd,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,S,H,j,tt){let et=j.fog,xt=tt.geometry,rt=T.isMeshStandardMaterial?j.environment:null,_t=(T.isMeshStandardMaterial?e:t).get(T.envMap||rt),lt=_t&&_t.mapping===_a?_t.image.height:null,yt=_[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Tt=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,Ft=Tt!==void 0?Tt.length:0,le=0;xt.morphAttributes.position!==void 0&&(le=1),xt.morphAttributes.normal!==void 0&&(le=2),xt.morphAttributes.color!==void 0&&(le=3);let te,ft,vt,Gt;if(yt){let Xt=Di[yt];te=Xt.vertexShader,ft=Xt.fragmentShader}else te=T.vertexShader,ft=T.fragmentShader,c.update(T),vt=c.getVertexShaderID(T),Gt=c.getFragmentShaderID(T);let It=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),Ht=tt.isInstancedMesh===!0,Kt=tt.isBatchedMesh===!0,ge=!!T.map,Me=!!T.matcap,ie=!!_t,W=!!T.aoMap,He=!!T.lightMap,he=!!T.bumpMap,xe=!!T.normalMap,bt=!!T.displacementMap,se=!!T.emissiveMap,Zt=!!T.metalnessMap,ce=!!T.roughnessMap,_e=T.anisotropy>0,F=T.clearcoat>0,w=T.dispersion>0,K=T.iridescence>0,mt=T.sheen>0,gt=T.transmission>0,ut=_e&&!!T.anisotropyMap,kt=F&&!!T.clearcoatMap,Et=F&&!!T.clearcoatNormalMap,Nt=F&&!!T.clearcoatRoughnessMap,zt=K&&!!T.iridescenceMap,C=K&&!!T.iridescenceThicknessMap,O=mt&&!!T.sheenColorMap,Z=mt&&!!T.sheenRoughnessMap,it=!!T.specularMap,X=!!T.specularColorMap,P=!!T.specularIntensityMap,U=gt&&!!T.transmissionMap,Q=gt&&!!T.thicknessMap,Y=!!T.gradientMap,dt=!!T.alphaMap,at=T.alphaTest>0,nt=!!T.alphaHash,pt=!!T.extensions,St=Ki;T.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(St=i.toneMapping);let Ot={shaderID:yt,shaderType:T.type,shaderName:T.name,vertexShader:te,fragmentShader:ft,defines:T.defines,customVertexShaderID:vt,customFragmentShaderID:Gt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Kt,batchingColor:Kt&&tt._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&tt.instanceColor!==null,instancingMorph:Ht&&tt.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Ws,alphaToCoverage:!!T.alphaToCoverage,map:ge,matcap:Me,envMap:ie,envMapMode:ie&&_t.mapping,envMapCubeUVHeight:lt,aoMap:W,lightMap:He,bumpMap:he,normalMap:xe,displacementMap:f&&bt,emissiveMap:se,normalMapObjectSpace:xe&&T.normalMapType===Ip,normalMapTangentSpace:xe&&T.normalMapType===rd,metalnessMap:Zt,roughnessMap:ce,anisotropy:_e,anisotropyMap:ut,clearcoat:F,clearcoatMap:kt,clearcoatNormalMap:Et,clearcoatRoughnessMap:Nt,dispersion:w,iridescence:K,iridescenceMap:zt,iridescenceThicknessMap:C,sheen:mt,sheenColorMap:O,sheenRoughnessMap:Z,specularMap:it,specularColorMap:X,specularIntensityMap:P,transmission:gt,transmissionMap:U,thicknessMap:Q,gradientMap:Y,opaque:T.transparent===!1&&T.blending===Gs&&T.alphaToCoverage===!1,alphaMap:dt,alphaTest:at,alphaHash:nt,combine:T.combine,mapUv:ge&&M(T.map.channel),aoMapUv:W&&M(T.aoMap.channel),lightMapUv:He&&M(T.lightMap.channel),bumpMapUv:he&&M(T.bumpMap.channel),normalMapUv:xe&&M(T.normalMap.channel),displacementMapUv:bt&&M(T.displacementMap.channel),emissiveMapUv:se&&M(T.emissiveMap.channel),metalnessMapUv:Zt&&M(T.metalnessMap.channel),roughnessMapUv:ce&&M(T.roughnessMap.channel),anisotropyMapUv:ut&&M(T.anisotropyMap.channel),clearcoatMapUv:kt&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Et&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:C&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:O&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:Z&&M(T.sheenRoughnessMap.channel),specularMapUv:it&&M(T.specularMap.channel),specularColorMapUv:X&&M(T.specularColorMap.channel),specularIntensityMapUv:P&&M(T.specularIntensityMap.channel),transmissionMapUv:U&&M(T.transmissionMap.channel),thicknessMapUv:Q&&M(T.thicknessMap.channel),alphaMapUv:dt&&M(T.alphaMap.channel),vertexTangents:!!xt.attributes.tangent&&(xe||_e),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!xt.attributes.uv&&(ge||dt),fog:!!et,useFog:T.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Wt,skinning:tt.isSkinnedMesh===!0,morphTargets:xt.morphAttributes.position!==void 0,morphNormals:xt.morphAttributes.normal!==void 0,morphColors:xt.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:ge&&T.map.isVideoTexture===!0&&Ee.getTransfer(T.map.colorSpace)===Ue,decodeVideoTextureEmissive:se&&T.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(T.emissiveMap.colorSpace)===Ue,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qe,flipSided:T.side===zn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:pt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&T.extensions.multiDraw===!0||Kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let H in T.defines)S.push(H),S.push(T.defines[H]);return T.isRawShaderMaterial===!1&&(I(S,T),v(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function I(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function b(T){let S=_[T.type],H;if(S){let j=Di[S];H=Hp.clone(j.uniforms)}else H=T.uniforms;return H}function G(T,S){let H;for(let j=0,tt=u.length;j<tt;j++){let et=u[j];if(et.cacheKey===S){H=et,++H.usedTimes;break}}return H===void 0&&(H=new Vy(i,S,T,r),u.push(H)),H}function L(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function z(T){c.remove(T)}function B(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:G,releaseProgram:L,releaseShaderCache:z,programs:u,dispose:B}}function Wy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,_,M,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:M,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=M,m.group=g),t++,m}function a(d,f,p,_,M,g){let m=o(d,f,p,_,M,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(d,f,p,_,M,g){let m=o(d,f,p,_,M,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||Xy),n.length>1&&n.sort(f||mm),s.length>1&&s.sort(f||mm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function qy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gm,i.set(n,[o])):s>=r.length?(o=new gm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new ne};break;case"SpotLight":e={position:new q,direction:new q,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jy=0;function $y(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ky(i){let t=new Yy,e=Zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new ze,o=new ze;function a(l){let u=0,d=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,_=0,M=0,g=0,m=0,I=0,v=0,b=0,G=0,L=0,z=0;l.sort($y);for(let T=0,S=l.length;T<S;T++){let H=l[T],j=H.color,tt=H.intensity,et=H.distance,xt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)u+=j.r*tt,d+=j.g*tt,f+=j.b*tt;else if(H.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(H.sh.coefficients[rt],tt);z++}else if(H.isDirectionalLight){let rt=t.get(H);if(rt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let _t=H.shadow,lt=e.get(H);lt.shadowIntensity=_t.intensity,lt.shadowBias=_t.bias,lt.shadowNormalBias=_t.normalBias,lt.shadowRadius=_t.radius,lt.shadowMapSize=_t.mapSize,n.directionalShadow[p]=lt,n.directionalShadowMap[p]=xt,n.directionalShadowMatrix[p]=H.shadow.matrix,I++}n.directional[p]=rt,p++}else if(H.isSpotLight){let rt=t.get(H);rt.position.setFromMatrixPosition(H.matrixWorld),rt.color.copy(j).multiplyScalar(tt),rt.distance=et,rt.coneCos=Math.cos(H.angle),rt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),rt.decay=H.decay,n.spot[M]=rt;let _t=H.shadow;if(H.map&&(n.spotLightMap[G]=H.map,G++,_t.updateMatrices(H),H.castShadow&&L++),n.spotLightMatrix[M]=_t.matrix,H.castShadow){let lt=e.get(H);lt.shadowIntensity=_t.intensity,lt.shadowBias=_t.bias,lt.shadowNormalBias=_t.normalBias,lt.shadowRadius=_t.radius,lt.shadowMapSize=_t.mapSize,n.spotShadow[M]=lt,n.spotShadowMap[M]=xt,b++}M++}else if(H.isRectAreaLight){let rt=t.get(H);rt.color.copy(j).multiplyScalar(tt),rt.halfWidth.set(H.width*.5,0,0),rt.halfHeight.set(0,H.height*.5,0),n.rectArea[g]=rt,g++}else if(H.isPointLight){let rt=t.get(H);if(rt.color.copy(H.color).multiplyScalar(H.intensity),rt.distance=H.distance,rt.decay=H.decay,H.castShadow){let _t=H.shadow,lt=e.get(H);lt.shadowIntensity=_t.intensity,lt.shadowBias=_t.bias,lt.shadowNormalBias=_t.normalBias,lt.shadowRadius=_t.radius,lt.shadowMapSize=_t.mapSize,lt.shadowCameraNear=_t.camera.near,lt.shadowCameraFar=_t.camera.far,n.pointShadow[_]=lt,n.pointShadowMap[_]=xt,n.pointShadowMatrix[_]=H.shadow.matrix,v++}n.point[_]=rt,_++}else if(H.isHemisphereLight){let rt=t.get(H);rt.skyColor.copy(H.color).multiplyScalar(tt),rt.groundColor.copy(H.groundColor).multiplyScalar(tt),n.hemi[m]=rt,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let B=n.hash;(B.directionalLength!==p||B.pointLength!==_||B.spotLength!==M||B.rectAreaLength!==g||B.hemiLength!==m||B.numDirectionalShadows!==I||B.numPointShadows!==v||B.numSpotShadows!==b||B.numSpotMaps!==G||B.numLightProbes!==z)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+G-L,n.spotLightMap.length=G,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=z,B.directionalLength=p,B.pointLength=_,B.spotLength=M,B.rectAreaLength=g,B.hemiLength=m,B.numDirectionalShadows=I,B.numPointShadows=v,B.numSpotShadows=b,B.numSpotMaps=G,B.numLightProbes=z,n.version=Jy++)}function c(l,u){let d=0,f=0,p=0,_=0,M=0,g=u.matrixWorldInverse;for(let m=0,I=l.length;m<I;m++){let v=l[m];if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=n.hemi[M];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),M++}}}return{setup:a,setupView:c,state:n}}function xm(i){let t=new Ky(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xm(i),t.set(s,[a])):r>=o.length?(a=new xm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`;function ev(i,t,e){let n=new Or,s=new Ut,r=new Ut,o=new De,a=new Zc({depthPacking:Rp}),c=new Jc,l={},u=e.maxTextureSize,d={[Yi]:zn,[zn]:Yi,[Qe]:Qe},f=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Qy,fragmentShader:tv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new je;_.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ve(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let m=this.type;this.render=function(L,z,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),j=i.state;j.setBlending($i),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let tt=m!==Pi&&this.type===Pi,et=m===Pi&&this.type!==Pi;for(let xt=0,rt=L.length;xt<rt;xt++){let _t=L[xt],lt=_t.shadow;if(lt===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(lt.autoUpdate===!1&&lt.needsUpdate===!1)continue;s.copy(lt.mapSize);let yt=lt.getFrameExtents();if(s.multiply(yt),r.copy(lt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/yt.x),s.x=r.x*yt.x,lt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/yt.y),s.y=r.y*yt.y,lt.mapSize.y=r.y)),lt.map===null||tt===!0||et===!0){let Ft=this.type!==Pi?{minFilter:Vn,magFilter:Vn}:{};lt.map!==null&&lt.map.dispose(),lt.map=new Ci(s.x,s.y,Ft),lt.map.texture.name=_t.name+".shadowMap",lt.camera.updateProjectionMatrix()}i.setRenderTarget(lt.map),i.clear();let Tt=lt.getViewportCount();for(let Ft=0;Ft<Tt;Ft++){let le=lt.getViewport(Ft);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),j.viewport(o),lt.updateMatrices(_t,Ft),n=lt.getFrustum(),b(z,B,lt.camera,_t,this.type)}lt.isPointLightShadow!==!0&&this.type===Pi&&I(lt,B),lt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,H)};function I(L,z){let B=t.update(M);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(z,null,B,f,M,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(z,null,B,p,M,null)}function v(L,z,B,T){let S=null,H=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)S=H;else if(S=B.isPointLight===!0?c:a,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let j=S.uuid,tt=z.uuid,et=l[j];et===void 0&&(et={},l[j]=et);let xt=et[tt];xt===void 0&&(xt=S.clone(),et[tt]=xt,z.addEventListener("dispose",G)),S=xt}if(S.visible=z.visible,S.wireframe=z.wireframe,T===Pi?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:d[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let j=i.properties.get(S);j.light=B}return S}function b(L,z,B,T,S){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===Pi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);let tt=t.update(L),et=L.material;if(Array.isArray(et)){let xt=tt.groups;for(let rt=0,_t=xt.length;rt<_t;rt++){let lt=xt[rt],yt=et[lt.materialIndex];if(yt&&yt.visible){let Tt=v(L,yt,T,S);L.onBeforeShadow(i,L,z,B,tt,Tt,lt),i.renderBufferDirect(B,null,tt,Tt,L,lt),L.onAfterShadow(i,L,z,B,tt,Tt,lt)}}}else if(et.visible){let xt=v(L,et,T,S);L.onBeforeShadow(i,L,z,B,tt,xt,null),i.renderBufferDirect(B,null,tt,xt,L,null),L.onAfterShadow(i,L,z,B,tt,xt,null)}}let j=L.children;for(let tt=0,et=j.length;tt<et;tt++)b(j[tt],z,B,T,S)}function G(L){L.target.removeEventListener("dispose",G);for(let B in l){let T=l[B],S=L.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var nv={[ll]:hl,[ul]:pl,[dl]:ml,[Hs]:fl,[hl]:ll,[pl]:ul,[ml]:dl,[fl]:Hs};function iv(i,t){function e(){let U=!1,Q=new De,Y=null,dt=new De(0,0,0,0);return{setMask:function(at){Y!==at&&!U&&(i.colorMask(at,at,at,at),Y=at)},setLocked:function(at){U=at},setClear:function(at,nt,pt,St,Ot){Ot===!0&&(at*=St,nt*=St,pt*=St),Q.set(at,nt,pt,St),dt.equals(Q)===!1&&(i.clearColor(at,nt,pt,St),dt.copy(Q))},reset:function(){U=!1,Y=null,dt.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,Y=null,dt=null,at=null;return{setReversed:function(nt){if(Q!==nt){let pt=t.get("EXT_clip_control");nt?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Q=nt;let St=at;at=null,this.setClear(St)}},getReversed:function(){return Q},setTest:function(nt){nt?It(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(nt){Y!==nt&&!U&&(i.depthMask(nt),Y=nt)},setFunc:function(nt){if(Q&&(nt=nv[nt]),dt!==nt){switch(nt){case ll:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=nt}},setLocked:function(nt){U=nt},setClear:function(nt){at!==nt&&(Q&&(nt=1-nt),i.clearDepth(nt),at=nt)},reset:function(){U=!1,Y=null,dt=null,at=null,Q=!1}}}function s(){let U=!1,Q=null,Y=null,dt=null,at=null,nt=null,pt=null,St=null,Ot=null;return{setTest:function(Xt){U||(Xt?It(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Xt){Q!==Xt&&!U&&(i.stencilMask(Xt),Q=Xt)},setFunc:function(Xt,qt,re){(Y!==Xt||dt!==qt||at!==re)&&(i.stencilFunc(Xt,qt,re),Y=Xt,dt=qt,at=re)},setOp:function(Xt,qt,re){(nt!==Xt||pt!==qt||St!==re)&&(i.stencilOp(Xt,qt,re),nt=Xt,pt=qt,St=re)},setLocked:function(Xt){U=Xt},setClear:function(Xt){Ot!==Xt&&(i.clearStencil(Xt),Ot=Xt)},reset:function(){U=!1,Q=null,Y=null,dt=null,at=null,nt=null,pt=null,St=null,Ot=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],_=null,M=!1,g=null,m=null,I=null,v=null,b=null,G=null,L=null,z=new ne(0,0,0),B=0,T=!1,S=null,H=null,j=null,tt=null,et=null,xt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,_t=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(lt)[1]),rt=_t>=1):lt.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),rt=_t>=2);let yt=null,Tt={},Ft=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),te=new De().fromArray(Ft),ft=new De().fromArray(le);function vt(U,Q,Y,dt){let at=new Uint8Array(4),nt=i.createTexture();i.bindTexture(U,nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Y;pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(Q+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return nt}let Gt={};Gt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(Hs),he(!1),xe(qu),It(i.CULL_FACE),W($i);function It(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Wt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ht(U,Q){return d[U]!==Q?(i.bindFramebuffer(U,Q),d[U]=Q,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Kt(U,Q){let Y=p,dt=!1;if(U){Y=f.get(Q),Y===void 0&&(Y=[],f.set(Q,Y));let at=U.textures;if(Y.length!==at.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,pt=at.length;nt<pt;nt++)Y[nt]=i.COLOR_ATTACHMENT0+nt;Y.length=at.length,dt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Y)}function ge(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Me={[gs]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};Me[sp]=i.MIN,Me[rp]=i.MAX;let ie={[op]:i.ZERO,[ap]:i.ONE,[cp]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[hp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function W(U,Q,Y,dt,at,nt,pt,St,Ot,Xt){if(U===$i){M===!0&&(Wt(i.BLEND),M=!1);return}if(M===!1&&(It(i.BLEND),M=!0),U!==ep){if(U!==g||Xt!==T){if((m!==gs||b!==gs)&&(i.blendEquation(i.FUNC_ADD),m=gs,b=gs),Xt)switch(U){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hr:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}I=null,v=null,G=null,L=null,z.set(0,0,0),B=0,g=U,T=Xt}return}at=at||Q,nt=nt||Y,pt=pt||dt,(Q!==m||at!==b)&&(i.blendEquationSeparate(Me[Q],Me[at]),m=Q,b=at),(Y!==I||dt!==v||nt!==G||pt!==L)&&(i.blendFuncSeparate(ie[Y],ie[dt],ie[nt],ie[pt]),I=Y,v=dt,G=nt,L=pt),(St.equals(z)===!1||Ot!==B)&&(i.blendColor(St.r,St.g,St.b,Ot),z.copy(St),B=Ot),g=U,T=!1}function He(U,Q){U.side===Qe?Wt(i.CULL_FACE):It(i.CULL_FACE);let Y=U.side===zn;Q&&(Y=!Y),he(Y),U.blending===Gs&&U.transparent===!1?W($i):W(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let dt=U.stencilWrite;a.setTest(dt),dt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function xe(U){U!==Qf?(It(i.CULL_FACE),U!==H&&(U===qu?i.cullFace(i.BACK):U===tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),H=U}function bt(U){U!==j&&(rt&&i.lineWidth(U),j=U)}function se(U,Q,Y){U?(It(i.POLYGON_OFFSET_FILL),(tt!==Q||et!==Y)&&(i.polygonOffset(Q,Y),tt=Q,et=Y)):Wt(i.POLYGON_OFFSET_FILL)}function Zt(U){U?It(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function ce(U){U===void 0&&(U=i.TEXTURE0+xt-1),yt!==U&&(i.activeTexture(U),yt=U)}function _e(U,Q,Y){Y===void 0&&(yt===null?Y=i.TEXTURE0+xt-1:Y=yt);let dt=Tt[Y];dt===void 0&&(dt={type:void 0,texture:void 0},Tt[Y]=dt),(dt.type!==U||dt.texture!==Q)&&(yt!==Y&&(i.activeTexture(Y),yt=Y),i.bindTexture(U,Q||Gt[U]),dt.type=U,dt.texture=Q)}function F(){let U=Tt[yt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function C(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(U){te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function Z(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function it(U,Q){let Y=l.get(Q);Y===void 0&&(Y=new WeakMap,l.set(Q,Y));let dt=Y.get(U);dt===void 0&&(dt=i.getUniformBlockIndex(Q,U.name),Y.set(U,dt))}function X(U,Q){let dt=l.get(Q).get(U);c.get(Q)!==dt&&(i.uniformBlockBinding(Q,dt,U.__bindingPointIndex),c.set(Q,dt))}function P(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},yt=null,Tt={},d={},f=new WeakMap,p=[],_=null,M=!1,g=null,m=null,I=null,v=null,b=null,G=null,L=null,z=new ne(0,0,0),B=0,T=!1,S=null,H=null,j=null,tt=null,et=null,te.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:Wt,bindFramebuffer:Ht,drawBuffers:Kt,useProgram:ge,setBlending:W,setMaterial:He,setFlipSided:he,setCullFace:xe,setLineWidth:bt,setPolygonOffset:se,setScissorTest:Zt,activeTexture:ce,bindTexture:_e,unbindTexture:F,compressedTexImage2D:w,compressedTexImage3D:K,texImage2D:zt,texImage3D:C,updateUBOMapping:it,uniformBlockBinding:X,texStorage2D:Et,texStorage3D:Nt,texSubImage2D:mt,texSubImage3D:gt,compressedTexSubImage2D:ut,compressedTexSubImage3D:kt,scissor:O,viewport:Z,reset:P}}function sv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,w){return p?new OffscreenCanvas(F,w):Ur("canvas")}function M(F,w,K){let mt=1,gt=_e(F);if((gt.width>K||gt.height>K)&&(mt=K/Math.max(gt.width,gt.height)),mt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ut=Math.floor(mt*gt.width),kt=Math.floor(mt*gt.height);d===void 0&&(d=_(ut,kt));let Et=w?_(ut,kt):d;return Et.width=ut,Et.height=kt,Et.getContext("2d").drawImage(F,0,0,ut,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ut+"x"+kt+")."),Et}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function I(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(F,w,K,mt,gt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ut=w;if(w===i.RED&&(K===i.FLOAT&&(ut=i.R32F),K===i.HALF_FLOAT&&(ut=i.R16F),K===i.UNSIGNED_BYTE&&(ut=i.R8)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.R8UI),K===i.UNSIGNED_SHORT&&(ut=i.R16UI),K===i.UNSIGNED_INT&&(ut=i.R32UI),K===i.BYTE&&(ut=i.R8I),K===i.SHORT&&(ut=i.R16I),K===i.INT&&(ut=i.R32I)),w===i.RG&&(K===i.FLOAT&&(ut=i.RG32F),K===i.HALF_FLOAT&&(ut=i.RG16F),K===i.UNSIGNED_BYTE&&(ut=i.RG8)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.RG8UI),K===i.UNSIGNED_SHORT&&(ut=i.RG16UI),K===i.UNSIGNED_INT&&(ut=i.RG32UI),K===i.BYTE&&(ut=i.RG8I),K===i.SHORT&&(ut=i.RG16I),K===i.INT&&(ut=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),K===i.UNSIGNED_INT&&(ut=i.RGB32UI),K===i.BYTE&&(ut=i.RGB8I),K===i.SHORT&&(ut=i.RGB16I),K===i.INT&&(ut=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),K===i.UNSIGNED_INT&&(ut=i.RGBA32UI),K===i.BYTE&&(ut=i.RGBA8I),K===i.SHORT&&(ut=i.RGBA16I),K===i.INT&&(ut=i.RGBA32I)),w===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),w===i.RGBA){let kt=gt?Ho:Ee.getTransfer(mt);K===i.FLOAT&&(ut=i.RGBA32F),K===i.HALF_FLOAT&&(ut=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ut=kt===Ue?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(F,w){let K;return F?w===null||w===ws||w===Yr?K=i.DEPTH24_STENCIL8:w===bi?K=i.DEPTH32F_STENCIL8:w===Xr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ws||w===Yr?K=i.DEPTH_COMPONENT24:w===bi?K=i.DEPTH_COMPONENT32F:w===Xr&&(K=i.DEPTH_COMPONENT16),K}function G(F,w){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Vn&&F.minFilter!==yi?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function L(F){let w=F.target;w.removeEventListener("dispose",L),B(w),w.isVideoTexture&&u.delete(w)}function z(F){let w=F.target;w.removeEventListener("dispose",z),S(w)}function B(F){let w=n.get(F);if(w.__webglInit===void 0)return;let K=F.source,mt=f.get(K);if(mt){let gt=mt[w.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&T(F),Object.keys(mt).length===0&&f.delete(K)}n.remove(F)}function T(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let K=F.source,mt=f.get(K);delete mt[w.__cacheKey],o.memory.textures--}function S(F){let w=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(w.__webglFramebuffer[mt]))for(let gt=0;gt<w.__webglFramebuffer[mt].length;gt++)i.deleteFramebuffer(w.__webglFramebuffer[mt][gt]);else i.deleteFramebuffer(w.__webglFramebuffer[mt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[mt])}else{if(Array.isArray(w.__webglFramebuffer))for(let mt=0;mt<w.__webglFramebuffer.length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[mt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let mt=0;mt<w.__webglColorRenderbuffer.length;mt++)w.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[mt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=F.textures;for(let mt=0,gt=K.length;mt<gt;mt++){let ut=n.get(K[mt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(K[mt])}n.remove(F)}let H=0;function j(){H=0}function tt(){let F=H;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),H+=1,F}function et(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function xt(F,w){let K=n.get(F);if(F.isVideoTexture&&Zt(F),F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){let mt=F.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(K,F,w);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function rt(F,w){let K=n.get(F);if(F.version>0&&K.__version!==F.version){Gt(K,F,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function _t(F,w){let K=n.get(F);if(F.version>0&&K.__version!==F.version){Gt(K,F,w);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function lt(F,w){let K=n.get(F);if(F.version>0&&K.__version!==F.version){It(K,F,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let yt={[li]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},Tt={[Vn]:i.NEAREST,[Ap]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[yi]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Ft={[Pp]:i.NEVER,[Fp]:i.ALWAYS,[Lp]:i.LESS,[od]:i.LEQUAL,[Dp]:i.EQUAL,[zp]:i.GEQUAL,[Up]:i.GREATER,[Np]:i.NOTEQUAL};function le(F,w){if(w.type===bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===yi||w.magFilter===_l||w.magFilter===ya||w.magFilter===Li||w.minFilter===yi||w.minFilter===_l||w.minFilter===ya||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,yt[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,yt[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,yt[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Tt[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Tt[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vn||w.minFilter!==ya&&w.minFilter!==Li||w.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function te(F,w){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",L));let mt=w.source,gt=f.get(mt);gt===void 0&&(gt={},f.set(mt,gt));let ut=et(w);if(ut!==F.__cacheKey){gt[ut]===void 0&&(gt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),gt[ut].usedTimes++;let kt=gt[F.__cacheKey];kt!==void 0&&(gt[F.__cacheKey].usedTimes--,kt.usedTimes===0&&T(w)),F.__cacheKey=ut,F.__webglTexture=gt[ut].texture}return K}function ft(F,w,K){return Math.floor(Math.floor(F/K)/w)}function vt(F,w,K,mt){let ut=F.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,mt,w.data);else{ut.sort((C,O)=>C.start-O.start);let kt=0;for(let C=1;C<ut.length;C++){let O=ut[kt],Z=ut[C],it=O.start+O.count,X=ft(Z.start,w.width,4),P=ft(O.start,w.width,4);Z.start<=it+1&&X===P&&ft(Z.start+Z.count-1,w.width,4)===X?O.count=Math.max(O.count,Z.start+Z.count-O.start):(++kt,ut[kt]=Z)}ut.length=kt+1;let Et=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let C=0,O=ut.length;C<O;C++){let Z=ut[C],it=Math.floor(Z.start/4),X=Math.ceil(Z.count/4),P=it%w.width,U=Math.floor(it/w.width),Q=X,Y=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,P),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,P,U,Q,Y,K,mt,w.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function Gt(F,w,K){let mt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(mt=i.TEXTURE_3D);let gt=te(F,w),ut=w.source;e.bindTexture(mt,F.__webglTexture,i.TEXTURE0+K);let kt=n.get(ut);if(ut.version!==kt.__version||gt===!0){e.activeTexture(i.TEXTURE0+K);let Et=Ee.getPrimaries(Ee.workingColorSpace),Nt=w.colorSpace===ji?null:Ee.getPrimaries(w.colorSpace),zt=w.colorSpace===ji||Et===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let C=M(w.image,!1,s.maxTextureSize);C=ce(w,C);let O=r.convert(w.format,w.colorSpace),Z=r.convert(w.type),it=v(w.internalFormat,O,Z,w.colorSpace,w.isVideoTexture);le(mt,w);let X,P=w.mipmaps,U=w.isVideoTexture!==!0,Q=kt.__version===void 0||gt===!0,Y=ut.dataReady,dt=G(w,C);if(w.isDepthTexture)it=b(w.format===Zr,w.type),Q&&(U?e.texStorage2D(i.TEXTURE_2D,1,it,C.width,C.height):e.texImage2D(i.TEXTURE_2D,0,it,C.width,C.height,0,O,Z,null));else if(w.isDataTexture)if(P.length>0){U&&Q&&e.texStorage2D(i.TEXTURE_2D,dt,it,P[0].width,P[0].height);for(let at=0,nt=P.length;at<nt;at++)X=P[at],U?Y&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,X.width,X.height,O,Z,X.data):e.texImage2D(i.TEXTURE_2D,at,it,X.width,X.height,0,O,Z,X.data);w.generateMipmaps=!1}else U?(Q&&e.texStorage2D(i.TEXTURE_2D,dt,it,C.width,C.height),Y&&vt(w,C,O,Z)):e.texImage2D(i.TEXTURE_2D,0,it,C.width,C.height,0,O,Z,C.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&Q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,it,P[0].width,P[0].height,C.depth);for(let at=0,nt=P.length;at<nt;at++)if(X=P[at],w.format!==di)if(O!==null)if(U){if(Y)if(w.layerUpdates.size>0){let pt=fd(X.width,X.height,w.format,w.type);for(let St of w.layerUpdates){let Ot=X.data.subarray(St*pt/X.data.BYTES_PER_ELEMENT,(St+1)*pt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,St,X.width,X.height,1,O,Ot)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,X.width,X.height,C.depth,O,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,it,X.width,X.height,C.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,X.width,X.height,C.depth,O,Z,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,it,X.width,X.height,C.depth,0,O,Z,X.data)}else{U&&Q&&e.texStorage2D(i.TEXTURE_2D,dt,it,P[0].width,P[0].height);for(let at=0,nt=P.length;at<nt;at++)X=P[at],w.format!==di?O!==null?U?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,X.width,X.height,O,X.data):e.compressedTexImage2D(i.TEXTURE_2D,at,it,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?Y&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,X.width,X.height,O,Z,X.data):e.texImage2D(i.TEXTURE_2D,at,it,X.width,X.height,0,O,Z,X.data)}else if(w.isDataArrayTexture)if(U){if(Q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,it,C.width,C.height,C.depth),Y)if(w.layerUpdates.size>0){let at=fd(C.width,C.height,w.format,w.type);for(let nt of w.layerUpdates){let pt=C.data.subarray(nt*at/C.data.BYTES_PER_ELEMENT,(nt+1)*at/C.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,C.width,C.height,1,O,Z,pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,O,Z,C.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,C.width,C.height,C.depth,0,O,Z,C.data);else if(w.isData3DTexture)U?(Q&&e.texStorage3D(i.TEXTURE_3D,dt,it,C.width,C.height,C.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,O,Z,C.data)):e.texImage3D(i.TEXTURE_3D,0,it,C.width,C.height,C.depth,0,O,Z,C.data);else if(w.isFramebufferTexture){if(Q)if(U)e.texStorage2D(i.TEXTURE_2D,dt,it,C.width,C.height);else{let at=C.width,nt=C.height;for(let pt=0;pt<dt;pt++)e.texImage2D(i.TEXTURE_2D,pt,it,at,nt,0,O,Z,null),at>>=1,nt>>=1}}else if(P.length>0){if(U&&Q){let at=_e(P[0]);e.texStorage2D(i.TEXTURE_2D,dt,it,at.width,at.height)}for(let at=0,nt=P.length;at<nt;at++)X=P[at],U?Y&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,O,Z,X):e.texImage2D(i.TEXTURE_2D,at,it,O,Z,X);w.generateMipmaps=!1}else if(U){if(Q){let at=_e(C);e.texStorage2D(i.TEXTURE_2D,dt,it,at.width,at.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,O,Z,C)}else e.texImage2D(i.TEXTURE_2D,0,it,O,Z,C);g(w)&&m(mt),kt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function It(F,w,K){if(w.image.length!==6)return;let mt=te(F,w),gt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let ut=n.get(gt);if(gt.version!==ut.__version||mt===!0){e.activeTexture(i.TEXTURE0+K);let kt=Ee.getPrimaries(Ee.workingColorSpace),Et=w.colorSpace===ji?null:Ee.getPrimaries(w.colorSpace),Nt=w.colorSpace===ji||kt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let zt=w.isCompressedTexture||w.image[0].isCompressedTexture,C=w.image[0]&&w.image[0].isDataTexture,O=[];for(let nt=0;nt<6;nt++)!zt&&!C?O[nt]=M(w.image[nt],!0,s.maxCubemapSize):O[nt]=C?w.image[nt].image:w.image[nt],O[nt]=ce(w,O[nt]);let Z=O[0],it=r.convert(w.format,w.colorSpace),X=r.convert(w.type),P=v(w.internalFormat,it,X,w.colorSpace),U=w.isVideoTexture!==!0,Q=ut.__version===void 0||mt===!0,Y=gt.dataReady,dt=G(w,Z);le(i.TEXTURE_CUBE_MAP,w);let at;if(zt){U&&Q&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,P,Z.width,Z.height);for(let nt=0;nt<6;nt++){at=O[nt].mipmaps;for(let pt=0;pt<at.length;pt++){let St=at[pt];w.format!==di?it!==null?U?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,0,0,St.width,St.height,it,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,P,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,0,0,St.width,St.height,it,X,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,P,St.width,St.height,0,it,X,St.data)}}}else{if(at=w.mipmaps,U&&Q){at.length>0&&dt++;let nt=_e(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,P,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(C){U?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,O[nt].width,O[nt].height,it,X,O[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,P,O[nt].width,O[nt].height,0,it,X,O[nt].data);for(let pt=0;pt<at.length;pt++){let Ot=at[pt].image[nt].image;U?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,0,0,Ot.width,Ot.height,it,X,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,P,Ot.width,Ot.height,0,it,X,Ot.data)}}else{U?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,it,X,O[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,P,it,X,O[nt]);for(let pt=0;pt<at.length;pt++){let St=at[pt];U?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,0,0,it,X,St.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,P,it,X,St.image[nt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),ut.__version=gt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Wt(F,w,K,mt,gt,ut){let kt=r.convert(K.format,K.colorSpace),Et=r.convert(K.type),Nt=v(K.internalFormat,kt,Et,K.colorSpace),zt=n.get(w),C=n.get(K);if(C.__renderTarget=w,!zt.__hasExternalTextures){let O=Math.max(1,w.width>>ut),Z=Math.max(1,w.height>>ut);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,ut,Nt,O,Z,w.depth,0,kt,Et,null):e.texImage2D(gt,ut,Nt,O,Z,0,kt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),se(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,gt,C.__webglTexture,0,bt(w)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,gt,C.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(F,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let mt=w.depthTexture,gt=mt&&mt.isDepthTexture?mt.type:null,ut=b(w.stencilBuffer,gt),kt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=bt(w);se(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ut,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,F)}else{let mt=w.textures;for(let gt=0;gt<mt.length;gt++){let ut=mt[gt],kt=r.convert(ut.format,ut.colorSpace),Et=r.convert(ut.type),Nt=v(ut.internalFormat,kt,Et,ut.colorSpace),zt=bt(w);K&&se(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Nt,w.width,w.height):se(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(F,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let mt=n.get(w.depthTexture);mt.__renderTarget=w,(!mt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),xt(w.depthTexture,0);let gt=mt.__webglTexture,ut=bt(w);if(w.depthTexture.format===Dr)se(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(w.depthTexture.format===Zr)se(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function ge(F){let w=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let mt=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),mt){let gt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,mt.removeEventListener("dispose",gt)};mt.addEventListener("dispose",gt),w.__depthDisposeCallback=gt}w.__boundDepthTexture=mt}if(F.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let mt=F.texture.mipmaps;mt&&mt.length>0?Kt(w.__webglFramebuffer[0],F):Kt(w.__webglFramebuffer,F)}else if(K){w.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[mt]),w.__webglDepthbuffer[mt]===void 0)w.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ht(w.__webglDepthbuffer[mt],F,!1);else{let gt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ut)}}else{let mt=F.texture.mipmaps;if(mt&&mt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ht(w.__webglDepthbuffer,F,!1);else{let gt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ut)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(F,w,K){let mt=n.get(F);w!==void 0&&Wt(mt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ge(F)}function ie(F){let w=F.texture,K=n.get(F),mt=n.get(w);F.addEventListener("dispose",z);let gt=F.textures,ut=F.isWebGLCubeRenderTarget===!0,kt=gt.length>1;if(kt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=w.version,o.memory.textures++),ut){K.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[Et]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)K.__webglFramebuffer[Et][Nt]=i.createFramebuffer()}else K.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let Et=0;Et<w.mipmaps.length;Et++)K.__webglFramebuffer[Et]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Et=0,Nt=gt.length;Et<Nt;Et++){let zt=n.get(gt[Et]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&se(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Et=0;Et<gt.length;Et++){let Nt=gt[Et];K.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Et]);let zt=r.convert(Nt.format,Nt.colorSpace),C=r.convert(Nt.type),O=v(Nt.internalFormat,zt,C,Nt.colorSpace,F.isXRRenderTarget===!0),Z=bt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,O,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,K.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)Wt(K.__webglFramebuffer[Et][Nt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt);else Wt(K.__webglFramebuffer[Et],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Et=0,Nt=gt.length;Et<Nt;Et++){let zt=gt[Et],C=n.get(zt);e.bindTexture(i.TEXTURE_2D,C.__webglTexture),le(i.TEXTURE_2D,zt),Wt(K.__webglFramebuffer,F,zt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(zt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Et=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),le(Et,w),w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)Wt(K.__webglFramebuffer[Nt],F,w,i.COLOR_ATTACHMENT0,Et,Nt);else Wt(K.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,Et,0);g(w)&&m(Et),e.unbindTexture()}F.depthBuffer&&ge(F)}function W(F){let w=F.textures;for(let K=0,mt=w.length;K<mt;K++){let gt=w[K];if(g(gt)){let ut=I(F),kt=n.get(gt).__webglTexture;e.bindTexture(ut,kt),m(ut),e.unbindTexture()}}}let He=[],he=[];function xe(F){if(F.samples>0){if(se(F)===!1){let w=F.textures,K=F.width,mt=F.height,gt=i.COLOR_BUFFER_BIT,ut=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(F),Et=w.length>1;if(Et)for(let zt=0;zt<w.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Nt=F.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let zt=0;zt<w.length;zt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let C=n.get(w[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,K,mt,0,0,K,mt,gt,i.NEAREST),c===!0&&(He.length=0,he.length=0,He.push(i.COLOR_ATTACHMENT0+zt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(He.push(ut),he.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let zt=0;zt<w.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[zt]);let C=n.get(w[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function bt(F){return Math.min(s.maxSamples,F.samples)}function se(F){let w=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Zt(F){let w=o.render.frame;u.get(F)!==w&&(u.set(F,w),F.update())}function ce(F,w){let K=F.colorSpace,mt=F.format,gt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==Ws&&K!==ji&&(Ee.getTransfer(K)===Ue?(mt!==di||gt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function _e(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=tt,this.resetTextureUnits=j,this.setTexture2D=xt,this.setTexture2DArray=rt,this.setTexture3D=_t,this.setTextureCube=lt,this.rebindTextures=Me,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=se}function rv(i,t){function e(n,s=ji){let r,o=Ee.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===di)return i.RGBA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===id)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===va||n===Ma||n===Sa||n===ba)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Ul||n===Nl||n===zl||n===Fl||n===Ol||n===Bl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===Jl||n===$l||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mi({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,_=null,M=new Td,g=e.getContextAttributes(),m=null,I=null,v=[],b=[],G=new Ut,L=null,z=new vn;z.viewport=new De;let B=new vn;B.viewport=new De;let T=[z,B],S=new ol,H=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let vt=v[ft];return vt===void 0&&(vt=new zr,v[ft]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(ft){let vt=v[ft];return vt===void 0&&(vt=new zr,v[ft]=vt),vt.getGripSpace()},this.getHand=function(ft){let vt=v[ft];return vt===void 0&&(vt=new zr,v[ft]=vt),vt.getHandSpace()};function tt(ft){let vt=b.indexOf(ft.inputSource);if(vt===-1)return;let Gt=v[vt];Gt!==void 0&&(Gt.update(ft.inputSource,ft.frame,l||o),Gt.dispatchEvent({type:ft.type,data:ft.inputSource}))}function et(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",xt);for(let ft=0;ft<v.length;ft++){let vt=b[ft];vt!==null&&(b[ft]=null,v[ft].disconnect(vt))}H=null,j=null,M.reset(),t.setRenderTarget(m),p=null,f=null,d=null,s=null,I=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){a=ft,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ft){l=ft},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",et),s.addEventListener("inputsourceschange",xt),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,It=null,Wt=null;g.depth&&(Wt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=g.stencil?Zr:Dr,It=g.stencil?Yr:ws);let Ht={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new Ci(f.textureWidth,f.textureHeight,{format:di,type:Si,depthTexture:new ta(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new Ci(p.framebufferWidth,p.framebufferHeight,{format:di,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function xt(ft){for(let vt=0;vt<ft.removed.length;vt++){let Gt=ft.removed[vt],It=b.indexOf(Gt);It>=0&&(b[It]=null,v[It].disconnect(Gt))}for(let vt=0;vt<ft.added.length;vt++){let Gt=ft.added[vt],It=b.indexOf(Gt);if(It===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=b.length){b.push(Gt),It=Ht;break}else if(b[Ht]===null){b[Ht]=Gt,It=Ht;break}if(It===-1)break}let Wt=v[It];Wt&&Wt.connect(Gt)}}let rt=new q,_t=new q;function lt(ft,vt,Gt){rt.setFromMatrixPosition(vt.matrixWorld),_t.setFromMatrixPosition(Gt.matrixWorld);let It=rt.distanceTo(_t),Wt=vt.projectionMatrix.elements,Ht=Gt.projectionMatrix.elements,Kt=Wt[14]/(Wt[10]-1),ge=Wt[14]/(Wt[10]+1),Me=(Wt[9]+1)/Wt[5],ie=(Wt[9]-1)/Wt[5],W=(Wt[8]-1)/Wt[0],He=(Ht[8]+1)/Ht[0],he=Kt*W,xe=Kt*He,bt=It/(-W+He),se=bt*-W;if(vt.matrixWorld.decompose(ft.position,ft.quaternion,ft.scale),ft.translateX(se),ft.translateZ(bt),ft.matrixWorld.compose(ft.position,ft.quaternion,ft.scale),ft.matrixWorldInverse.copy(ft.matrixWorld).invert(),Wt[10]===-1)ft.projectionMatrix.copy(vt.projectionMatrix),ft.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let Zt=Kt+bt,ce=ge+bt,_e=he-se,F=xe+(It-se),w=Me*ge/ce*Zt,K=ie*ge/ce*Zt;ft.projectionMatrix.makePerspective(_e,F,w,K,Zt,ce),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert()}}function yt(ft,vt){vt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(vt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let vt=ft.near,Gt=ft.far;M.texture!==null&&(M.depthNear>0&&(vt=M.depthNear),M.depthFar>0&&(Gt=M.depthFar)),S.near=B.near=z.near=vt,S.far=B.far=z.far=Gt,(H!==S.near||j!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),H=S.near,j=S.far),z.layers.mask=ft.layers.mask|2,B.layers.mask=ft.layers.mask|4,S.layers.mask=z.layers.mask|B.layers.mask;let It=ft.parent,Wt=S.cameras;yt(S,It);for(let Ht=0;Ht<Wt.length;Ht++)yt(Wt[Ht],It);Wt.length===2?lt(S,z,B):S.projectionMatrix.copy(z.projectionMatrix),Tt(ft,S,It)};function Tt(ft,vt,Gt){Gt===null?ft.matrix.copy(vt.matrixWorld):(ft.matrix.copy(Gt.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(vt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(vt.projectionMatrix),ft.projectionMatrixInverse.copy(vt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=Dc*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ft){c=ft,f!==null&&(f.fixedFoveation=ft),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ft)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(S)};let Ft=null;function le(ft,vt){if(u=vt.getViewerPose(l||o),_=vt,u!==null){let Gt=u.views;p!==null&&(t.setRenderTargetFramebuffer(I,p.framebuffer),t.setRenderTarget(I));let It=!1;Gt.length!==S.cameras.length&&(S.cameras.length=0,It=!0);for(let Kt=0;Kt<Gt.length;Kt++){let ge=Gt[Kt],Me=null;if(p!==null)Me=p.getViewport(ge);else{let W=d.getViewSubImage(f,ge);Me=W.viewport,Kt===0&&(t.setRenderTargetTextures(I,W.colorTexture,W.depthStencilTexture),t.setRenderTarget(I))}let ie=T[Kt];ie===void 0&&(ie=new vn,ie.layers.enable(Kt),ie.viewport=new De,T[Kt]=ie),ie.matrix.fromArray(ge.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ge.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Me.x,Me.y,Me.width,Me.height),Kt===0&&(S.matrix.copy(ie.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),It===!0&&S.cameras.push(ie)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Kt=d.getDepthInformation(Gt[0]);Kt&&Kt.isValid&&Kt.texture&&M.init(t,Kt,s.renderState)}}for(let Gt=0;Gt<v.length;Gt++){let It=b[Gt],Wt=v[Gt];It!==null&&Wt!==void 0&&Wt.update(It,vt,l||o)}Ft&&Ft(ft,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),_=null}let te=new _m;te.setAnimationLoop(le),this.setAnimationLoop=function(ft){Ft=ft},this.dispose=function(){}}},er=new vi,cv=new ze;function lv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ld(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,I,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,I,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let I=t.get(m),v=I.envMap,b=I.envMapRotation;v&&(g.envMap.value=v,er.copy(b),er.x*=-1,er.y*=-1,er.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(er)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,I,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*I,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,I){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let I=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,v){let b=v.program;n.uniformBlockBinding(I,b)}function l(I,v){let b=s[I.id];b===void 0&&(_(I),b=u(I),s[I.id]=b,I.addEventListener("dispose",g));let G=v.program;n.updateUBOMapping(I,G);let L=t.render.frame;r[I.id]!==L&&(f(I),r[I.id]=L)}function u(I){let v=d();I.__bindingPointIndex=v;let b=i.createBuffer(),G=I.__size,L=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,G,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function d(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let v=s[I.id],b=I.uniforms,G=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let L=0,z=b.length;L<z;L++){let B=Array.isArray(b[L])?b[L]:[b[L]];for(let T=0,S=B.length;T<S;T++){let H=B[T];if(p(H,L,T,G)===!0){let j=H.__offset,tt=Array.isArray(H.value)?H.value:[H.value],et=0;for(let xt=0;xt<tt.length;xt++){let rt=tt[xt],_t=M(rt);typeof rt=="number"||typeof rt=="boolean"?(H.__data[0]=rt,i.bufferSubData(i.UNIFORM_BUFFER,j+et,H.__data)):rt.isMatrix3?(H.__data[0]=rt.elements[0],H.__data[1]=rt.elements[1],H.__data[2]=rt.elements[2],H.__data[3]=0,H.__data[4]=rt.elements[3],H.__data[5]=rt.elements[4],H.__data[6]=rt.elements[5],H.__data[7]=0,H.__data[8]=rt.elements[6],H.__data[9]=rt.elements[7],H.__data[10]=rt.elements[8],H.__data[11]=0):(rt.toArray(H.__data,et),et+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,v,b,G){let L=I.value,z=v+"_"+b;if(G[z]===void 0)return typeof L=="number"||typeof L=="boolean"?G[z]=L:G[z]=L.clone(),!0;{let B=G[z];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return G[z]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function _(I){let v=I.uniforms,b=0,G=16;for(let z=0,B=v.length;z<B;z++){let T=Array.isArray(v[z])?v[z]:[v[z]];for(let S=0,H=T.length;S<H;S++){let j=T[S],tt=Array.isArray(j.value)?j.value:[j.value];for(let et=0,xt=tt.length;et<xt;et++){let rt=tt[et],_t=M(rt),lt=b%G,yt=lt%_t.boundary,Tt=lt+yt;b+=yt,Tt!==0&&G-Tt<_t.storage&&(b+=G-Tt),j.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=b,b+=_t.storage}}}let L=b%G;return L>0&&(b+=G-L),I.__size=b,I.__cache={},this}function M(I){let v={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(v.boundary=4,v.storage=4):I.isVector2?(v.boundary=8,v.storage=8):I.isVector3||I.isColor?(v.boundary=16,v.storage=12):I.isVector4?(v.boundary=16,v.storage=16):I.isMatrix3?(v.boundary=48,v.storage=48):I.isMatrix4?(v.boundary=64,v.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),v}function g(I){let v=I.target;v.removeEventListener("dispose",g);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var nh=class{constructor(t={}){let{canvas:e=Op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),M=new Int32Array(4),g=null,m=null,I=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,G=!1;this._outputColorSpace=Oe;let L=0,z=0,B=null,T=-1,S=null,H=new De,j=new De,tt=null,et=new ne(0),xt=0,rt=e.width,_t=e.height,lt=1,yt=null,Tt=null,Ft=new De(0,0,rt,_t),le=new De(0,0,rt,_t),te=!1,ft=new Or,vt=!1,Gt=!1,It=new ze,Wt=new ze,Ht=new q,Kt=new De,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ie(){return B===null?lt:1}let W=n;function He(R,$){return e.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",nt,!1),W===null){let $="webgl2";if(W=He($,R),W===null)throw He($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let he,xe,bt,se,Zt,ce,_e,F,w,K,mt,gt,ut,kt,Et,Nt,zt,C,O,Z,it,X,P,U;function Q(){he=new C_(W),he.init(),X=new rv(W,he),xe=new M_(W,he,t,X),bt=new iv(W,he),xe.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),se=new P_(W),Zt=new Wy,ce=new sv(W,he,bt,Zt,xe,X,se),_e=new b_(b),F=new A_(b),w=new Fg(W),P=new y_(W,w),K=new R_(W,w,se,P),mt=new D_(W,K,w,se),O=new L_(W,xe,ce),Nt=new S_(Zt),gt=new Hy(b,_e,F,he,xe,P,Nt),ut=new lv(b,Zt),kt=new qy,Et=new jy(he),C=new __(b,_e,F,bt,mt,p,c),zt=new ev(b,mt,xe),U=new hv(W,se,xe,bt),Z=new v_(W,he,se),it=new I_(W,he,se),se.programs=gt.programs,b.capabilities=xe,b.extensions=he,b.properties=Zt,b.renderLists=kt,b.shadowMap=zt,b.state=bt,b.info=se}Q();let Y=new Ad(b,W);this.xr=Y,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(R){R!==void 0&&(lt=R,this.setSize(rt,_t,!1))},this.getSize=function(R){return R.set(rt,_t)},this.setSize=function(R,$,st=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}rt=R,_t=$,e.width=Math.floor(R*lt),e.height=Math.floor($*lt),st===!0&&(e.style.width=R+"px",e.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(rt*lt,_t*lt).floor()},this.setDrawingBufferSize=function(R,$,st){rt=R,_t=$,lt=st,e.width=Math.floor(R*st),e.height=Math.floor($*st),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,$,st,ct){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,$,st,ct),bt.viewport(H.copy(Ft).multiplyScalar(lt).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,$,st,ct){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,$,st,ct),bt.scissor(j.copy(le).multiplyScalar(lt).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){bt.setScissorTest(te=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,st=!0){let ct=0;if(R){let J=!1;if(B!==null){let Mt=B.texture.format;J=Mt===El||Mt===wl||Mt===bl}if(J){let Mt=B.texture.type,At=Mt===Si||Mt===ws||Mt===Xr||Mt===Yr||Mt===vl||Mt===Ml,Lt=C.getClearColor(),Dt=C.getClearAlpha(),Yt=Lt.r,$t=Lt.g,Ct=Lt.b;At?(_[0]=Yt,_[1]=$t,_[2]=Ct,_[3]=Dt,W.clearBufferuiv(W.COLOR,0,_)):(M[0]=Yt,M[1]=$t,M[2]=Ct,M[3]=Dt,W.clearBufferiv(W.COLOR,0,M))}else ct|=W.COLOR_BUFFER_BIT}$&&(ct|=W.DEPTH_BUFFER_BIT),st&&(ct|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),C.dispose(),kt.dispose(),Et.dispose(),Zt.dispose(),_e.dispose(),F.dispose(),mt.dispose(),P.dispose(),U.dispose(),gt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",We),Y.removeEventListener("sessionend",rn),Ye.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let R=se.autoReset,$=zt.enabled,st=zt.autoUpdate,ct=zt.needsUpdate,J=zt.type;Q(),se.autoReset=R,zt.enabled=$,zt.autoUpdate=st,zt.needsUpdate=ct,zt.type=J}function nt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){let $=R.target;$.removeEventListener("dispose",pt),St($)}function St(R){Ot(R),Zt.remove(R)}function Ot(R){let $=Zt.get(R).programs;$!==void 0&&($.forEach(function(st){gt.releaseProgram(st)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,st,ct,J,Mt){$===null&&($=ge);let At=J.isMesh&&J.matrixWorld.determinant()<0,Lt=_h(R,$,st,ct,J);bt.setMaterial(ct,At);let Dt=st.index,Yt=1;if(ct.wireframe===!0){if(Dt=K.getWireframeAttribute(st),Dt===void 0)return;Yt=2}let $t=st.drawRange,Ct=st.attributes.position,Bt=$t.start*Yt,Se=($t.start+$t.count)*Yt;Mt!==null&&(Bt=Math.max(Bt,Mt.start*Yt),Se=Math.min(Se,(Mt.start+Mt.count)*Yt)),Dt!==null?(Bt=Math.max(Bt,0),Se=Math.min(Se,Dt.count)):Ct!=null&&(Bt=Math.max(Bt,0),Se=Math.min(Se,Ct.count));let ke=Se-Bt;if(ke<0||ke===1/0)return;P.setup(J,ct,Lt,st,Dt);let be,pe=Z;if(Dt!==null&&(be=w.get(Dt),pe=it,pe.setIndex(be)),J.isMesh)ct.wireframe===!0?(bt.setLineWidth(ct.wireframeLinewidth*ie()),pe.setMode(W.LINES)):pe.setMode(W.TRIANGLES);else if(J.isLine){let jt=ct.linewidth;jt===void 0&&(jt=1),bt.setLineWidth(jt*ie()),J.isLineSegments?pe.setMode(W.LINES):J.isLineLoop?pe.setMode(W.LINE_LOOP):pe.setMode(W.LINE_STRIP)}else J.isPoints?pe.setMode(W.POINTS):J.isSprite&&pe.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))pe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let jt=J._multiDrawStarts,an=J._multiDrawCounts,Te=J._multiDrawCount,Yn=Dt?w.get(Dt).bytesPerElement:1,ns=Zt.get(ct).currentProgram.getUniforms();for(let Pn=0;Pn<Te;Pn++)ns.setValue(W,"_gl_DrawID",Pn),pe.render(jt[Pn]/Yn,an[Pn])}else if(J.isInstancedMesh)pe.renderInstances(Bt,ke,J.count);else if(st.isInstancedBufferGeometry){let jt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,an=Math.min(st.instanceCount,jt);pe.renderInstances(Bt,ke,an)}else pe.render(Bt,ke)};function Xt(R,$,st){R.transparent===!0&&R.side===Qe&&R.forceSinglePass===!1?(R.side=zn,R.needsUpdate=!0,ni(R,$,st),R.side=Yi,R.needsUpdate=!0,ni(R,$,st),R.side=Qe):ni(R,$,st)}this.compile=function(R,$,st=null){st===null&&(st=R),m=Et.get(st),m.init($),v.push(m),st.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),R!==st&&R.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let ct=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){let Lt=Mt[At];Xt(Lt,st,J),ct.add(Lt)}else Xt(Mt,st,J),ct.add(Mt)}),m=v.pop(),ct},this.compileAsync=function(R,$,st=null){let ct=this.compile(R,$,st);return new Promise(J=>{function Mt(){if(ct.forEach(function(At){Zt.get(At).currentProgram.isReady()&&ct.delete(At)}),ct.size===0){J(R);return}setTimeout(Mt,10)}he.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let qt=null;function re(R){qt&&qt(R)}function We(){Ye.stop()}function rn(){Ye.start()}let Ye=new _m;Ye.setAnimationLoop(re),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(R){qt=R,Y.setAnimationLoop(R),R===null?Ye.stop():Ye.start()},Y.addEventListener("sessionstart",We),Y.addEventListener("sessionend",rn),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera($),$=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,$,B),m=Et.get(R,v.length),m.init($),v.push(m),Wt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ft.setFromProjectionMatrix(Wt),Gt=this.localClippingEnabled,vt=Nt.init(this.clippingPlanes,Gt),g=kt.get(R,I.length),g.init(),I.push(g),Y.enabled===!0&&Y.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&Wn(Mt,$,-1/0,b.sortObjects)}Wn(R,$,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(yt,Tt),Me=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Me&&C.addToRenderList(g,R),this.info.render.frame++,vt===!0&&Nt.beginShadows();let st=m.state.shadowsArray;zt.render(st,R,$),vt===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=g.opaque,J=g.transmissive;if(m.setupLights(),$.isArrayCamera){let Mt=$.cameras;if(J.length>0)for(let At=0,Lt=Mt.length;At<Lt;At++){let Dt=Mt[At];on(ct,J,R,Dt)}Me&&C.render(R);for(let At=0,Lt=Mt.length;At<Lt;At++){let Dt=Mt[At];Xn(g,R,Dt,Dt.viewport)}}else J.length>0&&on(ct,J,R,$),Me&&C.render(R),Xn(g,R,$);B!==null&&z===0&&(ce.updateMultisampleRenderTarget(B),ce.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(b,R,$),P.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],vt===!0&&Nt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function Wn(R,$,st,ct){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ft.intersectsSprite(R)){ct&&Kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Wt);let At=mt.update(R),Lt=R.material;Lt.visible&&g.push(R,At,Lt,st,Kt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ft.intersectsObject(R))){let At=mt.update(R),Lt=R.material;if(ct&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Kt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Kt.copy(At.boundingSphere.center)),Kt.applyMatrix4(R.matrixWorld).applyMatrix4(Wt)),Array.isArray(Lt)){let Dt=At.groups;for(let Yt=0,$t=Dt.length;Yt<$t;Yt++){let Ct=Dt[Yt],Bt=Lt[Ct.materialIndex];Bt&&Bt.visible&&g.push(R,At,Bt,st,Kt.z,Ct)}}else Lt.visible&&g.push(R,At,Lt,st,Kt.z,null)}}let Mt=R.children;for(let At=0,Lt=Mt.length;At<Lt;At++)Wn(Mt[At],$,st,ct)}function Xn(R,$,st,ct){let J=R.opaque,Mt=R.transmissive,At=R.transparent;m.setupLightsView(st),vt===!0&&Nt.setGlobalState(b.clippingPlanes,st),ct&&bt.viewport(H.copy(ct)),J.length>0&&fn(J,$,st),Mt.length>0&&fn(Mt,$,st),At.length>0&&fn(At,$,st),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function on(R,$,st,ct){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ct.id]===void 0&&(m.state.transmissionRenderTarget[ct.id]=new Ci(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?qr:Si,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let Mt=m.state.transmissionRenderTarget[ct.id],At=ct.viewport||H;Mt.setSize(At.z*b.transmissionResolutionScale,At.w*b.transmissionResolutionScale);let Lt=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(et),xt=b.getClearAlpha(),xt<1&&b.setClearColor(16777215,.5),b.clear(),Me&&C.render(st);let Dt=b.toneMapping;b.toneMapping=Ki;let Yt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),m.setupLightsView(ct),vt===!0&&Nt.setGlobalState(b.clippingPlanes,ct),fn(R,st,ct),ce.updateMultisampleRenderTarget(Mt),ce.updateRenderTargetMipmap(Mt),he.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ct=0,Bt=$.length;Ct<Bt;Ct++){let Se=$[Ct],ke=Se.object,be=Se.geometry,pe=Se.material,jt=Se.group;if(pe.side===Qe&&ke.layers.test(ct.layers)){let an=pe.side;pe.side=zn,pe.needsUpdate=!0,qn(ke,st,ct,be,pe,jt),pe.side=an,pe.needsUpdate=!0,$t=!0}}$t===!0&&(ce.updateMultisampleRenderTarget(Mt),ce.updateRenderTargetMipmap(Mt))}b.setRenderTarget(Lt),b.setClearColor(et,xt),Yt!==void 0&&(ct.viewport=Yt),b.toneMapping=Dt}function fn(R,$,st){let ct=$.isScene===!0?$.overrideMaterial:null;for(let J=0,Mt=R.length;J<Mt;J++){let At=R[J],Lt=At.object,Dt=At.geometry,Yt=At.group,$t=At.material;$t.allowOverride===!0&&ct!==null&&($t=ct),Lt.layers.test(st.layers)&&qn(Lt,$,st,Dt,$t,Yt)}}function qn(R,$,st,ct,J,Mt){R.onBeforeRender(b,$,st,ct,J,Mt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(b,$,st,ct,R,Mt),J.transparent===!0&&J.side===Qe&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,b.renderBufferDirect(st,$,ct,J,R,Mt),J.side=Yi,J.needsUpdate=!0,b.renderBufferDirect(st,$,ct,J,R,Mt),J.side=Qe):b.renderBufferDirect(st,$,ct,J,R,Mt),R.onAfterRender(b,$,st,ct,J,Mt)}function ni(R,$,st){$.isScene!==!0&&($=ge);let ct=Zt.get(R),J=m.state.lights,Mt=m.state.shadowsArray,At=J.state.version,Lt=gt.getParameters(R,J.state,Mt,$,st),Dt=gt.getProgramCacheKey(Lt),Yt=ct.programs;ct.environment=R.isMeshStandardMaterial?$.environment:null,ct.fog=$.fog,ct.envMap=(R.isMeshStandardMaterial?F:_e).get(R.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",pt),Yt=new Map,ct.programs=Yt);let $t=Yt.get(Dt);if($t!==void 0){if(ct.currentProgram===$t&&ct.lightsStateVersion===At)return no(R,Lt),$t}else Lt.uniforms=gt.getUniforms(R),R.onBeforeCompile(Lt,b),$t=gt.acquireProgram(Lt,Dt),Yt.set(Dt,$t),ct.uniforms=Lt.uniforms;let Ct=ct.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ct.clippingPlanes=Nt.uniform),no(R,Lt),ct.needsLights=vh(R),ct.lightsStateVersion=At,ct.needsLights&&(Ct.ambientLightColor.value=J.state.ambient,Ct.lightProbe.value=J.state.probe,Ct.directionalLights.value=J.state.directional,Ct.directionalLightShadows.value=J.state.directionalShadow,Ct.spotLights.value=J.state.spot,Ct.spotLightShadows.value=J.state.spotShadow,Ct.rectAreaLights.value=J.state.rectArea,Ct.ltc_1.value=J.state.rectAreaLTC1,Ct.ltc_2.value=J.state.rectAreaLTC2,Ct.pointLights.value=J.state.point,Ct.pointLightShadows.value=J.state.pointShadow,Ct.hemisphereLights.value=J.state.hemi,Ct.directionalShadowMap.value=J.state.directionalShadowMap,Ct.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ct.spotShadowMap.value=J.state.spotShadowMap,Ct.spotLightMatrix.value=J.state.spotLightMatrix,Ct.spotLightMap.value=J.state.spotLightMap,Ct.pointShadowMap.value=J.state.pointShadowMap,Ct.pointShadowMatrix.value=J.state.pointShadowMatrix),ct.currentProgram=$t,ct.uniformsList=null,$t}function es(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=jr.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function no(R,$){let st=Zt.get(R);st.outputColorSpace=$.outputColorSpace,st.batching=$.batching,st.batchingColor=$.batchingColor,st.instancing=$.instancing,st.instancingColor=$.instancingColor,st.instancingMorph=$.instancingMorph,st.skinning=$.skinning,st.morphTargets=$.morphTargets,st.morphNormals=$.morphNormals,st.morphColors=$.morphColors,st.morphTargetsCount=$.morphTargetsCount,st.numClippingPlanes=$.numClippingPlanes,st.numIntersection=$.numClipIntersection,st.vertexAlphas=$.vertexAlphas,st.vertexTangents=$.vertexTangents,st.toneMapping=$.toneMapping}function _h(R,$,st,ct,J){$.isScene!==!0&&($=ge),ce.resetTextureUnits();let Mt=$.fog,At=ct.isMeshStandardMaterial?$.environment:null,Lt=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ws,Dt=(ct.isMeshStandardMaterial?F:_e).get(ct.envMap||At),Yt=ct.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,$t=!!st.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ct=!!st.morphAttributes.position,Bt=!!st.morphAttributes.normal,Se=!!st.morphAttributes.color,ke=Ki;ct.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ke=b.toneMapping);let be=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,pe=be!==void 0?be.length:0,jt=Zt.get(ct),an=m.state.lights;if(vt===!0&&(Gt===!0||R!==S)){let xn=R===S&&ct.id===T;Nt.setState(ct,R,xn)}let Te=!1;ct.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==an.state.version||jt.outputColorSpace!==Lt||J.isBatchedMesh&&jt.batching===!1||!J.isBatchedMesh&&jt.batching===!0||J.isBatchedMesh&&jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&jt.instancing===!1||!J.isInstancedMesh&&jt.instancing===!0||J.isSkinnedMesh&&jt.skinning===!1||!J.isSkinnedMesh&&jt.skinning===!0||J.isInstancedMesh&&jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&jt.instancingMorph===!1&&J.morphTexture!==null||jt.envMap!==Dt||ct.fog===!0&&jt.fog!==Mt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Nt.numPlanes||jt.numIntersection!==Nt.numIntersection)||jt.vertexAlphas!==Yt||jt.vertexTangents!==$t||jt.morphTargets!==Ct||jt.morphNormals!==Bt||jt.morphColors!==Se||jt.toneMapping!==ke||jt.morphTargetsCount!==pe)&&(Te=!0):(Te=!0,jt.__version=ct.version);let Yn=jt.currentProgram;Te===!0&&(Yn=ni(ct,$,J));let ns=!1,Pn=!1,Cs=!1,Re=Yn.getUniforms(),we=jt.uniforms;if(bt.useProgram(Yn.program)&&(ns=!0,Pn=!0,Cs=!0),ct.id!==T&&(T=ct.id,Pn=!0),ns||S!==R){bt.buffers.depth.getReversed()?(It.copy(R.projectionMatrix),kp(It),Vp(It),Re.setValue(W,"projectionMatrix",It)):Re.setValue(W,"projectionMatrix",R.projectionMatrix),Re.setValue(W,"viewMatrix",R.matrixWorldInverse);let _n=Re.map.cameraPosition;_n!==void 0&&_n.setValue(W,Ht.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&Re.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Re.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Pn=!0,Cs=!0)}if(J.isSkinnedMesh){Re.setOptional(W,J,"bindMatrix"),Re.setOptional(W,J,"bindMatrixInverse");let xn=J.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Re.setValue(W,"boneTexture",xn.boneTexture,ce))}J.isBatchedMesh&&(Re.setOptional(W,J,"batchingTexture"),Re.setValue(W,"batchingTexture",J._matricesTexture,ce),Re.setOptional(W,J,"batchingIdTexture"),Re.setValue(W,"batchingIdTexture",J._indirectTexture,ce),Re.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&Re.setValue(W,"batchingColorTexture",J._colorsTexture,ce));let en=st.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&O.update(J,st,Yn),(Pn||jt.receiveShadow!==J.receiveShadow)&&(jt.receiveShadow=J.receiveShadow,Re.setValue(W,"receiveShadow",J.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(we.envMap.value=Dt,we.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&$.environment!==null&&(we.envMapIntensity.value=$.environmentIntensity),Pn&&(Re.setValue(W,"toneMappingExposure",b.toneMappingExposure),jt.needsLights&&yh(we,Cs),Mt&&ct.fog===!0&&ut.refreshFogUniforms(we,Mt),ut.refreshMaterialUniforms(we,ct,lt,_t,m.state.transmissionRenderTarget[R.id]),jr.upload(W,es(jt),we,ce)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(jr.upload(W,es(jt),we,ce),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Re.setValue(W,"center",J.center),Re.setValue(W,"modelViewMatrix",J.modelViewMatrix),Re.setValue(W,"normalMatrix",J.normalMatrix),Re.setValue(W,"modelMatrix",J.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let xn=ct.uniformsGroups;for(let _n=0,is=xn.length;_n<is;_n++){let Ze=xn[_n];U.update(Ze,Yn),U.bind(Ze,Yn)}}return Yn}function yh(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function vh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,$,st){let ct=Zt.get(R);ct.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Zt.get(R.texture).__webglTexture=$,Zt.get(R.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:st,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let st=Zt.get(R);st.__webglFramebuffer=$,st.__useDefaultFramebuffer=$===void 0};let Mh=W.createFramebuffer();this.setRenderTarget=function(R,$=0,st=0){B=R,L=$,z=st;let ct=!0,J=null,Mt=!1,At=!1;if(R){let Dt=Zt.get(R);if(Dt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(W.FRAMEBUFFER,null),ct=!1;else if(Dt.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(Dt.__hasExternalTextures)ce.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ct=R.depthTexture;if(Dt.__boundDepthTexture!==Ct){if(Ct!==null&&Zt.has(Ct)&&(R.width!==Ct.image.width||R.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}let Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(At=!0);let $t=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[$])?J=$t[$][st]:J=$t[$],Mt=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?J=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[st]:J=$t,H.copy(R.viewport),j.copy(R.scissor),tt=R.scissorTest}else H.copy(Ft).multiplyScalar(lt).floor(),j.copy(le).multiplyScalar(lt).floor(),tt=te;if(st!==0&&(J=Mh),bt.bindFramebuffer(W.FRAMEBUFFER,J)&&ct&&bt.drawBuffers(R,J),bt.viewport(H),bt.scissor(j),bt.setScissorTest(tt),Mt){let Dt=Zt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,st)}else if(At){let Dt=Zt.get(R.texture),Yt=$;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.__webglTexture,st,Yt)}else if(R!==null&&st!==0){let Dt=Zt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dt.__webglTexture,st)}T=-1},this.readRenderTargetPixels=function(R,$,st,ct,J,Mt,At,Lt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){bt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{let Yt=R.textures[Lt],$t=Yt.format,Ct=Yt.type;if(!xe.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ct&&st>=0&&st<=R.height-J&&(R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt),W.readPixels($,st,ct,J,X.convert($t),X.convert(Ct),Mt))}finally{let Yt=B!==null?Zt.get(B).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,$,st,ct,J,Mt,At,Lt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt)if($>=0&&$<=R.width-ct&&st>=0&&st<=R.height-J){bt.bindFramebuffer(W.FRAMEBUFFER,Dt);let Yt=R.textures[Lt],$t=Yt.format,Ct=Yt.type;if(!xe.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.bufferData(W.PIXEL_PACK_BUFFER,Mt.byteLength,W.STREAM_READ),R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt),W.readPixels($,st,ct,J,X.convert($t),X.convert(Ct),0);let Se=B!==null?Zt.get(B).__webglFramebuffer:null;bt.bindFramebuffer(W.FRAMEBUFFER,Se);let ke=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Bp(W,ke,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Bt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Mt),W.deleteBuffer(Bt),W.deleteSync(ke),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,st=0){let ct=Math.pow(2,-st),J=Math.floor(R.image.width*ct),Mt=Math.floor(R.image.height*ct),At=$!==null?$.x:0,Lt=$!==null?$.y:0;ce.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,st,0,0,At,Lt,J,Mt),bt.unbindTexture()};let Ia=W.createFramebuffer(),Sh=W.createFramebuffer();this.copyTextureToTexture=function(R,$,st=null,ct=null,J=0,Mt=null){Mt===null&&(J!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=J,J=0):Mt=0);let At,Lt,Dt,Yt,$t,Ct,Bt,Se,ke,be=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(st!==null)At=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Yt=st.min.x,$t=st.min.y,Ct=st.isBox3?st.min.z:0;else{let en=Math.pow(2,-J);At=Math.floor(be.width*en),Lt=Math.floor(be.height*en),R.isDataArrayTexture?Dt=be.depth:R.isData3DTexture?Dt=Math.floor(be.depth*en):Dt=1,Yt=0,$t=0,Ct=0}ct!==null?(Bt=ct.x,Se=ct.y,ke=ct.z):(Bt=0,Se=0,ke=0);let pe=X.convert($.format),jt=X.convert($.type),an;$.isData3DTexture?(ce.setTexture3D($,0),an=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ce.setTexture2DArray($,0),an=W.TEXTURE_2D_ARRAY):(ce.setTexture2D($,0),an=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let Te=W.getParameter(W.UNPACK_ROW_LENGTH),Yn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),ns=W.getParameter(W.UNPACK_SKIP_PIXELS),Pn=W.getParameter(W.UNPACK_SKIP_ROWS),Cs=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,be.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,be.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),W.pixelStorei(W.UNPACK_SKIP_ROWS,$t),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ct);let Re=R.isDataArrayTexture||R.isData3DTexture,we=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let en=Zt.get(R),xn=Zt.get($),_n=Zt.get(en.__renderTarget),is=Zt.get(xn.__renderTarget);bt.bindFramebuffer(W.READ_FRAMEBUFFER,_n.__webglFramebuffer),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Ze=0;Ze<Dt;Ze++)Re&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.get(R).__webglTexture,J,Ct+Ze),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.get($).__webglTexture,Mt,ke+Ze)),W.blitFramebuffer(Yt,$t,At,Lt,Bt,Se,At,Lt,W.DEPTH_BUFFER_BIT,W.NEAREST);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Zt.has(R)){let en=Zt.get(R),xn=Zt.get($);bt.bindFramebuffer(W.READ_FRAMEBUFFER,Ia),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Sh);for(let _n=0;_n<Dt;_n++)Re?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,en.__webglTexture,J,Ct+_n):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,en.__webglTexture,J),we?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xn.__webglTexture,Mt,ke+_n):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xn.__webglTexture,Mt),J!==0?W.blitFramebuffer(Yt,$t,At,Lt,Bt,Se,At,Lt,W.COLOR_BUFFER_BIT,W.NEAREST):we?W.copyTexSubImage3D(an,Mt,Bt,Se,ke+_n,Yt,$t,At,Lt):W.copyTexSubImage2D(an,Mt,Bt,Se,Yt,$t,At,Lt);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else we?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(an,Mt,Bt,Se,ke,At,Lt,Dt,pe,jt,be.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(an,Mt,Bt,Se,ke,At,Lt,Dt,pe,be.data):W.texSubImage3D(an,Mt,Bt,Se,ke,At,Lt,Dt,pe,jt,be):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Mt,Bt,Se,At,Lt,pe,jt,be.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Mt,Bt,Se,be.width,be.height,pe,be.data):W.texSubImage2D(W.TEXTURE_2D,Mt,Bt,Se,At,Lt,pe,jt,be);W.pixelStorei(W.UNPACK_ROW_LENGTH,Te),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Yn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ns),W.pixelStorei(W.UNPACK_SKIP_ROWS,Pn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Cs),Mt===0&&$.generateMipmaps&&W.generateMipmap(an),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,$,st=null,ct=null,J=0){return Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,st,ct,J)},this.initRenderTarget=function(R){Zt.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){L=0,z=0,B=null,bt.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var tn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),Ge=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,uv={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},bm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function wm(i,t){if(!Ge(tn.bounds,i,t)&&!Ge(bm,i,t)||i<10.58&&!Ge(bm,i,t)||tn.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||tn.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=tn.bridges.find(s=>Ge(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(Ge(uv,i,t))return null;let n=tn.lawns.find(s=>Ge(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Es(i,t){let e=tn.bridges.find(s=>Ge(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var mn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function sh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=mn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var un=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function rh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=un;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var sr={x:60.39,z:-61.95,r:1.88},qe=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...sr,columns:Array.from({length:6},(i,t)=>[sr.x+Math.cos(t*Math.PI/3+Math.PI/6)*sr.r,sr.z+Math.sin(t*Math.PI/3+Math.PI/6)*sr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function Rd(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function oh(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=qe;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-sr.x,t-sr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>Rd(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var Em=qe.eastGate,Gn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:Em.z-1.11,z1:Em.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),to=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function ah(i,t){let e=Gn,n=e.bridge;if(!to(e.bounds,i,t))return to(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!to(e.approach,e.approach.x1,t))return null;if(to(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return to({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>Rd(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function rr(i,t){let e=Gn.bridge;if(!to(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var dv=Gn.eastGate,Cm=94.46,Rm=97.42,Id=-82.52,Tm=-64.22,Am=(Cm+Rm)/2,or=Object.freeze({entry:dv,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Id+.12,z1:Tm-.12}],frame:{west:Cm,east:Rm,north:Id,south:Tm,center:Am,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:Am,z:Id,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function ch(i,t){let e=or;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Be=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Cn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),Rn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function Ts(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let p=Math.sign(o-l);return Be(r-n,r+n,Math.min(l-p*u,o+p*d),Math.max(l-p*u,o+p*d))}let f=Math.sign(r-c);return Be(Math.min(c-f*u,r+f*d),Math.max(c-f*u,r+f*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var lh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Be(16.7,48.2,-.68,17.92),gates:[Cn("n",26.92),Cn("e",4.25),Cn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Be(18.14,23.93,1.3,7.85),Be(35.35,45.55,1.12,3),Be(33.8,45.55,6.35,9.2)],trees:[Rn(20.3,5.08,1),Rn(38.57,2,2),Rn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Be(19.2,31.72,10,16.62),door:Cn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Be(36.03,45.51,11.02,16.53),door:Cn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Be(9.84,40.02,-43.96,-25.34),gates:[Cn("s",18.25),Cn("e",-36.73),Cn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Be(11.98,15.92,-32.95,-26.96),Be(21.05,28.42,-32.67,-27.14),Be(33,38.67,-34.51,-27.22),Be(27.5,35.86,-42.42,-38.76)],trees:[Rn(13.71,-29.3,3),Rn(26.45,-29.53,0),Rn(35.29,-31.32,2),Rn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Be(11.53,25.24,-42.35,-34.62),door:Cn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Be(68.22,93.49,-49.76,-11.72),gates:[Cn("w",-17.44),Cn("w",-36.73),Cn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Be(70.14,76.37,-48.12,-39.42),Be(79.8,91.74,-47.62,-38.86),Be(69.53,72.19,-32.22,-22.05),Be(80.04,91.09,-18.96,-13.02)],trees:[Rn(72.57,-44.12,1),Rn(87.87,-43.83,0),Rn(70.69,-27.49,4),Rn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Be(79.03,91.63,-29.82,-20.3),door:Cn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Be(53.03,100.29,-94.76,-85.35),gates:[Cn("s",54.34),Cn("s",95.94),Cn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Be(57.28,69.94,-93.47,-90.96),Be(79.25,92.89,-93.47,-90.96),Be(61.35,71.22,-88.16,-86.29),Be(78.81,91.72,-88.16,-86.29)],trees:[Rn(60.32,-92.05,4),Rn(67.59,-92.07,0),Rn(82.57,-92.06,2),Rn(90.03,-92.03,3),Rn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Pd=[Ts("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Ts("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Ts("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Ts("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Ts("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Ts("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Ts("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Ts("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],hh=Object.freeze({courts:lh,links:Pd}),Ld=Object.fromEntries([...lh,...Pd,...lh.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),Im=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),fv=(i,t,e)=>i==="w"||i==="e"?e:t,Pm=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(fv(i,e,n)-t.axis)<1.13;function uh(i,t){for(let e of Pd)if(e.arms.some(n=>Ge(n,i,t)))return{id:e.id,surface:"stone"};for(let e of lh){let n=e.bounds;if(Ge(n,i,t)){if(Im(n,i,t,.32).some(s=>!e.gates.some(r=>Pm(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(Ge(Be(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!Im(r,i,t,.21).every(a=>Pm(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>Ge(s,i,t))?"grass":"stone"}}}return null}var In=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Aa=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],ar=2.16,pv=Aa.slice(1).map(([i,t],e)=>{let[n,s]=Aa[e],r=e===0?.34:ar,o=e===Aa.length-2?.34:ar;if(i===n){let c=Math.sign(t-s);return In(i-ar,i+ar,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return In(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-ar,t+ar)}),Dd=In(240.13,258.53,-104.05,-91.35),mv=In(241.37,257.24,-112.24,-103.98),gv=In(240.94,258.05,-107.08,-103.98),fh=In(252.56,257.86,-112.33,-107.08),dh=249.34,Ta=254.48,xv=[{id:"juniorRoomWest",x:243.68,bounds:In(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:In(246.43,252.56,-112.33,-107.08)}],Hn=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),_v=1.51,eo=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:_v,arms:[In(258.18,275.51,-102.51,-99.49),In(272.49,275.51,-114.34,-99.49)],bounds:In(260,285,-134,-114),lawns:[In(261.12,269.02,-126.44,-115.6),In(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function yv(i,t){let e=eo;if(e.arms.some(s=>Ge(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!Ge(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>Ge(s,i,t))?"grass":"stone"}}var As=Object.freeze({line:Aa,arms:pv,w:ar,court:Dd,room:fh,threshold:Ta,gallery:gv,courtyardEntry:dh,adjacentRooms:xv,lawns:[In(241.66,246.31,-101.98,-94.48),In(252.03,257.07,-102.72,-101.78),In(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[Hn("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),Hn("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),Hn("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),Hn("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),Hn("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),Hn("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),Hn("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),Hn("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),Hn("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),Hn("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),Hn("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",dh,Dd.z0,"z",1),{...Hn("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ta,fh.z1,"z",0),portal:"quarters"},Hn("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),Hn("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Aa,[244.7,-95.12],[249.34,-99.7],[dh,Dd.z0],[dh,-105.65],[Ta,-105.65],[Ta,fh.z1]]});function Ca(i,t){let e=As;if(e.arms.some(r=>Ge(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return Ge(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:Ge(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-eo.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>Ge(r,i,t))?"grass":"stone"}:yv(i,t)}function Lm(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!Ge(mv,t,e)&&!Ge(fh,t,e)?null:!Ca(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ta,z:-105.74,yaw:0,pitch:-.04}:null}function ph(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Dm(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var Ra={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:mn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:mn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:un.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:qe.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:qe.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:or.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[tn.exits.east.x,0,tn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[mn.entries.toCourt.x,0,mn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[un.entry.x,0,un.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[qe.entry.x,0,qe.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[qe.eastGate.x,0,qe.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[or.entry.x,0,or.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},vv=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,Ud=wm;var Um=(i,t,e)=>Es(i,t)+rr(i,t)+wf(i,t,e);function mh(i,t,e){return e===!0?Fi(i,t)!==null:e===!1&&Qh(i,t)&&(Fi(i,t)??0)>.19?!1:!!Ca(i,t)||!!uh(i,t)||!!ch(i,t)||!!ah(i,t)||!!oh(i,t)||!!rh(i,t)||!!sh(i,t)||!!Ud(i,t)||Ra.rooms.gallery.walkable.some(n=>vv(n,i,t))||!!rc(i,t,!0,e)}function Nm(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=Fi(a,c),u=r?Fi(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&Qh(a,c)){i=a,t=c,r=!0;return}mh(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function zm(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function Fm(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var Om={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function Bm(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<Om.z0||t>Om.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Mv(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var Qi=(i,t={})=>new Zs({color:i,roughness:.84,...t});function cr(i,t,e,n){let s=new je;return s.setIndex(t),s.setAttribute("position",new fe(i,3)),n&&s.setAttribute("color",new fe(n,3)),s.computeVertexNormals(),new ve(s,e)}function km(i={}){let t=new En,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new ne(i.base??"#f4dec2"),c=new ne(i.spots??"#e57432"),l=new ne("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let _=0;_<e.length;_++)for(let M=0;M<o;M++){let[g,m,I]=e[_],v=M/o*Math.PI*2;n.push(g,Math.cos(v)*m,Math.sin(v)*I);let b=4;for(let[z,B,T,S]of u){let H=Math.atan2(Math.sin(v-B),Math.cos(v-B));b=Math.min(b,Math.hypot((g-z)/T,H/S)+Math.sin(v*7+g*51)*.066+Math.cos(v*4-g*28)*.06)}let G=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-b)*8))),L=Math.sin(g*193+Math.sin(v*7)*.49)*Math.sin(v*51+g*66);if(G.multiplyScalar(.98+.053*L),g>.19&&g<.25&&Math.cos(v)>.94&&G.lerp(l,.2),r.push(G.r,G.g,G.b),_){let z=(_-1)*o+M,B=(_-1)*o+(M+1)%o;s.push(z,z+o,B,B,z+o,B+o)}}let d=cr(n,s,Qi("#fff",{vertexColors:!0,side:Qe,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let f=Qi("#d6a177",{side:Qe,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new En;p.position.x=-.37,p.add(cr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],f)),t.add(p);for(let _ of[-1,1]){let M=cr([.14,-.024,_*.075,-.04,-.055,_*.11,-.16,-.042,_*.235,-.01,-.029,_*.191],[0,1,2,0,2,3],f);t.add(M);let g=new ve(new Ii(.016,10,7),Qi("#31211d",{roughness:.57}));g.position.set(.248,.038,_*.081),t.add(g)}return t.add(cr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],f)),{fish:t,tail:p}}function Vm(i,t,e){let n=new En,s=[],r=[],o=[],a=.21,c=60,l=10,u=new ne(e%2?"#3e623d":"#557747"),d=new ne("#87a36e"),f=new ne("#7d7250"),p=Math.PI*2-a*2;for(let _=0;_<=l;_++)for(let M=0;M<=c;M++){let g=_/l,m=t+a+p*M/c,I=i*g*(.973+Math.cos(M*.39)*.032+Math.sin(M*.11)*.02),v=.004+.012*g*g*Math.sin(M*.25)-.004*g;s.push(Math.cos(m)*I,v,Math.sin(m)*I);let b=u.clone().lerp(f,g**8*.27),G=Math.pow(Math.max(0,Math.cos(M*Math.PI/6+g*.47)),30)*(.4+g*.6);if(b.lerp(d,G*.27+Math.sin(M*.3+g*7)**2*.093),o.push(b.r,b.g,b.b),_&&M){let L=_*(c+1)+M,z=(_-1)*(c+1)+M;r.push(z-1,z,L-1,z,L,L-1)}}return n.add(cr(s,r,Qi("#fff",{vertexColors:!0,side:Qe,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function Gm(i="#d68698"){let t=new En,e=new En,n=Qi("#fff",{vertexColors:!0,side:Qe,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=Qi("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new ve(new Ii(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),f=new ve(new Ii(.0037,7,5),s);f.scale.y=1.38,f.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(f)}let o=new ne("#f6e5cb"),a=new ne(i),c=new ne("#e9b69f");for(let[l,u,d,f,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let _=[],M=[],g=[];for(let v=0;v<l;v++){let b=p+v/l*Math.PI*2+.046*Math.sin(v*2.3),G=_.length/3,L=Math.cos(b),z=Math.sin(b),B=1+.088*Math.sin(v*2.41);for(let T=0;T<=12;T++){let S=T/12,H=.025+u*S*B,j=d*(.036+.964*Math.sin(Math.PI*S)**.73);for(let tt=0;tt<=6;tt++){let et=tt/6*2-1,xt=.017+f*S**1.18+et*et*.021*Math.sin(S*Math.PI)-.017*Math.pow(S,6);_.push(L*H-z*j*et,xt,z*H+L*j*et);let rt=Math.exp(-et*et*62)*.07,_t=o.clone().lerp(c,(1-S)**3*.52).lerp(a,.06+.4*Math.pow(S,2.1)+Math.abs(et)**3*.25+rt);if(g.push(_t.r,_t.g,_t.b),T&&tt){let lt=G+T*7+tt,yt=lt-7;M.push(yt-1,yt,lt-1,yt,lt,lt-1)}}}}e.add(cr(_,M,n,g))}return t.add(e),t}function Sv(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new Kn(n);o.colorSpace=Oe,o.minFilter=Li;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,f],p)=>{let _=new ve(new ui(d,f),new hi({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return _.position.set(l,e+.002,u),_.rotation.x=-Math.PI*.5,_.rotation.z=.13*(p-1.42),_.renderOrder=3,i.add(_),_});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function Hm(i,t,e,n,s,r,o){let a=new ve(t(),Qi("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new ve(t(),Qi("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function Wm(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;Hm(i,()=>new ui(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=Sv(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,_,M,g],m)=>{let I=Vm(M,g,m);return I.position.set(p,o+.012,_),i.add(I),I}),u=Gm();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:f}=km();return i.add(d),p=>{let _=p===null,M=p??0,g=Mv(M,_);d.position.set(g.x,g.y,g.z),d.rotation.y=g.yaw,f.rotation.y=_?.09:Math.sin(M*.0072)*.34,a(M,_);for(let m=0;m<l.length;m++)l[m].position.y=o+.013+(_?0:Math.sin(M*.0012+m)*.005);u.position.y=o+.026+(_?0:Math.sin(M*.00135+.7)*.006)}}function gh(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;Hm(i,()=>{let L=l?new ea(1,72):new ui(2,2);return L.scale(o,a,1),L},s,r,c,e,n);let p=l?Array.from({length:72},(L,z)=>[o*Math.cos(z*Math.PI/36),a*Math.sin(z*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],_=[],M=[];for(let[L,z]of p)_.push(s+L,c+.012,r+z,s+L,c-.477,r+z);for(let L=0;L<p.length;L++){let z=2*L,B=2*((L+1)%p.length);M.push(z,z+1,B,B,z+1,B+1)}let g=cr(_,M,Qi("#3c4642",{side:Qe,emissive:"#122326",emissiveIntensity:.31}));i.add(g);let m=[],I=[],v=[];for(let[L,z]of u.entries()){let[B,T,S,H]=z;for(let[tt,et]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[xt,rt,_t]=et,lt=Vm(_t*S,1.3*(L+tt),L+tt);lt.position.set(s+B+xt*S,c+.012,r+T+rt*S),i.add(lt),m.push(lt)}let j=Gm(H);j.scale.setScalar(S),j.position.set(s+B,c+.035,r+T),i.add(j),I.push(j)}let b=new la(.91,1,44);for(let[L,z]of d.entries()){let B=km(L%2?{base:"#e4b466",spots:"#c75d38"}:{});B.fish.scale.setScalar(z[4]),i.add(B.fish);let T=new ve(b,new hi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:Qe}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,i.add(T),v.push({...B,lane:z,wake:T})}let G=!1;return(L,z=s,B=r)=>{if(G&&Math.hypot(z-s,B-r)>34)return;G=!0;let T=L===null,S=L??0;for(let[H,{fish:j,tail:tt,wake:et,lane:xt}]of v.entries()){let[rt,_t,lt,yt,Tt,Ft,le]=xt,te=Ft+S*le,ft=Math.cos(te),vt=Math.sin(te);j.position.set(s+rt+lt*ft,c-.133+Math.sin(te*2)*.012,r+_t+yt*vt),j.rotation.y=Math.atan2(-yt*ft,-lt*vt),tt.rotation.y=T?.08:Math.sin(S*.0069+H*1.1)*.29;let Gt=(S*7e-4+H*.37)%1;et.position.x=j.position.x,et.position.z=j.position.z,et.scale.setScalar((.12+.22*Gt)*Tt),et.material.opacity=(1-Gt)*.19}for(let[H,j]of m.entries())j.position.y=c+.013+(T?0:Math.sin(S*.0012+H)*.005);for(let[H,j]of I.entries())j.position.y=c+.035+(T?0:Math.sin(S*.00135+H*.7)*.006)}}var gn=i=>document.getElementById(i),ts=gn("view"),ti=gn("walk"),lr=gn("guide"),ei=gn("stick"),Nd=gn("portal"),Xm=gn("enter"),xh=matchMedia("(prefers-reduced-motion: reduce)").matches,dn;try{dn=new nh({canvas:ts,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{gn("unsupported").hidden=!1,gn("controls").hidden=!0,gn("help").hidden=!0,ei.style.display="none"}if(dn)try{bv()}catch(i){gn("unsupported").hidden=!1,gn("controls").hidden=!0,gn("help").hidden=!0,ei.style.display="none",console.error(i)}function bv(){let i=new jo;i.background=new ne("#425064"),i.fog=new Ko("#425064",.0265);let t=new vn(65,1,.065,70);t.rotation.order="YXZ",dn.outputColorSpace=Oe,dn.toneMapping=gl,dn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(dn.shadowMap.enabled=!0,dn.shadowMap.type=cl);let n=()=>{let h=ti.clientWidth,x=ti.clientHeight;!h||!x||(t.aspect=h/x,t.fov=h<x?74:61,t.updateProjectionMatrix(),dn.setPixelRatio(Math.min(devicePixelRatio,h<x?1.5:1.55)),dn.setSize(h,x,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let x=document.createElement("canvas");x.width=x.height=256;let y=x.getContext("2d");if(h==="wood"){y.fillStyle="#98644d",y.fillRect(0,0,256,256);for(let D=0;D<520;D++){let A=s(D)*256,N=s(D+100)*256;y.strokeStyle=D%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",y.lineWidth=.25+s(D+65)*1.25,y.beginPath(),y.moveTo(A,N),y.bezierCurveTo(A-3,N+50,A+4,N+125,A-1,N+210),y.stroke()}for(let D=0;D<3800;D++)y.fillStyle=D%2?"#25140b0d":"#fff0c20c",y.fillRect(s(D+1e3)*256,s(D+1943)*256,s(D+19)*5+1,s(D+83)*2+1)}else if(h==="stone"){y.fillStyle="#8c8a83",y.fillRect(0,0,256,256);for(let D=0;D<7e3;D++){let A=s(D+583)*.1;y.fillStyle=D%2?"rgba(25,27,34,"+A+")":"rgba(255,235,204,"+A+")";let N=1+s(D+443)*5;y.fillRect(s(D+1e3)*256,s(D+1943)*256,N,N*.77)}for(let D=0;D<14;D++){let A=y.createRadialGradient(s(D+14)*256,s(D+21)*256,0,s(D+14)*256,s(D+21)*256,45);A.addColorStop(0,D%2?"#f7dab821":"#181f2a2a"),A.addColorStop(1,"#71666f00"),y.fillStyle=A,y.fillRect(0,0,256,256)}}else{let D=y.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),D.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),D.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),y.fillStyle=D,y.fillRect(0,0,256,256)}let E=new Kn(x);return E.colorSpace=Oe,E.wrapS=E.wrapT=li,E.anisotropy=Math.min(5,dn.capabilities.getMaxAnisotropy()),E}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new fa,d=0;ti.dataset.artCount="0";function f(){e&&(dn.shadowMap.needsUpdate=!0),ti.dataset.artCount=String(++d)}function p(h,x,{bump:y=0,repeatX:E=1,repeatY:D=1}={}){return u.load("textures/"+h,A=>{A.colorSpace=Oe,A.wrapS=A.wrapT=li,A.repeat.set(E,D),A.anisotropy=Math.min(8,dn.capabilities.getMaxAnisotropy());for(let N of x)N.map=A,y>0&&(N.bumpMap=A,N.bumpScale=y),N.needsUpdate=!0;f()},void 0,()=>{})}function _(){let h=document.createElement("canvas");h.width=128,h.height=256;let x=h.getContext("2d"),y=x.createRadialGradient(63,132,5,63,132,132);y.addColorStop(0,"#fff2cb"),y.addColorStop(.44,"#eec18b"),y.addColorStop(.78,"#b27650"),y.addColorStop(1,"#754027"),x.fillStyle=y,x.fillRect(0,0,128,256);for(let D=0;D<3900;D++)x.fillStyle=D%3?"#5e3a221d":"#fff4d818",x.fillRect(s(D+700)*128,s(D+21)*256,.6+s(D+38)*1.3,1+s(D+447)*5);let E=new Kn(h);return E.colorSpace=Oe,E.wrapS=li,E}let M=document.createElement("canvas");M.width=1024,M.height=512;let g=M.getContext("2d"),m=g.createLinearGradient(0,0,0,512);for(let[h,x]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])m.addColorStop(h,x);g.fillStyle=m,g.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let x=s(h+518)*1024,y=165+s(h+701)*100,E=12+s(h+629)*84,D=g.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),D.addColorStop(1,"#51596400"),g.save(),g.translate(x,y),g.scale(E,3+s(h+859)*7),g.fillStyle=D,g.fillRect(-1,-1,2,2),g.restore()}let I=new Kn(M);I.colorSpace=Oe,I.mapping=Wr,i.background=I;let v=(h,x=null,y=.76,E=0,D={})=>new Zs({color:h,map:x,roughness:y,metalness:E,...D}),b=v("#d6b3ab",o,.47),G=v("#e0b7a0",o,.54),L=v("#66504a",o,.57),z=v("#d7b092",o,.49),B=v("#58483b",o,.61),T=v("#91735b",o,.59),S=v("#427575",o,.73),H=v("#3d515e",o),j=v("#748d6a",o,.75),tt=v("#cf9849",null,.51,.32),et=v("#5d513d",null,.44,.49),xt=v("#c4bcb0",a,.73),rt=v("#9f9690",a,.74),_t=v("#8e7770",a,.89),lt=document.createElement("canvas");lt.width=lt.height=512;let yt=lt.getContext("2d");yt.fillStyle="#a5a29a",yt.fillRect(0,0,512,512),yt.globalAlpha=.34,yt.drawImage(a.image,0,0,512,512),yt.globalAlpha=1;for(let h=0;h<24;h++){let x=s(h+307)*512,y=s(h+408)*512,E=22+s(h+587)*65,D=yt.createRadialGradient(x,y,0,x,y,E);D.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),D.addColorStop(1,"#00000000"),yt.fillStyle=D,yt.fillRect(x-E,y-E,E*2,E*2)}for(let h=0;h<4;h++){let x=h*128,y=h%2?128:0;for(let E=-1;E<2;E++){let D=E*256+y,A=h*2+(E+2)%2+2e3;yt.fillStyle=s(A)>.5?"#d9d3c712":"#635f5816",yt.fillRect(D,x,256,128),yt.fillStyle="#46423b34",yt.fillRect(D,x,256,2),yt.fillRect(D,x,2,128),yt.fillStyle="#e7ded124",yt.fillRect(D,x+2,256,1),yt.fillRect(D+2,x,1,128)}}let Tt=new Kn(lt);Tt.colorSpace=Oe,Tt.wrapS=Tt.wrapT=li,Tt.anisotropy=Math.min(8,dn.capabilities.getMaxAnisotropy());let Ft=v("#c6c1b6",Tt,.94),le=v("#bcb7aa",Tt,.92),te=[],ft=[];function vt(h,x,y=Ft){let E=new je,D=[];for(let N=0;N<h.length;N+=3)D.push(h[N]/4.24,-h[N+2]/4.24);E.setIndex(x),E.setAttribute("position",new fe(h,3)),E.setAttribute("uv",new fe(D,2)),E.computeVertexNormals();let A=new ve(E,y);A.receiveShadow=e,i.add(A)}function Gt(){let h=[],x=[];for(let y of Io(te,ft)){let E=h.length/3,D=.004;h.push(y.x0,D,y.z0,y.x0,D,y.z1,y.x1,D,y.z0,y.x1,D,y.z1),x.push(E,E+1,E+2,E+1,E+3,E+2)}vt(h,x)}function It(h,x){let y=[],E=[];for(let A=0;A<=32;A++){let N=h.x0+(h.x1-h.x0)*A/32,k=(h.z0+h.z1)/2,V=x(N,k)+.032;if(y.push(N,V,h.z0,N,V,h.z1),A){let ot=A*2;E.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}vt(y,E,le)}let Wt=v("#777878",a,.84),Ht=v("#777d80",a,.86),Kt=document.createElement("canvas");Kt.width=Kt.height=256;let ge=Kt.getContext("2d");ge.fillStyle="#46533b",ge.fillRect(0,0,256,256);for(let h=0;h<26;h++){let x=s(h+871)*256,y=s(h+187)*256,E=21+s(h+31)*26,D=ge.createRadialGradient(x,y,0,x,y,E);D.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),D.addColorStop(1,"#0000"),ge.fillStyle=D,ge.fillRect(x-E,y-E,E*2,E*2)}for(let h=0;h<3600;h++){let x=s(h+100)*256,y=s(h+1387)*256;ge.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],ge.lineWidth=.6+s(h+57)*.8,ge.beginPath(),ge.moveTo(x,y),ge.lineTo(x+s(h+11)*3-1.6,y+s(h+576)*3.9),ge.stroke()}let Me=new Kn(Kt);Me.colorSpace=Oe,Me.wrapS=Me.wrapT=li,Me.repeat.set(3.1,2.4),Me.anisotropy=Math.min(5,dn.capabilities.getMaxAnisotropy());let ie=v("#aab78e",Me,1),W=_(),He=v("#b9a184",W,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:W}),he=v("#e9c78e",W,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:W}),xe=v("#f3d9b8",null,.52,.09),bt=v("#f4d0a6",null,.62,.08),se=v("#e5b97c",null,.53,.13);p("lacquer.webp",[b,G,z],{bump:.02}),p("stone.webp",[xt,rt],{bump:.019}),p("plaster.webp",[_t],{bump:.014}),p("filigree.webp",[xe,se,bt],{bump:.01});let Zt=v("#843a2b",null,.88),ce=v("#813d42",o,.88),_e=v("#af8852",null,.62,.18),F=v("#343e46",null,.83),w=v("#6e6445",null,.79),K=new ys(1,1,1),mt=new Nn(1,1,1,16),gt=new Ii(1,16,10),ut=new ui(1,1),kt=new Nn(.226,.315,1,6),Et=new Nn(.245,.224,1,6),Nt=new Nn(.208,.177,.455,6),zt=[],C=[],O=[],Z=[],it=[];function X(h,x,y,E,D,A,N,k=0,V=K,ot=0,ht=0){zt.push({x:h,y:x,z:y,w:E,h:D,d:A,m:N,rot:k,g:V,rx:ot,rz:ht})}function P(...h){X(...h)}function U(h,x,y,E,D,A,N="y"){X(h,x,y,E,D,E,A,0,mt,N==="z"?Math.PI/2:0,N==="x"?Math.PI/2:0)}function Q(h,x,y){let[E,D,A]=h;return[E+Math.cos(A)*x+Math.sin(A)*y,D-Math.sin(A)*x+Math.cos(A)*y]}function Y(h,x,y,E,D,A,N,k,V=0){let[ot,ht]=Q(h,x,E);P(ot,y,ht,D,A,N,k,h[2]+V)}function dt(h,x,y,E,D,A,N=0){let k=new ve(new ua(E,D,5,20),A);return k.position.set(h,x,y),k.rotation.y=N,i.add(k),k}function at(h,x,y,E,D,A=!1,N=1,k=0){let V=new hi({map:D,transparent:!0,opacity:A?.37:.56,color:A?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...A?{blending:Hr}:{}}),ot=new ve(ut,V);ot.position.set(h,x,y),ot.rotation.x=-Math.PI/2,ot.rotation.z=k,ot.scale.set(E*N,E,1),ot.renderOrder=A?2:1,i.add(ot)}function nt(h,x,y=4.03){P(h,.119,x,.66,.23,.66,rt),P(h,.255,x,.57,.1,.57,xt),U(h,.385,x,.268,.17,et),U(h,2.1,x,.223,3.54,b),U(h,3.78,x,.238,.14,z),P(h,3.98,x,.67,.26,.67,G);for(let[E,D,A]of[[.78,4.12,S],[.63,4.23,j],[.87,4.32,L]])P(h,D,x,E,.12,E,A);at(h,.014,x,1.42,l),U(h,.422,x,.252,.04,tt),U(h,3.719,x,.253,.034,tt);for(let E of[.552,3.64]){let D=new ve(new Nn(.226,.226,.143,23,1,!0),xe);D.position.set(h,E,x),i.add(D)}}function pt(h,x,y,E,D=!0){let A=Math.min(.072,x*.092,y*.095),N=A*.72;D&&Y(h,0,E+y/2,.055,x,y,.05,He);for(let V of[E,E+y])Y(h,0,V,0,x+A,.072,.097,L),Y(h,0,V,-.054,x-A,.012,.014,se);for(let V of[-1,1])Y(h,V*x*.5,E+y*.5,0,A,y,.096,z),Y(h,V*x*.5,E+y*.5,-.053,A*.19,y-.07,.014,se);let k=x>1.75?7:x>1.04?5:3;for(let V=1;V<=k;V++){let ot=x*(V/(k+1)-.5);Y(h,ot,E+y*.5,0,N*.58,y-.066,.059,z)}for(let V of[.205,.795])Y(h,0,E+y*V,-.013,x-A,N*.7,.091,L)}function St(h,x,y){let D=y*.77;U(h,3.88,x,.015,.55,et),X(h,3.14+.3,x,1,.125,1,L,.26,kt),X(h,3.14-.265,x,.91,.086,.91,L,.26,Et);let A=new ve(Nt,he.clone());A.position.set(h,3.14,x),A.rotation.y=.26,i.add(A),C.push([A,D]),X(h,3.14+.215,x,1.02,.049,1.02,_e,.26,Et),X(h,3.14-.224,x,.87,.037,.87,_e,.26,Et);for(let k=0;k<6;k++){let V=k*Math.PI/3+.26;U(h+Math.sin(V)*.214,3.14,x+Math.cos(V)*.214,.014,.47,z)}U(h,3.14+.39,x,.065,.09,_e),U(h,3.14-.34,x,.052,.09,_e),U(h,3.14-.43,x,.034,.14,Zt),U(h,3.14-.545,x,.031,.13,ce),U(h,3.14-.625,x,.023,.079,_e);let N=new ve(new ui(1.09,1.09),new hi({map:c,transparent:!0,opacity:.27,blending:Hr,depthWrite:!1}));N.position.set(h,3.14,x),i.add(N),C.push([N,D,!0]),at(h-.12,.022,x,3.72,c,!0,.86)}function Ot(h,x,y,E=!1){for(let[D,A,N]of[[3.89,.13,tt],[4.01,.26,L],[4.17,.102,S],[4.26,.085,j],[4.39,.2,b]])P(h,D,x,E?y:A,.1,E?A:y,N);for(let D of[-1,1]){let A=D*.137;P(h+(E?0:A),4.082,x+(E?A:0),E?y-.16:.035,.194,E?.035:y-.16,xe),P(h+(E?0:A*1.12),4.225,x+(E?A*1.12:0),E?y-.16:.022,.048,E?.022:y-.16,se)}}function Xt(h,x={}){let{outer:y=!1}=x;Pe.thresholds.find(N=>Math.hypot(h[0]-N.x,h[1]-N.z)<.09)&&(x={...x,open:!0});let D=Fm(h,x,Mh(h[0],h[1])),A=y?b:z;for(let N of[-1,1])Y(h,N*1.41,1.77,0,.2,3.54,.34,A),Y(h,N*1.41,.2,0,.37,.31,.39,rt);Y(h,0,3.38,0,3.03,.22,.41,A),Y(h,0,3.54,0,3.26,.145,.49,tt),Y(h,0,3.71,0,3.3,.155,.48,S),Y(h,0,.065,0,2.64,.12,.43,T),_h(h,D)}P(0,-.17,-2.61,4.52,.27,24.76,Wt),P(5.22,-.171,-12.95,10.48,.27,4.57,Wt),te.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),P(-2.27,.005,-2.64,.13,.025,24.5,Ht),P(2.27,.005,-.59,.13,.025,20.56,Ht),P(4.1,.005,-15.19,12.76,.025,.13,Ht),P(6.34,.005,-10.71,8.2,.025,.13,Ht);let qt=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of qt)nt(-2.2,h),h>=-9.08&&nt(2.2,h);nt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])nt(h,-15.18),h>2.2&&nt(h,-10.73);for(let h=0;h<qt.length-1;h++){let x=(qt[h]+qt[h+1])/2,y=qt[h]-qt[h+1];if(P(-2.32,1.88,x,.19,3.7,y,_t),P(-2.31,4.082,x,.2,.727,y,L),P(-2.19,.47,x,.11,.73,y-.19,b),P(-2.15,.85,x,.13,.1,y-.28,z),pt([-2.16,x,-Math.PI/2],y-.62,1.88,1.04,!0),P(-2.086,3.112,x,.077,.32,y-.37,xe),P(-2.082,3.289,x,.067,.039,y-.34,tt),at(-.65,.018,x+.035,3.1,c,!0,1.06,.08),Ot(-2.16,x,y),x>-10.4){Ot(2.16,x,y),P(2.21,.5,x,.22,.11,y-.3,z),P(2.21,.14,x,.22,.12,y-.28,rt);for(let E=-2;E<=2;E++)P(2.21,.34,x+E*.44,.078,.34,.085,L)}}for(let h of[-15.21,-10.73]){let x=h<-14?2.16:2.28,y=10.14;for(let E=0;E<3;E++){let D=x+(y-x)*E/3,A=x+(y-x)*(E+1)/3,N=(D+A)/2,k=A-D;if(Ot(N,h,k,!0),h<-14)P(N,1.9,h,k,3.72,.17,_t),P(N,.44,h,k-.2,.72,.15,b),pt([N,h+.17,Math.PI],k-.58,1.78,1.04,!0);else{P(N,.51,h,k-.24,.12,.24,z),P(N,.12,h,k-.27,.12,.22,rt);for(let V=-2;V<=2;V++)P(N+V*.43,.33,h,.083,.32,.083,L)}}}P(0,1.84,-15.22,4.51,3.68,.22,_t),pt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),P(0,4.054,-15.16,4.51,.79,.18,L),P(0,3.814,-15.03,4.22,.216,.104,xe),P(0,3.971,-14.99,4.43,.04,.06,tt);for(let h of[-1,1])P(h*1.8,1.67,9.47,.94,3.34,.2,b),P(h*1.43,1.65,10.1,.19,3.3,1.34,z);P(0,3.9,9.47,4.51,1.46,.2,L),P(0,-.074,10.16,2.88,.15,1.52,Wt),P(0,3.33,10.16,2.88,.17,1.52,z),P(0,1.64,10.94,2.89,3.31,.16,L),pt([0,10.79,0],2.42,1.78,1.03,!0);let re=[],We=new Map,rn=v("#474954",o,.88),Ye=v("#4b2824",o,.79),Wn=v("#534a41",null,.59,.16),Xn=v("#a7836f",null,.91),on=v("#846650",null,.91),fn=v("#261d1e",null,.93),qn=new Nn(.91,.7,1,7),ni=new Nn(.79,1,1,9),es=new Set;function no(h,x){let[y,E]=Q(h,x*1.93,h[3]*.71),D=[y,E,h[2]+(h[3]<0?Math.PI:0)],A=(k,V,ot,ht,wt,Vt,Pt)=>Y(D,k,V,ot,ht,wt,Vt,Pt),N=(k,V,ot,ht,wt,Vt,Pt,Qt=gt,ee=0,ue=0)=>{let[Un,Je]=Q(D,k,ot);X(Un,V,Je,ht,wt,Vt,Pt,D[2],Qt,ee,ue)};for(let k of[-1,1])A(k*.105,.042,.032,.136,.075,.237,et),N(k*.105,.114,.055,.076,.092,.139,rn),N(k*.108,.199,-.026,.061,.14,.066,et);A(-.117,.295,0,.123,.064,.148,_e),A(.117,.295,0,.123,.064,.148,_e),N(0,.64,-.006,.288,.68,.193,rn,qn),N(0,1.08,-.012,.33,.52,.201,Ye,qn);for(let k=0;k<6;k++)for(let V of[-.178,.175]){let ot=.891+k*.068,ht=.266+.012*k;A(0,ot,V,ht,.049,.044,k%2?Wn:Ye);for(let wt of[-1,1])A(wt*ht*.34,ot,V+Math.sign(V)*.027,.023,.024,.016,_e)}for(let k of[-1,1])N(k*.192,1.25,-.004,.113,.139,.151,Ye),N(k*.216,1.254,.064,.088,.072,.089,Wn),N(k*.202,1.025,.06,.094,.212,.086,rn,gt,0,k*.26),N(k*.109,.848,.178,.043,.066,.059,Xn);A(0,.871,.035,.347,.091,.315,Ye),A(0,.876,.199,.092,.057,.032,_e),N(0,1.357,.004,.064,.074,.061,on),N(0,1.515,.03,.106,.133,.105,Xn),N(0,1.48,.112,.032,.049,.036,on);for(let k of[-1,1])N(k*.107,1.512,.031,.023,.037,.026,on),A(k*.041,1.537,.126,.026,.008,.013,fn);return N(0,1.616,.023,.116,.112,.114,fn),N(0,1.658,.025,.129,.125,.125,Ye,ni),A(0,1.611,.042,.26,.034,.251,et),N(0,1.733,.024,.047,.065,.044,Ye),A(0,1.65,.145,.041,.046,.017,_e),[y,E]}function _h(h,x){if(es.has(x.id))return;es.add(x.id);let y=new En,E=[],D=[],A=[];y.position.set(x.x,0,x.z),y.rotation.y=h[2];let N=(k,V,ot,ht,wt,Vt,Pt,Qt)=>{let ee=new cn;ee.position.set(V,ot,ht),ee.scale.set(wt,Vt,Pt),k.add(ee);let ue=Pe.gates.some(On=>On.id===x.id)?Math.floor(x.x/66)+","+Math.floor(x.z/66):"legacy",Un=Qt.id+"|"+ue,Je=We.get(Un);Je||(Je={mat:Qt,parts:[],mesh:null},We.set(Un,Je));let ri={node:ee,batch:Je,i:Je.parts.length};Je.parts.push(ri),A.push(ri)};for(let k of[-1,1]){let V=new En;V.position.x=k*1.28,y.add(V),E.push({pivot:V,side:k});let ot=-k*.64;N(V,ot,1.657,0,1.267,2.994,.119,b),x.portal&&k===1&&N(V,-1.279,1.657,0,.061,2.994,.142,z);for(let ht of[-1,1]){let wt=ht*.068;N(V,ot,1,wt,1.046,1.015,.026,z),N(V,ot,2.43,wt,1.046,1.007,.026,z);for(let Vt of[1.5,1.69,2.92])N(V,ot,Vt,wt,1.206,.047,.081,L);for(let Vt of[-1,1])N(V,ot+Vt*.503,2.43,wt,.031,1.02,.051,se),N(V,ot+Vt*.491,1,wt,.025,.99,.047,T);for(let Vt of[-.31,0,.31])N(V,ot+Vt,2.43,wt,.031,.896,.051,L);N(V,-k*1.03,1.387,wt,.126,.163,.052,_e),N(V,-k*1.036,1.347,ht*.107,.059,.071,.047,et)}}if(x.guardSide)for(let k of x.pair?[-1,1]:[1])D.push(no([...h,x.guardSide],k));y.updateMatrixWorld(!0),re.push({gate:x,group:y,parts:A,angle:h[2],hinges:E,guards:D,open:0,waiting:!1,swing:1,access:"unbuilt"})}function yh(){for(let h of We.values()){let x=new Fr(K,h.mat,h.parts.length);for(let y of h.parts)x.setMatrixAt(y.i,y.node.matrixWorld);x.receiveShadow=e,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.boundingSphere.radius+=1.55,h.mesh=x,i.add(x)}}function vh(h){for(let{pivot:x,side:y}of h.hinges)x.rotation.y=y*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:x,batch:y,i:E}of h.parts)y.mesh.setMatrixAt(E,x.matrixWorld),y.mesh.instanceMatrix.needsUpdate=!0}function Mh(h,x){return As.gates.find(y=>Math.hypot(h-y.x,x-y.z)<.15)||Pe.gates.find(y=>Math.hypot(h-y.x,x-y.z)<.1)||Pe.thresholds.filter(y=>Math.hypot(h-y.x,x-y.z)<.1).map(y=>({...y,label:y.name,guardSide:1,pair:!0}))[0]}function Ia(h,x,y,E=!1){for(let D of re){if(!D.open&&!D.waiting&&Math.abs(D.gate.x-h)>4.4&&D.access!=="portal"||!D.open&&!D.waiting&&Math.abs(D.gate.z-x)>4.4&&D.access!=="portal")continue;let A=ph(h,x,D.gate,D.waiting),N=D.access==="open"&&(A.near||!A.clear&&D.open>.55);if(N&&!D.waiting&&D.open<.02){let V=(h-D.gate.x)*Math.sin(D.angle)+(x-D.gate.z)*Math.cos(D.angle);D.swing=D.gate.id==="cabinet"||V<=0?1:-1}D.waiting=N;let k=Dm(D.open,N,y,xh||E);D.open!==k&&(D.open=k,vh(D))}}function Sh(h,x){return re.every(y=>{let E=y.gate;if(Math.abs(E.x-h)>3.2||Math.abs(E.z-x)>3.2)return!0;let D=ph(h,x,E);return(E.id==="cross"||E.id==="screen")&&Math.abs(D.along)<.19&&Math.abs(D.cross)>1.23&&Math.abs(D.cross)<As.w+.06?!1:(y.access==="open"&&y.open>=.78||D.clear)&&y.guards.every(([N,k])=>Math.hypot(h-N,x-k)>.27)})}Xt([0,9.3,0]),Xt([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])St(-.1,h,h+8);St(4.3,-12.95,6),St(8.35,-12.95,7);let R=v("#625e57",o,.86),$=v("#536a69",o,.86);function st(h,x,y,E,D,A=!1){if(E<.33||D<.44)return;let N=(V,ot,ht,wt,Vt,Pt,Qt=0)=>P(h+(A?ot:V),y+Qt,x+(A?V:ot),A?Vt:wt,ht,A?wt:Vt,Pt);N(0,0,.048,D*.64,E,R);for(let V of[-1,1])N(V*D*.33,0,.071,.085,E,$,-.014),N(V*D*.371,0,.094,.035,E,se,-.022);let k=Math.max(1,Math.floor(E/2.8));for(let V=0;V<k;V++){let ot=(V+.5)*E/k-E*.5;N(0,ot,.088,D*.71,.175,L,-.017),N(0,ot,.096,D*.59,.047,$,-.021)}}P(0,4.56,-2.66,4.7,.26,24.8,L),P(6.26,4.56,-12.95,8.1,.26,4.6,L),st(0,-2.57,4.404,23.72,4.4),st(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let x=9.18-.714*h;P(0,4.35,x,4.66,.136,.105,h%4===0?S:T),h%4===0&&P(0,4.22,x,4.68,.07,.25,L)}for(let h=0;h<12;h++){let x=2.24+h*.707;P(x,4.35,-12.95,.1,.133,4.64,h%4===0?S:T),h%4===0&&P(x,4.24,-12.95,.19,.09,4.56,L)}let ct=v("#737d81",a);p("stone.webp",[ct],{bump:.012,repeatX:8,repeatY:8}),P(6.8,-.52,3.6,8.9,.61,20.5,ct),P(6.77,-.534,-8.7,8.91,.54,4.35,ct);let J=v("#aeaa9b",a,.61),Mt=v("#686c6c",a,.8),At=document.createElement("canvas");At.width=256,At.height=128;let Lt=At.getContext("2d"),Dt=Lt.createLinearGradient(0,0,256,128);Dt.addColorStop(0,"#1c3032"),Dt.addColorStop(.52,"#304448"),Dt.addColorStop(1,"#243c40"),Lt.fillStyle=Dt,Lt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let x=s(h+4)*256,y=s(h+25)*128,E=6+s(h+378)*26;Lt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",Lt.lineWidth=.25+s(h+51)*.65,Lt.beginPath(),Lt.moveTo(x,y),Lt.quadraticCurveTo(x+E*.6,y+1.6,x+E,y-.47),Lt.stroke()}let Yt=new Kn(At);Yt.colorSpace=Oe,Yt.wrapS=Yt.wrapT=li,Yt.repeat.set(2.2,1.8);let $t=(h,x,y,E)=>P((h.x0+h.x1)*.5,x,(h.z0+h.z1)*.5,h.x1-h.x0,y,h.z1-h.z0,E),Ct=tn.bounds,Bt=tn.pool,Se={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...Se,x1:Bt.x0},{...Se,x0:Bt.x1},{x0:Bt.x0,x1:Bt.x1,z0:Se.z0,z1:Bt.z0},{x0:Bt.x0,x1:Bt.x1,z0:Bt.z1,z1:Se.z1}])$t(h,-.34,.34,ct);te.push(Ct),ft.push(Bt,...tn.lawns);for(let h of tn.lawns)$t(h,-.045,.106,ie);let ke=Wm(i,Bt,Yt,{lit:e}),be=v("#c0b9ab",a,.77),pe=v("#928773",a,.83),jt=v("#a1865f",a,.71,.13),an=v("#8b7c65",a,.89),Te=new Nn(.093,.099,1,16),Yn=new Ii(1,8,6);function ns(h,x,y,E){X(h,x,y,.99,.029,.99,an,0,Te,Math.PI/2),X(h,x,y+E*.021,.027,.03,.023,jt,0,gt);for(let D=0;D<5;D++){let A=D*Math.PI*2/5;X(h+Math.cos(A)*.045,x+Math.sin(A)*.045,y+E*.022,.028,.015,.016,jt,0,Yn,0,A)}}let Pn=new Nn(.071,.109,1,6),Cs=new Nn(.087,.054,1,8);function Re(h,x,y,E,{bridge:D=!1,height:A=.43,finish:N=()=>0}={}){let k=y-h,V=E-x,ot=Math.hypot(k,V);if(ot<.075)return;let ht=-Math.atan2(V,k),wt=k/ot,Vt=V/ot,Pt=D?.5:.65,Qt=Math.max(1,Math.round(ot/Pt)),ee=ot/Qt,ue=(A-.119)/.311,Un=Je=>.119+(Je-.119)*ue;for(let Je=0;Je<Qt;Je++){let ri=(Je+.5)*ee,On=h+ri*wt,mi=x+ri*Vt,Yh=N(On,mi),Zh=D?Math.atan2(N(On+.015,mi)-N(On-.015,mi),.03):0;X(On,Yh+A,mi,ee+(D?.012:.003),.101,.129,be,ht,K,0,Zh),X(On,Yh+A-.067,mi,ee-.009,.035,.109,pe,ht,K,0,Zh),X(On,Yh+.119,mi,ee-.011,.059,.139,J,ht,K,0,Zh);for(let y0 of[-1,1]){let cf=ri+y0*ee*.24,Ka=h+cf*wt,ja=x+cf*Vt,Jh=N(Ka,ja);X(Ka,Jh+Un(.204),ja,.98,.131*ue,.98,be,ht,Pn),X(Ka,Jh+Un(.284),ja,1,.088*ue,1,pe,ht,Cs),P(Ka,Jh+Un(.352),ja,.111,.075*ue,.111,J,ht)}}for(let Je of[0,ot]){let ri=h+Je*wt,On=x+Je*Vt,mi=N(ri,On);P(ri,mi+.096,On,.24,.14,.24,J,ht),P(ri,mi+A*.56,On,.183,A*.76,.183,be,ht),P(ri,mi+A+.032,On,.235,.079,.235,pe,ht),X(ri,mi+A+.113,On,.106,.074,.106,be,ht,gt)}}let we=tn.bridges[0],en=(we.z0+we.z1)/2,xn=we.z1-we.z0;for(let h of[Bt.x0,Bt.x1]){let x=(Bt.z0+Bt.z1)/2,y=Bt.z1-Bt.z0,E=h===Bt.x0?.062:-.062;P(h,-.258,x,.29,.61,y+.13,Mt),P(h,.056,x,.291,.113,y+.18,J),P(h,.118,x,.326,.047,y+.18,pe);for(let[D,A]of[[Bt.z0+.2,we.z0-.43],[we.z1+.39,-10.51],[-9.21,Bt.z1-.21]])Re(h+E,D,h+E,A)}for(let h of[Bt.z0,Bt.z1]){let x=(Bt.x0+Bt.x1)*.5,y=Bt.x1-Bt.x0,E=h===Bt.z0?.073:-.073;P(x,-.258,h,y,.6,.24,Mt),P(x,.057,h,y-.19,.112,.29,J),P(x,.116,h,y-.23,.047,.31,pe),Re(Bt.x0+.24,h+E,Bt.x1-.24,h+E)}It(we,Es);let _n=21,is=(we.x1-we.x0)/_n;for(let h=0;h<_n;h++){let x=we.x0+(h+.5)*is,y=Es(x,en),E=Math.atan2(Es(x+.01,en)-Es(x-.01,en),.02);X(x,y-.209,en,is+.022,.362,xn+.3,Mt,0,K,0,E);for(let D of[we.z0-.155,we.z1+.155])X(x,y-.062,D,is-.013,.173,.129,h%4?J:be,0,K,0,E),X(x,y+.028,D,is+.004,.044,.159,pe,0,K,0,E),h%3===1&&ns(x,y-.033,D+(D>en?.071:-.071),D>en?1:-1)}for(let h of[we.z0-.106,we.z1+.106]){let x=E=>Es(E,en),y=[we.x0+.05,we.x0+1.5,(we.x0+we.x1)*.5,we.x1-1.5,we.x1-.05];Re(y[0],h,y.at(-1),h,{bridge:!0,height:.69,finish:x});for(let E of y.slice(1,-1)){let D=x(E);P(E,D+.379,h,.162,.757,.206,be),P(E,D+.749,h,.224,.098,.253,pe),X(E,D+.831,h,.122,.109,.122,be,0,gt)}}function Ze(h,x,y,E){P(h,-.05,x,y+.6,.42,E+.75,rt),P(h,1.53,x,y,2.7,E,_t);let D=x+E/2+.065;for(let N=-Math.floor(y/2);N<=Math.floor(y/2);N+=2)P(h+N,1.43,D,.15,2.63,.18,b),pt([h+N+.82,D,Math.PI],1.28,1.71,.76,!0);let A=Math.atan2(1.06,E/2);for(let N of[-1,1])X(h,3.34,x+N*E*.26,y+.85,.16,Math.hypot(E/2,1.06)+.65,F,0,K,N*A),P(h,2.83,x+N*(E/2+.35),y+.94,.16,.17,w);P(h,3.91,x,y+.46,.17,.15,w)}let Pa=document.createElement("canvas");Pa.width=512,Pa.height=128;let ii=Pa.getContext("2d");ii.fillStyle="#938e80",ii.fillRect(0,0,512,128),ii.globalAlpha=.38,ii.drawImage(a.image,0,0,512,128),ii.globalAlpha=1;for(let h=0;h<2;h++){let x=h*64,y=h*64;for(let E=-1;E<4;E++){let D=E*128+y;ii.fillStyle=E%3?"#615b5015":"#e0d7b921",ii.fillRect(D,x,128,64),ii.fillStyle="#504b413e",ii.fillRect(D,x,128,2),ii.fillRect(D,x,2,64),ii.fillStyle="#d5cec01f",ii.fillRect(D+2,x,1,64)}}let io=new Kn(Pa);io.colorSpace=Oe,io.wrapS=io.wrapT=li,io.anisotropy=Math.min(8,dn.capabilities.getMaxAnisotropy());let qm=v("#ada99e",io,.94,0,{side:Qe}),La=[],zd=[],Fd=[];function Ym(h,x,y,E){for(let D of[-1,1]){let A=D*.218,N=.035,k=.375,V=y*.5,ot=La.length/3,ht=E?h-V:x-V,wt=ht+y;E?La.push(ht,N,x+A,wt,N,x+A,ht,k,x+A,wt,k,x+A):La.push(h+A,N,ht,h+A,N,wt,h+A,k,ht,h+A,k,wt),zd.push(ht/2.86,0,wt/2.86,0,ht/2.86,1,wt/2.86,1),Fd.push(ot,ot+1,ot+2,ot+2,ot+1,ot+3)}}function Zm(){let h=new je;h.setIndex(Fd),h.setAttribute("position",new fe(La,3)),h.setAttribute("uv",new fe(zd,2)),h.computeVertexNormals();let x=new ve(h,qm);x.receiveShadow=e,i.add(x)}function Od(h,x,y,E){if(y<.08)return;let D=(N,k,V,ot,ht,wt)=>P(h+(E?N:0),k,x+(E?0:N),E?V:ht,ot,E?ht:V,wt);D(0,.202,y,.4,.408,rt),Ym(h,x,y,E),D(0,.415,y,.087,.445,J),D(0,2.38,y,.051,.365,z),D(0,2.528,y+.035,.073,.485,T);for(let N of[-1,1])P(h+(E?0:N*.255),2.581,x+(E?N*.255:0),E?y+.04:.14,.07,E?.14:y+.04,w);let A=Math.floor(y/3.25);for(let N=1;N<=A;N++)D((N/(A+1)-.5)*y,.21,.115,.38,.451,J)}function Ne(h,x,y){let E=(x+y)/2,D=y-x;P(h,1.18,E,.29,2.52,D,_t),Od(h,E,D,!1),P(h,2.52,E,.53,.17,D+.12,F),P(h-.13,2.43,E,.17,.061,D+.1,w)}function Le(h,x,y){let E=(x+y)/2,D=y-x;P(E,1.18,h,D,2.52,.29,_t),Od(E,h,D,!0),P(E,2.52,h,D+.12,.17,.53,F),P(E,2.42,h+.13,D+.1,.058,.17,w)}let so=tn.exits.east,hr=tn.exits.south,ro=tn.exits.north;Ne(Ct.x1+.3,Ct.z0,so.z-1.42),Ne(Ct.x1+.3,so.z+1.42,Ct.z1),Le(Ct.z1-.24,Ct.x0,hr.x-1.42),Le(Ct.z1-.24,hr.x+1.42,Ct.x1+.34),Le(Ct.z0-.23,Ct.x0,ro.x-1.42),Le(Ct.z0-.23,ro.x+1.42,Ct.x1+.34),Ne(Ct.x0+.225,Ct.z0,-14.91),Ne(Ct.x0+.225,-10.97,Ct.z1);function $e(h,x,y,E=!1,D={}){let A=[h,x,y];Xt(A,{outer:!0,open:E,...D});let N=Math.cos(y),k=-Math.sin(y);for(let V of[-1,1])nt(h+V*1.76*N,x+V*1.76*k,4.03);for(let V=-2;V<=2;V++){let ot=V*.22;Y(A,0,4.512-Math.abs(V)*.123,ot,4.31+Math.abs(V)*.14,.122,.277,F)}Y(A,0,4.67,0,4.48,.082,.15,w),Y(A,0,4.09,0,4.1,.15,.916,S)}$e(Ct.x1+.26,so.z,Math.PI/2,!0),$e(hr.x,Ct.z1-.17,0,hr.open,{id:"yardSouth",label:hr.label}),$e(ro.x,Ct.z0-.16,Math.PI,ro.open,{id:"yardNorth",label:ro.label});let Ui=[Ct.x1+.26,so.z,Math.PI/2],Da=v("#a78350",null,.61,.29),Jm=v("#4e382c",o,.69);Y(Ui,0,3.98,-.53,2.038,.78,.145,Jm),Y(Ui,0,3.982,-.61,1.77,.753,.032,bt);for(let h of[3.59,4.37])Y(Ui,0,h,-.608,2.11,.039,.096,Da);for(let h of[-1,1]){let x=h*1.196;Y(Ui,x,3.945,-.57,.246,.63,.089,b),Y(Ui,x,4.31,-.567,.332,.07,.155,Da),Y(Ui,h*1.56,4.22,-.427,.294,.13,.28,S),Y(Ui,h*1.56,4.13,-.431,.225,.06,.237,Da),Y(Ui,h*1.57,3.65,-.396,.401,.12,.27,z)}for(let h=0;h<12;h++){let x=(h-5.5)*.291;Y(Ui,x,4.315,-.654,.093,.083,.05,[S,Da,T][h%3])}let bh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,x,y]of e?bh:[bh[0],bh[3]]){let E=new ma("#ffbb78",y,5.6,2);E.position.set(h,1.71,x),i.add(E),at(h+.38,.012,x,1.24,l,!1,.73,.11)}let $m=new vs(1,1),Km=v("#4e5441",a,.99),jm=v("#5c584c",a,.96);for(let h of tn.trees){for(let x=0;x<7;x++){let y=x*2.399+h.variant*.58,E=.14+s(x+h.variant*27)*.11,D=h.x+Math.cos(y)*E,A=h.z+Math.sin(y)*E;X(D,.038,A,.093+s(x+19)*.043,.071+s(x+10)*.055,.084,x%3?jm:Km,y,$m,.16,.22)}at(h.x,.019,h.z,2.14,l,!1,.67,.34)}function ss(h,x){P(h,.076,x,.39,.14,.38,rt),P(h,.19,x,.36,.15,.35,J),P(h,.29,x,.28,.1,.27,rt),U(h,.79,x,.092,1.11,L),U(h,.362,x,.115,.097,_e),U(h,1.276,x,.121,.092,z),U(h,1.324,x,.15,.063,_e),X(h,1.354,x,.86,.075,.86,L,.26,Et),X(h,1.555,x,.85,.82,.85,he,.26,Nt);for(let y=0;y<6;y++){let E=y*Math.PI/3+.26;U(h+Math.sin(E)*.178,1.56,x+Math.cos(E)*.178,.012,.38,L)}X(h,1.777,x,.96,.092,.96,_e,.26,Et),X(h,1.854,x,1.1,.139,1.1,F,.26,kt),U(h,1.961,x,.051,.075,_e),at(h,.028,x,3.63,c,!0,.77)}for(let[h,x]of tn.posts)ss(h,x);let Ln=mn.bounds,wh=Ln.x1+.19,Eh=Ln.z0-.18,Th=Ln.z1+.18;function Mn(h,x,y,E,D=!1){let A=x===E,N=A?y-h:E-x,k=(h+y)*.5,V=(x+E)*.5;P(k,1.9,V,A?N:.185,3.8,A?.185:N,_t),P(k,.49,V,A?N:.214,.78,A?.214:N,L),P(k,.91,V,A?N:.227,.084,A?.227:N,z);let ot=Math.max(1,Math.floor(N/1.13));if(N>.39)for(let ht=0;ht<ot;ht++)for(let wt of[-.118,.118]){let Vt=((ht+.5)/ot-.5)*N,Pt=N/ot-.091;P(k+(A?Vt:wt),.47,V+(A?wt:Vt),A?Pt:.043,.47,A?.043:Pt,z),P(k+(A?Vt:wt*1.22),.47,V+(A?wt*1.22:Vt),A?Pt-.068:.018,.36,A?.018:Pt-.068,L)}for(let ht of[3.51,3.65,3.87])P(k,ht,V,A?N:.22,.075,A?.22:N,ht===3.65?xe:z);if(!D)for(let[ht,wt]of[[.23,1],[.77,-1]]){let Vt=A?h+N*ht:h,Pt=A?x:x+N*ht,Qt=Math.min(1.05,N*.36);P(Vt,2.035,Pt,A?Qt:.226,1.35,A?.226:Qt,L);let ee=A?[Vt,Pt+.173,Math.PI]:[Vt+.173,Pt,-Math.PI/2],ue=A?[Vt,Pt-.173,0]:[Vt-.173,Pt,Math.PI/2];pt(ee,Qt-.11,1.29,1.39,!0),pt(ue,Qt-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Mn(...h);function Rs(h,x,y,E){let D=k=>Array.from(new Set(h.flatMap(V=>[V[k+"0"],V[k+"1"]]))).sort((V,ot)=>V-ot),A=D("x"),N=D("z");for(let k=1;k<A.length;k++)for(let V=1;V<N.length;V++){let[ot,ht,wt,Vt]=[A[k-1],A[k],N[V-1],N[V]],Pt=(ot+ht)*.5,Qt=(wt+Vt)*.5;h.some(ee=>Ge(ee,Pt,Qt))&&$t({x0:ot,x1:ht,z0:wt,z1:Vt},x,y,E)}}let Bd=mn.approach.slice(0,4);te.push(...mn.approach),Rs(Bd,4.14,.28,L),st(37.22,-12.95,4.017,4.77,2.45,!0),st(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let x=0;x<8;x++){let y=34.55+(h+.5)*1.01,E=-19.12+(x+.5)*1;if(!Bd.some(A=>Ge(A,y,E)))continue;P(y,4,E,1.02,.105,.17,(x+h)%4===0?b:T)}for(let[h,x,y]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])St(h,x,y);te.push(Ln),ft.push(...mn.lawns);for(let h of mn.lawns)$t(h,-.045,.106,ie);Ne(Ln.x0-.16,Ln.z0,-18.8),Ne(Ln.x0-.16,-16.08,Ln.z1),$e(Ln.x0-.13,mn.entries.toCourt.z,Math.PI/2,!0);let oo=mn.exits.east,ao=mn.exits.north,co=mn.exits.south;Ne(wh,Ln.z0,oo.z-1.42),Ne(wh,oo.z+1.42,Ln.z1),Le(Eh,Ln.x0,ao.x-1.42),Le(Eh,ao.x+1.42,Ln.x1+.19),Le(Th,Ln.x0,co.x-1.42),Le(Th,co.x+1.42,Ln.x1+.19),$e(wh,oo.z,Math.PI/2,oo.open),$e(ao.x,Eh,Math.PI,ao.open,{id:"residenceNorth",label:ao.label}),$e(co.x,Th,0,co.open,{id:"residenceSouth",label:co.label}),Ze(47.22,-28.54,8.63,3.71),Ze(60.35,-4.75,6.65,3.66);for(let[h,x]of mn.posts)ss(h,x);let Zn=un.bounds,ur=un.northGate,lo=un.eastGate,Ah=Zn.z0-.18,Ch=Zn.z1+.18,Rh=Zn.x1+.18,Ih=Zn.x0-.15,ho=54.34,kd=52.92,Vd=55.76;te.push(...un.approach),Rs(un.approach,4.18,.24,L),st(ho,-28.05,4.061,5.27,2.67);for(let h of[kd,Vd])Mn(h,-31,h,-24.83);for(let h=0;h<6;h++){let x=-30.61+h*1.03;P(ho,4.03,x,2.91,.132,.179,h%2?T:S)}St(ho,-28.16,18),te.push(Zn),ft.push(...un.lawns);for(let h of un.lawns)$t(h,-.045,.106,ie);Le(Ch,Zn.x0,kd),Le(Ch,Vd,Zn.x1),$e(ho,Ch,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Le(Ah,Zn.x0,ur.x-1.42),Le(Ah,ur.x+1.42,Zn.x1),Ne(Rh,Zn.z0,lo.z-1.42),Ne(Rh,lo.z+1.42,Zn.z1),$e(ur.x,Ah,Math.PI,ur.open,{id:"northCourtNorth",label:ur.label}),$e(Rh,lo.z,Math.PI/2,lo.open,{id:"northCourtEast",label:lo.label});let uo=un.westGate;Ne(Ih,Zn.z0,uo.z-1.42),Ne(Ih,uo.z+1.42,Zn.z1),$e(Ih,uo.z,-Math.PI/2,uo.open,{id:"northCourtWest",label:uo.label});for(let h=0;h<un.arcade.length;h++){let x=un.arcade[h];if(nt(46.1,x,3.81),nt(47.24,x,3.81),un.arcade[h+1]-x<2.1){let y=x+.98;Ot(46.14,y,1.96),P(46.64,4.35,y,1.73,.27,2,L),P(46.64,4.52,y,2.06,.17,2.05,F)}}Ze(47.47,-47.33,8.95,3.92),Ze(60.49,-48.16,8.48,3.89);for(let[h,x]of un.posts)ss(h,x);let Fe=qe.bounds,nn=qe.pond,dr=qe.northGate,Is=qe.eastGate,Ua=qe.entry.x,Gd=52.88,Hd=55.8;te.push(...qe.approach),Rs(qe.approach,4.23,.23,L),st(Ua,-48.46,4.114,6.37,2.63);for(let h of[Gd,Hd])Mn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let x=-50.94+h*1.03;P(Ua,4.07,x,2.87,.135,.178,h%3?T:S)}St(Ua,-48.23,21),Le(Fe.z1+.15,Fe.x0,Gd),Le(Fe.z1+.15,Hd,Fe.x1),$e(Ua,Fe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Le(Fe.z0-.18,Fe.x0,dr.x-1.42),Le(Fe.z0-.18,dr.x+1.42,Fe.x1+.19),Ne(Fe.x1+.18,Fe.z0,Is.z-1.42),Ne(Fe.x1+.18,Is.z+1.42,Fe.z1),Ne(Fe.x0-.16,Fe.z0,Fe.z1),$e(dr.x,Fe.z0-.18,Math.PI,dr.open,{id:"gardenNorth",label:dr.label}),$e(Fe.x1+.18,Is.z,Math.PI/2,Is.open,{id:"gardenEast",label:Is.label});let Ps=new kr;Ps.moveTo(Fe.x0,-Fe.z0),Ps.lineTo(Fe.x1,-Fe.z0),Ps.lineTo(Fe.x1,-Fe.z1),Ps.lineTo(Fe.x0,-Fe.z1),Ps.closePath();let Wd=new qs;Wd.absellipse(nn.x,-nn.z,nn.rx+.08,nn.rz+.08,0,Math.PI*2,!0),Ps.holes.push(Wd);let Xd=new ha(Ps,42),Na=Xd.attributes.uv;for(let h=0;h<Na.count;h++)Na.setXY(h,Na.getX(h)*.12,Na.getY(h)*.12);let za=new ve(Xd,ie);za.rotation.x=-Math.PI*.5,za.position.y=.008,za.receiveShadow=e,i.add(za);let Qm=gh(i,{x:nn.x,z:nn.z,rx:nn.rx+.045,rz:nn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},Yt,{lit:e}),t0=new vs(1,1);for(let[h,x,y]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let E=nn.x+Math.cos(h)*(nn.rx-.22),D=nn.z+Math.sin(h)*(nn.rz-.27);X(E,y*.27-.077,D,x,y*.68,x*.81,h>2&&h<3?rt:J,h,t0,.12,.34)}for(let h=0;h<56;h++){let x=h/56*Math.PI*2,y=(h+1)/56*Math.PI*2,E=nn.x+Math.cos(x)*(nn.rx+.105),D=nn.x+Math.cos(y)*(nn.rx+.105),A=nn.z+Math.sin(x)*(nn.rz+.105),N=nn.z+Math.sin(y)*(nn.rz+.105),k=Math.hypot(D-E,N-A),V=-Math.atan2(N-A,D-E),ot=(E+D)*.5,ht=(A+N)*.5;P(ot,-.163,ht,k+.02,.25,.174,rt,V),P(ot,-.029,ht,k+.009,.132,.197,h%5===0?rt:J,V),P(ot,.043,ht,k+.004,.031,.15,be,V)}let e0=v("#c0bcab",Tt,.94,0,{side:Qe});function qd(h){for(let x of h.paths){let y=[],E=[],D=[];for(let k=0;k<x.length;k++){let[V,ot]=x[k],[ht,wt]=x[Math.max(0,k-1)],[Vt,Pt]=x[Math.min(x.length-1,k+1)],Qt=Math.hypot(Vt-ht,Pt-wt),ee=h.pathHalfWidth;for(let ue of[-1,1]){let Un=V+(Pt-wt)/Qt*ee*ue,Je=ot-(Vt-ht)/Qt*ee*ue;y.push(Un,.026,Je),E.push(Un/4.24,-Je/4.24)}if(k>0){let ue=k*2;D.push(ue-2,ue-1,ue,ue,ue-1,ue+1)}}let A=new je;A.setIndex(D),A.setAttribute("position",new fe(y,3)),A.setAttribute("uv",new fe(E,2)),A.computeVertexNormals();let N=new ve(A,e0);N.receiveShadow=e,i.add(N)}}qd(qe);let Ph=qe.pavilion,Lh=Ph.x,Dh=Ph.z,rs=(h,x,y,E,D)=>{let A=new ve(new Nn(x,y,E,6),D);A.rotation.y=Math.PI/6,A.position.set(Lh,h,Dh),A.castShadow=e,A.receiveShadow=e,i.add(A)};rs(-.04,2.38,2.41,.1,J),rs(.01,2.35,2.39,.06,rt);for(let[h,x]of Ph.columns)nt(h,x);rs(4.24,2.61,2.62,.16,xe),rs(4.38,2.86,2.89,.12,w),rs(4.55,2.98,3.12,.213,F),rs(4.89,2.35,2.98,.49,F),rs(5.34,1.08,2.36,.41,F),rs(5.62,.4,1.08,.22,w),U(Lh,5.88,Dh,.115,.39,tt),St(Lh,Dh,26);for(let[h,x]of qe.lamps)ss(h,x);let Fa=new vs(1,1);for(let[h,x]of qe.rocks.entries())X(x.x,x.h*.34,x.z,x.r,x.h*.67,x.r*.77,h%2?rt:J,h*.86,Fa,.19,.28);Ze(48.05,-75.25,8.8,4),Ze(60.16,-75.14,8.9,3.85);let yn=Gn.bounds,n0=Gn.approach,Ie=Gn.water,si=Gn.bridge,fr=yn.x0-.16,Ls=yn.x1+.18,fo=Is.z;te.push(n0);for(let h of[fo-1.41,fo+1.41])Le(h,Is.x,fr);Ne(fr,yn.z0,fo-1.42),Ne(fr,fo+1.42,yn.z1),$e(fr,fo,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Le(yn.z0-.16,fr,Ls),Le(yn.z1+.16,fr,Ls);let fi=Gn.eastGate;Ne(Ls,yn.z0,fi.z-1.42),Ne(Ls,fi.z+1.42,yn.z1);let Oa=(h,x,y,E)=>P((h+x)/2,-.019,(y+E)/2,x-h,.052,E-y,ie);Oa(yn.x0,Ie.x0,yn.z0,yn.z1),Oa(Ie.x1,yn.x1,yn.z0,yn.z1),Oa(Ie.x0,Ie.x1,yn.z0,Ie.z0),Oa(Ie.x0,Ie.x1,Ie.z1,yn.z1);let i0=gh(i,{x:(Ie.x0+Ie.x1)*.5,z:(Ie.z0+Ie.z1)*.5,rx:(Ie.x1-Ie.x0)*.5,rz:(Ie.z1-Ie.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},Yt,{lit:e});for(let h of[Ie.x0,Ie.x1])for(let[x,y]of[[Ie.z0,si.z0],[si.z1,Ie.z1]]){let E=Math.ceil((y-x)/.76),D=(y-x)/E,A=h===Ie.x0?1:-1;for(let k=0;k<E;k++){let V=x+(k+.5)*D;P(h,-.137,V,.22,.21,D+.005,rt),P(h+A*.025,-.03,V,.215,.164,D-.013,k%4?J:rt),P(h+A*.025,.06,V,.235,.034,D-.006,be)}let N=h+A*.09;Re(N,x+.23,N,x+Math.min(1.63,(y-x)*.41),{height:.38}),Re(N,y-Math.min(1.74,(y-x)*.42),N,y-.24,{height:.38})}for(let h of[Ie.z0,Ie.z1]){let x=(Ie.x0+Ie.x1)*.5;P(x,-.048,h,Ie.x1-Ie.x0,.22,.22,J),P(x,.064,h,Ie.x1-Ie.x0+.1,.035,.23,be),Re(Ie.x0+.13,h,Ie.x1-.13,h,{height:.38})}qd(Gn),It(si,rr);let Ba=(si.z0+si.z1)/2,s0=si.z1-si.z0,Uh=18,Nh=(si.x1-si.x0)/Uh;for(let h=0;h<Uh;h++){let x=si.x0+(h+.5)*Nh,y=rr(x,Ba),E=Math.atan2(rr(x+.01,Ba)-rr(x-.01,Ba),.02);P(x,y-.18,Ba,Nh+.016,.31,s0+.21,rt,0,K,0,E);for(let D of[si.z0-.077,si.z1+.077])P(x,y+.27,D,Nh+.012,.113,.126,J,0,K,0,E),(h%4===0||h===Uh-1)&&P(x,y+.143,D,.123,.36,.15,rt)}for(let[h,x]of Gn.lamps)ss(h,x);for(let[h,x]of Gn.rocks.entries())X(x.x,x.h*.39,x.z,x.r,x.h*.71,x.r*.85,h%2?rt:J,h*.86,Fa,.19,.28);let Fn=or,Jt=Fn.frame;$e(Ls,fi.z,Math.PI/2,fi.open,{id:"eastGardenEast",label:fi.label}),te.push(...Fn.arms);let r0=[{x0:fi.x-.14,x1:Jt.west+.02,z0:Jt.neckNorth-.18,z1:Jt.neckSouth+.2},{x0:Jt.west-.18,x1:Jt.east+.2,z0:Jt.north-.14,z1:Jt.south+.17}];Rs(r0,4.52,.23,L),Mn(fi.x,Jt.neckNorth,Jt.west,Jt.neckNorth),Mn(fi.x,Jt.neckSouth,Jt.west,Jt.neckSouth),Le(Jt.south,Jt.west,Jt.east),Ne(Jt.east,Jt.north,Jt.south);let ka=Jt.south-Jt.north,Va=(Jt.north+Jt.south)/2;P(Jt.east,3.54,Va,.265,1.96,ka,_t),P(Jt.east-.155,3.94,Va,.128,.21,ka,L),P(Jt.east-.18,3.86,Va,.07,.042,ka,se),P(Jt.east-.16,2.77,Va,.08,.102,ka,z);for(let h=0;h<Fn.bays.length;h++){let x=Fn.bays[h];nt(Jt.west,x),h&&Ot(Jt.west,(x+Fn.bays[h-1])/2,x-Fn.bays[h-1]);let y=[Jt.east-.14,x,Math.PI/2];Y(y,0,1.52,.143,1.72,1.79,.154,L),pt(y,1.58,1.27,1.03,!0)}let Ga=Jt.west+.03,o0=[[Jt.north,Jt.neckNorth],[Jt.neckSouth,Jt.south]];for(let[h,x]of o0){if(x-h<.25)continue;let y=(h+x)*.5,E=x-h;P(Ga,.143,y,.38,.28,E,rt),P(Ga,.8,y,.225,.129,E,z),P(Ga,.34,y,.19,.09,E,L);let D=Math.floor(E/.47);for(let A=0;A<D;A++)P(Ga,.57,h+(A+.5)*E/D,.1,.46,.104,A%5===0?b:z)}for(let h=0;h<15;h++){let x=Jt.north+.54+h*1.22;P(Jt.center,4.21,x,3.54,.15,.143,h%3?T:S)}for(let[h,x]of Fn.lanterns.entries())St(Jt.center,x,31+h);St(91.37,fi.z,30);let zh=Jt.south-Jt.north+.52,Ha=(Jt.north+Jt.south)/2;for(let h of[-1,1]){let x=Jt.center+h*1.03;X(x,4.91,Ha,2.24,.19,zh,F,0,K,0,-h*.345),P(Jt.center+h*2.087,4.57,Ha,.108,.13,zh+.07,w),P(91.91,4.64,fi.z+h*1.72,4.95,.15,.16,F)}P(Jt.center,5.25,Ha,.198,.16,zh+.2,w),st(Jt.center,Ha,4.343,Jt.south-Jt.north-.49,Jt.east-Jt.west-.19),Le(Jt.north,Jt.west-.05,Fn.end.x-1.42),Le(Jt.north,Fn.end.x+1.42,Jt.east+.05),$e(Fn.end.x,Fn.end.z,Math.PI,Fn.end.open,{id:"sideGalleryNorth",label:Fn.end.label}),P(92.1,-.07,-74.7,5.32,.14,14.95,ie),Ne(Ls,Jt.north,yn.z0-.16),Le(Jt.north,Ls,Jt.west-.04),Ze(106.6,-86.86,7.4,4.1);function Wa(h,x,{room:y=!1,id:E,label:D}={}){for(let[A,N,k,V,ot]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ht=x.filter(Pt=>Pt.side===A).sort((Pt,Qt)=>Pt.axis-Qt.axis),wt=(Pt,Qt)=>{if(!(Qt-Pt<.025))if(y){ot==="z"?Mn(Pt,N,Qt,N):Mn(N,Pt,N,Qt);let ee=ot==="z",ue=(Pt+Qt)*.5;P(ee?ue:N,3.98,ee?N:ue,ee?Qt-Pt:.204,.4,ee?.204:Qt-Pt,L),P(ee?ue:N,4.11,ee?N:ue,ee?Qt-Pt:.234,.046,ee?.234:Qt-Pt,se)}else ot==="z"?Le(N,Pt,Qt):Ne(N,Pt,Qt)},Vt=k;for(let Pt of ht){wt(Vt,Math.max(k,Pt.axis-1.42)),Vt=Pt.axis+1.42;let Qt=ot==="z"?Pt.axis:N,ee=ot==="z"?N:Pt.axis,ue=A==="n"?Math.PI:A==="s"?0:A==="e"?Math.PI/2:-Math.PI/2;Pt.skip||$e(Qt,ee,ue,Pt.open,{id:y?E:E&&`${E}:${A}:${Pt.axis}`,label:Pt.label||D,requires:Pt.requires})}wt(Vt,V)}}function Yd(h){te.push(...h.arms),Rs(h.arms,4.32,.22,L);let x=[...new Set(h.arms.flatMap(k=>[k.x0,k.x1]))].sort((k,V)=>k-V),y=[...new Set(h.arms.flatMap(k=>[k.z0,k.z1]))].sort((k,V)=>k-V),E=(k,V)=>h.arms.some(ot=>k>ot.x0&&k<ot.x1&&V>ot.z0&&V<ot.z1),D=(k,V,ot)=>[0,h.line.length-1].some(ht=>{let[wt,Vt]=h.line[ht],[Pt,Qt]=h.line[ht?ht-1:1];return ot==="z"?Pt===wt&&Math.abs(V-Vt)<.6&&Math.abs(k-wt)<=h.w:Qt===Vt&&Math.abs(k-wt)<.6&&Math.abs(V-Vt)<=h.w}),A=(k,V,ot)=>{if(D((V+ot)/2,k,"z"))return;let ht=Math.ceil((ot-V)/4.3);for(let wt=0;wt<ht;wt++)Mn(V+(ot-V)*wt/ht,k,V+(ot-V)*(wt+1)/ht,k)},N=(k,V,ot)=>{if(D(k,(V+ot)/2,"x"))return;let ht=Math.ceil((ot-V)/4.3);for(let wt=0;wt<ht;wt++)Mn(k,V+(ot-V)*wt/ht,k,V+(ot-V)*(wt+1)/ht)};for(let k of x)for(let V=1;V<y.length;V++){let ot=y[V-1],ht=y[V],wt=(ot+ht)/2;E(k-.008,wt)!==E(k+.008,wt)&&N(k,ot,ht)}for(let k of y)for(let V=1;V<x.length;V++){let ot=x[V-1],ht=x[V],wt=(ot+ht)/2;E(wt,k-.008)!==E(wt,k+.008)&&A(k,ot,ht)}for(let k=1;k<h.line.length;k++){let[V,ot]=h.line[k-1],[ht,wt]=h.line[k],Vt=Math.hypot(V-ht,ot-wt),Pt=Math.max(1,Math.floor(Vt/1.3));for(let ee=0;ee<Pt;ee++){let ue=(ee+.5)/Pt,Un=V+(ht-V)*ue,Je=ot+(wt-ot)*ue;P(Un,4.14,Je,V===ht?h.w*2+.12:.17,.14,V===ht?.17:h.w*2+.12,ee%3===0?S:T)}Vt>1.4&&st((V+ht)/2,(ot+wt)/2,4.192,Vt-.39,h.w*2-.21,V!==ht);let Qt=Math.max(1,Math.floor(Vt/5.6));for(let ee=0;ee<Qt;ee++){let ue=(ee+.5)/Qt;St(V+(ht-V)*ue,ot+(wt-ot)*ue,40+k+ee)}}}let Zd=v("#53624f",o,.83),Jd=v("#765354",o,.87),a0=v("#aa865f",o,.91);function Fh(h){let{x,z:y,w:E,d:D,kind:A}=h;if(A==="bookWall"){P(x,1.05,y,E,1.98,.081,L);for(let N of[-1,0,1])P(x+N*(E*.5-.056),1.01,y,.114,2,D+.06,z);for(let N of[.21,.59,1,1.43,1.89])if(P(x,N,y,E,.071,D+.16,z),N<1.6)for(let k=0;k<11;k++){let V=x-E*.435+k*E*.086,ot=.165+k*7%5*.021;P(V,N+.04+ot*.5,y+D*.13,.16+k%4*.025,ot,D*.7,[He,j,z,S][(k+Math.round(N*8))%4])}}else if(A==="rack"){P(x,1.08,y,E,.16,D,L),P(x,2.01,y,E+.12,.14,D+.1,z);for(let N of[-1,1])P(x,1.02,y+N*(D-.11)*.5,E,2.03,.12,L);for(let N of[.23,.61,1.05,1.51])P(x,N,y,E,.072,D,z);for(let N=0;N<8;N++){let k=y-D*.36+N*D*.103;P(x,.84+N%2*.025,k,E*.68,.32,.115,[He,S,z][N%3]),P(x,1.27+N%3*.035,k,E*.6,.29,.135,[He,j,z][N%3])}}else if(A==="chest")P(x,.33,y,E,.64,D,L),P(x,.68,y,E+.07,.11,D+.07,z),P(x,.41,y+D*.52,E*.16,.12,.038,tt);else if(A==="bed"){P(x,.23,y,E,.39,D,L),P(x,.46,y,E-.19,.2,D-.17,Zd),P(x-.55,.6,y+.03,E*.64,.12,D*.83,Jd);for(let N of[-1,1])for(let k of[-1,1])P(x+N*(E*.5-.07),1.25,y+k*(D*.5-.07),.13,2.5,.13,z);P(x,2.49,y,E+.13,.14,D+.13,z),P(x-E*.46,1.49,y,.08,1.81,D-.02,Zt)}else if(A==="screen"){P(x,.12,y,E+.2,.19,D+.23,L),P(x,1.06,y,E,1.65,D,z);for(let N=-1;N<=1;N++)pt([x+N*E/3,y+D*.55,Math.PI],E/3-.17,1.25,.44,!0)}else{let N=A==="bench"?.46:.76;P(x,N,y,E+.065,.12,D+.065,z);for(let k of[-1,1])for(let V of[-1,1])P(x+k*E*.37,N*.48,y+V*D*.34,.13,N*.98,.13,L);A==="table"&&(P(x+.37,N+.086,y+.04,.73,.041,.33,He),P(x-.67,N+.095,y-.053,.26,.115,.23,et))}}function c0(h){let x=h.bounds,y=(x.x0+x.x1)/2,E=(x.z0+x.z1)/2,D=x.x1-x.x0,A=x.z1-x.z0;Wa(x,[h.door],{room:!0,id:h.id,label:h.label}),P(y,4.28,E,D+.66,.28,A+.51,L),P(y,4.41,E,D+.98,.16,A+.83,S);for(let N of[-1,1]){let k=(A+1.16)*.5;X(y,4.93,E+N*k*.48,D+1.36,.19,k+.24,F,0,K,N*.26,0),P(y,4.56,E+N*(k+.08),D+1.44,.14,.12,w)}P(y,5.29,E,D+1.53,.145,.16,w),st(y,E,4.123,D-.57,A-.4,!0);for(let N=x.x0+.95;N<x.x1-.4;N+=1.36)P(N,4.03,E,.145,.15,A+.3,T);for(let N of[y-D*.23,y+D*.23])St(N,E,Math.round(N)%31);if(h.style!=="guard"){let N=h.style==="private"||h.style==="reading"?Zd:Jd;P(y,.004,E,D*.53,.032,A*.54,a0),P(y,.018,E,D*.53-.2,.022,A*.54-.2,N)}for(let N of h.furniture)Fh(N)}for(let h of hh.links)Yd(h);for(let h of hh.courts){let x=h.bounds;te.push(x),ft.push(...h.lawns);for(let y of h.lawns)$t(y,-.045,.106,ie);Wa(x,h.gates,{id:h.id});for(let[y,E]of h.lamps)ss(y,E);for(let y of h.rooms)c0(y)}let Ae=As,Oh=v("#564739",a,.91),l0=v("#6d554b",o,.83);function h0(){te.push(...Ae.arms),Rs(Ae.arms,4.33,.231,L);let h=[];for(let A of Ae.arms)h.push({x0:A.x0-11.1,x1:A.x1+11.1,z0:A.z0-9.4,z1:A.z1+9.4});Rs(h,-.188,.164,Oh),Le(-30.63,120.4,232.3),Le(-10.35,120.4,234),Ne(234,-81.4,-30.6),Ne(255.12,-80.4,-30.4),Ne(120.41,-29.6,-24.8),Le(-41.12,97.32,114.3),Ze(132.03,-33.95,9.12,4.85),Ze(154.7,-34.86,12.5,5.1),Ze(187.14,-34.7,11.8,5),Ze(218.83,-7.42,12.1,4.9),Ze(260.96,-58.63,9.5,4.9),Ze(228.4,-69.3,10.3,5.5);let x=[...new Set(Ae.arms.flatMap(A=>[A.x0,A.x1]))].sort((A,N)=>A-N),y=[...new Set(Ae.arms.flatMap(A=>[A.z0,A.z1]))].sort((A,N)=>A-N),E=(A,N)=>Ae.arms.some(k=>A>k.x0&&A<k.x1&&N>k.z0&&N<k.z1);function D(A,N,k,V){let ot=N-A,ht=(A+N)*.5;if(ot<.015||!V&&Math.abs(k-Ae.line[0][0])<.52&&Math.abs(ht-Ae.line[0][1])<=Ae.w||V&&Math.abs(k-Ae.line.at(-1)[1])<.62&&Math.abs(ht-Ae.line.at(-1)[0])<=Ae.w)return;P(V?ht:k,.68,V?k:ht,V?ot:.2,1.37,V?.2:ot,_t),P(V?ht:k,.158,V?k:ht,V?ot:.3,.3,V?.3:ot,Oh),P(V?ht:k,1.376,V?k:ht,V?ot:.33,.12,V?.33:ot,be);let wt=Math.max(1,Math.ceil(ot/3.62)),Vt=ot/wt;for(let Pt=0;Pt<wt;Pt++){let Qt=A+(Pt+.5)*Vt,ee=V?Qt:k,ue=V?k:Qt;P(ee,.21,ue,.34,.34,.35,J),U(ee,2.07,ue,.132,3.54,b),P(ee,3.96,ue,.47,.23,.47,l0),P(ee,4.103,ue,.53,.105,.52,S)}P(V?ht:k,4.09,V?k:ht,V?ot:.24,.23,V?.24:ot,z),P(V?ht:k,4.263,V?k:ht,V?ot+.07:.52,.112,V?.52:ot+.07,F)}for(let A of x)for(let N=1;N<y.length;N++){let k=y[N-1],V=y[N],ot=(k+V)*.5;E(A-.008,ot)!==E(A+.008,ot)&&D(k,V,A,!1)}for(let A of y)for(let N=1;N<x.length;N++){let k=x[N-1],V=x[N],ot=(k+V)*.5;E(ot,A-.008)!==E(ot,A+.008)&&D(k,V,A,!0)}for(let A=1;A<Ae.line.length;A++){let[N,k]=Ae.line[A-1],[V,ot]=Ae.line[A],ht=Math.hypot(V-N,ot-k),wt=Math.max(1,Math.ceil(ht/2.42));for(let Pt=0;Pt<wt;Pt++){let Qt=(Pt+.5)/wt,ee=N+(V-N)*Qt,ue=k+(ot-k)*Qt;P(ee,4.16,ue,N===V?Ae.w*2+.18:.128,.133,N===V?.128:Ae.w*2+.18,Pt%3?T:S)}let Vt=Math.max(1,Math.round(ht/8.1));for(let Pt=0;Pt<Vt;Pt++){let Qt=(Pt+.5)/Vt;St(N+(V-N)*Qt,k+(ot-k)*Qt,60+A*7+Pt)}}for(let A of Ae.gates.filter(N=>N.id==="cross"||N.id==="screen")){A.axis==="x"?(Ne(A.x,A.z-Ae.w,A.z-1.42),Ne(A.x,A.z+1.42,A.z+Ae.w)):(Le(A.z,A.x-Ae.w,A.x-1.42),Le(A.z,A.x+1.42,A.x+Ae.w)),$e(A.x,A.z,A.axis==="x"?Math.PI/2:Math.PI,!0);let N=[A.x,A.z,A.axis==="x"?Math.PI/2:Math.PI];Y(N,0,3.94,-.49,1.87,.3,.103,L),Y(N,0,3.78,-.56,1.91,.039,.096,se)}}function u0(){let h=Ae.court,x=Ae.room,y=Ae.gallery,E=Ae.threshold;te.push(h,y),ft.push(...Ae.lawns);for(let ht of Ae.lawns)$t(ht,-.045,.106,ie);Wa(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Ae.courtyardEntry,open:!0},{side:"e",axis:eo.line[0][1],open:!0}]);for(let[ht,wt]of Ae.posts)ss(ht,wt);for(let ht of[y.x0,y.x1])Mn(ht,y.z0,ht,h.z0,!0);let D=(y.x0+y.x1)*.5,A=y.x1-y.x0,N=(x.z0+h.z0)*.5,k=h.z0-x.z0;Mn(y.x0,x.z0,y.x1,x.z0,!0),Mn(y.x0,x.z0,y.x0,y.z0,!0),Mn(y.x1,x.z0,y.x1,y.z0,!0);for(let ht of Ae.adjacentRooms)Mn(ht.bounds.x1,x.z0,ht.bounds.x1,y.z0,!0);let V=[...Ae.adjacentRooms,{id:"shinRoom",x:E,bounds:x}],ot=y.x0;for(let ht of V){Mn(ot,y.z0,ht.x-1.42,y.z0,!0);let wt=ht.id==="shinRoom";$e(ht.x,y.z0,0,!1,{id:ht.id,label:wt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ot=ht.x+1.42}Mn(ot,y.z0,y.x1,y.z0,!0);for(let ht of[x.z0,y.z0,h.z0])P(D,3.97,ht,A+.075,.43,.186,L),P(D,4.105,ht,A+.11,.051,.23,T);P(D,4.28,N,A+.45,.251,k+.43,L);for(let ht of[-1,1])X(D,4.86,N+ht*k*.26,A+.8,.154,k*.547+.33,F,0,K,ht*.275,0);P(D,5.25,N,A+.9,.138,.146,w),st(D,-105.6,4.11,A-.35,2.54,!0);for(let ht of[243.68,249.4,254.48])St(ht,-105.67,Math.round(ht))}function d0(){let h=eo,x=h.bounds,[y]=h.line.at(-1);Yd(h),te.push(x),ft.push(...h.lawns),Wa(x,[{side:"s",axis:y,open:!0},{side:"e",axis:h.closedEast.z,open:!1,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"}],{id:"waitingCourt"});for(let A of h.lawns)$t(A,-.045,.106,ie);for(let[A,N]of h.lamps)ss(A,N);for(let[A,N]of h.pillars)nt(A,N,3.54);let E=h.hall;te.push({x0:E.x-E.w/2,x1:E.x+E.w/2,z0:E.z-E.d/2,z1:E.z+E.d/2});for(let A of[-1,1]){let N=E.z+A*E.d*.47;Ot(E.x,N,E.w,!0),P(E.x,3.82,N,E.w+.32,.13,.2,xe),P(E.x,3.93,N,E.w+.45,.094,.24,S),X(E.x,4.52,E.z+A*E.d*.245,E.w+.82,.154,E.d*.525,F,0,K,A*.275,0),P(E.x,4.1,E.z+A*E.d*.515,E.w+.96,.102,.164,w)}P(E.x,4.99,E.z,E.w+1,.157,.184,w),P(E.x,4.16,E.z,E.w,.183,E.d,L),st(E.x,E.z,4.014,E.w-.34,E.d-.26,!0);for(let[A,N]of[[266.04,-128.88],[274.19,-128.88]])St(A,N,Math.round(A));for(let A of h.benches)Fh({...A,kind:"bench"});Fh({...h.screen,kind:"screen"});for(let[A,N,k,V]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])X(A,V*.24,N,k,V*.61,k*.74,J,.72,Fa,.18,.24);Ze(265.61,-140.97,7.68,3.89),$t({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Oh)}h0(),u0(),d0(),Gt(),Zm();let f0=zt.length,$d=[],p0=Ef({box:P,block:X,cyl:U,meshPaving:vt,surface:v,stone:a,wood:o,meadowMap:Me,waterMap:Yt,boxG:K,sphere:gt,shutGate:$e,guardModel:no,red:b,plinth:rt,pavingMat:Ft,scene:i,addGardenPondLife:gh,fullTrees:$d,rockShape:Fa}),Bh=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>v(h,null,1)),m0=new vs(1,1),Kd=B.clone();function po(h,x,y){O.push([h,x,y]),U(h,1.2,x,.115,2.64,Kd);for(let E=0;E<6;E++){let D=E*2.39+y,A=h+Math.cos(D)*(.75+.43*s(E+10)),N=x+Math.sin(D)*(.59+.45*s(E+117)),k=2.42+s(E+1)*1.25,V=new q(h,1.66+s(E+35)*.7,x),ot=new q(A,k,N),ht=ot.clone().sub(V),wt=new ve(mt,B);wt.position.copy(V.clone().addScaledVector(ht,.5)),wt.scale.set(.047,ht.length(),.047),wt.quaternion.setFromUnitVectors(new q(0,1,0),ht.normalize()),i.add(wt),Z.push(wt);for(let Vt=0;Vt<20;Vt++){let Pt=Vt*2.39,Qt=.22+s(Vt+E*37+y*9)*.58,ee=A+Math.sin(Pt)*Qt,ue=N+Math.cos(Pt)*Qt,Un=k+s(Vt+72+E*59)*.62-.29;X(ee,Un,ue,.22+s(Vt+52)*.28,.16+s(Vt+73)*.2,.26+s(Vt+624)*.16,Bh[(y+E+Vt)%Bh.length],Pt,m0)}}}po(92.11,-73.72,1),po(92.04,-79.24,2),po(5.54,4.9,0),po(5.67,-3,1);for(let h of[...tn.trees,...mn.trees,...un.trees,...qe.trees,...Gn.trees,...hh.courts.flatMap(x=>x.trees),...As.trees,...eo.trees])po(h.x,h.z,h.variant);for(let[h,x]of[[5.49,-3],[5.54,4.9]])P(h,-.11,x,1.88,.18,1.63,rt),P(h,-.016,x,1.6,.07,1.35,j);i.add(new pa("#b8bfd5","#755641",1.21),new xa("#c4aa8d",.25));let Ni=new bs("#a3bedf",1.08);if(Ni.position.set(5,12,2),Ni.target.position.set(0,0,-3),i.add(Ni,Ni.target),e){Ni.castShadow=!0;let h=Ni.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Ni.shadow.mapSize.set(1024,1024),Ni.shadow.bias=-15e-5,Ni.shadow.normalBias=.026,dn.shadowMap.autoUpdate=!1,dn.shadowMap.needsUpdate=!0}let jd=new bs("#ffc284",1.06);jd.position.set(-5,5,9),i.add(jd);let Xa=new bs("#ebd5af",0);Xa.position.set(-5,12,6),i.add(Xa);let Qd=new bs("#ffad62",.53);Qd.position.set(1,2,-14),i.add(Qd);let qa=new Map;for(let h=0;h<zt.length;h++){let x=zt[h];x.newGround=h>=f0;let y=x.newGround?Math.floor(x.x/68)+","+Math.floor(x.z/68):"original",E=x.g.id+"-"+x.m.id+"-"+y;qa.has(E)||qa.set(E,[]),qa.get(E).push(x)}let mo=new cn;for(let h of qa.values()){let x=new Fr(h[0].g,h[0].m,h.length);h.forEach((y,E)=>{mo.position.set(y.x,y.y,y.z),mo.rotation.set(y.rx,y.rot,y.rz,h[0].newGround?"YXZ":"XYZ"),mo.scale.set(y.w,y.h,y.d),mo.updateMatrix(),x.setMatrixAt(E,mo.matrix)}),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x),e&&(x.castShadow=x.material!==ct&&x.material!==Wt&&x.material!==Ft,x.receiveShadow=!0),(Bh.includes(x.material)||x.material===Kd)&&it.push(x)}let kh=[];u.load("textures/pine.webp",h=>{h.colorSpace=Oe,h.anisotropy=Math.min(5,dn.capabilities.getMaxAnisotropy());let x=new hi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:Qe,toneMapped:!1});for(let[y,E,D]of O){let A=3.63+D%3*.22,N=h.image.width/h.image.height,k=new ve(ut,x);k.position.set(y,A*.5-.045,E),k.scale.set(A*N*(D%2?-1:1),A,1),i.add(k),kh.push(k)}for(let[y,E,D,A]of $d){let N=new ve(ut,x);N.position.set(y,D*.5-.053,E),N.scale.set(D*(h.image.width/h.image.height)*(A%2?-1:1),D,1),i.add(N),kh.push(N)}for(let y of[...it,...Z])y.visible=!1;f()},void 0,()=>{}),yh(),i.updateMatrixWorld(!0);let{x:ae,z:oe,yaw:Dn}=Ra.route.spawn,go=-.037,Ds=!1,xo=0,_o=0,yo=0,wi=null,pr=null,Vh=!1,tf=0,vo=window.PTASHKA_PROGRESS,Us=new URLSearchParams(location.search),Gh=vo?.read(),Ya=Us.get("preview")==="patrol"||Us.get("preview")==="ring";if(Ya&&(ae=208,oe=-394.5,Dn=0),Us.get("preview")==="ring"&&(ae=20,oe=491,Dn=Math.PI),!Ya&&Us.get("start")==="umen"&&(ae=162,oe=514,Dn=0),!Ya&&Us.get("from")!=="cabinet"&&(Us.get("resume")==="1"||Gh?.active==="walk")){let h=Gh?.walk,x=!!h&&(h.layer==="wall"||h.layer==null&&uf(h.x,h.z))&&Fi(h.x,h.z)!==null,y=h&&(Lm(h)||(mh(h.x,h.z,x)?h:Bm(h.x,h.z,Bt)));y&&mh(y.x,y.z,y===h&&x)&&(ae=y.x,oe=y.z,Ds=y===h&&x,Dn=y.yaw??h.yaw,go=Math.max(-.62,Math.min(.59,y.pitch??h.pitch)))}let Za=!1,Ja=0,ef="";function mr(h=!1){if(Ya)return;let x={x:+ae.toFixed(5),z:+oe.toFixed(5),yaw:+Math.atan2(Math.sin(Dn),Math.cos(Dn)).toFixed(5),pitch:+go.toFixed(5),layer:Ds?"wall":"ground",label:gn("place").textContent},y=JSON.stringify(x);!h&&(!Za||ef===y)||vo?.save("walk",x,{claim:h})&&(ef=y,Za=!0)}function Hh(h){for(let x of re)x.access=zm(x.gate,h)}Hh(Gh),addEventListener("storage",h=>{(h.key===vo?.key||h.key===null)&&Hh(vo?.read())}),addEventListener("pageshow",()=>Hh(vo?.read())),Ia(ae,oe,0,!0),ti.dataset.doorLayout=JSON.stringify(re.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let g0=1.67,pi=new Set,Wh=new Ut,os=new Ut,gr=new Ut,nf=new Ut,Xh=()=>gn("controls").classList.add("faded"),x0=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function sf(){Vh&&(mr(),location.assign(Ra.portals.cabinetDoor.href))}addEventListener("pagehide",()=>mr()),addEventListener("keydown",h=>{lr.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&sf(),x0.includes(h.code)&&(h.preventDefault(),pi.add(h.code),Xh()))}),addEventListener("keyup",h=>pi.delete(h.code));let $a=()=>{pi.clear(),gr.set(0,0),wi=null,pr=null,xo=_o=0,ei.style.setProperty("--jx","0px"),ei.style.setProperty("--jy","0px"),ts.classList.remove("grabbing")};addEventListener("blur",()=>{mr(),$a()}),document.addEventListener("visibilitychange",()=>{yo=0,document.hidden&&(mr(),$a())}),ts.addEventListener("pointerdown",h=>{h.button!==0||wi||(wi={id:h.pointerId,x:h.clientX,y:h.clientY},ts.setPointerCapture(h.pointerId),ts.classList.add("grabbing"),Xh())}),ts.addEventListener("pointermove",h=>{wi?.id===h.pointerId&&(Dn-=(h.clientX-wi.x)*.0046,go=Math.max(-.62,Math.min(.59,go-(h.clientY-wi.y)*.00385)),wi.x=h.clientX,wi.y=h.clientY)});let _0=h=>{wi?.id===h.pointerId&&(wi=null,ts.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])ts.addEventListener(h,_0);function rf(h){let x=ei.getBoundingClientRect(),y=x.width*.335,E=(h.clientX-(x.left+x.width*.5))/y,D=(h.clientY-(x.top+x.height*.5))/y,A=Math.hypot(E,D);A>1&&(E/=A,D/=A);let N=.13,k=Math.min(1,A);if(k<N)xo=_o=0;else{let V=(k-N)/(k*(1-N));xo=E*V,_o=D*V}ei.style.setProperty("--jx",E*y+"px"),ei.style.setProperty("--jy",D*y+"px")}ei.addEventListener("pointerdown",h=>{pr===null&&(pr=h.pointerId,ei.setPointerCapture(h.pointerId),rf(h),Xh())}),ei.addEventListener("pointermove",h=>{pr===h.pointerId&&rf(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])ei.addEventListener(h,x=>{pr===x.pointerId&&(pr=null,xo=_o=0,ei.style.setProperty("--jx","0px"),ei.style.setProperty("--jy","0px"))});Xm.onclick=sf,gn("help").onclick=()=>{$a(),lr.showModal()},gn("close").onclick=()=>lr.close(),lr.addEventListener("click",h=>{h.target===lr&&lr.close()});let qh="",zi=null;function of(){let h=Ra.portals.cabinetDoor;Vh=Math.hypot(ae-h.at[0],oe-h.at[2])<2.1&&(Math.cos(Dn)<-.22||oe>8.38);let y=Ca(ae,oe)||uh(ae,oe)||(ae>89.21?ch(ae,oe):null)||(ae>64.38?ah(ae,oe):null)||(oe<-44.28?oh(ae,oe):null)||(oe<-24.62?rh(ae,oe):null)||(ae>34.54?sh(ae,oe):null),E=y||(ae>10.23?Ud(ae,oe):null),D=Math.abs(ae)<2.06&&oe>=-15.15&&oe<=9.44||ae>=-2.05&&ae<=10.25&&oe>=-15.05&&oe<=-10.95;zi=!E&&!D?rc(ae,oe,!1,Ds):null,zi&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,Xa.intensity=.84):!zi&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,Xa.intensity=0);let A=zi?.id||(As.labels[y?.id]||Ld[y?.id]?y.id:y?.id==="sideGallery"?"sideGallery":y?.id==="eastGardenPassage"?"eastGardenPassage":y?.id==="eastGarden"?y.surface==="bridge"?"eastGardenBridge":"eastGarden":y?.id==="gardenPassage"?"gardenPassage":y?.id==="gardenPavilion"?"gardenPavilion":y?.id==="garden"?"garden":y?.id==="northPassage"?"northPassage":y?.id==="privateCourt"?"privateCourt":y?.id==="eastPassage"?"eastPassage":y?.id==="residence"?"residence":E?.surface==="bridge"?"bridge":E?.surface==="grass"?"lawn":E?"courtyard":ae>8.04?"gate":ae>1.92||oe<-10.9?"turn":oe>6.1?"cabinet":"gallery");qh!==A&&(qh=A,gn("place").textContent=zi?.label||{...As.labels,...Ld,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[qh]),Xm.hidden=!Vh;let N=re.filter(V=>V.access==="open"?ph(ae,oe,V.gate,V.waiting).near:Math.hypot(ae-V.gate.x,oe-V.gate.z)<2.1).sort((V,ot)=>Math.hypot(ae-V.gate.x,oe-V.gate.z)-Math.hypot(ae-ot.gate.x,oe-ot.gate.z))[0],k=A==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":N?N.gate.label+(N.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":N.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":N.access==="portal"?"":N.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):A==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":A==="courtyard"&&ae>33.37&&Math.abs(oe-so.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":A==="privateCourt"&&oe<-43&&Math.abs(ae-ur.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":A==="garden"&&oe<-70.3&&Math.abs(ae-dr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":A==="eastGarden"&&ae>88.1&&Math.abs(oe-fi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":A==="sideGallery"&&oe<Fn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":A==="residence"&&oe<-23.45&&Math.abs(ae-ho)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":A==="residence"&&ae>60.1&&Math.abs(oe-oo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":A==="courtyard"&&oe>-5.68&&Math.abs(ae-hr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";ti.dataset.surface=zi?.surface||E?.surface||"stone",ti.dataset.district=zi?.id||(A==="eastGardenBridge"?A:y?.id||""),ti.dataset.groundsZone=zi?.zone||"",ti.dataset.groundsLabel=zi?.label||"",ti.dataset.routeDoors=JSON.stringify(re.map(V=>[V.gate.id,+V.open.toFixed(3),V.guards.length,V.access])),k!==Nd.textContent&&(Nd.textContent=k,Nd.hidden=!k)}function af(h){if(requestAnimationFrame(af),document.hidden){yo=0;return}let x=yo?Math.min((h-yo)/1e3,.12):0;if(yo=h,!lr.open){Dn+=(Number(pi.has("ArrowLeft"))-Number(pi.has("ArrowRight")))*x*1.68;let E=Number(pi.has("KeyW")||pi.has("ArrowUp"))-Number(pi.has("KeyS")||pi.has("ArrowDown"))-_o,D=Number(pi.has("KeyD"))-Number(pi.has("KeyA"))+xo;os.set(D,E),os.lengthSq()>1&&os.normalize(),Wh.set(-Math.sin(Dn),-Math.cos(Dn)),nf.set(Wh.x*os.y+Math.cos(Dn)*os.x,Wh.y*os.y-Math.sin(Dn)*os.x).multiplyScalar(3),Ia(ae,oe,x);let A=Math.max(1,Math.ceil(x/.016)),N=x/A,k=1-Math.exp(-N/(os.lengthSq()>.001?.085:.05));for(let V=0;V<A;V++){gr.lerp(nf,k),gr.lengthSq()<2e-5&&gr.set(0,0);let[ot,ht,wt]=Nm(ae,oe,gr.x*N,gr.y*N,Sh,Ds);ae=ot,oe=ht,Ds=wt}if(t.position.set(ae,g0+Um(ae,oe,Ds),oe),t.rotation.set(go,Dn,0,"YXZ"),h>tf)if(tf=h+90,of(),ti.dataset.position=[ae,oe,Dn].map(V=>V.toFixed(3)).join(","),ti.dataset.eyeHeight=t.position.y.toFixed(3),ti.dataset.walkLayer=Ds?"wall":"ground",!Za&&Ja===0){if(mr(!0),Ja=h+800,Za&&Us.get("from")==="cabinet"){let V=new URL(location.href);V.searchParams.delete("from"),history.replaceState(null,"",V)}}else h>=Ja&&(Ja=h+800,mr())}for(let E of kh)E.rotation.y=Math.atan2(t.position.x-E.position.x,t.position.z-E.position.z);for(let[E,D,A]of C){let N=xh?0:Math.sin(h*.0029+D)*.01+Math.sin(h*.0057+D)*.005;A?(E.quaternion.copy(t.quaternion),E.material.opacity=.24+N):E.material.emissiveIntensity=1.75+N}let y=xh?null:h;ke(y),Qm(y,ae,oe),i0(y,ae,oe);for(let E of p0)E(y,ae,oe);xh||(Yt.offset.x=h*7e-6%1,Yt.offset.y=h*11e-6%1),dn.render(i,t)}ts.addEventListener("webglcontextlost",h=>{h.preventDefault(),$a(),gn("unsupported").hidden=!1},{once:!0}),of(),requestAnimationFrame(af)}})();
