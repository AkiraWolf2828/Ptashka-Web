'use strict';
(()=>{
 const $=s=>document.getElementById(s),scene=$('junior-scene'),frame=$('frame'),shot=$('shot'),panel=$('panel');
 const store=window.PTASHKA_PROGRESS,query=new URLSearchParams(location.search),saved=store?.read();
 const entryKey='ptashka-quarters-entry',previewKey='ptashka-quarters-preview-v1';
 const poses=['entry','table','vanity','bedside','bed','wardrobe'];
 const outfits={black:'Чёрное ханфу',night:'Белое платье'};
 let ticket=false,previewSaved=null;
 try{
  ticket=sessionStorage.getItem(entryKey)==='1';
  if(query.get('from')==='corridor')sessionStorage.removeItem(entryKey);
  previewSaved=JSON.parse(sessionStorage.getItem(previewKey)||'null');
 }catch{}
 const playing=query.get('preview')!=='1'&&((query.get('from')==='corridor'&&ticket)||saved?.active==='quarters');
 const initial=playing?saved?.quarters:previewSaved;
 const count=n=>Number.isSafeInteger(n)&&n>=0?Math.min(n,9999):0;
 let state={
  version:1,pose:poses.includes(initial?.pose)?initial.pose:'entry',
  outfit:Object.hasOwn(outfits,initial?.outfit)?initial.outfit:'black',tea:initial?.tea==='empty'?'empty':'full',
  servings:count(initial?.servings),rests:count(initial?.rests),groomed:initial?.groomed===true
 };
 if(playing&&query.has('from')){
  query.delete('from');history.replaceState(null,'',location.pathname+(query.size?'?'+query:''));
  state={...state,pose:'entry'};
 }
 let busy=false,notice='',leaving=false,previewOutfit=state.outfit;
 const names={bed:'Кровать',table:'Стол',vanity:'Туалетный столик',wardrobe:'Сундук с одеждой',tea:'Чашка чая',door:'К двери'};
 const items=[...document.querySelectorAll('.object')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const cameraFor={entry:'entry',table:'table',vanity:'vanity',bedside:'bed',bed:'bed',wardrobe:'entry'};
 const original=Object.fromEntries(items.map(el=>[el.dataset.item,el.getAttribute('d')]));
 // The same physical object needs a separate silhouette in every view.
 const contours={
  entry:original,
  table:{
   bed:'M0 475H300L324 454 377 441 382 696 345 735 252 741 231 759 0 801Z',
   vanity:'M602 498L669 492 679 404 687 364 711 332 751 316 792 323 820 351 840 384 846 492 954 506 957 521 949 730 910 770 895 776 760 776 727 756 723 735 617 728 601 513Z',
   wardrobe:'M1105 617L1163 604 1196 578 1262 564 1363 574 1428 586 1470 612 1536 641 1536 843 1520 882 1436 911 1395 923 1127 805 1105 813Z',
   tea:'M675 858Q730 831 790 845Q802 849 793 868L786 919Q774 948 743 950Q707 951 692 934L676 886Z'
  },
  vanity:{
   door:'M0 124L56 121 173 166 171 573 92 619 90 712 0 757Z',
   table:'M91 622L303 555 414 548 540 559 607 573 604 600 585 666 595 812 572 824 544 813 513 794 510 920 487 937 445 926 438 805 381 809 384 874 372 921 325 930 285 936 288 979 124 969 120 933 101 928 111 671 92 647Z',
   bed:'M515 435L551 427 622 509 786 497 851 480 904 455 971 445 1038 463 1073 423 1124 419 1124 644 1077 676 1021 654 817 652 783 689 745 693 725 652 601 674Z',
   tea:'M410 580Q438 571 466 579L471 585 465 609Q445 631 426 620L414 605Z'
  },
  bed:{
   vanity:'M483 465L545 457 550 384 560 343 588 312 620 299 652 313 669 343 677 438 728 437 766 456 766 677 741 698 624 694 598 691 501 689Z',
   wardrobe:'M870 527L909 518 935 493 1005 491 1045 500 1095 510 1132 534 1124 563 1070 581 1074 666 1008 671 873 659Z',
   table:'M1056 569L1179 537 1536 538V883L1464 961 1374 974 1303 939 1291 849 1243 818 1237 792 1123 879 1073 891 1064 866 1068 603Z',
   tea:'M1184 511Q1206 502 1233 511L1234 521 1225 539Q1214 556 1194 545L1185 530Z'
  }
 };
 const steamOffset={entry:[0,0],table:[-151,251],vanity:[-445,-9],bed:[323,-78]};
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
 function sip(){
  if(state.tea!=='full'||busy)return;
  playAnimation('sip',1770,()=>{state.tea='empty';state.servings=Math.min(9999,state.servings+1);notice='Шин Хе отпивает чай. Чашка пуста.';});
 }
 function dress(key){
  if(state.outfit===key||busy)return;
  playAnimation('change',1150,()=>{state.outfit=key;notice=key==='night'?'Шин Хе надела белое платье.':'Шин Хе снова в чёрном ханфу.';});
 }
 function render(focus=false){
  const pose=state.pose,camera=cameraFor[pose],inside=pose!=='entry';
  scene.dataset.pose=pose;scene.dataset.outfit=state.outfit;scene.dataset.tea=state.tea;frame.dataset.camera=camera;
  const [steamX,steamY]=steamOffset[camera];$('steam-origin').setAttribute('transform',`translate(${steamX} ${steamY})`);
  $('outfit-label').textContent=outfits[state.outfit];
  for(const el of items){
   const path=contours[camera][el.dataset.item]||'';
   el.setAttribute('d',path);el.setAttribute('tabindex',path&&!busy?'0':'-1');el.setAttribute('aria-hidden',String(!path||busy));
  }
  panel.hidden=!inside;$('hint').hidden=inside;
  const fitting=$('fitting');fitting.hidden=pose!=='wardrobe';
  if(pose==='wardrobe'){
   fitting.dataset.dress=previewOutfit;
   const look=outfits[previewOutfit];
   fitting.querySelector('[role=img]').setAttribute('aria-label','Шин Хе: '+look+' в полный рост');
   $('fitting-caption').textContent=look+(previewOutfit===state.outfit?' · на Шин Хе':' · примерка');
  }
  if(!inside){$('object-name').hidden=true;return;}
  $('object-name').hidden=true;$('actions').replaceChildren();$('move-actions').replaceChildren();
  const data={
   table:['У стола','Шин Хе садится за низкий стол. На нём простой ужин и чай.'],
   vanity:['У зеркала','Шин Хе садится перед бронзовым зеркалом у восточного окна.'],
   bedside:['У кровати','Под простым пологом тихо. Шин Хе может немного отдохнуть.'],
   bed:['Отдых','Шин Хе ложится. Свет лампы меркнет за пологом.'],
   wardrobe:['Сундук с одеждой','Выбери наряд для примерки. Пока не нажмёшь «Надеть», одежда Шин Хе не изменится.']
  }[pose];
  $('action-kicker').textContent=pose==='table'?'УЖИН':pose==='wardrobe'?'ОДЕЖДА':'ПОКОИ';
  $('action-title').textContent=data[0];$('action-copy').textContent=notice||data[1];
  if(pose==='table'){
   if(state.tea==='full')button(busy?'Шин Хе пьёт чай…':'Выпить чай',sip,{primary:true,disabled:busy});
   else button('Налить ещё чая',()=>{state.tea='full';notice='Шин Хе снова наполняет чашку.';save();render(true);},{primary:true,disabled:busy});
   button('Встать',reset,{disabled:busy});
  }else if(pose==='vanity'){
   button('Поправить волосы',()=>{state.groomed=true;notice='Шин Хе поправляет выбившуюся прядь и проверяет заколку.';save();render(true);},{primary:true,disabled:busy});
   button('Встать',reset,{disabled:busy});
  }else if(pose==='bedside'){
   button('Лечь отдыхать',()=>{state.rests=Math.min(9999,state.rests+1);position('bed');},{primary:true});
   button('Отойти',reset);
  }else if(pose==='bed')button('Встать',reset,{primary:true});
  else{
   for(const [key,name] of Object.entries(outfits))button(name,()=>{previewOutfit=key;notice='';render(false);},{pressed:previewOutfit===key,disabled:busy});
   if(previewOutfit!==state.outfit)button('Надеть',()=>dress(previewOutfit),{primary:true,disabled:busy});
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
  if(inside&&innerWidth<=680){
   const below=panel.getBoundingClientRect().bottom+12>innerHeight;
   if(below)panel.scrollIntoView({block:'end',behavior:reduce.matches?'instant':'smooth'});
  }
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
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.pose!=='entry'&&!busy){e.preventDefault();reset();}});
 $('exit-room').onclick=e=>{
  if(!playing)return;
  e.preventDefault();
  leaving=true;
  const current=store.read(),walk=current.walk;
  const landing={x:254.48,z:-105.65,yaw:Math.PI,pitch:-.03,label:'Общая галерея младших наложниц'};
  store.save('walk',{...walk,...landing},{claim:true});
  location.assign('../corridor/?resume=1&from=quarters');
 };
 if(!playing&&!saved?.walk){$('exit-room').href='../';$('exit-room').textContent='К началу игры';}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
 addEventListener('pagehide',()=>save());
 save(true);render();
})();
