import {W,H,VIEW,OFFSET,WORLDS,TITLES,STORY_LINES,levelSpec,hint,hazardActive} from './gario-engine.mjs';
// The original CC0 Mini Gameboy terrain PNGs are retained as texture sources.
// Heroes, cats, chickens, scenery and remaining terrain are original, integer-grid pixel art.
const encoded={"a":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAj0lEQVR42mM0SDL4z0ABYIn2uk+JfgYmBgoBEwMDA8PSbYoYEshi+OSZGBgYGKK97mNoQPYaPnnG7jX8/9FNxRUu2ORRDCArDFp6cEu29EAwPnkmGAObJDY2uhiTopYiTg2KWooMhOQZYSnx/jXUgINphAFc8kzYNKBrxifPSGleYEJ3JrpTCclTnBco9gIAB/pFj06AGR0AAAAASUVORK5CYII=","b":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAeklEQVR42mM0SDL4z0ABYIn2uk+JfgYmBgrBwBvAyG/B/5+BgYGhpoQ0jS09UANgsXD/2n2iDWnpYWBQ1FJENQBmCD7XwGyFacYwAN0gdICsEZ4OiFVIVCzcv3Yfp+245JmwORubIbjkqZeQkP2NLQxwyTNSmhsp9gIA9vExeaoWauAAAAAASUVORK5CYII=","c":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAZUlEQVR42mM0SDL4z0ABYIn2uk+JfgYmZM7SbYoMS7cp4lSMTZ6xew3/f6q5gGIDWnogGBfAJk+xCxj5LagYBopaigyKWrhjAZs8I8UJCca4f+0+hm3IAJc85YFIqReom5AGxAAA65ccYQSBblYAAAAASUVORK5CYII=","block":"iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAuElEQVR42qVTuxHFIAwTHH1mcMsEmYEVsgZlypSskRUYhdajvFdwvoTwK3Cns+WzJVtt+/bDQhgAOH0GVwDI0pDAiYt6806eHrjCU/CNK6DKaUmUTeZkqdFAHnvUpEWWVXWPJLhFfmNda/BgslSI2tLAfHeVJmQJh2MAwB2pUL8ScfkO2moz7pjHPxwDbmBjb0dODE48tFiPrDp93x0JJb8wsmp6SDNy704qEcW+O7YVJ1v/ilp95z/mYV8IswxlDQAAAABJRU5ErkJggg=="};
const images={},tileCache=new Map(),sceneCache=new Map(),levelCache=new Map();
export function loadSprites(){for(const [key,b64] of Object.entries(encoded)){const im=new Image();im.src='data:image/png;base64,'+b64;images[key]=im}}
const P={
 glade:{sky:['#c4e4ec','#e7efc9'],far:'#85ad99',mid:'#4e876f',dark:'#24604f',ink:'#243e3e',rim:'#7fb851',light:'#d1db73',soil:'#9a774d',shade:'#654934',accent:'#d68c52',grass:'#447b47',type:'forest'},
 mushroom:{sky:['#b6d3cb','#f4d9ae'],far:'#93ae92',mid:'#65876e',dark:'#315a48',ink:'#2b403d',rim:'#c56b55',light:'#ffdb9d',soil:'#885b52',shade:'#57453f',accent:'#f0b44e',grass:'#9f5146',type:'mushroom'},
 canopy:{sky:['#acc9ca','#efd8a9'],far:'#819e93',mid:'#4c7a66',dark:'#2d5849',ink:'#293d37',rim:'#8cb463',light:'#cbd87a',soil:'#8e6b42',shade:'#594839',accent:'#d99154',grass:'#456c49',type:'canopy'},
 crystal:{sky:['#203747','#47646b'],far:'#39525a',mid:'#2d4855',dark:'#1b313d',ink:'#172d3a',rim:'#75bdc4',light:'#d1f3da',soil:'#586c74',shade:'#364d58',accent:'#85d1d3',grass:'#387786',type:'crystal'},
 lake:{sky:['#223244','#52666e'],far:'#425866',mid:'#314750',dark:'#192c38',ink:'#192c36',rim:'#9ac6be',light:'#e1e8c5',soil:'#6c7479',shade:'#445661',accent:'#73c0b4',grass:'#548d8a',type:'lake'},
 mine:{sky:['#342e3c','#655a56'],far:'#5c5660',mid:'#3f393f',dark:'#2b2932',ink:'#252734',rim:'#c2a66e',light:'#f0dda1',soil:'#8a7868',shade:'#554b48',accent:'#dca951',grass:'#5d6257',type:'mine'},
 pines:{sky:['#8dc6e0','#e6ece8'],far:'#a9c6d6',mid:'#6b93a6',dark:'#345c70',ink:'#274252',rim:'#dfeced',light:'#f8f4df',soil:'#839fa4',shade:'#577783',accent:'#a7d4e0',grass:'#668b8b',type:'pines'},
 gorge:{sky:['#7eafd0','#e4e7d6'],far:'#95b8c7',mid:'#698e9d',dark:'#365a6b',ink:'#263d4c',rim:'#c6b58a',light:'#f0e1b2',soil:'#8a775e',shade:'#5a5d5c',accent:'#d5a86a',grass:'#8c9ea1',type:'gorge'},
 lava:{sky:['#593e55','#e7a178'],far:'#9c5962',mid:'#79545b',dark:'#493b4c',ink:'#322c3a',rim:'#b87a57',light:'#f8bd6e',soil:'#815a56',shade:'#553c46',accent:'#ff9a4a',grass:'#ad6a53',type:'lava'},
 moat:{sky:['#91bed0','#f5dfb2'],far:'#8cabb3',mid:'#627c85',dark:'#3b5866',ink:'#354854',rim:'#b8bcab',light:'#f1e3bd',soil:'#889499',shade:'#5b6d76',accent:'#b97b57',grass:'#758a83',type:'moat'},
 keep:{sky:['#302f42','#6d5962'],far:'#705868',mid:'#57485a',dark:'#392f42',ink:'#2a2938',rim:'#b9a4a7',light:'#e9d7b7',soil:'#8f7a86',shade:'#5a4c60',accent:'#b95d79',grass:'#807189',type:'keep'},
 towers:{sky:['#77718f','#e8b6a0'],far:'#a89ba6',mid:'#7e768a',dark:'#4a475f',ink:'#333346',rim:'#b7aeb3',light:'#f0d7b3',soil:'#918392',shade:'#5d586d',accent:'#d49366',grass:'#938198',type:'towers'},
 clouds:{sky:['#8ebee3','#f1e2d5'],far:'#a7c6df',mid:'#779cb7',dark:'#557896',ink:'#344c66',rim:'#e9e8dc',light:'#ffffe9',soil:'#a1aabf',shade:'#6f809b',accent:'#da9b80',grass:'#a7c5d6',type:'clouds'},
 stars:{sky:['#352f54','#867da6'],far:'#7979a4',mid:'#585d8b',dark:'#3e4165',ink:'#282d4c',rim:'#b5d3e6',light:'#f9e4ab',soil:'#777ba4',shade:'#505a82',accent:'#e1ad70',grass:'#a9b7d8',type:'stars'},
 summit:{sky:['#a6b3d4','#ffe0ab'],far:'#c2c9d8',mid:'#879fb8',dark:'#536d8e',ink:'#354963',rim:'#f1efd9',light:'#fff8db',soil:'#a2b5bb',shade:'#6d899f',accent:'#d98b67',grass:'#d6deda',type:'summit'}
};
const box=(g,x,y,w,h,c)=>{if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))};
const sat=(x,a,b)=>Math.max(a,Math.min(b,x));
function lerpColor(a,b,t){const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);const rgb=[16,8,0].map(k=>Math.round(((x>>k)&255)*(1-t)+((y>>k)&255)*t).toString(16).padStart(2,'0'));return '#'+rgb.join('')}
function hash(n){return ((Math.imul(n|0,1664525)+1013904223)>>>0)%997}
function text(g,t,x,y,color='#f8edce',size=10,align='left'){g.fillStyle=color;g.font='bold '+size+'px monospace';g.textAlign=align;g.fillText(t,Math.round(x),Math.round(y));g.textAlign='left'}
function heart(g,x,y,c='#b45f68',shine='#ecb69a'){box(g,x-4,y-3,4,3,c);box(g,x+1,y-3,4,3,c);box(g,x-5,y,11,3,c);box(g,x-3,y+3,7,2,c);box(g,x-1,y+5,3,2,c);box(g,x-3,y-2,2,2,shine)}
function gem(g,x,y,c,hi,dark){box(g,x-2,y-7,5,2,hi);box(g,x-5,y-5,11,4,c);box(g,x-6,y-1,13,4,c);box(g,x-4,y+3,9,2,dark);box(g,x-2,y+5,5,2,dark);box(g,x-3,y-4,3,6,hi);box(g,x+2,y-2,3,4,dark)}
function coin(g,x,y,theme){const dark='#634c3d',col='#ddad4f',hi='#fff0a3';box(g,x-2,y-7,5,1,dark);box(g,x-5,y-5,11,2,dark);box(g,x-6,y-3,13,7,dark);box(g,x-4,y+4,9,2,dark);box(g,x-3,y-5,7,11,col);box(g,x-4,y-3,9,7,col);box(g,x-2,y-4,1,7,hi);box(g,x+2,y-3,1,7,'#9c753a');box(g,x,y-3,1,6,'#e9c876')}
function star(g,x,y,c,sz=1){box(g,x-sz*.5,y-sz*2,sz,sz*4,c);box(g,x-sz*2,y-sz*.5,sz*4,sz,c);box(g,x-sz,y-sz,sz*2,sz*2,c)}
function sun(g,x,y,r,c){for(let yy=-r;yy<=r;yy+=2){const half=Math.floor(Math.sqrt(Math.max(0,r*r-yy*yy))/2)*2;box(g,x-half,y+yy,half*2,2,c)}}
function cloud(g,x,y,w,col,shade){const h=Math.max(8,Math.round(w*.27));box(g,x+4,y+h*.28,w-8,h*.68,shade);box(g,x+4,y+h*.22,w-8,h*.6,col);box(g,x+10,y,w*.25,h*.92,col);box(g,x+w*.3,y-4,w*.34,h*.9,col);box(g,x+w*.55,y-1,w*.26,h*.88,col);box(g,x+w-14,y+h*.15,10,h*.68,col);box(g,x+13,y+h*.15,w*.22,3,lerpColor(col,'#ffffff',.22))}
function range(g,w,y,bump,col,seed=1,bands=3){
 for(let x=0;x<w;x+=2){const q=Math.sin((x+seed*33)/67)*.45+Math.sin((x+seed*17)/29)*.24+Math.sin((x+seed*7)/119)*.31;const top=Math.round((y+bump*q)/bands)*bands;box(g,x,top,2,H-top,col)}
}
// Snow ridges, formed by a series of crisp staircase silhouettes, not interpolated vectors.
function ridge(g,baseX,baseY,width,height,body,shadow,snow,seed=0){
 for(let x=0;x<width;x+=2){const u=x/width,peak=.42+(seed%3)*.055;const t=u<peak?u/peak:(1-u)/(1-peak);const top=Math.round((baseY-height*t+(hash(x+seed)%3-1)*2)/2)*2;box(g,baseX+x,top,2,baseY-top,body);
  if(u>peak)box(g,baseX+x,top+7,2,Math.max(0,baseY-top-7),shadow);
  if(t>.63){const len=Math.max(3,Math.floor((height*t-height*.53)/2)*2);box(g,baseX+x,top,2,len,snow)}}
}
function pixelOval(g,x,y,rx,ry,c){for(let yy=-ry;yy<=ry;yy+=1){const half=Math.floor(rx*Math.sqrt(Math.max(0,1-(yy/Math.max(1,ry))**2)));box(g,x-half,y+yy,half*2+1,1,c)}}
function oak(g,x,bottom,scale,p,style=0){
 const unit=scale,cy=bottom-44*unit,body=p.dark,leaf=p.mid,lit=lerpColor(p.mid,p.sky[1],.22),rust=lerpColor(body,p.rim,.24);
 box(g,x-3*unit,cy,7*unit,44*unit,body);box(g,x,cy+8*unit,2*unit,34*unit,rust);
 for(let k=0;k<6;k++){box(g,x-3*unit-k,cy+12*unit-k,4*unit,2*unit,body);box(g,x+3*unit+k,cy+18*unit-k,3*unit,2*unit,body)}
 const lobes=[[-14,-5,12,9],[-8,-13,13,12],[4,-19,12,10],[13,-11,14,11],[-2,1,17,10],[15,1,9,9]];
 for(const [xx,yy,rx,ry] of lobes)pixelOval(g,x+xx*unit,cy+yy*unit,rx*unit,ry*unit,body);
 for(const [xx,yy,rx,ry] of lobes)pixelOval(g,x+xx*unit,cy+(yy-1)*unit,(rx-2)*unit,(ry-3)*unit,leaf);
 for(let i=0;i<6;i++){const v=hash(i+x+style);box(g,x+(v%31-14)*unit,cy+(v%17-14)*unit,3*unit,1*unit,lit)}
 if(style)for(let i=0;i<3;i++){const xx=x+(i-1)*9*unit;box(g,xx,cy+5*unit,2*unit,(10+i*4)*unit,body);box(g,xx+1,cy+12*unit,2*unit,5*unit,leaf)}
}
function pine(g,x,y,size,body,lit,trunk){
 box(g,x-2,y-size*.12,4,size*.15,trunk);for(let i=0;i<3;i++){const top=y-size+(i*size*.22),h=size*.35;for(let yy=0;yy<h;yy+=2){const half=Math.floor(yy*.64/2)*2+1;box(g,x-half,top+yy,half*2,2,body);if(yy<5)box(g,x-half,top+yy,half,1,lit)}}
}
function mushroom(g,x,y,s,cap,under,stem,spot){
 const w=18*s,h=12*s;box(g,x-2*s,y-h,4*s,h,stem);box(g,x-w/2,y-h-5*s,w,5*s,under);box(g,x-w/2+s,y-h-9*s,w-2*s,5*s,cap);box(g,x-w/2+3*s,y-h-12*s,w-6*s,5*s,cap);box(g,x-3*s,y-h-13*s,6*s,3*s,cap);box(g,x-5*s,y-h-10*s,3*s,3*s,spot);box(g,x+3*s,y-h-8*s,3*s,2*s,spot)
}
function crystal(g,x,y,w,h,c,hi,shade){
 for(let yy=0;yy<h;yy+=2){const top=Math.max(2,Math.round(Math.min(w/2,(yy/Math.max(1,h*.3))*w/2)));box(g,x-top,y-h+yy,top*2,2,c);box(g,x,y-h+yy,Math.max(1,top),2,shade);if(yy>3)box(g,x-top+1,y-h+yy,Math.max(1,top*.35),1,hi)}
}
function castle(g,x,y,w,height,p,detail=0){
 const top=y-height,body=p.mid,edge=p.dark;
 box(g,x,top+14,w,height-14,body);box(g,x,top+12,w,4,edge);for(let i=0;i<w;i+=20)box(g,x+i,top,11,12,edge);
 for(let tx=x+11;tx<x+w-8;tx+=35){const hh=detail?25:17,wy=top+36+(hash(tx)%2)*16;box(g,tx-4,wy+3,9,hh,edge);box(g,tx-2,wy,5,5,edge);if(detail){box(g,tx-2,wy+5,5,hh-5,lerpColor(p.accent,p.sky[1],.3));box(g,tx,wy+5,1,hh-5,p.ink)}}
 for(let yy=top+22;yy<y;yy+=14){for(let xx=x+(((yy>>1)&1)*12);xx<x+w;xx+=28){box(g,xx,yy,12,1,lerpColor(body,edge,.5));box(g,xx,yy,1,5,lerpColor(body,edge,.4))}}
}
function caveCeil(g,width,p,seed){
 for(let x=0;x<width;x+=2){const n=Math.sin((x+seed*41)/36)*9+Math.sin((x+seed*21)/12)*5;const base=65+n+hash(x+seed)%6;box(g,x,0,2,base,p.dark);box(g,x,base-3,2,2,p.mid)}
 for(let i=0;i<12;i++){const x=i*83+hash(seed+i)%24,base=57+hash(i+seed)%15,h=15+hash(i*13+seed)%32;for(let yy=0;yy<h;yy+=2){const half=Math.floor(9*(1-yy/h));box(g,x-half,base+yy,half*2,2,p.dark);box(g,x-half,base+yy,2,2,p.mid)}}
}
// Cached opaque sky and two independent transparent parallax strips. Pixel columns and sprites
// create the depth; every named environment has its own actual objects, not one recoloured image.
function getScene(theme){
 if(sceneCache.has(theme))return sceneCache.get(theme);
 const p=P[theme];const sky=document.createElement('canvas');sky.width=W;sky.height=H;const g=sky.getContext('2d');g.imageSmoothingEnabled=false;
 for(let y=0;y<H;y+=6)box(g,0,y,W,6,lerpColor(p.sky[0],p.sky[1],Math.min(1,y/280)));
 if(['stars','summit','towers','lava','pines','glade'].includes(theme)){sun(g,theme==='stars'?245:248,theme==='summit'?110:90,theme==='summit'?33:18,theme==='stars'?'#ebe9d7':lerpColor(p.sky[1],'#fff1bc',.65))}
 if(theme==='stars'){for(let i=0;i<44;i++){const a=hash(i*11+2),x=a%W,y=50+(hash(i*17+13)%142);if(i%8===0)star(g,x,y,p.light,1);else box(g,x,y,1,1,p.far)}}
 const far=document.createElement('canvas');far.width=960;far.height=H;const f=far.getContext('2d');f.imageSmoothingEnabled=false;
 const mid=document.createElement('canvas');mid.width=960;mid.height=H;const m=mid.getContext('2d');m.imageSmoothingEnabled=false;
 if(['forest','mushroom','canopy'].includes(p.type)){
  range(f,960,204,33,p.far,theme==='mushroom'?3:1);range(f,960,238,21,lerpColor(p.far,p.mid,.44),8);
  for(let i=0;i<18;i++)oak(f,i*59-8+hash(i*41)%16,304+hash(i*7)%21,.83+(hash(i*37)%48)/100,p,0);
  for(let i=0;i<10;i++){const x=i*103+15;if(theme==='mushroom'){mushroom(m,x,328,2.4,p.accent,p.ink,'#ab9370',p.light);mushroom(m,x+34,342,1.3,p.rim,p.grass,p.light,p.light)}
   else oak(m,x+(hash(i*7)%19-9),366,theme==='canopy'?2.1+(hash(i*19)%41)/100:1.45+(hash(i*19)%45)/100,{...p,mid:lerpColor(p.mid,p.dark,.44),dark:lerpColor(p.dark,p.ink,.25)},theme==='canopy');}
  if(theme==='canopy'){for(let x=0;x<960;x+=42){const yy=17+hash(x)%18;pixelOval(m,x,yy,30,16,p.dark);pixelOval(m,x-7,yy-4,22,10,p.mid);pixelOval(m,x+7,yy+8,17,9,p.dark);if(x%3===0){box(m,x,yy+12,2,26+hash(x)%28,p.dark);box(m,x-1,yy+28,4,3,p.mid)}}}
  for(let i=0;i<8;i++){const x=i*123+hash(i*31)%48,w=32+hash(i*53)%43;cloud(f,x,65+hash(i*37)%51,w,p.sky[1],p.far)}if(theme==='mushroom'){for(let x=0;x<960;x+=2){const yy=326+Math.round(3*Math.sin(x/27));box(m,x,yy,2,H-yy,p.dark);box(m,x,yy,2,2,p.mid)}}
 }else if(['crystal','lake','mine'].includes(p.type)){
  caveCeil(f,960,p,theme==='crystal'?5:theme==='lake'?7:9);range(f,960,218,52,p.far,4);range(f,960,267,24,p.mid,7);
  for(let i=0;i<15;i++){let x=i*70+16;if(theme==='mine'){box(m,x,91,7,214,p.dark);box(m,x+2,96,2,200,p.soil);box(m,x-13,91,65,5,p.dark);box(m,x-11,94,61,2,p.rim);if(i%2===0){box(m,x+37,120,3,26,p.ink);box(m,x+32,145,13,10,p.ink);box(m,x+34,146,9,6,p.accent)}}else{const ht=62+hash(i*31)%70;for(let j=0;j<ht;j+=2){const half=Math.floor(10*(j/ht));box(m,x-half,328-ht+j,half*2,2,p.dark);box(m,x-half,328-ht+j,2,2,p.mid)}crystal(m,x+21,326,22,34+hash(i*13)%48,p.mid,lerpColor(p.rim,p.sky[1],.35),p.dark);crystal(m,x+34,332,12,22+hash(i*13)%24,p.far,p.accent,p.mid);}}
  if(theme==='lake'){box(m,0,332,960,28,'#33596c');for(let i=0;i<42;i++){box(m,i*24+hash(i)%8,335+hash(i*7)%20,11,1,'#7fa4a5')}}
 }else if(['pines','gorge','lava','summit','clouds','stars'].includes(p.type)){
  for(let i=0;i<7;i++){const x=i*156-60;ridge(f,x,320,200,115+hash(i*17)%62,p.far,lerpColor(p.far,p.mid,.38),theme==='lava'?p.accent:p.sky[1],i)}
  if(theme==='pines'){for(let i=0;i<22;i++)pine(m,i*46+8,340,63+hash(i)%50,p.dark,p.rim,p.soil)}
  else if(theme==='gorge'){for(let i=0;i<6;i++){const x=i*170+30;ridge(m,x,361,112,132,p.mid,p.dark,p.rim,i+3);box(m,x+20,249,72,5,p.dark);box(m,x+35,240,3,50,p.ink);box(m,x+79,240,3,50,p.ink);box(m,x+34,235,49,3,p.rim)}}
  else if(theme==='lava'){for(let i=0;i<5;i++){const x=i*230-45;ridge(m,x,362,220,180,p.mid,p.dark,p.accent,i+3);for(let j=0;j<8;j++){box(m,x+98+(j%3)*4,160+j*4,12-j,3,lerpColor(p.accent,p.mid,j/10))}}}
  else {for(let i=0;i<10;i++)cloud(m,i*102+hash(i)%24,178+(hash(i*9)%134),75+hash(i*13)%55,theme==='stars'?lerpColor(p.mid,p.far,.45):lerpColor(p.sky[1],p.far,.26),p.far);if(theme==='stars')for(let i=0;i<12;i++)star(m,i*80+18,108+hash(i*23)%84,p.light,2);}
  if(theme!=='lava')for(let i=0;i<10;i++)cloud(f,i*103+10,82+(hash(i*41)%58),53,lerpColor(p.sky[1],p.far,.18),p.far);
 }else if(theme==='keep'){
  box(f,0,52,960,H-52,p.dark);for(let y=65;y<H;y+=22)for(let x=(y%44?0:28);x<960;x+=54){box(f,x,y,52,20,p.mid);box(f,x,y,52,1,p.far);box(f,x+1,y+19,50,1,p.ink)}
  for(let i=0;i<8;i++){const x=i*120+20;box(m,x,75,53,135,p.ink);box(m,x+10,65,32,20,p.ink);box(m,x+4,86,45,118,p.far);box(m,x+15,73,22,18,p.far);for(let y=92;y<190;y+=18)for(let col=0;col<3;col++)box(m,x+7+col*14,y,12,15,[p.accent,'#c3907e','#7194ad'][(i+y+col)%3]);box(m,x+24,75,4,129,p.dark);box(m,x+3,143,47,3,p.dark);box(m,x+62,58,17,300,p.dark);box(m,x+63,58,5,300,p.far);box(m,x+57,58,28,8,p.mid)}
 }else {
  range(f,960,233,32,p.far,5);for(let i=0;i<10;i++)castle(f,i*105-25,334,78,112+hash(i)%55,p,0);
  for(let i=0;i<6;i++){const x=i*171+14;castle(m,x,366,124,theme==='towers'?194:143,{...p,mid:lerpColor(p.mid,p.dark,.25)},1);box(m,x+50,366-90,24,90,p.ink);box(m,x+52,366-98,20,8,p.ink)}
  if(theme==='moat'){box(m,0,338,960,22,'#608894');for(let i=0;i<40;i++)box(m,i*24,340+hash(i*31)%18,10,1,'#a9c7c9')}
 }
 const obj={p,sky,far,mid};sceneCache.set(theme,obj);return obj;
}
function drawLayer(g,im,offset){const x=((Math.round(offset)%im.width)+im.width)%im.width;g.drawImage(im,-x,0);if(im.width-x<W)g.drawImage(im,im.width-x,0)}
function paintScene(g,pkg,cam){g.drawImage(pkg.sky,0,0);drawLayer(g,pkg.far,cam*.15);drawLayer(g,pkg.mid,cam*.34)}
const heroBase=[
'......DDDD......','....DDCCC CDD...'.replace(' ',''),'...DCCLLCCCD....','..DCCCCCCCCCD...',
'..DCCCDDDDDDD...','...DHSSSSSD.....','...DHSSSDSSD....','...DHSSSSSSD....',
'....DHSSSDD.....','.....DDDDD......','....DDJJJDD.....','...DJJJJJJJD....',
'..DASJJJJJSAD...','..DASJJJJJSAD...','...DJJLLJJJD....','....DJJJJJD.....',
'....DTTTTTD.....','....DTTTTTD.....','....DTTDTTD.....','....DTTDTTD.....',
'....DTTDTTD.....','....DBBDBBD.....','...DBBBDBBBD....','...DDDDDDDDD....'];
const heroLuci=[
'......DDDD......','....DDHHHHDD....','...DHHLLHHHHD...','..DHHHHHHHHHHD..',
'..DHHCCCCCCHHD..','..DHHSSSSSHHHD..','..DHHSSSDSSHHD..','..DHHSSSSSSHHD..',
'..DDHHSSSDDHHD..','...DDDDDDDDHD...','....DDJJJDD.D...','...DJJJJJJJD....',
'..DASJJJJJSAD...','..DASJJJJJSAD...','...DJJLLJJJD....','....DJJJJJD.....',
'....DTTTTTD.....','....DTTTTTD.....','....DTTDTTD.....','....DTTDTTD.....',
'....DTTDTTD.....','....DBBDBBD.....','...DBBBDBBBD....','...DDDDDDDDD....'];
const heroPal={
 Gario:{D:'#28343b',C:'#d7a657',L:'#e9c47e',H:'#785144',S:'#f2c49c',J:'#4a8b70',A:'#3f6d62',T:'#465c79',B:'#734b3f'},
 Luci:{D:'#28343b',C:'#b66b85',L:'#e2b19a',H:'#8e624f',S:'#f2c49c',J:'#ad6681',A:'#8a566e',T:'#526686',B:'#734b3f'}
};
const catSprite=[
'..D.......D.....','..DD.....DD.....','..DFFDDDDFFD....','..DFFFFFFFFFD...','..DFFKFFKFFFD...','..DFFLLLFFFFD...',
'...DFFFFFDDDD...','....DDDDFFFFD...','...DFFFFFFFDDD..','..DFFFFFFFFD.DD.','..DFFLLLLFFD..D.','..DFFFFFFFFD..D.',
'...DDFFFFDD.DD..','....DFDDFD......','....DBDDBD......','....DD..DD......'];
const chickenSprite=[
'.......RRR......','......DRRD......','......DWWWD.....','.....DWWKWD.....','.....DWWWWDDD...',
'..DD.DWWWWYYD...','..DFDDWWWWDD....','..DWWWWWWWD.....','..DWWLLLLWD.....','...DWWLLWWD.....','....DDWWWDD.....','.....DWWW D.....'.replace(' ',''),
'......DDD.......','......Y.Y.......','.....YY.YY......','.....DD.DD......'];
function sprite(g,rows,pal,x,y,face=1,anim=0,scale=1){g.save();g.translate(Math.round(x),Math.round(y));g.scale(face*scale,scale);for(let r=0;r<rows.length;r++){const row=rows[r];for(let c=0;c<row.length;c++){const color=pal[row[c]];if(!color)continue;const shift=r>=rows.length-4&&anim?(c<row.length/2?-(anim%2):anim%2):0;box(g,c-8+shift,r-rows.length,1,1,color)}}g.restore()}
// Four-frame profile gait: neutral, opposite-foot strides, neutral. This follows
// the creator's 16px east/west walk-cycle reference without reusing its character.
// Contact feet are deliberately separate, and idle avatars stay still.
const gaitLegs=[
 ['....DTTTTTD.....','....DTTTTTD.....','....DTTDTTD.....','....DTTDTTD.....','....DTTDTTD.....','....DBBDBBD.....','...DBBBDBBBD....','...DDDDDDDDD....'],
 ['....DTTTTTD.....','...DTTTTTTD.....','...DTTDDTTTD....','..DTTD..DTTD....','..DTD....DTTD...','..DBD.....DBBD..','.DBBD.....DBBBD.','.DDDD.....DDDDD.'],
 ['....DTTTTTD.....','....DTTTTTD.....','....DTTDTTD.....','....DTTDTTD.....','....DTTDTTD.....','....DBBDBBD.....','...DBBBDBBBD....','...DDDDDDDDD....'],
 ['....DTTTTTD.....','....DTTTTTD.....','...DTTDDTTTD....','..DTTD..DTTD....','..DTTD...DTD....','..DBBD...DBD....','.DBBBD...DBBD...','.DDDDD...DDDD...'],
 ['....DTTTTTD.....','...DTTTTTTD.....','..DTTDDTTD......','..DTTD.DTD......','...DBD.DBD......','...DBBDD........','....DDDD........','................']
];
function hero(g,p,tick){
 const x=p.x+8,y=p.y+24,frame=!p.ground?4:p.moving?Math.floor(tick/5)%4:0;
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(p.face,1);
 const rows=p.name==='Gario'?heroBase:heroLuci,pal=heroPal[p.name],stride=frame===1||frame===3;
 for(let r=0;r<16;r++)for(let c=0;c<rows[r].length;c++){const color=pal[rows[r][c]];if(!color)continue;
  const bob=stride&&r<10?1:0;box(g,c-8,r-24+bob,1,1,color)}
 if(stride){const arm=frame===1?3:-3;box(g,arm-1,-14,4,5,pal.D);box(g,arm,-13,2,3,pal.A);box(g,arm+(frame===1?1:-1),-11,3,2,pal.D);box(g,arm+(frame===1?1:0),-11,2,1,pal.S)}
 for(let r=0;r<8;r++)for(let c=0;c<16;c++){const color=pal[gaitLegs[frame][r][c]];if(color)box(g,c-8,r-8,1,1,color)}
 g.restore()
}
function enemy(g,f,x,y,tick,p){const boss=f.kind==='guard';if(f.kind==='chicken')sprite(g,chickenSprite,{D:'#303740',R:'#b85e5b',W:'#f5dfbd',K:'#28313a',Y:'#e8ab5e',L:'#cfb28e',F:'#b88c65'},x,y+16,Math.sin(tick/(f.speed||30)+f.base)>0?1:-1,Math.floor(tick/8)%2);
 else {const palette={D:'#32363e',F:boss?'#826b8d':'#c4875b',K:'#24363b',L:boss?'#b39bbb':'#efc397',B:'#88624f'};sprite(g,catSprite,palette,x,y+16,Math.sin(tick/(f.speed||30)+f.base)>0?1:-1,Math.floor(tick/9)%2,boss?1.22:1);if(boss){box(g,x-10,y-10,20,4,'#e8b959');for(const dx of [-10,-2,6])box(g,x+dx,y-14,4,6,'#e8b959');box(g,x-5,y-9,2,2,'#fff2a5');box(g,x+4,y-9,2,2,'#dc7e5a')}}
}
function getTile(theme,kind){
 const key=theme+':'+kind;if(tileCache.has(key))return tileCache.get(key);const p=P[theme],cv=document.createElement('canvas');cv.width=cv.height=16;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 box(g,0,0,16,16,p.soil);box(g,0,0,16,2,p.light);box(g,0,2,16,3,p.rim);box(g,0,5,16,1,p.grass);
 if(theme==='glade'&&images.a?.complete&&images.a.naturalWidth){g.drawImage(images.a,0,0,16,16);box(g,0,0,16,1,p.light)}
 else if(theme==='mushroom'){box(g,0,0,16,7,p.rim);box(g,0,0,16,1,p.light);box(g,2,2,3,3,p.light);box(g,10,3,4,2,p.light);box(g,0,6,16,1,p.grass)}
 else if(['moat','keep','towers','mine'].includes(theme)){box(g,0,7,16,1,p.shade);box(g,6,8,1,7,p.shade);box(g,0,15,16,1,p.shade);box(g,2,9,3,1,p.light);box(g,11,6,3,1,p.light)}
 else if(['crystal','lake','stars'].includes(theme)){box(g,3,8,4,2,p.rim);box(g,6,11,3,1,p.shade);box(g,10,6,2,4,p.light);box(g,12,9,2,1,p.shade)}
 else if(['pines','summit','clouds','gorge'].includes(theme)){box(g,0,0,16,4,p.rim);box(g,3,4,4,3,p.rim);box(g,12,4,3,2,p.light);box(g,4,10,7,2,p.shade);box(g,1,13,3,1,p.light)}
 else{box(g,1,8,4,2,p.shade);box(g,7,10,5,1,p.rim);box(g,12,13,3,2,p.shade);box(g,3,13,2,1,p.light)}
 tileCache.set(key,cv);return cv
}
// Draw a ledge's physical architecture first, then the playable surface on top.
// Each material is tied to its biome: trunks, mushroom stalk, rock, scaffold,
// masonry arches or the floating cloud platform itself. No decor is suspended
// in empty space; every vertical anchor is authored in the level geometry.
function supportedLedge(g,a,theme,p,cam){
 if(a.kind!=='ledge'||a.anchorY===undefined)return;
 const x=Math.round(a.x-cam),y=a.y+OFFSET,w=a.w,h=a.anchorY-a.y;
 if(x+w<0||x>W||h<=13)return;const base=y+h;
 const wood=['glade','canopy','mine','gorge'].includes(theme),fungus=theme==='mushroom',floating=['clouds','stars'].includes(theme);
 if(floating){for(let k=0;k<4;k++){const px=x+6+(w-10)*k/3,rx=8+(k%2)*4;pixelOval(g,px,y+9,rx,5,p.shade);pixelOval(g,px,y+7,rx-1,4,p.rim)}return}
 if(fungus){const center=x+w/2,sw=Math.max(10,Math.floor(w*.25));box(g,center-sw/2,y+8,sw,h-8,p.shade);box(g,center-sw/2+2,y+10,sw-4,h-10,'#c39b7c');box(g,center-sw/2+3,y+10,2,h-12,'#ecd0a0');for(let k=0;k<h-14;k+=9)box(g,center-sw/2+sw-4,y+12+k,2,5,'#a77869');return}
 if(wood){const beam=theme==='mine'||theme==='gorge'?5:8,edge=p.ink,grain=lerpColor(p.soil,p.rim,.3);
  for(const px of [x+8,x+w-8-beam]){box(g,px,y+7,beam,h-7,edge);box(g,px+1,y+8,beam-2,h-9,grain);box(g,px+1,y+11,1,h-12,p.light);for(let k=11;k<h;k+=13)box(g,px,y+k,beam,2,p.shade)}
  if(theme==='mine'||theme==='gorge'){for(let k=13;k<h-4;k++){const xx=x+9+Math.round((w-19)*(k-13)/Math.max(1,h-17));box(g,xx,y+k,3,2,p.ink);box(g,xx+1,y+k,1,1,p.rim)}}else{for(let k=10;k<Math.min(h,32);k++){box(g,x+9-k/3,y+k,4,2,p.shade);box(g,x+w-13+k/3,y+k,4,2,p.shade)}}
  return;
 }
 const rock=['moat','keep','towers'].includes(theme),thickness=rock?11:Math.min(18,Math.max(9,Math.floor(w*.25)));
 for(const px of [x+9,x+w-thickness-9]){box(g,px,y+6,thickness,h-6,p.ink);box(g,px+2,y+7,thickness-4,h-7,p.shade);box(g,px+2,y+7,2,h-8,p.soil);for(let k=9;k<h-4;k+=10){box(g,px,y+k,thickness,1,p.ink);box(g,px+3,y+k+2,Math.max(2,thickness-6),1,p.soil)}}
 if(rock){for(let yy=8;yy<Math.min(25,h);yy++){const inset=Math.round(Math.sqrt(Math.max(0,1-((yy-8)/17)**2))*(w/2-12));box(g,x+w/2-inset-4,y+yy,4,2,p.shade);box(g,x+w/2+inset,y+yy,4,2,p.shade)}}
}
function cliffTexture(g,x,y,w,depth,p,theme,seed){
 if(depth<16)return;const stone=['crystal','lake','pines','summit','lava'].includes(theme),brick=['keep','moat','towers'].includes(theme);
 for(let yy=y+16,k=0;yy<y+depth;k++,yy+=stone?13:brick?12:11){
  for(let xx=x-((k%2)*10),j=0;xx<x+w;xx+=stone?24:brick?24:22,j++){
   const n=hash(Math.round(seed+xx*7+yy*13));
   if(brick){box(g,xx,yy,24,1,p.ink);box(g,xx+(k%2)*3,yy+1,1,11,p.shade);box(g,xx+2,yy+2,19,1,lerpColor(p.soil,p.light,.18));box(g,xx+3,yy+9,16,1,p.shade)}
   else if(stone){const ww=7+n%8,hh=5+n%4,px=xx+4+(n%4),py=yy+3;box(g,px-2,py,ww+3,hh,p.shade);box(g,px,py-2,ww,hh,lerpColor(p.soil,p.shade,.38));box(g,px+1,py-2,ww-2,1,lerpColor(p.soil,p.light,.33));box(g,px+ww-2,py,2,hh,p.ink);if(theme==='lava'&&n%4===0){box(g,px+2,py+hh,7,1,p.accent);box(g,px+8,py+hh+1,1,3,p.accent)}}
   else{const px=xx+5+n%5;box(g,px,yy+3,6+n%5,3,p.shade);box(g,px+2,yy+2,4,1,lerpColor(p.soil,p.light,.32));box(g,px-7,yy+7,3,2,p.shade);if(n%3===0)box(g,px+7,yy+6,2,2,p.rim)}
  }
 }
}
function terrain(g,a,theme,p,cam,tick){
 const x=Math.round(a.x-cam),y=a.y+OFFSET,w=a.w;if(x+w<0||x>W)return;
 const solid=a.kind==='floor',floating=['clouds','stars','gorge','mushroom'].includes(theme),depth=solid?(floating?Math.min(theme==='gorge'?15:theme==='mushroom'?13:30,H-y):H-y):12;
 g.save();g.beginPath();g.rect(x,y,w,depth);g.clip();box(g,x,y,w,depth,p.soil);
 const tile=getTile(theme,a.kind);for(let xx=x;xx<x+w;xx+=16)g.drawImage(tile,xx,y);
 if(depth>16){box(g,x,y+16,w,depth-16,p.soil);cliffTexture(g,x,y,w,depth,p,theme,a.x)}
 box(g,x,y,2,depth,p.ink);box(g,x+w-2,y,2,depth,p.shade);box(g,x,y,w,1,p.light);g.restore();
 if(solid&&!floating){for(let yy=y+10;yy<y+depth-2;yy+=8){const n=hash(a.x+yy*3),l=n%4,r=(n>>3)%4;box(g,x-l,yy,Math.max(1,l),3,p.shade);box(g,x+w-1,yy+2,r+1,4,p.shade);if(l>1)box(g,x-l,yy,2,1,p.soil)}}
 if(solid&&['clouds','stars'].includes(theme)){const bottom=y+depth;for(let j=0;j<14;j+=2){const inset=Math.min(w/3,j*1.6);box(g,x+inset,bottom+j,w-inset*2,2,p.shade);if(j<6)box(g,x+inset,bottom+j,w*.37,1,p.soil)}}
 if(solid&&theme==='gorge'){for(let i=14;i<w;i+=38){box(g,x+i,y+10,4,Math.min(H-y-9,52),p.ink);box(g,x+i+1,y+10,1,Math.min(H-y-9,51),p.rim);for(let j=0;j<27;j+=2)box(g,x+i+j/2,y+12+j,2,2,p.ink)}box(g,x,y+12,w,2,p.ink)}if(solid&&theme==='mushroom'){const mid=x+w/2,stem=Math.min(34,Math.max(14,w*.22));box(g,mid-stem/2,y+depth,stem,H-y-depth,p.shade);box(g,mid-stem/2+3,y+depth,stem-6,H-y-depth,lerpColor(p.soil,p.light,.43));box(g,mid-stem/2+4,y+depth,2,H-y-depth,p.rim);for(let i=5;i<w;i+=18)box(g,x+i,y+5,7,3,p.light)}
 if(solid&&['glade','canopy','pines'].includes(theme)){for(let i=5;i<w-3;i+=18){const k=hash(a.x+i);if(k%3===0){box(g,x+i,y-2,1,2,p.grass);box(g,x+i+1,y-4,1,4,p.rim);box(g,x+i+2,y-3,1,3,p.grass)}}}
}
function drawPit(g,d,p,theme,cam,tick){
 if(!['lake','moat','lava'].includes(theme))return;const y=260+OFFSET,col=theme==='lava'?'#d25d43':'#4f8994',shine=theme==='lava'?'#ffbb68':'#a5ccc5';box(g,0,y,W,90,col);
 for(let x=0;x<W;x+=9){const k=hash(x+Math.floor(tick/8));box(g,x,y+(k%3),7,2,shine);box(g,x+(Math.round(tick/6)%8),y+6+k%8,5,1,lerpColor(col,shine,.65))}
}
function groundDecor(g,d,p,theme,cam,span=W){
 for(let i=0;i<d.floors.length;i++){const f=d.floors[i],x=f.x-cam,y=f.y+OFFSET;if(x+f.w<0||x>span)continue;
  // Deliberate foreground set dressing kept out of traversable landing area.
  if(i%3===0&&theme==='mushroom')mushroom(g,x+8,y,0.62,p.rim,p.grass,p.light,p.light);
  if(['crystal','lake','stars'].includes(theme)&&i%2===1)crystal(g,x+9,y,8,13,p.rim,p.light,p.accent);
  if(['mine','gorge'].includes(theme)&&i%2===0){box(g,x+7,y-18,3,18,p.ink);box(g,x+5,y-20,7,4,p.soil);box(g,x+6,y-19,5,2,p.accent)}
  if(['keep','moat','towers'].includes(theme)&&i%2===0){box(g,x+6,y-18,3,18,p.ink);box(g,x+4,y-19,7,3,p.accent);box(g,x+6,y-22,3,5,p.light)}
 }
}
function hazardArt(g,h,p,cam,tick){const x=h.x-cam,y=h.y+OFFSET,active=hazardActive(h,tick);box(g,x-1,y-2,h.w+2,3,p.ink);if(h.kind==='vent'){
 box(g,x,y-4,h.w,4,p.shade);for(let i=0;i<h.w;i+=4)box(g,x+i,y-3,2,2,p.light);
 if(active){for(let i=0;i<h.w;i+=2){const ht=h.h-(hash(i+Math.floor(tick/3))%10);box(g,x+i,y-ht,2,ht,p.accent);box(g,x+i,y-ht*.58,2,ht*.52,'#ffcc68');if(i%4===0)box(g,x+i,y-ht*.28,2,ht*.25,'#fff4bd')}}else for(let i=0;i<3;i++)box(g,x+2+i*4,y-8-(hash(i+Math.floor(tick/4))%6),1,3,p.far);return}
 const fill=h.kind==='thorn'?'#824d50':h.kind==='ice'||h.kind==='crystal'?p.rim:'#a9b4b8',light=h.kind==='thorn'?'#d28c76':p.light;
 for(let i=0;i<h.w;i+=6){const ww=Math.min(6,h.w-i);for(let yy=0;yy<h.h;yy+=2){const inset=Math.floor(yy/h.h*ww/2);box(g,x+i+inset,y-yy-2,ww-inset*2,2,fill);box(g,x+i+inset,y-yy-2,1,2,light)}}
}
function plate(g,x,y,col,label,p){box(g,x-12,y-4,24,4,p.ink);box(g,x-10,y-5,20,3,col);box(g,x-8,y-5,7,1,p.light);text(g,label,x,y-12,p.light,8,'center')}
function keyArt(g,x,y){box(g,x-7,y-6,11,11,'#875b38');box(g,x-6,y-5,9,9,'#f2bd57');box(g,x-4,y-3,5,5,'#65484a');box(g,x+3,y-2,11,4,'#f2bd57');box(g,x+10,y+2,3,4,'#f2bd57');box(g,x+7,y+2,2,2,'#d79348')}
function challengeArt(g,ch,s,p,cam){const open=s.challenge.open,hold=s.challenge.hold,y=ch.y+OFFSET,x=ch.gate-cam;
 if(ch.type==='key'){if(!open)keyArt(g,ch.keyX-cam,ch.keyY+OFFSET)}else{if(ch.type!=='single')plate(g,ch.plateA-cam,y,open?'#66b47d':'#d8a45c','1',p);plate(g,ch.plateB-cam,y,open?'#66b47d':'#d8a45c','2',p)}
 box(g,x-14,y-63,28,6,p.ink);box(g,x-13,y-62,26,2,p.rim);box(g,x-12,y-57,3,57,p.ink);box(g,x+9,y-57,3,57,p.ink);
 if(!open){for(let j=-4;j<=4;j+=4)box(g,x+j,y-55,2,55,p.ink);for(let j=0;j<5;j++)box(g,x-9,y-52+j*11,18,2,p.rim);box(g,x-5,y-35,10,10,p.shade);box(g,x-3,y-32,6,5,p.accent);box(g,x-1,y-31,2,3,p.ink);text(g,hold>0?'HOLD':'LOCK',x,y-68,p.light,8,'center')}
 else{box(g,x-8,y-58,16,4,'#6abd86');text(g,'OPEN',x,y-68,p.light,8,'center')}
}
function rockCeiling(g,x,y,c,p,theme){
 // Extend the collision lintel up into connected architecture instead of drawing
 // an isolated mid-air rectangle. Its lower, traversable edge matches the engine.
 const bottom=y+c.h,top=-180,brick=['keep','moat','towers','mine'].includes(theme);
 box(g,x,top,c.w,bottom-top,p.shade);g.save();g.beginPath();g.rect(x,top,c.w,bottom-top);g.clip();
 if(brick){for(let yy=top,k=0;yy<bottom;yy+=12,k++){for(let xx=x-(k%2)*9;xx<x+c.w;xx+=22){box(g,xx,yy,22,1,p.ink);box(g,xx,yy,1,12,p.dark);box(g,xx+2,yy+2,19,1,lerpColor(p.soil,p.light,.20));box(g,xx+2,yy+10,19,1,p.ink)}}}
 else{box(g,x,top,c.w,bottom-top,p.dark);for(let yy=top,k=0;yy<bottom;yy+=16,k++){for(let xx=x-((k%2)*12);xx<x+c.w;xx+=25){const n=hash(x+xx+yy*7),ww=10+n%9,py=yy+3;box(g,xx+3,py,ww,8,p.shade);box(g,xx+5,py-2,ww-4,4,p.soil);box(g,xx+7,py-3,ww-7,1,p.rim);box(g,xx+ww,py+1,3,6,p.ink)}}}
 box(g,x,bottom-5,c.w,5,p.ink);box(g,x,bottom-5,c.w,2,p.rim);g.restore();
 // Rooted edge variation. Decoration never extends below the physical ceiling.
 for(let dx=0;dx<c.w;dx+=14){const n=hash(x+dx);if(!brick&&n%3===0)box(g,x+dx,bottom-9,4,6,p.rim)}
}
function flag(g,x,y,p,last,tick){box(g,x-1,y-45,3,45,p.ink);box(g,x+2,y-45,25,3,p.ink);for(let j=0;j<13;j+=2){const length=26-Math.max(0,j-7);box(g,x+2,y-42+j,length,2,last?'#e5bc66':'#a8627d');box(g,x+2,y-42+j,2,2,p.light)}star(g,x+12,y-34,'#fff1b6',1);box(g,x-5,y-1,11,2,p.light)}
function wrap(g,line,x,y,max=34,size=11,color='#f0e7ca'){let words=line.split(' '),out='',row=0;for(const w of words){if((out+' '+w).trim().length>max){text(g,out,x,y+row*size*1.45,color,size,'center');out=w;row++}else out=(out+' '+w).trim()}if(out)text(g,out,x,y+row*size*1.45,color,size,'center');return row+1}
function panel(g,x,y,w,h,p){box(g,x+3,y+4,w,h,'#192e39');box(g,x,y,w,h,'#273f4b');box(g,x,y,w,2,p.light);box(g,x,y+h-2,w,2,p.rim);box(g,x,y,2,h,p.rim);box(g,x+w-2,y,2,h,p.rim);box(g,x+5,y+5,5,2,p.accent);box(g,x+w-10,y+5,5,2,p.accent)}
function hud(g,s,p,d){
 box(g,0,0,W,48,'#203744');box(g,0,46,W,2,p.rim);box(g,5,7,69,13,'#344e59');text(g,'STAGE '+(s.level+1)+'/15',10,17,'#fcf2d4',9);
 text(g,TITLES[s.level],W/2,17,'#fcf2d4',10,'center');text(g,String(s.score).padStart(5,'0'),W-8,17,'#e9c980',10,'right');
 for(let i=0;i<s.players.length;i++){const hero=s.players[i],x=i===0?9:W-78;text(g,hero.name,x,37,'#f4dfb8',9);for(let n=0;n<3;n++){heart(g,x+43+n*10,33,n<hero.hp?(hero.name==='Luci'?'#b86d9b':'#d18c5e'):'#49616c',n<hero.hp?'#f2c9a6':'#607684')}}
 const cx=s.players.reduce((n,p)=>n+p.x,0)/s.players.length;const bar=82;box(g,W/2-bar/2,28,bar,5,'#435b66');box(g,W/2-bar/2,28,Math.max(2,bar*sat(cx/d.goal,0,1)),5,p.rim);text(g,WORLDS[Math.floor(s.level/3)],W/2,43,'#c9d6d5',7,'center');
}
const SCALE=W/VIEW, VIEW_H=Math.ceil((H-48)/SCALE);let worldLayer=null;
function verticalCamera(d,s){const x=s.cam+VIEW/2,fs=d.floors.map(f=>({c:f.x+f.w/2,y:f.y}));let y=fs[0].y;for(let i=1;i<fs.length;i++){if(x>=fs[i].c){y=fs[i].y;continue}const l=fs[i-1],r=fs[i],t=sat((x-l.c)/(r.c-l.c),0,1);y=l.y+(r.y-l.y)*t;break}const min=Math.min(...s.players.map(p=>p.y)),max=Math.max(...s.players.map(p=>p.y+24));return Math.round(Math.max(Math.min(y-148,min-12),max-VIEW_H+9));}
function cachedSpec(s){const k=s.level+':'+s.mode;if(!levelCache.has(k))levelCache.set(k,levelSpec(s.level,s.mode));return levelCache.get(k)}
export function drawGame(canvas,s){
 const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;
 if(!s){const pkg=getScene('summit'),p=pkg.p;paintScene(g,pkg,0);panel(g,20,79,280,133,p);text(g,'SUPER GARIO',W/2,108,'#f8ebc7',24,'center');heart(g,W/2,129,p.accent,p.light);text(g,'THE GOLDEN KEY',W/2,153,'#e9c98c',12,'center');hero(g,{name:'Gario',x:96,y:166,face:1,ground:true},0);hero(g,{name:'Luci',x:208,y:166,face:-1,ground:true},0);text(g,'ONE SUMMIT. TWO HEROES.',W/2,197,'#f5e1b5',10,'center');return}
 const d=cachedSpec(s),theme=d.theme,pkg=getScene(theme),p=pkg.p,cam=s.cam,tick=s.tick;paintScene(g,pkg,cam);
 // Render the playable world at a smaller integer raster and enlarge with nearest-neighbour.
 // A 224px shared view keeps both players visible at the full 190px tether while making
 // the actual 16x24 silhouettes read like classic handheld sprites rather than tiny figures.
 if(!worldLayer){worldLayer=document.createElement('canvas');worldLayer.width=VIEW;worldLayer.height=VIEW_H}
 const world=worldLayer.getContext('2d');world.imageSmoothingEnabled=false;world.clearRect(0,0,VIEW,VIEW_H);
 world.save();world.translate(0,-(verticalCamera(d,s)+OFFSET));drawPit(world,d,p,theme,cam,tick);
 for(const a of d.plats)if(a.kind==='ledge')supportedLedge(world,a,theme,p,cam);
 for(const a of d.plats)terrain(world,a,theme,p,cam,tick);
 for(const c of d.ceilings){const x=c.x-cam,y=c.y+OFFSET;rockCeiling(world,x,y,c,p,theme)}
 groundDecor(world,d,p,theme,cam);
 d.hazards.forEach(h=>hazardArt(world,h,p,cam,tick));
 d.coins.forEach((q,i)=>{if(s.coins[i]){const bob=Math.floor(Math.sin((tick+i*9)/12)*2);coin(world,q.x-cam,q.y+OFFSET+bob,theme)}});
 d.foes.forEach((f,i)=>{const state=s.foes[i];if(state.on)enemy(world,f,state.x-cam,f.y+OFFSET,tick,p)});
 if(d.challenge)challengeArt(world,d.challenge,s,p,cam);
 flag(world,d.goal-cam,d.goalY+OFFSET,p,s.level===14,tick);
 for(const h of s.players){if(h.inv&&h.inv%8>=4)continue;let x=h.x-cam,y=h.y+OFFSET;hero(world,{...h,x,y},tick);box(world,x+3,y-9,10,7,'#263d46');text(world,h.name==='Gario'?'G':'L',x+8,y-3,h.name==='Gario'?'#e6c37b':'#f4b0ca',6,'center')}
 world.restore();g.drawImage(worldLayer,0,0,VIEW,VIEW_H,0,48,W,H-48);
 hud(g,s,p,d);
 if(s.phase==='finale'){
  const t=(s.tick-s.endingTick)/60;
  if(t<4){box(g,0,0,W,H,'#d8c4a7');ridge(g,38,330,248,220,'#8796a1','#5d7281','#f1ead4',4);for(let i=0;i<34;i++){const x=W/2+Math.sin(i*7.7)*t*32,y=80-Math.abs(Math.cos(i*9))*t*16+t*t*5;box(g,x,y,3+(i%2),3+(i%2),i%2?'#c56b53':'#f4bb62')}const flood=Math.max(0,t-1)*55;box(g,0,H-flood,W,flood,'#6799a9');for(let x=0;x<W;x+=20)box(g,x,H-flood+4+(hash(x+Math.floor(t*9))%7),11,2,'#c8d9d2');text(g,'THE GRAND FINALE',W/2,64,'#314b5c',14,'center');}
  else{panel(g,22,92,276,150,p);text(g,'MISSION COMPLETE!',W/2,130,'#fff0c2',19,'center');wrap(g,s.mode==='coop'?'Two climbers. One summit.':'One hero. One summit.',W/2,161,29,11);heart(g,W/2,184,p.accent,p.light);text(g,'PRESS START TO PLAY AGAIN',W/2,217,'#f3e8bb',9,'center')}return;
 }
 if(s.phase!=='play'){panel(g,14,88,292,148,p);text(g,s.phase==='story'?TITLES[s.level]:s.phase==='lost'?'TRY AGAIN!':'STAGE COMPLETE',W/2,116,'#f3e8bb',13,'center');if(s.phase==='story')wrap(g,STORY_LINES[s.level],W/2,136,35,10);wrap(g,s.phase==='story'?hint(s):s.phase==='lost'?'Retry the stage. Watch the pits and hazards.':'On to the next adventure!',W/2,s.phase==='story'?172:143,35,10);text(g,s.phase==='stage-complete'?'PRESS START FOR NEXT STAGE':'PRESS START',W/2,216,'#f3e8bb',10,'center')}
}

export function drawLevelMap(canvas,n,mode='coop'){
 const d=levelSpec(n,mode),p=P[d.theme],pkg=getScene(d.theme),height=365;
 canvas.width=d.world;canvas.height=height;const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;
 for(let y=0;y<height;y+=6)box(g,0,y,d.world,6,lerpColor(p.sky[0],p.sky[1],Math.min(1,y/280)));
 // Repeated background strip is actual scene artwork, while the geometry is one native-pixel panorama.
 if(d.theme==='stars')for(let i=0;i<Math.floor(d.world/15);i++){const x=hash(i*11+19)%d.world,y=54+hash(i*13)%124;if(i%7===0)star(g,x,y,p.light,1);else box(g,x,y,1,1,p.far)}
 if(['stars','summit','towers','lava','pines','glade'].includes(d.theme)){const sx=Math.floor(d.world*.72);sun(g,sx,d.theme==='summit'?102:84,d.theme==='summit'?28:17,d.theme==='stars'?'#ebe9d7':lerpColor(p.sky[1],'#fff1bc',.65))}
 for(let x=0;x<d.world;x+=pkg.far.width)g.drawImage(pkg.far,x,0);for(let x=0;x<d.world;x+=pkg.mid.width)g.drawImage(pkg.mid,x,0);
 if(['lake','moat','lava'].includes(d.theme)){const y=260+OFFSET,col=d.theme==='lava'?'#d25d43':'#4f8994',shine=d.theme==='lava'?'#ffbb68':'#a5ccc5';box(g,0,y,d.world,height-y,col);for(let x=0;x<d.world;x+=13){box(g,x,y+hash(x)%7,8,2,shine);box(g,x+3,y+8+hash(x)%10,4,1,shine)}}
 for(const f of d.plats){if(f.kind==='ledge'){g.save();g.translate(f.x,0);supportedLedge(g,{...f,x:0},d.theme,p,0);g.restore()}}
 for(const f of d.plats){g.save();g.translate(f.x,0);terrain(g,{...f,x:0},d.theme,p,0,0);g.restore()}
 for(const c of d.ceilings){const x=c.x,y=c.y+OFFSET;rockCeiling(g,x,y,c,p,d.theme)}
 groundDecor(g,d,p,d.theme,0,d.world);
 d.hazards.forEach(h=>hazardArt(g,h,p,0,h.kind==='vent'?144-h.phase%144:0));
 d.coins.forEach(q=>coin(g,q.x,q.y+OFFSET,d.theme));
 d.foes.forEach(f=>enemy(g,f,f.x,f.y+OFFSET,0,p));
 if(d.challenge)challengeArt(g,d.challenge,{challenge:{open:false,hold:0}},p,0);
 flag(g,d.goal,d.goalY+OFFSET,p,n===14,0);
 const y=d.floors[0].y-24+OFFSET;hero(g,{name:'Gario',x:28,y,face:1,ground:true},0);if(mode==='coop')hero(g,{name:'Luci',x:55,y,face:1,ground:true},0);
 // Header is a small editorial label, not a modification to the game's layout.
 box(g,0,0,d.world,38,'#203744');box(g,0,36,d.world,2,p.rim);
 text(g,'SUPER GARIO   '+String(n+1).padStart(2,'0')+' / 15',13,14,'#e8d7ae',10);text(g,TITLES[n],13,30,'#fff0c7',15);
 text(g,WORLDS[Math.floor(n/3)],d.world-12,15,'#e6d8bc',11,'right');const challenge=d.challenge?(d.challenge.type==='key'?'GOLDEN KEY':d.challenge.type==='dual'?'CO-OP: TWO SWITCHES':d.challenge.type==='relay'?'CO-OP: HOLD & CROSS':'SOLO: SWITCH'):'OPEN ROUTE';text(g,challenge+(n===11?'  •  BARON GUARD: 2 STOMPS':''),d.world-12,29,p.light,10,'right');
}
