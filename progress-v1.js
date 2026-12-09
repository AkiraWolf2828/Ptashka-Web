'use strict';
window.PTASHKA_PROGRESS=(()=>{
 const key='ptashka-progress-v1',legacyKey='ptashka-web-v02';
 const legacyAuthorKey='ptashka-author-mode-v1',authorKey='ptashka-author-tab-v3';
 const progressScript=document.currentScript;
 const home=progressScript?.src?new URL('.',progressScript.src):null;
 const route=home&&location.pathname.startsWith(home.pathname)
  ?location.pathname.slice(home.pathname.length).replace(/index\.html$/,''):'';
 const authorRoute=route==='author/';
 function isAuthor(){return authorRoute&&document.documentElement?.dataset.ptashkaAuthor==='1';}
 function syncWelcomeMode(){
  if(!['','prologue/','author/'].includes(route))return;
  try{localStorage.removeItem(legacyAuthorKey);}catch{}
  try{
   if(isAuthor())sessionStorage.setItem(authorKey,'1');
   else if(sessionStorage.getItem(authorKey)==='1'){
    // Drop author-only navigation tickets, leaving the ordinary save alone.
    clearStorySession();
    sessionStorage.removeItem(authorKey);
   }
  }catch{}
 }
 syncWelcomeMode();
 // Lock the store for this document. Exiting to ordinary play cannot
 // redirect an in-flight author write into the player's persistent save.
 const preview=isAuthor()||readAuthorTab();
 function readAuthorTab(){
  try{return sessionStorage.getItem(authorKey)==='1';}catch{return false;}
 }
 const storyStorage=()=>preview?sessionStorage:localStorage;
 const isPreview=()=>preview;
 const owner=globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2);
 const parts=['prologue','cabinet','walk','quarters','ladyHall'];
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const cabinet=x=>object(x)&&typeof x.position==='string'&&Array.isArray(x.log)&&Array.isArray(x.seen);
 const valid={
  prologue:x=>object(x)&&Number.isFinite(x.time)&&x.time>=0&&['playing','complete','skipped'].includes(x.status),
  cabinet:x=>object(x)&&cabinet(x.state),
  quarters:x=>object(x)&&x.version===1&&typeof x.pose==='string'&&typeof x.outfit==='string',
  ladyHall:x=>object(x)&&x.version===1&&Number.isSafeInteger(x.beat)&&x.beat>=0&&typeof x.done==='boolean',
  walk:x=>object(x)&&[x.x,x.z,x.yaw,x.pitch].every(Number.isFinite)
 };
 const empty=()=>({version:1,active:null,owner:null});
 const lunchPhases=['waiting','journey','petition','pending','meal','truth','garden','afterWalk','complete'];
 const goodLunch=x=>object(x)&&lunchPhases.includes(x.phase)&&Number.isSafeInteger(x.beat)&&x.beat>=0;

 function read(){
  let existing;
  try{existing=JSON.parse(storyStorage().getItem(key)||'null');}catch{}
  if(existing?.version===1){
   const out=empty();
   for(const p of parts)if(valid[p](existing[p]))out[p]=existing[p];
   if(out.ladyHall?.done&&goodLunch(out.ladyHall.lunch))out.lunch=out.ladyHall.lunch;
   if(parts.includes(existing.active)&&out[existing.active])out.active=existing.active;
   if(out.active&&typeof existing.owner==='string')out.owner=existing.owner;
   return out;
  }
  try{
   const state=JSON.parse(storyStorage().getItem(legacyKey)||'null');
   if(cabinet(state))return {...empty(),active:'cabinet',cabinet:{state,labels:false}};
  }catch{}
  return empty();
 }
 function save(part,value,{claim=false}={}){
  if(!parts.includes(part)||!valid[part](value))return false;
  const before=read();
  if(!claim&&before.owner!==owner)return false;
  const {lunch,...persisted}=before;
  const writing={...persisted,active:part,owner,[part]:value};
  // Keep the new milestone in the existing hall record so older versions
  // of unrelated rooms preserve it when they save.
  if(part==='ladyHall'&&value.done&&lunch)writing.ladyHall={...value,lunch};
  try{
   if(part==='prologue')writing.prologue={...value,watched:Math.max(Number.isFinite(before.prologue?.watched)?before.prologue.watched:0,Number.isFinite(value.watched)?value.watched:value.time),watchedAll:before.prologue?.watchedAll===true||value.status==='complete'};
   if(part==='walk')writing.walk={...value,visited:[...new Set([...(Array.isArray(before.walk?.visited)?before.walk.visited.filter(v=>typeof v==='string'):[]),value.label].filter(Boolean))].slice(-60)};
   if(before.active===part&&before.owner===owner&&JSON.stringify(before[part])===JSON.stringify(writing[part]))return true;
   storyStorage().setItem(key,JSON.stringify(writing));return true;
  }catch{return false;}
 }
 function saveLunch(row){
  const {lunch,...prior}=read();
  if(prior.ladyHall?.done!==true||!goodLunch(row))return false;
  try{storyStorage().setItem(key,JSON.stringify({...prior,ladyHall:{...prior.ladyHall,lunch:row}}));return true;}catch{return false;}
 }
 function saveDawn(row){
  const {lunch,...prior}=read();
  if(lunch?.phase!=='complete'||!['departure','breakfast','done'].includes(row?.phase)||!Number.isSafeInteger(row?.beat)||row.beat<0)return false;
  try{
   storyStorage().setItem(key,JSON.stringify({...prior,ladyHall:{...prior.ladyHall,lunch:{...lunch,dawn:row}}}));return true;
  }catch{return false;}
 }
 const returnPhases=['lessons','conflict','returning','reunion','done'];
 const returnCheckpoints={palaceLessons:'lessons',palaceConflict:'conflict',emperorReturn:'returning',palaceReunion:'reunion'};
 const returnFrames={lessons:19,conflict:17,returning:7,reunion:8,done:1};
 function saveReturn(row){
  const {lunch,...prior}=read();
  if(lunch?.phase!=='complete'||lunch.dawn?.phase!=='done'||!returnPhases.includes(row?.phase)||!Number.isSafeInteger(row?.beat)||row.beat<0||row.beat>=returnFrames[row.phase])return false;
  try{
   storyStorage().setItem(key,JSON.stringify({...prior,ladyHall:{...prior.ladyHall,lunch:{...lunch,returnChapter:row}}}));return true;
  }catch{return false;}
 }
 const stages=[
  {id:'prologue',name:'Пролог · самое начало',place:'Первый кадр истории'},
  {id:'cabinet',name:'Первая аудиенция',place:'У порога кабинета Ка Мина'},
  {id:'escort',name:'Первая дорога с Минь Минь',place:'У двери кабинета'},
  {id:'quarters',name:'Первый вечер · задания в покоях',place:'У входа в покои Шин Хе'},
  {id:'evening',name:'Умывание и смена повязки',place:'В покоях Шин Хе',frames:4},
  {id:'wake',name:'Утро и осмотр лекаря',place:'В покоях Шин Хе',frames:22},
  {id:'report',name:'Доклад лекаря Ка Мину',place:'Начало доклада, затем обратно в покои',frames:14},
  {id:'morning',name:'Дорога на утренний поклон',place:'У дверей покоев Шин Хе'},
  {id:'ladyHall',name:'Встреча с жёнами императора',place:'В зале Чэнцянь-гуна',frames:23},
  {id:'lunchRoom',name:'Обед без приглашения · В покоях',place:'В покоях Шин Хе после встречи',frames:2},
  {id:'lunchPetition',name:'Обед без приглашения · Просьба евнуха',place:'После совета, по дороге в личные покои',frames:10},
  {id:'firstMeal',name:'Первый обед · В личных покоях',place:'В личных покоях Ка Мина',frames:60},
  {id:'lunchTruth',name:'Первый обед · Ответ Шин Хе',place:'После вопроса Ка Мина о том, кто она',frames:24},
  {id:'lunchGarden',name:'Прогулка и прощание',place:'Сад при покоях Ка Мина',frames:43},
  {id:'afterGarden',name:'В покоях после прогулки',place:'В комнате Шин Хе после прощания',frames:2},
  {id:'dawnDeparture',name:'Рассвет · Отъезд Ка Мина',place:'Двор у главных ворот',frames:12},
  {id:'dawnBreakfast',name:'Завтрак · В покоях старшей жены',place:'У круглого стола',frames:22},
  {id:'palaceLessons',name:'Дни отъезда · Уроки и северный рубеж',place:'Покои Шин Хе и крепость Ло Сина',frames:returnFrames.lessons},
  {id:'palaceConflict',name:'День возвращения · Испытание Шин Хе',place:'Покои и задний двор',frames:returnFrames.conflict},
  {id:'emperorReturn',name:'Возвращение Ка Мина',place:'Ночной сад и мраморный мостик',frames:returnFrames.returning},
  {id:'palaceReunion',name:'Встреча Шин Хе и Ка Мина',place:'После вызова в покои правителя',frames:returnFrames.reunion}
 ];
 const nightOrder=['dress','evening','dinner','sleep','wake','report','complete'];
 function chapterInfo(state){
  const c=state.cabinet?.state, w=state.walk, q=state.quarters;
  const phase=q?.firstNight?.phase, rank=nightOrder.indexOf(phase);
  const returnRank=returnPhases.indexOf(state.lunch?.returnChapter?.phase);
  const started=rank>=0||w?.escort?.done===true;
  return {phase,rank,ready:{
   prologue:true,cabinet:!!state.cabinet||['complete','skipped'].includes(state.prologue?.status),
   escort:c?.audience?.phase==='released'||c?.ended===true,
   quarters:started,evening:rank>=1,wake:rank>=4,report:rank>=5,
   morning:rank===6&&(q?.outfit==='visit'||!!w?.morningEscort||!!state.ladyHall),
   ladyHall:rank===6&&!!state.ladyHall,
   lunchRoom:state.ladyHall?.done===true,
   lunchPetition:['petition','pending','meal','truth','garden','afterWalk','complete'].includes(state.lunch?.phase),
   firstMeal:['meal','truth','garden','afterWalk','complete'].includes(state.lunch?.phase),
   lunchTruth:['truth','garden','afterWalk','complete'].includes(state.lunch?.phase),
   lunchGarden:['garden','afterWalk','complete'].includes(state.lunch?.phase),
   afterGarden:['afterWalk','complete'].includes(state.lunch?.phase),
   dawnDeparture:['departure','breakfast','done'].includes(state.lunch?.dawn?.phase),
   dawnBreakfast:['breakfast','done'].includes(state.lunch?.dawn?.phase),
   ...Object.fromEntries(Object.entries(returnCheckpoints).map(([id,phase])=>[id,returnRank>=returnPhases.indexOf(phase)]))
  }};
 }
 function checkpoints(state=read()){
  if(!isAuthor())return [];
  const info=chapterInfo(state);
  return stages.map(stage=>({...stage,reached:!!info.ready[stage.id],played:stage.frames??1}));
 }
 function clearStorySession(){
  for(const name of [
   'ptashka-corridor-return-v1','ptashka-quarters-entry','ptashka-lady-hall-entry','ptashka-quarters-preview-v1',
   'ptashka-first-night-preview-v1','ptashka-imperial-report-preview-v1','ptashka-morning-wardrobe-preview-v1',
   'ptashka-morning-preview-ready','ptashka-morning-preview-position','ptashka-lady-hall-preview-v1'
  ])sessionStorage.removeItem(name);
 }
 function rewind(id,beat=0){
  const state=read(),stage=checkpoints(state).find(s=>s.id===id);
  if(!stage||!Number.isSafeInteger(beat)||beat<0||beat>=stage.played)return null;
  try{
   if(id==='prologue'){
    clearStorySession();
    for(const name of ['ptashka-immersive-intro-v1',legacyKey,key])storyStorage().removeItem(name);
    return {start:true};
   }
   const next={version:1,owner,active:null};
   next.prologue=state.prologue&&state.prologue.status!=='playing'?state.prologue:
    {...state.prologue,time:state.prologue?.time??0,status:'skipped'};
   next.active='prologue';
   let href='../cabinet.html?cabinet=1';
   if(id!=='cabinet'){
    const c=state.cabinet?.state;
    next.cabinet=c&&(c.audience?.phase==='released'||c.ended===true)?state.cabinet:{
     state:{...c,position:'entry',seen:c?.seen??[],log:c?.log??[],met:true,bowed:true,ended:true,
      audience:{...c?.audience,phase:'released'}},labels:state.cabinet?.labels===true
    };
    next.active='cabinet';
    if(id==='escort')href='../corridor/?from=cabinet&v=guide-step-60';
    else{
     const {morningEscort,...oldWalk}=state.walk??{};
     // Direct review can open a later real episode even after a full
     // reset. Seed only the prerequisites the story entry points need.
     const escort=oldWalk.escort?.done===true?oldWalk.escort:{version:1,next:4,s:389,waiting:false,done:true};
     next.walk={...oldWalk,escort,x:254.48,z:-105.65,yaw:Math.PI,pitch:-.03,layer:'ground',label:'Общая галерея младших наложниц'};
     const q=state.quarters??{};
     const dawn=['dawnDeparture','dawnBreakfast'].includes(id),returnPhase=returnCheckpoints[id];
     const early=id==='quarters'||id==='evening',lunch=id==='lunchRoom'||id==='lunchPetition'||id==='firstMeal'||id==='lunchTruth'||id==='lunchGarden'||id==='afterGarden',going=returnPhase||dawn||lunch||id==='morning'||id==='ladyHall';
     next.quarters={...(early?{tea:'full',servings:0,rests:0,groomed:false}:q),version:1,
      pose:id==='evening'?'wardrobe':id==='wake'?'bed':'entry',outfit:early?'black':going?'visit':'night',
      firstNight:{phase:id==='quarters'?'dress':going?'complete':id,beat:going?0:beat,fed:!early,wakeRevision:3,reportSeen:going}};
     next.active='quarters';
     href='../junior-room/?resume=1';
     if(id==='morning'){
      next.active='walk';href='../corridor/?resume=1&from=quarters&v=before-bow-67';
     }
     if(id==='ladyHall'){
      next.walk={...oldWalk,escort,...(morningEscort?{morningEscort}:{}),x:262,z:-203.6,yaw:0,pitch:-.037,layer:'ground',label:'Чэнцянь-гун · у южных дверей'};
      next.ladyHall={version:1,revision:3,beat,done:false};next.active='ladyHall';href='../lady-hall/?resume=1&v=before-bow-67';
     }
     if(dawn){
      next.ladyHall={version:1,revision:3,beat:0,done:true,lunch:{phase:'complete',beat:0,revision:2,
        dawn:{phase:id==='dawnDeparture'?'departure':'breakfast',beat}}};
      href='../junior-room/?resume=1&v=dawn-73';
     }
     if(returnPhase){
      next.ladyHall={version:1,revision:3,beat:0,done:true,lunch:{phase:'complete',beat:0,revision:2,
        dawn:{phase:'done',beat:0},returnChapter:{phase:returnPhase,beat}}};
      href='../junior-room/?resume=1&v=return-74';
     }
     if(lunch){
      next.ladyHall={version:1,revision:3,beat:0,done:true,lunch:{phase:id==='lunchRoom'?'waiting':id==='firstMeal'?'meal':id==='lunchTruth'?'truth':id==='lunchGarden'?'garden':id==='afterGarden'?'afterWalk':'petition',beat,revision:id==='firstMeal'?3:2}};
      if(id==='lunchRoom'||id==='afterGarden')href='../junior-room/?resume=1&v=meal-69';
      else{
       Object.assign(next.walk,id==='lunchGarden'?{x:54.34,z:-54.39,yaw:0,pitch:-.03,label:'Сад при покоях'}:{x:0,z:8.42,yaw:Math.PI,pitch:-.03,label:'Императорский двор · у кабинета'});
       next.active='walk';href='../corridor/?resume=1&lunch=resume&v=meal-69';
      }
     }
    }
   }
   storyStorage().setItem(key,JSON.stringify(next));
   // Temporary tickets are not later story events; clear them after the
   // atomic replacement so unrelated storage is never reset.
   try{clearStorySession();}catch{}
   if(id==='cabinet')try{storyStorage().removeItem(legacyKey);storyStorage().removeItem('ptashka-immersive-intro-v1');}catch{}
   return {href};
  }catch{return null;}
 }
 function showMenuOnRefresh(){
  const script=document.currentScript;
  if(!script?.src||!/^https?:$/.test(location.protocol))return;
  if(performance.getEntriesByType?.('navigation')?.[0]?.type!=='reload')return;
  const home=new URL('.',script.src),url=new URL(location.href);
  if(!url.pathname.startsWith(home.pathname))return;
  const path=url.pathname.slice(home.pathname.length).replace(/index\.html$/,'');
  const sections={'cabinet.html':'cabinet','corridor/':'walk','junior-room/':'quarters','lady-hall/':'ladyHall'};
  const stage=sections[path];
  if(!stage||read().active!==stage)return;
  // Direct route/cinematic previews keep their own reload behavior.
  const q=url.searchParams;
  if(q.has('preview')||q.get('morning-visit')==='preview'||q.get('first-night')==='preview'||
    q.get('imperial-report')==='preview'||q.get('from')==='escort-preview')return;
  let returnToAuthor=false;
  try{returnToAuthor=sessionStorage.getItem(authorKey)==='1';}catch{}
  location.replace(returnToAuthor?new URL('author/',home):home);
 }
 showMenuOnRefresh();
 return Object.freeze({key,read,save,saveLunch,saveDawn,saveReturn,checkpoints,rewind,authorKey,isAuthor,isPreview,syncWelcomeMode});
})();
