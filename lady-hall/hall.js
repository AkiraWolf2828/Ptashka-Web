'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const store=window.PTASHKA_PROGRESS,q=new URLSearchParams(location.search),saved=store?.read(),requestedPreview=q.get('preview')==='1';
 const key='ptashka-lady-hall-entry',previewKey='ptashka-lady-hall-preview-v1';
 let ticket=false,previewSaved=null;
 try{
  ticket=sessionStorage.getItem(key)==='1';
  if(q.get('from')==='corridor')sessionStorage.removeItem(key);
  previewSaved=JSON.parse(sessionStorage.getItem(previewKey)||'null');
 }catch{}
 const authorized=saved?.quarters?.firstNight?.phase==='complete'&&(saved.quarters.outfit==='visit'||saved?.ladyHall?.done===true);
 const real=!requestedPreview&&authorized&&(saved?.active==='ladyHall'||(q.get('from')==='corridor'&&ticket));
 if(q.get('replay')==='1'||q.has('from')){
  if(q.get('replay')==='1'&&!real)previewSaved=null;
  q.delete('replay');q.delete('from');
  if(!real)q.set('preview','1');
  history.replaceState(null,'',location.pathname+(q.size?'?'+q:''));
 }
 const art=i=>'art/shot-'+String(i).padStart(2,'0')+'.webp?v='+((i===3||i===8)?'seat-53':i===14?'turn-51':i>=19?'recognition-65':i>=17?'exit-52':'sharp-49');
 const lady='Леди целомудрия',shin='Шин Хе',before='Перед поклоном';
 const inset=name=>'before-bow/'+name+'.webp?v=before-bow-67';
 const audience=[
  ['action','У дверей Чэнцянь-гуна','Минь Минь остаётся ждать. Перед закрытыми створками Шин Хе на миг вспоминает вчерашнюю встречу.',inset('door'),6500,null,before],
  ['thought',shin,'Столько слышала о государе, а о шраме никто и слова не сказал. Откуда он? И почему мне всё ещё помнится, как внимательно он на меня смотрел?',inset('memory'),9700,null,before],
  ['action','У дверей Чэнцянь-гуна','Щёлкает задвижка. Створки расходятся, и Шин Хе переступает порог.',art(2),5500,'latch',before],
  ['thought',shin,'Леди целомудрия и восемь жён. Одни поднялись благодаря уму и таланту, за другими стояли их семьи. С одними родами государь так скрепил союз, а других держит в узде. Ни одна ещё не императрица, а стать ею может любая.',art(3),12500,null,before],
  ['thought',shin,'Хорошо, что я выбрала тот шёлк, от торговцев, которых мы спасли на границе. Ни румян, ни роскошных украшений. Только серьги да шпилька. За меч без дозволения могут отправить в дом удовольствий. А так я хотя бы не совсем беззащитна.',inset('silk'),13500,null,before],
  ['speech',shin,'Младшая наложница Пак Шин Хе прибыла выразить своё почтение старшим жёнам Его Величества.',art(4),6400],
  ['speech','Жена в бордовом','С каких пор императорский дворец стал домом милосердия для побитых шакалиц? На границе тебя называют именно так. Шакал!',art(5),7700],
  ['speech','Жена в тёмно-синем','Ты выросла среди мужчин. Ты спала с ними в одной палатке и путешествовала.',art(6),5800],
  ['speech','Жена в сиреневом','Говорят, лекарь увидел шрамы и велел ей собирать вещи. Ещё говорят, ей снятся кошмары и она может напасть во сне.',art(7),6900],
  ['action',shin,'Шин Хе молчит. Выслушивает каждую и не отводит взгляда.',art(8),4700],
  ['speech','Жена в бордовом','Осмелилась не послушать лекаря, назвала себя наложницей и пришла к нам на поклон. Кажется, я ничего не упустила?',art(9),6700],
  ['speech',lady,'Не думаю, что нам стоит так жестоко её судить. У небес пути неисповедимы. Сегодня она стоит перед нами и смеётся нам в лицо, а завтра висит на площади. Повешенная за своё прошлое.',art(10),9100],
  ['action',lady,'Леди отставляет пустую чашку. Её взгляд остаётся таким же сочувственным.',art(11),4400],
  ['speech',lady,'Ты уже поняла, что тебе здесь не рады. У тебя есть день, чтобы исчезнуть из дворца.',art(12),6100],
  ['speech',shin,'Вы правы. Небеса уже написали нашу судьбу. Только трудно угадать, кого завтра погонят со двора и какой шакал встанет рядом с драконом в обличье волка.',art(13),9200],
  ['action',shin,'Она выпрямляется, разворачивается и идёт к дверям, не дожидаясь ответа.',art(14),4900],
  ['speech','Жена в бордовом','Стража! Вышвырните эту шавку из дворца!',art(15),4000],
  ['action','У дверей','Стражники сходятся перед Шин Хе, закрывая проход. Она останавливается.',art(17),4200],
  ['action','У дверей','Один из стражников поднимает глаза. Второй всматривается в её лицо. Узнали: за стенами дворца они видели её среди офицеров.',art(19),6300],
  ['action','У дверей','Они переглядываются. Ни один не решается заговорить.',art(20),4100],
  ['action','У дверей','Они разошлись, пропуская её. Оба виновато опустили глаза.',art(18),4600],
  ['action','Во дворе','Шин Хе переступает порог и выходит во двор.',art(16),4300],
  ['thought',shin,'Вот и всё. Я думала, хоть несколько дней у меня будет. А меня узнали в первое же утро. Теперь придётся плясать от того, что есть.',art(21),7200]
 ];
 const explorePreview=requestedPreview&&q.get('explore')==='1';
 const prior=real?saved?.ladyHall:explorePreview?{version:1,beat:0,done:true}:previewSaved;
 // Old saves already at the retreat or outside keep their story position.
 const storedBeat=Number.isSafeInteger(prior?.beat)&&prior.beat>=0?prior.beat:0;
 const oldBeat=(!prior?.revision||prior.revision<2)&&storedBeat>=15&&storedBeat<=16?storedBeat+2:storedBeat;
 const sceneBeat=prior?.revision===3||!prior||prior.done?oldBeat:oldBeat===0?0:oldBeat===1?3:oldBeat+3;
 let record={version:1,revision:3,beat:Math.min(audience.length-1,sceneBeat),done:prior?.done===true};
 let leaving=false,inScene=false,reading=false;
 function save(claim=false){if(leaving)return;if(real){store.save('ladyHall',record,{claim});return;}try{sessionStorage.setItem(previewKey,JSON.stringify(record));}catch{}}
 function render(){
  reading=record.done&&!inScene;
  if(reading)$('hall-objects').removeAttribute('hidden');
  else $('hall-objects').setAttribute('hidden','');
  $('hall-summary').textContent=reading?'Нажми на предмет, чтобы рассмотреть его.':'Двери зала открыты. Внутри уже подали чай.';
  $('hall-start').hidden=real&&record.done;$('hall-start').textContent=record.done?'Пересмотреть сцену':'Войти на поклон';
  $('hall-exit').setAttribute('aria-disabled',String(inScene));
  $('hall-reset').hidden=!reading||!selected;
  frame();
 }
 const cv=window.PT_FIRST_NIGHT.create({
  extra:{audience},titles:{audience:'Утренний поклон'},finishLabels:{audience:'Завершить поклон'},
  onStep(beat){record.beat=beat;save();},onEnd(){record.done=true;record.beat=0;inScene=false;save();render();$('hall-exit').focus();}
 });
 function begin(){
  if(inScene||(real&&record.done))return;
  if(record.done){record={version:1,revision:3,beat:0,done:false};resetCamera();}
  inScene=true;save(true);render();cv.start('audience',record.beat,true);
 }
 const canvas=$('hall-canvas'),spots=[...canvas.querySelectorAll('[data-hall-spot]')];
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 let centerX=448,centerY=252,zoom=1,selected=null,drag=null,mayClick=true,viewW=896,viewH=504;
 function frame(){
  const ratio=canvas.clientWidth/Math.max(1,canvas.clientHeight)||896/504;
  viewW=Math.min(896,504*ratio)/zoom;viewH=Math.min(504,896/ratio)/zoom;
  centerX=clamp(centerX,viewW/2,896-viewW/2);centerY=clamp(centerY,viewH/2,504-viewH/2);
  canvas.setAttribute('viewBox',[centerX-viewW/2,centerY-viewH/2,viewW,viewH].join(' '));
  const canPan=reading&&!selected&&viewW<895;
  canvas.dataset.pan=String(canPan);
  $('hall-pan').hidden=!canPan;
  $('hall-left').disabled=centerX<=viewW/2+2;$('hall-right').disabled=centerX>=896-viewW/2-2;
 }
 new ResizeObserver(frame).observe(canvas);
 function resetCamera(){
  centerX=448;centerY=252;zoom=1;selected=null;
  for(const spot of spots){spot.removeAttribute('data-active');spot.setAttribute('tabindex','0');}
  frame();
 }
 function leaveView(){
  const target=selected;
  resetCamera();render();
  if(target)target.focus({preventScroll:true});
 }
 $('hall-start').onclick=begin;
 const tableText='На каждом столике свой чай и несколько десертов. Чаепитие здесь было обычным утренним делом.';
 const places={
  table:[115,365,1.45,tableText],
  'table-right':[795,365,1.45,tableText],
  window:[56,151,1.33,'За светлой решёткой окна — внутренний сад Чэнцянь-гуна.'],
  dais:[449,215,1.5,'Место старшей жены на одну ступень выше остальных. Перед нею столик с чаем.']
 };
 function inspect(spot){
  if(!reading||selected||!mayClick)return;
  selected=spot;
  const [x,y,k,description]=places[spot.dataset.hallSpot];
  centerX=x;centerY=y;zoom=k;
  spot.dataset.active='true';$('hall-reset').hidden=false;frame();
  $('hall-summary').textContent=description;$('hall-reset').focus({preventScroll:true});
  for(const item of spots){item.setAttribute('tabindex','-1');}
 }
 for(const spot of spots){
  spot.onclick=()=>inspect(spot);
  spot.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();inspect(spot);}};
  spot.onfocus=()=>{if(!reading||selected)return;const x=+spot.dataset.x;
   if(x<centerX-viewW/2+18||x>centerX+viewW/2-18){centerX=x;frame();}
  };
 }
 function pan(direction){if(!reading||selected)return;centerX+=direction*viewW*.50;frame();}
 $('hall-left').onclick=()=>pan(-1);$('hall-right').onclick=()=>pan(1);
 canvas.addEventListener('pointerdown',e=>{
  if(!reading||selected||viewW>=895||e.button!==0)return;
  mayClick=true;drag={id:e.pointerId,x:e.clientX,center:centerX,moved:false};
 });
 canvas.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(!drag.moved&&Math.abs(dx)<9)return;
  if(!drag.moved){drag.moved=true;mayClick=false;canvas.setPointerCapture(e.pointerId);canvas.dataset.dragging='true';}
  centerX=drag.center-dx*viewW/canvas.clientWidth;frame();
 });
 function finishDrag(e){
  if(drag?.id!==e.pointerId)return;
  const moved=drag.moved;drag=null;delete canvas.dataset.dragging;
  if(moved)setTimeout(()=>{mayClick=true;},40);
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,finishDrag);
 addEventListener('keydown',e=>{if(!reading||inScene)return;if(e.key==='Escape'&&selected){e.preventDefault();leaveView();}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pan(e.key==='ArrowLeft'?-1:1);}});
 $('hall-reset').onclick=leaveView;
 const courtyardUrl=real?'../corridor/?resume=1&from=hall&v=hall-fronts-46':'../corridor/?morning-visit=preview&from=hall&v=hall-fronts-46';
 $('hall-exit').href=courtyardUrl;
 $('hall-exit').onclick=e=>{
  e.preventDefault();
  if(inScene)return;
  if(real){
   leaving=true;
   const state=store.read();
   store.save('walk',{...state.walk,x:262,z:-203.6,yaw:Math.PI,pitch:-.037,layer:'ground',label:'Чэнцянь-гун · у южных дверей'},{claim:true});
  }
  location.assign(courtyardUrl);
 };
 addEventListener('pagehide',()=>save());document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
 render();
 if(real&&!record.done)begin();
 else if(real)save(true);
 else if(!explorePreview)cv.prefetch('audience');
})();
