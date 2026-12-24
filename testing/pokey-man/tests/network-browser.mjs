// Browser integration fixture using separate real Chromium profiles and the same pinned
// Trystero signalling implementation. No live account, DB, game data, or deployment.
const {chromium}=await import('playwright').catch(()=>import('/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import http from 'node:http';
import {directory} from '../server/pokey-directory.mjs';
const sql=new DatabaseSync(':memory:');sql.exec("CREATE TABLE players(id TEXT PRIMARY KEY); INSERT INTO players VALUES('1'),('2'),('3'),('4');"+fs.readFileSync(new URL('../server/pokey-directory.sql',import.meta.url),'utf8'));
const env={GARIO_DIRECTORY_KEY:'fixture-only-not-production-credential-pokey',DB:{prepare(q){return {bind(...a){this.a=a;return this},first(){return sql.prepare(q).get(...this.a||[])},all(){return {results:sql.prepare(q).all(...this.a||[])}},run(){return {meta:sql.prepare(q).run(...this.a||[])}}}}}};
const source=fs.readFileSync(new URL('../engine/network.js',import.meta.url),'utf8');
const html='<!doctype html><meta charset=utf-8><script type=module>import {PokeyNetwork} from "/network.js"; window.net=new PokeyNetwork({makeState:heroes=>({schema:2,rev:0,mode:"coop",phase:"world",players:Object.fromEntries(heroes.map(h=>[h,{x:0,hero:h}])),pending:{}}),applyAction:(s,a,h)=>{if(a.type==="move")s.players[h].x++;else if(a.type==="choose")s.pending[h]=a.choiceId;else return null;return s},validateState:s=>!!(s?.schema===2&&Number.isSafeInteger(s.rev)&&s.mode==="coop"&&s.players?.GARIO&&s.players?.LUCI&&s.pending),onStatus:s=>{document.body.dataset.status=JSON.stringify(s)},onLobby:l=>{document.body.dataset.lobby=JSON.stringify(l)},onState:(s)=>{document.body.dataset.state=JSON.stringify(s)}}); window.addEventListener("pagehide",()=>window.net.suspend()); window.net.restore().catch(()=>{}); </script><body>Local isolated Pokey Man network fixture</body>';
let server=http.createServer(async(req,res)=>{const path=new URL(req.url,'http://127.0.0.1').pathname;if(path==='/network.js'){res.writeHead(200,{'content-type':'text/javascript'});return res.end(source)}if(path.startsWith('/api/pokey-directory/')){try{let chunks=[];for await(const c of req)chunks.push(c);const actor={id:req.headers['x-fixture-actor']||'1',role:'admin'},headers={'Content-Type':req.headers['content-type']||'','Origin':'https://fixture.test','CF-Connecting-IP':req.headers['x-fixture-network']||'203.0.113.20'};const r=await directory(new Request('https://fixture.test'+path,{method:req.method,headers,body:Buffer.concat(chunks)}),env,actor);res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(Buffer.from(await r.arrayBuffer()))}catch(e){console.error(e);return res.writeHead(500).end()}}res.writeHead(200,{'content-type':'text/html'});res.end(html)});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
const wait=async(p,f,arg,timeout=65000)=>p.waitForFunction(f,arg,{timeout});
try{
 browser=await chromium.launch({headless:true,...(process.env.POKEY_BROWSER_EXECUTABLE?{executablePath:process.env.POKEY_BROWSER_EXECUTABLE}:{}),args:['--no-sandbox']});
 const make=async(who,ip='203.0.113.20')=>{const c=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});await c.route('**/api/pokey-directory/**',r=>r.continue({headers:{...r.request().headers(),'x-fixture-actor':String(who),'x-fixture-network':ip}}));const p=await c.newPage();p.on('console',m=>{if(m.type()==='error')console.log('browser console',m.text().slice(0,180))});p.on('pageerror',e=>console.log('browser error',String(e).slice(0,240)));await p.goto(url);await wait(p,()=>!!window.net);return{c,p}};
 const test=async(mode,hostId,guestId)=>{const h=await make(hostId),g=await make(guestId,mode==='online'?'198.51.100.8':'203.0.113.20');try{
  await h.p.evaluate(m=>net.create(m),mode);const code=await h.p.evaluate(()=>net.code);assert.equal(code.length,8);await h.p.evaluate(()=>net.choose('GARIO'));
  assert((await g.p.evaluate(m=>net.list(m),mode)).some(z=>z.code===code));if(mode==='local'){const outside=await make(guestId,'198.51.100.8');try{assert(!(await outside.p.evaluate(()=>net.list('local'))).some(z=>z.code===code))}finally{await outside.c.close()}}
  await g.p.evaluate(({code,mode})=>net.join(code,mode),{code,mode});
  await wait(h.p,()=>net.getStatus().connected);await wait(g.p,()=>net.getStatus().connected);assert.equal(await g.p.evaluate(()=>net.choose('GARIO')),false);assert(await g.p.evaluate(()=>net.choose('LUCI')));await wait(h.p,()=>net.getLobby().ready);
  assert(await h.p.evaluate(()=>net.start()));await wait(g.p,()=>net.getStatus().phase==='playing');
  assert(await h.p.evaluate(()=>net.action({type:'move',dir:'east'})));assert(await g.p.evaluate(()=>net.action({type:'move',dir:'west'})));
  await wait(h.p,()=>net.getState()?.players.LUCI.x===1);await wait(g.p,()=>net.getState()?.players.GARIO.x===1);
  await h.p.evaluate(()=>net.action({type:'choose',choiceId:'secret-host'}));await g.p.evaluate(()=>net.action({type:'choose',choiceId:'secret-guest'}));await wait(g.p,()=>net.getState()?.pending?.LUCI==='secret-guest');assert.deepEqual(await g.p.evaluate(()=>net.getState().pending),{LUCI:'secret-guest'});await wait(h.p,()=>net.getState()?.pendingReady?.LUCI);assert.deepEqual(await h.p.evaluate(()=>net.getState().pending),{GARIO:'secret-host'});
  await g.p.reload();await wait(g.p,()=>window.net?.getStatus().connected===true);await wait(g.p,()=>net.getStatus().phase==='playing');
  assert(await g.p.evaluate(()=>net.action({type:'move',dir:'north'})));await wait(h.p,()=>net.getState()?.players.LUCI.x===2);
  await h.p.reload();await wait(h.p,()=>window.net?.getStatus().connected===true);await wait(g.p,()=>net.getStatus().connected===true);assert.equal(await g.p.evaluate(()=>net.getState().players.LUCI.x),2);
  assert(await h.p.evaluate(()=>net.action({type:'move',dir:'south'})));await wait(g.p,()=>net.getState()?.players.GARIO.x===2);
  await g.p.evaluate(()=>net.close());await wait(h.p,()=>net.getStatus().paused===true);assert.equal(await h.p.evaluate(()=>net.action({type:'move',dir:'north'})),false);await h.p.evaluate(()=>net.close());
  console.log('POKEY '+mode.toUpperCase()+' REAL BROWSER WEBRTC, AUTH DIRECTORY, SEATS, REDUCER, PRIVACY, BOTH RELOADS AND PAUSE PASS');
 }finally{await g.c.close();await h.c.close()}};
 const results=await Promise.allSettled([test('local',1,2),test('online',3,4)]);for(const r of results)if(r.status==='rejected')console.error('BROWSER FAIL',String(r.reason));if(results.some(r=>r.status==='rejected'))process.exitCode=1;
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}

