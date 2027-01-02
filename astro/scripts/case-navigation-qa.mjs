import { chromium } from 'playwright';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const cases=['residential-roofing-and-fascias','pp-power-detailing','response-training'];
const port=4328;
const server=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});
let browser;
try{
 const origin='http://127.0.0.1:'+port;
 for(let i=0;i<30;i++){try{if((await fetch(origin)).ok)break}catch{}await new Promise(r=>setTimeout(r,200))}
 browser=await chromium.launch({headless:true,...(process.env.QA_CHROMIUM_PATH?{executablePath:process.env.QA_CHROMIUM_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
 const paths=['/','/our-work/','/our-work/concepts/',...cases.map(slug=>'/our-work/'+slug+'/')];
 const navLinks=['/pricing/','/our-work/','/our-work/#case-studies','/our-work/concepts/','/our-process/','/about-us/','/contact-us/','/blog/','https://prunusmedia.com/client-login/','https://prunusmedia.com/buy-now/?brand=uk-trades'];
 for(const width of [320,390,768,1100,1101,1440]){
  const page=await browser.newPage({viewport:{width,height:width<=390?568:900}});
  await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
  for(const route of paths){
   const response=await page.goto(origin+route,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200,route);
   assert.equal(await page.locator('main h1').count(),1,route+' H1');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),route+' overflow at '+width);
   const details=page.locator(width<=1100?'details.mobile-menu':'details.desktop-work-menu');
   const summary=details.locator(':scope > summary');
   await summary.click();await page.waitForTimeout(100);
   assert.ok(await details.evaluate(e=>e.open),route+' menu opens at '+width);
   const nav=details.locator(width<=1100?'nav':'.info-dropdown');
   const rect=await nav.boundingBox();
   assert.ok(rect.x>=0&&rect.x+rect.width<=width+2,JSON.stringify({route,width,rect}));
   if(width<=1100){
    assert.ok(rect.y+rect.height<=page.viewportSize().height+1,JSON.stringify({route,width,rect}));
    for(const href of navLinks)assert.ok(await nav.locator('a[href="'+href+'"]').count(),href+' mobile nav missing');
    const sub=details.locator('.mobile-trades-menu');
    await sub.locator('summary').click();
    assert.ok(await sub.evaluate(e=>e.open),route+' trade menu did not open');
    const lastTrade=sub.locator('a').last();await lastTrade.scrollIntoViewIfNeeded();
    assert.ok(await lastTrade.isVisible(),route+' last trade link unreachable');
    const info=details.locator('.mobile-info-menu');await info.locator('summary').scrollIntoViewIfNeeded();await info.locator('summary').click();
    await page.waitForFunction(()=>!document.querySelector('.mobile-trades-menu').open&&document.querySelector('.mobile-info-menu').open);
    assert.ok(!(await sub.evaluate(e=>e.open))&&await info.evaluate(e=>e.open),route+' nested menu exclusivity');
    const final=nav.locator('a.mobile-whatsapp');await final.scrollIntoViewIfNeeded();
    assert.ok(await final.isVisible()&&await final.evaluate(e=>{const b=e.getBoundingClientRect();return b.bottom<=window.innerHeight&&b.top>=0}),route+' bottom action unavailable');
   }else{
    for(const href of ['/our-work/','/our-work/#case-studies','/our-work/concepts/'])assert.ok(await nav.locator('a[href="'+href+'"]').isVisible(),href);
   }
   await page.keyboard.press('Escape');assert.ok(!(await details.evaluate(e=>e.open)),route+' Escape did not close');
   await summary.click();await page.waitForTimeout(120);await page.mouse.click(4,Math.floor(page.viewportSize().height/2));assert.ok(!(await details.evaluate(e=>e.open)),route+' outside click did not close');
   if(cases.some(slug=>route.endsWith(slug+'/'))){
    const images=await page.locator('.case-detail img').evaluateAll(async images=>{
     for(const img of images)img.loading='eager';
     await Promise.all(images.map(img=>img.decode().catch(()=>{})));
     return images.map(img=>({src:img.src,ok:img.naturalWidth>0}));
    });
    assert.ok(images.every(i=>i.ok),JSON.stringify(images.filter(i=>!i.ok)));
    assert.ok(await page.locator('#search-visibility .case-chart-row').count()===2);
    const allHeadings=await page.locator('main h1,main h2,main h3').allTextContents();
    assert.ok(allHeadings.some(h=>h==='Measured Google search visibility'));
   }
  }
  await page.close();
 }
 console.log('Case study and responsive navigation QA passed: '+paths.length+' routes × 6 widths, visible menu bounds, all links, nested disclosure, dismissal, image loading and metrics.');
}finally{await browser?.close();server.kill()}
