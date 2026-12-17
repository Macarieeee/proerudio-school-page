const {chromium}=require('playwright');
const fs=require('node:fs');
(async()=>{
const b=await chromium.launch({headless:true}); const p=await b.newPage(); const errors=[]; p.on('pageerror',e=>errors.push(e.message));
for(const width of [1440,390]){
 await p.setViewportSize({width,height:1000}); await p.goto('http://127.0.0.1:4180/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/');
 await p.waitForLoadState('networkidle');
 const consent=p.getByRole('button',{name:'Refuză toate',exact:true}); if(await consent.isVisible())await consent.click();
 await p.screenshot({path:`docs/english-summer-redesign/${width}.png`,fullPage:true});
 console.log(width,await p.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,hero:document.querySelector('.english-summer-hero-photo').naturalWidth,h1:document.querySelectorAll('h1').length,visible:document.querySelectorAll('.english-summer-card:not([hidden])').length,photoHeights:[...document.querySelectorAll('.english-summer-card:not([hidden]) .english-summer-card-photo')].map(e=>Math.round(e.getBoundingClientRect().height))})));
 await p.locator('[data-expand-card-grid]').click(); console.log('expanded',await p.locator('.english-summer-card:visible').count());
}
await p.goto('http://127.0.0.1:4180/cursuri-de-vara/');
console.log('incoming image',await p.locator('a.registration-course-card[href="/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/"] img').getAttribute('src'));
console.log('errors',errors); await b.close();
})();


