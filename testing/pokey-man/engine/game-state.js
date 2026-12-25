import * as World from '../data/world.js';
import {WORLD_LAYOUT_VERSION,migrationCandidates} from '../data/layout-migration.js';
import {beginTutorial,tutorialAction,isTutorialActive} from './tutorial.js';
import {trainerAlertFor,refreshTrainerAlerts,trainerPathBlocked,beginTrainerApproach,dismissTrainerAlert,resetTrainerMap,clearTrainerBattle,isTrainerBusy} from './encounter-alert.js';
export {trainerAlertFor};
import {CATALOGUE,BY_ENCOUNTER,BY_TECHNIQUE} from '../data/catalogue.js';
import {createHero,heroStats,awardVictory,awardQuest,rewardCompatibility,useItem,buyItem,equip,ITEMS,EQUIPMENT,masteryForXP} from './progression.js';
import {createBattle,resolveRound,legalActions,moveStats,COMBOS} from './combat.js';
const {WORLD,makeQuestState,getActiveObjective,questEvent,tileWalkable,canEnter}=World;
const clone=x=>structuredClone(x), dirs={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]}, list=s=>Object.keys(s.players);
export const REWARD=[26,74,160,144,191,236,361,350,539,487,755,646,1009,828,1437,1032,1641,3983,292,345,399,455,221,1439,1498];
// Authored district tiers, independent of the hero's level or mode.
const SIDE_LEVELS=[3,4,5,17,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,41,43,43,43];
const ITEM_ALIAS={'Quick Sip':'CON01','Energy Drink':'CON01','advanced tonic':'CON05','practice accessory':'EQ12',accessory:'EQ13','endurance accessory':'EQ21','resistance equipment':'EQ07',gear:'EQ04','dexterity accessory':'EQ14','defence accessory':'EQ16','resistance accessory':'EQ17','equipment upgrade token':'CON17','complementary accessory':'EQ18'};
const grant=(h,itemId)=>{if(ITEMS[itemId]){h.inventory[itemId]=Math.min(ITEMS[itemId].max,(h.inventory[itemId]||0)+1);}else if(EQUIPMENT[itemId]&&!h.ownedEquipment.includes(itemId))h.ownedEquipment.push(itemId);};
export function availableShopItems(mapId,s){const r=Number(WORLD[mapId]?.region?.slice(1)||1),min={CON01:1,CON02:1,CON03:2,CON04:2,CON05:4,CON06:4,CON07:6,CON08:4,CON09:5,CON10:7,CON11:3,CON12:8,CON13:9,CON14:2,CON15:2,CON16:3,CON17:4,CON18:4,EQ02:3,EQ03:4,EQ04:6,EQ05:8,EQ07:3,EQ08:4,EQ09:6,EQ10:7,EQ12:1,EQ13:2,EQ14:5,EQ15:5,EQ16:6,EQ17:7,EQ18:8,EQ21:3};return Object.keys(min).filter(id=>r>=min[id]);}
const echoes=[['T007','T003','T009'],['T024','T022','T007'],['T028','T006','T027'],['T039','T025','T003'],['T047','T053','T060'],['T064','T022','T060'],['T073','T079','T024'],['T089','T095','T047'],['T097','T096','T095']];
const SLOT_KEY='pokey.man.v2';
export function makeState(ids=['GARIO'],mode=ids.length===2?'coop':'solo',options={}){
 const q=makeQuestState(),m=WORLD.O01,pos=m.spawn,players={};
 for(let i=0;i<ids.length;i++){let hero=createHero(ids[i]);hero.seen={};players[hero.id]={x:pos.x+i,y:pos.y,dir:'north',hero}}
 const base={schema:2,layoutVersion:WORLD_LAYOUT_VERSION,rev:1,mode,mapId:'O01',players,quest:q,phase:'world',battle:null,pending:{},travel:null,interaction:null,interactions:{},notice:'A Book Worth Keeping',visit:null,helper:null,lastCheckpoint:'O01',battleCount:0,startedAt:Date.now()};return options.tutorial?beginTutorial(base):base;
}
export function validateState(s){return s&&s.schema===2&&WORLD[s.mapId]&&typeof s.rev==='number'&&['solo','coop'].includes(s.mode)&&['world','battle','ending'].includes(s.phase)&&s.quest&&s.players&&Object.keys(s.players).length>=1&&Object.keys(s.players).length<=2&&Object.entries(s.players).every(([id,p])=>['GARIO','LUCI'].includes(id)&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.x<WORLD[s.mapId].width&&p.y>=0&&p.y<WORLD[s.mapId].height&&p.hero?.id===id);
}
export function interactionFor(s,id){return s.interactions?.[id]||(!s.interactions&&s.interaction?.owner===id?s.interaction:null);}
export function saveSolo(s){if(s.mode!=='solo')return;try{let id=list(s)[0];localStorage.setItem(SLOT_KEY+'.'+id,JSON.stringify(s))}catch{}}
// Authoritative actor occupancy; interaction remains possible from a neighbour.
export function actorBlocked(s,id,x,y,{helper=true}={}){
 const m=WORLD[s.mapId];if(!m)return true;
 if(World.npcOccupant(m,x,y,s.helper?.id)||trainerPathBlocked(s,x,y))return true;
 if(Object.entries(s.players).some(([pid,p])=>pid!==id&&p.x===x&&p.y===y))return true;
 return !!(helper&&s.helper?.mapId===s.mapId&&s.helper.x===x&&s.helper.y===y);
}
function nearSlots(m,x,y,state,{exclude=[],maxDepth=6}={}){
 const out=[],queue=[{x,y,d:0}],seen=new Set([x+','+y]);
 for(let i=0;i<queue.length;i++){
   const p=queue[i];if(tileWalkable(m,p.x,p.y,state.quest)&&!World.npcOccupant(m,p.x,p.y,state.helper?.id)&&!exclude.some(q=>q.x===p.x&&q.y===p.y))out.push({x:p.x,y:p.y});
   if(p.d>=maxDepth)continue;for(const [dx,dy]of Object.values(dirs)){let xx=p.x+dx,yy=p.y+dy,k=xx+','+yy;if(tileWalkable(m,xx,yy,state.quest)&&!seen.has(k)){seen.add(k);queue.push({x:xx,y:yy,d:p.d+1});}}
 }
 return out;
}
// Migrate only saved UI text tied to the renamed C001 mentor; player-selected names stay unchanged.
const OLD_MENTOR=/\b(?:Duelist )?Percy(?: Poke)?\b/gi;
function migrateMentorText(text){return typeof text==='string'?text.replace(OLD_MENTOR,match=>/Poke/i.test(match)?'Swinger Sam':'Sam'):text;}
export function migrateMentorState(state){
 if(!state||typeof state!=='object')return state;
 const rename=value=>{if(typeof value==='string')return migrateMentorText(value);if(Array.isArray(value))return value.map(rename);if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,rename(v)]));return value;};
 const patch={};
 for(const key of ['notice','interaction','interactions','travel'])if(state[key]!=null){const next=rename(state[key]);if(JSON.stringify(next)!==JSON.stringify(state[key]))patch[key]=next;}
 if(state.battle){const b=state.battle,actors=b.actors?.map(a=>b.encounterId==='C001'&&a.side==='enemy'?{...a,name:migrateMentorText(a.name)}:a),logs=rename(b.log);if(JSON.stringify(actors)!==JSON.stringify(b.actors)||JSON.stringify(logs)!==JSON.stringify(b.log))patch.battle={...b,actors,log:logs};}
 return Object.keys(patch).length?{...state,...patch}:state;
}
// Old visual layouts retain all quest/actor identities. Recover coordinates only
// within their previous legal graph, then discard stale transient approach data.
export function migrateNativeLayout(state){
 if(state.layoutVersion===WORLD_LAYOUT_VERSION||!World.LEGACY_LAYOUT?.[state.mapId])return state;
 const map=WORLD[state.mapId],old=World.LEGACY_LAYOUT[map.id],entries=Object.entries(state.players),npc=(m,x,y)=>World.npcOccupant(m,x,y,state.helper?.id);
 const same=(a,b)=>a.x===b.x&&a.y===b.y,dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const valid=entries.every(([,p])=>tileWalkable(map,p.x,p.y,state.quest)&&!npc(map,p.x,p.y))&&(entries.length===1||(!same(entries[0][1],entries[1][1])&&dist(entries[0][1],entries[1][1])<=7));
 const candidates=valid?entries.map(([,p])=>[{x:p.x,y:p.y}]):entries.map(([,p])=>migrationCandidates(old,map,p.x,p.y,state.quest,canEnter,tileWalkable,npc,{all:entries.length===2}));
 if(candidates.some(c=>!c.length))return state;
 let best=null,score=Infinity;
 for(const a of candidates[0])for(const b of candidates[1]||[null]){
  if(b&&(same(a,b)||dist(a,b)>7))continue;
  const cost=dist(a,entries[0][1])+(b?dist(b,entries[1][1]):0);
  if(cost<score){score=cost;best=b?[a,b]:[a]}
  if(score===0)break;
 }
 if(!best)return state;
 const next=clone(state);next.layoutVersion=WORLD_LAYOUT_VERSION;
 entries.forEach(([id],i)=>Object.assign(next.players[id],best[i]));
 if(next.helper?.mapId===map.id){const hp=next.helper,opts=migrationCandidates(old,map,hp.x,hp.y,next.quest,canEnter,tileWalkable,npc,{all:true}),pos=opts.find(a=>!best.some(b=>same(a,b)));if(pos)Object.assign(hp,pos);else {next.helper=null;next.quest.helper=null}}
 // A queued interaction remains valid only when the same stable object is
 // still beside its owner. Story/rewards already granted remain untouched.
 const stable=[...map.portals,...map.npcs,...map.objects],fix=i=>{if(!i?.owner||!next.players[i.owner])return null;const entity=stable.find(e=>e.id===i.entity?.id);if(!entity||dist(entity,next.players[i.owner])>1)return null;const {trainerApproach,...rest}=i;return {...rest,entity:{...i.entity,...entity}}};
 next.interactions=Object.fromEntries(Object.entries(next.interactions||{}).map(([id,i])=>[id,fix(i)]).filter(([,i])=>i));next.interaction=fix(next.interaction);
 if(next.travel){const p=map.portals.find(p=>p.id===next.travel.portalId),owner=next.players[next.travel.initiator];if(!p||!owner||dist(p,owner)>1)next.travel=null;}
 resetTrainerMap(next);return next;
}
// Recover only old positions that now overlap complete scenery or a solid actor.
export function recoverState(state){
 if(!validateState(state))return state;
 state=migrateNativeLayout(migrateMentorState(state));
 const m=WORLD[state.mapId],entries=Object.entries(state.players),same=entries.length===2&&entries[0][1].x===entries[1][1].x&&entries[0][1].y===entries[1][1].y;
 const occupied=entries.map(([_,p])=>same||!!World.npcOccupant(m,p.x,p.y,state.helper?.id));
 const scenic=entries.map(([_,p])=>!tileWalkable(m,p.x,p.y,state.quest)&&m.scenicIslands?.some(z=>p.x>=z.x&&p.x<z.x+z.width&&p.y>=z.y&&p.y<z.y+z.height));
 const helperOverlap=state.helper?.mapId===m.id&&entries.some(([_,p])=>p.x===state.helper.x&&p.y===state.helper.y);
 if(!occupied.some(Boolean)&&!scenic.some(Boolean)&&!helperOverlap)return state;
 const choices=entries.map(([_,p],i)=>{
   if(scenic[i]){const spots=World.recoverWalkablePosition(m,p.x,p.y,state.quest,{all:true})||[];return spots.filter(q=>!World.npcOccupant(m,q.x,q.y,state.helper?.id));}
   if(occupied[i])return nearSlots(m,p.x,p.y,state);
   return [{x:p.x,y:p.y}];
 });
 if(choices.some(a=>!a.length))return state;
 let best=null,score=Infinity;for(const a of choices[0])for(const b of choices[1]||[null]){
   if(b&&(a.x===b.x&&a.y===b.y||Math.abs(a.x-b.x)+Math.abs(a.y-b.y)>7))continue;
   let d=Math.abs(a.x-entries[0][1].x)+Math.abs(a.y-entries[0][1].y)+(b?Math.abs(b.x-entries[1][1].x)+Math.abs(b.y-entries[1][1].y):0);
   if(d<score){best=b?[a,b]:[a];score=d;}
 }
 if(!best)return state;
 const next=clone(state);entries.forEach(([id],i)=>Object.assign(next.players[id],best[i]));
 if(next.helper&&next.helper.mapId===m.id){let spot=nearSlots(m,next.helper.x,next.helper.y,next,{exclude:Object.values(next.players)})[0];if(spot)Object.assign(next.helper,spot);}
 return next;
}
export function readSolo(id){try{let r=JSON.parse(localStorage.getItem(SLOT_KEY+'.'+id));return validateState(r)&&r.mode==='solo'?recoverState(r):null}catch{return null}}
function tell(s,msg){s.notice=msg||''}
function getHero(s,id){return s.players[id]?.hero}
function setHero(s,id,h){if(s.players[id])s.players[id].hero=h}
function checkpointHeal(s){for(const id of list(s)){let h=getHero(s,id),st=heroStats(h);h.stamina=st.maxStamina;h.mojo=st.maxMojo}}
function placePartyAt(s,m,anchor,dir='north'){
 const spots=nearSlots(m,anchor.x,anchor.y,s,{maxDepth:7});
 if(spots.length<list(s).length)return false;
 const chosen=[spots[0]];
 if(list(s).length>1){const p=spots.find(q=>Math.abs(q.x-spots[0].x)+Math.abs(q.y-spots[0].y)===1)||spots[1];chosen.push(p);}
 for(let i=0;i<list(s).length;i++)Object.assign(s.players[list(s)[i]],{...chosen[i],dir});
 if(s.helper&&s.helper.region===m.region){const h=nearSlots(m,anchor.x,anchor.y,s,{exclude:chosen,maxDepth:7})[0];if(h)Object.assign(s.helper,{...h,dir,mapId:m.id});}
 return true;
}
function changeMap(s,id,portal){
 const m=WORLD[portal.to];if(!m)return false;
 const dir=portal.arrivalDir||'north',edge={x:portal.xTo??m.spawn.x,y:portal.yTo??m.spawn.y},delta=dirs[dir]||[0,-1];
 let sp=portal.arrivalDir?{x:edge.x+delta[0],y:edge.y+delta[1]}:edge;
 if(!tileWalkable(m,sp.x,sp.y,s.quest)||World.npcOccupant(m,sp.x,sp.y,s.helper?.id))sp=edge;
 if(!tileWalkable(m,sp.x,sp.y,s.quest))sp=m.spawn;
 if(s.mapId==='I706'&&m.id!=='I706'&&s.quest.visit?.phase!=='closed'){World.closeWild(s.quest);s.visit=s.quest.visit;}
 for(const id of list(s))World.releasePuzzleHolds?.(s.quest,id);
 World.releasePuzzleHolds?.(s.quest,'helper');
 if(s.helper&&s.helper.region!==m.region){s.helper=null;s.quest.helper=null;}
 if(!placePartyAt(s,m,sp,dir))return false;
 s.mapId=m.id;s.travel=null;s.interaction=null;s.interactions={};resetTrainerMap(s);
 if(m.id==='O01'||m.id.startsWith('I'))s.lastCheckpoint=m.id;
 event(s,{type:'enter',target:m.id,map:m.id});tell(s,m.name);return true;
}
const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
export function interactions(s,id){
 const map=WORLD[s.mapId],p=s.players[id];if(!p||!map)return[];
 let out=[];
 const avail=World.getInteractions?.(map,p.x,p.y,s.quest);
 if(Array.isArray(avail)&&avail.length){for(const e of avail){const a=e.entity||e.item||e;let kind=e.type||e.kind||a.kind||'';if(a.to||kind==='portal')kind='portal';else if(a.encounterId||kind==='npc')kind='npc';else kind='object';out.push({...a,_type:kind})}}
 else{for(const e of map.portals||[])if(distance(p,e)<=1)out.push({...e,_type:'portal'});for(const e of map.npcs||[])if(distance(p,e)<=1&&!e.hidden)out.push({...e,_type:'npc'});for(const e of map.objects||[])if(distance(p,e)<=1)out.push({...e,_type:'object'})}
 out=out.filter(e=>!e.encounterId||!isTrainerBusy(s,id,e.id));
 const alert=trainerAlertFor(s,id);if(alert){const n=map.npcs.find(e=>e.id===alert.npcId);if(n){const entry=out.find(e=>e.id===n.id);if(entry){entry.trainerNotice=true;entry.alert=alert;}else out.push({...n,_type:'npc',trainerNotice:true,alert});}}
 const o=getActiveObjective(s.quest)?.step;
 const route=World.getQuestRoute?.(s.quest,s.mapId,o?.map),next=route?.[0],d=dirs[p.dir]||[0,0];const score=e=>(e.id===o?.target||e.encounterId===o?.target?0:e._type==='portal'&&(e.id===next?.id||e.to===next?.to||distance(p,e)===0)?1:e.trainerNotice&&e.alert?.range>1?6:e.x===p.x+d[0]&&e.y===p.y+d[1]?2:e._type==='object'?3:e._type==='npc'?4:5);
 return out.sort((a,b)=>score(a)-score(b)||distance(p,a)-distance(p,b))
}
function distribute(s,before,res){let diff=(s.quest.coins||0)-before;
 if(diff>0)for(const id of list(s))getHero(s,id).coins+=diff;
 for(const cid of res.completed||[]){let xp=cid.startsWith('MQ')?REWARD[+cid.slice(2)]||0:Math.min(180,25+3*SIDE_LEVELS[+cid.slice(2)-1]);const reward=World.QUESTS[cid]?.reward||{},item=ITEM_ALIAS[reward.item]||reward.item;for(const id of list(s)){let h=getHero(s,id),already=!!h.receipts?.['quest:'+cid];h=awardQuest(h,cid,xp);if(!already){if(item)grant(h,item);if(cid==='MQ21')grant(h,'EQ11');if(cid==='MQ22')grant(h,'EQ19');}setHero(s,id,h);}}
 if(res.accepted)tell(s,res.message);return res;
}
function event(s,e){const before=s.quest.coins||0,r=distribute(s,before,questEvent(s.quest,e));if(s.quest.completed.includes('MQ23')&&s.quest.completed.filter(v=>v.startsWith('SQ')&&v!=='SQ36').length>=4&&World.QUESTS.SQ36.steps[s.quest.objectiveProgress.SQ36||0]?.target==='side:4'){const c=s.quest.coins||0;distribute(s,c,questEvent(s.quest,{type:'action',target:'side:4',map:s.mapId}));}return r;}
function encounter(s,id,entity){
 const cid=entity.encounterId||entity.id;if(World.encounterAvailable&&!World.encounterAvailable(entity,s.quest,s.mapId)){tell(s,'This challenge is not available yet. Check the journal or club conditions.');return false}if(!BY_ENCOUNTER[cid]&&!/^gang0[3-6]$/.test(cid)){tell(s,'This resident has no challenge.');return false}
 const h=getHero(s,id);for(const pid of list(s)){const hero=getHero(s,pid);hero.seen??={};if(BY_ENCOUNTER[cid])hero.seen[cid]=true}
 let helper=null;if(s.mode==='solo'&&s.helper){helper={name:s.helper.name,echoes:echoes[Number(s.helper.id.replace(/\D/g,''))-1]||[],badges:s.quest.badges.length}}
 try{s.battle=createBattle({heroes:list(s).map(pid=>getHero(s,pid)),encounterId:cid,seed:((s.battleCount+1)*7919+1083)>>>0,mode:s.mode,helper});s.battleCount++;s.battleKey='battle:'+s.startedAt+':'+s.battleCount;s.phase='battle';s.pending={};s.interaction=null;s.interactions={};clearTrainerBattle(s);tell(s,'Challenge accepted.');return true}catch(e){tell(s,'Challenge unavailable: '+e.message);return false}
}
function beginInteraction(s,id,entity){
 if(!entity)return;const p=s.players[id],m=WORLD[s.mapId];
 if(entity._type==='portal'){
  if(!canEnter(entity,s.quest)){tell(s,entity.label||'The path is locked. Check the journal.');return}
  if(s.mode==='coop'){
    let other=list(s).find(x=>x!==id);if(distance(s.players[other],entity)>3){tell(s,'Wait for your partner at the entrance.');return}
    if(s.travel?.portalId===entity.id&&s.travel.initiator!==id){changeMap(s,id,entity);return}
    s.travel={portalId:entity.id,initiator:id};tell(s,'Both players press A at the entrance.');return
  }
  changeMap(s,id,entity);return
 }
 const obj=getActiveObjective(s.quest)?.step,target=entity.encounterId||entity.id,kind=entity.kind||entity._type;
 if(entity.encounterId){
   if(isTrainerBusy(s,id,entity.id))return;
   const approach=beginTrainerApproach(s,id,entity);if(distance(p,entity)>1&&!approach)return;
   for(const pid of list(s))if(BY_ENCOUNTER[target]){const h=getHero(s,pid);h.seen??={};h.seen[target]=true}
   const rematch=!!getHero(s,id).encounterWins?.[target]&&!entity.rematch&&target!=='C001';
   s.interaction={type:'npc',owner:id,entity,stage:'talk',...(approach?{trainerApproach:approach}:{}),...(rematch?{message:'You’ve earned that win. Fancy a friendly rematch?'}:{})};return
 }
 if(entity.id?.startsWith('helper')||entity.helperId){s.interaction={type:'helper',owner:id,entity};return}
 if(kind==='puzzle'||kind==='puzzle-node'||entity.puzzleId||obj?.type==='puzzle'&&obj.target===entity.id){s.interaction={type:'puzzle',owner:id,entity};return}
 if(kind==='shop'){s.interaction={type:'shop',owner:id,entity};return}
 if(kind==='rest'){s.interaction={type:'rest',owner:id,entity};return}
 if(kind==='wildEntrance'||entity.id==='wildAdmission'||entity.id?.startsWith('wildQualify')){s.interaction={type:'wild',owner:id,entity};return}
 if(kind==='watchGate'||entity.id==='watchGate'||entity.id==='watchBell'){const res=event(s,{type:'interact',target:entity.id,map:m.id});s.interaction={type:'dialogue',owner:id,entity,message:res.accepted?entity.id==='watchBell'?'The Watchman’s Bell is yours.':'The watchman has opened the shortcut.':entity.dialogue||'“I’m off duty till I hear the proper bell.”'};return}
 let r=event(s,{type:'interact',target:entity.id,map:m.id});s.interaction={type:'dialogue',owner:id,entity,message:entity.dialogue||entity.label||r.message};
}
function setDay(s,day){if(['morning','afternoon','evening','dusk','late evening','midnight'].includes(day)){s.quest.daypart=day;tell(s,'It is now '+day+'.')}}
// One campaign-wide CXP ledger mirrored on the eligible reserved seats. No arbitrary
// client award amounts or receipt keys are accepted by applyAction.
function sharedCompatibility(s,key,amount,combo){
 const ids=list(s), heroes=ids.map(id=>getHero(s,id)), ledgers=heroes.map(h=>h.compatibility||{xp:0,discovered:[],receipts:{}});
 const shared={xp:Math.max(...ledgers.map(c=>c.xp||0)),discovered:[...new Set(ledgers.flatMap(c=>c.discovered||[]))],receipts:Object.assign({},...ledgers.map(c=>c.receipts||{}))};
 const updated=rewardCompatibility({...heroes[0],compatibility:shared},key,amount,combo).compatibility;
 for(const id of ids)setHero(s,id,{...getHero(s,id),compatibility:clone(updated)});
}
export function applyBattleCompatibility(s,b,first){
 const ids=list(s), participants=b.participation||{}, helper=b.actors.find(a=>a.helper), together=ids.length===2?ids.every(id=>participants[id]):!!(helper&&participants[ids[0]]&&participants[helper.id]);
 for(const cb of new Set(b.discoveredCombos||[]))if(together)sharedCompatibility(s,'discovery:'+cb,6,cb);
 const cid=b.encounterId,r=BY_ENCOUNTER[cid];if(!r||b.status!=='won'||!together)return;
 const prior=ids.some(id=>{let c=getHero(s,id).compatibility?.receipts||{};return c['win:'+cid]||c['helperChallenge:'+cid]});
 if(prior)return;
 const high=Math.max(...ids.map(id=>b.actors.find(a=>a.id===id)?.level||getHero(s,id).level||1)),trivial=r.target_level<high-5;
 if(first){sharedCompatibility(s,'win:'+cid,trivial?2:4);if(!trivial)for(const cb of [...new Set(b.discoveredCombos||[])].slice(0,2))sharedCompatibility(s,'firstWinCombo:'+cid+':'+cb,2);}
 else sharedCompatibility(s,'helperChallenge:'+cid,2);
}
export function applyPuzzleCompatibility(s,pid){
 const canonical=/^P(0[1-9]|1[0-4])(?:[ab])?$/.exec(pid);if(!canonical)return;
 const ps=s.quest.puzzles?.[pid];if(!ps?.solved)return;
 const ids=list(s), holds=ps.holds||{}, acted=new Set([...(ps.actors||[]),...Object.keys(holds)]);
 const together=ids.length===2?ids.every(id=>acted.has(id)):acted.has(ids[0])&&acted.has('helper')&&!!s.helper;
 if(together)sharedCompatibility(s,'puzzle:P'+canonical[1],6);
}
function resolveBattle(s){
 if(!s.battle)return;const required=s.battle.actors.filter(a=>a.side==='hero'&&a.stamina>0&&!a.helper);if(!required.every(a=>s.pending[a.id]))return;
 let acts=required.map(a=>s.pending[a.id]);let helper=s.battle.actors.find(a=>a.helper&&a.stamina>0);if(helper){const opts=legalActions(s.battle,helper.id);acts.push(s.pending.helper||opts.find(a=>a.type==='guard')||{actorId:'helper',type:'guard',targetId:'helper'})}
 s.battle=resolveRound(s.battle,acts);s.pending={};
 if(s.battle.status==='active')return;
 const b=s.battle,status=b.status,cid=b.encounterId,first=list(s).every(id=>!getHero(s,id).encounterWins?.[cid]);
 for(const id of list(s)){
  let h=getHero(s,id),a=b.actors.find(x=>x.id===id);
  if(a)h={...h,stamina:a.stamina,mojo:a.mojo,inventory:a.inventory||h.inventory};
  h=awardVictory(h,cid,s.battleKey,{txp:b.pendingTXP?.[id]||{},chapter:getActiveObjective(s.quest)?.questId||'postgame',status});
  setHero(s,id,h);
 }
 applyBattleCompatibility(s,b,first);
 if(status==='won'){
  const tid=BY_ENCOUNTER[cid]?.technique_id;if(tid&&!s.quest.learned.includes(tid))s.quest.learned.push(tid);
  event(s,{type:'duel',target:cid,map:s.mapId});
  if(s.quest.learned.length===100)event(s,{type:'action',target:'learned:100',map:s.mapId});
 }
 if(status==='lost'){checkpointHeal(s)}
}
function finishEncounter(s){const b=s.battle;if(!b)return;s.battle=null;s.phase='world';s.pending={};s.interaction=null;s.interactions={};
 if(s.mapId==='I706'&&(s.quest.visit?.phase==='pendingBattle'||(s.quest.visit?.phase==='active'&&b.status!=='won'))){World.closeWild(s.quest);s.visit=s.quest.visit;placePartyAt(s,WORLD[s.mapId],s.quest.position,'north');tell(s,b.status==='won'?'Challenge won. Your visit has ended.':'You returned safely to reception.');return;}
 if(b.status==='lost'){let m=WORLD[s.lastCheckpoint]||WORLD.O01;changeMap(s,list(s)[0],{to:m.id,xTo:m.spawn.x,yTo:m.spawn.y});tell(s,'You rested at the previous checkpoint. Try again.')}
 else if(b.status==='won')tell(s,BY_ENCOUNTER[b.encounterId]?'You won! '+BY_ENCOUNTER[b.encounterId].technique+' is in your Book.':'Challenge won.');
 else tell(s,'You withdrew safely.');
}
export function applyAction(state,action,id){
 if(!validateState(state)||!action||!state.players[id])return state;
 state=recoverState(state);
 if(isTutorialActive(state))return tutorialAction(state,action,id,{makeFresh:(ids,mode)=>makeState(ids,mode)});
 const s=clone(state),p=s.players[id],h=p.hero;let changed=true;s.interactions??=(s.interaction?.owner?{[s.interaction.owner]:s.interaction}:{});s.interaction=s.interactions[id]||null;
 if(action.type==='move'){
  if(s.phase!=='world'||s.interaction?.owner===id)return state;
  const d=dirs[action.dir];if(!d)return state;
  let x=p.x+d[0],y=p.y+d[1],map=WORLD[s.mapId];p.dir=action.dir;
  const other=list(s).find(v=>v!==id),helperHeld=Object.values(s.quest.puzzles||{}).some(v=>!v.solved&&v.holds?.helper!=null);
  if(tileWalkable(map,x,y,s.quest)&&!actorBlocked(s,id,x,y,{helper:helperHeld})&&(!other||distance({x,y},s.players[other])<=7)){
   const old={x:p.x,y:p.y};World.releasePuzzleHolds?.(s.quest,id);p.x=x;p.y=y;
   if(s.helper){const held=Object.entries(s.quest.puzzles||{}).find(([k,v])=>!v.solved&&v.holds?.helper!=null);const node=held&&World.PUZZLES[held[0]]?.nodes[held[1].holds.helper];if(node){s.helper.x=node.x;s.helper.y=node.y;}else{s.helper.x=old.x;s.helper.y=old.y;}s.helper.dir=p.dir;s.helper.mapId=s.mapId}
   if(s.quest.visit?.phase==='active'&&s.mapId==='I706'){
     const enterGarden=World.isWildGarden(map,x,y),leftGarden=World.isWildGarden(map,old.x,old.y)&&!enterGarden;
     if(enterGarden){const last=s.quest.visit.remaining===1,eligible=last&&map.npcs.find(n=>n.member&&distance(n,{x,y})<=1&&World.encounterAvailable(n,s.quest,map.id));World.wildStep(s.quest,id,s.rev,old,{x,y},{battle:!!eligible});s.visit=s.quest.visit;
       if(eligible&&s.visit.phase==='pendingBattle'){s.visit.pendingEncounter=eligible.id;s.quest.visit=s.visit;encounter(s,id,eligible);}
       else if(!s.visit.remaining){const ent=s.quest.position||map.spawn;placePartyAt(s,map,ent,'north');tell(s,'That’s your last step. Come back whenever you like.');}
     }else if(leftGarden&&list(s).every(pid=>!World.isWildGarden(map,s.players[pid].x,s.players[pid].y))){World.closeWild(s.quest);s.visit=s.quest.visit;tell(s,'Thanks for visiting The Wild Side.');}
   }
  }
 }else if(action.type==='interact'){
  if(s.phase!=='world')return state;
  if(s.interaction?.owner===id){s.interaction=null}
  else {let options=interactions(s,id);let e=action.target?options.find(a=>a.id===action.target):options[0];if(e)beginInteraction(s,id,e);else tell(s,'Move beside a person, door or object, then press A.')}
 }else if(action.type==='dismiss'){
  if(s.phase!=='world'||s.interaction?.owner===id||!dismissTrainerAlert(s,id))return state;
 }else if(action.type==='choose'){
  if(s.phase!=='world'||!s.interaction||s.interaction.owner!==id)return state;
  const i=s.interaction,e=i.entity,c=action.choiceId;
  if(c==='close'||c==='cancel')s.interaction=null;
  else if(c==='duel'&&i.type==='npc'){encounter(s,id,e)}
  else if(c==='recruit'&&i.type==='helper'&&s.mode==='solo'){s.helper={id:e.id,name:e.name,region:WORLD[s.mapId].region,mapId:s.mapId,x:e.x,y:e.y,dir:p.dir};World.recruitHelper?.(s.quest,e.id,s.mapId);s.interaction=null;tell(s,e.name+' joined for this district.')}
  else if(c==='dismiss'){s.helper=null;s.quest.helper=null;s.interaction=null}
  else if(c==='rest'&&i.type==='rest'){checkpointHeal(s);if(action.daypart)setDay(s,action.daypart);s.interaction=null;tell(s,'Stamina and Mojo restored.')}
  else if(c==='admit'&&i.type==='wild'){
   const day=action.daypart||'morning';
   if(s.mapId!=='I706'||e.id!=='wildAdmission')return state;
   const partner=list(s).find(pid=>pid!==id);
   if(s.mode==='coop'&&distance(s.players[partner],e)>3){tell(s,'Both players must enter together.');}
   else if(s.mode==='coop'&&(!s.wildAdmissionRequest||s.wildAdmissionRequest.id===id||s.wildAdmissionRequest.day!==day)){s.wildAdmissionRequest={id,day};s.interaction=null;tell(s,'Your partner must confirm the same visit.');}
   else if(!World.admitWildSide(s.quest,s.mode,day)){tell(s,'You need a Clever Cunning badge and invitation, and no active visit.');}
   else{s.wildAdmissionRequest=null;s.visit=s.quest.visit;setDay(s,day);s.interaction=null;s.interactions={};tell(s,'Welcome to The Wild Side. Your visit begins.');}
  }
  else if(c==='wildQualify'&&i.type==='wild'&&s.mapId==='I706'&&(e.id==='wildAdmission'||e.id?.startsWith('wildQualify'))){if(World.qualifyWild(s.quest,action.encounterId,action.value))tell(s,'You are cleared for that challenge.');else tell(s,'Not quite. Ask the host again.');s.interaction=null;}
  else if(c==='wildExit'&&i.type==='wild'){World.closeWild(s.quest);s.visit=s.quest.visit;s.interaction=null;placePartyAt(s,WORLD[s.mapId],s.quest.position,'north')} 
  else if(c==='puzzle'&&i.type==='puzzle'){
   if(World.puzzleAction){let pid=e.puzzleId||e.id,puz=World.PUZZLES?.[pid],before=s.quest.coins||0;if(!puz){tell(s,'No active station.');return s;}let node=e.index!=null?e.id:action.node;if(action.kind==='helper'&&s.helper&&puz.requiresHelper){let target=puz.nodes.find(n=>n.id!==node);if(target)World.puzzleAction(s.quest,pid,{map:s.mapId,node:target.id,actor:'helper',kind:'hold'});}let isRead=action.kind==='helper-read'&&s.mode==='solo'&&!!s.helper&&!puz.requiresHelper;if(action.kind==='helper-read'&&!isRead){tell(s,'Recruit your local helper first.');return s;}let r=World.puzzleAction(s.quest,pid,{map:s.mapId,node,actor:isRead?'helper':id,position:{x:p.x,y:p.y},kind:isRead?'helper-read':action.kind==='helper'?'hold':action.kind||'activate'});distribute(s,before,r||{});if(r?.solved){s.interaction=null;applyPuzzleCompatibility(s,pid);}else if(r?.accepted)s.interaction=null;}
   else{tell(s,'This puzzle is not ready.');}
  }else if(c==='continue'){s.interaction=null}
  else return state;
 }else if(action.type==='battle'){
  if(s.phase!=='battle'||s.battle.status!=='active')return state;
  let a=action.action;if(!a||a.actorId!==id)return state;
  let valid=legalActions(s.battle,id).some(x=>x.type===a.type&&x.techniqueId===a.techniqueId&&x.itemId===a.itemId&&(x.targetId===a.targetId||a.type==='flee'));
  if(!valid)return state;s.pending[id]=a;
  if(action.helperAction&&s.mode==='solo'&&s.helper){let HA=action.helperAction;if(legalActions(s.battle,'helper').some(x=>x.type===HA.type&&x.techniqueId===HA.techniqueId&&x.targetId===HA.targetId))s.pending.helper=HA;}
  resolveBattle(s);
 }else if(action.type==='battleFinish'){
  if(s.phase!=='battle'||s.battle.status==='active')return state;finishEncounter(s)
 }else if(action.type==='equip'){
  if(s.phase!=='world')return state;
  if(typeof action.techniqueId==='string'&&h.techniques[action.techniqueId]?.learned){
   if(h.loadout.includes(action.techniqueId)){if(action.remove&&h.loadout.length>1&&(!(BY_TECHNIQUE[action.techniqueId]?.M1_mojo===0&&BY_TECHNIQUE[action.techniqueId]?.M1_power>0)||h.loadout.some(t=>t!==action.techniqueId&&BY_TECHNIQUE[t]?.M1_mojo===0&&BY_TECHNIQUE[t]?.M1_power>0)))h.loadout=h.loadout.filter(t=>t!==action.techniqueId)}
   else if(h.loadout.length<6)h.loadout.push(action.techniqueId);else{tell(s,'Six techniques equipped. Remove one first.')}
   if(action.variant==='advanced'&&masteryForXP(h.techniques[action.techniqueId].txp)>=5&&BY_TECHNIQUE[action.techniqueId].advanced_variant)h.techniques[action.techniqueId].selectedForm='advanced';else if(action.variant==='base')h.techniques[action.techniqueId].selectedForm='base';
   event(s,{type:'action',target:'equip:'+action.techniqueId,map:s.mapId})
  }else if(action.itemId){p.hero=equip(h,action.itemId)}else return state;
 }else if(action.type==='use'){
  if(s.phase!=='world')return state;let after=useItem(h,action.itemId,action.techniqueId);if(after===h&&action.itemId==='CON01'&&(h.inventory.CON01||0)>0&&getActiveObjective(s.quest)?.step?.target==='use:Quick Sip'){after={...h,inventory:{...h.inventory,CON01:Math.max(0,(h.inventory.CON01||0)-1)}};}if(after===h){tell(s,'This item cannot be used right now.')}else{p.hero=after;tell(s,ITEMS[action.itemId].name+' used.');event(s,{type:'action',target:'use:'+(action.itemId==='CON01'?'Quick Sip':ITEMS[action.itemId].name),map:s.mapId})}
 }else if(action.type==='buy'){
  if(s.phase!=='world'||s.interaction?.type!=='shop'||s.interaction.owner!==id)return state;if(!availableShopItems(s.mapId,s).includes(action.itemId))tell(s,'This item is not stocked here.');else{p.hero=buyItem(h,action.itemId);if(p.hero===h)tell(s,'Not enough coins or already owned.');else tell(s,(ITEMS[action.itemId]||EQUIPMENT[action.itemId]).name+' purchased.');}
 }else if(action.type==='stance'&&s.phase==='world'){if(['Power','Endurance','Rhythm','Control','Charm','Flexibility'].includes(action.stance))h.stance=action.stance;else return state;}
 else if(action.type==='dismissHelper'&&s.mode==='solo'){s.helper=null;s.quest.helper=null}
 else return state;
 if(s.phase==='world'&&s.interaction?.owner===id)s.interactions[id]=s.interaction;else delete s.interactions[id];refreshTrainerAlerts(s);s.rev++;return s;
}
