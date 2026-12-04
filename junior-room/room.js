'use strict';
(()=>{
 const $=s=>document.getElementById(s),scene=$('junior-scene'),frame=$('frame'),shot=$('shot'),panel=$('panel');
 const store=window.PTASHKA_PROGRESS,query=new URLSearchParams(location.search),saved=store?.read();
 const entryKey='ptashka-quarters-entry',previewKey='ptashka-quarters-preview-v1';
 const poses=['entry','table','vanity','bedside','bed','wardrobe'];
 const outfits={black:'Чёрное ханфу',night:'Светлая ночная одежда'};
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
 let busy=false,notice='',leaving=false;
 const names={bed:'Кровать',table:'Стол',vanity:'Туалетный столик',wardrobe:'Сундук с одеждой',tea:'Чашка чая'};
 const items=[...document.querySelectorAll('.object')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const framing={
  entry:[1,50,50,0,0,'0deg'],
  table:[1.36,51,67,0,-1,'0deg'],
  vanity:[1.47,69,48,-2,0,'0deg'],
  bedside:[1.23,22,57,1,1,'0deg'],
  bed:[1.32,25,61,1,2,'-4deg'],
  wardrobe:[1.33,86,67,-1,-1,'0deg']
 };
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
  playAnimation('sip',1360,()=>{state.tea='empty';state.servings=Math.min(9999,state.servings+1);notice='Шин Хе отпивает чай. Чашка пуста.';});
 }
 function dress(key){
  if(state.outfit===key||busy)return;
  playAnimation('change',1150,()=>{state.outfit=key;notice=key==='night'?'Шин Хе переоделась в простую ночную одежду.':'Шин Хе снова в чёрном ханфу.';});
 }
 function render(focus=false){
  const pose=state.pose,[z,px,py,dx,dy,lean]=framing[pose],inside=pose!=='entry';
  scene.dataset.pose=pose;scene.dataset.outfit=state.outfit;scene.dataset.tea=state.tea;
  $('outfit-label').textContent=outfits[state.outfit];
  for(const [k,v] of [['zoom',z],['px',px+'%'],['py',py+'%'],['move-x',dx+'%'],['move-y',dy+'%'],['lean',lean]])shot.style.setProperty('--'+k,v);
  for(const el of items)el.setAttribute('tabindex',inside?'-1':'0');
  frame.classList.toggle('is-focused',inside);
  panel.hidden=!inside;$('hint').hidden=inside;
  if(!inside){$('object-name').hidden=true;return;}
  $('object-name').hidden=true;$('actions').replaceChildren();
  const data={
   table:['У стола','Шин Хе садится за низкий стол. На нём простой ужин и чай.'],
   vanity:['У зеркала','Шин Хе садится перед бронзовым зеркалом у восточного окна.'],
   bedside:['У кровати','Под простым пологом тихо. Шин Хе может немного отдохнуть.'],
   bed:['Отдых','Шин Хе ложится. Свет лампы меркнет за пологом.'],
   wardrobe:['Сундук с одеждой','Во дворце ей оставили простую ночную одежду. Чёрное ханфу можно надеть снова.']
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
   for(const [key,name] of Object.entries(outfits))button(name,()=>dress(key),{primary:key!==state.outfit,pressed:state.outfit===key,disabled:busy});
   button('Закрыть сундук',reset,{disabled:busy});
  }
  if(focus)$('action-title').focus({preventScroll:true});
  if(inside&&innerWidth<=680){
   const below=panel.getBoundingClientRect().bottom+12>innerHeight;
   if(below)panel.scrollIntoView({block:'end',behavior:reduce.matches?'instant':'smooth'});
  }
 }
 function choose(id){
  if(state.pose!=='entry')return;
  if(id==='tea'){position('table','Шин Хе садится ближе к чашке.');if(state.tea==='full')sip();}
  else position(id==='bed'?'bedside':id);
 }
 for(const item of items){
  const id=item.dataset.item,describe=()=>{if(state.pose==='entry'){$('object-name').textContent=names[id];$('object-name').hidden=false;}};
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
