'use strict';
const {chromium,devices}=require('playwright');
const assert=require('node:assert/strict');
const URL_BASE=process.env.PT_TEST_BASE||'http://127.0.0.1:19091';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 for(const [name,view] of [['desktop',{viewport:{width:1200,height:855}}],['mobile',{...devices['iPhone 13'],deviceScaleFactor:1}]]){
  const c=await browser.newContext({...view,reducedMotion:'reduce'}),page=await c.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
  const use=async (label)=>{const a=page.getByRole('button',{name:label,exact:true});return view.hasTouch?a.tap():a.click();};
  const link=label=>page.getByRole('link',{name:label,exact:true});
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ptashka-progress-v1')));
  await c.addInitScript(()=>{if(!localStorage.getItem('ptashka-progress-v1')){
   localStorage.setItem('ptashka-progress-v1',JSON.stringify({version:1,active:'quarters',owner:'fixture',
    quarters:{version:1,pose:'entry',outfit:'night',firstNight:{phase:'complete',wakeRevision:2,beat:0,fed:true,reportSeen:true}},
    walk:{x:254.48,z:-105.65,yaw:Math.PI,pitch:0,escort:{version:1,s:390,next:15,done:true}}}));
  }});
  await page.goto(URL_BASE+'/junior-room/');
  assert.equal(await page.locator('#exit-room').getAttribute('aria-disabled'),'true');
  await use('Свернуть задание');await use('Сундук с одеждой');await use('Платье для визита');
  assert.equal(await page.locator('#exit-room').getAttribute('aria-disabled'),'true','trying on is not wearing');
  await page.locator('.fitting-visit').waitFor();
  await use('Надеть');await page.waitForFunction(()=>document.querySelector('#junior-scene').dataset.outfit==='visit');
  assert.equal((await save()).quarters.outfit,'visit');assert.equal(await page.locator('#exit-room').getAttribute('aria-disabled'),'false');
  await page.screenshot({path:'/tmp/pt-visit-'+name+'-dress.png'});
  await page.reload();assert.equal((await save()).quarters.outfit,'visit');
  await link('На утренний поклон').click();await page.waitForURL(/corridor/);
  const marker=page.locator('#morning-directions');await marker.waitFor({timeout:30000});
  assert.match(await marker.textContent(),/Через двор младших наложниц/);
  assert.equal((await save()).active,'walk');
  // Continue from the genuine collision-valid point immediately south of the actual hall door.
  await page.evaluate(()=>{const k='ptashka-progress-v1',d=JSON.parse(localStorage.getItem(k));d.active='walk';d.walk={...d.walk,x:262,z:-203.59,yaw:0,pitch:-.037,layer:'ground'};localStorage.setItem(k,JSON.stringify(d));});
  await page.goto(URL_BASE+'/corridor/?resume=1');
  const portal=page.locator('#enter-lady-hall');await portal.waitFor({timeout:30000});
  if(view.hasTouch)await portal.tap();else await page.keyboard.press('e');
  await page.waitForURL(/lady-hall/);await page.locator('#night-cinema').waitFor();
  const scene=page.locator('#night-cinema'),assets=new Set();
  for(let i=0;i<15;i++){
   await page.waitForFunction(index=>{const el=document.querySelector('#night-cinema');return Number(el.dataset.beat)===index&&el.querySelectorAll('img')[Number(el.dataset.visual)]?.getAttribute('src')===('art/shot-'+String(index+2).padStart(2,'0')+'.webp');},i);
   assets.add(await scene.evaluate(el=>el.querySelectorAll('img')[Number(el.dataset.visual)].getAttribute('src')));
   if(i===2){await page.reload();await page.locator('[data-cine-caption]').filter({hasText:'Младшая наложница Пак Шин Хе'}).waitFor();}
   if([1,10].includes(i))await page.screenshot({path:'/tmp/pt-visit-'+name+'-'+i+'.png'});
   if(i<14)await use('Далее');
  }
  assert.equal(assets.size,15);await use('Завершить поклон');assert.equal((await save()).ladyHall.done,true);
  await use('Осмотреть зал');await use('Чайный столик');assert.match(await page.locator('#hall-summary').textContent(),/десертов/);
  await link('Во двор').click();await page.waitForURL(/corridor/);assert.equal((await save()).active,'walk');
  assert.equal((await save()).ladyHall.done,true);
  assert.deepEqual(errors,[]);
  await c.close();console.log(name+' PASS');
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
