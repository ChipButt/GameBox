import {W,H,OFFSET,WORLDS,TITLES,STORY_LINES,levelSpec,hint} from './gario-engine.mjs';
const images={};const encoded={"a":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAj0lEQVR42mM0SDL4z0ABYIn2uk+JfgYmBgoBEwMDA8PSbYoYEshi+OSZGBgYGKK97mNoQPYaPnnG7jX8/9FNxRUu2ORRDCArDFp6cEu29EAwPnkmGAObJDY2uhiTopYiTg2KWooMhOQZYSnx/jXUgINphAFc8kzYNKBrxifPSGleYEJ3JrpTCclTnBco9gIAB/pFj06AGR0AAAAASUVORK5CYII=","b":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAeklEQVR42mM0SDL4z0ABYIn2uk+JfgYmBgrBwBvAyG/B/5+BgYGhpoQ0jS09UANgsXD/2n2iDWnpYWBQ1FJENQBmCD7XwGyFacYwAN0gdICsEZ4OiFVIVCzcv3Yfp+245JmwORubIbjkqZeQkP2NLQxwyTNSmhsp9gIA9vExeaoWauAAAAAASUVORK5CYII=","c":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAZUlEQVR42mM0SDL4z0ABYIn2uk+JfgYmZM7SbYoMS7cp4lSMTZ6xew3/f6q5gGIDWnogGBfAJk+xCxj5LagYBopaigyKWrhjAZs8I8UJCca4f+0+hm3IAJc85YFIqReom5AGxAAA65ccYQSBblYAAAAASUVORK5CYII=","block":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAuElEQVR42qVTuxHFIAwTHH1mcMsEmYEVsgZlypSskRUYhdajvFdwvoTwK3Cns+WzJVtt+/bDQhgAOH0GVwDI0pDAiYt6806eHrjCU/CNK6DKaUmUTeZkqdFAHnvUpEWWVXWPJLhFfmNda/BgslSI2tLAfHeVJmQJh2MAwB2pUL8ScfkO2moz7pjHPxwDbmBjb0dODE48tFiPrDp93x0JJb8wsmp6SDNy704qEcW+O7YVJ1v/ilp95z/mYV8IswxlDQAAAABJRU5ErkJggg==","enemy":"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABwElEQVR42rVXvZnDIAwV/hiAFWjTpfQKWSHlreAypUuvcGVWyAou07llBTbgikQ+WeZXTtTEsQE9PT2BUCEESJnpTfpj2pSfff1gCuD8cwYAALe4AABgT7bZu1scvOeq2Pfn73PzX0cWCNTx9eLW5/ujDAjnYhAAoHKBdDnnR8yeLIIJyErMdOoDjbw2+hSQNxsqy4Dpzceiz4AA05u4CL8JgAl0UyU6p+QasR1Nhy4ouVhuUjBFEVIHt+H1O07bMf/vnRgI1QAAQHjTtC6ONk6we8cNAaaAYFB+9ioJgEfHS5CnxZ7srmQ5U2y8orvhmgI/ezC9URSE1Ch4DoYH0MXSkqIuJsqaiiHrquxWXHPI3IayFlpsA6B0jFLHtSBKlbFjoARinPIiy5mf/W59fURgH09ByWjk/FnKim6JnDvi+R0n18xQJ6GfNBs7wbUy0ZwCdHy9uN0OKAHRtdBPnX9bhAqjuD+sqB3D+W5xyQ5ZVIY1/SGeqM33AnYpWY9nEklzC3YbXmymNriukHvlFtdy4GT3jiYGcle1WiZiTagYAGmnm/sF2gGJRYhRIBDOgjRNWprbI7oQ74QlOiXj/wCmXvI4qClNFAAAAABJRU5ErkJggg==","idle":"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACT0lEQVR42sVXu7HbMBBcaF4BaAEpO1ALTp3ZJThlyBAh0leCnDlVC+qAKVpAB3BA3OPxePjQMx4hIQUCuMXe3kcm54x3jhvePN4O4ONfN9q7Jd+Z9Eq9ddU15qoGwh8LH5CD337PC7DMMNpaH5Dd5BDXWAX60bkdACC9krF3S+/wobyX8+bvST3DTY6fMcaA3AgAcY0cRA5+N15uivRKRjuj3P7wvSpC2vjzWzwscpM7sQIAj6dr3pyMa6xWo4CMSxBlnG7/eDos82aAjMQ1Hoy3xsEFnAF5u5EDl1lnp+UGVYQateQKfqibHH792IHNy3HNSEhKACauURXhMgOP59ldKW0iJAZ8qDNVQjIDe9hqDJiyCJo+NHY49fxd5IR+JkyvhBJqhlMe15hrbpHzXLzHb3E8E1LS4eqX/qebWrv7XzIgv1FW5GJURSizFgc0Gl7/pRiRcX5Luh0AyBxB34Lf3jXwNy1UtKxFm6kIaaLjYPgQ86bKgL3brypn7zaTr0odyCMJiKuez5coqCcibpyXXmbE+ICh2q0ZHypGXyJMlFROBs281GNaY6SAMUpk6SJMqdOQ+I3GecFwJ9MCfCkK3OTw+XtLTDIv9PZdbkprqLVa4SbXNFJL7RKAoXAhEUkdkHHZM9CTgBCYHrBDKuZhJsOK2OC9gnxKV7BmFK3uWQWgtWU+7L6sVcVeFtVC8VYpx00DV40Pt2RUeFjjgJ7aez7uMcBdoB7cUvDVMdwTssYEbnKm0ZzKFtxoc/y8y3/Nahs5CP7vqRg7zdXGX/eWkB68uN6LAAAAAElFTkSuQmCC","walk":"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACVElEQVR42sVXu7XbMAy99HkDcAW02sArpE2XjJBWpUqWbDOC06X1Ct5ALVfgBkwh4gmCQInKSY7ZiOYPFxdfu1IK3jluePN4O4CPv73o755t5/Irn51rnnFXfSD+9ggRJYbl9zgB0whnnQ0RhQZCmlMT6MeJdgCA/MrO3z3PEWKd1/fGr9l8gwaSb/QxoC8CQJqTBFFiWIVXTZFf2VlvVO03+00n5Ivfv6TNIRpoxwoAPJ50qDkLt1htRgEL1yDq2Gn/eBKmcRHAQtKcNsKPxsYEkgGtXc+D02izc2QG0wktatkU8lEaCD++rcDGaXumJyQ1AJfmZDrhNAKP595cOS9OyAyE2GaqhmQB1rC1GHD1ECz/sNiR1Mu5ygnnmTC/MmqoOUl5mlNpmUWvS+fd7qX+TMhJR3q/tj9r6v1qf82A3uOsKJ3RdEKdtSSg3vD6L8WIhUstWTsA0DmC92JY5hb4mxUqVtbiy1yELKeTYORQ667JgL/7zyrn776wrWodKD0JSHq9XK9R0E5EUrgsvUKICxFdtdsS3lWMPp0wc1LZCXTj1I5pi5EKxhmRZTthzicNSVhoHCd0dzJHgC9FAQ2En7+WxKTzwtm9y01pC7VVK2igQyGt1K4BOA4XdiLtByxc9wz8ZSAM5gzYJhVzu2WFFbMhewX91aYQzSiOumcJoMjLuiMKcbVlqyqeZVErFG+Ncnwo4Krwy7WABnJpTiXMEPa0vf3Mxt09oU4Ushf4V9p294SiMQEN5A6aU92CO2tNvnf5r1nrogQh/z1VYbu11vgDErqJNVFClQwAAAAASUVORK5CYII=","jump":"iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACX0lEQVR42sVXvXXjMAz+4OcBuIJab+AV0l53N8K1KlWq5AjXpkybLrU3UMsVuAGvCKFAIEBTaYL3/GyTIvHhw6+olIKflOvog+EedqT5kUnvx7dw+D//ys05AJQf+XsAACCuQM4tmHAP0BfzM9NtQtqSeydZLlCodyUACoNgWWNrWbiHMt0mANDKGwYulvLpNkF+KqADqNf3TwXLDMi9jnJTLpbyPy/Hg3yhFgki3ENh5tKWhpSbDLByDcITBjEimv4mBiQD+uIRi6o7GmB81sqe6xmrpCvSljDdJvz9/QVsXnx3ieA+BKIGQGlLRV+StoRlBl7fW3flvGcClhlYo89UTckCgLoMsHVWfFjsSOrlbykMsuuC/MgI90AAiva55xa9LoP3uJdOlWKSPq+0NS4BsMfAvNTNl6/nmr0RAJUFN/L1mrxcV0nei6sP4uLlq/xo5Z6fPSW8bhnU9AK2Xtd2z8pREUF4SENdinerGYhXQJ4pc6KeRoOw6fPLDFojhqYX7aI1fp7nGeFpO/aGjGpV6cWBxUYFb/aC68BhHaBkzQwdoeGRjIcOGSyahX8f4Wz8lTX6IDQDJa576pT4Fshqp3LoGOmUvQZ1lanGynsuOKvgGTi7EOV21LJGrp6wYtEBxwD0iowe2c5OT996L5C5L6cl/a3p1uO454q9DnAMMANyyOD/TL03FzxziVVRpQuImwYHnxeAZ5V3i4RgoFvlvInmrL7ei0nxLOS3n3oB6RTUWWGtnQlCSlsq63ZoLsQMVKZIgxZlt5wpxYcg1AeMF06z1FarSUS6tWbe+R/Rg4nukpupJQAAAABJRU5ErkJggg=="};
export function loadSprites(){for(const [key,b64] of Object.entries(encoded)){const im=new Image();im.src='data:image/png;base64,'+b64;images[key]=im}}
const palettes=[['#dce8aa','#95ba79','#52794f','#315741'],['#bcc3af','#839b80','#527263','#2d4944'],['#e8ded1','#a7b6b2','#69938f','#3d686d'],['#c8bfb2','#948b96','#766474','#4b4057'],['#e9e0a5','#c1cc83','#809964','#50674d']];
const box=(g,x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)};
function art(g,key,x,y,w,h){const im=images[key];if(im?.complete&&im.naturalWidth){g.imageSmoothingEnabled=false;g.drawImage(im,Math.round(x),Math.round(y),w,h);return true}return false}
function text(g,t,x,y,color='#173a31',size=10,align='left'){g.fillStyle=color;g.font='bold '+size+'px monospace';g.textAlign=align;g.fillText(t,Math.round(x),Math.round(y));g.textAlign='left'}
function heart(g,x,y,col='#352e35'){box(g,x-5,y-4,4,4,col);box(g,x+1,y-4,4,4,col);box(g,x-6,y,12,4,col);box(g,x-4,y+4,8,2,col);box(g,x-2,y+6,4,2,col)}
function pixelCat(g,x,y,boss=false){
 const dark='#263b35',fur=boss?'#8a6549':'#bf9a56';box(g,x-7,y-11,14,14,fur);box(g,x-8,y-14,4,7,dark);box(g,x+4,y-14,4,7,dark);box(g,x-8,y-8,16,8,fur);box(g,x-4,y-7,2,3,dark);box(g,x+3,y-7,2,3,dark);box(g,x-1,y-3,2,2,dark);box(g,x-5,y+3,3,4,dark);box(g,x+3,y+3,3,4,dark);box(g,x+7,y-1,6,3,dark);box(g,x+12,y-5,3,5,dark);
 if(boss){box(g,x-10,y-18,20,4,'#d7af48');box(g,x-10,y-22,4,4,'#d7af48');box(g,x-2,y-23,4,5,'#d7af48');box(g,x+6,y-22,4,4,'#d7af48')}
}
function pixelChicken(g,x,y){
 box(g,x-9,y-5,15,11,'#efe1b3');box(g,x+2,y-12,9,9,'#efe1b3');box(g,x+3,y-14,5,3,'#a0453e');box(g,x+11,y-7,4,3,'#c38b38');box(g,x+7,y-10,2,2,'#243e34');box(g,x-10,y-8,4,5,'#8b6c49');box(g,x-6,y+6,2,4,'#b18e37');box(g,x+1,y+6,2,4,'#b18e37')
}
const luciPixels=[
 '.......DDDDDDD.......',
 '.....DDHHHHHHHDD.....',
 '....DHHHLLHHHHHHD....',
 '...DHHHHHHHHHHHHHD...',
 '...DHHDDSSSSSDHHHD...',
 '...DHHSSSSSSSSD HHD...'.replace(' ',''),
 '...DHSSDSSSDSSHHHD...',
 '...DHSSSSSSSSSHHHD...',
 '....DHSSSSSDSSHHHD...',
 '....DHHSSSSSSHHHD....',
 '.....DDHSSSHHDD......',
 '......DDPPPD D.......'.replace(' ',''),
 '.....DPPPPPPPD.......',
 '....DPSPPPPPSPD......',
 '...DSSPPPPP PSSD.....'.replace(' ',''),
 '...DSSPPPPPPSSD......',
 '....DPPPPPPPPD.......',
 '....DPPPPPPPPD.......',
 '...DPPPLPLPPPPD......',
 '...DDPPPPPPPDDD......',
 '.....DDDDD DD........'.replace(' ',''),
 '......DSSD SSD.......'.replace(' ',''),
 '......DSSD SSD.......'.replace(' ',''),
 '.....DDDDD DDD.......'.replace(' ',''),
 '.....DDDD..DDD.......'
];
function luci(g,x,y,face,frame=0){
 const colors={D:'#253e34',H:'#745439',L:'#c5a66d',S:'#f0d6b4',P:'#9a5076'};
 g.save();g.translate(Math.round(x+8),Math.round(y+24));g.scale(face,1);
 const size=1.3;for(let row=0;row<luciPixels.length;row++)for(let col=0;col<luciPixels[row].length;col++){
  const k=luciPixels[row][col];if(!colors[k])continue;const x0=(col-10.5)*size+(row>=21&&frame===1?(col<10?-1:1):0),y0=(row-25)*size+(row>=22&&frame===2?-2:0);
  box(g,x0,y0,size+0.22,size+0.22,colors[k]);
 }g.restore();
}
function wrap(g,line,x,y,max=34,size=11,color='#e9efcd'){let words=line.split(' '),out='',row=0;for(const w of words){if((out+' '+w).trim().length>max){text(g,out,x,y+row*size*1.45,color,size,'center');out=w;row++}else out=(out+' '+w).trim()}if(out)text(g,out,x,y+row*size*1.45,color,size,'center');return row+1}
export function drawGame(canvas,s){
 const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;const pal=palettes[Math.floor((s?.level??0)/3)],c=pal[3],cam=s?.cam??0;
 box(g,0,0,W,H,pal[0]);if(!s){text(g,'SUPER GARIO',W/2,130,c,20,'center');heart(g,W/2,155,c);text(g,'ONE SUMMIT. TWO HEROES.',W/2,174,c,10,'center');return}
 const d=levelSpec(s.level,s.mode),ground=240+OFFSET;
 for(let i=0;i<10;i++){const x=((i*76-cam*.22)%760+760)%760-80;box(g,x,210-(i%3)*18,65,120,pal[1]);box(g,x+13,195-(i%3)*18,39,30,pal[1]);box(g,x+24,184-(i%3)*18,14,16,pal[1]);}
 for(let i=0;i<12;i++){const x=((i*45-cam*.45)%540+540)%540-45;box(g,x,ground-54-(i%3)*7,5,54+(i%3)*7,pal[2]);box(g,x-11,ground-63-(i%3)*7,27,20,pal[2]);}
 for(const p of d.plats){const x=p.x-cam,y=p.y+OFFSET;if(x+p.w<0||x>W)continue;box(g,x,y,p.w,p.h,c);g.save();g.beginPath();g.rect(x,y,p.w,p.h);g.clip();
 for(let i=0;i<p.w;i+=16){const key=p.h===12?'block':['a','b','c'][Math.floor(s.level/3)%3];art(g,key,x+i,y,16,16);if(p.h>16)art(g,'block',x+i,y+16,16,16)}g.restore();box(g,x,y,p.w,2,pal[1])}
 d.coins.forEach((p,i)=>{if(s.coins[i])heart(g,p.x-cam,p.y+OFFSET,'#a14763')});
 d.foes.forEach((p,i)=>{const f=s.foes[i];if(!f.on)return;const x=f.x-cam,y=p.y+OFFSET;if(p.kind==='chicken')pixelChicken(g,x,y);else pixelCat(g,x,y,p.kind==='guard')});
 if(d.challenge){const ch=d.challenge,open=s.challenge.open,hold=s.challenge.hold;for(const [x,label] of [[ch.plateA,'1'],[ch.plateB,'2']]){if(ch.type==='single'&&label==='1')continue;box(g,x-cam-12,ground-4,24,4,open?'#497746':'#a67342');text(g,label,x-cam,ground-12,c,8,'center')}
 if(!open){box(g,ch.gate-cam-3,ground-58,8,58,c);for(let y=ground-55;y<ground;y+=12)box(g,ch.gate-cam-9,y,20,4,'#715249');text(g,hold>0?'HOLD':'LOCK',ch.gate-cam,ground-63,c,8,'center')}else{text(g,'OPEN',ch.gate-cam,ground-11,c,8,'center')}}
 box(g,d.goal-cam,ground-47,3,47,c);box(g,d.goal-cam+3,ground-47,26,16,'#8f4962');text(g,'★',d.goal-cam+15,ground-35,'#f5e3a0',12,'center');
 for(const p of s.players){if(p.inv&&p.inv%8>=4)continue;let x=p.x-cam,y=p.y+OFFSET;if(p.name==='Gario'){g.save();g.translate(Math.round(x+8),Math.round(y+24));g.scale(p.face,1);if(!art(g,!p.ground?'jump':Math.floor(s.tick/8)%2?'walk':'idle',-16,-32,32,32))box(g,-8,-24,16,24,c);g.restore()}else luci(g,x,y,p.face,!p.ground?2:Math.floor(s.tick/9)%2);
 text(g,p.name.toUpperCase(),x+8,y-7,c,8,'center')}
 box(g,0,0,W,46,c);text(g,'STAGE '+(s.level+1)+'/15',7,13,'#f3e8bb',10);text(g,WORLDS[Math.floor(s.level/3)],W/2,27,'#f3e8bb',10,'center');text(g,String(s.score).padStart(5,'0'),W-8,13,'#f3e8bb',10,'right');
 for(let i=0;i<s.players.length;i++){const p=s.players[i],x=i===0?9:W-78;text(g,p.name,x,40,'#f3e8bb',9);for(let n=0;n<p.hp;n++)heart(g,x+43+n*10,35,'#e9d6a2')}
 if(s.phase==='finale'){
  const t=(s.tick-s.endingTick)/60;box(g,0,0,W,H,pal[0]);if(t<4){for(let i=0;i<26;i++){const x=W/2+Math.sin(i*9)*t*31,y=105-Math.abs(Math.cos(i*7))*t*22+t*t*4;box(g,x,y,5,5,c)}box(g,0,H-Math.max(0,t-1)*50,W,H,'#93ae79');text(g,'THE GRAND FINALE',W/2,63,c,14,'center')}else{box(g,22,92,276,150,c);wrap(g,'MISSION COMPLETE!',W/2,128,30,18);wrap(g,s.mode==='coop'?'Two climbers. One summit.':'One hero. One summit.',W/2,163,29,12);text(g,'PRESS START TO PLAY AGAIN',W/2,215,'#f3e8bb',9,'center')}return;
 }
 if(s.phase!=='play'){box(g,15,90,290,150,c);text(g,s.phase==='story'?TITLES[s.level]:s.phase==='lost'?'TRY AGAIN!':'STAGE COMPLETE',W/2,116,'#f3e8bb',13,'center');if(s.phase==='story')wrap(g,STORY_LINES[s.level],W/2,136,35,10);wrap(g,s.phase==='story'?hint(s):s.phase==='lost'?'Try the stage again. Stay close and watch the gaps.':'On to the next adventure!',W/2,s.phase==='story'?169:143,35,10);text(g,s.phase==='stage-complete'?'PRESS START FOR NEXT STAGE':'PRESS START',W/2,212,'#f3e8bb',10,'center')}
}
