// Existing, user-authorized CC0 recordings only. No synthesis or generated notes.
// One music element and one bounded one-shot effect element; scene changes replace,
// never layer, music. The factory is injectable for deterministic lifecycle tests.
const baseTrack=(src,loop)=>({src,loop});
export const MUSIC_TRACKS=Object.freeze({
 title:baseTrack('audio/title.mp3',false),
 world:baseTrack('audio/explore.m4a',true),
 battle:baseTrack('audio/battle.m4a',true),
 victory:baseTrack('audio/victory.m4a',false)
});
export const DEFAULT_SFX=Object.freeze({
 menu:'audio/nav.wav',confirm:'audio/confirm.wav',dialogue:'audio/dialogue.wav',
 alert:'audio/alert.wav',pickup:'audio/pickup.wav',attack:'audio/attack.wav',guard:'audio/guard.wav'
});
const makeDefault=id=>{const a=document.createElement('audio');a.id=id;a.hidden=true;a.preload='metadata';document.body.appendChild(a);return a};
export class PokeyAudio {
 constructor({factory=makeDefault,music=MUSIC_TRACKS,sfx=DEFAULT_SFX,now=()=>performance.now(),hidden=false}={}){
  this.music=factory('pokeyMusic');this.effectAudio=factory('pokeySfx');this.tracks=music;this.effects=sfx;this.now=now;
  this.music.volume=.21;this.effectAudio.volume=.30;this.music.loop=false;this.effectAudio.loop=false;
  this.options={music:'on',soundEffects:'on'};this.unlocked=false;this.hidden=hidden;this.scene='title';this.victoryKey=null;this.currentKey=null;this.endedKey=null;this.blocked=false;this.generation=0;this.lastEffects=new Map();
  this.music.addEventListener?.('ended',()=>{if(!this.music.loop)this.endedKey=this.currentKey});
 }
 setOptions(options){this.options={music:options?.music==='off'?'off':'on',soundEffects:options?.soundEffects==='off'?'off':'on'};if(this.options.soundEffects==='off')this.stopEffect();this.sync()}
 unlock(){this.unlocked=true;this.blocked=false;this.sync()}
 setScene(scene,victoryKey=null){if(!Object.hasOwn(this.tracks,scene))return;this.scene=scene;this.victoryKey=scene==='victory'?String(victoryKey||'victory'):null;this.sync()}
 setHidden(hidden){this.hidden=!!hidden;if(this.hidden)this.stopEffect();this.sync()}
 stopEffect(){try{this.effectAudio.pause();this.effectAudio.currentTime=0}catch{}}
 stop(){this.hidden=true;this.music.pause();this.stopEffect()}
 sync(){
  const track=this.tracks[this.scene];if(!track)return;const key=this.scene==='victory'?'victory:'+this.victoryKey:this.scene;
  if(key!==this.currentKey){
   this.generation++;this.music.pause();this.currentKey=key;this.endedKey=null;this.blocked=false;
   this.music.src=track.src;this.music.loop=track.loop;this.music.dataset&&(this.music.dataset.track=this.scene);
  }
  if(!this.unlocked||this.hidden||this.options.music==='off'||this.blocked||this.endedKey===key){this.music.pause();return}
  if(!this.music.paused)return;
  const gen=this.generation;
  try{const p=this.music.play();if(p?.catch)p.catch(()=>{if(this.generation===gen)this.blocked=true})}catch{this.blocked=true}
 }
 effect(kind){
  const src=this.effects[kind];if(!src||!this.unlocked||this.hidden||this.options.soundEffects==='off')return false;
  const at=this.now(),min=kind==='menu'?115:kind==='alert'?350:100;if(at-(this.lastEffects.get(kind)??-Infinity)<min)return false;
  this.lastEffects.set(kind,at);this.effectAudio.pause();try{this.effectAudio.currentTime=0}catch{}
  this.effectAudio.src=src;this.effectAudio.dataset&&(this.effectAudio.dataset.effect=kind);
  try{const p=this.effectAudio.play();if(p?.catch)p.catch(()=>{});return true}catch{return false}
 }
}
