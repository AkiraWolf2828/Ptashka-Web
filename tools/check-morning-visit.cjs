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
    walk:{x:254.48,z:-105.65,yaw:Math.PI,pitch:0,escort:{version:1,s:389,next:4,waiting:false,done:true}}}));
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
  const panel=page.locator('#story-escort');await panel.waitFor({timeout:90000});
  assert.match(await panel.textContent(),/Куда вы хотите пойти/);
  assert.match(await panel.textContent(),/Проводи меня, пожалуйста/);
  await page.waitForFunction(()=>document.querySelector('#walk').dataset.escortArtViews==='32',{},{timeout:90000});
  await use('Пойти за Минь Минь');
  await page.waitForFunction(()=>+document.querySelector('#walk').dataset.escortLead>1);
  await use('Идти самой');
  await page.waitForFunction(()=>document.querySelector('#story-toggle').textContent==='Идти вместе');
  const current=await save();assert.equal(current.active,'walk');assert.equal(current.walk.morningEscort.next,1);
  assert.equal(current.walk.escort.done,true);
  // Continue from the genuine collision-valid point immediately south of the actual hall door.
  await page.evaluate(()=>{const k='ptashka-progress-v1',d=JSON.parse(localStorage.getItem(k));d.active='walk';d.owner='fixture-after-moving';d.walk={...d.walk,x:262,z:-203.59,yaw:0,pitch:-.037,layer:'ground',morningEscort:{version:1,next:3,s:200,waiting:true,done:false}};localStorage.setItem(k,JSON.stringify(d));});
  await page.goto(URL_BASE+'/corridor/?resume=1',{waitUntil:'domcontentloaded',timeout:90000});
  await page.getByText('Дальше вы войдёте сами',{exact:false}).waitFor({timeout:90000});
  const portal=page.locator('#enter-lady-hall');assert(!(await portal.isVisible()));
  await use('К дверям зала');await portal.waitFor({timeout:30000});
  if(view.hasTouch)await portal.tap();else await page.keyboard.press('e');
  await page.waitForURL(/lady-hall/);await page.locator('#night-cinema').waitFor();
  const scene=page.locator('#night-cinema'),assets=new Set();
  const order=['before-bow/door.webp','before-bow/memory.webp',2,3,'before-bow/silk.webp',4,5,6,7,8,9,10,11,12,13,14,15,17,19,20,18,16,21];
  for(const [i,shot] of order.entries()){
   const file=typeof shot==='number'?'art/shot-'+String(shot).padStart(2,'0')+'.webp':shot;
   await page.waitForFunction(([index,src])=>{const el=document.querySelector('#night-cinema');const im=el.querySelectorAll('img')[Number(el.dataset.visual)];return Number(el.dataset.beat)===index&&im?.getAttribute('src')?.split('?')[0]===src&&im.complete&&im.naturalWidth>0;},[i,file]);
   assets.add(file);
   if([1,10].includes(i))await page.screenshot({path:'/tmp/pt-visit-'+name+'-'+i+'.png'});
   if(i<order.length-1)await use('Далее');
  }
  assert.equal(assets.size,23);await use('Завершить поклон');assert.equal((await save()).ladyHall.done,true);
  assert.equal(await page.locator('#hall-look').count(),0);
  await page.locator('#hall-objects').waitFor({state:'visible'});
  const table=page.getByRole('button',{name:'Чайный столик',exact:true});await table.focus();
  const tapPoint=await page.locator('#hall-canvas').evaluate(el=>{const p=el.createSVGPoint();p.x=101;p.y=350;const v=p.matrixTransform(el.getScreenCTM());return {x:v.x,y:v.y};});
  if(view.hasTouch)await page.touchscreen.tap(tapPoint.x,tapPoint.y);else await page.mouse.click(tapPoint.x,tapPoint.y);assert.match(await page.locator('#hall-summary').textContent(),/десертов/);
  await link('Во двор').click();await page.waitForURL(/corridor/);assert.equal((await save()).active,'walk');
  assert.equal((await save()).ladyHall.done,true);
  assert.deepEqual(errors,[]);
  await c.close();console.log(name+' PASS');
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
