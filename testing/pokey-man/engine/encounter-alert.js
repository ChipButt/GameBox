// Optional route notices. Host reducer alone assigns/clears these; no client position or target spoof.
import {WORLD,tileWalkable,npcOccupant,encounterAvailable} from '../data/world.js';
import {BY_ENCOUNTER} from '../data/catalogue.js';

const day=new Set(['morning','afternoon','daytime']),dusk=new Set(['dusk','evening','late evening']);
const ROUTE_TRAINERS={
 C002:day,C003:day,C004:day,C005:new Set(['morning']),C015:day,C016:dusk,C017:null,C018:day,
 C025:day,C026:day,C036:day,C037:null,C038:day,C047:day,C048:new Set(['afternoon','late afternoon']),C049:day,
 C052:dusk,C058:null,C060:null,C069:new Set(['afternoon']),C070:dusk,C081:null,C083:day,C084:dusk,C092:day
};
const d=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const key=(mapId,npcId)=>mapId+':'+npcId;
const facing=(a,b)=>a.x===b.x?(b.y>a.y?'south':'north'):(b.x>a.x?'east':'west');
const sameTile=(a,b)=>a?.x===b?.x&&a?.y===b?.y;
const uses=Object.prototype.hasOwnProperty;
function wasBeaten(s,cid){return Object.values(s.players||{}).some(p=>!!p.hero?.encounterWins?.[cid]);}
function busy(s,npcId,owner){return Object.entries(s.trainerApproaches||{}).some(([id,a])=>id!==owner&&a.mapId===s.mapId&&a.npcId===npcId)||Object.entries(s.interactions||{}).some(([id,i])=>id!==owner&&i.type==='npc'&&(i.entity?.encounterId||i.entity?.id)===npcId);}
function ordinary(m,n){return m?.kind==='route'&&n&&!n.hidden&&!n.gone&&!n.member&&!n.rematch&&(n.encounterId||n.id)!=='C001'&&!!BY_ENCOUNTER[n.encounterId||n.id]&&['common','uncommon'].includes(String(n.rarity).toLowerCase());}
function regular(m,n){return ordinary(m,n)&&uses.call(ROUTE_TRAINERS,n.encounterId||n.id);}
function eligible(s,m,n,id){
 if(!regular(m,n)||wasBeaten(s,n.encounterId||n.id)||busy(s,n.id,id)||!encounterAvailable(n,s.quest,m.id))return false;
 const times=ROUTE_TRAINERS[n.encounterId||n.id];return !times||times.has(s.quest.daypart||'morning');
}
export function trainerPathBlocked(s,x,y){
 for(const a of Object.values(s.trainerApproaches||{})){
  if(a.mapId!==s.mapId)continue;const minX=Math.min(a.from.x,a.to.x),maxX=Math.max(a.from.x,a.to.x),minY=Math.min(a.from.y,a.to.y),maxY=Math.max(a.from.y,a.to.y);
  if(x>=minX&&x<=maxX&&y>=minY&&y<=maxY)return true;
 }
 return false;
}
function clearLine(s,m,n,p,id,max=3){
 const range=d(n,p);if(range<1||range>max||(n.x!==p.x&&n.y!==p.y))return false;
 const dx=Math.sign(p.x-n.x),dy=Math.sign(p.y-n.y);
 for(let i=1;i<range;i++){
  const x=n.x+i*dx,y=n.y+i*dy;
  if(!tileWalkable(m,x,y,s.quest)||npcOccupant(m,x,y,s.helper?.id)||trainerPathBlocked(s,x,y)||Object.entries(s.players).some(([pid,a])=>pid!==id&&a.x===x&&a.y===y)||s.helper?.mapId===m.id&&s.helper.x===x&&s.helper.y===y)return false;
 }
 return true;
}
function modal(s,id){return s.interactions?.[id]||(!s.interactions&&s.interaction?.owner===id?s.interaction:null);}
export function trainerAlertFor(s,id){
 const a=s.trainerAlerts?.[id],m=WORLD[s.mapId],p=s.players?.[id],n=m?.npcs.find(n=>n.id===a?.npcId);
 if(!a||!p||s.phase!=='world'||s.tutorial&&s.tutorial.stage!=='complete'||modal(s,id)||a.mapId!==m?.id||!eligible(s,m,n,id)||!clearLine(s,m,n,p,id)||s.trainerDismissed?.[id]?.[key(m.id,n.id)])return null;
 return {...a,player:{x:p.x,y:p.y},from:{x:n.x,y:n.y},dir:facing(n,p),range:d(n,p)};
}
function markDismissed(s,id,mapId,npcId){
 s.trainerDismissed??={};s.trainerDismissed[id]??={};s.trainerDismissed[id][key(mapId,npcId)]={mapId,npcId,rev:s.rev};
}
export function dismissTrainerAlert(s,id){
 const a=trainerAlertFor(s,id)||s.trainerAlerts?.[id];if(!a||a.mapId!==s.mapId)return false;
 markDismissed(s,id,a.mapId,a.npcId);delete s.trainerAlerts[id];return true;
}
export function resetTrainerMap(s){s.trainerAlerts={};s.trainerApproaches={};s.trainerDismissed={};}
export function clearTrainerBattle(s){s.trainerAlerts={};s.trainerApproaches={};}
export function closeTrainerApproach(s,id){
 const a=s.trainerApproaches?.[id];if(!a)return;
 markDismissed(s,id,a.mapId,a.npcId);delete s.trainerApproaches[id];
}
export function refreshTrainerAlerts(s){
 s.trainerAlerts??={};s.trainerApproaches??={};s.trainerDismissed??={};
 if(s.phase!=='world'||s.tutorial&&s.tutorial.stage!=='complete'){clearTrainerBattle(s);return;}
 const m=WORLD[s.mapId];if(!m)return;
 for(const [id,a] of Object.entries(s.trainerApproaches)){const i=modal(s,id);if(a.mapId!==m.id||i?.trainerApproach?.npcId!==a.npcId)closeTrainerApproach(s,id);}
 for(const [id,p] of Object.entries(s.players)){
  const dismissed=s.trainerDismissed[id]??={};
  for(const [k,a] of Object.entries(dismissed)){const n=m.npcs.find(n=>n.id===a.npcId);if(a.mapId!==m.id||!n||d(n,p)>3)delete dismissed[k];}
  if(modal(s,id)||m.kind!=='route'){delete s.trainerAlerts[id];continue;}
  let old=s.trainerAlerts[id],oldNpc=m.npcs.find(n=>n.id===old?.npcId);
  if(old&&old.mapId===m.id&&oldNpc&&d(oldNpc,p)<=3&&!clearLine(s,m,oldNpc,p,id)){markDismissed(s,id,m.id,oldNpc.id);delete s.trainerAlerts[id];old=null;}
  const candidates=m.npcs.filter(n=>eligible(s,m,n,id)&&!dismissed[key(m.id,n.id)]&&clearLine(s,m,n,p,id)).sort((a,b)=>d(a,p)-d(b,p)||a.id.localeCompare(b.id));
  const n=candidates.find(n=>n.id===old?.npcId)||candidates[0];
  if(!n){delete s.trainerAlerts[id];continue;}
  const prior=old?.mapId===m.id&&old.npcId===n.id;
  s.trainerAlerts[id]={npcId:n.id,encounterId:n.encounterId||n.id,mapId:m.id,from:{x:n.x,y:n.y},player:{x:p.x,y:p.y},dir:facing(n,p),range:d(n,p),rev:prior?old.rev:s.rev+1};
 }
}
export function beginTrainerApproach(s,id,entity){
 const m=WORLD[s.mapId],p=s.players?.[id],n=m?.npcs.find(n=>n.id===entity.id);if(!p||!n||!ordinary(m,n)||busy(s,n.id,id))return null;
 const range=d(n,p),alert=trainerAlertFor(s,id);
 if(range>1&&(!alert||alert.npcId!==n.id))return null;
 if(!clearLine(s,m,n,p,id))return null;
 const dx=Math.sign(p.x-n.x),dy=Math.sign(p.y-n.y),from={x:n.x,y:n.y},to={x:p.x-dx,y:p.y-dy};
 const descriptor={npcId:n.id,encounterId:n.encounterId||n.id,mapId:m.id,from,to,dir:facing(n,p),range,rev:s.rev+1};
 // First accepted explicit A claims the trainer; approach owns exact tiles until dialogue closes.
 s.trainerApproaches??={};s.trainerApproaches[id]=descriptor;
 if(alert?.npcId===n.id)dismissTrainerAlert(s,id);else markDismissed(s,id,m.id,n.id);
 return descriptor;
}
export function isTrainerBusy(s,id,npcId){return busy(s,npcId,id);}

