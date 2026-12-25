import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ART} from '../data/art.js';
import {WORLD} from '../data/world.js';
test('only four Pixel Nook source-derived atlases and four licensed source packs',()=>{
 const allowed=new Set(ART.atlases.map(a=>a.src));assert.equal(allowed.size,4);const dims={};
 for(const a of ART.atlases){assert.match(a.src,/^art\/atlases\/pixel-nook-/);const b=fs.readFileSync(new URL('../'+a.src,import.meta.url));assert.equal(b.readUInt32BE(16),a.w);assert.equal(b.readUInt32BE(20),a.h);assert.equal(b.length,a.bytes);dims[a.src]=a}
 let n=0;function visit(r){if(!r||typeof r!=='object')return;if(r.src&&r.x!=null&&r.y!=null&&r.w&&r.h){assert(allowed.has(r.src));assert(r.x>=0&&r.y>=0&&r.x+r.w<=dims[r.src].w&&r.y+r.h<=dims[r.src].h);assert.equal(r.source.creator,'The Pixel Nook');n++}for(const v of Object.values(r))visit(v)}
 visit(ART.sprites);visit(ART.tiles);visit(ART.scenery);visit(ART.icons);visit(ART.motifs);visit(ART.battleBacks);assert(n>150);assert.equal(Object.keys(ART.sprites).length,111);assert.match(ART.sprites.GARIO.variantPath,/Lumberjack/);assert.match(ART.sprites.LUCI.variantPath,/Woman_BobCut/);
 for(const s of Object.values(ART.sprites)){assert(s.portrait);for(const d of Object.values(s.directions)){assert.equal(d.frameW,16);assert.equal(d.frameH,16);assert.equal(d.frames,2);assert.equal(d.idle.frames,1)}}
 for(const m of Object.values(WORLD))for(const row of m.tiles)for(const glyph of row){assert(ART.tiles[m.theme]?.[glyph]||ART.tiles[m.theme]?.g)}
});

test("opening market keeps native grass and paved routes visually distinct",()=>{assert.notDeepEqual(ART.surfaces.marketSquare.ground,ART.surfaces.marketSquare.path);assert.equal(ART.surfaces.marketSquare.ground[0].source.creator,'The Pixel Nook');assert.equal(ART.surfaces.marketSquare.path[0].source.creator,'The Pixel Nook')});

test("Gareth and Luci have genuine matching native full battle art",()=>{for(const id of ["GARIO","LUCI"]){const s=ART.sprites[id];assert(s.battlePortrait.frameW>64);assert(s.battlePortrait.frameH>96);assert.match(s.battlePortrait.source.file,/_NB\.png$/);assert.equal(s.battlePortrait.source.creator,"The Pixel Nook")}assert.equal(Object.values(ART.sprites).filter(s=>s.battlePortrait).every(s=>s.battlePortrait.source.file.includes("Free/")),true)});

test("all eleven playable and recruitable characters have the exact source-matched rear pose adaptation",()=>{const ids=["GARIO","LUCI",...Array.from({length:9},(_,i)=>"H"+String(i+1).padStart(2,"0"))];assert.deepEqual(Object.keys(ART.battleBacks).sort(),ids.sort());for(const id of ids){const ref=ART.battleBacks[id];assert.equal(ref.frameW,72);assert.equal(ref.frameH,70);assert.deepEqual(ref.source.originalNorth,ART.sprites[id].directions.north.idle.source);assert.deepEqual(ref.source.originalEast,ART.sprites[id].directions.east.idle.source);assert.match(ref.source.adaptation,/three-quarter rear shoulder portrait facing upper right/);assert.notEqual(ref.src,ART.sprites[id].battlePortrait?.src);assert.equal(ref.source.originalNorth.transform.mirrorEach16pxFrame,false)}});
