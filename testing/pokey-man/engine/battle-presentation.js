// Presentation only: display one actual actor at a time in the existing combat slot.
// Never dispatch, resolve, change priority, or expose pending private actions.
export function presentationKey(battleKey,battle){
 const turns=battle?.presentationTurns;
 return turns?.length?String(battleKey)+':'+turns[0].round+':'+turns.length+':'+battle.round+':'+battle.status:null;
}
export function visiblePartyActor(battle,localId,{turn=null,previousId=null,helperSelecting=false,localPending=false}={}){
 const party=(battle?.actors||[]).filter(a=>a.side==='hero'),isParty=id=>party.some(a=>a.id===id);
 if(turn){
  if(isParty(turn.actorId))return party.find(a=>a.id===turn.actorId);
  if(isParty(turn.targetId))return party.find(a=>a.id===turn.targetId);
  if(isParty(previousId))return party.find(a=>a.id===previousId);
 }
 if(helperSelecting){const helper=party.find(a=>a.helper&&a.stamina>0);if(helper)return helper}
 if(localPending){const partner=party.find(a=>a.id!==localId&&!a.helper&&a.stamina>0);if(partner)return partner}
 return party.find(a=>a.id===localId&&a.stamina>0)||party.find(a=>a.stamina>0)||party.find(a=>a.id===localId)||party[0]||null;
}
export function snapshotActor(actor,turn){
 const snapshot=turn?.actors?.find(a=>a.id===actor?.id);
 return snapshot?{...actor,stamina:snapshot.stamina,mojo:snapshot.mojo}:actor;
}
