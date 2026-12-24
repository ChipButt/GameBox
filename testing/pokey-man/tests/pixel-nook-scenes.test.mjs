import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {WORLD} from '../data/world.js';
import {PIXEL_NOOK_WORLD_ART as ART} from '../data/pixel-nook-world-art.js';
import {PIXEL_NOOK_SCENES as SCENES} from '../data/pixel-nook-scenes.js';
const solid=new Set(['w','f','t','r','o','a','c','l','x']);
test('every existing world and quest coordinate remains the exact pre-art-migration geometry',()=>{
 const data=Object.values(WORLD).map(m=>({id:m.id,width:m.width,height:m.height,tiles:m.tiles,spawn:m.spawn,portals:m.portals.map(p=>[p.id,p.x,p.y,p.to,p.xTo,p.yTo,p.gate,p.arrivalDir]),npcs:m.npcs.map(n=>[n.id,n.x,n.y]),objects:m.objects.map(n=>[n.id,n.x,n.y])}));
 assert.equal(createHash('sha256').update(JSON.stringify(data)).digest('hex'),'8f3cceb303ffc10efaa76e4d29ae9eccaffab3be32b65b3dc54b5d238b4d848e');
 assert.equal(Object.keys(WORLD).length,83);
});
test('all 83 Native Pixel Nook maps have whole authorized motifs, no critical overlap or false doors',()=>{
 assert.deepEqual(Object.keys(SCENES).sort(),Object.keys(WORLD).sort());let total=0,doors=0;
 for(const [mapId,places] of Object.entries(SCENES)){
  assert.ok(places.length, mapId+' needs at least one scene motif');const m=WORLD[mapId],reserved=new Set([m.spawn,...m.portals,...m.npcs,...m.objects].map(p=>p.x+','+p.y)),used=new Set(),allowed=new Set();
  for(const z of m.sceneryZones)for(let y=0;y<z.height;y++)for(let x=0;x<z.width;x++)if(z.mask[y]?.[x]==='1')allowed.add((z.x+x)+','+(z.y+y));
  for(const p of places){total++;const ref=ART.scenery[p.theme]?.find(r=>r.id===p.refId);assert.ok(ref,mapId+' '+p.refId);assert.equal(ref.source?.creator,'The Pixel Nook');assert.ok(ref.src.includes('pixel-nook-world'));assert.equal(ref.footprintX,Math.ceil(ref.w/16));assert.equal(ref.footprintY,Math.ceil(ref.h/16));
   for(let y=p.y;y<p.y+ref.footprintY;y++)for(let x=p.x;x<p.x+ref.footprintX;x++){const k=x+','+y;assert.ok(allowed.has(k),mapId+' outside blocked scene '+k);assert.ok(solid.has(m.tiles[y]?.[x]),mapId+' walkable '+k);assert.ok(!reserved.has(k),mapId+' reserved '+k);assert.ok(!used.has(k),mapId+' duplicate '+k);used.add(k);}
   if(ref.doorOffset){doors++;const door=m.portals.find(o=>o.id===p.portalId);assert.ok(door&&door.to.startsWith('I'),mapId+' false native door');assert.equal(door.x,p.x+ref.doorOffset.x);assert.equal(door.y,p.y+ref.doorOffset.y+1);}
  }
 }
 assert.equal(total,674);assert.equal(doors,2);
 const study=SCENES.I105;assert.ok(study.some(p=>p.refId==='desk'));assert.ok(study.some(p=>p.refId==='window'));assert.ok(study.some(p=>p.refId==='bookcase'));
 const square=SCENES.O01;assert.ok(square.some(p=>p.portalId==='O01>I104'));assert.ok(square.some(p=>p.portalId==='O01>I101'));
});

