import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import {directory} from '../server/pokey-directory.mjs';
import {PokeyNetwork, validatePokeyAction} from '../engine/network.js';
export function fixture(){
 const sql=new DatabaseSync(':memory:');
 sql.exec('CREATE TABLE players(id TEXT PRIMARY KEY); INSERT INTO players VALUES("1"),("2"),("3"),("4");'.replaceAll('"',"'")+fs.readFileSync(new URL('../server/pokey-directory.sql',import.meta.url),'utf8'));
 const env={GARIO_DIRECTORY_KEY:'test-only-pokey-fixture-secret-not-production',DB:{prepare(q){return {bind(...a){this.a=a;return this},first(){return sql.prepare(q).get(...this.a||[])},all(){return {results:sql.prepare(q).all(...this.a||[])}},run(){return {meta:sql.prepare(q).run(...this.a||[])}}}}}};
 async function call(action,body,who=1,ip='203.0.113.20',origin='https://fixture.test'){
 const actor=who===0?null:{id:String(who),role:who===4?'player':'admin'};
 const r=await directory(new Request('https://fixture.test/api/pokey-directory/'+action,{method:'POST',headers:{'Content-Type':'application/json','Origin':origin,'CF-Connecting-IP':ip},body:JSON.stringify(body)}),env,actor);
 return [r.status,await r.json()]
 }
 return {sql,env,call};
}
const body=(mode='online',key='a'.repeat(32),code='ABCDEFGH')=>({mode,key,code});
const storage=()=>{const m=new Map();return {setItem:(k,v)=>m.set(k,v),getItem:k=>m.has(k)?m.get(k):null,removeItem:k=>m.delete(k)}};
const pause=()=>new Promise(r=>setTimeout(r,25));
function hub(){
 const rooms=new Map();let seq=0;
 return {async connect(secret,cb,mode){const key=mode+secret,id='peer'+(++seq);if(!rooms.has(key))rooms.set(key,new Map());const peers=rooms.get(key);peers.set(id,cb);
 queueMicrotask(()=>{for(const [p,c] of peers)if(p!==id){c.join(id);cb.join(p)}});
 return {id,send(m,target){for(const [p,c] of peers)if(p!==id&&(!target||target===p))queueMicrotask(()=>c.message(JSON.parse(JSON.stringify(m)),id));},close(){peers.delete(id);for(const c of peers.values())queueMicrotask(()=>c.leave(id));}}}};
}
export const makeState=heroes=>({schema:2,rev:0,mode:'coop',phase:'world',players:Object.fromEntries(heroes.map(h=>[h,{x:0,y:0,hero:h}])),pending:{}});
export const validateState=s=>!!(s?.schema===2&&Number.isSafeInteger(s.rev)&&s.phase==='world'&&s.mode==='coop'&&s.players?.GARIO&&s.players?.LUCI&&typeof s.pending==='object');
export const applyAction=(s,a,hero)=>{if(a.type==='move')s.players[hero].x++;else if(a.type==='choose')s.pending[hero]=a.choiceId;else return null;return s};
test('authenticated isolated directory, network filtering, atomic guest admission, verifier separation, expiry',async()=>{
 const f=fixture();
 const check=async(action,b,who,want,ip,origin)=>{const [status,v]=await f.call(action,b,who,ip,origin);assert.equal(status,want,JSON.stringify(v));return v};
 await check('list',body(),0,401);await check('list',body(),4,403);await check('list',body(),1,403,undefined,'https://evil.test');
 await check('create',body('local'),1,200);
 assert.equal((await check('list',body('online'),2,200)).rooms.length,0);
 assert.equal((await check('list',body('local'),2,200,'198.51.100.20')).rooms.length,0);
 assert.deepEqual((await check('list',body('local'),2,200)).rooms,[{code:'ABCDEFGH',label:'Room ABCDEFGH',players:1}]);
 const stored=f.sql.prepare('select * from pokey_waiting_rooms').get();assert.notEqual(stored.host_hash,body().key);assert.notEqual(stored.network_hash,'203.0.113.20');assert.notEqual(stored.host_verify,stored.host_hash);
 const both=await Promise.all([f.call('join',body('local','b'.repeat(32)),2),f.call('join',body('local','c'.repeat(32)),3)]);assert.deepEqual(both.map(x=>x[0]).sort(),[200,409]);
 const win=both.findIndex(x=>x[0]===200),winner=win+2,key=(win===0?'b':'c').repeat(32),guest=both[win][1];assert.match(guest.signal,/^[a-f0-9]{32}$/);assert.equal(guest.remoteVerify,stored.host_verify);
 const host=await check('host',body('local'),1,200);assert.equal(host.signal,guest.signal);assert.match(host.remoteVerify,/^[a-f0-9]{64}$/);assert.notEqual(host.remoteVerify,guest.remoteVerify);
 await check('close',body('local'),2,404);
 assert.equal((await check('list',body('local'),2,200)).rooms.length,0);
 await check('release',body('local',key),winner,200);
 const fresh=await check('join',body('local','d'.repeat(32)),3,200);assert.notEqual(fresh.signal,guest.signal);assert.notEqual((await check('host',body('local'),1,200)).remoteVerify,host.remoteVerify);
 f.sql.prepare('update pokey_waiting_rooms set expires_at=0').run();assert.equal((await check('list',body('local'),2,200)).rooms.length,0);
 await check('create',body('online'),1,200);assert.equal((await check('list',body(),2,200,'198.51.100.8')).rooms.length,1);
 await check('join',body('online','e'.repeat(32)),2,200,'198.51.100.8');
 await check('close',body(),1,200);assert.equal((await check('list',body(),2,200)).rooms.length,0);
});
for(const mode of ['local','online'])test('two independently connected clients '+mode+': seat exclusivity, host reducer, privacy, replay, pause and rejoin',async()=>{
 const fx=fixture(),bus=hub(),hs=storage(),gs=storage();let now=10000;
 const build=(who,store)=>new PokeyNetwork({makeState,applyAction,validateState,storage:store,now:()=>now,autoTick:false,connect:(s,c,m)=>bus.connect(s,c,m),request:async(a,b)=>{const [status,v]=await fx.call(a,b,who,mode==='online'&&who===2?'198.51.100.8':'203.0.113.20');if(status!==200)throw Error(v.error);return v}});
 let h=build(1,hs),g=build(2,gs);
 await h.create(mode);assert.equal((await g.list(mode)).length,1);assert(h.choose('GARIO'));assert.equal(h.start(),false);
 await g.join(h.code,mode);now+=5100;await h.tick();await pause();assert(h.getStatus().connected);assert(g.getStatus().connected);
 assert.equal(g.choose('GARIO'),false);assert(g.choose('LUCI'));await pause();assert(h.getLobby().ready);assert(h.start());await pause();assert.equal(g.getStatus().phase,'playing');
 assert(h.action({type:'move',dir:'east'}));assert(g.action({type:'move',dir:'west'}));await pause();assert.equal(h.full.players.GARIO.x,1);assert.equal(h.full.players.LUCI.x,1);assert.equal(g.getState().players.LUCI.x,1);
 assert(h.action({type:'choose',choiceId:'private-host-choice'}));assert(g.action({type:'choose',choiceId:'private-guest-choice'}));await pause();assert.deepEqual(h.getState().pending,{GARIO:'private-host-choice'});assert.deepEqual(g.getState().pending,{LUCI:'private-guest-choice'});
 assert.deepEqual(g.getState().pendingReady,{GARIO:true,LUCI:true});
 assert.equal(g.action({type:'battle',action:{type:'technique',actorId:'GARIO'}}),false);
 g._send({v:1,t:'action',seq:0,action:{type:'move',dir:'east'}});g._send({v:1,t:'state',rev:999,state:makeState(['GARIO','LUCI'])});await pause();assert.equal(h.full.players.LUCI.x,1);assert(h.revision<999);
 const code=h.code;g.suspend();await pause();assert(h.getStatus().paused);assert.equal(h.action({type:'move',dir:'east'}),false);
 g=build(2,gs);await g.restore();await pause();assert.equal(g.code,code);assert(g.getStatus().connected);assert(h.getStatus().connected);
 assert(g.action({type:'move',dir:'north'}));await pause();assert.equal(h.full.players.LUCI.x,2);
 h.suspend();await pause();assert(g.getStatus().paused);h=build(1,hs);await h.restore();await pause();assert(h.getStatus().connected);assert.equal(g.getState().players.LUCI.x,2);assert(h.action({type:'move',dir:'south'}));await pause();assert.equal(g.getState().players.GARIO.x,2);
 await g.close();await h.close();assert.equal(h.getStatus().role,'idle');assert.equal(g.getStatus().role,'idle');
});
test('action actor injection rejects other hero and strips matching external seat',()=>{assert.equal(validatePokeyAction({type:'move',heroId:'LUCI',dir:'north'},'GARIO'),null);assert.deepEqual(validatePokeyAction({type:'battle',action:{actorId:'GARIO',type:'technique'}},'GARIO'),{type:'battle',action:{actorId:'GARIO',type:'technique'}})});

test('actual Pokey Man campaign reducer integrates with reversed host/guest hero order',async()=>{
 const engine=await import('../engine/game-state.js');
 const f=fixture(),bus=hub();let now=10000;
 const make=who=>new PokeyNetwork({makeState:engine.makeState,applyAction:engine.applyAction,validateState:engine.validateState,storage:storage(),now:()=>now,autoTick:false,connect:(s,c,m)=>bus.connect(s,c,m),request:async(a,b)=>{const [status,v]=await f.call(a,b,who);if(status!==200)throw Error(v.error);return v}});
 const h=make(1),g=make(2);await h.create('local');assert(h.choose('LUCI'));await g.join(h.code,'local');now+=5100;await h.tick();await pause();assert(g.choose('GARIO'));await pause();assert(h.start());await pause();
 const start=g.getState();assert(engine.validateState(start));assert.equal(h.getStatus().hero,'LUCI');assert.equal(g.getStatus().hero,'GARIO');
 assert(h.action({type:'move',dir:'north'}));assert(g.action({type:'move',dir:'north'}));await pause();
 const state=h.getState();assert.equal(state.players.LUCI.y,start.players.LUCI.y-1);assert.equal(state.players.GARIO.y,start.players.GARIO.y-1);assert.deepEqual(g.getState().players,state.players);
 assert(g.action({type:'stance',stance:'Control'}));await pause();assert.equal(h.getState().players.GARIO.hero.stance,'Control');assert.equal(g.getState().players.GARIO.hero.stance,'Control');
 await h.close();await g.close();
});

test('real co-op campaign battle waits for both private selections then resolves one shared turn',async()=>{
 const engine=await import('../engine/game-state.js'),combat=await import('../engine/combat.js');
 const f=fixture(),bus=hub();let now=10000;
 const makeState=ids=>{const s=engine.makeState(ids);s.phase='battle';s.battle=combat.createBattle({heroes:ids.map(id=>s.players[id].hero),encounterId:'C001',seed:42,mode:'coop'});s.battleKey='fixture';return s};
 const make=who=>new PokeyNetwork({makeState,applyAction:engine.applyAction,validateState:engine.validateState,storage:storage(),now:()=>now,autoTick:false,connect:(s,c,m)=>bus.connect(s,c,m),request:async(a,b)=>{const [status,v]=await f.call(a,b,who);if(status!==200)throw Error(v.error);return v}});
 const h=make(1),g=make(2);await h.create('online');assert(h.choose('GARIO'));await g.join(h.code,'online');now+=5100;await h.tick();await pause();assert(g.choose('LUCI'));await pause();assert(h.start());await pause();
 const ga=combat.legalActions(h.getState().battle,'GARIO').find(a=>a.type==='guard'),la=combat.legalActions(g.getState().battle,'LUCI').find(a=>a.type==='guard');
 assert(h.action({type:'battle',action:ga}));await pause();assert.equal(h.getState().battle.round,1);assert.equal(g.getState().battle.round,1);assert.equal(g.getState().pending.GARIO,undefined);assert.equal(g.getState().pendingReady.GARIO,true);
 assert(g.action({type:'battle',action:la}));await pause();assert.equal(h.getState().battle.round,2);assert.deepEqual(g.getState().battle,h.getState().battle);assert.deepEqual(g.getState().pending,{});assert.deepEqual(h.getState().pending,{});
 await h.close();await g.close();
});

