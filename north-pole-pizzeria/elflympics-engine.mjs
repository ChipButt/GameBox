// Elflympics Cookie Co. balanced seeded recipe streams. No persistent upgrades.
export const shapes={"star":[[0.5,0.07],[0.6175570504584946,0.3381966011250105],[0.908954302006916,0.3671226924187726],[0.6902113032590307,0.5618033988749895],[0.7527476584857635,0.8478773075812274],[0.5,0.7],[0.24725234151423658,0.8478773075812274],[0.3097886967409693,0.5618033988749895],[0.09104569799308393,0.36712269241877266],[0.3824429495415054,0.3381966011250105]],"tree":[[0.5,0.07],[0.71,0.35],[0.64,0.35],[0.82,0.59],[0.74,0.59],[0.91,0.79],[0.6,0.79],[0.6,0.91],[0.4,0.91],[0.4,0.79],[0.09,0.79],[0.26,0.59],[0.18,0.59],[0.36,0.35],[0.29,0.35]],"gingerbread":[[0.39,0.12],[0.5,0.085],[0.61,0.12],[0.65,0.23],[0.61,0.34],[0.76,0.34],[0.9,0.45],[0.84,0.54],[0.68,0.49],[0.64,0.61],[0.76,0.83],[0.68,0.91],[0.57,0.89],[0.5,0.72],[0.43,0.89],[0.32,0.91],[0.24,0.83],[0.36,0.61],[0.32,0.49],[0.16,0.54],[0.1,0.45],[0.24,0.34],[0.39,0.34],[0.35,0.23]],"snowman":[[0.5,0.07],[0.62,0.1],[0.69,0.19],[0.68,0.3],[0.64,0.36],[0.76,0.42],[0.81,0.54],[0.78,0.64],[0.86,0.76],[0.82,0.87],[0.68,0.93],[0.32,0.93],[0.18,0.87],[0.14,0.76],[0.22,0.64],[0.19,0.54],[0.24,0.42],[0.36,0.36],[0.32,0.3],[0.31,0.19],[0.38,0.1]]};
// Fit every cutter with clearance inside the original radius-.43 dough disc.
for(const p of Object.values(shapes)){const r=Math.max(...p.map(([x,y])=>Math.hypot(x-.5,y-.5))),k=.395/r;for(const v of p){v[0]=.5+(v[0]-.5)*k;v[1]=.5+(v[1]-.5)*k;}}
export const names={"star":"Star","tree":"Christmas tree","gingerbread":"Gingerbread person","snowman":"Snowman","red":"Red","green":"Green","blue":"Blue","white":"White","sprinkles":"Sprinkles","chocolate":"Chocolate drops","gummy":"Gummy bears","stars":"Candy stars"};
export const colors={"red":"#e34b58","green":"#5bbf78","blue":"#6eace9","white":"#fff5de"};
export const recipes=[["star","green",true,{"chocolate":3},3.8],["tree","red",false,{"gummy":3,"stars":2},4.1],["snowman","white",true,{"chocolate":4},4.3],["gingerbread","blue",false,{"gummy":4},4],["tree","green",true,{"stars":3,"gummy":2},4.1],["star","blue",false,{"chocolate":3,"stars":3},3.8],["snowman","red",true,{"gummy":3},4.3],["gingerbread","white",true,{"chocolate":2,"stars":3},4],["star","white",true,{"gummy":2,"stars":3},3.8],["tree","blue",false,{"chocolate":4,"stars":2},4.1],["gingerbread","green",true,{"gummy":3,"chocolate":2},4],["snowman","blue",false,{"chocolate":3,"gummy":3},4.3]];
export const gridSize=32,roundSeconds=180;
// A narrow piping nozzle: diameter is 11% of the board, formerly 23%.
export const frostRadius=.055;
export const standards=Object.freeze({bakePerfect:.30,bakeFalloff:1.40,bakeMinimum:5,frostPerfect:.98,sprinklePerfect:.85});
export const weights=Object.freeze({shape:5,bake:25,frost:25,sprinkle:25,sweets:20});
export const icingInset=.014;
export const roundPoints=n=>Math.round((n+Number.EPSILON)*100)/100;
const clamp01=n=>Math.max(0,Math.min(1,n));
export function edgeDistance(shape,x,y){
 const p=shapes[shape];if(!p)return 0;let min=Infinity;
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1];const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));min=Math.min(min,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy));}
 return min;
}
export function bakeZones(target){
 const perfect=standards.bakePerfect,acceptable=perfect+standards.bakeFalloff*(1-standards.bakeMinimum/(weights.bake-.30));
 return {range:target+1.9,amberStart:target-acceptable,greenStart:target-perfect,greenEnd:target+perfect,amberEnd:target+acceptable};
}
export function bakeScore(target,elapsed){
 if(!Number.isFinite(elapsed))return 0;
 const z=bakeZones(target),error=Math.abs(elapsed-target);
 if(elapsed>=z.greenStart&&elapsed<=z.greenEnd)return roundPoints(weights.bake-.30*clamp01(error/standards.bakePerfect));
 const value=roundPoints((weights.bake-.30)*clamp01(1-Math.max(0,error-standards.bakePerfect)/standards.bakeFalloff));
 return elapsed>=z.amberStart&&elapsed<=z.amberEnd?Math.max(standards.bakeMinimum,Math.min(weights.bake-.30,value)):Math.min(standards.bakeMinimum-.01,value);
}
// Rounded icing contour, inset from the baked cookie edge. The same geometry is
// used by the renderer and coverage sampling, including the concave corners.
export function frostCorners(shape){
 const p=shapes[shape];if(!p)return [];
 const points=p.map(([x,y])=>[x,y]);
 return points.map((v,i)=>{const a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length];
  const da=Math.hypot(a[0]-v[0],a[1]-v[1]),db=Math.hypot(b[0]-v[0],b[1]-v[1]);
  const r=Math.min(.036,da*.38,db*.38);
  return {entry:[v[0]+(a[0]-v[0])*r/da,v[1]+(a[1]-v[1])*r/da],vertex:v,exit:[v[0]+(b[0]-v[0])*r/db,v[1]+(b[1]-v[1])*r/db]};
 });
}
const frostPolys=new Map();
export function insideFrost(shape,x,y){
 if(!inside(shape,x,y)||edgeDistance(shape,x,y)<icingInset)return false;
 if(!frostPolys.has(shape)){const points=[];for(const {entry:a,vertex:v,exit:b} of frostCorners(shape)){for(let i=0;i<=12;i++){const t=i/12,u=1-t;points.push([u*u*a[0]+2*u*t*v[0]+t*t*b[0],u*u*a[1]+2*u*t*v[1]+t*t*b[1]]);}}frostPolys.set(shape,points);}
 const p=frostPolys.get(shape);let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;
}
export function inside(shape,x,y,scale=1){
 if(!shapes[shape]||!Number.isFinite(x)||!Number.isFinite(y))return false;
 x=.5+(x-.5)/scale;y=.5+(y-.5)/scale;
 const p=shapes[shape];let hit=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;
}

export function makeOrder(index){
 const r=recipes[index%recipes.length];return {shape:r[0],frost:r[1],sprinkles:r[2],toppings:{...r[3]},bake:r[4]};
}

// The tutorial recipes remain fixed. Live orders are independently generated
// from every supported shape, colour, sprinkle choice and feasible sweet mix.
export function orderSignature(order){
 return [order.shape,order.frost,order.sprinkles?"1":"0",...["chocolate","gummy","stars"].map(k=>order.toppings[k]||0)].join("|");
}
const bakeTimes={star:3.8,tree:4.1,snowman:4.3,gingerbread:4};
const kinds=["chocolate","gummy","stars"];
const sweetMixes=[];
for(const kind of kinds)for(let n=2;n<=4;n++)sweetMixes.push({[kind]:n});
for(let i=0;i<kinds.length;i++)for(let j=i+1;j<kinds.length;j++)for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)if(a+b<=6)sweetMixes.push({[kinds[i]]:a,[kinds[j]]:b});
const shapeChoices=Object.keys(shapes),frostColours=Object.keys(colors);
export function createOrderStream(seed,{avoidFirst="",balanced=false}={}){
 let state=Number(seed)>>>0,bag=[],previous=avoidFirst;
 const rand=()=>{state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 const pick=a=>a[Math.floor(rand()*a.length)];
 const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 return ()=>{
  // Official runs rotate all four shapes with and without sprinkles every
  // eight orders. Practice has independent random choices on every ticket.
  if(balanced&&!bag.length)bag=shuffle(shapeChoices.flatMap(shape=>[false,true].map(sprinkles=>({shape,sprinkles}))));
  const {shape,sprinkles}=balanced?bag.pop():{shape:pick(shapeChoices),sprinkles:rand()<.5};
  const order={shape,frost:pick(frostColours),sprinkles,toppings:{...pick(sweetMixes)},bake:bakeTimes[shape]};
  if(orderSignature(order)===previous)order.frost=frostColours[(frostColours.indexOf(order.frost)+1+Math.floor(rand()*3))%4];
  previous=orderSignature(order);return order;
 };
}
// Fixed, preselected plans for December 1–24. They are shared across players,
// not seeded from a player ID or chosen from the random practice stream.
export const officialOrderSeeds=Object.freeze([2352476697,711945170,3366380939,1725849412,85317885,2739753654,1099222127,3753657896,2113126369,472594842,3127030611,1486499084,4140934853,2500403326,859871799,3514307568,1873776041,233244514,2887680283,1247148756,3901584525,2261052998,620521471,3274957240]);
export function officialOrderDay(date){
 const m=/^2026-12-(\d{2})$/.exec(String(date||""));
 return m&&Number(m[1])>=1&&Number(m[1])<=24?Number(m[1]):1;
}
export function createOfficialOrderStream(date){return createOrderStream(officialOrderSeeds[officialOrderDay(date)-1],{balanced:true});}
export function newCookie(){return {shape:null,bake:null,frost:{},frostMarks:[],sprinkles:{},sprinklePieces:[],sprinkleMarks:[],toppings:[]}}

const cellCache=new Map();
export function cells(shape){
 if(cellCache.has(shape))return cellCache.get(shape);
 let a=[];for(let y=0;y<gridSize;y++)for(let x=0;x<gridSize;x++){let px=(x+.5)/gridSize,py=(y+.5)/gridSize;if(insideFrost(shape,px,py))a.push({x:px,y:py,key:y*gridSize+x});}cellCache.set(shape,a);return a;
}

// Physical brush marks are separate from the coverage sample grid. Sprinkles
// are individual sweets distributed around the player's actual stroke.
export function brush(cookie,kind,x,y){
 if(!cookie.shape||!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>1||y>1||!(kind==="sprinkles"||Object.hasOwn(colors,kind)))return false;
 const list=cells(cookie.shape);
 const radius=kind==='sprinkles'?.115:frostRadius;
 if(!list.some(c=>Math.hypot(c.x-x,c.y-y)<=radius))return false;
 if(kind==="sprinkles"){
  const marks=cookie.sprinkleMarks;if(marks.some(m=>Math.hypot(m.x-x,m.y-y)<.028)||marks.length>=700)return false;
  marks.push({x,y});let state=((Math.round(x*1e5)*73856093)^(Math.round(y*1e5)*19349663)^marks.length)>>>0;
  const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
  for(let i=0;i<14;i++){const angle=rand()*Math.PI*2,r=Math.sqrt(rand())*.078,px=x+Math.cos(angle)*r,py=y+Math.sin(angle)*r;
   if(!insideFrost(cookie.shape,px,py))continue;
   if(cookie.sprinklePieces.some(p=>Math.hypot(p.x-px,p.y-py)<.010))continue;
   cookie.sprinklePieces.push({x:px,y:py,angle:rand()*Math.PI*2,color:Math.floor(rand()*6),length:.009+rand()*.009});
   // Measure the scattered area around visible pieces, not only the tiny candy footprint.
   for(const c of list)if(Math.hypot(c.x-px,c.y-py)<=.085)cookie.sprinkles[c.key]="sprinkles";
  }
  return true;
 }
 const marks=cookie.frostMarks,last=marks.at(-1);
 if(last&&last.kind===kind&&Math.hypot(last.x-x,last.y-y)<.009)return false;
 if(marks.length>=4000)return false;
 for(const c of list)if(Math.hypot(c.x-x,c.y-y)<=frostRadius)cookie.frost[c.key]=kind;
 marks.push({kind,x,y});return true;
}

export function place(cookie,kind,x,y){
 if(!["chocolate","gummy","stars"].includes(kind)||!insideFrost(cookie.shape,x,y)||edgeDistance(cookie.shape,x,y)<.030||cookie.toppings.length>=32||cookie.toppings.some(t=>Math.hypot(t.x-x,t.y-y)<.062))return false;
 cookie.toppings.push({kind,x,y});return true;
}

export function coverage(order,cookie){
 const list=cells(cookie.shape),n=Math.max(1,list.length);
 return {correct:list.filter(c=>cookie.frost[c.key]===order.frost).length/n,wrong:list.filter(c=>cookie.frost[c.key]&&cookie.frost[c.key]!==order.frost).length/n,sprinkles:list.filter(c=>cookie.sprinkles[c.key]).length/n};
}
// Every served order earns exactly the sum of its five independent marks.
// Near-complete coverage earns almost full credit, with the last few
// hundredths reserved for more accurate coverage.
function coverageMark(fraction,target,max){
 const f=clamp01(fraction);
 return f<=target?(max-.50)*f/target:(max-.50)+.50*(f-target)/(1-target);
}
export function evaluate(order,cookie){
 const s=standards,w=weights,shape=cookie.shape===order.shape?w.shape:0;
 const bake=bakeScore(order.bake,cookie.bake),cov=coverage(order,cookie);
 const frost=roundPoints(Math.max(0,coverageMark(cov.correct,s.frostPerfect,w.frost)-w.frost*cov.wrong*1.35));
 const sprinkle=roundPoints(order.sprinkles?coverageMark(cov.sprinkles,s.sprinklePerfect,w.sprinkle):w.sprinkle*(1-cov.sprinkles));
 let mismatch=0;
 for(const kind of kinds){const need=order.toppings[kind]||0,have=cookie.toppings.filter(t=>t.kind===kind).length;mismatch+=Math.abs(need-have);}
 const sweets=Math.max(0,w.sweets-4*mismatch),decorations=roundPoints(sweets+sprinkle);
 const quality=roundPoints(shape+bake+frost+decorations);
 const marks=[["Shape",shape,w.shape],["Bake",bake,w.bake],["Frosting",frost,w.frost],["Sprinkles",sprinkle,w.sprinkle],["Sweets",sweets,w.sweets]];
 const improvement=marks.filter(m=>m[1]<m[2]).sort((a,b)=>(b[2]-b[1])-(a[2]-a[1]))[0]?.[0]||"";
 return {shape,bake,frost,sprinkle,sweets,decorations,quality,accepted:true,points:quality,coverage:cov,reasons:[],improvement,sprinklesRequested:order.sprinkles};
}
