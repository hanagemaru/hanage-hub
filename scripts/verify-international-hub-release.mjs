import assert from 'node:assert/strict';
import {readFile,appendFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const origin='https://hanage.app',slug='horse-pedigree-international',route='/games/'+slug+'/',play=origin+route+'play/';
const pages=[route,'/en'+route,route+'how-to-play/','/en'+route+'how-to-play/'];
async function get(url){const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(20000)});assert(r.ok,url+' '+r.status);return r;}
async function checkGame(){
 const manifest=await (await get(play+'ogp-manifest.json')).json();
 assert.match(manifest.image,/^ogp-[a-f0-9]{12}\.png$/);
 const img=Buffer.from(await (await get(play+manifest.image)).arrayBuffer());
 assert.equal(img.readUInt32BE(16),1200);assert.equal(img.readUInt32BE(20),630);
 assert.equal(manifest.image,'ogp-'+createHash('sha256').update(img).digest('hex').slice(0,12)+'.png');
 const html=await (await get(play)).text();assert(html.includes(play+manifest.image));assert(!html.includes('noindex,nofollow'));
 for(const file of ['tile.png','home.jpg','board.jpg','answer.jpg']){const r=await get(play+file);assert(r.headers.get('content-type')?.startsWith('image/'),file);}
 if(process.env.GITHUB_ENV)await appendFile(process.env.GITHUB_ENV,'INTERNATIONAL_OGP_URL='+play+manifest.image+'\n');
 console.log('INTERNATIONAL_GAME_PREFLIGHT_PASS',play+manifest.image);
}
function assertIntro(html,path){
 const button=html.match(/<a\b[^>]*class="buttonPrimary"[^>]*>/);
 assert(button&&button[0].includes('href="'+play+'"')&&button[0].includes('target="_blank"'),path+' play button');
}
async function checkBuilt(){
 for(const p of pages){const html=await readFile('out'+p+'index.html','utf8');assertIntro(html,p);assert(html.includes('og:image'),p+' missing OGP');}
 for(const p of ['/','/en/','/games/','/en/games/'])assert((await readFile('out'+p+'index.html','utf8')).includes(slug),p+' missing tile');
 const sitemap=await readFile('out/sitemap.xml','utf8');for(const p of pages)assert(sitemap.includes(origin+p),p+' missing sitemap');assert(sitemap.includes(play));
 for(const p of ['/privacy/','/en/privacy/'])assert((await readFile('out'+p+'index.html','utf8')).includes('Analytics settings'),p+' missing consent notice');
 console.log('INTERNATIONAL_HUB_BUILD_PASS');
}
async function checkLive(){
 for(let i=0;i<15;i++){try{
  for(const p of pages)assertIntro(await (await get(origin+p)).text(),p);
  for(const p of ['/','/en/','/games/','/en/games/'])assert((await (await get(origin+p)).text()).includes(slug),p+' missing tile');
  assert((await (await get(origin+'/sitemap.xml')).text()).includes(play));
  const redirect=await fetch('https://www.hanage.app'+route+'play/',{redirect:'manual'});
  assert.equal(redirect.status,302);assert.equal(redirect.headers.get('location'),play);
  await checkGame();console.log('INTERNATIONAL_HUB_LIVE_PASS');return;
 }catch(error){if(i===14)throw error;await new Promise(r=>setTimeout(r,3000));}}
}
const mode=process.argv[2];if(mode==='game')await checkGame();else if(mode==='built')await checkBuilt();else if(mode==='live')await checkLive();else throw Error('Unknown verification mode');
