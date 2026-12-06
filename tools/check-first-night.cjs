'use strict';
const {chromium,devices}=require('playwright');
const assert=require('node:assert/strict');
const URL_BASE=process.env.PT_TEST_BASE||'http://127.0.0.1:19091';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  for(const [name,view] of [['desktop',{viewport:{width:1200,height:855}}],['mobile',{...devices['iPhone 13'],deviceScaleFactor:1}]]){
   const context=await browser.newContext({...view,reducedMotion:'reduce'}),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   await context.addInitScript(()=>{
    if(!localStorage.getItem('ptashka-progress-v1')){
     localStorage.setItem('ptashka-progress-v1',JSON.stringify({version:1,active:'walk',owner:'fixture',walk:{x:254.48,z:-106.2,yaw:0,pitch:0,escort:{done:true},visited:['Общая галерея']}}));
     sessionStorage.setItem('ptashka-quarters-entry','1');
    }
   });
   await page.goto(URL_BASE+'/junior-room/?from=corridor');
   const btn=n=>page.getByRole('button',{name:n,exact:true});
   const use=async n=>view.hasTouch?btn(n).tap():btn(n).click();
   const role=page.locator('#night-cinema');
   const phase=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ptashka-progress-v1')).quarters.firstNight.phase);
   const from=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ptashka-progress-v1')));
   const at=async text=>{await page.locator('[data-cine-caption]').filter({hasText:text}).waitFor();await page.waitForFunction(()=>{const d=document.querySelector('#night-cinema');return d.dataset.visual!==undefined&&d.querySelectorAll('img')[Number(d.dataset.visual)]?.naturalWidth>0;});};
   async function caption(kind,label,who,prefix){
    assert.equal(await page.locator('.cine-reading').getAttribute('data-kind'),kind);
    assert.equal(await page.locator('[data-cine-kind]').textContent(),label);
    assert.equal(await page.locator('[data-cine-speaker]').textContent(),who);
    assert.equal((await page.locator('[data-cine-caption]').textContent()).startsWith('- '),prefix);
   }
   assert.equal(await phase(),'dress');
   assert(await page.getByText('Переодеться в белое платье для сна',{exact:true}).isVisible());
   await use('Свернуть задание');await use('Сундук с одеждой');await use('Белое платье');await use('Надеть');
   await at('холодной водой');await caption('action','Действие','В покоях',false);
   await use('Далее');await at('Вот жеж гад, прибить надо было');await caption('speech','Реплика','Шин Хе',true);
   await page.reload();await at('Вот жеж гад, прибить надо было');await caption('speech','Реплика','Шин Хе',true);
   await use('Далее');await at('меняет повязку');await use('Далее');await at('Теперь можно поужинать');await caption('thought','Мысль','Шин Хе',false);
   await use('Завершить сцену');assert.equal(await phase(),'dinner');assert(!(await role.isVisible()));
   await use('К чайному столу');await use('Поужинать');
   assert.equal(await phase(),'sleep');assert(!(await role.isVisible()));
   await page.locator('.empty-dinner').waitFor();
   await page.screenshot({path:'/tmp/pt-night-'+name+'-dinner.png'});
   await use('К кровати');await use('Лечь в постель');await use('Спать');
   await at('Тихий стук');assert.equal(await phase(),'wake');
   await use('Далее');await at('Позволите войти');await caption('speech','Реплика','Минь Минь · за дверью',true);
   await use('Далее');await at('Войдите');await caption('speech','Реплика','Шин Хе',true);
   await use('Далее');await at('только после');
   await page.screenshot({path:'/tmp/pt-night-'+name+'-arrive.png'});
   await use('Далее');await at('для осмотра');
   let refusals=0;
   for(const [line,kind,who] of [
    ['Я вас не звала','speech','Шин Хе'],
    ['дворцовое правило','speech','Лекарь'],
    ['Я не согласна','speech','Шин Хе'],
    ['Снимите верхнее платье','speech','Лекарь'],
    ['Я не стану раздеваться','speech','Шин Хе'],
    ['Я останусь рядом','speech','Минь Минь'],
    ['сама снимает ночное платье','action','У ширмы'],
    ['От левой ключицы','action','Осмотр'],
    ['Чуть ниже пупка','action','Осмотр'],
    ['на миг замирает','action','Лекарь'],
    ['в ребре трещина','speech','Лекарь'],
    ['вас отсюда выгонят','speech','Лекарь'],
    ['закатывает глаза','action','Шин Хе'],
    ['Буду ждать здесь','speech','Шин Хе'],
    ['Лишь бы он уже вышел','thought','Шин Хе'],
    ['подозрение на трещину','action','Доклад лекаря']
   ]){
    await use('Далее');await at(line);
    if(who==='Шин Хе'&&kind==='speech'&&!line.includes('Буду ждать'))refusals++;
    await caption(kind,{speech:'Реплика',action:'Действие',thought:'Мысль'}[kind],who,kind==='speech');
    if(line==='От левой ключицы'){await page.reload();await at(line);}
    const expectedArt={'на миг замирает':'exam-3.webp','вас отсюда выгонят':'exam-6.webp','закатывает глаза':'exam-4.webp'}[line];
    if(expectedArt)await page.waitForFunction(asset=>{const el=document.querySelector('#night-cinema');return el.querySelectorAll('img')[Number(el.dataset.visual)]?.getAttribute('src')?.endsWith(asset);},expectedArt);
    if(['Чуть ниже пупка','закатывает глаза'].includes(line))await page.screenshot({path:'/tmp/pt-exam-'+name+'-'+(line==='Чуть ниже пупка'?'scar':'roll')+'.png'});
   }
   assert.equal(refusals,3);
   await use('Завершить сцену');await at('Утреннее собрание');assert.equal(await phase(),'report');
   assert.equal(await role.getAttribute('aria-label'),'Доклад императору');
   const expected=[
    'Утреннее собрание','доклад лекаря о Пак','возможная трещина ребра','правила гарема','Уголок его губ',
    'держалась вчера','Это было ожидаемо','не причиняли ей дискомфорта','ждал совсем другого ответа',
    'следует ли скрыть','а не стирать следы её прошлого','Ну и удружил ты, Пак',null,'возвращается к государственным делам'
   ];
   const shots=new Set();
   for(const [i,line] of expected.entries()){
    if(i>0)await use('Далее');
    if(line)await at(line);else{await page.waitForFunction(()=>document.querySelector('#night-cinema').dataset.beat==='12');assert(!(await page.locator('.cine-reading').isVisible()));}
    if(i===4){await page.reload();await at(line);assert.equal(await phase(),'report');}
    if(i===5||i===11)await caption('thought','Мысль','Ка Мин',false);
    if(i===6)await caption('speech','Реплика','Ка Мин',true);
    const shot=await role.evaluate(d=>d.querySelectorAll('img')[Number(d.dataset.visual)]?.getAttribute('src'));
    assert(shot?.endsWith('shot-'+String(i+1).padStart(2,'0')+'.webp'),shot);shots.add(shot);
    if(i===4||i===9||i===12)await page.screenshot({path:'/tmp/pt-report-'+name+'-'+i+'.png'});
   }
   assert.equal(shots.size,14);
   await use('Вернуться к Шин Хе');assert.equal(await phase(),'complete');assert(!(await role.isVisible()));
   const current=await from();assert.equal(current.walk.escort.done,true);assert.equal(current.quarters.outfit,'night');
   assert.equal(current.quarters.firstNight.fed,true);assert.equal(await page.locator('#exit-room').getAttribute('aria-disabled'),'false');
   await page.reload();assert.equal(await phase(),'complete');assert(!(await role.isVisible()));
   assert.deepEqual(errors,[]);
   await page.goto(URL_BASE+'/junior-room/?imperial-report=preview&replay=1');
   await at('Утреннее собрание');await use('Далее');await at('доклад лекаря о Пак');
   await page.reload();await at('доклад лекаря о Пак');
   assert.equal((await from()).quarters.firstNight.reportSeen,true);
   await page.goto(URL_BASE+'/junior-room/?preview=1');
   assert(!(await page.locator('#night-task').isVisible()),'ordinary room preview stays sandboxed');
   assert.equal((await from()).quarters.firstNight.phase,'complete');
   await page.goto(URL_BASE+'/junior-room/?first-night=preview&replay=1');
   assert(await page.locator('#night-task').isVisible(), 'replay shows fresh preview quest');
   assert(!new URL(page.url()).searchParams.has('replay'), 'refresh can resume preview');
   assert.equal((await from()).quarters.firstNight.phase,'complete','replay cannot erase story save');
   await context.addInitScript(()=>{if(new URLSearchParams(location.search).has('legacy-exam')){
     sessionStorage.setItem('ptashka-first-night-preview-v1',JSON.stringify({version:1,pose:'bed',outfit:'night',firstNight:{phase:'wake',beat:9,fed:true}}));
   }});
   const stored=await from();
   await page.evaluate(saved=>{
    delete saved.quarters.firstNight.reportSeen;
    localStorage.setItem('ptashka-progress-v1',JSON.stringify(saved));
   },stored);
   await page.goto(URL_BASE+'/junior-room/');
   assert(!(await role.isVisible()),'old completed save must not relaunch the exam or report');
   assert.equal(await phase(),'complete');
   await page.goto(URL_BASE+'/junior-room/?first-night=preview&legacy-exam');
   await at('подозрение на трещину');await caption('action','Действие','Доклад лекаря',false);
   assert.equal((await from()).quarters.firstNight.phase,'complete');
   await context.close();console.log(name+' PASS');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
