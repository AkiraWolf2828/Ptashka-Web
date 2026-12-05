(()=>{var rc=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),fi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var uf=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Qh=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?rc(t,r,e,o):rc(r,t,o,e)},tu=uf.map(i=>({...i,b:Qh(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),df=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:rc(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Io=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=uf.find(r=>r.id===i);return{...s,t,id:e,label:n,run:Qh(s,t-1.94,t+1.94,3.74,23.74),landing:Qh(s,t-1.94,t+1.94,1.3,3.76)}}),E0=rc(193.25,-426.38,501.5,-423.51),eu={level:8.77,half:1.44,segments:tu,corners:df,stairs:Io};function $i(i,t){for(let e of tu)if(fi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Io){if(fi(n,i,t))return 8.77;if(fi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function ff(i,t){return fi(E0,i,t)||Io.slice(0,2).some(e=>fi(e.run,i,t)||fi(e.landing,i,t))}function pf(i,t){for(let e of df)if(fi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of tu)if(fi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Io)if(fi(e,i,t)||fi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var nu=(i,t)=>Io.some(e=>fi(e.run,i,t)||fi(e.landing,i,t));var oc=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),mf=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],gf=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],on={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:mf,side:gf,portals:[...mf,...gf],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:oc(109,522,215,550),inner:oc(115,464,209,514),bridgeLandings:[oc(124,431,200,440.9),oc(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var xf=[229,432];var yf={x0:-338,x1:633,z0:-541,z1:638},xs=([i,t])=>[i-xf[0],t-xf[1]],Fe=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Tr=(i,t,e,n)=>Fe(i-229,t-432,e-229,n-432),pi=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,iu=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],T0=(i,t,e,n,s)=>Fe(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var vf=[Fe(-14,-103,119,24),Fe(108,-32,255,-9),Fe(231,-144,286,-18)],su=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]}],Xs=[],ru=[],Lo=[],Mf=[],gs=[],Ar=[],Sf=[],Do=[],Uo=[],zo=[],Ni=[],ou=[],bf=[],lc=[],au=[],Ti={},_s=[];function mi(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=T0(o,a,c,l,t);gs.push(u),s.push(u),n&&ou.push({x:o,z:a,a:c,b:l,w:t})}return e!=="street"&&bf.push({line:i,kind:e}),s}var an=(i,t,e="street",n=!1)=>mi(i.map(xs),t,e,n);function ac(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Fe(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Fe(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));Xs.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function hc(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return ru.push(c),c}function Ei(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((d,f)=>d.at-f.at))a?ac(c,t,l-u,t,r,o):ac(i,c,i,l-u,r,o),c=l+u;a?ac(c,t,e,t,r,o):ac(i,c,i,n,r,o)}function Po(i,t,e="residence",n="s",s=!0){let[r,o]=iu(t),a=t.x1-t.x0,c=t.z1-t.z0;Lo.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&Mf.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function cc(i,t=3){Sf.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;zo.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function No(i,t,e,n="sn",s="residence"){let r=Tr(...e);Ti[i]=t,Ar.push({id:i,b:r,style:s});let[o,a]=iu(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(b,g,m,I,S,E)=>n.includes(b)?(hc(i+":"+b,t,m,I,S,E,b==="s"),mi(S==="z"?[[m,I-3],[m,I+3]]:[[m-3,I],[m+3,I]],1.37),[{at:g,half:1.43}]):[],d=i==="imperial-garden"?162:o,f=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25);if(Ei(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),Ei(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),Ei(r.x0,r.z0,r.x0,r.z1,u("w",f,r.x0,f,"x",1)),Ei(r.x1,r.z0,r.x1,r.z1,u("e",f,r.x1,f,"x",-1)),_s.push({id:i,x:o,z:r.z1-4}),s==="garden"||s==="plaza")return r;let p=Math.min(c*.57,45),_=Math.min(l*.25,16);if(Po(i+":main",Fe(o-p/2,r.z0+5,o+p/2,r.z0+5+_),s),c>28&&l>27){let b=Math.min(l*.44,30),g=Math.min(8,c*.17),m=a+1,I=n.includes("w")?4.6:3,S=n.includes("e")?4.6:3;Po(i+":west",Fe(r.x0+I,m-b/2,r.x0+I+g,m+b/2),s,"s",!1),Po(i+":east",Fe(r.x1-S-g,m-b/2,r.x1-S,m+b/2),s,"s",!1)}if(c>38&&l>36)for(let b of[-1,1]){let g=o+b*c*.23,m=Fe(g-c*.105,r.z1-l*.32,g+c*.105,r.z1-4);cc(m,3)}return Ni.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function A0(i,t,e=null){Do.push({id:i,b:t,span:e}),e&&(Uo.push({id:i+":bridge",b:e}),gs.push(e))}function uc(i,t,e,n="sn",s=!1){let r=No(i,t,e,n,"garden"),[o,a]=iu(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",d=u?162:o;mi([[d,r.z0],[d,r.z1]],7*.5,"garden");let p=u?o-c*.13:d+(s?-1:1)*c*.22,_=c*.142,b=l*.18,g=Fe(p-_,a-b,p+_,a+b);A0(i+":pond",g,Fe(g.x0-2,a-1.6,g.x1+2,a+1.6)),mi([[d,a],[p+Math.sign(p-d)*(_+4),a]],1.6,"garden");for(let I of[-1,1]){let S=o+I*c*.24;cc(Fe(S-c*.16,r.z0+4,S+c*.16,a-b-2),5),cc(Fe(S-c*.16,a+b+2,S+c*.16,r.z1-4),5),Ni.push([d+I*4.4,a-l*.32],[d+I*4.4,a+l*.32])}let m=u?d+21:d-(s?-1:1)*c*.22;return mi([[d,a],[m,a]],1.5,"garden"),ou.push({x:m-3,z:a,a:m+3,b:a,w:2.25,pavilion:!0}),r}var In=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=Tr(In-n/2,e-s/2,In+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Fe(o.x0-c,o.z0-c,o.x1+c,o.z1+c),f=[{face:"s",b:Fe(In-229-u,d.z1,In-229+u,d.z1+l)},{face:"n",b:Fe(In-229-u,d.z0-l,In-229+u,d.z0)}];lc.push({id:i,top:d,ramps:f,h:a}),Po(i,o,"royal","s",!1),Lo.at(-1).base=a,Lo.at(-1).monument=!0;let p=Tr(In-n/2-14,e-s/2-15,In+n/2+14,e+s/2+15);Ar.push({id:r?"imperial-family":i,b:p,style:"plaza"}),Ti[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,_s.push({id:i,x:In-229,z:e+s/2+4-432})}No("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=Xs.length-4;i<Xs.length;i++)i>=0&&(Xs[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=xs([In,t]);hc(i,e,n,s,"z",-1,!0),Ei(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),Ar.push({id:i,b:Tr(In-48,t-8,In+48,t+8),style:"plaza"}),Ti[i]=e,_s.push({id:i,x:n,z:s+3})}an([[In,950],[In,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])Ni.push(xs([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=xs([i,t]);zo.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])Ni.push(xs([i,t]));an([[In,44],[In,9]],5.8,"axis");an([[280,728],[280,793]],2.45,"gallery",!0);an([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])an([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])an([[35,i],[714,i]],2.6,"cross");an([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])an([[i,38],[i,916]],2.25,"cross");var C0=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"se","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"se","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"se","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"sn","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"sn","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"se","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"sw","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nw","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"sw","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"sn","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"sw","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"sw","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"sn","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of C0)No(...i);var R0=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;No("west-palaces-"+i,R0[i],[t,e,t+62,e+35],i%2?"w":"e")}an([[259,166],[259,319]],3.25,"street",!0);var I0=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;No("east-palaces-"+i,I0[i],[t,e,t+40,e+30],i%2?"w":"e")}an([[521,163],[521,339]],3.4,"east");an([[516,171],[516,265]],1.25,"gallery",!0);an([[526,273],[526,335]],1.25,"gallery",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])Ni.push(xs([t,i]));uc("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=xs([i,t]);au.push({x:s,z:r,r:e,h:n})}an([[331,61],[331,75],[302,75]],1.5,"garden");uc("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);uc("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"sn");uc("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);an([[391,143],[391,169]],2.75,"garden");an([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);an([[665,245],[665,278]],2.15,"garden",!0);an([[101,451],[101,466]],2.25,"garden",!0);an([[159,414],[169,414],[169,501],[152,501]],2.1,"garden");an([[581,417],[607,417],[607,475]],2.25,"cross",!0);var P0=Tr(42,875,711,892);Do.push({id:"bridges",b:P0});for(let i of[362,376.5,391,405.5,420]){let t=i===391?3.72:2.8,e=Tr(i-t,872,i+t,895);Uo.push({id:"golden-water-"+i,b:e,axis:"z"}),gs.push(e)}an([[31,870],[721,870]],2.6,"riverbank");an([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=xs([t,e]),o=hc(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,i==="south-gate"&&Object.assign(o,on.fronts[1],{monument:"umen"}),_s.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}Ei(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Ei(-222,521,on.base.x0,521,[],8.7,4.2);Ei(on.base.x1,521,517,521,[],8.7,4.2);function wf(...i){let t=Xs.length;Ei(...i);for(let e of Xs.slice(t))e.umen=!0}wf(on.base.x0,521,on.base.x1,521,on.fronts.map(i=>({at:i.x,half:1.43})),8.77,on.base.d);for(let i of on.side)wf(i.x,on.wing.z0,i.x,on.wing.z1,[{at:i.z,half:1.43}],8.77,on.wing.d);for(let i of[...on.fronts.filter(t=>t.id!=="south-gate"),...on.side]){let t=hc(i.id,i.label,i.x,i.z,i.axis,i.axis==="x"?i.x<162?-1:1:-1,!0);t.monument="umen",_s.push({id:i.id,x:i.x,z:i.axis==="z"?i.z-8:i.z})}gs.push(on.apron,on.inner,...on.bridgeLandings);for(let i of on.bridgeXs){mi([[i,429],[i,443]],1.35,"ceremonial"),mi([[i,460],[i,475]],1.35,"ceremonial");for(let t of[-1,1])Ni.push([i+t*3.14,439.3],[i+t*3.14,463.6])}Ar.push({id:"umen-court",b:on.inner,style:"plaza"},{id:"umen-approach",b:on.apron,style:"plaza"});Ti["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ti["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Ei(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Ei(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])Po("wall-tower",Fe(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])Do.push({id:"moat",b:Fe(i,t,e,n)});var L0=Fe(-305,-508,600,605),Ef=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];mi(Ef,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Fe(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Fe(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Fe(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Fe(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Uo.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),gs.push(r),mi([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Fe(n-10,s-5,n+10,s+5):Fe(n-5,s-10,n+5,s+10);gs.push(a);for(let c of[-1,1]){let l=c*4.4;Ni.push(o==="z"?[n+l,s-2]:[n-2,s+l]),Ni.push(o==="z"?[n+l,s+2]:[n+2,s+l])}_s.push({id:"embankment-"+i,x:n,z:s})}var Tf=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of Tf){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,d=t===n?t<0?-5:5:0;zo.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])cc(Fe(i,t,e,n),5);for(let i of su)mi(i.line,1.34,"original",!0);Ti.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ti["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of eu.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);_s.push({id:s,x:o,z:a}),mi([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),Ni.push(r(-3.52,26.5),r(3.52,26.5))}Ti.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ti["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var Af=Xs.filter(i=>!i.remove),_f=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,D0=su.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Fe(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Fe(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),U0=Af.map(i=>i.area).concat(Lo.map(i=>i.b),au.map(({x:i,z:t,r:e})=>Fe(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function dc(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var z0=dc(U0),N0=dc(gs),F0=dc(Ar.map(i=>({...i.b,zone:i}))),O0=dc(zo.map(i=>({...Fe(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),Cf=L0;function fc(i,t,e=!1,n){let s=n!==!1&&pf(i,t);if(s)return e?!0:s;if(!pi(Cf,i,t)||z0(i,t).some(f=>pi(f,i,t,.14)))return null;for(let f of lc){let p=f.top;if(!pi(p,i,t,.23))continue;if((i<p.x0+.37||i>p.x1-.37||t<p.z0+.37||t>p.z1-.37)&&!f.ramps.some(b=>pi(b.b,i,t,.51)))return null}let r=D0.some(f=>pi(f,i,t));if(!r&&vf.some(f=>pi(f,i,t))||O0(i,t).some(({t:f})=>Math.hypot(f.x-i,f.z-t)<.38))return null;let o=Uo.find(f=>pi(f.b,i,t));if(!o&&Do.some(f=>pi(f.b,i,t,.22)))return null;if(e)return!0;let a=F0(i,t).find(f=>pi(f,i,t))?.zone;if(o?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(o)return{id:o.id.startsWith("golden-")?"bridges":a?.id??"grounds",zone:o.id.startsWith("golden-")?"bridges":_f(a?.id??"grounds"),label:o.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let c=ru.find(f=>Math.hypot(f.x-i,f.z-t)<8),l=Math.min(i+222,517-i,t+425,521-t)<16,u=i<-222||i>517||t<-425||t>521,d=a?.id??(u?"embankment":c?.id.includes("-gate")?c.id:t>467&&Math.abs(i-162)<58?"south-gate":l?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:d,zone:d.startsWith("umen-")?"south-gate":_f(d==="east-avenue"?"east-palaces":d),label:Ti[d]??c?.label??(d==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":r?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:N0(i,t).some(f=>pi(f,i,t))||a?.style==="plaza"?"stone":"grass"}}function Rf(i,t,e){let n=e===!1?null:$i(i,t);if(n!==null)return n;for(let s of lc){if(pi(s.top,i,t))return s.h;for(let r of s.ramps)if(pi(r.b,i,t)){let o=(t-r.b.z0)/(r.b.z1-r.b.z0);return s.h*(r.face==="s"?1-o:o)}}return 0}var De={umen:on,patrol:eu,terraces:lc,rockeries:au,reserves:vf,thresholds:su,playable:Cf,borderWater:Tf,outerWalk:Ef,paths:gs,courts:Ar,lawns:Sf,water:Do,bridges:Uo,walls:Af,gates:ru,halls:Lo,doors:Mf,trees:zo,lanterns:Ni,galleries:ou,branches:bf,keypoints:_s,labels:Ti};function Fo(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,f=null;for(let p=1;p<=s.length;p++){let _=(s[p-1]+s[p])/2,b=p<s.length&&i.some(g=>a(_,d,g))&&!t.some(g=>a(_,d,g));b&&f===null&&(f=s[p-1]),!b&&f!==null&&(o.push({x0:f,x1:s[p-1],z0:l,z1:u}),f=null)}}return o}function If(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:f,door:p,guardModel:_,red:b,plinth:g,pavingMat:m,scene:I,addGardenPondLife:S,fullTrees:E,rockShape:W}=i,L=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),z=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),G=m,A=r("#aa9f89",o,.89),M=r("#d0c3a6",o,.86),V=r("#874e42",o,.96),tt=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),K=r("#bb674a",a,.76),et=r("#534731",o,.86),ut=r("#8e7042",a,.72),it=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),xt=r("#8f7045",o,.84),st=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),yt=r("#2d2424",a,.96),Ct=r("#674d3d",a,.92),Xt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),le=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),he=r("#4d4438",a,1),dt=["#455c45","#54684c","#69765a","#747851"].map(v=>r(v,null,1)),bt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),zt=(v,U,F,O)=>{let J=[],Q=[];for(let ht of Fo(v,U)){let at=J.length/3;J.push(ht.x0,F,ht.z0,ht.x0,F,ht.z1,ht.x1,F,ht.z0,ht.x1,F,ht.z1),Q.push(at,at+1,at+2,at+1,at+3,at+2)}J.length&&s(J,Q,O)},Lt=De.water.map(v=>v.b),jt=De.paths.concat(De.courts.filter(v=>v.style!=="garden").map(v=>v.b)),be=Fo(jt,[...De.reserves,...Lt,...De.lawns]);zt(be,[],-.008,G),zt(De.thresholds.flatMap(v=>v.line.slice(1).map(([U,F],O)=>{let[J,Q]=v.line[O];return{x0:Math.min(U,J)-(U===J?1.31:0),x1:Math.max(U,J)+(U===J?1.31:0),z0:Math.min(F,Q)-(F===Q?1.31:0),z1:Math.max(F,Q)+(F===Q?1.31:0)}})),[],.001,G),zt(De.lawns,De.reserves,-.017,z),zt([yf],[...De.reserves,...Lt],-.057,L);let Et=(v,U,F,O,J,Q,ht,at)=>{let vt=Math.hypot(F-v,O-U);vt>.005&&t((v+F)/2,ht+J/2,(U+O)/2,vt,J,Q,at,Math.atan2(U-O,F-v))};function we(v){let U=v.h>5,F=v.h,O=v.d;if(Et(v.x,v.z,v.a,v.b,F-.5,O,.02,V),Et(v.x,v.z,v.a,v.b,U?1.16:.65,O+.18,.02,A),Et(v.x,v.z,v.a,v.b,.13,O+.26,F-.61,Ct),Et(v.x,v.z,v.a,v.b,U?.38:.19,O+.49,F-.45,et),U){let J=Math.max(1,Math.ceil(Math.hypot(v.a-v.x,v.b-v.z)/18));for(let Q=0;Q<J;Q++){let ht=(Q+.52)/J,at=v.x+(v.a-v.x)*ht,vt=v.z+(v.b-v.z)*ht;t(at,F-.16,vt,.94,.33,.94,V)}}}for(let v of De.walls)v.umen||we(v);let Re=De.reserves,pe=[...new Set(Re.flatMap(v=>[v.x0,v.x1]))].sort((v,U)=>v-U),q=[...new Set(Re.flatMap(v=>[v.z0,v.z1]))].sort((v,U)=>v-U),qe=(v,U)=>Re.some(F=>v>F.x0&&v<F.x1&&U>F.z0&&U<F.z1);function Ee(v,U,F,O){let J=[];for(let{line:ht}of De.thresholds)for(let at=1;at<ht.length;at++){let[vt,gt]=ht[at-1],[Ot,It]=ht[at];O&&vt===Ot&&Math.min(gt,It)<=v&&Math.max(gt,It)>=v&&J.push(vt),!O&&gt===It&&Math.min(vt,Ot)<=v&&Math.max(vt,Ot)>=v&&J.push(gt)}let Q=U;for(let ht of J.filter(at=>at>U-1.6&&at<F+1.6).sort((at,vt)=>at-vt)){let at=Math.min(F,ht-1.72);at>Q&&(O?Et(Q,v,at,v,2.4,.51,0,V):Et(v,Q,v,at,2.4,.51,0,V)),Q=Math.max(Q,ht+1.72)}F>Q&&(O?(Et(Q,v,F,v,2.4,.51,0,V),Et(Q,v,F,v,.17,.73,2.42,et)):(Et(v,Q,v,F,2.4,.51,0,V),Et(v,Q,v,F,.17,.73,2.42,et)))}for(let v of pe)for(let U=1;U<q.length;U++){let F=q[U-1],O=q[U],J=(F+O)/2;qe(v-.01,J)!==qe(v+.01,J)&&Ee(v,F,O,!1)}for(let v of q)for(let U=1;U<pe.length;U++){let F=pe[U-1],O=pe[U],J=(F+O)/2;qe(J,v-.01)!==qe(J,v+.01)&&Ee(v,F,O,!0)}function me(v,U,F,O,J,Q,ht,at=0,vt=!1){let gt=O*.5;for(let Ot of[-1,1]){let It=gt+.67,St=gt*.44,Kt=(An,Xn)=>[v+Math.sin(at)*Ot*An,Xn,U+Math.cos(at)*Ot*An],[Qt,se,kt]=Kt((It+St)/2,J+Q*.26),[ae,ke,en]=Kt(St/2,J+Q*.76);e(Qt,se,kt,F+1.6,.24,Math.hypot(It-St,Q*.52)+.08,ht,at,u,Ot*Math.atan2(Q*.52,It-St)),e(ae,ke,en,F+.98,.24,Math.hypot(St,Q*.48)+.09,ht,at,u,Ot*Math.atan2(Q*.48,St));let[Bn,ci,Mi]=Kt(It-.03,J+.045);if(t(Bn,ci,Mi,F+1.63,.18,.17,ut,at),vt){let An=Math.max(8,Math.min(96,Math.ceil(F/1.05)));for(let Xn=0;Xn<An;Xn++){let li=(Xn+.5-An/2)*(F+.7)/An,Xi=Math.cos(at)*li,R=-Math.sin(at)*li;e(Qt+Xi,se+.13,kt+R,.055,.04,Math.hypot(It-St,Q*.52),xt,at,u,Ot*Math.atan2(Q*.52,It-St)),e(ae+Xi,J+Q*.76+.13,en+R,.055,.04,Math.hypot(St,Q*.48),xt,at,u,Ot*Math.atan2(Q*.48,St))}}for(let An of[-1,1]){let Xn=Bn+An*(F+.98)*.5*Math.cos(at),li=Mi-An*(F+.98)*.5*Math.sin(at);e(Xn,J+.225,li,.52,.22,.33,ut,at,u,0,.24*An)}}t(v,J+Q+.12,U,F+1.12,.24,.25,ut,at)}function Ht(v,U,F,O,J){Et(v,U,F,O,.16,.28,J+.71,M),Et(v,U,F,O,.14,.27,J+.1,A);let Q=Math.max(1,Math.ceil(Math.hypot(F-v,O-U)/3.2));for(let ht=0;ht<=Q;ht++){let at=ht/Q,vt=v+(F-v)*at,gt=U+(O-U)*at;t(vt,J+.43,gt,.21,.84,.21,M),t(vt,J+.88,gt,.28,.14,.28,A)}}for(let v of De.terraces){let{top:U,h:F,ramps:O}=v,J=(U.x0+U.x1)/2,Q=(U.z0+U.z1)/2,ht=U.x1-U.x0,at=U.z1-U.z0;for(let vt=0;vt<3;vt++){let gt=(2-vt)*.32;t(J,(vt+.5)*F/3,Q,ht+gt,F/3-.016,at+gt,vt===1?M:A)}zt([U],[],F+.012,G);for(let vt of[U.x0+.14,U.x1-.14])Ht(vt,U.z0+.12,vt,U.z1-.12,F);for(let{face:vt,b:gt}of O){let Ot=vt==="s"?U.z1-.13:U.z0+.13;Ht(U.x0+.13,Ot,gt.x0-.15,Ot,F),Ht(gt.x1+.15,Ot,U.x1-.13,Ot,F);let It=gt.z1-gt.z0,St=Math.ceil(F/.155);for(let Qt=0;Qt<St;Qt++){let se=(Qt+.5)/St,kt=(Qt+1)*F/St,ae=vt==="s"?gt.z1-se*It:gt.z0+se*It;t(J,kt/2,ae,gt.x1-gt.x0,kt,It/St-.014,M)}for(let Qt of[gt.x0+.09,gt.x1-.09]){let se=(vt==="s"?1:-1)*Math.atan2(F,It);e(Qt,F/2+.63,(gt.z0+gt.z1)/2,.23,.17,Math.hypot(F,It),M,0,u,se);for(let kt=0;kt<5;kt++){let ae=kt/5,ke=vt==="s"?gt.z1-ae*It:gt.z0+ae*It;t(Qt,ae*F+.29,ke,.21,.6,.21,A)}}let Kt=vt==="s"?gt.z1+1.5:gt.z0-1.5;_([J,Kt,vt==="s"?0:Math.PI,1],-1),_([J,Kt,vt==="s"?0:Math.PI,1],1)}}let{level:Ft,segments:te,stairs:xe,corners:Te}=De.patrol,N=r("#a78369",o,.91),w=r("#b7a08a",o,.82),j=(v,U,F,O,J,Q=.31)=>Et(v,U,F,O,.128,Q,J,w),ft=(v,U,F)=>v.axis==="x"?[U,v.wall+v.inward*F]:[v.wall+v.inward*F,U],mt=(v,U,F,O)=>t((v.x0+v.x1)*.5,U,(v.z0+v.z1)*.5,v.x1-v.x0,F,v.z1-v.z0,O),lt=(v,U,F,O,J=!1)=>{if(F-U<.08)return;let Q=ft(v,U,O),ht=ft(v,F,O);Et(...Q,...ht,J?.68:.76,J?.44:.35,Ft,V),j(...Q,...ht,Ft+(J?.68:.76),J?.57:.43)};for(let v of te){let{lo:U,hi:F,b:O}=v;mt(O,Ft-.12,.237,N),lt(v,U-1.58,F+1.58,-1.55,!0);for(let Q=U+1.8;Q<F-.6;Q+=3.05){let[ht,at]=ft(v,Q,-1.55),vt=v.axis==="x";t(ht,Ft+.91,at,vt?1.26:.51,.46,vt?.51:1.26,V),t(ht,Ft+1.16,at,vt?1.35:.6,.105,vt?.6:1.35,w)}let J=U+1.56;for(let Q of xe.filter(ht=>ht.wall===v.wall&&ht.axis===v.axis).sort((ht,at)=>ht.t-at.t))lt(v,J,Q.t-2.13,1.55),J=Q.t+2.13;lt(v,J,F-1.56,1.55);for(let Q=U+11;Q<F-6;Q+=29){let[ht,at]=ft(v,Q,1.53);t(ht,Ft+.27,at,.32,.49,.3,A),n(ht,Ft+1.04,at,.067,1.9,K),t(ht,Ft+1.75,at,.3,.34,.29,le),t(ht,Ft+1.97,at,.46,.112,.44,et)}}zt(te.map(v=>v.b),[],Ft+.012,G);for(let v of xe){let{t:U,axis:F,inward:O,run:J,landing:Q}=v,ht=(kt,ae)=>ft(v,U+kt,ae),at=F==="x";mt(Q,Ft/2-.022,Ft,V),zt([Q],[...te.map(kt=>kt.b)],Ft+.012,G);let vt=58,gt=20/vt,Ot=Ft/vt;for(let kt=0;kt<vt;kt++){let ae=Ot*(kt+1),ke=23.74-(kt+.5)*gt,[en,Bn]=ht(0,ke),[ci,Mi]=ht(0,ke+gt*.4);t(en,ae*.5-.041,Bn,at?4.25:gt-.004,ae+.08,at?gt-.004:4.25,N),t(ci,ae-.022,Mi,at?4.255:.059,.059,at?.059:4.255,w)}for(let kt of[-2.08,2.08]){let[ae,ke]=ht(kt,13.74),en=Math.atan2(Ft,20)*O,Bn=at?0:Math.PI/2;e(ae,Ft*.5+.39,ke,.39,.73,Math.hypot(20,Ft)+.12,V,Bn,u,en),e(ae,Ft*.5+.78,ke,.5,.13,Math.hypot(20,Ft)+.12,w,Bn,u,en);let ci=ht(kt,1.31),Mi=ht(kt,3.75);Et(...ci,...Mi,.76,.37,Ft,V),j(...ci,...Mi,Ft+.76,.47);for(let[An,Xn]of[[23.78,0],[3.74,Ft]]){let[li,Xi]=ht(kt,An);t(li,Xn+.54,Xi,.6,1.07,.59,M),t(li,Xn+1.102,Xi,.7,.136,.69,w)}}let[It,St]=ht(0,25.25),Kt=at?O>0?0:Math.PI:O>0?Math.PI/2:-Math.PI/2;_([It,St,Kt,1],-1),_([It,St,Kt,1],1);let[Qt,se]=ht(0,27.5);zt([{x0:Qt-(at?5:3.75),z0:se-(at?3.75:5),x1:Qt+(at?5:3.75),z1:se+(at?3.75:5)}],[],.018,G)}for(let{x:v,z:U}of Te){for(let F of[-2.11,2.11])for(let O of[-2.11,2.11])t(v+F,Ft+.22,U+O,.66,.42,.66,M),n(v+F,Ft+1.85,U+O,.21,3.37,K);t(v,Ft+3.46,U,5.25,.25,5.25,ut),me(v,U,5.98,5.52,Ft+3.65,1.33,st,0,!0),me(v,U,4,3.76,Ft+4.9,1.21,st,Math.PI/2)}for(let v of De.halls){let{x:U,z:F,w:O,d:J,kind:Q}=v,ht=Q==="royal",at=Q==="tower",vt=v.base||0,gt=vt+(ht?1.05:at?3.5:.32);if(at){t(U,3.36,F,O,6.73,J,V),t(U,.45,F,O+.32,.91,J+.32,A);continue}let Ot=v.monument?9.8:ht?5.1:at?5:3.34;t(U,(gt+vt)*.5-.04,F,O+1.56,gt-vt,J+1.55,A),t(U,gt+Ot*.5,F,O-.95,Ot,J-.95,tt);let It=Math.min(15,Math.max(3,Math.floor(O/(v.monument?8:ht?5.5:3.5)))|1);for(let St of[-1,1]){let Kt=F+St*J*.497,Qt=(O-.8)/It;for(let se=0;se<=It;se++){let kt=U+(se-It*.5)*Qt;if(n(kt,gt+Ot*.49,Kt,ht?.25:.14,Ot,K),t(kt,gt+.16,Kt,.52,.31,.52,M),se===It)continue;let ae=kt+Qt*.5;t(ae,gt+Ot*.56,Kt-St*.1,Qt-.47,Ot*.59,.16,Ct);for(let ke of[-.25,.25])t(ae+Qt*ke,gt+Ot*.56,Kt-St*.194,.057,Ot*.56,.045,K);v.monument&&se%2===0&&(t(ae,gt+Ot*.2,Kt-St*.055,Qt-.28,.1,.08,M),t(ae,gt+Ot*.86,Kt-St*.035,Qt-.24,.23,.24,ut));for(let ke of[.28,.58,.82])t(ae,gt+Ot*ke,Kt-St*.205,Qt-.39,.064,.045,K)}t(U,gt+Ot-.09,Kt,O+.42,.23,.27,ut)}if(v.monument)for(let St of[-1,1]){let Kt=F+St*(J*.5+.15),Qt=gt+Ot-.52;t(U,Qt,Kt,O+.3,.39,.45,Xt),t(U,Qt+.22,Kt,O+.36,.088,.47,ut);for(let se=0;se<It;se++){let kt=U+(se-(It-1)*.5)*O/It;t(kt,Qt-.24,Kt,.52,.33,.62,ut);for(let ae of[-.26,0,.26])t(kt+ae,Qt+.03,Kt+.31*St,.075,.22,.11,Xt);se%2===0&&(n(kt,Qt-.87,Kt+St*.29,.14,.56,ut),t(kt,Qt-1.11,Kt+St*.29,.4,.48,.39,le))}}if(me(U,F,O,J,gt+Ot+.12,v.monument?4.4:ht?2.45:1.55,ht||at?st:et,0,!!v.monument),ht||at){let St=gt+Ot+(v.monument?4.78:ht?1.87:1.27);v.monument&&t(U,St-.92,F,O*.78,1.85,J*.68,tt),me(U,F,O*.82,J*(v.monument?.72:.62),St,ht?3.25:1.64,st,0,!!v.monument)}if(ht)for(let St=0;St<4;St++)t(U,vt+.105+St*.198,F+J/2+1.4-St*.26,Math.min(O*.31,23),.24+St*.15,.36,M)}for(let v of De.galleries){let{x:U,z:F,a:O,b:J,w:Q,pavilion:ht}=v,at=Math.hypot(O-U,J-F);if(at<2.2)continue;let vt=Math.atan2(F-J,O-U),gt=(O+U)/2,Ot=(J+F)/2;me(gt,Ot,at,ht?5.3:Q*2+.15,3.54,ht?1.14:.68,et,vt),t(gt,3.43,Ot,at+.04,.16,Q*2+.37,it,vt);for(let St of[-1,1]){let Kt=(Q+.11)*St;t(gt+Math.sin(vt)*Kt,3.31,Ot+Math.cos(vt)*Kt,at+.23,.17,.22,K,vt)}let It=Math.max(1,Math.ceil(at/(ht?2.8:5.7)));for(let St=0;St<=It;St++){let Kt=(St+.07)/(It+.14),Qt=U+(O-U)*Kt,se=F+(J-F)*Kt;if(t(Qt,3.32,se,.17,.21,Q*2+.38,ut,vt),St%2===0&&St!==It){let kt=1.77/at;t(Qt+(O-U)*kt,3,se+(J-F)*kt,.284,.45,.28,le,vt),t(Qt+(O-U)*kt,3.235,se+(J-F)*kt,.33,.079,.32,K,vt)}for(let kt of[-1,1]){let ae=(Q+.11)*kt,ke=U+(O-U)*Kt+Math.sin(vt)*ae,en=F+(J-F)*Kt+Math.cos(vt)*ae;n(ke,1.73,en,.112,3.4,K),t(ke,.15,en,.32,.28,.32,A)}}}let qt=De.umen,Tt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Wt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Zt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),_t=r("#c59756",a,.69);for(let v of De.walls.filter(U=>U.umen))Et(v.x,v.z,v.a,v.b,8.52,v.d,0,Tt),Et(v.x,v.z,v.a,v.b,.64,v.d+.3,-.025,A),Et(v.x,v.z,v.a,v.b,.115,v.d+.32,.62,M),Et(v.x,v.z,v.a,v.b,.34,v.d+.4,8.43,w);for(let v of qt.portals){let U=v.axis==="z",F=U?qt.base.d:qt.wing.d,O=1.43,J=3.54,Q=18,ht=[],at=[],vt=[],gt=(It,St,Kt)=>[v.x+(U?It:Kt),St,v.z+(U?Kt:It)],Ot=(It,St,Kt=!1)=>{let Qt=ht.length/3;for(let se of It)ht.push(...se),vt.push(se[U?0:2]/4.24,(Kt?se[U?2:0]:se[1])/4.24);at.push(...St?[Qt,Qt+2,Qt+1,Qt+1,Qt+2,Qt+3]:[Qt,Qt+1,Qt+2,Qt+1,Qt+3,Qt+2])};for(let It=0;It<Q;It++){let St=-O*Math.cos(Math.PI*It/Q),Kt=-O*Math.cos(Math.PI*(It+1)/Q),Qt=J+Math.sqrt(Math.max(0,O*O-St*St)),se=J+Math.sqrt(Math.max(0,O*O-Kt*Kt)),kt=F*.5;for(let ae of[-1,1])Ot([gt(St,Qt,ae*kt),gt(Kt,se,ae*kt),gt(St,8.77,ae*kt),gt(Kt,8.77,ae*kt)],ae<0===U);Ot([gt(St,Qt,-kt),gt(Kt,se,-kt),gt(St,Qt,kt),gt(Kt,se,kt)],!U,!0)}s(ht,at,Tt,vt);for(let It of[-1,1]){let St=It*(F*.5+.011);for(let se of[-1,1]){let kt=v.x+(U?se*1.57:St),ae=v.z+(U?St:se*1.57);t(kt,1.8,ae,.28,3.54,U?.23:.33,Wt),t(kt,3.51,ae,.39,.19,.39,M)}for(let se=0;se<15;se++){let kt=(se+.5)*Math.PI/15,ae=O+.16,ke=ae*Math.cos(kt),en=J+ae*Math.sin(kt),Bn=v.x+(U?ke:St),ci=v.z+(U?St:ke);e(Bn,en,ci,.312,.329,.205,se===7?M:Wt,U?0:-Math.PI/2,u,0,kt)}let Kt=v.z+(U?St*1.027:0),Qt=v.x+(U?0:St*1.03);for(let se of[-2.4,2.4])t(Qt+(U?se:0),3.49,Kt+(U?0:se),.35,.48,.35,le),t(Qt+(U?se:0),3.77,Kt+(U?0:se),.46,.079,.46,ut)}p([v.x,v.z,U?0:Math.PI/2],{outer:!0,open:!0})}function Nt(v,U,F,O,J,Q=0,ht=!1){let at=(Ot,It)=>[v+Math.cos(Q)*Ot+Math.sin(Q)*It,U-Math.sin(Q)*Ot+Math.cos(Q)*It],vt=ht?11:5,gt=ht?5.3:3.85;t(v,J+.1,U,F+.7,.21,O+.55,A,Q),t(v,J+gt+.035,U,F+.57,.21,O+.52,it,Q);for(let Ot of[-1,1])for(let It=0;It<=vt;It++){let St=(It/vt-.5)*F,[Kt,Qt]=at(St,Ot*O*.44);n(Kt,J+gt*.5,Qt,ht?.21:.16,gt,Zt),t(Kt,J+.17,Qt,.66,.29,.66,M,Q);let se=Ot*O*.453;if(It===0)for(let[kt,ae]of[[gt-.22,Xt],[gt+.105,_t],[gt+.28,ut]]){let[ke,en]=at(0,se);t(ke,J+kt,en,F+.47,.135,.32,ae,Q)}for(let kt of[-.22,.22]){let[ae,ke]=at(St+kt,Ot*(O*.45+.09));t(ae,J+gt-.38,ke,.185,.34,.52,Xt,Q)}if(It%2===1&&It!==vt||!ht&&It===2){let[kt,ae]=at(St+.77,Ot*O*.44);t(kt,J+gt-1.11,ae,.32,.49,.32,le,Q),t(kt,J+gt-.815,ae,.37,.09,.38,ut,Q)}}if(me(v,U,F,O,J+gt+.31,ht?2.36:1.55,st,Q,!0),ht){t(v,J+gt+1.66,U,F*.82,1.68,O*.66,tt,Q),me(v,U,F*.88,O*.73,J+gt+2.42,2.19,st,Q,!0);let[Ot,It]=at(0,O*.47);t(Ot,J+gt-.52,It,4,.83,.31,Xt,Q),t(Ot,J+gt-.52,It+.17,3.44,.52,.06,_t,Q)}}Nt(162,521,48.8,12.42,8.79,0,!0);for(let v of[122,202])Nt(v,528,19.5,6.45,8.77,Math.PI/2),Nt(v,543,12.1,10.48,8.77,0),me(v,543,10.2,8.8,14.4,1.8,st,Math.PI/2,!0);let Jt=qt.apron;for(let[v,U,F,O]of[[Jt.x0,529,Jt.x0,Jt.z1],[Jt.x1,529,Jt.x1,Jt.z1],[Jt.x0,Jt.z1,159.55,Jt.z1],[164.45,Jt.z1,Jt.x1,Jt.z1]])Et(v,U,F,O,.56,.47,-.29,A);for(let v of[442.3,460.7]){let U=124;for(let F of qt.bridgeXs){let O=F===162?4.04:3.1;F-O>U&&Ht(U,v,F-O,v,.015),U=F+O}Ht(U,v,200,v,.015)}for(let v of[473,484,495,505])for(let U of[132.2,191.8])t(U,.15,v,.55,.27,.54,M),n(U,1.28,v,.086,2.25,Zt),t(U,2.42,v,.39,.56,.38,le),t(U,2.76,v,.59,.11,.58,et);for(let v of De.gates){if(v.monument==="umen")continue;let U=v.axis==="x"?Math.PI/2:0;if(f(v.x,v.z,U,v.connected,{id:v.id,label:v.label,requires:v.requires||[]}),v.id==="taihe-gate"||v.id==="inner-gate"){t(v.x,4.52,v.z,23.5,.27,5.6,ut),me(v.x,v.z,22.9,5,4.68,1.85,st);for(let F of[-9,-5,5,9])n(v.x+F,2.24,v.z-1.48,.18,4.43,K),t(v.x+F,3.55,v.z-1.5,.38,.48,.37,le)}if(v.perimeter){let F=v.axis==="x",O=F?13:15;me(v.x,v.z,O,7.2,12.25,2.1,st,U),t(v.x,7.699,v.z,F?5.55:O-.9,2.1,F?O-.9:5.55,tt);for(let J of[-1,1])for(let Q of[-1,1]){let ht=v.x+(F?Q*2.83:J*5.28),at=v.z+(F?J*5.28:Q*2.83);n(ht,Ft+1.71,at,.22,3.45,K)}}}for(let{x:v,z:U,face:F}of De.doors)_([v,U+(F==="s"?.42:-.42),F==="s"?0:Math.PI,1],1);for(let[v,U]of De.rockeries.entries()){let F=v%3===0?M:A;e(U.x,U.h*.42,U.z,U.r,U.h,U.r*.82,F,v*1.12,W,.19,.15);for(let O=0;O<3;O++){let J=v+O*2.39,Q=U.r*(O*.16+.32);e(U.x+Math.cos(J)*U.r*.48,U.h*(.19+O*.105),U.z+Math.sin(J)*U.r*.42,Q,U.h*(.47+O*.055),Q*.77,F,J,W,.17,-.28)}}for(let[v,U]of De.trees.entries())if(E.push([U.x,U.z,4.35*U.s+v%5*.24,v]),v%4===0)for(let F=0;F<3;F++){let O=F*2.39+v,J=.37+F*.29;e(U.x+Math.cos(O)*1.24,.15+J*.21,U.z+Math.sin(O)*1.24,J,.29+J*.3,J*.82,A,O,W,.19,.12)}for(let[v,U]of De.lanterns)t(v,.11,U,.41,.21,.41,A),n(v,1.05,U,.061,1.9,K),t(v,2.03,U,.27,.39,.27,le),t(v,2.255,U,.39,.085,.38,et),t(v,1.802,U,.34,.068,.34,K);let ie=[];for(let v of De.water){let{b:U,id:F}=v,O=U.x1-U.x0,J=U.z1-U.z0,Q=(U.x0+U.x1)/2,ht=(U.z0+U.z1)/2;if(F.endsWith(":pond")){let at=O/2,vt=J/2;zt([U],[],-.57,bt),ie.push(S(I,{x:Q,z:ht,rx:at,rz:vt,y:-.18,clusters:[[-at*.65,-vt*.54,.76,0],[at*.48,vt*.5,.69,1]],lanes:[[0,0,at*.57,vt*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[gt,Ot,It,St]of[[U.x0,U.z0,U.x1,U.z0],[U.x0,U.z1,U.x1,U.z1],[U.x0,U.z0,U.x0,U.z1],[U.x1,U.z0,U.x1,U.z1]])Et(gt,Ot,It,St,.13,.24,-.05,M)}else if(zt([U],[],-.34,bt),F==="bridges")for(let at of[U.z0,U.z1])Et(U.x0,at,U.x1,at,.38,.32,-.28,A)}for(let[v,U,F,O]of De.borderWater){let J=v===F,Q=J?183:162;J?(Et(v,U,F,Q-2.38,.29,.45,-.04,A),Et(F,Q+2.38,F,O,.29,.45,-.04,A)):(Et(v,U,Q-2.38,O,.29,.45,-.04,A),Et(Q+2.38,O,F,O,.29,.45,-.04,A))}let{x0:pt,x1:X,z0:H,z1:At}=De.playable;for(let[v,U,F,O]of[[pt,H,X,H],[X,H,X,At],[pt,At,X,At],[pt,H,pt,At]]){Et(v,U,F,O,.47,.59,-.04,A);let J=Math.ceil(Math.hypot(F-v,O-U)/8);for(let Q=0;Q<=J;Q++){let ht=Q/J,at=v+(F-v)*ht,vt=U+(O-U)*ht;t(at,.33,vt,.52,.73,.52,M)}Et(v,U,F,O,.095,.24,.68,M)}for(let{b:v,axis:U,overMoat:F,id:O}of De.bridges){let J=(v.x0+v.x1)/2,Q=(v.z0+v.z1)/2,ht=v.x1-v.x0,at=v.z1-v.z0;t(J,-.17,Q,ht,.36,at,A),zt([v],[],.023,G);for(let vt of[-1,1])if(U==="z"){let gt=J+vt*(ht*.5-.14),Ot=O.startsWith("golden-water-");Et(gt,v.z0,gt,v.z1,Ot?.145:.12,Ot?.24:.17,.57,M),Ot&&Et(gt,v.z0,gt,v.z1,.16,.28,.05,Wt);let It=F?Math.ceil(at/2.5):Ot?11:7;for(let St=0;St<It;St++){let Kt=v.z0+(St+.5)*at/It;t(gt,.287,Kt,Ot?.26:.22,.58,Ot?.24:.22,M),Ot&&(t(gt,.695,Kt,.3,.15,.29,M),(St===0||St===It-1)&&(t(gt,.52,Kt,.39,1.05,.4,A),n(gt,1.1,Kt,.18,.2,M)))}}else{let gt=Q+vt*(at*.5-.13);Et(v.x0,gt,v.x1,gt,.12,.17,.57,M);let Ot=F?Math.ceil(ht/2.5):7;for(let It=0;It<Ot;It++)t(v.x0+(It+.5)*ht/Ot,.28,gt,.22,.57,.22,M)}}return ie}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ml="177";var sp=0,Zu=1,rp=2;var Ju=1,gl=2,Gi=3,is=0,Wn=1,ln=2,os=0,Ks=1,Qr=2,$u=3,Ku=4,op=5,As=100,ap=101,cp=102,lp=103,hp=104,up=200,dp=201,fp=202,pp=203,Fc=204,Oc=205,mp=206,gp=207,xp=208,_p=209,yp=210,vp=211,Mp=212,Sp=213,bp=214,xl=0,_l=1,yl=2,js=3,vl=4,Ml=5,Sl=6,bl=7,ju=0,wp=1,Ep=2,as=0,Tp=1,Ap=2,Cp=3,wl=4,Rp=5,Ip=6,Pp=7;var Qu=300,or=301,ar=302,to=303,El=304,Ea=306,xi=1e3,Ts=1001,Bc=1002,$n=1003,Lp=1004;var Ta=1005;var Ii=1006,Tl=1007;var Hi=1008;var Di=1009,td=1010,ed=1011,eo=1012,Al=1013,zs=1014,Ui=1015,no=1016,Cl=1017,Rl=1018,io=1020,nd=35902,id=1021,sd=1022,vi=1023,Hr=1026,so=1027,Il=1028,Pl=1029,rd=1030,Ll=1031;var Dl=1033,Aa=33776,Ca=33777,Ra=33778,Ia=33779,Ul=35840,zl=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,kl=37496,Vl=37808,Gl=37809,Hl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,$l=37817,Kl=37818,jl=37819,Ql=37820,th=37821,Pa=36492,eh=36494,nh=36495,od=36283,ih=36284,sh=36285,rh=36286;var Jo=2300,kc=2301,Nc=2302,Nu=2400,Fu=2401,Ou=2402;var Dp=3200,Up=3201;var ad=0,zp=1,cs="",Ze="srgb",Qs="srgb-linear",$o="linear",He="srgb";var $s=7680;var Bu=519,Np=512,Fp=513,Op=514,cd=515,Bp=516,kp=517,Vp=518,Gp=519,ku=35044;var ld="300 es",Oi=2e3,Ko=2001;var ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cu=Math.PI/180,Vc=180/Math.PI;function ro(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function B0(i,t){return(i%t+t)%t}function lu(i,t,e){return(1-e)*i+e*t}function Oo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],b=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=b;return}if(d!==b||c!==f||l!==p||u!==_){let g=1-a,m=c*f+l*p+u*_+d*b,I=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let W=Math.sqrt(S),L=Math.atan2(W,m*I);g=Math.sin(g*L)/W,a=Math.sin(a*L)/W}let E=a*I;if(c=c*g+f*E,l=l*g+p*E,u=u*g+_*E,d=d*g+b*E,g===1-a){let W=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=W,l*=W,u*=W,d*=W}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+u*d+c*p-l*f,t[e+1]=c*_+u*f+l*d-a*p,t[e+2]=l*_+u*p+a*f-c*d,t[e+3]=u*_-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"YZX":this._x=f*u*d+l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d-f*p*_;break;case"XZY":this._x=f*u*d-l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new Y,Pf=new rs,ye=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],b=s[0],g=s[3],m=s[6],I=s[1],S=s[4],E=s[7],W=s[2],L=s[5],z=s[8];return r[0]=o*b+a*I+c*W,r[3]=o*g+a*S+c*L,r[6]=o*m+a*E+c*z,r[1]=l*b+u*I+d*W,r[4]=l*g+u*S+d*L,r[7]=l*m+u*E+d*z,r[2]=f*b+p*I+_*W,r[5]=f*g+p*S+_*L,r[8]=f*m+p*E+_*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=d*b,t[1]=(s*l-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=f*b,t[4]=(u*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=p*b,t[7]=(n*c-l*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uu.makeScale(t,e)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new ye;function hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){let i=Wr("canvas");return i.style.display="block",i}var Lf={};function tr(i){i in Lf||(Lf[i]=!0,console.warn(i))}function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Df=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?$o:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:$o,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ue=k0();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Wr("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,fu=new Y,Un=class i extends ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=Ii,o=Hi,a=vi,c=Di,l=i.DEFAULT_ANISOTROPY,u=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ro(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Qu;Un.DEFAULT_ANISOTROPY=1;var Ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,E=(p+1)/2,W=(m+1)/2,L=(u+f)/4,z=(d+b)/4,G=(_+g)/4;return S>E&&S>W?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=L/n,r=z/n):E>W?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=L/s,r=G/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=z/r,s=G/r),this.set(n,s,r,e),this}let I=Math.sqrt((g-_)*(g-_)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(I)<.001&&(I=1),this.x=(g-_)/I,this.y=(d-b)/I,this.z=(f-u)/I,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),mc.subVectors(this.max,Bo),Rr.subVectors(t.a,Bo),Ir.subVectors(t.b,Bo),Pr.subVectors(t.c,Bo),ys.subVectors(Ir,Rr),vs.subVectors(Pr,Ir),qs.subVectors(Rr,Pr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-qs.z,qs.y,ys.z,0,-ys.x,vs.z,0,-vs.x,qs.z,0,-qs.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-qs.y,qs.x,0];return!pu(e,Rr,Ir,Pr,mc)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Rr,Ir,Pr,mc))?!1:(gc.crossVectors(ys,vs),e=[gc.x,gc.y,gc.z],pu(e,Rr,Ir,Pr,mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ai=new Y,pc=new ki,Rr=new Y,Ir=new Y,Pr=new Y,ys=new Y,vs=new Y,qs=new Y,Bo=new Y,mc=new Y,gc=new Y,Ys=new Y;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=t.dot(Ys),l=e.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var H0=new ki,ko=new Y,mu=new Y,Cs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):H0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);let e=ko.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(mu)),this.expandByPoint(ko.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new Y,gu=new Y,xc=new Y,Ms=new Y,xu=new Y,_c=new Y,_u=new Y,Xc=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gu.copy(t).add(e).multiplyScalar(.5),xc.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xc),a=Ms.dot(this.direction),c=-Ms.dot(xc),l=Ms.lengthSq(),u=Math.abs(1-o*o),d,f,p,_;if(u>0)if(d=o*c-a,f=o*a-c,_=r*u,d>=0)if(f>=-_)if(f<=_){let b=1/u;d*=b,f*=b,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gu).addScaledVector(xc,f),p}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){xu.subVectors(e,t),_c.subVectors(n,t),_u.crossVectors(xu,_c);let o=this.direction.dot(_u),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let c=a*this.direction.dot(_c.crossVectors(Ms,_c));if(c<0)return null;let l=a*this.direction.dot(xu.cross(Ms));if(l<0||c+l>o)return null;let u=-a*Ms.dot(_u);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,f,p,_,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,b,g)}set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,b,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*d,_=a*u,b=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+_*l,e[5]=f-b*l,e[9]=-a*c,e[2]=b-f*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,_=l*u,b=l*d;e[0]=f+b*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=b+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,_=l*u,b=l*d;e[0]=f-b*a,e[4]=-o*d,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=b-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,p=o*d,_=a*u,b=a*d;e[0]=c*u,e[4]=_*l-p,e[8]=f*l+b,e[1]=c*d,e[5]=b*l+f,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,_=a*c,b=a*l;e[0]=c*u,e[4]=b-f*d,e[8]=_*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+_,e[10]=f-b*d}else if(t.order==="XZY"){let f=o*c,p=o*l,_=a*c,b=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+b,e[5]=o*u,e[9]=p*d-_,e[2]=_*d-p,e[6]=a*u,e[10]=b*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,X0)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ss.crossVectors(n,ei),Ss.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ss.crossVectors(n,ei)),Ss.normalize(),yc.crossVectors(ei,Ss),s[0]=Ss.x,s[4]=yc.x,s[8]=ei.x,s[1]=Ss.y,s[5]=yc.y,s[9]=ei.y,s[2]=Ss.z,s[6]=yc.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],b=n[6],g=n[10],m=n[14],I=n[3],S=n[7],E=n[11],W=n[15],L=s[0],z=s[4],G=s[8],A=s[12],M=s[1],V=s[5],tt=s[9],K=s[13],et=s[2],ut=s[6],it=s[10],xt=s[14],st=s[3],yt=s[7],Ct=s[11],Xt=s[15];return r[0]=o*L+a*M+c*et+l*st,r[4]=o*z+a*V+c*ut+l*yt,r[8]=o*G+a*tt+c*it+l*Ct,r[12]=o*A+a*K+c*xt+l*Xt,r[1]=u*L+d*M+f*et+p*st,r[5]=u*z+d*V+f*ut+p*yt,r[9]=u*G+d*tt+f*it+p*Ct,r[13]=u*A+d*K+f*xt+p*Xt,r[2]=_*L+b*M+g*et+m*st,r[6]=_*z+b*V+g*ut+m*yt,r[10]=_*G+b*tt+g*it+m*Ct,r[14]=_*A+b*K+g*xt+m*Xt,r[3]=I*L+S*M+E*et+W*st,r[7]=I*z+S*V+E*ut+W*yt,r[11]=I*G+S*tt+E*it+W*Ct,r[15]=I*A+S*K+E*xt+W*Xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],_=t[3],b=t[7],g=t[11],m=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+b*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+g*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+m*(-s*a*u-e*c*d+e*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],_=t[12],b=t[13],g=t[14],m=t[15],I=d*g*l-b*f*l+b*c*p-a*g*p-d*c*m+a*f*m,S=_*f*l-u*g*l-_*c*p+o*g*p+u*c*m-o*f*m,E=u*b*l-_*d*l+_*a*p-o*b*p-u*a*m+o*d*m,W=_*d*c-u*b*c-_*a*f+o*b*f+u*a*g-o*d*g,L=e*I+n*S+s*E+r*W;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=I*z,t[1]=(b*f*r-d*g*r-b*s*p+n*g*p+d*s*m-n*f*m)*z,t[2]=(a*g*r-b*c*r+b*s*l-n*g*l-a*s*m+n*c*m)*z,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*z,t[4]=S*z,t[5]=(u*g*r-_*f*r+_*s*p-e*g*p-u*s*m+e*f*m)*z,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*m-e*c*m)*z,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*p+e*c*p)*z,t[8]=E*z,t[9]=(_*d*r-u*b*r-_*n*p+e*b*p+u*n*m-e*d*m)*z,t[10]=(o*b*r-_*a*r+_*n*l-e*b*l-o*n*m+e*a*m)*z,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*p-e*a*p)*z,t[12]=W*z,t[13]=(u*b*s-_*d*s+_*n*f-e*b*f-u*n*g+e*d*g)*z,t[14]=(_*a*s-o*b*s-_*n*c+e*b*c+o*n*g-e*a*g)*z,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*f+e*a*f)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,_=r*d,b=o*u,g=o*d,m=a*d,I=c*l,S=c*u,E=c*d,W=n.x,L=n.y,z=n.z;return s[0]=(1-(b+m))*W,s[1]=(p+E)*W,s[2]=(_-S)*W,s[3]=0,s[4]=(p-E)*L,s[5]=(1-(f+m))*L,s[6]=(g+I)*L,s[7]=0,s[8]=(_+S)*z,s[9]=(g-I)*z,s[10]=(1-(f+b))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let l=1/r,u=1/o,d=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,e.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Oi){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===Oi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Oi){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),f=(e+t)*l,p=(n+s)*u,_,b;if(a===Oi)_=(o+r)*d,b=-2*d;else if(a===Ko)_=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Lr=new Y,Ci=new Xe,W0=new Y(0,0,0),X0=new Y(1,1,1),Ss=new Y,yc=new Y,ei=new Y,zf=new Xe,Nf=new rs,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,Ff=new Y,Dr=new rs,Qi=new Xe,vc=new Y,Vo=new Y,Y0=new Y,Z0=new rs,Of=new Y(1,0,0),Bf=new Y(0,1,0),kf=new Y(0,0,1),Vf={type:"added"},J0={type:"removed"},Ur={type:"childadded",child:null},yu={type:"childremoved",child:null},mn=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Pi,n=new rs,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Vo,vc,this.up):Qi.lookAt(vc,Vo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new Y(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new Y,ts=new Y,vu=new Y,es=new Y,zr=new Y,Nr=new Y,Gf=new Y,Mu=new Y,Su=new Y,bu=new Y,wu=new Ge,Eu=new Ge,Tu=new Ge,Es=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),ts.subVectors(n,e),vu.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(ts),c=Ri.dot(vu),l=ts.dot(ts),u=ts.dot(vu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Eu.setScalar(0),Tu.setScalar(0),wu.fromBufferAttribute(t,e),Eu.fromBufferAttribute(t,n),Tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Eu,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),ts.subVectors(t,e),Ri.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ri.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Nr.subVectors(r,n),Mu.subVectors(t,n);let c=zr.dot(Mu),l=Nr.dot(Mu);if(c<=0&&l<=0)return e.copy(n);Su.subVectors(t,s);let u=zr.dot(Su),d=Nr.dot(Su);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(zr,o);bu.subVectors(t,r);let p=zr.dot(bu),_=Nr.dot(bu);if(_>=0&&p<=_)return e.copy(r);let b=p*l-c*_;if(b<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Nr,a);let g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return Gf.subVectors(r,s),a=(d-u)/(d-u+(p-_)),e.copy(s).addScaledVector(Gf,a);let m=1/(g+b+f);return o=b*m,a=f*m,e.copy(n).addScaledVector(zr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=B0(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Au(o,r,t+1/3),this.g=Au(o,r,t),this.b=Au(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ue.workingToColorSpace(Ln.copy(this),t),Math.round(Ae(Ln.r*255,0,255))*65536+Math.round(Ae(Ln.g*255,0,255))*256+Math.round(Ae(Ln.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Ze){Ue.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Mc);let n=lu(bs.h,Mc.h,e),s=lu(bs.s,Mc.s,e),r=lu(bs.l,Mc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new de;de.NAMES=Yp;var $0=0,Rs=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=Ks,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new Y,Sc=new Gt,K0=0,Jn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array),s=Zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array),s=Zn(s,this.array),r=Zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}};var ta=class extends Jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends Jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},j0=0,gi=new Xe,Cu=new mn,Fr=new Y,ni=new ki,Go=new ki,vn=new Y,cn=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hd(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ni.min,Go.min),ni.expandByPoint(vn),vn.addVectors(ni.max,Go.max),ni.expandByPoint(vn)):(ni.expandByPoint(Go.min),ni.expandByPoint(Go.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(t,l),vn.add(Fr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let G=0;G<n.count;G++)a[G]=new Y,c[G]=new Y;let l=new Y,u=new Y,d=new Y,f=new Gt,p=new Gt,_=new Gt,b=new Y,g=new Y;function m(G,A,M){l.fromBufferAttribute(n,G),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,G),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,M),u.sub(l),d.sub(l),p.sub(f),_.sub(f);let V=1/(p.x*_.y-_.x*p.y);isFinite(V)&&(b.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(V),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(V),a[G].add(b),a[A].add(b),a[M].add(b),c[G].add(g),c[A].add(g),c[M].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let G=0,A=I.length;G<A;++G){let M=I[G],V=M.start,tt=M.count;for(let K=V,et=V+tt;K<et;K+=3)m(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let S=new Y,E=new Y,W=new Y,L=new Y;function z(G){W.fromBufferAttribute(s,G),L.copy(W);let A=a[G];S.copy(A),S.sub(W.multiplyScalar(W.dot(A))).normalize(),E.crossVectors(L,A);let V=E.dot(c[G])<0?-1:1;o.setXYZW(G,S.x,S.y,S.z,V)}for(let G=0,A=I.length;G<A;++G){let M=I[G],V=M.start,tt=M.count;for(let K=V,et=V+tt;K<et;K+=3)z(t.getX(K+0)),z(t.getX(K+1)),z(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,d=new Y;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),b=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let b=0,g=c.length;b<g;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*u;for(let m=0;m<u;m++)f[_++]=l[p++]}return new Jn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hf=new Xe,Zs=new Xc,bc=new Cs,Wf=new Y,wc=new Y,Ec=new Y,Tc=new Y,Ru=new Y,Ac=new Y,Xf=new Y,Cc=new Y,Ce=class extends mn{constructor(t=new cn,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ru.fromBufferAttribute(d,t),o?Ac.addScaledVector(Ru,u):Ac.addScaledVector(Ru.sub(e),u))}e.add(Ac)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(bc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(bc,Wf)===null||Zs.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Hf.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=f.length;_<b;_++){let g=f[_],m=o[g.materialIndex],I=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let E=I,W=S;E<W;E+=3){let L=a.getX(E),z=a.getX(E+1),G=a.getX(E+2);s=Rc(this,m,t,n,l,u,d,L,z,G),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let g=_,m=b;g<m;g+=3){let I=a.getX(g),S=a.getX(g+1),E=a.getX(g+2);s=Rc(this,o,t,n,l,u,d,I,S,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,b=f.length;_<b;_++){let g=f[_],m=o[g.materialIndex],I=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=I,W=S;E<W;E+=3){let L=E,z=E+1,G=E+2;s=Rc(this,m,t,n,l,u,d,L,z,G),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=_,m=b;g<m;g+=3){let I=g,S=g+1,E=g+2;s=Rc(this,o,t,n,l,u,d,I,S,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Q0(i,t,e,n,s,r,o,a){let c;if(t.side===Wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===is,a),c===null)return null;Cc.copy(a),Cc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cc);return l<e.near||l>e.far?null:{distance:l,point:Cc.clone(),object:i}}function Rc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wc),i.getVertexPosition(c,Ec),i.getVertexPosition(l,Tc);let u=Q0(i,t,e,n,wc,Ec,Tc,Xf);if(u){let d=new Y;Es.getBarycoord(Xf,wc,Ec,Tc,d),s&&(u.uv=Es.getInterpolatedAttribute(s,a,c,l,d,new Gt)),r&&(u.uv1=Es.getInterpolatedAttribute(r,a,c,l,d,new Gt)),o&&(u.normal=Es.getInterpolatedAttribute(o,a,c,l,d,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Y,materialIndex:0};Es.getNormal(wc,Ec,Tc,f.normal),u.face=f,u.barycoord=d}return u}var Is=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(d,2));function _(b,g,m,I,S,E,W,L,z,G,A){let M=E/z,V=W/G,tt=E/2,K=W/2,et=L/2,ut=z+1,it=G+1,xt=0,st=0,yt=new Y;for(let Ct=0;Ct<it;Ct++){let Xt=Ct*V-K;for(let le=0;le<ut;le++){let he=le*M-tt;yt[b]=he*I,yt[g]=Xt*S,yt[m]=et,l.push(yt.x,yt.y,yt.z),yt[b]=0,yt[g]=0,yt[m]=L>0?1:-1,u.push(yt.x,yt.y,yt.z),d.push(le/z),d.push(1-Ct/G),xt+=1}}for(let Ct=0;Ct<G;Ct++)for(let Xt=0;Xt<z;Xt++){let le=f+Xt+ut*Ct,he=f+Xt+ut*(Ct+1),dt=f+(Xt+1)+ut*(Ct+1),bt=f+(Xt+1)+ut*Ct;c.push(le,he,bt),c.push(he,dt,bt),st+=6}a.addGroup(p,st,A),p+=st,f+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function tg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Zp={clone:cr,merge:zn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},na=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new Y,qf=new Gt,Yf=new Gt,Tn=class extends na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Yf),e.subVectors(Yf,qf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Or=-90,Br=1,qc=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Or,Br,t,e);a.layers=this.layers,this.add(a);let c=new Tn(Or,Br,t,e);c.layers=this.layers,this.add(c);let l=new Tn(Or,Br,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ia=class extends Un{constructor(t=[],e=or,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yc=class extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:os});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Ii),new qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Dn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ra=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Zc=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$n,u=$n,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends Jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Xe,Zf=new Xe,Ic=[],Jf=new ki,sg=new Xe,Ho=new Ce,Wo=new Cs,Yr=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Jf.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Wo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Zf.multiplyMatrices(n,kr),Ho.matrixWorld=Zf,Ho.raycast(t,Ic);for(let o=0,a=Ic.length;o<a;o++){let c=Ic[o];c.instanceId=r,c.object=this,e.push(c)}Ic.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zc(new Float32Array(s*this.count),s,this.count,Il,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Iu=new Y,rg=new Y,og=new ye,Fi=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Iu.subVectors(n,e).cross(rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Iu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||og.getNormalMatrix(t),s=this.coplanarPoint(Iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Cs,Pc=new Y,Zr=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],b=s[10],g=s[11],m=s[12],I=s[13],S=s[14],E=s[15];if(n[0].setComponents(c-r,f-l,g-p,E-m).normalize(),n[1].setComponents(c+r,f+l,g+p,E+m).normalize(),n[2].setComponents(c+o,f+u,g+_,E+I).normalize(),n[3].setComponents(c-o,f-u,g-_,E-I).normalize(),n[4].setComponents(c-a,f-d,g-b,E-S).normalize(),e===Oi)n[5].setComponents(c+a,f+d,g+b,E+S).normalize();else if(e===Ko)n[5].setComponents(a,d,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pc.x=s.normal.x>0?t.max.x:t.min.x,Pc.y=s.normal.y>0?t.max.y:t.min.y,Pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ii=class extends Un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},aa=class extends Un{constructor(t,e,n=zs,s,r,o,a=$n,c=$n,l,u=Hr,d=1){if(u!==Hr&&u!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ca=class i extends cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Y,u=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class i extends cn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],_=0,b=[],g=n/2,m=0;I(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(p,2));function I(){let E=new Y,W=new Y,L=0,z=(e-t)/n;for(let G=0;G<=r;G++){let A=[],M=G/r,V=M*(e-t)+t;for(let tt=0;tt<=s;tt++){let K=tt/s,et=K*c+a,ut=Math.sin(et),it=Math.cos(et);W.x=V*ut,W.y=-M*n+g,W.z=V*it,d.push(W.x,W.y,W.z),E.set(ut,z,it).normalize(),f.push(E.x,E.y,E.z),p.push(K,1-M),A.push(_++)}b.push(A)}for(let G=0;G<s;G++)for(let A=0;A<r;A++){let M=b[A][G],V=b[A+1][G],tt=b[A+1][G+1],K=b[A][G+1];(t>0||A!==0)&&(u.push(M,V,K),L+=3),(e>0||A!==r-1)&&(u.push(V,tt,K),L+=3)}l.addGroup(m,L,0),m+=L}function S(E){let W=_,L=new Gt,z=new Y,G=0,A=E===!0?t:e,M=E===!0?1:-1;for(let tt=1;tt<=s;tt++)d.push(0,g*M,0),f.push(0,M,0),p.push(.5,.5),_++;let V=_;for(let tt=0;tt<=s;tt++){let et=tt/s*c+a,ut=Math.cos(et),it=Math.sin(et);z.x=A*it,z.y=g*M,z.z=A*ut,d.push(z.x,z.y,z.z),f.push(0,M,0),L.x=ut*.5+.5,L.y=it*.5*M+.5,p.push(L.x,L.y),_++}for(let tt=0;tt<s;tt++){let K=W+tt,et=V+tt;E===!0?u.push(et,et+1,K):u.push(et+1,et,K),G+=3}l.addGroup(m,G,E===!0?1:2),m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jc=class i extends cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(I){let S=new Y,E=new Y,W=new Y;for(let L=0;L<e.length;L+=3)p(e[L+0],S),p(e[L+1],E),p(e[L+2],W),c(S,E,W,I)}function c(I,S,E,W){let L=W+1,z=[];for(let G=0;G<=L;G++){z[G]=[];let A=I.clone().lerp(E,G/L),M=S.clone().lerp(E,G/L),V=L-G;for(let tt=0;tt<=V;tt++)tt===0&&G===L?z[G][tt]=A:z[G][tt]=A.clone().lerp(M,tt/V)}for(let G=0;G<L;G++)for(let A=0;A<2*(L-G)-1;A++){let M=Math.floor(A/2);A%2===0?(f(z[G][M+1]),f(z[G+1][M]),f(z[G][M])):(f(z[G][M+1]),f(z[G+1][M+1]),f(z[G+1][M]))}}function l(I){let S=new Y;for(let E=0;E<r.length;E+=3)S.x=r[E+0],S.y=r[E+1],S.z=r[E+2],S.normalize().multiplyScalar(I),r[E+0]=S.x,r[E+1]=S.y,r[E+2]=S.z}function u(){let I=new Y;for(let S=0;S<r.length;S+=3){I.x=r[S+0],I.y=r[S+1],I.z=r[S+2];let E=g(I)/2/Math.PI+.5,W=m(I)/Math.PI+.5;o.push(E,1-W)}_(),d()}function d(){for(let I=0;I<o.length;I+=6){let S=o[I+0],E=o[I+2],W=o[I+4],L=Math.max(S,E,W),z=Math.min(S,E,W);L>.9&&z<.1&&(S<.2&&(o[I+0]+=1),E<.2&&(o[I+2]+=1),W<.2&&(o[I+4]+=1))}}function f(I){r.push(I.x,I.y,I.z)}function p(I,S){let E=I*3;S.x=t[E+0],S.y=t[E+1],S.z=t[E+2]}function _(){let I=new Y,S=new Y,E=new Y,W=new Y,L=new Gt,z=new Gt,G=new Gt;for(let A=0,M=0;A<r.length;A+=9,M+=6){I.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),E.set(r[A+6],r[A+7],r[A+8]),L.set(o[M+0],o[M+1]),z.set(o[M+2],o[M+3]),G.set(o[M+4],o[M+5]),W.copy(I).add(S).add(E).divideScalar(3);let V=g(W);b(L,M+0,I,V),b(z,M+2,S,V),b(G,M+4,E,V)}}function b(I,S,E,W){W<0&&I.x===1&&(o[S]=I.x-1),E.x===0&&E.z===0&&(o[S]=W/2/Math.PI+.5)}function g(I){return Math.atan2(I.z,-I.x)}function m(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,c=new Xe;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new Y)}r[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$c=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lc=new Y,Pu=new dd,Lu=new dd,Du=new dd,Kc=class extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Lc.subVectors(s[0],s[1]).add(s[0]),l=Lc);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);b<1e-4&&(b=1),_<1e-4&&(_=b),g<1e-4&&(g=b),Pu.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,_,b,g),Lu.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,_,b,g),Du.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,_,b,g)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Lu.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Du.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Pu.calc(c),Lu.calc(c),Du.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $f(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ag(i,t){let e=1-i;return e*e*t}function cg(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function Yo(i,t,e,n){return ag(i,t)+cg(i,e)+lg(i,n)}function hg(i,t){let e=1-i;return e*e*e*t}function ug(i,t){let e=1-i;return 3*e*e*i*t}function dg(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function Zo(i,t,e,n,s){return hg(i,t)+ug(i,e)+dg(i,n)+fg(i,s)}var la=class extends si{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zo(t,s.x,r.x,o.x,a.x),Zo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jc=class extends si{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zo(t,s.x,r.x,o.x,a.x),Zo(t,s.y,r.y,o.y,a.y),Zo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends si{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends si{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends si{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends si{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y),Yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set($f(a,c.x,l.x,u.x,d.x),$f(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Kf=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:Kc,CubicBezierCurve:la,CubicBezierCurve3:jc,EllipseCurve:Jr,LineCurve:ha,LineCurve3:Qc,QuadraticBezierCurve:ua,QuadraticBezierCurve3:tl,SplineCurve:da}),el=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kf[s.type]().fromJSON(s))}return this}},er=class extends el{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new la(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Jr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$r=class extends er{constructor(t){super(t),this.uuid=ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new er().fromJSON(s))}return this}};function pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=yg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=e;f<s;f+=e){let p=i[f],_=i[f+1];p<a&&(a=p),_<c&&(c=_),p>u&&(u=p),_>d&&(d=_)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return fa(r,o,e,a,c,l,0),o}function Jp(i,t,e,n,s){let r;if(s===Ig(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=jf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=jf(o/n|0,i[o],i[o+1],r);return r&&Kr(r,r.next)&&(ma(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||Qe(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&wg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?gg(i,n,s,r):mg(i)){t.push(c.i,i.i,l.i),ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xg(nr(i),t),fa(i,t,e,n,s,r,2)):o===2&&_g(i,t,e,n,s,r):fa(nr(i),t,e,n,s,r,1);break}}}function mg(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=p&&qo(s,a,r,c,o,l,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function gg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,p=Math.min(a,c,l),_=Math.min(u,d,f),b=Math.max(a,c,l),g=Math.max(u,d,f),m=Vu(p,_,t,e,n),I=Vu(b,g,t,e,n),S=i.prevZ,E=i.nextZ;for(;S&&S.z>=m&&E&&E.z<=I;){if(S.x>=p&&S.x<=b&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&qo(a,u,c,d,l,f,S.x,S.y)&&Qe(S.prev,S,S.next)>=0||(S=S.prevZ,E.x>=p&&E.x<=b&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&qo(a,u,c,d,l,f,E.x,E.y)&&Qe(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=b&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&qo(a,u,c,d,l,f,S.x,S.y)&&Qe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;E&&E.z<=I;){if(E.x>=p&&E.x<=b&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&qo(a,u,c,d,l,f,E.x,E.y)&&Qe(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function xg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Kr(n,s)&&Kp(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function _g(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ag(o,a)){let c=jp(o,a);o=nr(o,o.next),c=nr(c,c.next),fa(o,t,e,n,s,r,0),fa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Tg(l))}s.sort(vg);for(let r=0;r<s.length;r++)e=Mg(s[r],e);return e}function vg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mg(i,t){let e=Sg(i,t);if(!e)return t;let n=jp(e,i);return nr(n,n.next),nr(e,e.next)}function Sg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Kr(i,e))return e;do{if(Kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&$p(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&bg(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function bg(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function wg(i,t,e,n){let s=i;do s.z===0&&(s.z=Vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Eg(s)}function Eg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $p(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$p(i,t,e,n,s,r,o,a)}function Ag(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cg(i,t)&&(pa(i,t)&&pa(t,i)&&Rg(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Kr(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Kr(i,t){return i.x===t.x&&i.y===t.y}function Kp(i,t,e,n){let s=Uc(Qe(i,t,e)),r=Uc(Qe(i,t,n)),o=Uc(Qe(e,n,i)),a=Uc(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Dc(i,e,t)||r===0&&Dc(i,n,t)||o===0&&Dc(e,i,n)||a===0&&Dc(e,t,n))}function Dc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uc(i){return i>0?1:i<0?-1:0}function Cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function Rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jp(i,t){let e=Gu(i.i,i.x,i.y),n=Gu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jf(i,t,e,n){let s=Gu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ig(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hu=class{static triangulate(t,e,n=2){return pg(t,e,n)}},Gr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qf(t),tp(n,t);let o=t.length;e.forEach(Qf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,tp(n,e[c]);let a=Hu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Qf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ps=class i extends Jc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yi=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,f=e/c,p=[],_=[],b=[],g=[];for(let m=0;m<u;m++){let I=m*f-o;for(let S=0;S<l;S++){let E=S*d-r;_.push(E,-I,0),b.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let I=0;I<a;I++){let S=I+l*m,E=I+l*(m+1),W=I+1+l*(m+1),L=I+1+l*m;p.push(S,E,L),p.push(E,W,L)}this.setIndex(p),this.setAttribute("position",new ve(_,3)),this.setAttribute("normal",new ve(b,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ga=class i extends cn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,f=(e-t)/s,p=new Y,_=new Gt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let m=r+g/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}d+=f}for(let b=0;b<s;b++){let g=b*(n+1);for(let m=0;m<n;m++){let I=m+g,S=I,E=I+n+1,W=I+n+2,L=I+1;a.push(S,E,L),a.push(E,W,L)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends cn{constructor(t=new $r([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function l(u){let d=s.length/3,f=u.extractPoints(e),p=f.shape,_=f.holes;Gr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=_.length;g<m;g++){let I=_[g];Gr.isClockWise(I)===!0&&(_[g]=I.reverse())}let b=Gr.triangulateShape(p,_);for(let g=0,m=_.length;g<m;g++){let I=_[g];p=p.concat(I)}for(let g=0,m=p.length;g<m;g++){let I=p[g];s.push(I.x,I.y,0),r.push(0,0,1),o.push(I.x,I.y)}for(let g=0,m=b.length;g<m;g++){let I=b[g],S=I[0]+d,E=I[1]+d,W=I[2]+d;n.push(S,E,W),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Pg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Pg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Vi=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new Y,f=new Y,p=[],_=[],b=[],g=[];for(let m=0;m<=n;m++){let I=[],S=m/n,E=0;m===0&&o===0?E=.5/e:m===n&&c===Math.PI&&(E=-.5/e);for(let W=0;W<=e;W++){let L=W/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+S*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),g.push(L+E,1-S),I.push(l++)}u.push(I)}for(let m=0;m<n;m++)for(let I=0;I<e;I++){let S=u[m][I+1],E=u[m][I],W=u[m+1][I],L=u[m+1][I+1];(m!==0||o>0)&&p.push(S,E,L),(m!==n-1||c<Math.PI)&&p.push(E,W,L)}this.setIndex(p),this.setAttribute("position",new ve(_,3)),this.setAttribute("normal",new ve(b,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _a=class i extends cn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new Y,d=new Y,f=new Y;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let b=_/s*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(b),d.y=(t+e*Math.cos(g))*Math.sin(b),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let b=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,I=(s+1)*p+_;o.push(b,g,I),o.push(g,m,I)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ir=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nl=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,c=2*n-e;break;case Ou:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),b=_*_,g=b*_,m=-f*g+2*f*b-f*_,I=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*_+1,S=(-1-p)*g+(1.5+p)*b+.5*_,E=p*g-p*b;for(let W=0;W!==a;++W)r[W]=m*o[u+W]+I*o[l+W]+S*o[c+W]+E*o[d+W];return r}},rl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},ol=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zc(e,this.TimeBufferType),this.values=zc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zc(t.times,Array),values:zc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case Nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Lg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let b=e[d+_];if(b!==e[f+_]||b!==e[p+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=kc;var Ls=class extends ri{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Jo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="color";var cl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var ll=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)rs.slerpFlat(r,0,o,l-a,o,l,c);return r}},ya=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ri{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Jo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";var Wu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ul=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null}}},Qp=new ul,jr=class{constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var dl=class extends jr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Wu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Wr("img");function c(){u(),Wu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var va=class extends jr{constructor(t){super(t)}load(t,e,n,s){let r=new Un,o=new dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},rr=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ma=class extends rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uu=new Xe,ep=new Y,np=new Y,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ip=new Xe,Xo=new Y,zu=new Y,Xu=class extends fl{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xo),zu.copy(n.position),zu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zu),n.updateMatrixWorld(),s.makeTranslation(-Xo.x,-Xo.y,-Xo.z),ip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip)}},Sa=class extends rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ba=class extends na{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qu=class extends fl{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wa=class extends rr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var pl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var fd="\\[\\]\\.:\\/",Dg=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",Ug="[^"+fd.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",pd),Ng=/(WCOD+)?/.source.replace("WCOD",Ug),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Bg=new RegExp("^"+zg+Ng+Fg+Og+"$"),kg=["material","materials","bones","map"],Yu=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Yu;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);function md(i,t,e,n){let s=Vg(n);switch(e){case id:return i*t;case Il:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case rd:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case sd:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case eh:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case od:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(i){switch(i){case Di:case td:return{byteLength:1,components:1};case eo:case ed:case no:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case zs:case Al:case Ui:return{byteLength:4,components:1};case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gg(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],b=d[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,d[f]=b)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let b=d[p];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U1=`uniform bool receiveShadow;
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
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,G1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,Jx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,Kx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define LAMBERT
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
}`,o_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,c_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,h_=`#define PHONG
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
}`,u_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,M_=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:Hg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:Zg,aomap_fragment:Jg,aomap_pars_fragment:$g,batching_pars_vertex:Kg,batching_vertex:jg,begin_vertex:Qg,beginnormal_vertex:t1,bsdfs:e1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:c1,color_pars_fragment:l1,color_pars_vertex:h1,color_vertex:u1,common:d1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:x1,emissivemap_pars_fragment:_1,colorspace_fragment:y1,colorspace_pars_fragment:v1,envmap_fragment:M1,envmap_common_pars_fragment:S1,envmap_pars_fragment:b1,envmap_pars_vertex:w1,envmap_physical_pars_fragment:z1,envmap_vertex:E1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:C1,fog_pars_fragment:R1,gradientmap_pars_fragment:I1,lightmap_pars_fragment:P1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:U1,lights_toon_fragment:N1,lights_toon_pars_fragment:F1,lights_phong_fragment:O1,lights_phong_pars_fragment:B1,lights_physical_fragment:k1,lights_physical_pars_fragment:V1,lights_fragment_begin:G1,lights_fragment_maps:H1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:K1,map_particle_pars_fragment:j1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:cx,normal_pars_vertex:lx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:_x,project_vertex:yx,dithering_fragment:vx,dithering_pars_fragment:Mx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Cx,skinning_pars_vertex:Rx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:Dx,tonemapping_fragment:Ux,tonemapping_pars_fragment:zx,transmission_fragment:Nx,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:kx,worldpos_vertex:Vx,background_vert:Gx,background_frag:Hx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:Zx,depth_frag:Jx,distanceRGBA_vert:$x,distanceRGBA_frag:Kx,equirect_vert:jx,equirect_frag:Qx,linedashed_vert:t_,linedashed_frag:e_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:r_,meshmatcap_vert:o_,meshmatcap_frag:a_,meshnormal_vert:c_,meshnormal_frag:l_,meshphong_vert:h_,meshphong_frag:u_,meshphysical_vert:d_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:x_,shadow_vert:__,shadow_frag:y_,sprite_vert:v_,sprite_frag:M_},Dt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Wi={basic:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new de(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:zn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:zn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new de(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:zn([Dt.points,Dt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:zn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:zn([Dt.common,Dt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:zn([Dt.sprite,Dt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:zn([Dt.common,Dt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:zn([Dt.lights,Dt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Wi.physical={uniforms:zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var oh={r:0,b:0,g:0},lr=new Pi,S_=new Xe;function b_(i,t,e,n,s,r,o){let a=new de(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function _(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?e:t).get(E)),E}function b(S){let E=!1,W=_(S);W===null?m(a,c):W&&W.isColor&&(m(W,1),E=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,E){let W=_(E);W&&(W.isCubeTexture||W.mapping===Ea)?(u===void 0&&(u=new Ce(new Is(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:cr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,z,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(E.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,W.isCubeTexture&&W.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=W,u.material.uniforms.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(S_.makeRotationFromEuler(lr)),u.material.toneMapped=Ue.getTransfer(W.colorSpace)!==He,(d!==W||f!==W.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=W,f=W.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):W&&W.isTexture&&(l===void 0&&(l=new Ce(new yi(2,2),new Li({name:"BackgroundMaterial",uniforms:cr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=W,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(W.colorSpace)!==He,W.matrixAutoUpdate===!0&&W.updateMatrix(),l.material.uniforms.uvTransform.value.copy(W.matrix),(d!==W||f!==W.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=W,f=W.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,E){S.getRGB(oh,ud(i)),n.buffers.color.setClear(oh.r,oh.g,oh.b,E,o)}function I(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),c=E,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(a,c)},render:b,addToRenderList:g,dispose:I}}function w_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,V,tt,K,et){let ut=!1,it=d(K,tt,V);r!==it&&(r=it,l(r.object)),ut=p(M,K,tt,et),ut&&_(M,K,tt,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,E(M,V,tt,K),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,V,tt){let K=tt.wireframe===!0,et=n[M.id];et===void 0&&(et={},n[M.id]=et);let ut=et[V.id];ut===void 0&&(ut={},et[V.id]=ut);let it=ut[K];return it===void 0&&(it=f(c()),ut[K]=it),it}function f(M){let V=[],tt=[],K=[];for(let et=0;et<e;et++)V[et]=0,tt[et]=0,K[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:tt,attributeDivisors:K,object:M,attributes:{},index:null}}function p(M,V,tt,K){let et=r.attributes,ut=V.attributes,it=0,xt=tt.getAttributes();for(let st in xt)if(xt[st].location>=0){let Ct=et[st],Xt=ut[st];if(Xt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(Xt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(Xt=M.instanceColor)),Ct===void 0||Ct.attribute!==Xt||Xt&&Ct.data!==Xt.data)return!0;it++}return r.attributesNum!==it||r.index!==K}function _(M,V,tt,K){let et={},ut=V.attributes,it=0,xt=tt.getAttributes();for(let st in xt)if(xt[st].location>=0){let Ct=ut[st];Ct===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(Ct=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(Ct=M.instanceColor));let Xt={};Xt.attribute=Ct,Ct&&Ct.data&&(Xt.data=Ct.data),et[st]=Xt,it++}r.attributes=et,r.attributesNum=it,r.index=K}function b(){let M=r.newAttributes;for(let V=0,tt=M.length;V<tt;V++)M[V]=0}function g(M){m(M,0)}function m(M,V){let tt=r.newAttributes,K=r.enabledAttributes,et=r.attributeDivisors;tt[M]=1,K[M]===0&&(i.enableVertexAttribArray(M),K[M]=1),et[M]!==V&&(i.vertexAttribDivisor(M,V),et[M]=V)}function I(){let M=r.newAttributes,V=r.enabledAttributes;for(let tt=0,K=V.length;tt<K;tt++)V[tt]!==M[tt]&&(i.disableVertexAttribArray(tt),V[tt]=0)}function S(M,V,tt,K,et,ut,it){it===!0?i.vertexAttribIPointer(M,V,tt,et,ut):i.vertexAttribPointer(M,V,tt,K,et,ut)}function E(M,V,tt,K){b();let et=K.attributes,ut=tt.getAttributes(),it=V.defaultAttributeValues;for(let xt in ut){let st=ut[xt];if(st.location>=0){let yt=et[xt];if(yt===void 0&&(xt==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),xt==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),yt!==void 0){let Ct=yt.normalized,Xt=yt.itemSize,le=t.get(yt);if(le===void 0)continue;let he=le.buffer,dt=le.type,bt=le.bytesPerElement,zt=dt===i.INT||dt===i.UNSIGNED_INT||yt.gpuType===Al;if(yt.isInterleavedBufferAttribute){let Lt=yt.data,jt=Lt.stride,be=yt.offset;if(Lt.isInstancedInterleavedBuffer){for(let Et=0;Et<st.locationSize;Et++)m(st.location+Et,Lt.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let Et=0;Et<st.locationSize;Et++)g(st.location+Et);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Et=0;Et<st.locationSize;Et++)S(st.location+Et,Xt/st.locationSize,dt,Ct,jt*bt,(be+Xt/st.locationSize*Et)*bt,zt)}else{if(yt.isInstancedBufferAttribute){for(let Lt=0;Lt<st.locationSize;Lt++)m(st.location+Lt,yt.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Lt=0;Lt<st.locationSize;Lt++)g(st.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Lt=0;Lt<st.locationSize;Lt++)S(st.location+Lt,Xt/st.locationSize,dt,Ct,Xt*bt,Xt/st.locationSize*Lt*bt,zt)}}else if(it!==void 0){let Ct=it[xt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(st.location,Ct);break;case 3:i.vertexAttrib3fv(st.location,Ct);break;case 4:i.vertexAttrib4fv(st.location,Ct);break;default:i.vertexAttrib1fv(st.location,Ct)}}}}I()}function W(){G();for(let M in n){let V=n[M];for(let tt in V){let K=V[tt];for(let et in K)u(K[et].object),delete K[et];delete V[tt]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;let V=n[M.id];for(let tt in V){let K=V[tt];for(let et in K)u(K[et].object),delete K[et];delete V[tt]}delete n[M.id]}function z(M){for(let V in n){let tt=n[V];if(tt[M.id]===void 0)continue;let K=tt[M.id];for(let et in K)u(K[et].object),delete K[et];delete tt[M.id]}}function G(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:A,dispose:W,releaseStatesOfGeometry:L,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:g,disableUnusedAttributes:I}}function E_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];e.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let _=0;for(let b=0;b<d;b++)_+=u[b]*f[b];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function T_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(z){return!(z!==vi&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){let G=z===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Di&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ui&&!G)}function c(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:I,maxVaryings:S,maxFragmentUniforms:E,vertexTextures:W,maxSamples:L}}function A_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):l();else{let I=r?0:n,S=I*4,E=m.clippingState||null;c.value=E,E=u(_,f,S,p);for(let W=0;W!==S;++W)E[W]=e[W];m.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,p,_){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,_!==!0||g===null){let m=p+b*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,E=p;S!==b;++S,E+=4)o.copy(d[S]).applyMatrix4(I,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function C_(i){let t=new WeakMap;function e(o,a){return a===to?o.mapping=or:a===El&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===to||a===El)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ao=4,tm=[.125,.215,.35,.446,.526,.582],dr=20,gd=new ba,em=new de,xd=null,_d=0,yd=0,vd=!1,ur=(1+Math.sqrt(5))/2,oo=1/ur,nm=[new Y(-ur,oo,0),new Y(ur,oo,0),new Y(-oo,0,ur),new Y(oo,0,ur),new Y(0,ur,-oo),new Y(0,ur,oo),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],R_=new Y,lh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=R_}=r;xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xd,_d,yd),this._renderer.xr.enabled=vd,t.scissorTest=!1,ah(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:no,format:vi,colorSpace:Qs,depthBuffer:!1},s=im(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=im(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I_(r)),this._blurMaterial=P_(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,gd)}_sceneToCubeUV(t,e,n,s,r){let c=new Tn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(em),d.toneMapping=as,d.autoClear=!1;let _=new _i({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),b=new Ce(new Is,_),g=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,g=!0):(_.color.copy(em),g=!0);for(let I=0;I<6;I++){let S=I%3;S===0?(c.up.set(0,l[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[I],r.y,r.z)):S===1?(c.up.set(0,0,l[I]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[I],r.z)):(c.up.set(0,l[I],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[I]));let E=this._cubeSize;ah(s,S*E,I>2?E:0,E,E),d.setRenderTarget(s),g&&d.render(b,c),d.render(t,c)}b.geometry.dispose(),b.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ah(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,gd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nm[(s-r-1)%nm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ce(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*dr-1),b=r/_,g=isFinite(r)?1+Math.floor(u*b):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let m=[],I=0;for(let z=0;z<dr;++z){let G=z/b,A=Math.exp(-G*G/2);m.push(A),z===0?I+=A:z<g&&(I+=2*A)}for(let z=0;z<m.length;z++)m[z]=m[z]/I;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-n;let E=this._sizeLods[s],W=3*E*(s>S-ao?s-S+ao:0),L=4*(this._cubeSize-E);ah(e,W,L,3*E,2*E),c.setRenderTarget(e),c.render(d,gd)}};function I_(i){let t=[],e=[],n=[],s=i,r=i-ao+1+tm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ao?c=tm[o-i+ao-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,b=3,g=2,m=1,I=new Float32Array(b*_*p),S=new Float32Array(g*_*p),E=new Float32Array(m*_*p);for(let L=0;L<p;L++){let z=L%3*2/3-1,G=L>2?0:-1,A=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];I.set(A,b*_*L),S.set(f,g*_*L);let M=[L,L,L,L,L,L];E.set(M,m*_*L)}let W=new cn;W.setAttribute("position",new Jn(I,b)),W.setAttribute("uv",new Jn(S,g)),W.setAttribute("faceIndex",new Jn(E,m)),t.push(W),s>ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function im(i,t,e){let n=new Bi(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ah(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function P_(i,t,e){let n=new Float32Array(dr),s=new Y(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Id(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function sm(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function rm(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function L_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===to||c===El,u=c===or||c===ar;if(l||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new lh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new lh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function D_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U_(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,_=d.attributes.position,b=0;if(p!==null){let I=p.array;b=p.version;for(let S=0,E=I.length;S<E;S+=3){let W=I[S+0],L=I[S+1],z=I[S+2];f.push(W,L,L,z,z,W)}}else if(_!==void 0){let I=_.array;b=_.version;for(let S=0,E=I.length/3-1;S<E;S+=3){let W=S+0,L=S+1,z=S+2;f.push(W,L,L,z,z,W)}}else return;let g=new(hd(f)?ea:ta)(f,1);g.version=b;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function z_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,n,1)}function d(f,p,_,b){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,b,0,_);let m=0;for(let I=0;I<_;I++)m+=p[I]*b[I];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let A=function(){z.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],S=0;p===!0&&(S=1),_===!0&&(S=2),b===!0&&(S=3);let E=a.attributes.position.count*S,W=1;E>t.maxTextureSize&&(W=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let L=new Float32Array(E*W*4*d),z=new jo(L,E,W,d);z.type=Ui,z.needsUpdate=!0;let G=S*4;for(let M=0;M<d;M++){let V=g[M],tt=m[M],K=I[M],et=E*W*4*M;for(let ut=0;ut<V.count;ut++){let it=ut*G;p===!0&&(s.fromBufferAttribute(V,ut),L[et+it+0]=s.x,L[et+it+1]=s.y,L[et+it+2]=s.z,L[et+it+3]=0),_===!0&&(s.fromBufferAttribute(tt,ut),L[et+it+4]=s.x,L[et+it+5]=s.y,L[et+it+6]=s.z,L[et+it+7]=0),b===!0&&(s.fromBufferAttribute(K,ut),L[et+it+8]=s.x,L[et+it+9]=s.y,L[et+it+10]=s.z,L[et+it+11]=K.itemSize===4?s.w:1)}}f={count:d,texture:z,size:new Gt(E,W)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wm=new Un,om=new aa(1,1),Em=new jo,Tm=new Wc,Am=new ia,am=[],cm=[],lm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uh(i,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),xn(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),xn(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;lm.set(n),i.uniformMatrix4fv(this.addr,!1,lm),xn(e,n)}}function q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(om.compareFunction=cd,r=om):r=wm,e.setTexture2D(t||r,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tm,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Am,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Em,s)}function sy(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return V_;case 35666:return G_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(i,t){i.uniform1fv(this.addr,t)}function oy(i,t){let e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function ay(i,t){let e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function cy(i,t){let e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function ly(i,t){let e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hy(i,t){let e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uy(i,t){let e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dy(i,t){i.uniform1iv(this.addr,t)}function fy(i,t){i.uniform2iv(this.addr,t)}function py(i,t){i.uniform3iv(this.addr,t)}function my(i,t){i.uniform4iv(this.addr,t)}function gy(i,t){i.uniform1uiv(this.addr,t)}function xy(i,t){i.uniform2uiv(this.addr,t)}function _y(i,t){i.uniform3uiv(this.addr,t)}function yy(i,t){i.uniform4uiv(this.addr,t)}function vy(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wm,r[o])}function My(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tm,r[o])}function Sy(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Am,r[o])}function by(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Em,r[o])}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}var Sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Md=/(\w+)(\])?(\[|\.)?/g;function dm(i,t){i.seq.push(t),i.map[t.id]=t}function Ey(i,t,e){let n=i.name,s=n.length;for(Md.lastIndex=0;;){let r=Md.exec(n),o=Md.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){dm(e,l===void 0?new Sd(a,i,t):new bd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new wd(a),dm(e,d)),e=d}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ey(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function fm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ty=37297,Ay=0;function Cy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pm=new ye;function Ry(i){Ue._getMatrix(pm,Ue.workingColorSpace,i);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cy(i.getShaderSource(t),o)}else return s}function Iy(i,t){let e=Ry(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Py(i,t){let e;switch(t){case Tp:e="Linear";break;case Ap:e="Reinhard";break;case Cp:e="Cineon";break;case wl:e="ACESFilmic";break;case Ip:e="AgX";break;case Pp:e="Neutral";break;case Rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new Y;function Ly(){Ue.getLuminanceCoefficients(ch);let i=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Uy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function La(i){return i!==""}function gm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(Ny,Oy)}var Fy=new Map;function Oy(i,t){let e=Se[t];if(e===void 0){let n=Fy.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ed(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(By,ky)}function ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ar:t="ENVMAP_MODE_REFRACTION";break}return t}function Wy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ju:t="ENVMAP_BLENDING_MULTIPLY";break;case wp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function Xy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Vy(e),l=Gy(e),u=Hy(e),d=Wy(e),f=Xy(e),p=Dy(e),_=Uy(r),b=s.createProgram(),g,m,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),m.length>0&&(m+=`
`)):(g=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),m=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?Se.tonemapping_pars_fragment:"",e.toneMapping!==as?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Ly(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=Ed(o),o=gm(o,e),o=xm(o,e),a=Ed(a),a=gm(a,e),a=xm(a,e),o=_m(o),a=_m(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=I+g+o,E=I+m+a,W=fm(s,s.VERTEX_SHADER,S),L=fm(s,s.FRAGMENT_SHADER,E);s.attachShader(b,W),s.attachShader(b,L),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function z(V){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(b).trim(),K=s.getShaderInfoLog(W).trim(),et=s.getShaderInfoLog(L).trim(),ut=!0,it=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,W,L);else{let xt=mm(s,W,"vertex"),st=mm(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+tt+`
`+xt+`
`+st)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(K===""||et==="")&&(it=!1);it&&(V.diagnostics={runnable:ut,programLog:tt,vertexShader:{log:K,prefix:g},fragmentShader:{log:et,prefix:m}})}s.deleteShader(W),s.deleteShader(L),G=new co(s,b),A=zy(s,b)}let G;this.getUniforms=function(){return G===void 0&&z(this),G};let A;this.getAttributes=function(){return A===void 0&&z(this),A};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,Ty)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=W,this.fragmentShader=L,this}var Yy=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ad(t),e.set(t,n)),n}},Ad=class{constructor(t){this.id=Yy++,this.code=t,this.usedTimes=0}};function Zy(i,t,e,n,s,r,o){let a=new Qo,c=new Td,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,M,V,tt,K){let et=tt.fog,ut=K.geometry,it=A.isMeshStandardMaterial?tt.environment:null,xt=(A.isMeshStandardMaterial?e:t).get(A.envMap||it),st=xt&&xt.mapping===Ea?xt.image.height:null,yt=_[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let Ct=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Xt=Ct!==void 0?Ct.length:0,le=0;ut.morphAttributes.position!==void 0&&(le=1),ut.morphAttributes.normal!==void 0&&(le=2),ut.morphAttributes.color!==void 0&&(le=3);let he,dt,bt,zt;if(yt){let at=Wi[yt];he=at.vertexShader,dt=at.fragmentShader}else he=A.vertexShader,dt=A.fragmentShader,c.update(A),bt=c.getVertexShaderID(A),zt=c.getFragmentShaderID(A);let Lt=i.getRenderTarget(),jt=i.state.buffers.depth.getReversed(),be=K.isInstancedMesh===!0,Et=K.isBatchedMesh===!0,we=!!A.map,Re=!!A.matcap,pe=!!xt,q=!!A.aoMap,qe=!!A.lightMap,Ee=!!A.bumpMap,me=!!A.normalMap,Ht=!!A.displacementMap,Ft=!!A.emissiveMap,te=!!A.metalnessMap,xe=!!A.roughnessMap,Te=A.anisotropy>0,N=A.clearcoat>0,w=A.dispersion>0,j=A.iridescence>0,ft=A.sheen>0,mt=A.transmission>0,lt=Te&&!!A.anisotropyMap,qt=N&&!!A.clearcoatMap,Tt=N&&!!A.clearcoatNormalMap,Wt=N&&!!A.clearcoatRoughnessMap,Zt=j&&!!A.iridescenceMap,_t=j&&!!A.iridescenceThicknessMap,Nt=ft&&!!A.sheenColorMap,Jt=ft&&!!A.sheenRoughnessMap,ie=!!A.specularMap,pt=!!A.specularColorMap,X=!!A.specularIntensityMap,H=mt&&!!A.transmissionMap,At=mt&&!!A.thicknessMap,v=!!A.gradientMap,U=!!A.alphaMap,F=A.alphaTest>0,O=!!A.alphaHash,J=!!A.extensions,Q=as;A.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(Q=i.toneMapping);let ht={shaderID:yt,shaderType:A.type,shaderName:A.name,vertexShader:he,fragmentShader:dt,defines:A.defines,customVertexShaderID:bt,customFragmentShaderID:zt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Et,batchingColor:Et&&K._colorsTexture!==null,instancing:be,instancingColor:be&&K.instanceColor!==null,instancingMorph:be&&K.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Qs,alphaToCoverage:!!A.alphaToCoverage,map:we,matcap:Re,envMap:pe,envMapMode:pe&&xt.mapping,envMapCubeUVHeight:st,aoMap:q,lightMap:qe,bumpMap:Ee,normalMap:me,displacementMap:f&&Ht,emissiveMap:Ft,normalMapObjectSpace:me&&A.normalMapType===zp,normalMapTangentSpace:me&&A.normalMapType===ad,metalnessMap:te,roughnessMap:xe,anisotropy:Te,anisotropyMap:lt,clearcoat:N,clearcoatMap:qt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Wt,dispersion:w,iridescence:j,iridescenceMap:Zt,iridescenceThicknessMap:_t,sheen:ft,sheenColorMap:Nt,sheenRoughnessMap:Jt,specularMap:ie,specularColorMap:pt,specularIntensityMap:X,transmission:mt,transmissionMap:H,thicknessMap:At,gradientMap:v,opaque:A.transparent===!1&&A.blending===Ks&&A.alphaToCoverage===!1,alphaMap:U,alphaTest:F,alphaHash:O,combine:A.combine,mapUv:we&&b(A.map.channel),aoMapUv:q&&b(A.aoMap.channel),lightMapUv:qe&&b(A.lightMap.channel),bumpMapUv:Ee&&b(A.bumpMap.channel),normalMapUv:me&&b(A.normalMap.channel),displacementMapUv:Ht&&b(A.displacementMap.channel),emissiveMapUv:Ft&&b(A.emissiveMap.channel),metalnessMapUv:te&&b(A.metalnessMap.channel),roughnessMapUv:xe&&b(A.roughnessMap.channel),anisotropyMapUv:lt&&b(A.anisotropyMap.channel),clearcoatMapUv:qt&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&b(A.sheenRoughnessMap.channel),specularMapUv:ie&&b(A.specularMap.channel),specularColorMapUv:pt&&b(A.specularColorMap.channel),specularIntensityMapUv:X&&b(A.specularIntensityMap.channel),transmissionMapUv:H&&b(A.transmissionMap.channel),thicknessMapUv:At&&b(A.thicknessMap.channel),alphaMapUv:U&&b(A.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(me||Te),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ut.attributes.uv&&(we||U),fog:!!et,useFog:A.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:jt,skinning:K.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:we&&A.map.isVideoTexture===!0&&Ue.getTransfer(A.map.colorSpace)===He,decodeVideoTextureEmissive:Ft&&A.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(A.emissiveMap.colorSpace)===He,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ln,flipSided:A.side===Wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:J&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&A.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function m(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let V in A.defines)M.push(V),M.push(A.defines[V]);return A.isRawShaderMaterial===!1&&(I(M,A),S(M,A),M.push(i.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function I(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function S(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function E(A){let M=_[A.type],V;if(M){let tt=Wi[M];V=Zp.clone(tt.uniforms)}else V=A.uniforms;return V}function W(A,M){let V;for(let tt=0,K=u.length;tt<K;tt++){let et=u[tt];if(et.cacheKey===M){V=et,++V.usedTimes;break}}return V===void 0&&(V=new qy(i,M,A,r),u.push(V)),V}function L(A){if(--A.usedTimes===0){let M=u.indexOf(A);u[M]=u[u.length-1],u.pop(),A.destroy()}}function z(A){c.remove(A)}function G(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:E,acquireProgram:W,releaseProgram:L,releaseShaderCache:z,programs:u,dispose:G}}function Jy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $y(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,_,b,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:b,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=b,m.group=g),t++,m}function a(d,f,p,_,b,g){let m=o(d,f,p,_,b,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(d,f,p,_,b,g){let m=o(d,f,p,_,b,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||$y),n.length>1&&n.sort(f||vm),s.length>1&&s.sort(f||vm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Ky(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mm,i.set(n,[o])):s>=r.length?(o=new Mm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new de};break;case"SpotLight":e={position:new Y,direction:new Y,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new jy,e=Qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let s=new Y,r=new Xe,o=new Xe;function a(l){let u=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,_=0,b=0,g=0,m=0,I=0,S=0,E=0,W=0,L=0,z=0;l.sort(ev);for(let A=0,M=l.length;A<M;A++){let V=l[A],tt=V.color,K=V.intensity,et=V.distance,ut=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=tt.r*K,d+=tt.g*K,f+=tt.b*K;else if(V.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(V.sh.coefficients[it],K);z++}else if(V.isDirectionalLight){let it=t.get(V);if(it.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let xt=V.shadow,st=e.get(V);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=ut,n.directionalShadowMatrix[p]=V.shadow.matrix,I++}n.directional[p]=it,p++}else if(V.isSpotLight){let it=t.get(V);it.position.setFromMatrixPosition(V.matrixWorld),it.color.copy(tt).multiplyScalar(K),it.distance=et,it.coneCos=Math.cos(V.angle),it.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),it.decay=V.decay,n.spot[b]=it;let xt=V.shadow;if(V.map&&(n.spotLightMap[W]=V.map,W++,xt.updateMatrices(V),V.castShadow&&L++),n.spotLightMatrix[b]=xt.matrix,V.castShadow){let st=e.get(V);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,n.spotShadow[b]=st,n.spotShadowMap[b]=ut,E++}b++}else if(V.isRectAreaLight){let it=t.get(V);it.color.copy(tt).multiplyScalar(K),it.halfWidth.set(V.width*.5,0,0),it.halfHeight.set(0,V.height*.5,0),n.rectArea[g]=it,g++}else if(V.isPointLight){let it=t.get(V);if(it.color.copy(V.color).multiplyScalar(V.intensity),it.distance=V.distance,it.decay=V.decay,V.castShadow){let xt=V.shadow,st=e.get(V);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,st.shadowCameraNear=xt.camera.near,st.shadowCameraFar=xt.camera.far,n.pointShadow[_]=st,n.pointShadowMap[_]=ut,n.pointShadowMatrix[_]=V.shadow.matrix,S++}n.point[_]=it,_++}else if(V.isHemisphereLight){let it=t.get(V);it.skyColor.copy(V.color).multiplyScalar(K),it.groundColor.copy(V.groundColor).multiplyScalar(K),n.hemi[m]=it,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let G=n.hash;(G.directionalLength!==p||G.pointLength!==_||G.spotLength!==b||G.rectAreaLength!==g||G.hemiLength!==m||G.numDirectionalShadows!==I||G.numPointShadows!==S||G.numSpotShadows!==E||G.numSpotMaps!==W||G.numLightProbes!==z)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=E+W-L,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=z,G.directionalLength=p,G.pointLength=_,G.spotLength=b,G.rectAreaLength=g,G.hemiLength=m,G.numDirectionalShadows=I,G.numPointShadows=S,G.numSpotShadows=E,G.numSpotMaps=W,G.numLightProbes=z,n.version=tv++)}function c(l,u){let d=0,f=0,p=0,_=0,b=0,g=u.matrixWorldInverse;for(let m=0,I=l.length;m<I;m++){let S=l[m];if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),b++}}}return{setup:a,setupView:c,state:n}}function Sm(i){let t=new nv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function iv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sm(i),t.set(s,[a])):r>=o.length?(a=new Sm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function ov(i,t,e){let n=new Zr,s=new Gt,r=new Gt,o=new Ge,a=new nl({depthPacking:Up}),c=new il,l={},u=e.maxTextureSize,d={[is]:Wn,[Wn]:is,[ln]:ln},f=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new cn;_.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ce(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let m=this.type;this.render=function(L,z,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let A=i.getRenderTarget(),M=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(os),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let K=m!==Gi&&this.type===Gi,et=m===Gi&&this.type!==Gi;for(let ut=0,it=L.length;ut<it;ut++){let xt=L[ut],st=xt.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let yt=st.getFrameExtents();if(s.multiply(yt),r.copy(st.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/yt.x),s.x=r.x*yt.x,st.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/yt.y),s.y=r.y*yt.y,st.mapSize.y=r.y)),st.map===null||K===!0||et===!0){let Xt=this.type!==Gi?{minFilter:$n,magFilter:$n}:{};st.map!==null&&st.map.dispose(),st.map=new Bi(s.x,s.y,Xt),st.map.texture.name=xt.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();let Ct=st.getViewportCount();for(let Xt=0;Xt<Ct;Xt++){let le=st.getViewport(Xt);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),tt.viewport(o),st.updateMatrices(xt,Xt),n=st.getFrustum(),E(z,G,st.camera,xt,this.type)}st.isPointLightShadow!==!0&&this.type===Gi&&I(st,G),st.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,M,V)};function I(L,z){let G=t.update(b);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Bi(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(z,null,G,f,b,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(z,null,G,p,b,null)}function S(L,z,G,A){let M=null,V=G.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(V!==void 0)M=V;else if(M=G.isPointLight===!0?c:a,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let tt=M.uuid,K=z.uuid,et=l[tt];et===void 0&&(et={},l[tt]=et);let ut=et[K];ut===void 0&&(ut=M.clone(),et[K]=ut,z.addEventListener("dispose",W)),M=ut}if(M.visible=z.visible,M.wireframe=z.wireframe,A===Gi?M.side=z.shadowSide!==null?z.shadowSide:z.side:M.side=z.shadowSide!==null?z.shadowSide:d[z.side],M.alphaMap=z.alphaMap,M.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,M.map=z.map,M.clipShadows=z.clipShadows,M.clippingPlanes=z.clippingPlanes,M.clipIntersection=z.clipIntersection,M.displacementMap=z.displacementMap,M.displacementScale=z.displacementScale,M.displacementBias=z.displacementBias,M.wireframeLinewidth=z.wireframeLinewidth,M.linewidth=z.linewidth,G.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let tt=i.properties.get(M);tt.light=G}return M}function E(L,z,G,A,M){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===Gi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,L.matrixWorld);let K=t.update(L),et=L.material;if(Array.isArray(et)){let ut=K.groups;for(let it=0,xt=ut.length;it<xt;it++){let st=ut[it],yt=et[st.materialIndex];if(yt&&yt.visible){let Ct=S(L,yt,A,M);L.onBeforeShadow(i,L,z,G,K,Ct,st),i.renderBufferDirect(G,null,K,Ct,L,st),L.onAfterShadow(i,L,z,G,K,Ct,st)}}}else if(et.visible){let ut=S(L,et,A,M);L.onBeforeShadow(i,L,z,G,K,ut,null),i.renderBufferDirect(G,null,K,ut,L,null),L.onAfterShadow(i,L,z,G,K,ut,null)}}let tt=L.children;for(let K=0,et=tt.length;K<et;K++)E(tt[K],z,G,A,M)}function W(L){L.target.removeEventListener("dispose",W);for(let G in l){let A=l[G],M=L.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var av={[xl]:_l,[yl]:Sl,[vl]:bl,[js]:Ml,[_l]:xl,[Sl]:yl,[bl]:vl,[Ml]:js};function cv(i,t){function e(){let H=!1,At=new Ge,v=null,U=new Ge(0,0,0,0);return{setMask:function(F){v!==F&&!H&&(i.colorMask(F,F,F,F),v=F)},setLocked:function(F){H=F},setClear:function(F,O,J,Q,ht){ht===!0&&(F*=Q,O*=Q,J*=Q),At.set(F,O,J,Q),U.equals(At)===!1&&(i.clearColor(F,O,J,Q),U.copy(At))},reset:function(){H=!1,v=null,U.set(-1,0,0,0)}}}function n(){let H=!1,At=!1,v=null,U=null,F=null;return{setReversed:function(O){if(At!==O){let J=t.get("EXT_clip_control");O?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),At=O;let Q=F;F=null,this.setClear(Q)}},getReversed:function(){return At},setTest:function(O){O?Lt(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(O){v!==O&&!H&&(i.depthMask(O),v=O)},setFunc:function(O){if(At&&(O=av[O]),U!==O){switch(O){case xl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=O}},setLocked:function(O){H=O},setClear:function(O){F!==O&&(At&&(O=1-O),i.clearDepth(O),F=O)},reset:function(){H=!1,v=null,U=null,F=null,At=!1}}}function s(){let H=!1,At=null,v=null,U=null,F=null,O=null,J=null,Q=null,ht=null;return{setTest:function(at){H||(at?Lt(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(at){At!==at&&!H&&(i.stencilMask(at),At=at)},setFunc:function(at,vt,gt){(v!==at||U!==vt||F!==gt)&&(i.stencilFunc(at,vt,gt),v=at,U=vt,F=gt)},setOp:function(at,vt,gt){(O!==at||J!==vt||Q!==gt)&&(i.stencilOp(at,vt,gt),O=at,J=vt,Q=gt)},setLocked:function(at){H=at},setClear:function(at){ht!==at&&(i.clearStencil(at),ht=at)},reset:function(){H=!1,At=null,v=null,U=null,F=null,O=null,J=null,Q=null,ht=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],_=null,b=!1,g=null,m=null,I=null,S=null,E=null,W=null,L=null,z=new de(0,0,0),G=0,A=!1,M=null,V=null,tt=null,K=null,et=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,xt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(st)[1]),it=xt>=1):st.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),it=xt>=2);let yt=null,Ct={},Xt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),he=new Ge().fromArray(Xt),dt=new Ge().fromArray(le);function bt(H,At,v,U){let F=new Uint8Array(4),O=i.createTexture();i.bindTexture(H,O),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<v;J++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(At+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return O}let zt={};zt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(js),Ee(!1),me(Zu),Lt(i.CULL_FACE),q(os);function Lt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function jt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function be(H,At){return d[H]!==At?(i.bindFramebuffer(H,At),d[H]=At,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Et(H,At){let v=p,U=!1;if(H){v=f.get(At),v===void 0&&(v=[],f.set(At,v));let F=H.textures;if(v.length!==F.length||v[0]!==i.COLOR_ATTACHMENT0){for(let O=0,J=F.length;O<J;O++)v[O]=i.COLOR_ATTACHMENT0+O;v.length=F.length,U=!0}}else v[0]!==i.BACK&&(v[0]=i.BACK,U=!0);U&&i.drawBuffers(v)}function we(H){return _!==H?(i.useProgram(H),_=H,!0):!1}let Re={[As]:i.FUNC_ADD,[ap]:i.FUNC_SUBTRACT,[cp]:i.FUNC_REVERSE_SUBTRACT};Re[lp]=i.MIN,Re[hp]=i.MAX;let pe={[up]:i.ZERO,[dp]:i.ONE,[fp]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function q(H,At,v,U,F,O,J,Q,ht,at){if(H===os){b===!0&&(jt(i.BLEND),b=!1);return}if(b===!1&&(Lt(i.BLEND),b=!0),H!==op){if(H!==g||at!==A){if((m!==As||E!==As)&&(i.blendEquation(i.FUNC_ADD),m=As,E=As),at)switch(H){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}I=null,S=null,W=null,L=null,z.set(0,0,0),G=0,g=H,A=at}return}F=F||At,O=O||v,J=J||U,(At!==m||F!==E)&&(i.blendEquationSeparate(Re[At],Re[F]),m=At,E=F),(v!==I||U!==S||O!==W||J!==L)&&(i.blendFuncSeparate(pe[v],pe[U],pe[O],pe[J]),I=v,S=U,W=O,L=J),(Q.equals(z)===!1||ht!==G)&&(i.blendColor(Q.r,Q.g,Q.b,ht),z.copy(Q),G=ht),g=H,A=!1}function qe(H,At){H.side===ln?jt(i.CULL_FACE):Lt(i.CULL_FACE);let v=H.side===Wn;At&&(v=!v),Ee(v),H.blending===Ks&&H.transparent===!1?q(os):q(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let U=H.stencilWrite;a.setTest(U),U&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ft(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function me(H){H!==sp?(Lt(i.CULL_FACE),H!==V&&(H===Zu?i.cullFace(i.BACK):H===rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),V=H}function Ht(H){H!==tt&&(it&&i.lineWidth(H),tt=H)}function Ft(H,At,v){H?(Lt(i.POLYGON_OFFSET_FILL),(K!==At||et!==v)&&(i.polygonOffset(At,v),K=At,et=v)):jt(i.POLYGON_OFFSET_FILL)}function te(H){H?Lt(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function xe(H){H===void 0&&(H=i.TEXTURE0+ut-1),yt!==H&&(i.activeTexture(H),yt=H)}function Te(H,At,v){v===void 0&&(yt===null?v=i.TEXTURE0+ut-1:v=yt);let U=Ct[v];U===void 0&&(U={type:void 0,texture:void 0},Ct[v]=U),(U.type!==H||U.texture!==At)&&(yt!==v&&(i.activeTexture(v),yt=v),i.bindTexture(H,At||zt[H]),U.type=H,U.texture=At)}function N(){let H=Ct[yt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Zt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(H){he.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),he.copy(H))}function Jt(H){dt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),dt.copy(H))}function ie(H,At){let v=l.get(At);v===void 0&&(v=new WeakMap,l.set(At,v));let U=v.get(H);U===void 0&&(U=i.getUniformBlockIndex(At,H.name),v.set(H,U))}function pt(H,At){let U=l.get(At).get(H);c.get(At)!==U&&(i.uniformBlockBinding(At,U,H.__bindingPointIndex),c.set(At,U))}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},yt=null,Ct={},d={},f=new WeakMap,p=[],_=null,b=!1,g=null,m=null,I=null,S=null,E=null,W=null,L=null,z=new de(0,0,0),G=0,A=!1,M=null,V=null,tt=null,K=null,et=null,he.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:jt,bindFramebuffer:be,drawBuffers:Et,useProgram:we,setBlending:q,setMaterial:qe,setFlipSided:Ee,setCullFace:me,setLineWidth:Ht,setPolygonOffset:Ft,setScissorTest:te,activeTexture:xe,bindTexture:Te,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:j,texImage2D:Zt,texImage3D:_t,updateUBOMapping:ie,uniformBlockBinding:pt,texStorage2D:Tt,texStorage3D:Wt,texSubImage2D:ft,texSubImage3D:mt,compressedTexSubImage2D:lt,compressedTexSubImage3D:qt,scissor:Nt,viewport:Jt,reset:X}}function lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,w){return p?new OffscreenCanvas(N,w):Wr("canvas")}function b(N,w,j){let ft=1,mt=Te(N);if((mt.width>j||mt.height>j)&&(ft=j/Math.max(mt.width,mt.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let lt=Math.floor(ft*mt.width),qt=Math.floor(ft*mt.height);d===void 0&&(d=_(lt,qt));let Tt=w?_(lt,qt):d;return Tt.width=lt,Tt.height=qt,Tt.getContext("2d").drawImage(N,0,0,lt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+lt+"x"+qt+")."),Tt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,w,j,ft,mt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let lt=w;if(w===i.RED&&(j===i.FLOAT&&(lt=i.R32F),j===i.HALF_FLOAT&&(lt=i.R16F),j===i.UNSIGNED_BYTE&&(lt=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.R8UI),j===i.UNSIGNED_SHORT&&(lt=i.R16UI),j===i.UNSIGNED_INT&&(lt=i.R32UI),j===i.BYTE&&(lt=i.R8I),j===i.SHORT&&(lt=i.R16I),j===i.INT&&(lt=i.R32I)),w===i.RG&&(j===i.FLOAT&&(lt=i.RG32F),j===i.HALF_FLOAT&&(lt=i.RG16F),j===i.UNSIGNED_BYTE&&(lt=i.RG8)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.RG8UI),j===i.UNSIGNED_SHORT&&(lt=i.RG16UI),j===i.UNSIGNED_INT&&(lt=i.RG32UI),j===i.BYTE&&(lt=i.RG8I),j===i.SHORT&&(lt=i.RG16I),j===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),j===i.UNSIGNED_INT&&(lt=i.RGB32UI),j===i.BYTE&&(lt=i.RGB8I),j===i.SHORT&&(lt=i.RGB16I),j===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),j===i.UNSIGNED_INT&&(lt=i.RGBA32UI),j===i.BYTE&&(lt=i.RGBA8I),j===i.SHORT&&(lt=i.RGBA16I),j===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),w===i.RGBA){let qt=mt?$o:Ue.getTransfer(ft);j===i.FLOAT&&(lt=i.RGBA32F),j===i.HALF_FLOAT&&(lt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(lt=qt===He?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function E(N,w){let j;return N?w===null||w===zs||w===io?j=i.DEPTH24_STENCIL8:w===Ui?j=i.DEPTH32F_STENCIL8:w===eo&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zs||w===io?j=i.DEPTH_COMPONENT24:w===Ui?j=i.DEPTH_COMPONENT32F:w===eo&&(j=i.DEPTH_COMPONENT16),j}function W(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==$n&&N.minFilter!==Ii?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function L(N){let w=N.target;w.removeEventListener("dispose",L),G(w),w.isVideoTexture&&u.delete(w)}function z(N){let w=N.target;w.removeEventListener("dispose",z),M(w)}function G(N){let w=n.get(N);if(w.__webglInit===void 0)return;let j=N.source,ft=f.get(j);if(ft){let mt=ft[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&A(N),Object.keys(ft).length===0&&f.delete(j)}n.remove(N)}function A(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let j=N.source,ft=f.get(j);delete ft[w.__cacheKey],o.memory.textures--}function M(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let mt=0;mt<w.__webglFramebuffer[ft].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[ft][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=N.textures;for(let ft=0,mt=j.length;ft<mt;ft++){let lt=n.get(j[ft]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(j[ft])}n.remove(N)}let V=0;function tt(){V=0}function K(){let N=V;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function et(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ut(N,w){let j=n.get(N);if(N.isVideoTexture&&te(N),N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){let ft=N.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{zt(j,N,w);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function it(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){zt(j,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function xt(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){zt(j,N,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function st(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){Lt(j,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let yt={[xi]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},Ct={[$n]:i.NEAREST,[Lp]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Xt={[Np]:i.NEVER,[Gp]:i.ALWAYS,[Fp]:i.LESS,[cd]:i.LEQUAL,[Op]:i.EQUAL,[Vp]:i.GEQUAL,[Bp]:i.GREATER,[kp]:i.NOTEQUAL};function le(N,w){if(w.type===Ui&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ii||w.magFilter===Tl||w.magFilter===Ta||w.magFilter===Hi||w.minFilter===Ii||w.minFilter===Tl||w.minFilter===Ta||w.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,yt[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,yt[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,yt[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ct[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ct[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Xt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$n||w.minFilter!==Ta&&w.minFilter!==Hi||w.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",L));let ft=w.source,mt=f.get(ft);mt===void 0&&(mt={},f.set(ft,mt));let lt=et(w);if(lt!==N.__cacheKey){mt[lt]===void 0&&(mt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),mt[lt].usedTimes++;let qt=mt[N.__cacheKey];qt!==void 0&&(mt[N.__cacheKey].usedTimes--,qt.usedTimes===0&&A(w)),N.__cacheKey=lt,N.__webglTexture=mt[lt].texture}return j}function dt(N,w,j){return Math.floor(Math.floor(N/j)/w)}function bt(N,w,j,ft){let lt=N.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,ft,w.data);else{lt.sort((_t,Nt)=>_t.start-Nt.start);let qt=0;for(let _t=1;_t<lt.length;_t++){let Nt=lt[qt],Jt=lt[_t],ie=Nt.start+Nt.count,pt=dt(Jt.start,w.width,4),X=dt(Nt.start,w.width,4);Jt.start<=ie+1&&pt===X&&dt(Jt.start+Jt.count-1,w.width,4)===pt?Nt.count=Math.max(Nt.count,Jt.start+Jt.count-Nt.start):(++qt,lt[qt]=Jt)}lt.length=qt+1;let Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let _t=0,Nt=lt.length;_t<Nt;_t++){let Jt=lt[_t],ie=Math.floor(Jt.start/4),pt=Math.ceil(Jt.count/4),X=ie%w.width,H=Math.floor(ie/w.width),At=pt,v=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,X),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,X,H,At,v,j,ft,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Zt)}}function zt(N,w,j){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let mt=he(N,w),lt=w.source;e.bindTexture(ft,N.__webglTexture,i.TEXTURE0+j);let qt=n.get(lt);if(lt.version!==qt.__version||mt===!0){e.activeTexture(i.TEXTURE0+j);let Tt=Ue.getPrimaries(Ue.workingColorSpace),Wt=w.colorSpace===cs?null:Ue.getPrimaries(w.colorSpace),Zt=w.colorSpace===cs||Tt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let _t=b(w.image,!1,s.maxTextureSize);_t=xe(w,_t);let Nt=r.convert(w.format,w.colorSpace),Jt=r.convert(w.type),ie=S(w.internalFormat,Nt,Jt,w.colorSpace,w.isVideoTexture);le(ft,w);let pt,X=w.mipmaps,H=w.isVideoTexture!==!0,At=qt.__version===void 0||mt===!0,v=lt.dataReady,U=W(w,_t);if(w.isDepthTexture)ie=E(w.format===so,w.type),At&&(H?e.texStorage2D(i.TEXTURE_2D,1,ie,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,ie,_t.width,_t.height,0,Nt,Jt,null));else if(w.isDataTexture)if(X.length>0){H&&At&&e.texStorage2D(i.TEXTURE_2D,U,ie,X[0].width,X[0].height);for(let F=0,O=X.length;F<O;F++)pt=X[F],H?v&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,pt.width,pt.height,Nt,Jt,pt.data):e.texImage2D(i.TEXTURE_2D,F,ie,pt.width,pt.height,0,Nt,Jt,pt.data);w.generateMipmaps=!1}else H?(At&&e.texStorage2D(i.TEXTURE_2D,U,ie,_t.width,_t.height),v&&bt(w,_t,Nt,Jt)):e.texImage2D(i.TEXTURE_2D,0,ie,_t.width,_t.height,0,Nt,Jt,_t.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,U,ie,X[0].width,X[0].height,_t.depth);for(let F=0,O=X.length;F<O;F++)if(pt=X[F],w.format!==vi)if(Nt!==null)if(H){if(v)if(w.layerUpdates.size>0){let J=md(pt.width,pt.height,w.format,w.type);for(let Q of w.layerUpdates){let ht=pt.data.subarray(Q*J/pt.data.BYTES_PER_ELEMENT,(Q+1)*J/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,Q,pt.width,pt.height,1,Nt,ht)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,pt.width,pt.height,_t.depth,Nt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,ie,pt.width,pt.height,_t.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?v&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,pt.width,pt.height,_t.depth,Nt,Jt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,F,ie,pt.width,pt.height,_t.depth,0,Nt,Jt,pt.data)}else{H&&At&&e.texStorage2D(i.TEXTURE_2D,U,ie,X[0].width,X[0].height);for(let F=0,O=X.length;F<O;F++)pt=X[F],w.format!==vi?Nt!==null?H?v&&e.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,pt.width,pt.height,Nt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,F,ie,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?v&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,pt.width,pt.height,Nt,Jt,pt.data):e.texImage2D(i.TEXTURE_2D,F,ie,pt.width,pt.height,0,Nt,Jt,pt.data)}else if(w.isDataArrayTexture)if(H){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,U,ie,_t.width,_t.height,_t.depth),v)if(w.layerUpdates.size>0){let F=md(_t.width,_t.height,w.format,w.type);for(let O of w.layerUpdates){let J=_t.data.subarray(O*F/_t.data.BYTES_PER_ELEMENT,(O+1)*F/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,_t.width,_t.height,1,Nt,Jt,J)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Nt,Jt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,_t.width,_t.height,_t.depth,0,Nt,Jt,_t.data);else if(w.isData3DTexture)H?(At&&e.texStorage3D(i.TEXTURE_3D,U,ie,_t.width,_t.height,_t.depth),v&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Nt,Jt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,ie,_t.width,_t.height,_t.depth,0,Nt,Jt,_t.data);else if(w.isFramebufferTexture){if(At)if(H)e.texStorage2D(i.TEXTURE_2D,U,ie,_t.width,_t.height);else{let F=_t.width,O=_t.height;for(let J=0;J<U;J++)e.texImage2D(i.TEXTURE_2D,J,ie,F,O,0,Nt,Jt,null),F>>=1,O>>=1}}else if(X.length>0){if(H&&At){let F=Te(X[0]);e.texStorage2D(i.TEXTURE_2D,U,ie,F.width,F.height)}for(let F=0,O=X.length;F<O;F++)pt=X[F],H?v&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,Nt,Jt,pt):e.texImage2D(i.TEXTURE_2D,F,ie,Nt,Jt,pt);w.generateMipmaps=!1}else if(H){if(At){let F=Te(_t);e.texStorage2D(i.TEXTURE_2D,U,ie,F.width,F.height)}v&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Jt,_t)}else e.texImage2D(i.TEXTURE_2D,0,ie,Nt,Jt,_t);g(w)&&m(ft),qt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Lt(N,w,j){if(w.image.length!==6)return;let ft=he(N,w),mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let lt=n.get(mt);if(mt.version!==lt.__version||ft===!0){e.activeTexture(i.TEXTURE0+j);let qt=Ue.getPrimaries(Ue.workingColorSpace),Tt=w.colorSpace===cs?null:Ue.getPrimaries(w.colorSpace),Wt=w.colorSpace===cs||qt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Zt=w.isCompressedTexture||w.image[0].isCompressedTexture,_t=w.image[0]&&w.image[0].isDataTexture,Nt=[];for(let O=0;O<6;O++)!Zt&&!_t?Nt[O]=b(w.image[O],!0,s.maxCubemapSize):Nt[O]=_t?w.image[O].image:w.image[O],Nt[O]=xe(w,Nt[O]);let Jt=Nt[0],ie=r.convert(w.format,w.colorSpace),pt=r.convert(w.type),X=S(w.internalFormat,ie,pt,w.colorSpace),H=w.isVideoTexture!==!0,At=lt.__version===void 0||ft===!0,v=mt.dataReady,U=W(w,Jt);le(i.TEXTURE_CUBE_MAP,w);let F;if(Zt){H&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,U,X,Jt.width,Jt.height);for(let O=0;O<6;O++){F=Nt[O].mipmaps;for(let J=0;J<F.length;J++){let Q=F[J];w.format!==vi?ie!==null?H?v&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J,0,0,Q.width,Q.height,ie,Q.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J,X,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?v&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J,0,0,Q.width,Q.height,ie,pt,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J,X,Q.width,Q.height,0,ie,pt,Q.data)}}}else{if(F=w.mipmaps,H&&At){F.length>0&&U++;let O=Te(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,U,X,O.width,O.height)}for(let O=0;O<6;O++)if(_t){H?v&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Nt[O].width,Nt[O].height,ie,pt,Nt[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,X,Nt[O].width,Nt[O].height,0,ie,pt,Nt[O].data);for(let J=0;J<F.length;J++){let ht=F[J].image[O].image;H?v&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J+1,0,0,ht.width,ht.height,ie,pt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J+1,X,ht.width,ht.height,0,ie,pt,ht.data)}}else{H?v&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,ie,pt,Nt[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,X,ie,pt,Nt[O]);for(let J=0;J<F.length;J++){let Q=F[J];H?v&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J+1,0,0,ie,pt,Q.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,J+1,X,ie,pt,Q.image[O])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),lt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function jt(N,w,j,ft,mt,lt){let qt=r.convert(j.format,j.colorSpace),Tt=r.convert(j.type),Wt=S(j.internalFormat,qt,Tt,j.colorSpace),Zt=n.get(w),_t=n.get(j);if(_t.__renderTarget=w,!Zt.__hasExternalTextures){let Nt=Math.max(1,w.width>>lt),Jt=Math.max(1,w.height>>lt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,lt,Wt,Nt,Jt,w.depth,0,qt,Tt,null):e.texImage2D(mt,lt,Wt,Nt,Jt,0,qt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,mt,_t.__webglTexture,0,Ht(w)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,mt,_t.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(N,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ft=w.depthTexture,mt=ft&&ft.isDepthTexture?ft.type:null,lt=E(w.stencilBuffer,mt),qt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=Ht(w);Ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,lt,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,N)}else{let ft=w.textures;for(let mt=0;mt<ft.length;mt++){let lt=ft[mt],qt=r.convert(lt.format,lt.colorSpace),Tt=r.convert(lt.type),Wt=S(lt.internalFormat,qt,Tt,lt.colorSpace),Zt=Ht(w);j&&Ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Wt,w.width,w.height):Ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,Wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(w.depthTexture);ft.__renderTarget=w,(!ft.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ut(w.depthTexture,0);let mt=ft.__webglTexture,lt=Ht(w);if(w.depthTexture.format===Hr)Ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(w.depthTexture.format===so)Ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function we(N){let w=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ft=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",mt)};ft.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=ft}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let ft=N.texture.mipmaps;ft&&ft.length>0?Et(w.__webglFramebuffer[0],N):Et(w.__webglFramebuffer,N)}else if(j){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),be(w.__webglDepthbuffer[ft],N,!1);else{let mt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,lt)}}else{let ft=N.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),be(w.__webglDepthbuffer,N,!1);else{let mt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(N,w,j){let ft=n.get(N);w!==void 0&&jt(ft.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&we(N)}function pe(N){let w=N.texture,j=n.get(N),ft=n.get(w);N.addEventListener("dispose",z);let mt=N.textures,lt=N.isWebGLCubeRenderTarget===!0,qt=mt.length>1;if(qt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,o.memory.textures++),lt){j.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[Tt]=[];for(let Wt=0;Wt<w.mipmaps.length;Wt++)j.__webglFramebuffer[Tt][Wt]=i.createFramebuffer()}else j.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)j.__webglFramebuffer[Tt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(qt)for(let Tt=0,Wt=mt.length;Tt<Wt;Tt++){let Zt=n.get(mt[Tt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ft(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Tt=0;Tt<mt.length;Tt++){let Wt=mt[Tt];j.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Tt]);let Zt=r.convert(Wt.format,Wt.colorSpace),_t=r.convert(Wt.type),Nt=S(Wt.internalFormat,Zt,_t,Wt.colorSpace,N.isXRRenderTarget===!0),Jt=Ht(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Nt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),be(j.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let Tt=0;Tt<6;Tt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Wt=0;Wt<w.mipmaps.length;Wt++)jt(j.__webglFramebuffer[Tt][Wt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt);else jt(j.__webglFramebuffer[Tt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Tt=0,Wt=mt.length;Tt<Wt;Tt++){let Zt=mt[Tt],_t=n.get(Zt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),le(i.TEXTURE_2D,Zt),jt(j.__webglFramebuffer,N,Zt,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),g(Zt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ft.__webglTexture),le(Tt,w),w.mipmaps&&w.mipmaps.length>0)for(let Wt=0;Wt<w.mipmaps.length;Wt++)jt(j.__webglFramebuffer[Wt],N,w,i.COLOR_ATTACHMENT0,Tt,Wt);else jt(j.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Tt,0);g(w)&&m(Tt),e.unbindTexture()}N.depthBuffer&&we(N)}function q(N){let w=N.textures;for(let j=0,ft=w.length;j<ft;j++){let mt=w[j];if(g(mt)){let lt=I(N),qt=n.get(mt).__webglTexture;e.bindTexture(lt,qt),m(lt),e.unbindTexture()}}}let qe=[],Ee=[];function me(N){if(N.samples>0){if(Ft(N)===!1){let w=N.textures,j=N.width,ft=N.height,mt=i.COLOR_BUFFER_BIT,lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(N),Tt=w.length>1;if(Tt)for(let Zt=0;Zt<w.length;Zt++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);let Wt=N.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Zt=0;Zt<w.length;Zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Zt]);let _t=n.get(w[Zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,j,ft,0,0,j,ft,mt,i.NEAREST),c===!0&&(qe.length=0,Ee.length=0,qe.push(i.COLOR_ATTACHMENT0+Zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(qe.push(lt),Ee.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Zt=0;Zt<w.length;Zt++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Zt]);let _t=n.get(w[Zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ht(N){return Math.min(s.maxSamples,N.samples)}function Ft(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function te(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function xe(N,w){let j=N.colorSpace,ft=N.format,mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Qs&&j!==cs&&(Ue.getTransfer(j)===He?(ft!==vi||mt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function Te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=tt,this.setTexture2D=ut,this.setTexture2DArray=it,this.setTexture3D=xt,this.setTextureCube=st,this.rebindTextures=Re,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=Ft}function hv(i,t){function e(n,s=cs){let r,o=Ue.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.BYTE;if(n===ed)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===vi)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===so)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===rd)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Aa||n===Ca||n===Ra||n===Ia)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===zl||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===eh||n===nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===ih||n===sh||n===rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:uv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,_=null,b=new Cd,g=e.getContextAttributes(),m=null,I=null,S=[],E=[],W=new Gt,L=null,z=new Tn;z.viewport=new Ge;let G=new Tn;G.viewport=new Ge;let A=[z,G],M=new pl,V=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let bt=S[dt];return bt===void 0&&(bt=new qr,S[dt]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(dt){let bt=S[dt];return bt===void 0&&(bt=new qr,S[dt]=bt),bt.getGripSpace()},this.getHand=function(dt){let bt=S[dt];return bt===void 0&&(bt=new qr,S[dt]=bt),bt.getHandSpace()};function K(dt){let bt=E.indexOf(dt.inputSource);if(bt===-1)return;let zt=S[bt];zt!==void 0&&(zt.update(dt.inputSource,dt.frame,l||o),zt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function et(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",ut);for(let dt=0;dt<S.length;dt++){let bt=E[dt];bt!==null&&(E[dt]=null,S[dt].disconnect(bt))}V=null,tt=null,b.reset(),t.setRenderTarget(m),p=null,f=null,d=null,s=null,I=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){a=dt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(dt){l=dt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",et),s.addEventListener("inputsourceschange",ut),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(W),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Lt=null,jt=null;g.depth&&(jt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=g.stencil?so:Hr,Lt=g.stencil?io:zs);let be={colorFormat:e.RGBA8,depthFormat:jt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(be),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new Bi(f.textureWidth,f.textureHeight,{format:vi,type:Di,depthTexture:new aa(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let zt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new Bi(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ut(dt){for(let bt=0;bt<dt.removed.length;bt++){let zt=dt.removed[bt],Lt=E.indexOf(zt);Lt>=0&&(E[Lt]=null,S[Lt].disconnect(zt))}for(let bt=0;bt<dt.added.length;bt++){let zt=dt.added[bt],Lt=E.indexOf(zt);if(Lt===-1){for(let be=0;be<S.length;be++)if(be>=E.length){E.push(zt),Lt=be;break}else if(E[be]===null){E[be]=zt,Lt=be;break}if(Lt===-1)break}let jt=S[Lt];jt&&jt.connect(zt)}}let it=new Y,xt=new Y;function st(dt,bt,zt){it.setFromMatrixPosition(bt.matrixWorld),xt.setFromMatrixPosition(zt.matrixWorld);let Lt=it.distanceTo(xt),jt=bt.projectionMatrix.elements,be=zt.projectionMatrix.elements,Et=jt[14]/(jt[10]-1),we=jt[14]/(jt[10]+1),Re=(jt[9]+1)/jt[5],pe=(jt[9]-1)/jt[5],q=(jt[8]-1)/jt[0],qe=(be[8]+1)/be[0],Ee=Et*q,me=Et*qe,Ht=Lt/(-q+qe),Ft=Ht*-q;if(bt.matrixWorld.decompose(dt.position,dt.quaternion,dt.scale),dt.translateX(Ft),dt.translateZ(Ht),dt.matrixWorld.compose(dt.position,dt.quaternion,dt.scale),dt.matrixWorldInverse.copy(dt.matrixWorld).invert(),jt[10]===-1)dt.projectionMatrix.copy(bt.projectionMatrix),dt.projectionMatrixInverse.copy(bt.projectionMatrixInverse);else{let te=Et+Ht,xe=we+Ht,Te=Ee-Ft,N=me+(Lt-Ft),w=Re*we/xe*te,j=pe*we/xe*te;dt.projectionMatrix.makePerspective(Te,N,w,j,te,xe),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert()}}function yt(dt,bt){bt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(bt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let bt=dt.near,zt=dt.far;b.texture!==null&&(b.depthNear>0&&(bt=b.depthNear),b.depthFar>0&&(zt=b.depthFar)),M.near=G.near=z.near=bt,M.far=G.far=z.far=zt,(V!==M.near||tt!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),V=M.near,tt=M.far),z.layers.mask=dt.layers.mask|2,G.layers.mask=dt.layers.mask|4,M.layers.mask=z.layers.mask|G.layers.mask;let Lt=dt.parent,jt=M.cameras;yt(M,Lt);for(let be=0;be<jt.length;be++)yt(jt[be],Lt);jt.length===2?st(M,z,G):M.projectionMatrix.copy(z.projectionMatrix),Ct(dt,M,Lt)};function Ct(dt,bt,zt){zt===null?dt.matrix.copy(bt.matrixWorld):(dt.matrix.copy(zt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(bt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(bt.projectionMatrix),dt.projectionMatrixInverse.copy(bt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=Vc*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(dt){c=dt,f!==null&&(f.fixedFoveation=dt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=dt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let Xt=null;function le(dt,bt){if(u=bt.getViewerPose(l||o),_=bt,u!==null){let zt=u.views;p!==null&&(t.setRenderTargetFramebuffer(I,p.framebuffer),t.setRenderTarget(I));let Lt=!1;zt.length!==M.cameras.length&&(M.cameras.length=0,Lt=!0);for(let Et=0;Et<zt.length;Et++){let we=zt[Et],Re=null;if(p!==null)Re=p.getViewport(we);else{let q=d.getViewSubImage(f,we);Re=q.viewport,Et===0&&(t.setRenderTargetTextures(I,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(I))}let pe=A[Et];pe===void 0&&(pe=new Tn,pe.layers.enable(Et),pe.viewport=new Ge,A[Et]=pe),pe.matrix.fromArray(we.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(we.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Re.x,Re.y,Re.width,Re.height),Et===0&&(M.matrix.copy(pe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Lt===!0&&M.cameras.push(pe)}let jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Et=d.getDepthInformation(zt[0]);Et&&Et.isValid&&Et.texture&&b.init(t,Et,s.renderState)}}for(let zt=0;zt<S.length;zt++){let Lt=E[zt],jt=S[zt];Lt!==null&&jt!==void 0&&jt.update(Lt,bt,l||o)}Xt&&Xt(dt,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),_=null}let he=new bm;he.setAnimationLoop(le),this.setAnimationLoop=function(dt){Xt=dt},this.dispose=function(){}}},hr=new Pi,fv=new Xe;function pv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ud(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,I,S,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,I,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let I=t.get(m),S=I.envMap,E=I.envMapRotation;S&&(g.envMap.value=S,hr.copy(E),hr.x*=-1,hr.y*=-1,hr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(hr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,I,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*I,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,I){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let I=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,S){let E=S.program;n.uniformBlockBinding(I,E)}function l(I,S){let E=s[I.id];E===void 0&&(_(I),E=u(I),s[I.id]=E,I.addEventListener("dispose",g));let W=S.program;n.updateUBOMapping(I,W);let L=t.render.frame;r[I.id]!==L&&(f(I),r[I.id]=L)}function u(I){let S=d();I.__bindingPointIndex=S;let E=i.createBuffer(),W=I.__size,L=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,W,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function d(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let S=s[I.id],E=I.uniforms,W=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,z=E.length;L<z;L++){let G=Array.isArray(E[L])?E[L]:[E[L]];for(let A=0,M=G.length;A<M;A++){let V=G[A];if(p(V,L,A,W)===!0){let tt=V.__offset,K=Array.isArray(V.value)?V.value:[V.value],et=0;for(let ut=0;ut<K.length;ut++){let it=K[ut],xt=b(it);typeof it=="number"||typeof it=="boolean"?(V.__data[0]=it,i.bufferSubData(i.UNIFORM_BUFFER,tt+et,V.__data)):it.isMatrix3?(V.__data[0]=it.elements[0],V.__data[1]=it.elements[1],V.__data[2]=it.elements[2],V.__data[3]=0,V.__data[4]=it.elements[3],V.__data[5]=it.elements[4],V.__data[6]=it.elements[5],V.__data[7]=0,V.__data[8]=it.elements[6],V.__data[9]=it.elements[7],V.__data[10]=it.elements[8],V.__data[11]=0):(it.toArray(V.__data,et),et+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,tt,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,S,E,W){let L=I.value,z=S+"_"+E;if(W[z]===void 0)return typeof L=="number"||typeof L=="boolean"?W[z]=L:W[z]=L.clone(),!0;{let G=W[z];if(typeof L=="number"||typeof L=="boolean"){if(G!==L)return W[z]=L,!0}else if(G.equals(L)===!1)return G.copy(L),!0}return!1}function _(I){let S=I.uniforms,E=0,W=16;for(let z=0,G=S.length;z<G;z++){let A=Array.isArray(S[z])?S[z]:[S[z]];for(let M=0,V=A.length;M<V;M++){let tt=A[M],K=Array.isArray(tt.value)?tt.value:[tt.value];for(let et=0,ut=K.length;et<ut;et++){let it=K[et],xt=b(it),st=E%W,yt=st%xt.boundary,Ct=st+yt;E+=yt,Ct!==0&&W-Ct<xt.storage&&(E+=W-Ct),tt.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=E,E+=xt.storage}}}let L=E%W;return L>0&&(E+=W-L),I.__size=E,I.__cache={},this}function b(I){let S={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(S.boundary=4,S.storage=4):I.isVector2?(S.boundary=8,S.storage=8):I.isVector3||I.isColor?(S.boundary=16,S.storage=12):I.isVector4?(S.boundary=16,S.storage=16):I.isMatrix3?(S.boundary=48,S.storage=48):I.isMatrix4?(S.boundary=64,S.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),S}function g(I){let S=I.target;S.removeEventListener("dispose",g);let E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var hh=class{constructor(t={}){let{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),b=new Int32Array(4),g=null,m=null,I=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,W=!1;this._outputColorSpace=Ze;let L=0,z=0,G=null,A=-1,M=null,V=new Ge,tt=new Ge,K=null,et=new de(0),ut=0,it=e.width,xt=e.height,st=1,yt=null,Ct=null,Xt=new Ge(0,0,it,xt),le=new Ge(0,0,it,xt),he=!1,dt=new Zr,bt=!1,zt=!1,Lt=new Xe,jt=new Xe,be=new Y,Et=new Ge,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function pe(){return G===null?st:1}let q=n;function qe(R,$){return e.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",U,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",O,!1),q===null){let $="webgl2";if(q=qe($,R),q===null)throw qe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ee,me,Ht,Ft,te,xe,Te,N,w,j,ft,mt,lt,qt,Tt,Wt,Zt,_t,Nt,Jt,ie,pt,X,H;function At(){Ee=new D_(q),Ee.init(),pt=new hv(q,Ee),me=new T_(q,Ee,t,pt),Ht=new cv(q,Ee),me.reverseDepthBuffer&&f&&Ht.buffers.depth.setReversed(!0),Ft=new N_(q),te=new Jy,xe=new lv(q,Ee,Ht,te,me,pt,Ft),Te=new C_(E),N=new L_(E),w=new Gg(q),X=new w_(q,w),j=new U_(q,w,Ft,X),ft=new O_(q,j,w,Ft),Nt=new F_(q,me,xe),Wt=new A_(te),mt=new Zy(E,Te,N,Ee,me,X,Wt),lt=new pv(E,te),qt=new Ky,Tt=new iv(Ee),_t=new b_(E,Te,N,Ht,ft,p,c),Zt=new ov(E,ft,me),H=new mv(q,Ft,me,Ht),Jt=new E_(q,Ee,Ft),ie=new z_(q,Ee,Ft),Ft.programs=mt.programs,E.capabilities=me,E.extensions=Ee,E.properties=te,E.renderLists=qt,E.shadowMap=Zt,E.state=Ht,E.info=Ft}At();let v=new Rd(E,q);this.xr=v,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R!==void 0&&(st=R,this.setSize(it,xt,!1))},this.getSize=function(R){return R.set(it,xt)},this.setSize=function(R,$,nt=!0){if(v.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=R,xt=$,e.width=Math.floor(R*st),e.height=Math.floor($*st),nt===!0&&(e.style.width=R+"px",e.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(it*st,xt*st).floor()},this.setDrawingBufferSize=function(R,$,nt){it=R,xt=$,st=nt,e.width=Math.floor(R*nt),e.height=Math.floor($*nt),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(Xt)},this.setViewport=function(R,$,nt,ot){R.isVector4?Xt.set(R.x,R.y,R.z,R.w):Xt.set(R,$,nt,ot),Ht.viewport(V.copy(Xt).multiplyScalar(st).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,$,nt,ot){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,$,nt,ot),Ht.scissor(tt.copy(le).multiplyScalar(st).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){Ht.setScissorTest(he=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){Ct=R},this.getClearColor=function(R){return R.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,nt=!0){let ot=0;if(R){let Z=!1;if(G!==null){let Mt=G.texture.format;Z=Mt===Dl||Mt===Ll||Mt===Pl}if(Z){let Mt=G.texture.type,Rt=Mt===Di||Mt===zs||Mt===eo||Mt===io||Mt===Cl||Mt===Rl,Bt=_t.getClearColor(),Vt=_t.getClearAlpha(),ee=Bt.r,re=Bt.g,Pt=Bt.b;Rt?(_[0]=ee,_[1]=re,_[2]=Pt,_[3]=Vt,q.clearBufferuiv(q.COLOR,0,_)):(b[0]=ee,b[1]=re,b[2]=Pt,b[3]=Vt,q.clearBufferiv(q.COLOR,0,b))}else ot|=q.COLOR_BUFFER_BIT}$&&(ot|=q.DEPTH_BUFFER_BIT),nt&&(ot|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",U,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",O,!1),_t.dispose(),qt.dispose(),Tt.dispose(),te.dispose(),Te.dispose(),N.dispose(),ft.dispose(),X.dispose(),H.dispose(),mt.dispose(),v.dispose(),v.removeEventListener("sessionstart",Ot),v.removeEventListener("sessionend",It),St.stop()};function U(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;let R=Ft.autoReset,$=Zt.enabled,nt=Zt.autoUpdate,ot=Zt.needsUpdate,Z=Zt.type;At(),Ft.autoReset=R,Zt.enabled=$,Zt.autoUpdate=nt,Zt.needsUpdate=ot,Zt.type=Z}function O(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let $=R.target;$.removeEventListener("dispose",J),Q($)}function Q(R){ht(R),te.remove(R)}function ht(R){let $=te.get(R).programs;$!==void 0&&($.forEach(function(nt){mt.releaseProgram(nt)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,nt,ot,Z,Mt){$===null&&($=we);let Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,Bt=ci(R,$,nt,ot,Z);Ht.setMaterial(ot,Rt);let Vt=nt.index,ee=1;if(ot.wireframe===!0){if(Vt=j.getWireframeAttribute(nt),Vt===void 0)return;ee=2}let re=nt.drawRange,Pt=nt.attributes.position,Yt=re.start*ee,Ie=(re.start+re.count)*ee;Mt!==null&&(Yt=Math.max(Yt,Mt.start*ee),Ie=Math.min(Ie,(Mt.start+Mt.count)*ee)),Vt!==null?(Yt=Math.max(Yt,0),Ie=Math.min(Ie,Vt.count)):Pt!=null&&(Yt=Math.max(Yt,0),Ie=Math.min(Ie,Pt.count));let $e=Ie-Yt;if($e<0||$e===1/0)return;X.setup(Z,ot,Bt,nt,Vt);let Pe,Me=Jt;if(Vt!==null&&(Pe=w.get(Vt),Me=ie,Me.setIndex(Pe)),Z.isMesh)ot.wireframe===!0?(Ht.setLineWidth(ot.wireframeLinewidth*pe()),Me.setMode(q.LINES)):Me.setMode(q.TRIANGLES);else if(Z.isLine){let oe=ot.linewidth;oe===void 0&&(oe=1),Ht.setLineWidth(oe*pe()),Z.isLineSegments?Me.setMode(q.LINES):Z.isLineLoop?Me.setMode(q.LINE_LOOP):Me.setMode(q.LINE_STRIP)}else Z.isPoints?Me.setMode(q.POINTS):Z.isSprite&&Me.setMode(q.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let oe=Z._multiDrawStarts,pn=Z._multiDrawCounts,ze=Z._multiDrawCount,Qn=Vt?w.get(Vt).bytesPerElement:1,us=te.get(ot).currentProgram.getUniforms();for(let kn=0;kn<ze;kn++)us.setValue(q,"_gl_DrawID",kn),Me.render(oe[kn]/Qn,pn[kn])}else if(Z.isInstancedMesh)Me.renderInstances(Yt,$e,Z.count);else if(nt.isInstancedBufferGeometry){let oe=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,pn=Math.min(nt.instanceCount,oe);Me.renderInstances(Yt,$e,pn)}else Me.render(Yt,$e)};function at(R,$,nt){R.transparent===!0&&R.side===ln&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,ke(R,$,nt),R.side=is,R.needsUpdate=!0,ke(R,$,nt),R.side=ln):ke(R,$,nt)}this.compile=function(R,$,nt=null){nt===null&&(nt=R),m=Tt.get(nt),m.init($),S.push(m),nt.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==nt&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ot=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){let Bt=Mt[Rt];at(Bt,nt,Z),ot.add(Bt)}else at(Mt,nt,Z),ot.add(Mt)}),m=S.pop(),ot},this.compileAsync=function(R,$,nt=null){let ot=this.compile(R,$,nt);return new Promise(Z=>{function Mt(){if(ot.forEach(function(Rt){te.get(Rt).currentProgram.isReady()&&ot.delete(Rt)}),ot.size===0){Z(R);return}setTimeout(Mt,10)}Ee.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let vt=null;function gt(R){vt&&vt(R)}function Ot(){St.stop()}function It(){St.start()}let St=new bm;St.setAnimationLoop(gt),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(R){vt=R,v.setAnimationLoop(R),R===null?St.stop():St.start()},v.addEventListener("sessionstart",Ot),v.addEventListener("sessionend",It),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),v.enabled===!0&&v.isPresenting===!0&&(v.cameraAutoUpdate===!0&&v.updateCamera($),$=v.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,$,G),m=Tt.get(R,S.length),m.init($),S.push(m),jt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),dt.setFromProjectionMatrix(jt),zt=this.localClippingEnabled,bt=Wt.init(this.clippingPlanes,zt),g=qt.get(R,I.length),g.init(),I.push(g),v.enabled===!0&&v.isPresenting===!0){let Mt=E.xr.getDepthSensingMesh();Mt!==null&&Kt(Mt,$,-1/0,E.sortObjects)}Kt(R,$,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(yt,Ct),Re=v.enabled===!1||v.isPresenting===!1||v.hasDepthSensing()===!1,Re&&_t.addToRenderList(g,R),this.info.render.frame++,bt===!0&&Wt.beginShadows();let nt=m.state.shadowsArray;Zt.render(nt,R,$),bt===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=g.opaque,Z=g.transmissive;if(m.setupLights(),$.isArrayCamera){let Mt=$.cameras;if(Z.length>0)for(let Rt=0,Bt=Mt.length;Rt<Bt;Rt++){let Vt=Mt[Rt];se(ot,Z,R,Vt)}Re&&_t.render(R);for(let Rt=0,Bt=Mt.length;Rt<Bt;Rt++){let Vt=Mt[Rt];Qt(g,R,Vt,Vt.viewport)}}else Z.length>0&&se(ot,Z,R,$),Re&&_t.render(R),Qt(g,R,$);G!==null&&z===0&&(xe.updateMultisampleRenderTarget(G),xe.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(E,R,$),X.resetDefaultState(),A=-1,M=null,S.pop(),S.length>0?(m=S[S.length-1],bt===!0&&Wt.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function Kt(R,$,nt,ot){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)nt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||dt.intersectsSprite(R)){ot&&Et.setFromMatrixPosition(R.matrixWorld).applyMatrix4(jt);let Rt=ft.update(R),Bt=R.material;Bt.visible&&g.push(R,Rt,Bt,nt,Et.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||dt.intersectsObject(R))){let Rt=ft.update(R),Bt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Et.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Et.copy(Rt.boundingSphere.center)),Et.applyMatrix4(R.matrixWorld).applyMatrix4(jt)),Array.isArray(Bt)){let Vt=Rt.groups;for(let ee=0,re=Vt.length;ee<re;ee++){let Pt=Vt[ee],Yt=Bt[Pt.materialIndex];Yt&&Yt.visible&&g.push(R,Rt,Yt,nt,Et.z,Pt)}}else Bt.visible&&g.push(R,Rt,Bt,nt,Et.z,null)}}let Mt=R.children;for(let Rt=0,Bt=Mt.length;Rt<Bt;Rt++)Kt(Mt[Rt],$,nt,ot)}function Qt(R,$,nt,ot){let Z=R.opaque,Mt=R.transmissive,Rt=R.transparent;m.setupLightsView(nt),bt===!0&&Wt.setGlobalState(E.clippingPlanes,nt),ot&&Ht.viewport(V.copy(ot)),Z.length>0&&kt(Z,$,nt),Mt.length>0&&kt(Mt,$,nt),Rt.length>0&&kt(Rt,$,nt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function se(R,$,nt,ot){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ot.id]===void 0&&(m.state.transmissionRenderTarget[ot.id]=new Bi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?no:Di,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let Mt=m.state.transmissionRenderTarget[ot.id],Rt=ot.viewport||V;Mt.setSize(Rt.z*E.transmissionResolutionScale,Rt.w*E.transmissionResolutionScale);let Bt=E.getRenderTarget();E.setRenderTarget(Mt),E.getClearColor(et),ut=E.getClearAlpha(),ut<1&&E.setClearColor(16777215,.5),E.clear(),Re&&_t.render(nt);let Vt=E.toneMapping;E.toneMapping=as;let ee=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),m.setupLightsView(ot),bt===!0&&Wt.setGlobalState(E.clippingPlanes,ot),kt(R,nt,ot),xe.updateMultisampleRenderTarget(Mt),xe.updateRenderTargetMipmap(Mt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Pt=0,Yt=$.length;Pt<Yt;Pt++){let Ie=$[Pt],$e=Ie.object,Pe=Ie.geometry,Me=Ie.material,oe=Ie.group;if(Me.side===ln&&$e.layers.test(ot.layers)){let pn=Me.side;Me.side=Wn,Me.needsUpdate=!0,ae($e,nt,ot,Pe,Me,oe),Me.side=pn,Me.needsUpdate=!0,re=!0}}re===!0&&(xe.updateMultisampleRenderTarget(Mt),xe.updateRenderTargetMipmap(Mt))}E.setRenderTarget(Bt),E.setClearColor(et,ut),ee!==void 0&&(ot.viewport=ee),E.toneMapping=Vt}function kt(R,$,nt){let ot=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Mt=R.length;Z<Mt;Z++){let Rt=R[Z],Bt=Rt.object,Vt=Rt.geometry,ee=Rt.group,re=Rt.material;re.allowOverride===!0&&ot!==null&&(re=ot),Bt.layers.test(nt.layers)&&ae(Bt,$,nt,Vt,re,ee)}}function ae(R,$,nt,ot,Z,Mt){R.onBeforeRender(E,$,nt,ot,Z,Mt),R.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(E,$,nt,ot,R,Mt),Z.transparent===!0&&Z.side===ln&&Z.forceSinglePass===!1?(Z.side=Wn,Z.needsUpdate=!0,E.renderBufferDirect(nt,$,ot,Z,R,Mt),Z.side=is,Z.needsUpdate=!0,E.renderBufferDirect(nt,$,ot,Z,R,Mt),Z.side=ln):E.renderBufferDirect(nt,$,ot,Z,R,Mt),R.onAfterRender(E,$,nt,ot,Z,Mt)}function ke(R,$,nt){$.isScene!==!0&&($=we);let ot=te.get(R),Z=m.state.lights,Mt=m.state.shadowsArray,Rt=Z.state.version,Bt=mt.getParameters(R,Z.state,Mt,$,nt),Vt=mt.getProgramCacheKey(Bt),ee=ot.programs;ot.environment=R.isMeshStandardMaterial?$.environment:null,ot.fog=$.fog,ot.envMap=(R.isMeshStandardMaterial?N:Te).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",J),ee=new Map,ot.programs=ee);let re=ee.get(Vt);if(re!==void 0){if(ot.currentProgram===re&&ot.lightsStateVersion===Rt)return Bn(R,Bt),re}else Bt.uniforms=mt.getUniforms(R),R.onBeforeCompile(Bt,E),re=mt.acquireProgram(Bt,Vt),ee.set(Vt,re),ot.uniforms=Bt.uniforms;let Pt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=Wt.uniform),Bn(R,Bt),ot.needsLights=An(R),ot.lightsStateVersion=Rt,ot.needsLights&&(Pt.ambientLightColor.value=Z.state.ambient,Pt.lightProbe.value=Z.state.probe,Pt.directionalLights.value=Z.state.directional,Pt.directionalLightShadows.value=Z.state.directionalShadow,Pt.spotLights.value=Z.state.spot,Pt.spotLightShadows.value=Z.state.spotShadow,Pt.rectAreaLights.value=Z.state.rectArea,Pt.ltc_1.value=Z.state.rectAreaLTC1,Pt.ltc_2.value=Z.state.rectAreaLTC2,Pt.pointLights.value=Z.state.point,Pt.pointLightShadows.value=Z.state.pointShadow,Pt.hemisphereLights.value=Z.state.hemi,Pt.directionalShadowMap.value=Z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Pt.spotShadowMap.value=Z.state.spotShadowMap,Pt.spotLightMatrix.value=Z.state.spotLightMatrix,Pt.spotLightMap.value=Z.state.spotLightMap,Pt.pointShadowMap.value=Z.state.pointShadowMap,Pt.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=re,ot.uniformsList=null,re}function en(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=co.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Bn(R,$){let nt=te.get(R);nt.outputColorSpace=$.outputColorSpace,nt.batching=$.batching,nt.batchingColor=$.batchingColor,nt.instancing=$.instancing,nt.instancingColor=$.instancingColor,nt.instancingMorph=$.instancingMorph,nt.skinning=$.skinning,nt.morphTargets=$.morphTargets,nt.morphNormals=$.morphNormals,nt.morphColors=$.morphColors,nt.morphTargetsCount=$.morphTargetsCount,nt.numClippingPlanes=$.numClippingPlanes,nt.numIntersection=$.numClipIntersection,nt.vertexAlphas=$.vertexAlphas,nt.vertexTangents=$.vertexTangents,nt.toneMapping=$.toneMapping}function ci(R,$,nt,ot,Z){$.isScene!==!0&&($=we),xe.resetTextureUnits();let Mt=$.fog,Rt=ot.isMeshStandardMaterial?$.environment:null,Bt=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qs,Vt=(ot.isMeshStandardMaterial?N:Te).get(ot.envMap||Rt),ee=ot.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,re=!!nt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Pt=!!nt.morphAttributes.position,Yt=!!nt.morphAttributes.normal,Ie=!!nt.morphAttributes.color,$e=as;ot.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&($e=E.toneMapping);let Pe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Me=Pe!==void 0?Pe.length:0,oe=te.get(ot),pn=m.state.lights;if(bt===!0&&(zt===!0||R!==M)){let bn=R===M&&ot.id===A;Wt.setState(ot,R,bn)}let ze=!1;ot.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==pn.state.version||oe.outputColorSpace!==Bt||Z.isBatchedMesh&&oe.batching===!1||!Z.isBatchedMesh&&oe.batching===!0||Z.isBatchedMesh&&oe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&oe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&oe.instancing===!1||!Z.isInstancedMesh&&oe.instancing===!0||Z.isSkinnedMesh&&oe.skinning===!1||!Z.isSkinnedMesh&&oe.skinning===!0||Z.isInstancedMesh&&oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&oe.instancingMorph===!1&&Z.morphTexture!==null||oe.envMap!==Vt||ot.fog===!0&&oe.fog!==Mt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Wt.numPlanes||oe.numIntersection!==Wt.numIntersection)||oe.vertexAlphas!==ee||oe.vertexTangents!==re||oe.morphTargets!==Pt||oe.morphNormals!==Yt||oe.morphColors!==Ie||oe.toneMapping!==$e||oe.morphTargetsCount!==Me)&&(ze=!0):(ze=!0,oe.__version=ot.version);let Qn=oe.currentProgram;ze===!0&&(Qn=ke(ot,$,Z));let us=!1,kn=!1,Bs=!1,Oe=Qn.getUniforms(),Le=oe.uniforms;if(Ht.useProgram(Qn.program)&&(us=!0,kn=!0,Bs=!0),ot.id!==A&&(A=ot.id,kn=!0),us||M!==R){Ht.buffers.depth.getReversed()?(Lt.copy(R.projectionMatrix),Xp(Lt),qp(Lt),Oe.setValue(q,"projectionMatrix",Lt)):Oe.setValue(q,"projectionMatrix",R.projectionMatrix),Oe.setValue(q,"viewMatrix",R.matrixWorldInverse);let wn=Oe.map.cameraPosition;wn!==void 0&&wn.setValue(q,be.setFromMatrixPosition(R.matrixWorld)),me.logarithmicDepthBuffer&&Oe.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Oe.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,kn=!0,Bs=!0)}if(Z.isSkinnedMesh){Oe.setOptional(q,Z,"bindMatrix"),Oe.setOptional(q,Z,"bindMatrixInverse");let bn=Z.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Oe.setValue(q,"boneTexture",bn.boneTexture,xe))}Z.isBatchedMesh&&(Oe.setOptional(q,Z,"batchingTexture"),Oe.setValue(q,"batchingTexture",Z._matricesTexture,xe),Oe.setOptional(q,Z,"batchingIdTexture"),Oe.setValue(q,"batchingIdTexture",Z._indirectTexture,xe),Oe.setOptional(q,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Oe.setValue(q,"batchingColorTexture",Z._colorsTexture,xe));let un=nt.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Nt.update(Z,nt,Qn),(kn||oe.receiveShadow!==Z.receiveShadow)&&(oe.receiveShadow=Z.receiveShadow,Oe.setValue(q,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Le.envMap.value=Vt,Le.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&$.environment!==null&&(Le.envMapIntensity.value=$.environmentIntensity),kn&&(Oe.setValue(q,"toneMappingExposure",E.toneMappingExposure),oe.needsLights&&Mi(Le,Bs),Mt&&ot.fog===!0&&lt.refreshFogUniforms(Le,Mt),lt.refreshMaterialUniforms(Le,ot,st,xt,m.state.transmissionRenderTarget[R.id]),co.upload(q,en(oe),Le,xe)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(co.upload(q,en(oe),Le,xe),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Oe.setValue(q,"center",Z.center),Oe.setValue(q,"modelViewMatrix",Z.modelViewMatrix),Oe.setValue(q,"normalMatrix",Z.normalMatrix),Oe.setValue(q,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let bn=ot.uniformsGroups;for(let wn=0,ds=bn.length;wn<ds;wn++){let nn=bn[wn];H.update(nn,Qn),H.bind(nn,Qn)}}return Qn}function Mi(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function An(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,$,nt){let ot=te.get(R);ot.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=$,te.get(R.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:nt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let nt=te.get(R);nt.__webglFramebuffer=$,nt.__useDefaultFramebuffer=$===void 0};let Xn=q.createFramebuffer();this.setRenderTarget=function(R,$=0,nt=0){G=R,L=$,z=nt;let ot=!0,Z=null,Mt=!1,Rt=!1;if(R){let Vt=te.get(R);if(Vt.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(q.FRAMEBUFFER,null),ot=!1;else if(Vt.__webglFramebuffer===void 0)xe.setupRenderTarget(R);else if(Vt.__hasExternalTextures)xe.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Pt=R.depthTexture;if(Vt.__boundDepthTexture!==Pt){if(Pt!==null&&te.has(Pt)&&(R.width!==Pt.image.width||R.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(R)}}let ee=R.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Rt=!0);let re=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[$])?Z=re[$][nt]:Z=re[$],Mt=!0):R.samples>0&&xe.useMultisampledRTT(R)===!1?Z=te.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?Z=re[nt]:Z=re,V.copy(R.viewport),tt.copy(R.scissor),K=R.scissorTest}else V.copy(Xt).multiplyScalar(st).floor(),tt.copy(le).multiplyScalar(st).floor(),K=he;if(nt!==0&&(Z=Xn),Ht.bindFramebuffer(q.FRAMEBUFFER,Z)&&ot&&Ht.drawBuffers(R,Z),Ht.viewport(V),Ht.scissor(tt),Ht.setScissorTest(K),Mt){let Vt=te.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Vt.__webglTexture,nt)}else if(Rt){let Vt=te.get(R.texture),ee=$;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vt.__webglTexture,nt,ee)}else if(R!==null&&nt!==0){let Vt=te.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Vt.__webglTexture,nt)}A=-1},this.readRenderTargetPixels=function(R,$,nt,ot,Z,Mt,Rt,Bt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Vt=Vt[Rt]),Vt){Ht.bindFramebuffer(q.FRAMEBUFFER,Vt);try{let ee=R.textures[Bt],re=ee.format,Pt=ee.type;if(!me.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ot&&nt>=0&&nt<=R.height-Z&&(R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Bt),q.readPixels($,nt,ot,Z,pt.convert(re),pt.convert(Pt),Mt))}finally{let ee=G!==null?te.get(G).__webglFramebuffer:null;Ht.bindFramebuffer(q.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(R,$,nt,ot,Z,Mt,Rt,Bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Vt=Vt[Rt]),Vt)if($>=0&&$<=R.width-ot&&nt>=0&&nt<=R.height-Z){Ht.bindFramebuffer(q.FRAMEBUFFER,Vt);let ee=R.textures[Bt],re=ee.format,Pt=ee.type;if(!me.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Yt),q.bufferData(q.PIXEL_PACK_BUFFER,Mt.byteLength,q.STREAM_READ),R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Bt),q.readPixels($,nt,ot,Z,pt.convert(re),pt.convert(Pt),0);let Ie=G!==null?te.get(G).__webglFramebuffer:null;Ht.bindFramebuffer(q.FRAMEBUFFER,Ie);let $e=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Wp(q,$e,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Yt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Mt),q.deleteBuffer(Yt),q.deleteSync($e),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,nt=0){let ot=Math.pow(2,-nt),Z=Math.floor(R.image.width*ot),Mt=Math.floor(R.image.height*ot),Rt=$!==null?$.x:0,Bt=$!==null?$.y:0;xe.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,nt,0,0,Rt,Bt,Z,Mt),Ht.unbindTexture()};let li=q.createFramebuffer(),Xi=q.createFramebuffer();this.copyTextureToTexture=function(R,$,nt=null,ot=null,Z=0,Mt=null){Mt===null&&(Z!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Z,Z=0):Mt=0);let Rt,Bt,Vt,ee,re,Pt,Yt,Ie,$e,Pe=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Bt=nt.max.y-nt.min.y,Vt=nt.isBox3?nt.max.z-nt.min.z:1,ee=nt.min.x,re=nt.min.y,Pt=nt.isBox3?nt.min.z:0;else{let un=Math.pow(2,-Z);Rt=Math.floor(Pe.width*un),Bt=Math.floor(Pe.height*un),R.isDataArrayTexture?Vt=Pe.depth:R.isData3DTexture?Vt=Math.floor(Pe.depth*un):Vt=1,ee=0,re=0,Pt=0}ot!==null?(Yt=ot.x,Ie=ot.y,$e=ot.z):(Yt=0,Ie=0,$e=0);let Me=pt.convert($.format),oe=pt.convert($.type),pn;$.isData3DTexture?(xe.setTexture3D($,0),pn=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(xe.setTexture2DArray($,0),pn=q.TEXTURE_2D_ARRAY):(xe.setTexture2D($,0),pn=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let ze=q.getParameter(q.UNPACK_ROW_LENGTH),Qn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),us=q.getParameter(q.UNPACK_SKIP_PIXELS),kn=q.getParameter(q.UNPACK_SKIP_ROWS),Bs=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Pe.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pe.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ee),q.pixelStorei(q.UNPACK_SKIP_ROWS,re),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Pt);let Oe=R.isDataArrayTexture||R.isData3DTexture,Le=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let un=te.get(R),bn=te.get($),wn=te.get(un.__renderTarget),ds=te.get(bn.__renderTarget);Ht.bindFramebuffer(q.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let nn=0;nn<Vt;nn++)Oe&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(R).__webglTexture,Z,Pt+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get($).__webglTexture,Mt,$e+nn)),q.blitFramebuffer(ee,re,Rt,Bt,Yt,Ie,Rt,Bt,q.DEPTH_BUFFER_BIT,q.NEAREST);Ht.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||te.has(R)){let un=te.get(R),bn=te.get($);Ht.bindFramebuffer(q.READ_FRAMEBUFFER,li),Ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,Xi);for(let wn=0;wn<Vt;wn++)Oe?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,un.__webglTexture,Z,Pt+wn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,un.__webglTexture,Z),Le?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,bn.__webglTexture,Mt,$e+wn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,bn.__webglTexture,Mt),Z!==0?q.blitFramebuffer(ee,re,Rt,Bt,Yt,Ie,Rt,Bt,q.COLOR_BUFFER_BIT,q.NEAREST):Le?q.copyTexSubImage3D(pn,Mt,Yt,Ie,$e+wn,ee,re,Rt,Bt):q.copyTexSubImage2D(pn,Mt,Yt,Ie,ee,re,Rt,Bt);Ht.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Le?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(pn,Mt,Yt,Ie,$e,Rt,Bt,Vt,Me,oe,Pe.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(pn,Mt,Yt,Ie,$e,Rt,Bt,Vt,Me,Pe.data):q.texSubImage3D(pn,Mt,Yt,Ie,$e,Rt,Bt,Vt,Me,oe,Pe):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Mt,Yt,Ie,Rt,Bt,Me,oe,Pe.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Mt,Yt,Ie,Pe.width,Pe.height,Me,Pe.data):q.texSubImage2D(q.TEXTURE_2D,Mt,Yt,Ie,Rt,Bt,Me,oe,Pe);q.pixelStorei(q.UNPACK_ROW_LENGTH,ze),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Qn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,us),q.pixelStorei(q.UNPACK_SKIP_ROWS,kn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Bs),Mt===0&&$.generateMipmaps&&q.generateMipmap(pn),Ht.unbindTexture()},this.copyTextureToTexture3D=function(R,$,nt=null,ot=null,Z=0){return tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,nt,ot,Z)},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?xe.setTextureCube(R,0):R.isData3DTexture?xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?xe.setTexture2DArray(R,0):xe.setTexture2D(R,0),Ht.unbindTexture()},this.resetState=function(){L=0,z=0,G=null,Ht.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),je=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,gv={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},Cm={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function Rm(i,t){if(!je(hn.bounds,i,t)&&!je(Cm,i,t)||i<10.58&&!je(Cm,i,t)||hn.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=hn.bridges.find(s=>je(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(je(gv,i,t))return null;let n=hn.lawns.find(s=>je(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Ns(i,t){let e=hn.bridges.find(s=>je(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var Mn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function dh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=Mn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var _n=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function fh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=_n;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var fr={x:60.39,z:-61.95,r:1.88},tn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...fr,columns:Array.from({length:6},(i,t)=>[fr.x+Math.cos(t*Math.PI/3+Math.PI/6)*fr.r,fr.z+Math.sin(t*Math.PI/3+Math.PI/6)*fr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function Pd(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function ph(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=tn;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-fr.x,t-fr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>Pd(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var Im=tn.eastGate,Kn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:Im.z-1.11,z1:Im.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),ho=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function mh(i,t){let e=Kn,n=e.bridge;if(!ho(e.bounds,i,t))return ho(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!ho(e.approach,e.approach.x1,t))return null;if(ho(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return ho({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>Pd(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function pr(i,t){let e=Kn.bridge;if(!ho(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var xv=Kn.eastGate,Dm=94.46,Um=97.42,Ld=-82.52,Pm=-64.22,Lm=(Dm+Um)/2,mr=Object.freeze({entry:xv,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Ld+.12,z1:Pm-.12}],frame:{west:Dm,east:Um,north:Ld,south:Pm,center:Lm,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:Lm,z:Ld,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function gh(i,t){let e=mr;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Je=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Nn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),Fn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function Fs(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let p=Math.sign(o-l);return Je(r-n,r+n,Math.min(l-p*u,o+p*d),Math.max(l-p*u,o+p*d))}let f=Math.sign(r-c);return Je(Math.min(c-f*u,r+f*d),Math.max(c-f*u,r+f*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var xh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Je(16.7,48.2,-.68,17.92),gates:[Nn("n",26.92),Nn("e",4.25),Nn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Je(18.14,23.93,1.3,7.85),Je(35.35,45.55,1.12,3),Je(33.8,45.55,6.35,9.2)],trees:[Fn(20.3,5.08,1),Fn(38.57,2,2),Fn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Je(19.2,31.72,10,16.62),door:Nn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Je(36.03,45.51,11.02,16.53),door:Nn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Je(9.84,40.02,-43.96,-25.34),gates:[Nn("s",18.25),Nn("e",-36.73),Nn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Je(11.98,15.92,-32.95,-26.96),Je(21.05,28.42,-32.67,-27.14),Je(33,38.67,-34.51,-27.22),Je(27.5,35.86,-42.42,-38.76)],trees:[Fn(13.71,-29.3,3),Fn(26.45,-29.53,0),Fn(35.29,-31.32,2),Fn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Je(11.53,25.24,-42.35,-34.62),door:Nn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Je(68.22,93.49,-49.76,-11.72),gates:[Nn("w",-17.44),Nn("w",-36.73),Nn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Je(70.14,76.37,-48.12,-39.42),Je(79.8,91.74,-47.62,-38.86),Je(69.53,72.19,-32.22,-22.05),Je(80.04,91.09,-18.96,-13.02)],trees:[Fn(72.57,-44.12,1),Fn(87.87,-43.83,0),Fn(70.69,-27.49,4),Fn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Je(79.03,91.63,-29.82,-20.3),door:Nn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Je(53.03,100.29,-94.76,-85.35),gates:[Nn("s",54.34),Nn("s",95.94),Nn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Je(57.28,69.94,-93.47,-90.96),Je(79.25,92.89,-93.47,-90.96),Je(61.35,71.22,-88.16,-86.29),Je(78.81,91.72,-88.16,-86.29)],trees:[Fn(60.32,-92.05,4),Fn(67.59,-92.07,0),Fn(82.57,-92.06,2),Fn(90.03,-92.03,3),Fn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Dd=[Fs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Fs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Fs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Fs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Fs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Fs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Fs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Fs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],_h=Object.freeze({courts:xh,links:Dd}),Ud=Object.fromEntries([...xh,...Dd,...xh.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),zm=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),_v=(i,t,e)=>i==="w"||i==="e"?e:t,Nm=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(_v(i,e,n)-t.axis)<1.13;function yh(i,t){for(let e of Dd)if(e.arms.some(n=>je(n,i,t)))return{id:e.id,surface:"stone"};for(let e of xh){let n=e.bounds;if(je(n,i,t)){if(zm(n,i,t,.32).some(s=>!e.gates.some(r=>Nm(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(je(Je(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!zm(r,i,t,.21).every(a=>Nm(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>je(s,i,t))?"grass":"stone"}}}return null}var On=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Ua=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],gr=2.16,yv=Ua.slice(1).map(([i,t],e)=>{let[n,s]=Ua[e],r=e===0?.34:gr,o=e===Ua.length-2?.34:gr;if(i===n){let c=Math.sign(t-s);return On(i-gr,i+gr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return On(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-gr,t+gr)}),zd=On(240.13,258.53,-104.05,-91.35),vv=On(241.37,257.24,-112.24,-103.98),Mv=On(240.94,258.05,-107.08,-103.98),Mh=On(252.56,257.86,-112.33,-107.08),vh=249.34,Da=254.48,Sv=[{id:"juniorRoomWest",x:243.68,bounds:On(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:On(246.43,252.56,-112.33,-107.08)}],jn=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),bv=1.51,uo=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:bv,arms:[On(258.18,275.51,-102.51,-99.49),On(272.49,275.51,-114.34,-99.49)],bounds:On(260,285,-134,-114),lawns:[On(261.12,269.02,-126.44,-115.6),On(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function wv(i,t){let e=uo;if(e.arms.some(s=>je(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!je(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>je(s,i,t))?"grass":"stone"}}var Os=Object.freeze({line:Ua,arms:yv,w:gr,court:zd,room:Mh,threshold:Da,gallery:Mv,courtyardEntry:vh,adjacentRooms:Sv,lawns:[On(241.66,246.31,-101.98,-94.48),On(252.03,257.07,-102.72,-101.78),On(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[jn("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),jn("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),jn("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),jn("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),jn("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),jn("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),jn("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),jn("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),jn("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),jn("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),jn("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",vh,zd.z0,"z",1),{...jn("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Da,Mh.z1,"z",0),portal:"quarters"},jn("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),jn("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ua,[244.7,-95.12],[249.34,-99.7],[vh,zd.z0],[vh,-105.65],[Da,-105.65],[Da,Mh.z1]]});function za(i,t){let e=Os;if(e.arms.some(r=>je(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return je(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:je(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-uo.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>je(r,i,t))?"grass":"stone"}:wv(i,t)}function Fm(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!je(vv,t,e)&&!je(Mh,t,e)?null:!za(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Da,z:-105.74,yaw:0,pitch:-.04}:null}function Sh(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function Om(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var Na={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:Mn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:Mn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:_n.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:tn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:tn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:mr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[Mn.entries.toCourt.x,0,Mn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[_n.entry.x,0,_n.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[tn.entry.x,0,tn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[tn.eastGate.x,0,tn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[mr.entry.x,0,mr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Ev=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,Nd=Rm;var Bm=(i,t,e)=>Ns(i,t)+pr(i,t)+Rf(i,t,e);function bh(i,t,e){return e===!0?$i(i,t)!==null:e===!1&&nu(i,t)&&($i(i,t)??0)>.19?!1:!!za(i,t)||!!yh(i,t)||!!gh(i,t)||!!mh(i,t)||!!ph(i,t)||!!fh(i,t)||!!dh(i,t)||!!Nd(i,t)||Na.rooms.gallery.walkable.some(n=>Ev(n,i,t))||!!fc(i,t,!0,e)}function km(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=$i(a,c),u=r?$i(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&nu(a,c)){i=a,t=c,r=!0;return}bh(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function Vm(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function Gm(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var Hm={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function Wm(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<Hm.z0||t>Hm.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Tv(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ls=(i,t={})=>new ir({color:i,roughness:.84,...t});function xr(i,t,e,n){let s=new cn;return s.setIndex(t),s.setAttribute("position",new ve(i,3)),n&&s.setAttribute("color",new ve(n,3)),s.computeVertexNormals(),new Ce(s,e)}function Xm(i={}){let t=new Dn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new de(i.base??"#f4dec2"),c=new de(i.spots??"#e57432"),l=new de("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let _=0;_<e.length;_++)for(let b=0;b<o;b++){let[g,m,I]=e[_],S=b/o*Math.PI*2;n.push(g,Math.cos(S)*m,Math.sin(S)*I);let E=4;for(let[z,G,A,M]of u){let V=Math.atan2(Math.sin(S-G),Math.cos(S-G));E=Math.min(E,Math.hypot((g-z)/A,V/M)+Math.sin(S*7+g*51)*.066+Math.cos(S*4-g*28)*.06)}let W=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-E)*8))),L=Math.sin(g*193+Math.sin(S*7)*.49)*Math.sin(S*51+g*66);if(W.multiplyScalar(.98+.053*L),g>.19&&g<.25&&Math.cos(S)>.94&&W.lerp(l,.2),r.push(W.r,W.g,W.b),_){let z=(_-1)*o+b,G=(_-1)*o+(b+1)%o;s.push(z,z+o,G,G,z+o,G+o)}}let d=xr(n,s,ls("#fff",{vertexColors:!0,side:ln,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let f=ls("#d6a177",{side:ln,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new Dn;p.position.x=-.37,p.add(xr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],f)),t.add(p);for(let _ of[-1,1]){let b=xr([.14,-.024,_*.075,-.04,-.055,_*.11,-.16,-.042,_*.235,-.01,-.029,_*.191],[0,1,2,0,2,3],f);t.add(b);let g=new Ce(new Vi(.016,10,7),ls("#31211d",{roughness:.57}));g.position.set(.248,.038,_*.081),t.add(g)}return t.add(xr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],f)),{fish:t,tail:p}}function qm(i,t,e){let n=new Dn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new de(e%2?"#3e623d":"#557747"),d=new de("#87a36e"),f=new de("#7d7250"),p=Math.PI*2-a*2;for(let _=0;_<=l;_++)for(let b=0;b<=c;b++){let g=_/l,m=t+a+p*b/c,I=i*g*(.973+Math.cos(b*.39)*.032+Math.sin(b*.11)*.02),S=.004+.012*g*g*Math.sin(b*.25)-.004*g;s.push(Math.cos(m)*I,S,Math.sin(m)*I);let E=u.clone().lerp(f,g**8*.27),W=Math.pow(Math.max(0,Math.cos(b*Math.PI/6+g*.47)),30)*(.4+g*.6);if(E.lerp(d,W*.27+Math.sin(b*.3+g*7)**2*.093),o.push(E.r,E.g,E.b),_&&b){let L=_*(c+1)+b,z=(_-1)*(c+1)+b;r.push(z-1,z,L-1,z,L,L-1)}}return n.add(xr(s,r,ls("#fff",{vertexColors:!0,side:ln,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function Ym(i="#d68698"){let t=new Dn,e=new Dn,n=ls("#fff",{vertexColors:!0,side:ln,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=ls("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ce(new Vi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),f=new Ce(new Vi(.0037,7,5),s);f.scale.y=1.38,f.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(f)}let o=new de("#f6e5cb"),a=new de(i),c=new de("#e9b69f");for(let[l,u,d,f,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let _=[],b=[],g=[];for(let S=0;S<l;S++){let E=p+S/l*Math.PI*2+.046*Math.sin(S*2.3),W=_.length/3,L=Math.cos(E),z=Math.sin(E),G=1+.088*Math.sin(S*2.41);for(let A=0;A<=12;A++){let M=A/12,V=.025+u*M*G,tt=d*(.036+.964*Math.sin(Math.PI*M)**.73);for(let K=0;K<=6;K++){let et=K/6*2-1,ut=.017+f*M**1.18+et*et*.021*Math.sin(M*Math.PI)-.017*Math.pow(M,6);_.push(L*V-z*tt*et,ut,z*V+L*tt*et);let it=Math.exp(-et*et*62)*.07,xt=o.clone().lerp(c,(1-M)**3*.52).lerp(a,.06+.4*Math.pow(M,2.1)+Math.abs(et)**3*.25+it);if(g.push(xt.r,xt.g,xt.b),A&&K){let st=W+A*7+K,yt=st-7;b.push(yt-1,yt,st-1,yt,st,st-1)}}}}e.add(xr(_,b,n,g))}return t.add(e),t}function Av(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new ii(n);o.colorSpace=Ze,o.minFilter=Hi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,f],p)=>{let _=new Ce(new yi(d,f),new _i({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return _.position.set(l,e+.002,u),_.rotation.x=-Math.PI*.5,_.rotation.z=.13*(p-1.42),_.renderOrder=3,i.add(_),_});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function Zm(i,t,e,n,s,r,o){let a=new Ce(t(),ls("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new Ce(t(),ls("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function Jm(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;Zm(i,()=>new yi(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=Av(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,_,b,g],m)=>{let I=qm(b,g,m);return I.position.set(p,o+.012,_),i.add(I),I}),u=Ym();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:f}=Xm();return i.add(d),p=>{let _=p===null,b=p??0,g=Tv(b,_);d.position.set(g.x,g.y,g.z),d.rotation.y=g.yaw,f.rotation.y=_?.09:Math.sin(b*.0072)*.34,a(b,_);for(let m=0;m<l.length;m++)l[m].position.y=o+.013+(_?0:Math.sin(b*.0012+m)*.005);u.position.y=o+.026+(_?0:Math.sin(b*.00135+.7)*.006)}}function wh(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;Zm(i,()=>{let L=l?new ca(1,72):new yi(2,2);return L.scale(o,a,1),L},s,r,c,e,n);let p=l?Array.from({length:72},(L,z)=>[o*Math.cos(z*Math.PI/36),a*Math.sin(z*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],_=[],b=[];for(let[L,z]of p)_.push(s+L,c+.012,r+z,s+L,c-.477,r+z);for(let L=0;L<p.length;L++){let z=2*L,G=2*((L+1)%p.length);b.push(z,z+1,G,G,z+1,G+1)}let g=xr(_,b,ls("#3c4642",{side:ln,emissive:"#122326",emissiveIntensity:.31}));i.add(g);let m=[],I=[],S=[];for(let[L,z]of u.entries()){let[G,A,M,V]=z;for(let[K,et]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ut,it,xt]=et,st=qm(xt*M,1.3*(L+K),L+K);st.position.set(s+G+ut*M,c+.012,r+A+it*M),i.add(st),m.push(st)}let tt=Ym(V);tt.scale.setScalar(M),tt.position.set(s+G,c+.035,r+A),i.add(tt),I.push(tt)}let E=new ga(.91,1,44);for(let[L,z]of d.entries()){let G=Xm(L%2?{base:"#e4b466",spots:"#c75d38"}:{});G.fish.scale.setScalar(z[4]),i.add(G.fish);let A=new Ce(E,new _i({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:ln}));A.rotation.x=-Math.PI*.5,A.position.y=c+.005,A.renderOrder=2,i.add(A),S.push({...G,lane:z,wake:A})}let W=!1;return(L,z=s,G=r)=>{if(W&&Math.hypot(z-s,G-r)>34)return;W=!0;let A=L===null,M=L??0;for(let[V,{fish:tt,tail:K,wake:et,lane:ut}]of S.entries()){let[it,xt,st,yt,Ct,Xt,le]=ut,he=Xt+M*le,dt=Math.cos(he),bt=Math.sin(he);tt.position.set(s+it+st*dt,c-.133+Math.sin(he*2)*.012,r+xt+yt*bt),tt.rotation.y=Math.atan2(-yt*dt,-st*bt),K.rotation.y=A?.08:Math.sin(M*.0069+V*1.1)*.29;let zt=(M*7e-4+V*.37)%1;et.position.x=tt.position.x,et.position.z=tt.position.z,et.scale.setScalar((.12+.22*zt)*Ct),et.material.opacity=(1-zt)*.19}for(let[V,tt]of m.entries())tt.position.y=c+.013+(A?0:Math.sin(M*.0012+V)*.005);for(let[V,tt]of I.entries())tt.position.y=c+.035+(A?0:Math.sin(M*.00135+V*.7)*.006)}}var Sn=i=>document.getElementById(i),hs=Sn("view"),oi=Sn("walk"),_r=Sn("guide"),ai=Sn("stick"),Fd=Sn("portal"),$m=Sn("enter"),Eh=matchMedia("(prefers-reduced-motion: reduce)").matches,yn;try{yn=new hh({canvas:hs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{Sn("unsupported").hidden=!1,Sn("controls").hidden=!0,Sn("help").hidden=!0,ai.style.display="none"}if(yn)try{Cv()}catch(i){Sn("unsupported").hidden=!1,Sn("controls").hidden=!0,Sn("help").hidden=!0,ai.style.display="none",console.error(i)}function Cv(){let i=new ra;i.background=new de("#425064"),i.fog=new sa("#425064",.0265);let t=new Tn(65,1,.065,70);t.rotation.order="YXZ",yn.outputColorSpace=Ze,yn.toneMapping=wl,yn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(yn.shadowMap.enabled=!0,yn.shadowMap.type=gl);let n=()=>{let h=oi.clientWidth,x=oi.clientHeight;!h||!x||(t.aspect=h/x,t.fov=h<x?74:61,t.updateProjectionMatrix(),yn.setPixelRatio(Math.min(devicePixelRatio,h<x?1.5:1.55)),yn.setSize(h,x,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let x=document.createElement("canvas");x.width=x.height=256;let y=x.getContext("2d");if(h==="wood"){y.fillStyle="#98644d",y.fillRect(0,0,256,256);for(let P=0;P<520;P++){let C=s(P)*256,D=s(P+100)*256;y.strokeStyle=P%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",y.lineWidth=.25+s(P+65)*1.25,y.beginPath(),y.moveTo(C,D),y.bezierCurveTo(C-3,D+50,C+4,D+125,C-1,D+210),y.stroke()}for(let P=0;P<3800;P++)y.fillStyle=P%2?"#25140b0d":"#fff0c20c",y.fillRect(s(P+1e3)*256,s(P+1943)*256,s(P+19)*5+1,s(P+83)*2+1)}else if(h==="stone"){y.fillStyle="#8c8a83",y.fillRect(0,0,256,256);for(let P=0;P<7e3;P++){let C=s(P+583)*.1;y.fillStyle=P%2?"rgba(25,27,34,"+C+")":"rgba(255,235,204,"+C+")";let D=1+s(P+443)*5;y.fillRect(s(P+1e3)*256,s(P+1943)*256,D,D*.77)}for(let P=0;P<14;P++){let C=y.createRadialGradient(s(P+14)*256,s(P+21)*256,0,s(P+14)*256,s(P+21)*256,45);C.addColorStop(0,P%2?"#f7dab821":"#181f2a2a"),C.addColorStop(1,"#71666f00"),y.fillStyle=C,y.fillRect(0,0,256,256)}}else{let P=y.createRadialGradient(128,128,0,128,128,128);P.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),P.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),P.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),y.fillStyle=P,y.fillRect(0,0,256,256)}let T=new ii(x);return T.colorSpace=Ze,T.wrapS=T.wrapT=xi,T.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy()),T}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new va,d=0;oi.dataset.artCount="0";function f(){e&&(yn.shadowMap.needsUpdate=!0),oi.dataset.artCount=String(++d)}function p(h,x,{bump:y=0,repeatX:T=1,repeatY:P=1}={}){return u.load("textures/"+h,C=>{C.colorSpace=Ze,C.wrapS=C.wrapT=xi,C.repeat.set(T,P),C.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());for(let D of x)D.map=C,y>0&&(D.bumpMap=C,D.bumpScale=y),D.needsUpdate=!0;f()},void 0,()=>{})}function _(){let h=document.createElement("canvas");h.width=128,h.height=256;let x=h.getContext("2d"),y=x.createRadialGradient(63,132,5,63,132,132);y.addColorStop(0,"#fff2cb"),y.addColorStop(.44,"#eec18b"),y.addColorStop(.78,"#b27650"),y.addColorStop(1,"#754027"),x.fillStyle=y,x.fillRect(0,0,128,256);for(let P=0;P<3900;P++)x.fillStyle=P%3?"#5e3a221d":"#fff4d818",x.fillRect(s(P+700)*128,s(P+21)*256,.6+s(P+38)*1.3,1+s(P+447)*5);let T=new ii(h);return T.colorSpace=Ze,T.wrapS=xi,T}let b=document.createElement("canvas");b.width=1024,b.height=512;let g=b.getContext("2d"),m=g.createLinearGradient(0,0,0,512);for(let[h,x]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])m.addColorStop(h,x);g.fillStyle=m,g.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let x=s(h+518)*1024,y=165+s(h+701)*100,T=12+s(h+629)*84,P=g.createRadialGradient(0,0,0,0,0,1);P.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),P.addColorStop(1,"#51596400"),g.save(),g.translate(x,y),g.scale(T,3+s(h+859)*7),g.fillStyle=P,g.fillRect(-1,-1,2,2),g.restore()}let I=new ii(b);I.colorSpace=Ze,I.mapping=to,i.background=I;let S=(h,x=null,y=.76,T=0,P={})=>new ir({color:h,map:x,roughness:y,metalness:T,...P}),E=S("#d6b3ab",o,.47),W=S("#e0b7a0",o,.54),L=S("#66504a",o,.57),z=S("#d7b092",o,.49),G=S("#58483b",o,.61),A=S("#91735b",o,.59),M=S("#427575",o,.73),V=S("#3d515e",o),tt=S("#748d6a",o,.75),K=S("#cf9849",null,.51,.32),et=S("#5d513d",null,.44,.49),ut=S("#c4bcb0",a,.73),it=S("#9f9690",a,.74),xt=S("#8e7770",a,.89),st=document.createElement("canvas");st.width=st.height=512;let yt=st.getContext("2d");yt.fillStyle="#a5a29a",yt.fillRect(0,0,512,512),yt.globalAlpha=.34,yt.drawImage(a.image,0,0,512,512),yt.globalAlpha=1;for(let h=0;h<24;h++){let x=s(h+307)*512,y=s(h+408)*512,T=22+s(h+587)*65,P=yt.createRadialGradient(x,y,0,x,y,T);P.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),P.addColorStop(1,"#00000000"),yt.fillStyle=P,yt.fillRect(x-T,y-T,T*2,T*2)}for(let h=0;h<4;h++){let x=h*128,y=h%2?128:0;for(let T=-1;T<2;T++){let P=T*256+y,C=h*2+(T+2)%2+2e3;yt.fillStyle=s(C)>.5?"#d9d3c712":"#635f5816",yt.fillRect(P,x,256,128),yt.fillStyle="#46423b34",yt.fillRect(P,x,256,2),yt.fillRect(P,x,2,128),yt.fillStyle="#e7ded124",yt.fillRect(P,x+2,256,1),yt.fillRect(P+2,x,1,128)}}let Ct=new ii(st);Ct.colorSpace=Ze,Ct.wrapS=Ct.wrapT=xi,Ct.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let Xt=S("#c6c1b6",Ct,.94),le=S("#bcb7aa",Ct,.92),he=[],dt=[];function bt(h,x,y=Xt,T=null){let P=new cn,C=T||[];if(!T)for(let B=0;B<h.length;B+=3)C.push(h[B]/4.24,-h[B+2]/4.24);P.setIndex(x),P.setAttribute("position",new ve(h,3)),P.setAttribute("uv",new ve(C,2)),P.computeVertexNormals();let D=new Ce(P,y);D.receiveShadow=e,i.add(D)}function zt(){let h=[],x=[];for(let y of Fo(he,dt)){let T=h.length/3,P=.004;h.push(y.x0,P,y.z0,y.x0,P,y.z1,y.x1,P,y.z0,y.x1,P,y.z1),x.push(T,T+1,T+2,T+1,T+3,T+2)}bt(h,x)}function Lt(h,x){let y=[],T=[];for(let C=0;C<=32;C++){let D=h.x0+(h.x1-h.x0)*C/32,B=(h.z0+h.z1)/2,k=x(D,B)+.032;if(y.push(D,k,h.z0,D,k,h.z1),C){let rt=C*2;T.push(rt-2,rt-1,rt,rt-1,rt+1,rt)}}bt(y,T,le)}let jt=S("#777878",a,.84),be=S("#777d80",a,.86),Et=document.createElement("canvas");Et.width=Et.height=256;let we=Et.getContext("2d");we.fillStyle="#46533b",we.fillRect(0,0,256,256);for(let h=0;h<26;h++){let x=s(h+871)*256,y=s(h+187)*256,T=21+s(h+31)*26,P=we.createRadialGradient(x,y,0,x,y,T);P.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),P.addColorStop(1,"#0000"),we.fillStyle=P,we.fillRect(x-T,y-T,T*2,T*2)}for(let h=0;h<3600;h++){let x=s(h+100)*256,y=s(h+1387)*256;we.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],we.lineWidth=.6+s(h+57)*.8,we.beginPath(),we.moveTo(x,y),we.lineTo(x+s(h+11)*3-1.6,y+s(h+576)*3.9),we.stroke()}let Re=new ii(Et);Re.colorSpace=Ze,Re.wrapS=Re.wrapT=xi,Re.repeat.set(3.1,2.4),Re.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let pe=S("#aab78e",Re,1),q=_(),qe=S("#b9a184",q,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:q}),Ee=S("#e9c78e",q,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:q}),me=S("#f3d9b8",null,.52,.09),Ht=S("#f4d0a6",null,.62,.08),Ft=S("#e5b97c",null,.53,.13);p("lacquer.webp",[E,W,z],{bump:.02}),p("stone.webp",[ut,it],{bump:.019}),p("plaster.webp",[xt],{bump:.014}),p("filigree.webp",[me,Ft,Ht],{bump:.01});let te=S("#843a2b",null,.88),xe=S("#813d42",o,.88),Te=S("#af8852",null,.62,.18),N=S("#343e46",null,.83),w=S("#6e6445",null,.79),j=new Is(1,1,1),ft=new Hn(1,1,1,16),mt=new Vi(1,16,10),lt=new yi(1,1),qt=new Hn(.226,.315,1,6),Tt=new Hn(.245,.224,1,6),Wt=new Hn(.208,.177,.455,6),Zt=[],_t=[],Nt=[],Jt=[],ie=[];function pt(h,x,y,T,P,C,D,B=0,k=j,rt=0,ct=0){Zt.push({x:h,y:x,z:y,w:T,h:P,d:C,m:D,rot:B,g:k,rx:rt,rz:ct})}function X(...h){pt(...h)}function H(h,x,y,T,P,C,D="y"){pt(h,x,y,T,P,T,C,0,ft,D==="z"?Math.PI/2:0,D==="x"?Math.PI/2:0)}function At(h,x,y){let[T,P,C]=h;return[T+Math.cos(C)*x+Math.sin(C)*y,P-Math.sin(C)*x+Math.cos(C)*y]}function v(h,x,y,T,P,C,D,B,k=0){let[rt,ct]=At(h,x,T);X(rt,y,ct,P,C,D,B,h[2]+k)}function U(h,x,y,T,P,C,D=0){let B=new Ce(new _a(T,P,5,20),C);return B.position.set(h,x,y),B.rotation.y=D,i.add(B),B}function F(h,x,y,T,P,C=!1,D=1,B=0){let k=new _i({map:P,transparent:!0,opacity:C?.37:.56,color:C?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...C?{blending:Qr}:{}}),rt=new Ce(lt,k);rt.position.set(h,x,y),rt.rotation.x=-Math.PI/2,rt.rotation.z=B,rt.scale.set(T*D,T,1),rt.renderOrder=C?2:1,i.add(rt)}function O(h,x,y=4.03){X(h,.119,x,.66,.23,.66,it),X(h,.255,x,.57,.1,.57,ut),H(h,.385,x,.268,.17,et),H(h,2.1,x,.223,3.54,E),H(h,3.78,x,.238,.14,z),X(h,3.98,x,.67,.26,.67,W);for(let[T,P,C]of[[.78,4.12,M],[.63,4.23,tt],[.87,4.32,L]])X(h,P,x,T,.12,T,C);F(h,.014,x,1.42,l),H(h,.422,x,.252,.04,K),H(h,3.719,x,.253,.034,K);for(let T of[.552,3.64]){let P=new Ce(new Hn(.226,.226,.143,23,1,!0),me);P.position.set(h,T,x),i.add(P)}}function J(h,x,y,T,P=!0){let C=Math.min(.072,x*.092,y*.095),D=C*.72;P&&v(h,0,T+y/2,.055,x,y,.05,qe);for(let k of[T,T+y])v(h,0,k,0,x+C,.072,.097,L),v(h,0,k,-.054,x-C,.012,.014,Ft);for(let k of[-1,1])v(h,k*x*.5,T+y*.5,0,C,y,.096,z),v(h,k*x*.5,T+y*.5,-.053,C*.19,y-.07,.014,Ft);let B=x>1.75?7:x>1.04?5:3;for(let k=1;k<=B;k++){let rt=x*(k/(B+1)-.5);v(h,rt,T+y*.5,0,D*.58,y-.066,.059,z)}for(let k of[.205,.795])v(h,0,T+y*k,-.013,x-C,D*.7,.091,L)}function Q(h,x,y){let P=y*.77;H(h,3.88,x,.015,.55,et),pt(h,3.14+.3,x,1,.125,1,L,.26,qt),pt(h,3.14-.265,x,.91,.086,.91,L,.26,Tt);let C=new Ce(Wt,Ee.clone());C.position.set(h,3.14,x),C.rotation.y=.26,i.add(C),_t.push([C,P]),pt(h,3.14+.215,x,1.02,.049,1.02,Te,.26,Tt),pt(h,3.14-.224,x,.87,.037,.87,Te,.26,Tt);for(let B=0;B<6;B++){let k=B*Math.PI/3+.26;H(h+Math.sin(k)*.214,3.14,x+Math.cos(k)*.214,.014,.47,z)}H(h,3.14+.39,x,.065,.09,Te),H(h,3.14-.34,x,.052,.09,Te),H(h,3.14-.43,x,.034,.14,te),H(h,3.14-.545,x,.031,.13,xe),H(h,3.14-.625,x,.023,.079,Te);let D=new Ce(new yi(1.09,1.09),new _i({map:c,transparent:!0,opacity:.27,blending:Qr,depthWrite:!1}));D.position.set(h,3.14,x),i.add(D),_t.push([D,P,!0]),F(h-.12,.022,x,3.72,c,!0,.86)}function ht(h,x,y,T=!1){for(let[P,C,D]of[[3.89,.13,K],[4.01,.26,L],[4.17,.102,M],[4.26,.085,tt],[4.39,.2,E]])X(h,P,x,T?y:C,.1,T?C:y,D);for(let P of[-1,1]){let C=P*.137;X(h+(T?0:C),4.082,x+(T?C:0),T?y-.16:.035,.194,T?.035:y-.16,me),X(h+(T?0:C*1.12),4.225,x+(T?C*1.12:0),T?y-.16:.022,.048,T?.022:y-.16,Ft)}}function at(h,x={}){let{outer:y=!1}=x;De.thresholds.find(D=>Math.hypot(h[0]-D.x,h[1]-D.z)<.09)&&(x={...x,open:!0});let P=Gm(h,x,Xn(h[0],h[1])),C=y?E:z;for(let D of[-1,1])v(h,D*1.41,1.77,0,.2,3.54,.34,C),v(h,D*1.41,.2,0,.37,.31,.39,it);v(h,0,3.38,0,3.03,.22,.41,C),v(h,0,3.54,0,3.26,.145,.49,K),v(h,0,3.71,0,3.3,.155,.48,M),v(h,0,.065,0,2.64,.12,.43,A),ci(h,P)}X(0,-.17,-2.61,4.52,.27,24.76,jt),X(5.22,-.171,-12.95,10.48,.27,4.57,jt),he.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),X(-2.27,.005,-2.64,.13,.025,24.5,be),X(2.27,.005,-.59,.13,.025,20.56,be),X(4.1,.005,-15.19,12.76,.025,.13,be),X(6.34,.005,-10.71,8.2,.025,.13,be);let vt=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of vt)O(-2.2,h),h>=-9.08&&O(2.2,h);O(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])O(h,-15.18),h>2.2&&O(h,-10.73);for(let h=0;h<vt.length-1;h++){let x=(vt[h]+vt[h+1])/2,y=vt[h]-vt[h+1];if(X(-2.32,1.88,x,.19,3.7,y,xt),X(-2.31,4.082,x,.2,.727,y,L),X(-2.19,.47,x,.11,.73,y-.19,E),X(-2.15,.85,x,.13,.1,y-.28,z),J([-2.16,x,-Math.PI/2],y-.62,1.88,1.04,!0),X(-2.086,3.112,x,.077,.32,y-.37,me),X(-2.082,3.289,x,.067,.039,y-.34,K),F(-.65,.018,x+.035,3.1,c,!0,1.06,.08),ht(-2.16,x,y),x>-10.4){ht(2.16,x,y),X(2.21,.5,x,.22,.11,y-.3,z),X(2.21,.14,x,.22,.12,y-.28,it);for(let T=-2;T<=2;T++)X(2.21,.34,x+T*.44,.078,.34,.085,L)}}for(let h of[-15.21,-10.73]){let x=h<-14?2.16:2.28,y=10.14;for(let T=0;T<3;T++){let P=x+(y-x)*T/3,C=x+(y-x)*(T+1)/3,D=(P+C)/2,B=C-P;if(ht(D,h,B,!0),h<-14)X(D,1.9,h,B,3.72,.17,xt),X(D,.44,h,B-.2,.72,.15,E),J([D,h+.17,Math.PI],B-.58,1.78,1.04,!0);else{X(D,.51,h,B-.24,.12,.24,z),X(D,.12,h,B-.27,.12,.22,it);for(let k=-2;k<=2;k++)X(D+k*.43,.33,h,.083,.32,.083,L)}}}X(0,1.84,-15.22,4.51,3.68,.22,xt),J([0,-14.99,Math.PI],2.65,1.78,1.03,!0),X(0,4.054,-15.16,4.51,.79,.18,L),X(0,3.814,-15.03,4.22,.216,.104,me),X(0,3.971,-14.99,4.43,.04,.06,K);for(let h of[-1,1])X(h*1.8,1.67,9.47,.94,3.34,.2,E),X(h*1.43,1.65,10.1,.19,3.3,1.34,z);X(0,3.9,9.47,4.51,1.46,.2,L),X(0,-.074,10.16,2.88,.15,1.52,jt),X(0,3.33,10.16,2.88,.17,1.52,z),X(0,1.64,10.94,2.89,3.31,.16,L),J([0,10.79,0],2.42,1.78,1.03,!0);let gt=[],Ot=new Map,It=S("#474954",o,.88),St=S("#4b2824",o,.79),Kt=S("#534a41",null,.59,.16),Qt=S("#a7836f",null,.91),se=S("#846650",null,.91),kt=S("#261d1e",null,.93),ae=new Hn(.91,.7,1,7),ke=new Hn(.79,1,1,9),en=new Set;function Bn(h,x){let[y,T]=At(h,x*1.93,h[3]*.71),P=[y,T,h[2]+(h[3]<0?Math.PI:0)],C=(B,k,rt,ct,wt,$t,Ut)=>v(P,B,k,rt,ct,wt,$t,Ut),D=(B,k,rt,ct,wt,$t,Ut,ce=mt,ue=0,_e=0)=>{let[Gn,sn]=At(P,B,rt);pt(Gn,k,sn,ct,wt,$t,Ut,P[2],ce,ue,_e)};for(let B of[-1,1])C(B*.105,.042,.032,.136,.075,.237,et),D(B*.105,.114,.055,.076,.092,.139,It),D(B*.108,.199,-.026,.061,.14,.066,et);C(-.117,.295,0,.123,.064,.148,Te),C(.117,.295,0,.123,.064,.148,Te),D(0,.64,-.006,.288,.68,.193,It,ae),D(0,1.08,-.012,.33,.52,.201,St,ae);for(let B=0;B<6;B++)for(let k of[-.178,.175]){let rt=.891+B*.068,ct=.266+.012*B;C(0,rt,k,ct,.049,.044,B%2?Kt:St);for(let wt of[-1,1])C(wt*ct*.34,rt,k+Math.sign(k)*.027,.023,.024,.016,Te)}for(let B of[-1,1])D(B*.192,1.25,-.004,.113,.139,.151,St),D(B*.216,1.254,.064,.088,.072,.089,Kt),D(B*.202,1.025,.06,.094,.212,.086,It,mt,0,B*.26),D(B*.109,.848,.178,.043,.066,.059,Qt);C(0,.871,.035,.347,.091,.315,St),C(0,.876,.199,.092,.057,.032,Te),D(0,1.357,.004,.064,.074,.061,se),D(0,1.515,.03,.106,.133,.105,Qt),D(0,1.48,.112,.032,.049,.036,se);for(let B of[-1,1])D(B*.107,1.512,.031,.023,.037,.026,se),C(B*.041,1.537,.126,.026,.008,.013,kt);return D(0,1.616,.023,.116,.112,.114,kt),D(0,1.658,.025,.129,.125,.125,St,ke),C(0,1.611,.042,.26,.034,.251,et),D(0,1.733,.024,.047,.065,.044,St),C(0,1.65,.145,.041,.046,.017,Te),[y,T]}function ci(h,x){if(en.has(x.id))return;en.add(x.id);let y=new Dn,T=[],P=[],C=[];y.position.set(x.x,0,x.z),y.rotation.y=h[2];let D=(B,k,rt,ct,wt,$t,Ut,ce)=>{let ue=new mn;ue.position.set(k,rt,ct),ue.scale.set(wt,$t,Ut),B.add(ue);let _e=De.gates.some(Yn=>Yn.id===x.id)?Math.floor(x.x/66)+","+Math.floor(x.z/66):"legacy",Gn=ce.id+"|"+_e,sn=Ot.get(Gn);sn||(sn={mat:ce,parts:[],mesh:null},Ot.set(Gn,sn));let di={node:ue,batch:sn,i:sn.parts.length};sn.parts.push(di),C.push(di)};for(let B of[-1,1]){let k=new Dn;k.position.x=B*1.28,y.add(k),T.push({pivot:k,side:B});let rt=-B*.64;D(k,rt,1.657,0,1.267,2.994,.119,E),x.portal&&B===1&&D(k,-1.279,1.657,0,.061,2.994,.142,z);for(let ct of[-1,1]){let wt=ct*.068;D(k,rt,1,wt,1.046,1.015,.026,z),D(k,rt,2.43,wt,1.046,1.007,.026,z);for(let $t of[1.5,1.69,2.92])D(k,rt,$t,wt,1.206,.047,.081,L);for(let $t of[-1,1])D(k,rt+$t*.503,2.43,wt,.031,1.02,.051,Ft),D(k,rt+$t*.491,1,wt,.025,.99,.047,A);for(let $t of[-.31,0,.31])D(k,rt+$t,2.43,wt,.031,.896,.051,L);D(k,-B*1.03,1.387,wt,.126,.163,.052,Te),D(k,-B*1.036,1.347,ct*.107,.059,.071,.047,et)}}if(x.guardSide)for(let B of x.pair?[-1,1]:[1])P.push(Bn([...h,x.guardSide],B));y.updateMatrixWorld(!0),gt.push({gate:x,group:y,parts:C,angle:h[2],hinges:T,guards:P,open:0,waiting:!1,swing:1,access:"unbuilt"})}function Mi(){for(let h of Ot.values()){let x=new Yr(j,h.mat,h.parts.length);for(let y of h.parts)x.setMatrixAt(y.i,y.node.matrixWorld);x.receiveShadow=e,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.boundingSphere.radius+=1.55,h.mesh=x,i.add(x)}}function An(h){for(let{pivot:x,side:y}of h.hinges)x.rotation.y=y*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:x,batch:y,i:T}of h.parts)y.mesh.setMatrixAt(T,x.matrixWorld),y.mesh.instanceMatrix.needsUpdate=!0}function Xn(h,x){return Os.gates.find(y=>Math.hypot(h-y.x,x-y.z)<.15)||De.gates.find(y=>Math.hypot(h-y.x,x-y.z)<.1)||De.thresholds.filter(y=>Math.hypot(h-y.x,x-y.z)<.1).map(y=>({...y,label:y.name,guardSide:1,pair:!0}))[0]}function li(h,x,y,T=!1){for(let P of gt){if(!P.open&&!P.waiting&&Math.abs(P.gate.x-h)>4.4&&P.access!=="portal"||!P.open&&!P.waiting&&Math.abs(P.gate.z-x)>4.4&&P.access!=="portal")continue;let C=Sh(h,x,P.gate,P.waiting),D=P.access==="open"&&(C.near||!C.clear&&P.open>.55);if(D&&!P.waiting&&P.open<.02){let k=(h-P.gate.x)*Math.sin(P.angle)+(x-P.gate.z)*Math.cos(P.angle);P.swing=P.gate.id==="cabinet"||k<=0?1:-1}P.waiting=D;let B=Om(P.open,D,y,Eh||T);P.open!==B&&(P.open=B,An(P))}}function Xi(h,x){return gt.every(y=>{let T=y.gate;if(Math.abs(T.x-h)>3.2||Math.abs(T.z-x)>3.2)return!0;let P=Sh(h,x,T);return(T.id==="cross"||T.id==="screen")&&Math.abs(P.along)<.19&&Math.abs(P.cross)>1.23&&Math.abs(P.cross)<Os.w+.06?!1:(y.access==="open"&&y.open>=.78||P.clear)&&y.guards.every(([D,B])=>Math.hypot(h-D,x-B)>.27)})}at([0,9.3,0]),at([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])Q(-.1,h,h+8);Q(4.3,-12.95,6),Q(8.35,-12.95,7);let R=S("#625e57",o,.86),$=S("#536a69",o,.86);function nt(h,x,y,T,P,C=!1){if(T<.33||P<.44)return;let D=(k,rt,ct,wt,$t,Ut,ce=0)=>X(h+(C?rt:k),y+ce,x+(C?k:rt),C?$t:wt,ct,C?wt:$t,Ut);D(0,0,.048,P*.64,T,R);for(let k of[-1,1])D(k*P*.33,0,.071,.085,T,$,-.014),D(k*P*.371,0,.094,.035,T,Ft,-.022);let B=Math.max(1,Math.floor(T/2.8));for(let k=0;k<B;k++){let rt=(k+.5)*T/B-T*.5;D(0,rt,.088,P*.71,.175,L,-.017),D(0,rt,.096,P*.59,.047,$,-.021)}}X(0,4.56,-2.66,4.7,.26,24.8,L),X(6.26,4.56,-12.95,8.1,.26,4.6,L),nt(0,-2.57,4.404,23.72,4.4),nt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let x=9.18-.714*h;X(0,4.35,x,4.66,.136,.105,h%4===0?M:A),h%4===0&&X(0,4.22,x,4.68,.07,.25,L)}for(let h=0;h<12;h++){let x=2.24+h*.707;X(x,4.35,-12.95,.1,.133,4.64,h%4===0?M:A),h%4===0&&X(x,4.24,-12.95,.19,.09,4.56,L)}let ot=S("#737d81",a);p("stone.webp",[ot],{bump:.012,repeatX:8,repeatY:8}),X(6.8,-.52,3.6,8.9,.61,20.5,ot),X(6.77,-.534,-8.7,8.91,.54,4.35,ot);let Z=S("#aeaa9b",a,.61),Mt=S("#686c6c",a,.8),Rt=document.createElement("canvas");Rt.width=256,Rt.height=128;let Bt=Rt.getContext("2d"),Vt=Bt.createLinearGradient(0,0,256,128);Vt.addColorStop(0,"#1c3032"),Vt.addColorStop(.52,"#304448"),Vt.addColorStop(1,"#243c40"),Bt.fillStyle=Vt,Bt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let x=s(h+4)*256,y=s(h+25)*128,T=6+s(h+378)*26;Bt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",Bt.lineWidth=.25+s(h+51)*.65,Bt.beginPath(),Bt.moveTo(x,y),Bt.quadraticCurveTo(x+T*.6,y+1.6,x+T,y-.47),Bt.stroke()}let ee=new ii(Rt);ee.colorSpace=Ze,ee.wrapS=ee.wrapT=xi,ee.repeat.set(2.2,1.8);let re=(h,x,y,T)=>X((h.x0+h.x1)*.5,x,(h.z0+h.z1)*.5,h.x1-h.x0,y,h.z1-h.z0,T),Pt=hn.bounds,Yt=hn.pool,Ie={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...Ie,x1:Yt.x0},{...Ie,x0:Yt.x1},{x0:Yt.x0,x1:Yt.x1,z0:Ie.z0,z1:Yt.z0},{x0:Yt.x0,x1:Yt.x1,z0:Yt.z1,z1:Ie.z1}])re(h,-.34,.34,ot);he.push(Pt),dt.push(Yt,...hn.lawns);for(let h of hn.lawns)re(h,-.045,.106,pe);let $e=Jm(i,Yt,ee,{lit:e}),Pe=S("#c0b9ab",a,.77),Me=S("#928773",a,.83),oe=S("#a1865f",a,.71,.13),pn=S("#8b7c65",a,.89),ze=new Hn(.093,.099,1,16),Qn=new Vi(1,8,6);function us(h,x,y,T){pt(h,x,y,.99,.029,.99,pn,0,ze,Math.PI/2),pt(h,x,y+T*.021,.027,.03,.023,oe,0,mt);for(let P=0;P<5;P++){let C=P*Math.PI*2/5;pt(h+Math.cos(C)*.045,x+Math.sin(C)*.045,y+T*.022,.028,.015,.016,oe,0,Qn,0,C)}}let kn=new Hn(.071,.109,1,6),Bs=new Hn(.087,.054,1,8);function Oe(h,x,y,T,{bridge:P=!1,height:C=.43,finish:D=()=>0}={}){let B=y-h,k=T-x,rt=Math.hypot(B,k);if(rt<.075)return;let ct=-Math.atan2(k,B),wt=B/rt,$t=k/rt,Ut=P?.5:.65,ce=Math.max(1,Math.round(rt/Ut)),ue=rt/ce,_e=(C-.119)/.311,Gn=sn=>.119+(sn-.119)*_e;for(let sn=0;sn<ce;sn++){let di=(sn+.5)*ue,Yn=h+di*wt,wi=x+di*$t,$h=D(Yn,wi),Kh=P?Math.atan2(D(Yn+.015,wi)-D(Yn-.015,wi),.03):0;pt(Yn,$h+C,wi,ue+(P?.012:.003),.101,.129,Pe,ct,j,0,Kh),pt(Yn,$h+C-.067,wi,ue-.009,.035,.109,Me,ct,j,0,Kh),pt(Yn,$h+.119,wi,ue-.011,.059,.139,Z,ct,j,0,Kh);for(let w0 of[-1,1]){let hf=di+w0*ue*.24,ic=h+hf*wt,sc=x+hf*$t,jh=D(ic,sc);pt(ic,jh+Gn(.204),sc,.98,.131*_e,.98,Pe,ct,kn),pt(ic,jh+Gn(.284),sc,1,.088*_e,1,Me,ct,Bs),X(ic,jh+Gn(.352),sc,.111,.075*_e,.111,Z,ct)}}for(let sn of[0,rt]){let di=h+sn*wt,Yn=x+sn*$t,wi=D(di,Yn);X(di,wi+.096,Yn,.24,.14,.24,Z,ct),X(di,wi+C*.56,Yn,.183,C*.76,.183,Pe,ct),X(di,wi+C+.032,Yn,.235,.079,.235,Me,ct),pt(di,wi+C+.113,Yn,.106,.074,.106,Pe,ct,mt)}}let Le=hn.bridges[0],un=(Le.z0+Le.z1)/2,bn=Le.z1-Le.z0;for(let h of[Yt.x0,Yt.x1]){let x=(Yt.z0+Yt.z1)/2,y=Yt.z1-Yt.z0,T=h===Yt.x0?.062:-.062;X(h,-.258,x,.29,.61,y+.13,Mt),X(h,.056,x,.291,.113,y+.18,Z),X(h,.118,x,.326,.047,y+.18,Me);for(let[P,C]of[[Yt.z0+.2,Le.z0-.43],[Le.z1+.39,-10.51],[-9.21,Yt.z1-.21]])Oe(h+T,P,h+T,C)}for(let h of[Yt.z0,Yt.z1]){let x=(Yt.x0+Yt.x1)*.5,y=Yt.x1-Yt.x0,T=h===Yt.z0?.073:-.073;X(x,-.258,h,y,.6,.24,Mt),X(x,.057,h,y-.19,.112,.29,Z),X(x,.116,h,y-.23,.047,.31,Me),Oe(Yt.x0+.24,h+T,Yt.x1-.24,h+T)}Lt(Le,Ns);let wn=21,ds=(Le.x1-Le.x0)/wn;for(let h=0;h<wn;h++){let x=Le.x0+(h+.5)*ds,y=Ns(x,un),T=Math.atan2(Ns(x+.01,un)-Ns(x-.01,un),.02);pt(x,y-.209,un,ds+.022,.362,bn+.3,Mt,0,j,0,T);for(let P of[Le.z0-.155,Le.z1+.155])pt(x,y-.062,P,ds-.013,.173,.129,h%4?Z:Pe,0,j,0,T),pt(x,y+.028,P,ds+.004,.044,.159,Me,0,j,0,T),h%3===1&&us(x,y-.033,P+(P>un?.071:-.071),P>un?1:-1)}for(let h of[Le.z0-.106,Le.z1+.106]){let x=T=>Ns(T,un),y=[Le.x0+.05,Le.x0+1.5,(Le.x0+Le.x1)*.5,Le.x1-1.5,Le.x1-.05];Oe(y[0],h,y.at(-1),h,{bridge:!0,height:.69,finish:x});for(let T of y.slice(1,-1)){let P=x(T);X(T,P+.379,h,.162,.757,.206,Pe),X(T,P+.749,h,.224,.098,.253,Me),pt(T,P+.831,h,.122,.109,.122,Pe,0,mt)}}function nn(h,x,y,T){X(h,-.05,x,y+.6,.42,T+.75,it),X(h,1.53,x,y,2.7,T,xt);let P=x+T/2+.065;for(let D=-Math.floor(y/2);D<=Math.floor(y/2);D+=2)X(h+D,1.43,P,.15,2.63,.18,E),J([h+D+.82,P,Math.PI],1.28,1.71,.76,!0);let C=Math.atan2(1.06,T/2);for(let D of[-1,1])pt(h,3.34,x+D*T*.26,y+.85,.16,Math.hypot(T/2,1.06)+.65,N,0,j,D*C),X(h,2.83,x+D*(T/2+.35),y+.94,.16,.17,w);X(h,3.91,x,y+.46,.17,.15,w)}let Fa=document.createElement("canvas");Fa.width=512,Fa.height=128;let hi=Fa.getContext("2d");hi.fillStyle="#938e80",hi.fillRect(0,0,512,128),hi.globalAlpha=.38,hi.drawImage(a.image,0,0,512,128),hi.globalAlpha=1;for(let h=0;h<2;h++){let x=h*64,y=h*64;for(let T=-1;T<4;T++){let P=T*128+y;hi.fillStyle=T%3?"#615b5015":"#e0d7b921",hi.fillRect(P,x,128,64),hi.fillStyle="#504b413e",hi.fillRect(P,x,128,2),hi.fillRect(P,x,2,64),hi.fillStyle="#d5cec01f",hi.fillRect(P+2,x,1,64)}}let fo=new ii(Fa);fo.colorSpace=Ze,fo.wrapS=fo.wrapT=xi,fo.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let Km=S("#ada99e",fo,.94,0,{side:ln}),Oa=[],Od=[],Bd=[];function jm(h,x,y,T){for(let P of[-1,1]){let C=P*.218,D=.035,B=.375,k=y*.5,rt=Oa.length/3,ct=T?h-k:x-k,wt=ct+y;T?Oa.push(ct,D,x+C,wt,D,x+C,ct,B,x+C,wt,B,x+C):Oa.push(h+C,D,ct,h+C,D,wt,h+C,B,ct,h+C,B,wt),Od.push(ct/2.86,0,wt/2.86,0,ct/2.86,1,wt/2.86,1),Bd.push(rt,rt+1,rt+2,rt+2,rt+1,rt+3)}}function Qm(){let h=new cn;h.setIndex(Bd),h.setAttribute("position",new ve(Oa,3)),h.setAttribute("uv",new ve(Od,2)),h.computeVertexNormals();let x=new Ce(h,Km);x.receiveShadow=e,i.add(x)}function kd(h,x,y,T){if(y<.08)return;let P=(D,B,k,rt,ct,wt)=>X(h+(T?D:0),B,x+(T?0:D),T?k:ct,rt,T?ct:k,wt);P(0,.202,y,.4,.408,it),jm(h,x,y,T),P(0,.415,y,.087,.445,Z),P(0,2.38,y,.051,.365,z),P(0,2.528,y+.035,.073,.485,A);for(let D of[-1,1])X(h+(T?0:D*.255),2.581,x+(T?D*.255:0),T?y+.04:.14,.07,T?.14:y+.04,w);let C=Math.floor(y/3.25);for(let D=1;D<=C;D++)P((D/(C+1)-.5)*y,.21,.115,.38,.451,Z)}function We(h,x,y){let T=(x+y)/2,P=y-x;X(h,1.18,T,.29,2.52,P,xt),kd(h,T,P,!1),X(h,2.52,T,.53,.17,P+.12,N),X(h-.13,2.43,T,.17,.061,P+.1,w)}function Ve(h,x,y){let T=(x+y)/2,P=y-x;X(T,1.18,h,P,2.52,.29,xt),kd(T,h,P,!0),X(T,2.52,h,P+.12,.17,.53,N),X(T,2.42,h+.13,P+.1,.058,.17,w)}let po=hn.exits.east,yr=hn.exits.south,mo=hn.exits.north;We(Pt.x1+.3,Pt.z0,po.z-1.42),We(Pt.x1+.3,po.z+1.42,Pt.z1),Ve(Pt.z1-.24,Pt.x0,yr.x-1.42),Ve(Pt.z1-.24,yr.x+1.42,Pt.x1+.34),Ve(Pt.z0-.23,Pt.x0,mo.x-1.42),Ve(Pt.z0-.23,mo.x+1.42,Pt.x1+.34),We(Pt.x0+.225,Pt.z0,-14.91),We(Pt.x0+.225,-10.97,Pt.z1);function rn(h,x,y,T=!1,P={}){let C=[h,x,y];at(C,{outer:!0,open:T,...P});let D=Math.cos(y),B=-Math.sin(y);for(let k of[-1,1])O(h+k*1.76*D,x+k*1.76*B,4.03);for(let k=-2;k<=2;k++){let rt=k*.22;v(C,0,4.512-Math.abs(k)*.123,rt,4.31+Math.abs(k)*.14,.122,.277,N)}v(C,0,4.67,0,4.48,.082,.15,w),v(C,0,4.09,0,4.1,.15,.916,M)}rn(Pt.x1+.26,po.z,Math.PI/2,!0),rn(yr.x,Pt.z1-.17,0,yr.open,{id:"yardSouth",label:yr.label}),rn(mo.x,Pt.z0-.16,Math.PI,mo.open,{id:"yardNorth",label:mo.label});let qi=[Pt.x1+.26,po.z,Math.PI/2],Ba=S("#a78350",null,.61,.29),t0=S("#4e382c",o,.69);v(qi,0,3.98,-.53,2.038,.78,.145,t0),v(qi,0,3.982,-.61,1.77,.753,.032,Ht);for(let h of[3.59,4.37])v(qi,0,h,-.608,2.11,.039,.096,Ba);for(let h of[-1,1]){let x=h*1.196;v(qi,x,3.945,-.57,.246,.63,.089,E),v(qi,x,4.31,-.567,.332,.07,.155,Ba),v(qi,h*1.56,4.22,-.427,.294,.13,.28,M),v(qi,h*1.56,4.13,-.431,.225,.06,.237,Ba),v(qi,h*1.57,3.65,-.396,.401,.12,.27,z)}for(let h=0;h<12;h++){let x=(h-5.5)*.291;v(qi,x,4.315,-.654,.093,.083,.05,[M,Ba,A][h%3])}let Th=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,x,y]of e?Th:[Th[0],Th[3]]){let T=new Sa("#ffbb78",y,5.6,2);T.position.set(h,1.71,x),i.add(T),F(h+.38,.012,x,1.24,l,!1,.73,.11)}let e0=new Ps(1,1),n0=S("#4e5441",a,.99),i0=S("#5c584c",a,.96);for(let h of hn.trees){for(let x=0;x<7;x++){let y=x*2.399+h.variant*.58,T=.14+s(x+h.variant*27)*.11,P=h.x+Math.cos(y)*T,C=h.z+Math.sin(y)*T;pt(P,.038,C,.093+s(x+19)*.043,.071+s(x+10)*.055,.084,x%3?i0:n0,y,e0,.16,.22)}F(h.x,.019,h.z,2.14,l,!1,.67,.34)}function fs(h,x){X(h,.076,x,.39,.14,.38,it),X(h,.19,x,.36,.15,.35,Z),X(h,.29,x,.28,.1,.27,it),H(h,.79,x,.092,1.11,L),H(h,.362,x,.115,.097,Te),H(h,1.276,x,.121,.092,z),H(h,1.324,x,.15,.063,Te),pt(h,1.354,x,.86,.075,.86,L,.26,Tt),pt(h,1.555,x,.85,.82,.85,Ee,.26,Wt);for(let y=0;y<6;y++){let T=y*Math.PI/3+.26;H(h+Math.sin(T)*.178,1.56,x+Math.cos(T)*.178,.012,.38,L)}pt(h,1.777,x,.96,.092,.96,Te,.26,Tt),pt(h,1.854,x,1.1,.139,1.1,N,.26,qt),H(h,1.961,x,.051,.075,Te),F(h,.028,x,3.63,c,!0,.77)}for(let[h,x]of hn.posts)fs(h,x);let Vn=Mn.bounds,Ah=Vn.x1+.19,Ch=Vn.z0-.18,Rh=Vn.z1+.18;function Cn(h,x,y,T,P=!1){let C=x===T,D=C?y-h:T-x,B=(h+y)*.5,k=(x+T)*.5;X(B,1.9,k,C?D:.185,3.8,C?.185:D,xt),X(B,.49,k,C?D:.214,.78,C?.214:D,L),X(B,.91,k,C?D:.227,.084,C?.227:D,z);let rt=Math.max(1,Math.floor(D/1.13));if(D>.39)for(let ct=0;ct<rt;ct++)for(let wt of[-.118,.118]){let $t=((ct+.5)/rt-.5)*D,Ut=D/rt-.091;X(B+(C?$t:wt),.47,k+(C?wt:$t),C?Ut:.043,.47,C?.043:Ut,z),X(B+(C?$t:wt*1.22),.47,k+(C?wt*1.22:$t),C?Ut-.068:.018,.36,C?.018:Ut-.068,L)}for(let ct of[3.51,3.65,3.87])X(B,ct,k,C?D:.22,.075,C?.22:D,ct===3.65?me:z);if(!P)for(let[ct,wt]of[[.23,1],[.77,-1]]){let $t=C?h+D*ct:h,Ut=C?x:x+D*ct,ce=Math.min(1.05,D*.36);X($t,2.035,Ut,C?ce:.226,1.35,C?.226:ce,L);let ue=C?[$t,Ut+.173,Math.PI]:[$t+.173,Ut,-Math.PI/2],_e=C?[$t,Ut-.173,0]:[$t-.173,Ut,Math.PI/2];J(ue,ce-.11,1.29,1.39,!0),J(_e,ce-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Cn(...h);function ks(h,x,y,T){let P=B=>Array.from(new Set(h.flatMap(k=>[k[B+"0"],k[B+"1"]]))).sort((k,rt)=>k-rt),C=P("x"),D=P("z");for(let B=1;B<C.length;B++)for(let k=1;k<D.length;k++){let[rt,ct,wt,$t]=[C[B-1],C[B],D[k-1],D[k]],Ut=(rt+ct)*.5,ce=(wt+$t)*.5;h.some(ue=>je(ue,Ut,ce))&&re({x0:rt,x1:ct,z0:wt,z1:$t},x,y,T)}}let Vd=Mn.approach.slice(0,4);he.push(...Mn.approach),ks(Vd,4.14,.28,L),nt(37.22,-12.95,4.017,4.77,2.45,!0),nt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let x=0;x<8;x++){let y=34.55+(h+.5)*1.01,T=-19.12+(x+.5)*1;if(!Vd.some(C=>je(C,y,T)))continue;X(y,4,T,1.02,.105,.17,(x+h)%4===0?E:A)}for(let[h,x,y]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])Q(h,x,y);he.push(Vn),dt.push(...Mn.lawns);for(let h of Mn.lawns)re(h,-.045,.106,pe);We(Vn.x0-.16,Vn.z0,-18.8),We(Vn.x0-.16,-16.08,Vn.z1),rn(Vn.x0-.13,Mn.entries.toCourt.z,Math.PI/2,!0);let go=Mn.exits.east,xo=Mn.exits.north,_o=Mn.exits.south;We(Ah,Vn.z0,go.z-1.42),We(Ah,go.z+1.42,Vn.z1),Ve(Ch,Vn.x0,xo.x-1.42),Ve(Ch,xo.x+1.42,Vn.x1+.19),Ve(Rh,Vn.x0,_o.x-1.42),Ve(Rh,_o.x+1.42,Vn.x1+.19),rn(Ah,go.z,Math.PI/2,go.open),rn(xo.x,Ch,Math.PI,xo.open,{id:"residenceNorth",label:xo.label}),rn(_o.x,Rh,0,_o.open,{id:"residenceSouth",label:_o.label}),nn(47.22,-28.54,8.63,3.71),nn(60.35,-4.75,6.65,3.66);for(let[h,x]of Mn.posts)fs(h,x);let ti=_n.bounds,vr=_n.northGate,yo=_n.eastGate,Ih=ti.z0-.18,Ph=ti.z1+.18,Lh=ti.x1+.18,Dh=ti.x0-.15,vo=54.34,Gd=52.92,Hd=55.76;he.push(..._n.approach),ks(_n.approach,4.18,.24,L),nt(vo,-28.05,4.061,5.27,2.67);for(let h of[Gd,Hd])Cn(h,-31,h,-24.83);for(let h=0;h<6;h++){let x=-30.61+h*1.03;X(vo,4.03,x,2.91,.132,.179,h%2?A:M)}Q(vo,-28.16,18),he.push(ti),dt.push(..._n.lawns);for(let h of _n.lawns)re(h,-.045,.106,pe);Ve(Ph,ti.x0,Gd),Ve(Ph,Hd,ti.x1),rn(vo,Ph,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Ve(Ih,ti.x0,vr.x-1.42),Ve(Ih,vr.x+1.42,ti.x1),We(Lh,ti.z0,yo.z-1.42),We(Lh,yo.z+1.42,ti.z1),rn(vr.x,Ih,Math.PI,vr.open,{id:"northCourtNorth",label:vr.label}),rn(Lh,yo.z,Math.PI/2,yo.open,{id:"northCourtEast",label:yo.label});let Mo=_n.westGate;We(Dh,ti.z0,Mo.z-1.42),We(Dh,Mo.z+1.42,ti.z1),rn(Dh,Mo.z,-Math.PI/2,Mo.open,{id:"northCourtWest",label:Mo.label});for(let h=0;h<_n.arcade.length;h++){let x=_n.arcade[h];if(O(46.1,x,3.81),O(47.24,x,3.81),_n.arcade[h+1]-x<2.1){let y=x+.98;ht(46.14,y,1.96),X(46.64,4.35,y,1.73,.27,2,L),X(46.64,4.52,y,2.06,.17,2.05,N)}}nn(47.47,-47.33,8.95,3.92),nn(60.49,-48.16,8.48,3.89);for(let[h,x]of _n.posts)fs(h,x);let Ye=tn.bounds,dn=tn.pond,Mr=tn.northGate,Vs=tn.eastGate,ka=tn.entry.x,Wd=52.88,Xd=55.8;he.push(...tn.approach),ks(tn.approach,4.23,.23,L),nt(ka,-48.46,4.114,6.37,2.63);for(let h of[Wd,Xd])Cn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let x=-50.94+h*1.03;X(ka,4.07,x,2.87,.135,.178,h%3?A:M)}Q(ka,-48.23,21),Ve(Ye.z1+.15,Ye.x0,Wd),Ve(Ye.z1+.15,Xd,Ye.x1),rn(ka,Ye.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Ve(Ye.z0-.18,Ye.x0,Mr.x-1.42),Ve(Ye.z0-.18,Mr.x+1.42,Ye.x1+.19),We(Ye.x1+.18,Ye.z0,Vs.z-1.42),We(Ye.x1+.18,Vs.z+1.42,Ye.z1),We(Ye.x0-.16,Ye.z0,Ye.z1),rn(Mr.x,Ye.z0-.18,Math.PI,Mr.open,{id:"gardenNorth",label:Mr.label}),rn(Ye.x1+.18,Vs.z,Math.PI/2,Vs.open,{id:"gardenEast",label:Vs.label});let Gs=new $r;Gs.moveTo(Ye.x0,-Ye.z0),Gs.lineTo(Ye.x1,-Ye.z0),Gs.lineTo(Ye.x1,-Ye.z1),Gs.lineTo(Ye.x0,-Ye.z1),Gs.closePath();let qd=new er;qd.absellipse(dn.x,-dn.z,dn.rx+.08,dn.rz+.08,0,Math.PI*2,!0),Gs.holes.push(qd);let Yd=new xa(Gs,42),Va=Yd.attributes.uv;for(let h=0;h<Va.count;h++)Va.setXY(h,Va.getX(h)*.12,Va.getY(h)*.12);let Ga=new Ce(Yd,pe);Ga.rotation.x=-Math.PI*.5,Ga.position.y=.008,Ga.receiveShadow=e,i.add(Ga);let s0=wh(i,{x:dn.x,z:dn.z,rx:dn.rx+.045,rz:dn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},ee,{lit:e}),r0=new Ps(1,1);for(let[h,x,y]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let T=dn.x+Math.cos(h)*(dn.rx-.22),P=dn.z+Math.sin(h)*(dn.rz-.27);pt(T,y*.27-.077,P,x,y*.68,x*.81,h>2&&h<3?it:Z,h,r0,.12,.34)}for(let h=0;h<56;h++){let x=h/56*Math.PI*2,y=(h+1)/56*Math.PI*2,T=dn.x+Math.cos(x)*(dn.rx+.105),P=dn.x+Math.cos(y)*(dn.rx+.105),C=dn.z+Math.sin(x)*(dn.rz+.105),D=dn.z+Math.sin(y)*(dn.rz+.105),B=Math.hypot(P-T,D-C),k=-Math.atan2(D-C,P-T),rt=(T+P)*.5,ct=(C+D)*.5;X(rt,-.163,ct,B+.02,.25,.174,it,k),X(rt,-.029,ct,B+.009,.132,.197,h%5===0?it:Z,k),X(rt,.043,ct,B+.004,.031,.15,Pe,k)}let o0=S("#c0bcab",Ct,.94,0,{side:ln});function Zd(h){for(let x of h.paths){let y=[],T=[],P=[];for(let B=0;B<x.length;B++){let[k,rt]=x[B],[ct,wt]=x[Math.max(0,B-1)],[$t,Ut]=x[Math.min(x.length-1,B+1)],ce=Math.hypot($t-ct,Ut-wt),ue=h.pathHalfWidth;for(let _e of[-1,1]){let Gn=k+(Ut-wt)/ce*ue*_e,sn=rt-($t-ct)/ce*ue*_e;y.push(Gn,.026,sn),T.push(Gn/4.24,-sn/4.24)}if(B>0){let _e=B*2;P.push(_e-2,_e-1,_e,_e,_e-1,_e+1)}}let C=new cn;C.setIndex(P),C.setAttribute("position",new ve(y,3)),C.setAttribute("uv",new ve(T,2)),C.computeVertexNormals();let D=new Ce(C,o0);D.receiveShadow=e,i.add(D)}}Zd(tn);let Uh=tn.pavilion,zh=Uh.x,Nh=Uh.z,ps=(h,x,y,T,P)=>{let C=new Ce(new Hn(x,y,T,6),P);C.rotation.y=Math.PI/6,C.position.set(zh,h,Nh),C.castShadow=e,C.receiveShadow=e,i.add(C)};ps(-.04,2.38,2.41,.1,Z),ps(.01,2.35,2.39,.06,it);for(let[h,x]of Uh.columns)O(h,x);ps(4.24,2.61,2.62,.16,me),ps(4.38,2.86,2.89,.12,w),ps(4.55,2.98,3.12,.213,N),ps(4.89,2.35,2.98,.49,N),ps(5.34,1.08,2.36,.41,N),ps(5.62,.4,1.08,.22,w),H(zh,5.88,Nh,.115,.39,K),Q(zh,Nh,26);for(let[h,x]of tn.lamps)fs(h,x);let Ha=new Ps(1,1);for(let[h,x]of tn.rocks.entries())pt(x.x,x.h*.34,x.z,x.r,x.h*.67,x.r*.77,h%2?it:Z,h*.86,Ha,.19,.28);nn(48.05,-75.25,8.8,4),nn(60.16,-75.14,8.9,3.85);let En=Kn.bounds,a0=Kn.approach,Be=Kn.water,ui=Kn.bridge,Sr=En.x0-.16,Hs=En.x1+.18,So=Vs.z;he.push(a0);for(let h of[So-1.41,So+1.41])Ve(h,Vs.x,Sr);We(Sr,En.z0,So-1.42),We(Sr,So+1.42,En.z1),rn(Sr,So,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Ve(En.z0-.16,Sr,Hs),Ve(En.z1+.16,Sr,Hs);let Si=Kn.eastGate;We(Hs,En.z0,Si.z-1.42),We(Hs,Si.z+1.42,En.z1);let Wa=(h,x,y,T)=>X((h+x)/2,-.019,(y+T)/2,x-h,.052,T-y,pe);Wa(En.x0,Be.x0,En.z0,En.z1),Wa(Be.x1,En.x1,En.z0,En.z1),Wa(Be.x0,Be.x1,En.z0,Be.z0),Wa(Be.x0,Be.x1,Be.z1,En.z1);let c0=wh(i,{x:(Be.x0+Be.x1)*.5,z:(Be.z0+Be.z1)*.5,rx:(Be.x1-Be.x0)*.5,rz:(Be.z1-Be.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},ee,{lit:e});for(let h of[Be.x0,Be.x1])for(let[x,y]of[[Be.z0,ui.z0],[ui.z1,Be.z1]]){let T=Math.ceil((y-x)/.76),P=(y-x)/T,C=h===Be.x0?1:-1;for(let B=0;B<T;B++){let k=x+(B+.5)*P;X(h,-.137,k,.22,.21,P+.005,it),X(h+C*.025,-.03,k,.215,.164,P-.013,B%4?Z:it),X(h+C*.025,.06,k,.235,.034,P-.006,Pe)}let D=h+C*.09;Oe(D,x+.23,D,x+Math.min(1.63,(y-x)*.41),{height:.38}),Oe(D,y-Math.min(1.74,(y-x)*.42),D,y-.24,{height:.38})}for(let h of[Be.z0,Be.z1]){let x=(Be.x0+Be.x1)*.5;X(x,-.048,h,Be.x1-Be.x0,.22,.22,Z),X(x,.064,h,Be.x1-Be.x0+.1,.035,.23,Pe),Oe(Be.x0+.13,h,Be.x1-.13,h,{height:.38})}Zd(Kn),Lt(ui,pr);let Xa=(ui.z0+ui.z1)/2,l0=ui.z1-ui.z0,Fh=18,Oh=(ui.x1-ui.x0)/Fh;for(let h=0;h<Fh;h++){let x=ui.x0+(h+.5)*Oh,y=pr(x,Xa),T=Math.atan2(pr(x+.01,Xa)-pr(x-.01,Xa),.02);X(x,y-.18,Xa,Oh+.016,.31,l0+.21,it,0,j,0,T);for(let P of[ui.z0-.077,ui.z1+.077])X(x,y+.27,P,Oh+.012,.113,.126,Z,0,j,0,T),(h%4===0||h===Fh-1)&&X(x,y+.143,P,.123,.36,.15,it)}for(let[h,x]of Kn.lamps)fs(h,x);for(let[h,x]of Kn.rocks.entries())pt(x.x,x.h*.39,x.z,x.r,x.h*.71,x.r*.85,h%2?it:Z,h*.86,Ha,.19,.28);let qn=mr,ne=qn.frame;rn(Hs,Si.z,Math.PI/2,Si.open,{id:"eastGardenEast",label:Si.label}),he.push(...qn.arms);let h0=[{x0:Si.x-.14,x1:ne.west+.02,z0:ne.neckNorth-.18,z1:ne.neckSouth+.2},{x0:ne.west-.18,x1:ne.east+.2,z0:ne.north-.14,z1:ne.south+.17}];ks(h0,4.52,.23,L),Cn(Si.x,ne.neckNorth,ne.west,ne.neckNorth),Cn(Si.x,ne.neckSouth,ne.west,ne.neckSouth),Ve(ne.south,ne.west,ne.east),We(ne.east,ne.north,ne.south);let qa=ne.south-ne.north,Ya=(ne.north+ne.south)/2;X(ne.east,3.54,Ya,.265,1.96,qa,xt),X(ne.east-.155,3.94,Ya,.128,.21,qa,L),X(ne.east-.18,3.86,Ya,.07,.042,qa,Ft),X(ne.east-.16,2.77,Ya,.08,.102,qa,z);for(let h=0;h<qn.bays.length;h++){let x=qn.bays[h];O(ne.west,x),h&&ht(ne.west,(x+qn.bays[h-1])/2,x-qn.bays[h-1]);let y=[ne.east-.14,x,Math.PI/2];v(y,0,1.52,.143,1.72,1.79,.154,L),J(y,1.58,1.27,1.03,!0)}let Za=ne.west+.03,u0=[[ne.north,ne.neckNorth],[ne.neckSouth,ne.south]];for(let[h,x]of u0){if(x-h<.25)continue;let y=(h+x)*.5,T=x-h;X(Za,.143,y,.38,.28,T,it),X(Za,.8,y,.225,.129,T,z),X(Za,.34,y,.19,.09,T,L);let P=Math.floor(T/.47);for(let C=0;C<P;C++)X(Za,.57,h+(C+.5)*T/P,.1,.46,.104,C%5===0?E:z)}for(let h=0;h<15;h++){let x=ne.north+.54+h*1.22;X(ne.center,4.21,x,3.54,.15,.143,h%3?A:M)}for(let[h,x]of qn.lanterns.entries())Q(ne.center,x,31+h);Q(91.37,Si.z,30);let Bh=ne.south-ne.north+.52,Ja=(ne.north+ne.south)/2;for(let h of[-1,1]){let x=ne.center+h*1.03;pt(x,4.91,Ja,2.24,.19,Bh,N,0,j,0,-h*.345),X(ne.center+h*2.087,4.57,Ja,.108,.13,Bh+.07,w),X(91.91,4.64,Si.z+h*1.72,4.95,.15,.16,N)}X(ne.center,5.25,Ja,.198,.16,Bh+.2,w),nt(ne.center,Ja,4.343,ne.south-ne.north-.49,ne.east-ne.west-.19),Ve(ne.north,ne.west-.05,qn.end.x-1.42),Ve(ne.north,qn.end.x+1.42,ne.east+.05),rn(qn.end.x,qn.end.z,Math.PI,qn.end.open,{id:"sideGalleryNorth",label:qn.end.label}),X(92.1,-.07,-74.7,5.32,.14,14.95,pe),We(Hs,ne.north,En.z0-.16),Ve(ne.north,Hs,ne.west-.04),nn(106.6,-86.86,7.4,4.1);function $a(h,x,{room:y=!1,id:T,label:P}={}){for(let[C,D,B,k,rt]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ct=x.filter(Ut=>Ut.side===C).sort((Ut,ce)=>Ut.axis-ce.axis),wt=(Ut,ce)=>{if(!(ce-Ut<.025))if(y){rt==="z"?Cn(Ut,D,ce,D):Cn(D,Ut,D,ce);let ue=rt==="z",_e=(Ut+ce)*.5;X(ue?_e:D,3.98,ue?D:_e,ue?ce-Ut:.204,.4,ue?.204:ce-Ut,L),X(ue?_e:D,4.11,ue?D:_e,ue?ce-Ut:.234,.046,ue?.234:ce-Ut,Ft)}else rt==="z"?Ve(D,Ut,ce):We(D,Ut,ce)},$t=B;for(let Ut of ct){wt($t,Math.max(B,Ut.axis-1.42)),$t=Ut.axis+1.42;let ce=rt==="z"?Ut.axis:D,ue=rt==="z"?D:Ut.axis,_e=C==="n"?Math.PI:C==="s"?0:C==="e"?Math.PI/2:-Math.PI/2;Ut.skip||rn(ce,ue,_e,Ut.open,{id:y?T:T&&`${T}:${C}:${Ut.axis}`,label:Ut.label||P,requires:Ut.requires})}wt($t,k)}}function Jd(h){he.push(...h.arms),ks(h.arms,4.32,.22,L);let x=[...new Set(h.arms.flatMap(B=>[B.x0,B.x1]))].sort((B,k)=>B-k),y=[...new Set(h.arms.flatMap(B=>[B.z0,B.z1]))].sort((B,k)=>B-k),T=(B,k)=>h.arms.some(rt=>B>rt.x0&&B<rt.x1&&k>rt.z0&&k<rt.z1),P=(B,k,rt)=>[0,h.line.length-1].some(ct=>{let[wt,$t]=h.line[ct],[Ut,ce]=h.line[ct?ct-1:1];return rt==="z"?Ut===wt&&Math.abs(k-$t)<.6&&Math.abs(B-wt)<=h.w:ce===$t&&Math.abs(B-wt)<.6&&Math.abs(k-$t)<=h.w}),C=(B,k,rt)=>{if(P((k+rt)/2,B,"z"))return;let ct=Math.ceil((rt-k)/4.3);for(let wt=0;wt<ct;wt++)Cn(k+(rt-k)*wt/ct,B,k+(rt-k)*(wt+1)/ct,B)},D=(B,k,rt)=>{if(P(B,(k+rt)/2,"x"))return;let ct=Math.ceil((rt-k)/4.3);for(let wt=0;wt<ct;wt++)Cn(B,k+(rt-k)*wt/ct,B,k+(rt-k)*(wt+1)/ct)};for(let B of x)for(let k=1;k<y.length;k++){let rt=y[k-1],ct=y[k],wt=(rt+ct)/2;T(B-.008,wt)!==T(B+.008,wt)&&D(B,rt,ct)}for(let B of y)for(let k=1;k<x.length;k++){let rt=x[k-1],ct=x[k],wt=(rt+ct)/2;T(wt,B-.008)!==T(wt,B+.008)&&C(B,rt,ct)}for(let B=1;B<h.line.length;B++){let[k,rt]=h.line[B-1],[ct,wt]=h.line[B],$t=Math.hypot(k-ct,rt-wt),Ut=Math.max(1,Math.floor($t/1.3));for(let ue=0;ue<Ut;ue++){let _e=(ue+.5)/Ut,Gn=k+(ct-k)*_e,sn=rt+(wt-rt)*_e;X(Gn,4.14,sn,k===ct?h.w*2+.12:.17,.14,k===ct?.17:h.w*2+.12,ue%3===0?M:A)}$t>1.4&&nt((k+ct)/2,(rt+wt)/2,4.192,$t-.39,h.w*2-.21,k!==ct);let ce=Math.max(1,Math.floor($t/5.6));for(let ue=0;ue<ce;ue++){let _e=(ue+.5)/ce;Q(k+(ct-k)*_e,rt+(wt-rt)*_e,40+B+ue)}}}let $d=S("#53624f",o,.83),Kd=S("#765354",o,.87),d0=S("#aa865f",o,.91);function kh(h){let{x,z:y,w:T,d:P,kind:C}=h;if(C==="bookWall"){X(x,1.05,y,T,1.98,.081,L);for(let D of[-1,0,1])X(x+D*(T*.5-.056),1.01,y,.114,2,P+.06,z);for(let D of[.21,.59,1,1.43,1.89])if(X(x,D,y,T,.071,P+.16,z),D<1.6)for(let B=0;B<11;B++){let k=x-T*.435+B*T*.086,rt=.165+B*7%5*.021;X(k,D+.04+rt*.5,y+P*.13,.16+B%4*.025,rt,P*.7,[qe,tt,z,M][(B+Math.round(D*8))%4])}}else if(C==="rack"){X(x,1.08,y,T,.16,P,L),X(x,2.01,y,T+.12,.14,P+.1,z);for(let D of[-1,1])X(x,1.02,y+D*(P-.11)*.5,T,2.03,.12,L);for(let D of[.23,.61,1.05,1.51])X(x,D,y,T,.072,P,z);for(let D=0;D<8;D++){let B=y-P*.36+D*P*.103;X(x,.84+D%2*.025,B,T*.68,.32,.115,[qe,M,z][D%3]),X(x,1.27+D%3*.035,B,T*.6,.29,.135,[qe,tt,z][D%3])}}else if(C==="chest")X(x,.33,y,T,.64,P,L),X(x,.68,y,T+.07,.11,P+.07,z),X(x,.41,y+P*.52,T*.16,.12,.038,K);else if(C==="bed"){X(x,.23,y,T,.39,P,L),X(x,.46,y,T-.19,.2,P-.17,$d),X(x-.55,.6,y+.03,T*.64,.12,P*.83,Kd);for(let D of[-1,1])for(let B of[-1,1])X(x+D*(T*.5-.07),1.25,y+B*(P*.5-.07),.13,2.5,.13,z);X(x,2.49,y,T+.13,.14,P+.13,z),X(x-T*.46,1.49,y,.08,1.81,P-.02,te)}else if(C==="screen"){X(x,.12,y,T+.2,.19,P+.23,L),X(x,1.06,y,T,1.65,P,z);for(let D=-1;D<=1;D++)J([x+D*T/3,y+P*.55,Math.PI],T/3-.17,1.25,.44,!0)}else{let D=C==="bench"?.46:.76;X(x,D,y,T+.065,.12,P+.065,z);for(let B of[-1,1])for(let k of[-1,1])X(x+B*T*.37,D*.48,y+k*P*.34,.13,D*.98,.13,L);C==="table"&&(X(x+.37,D+.086,y+.04,.73,.041,.33,qe),X(x-.67,D+.095,y-.053,.26,.115,.23,et))}}function f0(h){let x=h.bounds,y=(x.x0+x.x1)/2,T=(x.z0+x.z1)/2,P=x.x1-x.x0,C=x.z1-x.z0;$a(x,[h.door],{room:!0,id:h.id,label:h.label}),X(y,4.28,T,P+.66,.28,C+.51,L),X(y,4.41,T,P+.98,.16,C+.83,M);for(let D of[-1,1]){let B=(C+1.16)*.5;pt(y,4.93,T+D*B*.48,P+1.36,.19,B+.24,N,0,j,D*.26,0),X(y,4.56,T+D*(B+.08),P+1.44,.14,.12,w)}X(y,5.29,T,P+1.53,.145,.16,w),nt(y,T,4.123,P-.57,C-.4,!0);for(let D=x.x0+.95;D<x.x1-.4;D+=1.36)X(D,4.03,T,.145,.15,C+.3,A);for(let D of[y-P*.23,y+P*.23])Q(D,T,Math.round(D)%31);if(h.style!=="guard"){let D=h.style==="private"||h.style==="reading"?$d:Kd;X(y,.004,T,P*.53,.032,C*.54,d0),X(y,.018,T,P*.53-.2,.022,C*.54-.2,D)}for(let D of h.furniture)kh(D)}for(let h of _h.links)Jd(h);for(let h of _h.courts){let x=h.bounds;he.push(x),dt.push(...h.lawns);for(let y of h.lawns)re(y,-.045,.106,pe);$a(x,h.gates,{id:h.id});for(let[y,T]of h.lamps)fs(y,T);for(let y of h.rooms)f0(y)}let Ne=Os,Vh=S("#564739",a,.91),p0=S("#6d554b",o,.83);function m0(){he.push(...Ne.arms),ks(Ne.arms,4.33,.231,L);let h=[];for(let C of Ne.arms)h.push({x0:C.x0-11.1,x1:C.x1+11.1,z0:C.z0-9.4,z1:C.z1+9.4});ks(h,-.188,.164,Vh),Ve(-30.63,120.4,232.3),Ve(-10.35,120.4,234),We(234,-81.4,-30.6),We(255.12,-80.4,-30.4),We(120.41,-29.6,-24.8),Ve(-41.12,97.32,114.3),nn(132.03,-33.95,9.12,4.85),nn(154.7,-34.86,12.5,5.1),nn(187.14,-34.7,11.8,5),nn(218.83,-7.42,12.1,4.9),nn(260.96,-58.63,9.5,4.9),nn(228.4,-69.3,10.3,5.5);let x=[...new Set(Ne.arms.flatMap(C=>[C.x0,C.x1]))].sort((C,D)=>C-D),y=[...new Set(Ne.arms.flatMap(C=>[C.z0,C.z1]))].sort((C,D)=>C-D),T=(C,D)=>Ne.arms.some(B=>C>B.x0&&C<B.x1&&D>B.z0&&D<B.z1);function P(C,D,B,k){let rt=D-C,ct=(C+D)*.5;if(rt<.015||!k&&Math.abs(B-Ne.line[0][0])<.52&&Math.abs(ct-Ne.line[0][1])<=Ne.w||k&&Math.abs(B-Ne.line.at(-1)[1])<.62&&Math.abs(ct-Ne.line.at(-1)[0])<=Ne.w)return;X(k?ct:B,.68,k?B:ct,k?rt:.2,1.37,k?.2:rt,xt),X(k?ct:B,.158,k?B:ct,k?rt:.3,.3,k?.3:rt,Vh),X(k?ct:B,1.376,k?B:ct,k?rt:.33,.12,k?.33:rt,Pe);let wt=Math.max(1,Math.ceil(rt/3.62)),$t=rt/wt;for(let Ut=0;Ut<wt;Ut++){let ce=C+(Ut+.5)*$t,ue=k?ce:B,_e=k?B:ce;X(ue,.21,_e,.34,.34,.35,Z),H(ue,2.07,_e,.132,3.54,E),X(ue,3.96,_e,.47,.23,.47,p0),X(ue,4.103,_e,.53,.105,.52,M)}X(k?ct:B,4.09,k?B:ct,k?rt:.24,.23,k?.24:rt,z),X(k?ct:B,4.263,k?B:ct,k?rt+.07:.52,.112,k?.52:rt+.07,N)}for(let C of x)for(let D=1;D<y.length;D++){let B=y[D-1],k=y[D],rt=(B+k)*.5;T(C-.008,rt)!==T(C+.008,rt)&&P(B,k,C,!1)}for(let C of y)for(let D=1;D<x.length;D++){let B=x[D-1],k=x[D],rt=(B+k)*.5;T(rt,C-.008)!==T(rt,C+.008)&&P(B,k,C,!0)}for(let C=1;C<Ne.line.length;C++){let[D,B]=Ne.line[C-1],[k,rt]=Ne.line[C],ct=Math.hypot(k-D,rt-B),wt=Math.max(1,Math.ceil(ct/2.42));for(let Ut=0;Ut<wt;Ut++){let ce=(Ut+.5)/wt,ue=D+(k-D)*ce,_e=B+(rt-B)*ce;X(ue,4.16,_e,D===k?Ne.w*2+.18:.128,.133,D===k?.128:Ne.w*2+.18,Ut%3?A:M)}let $t=Math.max(1,Math.round(ct/8.1));for(let Ut=0;Ut<$t;Ut++){let ce=(Ut+.5)/$t;Q(D+(k-D)*ce,B+(rt-B)*ce,60+C*7+Ut)}}for(let C of Ne.gates.filter(D=>D.id==="cross"||D.id==="screen")){C.axis==="x"?(We(C.x,C.z-Ne.w,C.z-1.42),We(C.x,C.z+1.42,C.z+Ne.w)):(Ve(C.z,C.x-Ne.w,C.x-1.42),Ve(C.z,C.x+1.42,C.x+Ne.w)),rn(C.x,C.z,C.axis==="x"?Math.PI/2:Math.PI,!0);let D=[C.x,C.z,C.axis==="x"?Math.PI/2:Math.PI];v(D,0,3.94,-.49,1.87,.3,.103,L),v(D,0,3.78,-.56,1.91,.039,.096,Ft)}}function g0(){let h=Ne.court,x=Ne.room,y=Ne.gallery,T=Ne.threshold;he.push(h,y),dt.push(...Ne.lawns);for(let ct of Ne.lawns)re(ct,-.045,.106,pe);$a(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Ne.courtyardEntry,open:!0},{side:"e",axis:uo.line[0][1],open:!0}]);for(let[ct,wt]of Ne.posts)fs(ct,wt);for(let ct of[y.x0,y.x1])Cn(ct,y.z0,ct,h.z0,!0);let P=(y.x0+y.x1)*.5,C=y.x1-y.x0,D=(x.z0+h.z0)*.5,B=h.z0-x.z0;Cn(y.x0,x.z0,y.x1,x.z0,!0),Cn(y.x0,x.z0,y.x0,y.z0,!0),Cn(y.x1,x.z0,y.x1,y.z0,!0);for(let ct of Ne.adjacentRooms)Cn(ct.bounds.x1,x.z0,ct.bounds.x1,y.z0,!0);let k=[...Ne.adjacentRooms,{id:"shinRoom",x:T,bounds:x}],rt=y.x0;for(let ct of k){Cn(rt,y.z0,ct.x-1.42,y.z0,!0);let wt=ct.id==="shinRoom";rn(ct.x,y.z0,0,!1,{id:ct.id,label:wt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),rt=ct.x+1.42}Cn(rt,y.z0,y.x1,y.z0,!0);for(let ct of[x.z0,y.z0,h.z0])X(P,3.97,ct,C+.075,.43,.186,L),X(P,4.105,ct,C+.11,.051,.23,A);X(P,4.28,D,C+.45,.251,B+.43,L);for(let ct of[-1,1])pt(P,4.86,D+ct*B*.26,C+.8,.154,B*.547+.33,N,0,j,ct*.275,0);X(P,5.25,D,C+.9,.138,.146,w),nt(P,-105.6,4.11,C-.35,2.54,!0);for(let ct of[243.68,249.4,254.48])Q(ct,-105.67,Math.round(ct))}function x0(){let h=uo,x=h.bounds,[y]=h.line.at(-1);Jd(h),he.push(x),dt.push(...h.lawns),$a(x,[{side:"s",axis:y,open:!0},{side:"e",axis:h.closedEast.z,open:!1,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"}],{id:"waitingCourt"});for(let C of h.lawns)re(C,-.045,.106,pe);for(let[C,D]of h.lamps)fs(C,D);for(let[C,D]of h.pillars)O(C,D,3.54);let T=h.hall;he.push({x0:T.x-T.w/2,x1:T.x+T.w/2,z0:T.z-T.d/2,z1:T.z+T.d/2});for(let C of[-1,1]){let D=T.z+C*T.d*.47;ht(T.x,D,T.w,!0),X(T.x,3.82,D,T.w+.32,.13,.2,me),X(T.x,3.93,D,T.w+.45,.094,.24,M),pt(T.x,4.52,T.z+C*T.d*.245,T.w+.82,.154,T.d*.525,N,0,j,C*.275,0),X(T.x,4.1,T.z+C*T.d*.515,T.w+.96,.102,.164,w)}X(T.x,4.99,T.z,T.w+1,.157,.184,w),X(T.x,4.16,T.z,T.w,.183,T.d,L),nt(T.x,T.z,4.014,T.w-.34,T.d-.26,!0);for(let[C,D]of[[266.04,-128.88],[274.19,-128.88]])Q(C,D,Math.round(C));for(let C of h.benches)kh({...C,kind:"bench"});kh({...h.screen,kind:"screen"});for(let[C,D,B,k]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])pt(C,k*.24,D,B,k*.61,B*.74,Z,.72,Ha,.18,.24);nn(265.61,-140.97,7.68,3.89),re({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Vh)}m0(),g0(),x0(),zt(),Qm();let _0=Zt.length,jd=[],y0=If({box:X,block:pt,cyl:H,meshPaving:bt,surface:S,stone:a,wood:o,meadowMap:Re,waterMap:ee,boxG:j,sphere:mt,shutGate:rn,door:at,guardModel:Bn,red:E,plinth:it,pavingMat:Xt,scene:i,addGardenPondLife:wh,fullTrees:jd,rockShape:Ha}),Gh=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>S(h,null,1)),v0=new Ps(1,1),Qd=G.clone();function bo(h,x,y){Nt.push([h,x,y]),H(h,1.2,x,.115,2.64,Qd);for(let T=0;T<6;T++){let P=T*2.39+y,C=h+Math.cos(P)*(.75+.43*s(T+10)),D=x+Math.sin(P)*(.59+.45*s(T+117)),B=2.42+s(T+1)*1.25,k=new Y(h,1.66+s(T+35)*.7,x),rt=new Y(C,B,D),ct=rt.clone().sub(k),wt=new Ce(ft,G);wt.position.copy(k.clone().addScaledVector(ct,.5)),wt.scale.set(.047,ct.length(),.047),wt.quaternion.setFromUnitVectors(new Y(0,1,0),ct.normalize()),i.add(wt),Jt.push(wt);for(let $t=0;$t<20;$t++){let Ut=$t*2.39,ce=.22+s($t+T*37+y*9)*.58,ue=C+Math.sin(Ut)*ce,_e=D+Math.cos(Ut)*ce,Gn=B+s($t+72+T*59)*.62-.29;pt(ue,Gn,_e,.22+s($t+52)*.28,.16+s($t+73)*.2,.26+s($t+624)*.16,Gh[(y+T+$t)%Gh.length],Ut,v0)}}}bo(92.11,-73.72,1),bo(92.04,-79.24,2),bo(5.54,4.9,0),bo(5.67,-3,1);for(let h of[...hn.trees,...Mn.trees,..._n.trees,...tn.trees,...Kn.trees,..._h.courts.flatMap(x=>x.trees),...Os.trees,...uo.trees])bo(h.x,h.z,h.variant);for(let[h,x]of[[5.49,-3],[5.54,4.9]])X(h,-.11,x,1.88,.18,1.63,it),X(h,-.016,x,1.6,.07,1.35,tt);i.add(new Ma("#b8bfd5","#755641",1.21),new wa("#c4aa8d",.25));let Yi=new Us("#a3bedf",1.08);if(Yi.position.set(5,12,2),Yi.target.position.set(0,0,-3),i.add(Yi,Yi.target),e){Yi.castShadow=!0;let h=Yi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Yi.shadow.mapSize.set(1024,1024),Yi.shadow.bias=-15e-5,Yi.shadow.normalBias=.026,yn.shadowMap.autoUpdate=!1,yn.shadowMap.needsUpdate=!0}let tf=new Us("#ffc284",1.06);tf.position.set(-5,5,9),i.add(tf);let Ka=new Us("#ebd5af",0);Ka.position.set(-5,12,6),i.add(Ka);let ef=new Us("#ffad62",.53);ef.position.set(1,2,-14),i.add(ef);let ja=new Map;for(let h=0;h<Zt.length;h++){let x=Zt[h];x.newGround=h>=_0;let y=x.newGround?Math.floor(x.x/68)+","+Math.floor(x.z/68):"original",T=x.g.id+"-"+x.m.id+"-"+y;ja.has(T)||ja.set(T,[]),ja.get(T).push(x)}let wo=new mn;for(let h of ja.values()){let x=new Yr(h[0].g,h[0].m,h.length);h.forEach((y,T)=>{wo.position.set(y.x,y.y,y.z),wo.rotation.set(y.rx,y.rot,y.rz,h[0].newGround?"YXZ":"XYZ"),wo.scale.set(y.w,y.h,y.d),wo.updateMatrix(),x.setMatrixAt(T,wo.matrix)}),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x),e&&(x.castShadow=x.material!==ot&&x.material!==jt&&x.material!==Xt,x.receiveShadow=!0),(Gh.includes(x.material)||x.material===Qd)&&ie.push(x)}let Hh=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ze,h.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let x=new _i({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:ln,toneMapped:!1});for(let[y,T,P]of Nt){let C=3.63+P%3*.22,D=h.image.width/h.image.height,B=new Ce(lt,x);B.position.set(y,C*.5-.045,T),B.scale.set(C*D*(P%2?-1:1),C,1),i.add(B),Hh.push(B)}for(let[y,T,P,C]of jd){let D=new Ce(lt,x);D.position.set(y,P*.5-.053,T),D.scale.set(P*(h.image.width/h.image.height)*(C%2?-1:1),P,1),i.add(D),Hh.push(D)}for(let y of[...ie,...Jt])y.visible=!1;f()},void 0,()=>{}),Mi(),i.updateMatrixWorld(!0);let{x:ge,z:fe,yaw:Rn}=Na.route.spawn,Eo=-.037,Ws=!1,To=0,Ao=0,Co=0,zi=null,br=null,Wh=!1,nf=0,Ro=window.PTASHKA_PROGRESS,Zi=new URLSearchParams(location.search),Xh=Ro?.read(),Qa=Zi.get("preview")==="patrol"||Zi.get("preview")==="ring"||Zi.get("preview")==="umen";if(Qa&&(ge=208,fe=-394.5,Rn=0),Zi.get("preview")==="ring"&&(ge=20,fe=491,Rn=Math.PI),Zi.get("preview")==="umen"&&(ge=162,fe=567,Rn=0),!Qa&&Zi.get("start")==="umen"&&(ge=162,fe=514,Rn=0),!Qa&&Zi.get("from")!=="cabinet"&&(Zi.get("resume")==="1"||Xh?.active==="walk")){let h=Xh?.walk,x=!!h&&(h.layer==="wall"||h.layer==null&&ff(h.x,h.z))&&$i(h.x,h.z)!==null,y=h&&(Fm(h)||(bh(h.x,h.z,x)?h:Wm(h.x,h.z,Yt)));y&&bh(y.x,y.z,y===h&&x)&&(ge=y.x,fe=y.z,Ws=y===h&&x,Rn=y.yaw??h.yaw,Eo=Math.max(-.62,Math.min(.59,y.pitch??h.pitch)))}let tc=!1,ec=0,sf="";function wr(h=!1){if(Qa)return;let x={x:+ge.toFixed(5),z:+fe.toFixed(5),yaw:+Math.atan2(Math.sin(Rn),Math.cos(Rn)).toFixed(5),pitch:+Eo.toFixed(5),layer:Ws?"wall":"ground",label:Sn("place").textContent},y=JSON.stringify(x);!h&&(!tc||sf===y)||Ro?.save("walk",x,{claim:h})&&(sf=y,tc=!0)}function qh(h){for(let x of gt)x.access=Vm(x.gate,h)}qh(Xh),addEventListener("storage",h=>{(h.key===Ro?.key||h.key===null)&&qh(Ro?.read())}),addEventListener("pageshow",()=>qh(Ro?.read())),li(ge,fe,0,!0),oi.dataset.doorLayout=JSON.stringify(gt.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let M0=1.67,bi=new Set,Yh=new Gt,ms=new Gt,Er=new Gt,rf=new Gt,Zh=()=>Sn("controls").classList.add("faded"),S0=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function of(){Wh&&(wr(),location.assign(Na.portals.cabinetDoor.href))}addEventListener("pagehide",()=>wr()),addEventListener("keydown",h=>{_r.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&of(),S0.includes(h.code)&&(h.preventDefault(),bi.add(h.code),Zh()))}),addEventListener("keyup",h=>bi.delete(h.code));let nc=()=>{bi.clear(),Er.set(0,0),zi=null,br=null,To=Ao=0,ai.style.setProperty("--jx","0px"),ai.style.setProperty("--jy","0px"),hs.classList.remove("grabbing")};addEventListener("blur",()=>{wr(),nc()}),document.addEventListener("visibilitychange",()=>{Co=0,document.hidden&&(wr(),nc())}),hs.addEventListener("pointerdown",h=>{h.button!==0||zi||(zi={id:h.pointerId,x:h.clientX,y:h.clientY},hs.setPointerCapture(h.pointerId),hs.classList.add("grabbing"),Zh())}),hs.addEventListener("pointermove",h=>{zi?.id===h.pointerId&&(Rn-=(h.clientX-zi.x)*.0046,Eo=Math.max(-.62,Math.min(.59,Eo-(h.clientY-zi.y)*.00385)),zi.x=h.clientX,zi.y=h.clientY)});let b0=h=>{zi?.id===h.pointerId&&(zi=null,hs.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])hs.addEventListener(h,b0);function af(h){let x=ai.getBoundingClientRect(),y=x.width*.335,T=(h.clientX-(x.left+x.width*.5))/y,P=(h.clientY-(x.top+x.height*.5))/y,C=Math.hypot(T,P);C>1&&(T/=C,P/=C);let D=.13,B=Math.min(1,C);if(B<D)To=Ao=0;else{let k=(B-D)/(B*(1-D));To=T*k,Ao=P*k}ai.style.setProperty("--jx",T*y+"px"),ai.style.setProperty("--jy",P*y+"px")}ai.addEventListener("pointerdown",h=>{br===null&&(br=h.pointerId,ai.setPointerCapture(h.pointerId),af(h),Zh())}),ai.addEventListener("pointermove",h=>{br===h.pointerId&&af(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])ai.addEventListener(h,x=>{br===x.pointerId&&(br=null,To=Ao=0,ai.style.setProperty("--jx","0px"),ai.style.setProperty("--jy","0px"))});$m.onclick=of,Sn("help").onclick=()=>{nc(),_r.showModal()},Sn("close").onclick=()=>_r.close(),_r.addEventListener("click",h=>{h.target===_r&&_r.close()});let Jh="",Ji=null;function cf(){let h=Na.portals.cabinetDoor;Wh=Math.hypot(ge-h.at[0],fe-h.at[2])<2.1&&(Math.cos(Rn)<-.22||fe>8.38);let y=za(ge,fe)||yh(ge,fe)||(ge>89.21?gh(ge,fe):null)||(ge>64.38?mh(ge,fe):null)||(fe<-44.28?ph(ge,fe):null)||(fe<-24.62?fh(ge,fe):null)||(ge>34.54?dh(ge,fe):null),T=y||(ge>10.23?Nd(ge,fe):null),P=Math.abs(ge)<2.06&&fe>=-15.15&&fe<=9.44||ge>=-2.05&&ge<=10.25&&fe>=-15.05&&fe<=-10.95;Ji=!T&&!P?fc(ge,fe,!1,Ws):null,Ji&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,Ka.intensity=.84):!Ji&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,Ka.intensity=0);let C=Ji?.id||(Os.labels[y?.id]||Ud[y?.id]?y.id:y?.id==="sideGallery"?"sideGallery":y?.id==="eastGardenPassage"?"eastGardenPassage":y?.id==="eastGarden"?y.surface==="bridge"?"eastGardenBridge":"eastGarden":y?.id==="gardenPassage"?"gardenPassage":y?.id==="gardenPavilion"?"gardenPavilion":y?.id==="garden"?"garden":y?.id==="northPassage"?"northPassage":y?.id==="privateCourt"?"privateCourt":y?.id==="eastPassage"?"eastPassage":y?.id==="residence"?"residence":T?.surface==="bridge"?"bridge":T?.surface==="grass"?"lawn":T?"courtyard":ge>8.04?"gate":ge>1.92||fe<-10.9?"turn":fe>6.1?"cabinet":"gallery");Jh!==C&&(Jh=C,Sn("place").textContent=Ji?.label||{...Os.labels,...Ud,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Jh]),$m.hidden=!Wh;let D=gt.filter(k=>k.access==="open"?Sh(ge,fe,k.gate,k.waiting).near:Math.hypot(ge-k.gate.x,fe-k.gate.z)<2.1).sort((k,rt)=>Math.hypot(ge-k.gate.x,fe-k.gate.z)-Math.hypot(ge-rt.gate.x,fe-rt.gate.z))[0],B=C==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":D?D.gate.label+(D.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":D.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":D.access==="portal"?"":D.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):C==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":C==="courtyard"&&ge>33.37&&Math.abs(fe-po.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":C==="privateCourt"&&fe<-43&&Math.abs(ge-vr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":C==="garden"&&fe<-70.3&&Math.abs(ge-Mr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":C==="eastGarden"&&ge>88.1&&Math.abs(fe-Si.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":C==="sideGallery"&&fe<qn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":C==="residence"&&fe<-23.45&&Math.abs(ge-vo)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":C==="residence"&&ge>60.1&&Math.abs(fe-go.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":C==="courtyard"&&fe>-5.68&&Math.abs(ge-yr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";oi.dataset.surface=Ji?.surface||T?.surface||"stone",oi.dataset.district=Ji?.id||(C==="eastGardenBridge"?C:y?.id||""),oi.dataset.groundsZone=Ji?.zone||"",oi.dataset.groundsLabel=Ji?.label||"",oi.dataset.routeDoors=JSON.stringify(gt.map(k=>[k.gate.id,+k.open.toFixed(3),k.guards.length,k.access])),B!==Fd.textContent&&(Fd.textContent=B,Fd.hidden=!B)}function lf(h){if(requestAnimationFrame(lf),document.hidden){Co=0;return}let x=Co?Math.min((h-Co)/1e3,.12):0;if(Co=h,!_r.open){Rn+=(Number(bi.has("ArrowLeft"))-Number(bi.has("ArrowRight")))*x*1.68;let T=Number(bi.has("KeyW")||bi.has("ArrowUp"))-Number(bi.has("KeyS")||bi.has("ArrowDown"))-Ao,P=Number(bi.has("KeyD"))-Number(bi.has("KeyA"))+To;ms.set(P,T),ms.lengthSq()>1&&ms.normalize(),Yh.set(-Math.sin(Rn),-Math.cos(Rn)),rf.set(Yh.x*ms.y+Math.cos(Rn)*ms.x,Yh.y*ms.y-Math.sin(Rn)*ms.x).multiplyScalar(3),li(ge,fe,x);let C=Math.max(1,Math.ceil(x/.016)),D=x/C,B=1-Math.exp(-D/(ms.lengthSq()>.001?.085:.05));for(let k=0;k<C;k++){Er.lerp(rf,B),Er.lengthSq()<2e-5&&Er.set(0,0);let[rt,ct,wt]=km(ge,fe,Er.x*D,Er.y*D,Xi,Ws);ge=rt,fe=ct,Ws=wt}if(t.position.set(ge,M0+Bm(ge,fe,Ws),fe),t.rotation.set(Eo,Rn,0,"YXZ"),h>nf)if(nf=h+90,cf(),oi.dataset.position=[ge,fe,Rn].map(k=>k.toFixed(3)).join(","),oi.dataset.eyeHeight=t.position.y.toFixed(3),oi.dataset.walkLayer=Ws?"wall":"ground",!tc&&ec===0){if(wr(!0),ec=h+800,tc&&Zi.get("from")==="cabinet"){let k=new URL(location.href);k.searchParams.delete("from"),history.replaceState(null,"",k)}}else h>=ec&&(ec=h+800,wr())}for(let T of Hh)T.rotation.y=Math.atan2(t.position.x-T.position.x,t.position.z-T.position.z);for(let[T,P,C]of _t){let D=Eh?0:Math.sin(h*.0029+P)*.01+Math.sin(h*.0057+P)*.005;C?(T.quaternion.copy(t.quaternion),T.material.opacity=.24+D):T.material.emissiveIntensity=1.75+D}let y=Eh?null:h;$e(y),s0(y,ge,fe),c0(y,ge,fe);for(let T of y0)T(y,ge,fe);Eh||(ee.offset.x=h*7e-6%1,ee.offset.y=h*11e-6%1),yn.render(i,t)}hs.addEventListener("webglcontextlost",h=>{h.preventDefault(),nc(),Sn("unsupported").hidden=!1},{once:!0}),cf(),requestAnimationFrame(lf)}})();
