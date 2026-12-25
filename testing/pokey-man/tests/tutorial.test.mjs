import test from 'node:test';
import assert from 'node:assert/strict';
import {makeState} from '../engine/game-state.js';
import {beginTutorial,tutorialAction,isTutorialActive,tutorialPrompt} from '../engine/tutorial.js';
import {WORLD,tileWalkable} from '../data/world.js';
import {legalActions} from '../engine/combat.js';
const fixture=(ids=['GARIO'])=>beginTutorial(makeState(ids,ids.length===2?'coop':'solo'));
const send=(s,id,type,extra={})=>tutorialAction(s,{type,...extra},id);
function nearMentor(s,id){
  // Both authored seat starts are on row 5; approach the teacher's adjacent north/east floor.
  const p=s.players[id];
  if(p.x<10){s=send(s,id,'move',{dir:'east'});s=send(s,id,'move',{dir:'east'});} else {s=send(s,id,'move',{dir:'west'});s=send(s,id,'move',{dir:'south'});}
  assert.ok(s.tutorial.seats[id].moved);
  return send(s,id,'interact',{target:'C001'});
}
function actionFor(s,id,wanted){
 return legalActions(s.battle,id).find(x=>wanted==='guard'?x.type==='guard':x.type==='technique'&&x.techniqueId===(s.tutorial.seats[id].starter||'T001')&&x.targetId==='enemy');
}
const choices=['T001','T002','T005'];
for(const members of [['GARIO'],['LUCI'],['GARIO','LUCI']])for(const a of choices)for(const b of members.length===2?choices:[null])test('fresh guided lesson '+members.join('+')+' '+[a,b].join(','),()=>{
 const initial=makeState(members,members.length===2?'coop':'solo'), base=structuredClone(initial.players);let s=beginTutorial(initial);
 assert.equal(s.mapId,'I105');assert.ok(isTutorialActive(s));assert.equal(s.tutorial.stage,'intro');
 for(const id of members)assert.ok(tileWalkable(WORLD.I105,s.players[id].x,s.players[id].y,s.quest));
 assert.strictEqual(send(s,members[0],'interact',{target:'C001'}),s);
 assert.strictEqual(send(s,members[0],'move',{dir:'east'}),s);
 for(let page=0;page<3;page++){for(const id of members)s=send(s,id,'tutorialContinue');if(page<2)assert.equal(s.tutorial.stage,'intro');}
 assert.equal(s.tutorial.stage,'approach');
 assert.strictEqual(send(s,members[0],'tutorialContinue'),s);
 assert.strictEqual(send(s,members[0],'interact',{target:'I105>O02'}),s);
 for(const id of members)s=nearMentor(s,id);
 assert.equal(s.tutorial.stage,'starter');assert.strictEqual(send(s,members[0],'tutorialChooseStarter',{techniqueId:'bad'}),s);
 for(const [i,id] of members.entries()){const choice=i===0?a:b;s=send(s,id,'tutorialChooseStarter',{techniqueId:choice});assert.deepEqual(s.players[id].hero.loadout,[choice]);assert.strictEqual(send(s,id,'tutorialChooseStarter',{techniqueId:'T002'}),s);s=JSON.parse(JSON.stringify(s));}
 assert.equal(s.tutorial.stage,'starterLesson');for(const id of members)s=send(s,id,'tutorialContinue');
 assert.equal(s.tutorial.stage,'inventory');assert.equal(tutorialPrompt(s,members[0]).required,'use:CON01');
 assert.strictEqual(send(s,members[0],'use',{itemId:'CON02'}),s);
 for(const id of members)s=send(s,id,'use',{itemId:'CON01'});
 assert.equal(s.tutorial.stage,'battleGuard');assert.equal(s.phase,'battle');assert.ok(s.battle.practice);
 for(const id of members){assert.ok(s.tutorial.seats[id].usedItem);assert.equal(s.players[id].hero.inventory.CON01,2);}
 const earlyAttack=actionFor(s,members[0],'attack');assert.strictEqual(send(s,members[0],'battle',{action:earlyAttack}),s);
 for(const id of members){s=send(s,id,'battle',{action:actionFor(s,id,'guard')});}
 assert.equal(s.tutorial.stage,'battleAttack');assert.equal(s.battle.round,2);
 for(const id of members)s=send(s,id,'battle',{action:actionFor(s,id,'attack')});
 assert.ok(['battlePractice','battleResult'].includes(s.tutorial.stage));
 // Serialized state is sufficient to resume real battle exactly.
 s=JSON.parse(JSON.stringify(s));
 let bound=0;
 while(s.tutorial.stage==='battlePractice'&&bound++<60){
  for(const id of members){if(s.tutorial.stage!=='battlePractice')break;if(s.battle.actors.find(a=>a.id===id).stamina<=0)continue;const a=actionFor(s,id,'attack')||actionFor(s,id,'guard');s=send(s,id,'battle',{action:a});}
 }
 assert.equal(s.tutorial.stage,'battleResult');assert.ok(['won','lost'].includes(s.battle.status));assert.ok(members.every(id=>s.tutorial.seats[id].attacked&&s.tutorial.seats[id].guarded));
 assert.equal(s.quest.objectiveProgress.MQ00||0,0,'Practice cannot advance the actual quest');
 for(const id of members)s=send(s,id,'battleFinish');
 assert.equal(s.tutorial.stage,'finish');assert.equal(s.phase,'world');
 for(const id of members)s=send(s,id,'tutorialContinue');
 assert.equal(s.mapId,'O01');assert.equal(s.tutorial.stage,'complete');assert.ok(!isTutorialActive(s));
 for(const id of members){assert.deepEqual(s.players[id].hero.inventory,base[id].hero.inventory);assert.equal(s.players[id].hero.stamina,base[id].hero.stamina);assert.equal(s.players[id].hero.xp,0);assert.equal(s.players[id].hero.coins,50);assert.deepEqual(s.players[id].hero.encounterWins,{});const choice=id===members[0]?a:b;assert.deepEqual(s.players[id].hero.loadout,[choice]);assert.equal(s.players[id].hero.starterTechnique,choice);assert.deepEqual(Object.keys(s.players[id].hero.techniques),[choice]);}
});
test('saved existing state unaffected by default, tutorial actor validation and co-op synchronized pending',()=>{
 const raw=makeState(['GARIO','LUCI'],'coop');
 assert.equal(isTutorialActive(raw),false);
 let s=beginTutorial(raw);assert.strictEqual(beginTutorial(s),s);
 assert.strictEqual(send(s,'BAD','move',{dir:'east'}),s);
 for(let page=0;page<3;page++){s=send(s,'GARIO','tutorialContinue');assert.equal(s.tutorial.stage,'intro');assert.ok(tutorialPrompt(s,'GARIO').waiting);assert.strictEqual(send(s,'GARIO','tutorialContinue'),s);s=send(s,'LUCI','tutorialContinue');}assert.equal(s.tutorial.stage,'approach');
 s=nearMentor(s,'GARIO');assert.equal(s.tutorial.stage,'approach');assert.ok(tutorialPrompt(s,'GARIO').waiting);
 s=nearMentor(s,'LUCI');s=send(s,'GARIO','tutorialChooseStarter',{techniqueId:'T001'});s=send(s,'LUCI','tutorialChooseStarter',{techniqueId:'T002'});s=send(s,'GARIO','tutorialContinue');s=send(s,'LUCI','tutorialContinue');s=send(s,'GARIO','use',{itemId:'CON01'});assert.equal(s.tutorial.stage,'inventory');s=send(s,'LUCI','use',{itemId:'CON01'});
 const g=actionFor(s,'GARIO','guard');s=send(s,'GARIO','battle',{action:g});assert.equal(s.battle.round,1);assert.strictEqual(send(s,'GARIO','battle',{action:g}),s);
 assert.strictEqual(send(s,'LUCI','battle',{action:g}),s);s=send(s,'LUCI','battle',{action:actionFor(s,'LUCI','guard')});assert.equal(s.battle.round,2);
});

test('V1 saves taken before starter selection keep original skill and bypass new choice',()=>{
 let s=fixture(['GARIO']);
 delete s.tutorial.starterChoice;delete s.tutorial.seats.GARIO.starter;delete s.tutorial.seats.GARIO.starterLesson;
 const original=makeState(['GARIO']).players.GARIO.hero;
 s.players.GARIO.hero=structuredClone(original);
 for(let page=0;page<3;page++)s=send(s,'GARIO','tutorialContinue');
 s=JSON.parse(JSON.stringify(s));s=nearMentor(s,'GARIO');assert.equal(s.tutorial.stage,'inventory');
 assert.deepEqual(s.players.GARIO.hero.loadout,['T001']);assert.deepEqual(s.players.GARIO.hero.techniques,original.techniques);
 assert.strictEqual(send(s,'GARIO','tutorialChooseStarter',{techniqueId:'T005'}),s);
});
