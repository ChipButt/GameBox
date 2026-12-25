import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {WORLD,QUESTS,PUZZLES,HELPERS,ENCOUNTER_PLACEMENT,hasRequirement,questAvailable,getActiveObjective,getQuestRoute,tileWalkable} from '../data/world.js';
import {makeState,applyAction,actorBlocked} from '../engine/game-state.js';
import {legalActions,moveStats,effectiveness} from '../engine/combat.js';
import {BY_TECHNIQUE} from '../data/catalogue.js';
import {heroStats} from '../engine/progression.js';
const ids=process.argv.slice(2).length?process.argv.slice(2):['GARIO'];let s=makeState(ids),moves=0,duels=0;
if(process.env.POKEY_STARTERS){
 const selected=process.env.POKEY_STARTERS.split(',');
 if(selected.length!==ids.length||selected.some(x=>!['T001','T002','T005'].includes(x)))throw Error('Invalid starter campaign selection');
 s=makeState(ids,ids.length===2?'coop':'solo',{tutorial:true});
 const step=(id,action)=>{const prev=s;s=applyAction(s,action,id);if(prev===s)throw Error('Rejected tutorial action '+id+' '+JSON.stringify(action)+' stage '+s.tutorial.stage);};
 for(let page=0;page<3;page++)for(const id of ids)step(id,{type:'tutorialContinue'});
 for(const [i,id] of ids.entries()){for(const dir of i===0?['east','east']:['west','south'])step(id,{type:'move',dir});step(id,{type:'interact',target:'C001'});}
 for(const [i,id] of ids.entries())step(id,{type:'tutorialChooseStarter',techniqueId:selected[i]});
 for(const id of ids)step(id,{type:'tutorialContinue'});
 for(const id of ids)step(id,{type:'use',itemId:'CON01'});
 for(const id of ids)step(id,{type:'battle',action:legalActions(s.battle,id).find(x=>x.type==='guard')});
 for(const [i,id] of ids.entries())step(id,{type:'battle',action:legalActions(s.battle,id).find(x=>x.type==='technique'&&x.techniqueId===selected[i])});
 for(let rounds=0;s.tutorial.stage==='battlePractice'&&rounds<60;rounds++)for(const [i,id] of ids.entries()){if(s.tutorial.stage!=='battlePractice')break;if(s.battle.actors.find(x=>x.id===id)?.stamina<=0)continue;
 const choices=legalActions(s.battle,id);step(id,{type:'battle',action:choices.find(x=>x.type==='technique'&&x.techniqueId===selected[i])||choices.find(x=>x.type==='guard')});}
 if(s.tutorial.stage!=='battleResult')throw Error('Starter tutorial did not finish');
 for(const id of ids)step(id,{type:'battleFinish'});for(const id of ids)step(id,{type:'tutorialContinue'});
 if(s.mapId!=='O01'||s.tutorial.stage!=='complete'||ids.some((id,i)=>s.players[id].hero.starterTechnique!==selected[i]))throw Error('Starter not retained');
 console.log('STARTER_CAMPAIGN_BEGIN',selected.join(','));
}
const main=ids[0],fail=(msg)=>{throw Error(msg+' | '+s.mapId+' '+JSON.stringify(getActiveObjective(s.quest))+' '+s.notice);};
const proofDir=process.env.POKEY_PROOF_DIR,proofMaps=new Set(['O01','O04','O08','O12','O16','O19','O23','O26','O28','I105']),proofScore=new Map();
if(proofDir)mkdirSync(proofDir,{recursive:true});
function proofSave(){
 if(!proofDir||!proofMaps.has(s.mapId)||s.phase!=='world'||s.interaction)return;
 const m=WORLD[s.mapId],p=s.players[main],score=-Math.abs(p.x-Math.floor(m.width/2))-Math.abs(p.y-Math.floor(m.height/2));
 if(proofScore.has(s.mapId)&&proofScore.get(s.mapId)>=score)return;
 proofScore.set(s.mapId,score);writeFileSync(join(proofDir,s.mapId+'-'+ids.join('-')+'.json'),JSON.stringify(s));
}
proofSave();
const act=(a,id=main)=>{let prev=s;s=applyAction(s,a,id);if(!s)fail('No state');if(a.type==='move'||prev.mapId!==s.mapId)proofSave();return prev!==s;};
const d=[['north',0,-1],['south',0,1],['west',-1,0],['east',1,0]],dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
function path(id,target,near=1,respectTether=true){let m=WORLD[s.mapId],from=s.players[id],partner=ids.find(x=>x!==id),queue=[{x:from.x,y:from.y,path:[]}],seen=new Set(),held=Object.values(s.quest.puzzles||{}).some(v=>!v.solved&&v.holds?.helper!=null);
 while(queue.length){let q=queue.shift(),k=q.x+','+q.y;if(seen.has(k))continue;seen.add(k);if(dist(q,target)<=near)return q.path;
 for(const [dir,dx,dy] of d){let x=q.x+dx,y=q.y+dy;if(tileWalkable(m,x,y,s.quest)&&!actorBlocked(s,id,x,y,{helper:held})&&(!respectTether||!partner||dist({x,y},s.players[partner])<=7)&&!seen.has(x+','+y))queue.push({x,y,path:[...q.path,dir]});}}return null;}
function walk(target,id=main,near=1,follow=true){let other=ids.find(x=>x!==id),guard=1000;
 while(dist(s.players[id],target)>near&&guard--){
   if(other&&follow&&dist(s.players[id],s.players[other])>=5)walk(s.players[id],other,1,false);
   let route=path(id,target,near,!follow);
   if(!route){if(!other)fail('No tile route '+target.id);let yielded=false;for(let [direction,dx,dy] of d){const old=s,prev=s.players[other];let next=applyAction(s,{type:'move',dir:direction},other);if(next.players[other].x===prev.x&&next.players[other].y===prev.y)continue;s=next;if(path(id,target,near,!follow)){yielded=true;moves++;break;}s=old;}if(!yielded)fail('No route around actor '+target.id);continue;}
   if(other&&follow&&dist(s.players[id],s.players[other])>=5){walk(s.players[id],other,1,false);route=path(id,target,near,!follow);if(!route)continue;}
   let prev={...s.players[id]};act({type:'move',dir:route[0]},id);if(s.players[id].x===prev.x&&s.players[id].y===prev.y)fail('Blocked real move '+route[0]+' '+JSON.stringify(Object.fromEntries(Object.entries(s.players).map(([k,v])=>[k,[v.x,v.y]])))+' target '+target.id+' '+JSON.stringify([target.x,target.y]));moves++;
 }
 if(guard<=0)fail('Actor route search limit '+target.id);
 if(other&&follow&&dist(s.players[id],s.players[other])>2)walk(s.players[id],other,1,false);
}
function interact(entity,id=main){walk(entity,id);act({type:'interact',target:entity.id},id);}
function choose(choiceId,rest={},id=main){act({type:'choose',choiceId,...rest},id);}
function close(id=main){if(s.interaction)choose('close',{},id);}
function go(map){let limit=40;while(s.mapId!==map&&limit--){let p=getQuestRoute(s.quest,s.mapId,map)[0];if(!p)fail('No regional route to '+map);walk(p,main,ids.length===2?0:1);let prev=s.mapId;act({type:'interact',target:p.id});if(ids.length===2){let other=ids[1];walk(p,other,1,false);act({type:'interact',target:p.id},other);}if(s.mapId===prev)fail('Portal did not transition '+p.id);}if(s.mapId!==map)fail('Route limit');}
function helper(){if(ids.length>1||s.helper)return;let h=HELPERS.find(h=>h.region===WORLD[s.mapId].region);let returnMap=s.mapId;go(h.home);let e=WORLD[h.home].npcs.find(n=>n.id===h.id);interact(e);choose('recruit');if(!s.helper)fail('Unable to recruit');go(returnMap);}
function solve(pid){let p=PUZZLES[pid];if(p.requiresHelper&&ids.length===1){helper();let n=p.nodes[0],e=WORLD[s.mapId].objects.find(o=>o.id===n.id);interact(e);choose('puzzle',{node:n.id,kind:'helper'});close();}else if(p.requiresHelper){for(let i=0;i<p.nodes.length;i++){let id=ids[i],n=p.nodes[i],e=WORLD[s.mapId].objects.find(o=>o.id===n.id);walk(e,id,1,i===0);act({type:'interact',target:e.id},id);choose('puzzle',{node:n.id,kind:'hold'},id);close(id);}}else{for(let i of p.order){let n=p.nodes[i],e=WORLD[s.mapId].objects.find(o=>o.id===n.id);interact(e);choose('puzzle',{node:n.id,kind:'activate'});close();}}}
function prepare(map){let shop=Object.values(WORLD).find(m=>m.region===WORLD[map].region&&m.objects.some(o=>o.kind==='shop'));shop=shop||WORLD.I103;go(shop.id);for(let id of ids){let o=shop.objects.find(o=>o.kind==='shop');interact(o,id);let h=s.players[id].hero;for(let itemId of ['EQ09','EQ04','EQ07','EQ02','EQ05','CON05','CON05','CON06','CON06','CON03','CON03','CON01','CON01','CON01'])act({type:'buy',itemId},id);close(id);h=s.players[id].hero;for(let id2 of ['EQ02','EQ07','EQ04','EQ09','EQ05'])if(h.ownedEquipment.includes(id2))act({type:'equip',itemId:id2},id);}go(map);}
function selectLoadout(){for(let id of ids){let h=s.players[id].hero,known=Object.keys(h.techniques).filter(t=>h.techniques[t].learned),power=known.filter(t=>BY_TECHNIQUE[t].base_power>0).sort((a,b)=>BY_TECHNIQUE[b].base_power*BY_TECHNIQUE[b].base_accuracy-BY_TECHNIQUE[a].base_power*BY_TECHNIQUE[a].base_accuracy);let spec=['T035','T097','T096'].filter(t=>known.includes(t));let wanted=[...new Set(['T001',...spec,...power.filter(t=>t!=='T001').slice(0,5-spec.length)])].slice(0,6);for(let t of h.loadout)if(!wanted.includes(t))act({type:'equip',techniqueId:t,remove:true},id);for(let t of wanted)if(!s.players[id].hero.loadout.includes(t))act({type:'equip',techniqueId:t},id);}}
function duel(target){selectLoadout();const foe=WORLD[s.mapId].npcs.find(n=>n.id===target);interact(foe);choose('duel');if(s.phase!=='battle')fail('No battle '+target);let round=0;while(s.battle?.status==='active'&&round++<100){for(let actorId of ids){let a=s.battle.actors.find(a=>a.id===actorId);if(!a||a.stamina<=0)continue;let opts=legalActions(s.battle,actorId),enemy=s.battle.actors.find(a=>a.side==='enemy'&&a.stamina>0);let valid=opts.filter(o=>o.type==='technique'&&o.targetId===enemy.id&&moveStats(a,o.techniqueId).p>0);const rank=o=>{let r=moveStats(a,o.techniqueId);return r.p*r.acc/100*effectiveness(r.discipline,enemy.stance);};valid.sort((x,y)=>rank(y)*(a.history.slice(-2).includes(y.techniqueId)&&enemy.boss?.65:1)-rank(x)*(a.history.slice(-2).includes(x.techniqueId)&&enemy.boss?.65:1));let chosen=valid[0]||opts.find(o=>o.type==='guard');
 const hp=a.stamina/a.maxStamina,rec35=opts.find(o=>o.techniqueId==='T035'),rec97=opts.find(o=>o.techniqueId==='T097'),mark=opts.find(o=>o.techniqueId==='T096');
 const heal=opts.filter(o=>o.type==='item'&&o.targetId===actorId&&['CON01','CON03','CON05'].includes(o.itemId)).sort((x,y)=>y.itemId.localeCompare(x.itemId))[0],mp=opts.filter(o=>o.type==='item'&&o.targetId===actorId&&['CON02','CON06','CON12'].includes(o.itemId)).sort((x,y)=>y.itemId.localeCompare(x.itemId))[0];
 const healAmount=heal?({CON01:12,CON03:25,CON05:40}[heal.itemId]):0;
 if(hp<.40&&rec97)chosen=rec97;
 else if(hp<.55&&hp>.27&&rec35&&!a.effects.regen)chosen=rec35;
 else if(hp<.27&&heal&&a.maxStamina-a.stamina>=healAmount&&healAmount>=12)chosen=heal;
 else if(enemy.boss&&s.battle.bossPhase===2&&mark&&!(enemy.regenBlocked>0))chosen=mark;
 else if(a.mojo<12&&mp&&hp>.48)chosen=mp;if(!chosen)fail('No legal action');let helperAction;if(ids.length===1){let h=s.battle.actors.find(a=>a.helper&&a.stamina>0);if(h){let ho=legalActions(s.battle,h.id),attack=ho.filter(o=>o.type==='technique'&&o.targetId===enemy.id&&moveStats(h,o.techniqueId).p>0).sort((a,b)=>moveStats(h,b.techniqueId).p-moveStats(h,a.techniqueId).p);helperAction=attack[0]||ho.find(o=>o.type==='guard');}}act({type:'battle',action:chosen,helperAction},actorId);if(s.battle.status!=='active')break;}}let res=s.battle?.status;const detail=s.battle?.actors.map(a=>[a.id,a.stamina,a.mojo]);act({type:'battleFinish'});if(res!=='won'){console.log('Retry',target,res,JSON.stringify(detail));return false;}duels++;return true;}
function restIfNeeded(map){let a=s.players[main].hero,stats=heroStats(a);if(a.stamina>=stats.maxStamina*.80&&a.mojo>=stats.maxMojo*.70)return;const region=WORLD[map].region,rest=Object.values(WORLD).filter(m=>m.region===region&&m.objects.some(o=>o.kind==='rest'))[0];if(!rest)return;go(rest.id);interact(rest.objects.find(o=>o.kind==='rest'));choose('rest');close();go(map);}
function setDaypart(day,map){let service=Object.values(WORLD).find(m=>m.region===WORLD[map].region&&m.objects.some(o=>o.kind==='rest'));if(!service)fail('No rest point for daypart');go(service.id);interact(service.objects.find(o=>o.kind==='rest'));choose('rest',{daypart:day});close();go(map);}
function tryVictory(target,map){go(map);restIfNeeded(map);let won=false;for(let n=0;n<4&&!won;n++){if(n){go(map);prepare(map);restIfNeeded(map);}won=duel(target);}if(!won)fail('Optional duel could not be won '+target);}
function optionalQuest(q){let max=30;while(!s.quest.completed.includes(q.id)&&max--){if(!questAvailable(q,s.quest))fail('Optional prerequisite unmet '+q.id+' '+q.requires);const idx=s.quest.objectiveProgress[q.id]||0,st=q.steps[idx];if(!st)break;let day=['duskClue','P03b','C023','duskAppointment','C034'].includes(st.target)?'dusk':['P09','C057'].includes(st.target)?'midnight':['privateAudience','C080'].includes(st.target)?'late evening':null;if(day)setDaypart(day,st.map);if(st.map!=='*')go(st.map);if(st.type==='interact'){interact(WORLD[s.mapId].objects.find(o=>o.id===st.target));close();}else if(st.type==='puzzle')solve(st.target);else if(st.type==='duel')tryVictory(st.target,st.map);else if(st.type==='action'&&st.target==='side:4'){if(s.quest.objectiveProgress[q.id]===idx)fail('Automatic side credit missing');}if(!s.quest.completed.includes(q.id)&&(s.quest.objectiveProgress[q.id]||0)===idx)fail('Side objective did not advance '+q.id+' '+st.target);}console.log('Side completed',q.id,moves,duels);}
function wildDuel(target){go('I706');restIfNeeded('I706');let o=WORLD.I706.objects.find(o=>o.id==='wildAdmission'),day={C075:'morning',C076:'evening',C078:'afternoon'}[target],answer={C075:'courtesy',C076:'2-1-3',C078:'guard'}[target];interact(o);choose('admit',{daypart:day});close();interact(o);choose('wildQualify',{encounterId:target,value:answer});close();if(!duel(target))fail('Wild Side duel failed '+target);if(s.quest.visit?.phase==='active'){interact(o);if(s.quest.visit?.phase==='active')choose('wildExit');close();}}
function completionRun(){for(let q of Object.values(QUESTS).filter(q=>!q.main)){if(q.id==='SQ16'&&!s.quest.learned.includes('T043'))tryVictory('C043','O14');if(!s.quest.completed.includes(q.id))optionalQuest(q);}
for(let e of ENCOUNTER_PLACEMENT){if(s.quest.learned.includes(e.technique_id))continue;let id=e.encounter_id,m=Object.values(WORLD).find(m=>m.npcs.some(n=>n.id===id&&!n.rematch));if(['C075','C076','C078'].includes(id)){wildDuel(id);}else{if(!m)fail('Missing optional encounter '+id);tryVictory(id,m.id);}console.log('Book',s.quest.learned.length,id,moves,duels);}if(s.quest.learned.length!==100||!s.quest.completed.includes('MQ24'))fail('Completion book count');}
let limit=500;try{while(limit--){let active=getActiveObjective(s.quest);if(!active||active.questId==='MQ24')break;let st=active.step,prior=active.questId+':'+active.index;go(st.map);switch(st.type){
 case'interact':{let o=WORLD[s.mapId].objects.find(o=>o.id===st.target);interact(o);close();break;}
 case'puzzle':solve(st.target);break;
 case'duel':if(active.questId!=='MQ00'&&s.players[main].hero.coins>=100)prepare(st.map);restIfNeeded(st.map);if(ids.length===1&&active.questId!=='MQ00'&&st.target!=='C100')helper();let won=false;for(let attempt=0;attempt<4&&!won;attempt++){if(attempt){go(st.map);prepare(st.map);restIfNeeded(st.map);if(ids.length===1&&st.target!=='C100')helper();}won=duel(st.target);}if(!won)fail('Could not win '+st.target+' after four retries');break;
 case'action':if(st.target.startsWith('equip:'))act({type:'equip',techniqueId:st.target.split(':')[1]});else if(st.target==='use:Quick Sip')act({type:'use',itemId:'CON01'});break;
 case'enter':break;
 }
 let next=getActiveObjective(s.quest);if(next&&prior===next.questId+':'+next.index)fail('Quest did not advance '+st.target);if(s.quest.completed.includes(active.questId))console.log('Completed',active.questId,'moves',moves,'duels',duels);
}
if(process.env.POKEY_COMPLETION==='1')completionRun();
console.log('RESULT',JSON.stringify({ids,moves,duels,completed:s.quest.completed,badges:s.quest.badges,objective:getActiveObjective(s.quest)?.questId}));}catch(e){console.error('FAIL',e.message,'moves',moves,'duels',duels);process.exitCode=1;}

