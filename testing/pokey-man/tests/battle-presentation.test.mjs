import test from 'node:test';
import assert from 'node:assert/strict';
import {createHero} from '../engine/progression.js';
import {createBattle,resolveRound,legalActions} from '../engine/combat.js';
import {presentationKey,visiblePartyActor,snapshotActor} from '../engine/battle-presentation.js';
const guard=(b,id)=>legalActions(b,id).find(a=>a.type==='guard');
test('real cooperative round produces an ordered single-execution trace for both seats, no additional attacks',()=>{
 const before=createBattle({heroes:[createHero('GARIO'),createHero('LUCI')],encounterId:'C005',seed:2345,mode:'coop'});
 const actions=['GARIO','LUCI'].map(id=>guard(before,id));
 const after=resolveRound(before,actions),repeat=resolveRound(before,actions);
 assert.deepEqual(after,repeat,'observational trace retains deterministic combat');assert.equal(before.presentationTurns,undefined);
 assert.equal(after.round,before.round+1);const slots=after.presentationTurns;assert(slots.length>=2);
 const party=slots.filter(t=>t.actorId!=='enemy');assert.deepEqual(new Set(party.map(t=>t.actorId)),new Set(['GARIO','LUCI']));assert.equal(party.length,2);
 for(const t of party){assert.equal(t.actionType,'guard');assert.match(t.text,/guards\./);assert.equal(t.round,before.round);assert(after.actors.find(a=>a.id===t.actorId).acted)}
 const fromLog=after.log.filter(t=>/ guards\./.test(t));assert.deepEqual(party.map(t=>t.text),fromLog);assert.equal(visiblePartyActor(before,'GARIO').id,'GARIO');assert.equal(visiblePartyActor(before,'LUCI').id,'LUCI');assert.equal(visiblePartyActor(before,'GARIO',{localPending:true}).id,'LUCI');
 for(const t of party)assert.equal(visiblePartyActor(after,'GARIO',{turn:t}).id,t.actorId);
 const enemy=slots.find(t=>t.actorId==='enemy');if(enemy&&enemy.targetId!=='enemy')assert.equal(visiblePartyActor(after,'GARIO',{turn:enemy}).id,enemy.targetId);
 assert(presentationKey('duel',after));assert.equal(presentationKey('duel',before),null);assert.equal(snapshotActor(after.actors[0],party[0]).stamina,party[0].actors.find(a=>a.id===after.actors[0].id).stamina);
});
test('local companion is displayed only when selecting its move or when its real turn executes',()=>{
 const b=createBattle({heroes:[createHero('LUCI')],encounterId:'C001',seed:9182,mode:'solo',helper:{name:'Penny Page',echoes:['T007','T003','T009'],badges:0}});
 assert.equal(visiblePartyActor(b,'LUCI').id,'LUCI');assert.equal(visiblePartyActor(b,'LUCI',{helperSelecting:true}).id,'helper');
 const actions=['LUCI','helper'].map(id=>guard(b,id));
 const next=resolveRound(b,actions),turns=next.presentationTurns.filter(t=>['LUCI','helper'].includes(t.actorId));
 assert.equal(turns.length,2);assert.equal(new Set(turns.map(t=>t.actorId)).size,2);
 for(const t of turns){const actor=visiblePartyActor(next,'LUCI',{turn:t});assert.equal(actor.id,t.actorId);assert.equal(t.actionType,'guard')}
 assert.equal(visiblePartyActor(next,'LUCI').id,'LUCI');
 const duplicate=resolveRound(b,[actions[0],actions[0],actions[1]]);assert.equal(duplicate.round,b.round);assert.equal(duplicate.presentationTurns,undefined);
});
