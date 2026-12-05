'use strict';
(()=>{
 const plan=window.PT_PALACE_PLAN;if(!plan)return;
 const page=document.getElementById('walk')?'corridor':document.getElementById('game')?'cabinet':null;
 const standalone=document.getElementById('palace-standalone');
 if(!page&&!standalone)return;
 const SVG='http://www.w3.org/2000/svg';
 const h=(tag,attrs={},text)=>{const a=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')a.className=v;else a.setAttribute(k,v)}if(text!=null)a.textContent=text;return a;};
 const sv=(tag,attrs={},text)=>{const a=document.createElementNS(SVG,tag);for(const [k,v] of Object.entries(attrs))a.setAttribute(k,v);if(text!=null)a.textContent=text;return a;};
 const zones=new Map(plan.zones.map(z=>[z.id,z]));
 const node=h(standalone?'section':'dialog',{class:'ptmap',id:'pt-map',role:standalone?'region':'dialog','aria-labelledby':'pt-map-title'});
 const button=page?h('button',{class:'ptmap-open '+page,type:'button','aria-haspopup':'dialog','aria-controls':'pt-map'},'Карта'):null;
 if(button)document.body.append(button);
 const top=h('div',{class:'ptmap-top'}),head=h('div');
 head.append(h('p',{class:'ptmap-kicker'},'ПТАШКА · ПЛАН ДВОРЦА'),h('h2',{id:'pt-map-title'},'Императорский дворец'));
 const close=standalone?h('a',{class:'ptmap-close',href:'../?cabinet=1'},'В кабинет'):h('button',{class:'ptmap-close',type:'button','aria-label':'Закрыть карту'},'×');
 top.append(head,close);node.append(top);
 const tools=h('div',{class:'ptmap-tools'}), modes=h('div',{class:'ptmap-modes','aria-label':'Масштаб карты'});
 const overall=h('button',{type:'button','aria-pressed':'true'},'Весь дворец'),local=h('button',{type:'button','aria-pressed':'false'},'Ближайший участок');
 const shinButton=h('button',{type:'button','aria-pressed':'false'},'Дорога к покоям');
 const eastButton=h('button',{type:'button','aria-pressed':'false'},'Женское крыло');
 modes.append(overall,local);if(plan.playable.shinWing)modes.append(shinButton);if(plan.eastQuarter)modes.append(eastButton);
 const markerInfo=h('span',{class:'ptmap-location','aria-live':'polite'});
 const zoomControls=h('div',{class:'ptmap-zoom','aria-label':'Приближение карты'});
 const minus=h('button',{type:'button','aria-label':'Уменьшить карту'},'−'),plus=h('button',{type:'button','aria-label':'Увеличить карту'},'+');
 zoomControls.append(minus,plus);tools.append(modes,markerInfo,zoomControls);node.append(tools);
 const transit=h('div',{class:'ptmap-travel',hidden:'','aria-label':'Быстрый переход'});
 if(page==='corridor')node.append(transit);
 const grid=h('div',{class:'ptmap-grid'}),left=h('div',{class:'ptmap-mapwrap'}),detail=h('aside',{class:'ptmap-detail','aria-label':'О выбранной области'});
 const map=sv('svg',{class:'ptmap-svg',role:'group','aria-label':'Схема дворца: север вверху'});
 const notes=h('div',{class:'ptmap-mapnote'});
 notes.append(h('span',{class:'ptmap-dot-sample'},'●'),h('span',{},'Игровой участок'),h('span',{class:'ptmap-dotted'},'┄'),h('span',{},'Планируемые связи'));
 const frame=h('div',{class:'ptmap-frame',tabindex:'0','aria-label':'Область карты с прокруткой'});frame.append(map);left.append(frame,notes);grid.append(left,detail);node.append(grid);
 const footer=h('details',{class:'ptmap-sources'}),footlist=h('ul');
 footer.append(h('summary',{},'Что взято из истории, а что добавлено для игры'));
 footer.append(h('p',{},'Масштаб всего периметра опирается на размеры пекинского Запретного города: 753 × 961 м. Стороны света, основные оси и положение дворцовых частей сохранены в общих чертах. Это игровая схема по Мин–Цин, не обмерный план: служебные комнаты и точные связи между будущими сценами проектируются для «Пташки». Выбор области сам по себе ничего не меняет. В режиме прогулки можно отдельно подтвердить быстрый переход.'));
 for(const [text,href] of plan.sources){const li=h('li');li.append(h('a',{href,target:'_blank',rel:'noopener noreferrer'},text));footlist.append(li);}
 footer.append(footlist);node.append(footer);
 (standalone||document.body).append(node);document.body.dataset.ptMapPage=page||'overview';
 let context=null,selected='emperor',mode='all',mapPos=null,chip,gSelect,mapReady=false,zoom=0;
 const levels=[1,1.55,2.15,3.0];
 const roomNames={entry:'У двери кабинета',middle:'Центр кабинета',desk:'У письменного стола',window:'У окна',side:'У бокового столика',incense:'У курильницы',books:'У книжных полок',screen:'Перед ширмой'};
 const spots={entry:[0,12.4],middle:[0,16.3],desk:[0,19.1],window:[-3.1,17.1],side:[-2.8,14.4],incense:[3.05,16.6],books:[2.9,18.3],screen:[1.55,20.2]};
 function readPosition(){
  if(page==='cabinet'){
    const spot=window.ptPalaceCabinetSpot?.()||'entry', a=spots[spot]||spots.entry;
    return {x:a[0],z:a[1],label:roomNames[spot]||'Кабинет императора',zone:'emperor',wing:'Кабинет императора'};
  }
  if(page==='corridor'){
    const p=(document.getElementById('walk')?.dataset.position||'0,7.64,0').split(',').map(Number);
    const x=Number.isFinite(p[0])?p[0]:0,z=Number.isFinite(p[1])?p[1]:7.64;
    const surface=document.getElementById('walk')?.dataset.surface;
    const district=document.getElementById('walk')?.dataset.district;
    const outer=document.getElementById('walk').dataset.groundsZone;
    if(outer)return {x,z,label:document.getElementById('walk').dataset.groundsLabel||'Дворцовый проход',zone:zones.has(outer)?outer:'grand-plaza',wing:'Дворец',grounds:true};
    const wing=plan.playable.imperialWing;
    const addition=[...wing.courts,...wing.links,...wing.courts.flatMap(c=>c.rooms)].find(a=>a.id===district);
    const shin=plan.playable.shinWing?.labels?.[district];
    const label=shin|| (addition?addition.label:district==='sideGallery'?'Боковая галерея':district==='eastGarden'?'Восточный сад':district==='eastGardenBridge'?'Мост в Восточном саду':district==='eastGardenPassage'?'Переход между садами':district==='gardenPavilion'?'Садовый павильон':district==='garden'?'Сад при покоях':district==='gardenPassage'?'Садовый проход':district==='privateCourt'?'Северный двор при покоях':district==='northPassage'?'Северный проход':district==='residence'?'Первый жилой двор':district==='eastPassage'?'Восточный проход':x>10.23?(surface==='bridge'?'Мост над водоёмом':surface==='grass'?'Газон внутреннего двора':'Внутренний двор'):x>8.04?'Порог внутреннего двора':x>1.92||z<-10.9?'Поворот галереи':z>6.1?'У двери кабинета':'Крытая галерея');
    return {x,z,label,zone:shin?(['shinCourt','shinJunior','shinRoom','shinSideWalk','shinWaiting'].includes(district)?'east-palaces':'approach-shin'):'emperor',wing:shin?'Восточное крыло':'Крыло императора'};
  }
  return null;
 }
 function refreshPosition(){
   context=readPosition();if(!mapPos)return;
   const source=context||(mode==='local'?{x:0,z:7.64}:null);
   if(!context){mapPos.setAttribute('display','none');markerInfo.textContent='Обзорный план · вне игровой сцены';return;}
   const point=mode!=='all'?[source.x,source.z]:[source.x+plan.playable.origin[0],source.z+plan.playable.origin[1]];
   const v=map.viewBox.baseVal;
   const outside=point[0]<v.x||point[0]>v.x+v.width||point[1]<v.y||point[1]>v.y+v.height;
   if(outside)mapPos.setAttribute('display','none');else mapPos.removeAttribute('display');
   mapPos.setAttribute('transform','translate('+point.join(' ')+')');
   markerInfo.textContent=outside?'Шин Хе вне этого участка · см. «Весь дворец»':'Вы здесь: '+context.label;
   mapPos.querySelector('title').textContent=markerInfo.textContent;
   if(chip)chip.textContent=markerInfo.textContent;
 }
 const hints=[
  [56,70,95,16],[85,103,116,17],[68,126,89,13],[633,128,64,16],
  [81,465,52,16],[144,513,75,15],[211,483,87,14],[554,460,43,17],
  [115,527,46,16],[470,508,53,16],[536,739,66,21],[522,909,74,16],
  [185,917,82,16],[87,900,77,12],[86,764,66,14],[631,610,47,19]
 ];
 const ink={wall:'#b16e60',court:'#dfad66',inner:'#cea767',women:'#c27d85',men:'#83a3be',service:'#aa9376',green:'#779d80',water:'#79a1aa',current:'#f2cb82'};
 function labelLines(t){
  const special={
   'emperor':['Крыло','императора'],'imperial-garden':['Императорский сад'],
   'west-palaces':['Западные','дворцы'],'east-palaces':['Восточные','дворцы'],
   'imperial-family':['Три','дворца'],'queen-mother':['Двор','вдовствующей','императрицы'],
   'retirement':['Ниншоу'],'kitchen':['Кухни'],'workshops':['Мастерские'],'princes':['Дворы','принцев'],
   'outer-north':['Сохранение','гармонии'],'outer-middle':['Срединная','гармония'],
   'outer-south':['Высшая гармония'],'grand-plaza':['Парадная площадь'],
   'west-culture':['Уин'],'east-culture':['Вэньхуа'],'east-service':['Лекарь','и склады'],
   'northwest':['Северо-западные','дворы'],'north-east-princes':['Северные','покои принцев'],'north-wall':['Дозорный ход'],
   'ancestral':['Храм','предков'],'qianlong-garden':['Сад','Ниншоу'],'cining-garden':['Сад Цынин'],
   'archives-inner':['Внутренние','службы'],'attendants':['Двор','слуг'],'guards-west':['Стража'],
   'taihe-gate':['Ворота Высшей','гармонии'],'bridges':['Мосты Золотой воды'],
   'north-gate':['Северные ворота'],'south-gate':['Ворота Умэнь'],
   'inner-gate':['Внутренние','ворота'],'embankment':['Набережная дворцового рва'],'east-gate':[],'west-gate':[]
  };return special[t.id]||[];
 }
 function designGroup(z){
  const group=sv('g',{class:'ptmap-zone '+z.kind,tabindex:'0',role:'button','aria-label':z.title,'aria-pressed':String(z.id===selected),'data-zone':z.id});
  const rect=sv('rect',{x:z.x,y:z.y,width:z.w,height:z.h,rx:4,fill:ink[z.kind],'fill-opacity':z.kind==='current'?'.31':'.22',stroke:ink[z.kind],'stroke-opacity':'.75','stroke-width':z.kind==='current'?3:1.55});
  group.append(sv('title',{},z.title),rect);
  const x=z.x+z.w/2,y=z.y+z.h/2;
  if(z.kind==='green'){
    for(let i=0;i<8;i++){const a=z.x+9+((i*37)%(z.w-17)),b=z.y+8+((i*21)%(z.h-16));group.append(sv('circle',{cx:a,cy:b,r:2.7+i%3,fill:ink.green,opacity:'.7'}));}
    group.append(sv('path',{d:'M'+(x-z.w*.27)+' '+(y+12)+' Q'+x+' '+(y-5)+' '+(x+z.w*.28)+' '+(y-17),fill:'none',stroke:'#9ba68a',opacity:'.47','stroke-width':2}));
  }else if(z.pattern==='six'||z.pattern==='three'){
    const nx=z.pattern==='six'?2:1,ny=3;
    for(let k=0;k<ny;k++)for(let j=0;j<nx;j++){
      const W=(z.w-20)/nx,H=(z.h-22)/ny;
      group.append(sv('rect',{x:z.x+11+j*W,y:z.y+8+k*H,width:W-5,height:H-5,rx:1,fill:ink[z.kind],'fill-opacity':'.12',stroke:ink[z.kind],'stroke-width':'.9','stroke-opacity':'.64'}));
    }
  }else if(z.kind!=='wall'&&z.kind!=='water'&&z.id!=='grand-plaza'){
    group.append(sv('rect',{x:z.x+8,y:z.y+8,width:z.w-16,height:z.h-16,rx:1,fill:'none',stroke:ink[z.kind],'stroke-width':'.8', 'stroke-opacity':'.53'}));
  }
  const lines=labelLines(z);
  const fs=z.h<30?10.3:Math.min(15,Math.max(11,z.w/9.2));
  lines.forEach((s,i)=>group.append(sv('text',{x,y:y+(i-(lines.length-1)/2)*15+3,class:'ptmap-zone-label','font-size':fs,'text-anchor':'middle'},s)));
  if(!lines.length||z.h>38)group.append(sv('text',{x:z.x+5,y:z.y+11,class:'ptmap-num'},String(z.number).padStart(2,'0')));
  const activate=()=>choose(z.id,false);
  group.addEventListener('click',activate);group.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});
  return group;
 }
 function mapMarker(scale){
  const a=sv('g',{class:'ptmap-marker','aria-hidden':'true','pointer-events':'none'});
  a.append(sv('title',{},''),sv('circle',{cx:0,cy:0,r:scale*1.72,fill:'#fff3ae','fill-opacity':'.17'}),sv('circle',{cx:0,cy:0,r:scale,fill:'#ffe193',stroke:'#1a1011','stroke-width':scale*.35}),sv('circle',{cx:0,cy:0,r:scale*.26,fill:'#714725'}));return a;
 }
 function overview(){
  map.setAttribute('viewBox','-85 -75 923 1111');map.setAttribute('class','ptmap-svg ptmap-overview');
  map.append(
   sv('rect',{x:-85,y:-75,width:923,height:1111,fill:'#221c19'}),
   sv('rect',{x:-62,y:-52,width:877,height:1065,rx:7,fill:'#315057',stroke:'#648485','stroke-width':1.2}),
   sv('rect',{x:0,y:0,width:753,height:961,rx:2,fill:'#322723',stroke:'#b29368','stroke-width':3}),
   sv('rect',{x:13,y:14,width:727,height:934,rx:1,fill:'#3c2b25',stroke:'#997655','stroke-width':1})
  );
  for(const [x,y] of [[15,16],[738,16],[15,946],[738,946]])map.append(sv('rect',{x:x-10,y:y-10,width:20,height:20,rx:2,fill:'#b67a62',stroke:'#d6af87','stroke-width':1.1}));
  map.append(sv('path',{d:'M19 885 Q118 831 224 885 T460 885 T733 855',fill:'none',stroke:'#668f97','stroke-width':8,opacity:'.60'}));
  map.append(sv('path',{d:'M19 465H734',fill:'none',stroke:'#c19c73','stroke-width':1.6,'stroke-dasharray':'9 10',opacity:'.68'}));
  for(const z of plan.zones)map.append(designGroup(z));
  if(plan.grounds)groundDrawing(map,plan.playable.origin,[-312,-514,922,1130],false);
  if(plan.playable.shinWing){
   const [ox,oz]=plan.playable.origin;
   flooredRoute(plan.playable.shinWing.mapTrace.map(([x,z])=>[x+ox,z+oz]),2.1);
  }
  map.append(sv('text',{x:-68,y:255,class:'ptmap-margin','text-anchor':'middle',transform:'rotate(-90 -68 255)'},'ВНУТРЕННИЙ ДВОРЕЦ'),sv('text',{x:-68,y:699,class:'ptmap-margin','text-anchor':'middle',transform:'rotate(-90 -68 699)'},'ВНЕШНИЙ ДВОР'));
  map.append(sv('path',{d:'M783 -12 V-42 M776 -32 L783 -43 L790 -32',stroke:'#e8c794','stroke-width':2.8,fill:'none'}),sv('text',{x:783,y:-50,'text-anchor':'middle',class:'ptmap-scale'},'С'));
  map.append(sv('path',{d:'M25 987v7h100v-7',fill:'none',stroke:'#e0bd88','stroke-width':1.7}),sv('text',{x:75,y:1009,'text-anchor':'middle',class:'ptmap-scale'},'100 м'));
  mapPos=mapMarker(8);map.append(mapPos);
 }
 function groundDrawing(svg,offset,view,detail){
  const g=plan.grounds;if(!g)return;
  const [ox,oz]=offset,[x,z,w,d]=view;
  const ink=sv('g',{'pointer-events':'none','aria-hidden':'true','opacity':detail?'.94':'.70'});
  const inside=b=>b.x1>=x&&b.x0<=x+w&&b.z1>=z&&b.z0<=z+d;
  const r=(bs,fill,opacity)=>{for(const a of bs)if(inside(a))ink.append(sv('rect',{x:a.x0+ox,y:a.z0+oz,width:a.x1-a.x0,height:a.z1-a.z0,fill,opacity,rx:detail?.16:1}));};
  r(g.paths,'#c9ac79',detail?.55:.39);
  // Existing plan, with each service route marked where players can walk.
  if(g.serviceLanes)for(const route of g.serviceLanes){
   const b={x0:Math.min(...route.map(a=>a[0])),x1:Math.max(...route.map(a=>a[0])),z0:Math.min(...route.map(a=>a[1])),z1:Math.max(...route.map(a=>a[1]))};
   if(inside(b))ink.append(sv('polyline',{points:route.map(([x,z])=>(x+ox)+','+(z+oz)).join(' '),fill:'none',stroke:'#c89f6d','stroke-opacity':'.62','stroke-width':detail?.8:2.4,'stroke-linecap':'round','stroke-linejoin':'round'}));
  }

  r(g.lawns,'#7b925f',detail?.54:.31);
  r(g.water,'#527f85','.95');r(g.bridges,'#ddc592','.90');
  r(g.halls,'#613a35',detail?.91:.54);
  if(g.formal){
   for(const a of g.formal.links)r([a.b],'#efdcaf',detail?.84:.62);
   if(detail)for(const o of g.formal.ritual){
    if(!inside(o.b))continue;
    textAt(ink,o.x+ox,o.split+11+oz,'Передний двор',3.3,'#f1dab0');
   }
  }

  if(detail)for(const q of g.ladies||[]){
   if(!inside(q.b))continue;
   const {x0,x1,z0,z1}=q.b,x=(x0+x1)/2+ox;
   const zone=(a,b)=>a>=z&&b<=z+d;
   if(zone(z0,z1))textAt(ink,x,q.mid-3.1+oz,q.theme,2.7,'#fff0c8');
  }

  // The upper level is an overlay: its symbol stays visible over the stone wall.
  const markWalk=b=>{
   const tail=(detail?1.15:2.9);
   if(!inside(b))return;
   const x=(b.x0+b.x1)*.5+ox,z=(b.z0+b.z1)*.5+oz;
   ink.append(sv('path',{d:b.x1-b.x0>b.z1-b.z0?'M'+(b.x0+ox)+' '+z+'H'+(b.x1+ox):'M'+x+' '+(b.z0+oz)+'V'+(b.z1+oz),stroke:'#f3cb86','stroke-width':tail,'stroke-linecap':'round',opacity:'.94'}));
  };

  for(const [a,b,c,e,h] of g.walls)
   if(inside({x0:Math.min(a,c),z0:Math.min(b,e),x1:Math.max(a,c),z1:Math.max(b,e)}))
    ink.append(sv('line',{x1:a+ox,y1:b+oz,x2:c+ox,y2:e+oz,stroke:h>5?'#bc8464':'#a66e55','stroke-width':h>5?(detail?2.3:3):(detail?.61:.62),opacity:detail?.98:.56}));
  if(g.patrol){
   for(const s of g.patrol.segments)markWalk(s.b);
   for(const {run,landing,axis,inward} of g.patrol.stairs){
    markWalk({x0:Math.min(run.x0,landing.x0),x1:Math.max(run.x1,landing.x1),z0:Math.min(run.z0,landing.z0),z1:Math.max(run.z1,landing.z1)});
    const x=axis==='x'?(run.x0+run.x1)/2:inward>0?run.x1:run.x0,z=axis==='z'?(run.z0+run.z1)/2:inward>0?run.z1:run.z0;
    if(inside(run))ink.append(sv('circle',{cx:x+ox,cy:z+oz,r:detail?1.58:3.0,fill:'#fff1b2',stroke:'#342511','stroke-width':detail?.37:.89}));
   }
  }
  if(detail)for(const [a,b,opened] of g.gates)
   if(inside({x0:a,x1:a,z0:b,z1:b}))ink.append(sv('circle',{cx:a+ox,cy:b+oz,r:1.55,fill:opened?'#dcca8a':'#6d403c',stroke:'#d7aa83','stroke-width':'.28'}));
  svg.append(ink);
 }
 function groundNear(){
  const cx=context?.x??162,cz=context?.z??322,v=[cx-76,cz-59,152,118];
  map.setAttribute('viewBox',v.join(' '));map.setAttribute('class','ptmap-svg ptmap-near');
  map.append(sv('rect',{x:v[0],y:v[1],width:v[2],height:v[3],fill:'#332a24'}));
  for(const {b,id} of plan.grounds.courts){
   if(b.x1<v[0]||b.x0>v[0]+v[2]||b.z1<v[1]||b.z0>v[1]+v[3])continue;
   map.append(sv('rect',{x:b.x0,y:b.z0,width:b.x1-b.x0,height:b.z1-b.z0,fill:'#a08059','fill-opacity':'.28'}));
  }
  groundDrawing(map,[0,0],v,true);
  for(const {b,id} of plan.grounds.courts){
   const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
   if(x<v[0]||z<v[1]+2||x>v[0]+v[2]||z>v[1]+v[3]-2)continue;
   const name=plan.grounds.labels[id];
   if(name)map.append(sv('text',{x,y:z,'text-anchor':'middle',class:'ptmap-zone-label','font-size':'3.8'},name));
  }
  map.append(sv('text',{x:v[0]+v[2]-6,y:v[1]+7,class:'ptmap-scale','font-size':'4.6','text-anchor':'middle'},'↑ С'));
  mapPos=mapMarker(2);map.append(mapPos);
 }
 function near(){
  map.setAttribute('viewBox',plan.playable.localView.join(' '));map.setAttribute('class','ptmap-svg ptmap-near');
  const [vx,vz,vw,vh]=plan.playable.localView;map.append(sv('rect',{x:vx,y:vz,width:vw,height:vh,fill:'#211a18'}));
  const rect=(x,y,w,h,cls)=>sv('rect',{x,y,width:w,height:h,rx:.24,class:cls});
  const rectArea=(a,cls)=>rect(a.x0,a.z0,a.x1-a.x0,a.z1-a.z0,cls);
  map.append(rect(-5.3,9.3,10.6,13.2,'ptmap-live'),rect(-2.2,-15.0,4.4,24.3,'ptmap-live'),rect(-2.2,-15.0,12.35,4.1,'ptmap-live'));
  const yard=plan.playable.yard,section=rectArea(yard.bounds,'ptmap-live');
  section.setAttribute('style','fill:#574736;stroke:#b79d76');map.append(section);
  for(const a of yard.lawns){const lawn=rectArea(a,'ptmap-live');lawn.setAttribute('style','fill:#536c47;stroke:#9bb581');map.append(lawn);}
  for(const a of yard.paths){const path=rectArea(a,'ptmap-live');path.setAttribute('style','fill:#927b57;stroke:#a18a69;stroke-width:.10');map.append(path);}
  const pool=rectArea(yard.pool,'ptmap-live');pool.setAttribute('style','fill:#456875;stroke:#93aeb0;stroke-width:.18');map.append(pool);
  for(const a of yard.bridges){const bridge=rectArea(a,'ptmap-live');bridge.setAttribute('style','fill:#ae8961;stroke:#f2d394;stroke-width:.18');map.append(bridge);}
  for(const a of yard.trees)map.append(sv('circle',{cx:a.x,cy:a.z,r:.55,fill:'#223529',stroke:'#aec798','stroke-width':'.13'}));
  const r=plan.playable.residence;
  for(const a of r.approach){const view=rectArea(a,'ptmap-live');view.setAttribute('style','fill:#735b3d;stroke:#bf9d6f;stroke-width:.10');map.append(view);}
  const court=rectArea(r.bounds,'ptmap-live');court.setAttribute('style','fill:#574736;stroke:#b79d76');map.append(court);
  for(const a of r.lawns){const lawn=rectArea(a,'ptmap-live');lawn.setAttribute('style','fill:#536c47;stroke:#9bb581');map.append(lawn);}
  for(const a of r.paths){const path=rectArea(a,'ptmap-live');path.setAttribute('style','fill:#927b57;stroke:#a18a69;stroke-width:.10');map.append(path);}
  for(const a of r.trees)map.append(sv('circle',{cx:a.x,cy:a.z,r:.55,fill:'#223529',stroke:'#aec798','stroke-width':'.13'}));
  const n=plan.playable.north;
  for(const a of n.approach){const view=rectArea(a,'ptmap-live');view.setAttribute('style','fill:#735b3d;stroke:#bf9d6f;stroke-width:.10');map.append(view);}
  const privateCourt=rectArea(n.bounds,'ptmap-live');privateCourt.setAttribute('style','fill:#574736;stroke:#b79d76');map.append(privateCourt);
  for(const a of n.lawns){const lawn=rectArea(a,'ptmap-live');lawn.setAttribute('style','fill:#536c47;stroke:#9bb581');map.append(lawn);}
  for(const a of n.paths){const path=rectArea(a,'ptmap-live');path.setAttribute('style','fill:#927b57;stroke:#a18a69;stroke-width:.10');map.append(path);}
  for(const a of n.trees)map.append(sv('circle',{cx:a.x,cy:a.z,r:.55,fill:'#223529',stroke:'#aec798','stroke-width':'.13'}));
  const g=plan.playable.garden;
  for(const a of g.approach){const view=rectArea(a,'ptmap-live');view.setAttribute('style','fill:#735b3d;stroke:#bf9d6f;stroke-width:.10');map.append(view);}
  const lawn=rectArea(g.bounds,'ptmap-live');lawn.setAttribute('style','fill:#465d3d;stroke:#8da780');map.append(lawn);
  for(const line of g.paths)map.append(sv('polyline',{points:line.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#9a835c','stroke-width':g.pathHalfWidth*2,'stroke-linecap':'round','stroke-linejoin':'round'}));
  map.append(sv('ellipse',{cx:g.pond.x,cy:g.pond.z,rx:g.pond.rx,ry:g.pond.rz,fill:'#436675',stroke:'#9eb8b8','stroke-width':'.19'}));
  map.append(sv('circle',{cx:g.pavilion.x,cy:g.pavilion.z,r:2.33,fill:'#7a583b',stroke:'#e9bf7e','stroke-width':'.19'}));
  for(const a of g.trees)map.append(sv('circle',{cx:a.x,cy:a.z,r:.55,fill:'#223529',stroke:'#aec798','stroke-width':'.13'}));
  const e=plan.playable.eastGarden;
  const eastLawn=rectArea(e.bounds,'ptmap-live');eastLawn.setAttribute('style','fill:#465d3d;stroke:#8da780');map.append(eastLawn);
  const passage=rectArea(e.approach,'ptmap-live');passage.setAttribute('style','fill:#8c7354;stroke:#bf9d6f;stroke-width:.10');map.append(passage);
  for(const line of e.paths)map.append(sv('polyline',{points:line.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#9a835c','stroke-width':e.pathHalfWidth*2,'stroke-linecap':'round','stroke-linejoin':'round'}));
  const stream=rectArea(e.water,'ptmap-live');stream.setAttribute('style','fill:#436675;stroke:#9eb8b8;stroke-width:.17');map.append(stream);
  const eastBridge=rectArea(e.bridge,'ptmap-live');eastBridge.setAttribute('style','fill:#ae8961;stroke:#f2d394;stroke-width:.17');map.append(eastBridge);
  for(const a of e.trees)map.append(sv('circle',{cx:a.x,cy:a.z,r:.55,fill:'#223529',stroke:'#aec798','stroke-width':'.13'}));
  const side=plan.playable.sideGallery;
  for(const a of side.arms){const part=rectArea(a,'ptmap-live');part.setAttribute('style','fill:#7f654a;stroke:#bf9d6f;stroke-width:.10');map.append(part);}
  map.append(sv('polyline',{points:side.path.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#e9be78','stroke-width':'.25','stroke-dasharray':'.5 .55'}));
  const wing=plan.playable.imperialWing;
  for(const a of wing.courts){
   const b=a.bounds,outline=rectArea(b,'ptmap-live');outline.setAttribute('style','fill:#574736;stroke:#bf9d6f;stroke-width:.15');map.append(outline);
   for(const g of a.lawns){const o=rectArea(g,'ptmap-live');o.setAttribute('style','fill:#536c47;stroke:#9bb581;stroke-width:.12');map.append(o);}
   for(const t of a.trees)map.append(sv('circle',{cx:t.x,cy:t.z,r:.55,fill:'#223529',stroke:'#aec798','stroke-width':'.13'}));
   for(const g of a.gates.filter(g=>!g.open)){
    const horizontal=g.side==='n'||g.side==='s',fixed=({n:b.z0,s:b.z1,w:b.x0,e:b.x1})[g.side];
    map.append(sv('line',{x1:horizontal?g.axis-1.30:fixed,x2:horizontal?g.axis+1.30:fixed,y1:horizontal?fixed:g.axis-1.30,y2:horizontal?fixed:g.axis+1.30,stroke:'#d39576','stroke-width':'.47'}));
   }
   for(const r of a.rooms){const o=rectArea(r.bounds,'ptmap-live');o.setAttribute('style','fill:#875a40;stroke:#e2b47a;stroke-width:.20');map.append(o);}
  }
  for(const l of wing.links){
   for(const a of l.arms){const o=rectArea(a,'ptmap-live');o.setAttribute('style','fill:#7f654a;stroke:#bf9d6f;stroke-width:.10');map.append(o);}
   map.append(sv('polyline',{points:l.line.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#e9be78','stroke-width':'.25','stroke-dasharray':'.5 .55'}));
  }
  map.append(sv('path',{d:'M0 17 V-12.95 H10.15 M34.78 -12.95 H40.75 V-17.44 H45.1 M54.34 -24.44 V-31.72 M54.34 -44.28 V-51.54',fill:'none',stroke:'#e9be78','stroke-width':'.25','stroke-dasharray':'.5 .55'}));
  const text=(x,y,s)=>sv('text',{x,y,'text-anchor':'middle',class:'ptmap-localtext'},s);
  for(const c of wing.courts)for(const r of c.rooms){
   const b=r.bounds,x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
   const names=r.label==='Комнаты личной стражи'?['Комнаты','стражи']:r.label.split(' ');
   if(names.length===1)map.append(text(x,z+.20,names[0]));
   else for(const [i,t] of names.entries())map.append(text(x,z+(i-.40)*1.25,t));
  }
  map.append(text(32.4,8.48,'Южный двор'),text(29.3,-34.9,'Двор у читальни'),text(81.05,-39.06,'Двор личных покоев'),text(75.64,-96.21,'Дальний садовый двор'));
  map.append(text(0,21.04,'Кабинет'),text(-8.1,-3,'Крытая галерея'),text(14.55,-22.3,'Газоны'),text(21.5,-17.2,'Пруд'),text(21.5,-14.85,'Каменный мост'),text(28.0,-22.3,'Внутренний двор'),text(35.9,-9.6,'Восточный проход'),text(48.9,-26.0,'Первый жилой двор'),text(61.0,-29.4,'Северный проход'),text(60.57,-48.3,'Садовый проход'),text(54.65,-73.72,'Сад при покоях'),text(79.4,-77.12,'Восточный сад'),text(95.94,-85.7,'Боковая галерея'),text(77.46,-64.15,'Канал'),text(77.46,-66.3,'Мост'),text(49.75,-61.34,'Пруд'),text(60.4,-61.6,'Павильон'),text(54.45,-36.52,'Северный двор при покоях'),text(63.9,-15.65,'Ворота к покоям'));
  map.append(sv('path',{d:'M-12 -20 V-24 M-12.9 -23 L-12 -24.1 L-11.1 -23',fill:'none',stroke:'#ebc489','stroke-width':'.24'}),text(-12,-24.4,'С'));
  map.append(sv('path',{d:'M-12 20v.55h5v-.55',fill:'none',stroke:'#eac07f','stroke-width':'.19'}),text(-9.5,22,'5 м'));
  mapPos=mapMarker(.52);map.append(mapPos);
 }
 function flooredRoute(line,w){
  map.append(sv('polyline',{points:line.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#221912','stroke-width':w*2.35,'stroke-linejoin':'round','stroke-linecap':'round','pointer-events':'none'}));
  map.append(sv('polyline',{points:line.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#ecc682','stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round','pointer-events':'none'}));
 }
 const rectFrom=a=>[a.x0,a.z0,a.x1,a.z1];
 function atRect(parent,[x,y,u,v],props={}){
  const n=sv('rect',{x,y,width:u-x,height:v-y,...props});parent.append(n);return n;
 }
 function textAt(parent,x,y,words,size=4.5,ink='#eed9b7'){
  const n=sv('text',{x,y,'text-anchor':'middle',fill:ink,style:`font:650 ${size}px system-ui;paint-order:stroke;stroke:#251d1a;stroke-width:.71px;stroke-linejoin:round`});
  for(const [i,t] of (Array.isArray(words)?words:[words]).entries())n.append(sv('tspan',{x,dy:i?size*1.14:0},t));
  parent.append(n);return n;
 }
 function liveArea(parent,a,fill='#775b3e'){
  return atRect(parent,rectFrom(a),{fill,stroke:'#e0bd85','stroke-width':'.42'});
 }
 function routeMarks(parent,from){
  for(const g of plan.playable.shinWing.gates.filter(from))parent.append(sv('circle',{cx:g.x,cy:g.z,r:1.04,fill:'#32241c',stroke:'#e9c182','stroke-width':'.51'}));
 }
 function shinRoute(){
  near();
  const p=plan.playable.shinWing;
  map.setAttribute('viewBox','-15 -144 390 176');map.setAttribute('class','ptmap-svg ptmap-near ptmap-shin-route');
  const bg=map.firstChild;bg.setAttribute('x','-15');bg.setAttribute('y','-144');bg.setAttribute('width','390');bg.setAttribute('height','176');
  atRect(map,[124,-143,222,-30],{fill:'#71513e','fill-opacity':'.32',stroke:'#b28c65','stroke-dasharray':'2 2','stroke-width':'.55'});
  map.append(sv('path',{d:'M173 -143 V-31',stroke:'#d6ae77',opacity:'.35','stroke-dasharray':'1.8 2.5','stroke-width':'.65'}));
  textAt(map,173,-76,['Внутренние','три дворца'],6,'#d7ad87');
  atRect(map,[257,-70,371,18],{fill:'#615643','fill-opacity':'.31',stroke:'#b69b76','stroke-dasharray':'2 2','stroke-width':'.55'});
  textAt(map,314,-29,'Храм предков',6,'#d7ad87');
  atRect(map,[237,-143,371,-89],{fill:'#6a393d','fill-opacity':'.48',stroke:'#c3848a','stroke-dasharray':'2 2','stroke-width':'.55'});
  textAt(map,318,-126,['Женские резиденции','восточного крыла'],6,'#e2a8ad');
  for(const a of p.arms)liveArea(map,a);
  liveArea(map,p.court,'#566647');liveArea(map,p.gallery);liveArea(map,p.room,'#8e5d43');
  flooredRoute(p.mapTrace,.83);
  routeMarks(map,()=>true);
  textAt(map,4,26,'Кабинет',5.3);textAt(map,57,-56,'Крыло императора',5.5);textAt(map,170,-9,'Поперечная галерея',5.5);
  textAt(map,244,-117,'Покои Шин Хе',5.3);
  const w=plan.eastQuarter.waiting;
  if(w){
   for(const a of w.arms)liveArea(map,a);
   liveArea(map,w.bounds,'#616849');
   flooredRoute(w.mapTrace,.62);
   textAt(map,281,-138,'Двор сопровождения',4.6);
  }
  map.append(mapPos);
 }
 function eastQuarter(){
  const q=plan.eastQuarter,p=plan.playable.shinWing;
  const [x,y,w,b]=q.view;
  map.setAttribute('viewBox',q.view.join(' '));map.setAttribute('class','ptmap-svg ptmap-near ptmap-east-quarter');
  atRect(map,[x,y,x+w,y+b],{fill:'#211a18'});
  atRect(map,q.bounds,{fill:'#513135',stroke:'#ac716f','stroke-width':'.95'});
  const hatch=sv('defs');const patt=sv('pattern',{id:'pt-quarter-hatch',width:3,height:3,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'});
  patt.append(sv('path',{d:'M0 0 V3',stroke:'#db9b91','stroke-opacity':'.18','stroke-width':'.72'}));hatch.append(patt);map.append(hatch);
  for(const r of q.residences){
   const [u,v,U,V]=r.box,mid=(u+U)/2;
   const g=sv('g',{'data-residence':r.name});
   g.append(sv('title',{},r.name+' · двор открыт, внутри закрыто'));
   atRect(g,r.box,{fill:'#694044',stroke:'#be8685','stroke-width':'.48'});
   textAt(g,mid,v+24,r.name,4.35);map.append(g);
  }
  for(const r of q.reserves){
   const [u,v,U,V]=r.box,green=r.kind==='green';
   atRect(map,r.box,{fill:green?'#384d39':'#685244',stroke:green?'#8f9d79':'#ab8c73','stroke-width':'.64','stroke-dasharray':'1.75 1.65'});
   if(green)for(const [a,c] of [[4,7],[12,16],[5,30],[12,49]])map.append(sv('circle',{cx:u+a,cy:v+c,r:2.1,fill:'#7a9268',opacity:'.57'}));
   textAt(map,(u+U)/2,(v+V)/2-2,r.name,green?3.7:3.85);
  }
  const routeTail=p.mapTrace.filter(([x,z])=>x>230&&z<-56);
  for(const a of p.arms.filter(a=>a.x0>235))liveArea(map,a);
  liveArea(map,p.court,'#657550');
  for(const a of p.lawns)atRect(map,rectFrom(a),{fill:'#405640'});
  liveArea(map,p.gallery);
  for(const a of p.adjacentRooms)atRect(map,rectFrom(a.bounds),{fill:'#725153',stroke:'#c3848a','stroke-width':'.39','stroke-dasharray':'.85 .63'});
  liveArea(map,p.room,'#a26e50');
  // Route begins at the crop boundary, not a fictional second entrance.
  flooredRoute([[p.line.at(-1)[0],y+b],...routeTail],.82);
  routeMarks(map,g=>['shinCourt','shinShared','shinRoom'].includes(g.id));
  groundDrawing(map,[0,0],q.view,true);
  const [gx,gz]=q.reservedGate;
  map.append(sv('path',{d:`M${gx} ${gz-2} v4`,stroke:'#e2c99a','stroke-width':'.75'}));
  textAt(map,262,-265,'К Императорскому саду',4.4,'#aaa98a');
  textAt(map,292,-258,'Длинная восточная улица',4.35,'#ebc4a4');
  const waiting=q.waiting;
  if(waiting){
   for(const a of waiting.arms)liveArea(map,a);
   liveArea(map,waiting.bounds,'#666947');
   for(const a of waiting.lawns)atRect(map,rectFrom(a),{fill:'#405640'});
   for(const {x,z} of waiting.trees)map.append(sv('circle',{cx:x,cy:z,r:1.55,fill:'#839067'}));
   const h=waiting.hall;
   atRect(map,[h.x-h.w/2,h.z-h.d/2,h.x+h.w/2,h.z+h.d/2],{fill:'#826349',stroke:'#c69b72','stroke-width':'.43'});
   flooredRoute(waiting.mapTrace,.67);
   routeMarks(map,g=>g.id==='shinSide'||g.id==='waitingYard');
   textAt(map,272.6,-120,['Двор','сопровождения'],3.75);
   textAt(map,271,-96,'Боковой проход',3.75);
  }
  for(const z of [-131.2,-124]){
   map.append(sv('circle',{cx:285,cy:z,r:1.24,fill:'#e5ce92',stroke:'#674c41','stroke-width':'.43'}));
  }
  map.append(sv('path',{d:'M255 -112 L251 -117 L233 -117 L217 -124',fill:'none',stroke:'#f1ca8c','stroke-width':'.6'}));
  textAt(map,221,-130,['Покои','Шин Хе'],4.8,'#ffdea4');
  textAt(map,278,-87,['Служебная галерея','из крыла императора'],4.55);
  textAt(map,330,-71,['Храм предков','за пределами крыла'],4.85,'#aa8c75');
  map.append(sv('path',{d:'M371 -245 V-257 M368 -253 L371 -257 L374 -253',fill:'none',stroke:'#e8c794','stroke-width':'.8'}));textAt(map,371,-260,'С',4.5);
  map.append(sv('path',{d:'M215 -67 V-65 H235 V-67',fill:'none',stroke:'#e8c794','stroke-width':'.45'}));textAt(map,225,-60,'20 м',4.15);
  mapPos=mapMarker(1.6);map.append(mapPos);
 }
 function draw(){
  map.replaceChildren();
  if(mode==='local')near();else if(mode==='shin')shinRoute();else if(mode==='east')eastQuarter();else if(mode==='grounds')groundNear();else overview();
  overall.setAttribute('aria-pressed',String(mode==='all'));local.setAttribute('aria-pressed',String(mode==='local'||mode==='grounds'));shinButton.setAttribute('aria-pressed',String(mode==='shin'));eastButton.setAttribute('aria-pressed',String(mode==='east'));
  const east=mode==='east';
  notes.replaceChildren(h('span',{class:'ptmap-dot-sample'},'━'),h('span',{},'Дворы, улицы и мосты'),h('span',{class:'ptmap-dotted'},'■'),h('span',{},'Корпуса и стены'));
  zoom=0;applyZoom(false);refreshPosition();mapReady=true;
 }
 function applyZoom(recenter){
  const level=levels[zoom];map.style.width=(level*100)+'%';map.style.height=(level*100)+'%';
  minus.disabled=!zoom;plus.disabled=zoom===levels.length-1;
  if(!zoom){frame.scrollTop=frame.scrollLeft=0;return;}
  if(recenter){
   const z=zones.get(selected);
   const v=map.viewBox.baseVal;
   const box=map.getBoundingClientRect();
   const scale=Math.min(box.width/v.width,box.height/v.height);
   const inView=context&&context.x>=v.x&&context.x<=v.x+v.width&&context.z>=v.y&&context.z<=v.y+v.height;
   const point=mode==='east'&&!inView?[249,-103]:mode!=='all'?[context?.x||0,context?.z||0]:[(z.x+z.w/2),(z.y+z.h/2)];
   frame.scrollLeft=(box.width-scale*v.width)/2+(point[0]-v.x)*scale-frame.clientWidth/2;
   frame.scrollTop=(box.height-scale*v.height)/2+(point[1]-v.y)*scale-frame.clientHeight/2;
  }
 }
 minus.onclick=()=>{if(zoom){zoom--;applyZoom(true);}};
 plus.onclick=()=>{if(zoom<levels.length-1){zoom++;applyZoom(true);}};
 function travelPanel(){
  const controller=window.PTFastTravel,enabled=page==='corridor'&&controller;
  transit.hidden=!enabled;if(!enabled)return;
  transit.replaceChildren();
  const info=h('div',{class:'ptmap-travel-info'});
  info.append(h('strong',{},'Быстрый переход'),h('small',{},'Тестовый режим: все районы доступны'));
  const region=h('select',{id:'pt-travel-region','aria-label':'Район назначения'});
  for(const z of plan.zones)region.append(h('option',{value:z.id},z.title));
  region.value=selected;region.onchange=()=>{choose(region.value,false);transit.querySelector('#pt-travel-region')?.focus({preventScroll:true});};
  const options=controller.options(selected),target=h('select',{id:'pt-travel-target','aria-label':'Точка прибытия'});
  for(const o of options)target.append(h('option',{value:o.id},o.label));
  target.disabled=!options.length;
  const pin=()=>{
   map.querySelector('.ptmap-destination')?.remove();
   const q=options.find(o=>o.id===target.value);if(!q)return;
   const [dx,dz]=mode==='all'?plan.playable.origin:[0,0],x=q.x+dx,y=q.z+dz,b=map.viewBox.baseVal;
   if(x<b.x||x>b.x+b.width||y<b.y||y>b.y+b.height)return;
   const r=Math.max(.65,b.width*.011);
   const p=sv('g',{class:'ptmap-destination','pointer-events':'none','aria-hidden':'true'});
   p.append(sv('title',{},q.label),sv('circle',{cx:x,cy:y,r:r*1.6,fill:'#fff1d4','fill-opacity':'.11'}),
    sv('path',{d:'M'+x+' '+(y-r)+' L'+(x+r)+' '+y+' L'+x+' '+(y+r)+' L'+(x-r)+' '+y+' Z',fill:'#ffde9a',stroke:'#382714','stroke-width':r*.33}));
   map.append(p);
  };
  target.onchange=pin;pin();
  const go=h('button',{type:'button',class:'ptmap-go'},'Перейти');
  go.disabled=!options.length;
  go.onclick=()=>{
   if(!target.value||go.disabled)return;
   go.disabled=true;
   const movement=controller.go(selected,target.value);
   node.close();
   movement.then(ok=>{if(!ok){details();if(!node.open)node.showModal();close.focus();}});
  };
  transit.append(info,region,target,go);
 }
 function details(){
  travelPanel();
  const z=zones.get(selected);
  detail.replaceChildren();
  const t=h('div',{class:'ptmap-select-wrap'}),id='pt-map-district';
  const l=h('label',{for:id},'Область на плане');
  gSelect=h('select',{id});
  for(const a of plan.zones){const o=h('option',{value:a.id},String(a.number).padStart(2,'0')+' · '+a.title);gSelect.append(o);}
  gSelect.value=selected;gSelect.onchange=()=>choose(gSelect.value,true);
  t.append(l,gSelect);detail.append(t,h('h3',{},z.title));
  if(selected===context?.zone){
   chip=h('p',{class:'ptmap-herecard'},'Вы здесь: '+context.label);detail.append(chip);
  }else chip=null;
  detail.append(h('p',{class:'ptmap-about'},z.desc));
  detail.append(h('p',{class:'ptmap-about'},'Дворы и подходы доступны для прогулок. Новые интерьеры пока закрыты.'));
  if(selected==='east-palaces'&&plan.eastQuarter&&mode!=='east'){
   const go=h('button',{type:'button'},'Открыть план женского крыла');go.onclick=()=>setMode('east');detail.append(go);
  }
  if(mode==='east')detail.append(h('p',{class:'ptmap-about'},'Шесть именных дворцов расположены по обеим сторонам Длинной восточной улицы. В игре выделен общий корпус младших наложниц: дверь Шин Хе крайняя справа по общей галерее. Подойди и нажми «Войти в покои». Две соседние двери закрыты. Из двора сопровождения есть два пеших выхода: прямо на Длинную восточную улицу и через садовый переход. По улице можно обойти все шесть резиденций и войти в их передние дворы и задние сады.'));
  detail.append(h('h4',{},z.pattern==='six'?'Отдельные дворцы':'Помещения и участки'));
  const list=h('ul',{class:'ptmap-rooms'});
  for(const room of z.rooms){const li=h('li');li.append(h('span',{},room.name),h('small',{class:room.state},room.state==='walkable'?'Открыто':'На плане'));list.append(li);}
  detail.append(list);
  const related=plan.links.flatMap(([a,b])=>a===z.id?[b]:b===z.id?[a]:[]);
  if(related.length){
   const nav=h('div',{class:'ptmap-adjacent'});
   detail.append(h('h4',{},'Связи на плане'),nav);
   for(const id of related){const b=h('button',{type:'button'},zones.get(id).title);b.onclick=()=>choose(id,false);nav.append(b);}
  }
 }
 function choose(id,focusSelect){
   if(!zones.has(id))return;selected=id;
   if((mode==='local'&&id!=='emperor')||(mode==='east'&&id!=='east-palaces')||(mode==='grounds'&&id!==context?.zone)||(mode==='shin'&&id!=='east-palaces')){mode='all';draw();}
   for(const a of map.querySelectorAll('[data-zone]'))a.setAttribute('aria-pressed',String(a.dataset.zone===id));
   details();
   if(focusSelect)gSelect.focus({preventScroll:true});
 }
 function setMode(next){mode=next;if(next==='local')selected='emperor';if(next==='shin'||next==='east')selected='east-palaces';draw();details();}
 const closest=()=>context?.grounds?'grounds':plan.eastQuarter&&context?.x>230&&context?.z<-78?'east':context?.x>96&&plan.playable.shinWing?'shin':'local';
 overall.onclick=()=>setMode('all');local.onclick=()=>setMode(closest());shinButton.onclick=()=>setMode('shin');eastButton.onclick=()=>setMode('east');
 if(button){
  button.onclick=()=>{
   context=readPosition();selected=zones.has(context?.zone)?context.zone:'emperor';
   const next=closest();mode=next==='local'?'all':next;if(mode==='east')selected='east-palaces';
   // Cancel a key or thumb held down when the overlay takes focus.
   if(page==='corridor')window.dispatchEvent(new Event('blur'));
   draw();details();
   if(!node.open)node.showModal();
   close.focus({preventScroll:true});
  };
  close.onclick=()=>node.close();
  node.addEventListener('close',()=>button.focus({preventScroll:true}));
  document.addEventListener('keydown',e=>{
   if(!node.open)return;
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();node.close();}
   else if(/^(Arrow|Key[WASD]|KeyE)/.test(e.code))e.stopPropagation();
  },true);
  if(page==='corridor'){
   const source=document.getElementById('walk');
   new MutationObserver(()=>{if(node.open&&mapReady)refreshPosition();}).observe(source,{attributes:true,attributeFilter:['data-position']});
  }
 }else{
  if(new URLSearchParams(location.search).get('view')==='east'&&plan.eastQuarter)setMode('east');else{draw();details();}
 }
 window.PTPalaceMap={get isOpen(){return !!node.open;},open:()=>button?.click()};
})();
