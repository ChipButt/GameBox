import {makeGame,step,snapshot,setInput,blankInput,clearInputs,command,validateSnapshot,hint} from './gario-engine.mjs';
import {drawGame,loadSprites} from './gario-assets.mjs';
import {Authority,makeCode,makeToken,validCode} from './gario-protocol.mjs';
import {openRoom,directConnection} from './gario-transport.mjs';
const $=id=>document.getElementById(id),canvas=$('garioCanvas'),lobby=$('lobbyPanel'),status=$('gameStatus'),hintBox=$('gameHint');
loadSprites();
let menu='main',intent='',networkMode='online',directoryKey='',signal='',directoryActive=false,directoryEpoch=0,directoryBusy=false,lastDirectory=0,lastList=0,scanEpoch=0,scanBusy=false;let role='idle',selected='Gario',code='',transport=null,authority=null,solo=null,guest=null,hostPeer=null,token='',latest=null,previous=null,receivedAt=0,lastHostAt=0,seq=0,joinAccepted=false,manual=null,connected=false,roomGeneration=0,paused=false,sendPending=false,lastState=0,lastSave=0,lastBeat=0,lastHello=0;
const keys=new Set(),touches=new Map(),storage=globalThis.sessionStorage;
function message(t){if(status.textContent!==t)status.textContent=t}
function setHidden(id,val){const a=$(id);if(a)a.hidden=val}
function saveHost(){if(role==='host'&&authority&&code)try{storage.setItem('gario.host.'+code,JSON.stringify(authority.persisted()))}catch{}}
function rememberGuest(room){try{const key='gario.guest.'+room;let v=storage.getItem(key);if(!/^[a-f0-9]{32}$/.test(v||'')){v=makeToken();storage.setItem(key,v)}return v}catch{return makeToken()}}
function link(){const u=new URL(location.href);u.searchParams.set('room',code);u.searchParams.set('mode',networkMode);return u.href}
function roomUrl(room){try{const u=new URL(location.href);if(room){u.searchParams.set('room',room);u.searchParams.set('mode',networkMode)}else{u.searchParams.delete('room');u.searchParams.delete('mode')}history.replaceState(null,'',u)}catch{}}
function selfChar(){return role==='host'?authority?.host:role==='guest'?guest?.guest:selected}
function otherChar(){return role==='host'?authority?.guest:role==='guest'?guest?.host:null}
function updateLobby(){
 const active=role!=='idle'&&role!=='solo',a=selfChar(),b=otherChar(),playing=role==='host'?!!authority?.game:role==='guest'?!!latest:role==='solo';
 lobby.hidden=playing;canvas.dataset.role=role;canvas.dataset.character=a||'';canvas.dataset.connected=String(role==='solo'||(role==='host'?authority?.connected(Date.now()):joinAccepted&&connected));canvas.dataset.room=code;
 setHidden('mainMenu',active||menu!=='main');setHidden('multiMenu',active||menu!=='multi');setHidden('networkMenu',active||menu!=='network');setHidden('soloMenu',active||menu!=='solo');setHidden('roomBrowser',active||menu!=='rooms');
 const picker=$('characterGario').parentElement;picker.hidden=!active&&menu!=='solo';
 $('shareCode').textContent=active&&code?(networkMode==='local'?'LOCAL':'ONLINE')+' · ROOM '+code:'';setHidden('copyCode',!active||role!=='host');
 $('copyCode').textContent='Copy invite link';setHidden('leaveBtn',!active);setHidden('lobbyBack',active||menu==='main');
 setHidden('startBtn',role!=='host');$('startBtn').disabled=!(authority?.ready(Date.now()));
 for(const [id,n] of [['characterGario','Gario'],['characterLuci','Luci']]){
  const btn=$(id);btn.disabled=playing||b===n;btn.setAttribute('aria-pressed',String(a===n));btn.textContent=n.toUpperCase()+(b===n?' · TAKEN':'');
 }
 if(role==='host'&&!playing)message(authority?.connected(Date.now())?(authority.ready(Date.now())?'Both characters ready. Start game.':'Your partner is connected. Choose different characters.'):'Waiting for your partner to join this room.');
 if(role==='guest'&&!playing)message(joinAccepted?(guest?.guest?'Character reserved. Waiting for host.':'Choose the available character.'):'Finding the host…');
 if(manual)manual.hidden=playing||!active||!signal;
}
function choose(n){
 if(role==='idle'){selected=n;updateLobby();return}
 if(role==='host'&&authority.choose(0,n)){selected=n;sendLobby();saveHost();updateLobby()}
 if(role==='guest'&&joinAccepted&&otherChar()!==n)send({t:'choose',character:n},hostPeer)
}
function send(data,target){return transport?transport.send(data,target):Promise.resolve()}
function sendLobby(){if(role==='host'&&authority.peer)send(authority.lobby(Date.now()),authority.peer)}
function sendState(){if(role==='host'&&authority.game&&authority.peer&&!sendPending){sendPending=true;send({...authority.state(Date.now()),paused},authority.peer).finally(()=>{sendPending=false})}}
function announce(target){if(role==='host')send({t:'hello',v:2},target)}
function callbacks(gen){return {join:peer=>{if(gen!==roomGeneration)return;if(role==='host')announce(peer)},leave:peer=>{if(gen!==roomGeneration)return;if(role==='host'){authority.disconnect(peer);saveHost();updateLobby()}else if(peer===hostPeer){connected=false;joinAccepted=false;hostPeer=null;clearKeys();message('Host disconnected. Reconnecting…');updateLobby()}},error:t=>{if(gen===roomGeneration){message(t);showManual()}},message:(m,p)=>{if(gen!==roomGeneration||!m||typeof m!=='object')return;receive(m,p)}}}
function receive(m,p){
 const now=Date.now();
 if(role==='host'){
  if(m.t==='join'){
   if(!authority.reserve(p,m.token,now)){send({t:'denied',reason:'This room already has its second player.'},p);return}
   send({t:'welcome',lobby:authority.lobby(now),snapshot:authority.game?snapshot(authority.game):null},p);sendLobby();saveHost();updateLobby();return;
  }
  if(authority.receive(p,m,now)){if(m.t==='choose'||m.t==='leave'){sendLobby();saveHost();updateLobby()}}
  else if(m.t==='choose'&&p===authority.peer){send({t:'selection',reason:'That character is taken.'},p);sendLobby()}
  return;
 }
 if(role!=='guest')return;
 if(m.t==='hello'&&m.v===2&&(!hostPeer||hostPeer===p)){
  hostPeer=p;lastHostAt=now;send({t:'join',token},p);return;
 }
 if(p!==hostPeer)return;
 lastHostAt=now;
 if(m.t==='denied'){joinAccepted=false;connected=false;message(m.reason);return}
 if(m.t==='welcome'){const was=joinAccepted;joinAccepted=true;connected=true;guest=m.lobby;if(m.snapshot&&validateSnapshot(m.snapshot,'coop')){directoryActive=false;saveDirectory(true);if(!was||!latest||m.snapshot.tick>=latest.tick)acceptSnapshot(m.snapshot)}else if(!was){latest=null;previous=null}if(!guest?.guest&&selected!==guest?.host)send({t:'choose',character:selected},p);updateLobby();return}
 if(!joinAccepted)return;
 if(m.t==='lobby'){guest=m;connected=m.connected===true;updateLobby();return}
 if(m.t==='selection'){message('That character is already taken. Choose the other one.');return}
 if(m.t==='state'&&validateSnapshot(m.snapshot,'coop')){directoryActive=false;saveDirectory(true);const changed=!latest||connected!==m.connected;connected=m.connected===true;paused=m.paused===true;if(!latest||m.snapshot.tick>=latest.tick)acceptSnapshot(m.snapshot);if(changed)updateLobby()}
}
function acceptSnapshot(s){if(latest&&s.level===latest.level&&s.phase===latest.phase&&s.tick>=latest.tick){previous=latest}else previous=null;latest=s;receivedAt=performance.now()}
function renderGuest(now){if(!latest||!previous||latest.phase!=='play')return latest;
 const k=Math.min(1,Math.max(0,(now-receivedAt)/55));return {...latest,cam:previous.cam+(latest.cam-previous.cam)*k,players:latest.players.map((p,i)=>({...p,x:previous.players[i].x+(p.x-previous.players[i].x)*k,y:previous.players[i].y+(p.y-previous.players[i].y)*k})),foes:latest.foes.map((e,i)=>({...e,x:previous.foes[i].x+(e.x-previous.foes[i].x)*k}))}
}
function closeTransport(){roomGeneration++;try{transport?.close()}catch{};transport=null;hostPeer=null;sendPending=false}
function saveDirectory(playing=false){
 if(!code||!directoryKey)return;
 try{storage.setItem('gario.directory.'+code,JSON.stringify({kind:role,mode:networkMode,key:directoryKey,signal,playing}))}catch{}
}
async function directory(action,body,keepalive=false){
 const r=await fetch('/api/gario-directory/'+action,{method:'POST',credentials:'same-origin',cache:'no-store',keepalive,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 let v;try{v=await r.json()}catch{throw Error('Room discovery unavailable. Return to GameBox and sign in.')}
 if(!r.ok)throw Error(v.error||'Room discovery unavailable');return v;
}
function directoryBody(){return {mode:networkMode,code,key:directoryKey}}
function menuTo(next){menu=next;scanEpoch++;scanBusy=false;updateLobby();
 if(next==='main')message('Choose your adventure.');
 if(next==='multi')message('Start a game or join one.');
 if(next==='network')message('Choose how to connect.');
 if(next==='solo')message('Choose your character.');
 if(next==='rooms'){$('roomList').replaceChildren();delete $('roomList').dataset.rooms;$('roomListStatus').textContent='Finding games…';message(networkMode==='local'?'Local Network · same network':'Online · waiting rooms');scanRooms(true)}
}
async function scanRooms(force=false){
 if(role!=='idle'||menu!=='rooms'||scanBusy)return;const now=Date.now();if(!force&&now-lastList<3500)return;lastList=now;scanBusy=true;const epoch=scanEpoch;
 try{const v=await directory('list',{mode:networkMode});if(epoch!==scanEpoch||menu!=='rooms')return;const list=$('roomList'),rows=Array.isArray(v.rooms)?v.rooms.filter(x=>validCode(x.code)):[];const next=rows.map(x=>x.code).join(',');
 if(list.dataset.rooms!==next){list.dataset.rooms=next;list.replaceChildren();for(const row of rows){const b=document.createElement('button'),label=document.createElement('span');b.type='button';b.dataset.room=row.code;b.textContent='ROOM '+row.code;label.textContent='1/2 players';b.append(label);b.onclick=()=>connect('guest',row.code);list.append(b)}}
 $('roomListStatus').textContent=rows.length?'Select a game to join.':'No waiting games yet.';
 }catch(e){if(epoch===scanEpoch)$('roomListStatus').textContent=e.message}finally{if(epoch===scanEpoch)scanBusy=false}
}
async function joinSignal(secret){
 if(!/^[a-f0-9]{32}$/.test(secret||''))return;
 if(role==='guest'&&signal!==secret&&!latest){joinAccepted=false;connected=false;guest=null;}
 closeTransport();signal=secret;saveDirectory(!!(authority?.game||latest));lastHostAt=Date.now();const gen=roomGeneration;
 try{const r=await openRoom(signal,callbacks(gen),networkMode);if(gen!==roomGeneration){r.close();return}transport=r;if(role==='host')announce();updateLobby()}catch{if(gen===roomGeneration){message('Connection unavailable. Try Online or direct connection.');showManual()}}
}
async function directoryTick(force=false){
 if(!directoryActive||directoryBusy||!['host','guest'].includes(role))return;
 const now=Date.now();if(!force&&now-lastDirectory<5000)return;lastDirectory=now;directoryBusy=true;const epoch=directoryEpoch,kind=role;
 try{const v=await directory(kind==='host'?'host':'join',directoryBody());if(epoch!==directoryEpoch||!directoryActive)return;
  const next=v.signal||'';
  if(kind==='host'&&next!==signal){
   closeTransport();if(authority&&!authority.game){authority.guest=null;authority.guestToken=null;authority.peer=null;authority.lastSeen=0;saveHost()}signal='';saveDirectory();updateLobby();
  }
  if(next&&next!==signal)await joinSignal(next);
 }catch(e){if(epoch===directoryEpoch&&directoryActive){message(e.message);if(kind==='guest'&&signal&&!transport)joinSignal(signal);}}
 finally{if(epoch===directoryEpoch)directoryBusy=false}
}
async function connect(kind,room,recover=false){
 if(!validCode(room)){message('Enter the eight-character room code.');return}
 if(role!=='idle')return;
 scanEpoch++;directoryEpoch++;directoryBusy=false;closeTransport();role=kind;code=room;paused=false;latest=null;previous=null;guest=null;joinAccepted=false;connected=false;lastHostAt=Date.now();lastHello=0;lastBeat=0;signal='';clearKeys();roomUrl(code);
 let saved=null;if(recover)try{saved=JSON.parse(storage.getItem('gario.directory.'+code)||'null')}catch{}
 if(saved?.kind===kind&&saved.mode===networkMode&&/^[a-f0-9]{32}$/.test(saved.key||'')){directoryKey=saved.key}else directoryKey=kind==='host'?makeToken():rememberGuest(room);
 if(kind==='host'){let old=null;if(recover)try{old=JSON.parse(storage.getItem('gario.host.'+code)||'null')}catch{};authority=new Authority(old);if(!authority.host)authority.choose(0,selected);saveHost()}
 else{authority=null;token=directoryKey;seq=0}
 updateLobby();message(kind==='host'?'Creating your room…':'Joining the selected room…');
 const epoch=directoryEpoch;
 try{
  if(recover&&saved?.playing&&saved.signal){directoryActive=false;await joinSignal(saved.signal);return}
  const body=directoryBody();let v=await directory(kind==='host'?(recover?'host':'create'):'join',body);
  if(epoch!==directoryEpoch){directory(kind==='host'?'close':'release',body,true).catch(()=>{});return}directoryActive=true;lastDirectory=Date.now();saveDirectory();
  if(v.signal)await joinSignal(v.signal);else updateLobby();
 }catch(e){
  if(epoch!==directoryEpoch)return;
  if(recover&&kind==='guest'&&saved?.signal){directoryActive=false;await joinSignal(saved.signal);return}
  // Return to the correct menu; no unadmitted peer connection.
  leave(false);menuTo(kind==='guest'?'rooms':'network');message(e.message);
 }
}
function leave(remote=true){
 const was=role,body=directoryBody(),old=code;
 if(remote&&directoryActive&&['host','guest'].includes(was))directory(was==='host'?'close':'release',body,true).catch(()=>{});
 if(role==='guest'&&hostPeer)send({t:'leave'},hostPeer);
 if(role==='host'&&code)try{storage.removeItem('gario.host.'+code)}catch{};
 if(old)try{storage.removeItem('gario.directory.'+old);storage.removeItem('gario.guest.'+old)}catch{}
 directoryActive=false;directoryEpoch++;directoryBusy=false;signal='';directoryKey='';closeTransport();role='idle';authority=null;solo=null;guest=null;latest=null;previous=null;code='';paused=false;joinAccepted=false;connected=false;clearKeys();roomUrl('');if(manual)manual.hidden=true;menuTo('main');drawGame(canvas,null)
}
function showManual(){
 if(!signal||role==='idle'||role==='solo'||(role==='host'&&authority?.game)||(role==='guest'&&latest))return;
 if(!manual){manual=document.createElement('details');manual.id='manualConnection';manual.className='how';manual.innerHTML='<summary>Direct connection fallback</summary><p>Use only if the room code is not connecting. Both devices exchange the direct invite and answer.</p><button id="directStart" type="button">Prepare direct connection</button><textarea id="directIn" aria-label="Direct invite or answer" placeholder="Paste invite or answer"></textarea><button id="directApply" type="button">Use pasted code</button><textarea id="directOut" readonly aria-label="Copy this direct code"></textarea>';lobby.append(manual);
  $('directStart').onclick=async()=>{try{closeTransport();const gen=roomGeneration;transport=directConnection(callbacks(gen),networkMode);$('directOut').value=role==='host'?await transport.offer():'';message(role==='host'?'Copy the direct invite to your partner.':'Paste the host’s direct invite.')}catch{message('Could not create a direct connection.')}};
  $('directApply').onclick=async()=>{try{if(!transport?.answer){closeTransport();transport=directConnection(callbacks(roomGeneration),networkMode)}if(role==='guest'){$('directOut').value=await transport.answer($('directIn').value);message('Return the direct answer to your partner.')}else{await transport.accept($('directIn').value);message('Connecting directly…')}}catch{message('Invalid direct code. Check that you copied the full code.')}};
 }
 manual.hidden=false;
}
function currentInput(){const held=k=>keys.has(k)||[...touches.values()].includes(k);return {left:held('ArrowLeft')||held('KeyA'),right:held('ArrowRight')||held('KeyD'),jump:held('Space')||held('ArrowUp'),action:held('KeyE')}}
function updateInput(){const input=currentInput();if(role==='solo'&&solo)setInput(solo,0,input);else if(role==='host'&&authority?.game)setInput(authority.game,0,input);else if(role==='guest'&&joinAccepted&&hostPeer&&latest)send({t:'input',seq:++seq,input},hostPeer)}
function clearKeys(){keys.clear();touches.clear();updateInput()}
function start(){
 if(role==='solo'&&solo){if(solo.phase==='play'){paused=!paused;clearKeys();message(paused?'Paused · press START to resume.':'Playing as '+selected);return}paused=false;command(solo,'start');clearKeys()}
 else if(role==='host'){if(authority?.game?.phase==='play'){paused=!paused;clearInputs(authority.game);message(paused?'Host paused · press START to resume.':'Playing co-op');return}
  if(authority?.start(Date.now())){if(directoryActive){directoryActive=false;directory('close',directoryBody(),true).catch(()=>{});saveDirectory(true)}paused=false;clearInputs(authority.game);sendState();saveHost();updateLobby()}}
 else if(role==='guest')message('The host starts and advances the stage.');
}
$('characterGario').onclick=()=>choose('Gario');$('characterLuci').onclick=()=>choose('Luci');
$('soloBtn').onclick=()=>menuTo('solo');$('multiBtn').onclick=()=>menuTo('multi');
$('soloStart').onclick=()=>{closeTransport();role='solo';solo=makeGame('solo',[selected]);paused=false;latest=null;clearKeys();updateLobby();message('Press START to begin as '+selected+'.')};
$('hostBtn').onclick=()=>{intent='host';menuTo('network')};$('findBtn').onclick=()=>{intent='guest';menuTo('network')};
function selectNetwork(m){networkMode=m;if(intent==='host')connect('host',makeCode());else menuTo('rooms')}
$('localBtn').onclick=()=>selectNetwork('local');$('onlineBtn').onclick=()=>selectNetwork('online');
$('refreshRooms').onclick=()=>scanRooms(true);
$('joinBtn').onclick=()=>connect('guest',$('joinCode').value.trim().toUpperCase());
$('joinCode').addEventListener('keydown',e=>{if(e.key==='Enter')$('joinBtn').click()});
$('startBtn').onclick=start;$('restart').onclick=start;$('leaveBtn').onclick=()=>leave();
$('lobbyBack').onclick=()=>menuTo(menu==='rooms'?'network':menu==='network'?'multi':'main');
$('copyCode').onclick=async()=>{try{await navigator.clipboard.writeText(link());message('Invite link copied. Send it to your partner.')}catch{message('Share the room code '+code+' or copy the address bar link.')}};
const gameKeys=['ArrowLeft','ArrowRight','ArrowUp','KeyA','KeyD','Space','KeyE'];
window.addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea,button'))return;if(e.code==='Enter'&&lobby.hidden){e.preventDefault();if(!e.repeat)start();return}if(gameKeys.includes(e.code)&&lobby.hidden){e.preventDefault();if(!keys.has(e.code)){keys.add(e.code);updateInput()}}});
window.addEventListener('keyup',e=>{if(keys.delete(e.code))updateInput()});window.addEventListener('blur',clearKeys);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearKeys()});
document.querySelectorAll('[data-k]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();if(!lobby.hidden)return;b.setPointerCapture(e.pointerId);touches.set(e.pointerId,b.dataset.k);updateInput()});for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(touches.delete(e.pointerId))updateInput()});b.addEventListener('contextmenu',e=>e.preventDefault())});
let lastFrame=performance.now(),acc=0;
function frame(now){
 const wall=Date.now();if(!document.hidden&&role==='idle'&&menu==='rooms')scanRooms();if(!document.hidden&&directoryActive)directoryTick();const dt=Math.min(.1,(now-lastFrame)/1000);lastFrame=now;acc+=dt;
 if(role==='host'){
  if(authority?.expire(wall)){saveHost();updateLobby()}
  if(wall-lastHello>1000){lastHello=wall;announce();sendLobby()}
  if(authority?.game){
   if(authority.connected(wall)&&!paused){while(acc>=1/60){step(authority.game);acc-=1/60}}else{acc=0;clearInputs(authority.game)}
   if(wall-lastState>=50){lastState=wall;sendState()}
   if(wall-lastSave>1500){lastSave=wall;saveHost()}
  }
 }else if(role==='solo'&&solo){if(!paused){while(acc>=1/60){step(solo);acc-=1/60}}else acc=0}
 else if(role==='guest'){
  if(hostPeer&&wall-lastBeat>250){lastBeat=wall;send({t:'beat'},hostPeer);if(latest&&joinAccepted)updateInput()}
  if(hostPeer&&wall-lastHello>1000){lastHello=wall;send({t:'join',token},hostPeer)}
  if(wall-lastHostAt>3000){connected=false;if(joinAccepted)message('Waiting for host to reconnect…')}
  acc=0
 }else acc=0;
 if(signal&&(role==='host'&&!authority?.peer||role==='guest'&&!joinAccepted)&&wall-lastHostAt>12000){showManual();if(networkMode==='local'&&!connected&&wall-lastHostAt<12500)message('Local connection slow. Try Online if your network blocks devices.')}
 const s=role==='solo'&&solo?snapshot(solo):role==='host'&&authority?.game?snapshot(authority.game):role==='guest'?renderGuest(now):null;
 if(s){drawGame(canvas,s);canvas.dataset.phase=s.phase;canvas.dataset.level=String(s.level);canvas.dataset.camera=String(Math.round(s.cam));canvas.dataset.foes=JSON.stringify(s.foes);canvas.dataset.challenge=JSON.stringify(s.challenge);canvas.dataset.players=JSON.stringify(s.players.map(p=>({name:p.name,x:p.x,y:p.y,hp:p.hp,ground:p.ground,vy:(role==='solo'?solo?.players.find(q=>q.name===p.name)?.vy:role==='host'?authority?.game?.players.find(q=>q.name===p.name)?.vy:null)??0})));
  const h=hint(s);if(hintBox.textContent!==h)hintBox.textContent=h;
  if(role==='host'&&!authority.connected(wall))message('Partner disconnected. Game paused until they rejoin.');
  else if(role==='guest'&&!connected)message('Waiting for host or partner. Game paused.');
  else if(paused)message(role==='guest'?'Host paused. Waiting to resume.':'Paused · press START to resume.');
  else if(s.phase==='play')message('Playing as '+selfChar()+' · Stage '+(s.level+1)+'/15');
  else if(s.phase==='stage-complete')message('Stage complete! '+(role==='guest'?'Waiting for host.':'Press START.'));
  else if(s.phase==='lost')message('Try again. '+(role==='guest'?'Waiting for host.':'Press START.'));
  else if(s.phase==='finale')message('Mission complete!');
  else message(role==='guest'?'Waiting for host to start the stage.':'Press START for stage '+(s.level+1));
 }else if(role==='idle')drawGame(canvas,null);
 if(!s)acc=0;
 requestAnimationFrame(frame)
}
menuTo('main');requestAnimationFrame(frame);
const params=new URLSearchParams(location.search),urlRoom=params.get('room');
if(validCode(urlRoom)){networkMode=params.get('mode')==='local'?'local':'online';let saved=null;try{saved=JSON.parse(storage.getItem('gario.directory.'+urlRoom)||'null')}catch{};connect(saved?.kind==='host'?'host':'guest',urlRoom,!!saved)}
window.addEventListener('pagehide',()=>{saveHost();if(code&&signal)saveDirectory(!!(authority?.game||latest));clearKeys();closeTransport()});
