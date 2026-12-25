import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {PokeyAudio,MUSIC_TRACKS,DEFAULT_SFX} from '../engine/audio-controller.js';
class FakeAudio {
 constructor(id){this.id=id;this.paused=true;this.loop=false;this.currentTime=0;this.playCount=0;this.pauseCount=0;this.dataset={};this.events={};this._src=''}
 set src(s){this._src=s;this.paused=true;this.currentTime=0}
 get src(){return this._src}
 play(){this.playCount++;this.paused=false;return Promise.resolve()}
 pause(){this.pauseCount++;this.paused=true}
 addEventListener(name,fn){this.events[name]=fn}
 finish(){this.paused=true;this.events.ended?.()}
}
const fixture=()=>{let now=0;return {audio:new PokeyAudio({factory:id=>new FakeAudio(id),now:()=>now}),advance:(ms)=>{now+=ms}}};
test('music is gesture-gated, never restarted per render, one looping scene and one one-off victory',()=>{
 const {audio}=fixture(),m=audio.music;
 audio.setScene('title');assert.equal(m.playCount,0);assert.equal(m.src,MUSIC_TRACKS.title.src);assert.equal(m.loop,false);
 audio.unlock();assert.equal(m.playCount,1);audio.setScene('title');audio.setOptions({music:'on',soundEffects:'on'});assert.equal(m.playCount,1);
 m.finish();audio.setScene('title');audio.unlock();assert.equal(m.playCount,1,'short title cue does not repeat indefinitely');
 audio.setScene('world');assert.equal(m.src,MUSIC_TRACKS.world.src);assert.equal(m.loop,true);assert.equal(m.playCount,2);m.currentTime=15;
 audio.setHidden(true);assert(m.paused);audio.setHidden(false);assert.equal(m.currentTime,15);assert.equal(m.playCount,3);
 audio.setScene('battle');assert.equal(m.src,MUSIC_TRACKS.battle.src);assert(m.loop);assert.equal(m.playCount,4);
 audio.setScene('victory','duel-1');assert.equal(m.src,MUSIC_TRACKS.victory.src);assert(!m.loop);m.finish();audio.setScene('victory','duel-1');assert.equal(m.playCount,5);
 audio.setScene('world');assert.equal(m.playCount,6);audio.setScene('victory','duel-2');assert.equal(m.playCount,7);
});
test('separate toggles, hidden and exit pause, one effect voice and navigation throttling',()=>{
 const {audio,advance}=fixture(),m=audio.music,e=audio.effectAudio;
 audio.setScene('world');assert.equal(audio.effect('attack'),false);audio.unlock();assert(!m.paused);
 assert(audio.effect('menu'));assert.equal(e.src,DEFAULT_SFX.menu);assert.equal(e.playCount,1);assert.equal(audio.effect('menu'),false);advance(120);assert(audio.effect('menu'));assert.equal(e.playCount,2);
 assert(audio.effect('confirm'));assert.equal(e.src,DEFAULT_SFX.confirm);assert.equal(e.playCount,3);assert(e.pauseCount>=3);
 audio.setOptions({music:'off',soundEffects:'on'});assert(m.paused);assert(audio.effect('attack'));
 audio.setOptions({music:'on',soundEffects:'off'});assert(!m.paused);assert(e.paused);assert.equal(audio.effect('guard'),false);
 audio.setHidden(true);assert(m.paused);assert(e.paused);audio.setOptions({music:'on',soundEffects:'on'});assert(m.paused);assert.equal(audio.effect('pickup'),false);
 audio.setHidden(false);assert(!m.paused);assert(audio.effect('pickup'));audio.stop();assert(m.paused&&e.paused);
});
test('all deployed audio is the exact manifest of the four specified CC0 tracks and seven original sampled effects',()=>{
 const credits=JSON.parse(fs.readFileSync(new URL('../audio/credits.json',import.meta.url),'utf8'));
 assert.equal(Object.keys(credits.tracks).length,4);assert.equal(Object.keys(credits.effects).length,7);
 const all=[...Object.values(credits.tracks),...Object.values(credits.effects)];
 for(const a of all){assert.equal(a.license,'CC0-1.0');assert.match(a.sourceFile,/^https:\/\/opengameart\.org\/sites\/default\/files\//);assert(a.duration>0);const bytes=fs.readFileSync(new URL('../audio/'+a.file,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256)}
 assert.deepEqual(Object.values(MUSIC_TRACKS).map(x=>x.src.split('/').at(-1)).sort(),Object.values(credits.tracks).map(x=>x.file).sort());
 assert.deepEqual(Object.values(DEFAULT_SFX).map(x=>x.split('/').at(-1)).sort(),Object.values(credits.effects).map(x=>x.file).sort());
});
