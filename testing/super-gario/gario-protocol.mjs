import {makeGame,command,setInput,blankInput,clearInputs,snapshot,cleanInput} from './gario-engine.mjs';
const names=['Gario','Luci'];export const validCode=s=>typeof s==='string'&&/^[A-HJ-NP-Z2-9]{8}$/.test(s);
export const makeCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('');
const validToken=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
export const makeToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
export class Authority{
 constructor(saved){this.host=null;this.guest=null;this.guestToken=null;this.peer=null;this.lastSeen=0;this.seq=-1;this.game=null;
  if(saved&&names.includes(saved.host)){this.host=saved.host;this.guest=names.includes(saved.guest)&&saved.guest!==saved.host?saved.guest:null;this.guestToken=validToken(saved.guestToken)?saved.guestToken:null;if(saved.game?.v===3&&saved.game.mode==='coop'&&Array.isArray(saved.game.players)&&saved.game.players.length===2){this.game=saved.game;clearInputs(this.game)}}}
 reserve(peer,token,now){if(typeof peer!=='string'||!validToken(token))return false;if(this.guestToken&&this.guestToken!==token)return false;if(this.peer&&this.peer!==peer&&now-this.lastSeen<2500)return false;
  if(this.peer!==peer){this.peer=peer;this.seq=-1;if(this.game)setInput(this.game,1,blankInput())}
  this.guestToken=token;this.lastSeen=now;return true}
 choose(slot,c){if(this.game||!names.includes(c))return false;const other=slot===0?this.guest:this.host;if(c===other)return false;if(slot===0)this.host=c;else if(slot===1&&this.guestToken)this.guest=c;else return false;return true}
 ready(now){return !!(this.host&&this.guest&&this.host!==this.guest&&this.connected(now))}
 connected(now){return !!(this.peer&&now-this.lastSeen<2500)}
 start(now){if(!this.ready(now)&&!this.game)return false;if(this.game){if(!this.connected(now))return false;return command(this.game,'start')}this.game=makeGame('coop',[this.host,this.guest]);return command(this.game,'start')}
 receive(peer,m,now){if(peer!==this.peer||!m||typeof m!=='object')return false;
  if(m.t==='beat'){this.lastSeen=now;return true}
  if(m.t==='choose'){this.lastSeen=now;return this.choose(1,m.character)}
  if(m.t==='input'){const input=cleanInput(m.input);if(!input||!Number.isSafeInteger(m.seq)||m.seq<=this.seq||m.seq<0||!this.game)return false;this.seq=m.seq;this.lastSeen=now;return setInput(this.game,1,input)}
  if(m.t==='leave'){this.disconnect(peer);if(!this.game){this.guest=null;this.guestToken=null}return true}
  return false;
 }
 disconnect(peer){if(peer!==this.peer)return;this.peer=null;this.lastSeen=0;this.seq=-1;if(this.game){clearInputs(this.game)}}
 expire(now){if(this.peer&&!this.connected(now)){this.disconnect(this.peer);return true}return false}
 lobby(now){return {t:'lobby',host:this.host,guest:this.guest,connected:this.connected(now),ready:this.ready(now),playing:!!this.game}}
 state(now){return this.game?{t:'state',connected:this.connected(now),snapshot:snapshot(this.game)}:null}
 persisted(){return {host:this.host,guest:this.guest,guestToken:this.guestToken,game:this.game}}
}
