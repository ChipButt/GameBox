import test from 'node:test';
import assert from 'node:assert/strict';
import {WORLD,LEGACY_LAYOUT,QUESTS,makeQuestState,tileWalkable,npcOccupant} from '../data/world.js';
import {PIXEL_NOOK_WORLD_ART as ART} from '../data/pixel-nook-world-art.js';
import {PIXEL_NOOK_OUTDOORS as OUT} from '../data/pixel-nook-outdoors.js';
const solid=new Set(['w','f','t','r','o','a','c','l','x']), D=[[1,0],[-1,0],[0,1],[0,-1]];
function fullyOpen(){const s=makeQuestState();s.completed=Object.keys(QUESTS);s.badges=['E01','E02','E03','E04','E05','E06','E07','E08'];s.flags={C08:true,L01:true,L02:true,L03:true,postgame:true,gardenShortcut:true,vaultShortcut:true,cryptShortcut:true,watchmansGateOpen:true};s.visit={phase:'active'};return s;}
test('all 30 outdoor layouts keep exact dimensions, fixed characters, quest positions, spawn and portal identity',()=>{assert.equal(Object.keys(OUT).length,30);let relocated=0;
 for(const [id,layout]of Object.entries(OUT)){const m=WORLD[id],old=LEGACY_LAYOUT[id];assert.equal(m.width,old.width);assert.equal(m.height,old.height);assert.deepEqual(m.spawn,old.spawn);assert.deepEqual(m.npcs.map(n=>({id:n.id,x:n.x,y:n.y})),old.npcs);assert.deepEqual(m.objects.map(n=>({id:n.id,x:n.x,y:n.y})),old.objects);
  for(const p of m.portals){let prev=old.portals.find(q=>q.id===p.id);assert.ok(prev);assert.equal(prev.to,p.to);assert.equal(prev.label,p.label);assert.deepEqual(prev.gate,p.gate);if(prev.x!==p.x||prev.y!==p.y)relocated++;const back=WORLD[p.to].portals.find(q=>q.to===m.id);assert.equal(p.xTo,back.x);assert.equal(p.yTo,back.y);assert.equal(back.xTo,p.x);assert.equal(back.yTo,p.y);}}
 assert.equal(relocated,42);
});
test('each native building uses its actual front entrance and full solid footprint; cave rooms are cut into walls',()=>{
 let count=0,doorCount=0,roomDoorCount=0;const caveException=new Set(['O15','O19','O20','O21','O22']);
 for(const [id,layout]of Object.entries(OUT)){const m=WORLD[id],seen=new Set();for(const p of m.nativeScenes||[]){const ref=ART.scenery[p.theme]?.find(r=>r.id===p.refId);assert.ok(ref,id+' '+p.refId);assert.equal(ref.source.creator,'The Pixel Nook');count++;
  for(let yy=p.y;yy<p.y+ref.footprintY;yy++)for(let xx=p.x;xx<p.x+ref.footprintX;xx++){assert.ok(solid.has(m.tiles[yy]?.[xx]),id+' motif over walkable '+xx+','+yy);const k=xx+','+yy;assert.ok(!seen.has(k),id+' motif overlap');seen.add(k);}
  if(ref.doorOffset){doorCount++;const portal=m.portals.find(o=>o.id===p.portalId);assert.ok(portal,id+' false doorway');assert.equal(portal.x,p.x+ref.doorOffset.x);assert.equal(portal.y,p.y+ref.doorOffset.y+1);}
  if(['O19','O20','O21','O22','O26','O27','O28','O29','O30'].includes(id))assert.ok(!/truck|forklift|container|car/i.test(ref.id),id+' vehicle in inappropriate district');
 }
 for(const p of m.portals.filter(p=>p.to.startsWith('I'))){roomDoorCount++;if(!caveException.has(id))assert.ok(m.nativeScenes.some(s=>s.portalId===p.id),id+' missing real building '+p.id);}
 }
 assert.equal(doorCount,35);assert.equal(roomDoorCount,42);assert.ok(count>100);
 const square=WORLD.O01;assert.ok(square.nativeScenes.some(p=>p.refId==='hotel'&&p.portalId==='O01>I104'));assert.ok(square.nativeScenes.some(p=>p.refId==='smallApartment'&&p.portalId==='O01>I101'));
});
test('all fixed outdoor actors, puzzle objects, and relocated doors remain reachable with npc collision',()=>{const s=fullyOpen();for(const id of Object.keys(OUT)){const m=WORLD[id],path=[m.spawn],seen=new Set([m.spawn.x+','+m.spawn.y]);while(path.length){const p=path.shift();for(const [dx,dy]of D){const x=p.x+dx,y=p.y+dy,k=x+','+y;if(!seen.has(k)&&tileWalkable(m,x,y,s)&&!npcOccupant(m,x,y)){seen.add(k);path.push({x,y});}}}
 for(const p of [...m.npcs,...m.objects,...m.portals])assert.ok([[0,0],...D].some(([dx,dy])=>seen.has((p.x+dx)+','+(p.y+dy))),id+' unreachable '+p.id);
}});

