import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {inflateSync} from 'node:zlib';
import {ART} from '../data/art.js';
import {WORLD} from '../data/world.js';
test('only six Pixel Nook source-derived atlases and four licensed source packs',()=>{
 const allowed=new Set(ART.atlases.map(a=>a.src));assert.equal(allowed.size,6);const dims={};
 for(const a of ART.atlases){assert.match(a.src,/^art\/atlases\/pixel-nook-/);const b=fs.readFileSync(new URL('../'+a.src,import.meta.url));assert.equal(b.readUInt32BE(16),a.w);assert.equal(b.readUInt32BE(20),a.h);assert.equal(b.length,a.bytes);dims[a.src]=a}
 let n=0;function visit(r){if(!r||typeof r!=='object')return;if(r.src&&r.x!=null&&r.y!=null&&r.w&&r.h){assert(allowed.has(r.src));assert(r.x>=0&&r.y>=0&&r.x+r.w<=dims[r.src].w&&r.y+r.h<=dims[r.src].h);assert.equal(r.source.creator,'The Pixel Nook');n++}for(const v of Object.values(r))visit(v)}
 visit(ART.sprites);visit(ART.tiles);visit(ART.scenery);visit(ART.icons);visit(ART.motifs);visit(ART.battleBacks);visit(ART.battleFronts);assert(n>150);assert.equal(Object.keys(ART.sprites).length,111);assert.match(ART.sprites.GARIO.variantPath,/Lumberjack/);assert.match(ART.sprites.LUCI.variantPath,/Woman_BobCut/);
 for(const s of Object.values(ART.sprites)){assert(s.portrait);for(const d of Object.values(s.directions)){assert.equal(d.frameW,16);assert.equal(d.frameH,16);assert.equal(d.frames,2);assert.equal(d.idle.frames,1)}}
 for(const m of Object.values(WORLD))for(const row of m.tiles)for(const glyph of row){assert(ART.tiles[m.theme]?.[glyph]||ART.tiles[m.theme]?.g)}
});

test("opening market keeps native grass and paved routes visually distinct",()=>{assert.notDeepEqual(ART.surfaces.marketSquare.ground,ART.surfaces.marketSquare.path);assert.equal(ART.surfaces.marketSquare.ground[0].source.creator,'The Pixel Nook');assert.equal(ART.surfaces.marketSquare.path[0].source.creator,'The Pixel Nook')});

test("Gareth and Luci have genuine matching native full battle art",()=>{for(const id of ["GARIO","LUCI"]){const s=ART.sprites[id];assert(s.battlePortrait.frameW>64);assert(s.battlePortrait.frameH>96);assert.match(s.battlePortrait.source.file,/_NB\.png$/);assert.equal(s.battlePortrait.source.creator,"The Pixel Nook")}assert.equal(Object.values(ART.sprites).filter(s=>s.battlePortrait).every(s=>s.battlePortrait.source.file.includes("Free/")),true)});

test("all eleven playable and recruitable characters have the exact source-matched rear pose adaptation",()=>{const ids=["GARIO","LUCI",...Array.from({length:9},(_,i)=>"H"+String(i+1).padStart(2,"0"))];assert.deepEqual(Object.keys(ART.battleBacks).sort(),ids.sort());for(const id of ids){const ref=ART.battleBacks[id];assert.equal(ref.frameW,88);assert.equal(ref.frameH,82);assert.deepEqual(ref.source.originalNorth,ART.sprites[id].directions.north.idle.source);assert.deepEqual(ref.source.originalEast,ART.sprites[id].directions.east.idle.source);assert.match(ref.source.adaptation,/active three-quarter rear pose/);assert.notEqual(ref.src,ART.sprites[id].battlePortrait?.src);assert.equal(ref.source.originalNorth.transform.mirrorEach16pxFrame,false)}});

// Verify the exact four official upper portraits are pixel-for-pixel retained
// in the new full-figure atlas (including transparent RGBA), not redrawn.
function rgbaPng(src){
 const b=fs.readFileSync(new URL('../'+src,import.meta.url)),w=b.readUInt32BE(16),h=b.readUInt32BE(20);assert.equal(b[24],8);assert.equal(b[25],6);assert.equal(b[28],0);
 const chunks=[];for(let i=8;i<b.length;){const n=b.readUInt32BE(i),type=b.toString('ascii',i+4,i+8);if(type==='IDAT')chunks.push(b.subarray(i+8,i+8+n));i+=n+12}
 const packed=inflateSync(Buffer.concat(chunks)),stride=w*4,rgba=Buffer.alloc(stride*h);let input=0;
 const paeth=(a,b,c)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c};
 for(let y=0;y<h;y++){const filter=packed[input++];for(let x=0;x<stride;x++){const i=y*stride+x,a=x>=4?rgba[i-4]:0,up=y?rgba[i-stride]:0,c=y&&x>=4?rgba[i-stride-4]:0;const f=filter===0?0:filter===1?a:filter===2?up:filter===3?Math.floor((a+up)/2):paeth(a,up,c);rgba[i]=(packed[input++]+f)&255}}
 return {w,h,rgba};
}
test('all 111 actors have head-to-feet matching front figures; official four uppers retain exact source RGBA',()=>{
 assert.deepEqual(Object.keys(ART.battleFronts).sort(),Object.keys(ART.sprites).sort());
 const native=rgbaPng('art/atlases/pixel-nook-characters.png'),derived=rgbaPng('art/atlases/pixel-nook-battle-fronts.png'),exact=new Set(),variants=new Set();
 for(const [id,ref] of Object.entries(ART.battleFronts)){
  const sprite=ART.sprites[id];assert.equal(ref.src,'art/atlases/pixel-nook-battle-fronts.png');assert(ref.frameH>=150&&ref.frameW<ref.frameH,id+' complete standing figure');assert.deepEqual(ref.source.originalSouth,sprite.directions.south.idle.source);variants.add(ref.x+','+ref.y);
  if(sprite.battlePortrait){assert.equal(ref.artKind,'native-extended-full');assert.deepEqual(ref.source.originalFront,sprite.battlePortrait.source);assert(ref.source.upperPlacement.exactNativeUpper);if(!exact.has(sprite.battlePortrait.source.file)){exact.add(sprite.battlePortrait.source.file);const p=sprite.battlePortrait,u=ref.source.upperPlacement;assert.equal(p.w,u.width);assert.equal(p.h,u.height);for(let y=0;y<p.h;y++){const a=((p.y+y)*native.w+p.x)*4,b=((ref.y+u.y+y)*derived.w+ref.x+u.x)*4;assert.deepEqual(native.rgba.subarray(a,a+p.w*4),derived.rgba.subarray(b,b+p.w*4),id+' exact native upper row '+y)}}}else{assert.equal(ref.artKind,'derived-full');assert.equal(ref.source.originalFront,null);assert.match(ref.source.adaptation,/head-to-feet/)}
 }
 assert.equal(exact.size,4);assert.equal(variants.size,13);
 const title=JSON.parse(fs.readFileSync(new URL('../art/pixel-nook-title-couple-credits.json',import.meta.url),'utf8'));assert.deepEqual(title.sourceRefs.GARIO,ART.sprites.GARIO.battlePortrait.source);assert.deepEqual(title.sourceRefs.LUCI,ART.sprites.LUCI.battlePortrait.source);
});

test('boot wordmark is a 160-pixel original asset, and source face regions retain exact native pixels',()=>{
 const mark=rgbaPng('art/atlases/pokey-logo-a.png'),title=rgbaPng('art/atlases/pixel-nook-title-couple.png'),native=rgbaPng('art/atlases/pixel-nook-characters.png');assert.equal(mark.w,160);assert.equal(mark.h,43);assert.equal(title.w,160);assert.equal(title.h,116);
 for(const [id,ox,oy] of [['GARIO',0,0],['LUCI',81,10]]){const p=ART.sprites[id].battlePortrait;for(let y=0;y<60;y++)for(let x=0;x<p.w;x++){const at=((p.y+y)*native.w+p.x+x)*4;const to=((oy+y)*title.w+ox+x)*4;if(native.rgba[at+3]===255&&ox+x<160&&!(id==='GARIO'&&ox+x>=81&&y>=10))assert.deepEqual(native.rgba.subarray(at,at+4),title.rgba.subarray(to,to+4),id+' face row '+y)}}
});

test('creator preview row corrections exclude ambiguous and child art; row5 exact licensed native frame remains matched',()=>{
 const variants=Object.values(ART.sprites);assert(!variants.some(v=>[2,17,18,19].includes(v.variant)));
 assert.equal(variants.filter(v=>v.variant===5).length,7);
 for(const [id,row,label] of [['C001',8,'Punk with sunglasses'],['C005',9,'Farmer'],['C011',15,'Fedora detective'],['C012',5,'Apron cook']]){
  assert.equal(ART.sprites[id].variant,row);assert.equal(ART.sprites[id].nativeAdultSource,label);
  assert.deepEqual(ART.battleFronts[id].source.originalSouth,ART.sprites[id].directions.south.idle.source);
 }
 const ref=ART.sprites.C012.directions.south.idle;assert.deepEqual(ref.source.crop,[0,80,16,16]);const atlas=rgbaPng(ref.src),rows=[];
 for(let y=0;y<16;y++){const start=((ref.y+y)*atlas.w+ref.x)*4;rows.push(atlas.rgba.subarray(start,start+64))}
 assert.equal(createHash('sha256').update(Buffer.concat(rows)).digest('hex'),'d083237b3fde05c612addbbd25ba8748ce874cfe8a6260c4a1e7b97457c6658e');
});
