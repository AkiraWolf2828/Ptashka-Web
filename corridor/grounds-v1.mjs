import {UMEN_LIONS,goldenBridgeLift} from './imperial-axis-art-v1.mjs';
import {fitResidential,residenceAt} from './residential-blocks-v1.mjs';
import {formalTerraces,bridgeElevation,bridgeAt,ritualExterior,ritualArea} from './formal-v1.mjs';
import {serviceCourts,fitService,identifyService} from './service-v1.mjs';
import {ladiesCourt,identifyLadies} from './ladies-v1.mjs';
import {LADY_HALL_VISTA as hallVista,LADY_COURT_GATE} from './hall-fronts-v1.mjs';
import {umen} from './umen-v1.mjs';
import {patrol,patrolSite,patrolHeight} from './patrol-v1.mjs';
import {shinEastScreen} from './shin-wing-v1.mjs';
import {GALLERY_END_EAVE} from './gallery-junction-v1.mjs';
// Orthogonal, continuous first-person plan. Authored in the map's metre grid;
// the conversion preserves the original cabinet/wings and all saved positions.
export const origin=[229,432], worldBox={x0:-229,x1:524,z0:-432,z1:529};
export const sceneBox={x0:-338,x1:633,z0:-541,z1:638};
const toWorld=([x,z])=>[x-origin[0],z-origin[1]];
const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const box=(x0,z0,x1,z1)=>rect(x0-229,z0-432,x1-229,z1-432);
const contains=(a,x,z,pad=0)=>x>=a.x0-pad&&x<=a.x1+pad&&z>=a.z0-pad&&z<=a.z1+pad;
const center=a=>[(a.x0+a.x1)/2,(a.z0+a.z1)/2];
const lineBox=(x,z,a,b,w)=>rect(Math.min(x,a)-w,Math.min(z,b)-w,Math.max(x,a)+w,Math.max(z,b)+w);
const rd=(x0,z0,x1,z1)=>box(x0,z0,x1,z1);
const reserves=[rect(-14,-103,119,24),rect(108,-32,255,-9),rect(231,-144,286,-18)];
const thresholds=[
 {x:33.1,z:17.92,axis:'z',id:'southCourt:s:33.1',name:'Крыло императора',line:[[33.1,17.92],[33.1,30]]},
 {x:31.1,z:-43.96,axis:'z',id:'archiveCourt:n:31.1',name:'К западным дворцам',line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},
 {x:75.24,z:-94.76,axis:'z',id:'upperCourt:n:75.24',name:'К Императорскому саду',line:[[75.24,-94.76],[75.24,-111]]},
 {x:285,z:-124,axis:'x',id:'waitingCourt:e:-124',name:'Длинная восточная улица',line:[[285,-124],[292,-124]]},
 {x:285,z:-131.2,axis:'x',id:'waitingGarden:e:-131.2',name:'Садовый переход женского крыла',line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}
];
const walls=[],gates=[],halls=[],doors=[],paths=[],courts=[],lawns=[],water=[],bridges=[],trees=[],lanterns=[],galleries=[],branches=[],terraces=[],rockeries=[];
const residential=[],labels={},keypoints=[],ladies=[],ladiesDecor={plots:[],benches:[]},service=[],serviceProps=[],formal={ritual:[],ritualObjects:[],links:[],paving:[]};
function track(line,width,kind='street',roof=false){
 const pieces=[];
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[a,b]=line[i];
  const r=lineBox(x,z,a,b,width);
  paths.push(r);pieces.push(r);
  if(roof)galleries.push({x,z,a,b,w:width,carved:kind==='ladies'});
 }
 if(kind!=='street')branches.push({line,kind});
 return pieces;
}
const road=(line,meters,kind='street',roof=false)=>track(line.map(toWorld),meters,kind,roof);
function wall(x,z,a,b,h=3.1,d=.68){
 if(Math.hypot(a-x,b-z)<.1)return;
 const area=z===b?rect(Math.min(x,a),z-d*.5,Math.max(x,a),z+d*.5):
  rect(x-d*.5,Math.min(z,b),x+d*.5,Math.max(z,b));
 walls.push({x,z,a,b,h,d,area});
}
function gate(id,label,x,z,axis,side=1,pair=false,connected=true){
 const o={id,label,x,z,axis,guardSide:side,pair,connected};
 gates.push(o);return o;
}
function edge(x,z,a,b,gaps=[],height=3.1,depth=.68){
 const alongX=z===b;let end=alongX?x:z;
 for(const {at,half} of gaps.slice().sort((x,y)=>x.at-y.at)){
  if(alongX)wall(end,z,at-half,z,height,depth);else wall(x,end,x,at-half,height,depth);
  end=at+half;
 }
 if(alongX)wall(end,z,a,z,height,depth);else wall(x,end,x,b,height,depth);
}
function hall(id,b,kind='residence',face='s',guarded=true){
 const [x,z]=center(b), w=b.x1-b.x0,d=b.z1-b.z0;
 halls.push({id,x,z,w,d,b,kind,face});
 if(guarded)doors.push({x,z:face==='s'?b.z1:b.z0,face,id,kind});
}
function lawn(b,treeCount=3){
 lawns.push(b);
 for(let i=0;i<treeCount;i++){
  const u=(i*.618+.16)%1,v=(i*.377+.29)%1;
  trees.push({x:b.x0+(b.x1-b.x0)*(.15+.7*u),z:b.z0+(b.z1-b.z0)*(.16+.68*v),s:.9+(i%3)*.12});
 }
}
function district(id,label,r,exits='sn',style='residence'){
 const b=box(...r);labels[id]=label;courts.push({id,b,style});
 const [x,z]=center(b),w=b.x1-b.x0,d=b.z1-b.z0;
 const make=(s,at,xx,zz,axis,side)=>{
  if(!exits.includes(s))return [];
  gate(id+':'+s,label,xx,zz,axis,side,s==='s');
  if(axis==='z')track([[xx,zz-3],[xx,zz+3]],1.37);
  else track([[xx-3,zz],[xx+3,zz]],1.37);
  return [{at,half:1.43}];
 };
 // The gate opens towards a generous entrance bay, not against a hall.
 const ns=id==='imperial-garden'?162:x,ew=id==='ancestral'?b.z1-5:b.z1-Math.min(11,d*.25);
 const lady=style==='ladies',wZ=lady&&!exits.includes('w')?b.z0+10.2:ew,eZ=lady&&!exits.includes('e')?b.z0+10.2:ew;
 const west=()=>make('w',wZ,b.x0,wZ,'x',1),east=()=>make('e',eZ,b.x1,eZ,'x',-1);
 if(lady)exits+='we';
 edge(b.x0,b.z0,b.x1,b.z0,make('n',ns,ns,b.z0,'z',1));
 if(id===hallVista.court){
  const g=hallVista.exit;
  edge(b.x0,b.z1,b.x1,b.z1,[{at:x,half:g.half}]);
  gate(LADY_COURT_GATE,'Южный выход из двора Чэнцянь-гуна',x,g.gateZ,'z',0,true,true);
  track([[x,g.gateZ-1],[x,g.turnZ],[g.streetX,g.turnZ]],1.37,'residence');
 }else edge(b.x0,b.z1,b.x1,b.z1,make('s',ns,ns,b.z1,'z',-1));
 edge(b.x0,b.z0,b.x0,b.z1,west());
 edge(b.x1,b.z0,b.x1,b.z1,east());
 if(lady){
  ladiesCourt(id,label,b,{wall,edge,gate,hall,track,lawn,trees,lanterns,galleries,rockeries,water,keypoints},ladies,ladiesDecor);
  return b;
 }
 if(serviceCourts.includes(id)){
  fitService(id,b,{hall,track,galleries,lawn,trees,lanterns,keypoints},service,serviceProps);
  return b;
 }
 if(ritualExterior(id,b,{track,edge,gate,hall,lawn,trees,rockeries,lanterns,keypoints,exits},formal))return b;
 keypoints.push({id,x,z:b.z1-4});
 if(style==='garden')return b;
 if(style==='plaza')return b;
 if(fitResidential(id,b,{track,edge,gate,hall,lawn,lanterns,keypoints},residential))return b;
 const hW=Math.min(w*.57,45),dH=Math.min(d*.25,16);
 hall(id+':main',rect(x-hW/2,b.z0+5,x+hW/2,b.z0+5+dH),style);
 if(w>28&&d>27){
  const sideD=Math.min(d*.44,30),cw=Math.min(8,w*.17),k=z+1;
  const westInset=exits.includes('w')?4.6:3,eastInset=exits.includes('e')?4.6:3;
  hall(id+':west',rect(b.x0+westInset,k-sideD/2,b.x0+westInset+cw,k+sideD/2),style,'s',false);
  hall(id+':east',rect(b.x1-eastInset-cw,k-sideD/2,b.x1-eastInset,k+sideD/2),style,'s',false);
 }
 if(w>38&&d>36){
  for(const s of [-1,1]){
   const xx=x+s*w*.23,l=rect(xx-w*.105,b.z1-d*.32,xx+w*.105,b.z1-4);
   lawn(l,3);
  }
 }
 lanterns.push([x-3.1,b.z1-4],[x+3.1,b.z1-4]);
 return b;
}
function basin(id,b,span=null){
 water.push({id,b,span});
 if(span){bridges.push({id:id+':bridge',b:span});paths.push(span);}
}
function park(id,label,r,exits='sn',west=false){
 const b=district(id,label,r,exits,'garden'),[mid,z]=center(b),w=b.x1-b.x0,d=b.z1-b.z0;
 const imperial=id==='imperial-garden',x=imperial?162:mid;
 const G=7;
 track([[x,b.z0],[x,b.z1]],G*.5,'garden');
 const poolX=imperial?mid-w*.13:x+(west?-1:1)*w*.22,rx=w*.142,rz=d*.18;
 const pb=rect(poolX-rx,z-rz,poolX+rx,z+rz);
 basin(id+':pond',pb,rect(pb.x0-2,z-1.6,pb.x1+2,z+1.6));
 track([[x,z],[poolX+Math.sign(poolX-x)*(rx+4),z]],1.6,'garden');
 for(const k of [-1,1]){
  const cx=mid+k*w*.24;
  lawn(rect(cx-w*.16,b.z0+4,cx+w*.16,z-rz-2),5);
  lawn(rect(cx-w*.16,z+rz+2,cx+w*.16,b.z1-4),5);
  lanterns.push([x+k*4.4,z-d*.32],[x+k*4.4,z+d*.32]);
 }
 // Walkable open shelters are not room scenes.
 const px=imperial?x+21:x-(west?-1:1)*w*.22;
 track([[x,z],[px,z]],1.5,'garden');
 galleries.push({x:px-3,z,a:px+3,b:z,w:2.25,pavilion:true});
 return b;
}
// Major outer and inner halls, in southern-to-northern sequence.
const ax=391;
for(const [id,name,y,w,d] of [
 ['outer-south','Зал Высшей гармонии',668,96,39],
 ['outer-middle','Зал Срединной гармонии',600,51,28],
 ['outer-north','Зал Сохранения гармонии',523,82,32],
 ['family-dry','Цяньцин-гун',373,65,28],
 ['family-union','Цзяотай-дянь',292,41,23],
 ['family-empress','Куньнин-гун',216,62,28]
]){
 const family=id.startsWith('family-'),b=box(ax-w/2,y-d/2,ax+w/2,y+d/2);
 const rise=family?1.52:id==='outer-south'?3.57:2.55;
 const edge=family?4.8:8.6, run=family?5.8:11.2,half=family?5.0:9.1;
 const top=rect(b.x0-edge,b.z0-edge,b.x1+edge,b.z1+edge);
 const ramps=[{face:'s',b:rect((ax-229)-half,top.z1,(ax-229)+half,top.z1+run)},
              {face:'n',b:rect((ax-229)-half,top.z0-run,(ax-229)+half,top.z0)}];
 terraces.push({id,top,ramps,h:rise});
 hall(id,b,'royal','s',false);halls.at(-1).base=rise;halls.at(-1).monument=true;
 const q=box(ax-w/2-14,y-d/2-15,ax+w/2+14,y+d/2+15);
 courts.push({id:family?'imperial-family':id,b:q,style:'plaza'});
 labels[family?'imperial-family':id]=family?'Внутренние три дворца':name;
 keypoints.push({id,x:ax-229,z:y+d/2+4-432});
}
formal.links=formalTerraces(terraces,162);
formal.paving.push(box(265,478,517,819));
for(const [x,z,id] of [[100,298,'west-promenade'],[224,298,'east-promenade']]){
 track([[x,295],[x,124]],2.15,'ceremony',true);
 keypoints.push({id,x,z});
}
for(const [x,z] of [[121.5,285],[202.5,285],[121.5,280],[202.5,280]])
 formal.ritualObjects.push({x,z,r:.78,kind:'bronze'});
district('grand-plaza','Парадная площадь',[270,720,512,803],'','plaza');
// Open court, not a closed rectangle. The margins are public walkable ways.
for(let i=walls.length-4;i<walls.length;i++) if(i>=0)walls[i].remove=true;
for(const [id,y,name] of [['inner-gate',440,'Ворота внутреннего двора'],['taihe-gate',830,'Ворота Высшей гармонии']]){
 const [x,z]=toWorld([ax,y]);
 gate(id,name,x,z,'z',-1,true);
 edge(x-42,z,x+42,z,[{at:x,half:1.43}],4.1,.85);
 courts.push({id,b:box(ax-48,y-8,ax+48,y+8),style:'plaza'});labels[id]=name;
 keypoints.push({id,x,z:z+3});
}
road([[ax,950],[ax,145]],5.5,'axis');
for(const px of [281,501])for(const pz of [735,755,775,793]){
 lanterns.push(toWorld([px,pz]));
}
for(const px of [306,476])for(const pz of [748,780]){
 const [x,z]=toWorld([px,pz]);trees.push({x,z,s:1.04});
}
for(const px of [382,400])for(const pz of [727,752,783]){
 lanterns.push(toWorld([px,pz]));
}

road([[ax,44],[ax,9]],5.8,'axis');
road([[280,728],[280,793]],2.45,'gallery',true);road([[502,728],[502,793]],2.45,'gallery',true);
for(const x of [300,486])road([[x,910],[x,165]],3.5,'axis');
for(const z of [907,840,759,706,637,563,474,420,340,270,169,100,34])road([[35,z],[714,z]],2.6,'cross');
road([[31,37],[31,926],[716,926],[716,37],[31,37]],3,'ring');
for(const x of [168,229,607,695])road([[x,38],[x,916]],2.25,'cross');
const yardList=[
 ['northwest','Северо-западные дворы',[53,48,190,130],'sew','service'],
 ['archives-inner','Внутренние склады и службы',[53,181,137,284],'sew','service'],
 ['queen-mother','Покои вдовствующей императрицы',[54,320,159,444],'snew','residence'],
 ['kitchen','Дворцовые кухни',[65,561,170,645],'snw','service'],
 ['workshops','Мастерские и службы',[61,685,170,764],'snw','service'],
 ['guards-west','Западные караульные дворы',[58,809,172,869],'senw','service'],
 ['west-culture','Палаты Уин',[200,571,275,715],'se','royal'],
 ['east-culture','Палаты Вэньхуа',[515,581,588,713],'swn','royal'],
 ['east-service','Хранилища и лечебные комнаты',[615,670,700,745],'nwes','service'],
 ['attendants','Двор курьеров и прислуги',[567,797,706,869],'swne','service'],
 ['princes','Южные дворы принцев',[600,482,706,565],'snew','residence'],
 ['north-east-princes','Северо-восточные дворы принцев',[480,48,600,135],'swe','residence'],
 ['ancestral','Храм предков',[481,373,581,433],'swe','royal'],
 ['retirement','Комплекс Ниншоу',[624,278,705,429],'snwe','royal'],
 ['east-service-small','Двор прислуги и кладовые',[531,298,573,323],'w','service']
];
for(const v of yardList)district(...v);
const formalWalks=[
 [[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],
 [[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],
 [[252,-4],[248,-4],[248,25],[169,25]],
 [[216,124],[252,124],[252,112],[286,112]]
];
for(const line of formalWalks)track(line,1.81,'ceremony');
formal.walks=formalWalks;
for(const q of formal.ritual)formal.paving.push(q.b);

// The service lanes stay on the margins of the ceremonial courts.
const serviceLanes=[
 [[-188,-389],[-188,428],[-177,433]],
 [[493,212],[493,427],[479,433]],
 [[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],
 [[-113.5,332],[-113.5,348],[-114,348],[-114,377]],
 [[428.5,313],[428.5,340],[407.5,340],[407.5,365]],
 [[-222,183],[-188,183]]
];
for(const line of serviceLanes)track(line,2.14,'service-lane');
for(const row of service){
 for(const g of gates.filter(g=>g.id.startsWith(row.id+':')&&g.axis==='x')){
  const tx=g.x<row.x?(g.x<-30?-188:g.x-13):(g.x>370?493:g.x+13);
  track([[g.x,g.z],[tx,g.z]],1.46,'service-lane');
  if(Math.abs(tx-g.x)>18)galleries.push({x:g.x+(tx-g.x)*.34,z:g.z,a:g.x+(tx-g.x)*.59,b:g.z,w:1.55});
 }
}

const westNames=['Сяньфу-гун','Чусю-гун','Чанчунь-гун','Икунь-гун','Тайцзи-дянь','Юншоу-гун'];
for(let i=0;i<6;i++){
 const x=i%2?269:184,y=174+Math.floor(i/2)*45;
 district('west-palaces-'+i,westNames[i],[x,y,x+62,y+35],i%2?'w':'e','ladies');
}
road([[259,166],[259,319]],3.25,'ladies',true);
road([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,'residence');
road([[259,161],[242,156],[242,112]],1.65,'garden');
for(const q of ladies.filter(a=>a.wing==='west-palaces'))
 track([[q.wx,q.backZ],[q.wx<30?-54:110,q.backZ]],1.32,'residence');
const eastNames=['Чжунцуй-гун','Цзинъян-гун','Чэнцянь-гун','Юнхэ-гун','Цзинжэнь-гун','Яньси-гун'];
for(let i=0;i<6;i++){
 const x=i%2?531:471,y=182+Math.floor(i/2)*37;
 district('east-palaces-'+i,eastNames[i],[x,y,x+40,y+30],i%2?'w':'e','ladies');
}
road([[521,163],[521,339]],3.4,'east');
road([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,'residence');
road([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,'garden',true);
for(const q of ladies.filter(a=>a.wing==='east-palaces'))
 track([[q.wx,q.backZ],[q.wx<292?234:347,q.backZ]],1.32,'residence');
road([[521,338],[521,357],[475,357]],2.1,'cross',true);
// This walk reaches the service boundary, but its low canopy must end on
// the far side of the screen wall. Its old end at x=246 projected through
// the wall and under the higher painted escort gallery at x=244.7.
const eastBranchCover=galleries.at(-1);
eastBranchCover.a=shinEastScreen.x+shinEastScreen.d/2+.065+GALLERY_END_EAVE;
road([[516,171],[516,265]],1.25,'ladies',true);
// Split the roof at the physical T junction with the garden passage.
road([[526,273],[526,291.5],[526,335]],1.25,'ladies',true);
for(const y of [177,193,213,226,250,275,296,318])for(const x of [515,527])lanterns.push(toWorld([x,y]));
park('imperial-garden','Императорский сад',[246,44,456,143],'snwe');
for(const [x,z,r,h] of [[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3.0,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1.0],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1.0],[671,196,1.7,1.5],[104,484,1.46,1.35]]){
 const [a,b]=toWorld([x,z]);rockeries.push({x:a,z:b,r,h});
}
road([[331,61],[331,75],[302,75]],1.5,'garden');

park('cining-garden','Сад Цынин',[48,464,152,533],'ne',true);
park('qianlong-garden','Сад Ниншоу',[626,157,704,245],'snwe');
park('east-garden-court','Садовый двор Восточного крыла',[578,220,597,278],'sn',true);
road([[391,143],[391,169]],2.75,'garden');road([[246,118.25],[207,118.25],[207,169]],2.3,'garden',true);
road([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,'garden',true);
// The old centroid lines missed several actual gates. Derive their landings
// from the geometry rather than drawing a connection through a solid wall.
const edgeRoute=(id,turns,width=1.8)=>{
 const g=gates.find(g=>g.id===id);if(!g)throw Error(id);
 const line=[[g.x,g.z],...turns.map(toWorld)];
 for(let i=1;i<line.length;i++) if(line[i][0]!==line[i-1][0]&&line[i][1]!==line[i-1][1])throw Error(id+' nonorthogonal');
 track(line,width,'residential');
};
edgeRoute('queen-mother:s',[[106.5,454],[100,454],[100,464]]);
edgeRoute('queen-mother:n',[[106.5,304],[168,304],[168,270]]);
edgeRoute('queen-mother:w',[[39,433],[39,454],[100,454]]);
edgeRoute('north-east-princes:s',[[540,154],[607,154],[607,234],[626,234]]);
edgeRoute('north-east-princes:e',[[607,124],[607,154]]);
edgeRoute('qianlong-garden:n',[[665,146],[607,146]]);
edgeRoute('qianlong-garden:e',[[716,234],[716,267],[664.5,267],[664.5,278]]);
edgeRoute('retirement:w',[[607,418],[607,471],[653,471],[653,482]]);
edgeRoute('retirement:s',[[664.5,449],[607,449]]);
edgeRoute('retirement:e',[[716,418],[716,611]]);
edgeRoute('princes:w',[[592,554],[592,559],[551.5,559],[551.5,581]]);
edgeRoute('princes:e',[[716,554]]);
edgeRoute('princes:s',[[653,615],[716,615]]);

edgeRoute('queen-mother:e',[[169,433],[169,522],[152,522]]);
edgeRoute('cining-garden:e',[[100,522]]);
edgeRoute('qianlong-garden:w',[[665,234]]);
edgeRoute('qianlong-garden:e',[[665,234]]);
road([[581,417],[607,417],[607,475]],2.25,'cross',true);
// Inner Golden Water is a transverse barrier; only five bridges and the
// side-bank walks connect both banks. Corner ponds are never walkable.
const river=box(42,875,711,892);
water.push({id:'bridges',b:river});
for(const px of [362,376.5,391,405.5,420]){
 const half=px===391?3.72:2.8;
 const b=box(px-half,872,px+half,895);
 bridges.push({id:'golden-water-'+px,b,axis:'z'});paths.push(b);
}
road([[31,870],[721,870]],2.6,'riverbank');
road([[31,899],[721,899]],2.6,'riverbank');
for(const [id,p,q,axis] of [['north-gate',391,7,'z'],['south-gate',391,953,'z'],['west-gate',7,615,'x'],['east-gate',746,615,'x']]){
 const [x,z]=toWorld([p,q]);
 const g=gate(id,{'north-gate':'Северные ворота','south-gate':'Южные ворота Умэнь','west-gate':'Западные ворота','east-gate':'Восточные ворота'}[id],x,z,axis,id==='south-gate'||id==='east-gate'?-1:1,true);
 g.perimeter=true;
 if(id==='south-gate')Object.assign(g,umen.fronts[1],{monument:'umen'});
 keypoints.push({id,x:x+(axis==='x'?(id==='west-gate'?4:-4):0),z:z+(axis==='z'?(id==='north-gate'?4:-4):0)});
}
edge(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);
edge(-222,521,umen.base.x0,521,[],8.7,4.2);
edge(umen.base.x1,521,517,521,[],8.7,4.2);
function umenEdge(...args){
 const start=walls.length;edge(...args);
 for(const w of walls.slice(start))w.umen=true;
}
umenEdge(umen.base.x0,521,umen.base.x1,521,umen.fronts.map(p=>({at:p.x,half:1.43})),8.77,umen.base.d);
for(const p of umen.side)umenEdge(p.x,umen.wing.z0,p.x,umen.wing.z1,[{at:p.z,half:1.43}],8.77,umen.wing.d);
for(const p of [...umen.fronts.filter(o=>o.id!=='south-gate'),...umen.side]){
 const g=gate(p.id,p.label,p.x,p.z,p.axis,p.axis==='x'?(p.x<162?-1:1):-1,true);
 g.monument='umen';
 keypoints.push({id:p.id,x:p.x,z:p.axis==='z'?p.z-8:p.z});
}
paths.push(umen.apron,umen.inner,...umen.bridgeLandings);
for(const x of umen.bridgeXs){
 track([[x,429],[x,443]],1.35,'ceremonial');
 track([[x,460],[x,475]],1.35,'ceremonial');
 for(const k of [-1,1])lanterns.push([x+k*3.14,439.3],[x+k*3.14,463.6]);
}
courts.push({id:'umen-court',b:umen.inner,style:'plaza'},{id:'umen-approach',b:umen.apron,style:'plaza'});
labels['umen-court']='Двор между Умэнь и мостами Золотой воды';
labels['umen-approach']='Перед воротами Умэнь';
edge(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);
edge(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);
for(const [x,z] of [[-216,-419],[511,-419],[-216,515],[511,515]])hall('wall-tower',rect(x-7,z-7,x+7,z+7),'tower','s',false);
for(const [x,z,a,b] of [[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]]) water.push({id:'moat',b:rect(x,z,a,b)});
// The bank and causeways are a single walkable ring, not four isolated spawn points.
const exterior=rect(-305,-508,600,605);
const outerWalk=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];
track(outerWalk,2.25,'embankment');
for(const [id,x,z,a,b,across] of [
 ['north',162,-425,162,-495,rect(159.7,-487,164.3,-429.5)],
 ['south',162,521,162,592,rect(159.7,548.2,164.3,584)],
 ['west',-222,183,-292,183,rect(-284,180.7,-226.5,185.3)],
 ['east',517,183,587,183,rect(521.5,180.7,579,185.3)]
]){
 const axis=x===a?'z':'x';
 bridges.push({id:'moat-'+id,b:across,axis,overMoat:true});
 paths.push(across);
 track([[x,z],[a,b]],1.34,'embankment');
 // Widen the landing at each end before the route meets the tree-lined bank.
 const landing=axis==='z'?rect(a-10,b-5,a+10,b+5):rect(a-5,b-10,a+5,b+10);
 paths.push(landing);
 for(const d of [-1,1]){
  const offset=d*4.4;
  lanterns.push(axis==='z'?[a+offset,b-2]:[a-2,b+offset]);
  lanterns.push(axis==='z'?[a+offset,b+2]:[a+2,b+offset]);
 }
 keypoints.push({id:'embankment-'+id,x:a,z:b});
}
const borderWater=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];
for(const [x,z,a,b] of borderWater){
 const L=Math.hypot(a-x,b-z),N=Math.ceil(L/23);
 for(let i=0;i<N;i++){
  const t=(i+.48)/N,px=x+(a-x)*t,pz=z+(b-z)*t;
  if((x===a&&Math.abs(pz-183)<11)||(z===b&&Math.abs(px-162)<11))continue;
  const dx=x===a?(x<0?-5:5):0,dz=z===b?(z<0?-5:5):0;
  trees.push({x:px+dx,z:pz+dz,s:1+(i%4)*.11});
 }
}

for(const [x,z,a,b] of [[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]]) lawn(rect(x,z,a,b),5);
for(const g of thresholds){
 // The path already opens onto the street here. Run the roof to the
 // street gallery instead of stopping mid-apron at the old ground seam.
 const line=g.id==='waitingGarden:e:-131.2'?[...g.line.slice(0,-1),[297,-140.5]]:g.line;
 track(line,1.34,g.id.startsWith('waiting')?'ladies':'original',true);
}
// Frontage target includes the actual left/right paths around the grand halls.
labels.embankment='Набережная дворцового рва';
labels['north-wall']='Переход вдоль дворцовой стены';
for(const {axis,wall,inward,t,id} of patrol.stairs){
 const point=(cross,d)=>axis==='x'?[t+cross,wall+inward*d]:[wall+inward*d,t+cross];
 const [x,z]=point(0,25.5);keypoints.push({id,x,z});
 track([point(0,23.74),point(0,31),point(t<0?6:-6,31)],2.2,'patrol');
 lanterns.push(point(-3.52,26.5),point(3.52,26.5));
}
labels['bridges']='Мосты Золотой воды';
labels['south-gate']='Площадь у ворот Умэнь';
const collisionWalls=walls.filter(w=>!w.remove);
const zoneFor=id=>id.startsWith('west-palaces-')?'west-palaces':id.startsWith('east-palaces-')||id==='east-garden-court'||id==='east-service-small'?'east-palaces':id;
const transition=thresholds.flatMap(o=>o.line.slice(1).map(([x,z],i)=>{
 const [a,b]=o.line[i];
 return Math.abs(x-a)<.001?rect(x-1.19,Math.min(b,z)-.48,x+1.19,Math.max(b,z)+.48):rect(Math.min(a,x)-.48,z-1.19,Math.max(a,x)+.48,z+1.19);
}));
// The roofed south passage is a real gatehouse, not a closed room.
const solidHalls=halls.flatMap(h=>h.id!==hallVista.pavilion?[h.b]:[
 {...h.b,x1:h.x-hallVista.exit.half},{...h.b,x0:h.x+hallVista.exit.half},
]);
const closed=collisionWalls.map(w=>w.area).concat(solidHalls,UMEN_LIONS.map(({x,z,r})=>rect(x-r,z-r,x+r,z+r)),formal.ritualObjects.map(({x,z,r})=>rect(x-r,z-r,x+r,z+r)),serviceProps.map(p=>p.b),ladiesDecor.benches.map(({x,z,w,d})=>rect(x-w/2,z-d/2,x+w/2,z+d/2)),rockeries.map(({x,z,r})=>rect(x-r*.65,z-r*.57,x+r*.65,z+r*.57)));
function index(boxes,size=30){
 const cells=new Map();
 for(const a of boxes)for(let x=Math.floor((a.x0-.22)/size);x<=Math.floor((a.x1+.22)/size);x++)for(let z=Math.floor((a.z0-.22)/size);z<=Math.floor((a.z1+.22)/size);z++){
  const i=x+','+z;if(!cells.has(i))cells.set(i,[]);cells.get(i).push(a);
 }
 return (x,z)=>cells.get(Math.floor(x/size)+','+Math.floor(z/size))||[];
}
const closedAt=index(closed),pathsAt=index(paths), courtsAt=index(courts.map(a=>({...a.b,zone:a}))),
 treeAt=index(trees.map(t=>({...rect(t.x-.43,t.z-.43,t.x+.43,t.z+.43),t})));
const playable=exterior,goldWater=bridges.filter(r=>r.id.startsWith('golden-water-'));
export function groundsAt(x,z,brief=false,layer){
 const upper=layer!==false&&patrolSite(x,z);if(upper)return brief?true:upper;
 if(!contains(playable,x,z)||closedAt(x,z).some(b=>contains(b,x,z,.14)))return null;
 for(const platform of terraces){
  const p=platform.top;
  if(!contains(p,x,z,.23))continue;
  const edge=x<p.x0+.37||x>p.x1-.37||z<p.z0+.37||z>p.z1-.37;
  if(edge&&![...platform.ramps,...(platform.joins||[])].some(a=>contains(a.b,x,z,.51)))return null;
 }
 const elevated=bridgeAt(formal.links,x,z);
 if(elevated===false)return null;
 if(elevated)return brief?true:elevated;
 const connector=transition.some(b=>contains(b,x,z));
 if(!connector&&reserves.some(b=>contains(b,x,z)))return null;
 if(treeAt(x,z).some(({t})=>Math.hypot(t.x-x,t.z-z)<.38))return null;
 const over=bridges.find(b=>contains(b.b,x,z));
 if(!over&&water.some(w=>contains(w.b,x,z,.22)))return null;
 if(brief)return true;
 const court=courtsAt(x,z).find(a=>contains(a,x,z))?.zone;
 if(over?.overMoat)return {id:'embankment',zone:'embankment',label:'Каменный мост через дворцовый ров',surface:'bridge'};
 if(over)return {id:over.id.startsWith('golden-')?'bridges':court?.id??'grounds',zone:over.id.startsWith('golden-')?'bridges':zoneFor(court?.id??'grounds'),label:over.id.startsWith('golden-')?'Мосты Золотой воды':'Каменный мост в саду',surface:'bridge'};
 const area=residenceAt(residential,x,z)||identifyLadies(ladies,x,z)||identifyService(service,x,z)||ritualArea(formal.ritual,x,z);
 if(area)return {...area,surface:lawns.some(b=>contains(b,x,z))?'grass':'stone'};
 const nearGate=gates.find(g=>Math.hypot(g.x-x,g.z-z)<8);
 const wall=Math.min(x+222,517-x,z+425,521-z)<16;
 const outside=x<-222||x>517||z<-425||z>521;
 const id=court?.id??(outside?'embankment':nearGate?.id.includes('-gate')?nearGate.id:z>467&&Math.abs(x-162)<58?'south-gate':wall?'north-wall':x>286&&z<-105&&z>-272?'east-avenue':'grounds');
 return {id,zone:id.startsWith('umen-')?'south-gate':zoneFor(id==='east-avenue'?'east-palaces':id),label:labels[id]??nearGate?.label??(id==='east-avenue'?'Длинная восточная улица':connector?'Крытая галерея':'Дворцовый проход'),surface:pathsAt(x,z).some(b=>contains(b,x,z))||court?.style==='plaza'?'stone':'grass'};
}
export function groundsElevation(x,z,layer){
 const upper=layer===false?null:patrolHeight(x,z);if(upper!==null)return upper;
 const link=bridgeElevation(formal.links,x,z);if(link!==null)return link;
 if(z>=440&&z<=463){const bridge=goldWater.find(o=>contains(o.b,x,z));if(bridge)return goldenBridgeLift(bridge.b,z);}
 for(const p of terraces){
  if(contains(p.top,x,z))return p.h;
  for(const a of p.ramps)if(contains(a.b,x,z)){
   const t=(z-a.b.z0)/(a.b.z1-a.b.z0);
   return p.h*(a.face==='s'?1-t:t);
  }
 }
 return 0;
}
export const grounds={umen,patrol,formal,residential,ladies,ladiesDecor,service,serviceProps,serviceLanes,terraces,rockeries,reserves,thresholds,playable,borderWater,outerWalk,paths,courts,lawns,water,bridges,walls:collisionWalls,gates,halls,doors,trees,lanterns,galleries,branches,keypoints,labels};
