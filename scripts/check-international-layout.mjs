import {chromium} from 'playwright';
import {readFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
const root=path.resolve('out');
const server=http.createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://localhost'),relative=u.pathname.replace(/^\//,'');
 const f=path.resolve(root,relative+(u.pathname.endsWith('/')?'index.html':''));
 if(!f.startsWith(root+'/'))throw Error();
 const types={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
 res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(await readFile(f));
}catch{res.writeHead(404).end();}});
await mkdir('hub-layout-output',{recursive:true});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true});
try{
 for(const [name,viewport] of [['mobile',{width:390,height:844}],['desktop',{width:1280,height:800}]]){
  const page=await browser.newPage({viewport});
  for(const [slug,route] of [['home','/'],['introduction','/games/horse-pedigree-international/'],['english','/en/games/horse-pedigree-international/']]){
   await page.goto('http://127.0.0.1:'+server.address().port+route,{waitUntil:'domcontentloaded'});
   assert(await page.locator('h1').isVisible());
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),name+' horizontal page overflow: '+route);
   if(slug==='home')assert(await page.locator('a[href="/games/horse-pedigree-international/"]').count()>0);
   else {const button=page.locator('a.buttonPrimary');assert(await button.isVisible());assert.equal(await button.getAttribute('href'),'https://hanage.app/games/horse-pedigree-international/play/');}
   await page.screenshot({path:'hub-layout-output/'+name+'-'+slug+'.png',fullPage:true,animations:'disabled'});
  }
  await page.close();
 }
 console.log('INTERNATIONAL_HUB_LAYOUT_PASS');
}finally{await browser.close();server.close();}
