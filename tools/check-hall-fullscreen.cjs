const {chromium,devices}=require('playwright');const a=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});try{
 for(const [name,props] of [['desktop',{viewport:{width:1777,height:906}}],['phone',{...devices['iPhone 13'],deviceScaleFactor:1}]]){
  const c=await b.newContext(props),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.addInitScript(()=>sessionStorage.setItem('ptashka-lady-hall-preview-v1',JSON.stringify({version:1,beat:0,done:true})));
  await p.goto((process.env.PT_TEST_BASE||'http://127.0.0.1:19091')+'/lady-hall/?preview=1');
  a.deepEqual(await p.locator('#hall-canvas').evaluate(el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height];}),[0,0,props.viewport.width,props.viewport.height]);
  await p.getByRole('button',{name:'Осмотреть зал'}).click();
  const table=p.getByRole('button',{name:'Чайный столик',exact:true});a(await table.isVisible());
  if(name==='phone'){
   const arrow=p.getByRole('button',{name:'Посмотреть влево'});
   for(let i=0;i<3;i++){if(await arrow.isVisible())await arrow.tap();}
   const point=await p.locator('#hall-canvas').evaluate(el=>{const t=el.createSVGPoint();t.x=101;t.y=350;const v=t.matrixTransform(el.getScreenCTM());return {x:v.x,y:v.y};});
   a(point.x>0&&point.x<props.viewport.width);await p.touchscreen.tap(point.x,point.y);
  }else{
   const pos=await p.locator('#hall-canvas').evaluate(el=>{const t=el.createSVGPoint();t.x=101;t.y=350;const v=t.matrixTransform(el.getScreenCTM());return {x:v.x,y:v.y};});
   await p.mouse.move(pos.x,pos.y);a.notEqual(await table.locator('path').evaluate(el=>getComputedStyle(el).stroke),'rgba(0, 0, 0, 0)');
   await p.screenshot({path:'/tmp/pt-hall-full-desktop.png'});
   const air=await p.locator('#hall-canvas').evaluate(el=>{const t=el.createSVGPoint();t.x=100;t.y=403;const v=t.matrixTransform(el.getScreenCTM());return {x:v.x,y:v.y};});
   await p.mouse.move(air.x,air.y);a.equal(await table.locator('path').evaluate(el=>getComputedStyle(el).stroke),'rgba(0, 0, 0, 0)','air between legs must not be a hotspot');
   await p.mouse.click(pos.x,pos.y);
  }
  await p.getByText('На каждом столике свой чай',{exact:false}).waitFor();
  await p.screenshot({path:'/tmp/pt-hall-full-'+name+'-detail.png'});
  await p.getByRole('button',{name:'К двери',exact:true}).click();
  a(await p.getByRole('button',{name:'Осмотреть зал',exact:true}).isVisible());
  a.deepEqual(errors,[]);await c.close();console.log(name+' PASS');
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
