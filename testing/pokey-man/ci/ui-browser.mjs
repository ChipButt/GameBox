// Actual Pokey Man UI smoke: static game files + real GameBox Worker loopback auth.
// POKEY_SIGNAL_MODE=fixture swaps only the WebRTC adapter on loopback.
// POKEY_SIGNAL_MODE=real leaves production JS untouched and uses actual Trystero.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {DatabaseSync} from 'node:sqlite';
import {WORLD,tileWalkable,encounterAvailable,npcOccupant} from '../data/world.js';
const browserTypes=await import('playwright').catch(()=>import('/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));const browserName=process.env.POKEY_BROWSER==='webkit'?'webkit':'chromium';const chromium=browserTypes[browserName];
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),repo=path.resolve(base,'../..');
const workerRoot=path.join(repo,'cloudflare'),workerPath=path.join(workerRoot,'gamebox.mjs');
const suite=process.env.POKEY_UI_SUITE||'all',signalMode=process.env.POKEY_SIGNAL_MODE||'fixture';
if(!['fixture','real'].includes(signalMode))throw Error('Select a verified signalling test mode');
const realWorker=fs.existsSync(workerPath)&&fs.readFileSync(workerPath,'utf8').includes('/api/pokey-directory/');
if(!realWorker&&process.env.POKEY_LOCAL_FIXTURE!=='1')throw Error('Missing isolated GameBox Worker route: wire server/NETWORK-INTEGRATION.md first; use POKEY_LOCAL_FIXTURE=1 only for direct-handler local fixtures.');
const app=realWorker?(await import(pathToFileURL(workerPath))).default:null;
const Direct=realWorker?null:await import('../server/pokey-directory.mjs');
const sql=new DatabaseSync(':memory:');
if(realWorker){
 for(const n of ['test-schema.sql','migration.sql','gario-directory.sql']){const f=path.join(workerRoot,n);if(fs.existsSync(f))sql.exec(fs.readFileSync(f,'utf8'))}
}else sql.exec('CREATE TABLE players(id TEXT PRIMARY KEY); CREATE TABLE sessions(token_hash TEXT PRIMARY KEY,player_id TEXT NOT NULL,expires_at INTEGER NOT NULL);');
sql.exec(fs.readFileSync(path.join(base,'server/pokey-directory.sql'),'utf8'));
const hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join('');
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const cookies={};for(let i=1;i<=6;i++){const token=String(i).repeat(64);const role=i===6?'player':'admin';if(realWorker)sql.prepare('INSERT INTO players(id,username,display_name,role) VALUES(?,?,?,?)').run(String(i),'fixture-pokey-'+i,'Fixture '+i,role);else sql.prepare('INSERT INTO players VALUES(?)').run(String(i));sql.prepare('INSERT INTO sessions VALUES(?,?,?)').run(await digest(token),String(i),Math.floor(Date.now()/1000)+7200);cookies[i]='__Host-gb_session='+token}
const env={GARIO_DIRECTORY_KEY:'fixture-only-pokey-no-production-key',DB:{prepare(q){return {bind(...a){this.a=a;return this},first(){return sql.prepare(q).get(...this.a||[])},all(){return {results:sql.prepare(q).all(...this.a||[])}},run(){return {meta:sql.prepare(q).run(...this.a||[])}}}},batch(items){return items.map(i=>i.run())}}};
const read=async req=>{const chunks=[];for await(const c of req)chunks.push(c);return Buffer.concat(chunks)};
const media={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg','.m4a':'audio/mp4','.wav':'audio/wav'};
const signalRooms=new Map();
function testSignal(b){
 if(!['local','online'].includes(b.mode)||!/^[a-f0-9]{32}$/.test(b.secret)||!/^[a-f0-9]{32}$/.test(b.peer))return null;
 const key=b.mode+':'+b.secret;let room=signalRooms.get(key);if(!room){room=new Map();signalRooms.set(key,room)}
 const push=(id,m)=>{const p=room.get(id);if(p&&p.queue.length<256)p.queue.push(m)};
 if(b.op==='join'){if(!room.has(b.peer)){const old=[...room.keys()];room.set(b.peer,{queue:[]});for(const other of old){push(other,{type:'join',peer:b.peer});push(b.peer,{type:'join',peer:other})}}return {ok:true}}
 const peer=room.get(b.peer);if(!peer)return {ok:false};
 if(b.op==='leave'){room.delete(b.peer);for(const other of room.keys())push(other,{type:'leave',peer:b.peer});if(!room.size)signalRooms.delete(key);return {ok:true}}
 if(b.op==='send'){for(const other of room.keys())if(other!==b.peer&&(!b.target||b.target===other))push(other,{type:'message',peer:b.peer,message:b.message});return {ok:true}}
 if(b.op==='poll')return {ok:true,events:peer.queue.splice(0)};
 return null;
}
const fixtureAdapter=`async function fixtureRoom(secret,callbacks,mode){
 const peer=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');let closed=false,busy=false;
 const call=(op,extra={})=>fetch('/__pokey-fixture-signal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,secret,mode,peer,...extra}),keepalive:op==='leave'}).then(r=>r.json());
 await call('join');const poll=async()=>{if(closed||busy)return;busy=true;try{const r=await call('poll');if(!closed)for(const e of r.events||[]){if(e.type==='message')callbacks.message(e.message,e.peer);else callbacks[e.type]?.(e.peer)}}catch{}finally{busy=false}};
 const timer=setInterval(poll,55);return {send(message,target){if(!closed)return call('send',{message,target}).catch(()=>{});return Promise.resolve()},close(){if(!closed){closed=true;clearInterval(timer);call('leave').catch(()=>{})}}};
}`;
const gamePrefix='/testing/pokey-man/';
const server=http.createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://127.0.0.1'),p=url.pathname;
 if(p.startsWith('/api/pokey-directory/')){
  const body=await read(req),fixtureActor=String(req.headers['x-fixture-actor']||''),syntheticCookie=cookies[fixtureActor]||'',headers=new Headers({'Content-Type':req.headers['content-type']||'','Origin':'https://gamebox.chipinworks.co.uk','Cookie':syntheticCookie,'CF-Connecting-IP':req.headers['x-fixture-network']||'203.0.113.20'});
  const request=new Request('https://gamebox.chipinworks.co.uk'+p,{method:req.method,headers,body:req.method==='GET'?undefined:body});
  let r;if(realWorker)r=await app.fetch(request,env);else{let id=syntheticCookie?fixtureActor:null;r=await Direct.directory(request,env,id?{id,role:id==='6'?'player':'admin'}:null)}
  const responseBody=Buffer.from(await r.arrayBuffer());if(r.status>=400){let msg='';try{msg=String(JSON.parse(responseBody.toString()).error||'').slice(0,160)}catch{}console.log('WORKER_FIXTURE_HTTP',p.split('/').at(-1),'actor',syntheticCookie?fixtureActor:'none',r.status,msg)}
  res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(responseBody)
 }
 if(p==='/__pokey-fixture-signal'&&signalMode==='fixture'&&req.method==='POST'){const b=JSON.parse((await read(req)).toString());const v=testSignal(b);res.writeHead(v?200:400,{'Content-Type':'application/json'});return res.end(JSON.stringify(v||{ok:false}))}
 if(!p.startsWith(gamePrefix)){res.writeHead(404);return res.end()}
 let file=path.resolve(base,decodeURIComponent(p.slice(gamePrefix.length)||'index.html'));if(!file.startsWith(base+path.sep)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);return res.end()}
 let data=fs.readFileSync(file);if(signalMode==='fixture'&&file===path.join(base,'engine/network.js')){const source=data.toString();assert(source.includes('connect=openPokeyRoom'));data=Buffer.from(source.replace('connect=openPokeyRoom','connect=fixtureRoom')+'\n'+fixtureAdapter)}
 const headers={'Content-Type':media[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','Accept-Ranges':'bytes'};
 const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');if(range){const start=+range[1],end=Math.min(data.length-1,range[2]?+range[2]:data.length-1);if(start>=data.length||end<start){res.writeHead(416,{'Content-Range':'bytes */'+data.length});return res.end()}res.writeHead(206,{...headers,'Content-Range':'bytes '+start+'-'+end+'/'+data.length,'Content-Length':end-start+1});return res.end(data.subarray(start,end+1))}
 res.writeHead(200,{...headers,'Content-Length':data.length});res.end(data)
 }catch(e){console.error('fixture server',e);res.writeHead(500).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+gamePrefix,shots=path.join(base,'artifacts','pokey-ui',signalMode+'-'+suite);fs.mkdirSync(shots,{recursive:true});
const errors=[],browser=await chromium.launch({headless:true,...(process.env.POKEY_BROWSER_EXECUTABLE?{executablePath:process.env.POKEY_BROWSER_EXECUTABLE}:{}),args:browserName==='chromium'?['--no-sandbox']:[]});
const wait=async(p,f,a,timeout=30000)=>p.waitForFunction(f,a,{timeout});
async function openBoot(p,method='keyboard',capture=null){
 const start=p.locator('[data-act="bootStart"]:not(:disabled)');await start.waitFor({timeout:20000});
 assert(await p.locator('.boot-logo').isVisible(),'original title logo visible');await wait(p,()=>{const i=document.querySelector('.boot-logo');return i?.complete&&i.naturalWidth===160},undefined,12000);
 await wait(p,()=>{const i=document.querySelector('.boot-art img');return i?.complete&&i.naturalWidth===160&&i.naturalHeight===116},undefined,12000);
 const size=await p.locator('#screenPanel').evaluate(e=>({scroll:e.scrollHeight,client:e.clientHeight}));assert(size.scroll<=size.client+3,'splash fits the whole LCD');
 if(capture)await p.screenshot({path:path.join(shots,capture+'.png')});
 if(method==='hardware')await p.locator('[data-control="start"]').tap();else if(method==='touch')await start.tap();else await p.keyboard.press('Enter');
 await p.locator('[data-act="solo"]').waitFor();
}
const make=async(w=390,h=844,who=1,ip='203.0.113.20',checkpoint=null)=>{
 const c=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block'});await c.route('**/api/pokey-directory/**',r=>r.continue({headers:{...r.request().headers(),'x-fixture-actor':String(who),'x-fixture-network':ip}}));if(checkpoint)await c.addInitScript(({id,snapshot})=>{localStorage.setItem('pokey.man.v2.'+id,JSON.stringify(snapshot))},{id:Object.keys(checkpoint.players)[0],snapshot:checkpoint});const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(url))errors.push('asset '+r.status()+' '+r.url())});await p.goto(url);await openBoot(p,w===320?'hardware':'touch','boot-'+w);return{c,p,w,h}
};
const act=(p,a)=>p.locator('[data-act="'+a+'"]');
const click=(p,a)=>act(p,a).click();
const shot=async(p,name)=>{if(await p.locator('.battle-intro').count())await p.locator('.battle-intro').waitFor({state:'detached',timeout:3000});return p.screenshot({path:path.join(shots,name+'.png')})};
const save=(p,id)=>p.evaluate(id=>JSON.parse(localStorage.getItem('pokey.man.v2.'+id)||'null'),id);
const hostSession=p=>p.evaluate(()=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null'));
const hostState=async p=>(await hostSession(p))?.full;
const worldReady=p=>p.locator('#worldHud').waitFor({state:'visible'});
async function canvas(p){await wait(p,()=>{const c=document.getElementById('gameCanvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,colors=new Set(),pixel=(x,y)=>{const i=(y*c.width+x)*4;return d[i+3]?((d[i]<<16)|(d[i+1]<<8)|d[i+2]):-1};let horizontal=0,vertical=0;for(let y=0;y<c.height-4;y+=4)for(let x=0;x<c.width-4;x+=4){const v=pixel(x,y);if(v<0)continue;colors.add(v);if(pixel(x+4,y)!==v)horizontal++;if(pixel(x,y+4)!==v)vertical++}return colors.size>=3&&horizontal>=10&&vertical>=10},undefined,20000)}
async function fit(f){const p=f.p;const b=await p.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,viewW:window.innerWidth,viewH:window.innerHeight,controls:[...document.querySelectorAll('[data-control]')].map(x=>{const r=x.getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom}}),display:document.getElementById('display').getBoundingClientRect().height}));assert(b.width<=b.viewW+1&&b.height<=b.viewH+1,JSON.stringify(b));assert(b.controls.every(r=>r.l>=0&&r.t>=0&&r.r<=b.viewW+1&&r.b<=b.viewH+1),JSON.stringify(b));assert(b.display>=225,JSON.stringify(b))}
async function audioReady(p,track,loop){
 await wait(p,({track,loop})=>{const a=document.querySelector('#pokeyMusic');return a?.dataset.track===track&&a.loop===loop&&a.readyState>=2&&(a.currentTime>0||!a.paused)&&!a.error},{track,loop},20000);
}
async function solo(w,h,hero){
 const f=await make(w,h);try{const p=f.p;await fit(f);await audioReady(p,'title',false);assert(await p.locator('.retro-menu .menu-list button').evaluateAll(bs=>bs.every(b=>getComputedStyle(b).borderTopWidth==='0px')),'one framed title menu, no individual card borders');await shot(p,'menu-'+w);await click(p,'options');await shot(p,'retro-options-'+w);await click(p,'option:textSpeed:fast');await click(p,'option:battleAnimation:off');await click(p,'option:music:off');await wait(p,()=>document.querySelector('#pokeyMusic')?.paused===true);await click(p,'option:soundEffects:off');assert(await p.locator('#pokeySfx').evaluate(a=>a.paused));assert.equal(await act(p,'option:textSpeed:fast').getAttribute('aria-pressed'),'true');await p.reload();await openBoot(p,'keyboard');await act(p,'options').waitFor();await click(p,'options');assert.equal(await act(p,'option:battleAnimation:off').getAttribute('aria-pressed'),'true');assert.equal(await act(p,'option:music:off').getAttribute('aria-pressed'),'true');assert.equal(await act(p,'option:soundEffects:off').getAttribute('aria-pressed'),'true');await wait(p,()=>document.querySelector('#pokeyMusic')?.paused===true);await click(p,'option:textSpeed:normal');await click(p,'option:battleAnimation:on');await click(p,'option:music:on');await click(p,'option:soundEffects:on');await click(p,'optionsDone');await audioReady(p,'title',false);await wait(p,()=>{const a=document.querySelector('#pokeySfx');return a?.dataset.effect==='confirm'&&a.readyState>=2&&!a.error},undefined,12000);for(const dir of ['north','west','east','south']){const button=p.locator('[data-control="'+dir+'"]');assert.equal((await button.textContent()).trim(),'','direction marking must not use a Unicode emoji glyph');const mark=button.locator('.direction-mark');assert(await mark.isVisible(),'physical direction shape visible');const bounds=await button.boundingBox();await p.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);await p.mouse.down();await p.locator('[data-control="'+dir+'"].pressed').waitFor();await shot(p,'pressed-'+dir+'-'+w);await p.mouse.up();assert(!(await button.evaluate(e=>e.classList.contains('pressed'))),'release clears direction depression')};const dpad=await p.locator('[data-control="south"]').boundingBox();await p.mouse.move(dpad.x+dpad.width/2,dpad.y+dpad.height/2);await p.mouse.down();await p.locator('[data-control="south"].pressed').waitFor();await shot(p,'pressed-dpad-'+w);await p.mouse.up();for(let i=0;i<5;i++){if(await p.locator('[data-act="solo"].focus-mark').count())break;await p.keyboard.press('ArrowUp')}const ab=await p.locator('[data-control="a"]').boundingBox();await p.mouse.move(ab.x+ab.width/2,ab.y+ab.height/2);await p.mouse.down();await p.locator('[data-control="a"].pressed').waitFor();await act(p,'hero:'+hero).waitFor();assert(await p.locator('[data-act="hero:GARIO"]').textContent().then(t=>t.includes('GARETH')));await shot(p,'pressed-A-'+w);await p.mouse.up();await click(p,'hero:'+hero);await shot(p,'choose-'+hero+'-'+w);assert(await act(p,'soloStart').evaluate(e=>e.classList.contains('primary')&&e.classList.contains('focus-mark')),'Start adventure must be visibly selected');await p.locator('[data-control="start"]').tap();await completeSoloMentor(p,hero,w);await worldReady(p);await audioReady(p,'world',true);await canvas(p);await fit(f);await shot(p,'world-'+hero+'-'+w);
 const before=await save(p,hero);await p.locator('[data-control="north"]').tap();await wait(p,({hero,rev})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.rev>rev,{hero,rev:before.rev});const after=await save(p,hero);assert.equal(after.players[hero].y,before.players[hero].y-1);
 await p.keyboard.press('ArrowUp');await wait(p,({hero,rev})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.rev>rev,{hero,rev:after.rev});
 // Hold one physical direction through several authoritative moves; sample actual canvas
 // frames in between tile commits to prove visible intermediate positions, not just tile jumps.
 const heldBefore=await save(p,hero),m=WORLD[heldBefore.mapId],hp=heldBefore.players[hero];const safeDir=Object.keys(dirs).find(d=>{let [dx,dy]=dirs[d];return [1,2,3,4].every(n=>tileWalkable(m,hp.x+dx*n,hp.y+dy*n,heldBefore.quest)&&!m.npcs.some(npc=>npc.x===hp.x+dx*n&&npc.y===hp.y+dy*n))});
 assert(safeDir,'four clear cells for real held-input test');const heldButton=p.locator('[data-control="'+safeDir+'"]'),heldBounds=await heldButton.boundingBox();await p.mouse.move(heldBounds.x+heldBounds.width/2,heldBounds.y+heldBounds.height/2);await p.mouse.down();const sampleTask=p.evaluate(hero=>new Promise(resolve=>{const c=document.getElementById('gameCanvas'),begin=performance.now(),rows=[];const sample=now=>{const rev=JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)).rev,pos=c.dataset.visualX+','+c.dataset.visualY;let hash=null;if(rows.length%3===0){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;hash=2166136261;for(let k=0;k<d.length;k+=61)hash=Math.imul(hash^d[k],16777619)}rows.push({rev,pos,hash});if(now-begin>=320)resolve(rows);else requestAnimationFrame(sample)};requestAnimationFrame(sample)}),hero);await new Promise(r=>setTimeout(r,320));await p.mouse.up();const samples=await sampleTask;const frames=new Set(samples.filter(x=>x.hash!==null).map(x=>x.hash)),positions=new Map();for(const sample of samples){if(!positions.has(sample.rev))positions.set(sample.rev,new Set());positions.get(sample.rev).add(sample.pos)}console.log('UI_MOTION_SAMPLES',w,samples.length,frames.size,JSON.stringify([...positions].map(([r,p])=>[r,[...p]])));await shot(p,'held-walk-'+w);const heldAfter=await save(p,hero),[dx,dy]=dirs[safeDir],moveCount=Math.abs(heldAfter.players[hero].x-hp.x)+Math.abs(heldAfter.players[hero].y-hp.y);assert(moveCount>=2&&(browserName==='webkit'||moveCount<=4),'held D-pad moves consecutive authoritative tiles');assert(!(await heldButton.evaluate(e=>e.classList.contains('pressed'))),'held direction releases cleanly');for(let n=1;n<=moveCount;n++)assert(tileWalkable(m,hp.x+dx*n,hp.y+dy*n,heldBefore.quest)&&!npcOccupant(m,hp.x+dx*n,hp.y+dy*n,heldBefore.helper?.id),'held movement cannot cross a blocked tile or NPC');assert.equal(heldAfter.players[hero].x,hp.x+dx*moveCount);assert.equal(heldAfter.players[hero].y,hp.y+dy*moveCount);if(browserName==='webkit'){assert(samples.length>=2,'headless WebKit provided at least two real rendering frames');assert(new Set(samples.map(x=>x.pos)).size>=2,'WebKit visually moved during held input');console.log('UI_WEBKIT_FRAME_CADENCE',samples.length,'fractional visual position observed',samples.some(x=>x.pos.split(',').some(n=>Number(n)%1!==0)))}else{assert(frames.size>=2,'canvas refreshed with real walking/camera frames');assert([...positions.values()].some(p=>p.size>=2),'visual actor translates between authoritative tile commits')}await p.waitForTimeout(200);assert.equal((await save(p,hero)).rev,heldAfter.rev,'holding repeat stops when physical direction released');console.log('UI_HELD_SMOOTH_WALK',w,safeDir,moveCount,frames.size);
 await p.locator('[data-control="select"]').tap();await p.getByRole('heading',{name:'Quest Journal'}).waitFor();await shot(p,'journal-'+w);await p.keyboard.press('Escape');await p.getByRole('heading',{name:'Adventure menu'}).waitFor();await click(p,'book');await p.getByRole('heading',{name:'Little Black Book'}).waitFor();assert.equal(await p.locator('[data-act^="book:C"]').count(),100);assert(await p.locator('#toast').isHidden(),'world notice must not cover Book stats');await shot(p,'book-'+w);
 await p.keyboard.press('Escape');await p.getByRole('button',{name:'Continue adventure',exact:true}).click();await worldReady(p);await trainerNoticeProof(p,hero,w);await soloTutorial(p,hero,w);console.log('UI_SOLO_PASS',hero,w);
 }catch(e){await shot(f.p,'FAIL-solo-'+hero+'-'+w).catch(()=>{});throw e}finally{await f.c.close()}
}
const arrows={north:'ArrowUp',south:'ArrowDown',east:'ArrowRight',west:'ArrowLeft'},dirs={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]};

// Real path finder over collision-checked map geometry; exclusively feeds visible keyboard
// controls. No debug state, teleport, scripted game mutation or injected saves.
function routeSolo(state,hero,target,exact=false){
 const map=WORLD[state.mapId],p=state.players[hero],q=[[p.x,p.y,[]]],seen=new Set([p.x+','+p.y]);
 for(let i=0;i<q.length;i++){const [x,y,route]=q[i];if(Math.abs(x-target.x)+Math.abs(y-target.y)<=(exact?0:1))return route;
  for(const [direction,[dx,dy]] of Object.entries(dirs)){const a=x+dx,b=y+dy,k=a+','+b;if(!seen.has(k)&&tileWalkable(map,a,b,state.quest)&&!npcOccupant(map,a,b,state.helper?.id)){seen.add(k);q.push([a,b,[...route,direction]])}}
 }return null
}
async function walkSolo(p,hero,target,exact=false){
 let s=await save(p,hero);const route=routeSolo(s,hero,target,exact);assert(route&&route.length<140,'required interior/NPC must be physically reachable');
 for(const direction of route){const before=s, [dx,dy]=dirs[direction];await p.keyboard.press(arrows[direction]);await wait(p,({hero,rev})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.rev>rev,{hero,rev:before.rev},10000);s=await save(p,hero);assert.equal(s.players[hero].x,before.players[hero].x+dx);assert.equal(s.players[hero].y,before.players[hero].y+dy)}
 return route.length;
}
async function reachDialogueAction(p,target){
 await p.locator('.dialogue-box').waitFor({timeout:20000});
 for(let n=0;n<25;n++){if(await act(p,target).isVisible())return;const a=act(p,'dialogueAdvance');if(await a.isVisible()){await p.keyboard.press('Enter');continue}await p.waitForTimeout(80)}
 throw Error('Could not reach real dialogue action '+target);
}
async function dialogueLayout(p){
 const b=await p.evaluate(()=>{const d=document.querySelector('#display').getBoundingClientRect(),p=document.querySelector('.dialogue-box').getBoundingClientRect(),c=document.querySelector('#gameCanvas').getBoundingClientRect();return {ratio:p.height/d.height,top:p.top-d.top,bottom:d.bottom-p.bottom,screen:d.height,canvas:c.height,canvasVisible:getComputedStyle(document.querySelector('#gameCanvas')).visibility==='visible',text:document.querySelector('.dialogue-text')?.getAttribute('aria-label')}});assert(b.ratio<=.49&&b.top>=b.screen*.5&&b.bottom<12,'dialogue only occupies lower portion of screen');assert(b.canvasVisible&&b.canvas>=b.screen*.97,'native world remains visible inside bezel border');assert(b.text?.length>0,'accessible page text present');await canvas(p);return b;
}
async function completeSoloMentor(p,hero,w){
 const stage=async()=> (await save(p,hero))?.tutorial?.stage;
 const awaitStage=async(expected)=>wait(p,({hero,expected})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.tutorial?.stage===expected,{hero,expected});
 await awaitStage('intro');await reachDialogueAction(p,'tutorialContinue');await dialogueLayout(p);assert((await p.locator('.dialogue-heading').textContent()).includes('Swinger Sam'));await shot(p,'mentor-intro-'+w);
 const initial=await save(p,hero);await p.keyboard.press('ArrowUp');await p.keyboard.press('Escape');assert.equal((await save(p,hero)).mapId,'I105');assert.equal((await save(p,hero)).players[hero].x,initial.players[hero].x);assert(await p.locator('.dialogue-box').isVisible(),'mandatory mentor conversation cannot be dismissed');
 for(let page=0;page<3;page++){await reachDialogueAction(p,'tutorialContinue');const before=await save(p,hero);if(page>0)await shot(p,'mentor-story-'+page+'-'+w);await click(p,'tutorialContinue');await wait(p,({hero,rev})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null').rev>rev,{hero,rev:before.rev})}
 await awaitStage('approach');await worldReady(p);
 // Reload and continue the actual saved tutorial, not a new adventure.
 if(w===320){await p.reload();await openBoot(p,'keyboard');await act(p,'solo').waitFor();await click(p,'solo');await click(p,'hero:'+hero);assert((await act(p,'soloStart').textContent()).includes('Continue'));await p.locator('[data-control="start"]').tap();await awaitStage('approach');await worldReady(p)}
 const teacher=WORLD.I105.npcs.find(n=>n.id==='C001');assert(teacher);const steps=await walkSolo(p,hero,teacher);assert(steps>=2,'mentor requires real walking actions');await p.keyboard.press('Enter');await awaitStage('starter');await act(p,'tutorialChooseStarter:T001').waitFor();await starterLayout(p);await shot(p,'mentor-starter-choice-'+hero+'-'+w);if(w===320){await p.keyboard.press('ArrowDown');assert(await act(p,'tutorialChooseStarter:T002').evaluate(e=>e.classList.contains('focus-mark')));await p.keyboard.press('ArrowUp');await p.keyboard.press('Enter')}else await click(p,'tutorialChooseStarter:T001');await awaitStage('starterLesson');await reachDialogueAction(p,'tutorialContinue');await shot(p,'mentor-starter-lesson-'+hero+'-'+w);await click(p,'tutorialContinue');await awaitStage('inventory');
 await reachDialogueAction(p,'tutorialInventory');await p.locator('[data-control="start"]').tap();await act(p,'tutorialUse').waitFor();await shot(p,'mentor-inventory-'+w);await click(p,'tutorialUse');await awaitStage('battleGuard');await act(p,'battleGuard').waitFor();await audioReady(p,'battle',true);await wait(p,hero=>document.querySelector('canvas[data-actor="'+hero+'"]')?.dataset.artKind==='native-rear',hero,12000);const nativeArt=await p.locator('canvas[data-actor="'+hero+'"]').evaluate(c=>({w:c.width,h:c.height}));assert(nativeArt.w>=48&&nativeArt.h>=48,'actual matching rear artwork should use its larger source-derived pixel canvas');await shot(p,'mentor-practice-guard-'+w);
 await click(p,'battleGuard');await awaitStage('battleAttack');await selectFirstTechnique(p);for(let i=0;i<35&&(await stage())==='battlePractice';i++){const s=await save(p,hero);await selectFirstTechnique(p);await wait(p,({hero,rev})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null').rev>rev,{hero,rev:s.rev})}
 await awaitStage('battleResult');await act(p,'battleFinish').waitFor();if((await save(p,hero)).battle?.status==='won')await audioReady(p,'victory',false);await click(p,'battleFinish');await awaitStage('finish');await reachDialogueAction(p,'tutorialContinue');await dialogueLayout(p);await shot(p,'mentor-finish-'+w);await click(p,'tutorialContinue');await awaitStage('complete');
 const fresh=await save(p,hero);assert.equal(fresh.mapId,'O01');assert.equal(fresh.players[hero].hero.xp,0);assert.equal(fresh.players[hero].hero.inventory.CON01,3);console.log('UI_MENTOR_SOLO_COMPLETE',hero,w,steps+' legal study steps');
}
async function starterLayout(p){
 const result=await p.evaluate(()=>{const panel=document.querySelector('.starter-choice'),portrait=panel.querySelector('canvas.starter-mentor'),buttons=[...panel.querySelectorAll('.starter-option')],rect=panel.getBoundingClientRect();return {portrait:portrait?.width>0&&portrait?.height>0,scroll:panel.scrollHeight,client:panel.clientHeight,rows:buttons.length,inside:buttons.every(b=>{const r=b.getBoundingClientRect();return r.top>=rect.top&&r.bottom<=rect.bottom})}});
 assert(result.portrait&&result.rows===3&&result.inside&&result.scroll<=result.client+3,'starter choice fully visible inside LCD '+JSON.stringify(result));
}
async function selectFirstTechnique(p){
 await wait(p,()=>!document.querySelector('.battle-playback')&&(!!document.querySelector('.battle-techniques')||!!document.querySelector('[data-act="battleTechniques"]')),undefined,20000);
 const open=act(p,'battleTechniques');if(await open.isVisible())await open.click();
 await p.locator('.battle-techniques').waitFor({timeout:12000});
 await act(p,'battleAct').first().click();
}
async function verifyBattleLayout(p,kind){
 const d=await p.evaluate(kind=>{const box=document.querySelector('#screenPanel'),selector=kind==='command'?'.battle-command':'.battle-techniques',target=document.querySelector(selector);const r=target?.getBoundingClientRect(),b=box.getBoundingClientRect();return {has:!!target,within:r&&r.top>=b.top-1&&r.bottom<=b.bottom+1,scroll:box.scrollHeight,client:box.clientHeight,columns:kind==='command'&&target?getComputedStyle(target).gridTemplateColumns.split(' ').length:0}},kind);
 assert(d.has&&d.within&&d.scroll<=d.client+4,'compact battle '+kind+' fits the LCD '+JSON.stringify(d));if(kind==='command')assert.equal(d.columns,2);
}
async function capturePartyPlayback(p,battle,prefix){
 const party=battle.actors.filter(a=>a.side==='hero').map(a=>a.id);
 const traces=battle.presentationTurns.map((t,i)=>({...t,index:i})).filter(t=>party.includes(t.actorId));
 assert.equal(traces.length,2,'both active party members really executed one action in this round');
 for(const t of traces){await wait(p,({id,i})=>document.querySelector('.battle-playback')?.dataset.playbackActor===id&&document.querySelector('.battle-playback')?.dataset.playbackStep===String(i)&&document.querySelector('.battle-scene')?.dataset.activeParty===id,{id:t.actorId,i:t.index},12000);assert.equal(await p.locator('canvas[data-battle-side="party"]').count(),1);assert.equal(await p.locator('canvas[data-battle-side="party"]').getAttribute('data-actor'),t.actorId);assert.equal(await p.locator('canvas[data-battle-side="party"]').getAttribute('data-art-kind'),'native-rear');assert.equal(await p.locator('.battle-command').count(),0,'cannot choose another action during playback');await shot(p,prefix+'-turn-'+t.actorId)}
}
async function trainerNoticeProof(p,hero,w){
 const npc=WORLD.O01.npcs.find(n=>n.id==='C005');assert(npc,'actual opening route trainer exists');
 // Real cardinal approach from three tiles, not test state injection.
 await walkSolo(p,hero,{x:npc.x+3,y:npc.y},true);
 await wait(p,hero=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.trainerAlerts?.[hero]?.npcId==='C005',hero);
 assert(!(await save(p,hero)).interactions?.[hero],'notice is optional, no forced battle/dialogue');
 await wait(p,()=>document.querySelector('#gameCanvas')?.dataset.trainerAlert?.includes('C005'));
 await shot(p,'trainer-noticed-'+w);
 await p.keyboard.press('Escape');await wait(p,hero=>!JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.trainerAlerts?.[hero],hero);
 await walkSolo(p,hero,{x:npc.x+4,y:npc.y},true);await walkSolo(p,hero,{x:npc.x+3,y:npc.y},true);
 await wait(p,hero=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.trainerAlerts?.[hero]?.npcId==='C005',hero);
 // Player may accept or keep walking; accept from two tiles, visible trainer steps into facing range.
 await walkSolo(p,hero,{x:npc.x+2,y:npc.y},true);
 await p.keyboard.press('Enter');await wait(p,hero=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.trainerApproaches?.[hero]?.npcId==='C005',hero);
 await wait(p,()=>document.querySelector('#gameCanvas')?.dataset.trainerApproach?.includes('C005'));
 await shot(p,'trainer-approach-'+w);
 await reachDialogueAction(p,'choice:duel');await dialogueLayout(p);await shot(p,'trainer-facing-'+w);
 await p.keyboard.press('Escape');await wait(p,hero=>{const s=JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null');return !s?.trainerApproaches?.[hero]&&!s?.interactions?.[hero]&&s?.phase==='world'},hero);
 console.log('UI_OPTIONAL_TRAINER_NOTICE_PASS',hero,w);
}
async function proveNativeOpponents(p,hero,w){
 for(const id of ['C003','C004']){
  const n=WORLD.O02.npcs.find(n=>n.id===id);assert(n);
  await walkSolo(p,hero,n);await p.keyboard.press('Enter');await reachDialogueAction(p,'choice:duel');await click(p,'choice:duel');
  await wait(p,({hero,id})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.battle?.encounterId===id,{hero,id},15000);
  await wait(p,()=>document.querySelector('canvas[data-actor="enemy"]')?.dataset.artKind==='native-extended-front');
  const art=await p.locator('canvas[data-actor="enemy"]').evaluate(c=>({w:c.width,h:c.height}));assert(art.w>48&&art.h>130,'actual original publisher upper portrait with matched full-body continuation');
  await verifyBattleLayout(p,'command');await shot(p,'native-original-opponent-'+id+'-'+w);
  await click(p,'battleFlee');await act(p,'battleFinish').waitFor({timeout:15000});await click(p,'battleFinish');await worldReady(p);
 }
}
async function soloTutorial(p,hero,w){
 let steps=0;
 for(const to of ['O02','I105']){
  const s=await save(p,hero),portal=WORLD[s.mapId].portals.find(x=>x.to===to);assert(portal,'expected actual portal '+to);steps+=await walkSolo(p,hero,portal,true);await p.keyboard.press('Enter');
  await wait(p,({hero,to})=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.mapId===to,{hero,to},12000);
  await worldReady(p);await canvas(p);await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await shot(p,(to==='O02'?'market-lane-':'sam-study-')+hero+'-'+w);if(to==='O02'&&w===390)await proveNativeOpponents(p,hero,w);
 }
 const mentor=WORLD.I105.objects.find(x=>x.id==='mentor');assert(mentor);steps+=await walkSolo(p,hero,mentor);await p.keyboard.press('Enter');await reachDialogueAction(p,'choice:close');await dialogueLayout(p);await shot(p,'mentor-dialogue-'+hero+'-'+w);await click(p,'choice:close');await worldReady(p);
 if(w===390){const helper=WORLD.I105.npcs.find(x=>x.helperId==='helper1'||x.id==='helper1');assert(helper);steps+=await walkSolo(p,hero,{x:helper.x,y:helper.y+2},true);steps+=await walkSolo(p,hero,{x:helper.x,y:helper.y+1},true);await p.keyboard.press('Enter');await reachDialogueAction(p,'choice:recruit');await click(p,'choice:recruit');await wait(p,hero=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.helper?.id==='helper1',hero);await worldReady(p)}
 const npc=WORLD.I105.npcs.find(x=>x.id==='C001');assert(npc);steps+=await walkSolo(p,hero,npc);await p.keyboard.press('Enter');await reachDialogueAction(p,'choice:duel');await dialogueLayout(p);await shot(p,'trainer-dialogue-'+hero+'-'+w);await p.keyboard.press('Escape');await worldReady(p);await p.keyboard.press('Enter');await reachDialogueAction(p,'choice:duel');await click(p,'choice:duel');await act(p,'battleGuard').waitFor({timeout:15000});await wait(p,hero=>JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.battle?.encounterId==='C001',hero,12000);
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await wait(p,hero=>document.querySelector('canvas[data-actor="'+hero+'"]')?.dataset.artKind==='native-rear',hero);assert.equal(await p.locator('canvas[data-battle-side="party"]').count(),1,'one active party actor in command view');await wait(p,()=>document.querySelector('canvas[data-actor="enemy"]')?.dataset.artKind==='native-derived-front');if(w===390){await click(p,'battleHelper');await wait(p,()=>document.querySelector('.battle-scene')?.dataset.activeParty==='helper');assert.equal(await p.locator('canvas[data-battle-side="party"]').count(),1);await shot(p,'local-companion-choice-'+w);await click(p,'battleBack')}await verifyBattleLayout(p,'command');await shot(p,'intro-battle-'+hero+'-'+w);await click(p,'battleTechniques');await verifyBattleLayout(p,'technique');await shot(p,'retro-techniques-'+hero+'-'+w);await click(p,'battleBack');if(w===390){await click(p,'battleGuard');await wait(p,hero=>!!JSON.parse(localStorage.getItem('pokey.man.v2.'+hero)||'null')?.battle?.presentationTurns?.length,hero,12000);const after=await save(p,hero);await capturePartyPlayback(p,after.battle,'solo-companion-'+w);await wait(p,()=>!document.querySelector('.battle-playback'),undefined,15000)}console.log('UI_INTERIOR_BATTLE_PASS',hero,w,steps+' real walking inputs');
}

function pairedRoute(state,hero,target,fixedPartner=false,exact=false){
 const other=Object.keys(state.players).find(id=>id!==hero),a=state.players[hero],b=state.players[other],map=WORLD[state.mapId],q=[[a.x,a.y,b.x,b.y,[]]],seen=new Set();
 for(let i=0;i<q.length&&i<100000;i++){const [hx,hy,gx,gy,route]=q[i],k=[hx,hy,gx,gy].join(',');if(seen.has(k))continue;seen.add(k);if(Math.abs(hx-target.x)+Math.abs(hy-target.y)<=(exact?0:1))return route;
  for(const slot of (fixedPartner?[0]:[0,1]))for(const [direction,[dx,dy]] of Object.entries(dirs)){const x=(slot?gx:hx)+dx,y=(slot?gy:hy)+dy;if(!tileWalkable(map,x,y,state.quest)||npcOccupant(map,x,y,state.helper?.id)||x===(slot?hx:gx)&&y===(slot?hy:gy)||Math.abs(x-(slot?hx:gx))+Math.abs(y-(slot?hy:gy))>7)continue;const item=slot?[hx,hy,x,y]:[x,y,gx,gy];if(!seen.has(item.join(',')))q.push([...item,[...route,[slot?other:hero,direction]]])}
 }return null
}
async function movePair(h,g,hero,dir){const state=await hostState(h.p),p=hero==='GARIO'?h.p:g.p;await wait(p,rev=>Number(document.querySelector('#display')?.dataset.stateRevision)>=rev&&document.querySelector('#screenPanel')?.hidden,state.rev,15000);await p.keyboard.press(arrows[dir]);await wait(h.p,rev=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full?.rev>rev,state.rev,12000);const after=await hostState(h.p),[dx,dy]=dirs[dir];assert.equal(after.players[hero].x,state.players[hero].x+dx);assert.equal(after.players[hero].y,state.players[hero].y+dy)}
async function completePairMentor(h,g,mode){
 const expectStage=(stage)=>wait(h.p,stage=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full?.tutorial?.stage===stage,stage,20000);
 await expectStage('intro');await reachDialogueAction(h.p,'tutorialContinue');await reachDialogueAction(g.p,'tutorialContinue');await dialogueLayout(h.p);await dialogueLayout(g.p);await shot(h.p,'mentor-intro-pair-'+mode);
 for(let page=0;page<3;page++){const expected='intro:'+(page+1)+':';for(const person of [h,g]){await wait(person.p,expected=>document.querySelector('.dialogue-box')?.dataset.dialogueStep?.startsWith(expected),expected,15000);await reachDialogueAction(person.p,'tutorialContinue')}await click(h.p,'tutorialContinue');await wait(h.p,page=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null').full.tutorial.seats.GARIO.introPage>page,page);await wait(g.p,expected=>document.querySelector('.dialogue-box')?.dataset.dialogueStep?.startsWith(expected),expected,15000);await reachDialogueAction(g.p,'tutorialContinue');await click(g.p,'tutorialContinue');await wait(h.p,page=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null').full.tutorial.seats.LUCI.introPage>page,page)}
 await expectStage('approach');const approachRev=(await hostState(h.p)).rev;for(const person of [h,g])await wait(person.p,rev=>Number(document.querySelector('#display')?.dataset.stateRevision)>=rev&&document.querySelector('#screenPanel')?.hidden,approachRev,15000);
 const teacher=WORLD.I105.npcs.find(n=>n.id==='C001');
 for(const [id,person] of [['GARIO',h],['LUCI',g]]){const before=await hostState(h.p),route=pairedRoute(before,id,teacher,true);assert(route&&route.length>=2,'real separate approach moves');for(const [pid,dir] of route)await movePair(h,g,pid,dir);await person.p.keyboard.press('Enter');await wait(h.p,id=>!!JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full?.tutorial?.seats?.[id]?.met,id,15000)}
 await expectStage('starter');for(const person of [h,g]){await act(person.p,'tutorialChooseStarter:T001').waitFor();await starterLayout(person.p)}await shot(h.p,'mentor-starter-choice-pair-'+mode);await click(h.p,'tutorialChooseStarter:T001');const guestChoice=mode==='local'?'T002':'T001';await click(g.p,'tutorialChooseStarter:'+guestChoice);await expectStage('starterLesson');assert.deepEqual((await hostState(h.p)).players.LUCI.hero.loadout,[guestChoice]);for(const [slot,person] of [['host',h],['guest',g]]){await reachDialogueAction(person.p,'tutorialContinue');await shot(person.p,'mentor-starter-lesson-'+slot+'-'+mode);await click(person.p,'tutorialContinue')}await expectStage('inventory');for(const person of [h,g]){await reachDialogueAction(person.p,'tutorialInventory');await person.p.locator('[data-control="start"]').tap();await act(person.p,'tutorialUse').waitFor();await click(person.p,'tutorialUse')}
 await expectStage('battleGuard');await act(h.p,'battleGuard').waitFor();await act(g.p,'battleGuard').waitFor();await shot(h.p,'mentor-practice-pair-'+mode);await click(h.p,'battleGuard');await click(g.p,'battleGuard');await expectStage('battleAttack');
 await selectFirstTechnique(h.p);await selectFirstTechnique(g.p);
 for(let i=0;i<35;i++){const s=await hostState(h.p);if(s.tutorial.stage==='battleResult')break;if(s.tutorial.stage!=='battlePractice'){await expectStage('battlePractice');continue}const round=s.battle.round;for(const [id,person] of [['GARIO',h],['LUCI',g]]){const a=s.battle.actors.find(x=>x.id===id);if(a?.stamina>0){await selectFirstTechnique(person.p)}}await wait(h.p,round=>{const s=JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full;return s?.battle?.round>round||s?.tutorial?.stage==='battleResult'},round,15000)}
 await expectStage('battleResult');await click(h.p,'battleFinish');await click(g.p,'battleFinish');await expectStage('finish');await reachDialogueAction(h.p,'tutorialContinue');await reachDialogueAction(g.p,'tutorialContinue');await click(h.p,'tutorialContinue');await reachDialogueAction(g.p,'tutorialContinue');await click(g.p,'tutorialContinue');await expectStage('complete');const s=await hostState(h.p);assert.equal(s.mapId,'O01');assert.equal(s.players.GARIO.hero.inventory.CON01,3);assert.equal(s.players.LUCI.hero.inventory.CON01,3);assert.deepEqual(s.players.GARIO.hero.loadout,['T001']);assert.deepEqual(s.players.LUCI.hero.loadout,[guestChoice]);console.log('UI_MENTOR_COOP_COMPLETE',mode,guestChoice);
}
async function resumeBattle(p){await p.reload();await openBoot(p,'keyboard');await Promise.race([act(p,'multi').waitFor({timeout:65000}),wait(p,()=>document.querySelector('.battle-top')?.textContent.includes('Round 2'),undefined,65000)]);if(await act(p,'multi').isVisible()){await click(p,'multi');await click(p,'resumeNetwork')}await wait(p,()=>document.querySelector('.battle-top')?.textContent.includes('Round 2'),undefined,65000)}
async function coop(mode){
 const h=await make(390,844,mode==='local'?1:3),g=await make(390,844,mode==='local'?2:4,mode==='online'?'198.51.100.8':'203.0.113.20');try{
 await click(h.p,'multi');await click(h.p,'host');const createdResponse=h.p.waitForResponse(r=>r.url().includes('/api/pokey-directory/create'));await click(h.p,'mode:'+mode);const created=await createdResponse;assert.equal(created.status(),200,'fixture Worker must admit synthetic admin');await h.p.locator('#screenPanel h2').filter({hasText:/Room [A-Z2-9]{8}/}).waitFor();await wait(h.p,()=>!!JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.code,undefined,15000);let hs=await hostSession(h.p);assert(hs?.code);let code=hs.code;await click(h.p,'hero:GARIO');await shot(h.p,'host-wait-'+mode);
 if(mode==='local'){const out=await make(390,844,5,'198.51.100.8');try{await click(out.p,'multi');await click(out.p,'join');const listResponse=out.p.waitForResponse(r=>r.url().includes('/api/pokey-directory/list'));await click(out.p,'mode:local');await listResponse;await out.p.getByRole('heading',{name:'Join a game'}).waitFor();await wait(out.p,()=>document.querySelector('#screenPanel')?.textContent.includes('No available rooms'),undefined,12000);assert.equal(await act(out.p,'joinRoom:'+code).count(),0)}finally{await out.c.close()}}
 await click(g.p,'multi');await click(g.p,'join');await click(g.p,'mode:'+mode);await act(g.p,'joinRoom:'+code).waitFor({timeout:15000});await shot(g.p,'room-list-'+mode);await click(g.p,'joinRoom:'+code);
 await wait(g.p,()=>document.querySelector('[data-act="hero:GARIO"]')?.disabled===true,undefined,65000);await click(g.p,'hero:LUCI');await wait(h.p,()=>document.querySelector('[data-act="hero:LUCI"]')?.disabled===true,undefined,20000);await shot(h.p,'host-ready-'+mode);await shot(g.p,'guest-ready-'+mode);
 await click(h.p,'networkStart');await completePairMentor(h,g,mode);await worldReady(h.p);await worldReady(g.p);await canvas(h.p);await canvas(g.p);await fit(h);await fit(g);await shot(h.p,'host-world-'+mode);await shot(g.p,'guest-world-'+mode);
 const before=await hostState(h.p);await movePair(h,g,'GARIO','north');await movePair(h,g,'LUCI','north');const moved=await hostState(h.p);assert.equal(moved.players.GARIO.y,before.players.GARIO.y-1);assert.equal(moved.players.LUCI.y,before.players.LUCI.y-1);
 // Navigate the actual map with physical keyboard actions, not an injected save.
 const npc=WORLD[moved.mapId].npcs.find(n=>encounterAvailable(n,moved.quest,moved.mapId));assert(npc,'No eligible real NPC on opening map');const route=pairedRoute(moved,'GARIO',{x:npc.x+2,y:npc.y},false,true);assert(route&&route.length<120,'opening NPC must be reachable by both heroes');
 for(const [hero,dir] of route)await movePair(h,g,hero,dir);
 await wait(h.p,()=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full?.trainerAlerts?.GARIO?.npcId==='C005',undefined,15000);
 await wait(h.p,()=>document.querySelector('#gameCanvas')?.dataset.trainerAlert?.includes('C005'));await shot(h.p,'host-trainer-noticed-'+mode);
 await h.p.keyboard.press('Enter');await wait(h.p,()=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full?.trainerApproaches?.GARIO?.npcId==='C005',undefined,15000);
 await wait(g.p,()=>document.querySelector('#gameCanvas')?.dataset.trainerApproach?.includes('C005'),undefined,15000);await shot(g.p,'guest-trainer-approach-'+mode);
 await reachDialogueAction(h.p,'choice:duel');await dialogueLayout(h.p);await shot(h.p,'host-trainer-dialogue-'+mode);await click(h.p,'choice:duel');await act(h.p,'battleGuard').waitFor();await act(g.p,'battleGuard').waitFor();assert(await h.p.locator('#toast').isHidden(),'world notice must not obscure tactics');for(const [p,id] of [[h.p,'GARIO'],[g.p,'LUCI']]){await wait(p,id=>document.querySelector('.battle-scene')?.dataset.activeParty===id&&document.querySelector('canvas[data-battle-side="party"]')?.dataset.artKind==='native-rear',id);assert.equal(await p.locator('canvas[data-battle-side="party"]').count(),1);assert.equal(await p.locator('canvas[data-actor="enemy"]').getAttribute('data-art-kind'),'native-derived-front')}await verifyBattleLayout(h.p,'command');await verifyBattleLayout(g.p,'command');await shot(h.p,'host-battle-'+mode);await shot(g.p,'guest-battle-'+mode);await click(h.p,'battleTechniques');await verifyBattleLayout(h.p,'technique');await shot(h.p,'coop-techniques-'+mode);await click(h.p,'battleBack');
 await click(h.p,'battleGuard');await wait(h.p,()=>document.querySelector('#screenPanel')?.textContent.includes('Waiting for your partner'),undefined,12000);assert.equal((await hostState(h.p)).battle.round,1);await click(g.p,'battleGuard');await wait(h.p,()=>JSON.parse(sessionStorage.getItem('pokey.private-session.v1')||'null')?.full?.battle?.round===2,undefined,15000);const resolved=await hostState(h.p);await Promise.all([capturePartyPlayback(h.p,resolved.battle,'host-coop-'+mode),capturePartyPlayback(g.p,resolved.battle,'guest-coop-'+mode)]);await wait(g.p,()=>document.querySelector('.battle-top')?.textContent.includes('Round 2'),undefined,15000);await shot(g.p,'shared-round-2-'+mode);
 // Resume from reload using the stored authenticated private session; battle remains
 // modal rather than world HUD, so use phase-specific readiness signals.
 const expected=await hostState(h.p);await resumeBattle(g.p);await shot(g.p,'guest-reload-'+mode);
 await resumeBattle(h.p);const resumed=await hostState(h.p);assert.equal(resumed.battle.round,2);assert.deepEqual(resumed.players,expected.players);
 console.log('UI_MULTIPLAYER_PASS',mode,signalMode,realWorker?'actual-worker':'direct-handler',route.length+' real movement inputs');
 }catch(e){await shot(h.p,'FAIL-host-'+mode).catch(()=>{});await shot(g.p,'FAIL-guest-'+mode).catch(()=>{});throw e}finally{await g.c.close();await h.c.close()}
}
async function campaignProofScreens(){
 const dir=process.env.POKEY_PROOF_DIR;if(!dir||!fs.existsSync(dir))return;
 const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort();
 for(const file of files){const saved=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));if(saved.mode!=='solo'||saved.phase!=='world'||!WORLD[saved.mapId])continue;
  const hero=Object.keys(saved.players)[0],f=await make(390,844,1,'203.0.113.20',saved);
  try{await click(f.p,'solo');await click(f.p,'hero:'+hero);assert((await act(f.p,'soloStart').textContent()).includes('Continue'));assert(await f.p.locator('.retro-save-summary').isVisible());if(saved.mapId==='O01')await shot(f.p,'retro-save-summary');await click(f.p,'soloStart');await worldReady(f.p);await canvas(f.p);await fit(f);const actual=await save(f.p,hero);assert.equal(actual.mapId,saved.mapId);assert.equal(actual.players[hero].x,saved.players[hero].x);assert.equal(actual.players[hero].y,saved.players[hero].y);await shot(f.p,'real-campaign-save-'+saved.mapId);console.log('UI_ACTUAL_CAMPAIGN_SAVE_PASS',saved.mapId,hero)}catch(e){await shot(f.p,'FAIL-campaign-save-'+saved.mapId).catch(()=>{});throw e}finally{await f.c.close()}
 }
}
try{
 console.log('UI fixture',realWorker?'actual GameBox Worker and session cookies':'isolated direct handler',signalMode==='real'?'actual Trystero WebRTC':'explicit loopback-only signal adapter (NOT real WebRTC)');
 if(suite==='solo'||suite==='all'){await solo(320,660,'GARIO');await solo(390,844,'LUCI');await campaignProofScreens()}
 if(suite==='local'||suite==='all')await coop('local');
 if(suite==='online'||suite==='all')await coop('online');
 assert.deepEqual(errors,[],'browser/page or asset errors');
}finally{await browser.close();await new Promise(r=>server.close(r))}

