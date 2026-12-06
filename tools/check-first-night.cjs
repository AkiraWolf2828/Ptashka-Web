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
   await use('Далее');await at('обязан провести');
   await use('Далее');await at('отложить');
   await page.reload();await at('отложить');
   await use('Далее');await at('Таков дворцовый');
   await use('Далее');await at('пострадало ребро');
   await use('Далее');await at('ждите решения');
   await use('Далее');await at('подозрение на трещину');await caption('action','Действие','Доклад лекаря',false);
   await use('Завершить сцену');assert.equal(await phase(),'complete');assert(!(await role.isVisible()));
   const current=await from();assert.equal(current.walk.escort.done,true);assert.equal(current.quarters.outfit,'night');
   assert.equal(current.quarters.firstNight.fed,true);assert.equal(await page.locator('#exit-room').getAttribute('aria-disabled'),'false');
   await page.reload();assert.equal(await phase(),'complete');assert(!(await role.isVisible()));
   assert.deepEqual(errors,[]);
   await page.goto(URL_BASE+'/junior-room/?preview=1');
   assert(!(await page.locator('#night-task').isVisible()),'ordinary room preview stays sandboxed');
   assert.equal((await from()).quarters.firstNight.phase,'complete');
   await page.goto(URL_BASE+'/junior-room/?first-night=preview&replay=1');
   assert(await page.locator('#night-task').isVisible(), 'replay shows fresh preview quest');
   assert(!new URL(page.url()).searchParams.has('replay'), 'refresh can resume preview');
   assert.equal((await from()).quarters.firstNight.phase,'complete','replay cannot erase story save');
   await context.close();console.log(name+' PASS');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
