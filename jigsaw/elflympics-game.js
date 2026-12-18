(function(){
'use strict';
const $=id=>document.getElementById(id);
const launch=new URLSearchParams(location.search),mode=launch.get('elfMode')||'practice';
const official=mode==='official',workshop=/(^|\.)elflympics-workshop-2026\.pages\.dev$/.test(location.hostname)||launch.get('elfWorkshop')==='1',embedded=window.parent!==window;
let preview=mode==='preview'&&workshop,race=official||preview,practice=!race,chosen=official||preview;
const managed=launch.get('elfManaged')==='1'&&embedded;
const attempt=launch.get('elfAttempt'),LOCK_KEY='elflympics-jigsaw-started:'+attempt;
const catalog=window.ElfJigsawCatalog.map(x=>({...x,src:'assets/christmas/'+x.id+'.webp'}));
const defaultArt=(d,isRace)=>catalog.find(x=>x.difficulty===d&&(!isRace||x.official));
const validDifficulty=d=>['easy','medium','hard'].includes(d)?d:'easy';
 const validGrid=g=>Number.isInteger(g)&&g>=3&&g<=13?g:6;
 const initialDifficulty=validDifficulty(launch.get('difficulty'));
 let grid=validGrid(Number(launch.get('pieces')));
const labels={easy:'Easy',medium:'Medium',hard:'Difficult'};
if(window.ElfDemo)document.body.classList.add('jigsaw-tutorial');
const canvas=$('puzzleCanvas'),stage=$('puzzleStage'),menu=$('menuSheet'),howTo=$('howToSheet'),win=$('winOverlay'),start=$('startPuzzleButton'),status=$('loadStatus');
const difficulty=$('imageDifficulty'),choices=$('imageChoices'),pieceCount=$('practicePieceCount'),retry=$('retryImage');
document.body.classList.toggle('official',official);document.body.classList.toggle('competition-preview',preview);document.body.classList.toggle('practice-mode',practice);document.body.classList.toggle('embedded',embedded);
let started=null,finished=null,submitted=false,ready=false,busy=true,startedOnce=false,sound=true,failed=false;
let active=(practice&&catalog.find(x=>x.id===launch.get('picture')&&x.difficulty===initialDifficulty))||defaultArt(initialDifficulty,race);
const ICON_BASE='../assets/gamebox/kenney/icons/Game Icons/White/2x/',CHECK_EMPTY='../assets/gamebox/kenney/ui/UI Pack/Grey/Double/check_square_grey.png',CHECK_ON='../assets/gamebox/kenney/ui/UI Pack/Green/Double/check_square_color_checkmark.png';
const format=ms=>{const ticks=Math.max(0,Math.floor(ms/100+1e-9));return String(Math.floor(ticks/600)).padStart(2,'0')+':'+String(Math.floor(ticks/10)%60).padStart(2,'0')+'.'+ticks%10;};
let settingsPausedAt=null;
function paintTime(){const ms=finished!==null?finished:started!==null?(settingsPausedAt??performance.now())-started:0;$('raceTime').textContent=format(ms);}
function clearGameSelection(){const selection=window.getSelection?.();if(selection&&!selection.isCollapsed)selection.removeAllRanges();}
function setInput(on){if(!on)puzzle.cancelDrag();clearGameSelection();canvas.style.pointerEvents=on?'auto':'none';$('recallPieces').disabled=!on;}
function hideBoard(on){canvas.style.visibility=on?'hidden':'visible';}
function closeMenu(){if(settingsPausedAt!==null){if(started!==null&&finished===null)started+=performance.now()-settingsPausedAt;settingsPausedAt=null;}menu.classList.remove('show');}
function openMenu(){if(!busy&&!(puzzle.completed&&!win.classList.contains('show'))){if(managed&&started!==null&&finished===null&&settingsPausedAt===null)settingsPausedAt=performance.now();menu.classList.add('show');}}
function updateSoundVisual(){$('soundState').textContent=sound?'On':'Off';$('soundIcon').src=ICON_BASE+(sound?'audioOn.png':'audioOff.png');$('soundCheck').src=sound?CHECK_ON:CHECK_EMPTY;$('soundButton').dataset.enabled=sound?'true':'false';}
function syncStageArt(){const l=puzzle.layout;if(!l)return;stage.style.setProperty('--board-x',l.boardX+'px');stage.style.setProperty('--board-y',l.boardY+'px');stage.style.setProperty('--board-size',l.boardSize+'px');}
function unavailable(){if(!official||startedOnce)return false;if(!attempt)return true;try{return !!sessionStorage.getItem(LOCK_KEY);}catch(_){return false;}}
function refreshControls(){start.disabled=!chosen||!ready||busy||unavailable();retry.hidden=!failed;retry.disabled=busy;difficulty.disabled=busy;pieceCount.disabled=busy;for(const b of choices.querySelectorAll('button'))b.disabled=busy;}
function onProgress({placed,total}){$('raceProgress').textContent=placed+' / '+total;if(total>0&&placed===total&&started!==null&&finished===null){finished=Math.max(1,performance.now()-started);paintTime();setInput(false);closeMenu();$('menuButton').disabled=true;}}
function complete(){
 if(started===null||finished===null||submitted||!puzzle.completed)return;
 submitted=true;
 const score=ElfJigsawScoring.points(active.difficulty,grid,finished);
 const details={difficulty:active.difficulty,pieces:grid*grid,elapsed:Math.round(finished/100)/10};
 if(window.ElfLearn){setTimeout(()=>window.ElfLearn.done('Puzzle complete! You placed all '+details.pieces+' pieces yourself. Your time was '+format(finished)+'. Harder pictures and more pieces earn higher scores.'),900);return;}
 if(practice&&managed){window.parent.postMessage({type:'elflympics-practice-complete',game:'jigsaw',score,details},location.origin);return;}
 if((official||preview)&&embedded){window.parent.postMessage({type:'elflympics-finish',version:1,game:'jigsaw',attemptId:attempt,score,details},location.origin);return;}
 // Standalone games also hold the finished picture before showing results.
 const completedRun=started;
 setTimeout(()=>{
  if(started!==completedRun||!puzzle.completed)return;
  $('finalTime').textContent=format(finished);$('finalScore').textContent=score.toLocaleString('en-GB')+' pts';
  $('completeTitle').textContent='Puzzle complete';$('completeSummary').textContent=labels[active.difficulty]+' picture · '+details.pieces+' pieces';
  win.classList.add('show');$('menuButton').disabled=false;
 },4800);
 }
const puzzle=GameBoxJigsaw.create({canvas,image:active.src,rows:grid,columns:grid,guideOpacity:0,snapTolerance:.24,snapDuration:125,seed:'elflympics-jigsaw-fixed-v1',sound:true,vibration:true,onProgress,onComplete:complete});
// iOS Safari and installed PWAs share WebKit's selection and callout behaviour.
const isEditable=target=>target instanceof Element&&!!target.closest('input,textarea,select,[contenteditable="true"]');
document.addEventListener('selectstart',e=>{if(!isEditable(e.target)){e.preventDefault();clearGameSelection();}},true);
document.addEventListener('contextmenu',e=>{if(!isEditable(e.target)){e.preventDefault();puzzle.cancelDrag();clearGameSelection();}},true);
document.addEventListener('selectionchange',()=>{const selection=window.getSelection?.();if(selection&&!selection.isCollapsed&&!isEditable(selection.anchorNode?.parentElement)){puzzle.cancelDrag();clearGameSelection();}});
setInput(false);hideBoard(true);start.disabled=true;
function showStart(message){
 syncModeUI();started=null;finished=null;submitted=false;$('menuButton').disabled=false;paintTime();setInput(false);hideBoard(true);win.classList.remove('show');closeMenu();howTo.classList.add('show');status.textContent=unavailable()?'Official attempt unavailable. Return to the championship.':message;refreshControls();}
function lockOfficial(){if(!official||startedOnce)return true;if(unavailable())return false;try{sessionStorage.setItem(LOCK_KEY,'1');}catch(_){}startedOnce=true;return true;}
function begin(){
 if(!chosen)return;
 if(!ready||busy||started!==null||!lockOfficial())return;
 puzzle.restartCount=0;puzzle.restart(false);closeMenu();howTo.classList.remove('show');started=performance.now();finished=null;submitted=false;hideBoard(false);setInput(true);paintTime();
}
function updateHeading(){$('roundLabel').hidden=true;$('puzzleTitle').textContent=race?labels[active.difficulty]+' · '+grid*grid+' pieces':active.title;}
function renderChoices(){
 choices.replaceChildren();if(!practice||managed)return;
 for(const item of catalog.filter(x=>x.difficulty===difficulty.value)){
  const b=document.createElement('button');b.type='button';b.className='artChoice';b.setAttribute('aria-pressed',String(active.id===item.id));
  const img=document.createElement('img');img.loading='lazy';img.decoding='async';img.src=item.src;img.alt='';const caption=document.createElement('span');caption.textContent=item.title;b.append(img,caption);b.onclick=()=>{if(!busy)void selectArt(item);};choices.append(b);
 }
 refreshControls();
}
async function selectArt(item){
 active=item;busy=true;ready=false;failed=false;updateHeading();showStart('Loading picture…');renderChoices();
 try{await puzzle.setImage(item.src);ready=true;syncStageArt();}
 catch(_){failed=true;}
 finally{busy=false;showStart(ready?'Ready to start.':'Picture could not be loaded. Retry to continue.');renderChoices();}
}
function syncModeUI(){
 $('modeButtons').hidden=chosen;
 $('challengeOptions').hidden=!chosen||official||managed;
 $('imageChoices').hidden=!practice;
 start.hidden=!chosen;
 $('selectedMode').textContent=preview?'Official Attempt · Workshop test':official?'Official Attempt':'Practice';
 start.textContent=preview?'Start Official Attempt':official?'Start Puzzle':'Start Practice';
 $('chooseOfficial').disabled=!workshop||busy;
 $('choosePractice').disabled=busy;
 document.body.classList.toggle('competition-preview',preview);
 document.body.classList.toggle('practice-mode',practice);
 $('challengeRules').innerHTML='<strong>'+(race?'Event attempt':'Practice')+'</strong><span>Complete one puzzle. Harder images and more pieces earn more points for the same time. '+(preview?'Workshop only; no live score.':'')+'</span>';
}
function returnToModes(message){
 chosen=false;preview=false;race=false;practice=true;showStart(message);
}
function chooseMode(isOfficial){
 if(busy||official||(isOfficial&&!workshop))return;
 chosen=true;preview=isOfficial;race=preview;practice=!preview;
 syncModeUI();void selectArt(defaultArt(difficulty.value,preview));
}
function exitToElflympics(){
 if(embedded)window.parent.postMessage({type:'elflympics-exit',game:'jigsaw'},location.origin);
 else location.href='../../';
}
$('choosePractice').onclick=()=>chooseMode(false);
$('chooseOfficial').onclick=()=>chooseMode(true);
$('howToBack').onclick=()=>{if(busy)return;if(chosen&&!managed&&!official)returnToModes('Choose your challenge.');else exitToElflympics();};
// The host replays the existing Elflympics demo in a tutorial-only dialog.
let helpFrame=null,helpToken=0,helpJudge=null;
function closeStandaloneHelp(){
 const panel=$('standaloneHelp');panel.classList.remove('show');panel.hidden=true;
 helpFrame?.remove();helpFrame=null;helpJudge?.hide();
 $('menuButton').focus({preventScroll:true});
}
function standaloneHelp(){
 const panel=$('standaloneHelp');panel.hidden=false;panel.classList.add('show');
 helpFrame?.remove();helpToken++;helpJudge?.hide();
 $('standaloneHelpReplay').hidden=true;$('standaloneHelpCaption').hidden=false;$('standaloneHelpCaption').textContent='Loading demonstration…';
 const frame=document.createElement('iframe');frame.title='Jigsaw gameplay demonstration';frame.tabIndex=-1;frame.setAttribute('sandbox','allow-scripts allow-same-origin');
 frame.src='?'+new URLSearchParams({elfDemo:'1',elfGuided:'1',elfMode:'practice',elfWorkshop:'1',demoToken:String(helpToken),demoSeed:'1234567'});
 helpFrame=frame;$('standaloneHelpStage').replaceChildren(frame);
 $('standaloneHelpBack').focus({preventScroll:true});
}
window.addEventListener('message',async e=>{
 const data=e.data;if(!helpFrame||e.origin!==location.origin||e.source!==helpFrame.contentWindow||data?.demoToken!==String(helpToken))return;
 const caption=$('standaloneHelpCaption');
 if(data.type==='elf-demo-error'){caption.textContent='The demonstration could not be loaded.';caption.hidden=false;helpJudge?.hide();$('standaloneHelpReplay').hidden=false;return;}
 if(data.type!=='elf-demo-step'&&data.type!=='elf-demo-replay')return;
 const text=data.type==='elf-demo-replay'?'Complete the picture as quickly as you can. Harder puzzles and more pieces earn more points.':data.text;
 const token=helpToken;caption.textContent=text;caption.hidden=false;
 if(window.ElfJudges){helpJudge ||= ElfJudges.create($('demoCaptionArea'),{mode:'inline'});const shown=await helpJudge.show({judge:'ad',side:'right',text});if(helpFrame&&token===helpToken&&caption.textContent===text)caption.hidden=!!shown;}
 if(data.type==='elf-demo-replay')$('standaloneHelpReplay').hidden=false;
});
$('standaloneHelpBack').onclick=closeStandaloneHelp;$('standaloneHelpReplay').onclick=standaloneHelp;
$('howToButton').onclick=()=>{if(busy||finished!==null)return;closeMenu();if(managed)window.parent.postMessage({type:'elflympics-how-to',game:'jigsaw'},location.origin);else standaloneHelp();};
function restartPractice(){if(busy||official)return;returnToModes('Choose your challenge.');}
difficulty.onchange=()=>{if(!official&&!busy)void selectArt(defaultArt(difficulty.value,preview));};
pieceCount.onchange=()=>{if(official||busy||!ready)return;grid=validGrid(Number(pieceCount.value));puzzle.setGrid(grid,grid);syncStageArt();updateHeading();showStart('Ready to start.');};
retry.onclick=()=>{if(!busy)void selectArt(active,false);};
$('recallPieces').onclick=()=>{if(started===null||finished!==null||busy||menu.classList.contains('show'))return;puzzle.cancelDrag();clearGameSelection();puzzle.recallLoosePieces();};
$('menuButton').onclick=openMenu;$('closeMenu').onclick=closeMenu;menu.addEventListener('click',e=>{if(e.target===menu)closeMenu();});start.onclick=begin;
$('winRestart').onclick=restartPractice;$('winHome').onclick=exitToElflympics;
$('soundButton').onclick=()=>{sound=!sound;puzzle.setSound(sound);updateSoundVisual();};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('standaloneHelp').hidden)closeStandaloneHelp();else if(menu.classList.contains('show'))closeMenu();}});
if(practice){$('challengeRules').innerHTML='<strong>Practice</strong><span>Choose a picture and piece count. Drag every piece into its correct position as quickly as you can.</span>';}
if(!embedded){document.querySelector('.hud a').href='../../';document.querySelector('.hud a').setAttribute('aria-label','Back to Elflympics');$('winHome').querySelector('span').textContent='Back to Elflympics';}
difficulty.value=initialDifficulty;pieceCount.value=String(grid);window.ElfJigsawPicker.enhance(difficulty,"Image difficulty");window.ElfJigsawPicker.enhance(pieceCount,"Number of pieces");syncModeUI();updateSoundVisual();updateHeading();renderChoices();
Promise.resolve(puzzle.ready).then(async()=>{busy=false;ready=true;syncStageArt();if(managed||official){chosen=true;const selected=catalog.find(x=>x.id===launch.get('picture')&&x.difficulty===initialDifficulty);await selectArt(practice&&selected?selected:active);if(window.ElfLearn&&ready&&!busy)begin();}else{showStart('Ready to start.');renderChoices();}}).catch(()=>{busy=false;failed=true;showStart('Picture could not be loaded. Retry to continue.');});
window.addEventListener('resize',()=>requestAnimationFrame(syncStageArt),{passive:true});setInterval(paintTime,100);
if(window.ElfLearn){
 let firstPieceId=null,firstPlaced=false;
 const pieceMarks=()=>{
  if(firstPieceId===null)return [];
  const p=puzzle.pieces.find(p=>p.id===firstPieceId),layout=puzzle.layout;
  if(!p||p.locked||p.anim||!layout)return [];
  return [
   window.ElfLearn.canvasRect(canvas,p.x-p.pad,p.y-p.pad,p.w+p.pad*2,p.h+p.pad*2,layout.width,layout.height),
   window.ElfLearn.canvasRect(canvas,p.targetX,p.targetY,p.w,p.h,layout.width,layout.height,'destination')
  ];
 };
 window.ElfLearn.watch('',({cue,seen,clearHighlight,wrapUp})=>{
  if(started===null||!ready||busy||finished!==null||!puzzle.layout)return;
  const placed=puzzle.pieces.filter(p=>p.locked).length;
  if(!seen.has('grab')){
   const p=puzzle.pieces.filter(p=>!p.locked&&!p.anim).sort((a,b)=>b.z-a.z)[0];if(!p)return;
   firstPieceId=p.id;
   if(cue('grab','Grab the piece outlined in gold. Hold your finger or mouse down, drag it towards the dashed outline on the board and release. You can also move any other piece.',true,'cal',pieceMarks,'#puzzleCanvas'))return;
  }
  if(!firstPlaced&&placed>0){firstPlaced=true;clearHighlight();}
  if(placed>0&&cue('snap','Well done! A correctly positioned piece snaps into place and stays there. Now use the picture and shapes to place the other pieces yourself.',true,'ad',()=>window.ElfLearn.canvasRect(canvas,puzzle.layout.boardX,puzzle.layout.boardY,puzzle.layout.boardSize,puzzle.layout.boardSize,puzzle.layout.width,puzzle.layout.height),'#puzzleCanvas'))return;
  const loose=puzzle.pieces.some(p=>!p.locked&&!p.anim&&p.x<puzzle.layout.boardX+puzzle.layout.boardSize&&p.x+p.w>puzzle.layout.boardX&&p.y<puzzle.layout.boardY+puzzle.layout.boardSize&&p.y+p.h>puzzle.layout.boardY);
  if(loose&&cue('recall','A loose piece is covering the puzzle. You can move it again, or tap Recall to return loose pieces to the tray. Correctly fitted pieces stay put.',true,'cal','#recallPieces',['#recallPieces','#puzzleCanvas']))return;
  if(seen.has('snap')&&placed>1&&!seen.has('recall'))clearHighlight();
  wrapUp({required:['grab','snap'],all:['grab','snap','recall'],recap:'Correctly placed pieces stay put. If loose pieces cover the picture, use Recall to return them to the tray. Harder puzzles and more pieces earn more points.',progress:()=>puzzle.pieces.filter(p=>p.locked).length});
 });
}
if(window.ElfDemo)window.ElfDemo.run(async d=>{
 await puzzle.ready;while(busy)await d.wait(80);
 if(!ready)throw Error("Puzzle artwork not ready");
 const layout=puzzle.computeLayout.bind(puzzle);
 // Use the real canvas and frame. Reserve only a little space inside the scene for the instruction overlay.
 puzzle.computeLayout=(w,h)=>{
  const l=layout(w,h),top=h<300?50:66;
  const side=Math.max(40,Math.floor(Math.min(w-38,(h-top-25)*.55,430)));
  const trayTop=top+side+17;
  return {...l,width:w,height:h,boardX:Math.round((w-side)/2),boardY:top,boardSize:side,frameOutset:13,trayTop,trayPiecesTop:trayTop+4,trayX:8,trayHeight:Math.max(1,h-trayTop-4)};
 };
 // Demonstrate the real game settings before gameplay.
  // Native option popups are not captured in iframes, so render the options
  // from the real selects and apply each illustrated choice to the game.
  const setup=document.createElement("section");setup.className="jigsaw-demo-setup";setup.setAttribute("aria-hidden","true");
  setup.innerHTML='<div class="jigsaw-demo-panel"><h2>Choose your settings</h2><div class="jigsaw-demo-fields"></div><button type="button" class="primary jigsaw-demo-start">Start Event Attempt</button></div>';
  document.body.append(setup);
  const fields=setup.querySelector(".jigsaw-demo-fields");

  function makeField(label,source){
   const row=document.createElement("div");row.className="jigsaw-demo-field";
   const name=document.createElement("span");name.textContent=label;
   const wrap=document.createElement("div");wrap.className="jigsaw-demo-dropdown";
   const trigger=document.createElement("button");trigger.type="button";trigger.className="jigsaw-demo-select";trigger.textContent=source.selectedOptions[0].textContent;
   const list=document.createElement("div");list.className="jigsaw-demo-options";list.hidden=true;
   for(const option of source.options){const b=document.createElement("button");b.type="button";b.dataset.value=option.value;b.textContent=option.textContent;b.setAttribute("aria-selected",String(option.selected));list.append(b);}
   wrap.append(trigger,list);row.append(name,wrap);fields.append(row);
   return {trigger,list,source};
  }
  const imageField=makeField("Image difficulty",difficulty),pieceField=makeField("Number of pieces",pieceCount);

  async function demoChoose(field,value,apply){
   await d.tapAction(field.trigger,()=>{field.list.hidden=false;});await d.wait(550);
   const option=Array.from(field.list.children).find(b=>b.dataset.value===value);
   if(!option)throw Error("Missing Jigsaw demo option "+value);
   await d.tapAction(option,()=>{field.source.value=value;field.trigger.textContent=option.textContent;field.list.hidden=true;for(const b of field.list.children)b.setAttribute("aria-selected",String(b===option));});
   await apply();
  }
  await d.say("Choose your picture difficulty.",imageField.trigger);
  await demoChoose(imageField,"easy",()=>selectArt(catalog.find(x=>x.id==="easy-snowman")));
  if(!ready)throw Error("Demo picture failed to load");
  await d.say("Choose how many pieces you want.",pieceField.trigger);
  await demoChoose(pieceField,"3",async()=>{grid=Number(pieceCount.value);puzzle.setGrid(grid,grid);syncStageArt();});
  const demoStart=setup.querySelector(".jigsaw-demo-start");
  await d.say("Harder puzzles earn more points in the same time. Start your attempt!",demoStart);
  await d.tapAction(demoStart,()=>{setup.remove();});
  puzzle.resize(true);syncStageArt();
  chosen=true;puzzle.setSound(false);sound=false;puzzle.options.vibration=false;puzzle.options.snapDuration=400;
  begin();setInput(false);$('recallPieces').disabled=false;
 const overlay=document.createElement("div");overlay.className="tutorial-overlay";overlay.setAttribute("aria-hidden","true");stage.append(overlay);
 const finger=document.createElement("div");finger.className="tutorial-finger";overlay.append(finger);
 const at=(el,x,y)=>{el.style.left=x+"px";el.style.top=y+"px"};
 const touch=(type,x,y)=>{const r=canvas.getBoundingClientRect();return {type,clientX:r.left+x,clientY:r.top+y,pointerId:-1,pointerType:"touch",demo:true,preventDefault(){}}};
 const move=async(x0,y0,x1,y1,ms)=>{
  const t0=performance.now();
  await new Promise(resolve=>{function frame(t){const n=Math.min(1,(t-t0)/ms),e=n*n*(3-2*n),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e;d.contact(d.at(x,y,stage.clientWidth,stage.clientHeight,canvas),true);puzzle.pointerMove(touch("pointermove",x,y));if(n<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)});
 };
 function resetScene(){
  puzzle.restart(false);const l=puzzle.layout;
  const chosenPiece=puzzle.pieces[0],others=puzzle.pieces.filter(p=>p!==chosenPiece);
  const row0=others.slice(0,5),row1=[others[5],others[6],chosenPiece,others[7]];
  for(const [row,group] of [[0,row0],[1,row1]])group.forEach((p,i)=>{
   const left=10,right=l.width-p.w-10,step=(right-left)/Math.max(1,group.length-1);
   p.x=left+i*step;p.y=row===0?l.trayTop+4:Math.max(l.trayTop+4,l.height-p.h-10);p.z=row*10+i;
  });
  chosenPiece.z=99;puzzle.render();return chosenPiece;
 }
 const p=resetScene(),x=p.x+p.w*.5,y=p.y+p.h*.5;
 const pt=(xx,yy)=>d.at(xx,yy,stage.clientWidth,stage.clientHeight,canvas);
 await d.say("Tap a puzzle piece to pick it up.",pt(x,y));
 if(d.training)await d.requireTap(pt(x,y));
 d.contact(pt(x,y),true);puzzle.pointerDown(touch("pointerdown",x,y));
 if(puzzle.dragging?.piece!==p)throw Error("Tutorial selection did not select the highlighted piece");
 await d.wait(450);
 await d.say("Keep your finger down and drag the piece onto the board.",pt(x,y));
 const offset=Math.min(p.w,p.h)*.14,tx=p.targetX+p.w*.5+offset,ty=p.targetY+p.h*.5+offset;
 if(d.training)await d.requireGesture(pt(x,y),pt(tx,ty));
 await move(x,y,tx,ty,1450);
 if(!d.training)await d.say("Let go in the right spot and the piece will snap into place!",pt(tx,ty));
 d.contact(pt(tx,ty),true);await d.wait(200);puzzle.pointerUp(touch("pointerup",tx,ty));d.contact(pt(tx,ty),false);
 await d.wait(1350);d.clearCue();
 if(!p.locked)throw Error("Tutorial drop did not snap into position");
 // Illustrate the actual Recall control using an unplaced piece on the board.
 const loose=puzzle.pieces.find(piece=>!piece.locked&&!piece.anim);
 if(loose){
  const l=puzzle.layout;loose.x=l.boardX+l.boardSize*.65-loose.w*.5;loose.y=l.boardY+l.boardSize*.65-loose.h*.5;loose.z=1000;puzzle.render();
  const recall=$("recallPieces");recall.disabled=false;
  await d.say("Loose pieces covering the picture? Tap Recall to return them to the tray. Correctly placed pieces stay put.",recall);
  await d.tapAction(recall,()=>recall.click());await d.wait(650);d.clearCue();
 }

 
 
 

});
})();