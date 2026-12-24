// Existing GameBox WebRTC family; pin the documented Trystero 0.27 API. No hosted game service.
export const SIGNAL_URL='https://esm.run/trystero@0.27.0';
const peerId=ctx=>typeof ctx==='string'?ctx:ctx?.peerId;
export async function openRoom(secret,callbacks,mode="online"){
 const {joinRoom}=await import(SIGNAL_URL);
 if(!/^[a-f0-9]{32}$/.test(secret))throw Error('Invalid private session');
 const room=joinRoom({appId:'gamebox.chipinworks.co.uk/super-gario-v3-'+mode,...(mode==='local'?{rtcConfig:{iceServers:[]}}:{})},'private-'+secret);
 const action=room.makeAction('gario-v2');let closed=false;
 action.onMessage((data,ctx)=>{if(!closed&&peerId(ctx))callbacks.message(data,peerId(ctx))});
 room.onPeerJoin(ctx=>{if(!closed&&peerId(ctx))callbacks.join(peerId(ctx))},{replay:true});
 room.onPeerLeave(ctx=>{if(!closed&&peerId(ctx))callbacks.leave(peerId(ctx))});
 room.onError?.(()=>callbacks.error('Could not connect through discovery. Try again or use direct connection.'));
 return {send(data,target){if(closed)return Promise.resolve();return Promise.resolve(action.send(data,target?{target}:undefined)).catch(()=>{})},close(){closed=true;try{room.leave()}catch{}}};
}
const encode=x=>btoa(unescape(encodeURIComponent(JSON.stringify(x)))),decode=x=>JSON.parse(decodeURIComponent(escape(atob(x.trim()))));
const gather=pc=>new Promise(resolve=>{if(pc.iceGatheringState==='complete')return resolve();const end=()=>{pc.removeEventListener('icegatheringstatechange',check);clearTimeout(timer);resolve()},check=()=>{if(pc.iceGatheringState==='complete')end()},timer=setTimeout(end,5000);pc.addEventListener('icegatheringstatechange',check)});
export function directConnection(callbacks,mode='online'){
 const pc=new RTCPeerConnection({iceServers:mode==='local'?[]:[{urls:'stun:stun.cloudflare.com:3478'}]});let dc,closed=false;
 const wire=c=>{dc=c;c.onopen=()=>callbacks.join('direct-peer');c.onclose=()=>{if(!closed)callbacks.leave('direct-peer')};c.onerror=()=>callbacks.error('Direct connection interrupted. Try again.');c.onmessage=e=>{try{if(typeof e.data==='string'&&e.data.length<12000)callbacks.message(JSON.parse(e.data),'direct-peer')}catch{}}};
 pc.ondatachannel=e=>wire(e.channel);
 return {async offer(){wire(pc.createDataChannel('gario-v2'));await pc.setLocalDescription(await pc.createOffer());await gather(pc);return encode({game:'super-gario-v2',description:pc.localDescription})},
 async answer(code){const p=decode(code);if(p.game!=='super-gario-v2'||p.description?.type!=='offer')throw Error('Invalid direct invite');await pc.setRemoteDescription(p.description);await pc.setLocalDescription(await pc.createAnswer());await gather(pc);return encode({game:'super-gario-v2',description:pc.localDescription})},
 async accept(code){const p=decode(code);if(p.game!=='super-gario-v2'||p.description?.type!=='answer')throw Error('Invalid direct answer');await pc.setRemoteDescription(p.description)},
 send(data){if(dc?.readyState==='open'&&dc.bufferedAmount<65536)try{dc.send(JSON.stringify(data))}catch{}return Promise.resolve()},close(){closed=true;try{pc.close()}catch{}}}
}
