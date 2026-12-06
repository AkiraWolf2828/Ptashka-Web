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
 const art=i=>'art/shot-'+String(i).padStart(2,'0')+'.webp';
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
  ['action','У дверей','Стражники на миг преграждают путь. Шин Хе останавливается и ждёт. Они кланяются и отходят в сторону.',art(16),6800]
 ];
 const prior=real?saved?.ladyHall:previewSaved;
 let record={version:1,beat:Math.min(audience.length-1,Number.isSafeInteger(prior?.beat)&&prior.beat>=0?prior.beat:0),done:prior?.done===true};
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
  if(record.done){record={version:1,beat:0,done:false};leaveView();}
  inScene=true;save(true);render();cv.start('audience',record.beat,true);
 }
 function leaveView(){
  reading=false;$('hall-objects').hidden=true;$('hall-reset').hidden=true;
  const canvas=$('hall-canvas');canvas.style.removeProperty('--hall-focus');canvas.style.removeProperty('--hall-zoom');render();
 }
 $('hall-start').onclick=begin;
 $('hall-look').onclick=()=>{
  reading=true;$('hall-objects').hidden=false;$('hall-reset').hidden=false;$('hall-look').hidden=true;
  $('hall-summary').textContent='Осмотри чайный столик, окно или место Леди целомудрия.';
 };
 const places={
  table:['15% 70%','1.65','На каждом столике свой чай и несколько десертов. Чаепитие здесь было обычным утренним делом.'],
  window:['13% 38%','1.5','За светлой решёткой окна — внутренний сад Чэнцянь-гуна.'],
  dais:['51% 37%','1.65','Место старшей жены на одну ступень выше остальных. Перед нею такой же столик с чаем.']
 };
 for(const spot of document.querySelectorAll('[data-hall-spot]'))spot.onclick=()=>{
  const [origin,scale,description]=places[spot.dataset.hallSpot],canvas=$('hall-canvas');
  canvas.style.setProperty('--hall-focus',origin);canvas.style.setProperty('--hall-zoom',scale);
  $('hall-objects').hidden=true;$('hall-summary').textContent=description;$('hall-reset').focus();
 };
 $('hall-reset').onclick=leaveView;
 $('hall-exit').onclick=e=>{
  if(inScene){e.preventDefault();return;}
  if(!real){
   e.preventDefault();let route=false;try{route=sessionStorage.getItem('ptashka-morning-preview-ready')==='1';}catch{}
   if(route)location.assign('../corridor/?morning-visit=preview&from=hall');
   else location.assign('../junior-room/?morning-visit=preview&replay=1');
   return;
  }
  e.preventDefault();leaving=true;
  const state=store.read();
  store.save('walk',{...state.walk,x:262,z:-203.6,yaw:Math.PI,pitch:-.037,layer:'ground',label:'Чэнцянь-гун · у южных дверей'},{claim:true});
  location.assign('../corridor/?resume=1&from=hall');
 };
 addEventListener('pagehide',()=>save());document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
 render();
 if(real&&!record.done)begin();
 else if(real){save(true);$('hall-summary').textContent='Ты снова в зале Леди целомудрия.';}
 else cv.prefetch('audience');
})();
