'use strict';
(() => {
const $=id=>document.getElementById(id);
const art={};
// Standalone masters: only the current and upcoming shots are decoded.
const hdBackgrounds=new Set(["anxiety","court","dinner","doors","embrace","hall","openBowl","openComfort","openConcern","openDoubt","openKneel","openOrder","openOutburst","openPatrol","openReturn","openTorch","openUnease","openYear","throne"]);
const sources=[
 ['dinner-art-v1.js',()=>typeof PROLOGUE_DINNER_ART==='object'?PROLOGUE_DINNER_ART:null],
 ['emotion-art-v1.js',()=>typeof PROLOGUE_EMOTION_ART==='object'?PROLOGUE_EMOTION_ART:null],
 ['prologue-art.js',()=>typeof PROLOGUE_ART==='object'?PROLOGUE_ART:null]
];
function adopt(get){
 const data=get();if(!data)return false;for(const [key,asset] of Object.entries(data))art[key]=hdBackgrounds.has(key)?'art-hd/'+key+'.webp':asset;
 return true;
}
// Every shot in the opening pack has a standalone export.
for(const key of hdBackgrounds)if(key.startsWith('open'))art[key]='art-hd/'+key+'.webp';
function fetchArt([path,get],retry=false){
 if(adopt(get))return Promise.resolve(true);
 return new Promise(resolve=>{
  const tag=document.createElement('script');
  tag.src=path+(retry?'?retry='+Date.now():'?v=20261204');tag.async=true;
  const done=()=>{tag.onload=tag.onerror=null;const ok=adopt(get);
   if(!ok&&!retry){tag.remove();resolve(fetchArt([path,get],true));}else resolve(ok);
  };
  tag.onload=tag.onerror=done;document.head.append(tag);
 });
}
const warmed=new Map();
function hintImages(i,limit=4){
 for(const shot of shots.slice(i,i+limit))for(const k of [shot.bg,...shot.actors.map(x=>x.image)]){
  if(!art[k]||warmed.has(k))continue;
  const im=new Image();im.src=art[k];warmed.set(k,im);
 }
 while(warmed.size>13)warmed.delete(warmed.keys().next().value);
}
const back=$('back'), cast=$('cast'), scene=$('frame'), title=$('film-title'), captions=$('captions');
const pause=$('pause'), skip=$('skip'), end=$('end'), progress=document.querySelector('#progress i');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const PA='Канцлер Пак', KA='Ка Мин';
const p=(image,x,h,motion='hold',bottom=0)=>({image,x,h,motion,bottom});
const shots=[
 {"d":4,"bg":"openOutburst","actors":[],"opening":true,"who":"Шин Хе","line":"Да ни в жизни! Даже не пытайся меня уговорить! Нет!"},
 {"d":4,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"А я не уговариваю! Я приказываю тебе!"},
 {"d":4,"bg":"openYear","actors":[],"opening":true,"who":"Шин Хе","line":"Отец! Ну дай мне ещё год! Всего год!"},
 {"d":5,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Я давал тебе его уже! Неужели ты не наскакалась до сих пор?!"},
 {"d":7,"bg":"openOutburst","actors":[],"opening":true,"who":"Шин Хе","line":"Да! Мне мало! Через неделю ребята идут за границу, и без меня?! Они же провалятся там без меня!"},
 {"d":6,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Ты девушка! Ты должна детей рожать, а не головы рубить! Тем более это тоже задание!"},
 {"d":4,"bg":"openYear","actors":[],"opening":true,"who":"Шин Хе","line":"Ну отец! Ну неужели у нас нет никого лучше меня?"},
 {"d":9,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Да нету! Шин Хе, ты лучше всех подходишь для этого. Ты прекрасно знаешь, что готовится переворот во дворце и мы до сих пор не знаем, кто это. Так?"},
 {"d":3,"bg":"openDoubt","actors":[],"opening":true,"who":"Шин Хе","line":"Так…"},
 {"d":10,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Ты обязана быть рядом с Его Величеством. Наша семья испокон веков верно служила и его деду, его отцу и ему самому! Ты знаешь, что это твой долг, ты должна…"},
 {"d":5,"bg":"openOutburst","actors":[],"opening":true,"who":"Шин Хе","line":"Отец! Умоляю тебя, хотя бы не надо меня убивать очередной лекцией…"},
 {"d":5,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"А что, разве я что-то не так говорю? Ты никогда меня не слушаешь!"},
 {"d":7,"bg":"openDoubt","actors":[],"opening":true,"who":"Шин Хе","line":"Ну конечно! Пф… А если провалюсь? Если я ему не понравлюсь? Мне придётся жить в змеином гнезде!"},
 {"d":8,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Куница, чтобы поймать и убить змею, нередко залезает в самые глубокие и скрытые тоннели змеиных нор, чтобы найти там свой ужин…"},
 {"d":4,"bg":"openDoubt","actors":[],"opening":true,"who":"Шин Хе","line":"Да, я поняла тебя. Но ты ведь правда не бросишь меня?"},
 {"d":7,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Нет. Но посещать тебя тоже не смогу. Если чиновники признают, что ты моя дочь, моя любимая старшая дочь…"},
 {"d":9,"bg":"openOrder","actors":[],"opening":true,"who":"Канцлер Пак","line":"Они сразу начнут осторожничать и попытаются убрать тебя… А пока у тебя будут из соперников лишь наложницы, которым всё никак неймётся…"},
 {"d":2,"bg":"openDoubt","actors":[],"opening":true,"line":""},
 {"d":8,"bg":"openReturn","actors":[],"opening":true,"dip":true,"line":"Шин Хе вернулась из похода на сутки раньше императорского войска. Наутро оно войдёт в столицу и объявит о победе."},
 {"d":8,"bg":"openBowl","actors":[],"opening":true,"line":"Она побывала по обе стороны поля боя. Её задачей было остаться неизвестной. Теперь, за ужином, она теряет нить разговора."},
 {"d":6,"bg":"openConcern","actors":[],"opening":true,"dip":true,"who":"Канцлер Пак","line":"Что тебя так сильно беспокоит? Обычно, когда возвращаешься домой, ты весёлая и активная."},
 {"d":7,"bg":"openConcern","actors":[],"opening":true,"who":"Канцлер Пак","line":"Почему твой разум где-то далеко от нашей беседы? Тебя настолько беспокоит встреча с императором?"},
 {"d":3,"bg":"openUnease","actors":[],"opening":true,"who":"Шин Хе","line":"Нет, отец… Я… Не поэтому…"},
 {"d":5,"bg":"openConcern","actors":[],"opening":true,"who":"Канцлер Пак","line":"Тогда скажи мне. Я должен знать, что у моего ребёнка на душе."},
 {"d":5,"bg":"openKneel","actors":[],"opening":true,"who":"Шин Хе","line":"Отец… Я… Я всё испортила! Я не выполнила ваше поручение должным образом!"},
 {"d":8,"bg":"openPatrol","actors":[],"opening":true,"dip":true,"who":"Шин Хе","line":"Я раскрыла себя! Меня видели и могли узнать. На переходе границы патруль, охранявший лагерь наших войск, остановил наш отряд…"},
 {"d":7,"bg":"openTorch","actors":[],"opening":true,"who":"Шин Хе","line":"Я не скрыла лица и открыто говорила… Нам пришлось прорываться с боем, чтобы не раскрыть себя!"},
 {"d":6,"bg":"openKneel","actors":[],"opening":true,"dip":true,"who":"Шин Хе","line":"Отец… Мне так стыдно… Никто из них не умер и каждый может узнать по возвращении…"},
 {"d":3,"bg":"openComfort","actors":[],"opening":true,"line":""},
 {"d":9,"bg":"openComfort","actors":[],"opening":true,"who":"Канцлер Пак","line":"Ты всегда была моей маленькой героиней. Уверен, в патруле были лишь рядовые и вероятность увидеться тебе с ними ещё раз очень мала."},
 {"d":4,"bg":"openComfort","actors":[],"opening":true,"who":"Канцлер Пак","line":"Отпусти и не переживай, во дворце тебя не узнают."},
 {d:7,bg:'embrace',actors:[],line:'Шин Хе обнимает отца и шёпотом благодарит его за прощение.'},
 {d:7,bg:'dinner',focus:'father',actors:[],line:'Отец уговаривает её доесть и расспрашивает о том, что она видела на поле боя. Закончив ужин, Шин Хе кланяется ему.'},
 {d:7,bg:'dinner',focus:'father',actors:[],who:PA,line:'Шин Хе, прошу тебя, не забудь. Одень своё самое лучшее платье. Ты должна быть самой красивой!'},
 {d:7,bg:'dinner',focus:'daughter',actors:[],who:'Шин Хе',line:'Отец. Если я красивая, то мою красоту и в обносках не скрыть!'},
 {d:5,bg:'dinner',focus:'wide',actors:[],line:'Она улыбается. Пак хмурится, но только машет рукой: знает, что дочь всё равно сделает по-своему.'},
 {d:7,bg:'court',actors:[],line:'Накануне. Шин Хе задерживается во внутреннем дворе. Над крышей падает звезда.'},
 {d:7,bg:'court',actors:[],who:'Шин Хе · про себя',line:'Мира и безопасности близким. Завтра она уйдёт во дворец, а друзья ещё ничего не знают.'},
 {d:7,bg:'doors',actors:[p('shinVeiled',60,88,'arrive',-5)],line:'Северный вход. Чёрное ханфу вместо нарядного платья, любимая заколка и катана на поясе. Она готовилась к встрече как воин, не как невеста.'},
 {d:7,bg:'doors',actors:[p('shinVeiled',62,93,'hold',-8)],line:'У стражи отец отстоял её право оставить меч. Теперь он велит ждать у последних дверей и входит первым.'},
 {d:6,bg:'anxiety',actors:[],line:'Евнух и две служанки молчат. Под вуалью видны только глаза. Правая рука Шин Хе медленно сжимается в кулак.'},
 {d:6,bg:'hall',door:true,imperial:['write','listen',1400],actors:[p('pakBow',40,74,'arrive',-5)],who:PA,line:'Ваше Величество.'},
 {d:8,bg:'hall',imperial:['listen','write',3200],actors:[p('pakFirst',38,81,'offer',-7)],who:PA,line:'Первый свиток — доклад о победе. Почести получат генералы и офицеры, вернувшие гарнизоны в столицу.'},
 {d:8,bg:'throne',actors:[p('kaWrite',62,60,'hold',5),p('pakSecond',24,82,'offer',-8)],who:PA,line:'Но я хотел бы отметить работу ещё одного человека. Его имени нет ни в одном из списков в ваших руках.'},
 {d:8,bg:'hall',imperial:['write','listen',2200],actors:[p('pakSecond',38,82,'offer',-8)],who:PA,line:'Под его руководством добыли разведданные и карты, уничтожили склады и передали противнику ложные сведения. За него я готов поручиться головой.'},
 {d:7,bg:'hall',imperial:['listen','guard',2600],actors:[p('pakSecond',34,78,'hold',-8),p('shinVeiled',66,77,'arrive',-5)],who:PA,line:'Позвольте представить вам мою дочь. Единственную дочь, Пак Шин Хе.'},
 {d:7,bg:'hall',imperial:['guard','listen',2400],actors:[p('pakFirst',33,80,'hold',-8),p('shinKneel',64,63,'lower',-7)],line:'Она ждёт, пока двери за спиной закроются, останавливается на одном уровне с отцом и опускается на колено. Левая рука остаётся на рукояти.'},
 {d:8,bg:'hall',imperial:['listen'],actors:[p('pakSecond',31,83,'offer',-8),p('shinKneel',64,63,'hold',-7)],who:PA,line:'Она владеет мечом и луком, обучена каллиграфии, музыке и манерам. Я хотел бы, чтобы она сопровождала вас лично и оберегала как телохранитель.'},
 {d:9,bg:'hall',imperial:['listen','guard',2200],actors:[p('pakBow',32,82,'hold',-8),p('shinKneel',64,63,'hold',-7)],who:PA,line:'Примите её под своё крыло. Пусть это будет моей первой просьбой: примите как свою жену и не дайте злым языкам опорочить её имя.'},
 {d:6,bg:'throne',actors:[{...p('kaListen',53,69,'hold',1),hideAt:2200},{...p('kaGuard',53,69,'reveal',1),after:2050}],line:''},
 {d:7,bg:'hall',imperial:['guard'],actors:[p('shinKneel',55,94,'hold',-20)],line:'Правая ладонь, свободно свисающая с колена, чуть подрагивает. Ребро под повязками внезапно даёт о себе знать.'},
 {d:8,bg:'hall',imperial:['guard','listen',3900],actors:[{...p('shinKneel',55,91,'hold',-20),hideAt:1700},{...p('shinReveal',55,91,'reveal',-20),after:1550}],line:'Шин Хе снимает вуаль. Поднимает глаза и едва улыбается.'},
 {d:7,bg:'throne',actors:[p('kaListen',53,76,'hold',-3)],who:'Ка Мин · про себя',line:'Она не отводит взгляда. Вызов это или страх, который ей удаётся скрыть?'},
 {d:6,bg:'throne',actors:[p('kaGuard',54,69,'hold',1)],who:KA,line:'Это покажется странным и подозрительным.'},
 {d:8,bg:'throne',actors:[p('kaListen',53,71,'hold',1)],who:KA,line:'Пусть она останется при дворце. Я обещаю, что никто не причинит ей вреда. Девушка будет под моей защитой.'},
 {d:6,bg:'hall',imperial:['listen'],actors:[p('pakFirst',34,76,'hold',-9),p('shinSword',63,66,'lower',-9)],who:KA,line:'Отведите её в её покои. Пусть отдохнёт с дороги.'},
 {d:6,bg:'hall',imperial:['listen','guard',3700],actors:[p('shinSword',55,79,'leave',-12)],line:'Она кладёт катану к его ногам, низко кланяется и молча разворачивается на пятке.'},
 {d:10,bg:'hall',imperial:['guard'],actors:[p('pakBow',42,82,'hold',-9)],who:PA,line:'Я всегда был искренен с вами, мой господин. Простите, если моя просьба была слишком большой. Просто позвольте мне защитить её.'},
 {d:5,bg:'hall',imperial:['listen'],actors:[p('pakReach',56,60,'leave',-5)],line:'Пак подбирает её катану. Слуги закрывают двери.'},
 {d:7,bg:'throne',actors:[p('kaGuard',52,69,'hold',1)],who:'Ка Мин · про себя',line:'Он обещал защиту. Но прежде чем довериться ей, хотел узнать, сможет ли она стать его глазами там, куда не добираются даже верные слуги.'},
];
const starts=shots.map((x,i)=>shots.slice(0,i).reduce((a,b)=>a+b.d,0)*1000),total=shots.reduce((a,b)=>a+b.d,0)*1000;
let elapsed=0,stamp=null,playing=false,finished=false,index=-1,frame=0,anims=[],widePose=null;
const progressStore=window.PTASHKA_PROGRESS;
let prologueClaimed=false,status='playing',lastStored=-1000;
function saveFilm(claim=false){
 if(!claim&&!prologueClaimed)return;
 const time=Math.max(0,Math.min(total,elapsed));
 if(progressStore?.save('prologue',{time:Math.floor(time),status,watched:Math.floor(time)},{claim})){
  prologueClaimed=true;lastStored=time;
 }
}
function atTime(ms){
 let i=0;
 while(i+1<shots.length&&ms>=starts[i+1])i++;
 return i;
}
function stopAnims(){for(const a of anims)a.cancel();anims=[];}
function animate(el,frames,opts){
 if(!el.animate)return;
 const a=el.animate(frames,{fill:'both',...opts});anims.push(a);return a;
}
function actor(spec,d){
 if(!art[spec.image])return;
 const image=document.createElement('img');image.className='actor '+(spec.image.startsWith('ka')?'ka':spec.image.startsWith('pak')?'pak':'shin');
 image.alt='';image.src=art[spec.image];image.style.setProperty('--x',spec.x+'%');image.style.setProperty('--h',spec.h+'%');image.style.setProperty('--bottom',spec.bottom+'%');
 cast.append(image);
 const tracks={
   arrive:[{transform:'translate(-8vw, 2%) scale(.91)',opacity:0},{transform:'translate(-3vw, 0) scale(.96)',opacity:1,offset:.55},{transform:'none',opacity:1}],
   offer:[{transform:'translate(-.6vw, 0) rotate(-1.7deg)'},{transform:'translate(.5vw, .5%) rotate(.5deg)'},{transform:'none'}],
   lower:[{transform:'translateY(-5%)',opacity:0},{transform:'none',opacity:1}],
   reveal:[{opacity:0,transform:'translateY(1%)'},{opacity:1,transform:'none'}],
   leave:[{opacity:1,transform:'none'},{opacity:1,transform:'translateX(-1vw)',offset:.65},{opacity:0,transform:'translateX(-10vw)'}],
   hold:[{transform:'none'},{transform:'translateY(-.32%)'},{transform:'none'}],
 };
 if(reduce.matches){
   if(spec.after)animate(image,[{opacity:0},{opacity:1}],{duration:1,delay:spec.after});
   if(spec.hideAt)animate(image,[{opacity:1},{opacity:0}],{duration:1,delay:spec.hideAt});
   return;
 }
 const duration=spec.motion==='leave'?d*1000:spec.motion==='hold'?d*1000:spec.motion==='arrive'?Math.min(2400,d*700):Math.min(1100,d*1000);
 animate(image,tracks[spec.motion],{duration,delay:spec.after||0,easing:'ease-in-out'});
 if(spec.hideAt)animate(image,[{opacity:1},{opacity:0}],{duration:160,delay:spec.hideAt});
}
// Coordinates match the exact wide artwork used in the interactive cabinet.
function mountHall(shot){
 const svg=(tag,attrs={})=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
 const stage=svg('svg',{viewBox:'0 0 836 470.5',preserveAspectRatio:'xMidYMid slice',class:'prologue-hall-layers','aria-hidden':'true'});
 const img=(x,y,width,height,href,more={})=>svg('image',{x,y,width,height,href,preserveAspectRatio:'none',...more});
 const defs=svg('defs'),mask=svg('mask',{id:'film-ka-clean',maskUnits:'userSpaceOnUse',x:437.5,y:102.5,width:142.5,height:107.5});
 const blur=svg('filter',{id:'film-clean-soft',x:'-20%',y:'-20%',width:'140%',height:'140%'});
 blur.append(svg('feGaussianBlur',{stdDeviation:1.55}));defs.append(blur);
 mask.append(svg('path',{d:'M462 204 Q460 194 476 177 Q483 167 494 161 L501 151 L501 137 Q501 125 508 122 L522 122 Q528 126 527 142 L528 154 Q529 158 538 164 Q545 170 552 185 Q557 193 555 204 Z',fill:'#fff',filter:'url(#film-clean-soft)'}));defs.append(mask);stage.append(defs);
 stage.append(img(0,0,836,470.5,art.hall),img(437.5,102.5,142.5,107.5,art.throne,{mask:'url(#film-ka-clean)'}));
 const poses={};
 for(const [k,id] of Object.entries({write:'kaWrite',listen:'kaListen',guard:'kaGuard'})){
   poses[k]=img(467,123,84,79,art[id],{class:'wide-ka-pose',opacity:0});stage.append(poses[k]);
 }
 stage.append(img(456,198.5,110,12,art.kaDeskFront));
 back.append(stage);
 let active='';
 function show(k){
   if(active===k||!poses[k])return;
   active=k;stage.dataset.kaPose=k;
   for(const [n,el] of Object.entries(poses))el.setAttribute('opacity',Number(n===k));
 }
 const cues=shot.imperial||['write'];
 show(cues[0]);
 return age=>show(cues[1]&&age>=cues[2]?cues[1]:cues[0]);
}

function render(i){
 stopAnims();index=i;
 const shot=shots[i],duration=shot.d*1000;scene.dataset.shot=String(i);
 back.replaceChildren();back.className=shot.bg;back.dataset.focus=shot.focus||'';back.dataset.opening=shot.opening?'true':'';
 const picture=art[shot.bg]||(shot.opening?art.openOutburst:art.dinner||art.doors);
 const layered=shot.bg==='hall'&&['hall','throne','kaDeskFront','kaWrite','kaGuard','kaListen'].every(k=>art[k]);
 back.style.backgroundImage=layered||!picture?'none':'url("'+picture+'")';widePose=layered?mountHall(shot):null;
 hintImages(i);
 cast.replaceChildren();title.replaceChildren();
 if(shot.title){
   const small=document.createElement('small');small.textContent=shot.eyebrow;
   const line=document.createElement('strong');line.textContent=shot.title;
   title.append(small,line);
   if(!reduce.matches)animate(title,[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.76},{opacity:0}],{duration});
 }
 $('speaker').textContent=shot.who||'';$('subtitle').textContent=shot.line||'';
 for(const item of shot.actors)actor(item,shot.d);
 if(shot.door&&art.doors&&!reduce.matches){
   for(const [side,clip,dir] of [['left','inset(0 50% 0 0)',-1],['right','inset(0 0 0 50%)',1]]){
     const layer=document.createElement('div');Object.assign(layer.style,{position:'absolute',inset:'0',clipPath:clip,backgroundImage:'url("'+art.doors+'")',backgroundSize:'cover',backgroundPosition:'center',zIndex:'3',filter:'brightness(.73)'});
     layer.dataset.door=side;cast.append(layer);animate(layer,[{transform:'none'},{transform:'translateX('+(dir*55)+'%)'}],{duration:1650,easing:'ease-in'});
   }
 }
 if(shot.opening&&!reduce.matches){
   const range=shot.bg==='openReturn'?1.06:1.04;
   animate(back,[{transform:'scale(1.015)'},{transform:'scale('+range+')'}],{duration,easing:'ease-out'});
   if(shot.dip)animate($('curtain'),[{opacity:.64},{opacity:0}],{duration:480});
 }else if(!reduce.matches){
   const close=shot.focus==='father'||shot.focus==='daughter';
   animate(back,[{transform:close?'scale(1.18)':'scale(1.015)'},{transform:close?'scale(1.22)':'scale(1.065) translateX('+(i%2?.6:-.6)+'%)'}],{duration,easing:'ease-out'});
   animate($('curtain'),[{opacity:.85},{opacity:0,offset:Math.min(.25,420/duration)},{opacity:0,offset:Math.max(.75,1-320/duration)},{opacity:i===shots.length-1?1:.42}],{duration});
 }
}
function tick(now){
 frame=0;if(!playing||finished||document.hidden){stamp=null;return;}
 if(stamp!==null)elapsed+=now-stamp;
 stamp=now;
 if(elapsed>=total){elapsed=total;finish('complete');return;}
 if(elapsed-lastStored>=1000)saveFilm();
 let i=index;
 while(i+1<shots.length&&elapsed>=starts[i+1])i++;
 if(i!==index)render(i);
 if(widePose)widePose(elapsed-starts[i]);
 progress.style.transform='scaleX('+(elapsed/total)+')';
 frame=requestAnimationFrame(tick);
}
function resume(){
 if(finished||playing)return;
 playing=true;stamp=null;pause.textContent='Пауза';
 for(const a of anims)a.play();
 if(!frame)frame=requestAnimationFrame(tick);
}
function suspend(){
 playing=false;stamp=null;cancelAnimationFrame(frame);frame=0;
 for(const a of anims)a.pause();
 pause.textContent='Продолжить';
}
function finish(result='complete',claim=false){
 if(finished)return;
 const transfer=[pause,skip,captions].includes(document.activeElement);
 suspend();stopAnims();finished=true;status=result;captions.hidden=true;$('bar').hidden=true;end.hidden=false;
 saveFilm(claim);
 if(transfer)$('replay').focus({preventScroll:true});
}
function begin(milliseconds=0){
 finished=false;status='playing';elapsed=Math.max(0,Math.min(total-1,milliseconds));index=-1;
 progress.style.transform='scaleX('+(elapsed/total)+')';end.hidden=true;captions.hidden=false;$('bar').hidden=false;pause.disabled=false;
 const i=atTime(elapsed);render(i);const age=elapsed-starts[i];
 for(const a of anims)if(age>0)a.currentTime=age;
 if(widePose)widePose(age);
 resume();
}
pause.onclick=()=>{if(playing){suspend();saveFilm();}else resume();};
skip.onclick=()=>finish('skipped');
$('replay').onclick=()=>{
 if(!art.openOutburst){end.hidden=true;scene.hidden=true;welcome.hidden=false;requested=false;openFilm(null);return;}
 begin();saveFilm(true);pause.focus({preventScroll:true});
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){saveFilm();stamp=null;cancelAnimationFrame(frame);frame=0;if(playing)for(const a of anims)a.pause();}
 else if(playing&&!finished){for(const a of anims)a.play();if(!frame)frame=requestAnimationFrame(tick);}
});
addEventListener('pagehide',()=>saveFilm());

// The author link opts this browser in; it does not change the story save.
const authorURL=new URL(location.href);
if(authorURL.searchParams.get('author')==='1'&&progressStore?.setAuthor?.(true)){
 authorURL.searchParams.delete('author');
 history.replaceState(history.state,'',authorURL);
}
const restartEntire=$('restart-entire-story'), checkpointDialog=$('story-checkpoint');
const authorTools=$('author-tools'), leaveAuthor=$('leave-author-mode');
const welcome=$('welcome'), start=$('start-story'), resumeStory=$('continue-story'), place=$('continue-place'), welcomeStatus=$('welcome-status');
function refreshWelcome(){
 if(requested)return;
 const state=progressStore?.read(),selected=state?.active;
 place.hidden=resumeStory.hidden=!selected;
 const author=progressStore?.isAuthor?.()===true;
 if(restartEntire)restartEntire.hidden=!author&&!selected;
 if(authorTools)authorTools.hidden=!author;
 start.classList.toggle('secondary',Boolean(selected));
 start.textContent=selected?'Смотреть с начала':'Начать историю';
 if(selected==='prologue')place.textContent=state.prologue.status==='playing'?'Продолжить пролог с сохранённого места':'Продолжить с конца пролога';
 else if(selected==='cabinet')place.textContent='Сохранено в кабинете императора';
 else if(selected==='ladyHall')place.textContent='Сохранено в Чэнцянь-гуне';
 else if(selected==='quarters')place.textContent='Сохранено в покоях Шин Хе';
 else if(selected==='walk')place.textContent='Место сохранения: '+(state.walk.label||'Дворцовая галерея');
}
function warmScene(i){
 hintImages(i);
 const target=warmed.get(shots[i].bg);
 return target?.decode?.().catch(()=>{});
}
// No film downloads compete with the welcome screen or palace resume.
let openingReady;
const prepareOpening=()=>openingReady??=warmScene(0);
start.addEventListener('pointerenter',prepareOpening,{once:true});
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let requested=false;
start.disabled=false;
refreshWelcome();
addEventListener('pageshow',refreshWelcome);
addEventListener('storage',e=>{
 if(e.key!==null&&e.key!==progressStore?.key&&e.key!==progressStore?.authorKey)return;
 if(checkpointDialog?.open)checkpointDialog.close();
 refreshWelcome();
});
leaveAuthor?.addEventListener('click',()=>{
 if(progressStore?.setAuthor?.(false)){
  refreshWelcome();
  (resumeStory.hidden?start:resumeStory).focus();
 }
});
async function openFilm(record){
 if(requested)return;
 requested=true;start.setAttribute('aria-disabled','true');resumeStory.setAttribute('aria-disabled','true');
 const priorTime=Math.max(0,Math.min(total,record?.time||0));
 elapsed=priorTime;
 if(record&&record.status!=='playing'){
  welcome.hidden=true;scene.hidden=false;
  finish(record.status,true);$('replay').focus({preventScroll:true});return;
 }
 saveFilm(true);
 welcomeStatus.textContent=priorTime>0?'Открываем сохранённый кадр…':'Готовим первый кадр…';
 const openingReady=prepareOpening();
 const laterReady=Promise.allSettled(sources.map(s=>fetchArt(s)));
 const i=atTime(priorTime);
 const wanted=i===0?openingReady:(shots[i].opening?openingReady:laterReady).then(()=>warmScene(i));
 await Promise.race([wanted,wait(4500)]);
 welcome.hidden=true;scene.hidden=false;
 begin(priorTime);captions.focus({preventScroll:true});
 Promise.allSettled([openingReady,laterReady]).then(()=>{
  scene.dataset.mediaReady=String(Boolean(art.openOutburst&&art.hall&&art.dinner));
  if(finished||index<0)return;
  const shot=shots[index];
  if(!back.style.backgroundImage||back.style.backgroundImage==='none'&&!back.firstChild){
   const picture=art[shot.bg];if(picture&&shot.bg!=='hall')back.style.backgroundImage='url("'+picture+'")';
  }
  hintImages(index);
 });
}
if(restartEntire&&checkpointDialog&&progressStore?.checkpoints){
 const pick=$('checkpoint-scene'),frame=$('checkpoint-frame'),frameLabel=$('checkpoint-frame-label');
 let list=[];
 function updateChoice(){
  const target=list.find(x=>x.id===pick.value);
  const showFrames=(target?.played??1)>1;
  frame.hidden=frameLabel.hidden=!showFrames;
  frame.replaceChildren();
  for(let i=0;i<(target?.played??1);i++){
   const option=new Option(i===0?'Первый кадр':'Кадр '+(i+1),String(i));
   frame.add(option);
  }
  $('checkpoint-place').textContent=target?'Начнёшь здесь: '+target.place+'.':'';
  $('checkpoint-warning').textContent=target?.id==='prologue'
   ?'Будет удалено всё прохождение в этом браузере.'
   :target?.reached?'Пройденное до выбранного кадра сохранится. Всё после него нужно будет пройти заново.':'Эпизод ещё не открыт в текущем прохождении. Для проверки игра сразу перенесёт тебя к выбранной точке.';
 }
 restartEntire.disabled=false;
 restartEntire.onclick=()=>{
  if(requested)return;
  list=progressStore.checkpoints();
  if(!list.length)return;
  pick.replaceChildren(...list.map(x=>new Option(x.name+(x.reached?'':' · быстрый переход'),x.id)));
  pick.selectedIndex=list.map(x=>x.reached).lastIndexOf(true);
  updateChoice();
  checkpointDialog.showModal();
  pick.focus();
 };
 pick.onchange=updateChoice;
 $('checkpoint-cancel').onclick=()=>checkpointDialog.close();
 $('checkpoint-form').onsubmit=e=>{
  e.preventDefault();
  if(requested)return;
  const result=progressStore.rewind(pick.value,Number(frame.value));
  if(!result){
   $('checkpoint-warning').textContent='Не удалось сбросить прохождение. Обнови меню и попробуй снова.';
   return;
  }
  checkpointDialog.close();
  restartEntire.disabled=true;
  if(result.href){requested=true;location.assign(result.href);}
  else{refreshWelcome();openFilm(null);}
 };
}
start.addEventListener('click',()=>openFilm(null));
resumeStory.addEventListener('click',()=>{
 if(requested)return;
 const state=progressStore?.read();
 if(state?.active==='cabinet'){location.assign('../cabinet.html?cabinet=1&resume=1&v=audience');return;}
 if(state?.active==='walk'){location.assign('../corridor/?resume=1&v=gate-exit-70'+(['petition','meal','truth','garden','pending'].includes(state?.lunch?.phase)?'&lunch=resume':''));return;}
 if(state?.active==='ladyHall'){location.assign('../lady-hall/?resume=1&v=gate-exit-70');return;}
 if(state?.active==='quarters'){location.assign('../junior-room/?resume=1&v=gate-exit-70');return;}
 openFilm(state?.prologue);
});
})();
