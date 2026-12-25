import {ART} from './data/art.js';
import * as World from './data/world.js';
import {CATALOGUE,BY_ENCOUNTER,BY_TECHNIQUE} from './data/catalogue.js';
import {ITEMS,EQUIPMENT,heroStats,masteryForXP,rankForXP,MASTERY} from './engine/progression.js';
import {legalActions,moveStats,COMBOS,effectiveness} from './engine/combat.js';
import {makeState,applyAction,validateState,recoverState,readSolo,saveSolo,interactions,availableShopItems,interactionFor,trainerAlertFor} from './engine/game-state.js';
import {dialoguePages,trimSpeaker} from './engine/dialogue.js';
import {readPresentationOptions,writePresentationOption,textDelay} from './engine/presentation-options.js';
import {presentationKey,visiblePartyActor,snapshotActor} from './engine/battle-presentation.js';
import {PokeyAudio} from './engine/audio-controller.js';
import {tutorialPrompt,isTutorialActive} from './engine/tutorial.js';
import {PokeyNetwork} from './engine/network.js';
import {paintWorld,drawPortrait,drawIcon,preloadArt,clearWorldCache,trainerApproachDuration} from './renderer.js';
const $=id=>document.getElementById(id),panel=$('screenPanel'),cv=$('gameCanvas'),display=$('display'),hud=$('worldHud'),toast=$('toast'),esc=x=>String(x??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const {WORLD,getActiveObjective,getQuestJournal}=World;
let dialogue=null,dialogueTimer=null,approachPresentation=null,approachTimer=null,visualBattleKey='';
let presentation=readPresentationOptions(globalThis.localStorage),optionsReturn='main',battlePage=0;
let battlePlayback=null,playbackTimer=null,lastPlaybackKey=null,playbackBattleIdentity=null,previousPartyId=null;
const audioManager=new PokeyAudio({hidden:document.hidden});audioManager.setOptions(presentation);
let lastAudioFxKey='',lastAudioAlert=null,lastAudioInventory=null;
// Audible media is released only from a genuine browser user gesture.
for(const type of ['pointerdown','keydown'])document.addEventListener(type,e=>{if(e.isTrusted)audioManager.unlock()},{capture:true,passive:true});
let game=null,selected='GARIO',localId='GARIO',mode='solo',screen='boot',intent='host',networkMode='local',rooms=[],networkStatus={},lo={},focus=0,bookFilter='All',bookDetail=null,invTab='Items',activeMove=null,helperMove=null,noticeTimer,previousNotice='',lastRev=-1,lastMap='',commandBusy=false,networkError='',moveTimer=null,touchDir=null,activeNav=null;
// The boot splash waits for genuine source-art readiness; no artificial timer.
let bootReady=false,bootArtAvailable=false;
const bootAsset=new Image();bootAsset.decoding='async';
const bootLoaded=ok=>{if(bootReady)return;bootReady=true;bootArtAvailable=ok;if(!game&&screen==='boot')render()};
bootAsset.addEventListener('load',()=>bootLoaded(true),{once:true});bootAsset.addEventListener('error',()=>bootLoaded(false),{once:true});
bootAsset.src=new URL(ART.titleArt,document.baseURI).href;if(bootAsset.complete)queueMicrotask(()=>bootLoaded(bootAsset.naturalWidth>0));
const btn=(text,action,extra='',primary=false)=>'<button type="button" class="game-button'+(primary?' primary':'')+'" data-act="'+esc(action)+'" '+extra+'>'+esc(text)+'</button>';
const menu=(items)=>'<div class="menu-list">'+items.map(([txt,act,primary])=>btn(txt,act,'',primary)).join('')+'</div>';
const heading=(title,back='back')=>'<div class="section-bar"><h2>'+esc(title)+'</h2><button class="mini-button" data-act="'+back+'">Back</button></div>';
const tiny=(txt)=>'<p class="fine">'+esc(txt)+'</p>';
const stats=(h)=>heroStats(h);
const heroLabel=id=>id==='GARIO'?'Gareth':'Luci';
const myInteraction=()=>game?interactionFor(game,localId):null;
const pct=(n,max)=>Math.round(Math.max(0,Math.min(1,n/Math.max(1,max)))*100);
const meter=(n,max,blue=false)=>'<span class="meter'+(blue?' blue':'')+'"><i style="width:'+pct(n,max)+'%"></i></span>';
function show(html,cls=''){clearDialogue();if(game){toast.hidden=true;clearTimeout(noticeTimer)}panel.hidden=false;panel.className='screen-panel'+(cls?' '+cls:'');if(cls.split(' ').includes('battle')&&game?.battle&&presentation.battleAnimation==='on'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const key=String(game.battleKey||game.startedAt+':'+game.battleCount+':'+game.battle.encounterId);if(key!==visualBattleKey){visualBattleKey=key;panel.classList.add('battle-intro');setTimeout(()=>panel.classList.remove('battle-intro'),360)}}panel.innerHTML=html;panel.scrollTop=0;const choices=controls(),primary=choices.findIndex(b=>b.classList.contains('primary'));focus=primary>=0?primary:0;choices[focus]?.classList.add('focus-mark');bindPortraits();updateTechniqueDetail(choices[focus]);}
let lastFxKey='';
function clearBattlePlayback(){clearTimeout(playbackTimer);playbackTimer=null;battlePlayback=null}
function scheduleBattlePlayback(){
 clearTimeout(playbackTimer);const token=battlePlayback?.key,index=battlePlayback?.index;
 if(!token)return;const delay=presentation.battleAnimation==='off'||window.matchMedia('(prefers-reduced-motion: reduce)').matches?650:900;
 playbackTimer=setTimeout(()=>{
  if(game?.phase!=='battle'||battlePlayback?.key!==token||battlePlayback.index!==index){clearBattlePlayback();return}
  battlePlayback.index++;if(battlePlayback.index>=battlePlayback.turns.length){clearBattlePlayback();screen='world'}else scheduleBattlePlayback();
  render();
 },delay);
}
function syncBattlePlayback(b){
 const identity=String(game.battleKey||game.startedAt+':'+game.battleCount+':'+b.encounterId);
 if(identity!==playbackBattleIdentity){clearBattlePlayback();lastPlaybackKey=null;previousPartyId=null;playbackBattleIdentity=identity;lastFxKey=''}
 const key=presentationKey(identity,b);
 if(key&&key!==lastPlaybackKey){clearBattlePlayback();lastPlaybackKey=key;battlePlayback={key,index:0,turns:b.presentationTurns};scheduleBattlePlayback()}
 return battlePlayback?.turns[battlePlayback.index]||null;
}
function bindPortraits(){
 for(const cn of panel.querySelectorAll('canvas[data-icon]'))drawIcon(cn,cn.dataset.icon,2);
 for(const cn of panel.querySelectorAll('canvas[data-sprite]'))drawPortrait(cn,cn.dataset.sprite,cn.dataset.dir||'south','idle',cn.hasAttribute('data-actor')?3:2);
 if(game?.phase!=='battle'||!battlePlayback)return;
 const ev=battlePlayback.turns[battlePlayback.index],key=battlePlayback.key+':'+battlePlayback.index;
 if(!ev)return;
 if(key!==lastAudioFxKey){lastAudioFxKey=key;if(ev.actionType==='technique')audioManager.effect('attack');else if(ev.actionType==='guard')audioManager.effect('guard');else if(ev.actionType==='item'&&ev.ok)audioManager.effect('pickup')}
 if(presentation.battleAnimation==='off'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||key===lastFxKey)return;lastFxKey=key;
 const actor=panel.querySelector('canvas[data-actor="'+ev.actorId+'"]'),target=panel.querySelector('canvas[data-actor="'+ev.targetId+'"]'),code=ev.animation||'A16',dx=ev.actorId==='enemy'?-9:9;
 if(actor){
  if(ev.actionType==='technique'){
   drawPortrait(actor,actor.dataset.sprite,ev.actorId==='enemy'?'west':'east','attack',3,code);
   let frames=[{transform:'translate(0,0)'},{transform:'translate('+dx+'px,-3px)'},{transform:'translate(0,0)'}];
   if(['A03','A05'].includes(code))frames=[{transform:'rotate(0)'},{transform:'translateX('+dx+'px) rotate('+(dx>0?10:-10)+'deg)'},{transform:'rotate(0)'}];
   if(['A07','A08','A12','A14','A18','A20'].includes(code))frames=[{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'translateY(0)'}];
   actor.animate(frames,{duration:260,easing:'ease-out'});
  }else if(ev.actionType==='guard'){actor.animate([{transform:'translateY(0)'},{transform:'translateY(3px)'},{transform:'translateY(0)'}],{duration:280})}
  else if(ev.actionType==='item'&&ev.ok){actor.animate([{filter:'brightness(1)'},{filter:'brightness(1.25)'},{filter:'brightness(1)'}],{duration:320})}
 }
 if(ev.damage&&target&&target!==actor){target.animate([{filter:'brightness(1)'},{filter:'brightness(1.5)',transform:'translateX('+(-dx/3)+'px)'},{filter:'brightness(1)',transform:'translateX(0)'}],{duration:260})}
}
function toastMessage(text){if(!text||text===previousNotice||game&&(screen!=='world'||game.phase!=='world'||myInteraction()))return;previousNotice=text;toast.textContent=text;toast.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>toast.hidden=true,2400)}
function currentHero(){return game?.players?.[localId]?.hero}
function isLearned(h,r){return !!h?.techniques?.[r.technique_id]?.learned&&(r.technique_id!=='T001'||!!h.encounterWins?.C001)}
function resetMain(){if(game?.mode==='solo')saveSolo(game);game=null;screen='main';lastRev=-1;render()}
function routeTo(start,target,quest){
 if(start===target)return null;let q=[[start,null]],seen=new Set([start]);while(q.length){let [m,first]=q.shift();for(let p of WORLD[m]?.portals||[]){if(seen.has(p.to)||!World.canEnter(p,quest))continue;if(p.to===target)return first||p;seen.add(p.to);q.push([p.to,first||p])}}return null;
}
function navigateHint(){const o=getActiveObjective(game.quest);if(!o?.step)return game.quest.flags?.postgame?'Adventure complete. Explore and finish your Book.':'Explore Double Entendre.';
 const step=o.step,map=WORLD[game.mapId],p=game.players[localId];
 if(step.type==='action'&&step.map===game.mapId){return step.target.startsWith('equip:')?'Start → Techniques → Equip Pokey Slap.':step.target.startsWith('use:')?'Start → Inventory → Energy Drink.':step.label}
 const point=step.map===game.mapId?World.getObjectiveMarker?.(game.quest,game.mapId):routeTo(game.mapId,step.map,game.quest);
 if(!point)return step.label+' · '+(WORLD[step.map]?.name||'Journal');
 const dx=point.x-p.x,dy=point.y-p.y,arrow=Math.abs(dx)>Math.abs(dy)?dx>0?'→':'←':dy>0?'↓':dy<0?'↑':'•';
 return (step.map===game.mapId?step.label:point.label||WORLD[point.to]?.name||step.label)+' '+arrow;
}
function worldHUD(){if(!game){hud.hidden=true;$('objective').hidden=true;$('prompt').hidden=true;return}
 hud.hidden=game.phase!=='world'||screen!=='world';$('objective').hidden=hud.hidden;$('prompt').hidden=true;
 if(hud.hidden)return;let m=WORLD[game.mapId];$('areaName').textContent=m.name;$('worldClock').textContent=game.visit?.phase==='active'?game.visit.remaining+' steps':game.quest.daypart;
 $('hudStats').innerHTML=Object.entries(game.players).map(([id,p])=>'<div>'+esc(p.hero.name)+'  Lv'+stats(p.hero).level+' · '+p.hero.stamina+'/'+stats(p.hero).maxStamina+meter(p.hero.stamina,stats(p.hero).maxStamina)+'</div>').join('');
 const lesson=isTutorialActive(game)?tutorialPrompt(game,localId):null;$('objective').textContent=lesson?(lesson.body||lesson.title):navigateHint();
 const trainerCue=trainerAlertFor(game,localId),cueKey=trainerCue?game.mapId+':'+trainerCue.npcId:null;if(cueKey&&cueKey!==lastAudioAlert)audioManager.effect('alert');lastAudioAlert=cueKey;
 let x=interactions(game,localId)[0];if(lesson?.stage==='approach'){const mentor=m.npcs.find(n=>n.encounterId==='C001'||n.id==='C001');const p=game.players[localId];if(mentor&&Math.abs(mentor.x-p.x)+Math.abs(mentor.y-p.y)<=1){$('prompt').hidden=false;$('prompt').textContent='A  Talk to Sam'}return}if(approachPresentation&&!approachPresentation.done&&myInteraction()?.trainerApproach){$('prompt').hidden=false;$('prompt').textContent='Trainer approaches…';return}if(x&&(!game.interaction||game.interaction.owner!==localId)){$('prompt').hidden=false;const alert=trainerAlertFor(game,localId);$('prompt').textContent=alert?.npcId===x.id?'A  Answer '+(x.name||'trainer'):'A  '+(x.name||x.label||'Interact')}
}
const BOOT_GLYPHS={
 P:['11110','11001','11001','11110','11000','11000','11000'],
 O:['01110','11011','11011','11011','11011','11011','01110'],
 K:['11001','11011','11110','11100','11110','11011','11001'],
 E:['11111','11000','11000','11110','11000','11000','11111'],
 Y:['11011','11011','11011','01110','00100','00100','00100'],
 M:['11011','11111','11111','11011','11011','11011','11011'],
 A:['01110','11011','11011','11111','11011','11011','11011'],
 N:['11001','11101','11111','11011','11011','11001','11001']
};
function bootLogo(){
 const cells=[];const line=(text,x,y)=>[...text].forEach((ch,i)=>BOOT_GLYPHS[ch].forEach((row,dy)=>[...row].forEach((v,dx)=>{if(v==='1')cells.push([x+(i*6+dx)*4,y+dy*4])})));
 line('POKEY',6,3);line('MAN',30,36);
 const face=cells.map(([x,y])=>'M'+x+' '+y+'h4v4h-4z').join(''),edge=cells.map(([x,y])=>'M'+(x-1)+' '+(y-1)+'h6v6h-6z').join('');
 return '<svg class="boot-logo" viewBox="0 0 132 70" role="img" aria-label="Pokey Man" shape-rendering="crispEdges"><path d="'+edge+'" fill="#306850" transform="translate(3 3)"></path><path d="'+edge+'" fill="#071821"></path><path d="'+face+'" fill="#86c06c"></path></svg>';
}
function bootPage(){
 return '<div class="boot-inner">'+bootLogo()+'<p class="boot-kicker">A very hands-on adventure</p><div class="boot-art">'+(bootArtAvailable?'<img src="'+esc(ART.titleArt)+'" alt="Gareth and Luci standing together" width="178" height="126">':'')+'</div><button type="button" class="boot-start" data-act="bootStart" '+(bootReady?'':'disabled')+'>'+ (bootReady?'PRESS START':'LOADING…')+'</button></div>';
}
function menuOpening(){return '<div class="opening"><p class="eyebrow">CHIP IN PRESENTS</p><h1>POKEY<br><span>MAN</span></h1><p>GOTTA LEARN ’EM ALL!</p>'+menu([['Single Player','solo',true],['Multiplayer','multi'],['Options','options'],['How to play','help'],['Credits','credits']])+'</div>'}
function heroCards(){return '<div class="grid2">'+['GARIO','LUCI'].map(id=>{const taken=mode==='coop'&&networkStatus.peerHero===id;return '<button class="hero-card '+((mode==='coop'?networkStatus.hero:selected)===id?'selected':'')+'" data-act="hero:'+id+'" aria-pressed="'+((mode==='coop'?networkStatus.hero:selected)===id)+'" '+(taken?'disabled':'')+'><canvas data-sprite="'+id+'"></canvas><strong>'+heroLabel(id).toUpperCase()+(taken?' · Taken':'')+'</strong><small>'+ (id==='GARIO'?'Power & flexibility':'Quick rhythm & mojo')+'</small>'+((mode==='coop'?networkStatus.hero:selected)===id?'<span class="hero-selected">SELECTED</span>':'<span class="hero-selected blank" aria-hidden="true">SELECTED</span>')+'</button>'}).join('')+'</div>'}
function saveSummary(saved){
 if(!saved)return '';
 const h=saved.players?.[selected]?.hero;if(!h)return '';
 const labels=[['Hero',heroLabel(selected)],['Level',stats(h).level],['Badges',saved.quest?.badges?.length||0],['Book',CATALOGUE.filter(r=>isLearned(h,r)).length+'/100'],['Location',WORLD[saved.mapId]?.name||'Unknown']];
 return '<dl class="retro-save-summary">'+labels.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
}
function optionsPage(){
 const rows=[['Text speed','textSpeed',[['Fast','fast'],['Normal','normal'],['Slow','slow']]],['Battle animation','battleAnimation',[['On','on'],['Off','off']]],['Technique hints','battleHints',[['On','on'],['Off','off']]],['Music','music',[['On','on'],['Off','off']]],['Sound effects','soundEffects',[['On','on'],['Off','off']]]];
 return '<h2 class="retro-options-title">Options</h2>'+rows.map(([label,key,values])=>'<div class="option-group"><strong>'+label+'</strong><div class="option-values">'+values.map(([name,val])=>btn(name,'option:'+key+':'+val,'aria-pressed="'+(presentation[key]===val)+'"')).join('')+'</div></div>').join('')+btn('Done','optionsDone');
}
function battleActor(a){
 const vital=(label,value,max,blue=false)=>'<div class="battle-vital"><span>'+label+'</span>'+meter(value,max,blue)+'<span>'+value+'/'+max+'</span></div>';
 return '<div class="battle-actor"><strong>'+esc(a.name)+'</strong><div class="battle-level">Lv'+a.level+' · '+esc(a.stance||'')+'</div>'+vital('STA',a.stamina,a.maxStamina)+vital('MJO',a.mojo,a.maxMojo,true)+'</div>';
}
function updateTechniqueDetail(button){
 const detail=panel.querySelector('.technique-detail');if(!detail)return;
 let m;try{m=JSON.parse(button?.dataset.techniqueInfo||panel.querySelector('[data-technique-info]')?.dataset.techniqueInfo||'null')}catch{}
 if(!m){detail.innerHTML='<p>No usable techniques.</p>';return}
 detail.innerHTML='<strong>'+esc(m.discipline)+'</strong><span>MOJO '+m.cost+'</span><span>'+esc(m.target)+'</span>'+(presentation.battleHints==='on'&&m.hint?'<span>'+esc(m.hint)+'</span>':'');
}
function renderBattle(){
 const b=game.battle;if(!b)return;const hero=b.actors.find(x=>x.id===localId),foe=b.actors.find(x=>x.side==='enemy'),partners=b.actors.filter(x=>x.side==='hero'&&x.id!==localId),log=b.log?.at(-1)||'Choose your next action.';
 const turn=syncBattlePlayback(b);audioManager.setScene(!turn&&b.status==='won'?'victory':'battle',game.battleKey||String(game.startedAt)+':'+game.battleCount);const localPending=!!(game.pending?.[localId]||game.pendingReady?.[localId]);
 const active=visiblePartyActor(b,localId,{turn,previousId:previousPartyId,helperSelecting:screen==='battleHelper'&&!turn,localPending});if(!active)return;
 previousPartyId=active.id;
 const visible=snapshotActor(active,turn),opponent=snapshotActor(foe,turn);
 const actorArt=a=>a.helper?'H'+String(Number(game.helper?.id?.replace(/\D/g,'')||1)).padStart(2,'0'):a.id;
 const otherParty=b.actors.filter(x=>x.side==='hero'&&x.id!==active.id).map(x=>snapshotActor(x,turn));
 const scene='<div class="battle-scene" data-active-party="'+esc(active.id)+'"><div class="battle-side foe"><canvas data-battle-side="foe" data-actor="enemy" data-sprite="'+(BY_ENCOUNTER[b.encounterId]?b.encounterId:'C089')+'" data-dir="south"></canvas>'+battleActor(opponent)+'</div><div class="battle-side party"><div class="party-sprites"><canvas data-battle-side="party" data-actor="'+esc(active.id)+'" data-sprite="'+actorArt(active)+'" data-dir="north" aria-label="'+esc(active.name)+' facing the opponent"></canvas></div><div class="party-stats">'+battleActor(visible)+otherParty.map(x=>'<div class="battle-partner">'+esc(x.name)+' '+x.stamina+'/'+x.maxStamina+'</div>').join('')+'</div></div></div>';
 const lesson=isTutorialActive(game)?tutorialPrompt(game,localId):null;
 const message=text=>'<div class="battle-message"><div class="battle-log">'+esc(text)+'</div>'+(b.telegraph&&!turn?'<div class="battle-telegraph">'+esc(b.telegraph)+'</div>':'')+'</div>';
 const acting=turn?b.actors.find(a=>a.id===turn.actorId):null;
 let html='<div class="battle-top"><span>'+esc(turn?(acting?.name||'Opponent')+'’s turn':screen==='battleHelper'?'Helper choice':lesson?'Practice duel':'Duel')+'</span><span>Round '+(turn?.round??b.round)+(b.encounterId==='C100'?' · '+b.bossPhase+'/3':'')+'</span></div>'+scene;
 const paint=body=>show(html+body,'battle retro-battle');
 if(turn){paint(message(turn.text)+'<div class="battle-playback" data-playback-actor="'+esc(turn.actorId)+'" data-playback-step="'+battlePlayback.index+'"><span>Turn '+(battlePlayback.index+1)+'/'+battlePlayback.turns.length+'</span></div>');return}
 if(b.status!=='active'){paint(message(lesson?.body||log)+'<div class="battle-result">'+esc(lesson?'PRACTICE COMPLETE':({won:'VICTORY',lost:'EXHAUSTED',fled:'WITHDREW'}[b.status]))+'</div>'+(lesson?.waiting?tiny('Ready. Waiting for your partner…'):menu([['Continue','battleFinish',true]])));return}
 if(!hero||hero.stamina<=0){paint(message('Your partner is still fighting.'));return}
 const pending=game.pending?.[localId]||game.pendingReady?.[localId];if(pending){paint(message('Ready. Waiting for your partner…'));return}
 const all=legalActions(b,localId).filter(a=>!lesson||lesson.stage!=='battleGuard'&&lesson.stage!=='battleAttack'||lesson.stage==='battleGuard'&&a.type==='guard'||lesson.stage==='battleAttack'&&a.type==='technique'&&a.techniqueId==='T001'&&a.targetId==='enemy');
 if(screen==='battleItems'){paint(message('Choose a supply.')+'<div class="battle-item-list scroll-list">'+all.filter(x=>x.type==='item').map(x=>'<button class="list-row" data-act="battleAct" data-choice="'+esc(JSON.stringify(x))+'"><span><strong>'+esc(x.label)+'</strong><small>'+esc(b.actors.find(a=>a.id===x.targetId)?.name||'')+'</small></span>×'+(hero.inventory[x.itemId]||0)+'</button>').join('')+'</div>'+btn('Back','battleBack'));return}
 if(screen==='battleHelper'){let actions=legalActions(b,'helper');paint(message('Choose '+(partners.find(a=>a.helper)?.name||'your helper')+'’s action.')+'<div class="battle-item-list scroll-list">'+actions.filter(a=>a.type==='technique'||a.type==='guard').map(x=>'<button class="list-row" data-act="helperChoose" data-choice="'+esc(JSON.stringify(x))+'">'+esc(x.label)+'</button>').join('')+'</div>'+btn('Back','battleBack'));return}
 const moves=all.filter(x=>x.type==='technique');
 if(screen==='battleTechniques'||lesson?.stage==='battleAttack'){
  const pageSize=4,maxPage=Math.max(0,Math.ceil(moves.length/pageSize)-1);battlePage=Math.max(0,Math.min(battlePage,maxPage));
  const list=moves.slice(battlePage*pageSize,battlePage*pageSize+pageSize).map((x,i)=>{
   const v=hero.techniques?.[x.techniqueId]?.selectedForm||'base',r=moveStats(hero,x.techniqueId,v),t=BY_TECHNIQUE[x.techniqueId],eff=t.target_scope.startsWith('One opponent')&&r.p>0?effectiveness(r.discipline,foe.stance):1;
   const info={discipline:t.discipline,cost:r.cost,target:x.targetId===localId?'Self':b.actors.find(q=>q.id===x.targetId)?.name||'Opponent',hint:eff>1?'Strong':eff<1?'Resisted':''};
   return '<button class="technique-option'+(i===0?' primary':'')+'" data-act="battleAct" data-choice="'+esc(JSON.stringify({...x,variant:v}))+'" data-technique-info="'+esc(JSON.stringify(info))+'" '+(hero.mojo<r.cost?'disabled':'')+'>'+esc(v==='advanced'?t.advanced_variant:x.label)+'</button>';
  }).join('');
  const nav=maxPage>0?'<div class="technique-nav">'+btn('Prev','battleMovePrev',battlePage===0?'disabled':'')+ '<span>'+(battlePage+1)+'/'+(maxPage+1)+'</span>'+btn('Next','battleMoveNext',battlePage===maxPage?'disabled':'')+'</div>':'';
  paint(message(lesson?.body||'Choose a technique.')+'<div class="battle-techniques"><div class="technique-detail" aria-live="polite"></div><div class="technique-list">'+(list||'<p>No techniques available.</p>')+nav+(lesson?.stage==='battleAttack'?'':btn('Back','battleBack'))+'</div></div>');return;
 }
 const guard=lesson?.stage==='battleGuard',helper=partners.some(a=>a.helper);
 paint(message(lesson?.body||log)+'<div class="battle-command">'+btn('Techniques','battleTechniques',guard?'disabled':'',!guard)+btn('Guard','battleGuard','',guard)+btn('Item','battleItems',guard?'disabled':'')+btn('Flee','battleFlee',b.mandatory||guard?'disabled':'')+'</div>'+(helper?'<div class="battle-extra">'+btn(helperMove?'Helper ready':'Helper','battleHelper')+'</div>':''));
}
function clearDialogue(){if(dialogueTimer)clearInterval(dialogueTimer);dialogueTimer=null;dialogue=null}
const reply=(label,act,primary=false)=>({label,act,primary});
function showDialogue(name,text,actions=[],opts={}){
 const width=display.clientWidth||270;panel.className='screen-panel dialogue-box';const font=parseFloat(getComputedStyle(panel).fontSize)||11,columns=Math.max(24,Math.floor((width-28)/(font*.64))),maxLines=actions.length>4?2:3;
 const body=trimSpeaker(text,name),key=JSON.stringify([game?.mapId,localId,name,body,actions.map(a=>a.act),opts.key||'',!!opts.waiting]);
 screen='world';$('objective').hidden=true;$('prompt').hidden=true;toast.hidden=true;clearTimeout(noticeTimer);
 if(dialogue?.key===key&&panel.classList.contains('dialogue-box'))return;
 clearDialogue();audioManager.effect('dialogue');
 dialogue={key,name,portraitId:opts.portraitId,pages:dialoguePages(body,columns,maxLines),page:0,shown:0,actions,choicePage:0,locked:!!opts.locked,waiting:!!opts.waiting};
 panel.hidden=false;panel.className='screen-panel dialogue-box';panel.dataset.dialogueStep=opts.key||'';paintDialogue(true);
}
function dialogueReady(){return !!dialogue&&dialogue.shown>=dialogue.pages[dialogue.page].length}
function dialogueFooter(){
 if(!dialogue)return;const footer=panel.querySelector('.dialogue-controls');if(!footer)return;
 const final=dialogue.page===dialogue.pages.length-1,ready=dialogueReady();
 if(!ready||!final){footer.innerHTML='<button class="dialogue-next" data-act="dialogueAdvance" aria-label="'+(!ready?'Show remaining text':'Next page')+'">'+(ready?'Next':'A')+'<span class="dialogue-chevron" aria-hidden="true"></span></button>'}
 else if(dialogue.waiting||!dialogue.actions.length){footer.innerHTML='<div class="dialogue-wait">Ready</div>'}
 else {
  const start=dialogue.choicePage*4,shown=dialogue.actions.slice(start,start+4);
  footer.innerHTML='<div class="dialogue-options">'+shown.map(a=>btn(a.label,a.act,'',a.primary)).join('')+'</div>'+(dialogue.actions.length>4?'<div class="dialogue-option-nav">'+(start>0?'<button class="dialogue-next" data-act="dialoguePrevChoices">Back choices</button>':'')+(start+4<dialogue.actions.length?'<button class="dialogue-next" data-act="dialogueNextChoices">More choices</button>':'')+'</div>':'');
 }
 const options=controls(),primary=options.findIndex(b=>b.classList.contains('primary'));focus=primary>=0?primary:0;options[focus]?.classList.add('focus-mark');
}
function paintDialogue(animate){
 if(!dialogue)return;clearInterval(dialogueTimer);dialogueTimer=null;
 const page=dialogue.pages[dialogue.page],reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!animate||reduce)dialogue.shown=page.length;
 panel.innerHTML='<div class="dialogue-heading">'+(dialogue.portraitId&&ART.sprites[dialogue.portraitId]?.portrait?'<canvas class="dialogue-portrait" aria-hidden="true"></canvas>':'')+'<strong>'+esc(dialogue.name)+'</strong>'+(dialogue.pages.length>1?'<span>'+String(dialogue.page+1)+'/'+dialogue.pages.length+'</span>':'')+'</div><div class="dialogue-text" role="status" aria-label="'+esc(page)+'"><span aria-hidden="true">'+esc(page.slice(0,dialogue.shown))+'</span></div><div class="dialogue-controls"></div>';
 const portrait=panel.querySelector('.dialogue-portrait');if(portrait)drawPortrait(portrait,dialogue.portraitId,'south','idle',2);
 dialogueFooter();
 const state=dialogue,span=panel.querySelector('.dialogue-text span');
 if(dialogue.shown<page.length){dialogueTimer=setInterval(()=>{if(dialogue!==state||!panel.classList.contains('dialogue-box')){clearInterval(dialogueTimer);dialogueTimer=null;return}state.shown=Math.min(page.length,state.shown+2);span.textContent=page.slice(0,state.shown);if(state.shown===page.length){clearInterval(dialogueTimer);dialogueTimer=null;dialogueFooter()}},textDelay(presentation))}
}
function advanceDialogue(){
 if(!dialogue)return;
 if(!dialogueReady()){dialogue.shown=dialogue.pages[dialogue.page].length;paintDialogue(false);return}
 if(dialogue.page+1<dialogue.pages.length){dialogue.page++;dialogue.shown=0;paintDialogue(true);return}
 if(dialogue.waiting)return;
 const b=controls(),target=b[Math.min(focus,b.length-1)];if(target&&target.dataset.act!=='dialogueAdvance')chooseAction(target.dataset.act,target);
}
function dismissDialogue(){
 if(!dialogue||dialogue.locked)return;
 const leave=dialogue.actions.find(a=>a.act==='choice:close'||a.act==='closeShop');
 if(leave)chooseAction(leave.act,null);
}
function clearApproachPresentation(){if(approachTimer)clearTimeout(approachTimer);approachTimer=null;approachPresentation=null}
function awaitTrainerApproach(i){
 const a=i?.trainerApproach;if(!a){clearApproachPresentation();return false}
 const key=[a.mapId,a.npcId,a.rev,localId].join(':');
 if(approachPresentation?.key===key&&approachPresentation.done)return false;
 if(approachPresentation?.key!==key){
  clearApproachPresentation();approachPresentation={key,done:false};
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:trainerApproachDuration(a);
  approachTimer=setTimeout(()=>{if(approachPresentation?.key!==key)return;approachPresentation.done=true;approachTimer=null;render()},duration);
 }
 clearDialogue();screen='world';panel.hidden=true;panel.className='screen-panel';toast.hidden=true;worldHUD();$('prompt').hidden=false;$('prompt').textContent='Trainer approaches…';return true;
}
function renderInteraction(i){
 if(awaitTrainerApproach(i))return;
 const e=i.entity,type=i.type,name=['mentor','report','sourceReport'].includes(e.id)?'Swinger Sam':e.name||e.label||'Interaction';let text=i.message||e.dialogue||'',actions=[],locked=false;
 if(type==='npc'){
  let okay=World.encounterAvailable?.(e,game.quest,game.mapId)!==false;
  if(!okay&&['C075','C076','C078'].includes(e.encounterId))text+='\nAsk at reception to qualify for this time of day.';
  else if(!okay)text+='\nNot available yet.';
  if(okay)actions.push(reply('Challenge','choice:duel',true));actions.push(reply('Leave','choice:close',!okay));
 }else if(type==='helper'){if(mode==='solo')actions.push(reply('Recruit','choice:recruit',true));actions.push(reply('Leave','choice:close',mode!=='solo'))}
 else if(type==='puzzle'){
  const pid=e.puzzleId||e.id,p=World.PUZZLES?.[pid],progress=game.quest.puzzles?.[pid];
  if(p){text+='\n'+p.clue+'\nStations: '+(progress?.progress||Object.keys(progress?.holds||{}).length||0)+' / '+p.nodes.length;
   if(e.index!=null){actions.push(reply(p.requiresHelper?'Hold here':'Activate','puzzle:activate',true));if(mode==='solo'&&game.helper)actions.push(reply(p.requiresHelper?'Helper holds other':'Ask helper to read clue',p.requiresHelper?'puzzle:helper':'puzzle:helper-read'));actions.push(reply('Leave','choice:close'))}
   else{text+='\nWalk to a marked station and press A. '+p.nodes.map(x=>x.name).join(' · ');actions.push(reply('Continue','choice:close',true));locked=true}
  }else actions.push(reply('Continue','choice:close',true));
 }else if(type==='shop'){actions.push(reply('Browse supplies','dialogueShop',true),reply('Leave','choice:close'))}
 else if(type==='rest'){actions=[...['morning','afternoon','dusk','evening','late evening','midnight'].map(x=>reply('Rest: '+x,'rest:'+x)),reply('Leave','choice:close')]}
 else if(type==='wild'){
  text+='\nPrivate membership. 150 solo / 300 combined walking steps. Free re-entry.';
  if(game.quest.visit?.phase==='active'){const day=game.quest.visit.daypart,cid={morning:'C075',afternoon:'C078',evening:'C076'}[day],prompt={C075:'What earns respect at a private club?',C076:'Set the lights: middle, first, last.',C078:'How do you meet a fair challenge?'}[cid],answers={C075:['Courtesy','Boasting','Sneak'],C076:['2-1-3','1-2-3','3-1-2'],C078:['Guard','Charge','Flee']}[cid];text+='\n'+(prompt||'');actions=[...(answers||[]).map(x=>reply(x,'qualify:'+cid+':'+x.toLowerCase())),reply('End visit','choice:wildExit'),reply('Leave','choice:close')]}
  else actions=[...['morning','afternoon','evening'].map(x=>reply('Enter: '+x,'admit:'+x)),reply('Leave','choice:close')];
 }else{actions.push(reply('Continue','choice:close',true));locked=true}
 showDialogue(name,text,actions,{locked,portraitId:e.spriteId||e.encounterId,key:i.type+':'+e.id});
}
function inventoryPage(shop=false){
 const h=currentHero();let html=heading(shop?'Shop · '+h.coins+' coins':'Inventory · '+h.coins+' coins',shop?'closeShop':'pause');
 html+='<div class="tabs">'+['Items','Equipment'].map(x=>'<button class="mini-button '+(invTab===x?'active':'')+'" data-act="invTab:'+x+'">'+x+'</button>').join('')+'</div><div class="scroll-list">';
 let data=invTab==='Items'?ITEMS:EQUIPMENT;for(let [id,v] of Object.entries(data)){if(shop){if(v.price===null||v.price===0)continue;if(!availableShopItems(game.mapId,game.quest).includes(id))continue;}else if(invTab==='Items'&&!h.inventory[id]||invTab==='Equipment'&&!h.ownedEquipment?.includes(id))continue;
 let qty=invTab==='Items'?h.inventory[id]||0:h.ownedEquipment?.includes(id)?1:0,detail=invTab==='Items'?Object.entries(v.effect).map(([k,v])=>k+' '+v).join(' · '):Object.entries(v.stats||{}).map(([k,v])=>k+' '+(v>0?'+':'')+v).join(' · ');let cmd=shop?'buy:'+id:invTab==='Items'?'use:'+id:'gear:'+id;
 const glyph=['EQ01','EQ04','EQ05'].includes(id)&&ART.icons.sword?'sword':null;html+='<button class="list-row" data-act="'+cmd+'" '+(shop&&h.coins<v.price?'disabled':'')+'>'+(glyph?'<canvas class="item-icon" data-icon="'+glyph+'"></canvas>':'')+'<span><strong>'+esc(v.name)+'</strong><small>'+esc(detail)+'</small></span><span>'+ (shop?v.price+'c':invTab==='Items'?'×'+qty:Object.values(h.equipment).includes(id)?'Equipped':'Equip')+'</span></button>';
 }html+='</div>';show(html)
}
function bookPage(){
 const h=currentHero(),enc=CATALOGUE.filter(r=>h.seen?.[r.encounter_id]||isLearned(h,r)),learned=CATALOGUE.filter(r=>isLearned(h,r)),mastered=learned.filter(r=>masteryForXP(h.techniques[r.technique_id].txp)===5);let html=heading('Little Black Book','pause')+'<div class="rules-note">Met '+enc.length+'/100 · Learned '+learned.length+'/100 · Mastered '+mastered.length+'/100<br>Legendary '+enc.filter(r=>r.rarity==='Legendary').length+'/8 · Combinations '+(h.compatibility?.discovered?.length||0)+'/12</div>';
 html+='<div class="tabs">'+['All','Learned','Mastered','Combos'].map(x=>'<button class="mini-button '+(bookFilter===x?'active':'')+'" data-act="bookFilter:'+x+'">'+x+'</button>').join('')+'</div>';
 if(bookDetail){let r=BY_ENCOUNTER[bookDetail],t=h.techniques[r.technique_id],known=enc.includes(r),learn=isLearned(h,r);if(!known){html+=tiny('This person has not been encountered.');}else{let m=t?masteryForXP(t.txp):1;html+='<div class="dialog-body"><canvas class="speaker-portrait" data-sprite="'+r.encounter_id+'"></canvas><div><h3>'+esc(r.character.split(' — ')[0])+'</h3>'+tiny(r.rarity+' · '+r.discipline)+'<p>'+esc(r.technique)+'</p></div></div>'+tiny(r.discovery);if(learn)html+='<p>Mastery '+m+'/5 · '+t.txp+'/280 TXP</p>'+meter(t.txp,280)+'<p>P '+r['M'+m+'_power']+' · ACC '+r['M'+m+'_accuracy']+'% · Mojo '+r['M'+m+'_mojo']+'</p><p>'+esc(r.effect)+'</p>'+tiny(m===5?r.mastered_bonus:'Next M'+(m+1)+' at '+MASTERY[m]+' TXP: P'+r['M'+(m+1)+'_power']+' · ACC '+r['M'+(m+1)+'_accuracy']+'% · '+r['M'+(m+1)+'_mojo']+' Mojo. Mastered bonus: '+r.mastered_bonus)+(r.advanced_variant?tiny('Variant: '+r.advanced_variant+(m===5?' unlocked':' · M5 required')):'');}
 html+=btn('Back to list','bookList');show(html);return;}
 html+='<div class="scroll-list">';
 if(bookFilter==='Combos'){for(const c of COMBOS){let cid=c.id||c[0],known=h.compatibility?.discovered?.includes(cid);html+='<div class="list-row"><span>'+esc(known?(c.name||c[1]||cid):cid+' · Undiscovered')+'</span></div>'}}
 else for(const r of CATALOGUE){let known=enc.includes(r),learn=isLearned(h,r),m=learn?masteryForXP(h.techniques[r.technique_id].txp):0;if(bookFilter==='Learned'&&!learn||bookFilter==='Mastered'&&m!==5)continue;html+='<button class="list-row" data-act="book:'+r.encounter_id+'"><span><strong>#'+r.encounter_id.slice(1)+' '+esc(known?r.character.split(' — ')[0]:'Undiscovered')+'</strong><small>'+esc(learn?r.technique:known?r.rarity:'')+'</small></span><span>'+ (learn?'M'+m:known?'Met':'—')+'</span></button>'}
 html+='</div>';show(html)
}
function techniquePage(){let h=currentHero(),known=CATALOGUE.filter(r=>isLearned(h,r));let html=heading('Techniques','pause')+'<div class="rules-note">Equipped '+h.loadout.length+'/6 · Keep one free attack.</div><div class="scroll-list">';
 if(!known.length){html+=tiny('Win Sam’s introductory lesson to learn Pokey Slap.')}
 for(const r of known){let t=h.techniques[r.technique_id],m=masteryForXP(t.txp),on=h.loadout.includes(r.technique_id);html+='<button class="list-row" data-act="tech:'+r.technique_id+'"><span><strong>'+esc(r.technique)+'</strong><small>'+r.discipline+' · M'+m+' · P'+r['M'+m+'_power']+' · '+r['M'+m+'_mojo']+' Mojo</small></span>'+ (on?'Equipped':'Equip')+'</button>';if(r.advanced_variant&&m===5)html+=btn('Form: '+(t.selectedForm==='advanced'?r.advanced_variant:r.technique),'variant:'+r.technique_id);}
 html+='</div>'+tiny('Select an equipped technique to remove it.');show(html)
}
function renderTutorial(){
 const t=tutorialPrompt(game,localId),stage=t.stage||game.tutorial.stage;
 if(game.phase==='battle'){renderBattle();return}
 // The training room itself remains the real native world, including working movement.
 if(stage==='approach'){clearDialogue();screen='world';panel.hidden=true;panel.className='screen-panel';worldHUD();return}
 if(stage==='inventory'&&screen==='tutorialInventory'){
  const h=currentHero(),item=ITEMS.CON01,s=stats(h);show('<div class="section-bar"><h2>Practice inventory</h2></div><div class="rules-note">'+esc(t.body||'Restore your stamina with an Energy Drink.')+'</div><div class="stat-line"><strong>Stamina</strong><span>'+h.stamina+'/'+s.maxStamina+'</span></div>'+meter(h.stamina,s.maxStamina)+'<button class="list-row tutorial-use primary" data-act="tutorialUse" '+(t.waiting?'disabled':'')+'><span><strong>'+esc(item.name)+'</strong><small>Restores up to 12 stamina</small></span>×'+(h.inventory.CON01||0)+'</button>'+tiny('This is practice. You keep your supplies for the real journey.'),'tutorial-card');return;
 }
 const label=stage==='inventory'?'Open inventory':'Continue',body=trimSpeaker(t.body||'Follow Sam’s lesson.','Swinger Sam');
 showDialogue('Swinger Sam',body,t.waiting?[]:[reply(label,stage==='inventory'?'tutorialInventory':'tutorialContinue',true)],{locked:true,waiting:t.waiting,portraitId:'C001',key:stage+':'+t.progress+':'+(t.title||'')});

}
function render(){
 if(game?.phase!=='battle'){audioManager.setScene(game?'world':'title');if(battlePlayback)clearBattlePlayback()}
 if(game)display.dataset.stateRevision=String(game.rev);else delete display.dataset.stateRevision;
 if(!game){worldHUD();cv.style.visibility='hidden';
 switch(screen){case'boot':show(bootPage(),'boot-screen');break;case'main':show(menuOpening(),'retro-menu');break;
 case'solo':{mode='solo';const saved=readSolo(selected);show(heading('Single player','main')+heroCards()+menu([[saved?'Continue adventure':'Start adventure','soloStart',true],...(saved?[['New adventure','newConfirm']]:[])])+saveSummary(saved),'retro-menu');break}
 case'newConfirm':show(heading('New adventure','solo')+tiny('Start over with '+heroLabel(selected)+'? This replaces that hero’s solo save.')+menu([['Start new','newSolo',true],['Cancel','solo']]));break;
 case'multi':mode='coop';show(heading('Multiplayer','main')+menu([['Start Game','host',true],['Join Game','join'],['Resume Room','resumeNetwork']])+tiny('Two devices. One shared adventure.')+(networkError?'<p class="rules-note">'+esc(networkError)+'</p>':''),'retro-menu');break;
 case'network':show(heading(intent==='host'?'Create a room':'Find a room','multi')+menu([['Local Network','mode:local',true],['Online','mode:online']])+tiny('Local uses direct same-network peer connections; internet is needed to discover the room.'));break;
 case'rooms':show(heading('Join a game','network')+'<div class="scroll-list">'+(rooms.length?rooms.map(r=>'<button class="list-row" data-act="joinRoom:'+esc(r.code||r.room||r.id)+'"><span>'+esc(r.name||'Room '+(r.code||''))+'</span>Join</button>').join(''):tiny('No available rooms found.'))+'</div>'+btn('Refresh','refreshRooms')+'<p class="fine">Or enter an invitation code:</p><input id="roomCode" maxlength="8" autocomplete="off" autocapitalize="characters" placeholder="Room code">'+btn('Join by code','joinCode','',true)+(networkError?tiny(networkError):''));break;
 case'lobby':{let st=networkStatus;show(heading('Room '+(st.code||''),'leaveRoom')+heroCards()+tiny(st.message||networkError||'Waiting for your partner…')+tiny('Choose different characters. Both ready before starting.')+menu([...(st.role==='host'?[['Start adventure','networkStart',true]]:[]),['Copy invitation code','copyCode'],['Leave room','leaveRoom']]));const start=panel.querySelector('[data-act=networkStart]');if(start)start.disabled=!lo.ready;break}
 case'help':show(heading('How to play','main')+'<p>Move with the directional pad. Press A near people, doors and objects. B goes back. START opens the adventure menu; SELECT shows the journal.</p><p>Challenge adults in tactical battles, learn their techniques and practise to improve. Follow the journey to Mount Climax together or on your own.</p><p>Keyboard: arrows or WASD, Enter/Z/Space to confirm, Escape/X to go back, P for Start.</p>'+btn('Back','main'));break;
 case'options':show(optionsPage(),'retro-options');break;
 case'credits':show(heading('Credits','main')+'<p>Pokey Man — an original Chip In GameBox adventure.</p><p>Native Game Boy pixel art: The Pixel Nook. GB Studio Character Pack, Overworld Tiles Plus, Buildings and Indoors. CC BY 4.0; source credits and native adaptations retained.</p><p>CC0 audio: 2D_PlatformerGuy, Spring Spring / Julie Damsgaard, Wolfgang_ / Theodore Kerr, congusbongus and celestialghost8. Original source licenses and recordings credited.</p>'+btn('Back','main'));break;
 case'loading':show('<div class="opening"><h2>Connecting…</h2>'+tiny(networkStatus.message||'Finding your room.')+btn('Cancel','leaveRoom')+'</div>');break;
 default:screen='main';show(menuOpening())}return;
 }
 cv.style.visibility='visible';worldHUD();
 if(isTutorialActive(game)){renderTutorial();return}
 if(game.phase==='battle'){renderBattle();return}
 if(screen==='world'&&!!myInteraction()){renderInteraction(myInteraction());return}
 if(screen==='world'){clearApproachPresentation();clearDialogue();panel.hidden=true;panel.className='screen-panel';return}
 if(screen==='options'){show(optionsPage(),'retro-options');return}
 if(screen==='pause'){show(heading('Adventure menu','world')+menu([['Continue adventure','world',true],['Journal','journal'],['Little Black Book','book'],['Techniques','techniques'],['Inventory','inventory'],['Hero stats','stats'],['Options','options'],['Save & Exit','saveExit']])+tiny('Badges '+game.quest.badges.length+'/8 · '+WORLD[game.mapId].name),'retro-menu pause-menu');return}
 if(screen==='journal'){let html=heading('Quest Journal','pause')+'<div class="scroll-list">';let journal=getQuestJournal(game.quest);for(const q of journal.filter(q=>q.active||q.completed)){html+='<div class="list-row"><span><strong>'+esc(q.title)+'</strong><small>'+esc(q.completed?'Completed':q.step?.label||'')+'</small></span>'+ (q.completed?'✓':(q.index+1)+'/'+q.total)+'</div>'}html+='</div>';show(html);return}
 if(screen==='book'){bookPage();return}if(screen==='techniques'){techniquePage();return}if(screen==='inventory'){inventoryPage();return}if(screen==='shop'){inventoryPage(true);return}
 if(screen==='stats'){let h=currentHero(),z=stats(h);show(heading(h.name+' · Level '+z.level,'pause')+['Stamina: '+h.stamina+'/'+z.maxStamina,'Mojo: '+h.mojo+'/'+z.maxMojo,'Power: '+z.power,'Flexibility: '+z.flexibility,'Rhythm: '+z.rhythm,'Character XP: '+h.xp,'Compatibility rank: '+rankForXP(h.compatibility?.xp||0),'Coin balance: '+h.coins].map(x=>'<div class="stat-line">'+esc(x)+'</div>').join('')+'<p class="fine">Defensive discipline</p><div class="grid2">'+['Power','Endurance','Rhythm','Control','Charm','Flexibility'].map(d=>btn(d+(h.stance===d?' ✓':''),'stance:'+d)).join('')+'</div>');return}
 if(screen==='manual'){let h=currentHero();show(heading('Choose a technique','inventory')+'<div class="scroll-list">'+CATALOGUE.filter(r=>isLearned(h,r)&&masteryForXP(h.techniques[r.technique_id].txp)<5).map(r=>btn(r.technique,'manualUse:'+r.technique_id)).join('')+'</div>');return}
 if(screen==='saveExit'){show(heading('Save & exit','pause')+tiny(mode==='solo'?'Your progress is saved on this device.':'Leave the room or pause and resume later.')+menu([['Save and return','exitConfirm',true],['Cancel','pause']]));return}
 screen='world';render()
}
const net=new PokeyNetwork({heroes:['GARIO','LUCI'],makeState:ids=>makeState(ids,'coop',{tutorial:true}),applyAction,validateState,recoverState,onState:(s,info)=>{if(!s||!validateState(s))return;game=s;mode='coop';localId=String(info?.hero||net.getStatus().hero||localId).toUpperCase();if(screen==='lobby'||screen==='loading'||screen==='main')screen='world';onStateChanged(false)},onLobby:l=>{lo=l;networkStatus=net.getStatus();if(!game){screen='lobby';render()}},onStatus:st=>{networkStatus=st;if(game&&st.paused)toastMessage(st.message||'Partner disconnected. Reconnecting…');else if(!game&&['lobby','loading'].includes(screen))render()}});
function onStateChanged(save=true){if(!game)return;
 const h=currentHero(),inventoryCount=Object.values(h?.inventory||{}).reduce((n,v)=>n+(typeof v==='number'?v:0),0),identity=String(game.startedAt)+':'+localId;
 if(lastAudioInventory?.identity===identity&&game.phase==='world'&&inventoryCount>lastAudioInventory.count)audioManager.effect('pickup');
 lastAudioInventory={identity,count:inventoryCount};lastPaint=-Infinity;animating=true;const previousMap=lastMap;lastMap=game.mapId;if(previousMap!==lastMap){clearWorldCache();preloadArt(game);screen='world'}if(save&&game.mode==='solo')saveSolo(game);if(game.phase==='battle')toast.hidden=true;else if(game.notice)toastMessage(game.notice);if(game.rev!==lastRev||game.phase==='battle'){lastRev=game.rev;render()}}
function dispatch(action){if(!game||commandBusy)return;if(mode==='coop'){if(networkStatus.paused||!networkStatus.connected){toastMessage('Waiting for your partner…');return}net.action(action);return}const s=applyAction(game,action,localId);if(s!==game){game=s;onStateChanged()}}
let manualItem=null;
function startSolo(fresh=false){clearApproachPresentation();visualBattleKey='';mode='solo';localId=selected;game=(!fresh&&readSolo(selected))||makeState([selected],'solo',{tutorial:true});for(const [id,p] of Object.entries(game.players))p.hero.name=heroLabel(id);screen='world';lastRev=-1;onStateChanged();render()}
async function browseRooms(){screen='rooms';rooms=[];render();try{rooms=await net.list(networkMode);if(!Array.isArray(rooms))rooms=rooms?.rooms||[];networkError='';render()}catch(e){networkError=e.message;render()}}
async function connect(kind,code){networkError='';screen='loading';render();try{if(kind==='host')await net.create(networkMode);else if(kind==='restore'){if(!(await net.restore())){screen='multi';networkError='No room to resume.';render();toastMessage(networkError);return;}}else await net.join(String(code||'').toUpperCase(),networkMode);networkStatus=net.getStatus();if(!game){screen='lobby';render()}}catch(e){networkError=e.message;screen='multi';render();toastMessage(e.message)}}
function chooseAction(act,el){
 if(!act||(game?.phase==='battle'&&battlePlayback))return;const [key,val,extra]=act.split(':');if(!(key==='option'&&val==='soundEffects'&&extra==='off'))audioManager.effect('confirm');let h=currentHero();if(key==='dialogueAdvance'){advanceDialogue();return}if(key==='dialogueNextChoices'||key==='dialoguePrevChoices'){if(dialogue){dialogue.choicePage=Math.max(0,dialogue.choicePage+(key==='dialogueNextChoices'?1:-1));dialogueFooter()}return}if(key==='dialogueShop'){clearDialogue();screen='shop';render();return}if(key==='tutorialInventory'){screen='tutorialInventory';render();return}if(key==='tutorialUse'){dispatch({type:'use',itemId:'CON01'});return}if(key==='tutorialContinue'){dispatch({type:'tutorialContinue'});return}
 if(['main','solo','multi','help','credits','network','pause','journal','book','techniques','inventory','stats','world','saveExit','newConfirm'].includes(act)){screen=act;if(act==='book')bookDetail=null;if(act==='solo')mode='solo';if(act==='world'&&myInteraction())dispatch({type:'choose',choiceId:'close'});render();return}
 if(key==='options'){optionsReturn=game?'pause':'main';screen='options';render();return}
 if(key==='optionsDone'){screen=optionsReturn;render();return}
 if(key==='option'){presentation=writePresentationOption(globalThis.localStorage,presentation,val,extra);audioManager.setOptions(presentation);render();const target=panel.querySelector('[data-act="'+act+'"]');if(target){const choices=controls();focus=choices.indexOf(target);choices.forEach(x=>x.classList.toggle('focus-mark',x===target))}return}
 if(key==='bootStart'){if(bootReady){screen='main';render()}return}
 if(key==='hero'){selected=val;if(mode==='coop'&&screen==='lobby')net.choose(val);render();return}
 if(key==='soloStart')return startSolo(false);if(key==='newSolo')return startSolo(true);if(key==='host'||key==='join'){intent=key;screen='network';render();return}
 if(key==='mode'){networkMode=val;if(intent==='host')connect('host');else browseRooms();return}
 if(key==='resumeNetwork')return connect('restore');if(key==='refreshRooms')return browseRooms();if(key==='joinRoom')return connect('join',val);if(key==='joinCode')return connect('join',$('roomCode')?.value);
 if(key==='networkStart'){try{net.start()}catch(e){toastMessage(e.message)}return}
 if(key==='leaveRoom'){net.close();game=null;screen='multi';render();return}
 if(key==='copyCode'){navigator.clipboard?.writeText(networkStatus.code||'').then(()=>toastMessage('Invitation code copied.')).catch(()=>{});return}
 if(key==='back')return back();
 if(key==='choice'){dispatch({type:'choose',choiceId:val});screen='world';render();return}
 if(key==='puzzle'){dispatch({type:'choose',choiceId:'puzzle',kind:val,node:myInteraction()?.entity?.id});screen='world';render();return}
 if(key==='qualify'){dispatch({type:'choose',choiceId:'wildQualify',encounterId:val,value:extra});screen='world';render();return}
 if(key==='rest'||key==='admit'){dispatch({type:'choose',choiceId:key==='rest'?'rest':'admit',daypart:act.slice(key.length+1)});screen='world';render();return}
 if(key==='battleAct'){let a=JSON.parse(el.dataset.choice);dispatch({type:'battle',action:a,helperAction:helperMove});helperMove=null;screen='world';render();return}
 if(key==='battleGuard'||key==='battleFlee'){dispatch({type:'battle',action:{actorId:localId,type:key==='battleGuard'?'guard':'flee',targetId:localId},helperAction:helperMove});helperMove=null;screen='world';render();return}
 if(key==='battleFinish'){dispatch({type:'battleFinish'});screen='world';render();return}
 if(key==='battleTechniques'){battlePage=0;screen=key;render();return}if(key==='battleMovePrev'||key==='battleMoveNext'){battlePage=Math.max(0,battlePage+(key==='battleMoveNext'?1:-1));render();return}
 if(key==='battleItems'||key==='battleHelper'){screen=key;render();return}if(key==='battleBack'){battlePage=0;screen='world';render();return}
 if(key==='helperChoose'){helperMove=JSON.parse(el.dataset.choice);screen='world';render();return}
 if(key==='invTab'){invTab=val;render();return}
 if(key==='bookFilter'){bookFilter=val;bookDetail=null;render();return}if(key==='book'&&val){bookDetail=val;render();return}if(key==='bookList'){bookDetail=null;render();return}
 if(key==='tech'){dispatch({type:'equip',techniqueId:val,remove:h.loadout.includes(val)&&!(getActiveObjective(game.quest)?.step?.target==='equip:'+val)});render();return}
 if(key==='variant'){let t=h.techniques[val];dispatch({type:'equip',techniqueId:val,variant:t.selectedForm==='advanced'?'base':'advanced'});render();return}
 if(key==='stance'){dispatch({type:'stance',stance:val});render();return}
 if(key==='gear'){dispatch({type:'equip',itemId:val});render();return}
 if(key==='use'){if(ITEMS[val]?.effect.manual){manualItem=val;screen='manual';render();return}dispatch({type:'use',itemId:val});render();return}
 if(key==='manualUse'){dispatch({type:'use',itemId:manualItem,techniqueId:val});screen='inventory';render();return}
 if(key==='buy'){dispatch({type:'buy',itemId:val});render();return}
 if(key==='closeShop'){dispatch({type:'choose',choiceId:'close'});screen='world';render();return}
 if(key==='exitConfirm'){if(mode==='solo')saveSolo(game);else net.suspend();resetMain();return}
}
panel.addEventListener('pointerover',e=>{const el=e.target.closest?.('[data-technique-info]');if(el)updateTechniqueDetail(el)});
panel.addEventListener('focusin',e=>{if(e.target?.dataset?.techniqueInfo)updateTechniqueDetail(e.target)});
panel.addEventListener('click',e=>{const el=e.target.closest('button[data-act]');if(el&&!el.disabled)chooseAction(el.dataset.act,el);else if(dialogue&&e.target.closest('.dialogue-text'))advanceDialogue()});
function controls(){return [...panel.querySelectorAll('button[data-act]:not(:disabled)')].filter(x=>x.getClientRects().length)}
function focusMove(d,direction=null){let b=controls();if(!b.length)return;const current=b[focus],grid=current?.closest('.battle-command');let target=null;if(grid&&direction){const items=[...grid.querySelectorAll('button')],idx=items.indexOf(current),next=idx+({north:-2,south:2,west:-1,east:1})[direction];if(next>=0&&next<items.length&&!items[next].disabled)target=items[next]}const previous=focus;focus=target?b.indexOf(target):((focus+d)%b.length+b.length)%b.length;if(focus!==previous)audioManager.effect('menu');for(const x of b)x.classList.remove('focus-mark');b[focus].classList.add('focus-mark');updateTechniqueDetail(b[focus]);b[focus].scrollIntoView({block:'nearest'})}
function back(){if(screen==='boot')return;if(screen==='options'){screen=optionsReturn;render();return}if(dialogue){dismissDialogue();return}if(isTutorialActive(game)&&game.phase!=='battle'){if(screen==='tutorialInventory'){screen='world';render()}return}if(game){if(game.phase==='battle'&&screen!=='world'){screen='world';render();return}if(game.phase==='battle')return;if(!!myInteraction()){dispatch({type:'choose',choiceId:'close'});screen='world';render();return}if(screen==='world'){screen='pause';render()}else if(screen==='pause'){screen='world';render()}else{screen='pause';render()}return}if(screen==='lobby'||screen==='loading'){net.close();screen='multi'}else screen='main';render()}
function press(k){if(game?.phase==='battle'&&battlePlayback)return;if(approachPresentation&&!approachPresentation.done&&myInteraction()?.trainerApproach)return;if(k==='b'&&game?.phase==='world'&&screen==='world'&&panel.hidden&&!myInteraction()&&trainerAlertFor(game,localId)){dispatch({type:'dismiss'});return}if(dialogue&&panel.classList.contains('dialogue-box')){if(k==='a'||k==='start'&&isTutorialActive(game))advanceDialogue();else if(k==='b')dismissDialogue();else if(directional(k)&&dialogueReady()&&dialogue.page===dialogue.pages.length-1)focusMove(k==='north'||k==='west'?-1:1);return}if(isTutorialActive(game)&&game.phase!=='battle'&&k==='start'){const t=tutorialPrompt(game,localId);if(t.stage==='inventory'&&!t.waiting){screen='tutorialInventory';render()}else if(t.stage!=='approach'&&!t.waiting)dispatch({type:'tutorialContinue'});return}if(isTutorialActive(game)&&k==='select')return;if(k==='start'){if(game&&game.phase==='world'){screen=screen==='world'?'pause':'world';render();return}if(!game){if(screen==='solo'){startSolo(false);return}if(screen==='lobby'){const start=panel.querySelector('[data-act="networkStart"]:not(:disabled)');if(start)chooseAction(start.dataset.act,start);return}const b=controls(),target=b[Math.min(focus,b.length-1)];if(target)chooseAction(target.dataset.act,target)}return}if(k==='select'){if(game&&game.phase==='world'){screen=screen==='journal'?'world':'journal';render()}return}
 if(k==='b'){back();return}
 if(k==='a'){if(game?.phase==='world'&&screen==='world'&&panel.hidden&&!myInteraction()){dispatch({type:'interact'});return}let b=controls();if(b.length)chooseAction(b[Math.min(focus,b.length-1)].dataset.act,b[Math.min(focus,b.length-1)]);return}
 if(['north','south','east','west'].includes(k)){if(game?.phase==='world'&&screen==='world'&&panel.hidden&&!myInteraction()){dispatch({type:'move',dir:k});return}focusMove(k==='north'||k==='west'?-1:1,k)}
}
const heldPointers=new Map(),heldKeys=new Set();
const directional=k=>['north','south','east','west'].includes(k);
function buttonFor(k){return document.querySelector('[data-control="'+k+'"]')}
function pressVisual(k,on){const b=buttonFor(k);if(b)b.classList.toggle('pressed',on)}
function releasePointer(e){const item=heldPointers.get(e.pointerId);if(!item)return;if(item.timer)clearInterval(item.timer);heldPointers.delete(e.pointerId);if(![...heldPointers.values()].some(v=>v.k===item.k)&&!heldKeys.has(item.k))pressVisual(item.k,false)}
for(const b of document.querySelectorAll('[data-control]')){const k=b.dataset.control;b.addEventListener('pointerdown',e=>{e.preventDefault();if(heldPointers.has(e.pointerId))return;pressVisual(k,true);b.setPointerCapture?.(e.pointerId);press(k);const timer=directional(k)?setInterval(()=>press(k),145):null;heldPointers.set(e.pointerId,{k,timer})});b.addEventListener('pointerup',releasePointer);b.addEventListener('pointercancel',releasePointer);b.addEventListener('lostpointercapture',releasePointer)}
const keyMap={ArrowUp:'north',KeyW:'north',ArrowDown:'south',KeyS:'south',ArrowLeft:'west',KeyA:'west',ArrowRight:'east',KeyD:'east',Enter:'a',Space:'a',KeyZ:'a',Escape:'b',KeyX:'b',KeyP:'start',Tab:'select'};
document.addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea'))return;let k=keyMap[e.code];if(!k)return;e.preventDefault();heldKeys.add(k);pressVisual(k,true);if(!e.repeat||directional(k))press(k)});
document.addEventListener('keyup',e=>{let k=keyMap[e.code];if(!k)return;heldKeys.delete(k);if(![...heldPointers.values()].some(v=>v.k===k))pressVisual(k,false)});
function clearHeld(){for(const v of heldPointers.values())if(v.timer)clearInterval(v.timer);heldPointers.clear();heldKeys.clear();document.querySelectorAll('[data-control].pressed').forEach(b=>b.classList.remove('pressed'))}
window.addEventListener('blur',clearHeld);
window.addEventListener('pagehide',()=>{audioManager.stop();if(mode==='coop')net.suspend();else if(game)saveSolo(game)});
window.addEventListener('pageshow',()=>audioManager.setHidden(document.hidden));
document.addEventListener('visibilitychange',()=>{audioManager.setHidden(document.hidden);if(document.hidden){clearHeld();if(game?.mode==='solo')saveSolo(game)}});
document.addEventListener('contextmenu',e=>{if(!e.target.matches('input,textarea'))e.preventDefault()});
let lastPaint=-Infinity,animating=true;function frame(now){if(!document.hidden&&game?.phase==='world'&&(panel.hidden||panel.classList.contains('dialogue-box'))&&now-lastPaint>=(animating?14:75)){animating=paintWorld(cv,game,localId,now,{dialogue:panel.classList.contains('dialogue-box')});lastPaint=now}requestAnimationFrame(frame)}
render();requestAnimationFrame(frame);
