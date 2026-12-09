'use strict';
(()=>{
 const $=s=>document.getElementById(s),scene=$('junior-scene'),frame=$('frame'),shot=$('shot'),panel=$('panel');
 const store=window.PTASHKA_PROGRESS,query=new URLSearchParams(location.search),saved=store?.read();
 const entryKey='ptashka-quarters-entry';
 const reportPreview=query.get('imperial-report')==='preview';
 const morningPreview=query.get('morning-visit')==='preview';
 const storyPreview=morningPreview||reportPreview||query.get('first-night')==='preview'||query.get('from')==='escort-preview';
 const previewKey=morningPreview?'ptashka-morning-wardrobe-preview-v1':reportPreview?'ptashka-imperial-report-preview-v1':storyPreview?'ptashka-first-night-preview-v1':'ptashka-quarters-preview-v1';
 const poses=['entry','table','vanity','bedside','bed','wardrobe'];
 const outfits={black:'Чёрное ханфу',night:'Белое платье',visit:'Платье для визита'};
 let ticket=false,previewSaved=null;
 try{
  ticket=sessionStorage.getItem(entryKey)==='1';
  if(query.get('from')==='corridor')sessionStorage.removeItem(entryKey);
  previewSaved=JSON.parse(sessionStorage.getItem(previewKey)||'null');
 }catch{}
 if(storyPreview&&query.get('replay')==='1'){
  previewSaved=null;query.delete('replay');
  if(morningPreview)try{for(const key of ['ptashka-morning-preview-ready','ptashka-morning-preview-position','ptashka-lady-hall-preview-v1'])sessionStorage.removeItem(key);}catch{}
  history.replaceState(null,'',location.pathname+(query.size?'?'+query:''));
 }
 const playing=!storyPreview&&query.get('preview')!=='1'&&((query.get('from')==='corridor'&&ticket)||saved?.active==='quarters');
 const initial=playing?saved?.quarters:previewSaved;
 const nightPhases=['dress','evening','dinner','sleep','wake','report','complete'];
 const chapter=storyPreview||(playing&&(saved?.walk?.escort?.done===true||nightPhases.includes(initial?.firstNight?.phase)));
 const savedNight=nightPhases.includes(initial?.firstNight?.phase)?initial.firstNight:null;
 const count=n=>Number.isSafeInteger(n)&&n>=0?Math.min(n,9999):0;
 // Preserve a saved morning beat by meaning when loading the original cut.
 const oldWakeBeats=[0,1,2,3,4,5,10,15,16,20];
 const WAKE_REVISION=3;
 let nightBeat=count(savedNight?.beat);
 if(savedNight?.phase==='wake'&&savedNight.wakeRevision!==WAKE_REVISION){
  if(savedNight.wakeRevision!==2)nightBeat=oldWakeBeats[nightBeat]??0;
  // Resume from the same narrative point after inserting the examination shot.
  // An old abdomen close-up resumes at the new preceding reaction.
  if(nightBeat>=14)nightBeat++;
 }

 let state={
  version:1,pose:poses.includes(initial?.pose)?initial.pose:'entry',
  outfit:Object.hasOwn(outfits,initial?.outfit)?initial.outfit:'black',tea:initial?.tea==='empty'?'empty':'full',
  servings:count(initial?.servings),rests:count(initial?.rests),groomed:initial?.groomed===true,
  ...(chapter?{firstNight:{phase:savedNight?.phase||(morningPreview?'complete':reportPreview?'report':'dress'),beat:nightBeat,fed:morningPreview||reportPreview||savedNight?.fed===true,wakeRevision:WAKE_REVISION,reportSeen:morningPreview||savedNight?.reportSeen===true}}:{})
 
 };
 if(chapter&&!savedNight)state={...state,pose:'entry',outfit:morningPreview||reportPreview?'night':'black',tea:'full'};
 if(playing&&query.has('from')){
  query.delete('from');history.replaceState(null,'',location.pathname+(query.size?'?'+query:''));
  state={...state,pose:'entry'};
 }
 let busy=false,notice='',leaving=false,previewOutfit=state.outfit,taskOpen=chapter&&(state.firstNight.phase==='dress'||(morningPreview||playing&&!saved?.ladyHall?.done)&&state.firstNight.phase==='complete');
 const phase=()=>state.firstNight?.phase;
 const mustDress=()=>phase()==='complete'&&(morningPreview||(playing&&!saved?.ladyHall?.done))&&state.outfit!=='visit';
 const nextVisit=()=>phase()==='complete'&&(morningPreview||(playing&&!saved?.ladyHall?.done));
 const lunchStory=window.PT_LUNCH_STORY;
 const lunchReady=Boolean(lunchStory&&playing&&saved?.ladyHall?.done&&phase()==='complete');
 let lunch=lunchReady?saved.lunch??{phase:'waiting',beat:0}:null;
 const dawnStory=window.PT_DAWN_STORY;
 let dawn=lunch?.phase==='complete'?lunch.dawn??null:null;
 const dawnModes={dawnDeparture:'departure',dawnBreakfast:'breakfast'};
 function keepDawn(at,beat){
  const row={phase:at,beat};
  if(!store.saveDawn(row))return false;
  dawn=row;return true;
 }
 function sleepAfterVisit(){
  if(!dawnStory||lunch?.phase!=='complete'||dawn||state.pose!=='bed'||busy)return;
  state.outfit='night';previewOutfit='night';save();
  if(!keepDawn('departure',0))return;
  busy=true;render();cinematic.start('dawnDeparture',0,true);
 }
 const returnFilm=window.PT_RETURN_STORY;
 let returnChapter=dawn?.phase==='done'?lunch.returnChapter??null:null;
 const returnModes={lessons:'returnLessons',conflict:'returnConflict',returning:'returnJourney',reunion:'returnReunion'};
 const modePhase=Object.fromEntries(Object.entries(returnModes).map(([p,m])=>[m,p]));
 const returnNext={lessons:'conflict',conflict:'returning',returning:'reunion',reunion:'done'};
 function keepReturn(phase,beat){
  const row={phase,beat};
  if(!store.saveReturn(row))return false;
  returnChapter=row;return true;
 }
 function sleepAfterBreakfast(){
  if(!returnFilm||dawn?.phase!=='done'||returnChapter||state.pose!=='bed'||busy)return;
  state.outfit='night';previewOutfit='night';save();
  if(!keepReturn('lessons',0))return;
  busy=true;render();cinematic.start(returnModes.lessons,0,true);
 }
 const cinematic=window.PT_FIRST_NIGHT.create({
  manualFinish:Object.values(returnModes),
  extra:{...(lunchStory?{lunchRoom:lunchStory.room,recovery:lunchStory.recovery}:{}),...(dawnStory?{dawnDeparture:dawnStory.departure,dawnBreakfast:dawnStory.breakfast}:{}),...(returnFilm?Object.fromEntries(Object.entries(returnModes).map(([p,m])=>[m,returnFilm[p]])):{})},
  titles:{lunchRoom:lunchStory?.title,recovery:lunchStory?.recoveryTitle,dawnDeparture:'Рассвет · Отъезд Ка Мина',dawnBreakfast:'Завтрак у старшей жены',returnLessons:'Дни отъезда · Уроки и северный рубеж',returnConflict:'День возвращения · Испытание Шин Хе',returnJourney:'Возвращение Ка Мина',returnReunion:'Встреча Шин Хе и Ка Мина'},finishLabels:{lunchRoom:'Выйти из покоев',recovery:'Остаться в покоях',dawnDeparture:'К завтраку',dawnBreakfast:'Продолжить в покоях',returnLessons:'День возвращения',returnConflict:'Возвращение Ка Мина',returnJourney:'Встреча с Шин Хе',returnReunion:'Вернуться в покои'},
  onStep(beat,mode){
   if(modePhase[mode]){keepReturn(modePhase[mode],beat);return;}
   if(dawnModes[mode]){keepDawn(dawnModes[mode],beat);return;}
   if(mode==='lunchRoom'||mode==='recovery'){lunch={phase:mode==='lunchRoom'?'waiting':'afterWalk',beat,revision:2};store.saveLunch(lunch);return;}
   state.firstNight.beat=beat;save();
  },
  onEnd(mode){
   busy=false;
   if(modePhase[mode]){
    const next=returnNext[modePhase[mode]];
    if(!keepReturn(next,0)){notice='Не удалось сохранить продолжение.';render(true);return;}
    if(next!=='done'){busy=true;render();cinematic.start(returnModes[next],0);return;}
    state.pose='entry';state.outfit='visit';previewOutfit='visit';save();render(true);return;
   }
   if(mode==='dawnDeparture'){
    state.pose='entry';state.outfit='visit';previewOutfit='visit';save();
    if(keepDawn('breakfast',0)){busy=true;render();cinematic.start('dawnBreakfast',0);return;}
    notice='Не удалось сохранить завтрак.';render(true);return;
   }
   if(mode==='dawnBreakfast'){
    state.pose='entry';state.outfit='visit';previewOutfit='visit';save();
    keepDawn('done',0);notice='Вернувшись в покои, Шин Хе берётся за сборник стихов.';render(true);return;
   }
   if(mode==='recovery'){
    lunch={phase:'complete',beat:0,revision:2};store.saveLunch(lunch);render(true);return;
   }
   if(mode==='lunchRoom'){
    lunch={phase:'journey',beat:0};store.saveLunch(lunch);
    notice='Шин Хе решила идти к кабинету Ка Мина.';render(true);
    $('exit-room').click();return;
   }
   if(mode==='evening'){
    state.outfit='night';previewOutfit='night';state.firstNight.phase='dinner';
    notice='Шин Хе надела белое платье для сна. Теперь можно сесть к столу.';
   }else if(mode==='wake'){
    state.pose='entry';state.firstNight.phase='report';state.firstNight.beat=0;
    save();beginScene('report');return;
   }else{
    state.pose='entry';state.firstNight.phase='complete';state.firstNight.reportSeen=true;taskOpen=nextVisit();
    notice='Пора на утренний поклон. Пудрово-розовое платье лежит в сундуке.';
   }
   state.firstNight.beat=0;save();render(true);
  }
 });
 function beginScene(mode,userGesture=false){
  busy=true;render();cinematic.start(mode,state.firstNight.beat,userGesture);
 }
 function chapterBlocked(){return chapter&&phase()!=='complete';}
 function eat(){
  if(phase()!=='dinner'||state.outfit!=='night'||state.pose!=='table'||busy)return;
  state.firstNight.phase='sleep';state.firstNight.fed=true;
  notice='Ужин закончен. На столе осталась пустая посуда.';save();render(true);
 }
 function sleep(){
  if(phase()!=='sleep'||state.outfit!=='night'||state.pose!=='bed'||busy)return;
  state.firstNight.phase='wake';state.firstNight.beat=0;save();beginScene('wake',true);
 }
 function renderTask(){
  const morning=nextVisit(),todo=morning||(chapterBlocked()&&!['evening','wake','report'].includes(phase()));
  $('night-task').hidden=!todo||!taskOpen;$('night-task-open').hidden=!todo||taskOpen;
  $('exit-room').setAttribute('aria-disabled',String(chapterBlocked()||mustDress()||busy));
  $('exit-room').textContent=morning?'На утренний поклон':lunch?.phase==='journey'?'К кабинету Ка Мина':'В галерею';
  if(chapterBlocked())$('exit-room').title='Сначала завершите первый вечер и утренний осмотр.';
  else if(mustDress())$('exit-room').title='Сначала наденьте пудрово-розовое платье у сундука.';
  else $('exit-room').removeAttribute('title');
  if(!todo)return;
  $('night-task-title').textContent=morning?'Утренний поклон':'Первый вечер во дворце';
  const todoLines=morning?[['Надеть пудрово-розовое платье',state.outfit==='visit'],['Прийти в зал Чэнцянь-гуна',false]]:[['Переодеться в белое платье для сна',phase()!=='dress'],['Поужинать',state.firstNight.fed],['Лечь в постель и уснуть',false]];
  $('night-checklist').replaceChildren(...todoLines.map(([label,done])=>{
   const n=document.createElement('li');n.textContent=label;n.dataset.done=String(done);
   if(done)n.setAttribute('aria-label',label+' (выполнено)');return n;
  }));
 }
 $('night-task-close').onclick=()=>{taskOpen=false;renderTask();$('night-task-open').focus();};
 $('night-task-open').onclick=()=>{taskOpen=true;renderTask();$('night-task-close').focus();};
 const names={bed:'Кровать',table:'Стол',vanity:'Туалетный столик',wardrobe:'Сундук с одеждой',tea:'Чашка чая',door:'К двери'};
 const items=[...document.querySelectorAll('.object')];
 const mirror=$('mirror-portrait'),mirrorFrames=[...mirror.querySelectorAll('.mirror-frame')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const cameraFor={entry:'entry',table:'table',vanity:'vanity',bedside:'bed',bed:'bed',wardrobe:'entry'};
 const original=Object.fromEntries(items.map(el=>[el.dataset.item,el.getAttribute('d')]));
 // The same physical object needs a separate silhouette in every view.
 const contours={
  entry:original,
  table:{
   bed:'M37 475L136 474 189 482 287 487 398 484 461 473 478 551 470 700 451 715 414 737 344 758 284 749 224 769 179 797 119 803 51 794Z',
   vanity:'M974 499L1027 491 1028 423 1041 394 1065 372 1091 363 1125 369 1144 391 1154 428 1162 497 1215 504 1217 672 1205 689 1179 689 1178 704 1057 708 1050 682 993 690 971 686Z',
   wardrobe:'M1264 611L1300 601 1341 583 1408 577 1464 584 1504 600 1536 622V822L1464 859 1432 841 1274 779 1260 757Z',
   tea:'M558 897Q627 862 687 881Q707 896 693 925L681 968Q672 998 627 997Q592 998 573 974L562 939Z',
   door:'M626 249H910L911 659 892 676 637 674 623 657Z'
  },
  vanity:{
   door:'M809 199L1043 198 1052 503 1031 513 990 552 923 557 900 570 820 570Z',
   table:'M792 584L824 581 843 568 864 569 893 572 914 561 941 550 977 555 993 549 1004 524 1021 513 1042 508 1062 519 1076 547 1092 584 1076 627 1042 676 1001 717 951 757 880 777 827 773 800 749Z',
   tea:'M840 573Q863 565 882 575L879 592 870 600 850 598 843 587Z'
  },
  bed:{
   vanity:'M90 500L132 491 139 403 147 366 164 336 200 322 232 338 249 365 265 424 271 487 371 498 370 579 380 732 361 751 341 746 335 728 263 740 263 760 114 770 92 743Z',
   wardrobe:'M1140 581L1175 574 1184 554 1227 541 1283 542 1344 550 1401 561 1442 577 1453 608 1431 737 1391 806 1365 836 1335 817 1146 750Z',
   table:'M444 649L526 609 528 560 559 516 589 510 618 528 634 576 696 574 750 560 784 578 835 580 884 582 931 610 977 651 973 664 955 672 959 896 933 915 914 907 908 786 840 781 838 948 822 982 793 982 786 844 647 846 622 987 590 985 593 827 523 826 525 890 487 919 463 908 467 667 444 666Z',
   tea:'M826 588Q850 580 872 587L879 592 873 615 861 630 839 629 828 613Z',
   door:'M629 164L908 171 916 594 880 594 868 583 809 582 758 566 706 566 653 577 646 527 628 503Z'
  }
 };
 const steamOffset={entry:[0,0],table:[-255,291],vanity:[-26,-11],bed:[-34,6]};

 function save(claim=false){
  if(leaving)return;
  if(playing)return store?.save('quarters',state,{claim});
  try{sessionStorage.setItem(previewKey,JSON.stringify(state));}catch{}
 }
 function button(label,fn,{primary=false,pressed,disabled=false}={}){
  const n=document.createElement('button');n.type='button';n.textContent=label;n.disabled=disabled;
  if(primary)n.classList.add('primary');
  if(pressed!==undefined)n.setAttribute('aria-pressed',String(pressed));
  n.onclick=fn;$('actions').append(n);return n;
 }
 function position(p,message='',focus=true){
  if(busy)return;
  if(p==='wardrobe'&&state.pose!=='wardrobe')previewOutfit=state.outfit;
  state={...state,pose:p};notice=message;save();render(focus);
 }
 function reset(){const from=state.pose;position('entry','',false);items.find(a=>a.dataset.item===({table:'table',vanity:'vanity',bed:'bed',bedside:'bed',wardrobe:'wardrobe'})[from])?.focus({preventScroll:true});}
 function playAnimation(name,length,done){
  if(busy)return;
  busy=true;scene.dataset.animation=name;render(false);
  setTimeout(()=>{
   delete scene.dataset.animation;busy=false;done();save();render(true);
  },reduce.matches?0:length);
 }
 // The artwork stays at its original color. Only the time spent between
 // the artist's poses changes; no transform is applied to the figure.
 function groomHair(){
  if(busy||state.pose!=='vanity'||state.outfit==='visit')return;
  const set=(n,ms)=>{mirror.style.setProperty('--pose-fade',ms+'ms');mirror.dataset.motion=String(n);};
  if(!reduce.matches){
   const timings=[[20,1,345],[400,2,265],[1160,3,300],[1490,0,380]];
   for(const [ms,n,fade] of timings)setTimeout(()=>{if(scene.dataset.animation==='hair')set(n,fade);},ms);
  }
  playAnimation('hair',1920,()=>{set(0,0);state.groomed=true;notice=reduce.matches?'Шин Хе убрала прядь за ухо.':'Шин Хе убирает прядь за ухо и опускает руку.';});
 }
 function sip(){
  if(state.tea!=='full'||busy)return;
  playAnimation('sip',1770,()=>{state.tea='empty';state.servings=Math.min(9999,state.servings+1);notice='Шин Хе отпивает чай. Чашка пуста.';});
 }
 function dress(key){
  if(state.outfit===key||busy)return;
  if(chapterBlocked()){
   if(key!=='night'||phase()!=='dress')return;
   state.firstNight.phase='evening';state.firstNight.beat=0;save();beginScene('evening',true);return;
  }
  playAnimation('change',1150,()=>{state.outfit=key;notice={night:'Шин Хе надела белое платье.',black:'Шин Хе снова в чёрном ханфу.',visit:'Шин Хе надела платье для визита и уложила волосы. Теперь можно идти на поклон к старшей жене.'}[key];});
 }
 function render(focus=false){
  const pose=state.pose,camera=cameraFor[pose],inside=pose!=='entry';
  renderTask();scene.dataset.fed=String(state.firstNight?.fed===true);
  scene.dataset.pose=pose;scene.dataset.outfit=state.outfit;scene.dataset.tea=state.tea;frame.dataset.camera=camera;
  const y={entry:'60%',table:'98%',vanity:'32%',bed:'64%'}[camera];
  frame.style.setProperty('--room-y',y);
  frame.style.setProperty('--room-backdrop',camera==='entry'?'url(chamber.webp)':'url(view-'+camera+'.webp?v=seated)');
  const [steamX,steamY]=steamOffset[camera];$('steam-origin').setAttribute('transform',`translate(${steamX} ${steamY})`);
  $('outfit-label').textContent=outfits[state.outfit];
  for(const el of items){
   const path=contours[camera][el.dataset.item]||'';
   el.setAttribute('d',path);el.setAttribute('tabindex',path&&!busy?'0':'-1');el.setAttribute('aria-hidden',String(!path||busy));
  }
  panel.hidden=!inside;$('hint').hidden=inside;
  const fitting=$('fitting');fitting.hidden=pose!=='wardrobe';$('fitting-caption').hidden=fitting.hidden;
  const art='mirror-'+state.outfit+'.webp', mirrorSize=state.outfit==='visit'?'500':'1000';
  for(const image of mirrorFrames){
   if(image.getAttribute('href')!==art){
    image.setAttribute('href',art);image.setAttribute('width',mirrorSize);image.setAttribute('height',mirrorSize);
   }
  }
  if(pose==='wardrobe'){
   fitting.dataset.dress=previewOutfit;
   const look=outfits[previewOutfit],visit=previewOutfit==='visit';
   const atlas=fitting.querySelector('.fitting-atlas'),visitSprite=fitting.querySelector('.fitting-visit');
   atlas.hidden=visit;visitSprite.hidden=!visit;
   if(visit&&!visitSprite.hasAttribute('src'))visitSprite.src='fitting-visit.webp';
   fitting.querySelector('[role=img]').setAttribute('aria-label',visit
    ? 'Шин Хе в пудрово-розовом платье с двумя длинными прядями и заколкой'
    : 'Шин Хе: '+look+' в полный рост');
   $('fitting-caption').textContent=look+(previewOutfit===state.outfit?' · на Шин Хе':' · примерка');
  }
  if(!inside){$('object-name').hidden=true;$('hint').textContent=lunch?.phase==='journey'?'Подойди к кабинету Ка Мина. Шин Хе попросит передать, что хочет разделить с ним обед.':lunch?'Нажми на предмет, чтобы взаимодействовать.':phase()==='complete'?(nextVisit()?(mustDress()?'Пора на утренний поклон. Пудрово-розовое платье лежит в сундуке.':'Шин Хе готова к поклону. Выйди в галерею и направляйся в Чэнцянь-гун.'):state.firstNight.reportSeen?'В покоях Шин Хе ещё не знает, что решил император.':'Осмотр окончен. Лекарь велел ждать в покоях.'):'Нажми на предмет, чтобы взаимодействовать.';if(focus)$('hint').focus({preventScroll:true});return;}
  $('object-name').hidden=true;$('actions').replaceChildren();$('move-actions').replaceChildren();
  const data={
   table:['У стола','Шин Хе садится за низкий стол. На нём простой ужин и чай.'],
   vanity:['У зеркала','Рядом с лицом Шин Хе в зеркале видны дверь и чайный стол. Нажми на их отражение, чтобы перейти.'],
   bedside:['На краю кровати','Шин Хе садится под пологом. Между складками ткани видны дверь, стол и сундук.'],
   bed:['Отдых','Шин Хе ложится. Свет лампы меркнет за пологом.'],
   wardrobe:['У сундука','Выбери наряд для примерки. Он появится на Шин Хе прямо в комнате.']
  }[pose];
  $('action-kicker').textContent=pose==='table'?'УЖИН':pose==='wardrobe'?'ОДЕЖДА':'ПОКОИ';
  $('action-title').textContent=data[0];$('action-copy').textContent=notice||data[1];
  if(pose==='table'){
   if(phase()==='dress')$('action-copy').textContent='Перед ужином Шин Хе хочет умыться и переодеться. Белое платье лежит в сундуке.';
   if(phase()==='dinner')button('Поужинать',eat,{primary:true,disabled:busy});
   if(state.firstNight?.fed&&!notice)$('action-copy').textContent='Ужин закончен. На столе осталась пустая посуда.';
   if(state.tea==='full')button(busy?'Шин Хе пьёт чай…':'Выпить чай',sip,{primary:true,disabled:busy});
   else button('Налить ещё чая',()=>{state.tea='full';notice='Шин Хе снова наполняет чашку.';save();render(true);},{primary:true,disabled:busy});
   button('Встать',reset,{disabled:busy});
  }else if(pose==='vanity'){
   if(state.outfit==='visit')button('Осмотреть причёску',()=>{
    notice='Волосы собраны на макушке и закреплены заколкой. Две длинные пряди свободно лежат на плечах.';render(true);
   },{primary:true});
   else button(busy?'Шин Хе поправляет волосы…':'Поправить волосы',groomHair,{primary:true,disabled:busy});
   button('Встать',reset,{disabled:busy});
  }else if(pose==='bedside'){
   button(chapterBlocked()?'Лечь в постель':'Лечь отдыхать',()=>{state.rests=Math.min(9999,state.rests+1);position('bed');},{primary:true});
   button('Отойти',reset);
  }else if(pose==='bed'){
   if(phase()==='sleep')button('Спать',sleep,{primary:true,disabled:busy});
   else if(dawnStory&&lunch?.phase==='complete'&&!dawn)button('Спать',sleepAfterVisit,{primary:true,disabled:busy});
   else if(returnFilm&&dawn?.phase==='done'&&!returnChapter)button('Спать',sleepAfterBreakfast,{primary:true,disabled:busy});
   else if(chapterBlocked())$('action-copy').textContent='Прежде чем уснуть, нужно переодеться и поужинать.';
   button('Встать',reset,{primary:phase()!=='sleep',disabled:busy});
  }
  else{
   for(const [key,name] of Object.entries(outfits))button(name,()=>{previewOutfit=key;notice='';render(false);},{pressed:previewOutfit===key,disabled:busy});
   if(previewOutfit!==state.outfit)button('Надеть',()=>dress(previewOutfit),{primary:true,disabled:busy||(chapterBlocked()&&(phase()!=='dress'||previewOutfit!=='night'))});
   button('Закрыть сундук',reset,{disabled:busy});
  }
  const destinations=[
   ['К двери','entry',true],
   ['К чайному столу','table',pose!=='table'],
   ['К зеркалу','vanity',pose!=='vanity'],
   ['К кровати','bedside',!['bedside','bed'].includes(pose)]
  ];
  for(const [name,target,visible] of destinations)if(visible){
   const n=document.createElement('button');n.type='button';n.textContent=name;n.disabled=busy;
   n.onclick=()=>position(target);$('move-actions').append(n);
  }
  if(focus)$('action-title').focus({preventScroll:true});

 }
 function choose(id){
  if(busy)return;
  if(id==='door'){position('entry');return;}
  if(id==='tea'){position('table','Шин Хе садится ближе к чашке.');if(state.tea==='full')sip();}
  else position(id==='bed'?'bedside':id);
 }
 for(const item of items){
  const id=item.dataset.item,describe=()=>{if(!busy){$('object-name').textContent=names[id];$('object-name').hidden=false;}};
  item.addEventListener('pointerenter',describe);item.addEventListener('pointerleave',()=>{$('object-name').hidden=true;});
  item.addEventListener('focus',describe);item.addEventListener('blur',()=>{$('object-name').hidden=true;});
  item.addEventListener('click',()=>choose(id));
  item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(id);}});
 }
 $('close-action').onclick=()=>{if(!busy)reset();};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.pose!=='entry'&&!busy){e.preventDefault();reset();}});
 $('exit-room').onclick=e=>{
  if(chapterBlocked()||mustDress()||busy){e.preventDefault();taskOpen=true;renderTask();return;}
  if(morningPreview){
   e.preventDefault();try{sessionStorage.setItem('ptashka-morning-preview-ready','1');}catch{}
   location.assign('../corridor/?morning-visit=preview&v=hall-fronts-46');return;
  }
  if(!playing)return;
  e.preventDefault();
  leaving=true;
  const current=store.read(),walk=current.walk;
  const landing={x:254.48,z:-105.65,yaw:Math.PI,pitch:-.03,label:'Общая галерея младших наложниц'};
  store.save('walk',{...walk,...landing},{claim:true});
  location.assign('../corridor/?resume=1&from=quarters&v=meal-69');
 };
 if(!playing&&!morningPreview&&!saved?.walk){$('exit-room').href='../';$('exit-room').textContent='К началу игры';}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
 addEventListener('pagehide',()=>save());
 save(true);render();
 if(returnFilm&&returnModes[returnChapter?.phase]){
  busy=true;render();cinematic.start(returnModes[returnChapter.phase],returnChapter.beat);
 }else if(dawnStory&&['departure','breakfast'].includes(dawn?.phase)){
  busy=true;render();cinematic.start(dawn.phase==='departure'?'dawnDeparture':'dawnBreakfast',dawn.beat);
 }else if(['waiting','afterWalk'].includes(lunch?.phase)){
  store.saveLunch(lunch);busy=true;render();cinematic.start(lunch.phase==='waiting'?'lunchRoom':'recovery',lunch.beat);
 }else if(['evening','wake','report'].includes(phase()))beginScene(phase());
 else if(chapterBlocked())setTimeout(()=>cinematic.prefetch(phase()==='dress'?'evening':'wake'),450);
})();
