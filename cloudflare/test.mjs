import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import app from './gamebox.mjs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync('test-schema.sql','utf8')+fs.readFileSync('migration.sql','utf8'))
const env={DB:{prepare(q){return {bind(...a){this.a=a;return this},first(){return db.prepare(q).get(...this.a||[])},all(){return {results:db.prepare(q).all(...this.a||[])}},run(){return {meta:db.prepare(q).run(...this.a||[])}}}},batch(items){return items.map(i=>i.run())}}}
const origin='https://gamebox.chipinworks.co.uk',cookies={}
async function call(w,p,b,status=200){
 const r=await app.fetch(new Request(origin+(p.startsWith('/')?p:'/api/'+p),{method:b?'POST':'GET',headers:{Origin:origin,Cookie:cookies[w]||'','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined}),env)
 let v=await r.json();assert.equal(r.status,status,p+JSON.stringify(v).slice(0,140));if(r.headers.has('Set-Cookie'))cookies[w]=r.headers.get('Set-Cookie').split(';')[0];return v}
let players=[]
for(let w of [1,2,3])players.push(await call(w,'register',{username:'user'+w,password:'randompassword123'}))
assert.equal((await call(1,'games')).length,25)
await call(1,'/library/testing/star-battle/',null,403)
await call(1,'social/request',{username:'user2'})
await call(2,'social/friend-response',{sender:players[0].id,status:'accepted'})
const recipient=players[1].id
await call(1,'social/challenge',{recipient,game_id:'testing-1'},403)
for(let n=1;n<=24;n++){
 await call(1,'social/challenge',{recipient,game_id:'advent-'+n})
 const ch=(await call(2,'social/list')).challenges.find(x=>x.status==='pending')
 await call(2,'social/challenge-response',{id:ch.id,status:'accepted'})
 const match_id=(await call(1,'matches/create',{challenge_id:ch.id})).id
 await call(3,'matches/state',{match_id},404)
 assert.equal((await call(1,'matches/ready',{match_id})).status,'waiting')
 assert.equal((await call(2,'matches/ready',{match_id})).status,'active')
 await call(1,'matches/score',{match_id,score:n})
 await call(1,'matches/score',{match_id,score:1000})
 await call(2,'matches/score',{match_id,score:12})
 const v=await call(2,'matches/state',{match_id})
 assert.equal(v.status,'completed');assert.equal(v.winner,n===12?null:n>12?players[0].id:players[1].id)
}
assert.equal((await call(1,'results')).length,24)
const code=(await call(1,'key',{})).key
await call(1,'logout',{});await call(1,'me',null,401)
await call(1,'recover',{code,password:'newpassword123'})
await call(1,'recover',{code,password:'newpassword123'},400)
await call(1,'login',{username:'user1',password:'newpassword123'})
let pin;global.fetch=async(u,r)=>{pin=JSON.parse(r.body).text.match(/is ([a-f0-9]{8})/)[1];return {ok:true}}
env.RESEND_API_KEY='test'
let email='test@example.org'
await call(1,'code',{email});await call(1,'verify',{email,code:pin})
await call(1,'logout',{});await call(1,'code',{email});await call(1,'recover',{email,code:pin,password:'changedpassword'})
await call(1,'login',{username:'user1',password:'changedpassword'})
console.log('PASS 24 match flows, result locks, draw, access, registration, recovery and simulated mail')


// Home Screen release contract. Run from cloudflare/ with Node 24.
const readPage=async path=>{
 const res=await app.fetch(new Request(origin+path,{headers:{Cookie:cookies[1]}}),env)
 assert.equal(res.status,200,path)
 const h=await res.text()
 assert.equal((h.match(/rel="manifest"/g)||[]).length,1)
 assert.match(h,/rel="manifest" href="\/manifest.webmanifest"/)
 assert.match(h,/name="apple-mobile-web-app-capable" content="yes"/)
 assert.match(h,/rel="apple-touch-icon" href="\/icons\/gamebox-180.png"/)
 return h
}
const home=await readPage('/')
await readPage('/?tab=Games')
const cfg=await (await app.fetch(new Request(origin+'/manifest.webmanifest'),env)).json()
assert.deepEqual([cfg.id,cfg.start_url,cfg.scope,cfg.display],['/','/','/','standalone'])
const script=home.split('<script>')[1].split('</script>')[0]
new Function(script)
assert.ok(!script.includes('BUILD_ID'))
const {version}=await (await app.fetch(new Request(origin+'/release.json'),env)).json()
assert.ok(script.includes("const build='"+version+"'"))
global.fetch=async()=>new Response('<html><head><link rel="manifest"></head></html>',{headers:{'Content-Type':'text/html'}})
for(const g of await call(1,'games'))await readPage('/library/'+g.path)
const updateSource=script.slice(script.indexOf('const build='),script.indexOf("if('serviceWorker' in navigator)"))
async function simulate(tab,auto,active=false,typed=false){
 const harness=new Function('tab','auto','frame','typed',`
 const me=tab?{}:null,mode='login',document={hidden:false},c={querySelector:()=>({value:typed?'query':''}),contains:()=>false};
 const button={hidden:false,dataset:{}},$=id=>id==='update'?button:{hidden:id==='stage',querySelectorAll:()=>[{value:typed?'value':''}]};
 let count=0;const location={reload(){count++}},sessionStorage={getItem:()=>null,setItem(){}},fetch=async()=>({ok:true,json:async()=>({version:'new'})});
 ${updateSource}
 return update(auto).then(()=>[count,button.hidden])`)
 return harness(tab,auto,active,typed)
}
for(const tab of ['Home','Games',null])assert.deepEqual(await simulate(tab,true),[1,false])
for(const tab of ['Play','Profile','Friends'])assert.deepEqual(await simulate(tab,true),[0,false])
assert.deepEqual(await simulate('Home',false),[0,false])
assert.deepEqual(await simulate('Home',true,true),[0,false])
assert.deepEqual(await simulate(null,true,false,true),[0,false])
assert.deepEqual(await simulate('Games',true,false,true),[0,false])
console.log('PASS standalone launch, all player game manifests, update and resume safeguards')


assert.match(home,/<button id="update" type="button" class="primary" onclick="manualUpdate\(\)">Update App<\/button>/)
assert.doesNotMatch(script,/\$\('update'\)\.hidden=true/)
for(const release of [version,'next',null]){
 const check=new Function('release',`
 const tab='Home',me={},document={hidden:false,querySelector:()=>null},frame=null;
 const button={hidden:false,dataset:{}},$=id=>id==='update'?button:{hidden:true};
 let msg='',count=0;const toast=v=>msg=v,location={reload(){count++}},fetch=async()=>({ok:!!release,json:async()=>({version:release})});
 ${updateSource}
 return update().then(()=>manualUpdate()).then(()=>({button,msg,count}))`)
 const {button,msg,count}=await check(release)
 assert.equal(button.hidden,false)
 assert.equal(button.disabled,false)
 assert.equal(button.textContent,'Update App')
 assert.equal(count,release==='next'?1:0)
 if(release!=='next')assert.match(msg,release?/up to date/:/connection/)
}
console.log('PASS persistent Update App button, current, newer and offline states')
