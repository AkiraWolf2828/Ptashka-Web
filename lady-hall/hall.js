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
 const lady='Леди целомудрия',shin='Шин Хе';
 const audience=[
  ['action','У дверей Чэнцянь-гуна','Двери открываются. Шин Хе переступает порог в пудрово-розовом платье.',art(2),5200],
  ['action','Церемониальный зал','Восемь старших жён уже за чаем. В глубине зала, на ступень выше остальных, сидит Леди целомудрия.',art(3),6000],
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
 const sceneBeat=prior?.revision!==2&&storedBeat>=15&&storedBeat<=16?storedBeat+2:storedBeat;
 let record={version:1,revision:2,beat:Math.min(audience.length-1,sceneBeat),done:prior?.done===true};
 let leaving=false,inScene=false,reading=false;
 function save(claim=false){if(leaving)return;if(real){store.save('ladyHall',record,{claim});return;}try{sessionStorage.setItem(previewKey,JSON.stringify(record));}catch{}}
 function render(){
  $('hall-summary').textContent=record.done?'Шин Хе покинула церемониальный зал.':'Двери зала открыты. Внутри уже подали чай.';
  $('hall-start').hidden=real&&record.done;$('hall-start').textContent=record.done?'Пересмотреть сцену':'Войти на поклон';
  $('hall-exit').setAttribute('aria-disabled',String(inScene));
  $('hall-look').hidden=!record.done||reading;
 }
 const cv=window.PT_FIRST_NIGHT.create({
  extra:{audience},titles:{audience:'Утренний поклон'},finishLabels:{audience:'Завершить поклон'},
  onStep(beat){record.beat=beat;save();},onEnd(){record.done=true;record.beat=0;inScene=false;save();render();$('hall-exit').focus();}
 });
 function begin(){
  if(inScene||(real&&record.done))return;
  if(record.done){record={version:1,revision:2,beat:0,done:false};leaveView();}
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
  reading=false;$('hall-objects').setAttribute('hidden','');$('hall-reset').hidden=true;
  resetCamera();render();
 }
 $('hall-start').onclick=begin;
 $('hall-look').onclick=()=>{
  reading=true;$('hall-objects').removeAttribute('hidden');$('hall-reset').hidden=false;$('hall-look').hidden=true;
  resetCamera();
  $('hall-summary').textContent=viewW<895?'Проведи по залу в сторону и нажми на предмет.':'Наведи курсор на столик, окно или место Леди целомудрия.';
 };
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
  spot.dataset.active='true';frame();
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
 addEventListener('keydown',e=>{if(!reading||inScene)return;if(e.key==='Escape'){e.preventDefault();leaveView();}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pan(e.key==='ArrowLeft'?-1:1);}});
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
 else if(real){save(true);$('hall-summary').textContent='Ты снова в зале Леди целомудрия.';}
 else if(explorePreview)$('hall-look').click();
 else cv.prefetch('audience');
})();
