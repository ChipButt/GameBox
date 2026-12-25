// Pokey Man private two-device multiplayer. Engine remains host-authoritative.
// No game state is sent to a server; the authenticated directory only admits two seats.
export const SIGNAL_URL='https://esm.run/trystero@0.27.0';
const ENDPOINT='/api/pokey-directory/';
const ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const HEX=/^[a-f0-9]{32}$/;
const HASH=/^[a-f0-9]{64}$/;
const MAX_STATE=131072, MAX_ACTION=4096, HEARTBEAT=1000, TIMEOUT=5000, LEASE=5000;
const SESSION='pokey.private-session.v1';
export const validRoomCode=s=>typeof s==='string'&&/^[A-HJ-NP-Z2-9]{8}$/.test(s);
const modeOK=m=>m==='local'||m==='online';
const hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const roomCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>ALPHABET[v%32]).join('');
const digest=async v=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
const proof=key=>digest('pokey-peer-proof-v1:'+key);
const bounded=(x,n)=>{try{return JSON.stringify(x).length<=n}catch{return false}};
const clone=x=>JSON.parse(JSON.stringify(x));
const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const peerId=c=>typeof c==='string'?c:c?.peerId;
export async function openPokeyRoom(secret,callbacks,mode='online'){
 if(!HEX.test(secret)||!modeOK(mode))throw Error('Invalid private game session.');
 const {joinRoom}=await import(SIGNAL_URL);
 const room=joinRoom({appId:'gamebox.chipinworks.co.uk/pokey-man-v1-'+mode,...(mode==='local'?{rtcConfig:{iceServers:[]}}:{})},'private-'+secret);
 const action=room.makeAction('pokey-v1');let closed=false;
 action.onMessage((data,c)=>{if(!closed&&peerId(c))callbacks.message(data,peerId(c))});
 room.onPeerJoin(c=>{if(!closed&&peerId(c))callbacks.join(peerId(c))},{replay:true});
 room.onPeerLeave(c=>{if(!closed&&peerId(c))callbacks.leave(peerId(c))});
 room.onError?.(()=>{if(!closed)callbacks.error('Connection unavailable. Try Online if local discovery is blocked.')});
 return {send(data,target){if(closed)return Promise.resolve();return Promise.resolve(action.send(data,target?{target}:undefined)).catch(()=>{})},close(){if(closed)return;closed=true;try{room.leave()}catch{}}};
}
async function directory(action,body,keepalive=false){
 const r=await fetch(ENDPOINT+action,{method:'POST',credentials:'same-origin',cache:'no-store',keepalive,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 let v;try{v=await r.json()}catch{throw Error('Room directory is unavailable. Please sign in to GameBox.')}
 if(!r.ok)throw Error(typeof v?.error==='string'?v.error:'Room request failed.');
 return v;
}
// The full reducer state stays in authority. Each recipient receives only their own
// pending input and boolean readiness of both seats; the host UI is also redacted.
function viewFor(state,heroId){
 const out=clone(state);if(isObj(out.pending)){
  const entries=Object.entries(out.pending);
  out.pendingReady=Object.fromEntries(entries.map(([id,value])=>[id,!!value]));
  out.pending=Object.fromEntries(entries.filter(([id])=>id===heroId));
 }
 return out;
}
// No caller-supplied actor or seat can be trusted. Normalize nested battle actor IDs;
// reject any spoof attempt rather than quietly acting for another player.
function normalizeAction(a,hero){
 if(!isObj(a)||typeof a.type!=='string'||a.type.length>32||!bounded(a,MAX_ACTION))return null;
 let b;try{b=clone(a)}catch{return null}
 const allowed=new Set(['move','interact','choose','battle','equip','buy','use','rest','heal','shop','item','continue','confirm','cancel','switch','travel','reward','dismiss','next','battleFinish','stance','dismissHelper','tutorialContinue','tutorialChooseStarter']);
 if(!allowed.has(b.type))return null;
 for(const k of ['hero','heroId','seat','playerId','actorId']){
  if(b[k]!==undefined&&b[k]!==hero)return null;
  delete b[k];
 }
 if(b.type==='move'&&!['north','south','east','west','up','down','left','right'].includes(b.dir))return null;
 if(b.type==='choose'&&(typeof b.choiceId!=='string'&&typeof b.choiceId!=='number'))return null;
 if(b.type==='tutorialChooseStarter'&&!['T001','T002','T005'].includes(b.techniqueId))return null;
 if(b.type==='battle'){
  if(!isObj(b.action)||typeof b.action.type!=='string')return null;
  for(const k of ['hero','heroId','seat','playerId','actorId'])if(b.action[k]!==undefined&&b.action[k]!==hero)return null;
  for(const k of ['hero','heroId','seat','playerId'])delete b.action[k];b.action.actorId=hero;
 }
 return b;
}
export class PokeyNetwork{
 constructor({heroes=['GARIO','LUCI'],makeState,applyAction,validateState,recoverState=s=>s,onState=()=>{},onLobby=()=>{},onStatus=()=>{},connect=openPokeyRoom,request=directory,storage=globalThis.sessionStorage,now=()=>Date.now(),autoTick=true}={}){
  if(!Array.isArray(heroes)||heroes.length!==2||new Set(heroes).size!==2||heroes.some(h=>typeof h!=='string'||!h||h.length>32)||typeof makeState!=='function'||typeof applyAction!=='function'||typeof validateState!=='function')throw Error('PokeyNetwork requires two hero IDs and engine callbacks.');
  Object.assign(this,{heroes:[...heroes],makeState,applyAction,validateState,recoverState,onState,onLobby,onStatus,connect,request,storage,now,autoTick});
  this.epoch=0;this.transportEpoch=0;this.timer=null;this.transport=null;this._reset();
 }
 _reset(){
  Object.assign(this,{role:'idle',mode:'online',code:'',key:'',secret:'',peerProof:'',remoteVerify:'',peer:null,verifiedPeers:new Set(),hostHero:null,guestHero:null,full:null,visible:null,revision:0,lastGuestSeq:-1,nextSeq:0,rateAt:0,rateCount:0,lastSeen:0,lastBeat:0,lastDirectory:0,directoryActive:false,directoryBusy:false,phase:'idle',message:'',persistence:true,started:false});
 }
 getStatus(){const connected=this.role!=='idle'&&this.peer!==null&&this.now()-this.lastSeen<TIMEOUT;return {role:this.role,code:this.code,mode:this.mode,phase:this.phase,connected,paused:this.started&&!connected,message:this.message,hero:this.role==='host'?this.hostHero:this.guestHero,peerHero:this.role==='host'?this.guestHero:this.hostHero,persistentOnThisTab:this.persistence}}
 getLobby(){const s=this.getStatus();return {host:this.hostHero,guest:this.guestHero,connected:s.connected,ready:s.connected&&!!this.hostHero&&!!this.guestHero&&this.hostHero!==this.guestHero,playing:this.started}}
 getState(){return this.visible?clone(this.visible):null}
 _status(msg){if(typeof msg==='string')this.message=msg;this.onStatus(this.getStatus());this.onLobby(this.getLobby())}
 _state(){const s=this.getStatus();if(this.role==='host'&&this.full&&s.hero)this.visible=viewFor(this.full,s.hero);if(this.visible)this.onState(clone(this.visible),s)}
 _save(){
  if(this.role==='idle')return true;
  try{if(!this.storage)throw Error();this.storage.setItem(SESSION,JSON.stringify({schema:1,role:this.role,mode:this.mode,code:this.code,key:this.key,secret:this.secret,remoteVerify:this.remoteVerify,started:this.started,hostHero:this.hostHero,guestHero:this.guestHero,revision:this.revision,lastGuestSeq:this.lastGuestSeq,nextSeq:this.nextSeq,full:this.role==='host'?this.full:null}));this.persistence=true;return true}
  catch{this.persistence=false;return false}
 }
 _forget(){try{this.storage?.removeItem(SESSION)}catch{}}
 _startTimer(){if(this.autoTick&&!this.timer)this.timer=setInterval(()=>{this.tick().catch(()=>{})},250)}
 _stopTimer(){if(this.timer)clearInterval(this.timer);this.timer=null}
 _dropTransport(){++this.transportEpoch;try{this.transport?.close()}catch{}this.transport=null;this.peer=null;this.verifiedPeers.clear();this.lastSeen=0}
 _body(){return {mode:this.mode,code:this.code,key:this.key}}
 async list(mode='online'){if(!modeOK(mode))throw Error('Choose Online or Local.');const r=await this.request('list',{mode});return Array.isArray(r?.rooms)?r.rooms.filter(v=>validRoomCode(v.code)).map(v=>({code:v.code,label:'Room '+v.code,players:1})):[]}
 async create(mode='online'){return this._open('host',roomCode(),mode)}
 async join(code,mode='online'){return this._open('guest',String(code).trim().toUpperCase(),mode)}
 async _open(role,code,mode,saved=null){
  if(!modeOK(mode)||!validRoomCode(code))throw Error('Choose a valid room.');
  if(this.role!=='idle')await this.close();const epoch=++this.epoch;
  this.role=role;this.mode=mode;this.code=code;this.key=saved?.key||random();this.peerProof=await proof(this.key);if(epoch!==this.epoch)return false;
  this.phase='waiting';this.message=role==='host'?'Creating a private room…':'Joining private room…';
  if(saved){this.secret=saved.secret||'';this.remoteVerify=saved.remoteVerify||'';this.started=saved.started===true;this.phase=this.started?'playing':'waiting';this.hostHero=this.heroes.includes(saved.hostHero)?saved.hostHero:null;this.guestHero=this.heroes.includes(saved.guestHero)&&saved.guestHero!==this.hostHero?saved.guestHero:null;this.revision=Number.isSafeInteger(saved.revision)&&saved.revision>=0?saved.revision:0;this.lastGuestSeq=Number.isSafeInteger(saved.lastGuestSeq)?saved.lastGuestSeq:-1;this.nextSeq=Number.isSafeInteger(saved.nextSeq)&&saved.nextSeq>=0?saved.nextSeq:0;if(role==='host'&&this.started){if(!this._valid(saved.full)||!this.hostHero||!this.guestHero){this._reset();this._forget();throw Error('The saved host game is invalid. Start a new room.')}this.full=this.recoverState(clone(saved.full));if(!this._valid(this.full)){this._reset();this._forget();throw Error('The restored host game is invalid. Start a new room.')}}}
  this._status();
  try{
   if(this.started){if(!HEX.test(this.secret)||!HASH.test(this.remoteVerify))throw Error('Private session cannot be restored.');await this._openSignal(this.secret,this.remoteVerify,epoch)}
   else{const r=await this.request(role==='host'?(saved?'host':'create'):'join',this._body());if(epoch!==this.epoch)return false;this.directoryActive=true;this.lastDirectory=this.now();if(r?.signal)await this._openSignal(r.signal,r.remoteVerify,epoch)}
   if(epoch!==this.epoch)return false;this._startTimer();this._save();this._status(this.started?'Reconnecting to your partner…':role==='host'?'Waiting for your partner.':'Connecting to the host…');this._state();return this.getStatus();
  }catch(e){if(epoch===this.epoch){this._dropTransport();this._stopTimer();this._reset();if(!saved)this._forget();this._status(e.message)}throw e}
 }
 async restore(){
  let s;try{s=JSON.parse(this.storage?.getItem(SESSION)||'null')}catch{return false}
  if(!s||s.schema!==1||!['host','guest'].includes(s.role)||!modeOK(s.mode)||!validRoomCode(s.code)||!HEX.test(s.key))return false;
  return this._open(s.role,s.code,s.mode,s);
 }
 async _openSignal(secret,remoteVerify,epoch){
  if(epoch!==this.epoch||!HEX.test(secret)||!HASH.test(remoteVerify))throw Error('Invalid private room admission.');
  if(this.transport&&secret===this.secret&&remoteVerify===this.remoteVerify)return;
  this._dropTransport();this.secret=secret;this.remoteVerify=remoteVerify;this._save();
  const gen=this.transportEpoch,cb={join:p=>{if(gen===this.transportEpoch)this._hello(p)},leave:p=>{if(gen===this.transportEpoch&&p===this.peer)this._disconnect('Partner disconnected. Reconnecting…')},message:(m,p)=>{if(gen===this.transportEpoch)this._receive(m,p,gen).catch(()=>{})},error:m=>{if(gen===this.transportEpoch)this._status(m)}};
  const transport=await this.connect(secret,cb,this.mode);if(epoch!==this.epoch||gen!==this.transportEpoch){transport.close();return}
  this.transport=transport;this._hello();
 }
 _send(m,p=this.peer){if(this.transport&&bounded(m,MAX_STATE+4096))return Promise.resolve(this.transport.send(m,p||undefined)).catch(()=>{});return Promise.resolve()}
 _hello(p){if(this.peerProof&&this.transport)this._send({v:1,t:'hello',role:this.role,code:this.code,proof:this.peerProof},p||undefined)}
 _disconnect(msg){this.peer=null;this.lastSeen=0;this.verifiedPeers.clear();this._status(msg);this._state()}
 _valid(state){try{return isObj(state)&&state.mode==='coop'&&Number.isSafeInteger(state.rev)&&state.rev>=0&&isObj(state.players)&&Object.keys(state.players).length===2&&this.heroes.every(h=>Object.hasOwn(state.players,h))&&isObj(state.pending)&&bounded(state,MAX_STATE)&&this.validateState(state)===true}catch{return false}}
 async _receive(m,p,gen){
  if(gen!==this.transportEpoch||!isObj(m)||m.v!==1||!bounded(m,MAX_STATE+4096)||typeof p!=='string'||p.length>256)return;
  if(m.t==='hello'){
   if(m.role!==(this.role==='host'?'guest':'host')||m.code!==this.code||!HASH.test(m.proof||''))return;
   if(this.peer&&this.peer!==p&&this.now()-this.lastSeen<TIMEOUT)return;
   const verify=await digest(m.proof);if(gen!==this.transportEpoch||verify!==this.remoteVerify||(this.peer&&this.peer!==p&&this.now()-this.lastSeen<TIMEOUT))return;
   const fresh=this.peer!==p;this.peer=p;this.lastSeen=this.now();this.verifiedPeers.add(p);
   if(fresh){this._hello(p);this._status('Partner connected.');this._state()}
   if(this.role==='host')this._publish(p);
   return;
  }
  if(p!==this.peer||!this.verifiedPeers.has(p))return;
  this.lastSeen=this.now();
  if(m.t==='beat'){if(this.role==='guest'&&m.started===true&&(!this.started||(Number.isSafeInteger(m.rev)&&m.rev>this.revision)))this._send({v:1,t:'request-state'});return}
  if(m.t==='bye'){this._disconnect('Partner left the game.');return}
  if(this.role==='host'){
   if(m.t==='choose'&&!this.started){if(this.heroes.includes(m.hero)&&m.hero!==this.hostHero){this.guestHero=m.hero;this._save();this._status('Character selected.')}this._publish();return}
   if(m.t==='action'&&this.started){
    if(!Number.isSafeInteger(m.seq)||m.seq<0||m.seq<=this.lastGuestSeq)return;
    this.lastGuestSeq=m.seq; // even invalid input is consumed, so it cannot be replayed later
    const now=this.now();if(now-this.rateAt>=1000){this.rateAt=now;this.rateCount=0}if(++this.rateCount>40)return;
    const ok=this._apply(m.action,this.guestHero);this._save();if(!ok)this._publish();return;
   }
   if(m.t==='request-state')this._publish(p);
  }else{
   if(m.t==='lobby'){
    if(!isObj(m.lobby)||!this._validSeats(m.lobby.host,m.lobby.guest))return;
    this.hostHero=m.lobby.host;this.guestHero=m.lobby.guest;this._save();this._status(m.lobby.playing?'Waiting for game state…':'Choose your character.');
    if(m.lobby.playing)this._send({v:1,t:'request-state'});return;
   }
   if(m.t==='state'&&Number.isSafeInteger(m.rev)&&m.rev>=this.revision&&this._validSeats(m.host,m.guest)&&m.host&&m.guest&&this._valid(m.state)){
    if(m.state.pending&&Object.keys(m.state.pending).some(id=>id!==m.guest))return;
    this.hostHero=m.host;this.guestHero=m.guest;this.started=true;this.phase='playing';this.directoryActive=false;this.revision=m.rev;this.visible=clone(m.state);
    if(Number.isSafeInteger(m.ack)&&m.ack>=this.nextSeq)this.nextSeq=m.ack+1;
    this._save();this._status('');this._state();
   }
  }
 }
 _validSeats(a,b){return (a===null||this.heroes.includes(a))&&(b===null||this.heroes.includes(b))&&(!a||!b||a!==b)}
 _publish(p=this.peer){
  if(this.role!=='host'||!p)return;
  if(this.started&&this.full&&this.guestHero)this._send({v:1,t:'state',rev:this.revision,ack:this.lastGuestSeq,host:this.hostHero,guest:this.guestHero,state:viewFor(this.full,this.guestHero)},p);
  else this._send({v:1,t:'lobby',lobby:this.getLobby()},p);
 }
 choose(hero){
  if(this.started||this.role==='idle'||!this.heroes.includes(hero))return false;
  if(this.role==='host'){if(hero===this.guestHero)return false;this.hostHero=hero;this._save();this._status('Character selected.');this._publish();return true}
  if(!this.getStatus().connected||hero===this.hostHero)return false;this._send({v:1,t:'choose',hero});return true;
 }
 start(){
  if(this.role!=='host'||this.started||!this.getLobby().ready)return false;
  let s;try{s=this.makeState([this.hostHero,this.guestHero])}catch{return false}
  if(!this._valid(s))return false;this.full=clone(s);this.revision=Number.isSafeInteger(s.rev)&&s.rev>=0?s.rev:0;this.started=true;this.phase='playing';this.directoryActive=false;
  this._save();this._status('');this._state();this._publish();this.request('close',this._body(),true).catch(()=>{});return true;
 }
 _apply(raw,hero){
  if(!this.started||!this.full||!this.getStatus().connected||!this.heroes.includes(hero))return false;const a=normalizeAction(raw,hero);if(!a)return false;
  let next;try{next=this.applyAction(clone(this.full),a,hero)}catch{return false}
  if(!this._valid(next)||JSON.stringify(next)===JSON.stringify(this.full))return false;this.full=clone(next);this.revision++;if(Number.isSafeInteger(this.full.rev))this.full.rev=this.revision;this._save();this._state();this._publish();return true;
 }
 action(raw){
  const s=this.getStatus();if(this.role==='idle'||!this.started||!s.connected||!s.hero)return false;const a=normalizeAction(raw,s.hero);if(!a)return false;
  if(this.role==='host')return this._apply(a,s.hero);
  if(!Number.isSafeInteger(this.nextSeq)||this.nextSeq<0)return false;
  const seq=this.nextSeq++;this._save();this._send({v:1,t:'action',seq,action:a});return true;
 }
 async tick(){
  if(this.role==='idle')return;
  const now=this.now(),epoch=this.epoch;
  if(this.peer&&now-this.lastSeen>=TIMEOUT)this._disconnect('Connection lost. Game paused until your partner reconnects.');
  if(now-this.lastBeat>=HEARTBEAT){this.lastBeat=now;if(this.peer)this._send({v:1,t:'beat',started:this.started,rev:this.revision});else if(this.transport)this._hello()}
  if(!this.directoryActive||this.directoryBusy||now-this.lastDirectory<LEASE)return;
  this.lastDirectory=now;this.directoryBusy=true;
  try{
   const r=await this.request(this.role==='host'?'host':'join',this._body());if(epoch!==this.epoch||this.started)return;
   if(r?.signal&&HEX.test(r.signal)&&HASH.test(r.remoteVerify)){if(r.signal!==this.secret||r.remoteVerify!==this.remoteVerify){if(this.role==='host'){this.guestHero=null;this.lastGuestSeq=-1}await this._openSignal(r.signal,r.remoteVerify,epoch)}else if(!this.transport)await this._openSignal(r.signal,r.remoteVerify,epoch)}
   else if(this.role==='host'&&this.secret){this._dropTransport();this.secret='';this.remoteVerify='';this.guestHero=null;this.lastGuestSeq=-1;this._save();this._status('Waiting for your partner.')}
  }catch(e){if(epoch===this.epoch&&!this.started)this._status(e.message)}
  finally{if(epoch===this.epoch)this.directoryBusy=false}
 }
 // Explicit leave ends this tab's recoverability. A reload should not call close();
 // suspend preserves credentials and authority in tab-local storage, then restore().
 suspend(){this._save();++this.epoch;this._stopTimer();this._dropTransport();this._reset()}
 async close(){
  if(this.role==='idle')return;
  const role=this.role,body=this._body(),active=this.directoryActive;this._send({v:1,t:'bye'});++this.epoch;this._stopTimer();this._dropTransport();this._forget();this._reset();this._status('Room closed.');
  if(active)try{await this.request(role==='host'?'close':'release',body,true)}catch{}
 }
}
export {normalizeAction as validatePokeyAction,viewFor as pokeyViewFor};

