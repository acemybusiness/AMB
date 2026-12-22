import fs from 'node:fs'
import assert from 'node:assert/strict'
import {Script} from 'node:vm'
const read = path => fs.readFileSync('public/'+path,'utf8')
const products = JSON.parse(read('catalog.json'))
const ids = new Set()
assert(Array.isArray(products) && products.length)
for (const item of products) {
  const id = item.permanent_app_id
  assert(/^[a-z0-9-]+$/.test(id) && !ids.has(id), 'Invalid or duplicate app ID')
  ids.add(id)
  for (const key of Object.keys(item)) assert(['permanent_app_id','name','category','tagline','description','features','icon','splash','marketplace_status','demo_enabled','version','app_path'].includes(key),'Unexpected catalog field')
  for (const key of ['name','category','description','splash']) assert(typeof item[key]==='string' && item[key].trim(), id+' needs '+key)
  assert(Array.isArray(item.features) && item.features.every(f=>typeof f==='string'))
  assert(['coming_soon','available','preview'].includes(item.marketplace_status))
  assert(typeof item.demo_enabled==='boolean' && (!item.demo_enabled || ['pick-a-square-v8','myp-football','myp-basketball','myp-hockey','myp-baseball','myp-soccer'].includes(id)))
  if(item.app_path){assert(['football/','basketball/','hockey/','baseball/','soccer/'].includes(item.app_path));assert(item.permanent_app_id==='myp-'+item.app_path.slice(0,-1));assert(fs.existsSync('public/'+item.app_path+'index.html'))}
  for (const path of [item.splash,item.icon].filter(Boolean)) assert(/^(?:[a-f0-9]{16}\.(?:webp|png)|myp-(?:football|basketball)(?:-cover\.svg|-icon\.png|\.svg)|myp-(?:football|basketball|hockey|soccer|baseball)-amb-splash\.webp)$/.test(path) && fs.existsSync('public/'+path),'Missing artwork for '+id)
}
const demo = read('pick-a-square/index.html')
new Script(demo.split('<script id="msa-v1-app">')[1].split('</script>')[0])
new Script(read('market.js'))
for (const content of [read('index.html'),read('catalog.json'),read('market.js'),read('market.css'),demo.replace(/https:\/\/site\.api\.espn\.com(?=[/;'\"])/g,'')]) {
  assert(!/https?:\/\/|\/api\/|\/checkout|\/admin|\/purchases|BEGIN [A-Z ]*PRIVATE KEY|[\w.-]+@[\w.-]+\.[a-z]{2,}/i.test(content),'Review external link, private route or sensitive data')
}
for (const m of demo.matchAll(/url\("([a-z0-9.\/-]+)"\)/gi)) assert(!m[1].includes('..') && fs.existsSync('public/pick-a-square/'+m[1]),m[1])
console.log(products.length+' listings, artwork and scripts checked')

assert(demo.includes('demoCopyright') && demo.includes('© 2026 ACE MY BUSINESS') && demo.includes('DEMO'))
assert(!/\.download\b|exportPNG|navigator\.share|serviceWorker\.register|rel=["']manifest|data-act=["']png|href=["'].*?\/play\//i.test(demo),'Public demo must not include paid delivery or export code')
for(const name of ['index.html','market.js','pick-a-square/index.html']){
 const content=read(name)
 assert(content.includes('$9.99')&&content.includes('$67')&&!/\$(19\.99|56\.99|37\b|136\b)/.test(content),name)
 if(name!=='market.js')assert(content.includes('$19 ')||content.includes('$19/'),name)
 if(name!=='market.js')assert(content.includes('$99'),name)
}
for(const file of fs.readdirSync('public',{recursive:true}))assert(!/webmanifest|(^|[\\/])(sw\.js|play|checkout|admin|private|.*\.zip|.*\.apk)([.\\/]|$)/i.test(file),file)

for(const [sport,version] of [['football','4.8.16'],['basketball','1.5.0'],['hockey','1.2.0'],['baseball','1.2.2'],['soccer','1.2.0']]){const html=read(sport+'/index.html');assert(html.includes('v'+version));assert(html.includes('href="../index.html"'));for(const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)){if(/application\/json/.test(m[1]||'')){if(m[2].trim())JSON.parse(m[2]);}else new Script(m[2]);}assert(!/BEGIN [A-Z ]*PRIVATE KEY|[A-Za-z0-9._-]+@(?:gmail|outlook)\.com/i.test(html));}
console.log('All five MYP apps,versions,return links and inline scripts checked');

const seasonNode={textContent:""};for(const match of read("football/index.html").matchAll(/<script src="(season-data-\d+\.js)"><\/script>/g)){const code=read("football/"+match[1]);new Script(code).runInNewContext({document:{getElementById:()=>seasonNode}})};const nflSeed=JSON.parse(seasonNode.textContent);assert.deepEqual(nflSeed.myPicks,{});assert(nflSeed.games.length>200);console.log("Football season chunks reconstruct exactly; no personal picks embedded");

for(const sport of ["football","basketball","hockey","baseball","soccer"]){const html=read(sport+"/index.html");assert(html.includes("myp-demo-watermark"));assert(html.includes("../myp-demo.js?v=1"));}assert(read("market.js").includes("Try demo"));

import {gunzipSync} from 'node:zlib'
for(const [sport,league] of [['baseball','mlb'],['soccer','mls']]){
  const html=read(sport+'/index.html'),window={}
  for(const [,path] of html.matchAll(/<script src="(season-\d+\.js)"><\/script>/g))
    new Script(read(sport+'/'+path)).runInNewContext({window},{timeout:2000})
  const data=JSON.parse(gunzipSync(Buffer.from(window.seasonData,'base64')))
  assert.equal(data.sport,league)
  assert.equal(Object.keys(data.teams).length,30)
  assert(!data.picks && !data.track && !html.includes('function exportBackup'))
  assert.equal(new Set(data.games.map(g=>g.id)).size,data.games.length)
  assert(data.games.some(g=>g.season===2027 && g.type==='R'))
  assert(data.games.every(g=>data.teams[g.h] && data.teams[g.a] && Number.isFinite(Date.parse(g.utc))))
  console.log(sport,data.games.length,'games checked')
}
