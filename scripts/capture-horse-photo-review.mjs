import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { generateRandomHorseSession } from '../horse-src/src/random-horse-session.js';
import { V7_HORSE_GENERATOR_VERSION, seededRandom } from '../horse-src/src/random-horse-stage.js';
import { newGame, pack, place } from '../horse-src/src/core.js';
import { findPlayablePlacement } from '../horse-src/src/game-assistance.js';
const read=async n=>JSON.parse(await fs.readFile('horse-src/data/'+n,'utf8'));
const [pedigree,fameSnapshot,media]=await Promise.all(['horse-pedigree.v7.json','horse-fame.v7.json','horse-media.v7.json'].map(read));
const {stage,descriptor}=generateRandomHorseSession(pedigree,'hub-photos-231',{version:V7_HORSE_GENERATOR_VERSION,difficulty:'easy',fameSnapshot});
const candidates=stage.people.map(p=>({id:p.id,...media.horses[p.id]})).filter(p=>p.filePage&&p.artist);
const ua='HanageHub screenshot attribution check/1.0 (https://hanage.app/)';
async function fetchRetry(url,kind='json'){
 for(let i=0;i<3;i++){
  try{
   const r=await fetch(url,{headers:{'User-Agent':ua,'Accept':kind==='json'?'application/json':'image/*'},signal:AbortSignal.timeout(25000)});
   if(!r.ok)throw Error('HTTP '+r.status);
   return kind==='json'?await r.json():{bytes:Buffer.from(await r.arrayBuffer()),type:r.headers.get('content-type')};
  }catch(e){console.warn('Fetch attempt',i+1,new URL(url).hostname,String(e));if(i===2)throw e;await new Promise(r=>setTimeout(r,2000*(i+1)));}
 }
}
const query=new URL('https://commons.wikimedia.org/w/api.php');
query.search=new URLSearchParams({action:'query',format:'json',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'330',titles:candidates.map(p=>'File:'+p.filename).join('|')});
const api=await fetchRetry(query);
const lookup=new Map(Object.values(api.query?.pages??{}).map(x=>[x.title?.replaceAll('_',' '),x.imageinfo?.[0]]));
const pictures=new Map(),credits=[];
await fs.mkdir('capture-output',{recursive:true});
for(const p of candidates){
 const info=lookup.get(('File:'+p.filename).replaceAll('_',' '));
 if(!info) {console.warn('Missing Commons file:',p.name);continue;}
 const md=info.extmetadata??{},license=md.LicenseShortName?.value;
 if(!['CC BY 2.0','CC BY 3.0','CC BY 4.0','CC BY-SA 2.0','CC BY-SA 3.0','CC BY-SA 4.0','CC0','Public domain'].includes(license)||license!==p.license){console.warn('License mismatch',p.name,license,p.license);continue;}
 let data;
 for(const url of [...new Set([info.thumburl,p.photoUrl?.split('?')[0],info.url].filter(Boolean))]){
  if(!/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(url))continue;
  try{data=await fetchRetry(url,'image');if(!data.type?.startsWith('image/')||data.bytes.length<1000)throw Error('image invalid');break;}catch{data=null;}
 }
 if(!data)continue;
 pictures.set(p.photoUrl,data);credits.push({id:p.id,name:p.name,artist:p.artist,artistHtml:md.Artist?.value??'',filePage:p.filePage,filename:p.filename,license,licenseUrl:p.licenseUrl});
 console.log('PHOTO_OK',p.name,license,data.bytes.length);
 await new Promise(r=>setTimeout(r,300));
}
assert.ok(credits.length>6,'Need at least seven licensed photos');
const root=path.resolve('horse-src'),server=createServer(async(req,res)=>{
 try{
 const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
 const filename=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!filename.startsWith(root+path.sep))throw Error();
 res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2'})[path.extname(filename)]||'application/octet-stream');
 res.end(await fs.readFile(filename));
 }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true});
try{
 const state=newGame(stage,seededRandom('deck:'+descriptor.seed));
 while(state.placed.length<7){const m=findPlayablePlacement(state);assert.ok(m);assert.ok(place(state,m.cardId,m.anchorId,m.relation).ok);}
 const record={sessions:{[stage.id]:pack(state)},best:{},randomHorseByDifficulty:{easy:descriptor},randomDifficulty:'easy',playingStageId:stage.id};
 const page=await browser.newPage({viewport:{width:420,height:840},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 await page.addInitScript(r=>localStorage.setItem('family-tree-game:preview-v7:v1',JSON.stringify(r)),record);
 await page.route('https://**/*',r=>{
 const u=r.request().url();const p=pictures.get(u);
 if(p)return r.fulfill({status:200,contentType:p.type,body:p.bytes});
 return r.abort();
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/?v7=1&giveup=direct');
 await page.locator('[data-resume-start]:enabled').waitFor();
 await page.locator('[data-resume-start]').click();
 await page.locator('body.playing').waitFor();
 const counts=async()=>{
  await page.locator('.horse-photo').evaluateAll(async a=>{for(const x of a)x.loading='eager';await Promise.allSettled(a.map(x=>x.decode()));});
  await page.waitForTimeout(500);
  return page.evaluate(()=>{
   const view=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight;};
   const all=[...document.querySelectorAll('#nodes [data-node],#hand [data-card]')].filter(view);
   return {cards:all.length,photos:all.filter(x=>{const i=x.querySelector('img.horse-photo');return i&&i.naturalWidth>0&&!i.hidden&&view(i);}).map(x=>x.dataset.node||x.dataset.card)};
  });
 };
 await page.evaluate(()=>document.fonts.ready);
 const board=await counts();console.log('BOARD_COUNTS',board);assert.ok(board.photos.length>board.cards/2&&board.photos.length>=7);
 await page.screenshot({path:'capture-output/horse-board.jpg',type:'jpeg',quality:92,animations:'disabled'});
 await page.locator('#give-up-button').click();
 await page.locator('#modal-content [data-action="give-up"]').click();
 await page.waitForFunction(()=>document.querySelectorAll('#nodes [data-node]').length===12);
 const answer=await counts();console.log('ANSWER_COUNTS',answer);assert.equal(answer.cards,12);assert.ok(answer.photos.length>=7);
 await page.screenshot({path:'capture-output/horse-answer.jpg',type:'jpeg',quality:92,animations:'disabled'});
 await fs.writeFile('capture-output/credits.json',JSON.stringify({board,answer,credits:credits.filter(p=>answer.photos.includes(p.id)||board.photos.includes(p.id)),seed:descriptor.seed},null,2));
}finally{await browser.close();server.close();}
