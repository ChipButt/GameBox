// Isolated authoritative fresh-campaign lesson. It never calls quest/reward reducers.
// All movement uses the real room collision, and practice uses the normal battle engine.
import { WORLD, tileWalkable } from '../data/world.js';
import { createHero, heroStats, useItem } from './progression.js';
import { createBattle, legalActions, resolveRound } from './combat.js';

const clone = structuredClone;
const VERSION = 1, MENTOR = 'C001', STUDY='I105';
const DIR = { north:[0,-1],south:[0,1],east:[1,0],west:[-1,0] };
const seat = () => ({starter:null,starterLesson:false,intro:false,introPage:0,moves:0,moved:false,met:false,usedItem:false,guarded:false,attacked:false,finished:false,confirmed:false});
const ids = s => Object.keys(s.players);
const all = (s,key) => ids(s).every(id=>s.tutorial.seats[id]?.[key]);
const introPageFor=p=>p.intro?INTRO.length:(p.introPage||0);
const sharedIntroPage=s=>Math.min(...ids(s).map(id=>introPageFor(s.tutorial.seats[id])));
const dist = (a,b) => Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const mentor = () => WORLD[STUDY]?.npcs?.find(n=>n.encounterId===MENTOR||n.id===MENTOR);
const INTRO=[
 {title:'Little Thrustwick',body:'Swinger Sam: Home is a good place to start. Around here, friendly challenges are more than a pastime. Every teacher has their own signature, and your reputation follows how fairly you practise.'},
 {title:'The Little Black Book',body:'Swinger Sam: Fill your Book by winning fair challenges and learning the techniques of the people you meet. The eight establishments award badges, and the journey ultimately leads to Mount Climax.'},
 {title:'Something’s amiss',body:'Swinger Sam: A few local invitations and teaching manuals have gone missing. I don’t know who’s behind it. Get the basics right with me, then take a walk down Market Lane and see what you can learn.'}
];
export const STARTERS=[
{id:'T001',name:'Pokey Slap',role:'Steady strike',detail:'32 power · 0 Mojo. Reliable every turn.'},
{id:'T002',name:'Small Change',role:'Recovery strike',detail:'23 power · 0 Mojo. Restore 4 Mojo on hit.'},
{id:'T005',name:'The Quickie',role:'Fast strike',detail:'28 power · 5 Mojo. Moves early; Guard restores 2 Mojo.'}
];
const starterFor=(s,id)=>STARTERS.find(x=>x.id===s.tutorial.seats[id]?.starter)||STARTERS[0];
const teach=(h,id)=>{h.techniques={[id]:{learned:true,txp:0,selectedForm:'base'}};h.loadout=[id];h.starterTechnique=id;};
const startInventory=s=>{for(const id of ids(s)){const h=s.players[id].hero;h.stamina=Math.max(1,heroStats(h).maxStamina-12);}next(s,'inventory','Open your inventory and use an Energy Drink.');};
const activeStages = new Set(['intro','approach','starter','starterLesson','inventory','battleGuard','battleAttack','battlePractice','battleResult','finish']);
export function isTutorialActive(s){return !!s?.tutorial && s.tutorial.version===VERSION && activeStages.has(s.tutorial.stage);}
export function beginTutorial(state){
  // Only a caller creating a genuinely fresh campaign invokes this. Never alter an existing save.
  if (!state?.players || state.tutorial || state.phase!=='world' || state.battle || state.mapId!=='O01') return state;
  const s=clone(state), m=WORLD[STUDY], teacher=mentor();
  if(!m||!teacher)throw Error('The mentor study is missing');
  const seats={};
  ids(s).forEach((id,i)=>{
    const start={x:teacher.x+(i===0?-2:2),y:teacher.y-1};
    if(!tileWalkable(m,start.x,start.y,s.quest))throw Error('Tutorial start is not walkable');
    Object.assign(s.players[id],start,{dir:i===0?'east':'west'});
    seats[id]=seat();s.players[id].hero.techniques={};s.players[id].hero.loadout=[];
  });
  s.mapId=STUDY;s.phase='world';s.battle=null;s.pending={};s.travel=null;s.lastCheckpoint=STUDY;
  s.interaction=null;s.interactions={};s.helper=null;
  s.tutorial={version:VERSION,stage:'intro',starterChoice:true,mentorId:MENTOR,seats,practiceOutcome:null};
  s.notice='Swinger Sam: Welcome to Little Thrustwick.';
  return s;
}
export function tutorialPrompt(s,id){
  if(!isTutorialActive(s)||!s.players?.[id])return null;
  const t=s.tutorial,p=t.seats[id],coop=s.mode==='coop',wait='Waiting for your partner…';
  let title,body,required,waiting=false;
  switch(t.stage){
    case'intro':
      const pageIndex=Math.min(INTRO.length-1,sharedIntroPage(s)),page=INTRO[pageIndex];waiting=introPageFor(p)>pageIndex;title=page.title;body=waiting?wait:page.body;required=waiting?null:'tutorialContinue';break;
    case'approach':
      title='Meet Swinger Sam';body=p.met?wait:'Walk beside Swinger Sam using the directional pad, then press A to speak with him.';required=p.met?null:'interact';waiting=!!p.met;break;
    case'starter':
      title='Choose your first technique';waiting=!!p.starter;body=waiting?wait:'Swinger Sam: Three techniques, three ways to play. Choose the one that suits you.';required=waiting?null:'tutorialChooseStarter';break;
    case'starterLesson':
      title='Sam teaches '+starterFor(s,id).name;waiting=!!p.starterLesson;body=waiting?wait:'Swinger Sam: Your first technique is '+starterFor(s,id).name+'. '+starterFor(s,id).detail+' Let’s practise it in a safe duel.';required=waiting?null:'tutorialContinue';break;
    case'inventory':
      title='Try your supplies';body=p.usedItem?wait:'Stamina keeps you in the fight. Open your inventory and use an Energy Drink to restore the missing Stamina.';required=p.usedItem?null:'use:CON01';waiting=!!p.usedItem;break;
    case'battleGuard':
      title='Lesson 1 · Guard';body=p.guarded?wait:'In battle, each turn matters. Select Guard to brace against Sam’s next move and recover a little Mojo.';required=p.guarded?null:'battle:guard';waiting=!!p.guarded;break;
    case'battleAttack':
      title='Lesson 2 · '+starterFor(s,id).name;body=p.attacked?wait:'Now select '+starterFor(s,id).name+' and target Sam. '+starterFor(s,id).detail;required=p.attacked?null:'battle:'+starterFor(s,id).id;waiting=!!p.attacked;break;
    case'battlePractice':
      title='Lesson 3 · Put it together';body=s.pending?.[id]?wait:'Use your technique, Guard or an item. Finish the friendly practice challenge. Every result is safe; nothing is spent permanently.';required=s.pending?.[id]?null:'battle';waiting=!!s.pending?.[id];break;
    case'battleResult':
      title='Lesson complete';body=p.finished?wait:'You have practised defending and attacking. Sam is satisfied with your progress. Continue to return to the study.';required=p.finished?null:'battleFinish';waiting=!!p.finished;break;
    default:
      title='Your adventure awaits';body=p.confirmed?wait:'Your supplies and health are restored. Start in the town square, visit me in the study on Market Lane, and we’ll record your first proper lesson in the Book. Good luck out there.';required=p.confirmed?null:'tutorialContinue';waiting=!!p.confirmed;
  }
  return {stage:t.stage,title,body,required,starters:STARTERS,starterTechnique:starterFor(s,id).id,waiting:coop&&waiting,mentorId:MENTOR,mentor:mentor(),progress:t.stage==='intro'?Math.min(INTRO.length,sharedIntroPage(s)+1):Math.max(0,['intro','approach','starter','starterLesson','inventory','battleGuard','battleAttack','battlePractice','battleResult','finish'].indexOf(t.stage)+INTRO.length),total:INTRO.length+9,action:required};
}
function next(s,stage,notice){s.tutorial.stage=stage;s.notice=notice;}
function openPractice(s){
  // Restore each hero before the real practice fight; the field-use demonstration was separate.
  for(const id of ids(s)){const h=s.players[id].hero,st=heroStats(h);h.stamina=st.maxStamina;h.mojo=st.maxMojo;}
  s.battle=createBattle({heroes:ids(s).map(id=>s.players[id].hero),encounterId:MENTOR,seed:7919,mode:s.mode});
  // A training opponent uses the same mechanics, with a deliberately gentle practice stat budget.
  // Guarantee each participant can take both required actions; no enemy fatal first-turn surprise.
  const enemy=s.battle.actors.find(a=>a.side==='enemy');
  enemy.power=Math.min(enemy.power,6);enemy.flexibility=Math.max(enemy.flexibility,12);enemy.maxStamina=Math.max(enemy.maxStamina,s.mode==='coop'?70:48);enemy.stamina=enemy.maxStamina;
  s.battle.mandatory=true;s.battle.practice=true;s.battleKey='tutorial:'+s.startedAt;s.phase='battle';s.pending={};
  s.interaction=null;s.interactions={};next(s,'battleGuard','Sam: First, choose Guard.');
}
function sameAction(a,b){return a?.type===b?.type&&a?.techniqueId===b?.techniqueId&&a?.itemId===b?.itemId&&a?.targetId===b?.targetId;}
function resetFresh(s,makeFresh){
  const playerIds=ids(s), memberMode=s.mode;
  let out;
  if(typeof makeFresh==='function')out=makeFresh(playerIds,memberMode);
  if(!out?.players||out.mapId!=='O01'||out.phase!=='world'||out.battle){
    // Baseline fallback is safe because tutorial never changes quest, progression or campaign flags.
    out=clone(s);out.mapId='O01';out.phase='world';out.lastCheckpoint='O01';out.battle=null;out.pending={};out.travel=null;out.interaction=null;out.interactions={};out.helper=null;out.battleCount=0;out.notice='A Book Worth Keeping';out.battleKey=null;
    const q=WORLD.O01.spawn;
    playerIds.forEach((id,i)=>{const h=createHero(id);h.seen={};out.players[id]={x:q.x+i,y:q.y,dir:'north',hero:h};});
  }
  if(s.tutorial.starterChoice)for(const id of playerIds)teach(out.players[id].hero,starterFor(s,id).id);
  out.tutorial={version:VERSION,stage:'complete'};out.rev=s.rev+1;out.startedAt=s.startedAt;
  return out;
}
export function tutorialAction(state,action,id,{makeFresh}={}){
  if(!isTutorialActive(state)||!state.players?.[id]||!action||state.mapId!==STUDY)return state;
  const s=clone(state),t=s.tutorial,p=s.players[id],f=t.seats[id];if(!f)return state;
  const stage=t.stage;
  if(stage==='intro'){
    if(action.type!=='tutorialContinue'||f.intro||introPageFor(f)>sharedIntroPage(s))return state;const page=(f.introPage||0)+1;f.introPage=Math.min(INTRO.length,page);if(page>=INTRO.length)f.intro=true;if(all(s,'intro'))next(s,'approach','Walk over to Swinger Sam and press A.');
  }else if(stage==='approach'){
    if(action.type==='move'){
      const d=DIR[action.dir];if(!d||f.met)return state;
      const pos={x:p.x+d[0],y:p.y+d[1]},other=ids(s).find(pid=>pid!==id);
      if(!tileWalkable(WORLD[STUDY],pos.x,pos.y,s.quest)||WORLD[STUDY].npcs.some(n=>!n.hidden&&n.x===pos.x&&n.y===pos.y)||other&&(dist(pos,s.players[other])>7||dist(pos,s.players[other])===0))return state;
      Object.assign(p,pos,{dir:action.dir});f.moves++;f.moved=f.moves>=2;
    }else if(action.type==='interact'){
      const teacher=mentor();
      if(f.met||!f.moved||!teacher||dist(p,teacher)>1||(action.target&&![MENTOR,'mentor'].includes(action.target)))return state;
      f.met=true;s.notice='Sam: Welcome. Let’s learn the basics.';
      if(all(s,'met')){
        if(t.starterChoice)next(s,'starter','Sam: Choose your first technique.');else startInventory(s);
      }
    }else return state;
  }else if(stage==='starter'){
    if(action.type!=='tutorialChooseStarter'||f.starter||!STARTERS.some(x=>x.id===action.techniqueId))return state;
    f.starter=action.techniqueId;teach(p.hero,f.starter);if(all(s,'starter'))next(s,'starterLesson','Sam: Here is your first technique.');
  }else if(stage==='starterLesson'){
    if(action.type!=='tutorialContinue'||f.starterLesson)return state;
    f.starterLesson=true;if(all(s,'starterLesson'))startInventory(s);
  }else if(stage==='inventory'){
    if(action.type!=='use'||action.itemId!=='CON01'||f.usedItem)return state;
    const result=useItem(p.hero,'CON01');
    if(result===p.hero||result.inventory.CON01!==p.hero.inventory.CON01-1||result.stamina<=p.hero.stamina)return state;
    p.hero=result;f.usedItem=true;s.notice='Stamina restored.';
    if(all(s,'usedItem'))openPractice(s);
  }else if(['battleGuard','battleAttack','battlePractice'].includes(stage)){
    if(action.type!=='battle'||s.phase!=='battle'||s.battle?.status!=='active'||s.pending[id])return state;
    const a=action.action;if(!a||a.actorId!==id||a.type==='flee')return state;
    const legal=legalActions(s.battle,id).find(x=>sameAction(x,a));
    if(!legal)return state;
    if(stage==='battleGuard'&&a.type!=='guard')return state;
    if(stage==='battleAttack'&&(a.type!=='technique'||a.techniqueId!==starterFor(s,id).id||a.targetId!=='enemy'))return state;
    if(stage==='battleGuard')f.guarded=true;
    if(stage==='battleAttack')f.attacked=true;
    s.pending[id]=legal;
    const required=s.battle.actors.filter(a=>a.side==='hero'&&a.stamina>0&&!a.helper);
    if(required.every(a=>s.pending[a.id])){
      const resolved=resolveRound(s.battle,required.map(a=>s.pending[a.id]));
      if(resolved.round===s.battle.round&&resolved.status==='active')return state;
      s.battle=resolved;s.pending={};
      if(resolved.status!=='active'){
        // Never permit a premature loss to skip a required lesson. Gentle setup above should avoid it.
        if(!all(s,'guarded')||!all(s,'attacked')){
          for(const pid of ids(s)){const flags=s.tutorial.seats[pid];flags.guarded=false;flags.attacked=false;}
          openPractice(s);s.notice='Sam resets the training stance. Try Guard again.';
        }else{
          t.practiceOutcome=resolved.status;next(s,'battleResult','Sam: Well done. This was a practice duel, so nothing is lost.');
        }
      }else if(stage==='battleGuard'&&all(s,'guarded'))next(s,'battleAttack','Sam: Good. Now select your first technique.');
      else if(stage==='battleAttack'&&all(s,'attacked'))next(s,'battlePractice','Sam: Keep practising until the challenge ends.');
    }
  }else if(stage==='battleResult'){
    if(action.type!=='battleFinish'||s.battle?.status==='active'||f.finished)return state;
    f.finished=true;
    if(all(s,'finished')){
      s.battle=null;s.phase='world';s.pending={};s.interaction=null;s.interactions={};
      next(s,'finish','Sam: You are ready. Continue when you want to begin your adventure.');
    }
  }else if(stage==='finish'){
    if(action.type!=='tutorialContinue'||f.confirmed)return state;
    f.confirmed=true;if(all(s,'confirmed'))return resetFresh(s,makeFresh);
  }else return state;
  s.rev=state.rev+1;return s;
}
