/* Snowy Sweets · GameBox. Original match-three engine using existing Kenney artwork. */
(() => {
  "use strict";
  const N = 8;
  const launch=new URLSearchParams(location.search);
  const managed=launch.get("elfManaged")==="1"&&launch.get("elfDemo")!=="1";
  const eventDemo=launch.get("elfDemo")==="1", eventRules=managed||eventDemo;
  const official=managed&&launch.get("elfMode")==="official";
  const RACE_MOVES=24, MISSION_BONUS=1000;
  function dailyChallenge(date){let hash=2166136261;for(const c of "sweets-mission:"+date)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;return hash%LEVELS.length;}
  let seed=0, reported=false;
  document.body.classList.toggle("elf-managed",managed);
  document.body.classList.toggle("elf-embedded",managed&&window.parent!==window);
  document.body.classList.toggle("elf-official",official);
  // A single animation language for the entire match → resolve → fall loop.
  // Clear/morph must be long enough to read, while completed moves have no
  // arbitrary dead waits. Durations in milliseconds (normal-motion mode).
  const MOTION=Object.freeze({
    swap:235,invalid:260,invalidPreview:200,
    clear:325,merge:390,form:420,
    fallBase:235,fallPerPixel:.85,fallMaximum:630,
    beam:310,burst:400,settle:65,celebrate:340
  });
  // Smooth original vector illustrations; SVG backgrounds are genuinely transparent.
  const svg=(body,defs="")=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>'+defs+'</defs>'+body+'</svg>');
  const g=(id,a,b)=>'<linearGradient id="'+id+'" x1="0%" y1="0%" x2="70%" y2="100%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
  const sweets=[
    ['<path d="M50 9 61 34 88 37 68 56 73 83 50 70 27 83 32 56 12 37 39 34Z" fill="url(#biscuit)" stroke="#915025" stroke-width="4" stroke-linejoin="round"/><path d="M50 20 58 41 79 43 63 57 67 74 50 64 33 74 37 57 21 43 42 41Z" fill="url(#icing)" stroke="#fff5dc" stroke-width="2" stroke-linejoin="round"/><path d="M40 48l4 4m12-8 5 4m-13 11 5-4" stroke="#d94a50" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="36" r="3" fill="#258c6d"/>',g("biscuit","#ffd899","#bd7238")+g("icing","#fffce7","#efcc88")],
    ['<path d="M36 85V34a19 19 0 0 1 38 0v5" fill="none" stroke="#983d40" stroke-width="21" stroke-linecap="round"/><path d="M36 84V34a19 19 0 0 1 38 0v5" fill="none" stroke="url(#white)" stroke-width="17" stroke-linecap="round"/><path d="M36 84V34a19 19 0 0 1 38 0v5" fill="none" stroke="#e83c48" stroke-width="17" stroke-dasharray="12 13"/><path d="M31 78V34a24 24 0 0 1 25-24" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>',g("white","#fff","#e6d5c6")],
    ['<path d="M26 31 8 21 13 50 8 79 27 69M74 31 92 21 87 50 92 79 73 69" fill="url(#wrap)" stroke="#16664e" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 32 24 43m-11 25 11-11m63-25-11 11m11 25-11-11" fill="none" stroke="#a8f4c9" stroke-width="3" stroke-linecap="round"/><rect x="24" y="23" width="52" height="54" rx="22" fill="url(#wrap)" stroke="#16664e" stroke-width="3"/><path d="M34 42q6-13 19-12" fill="none" stroke="#e2fff1" stroke-width="5" stroke-linecap="round"/><path d="M28 54 65 29m-30 42 38-26" stroke="#fff9d5" stroke-width="7" opacity=".9"/>',g("wrap","#76e2a9","#168a65")],
    ['<path d="M50 6c-14 0-23 10-23 22 0 5 2 9 5 13L13 51c-7 5-4 15 4 15 3 0 7-2 14-6l-6 22c-3 10 10 15 15 6l10-18 10 18c5 9 18 4 15-6l-6-22c7 4 11 6 14 6 8 0 11-10 4-15L68 41c3-4 5-8 5-13C73 16 64 6 50 6z" fill="url(#ginger)" stroke="#8d4927" stroke-width="3"/><path d="M39 33q11 11 22 0M12 57l9 2m58 0 9-2M29 79l9 3m24 0 9-3" stroke="#fff1db" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="42" cy="24" r="3" fill="#fff"/><circle cx="58" cy="24" r="3" fill="#fff"/><circle cx="50" cy="49" r="4" fill="#ce4050"/><circle cx="50" cy="60" r="4" fill="#268763"/>',g("ginger","#e5a264","#a75e31")],
    ['<circle cx="50" cy="52" r="36" fill="url(#mint)" stroke="#a1436e" stroke-width="2.5"/><circle cx="50" cy="52" r="32" fill="#fff4f3"/><g fill="url(#mint)"><path d="M50 52Q44 30 66 23Q87 36 50 52"/><path d="M50 52Q72 46 79 68Q66 89 50 52"/><path d="M50 52Q56 74 34 81Q13 68 50 52"/><path d="M50 52Q28 58 21 36Q34 15 50 52"/></g><circle cx="50" cy="52" r="32" stroke="#ffffff" stroke-opacity=".65" stroke-width="2" fill="none"/><path d="M27 37q4-9 12-12" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>',g("mint","#eea5e6","#ad3f98")],
    ['<path d="M14 55c0-23 15-39 36-39s36 16 36 39v9c0 16-72 16-72 0z" fill="url(#pudding)" stroke="#593223" stroke-width="3"/><g fill="#ecc091"><circle cx="30" cy="51" r="3"/><circle cx="62" cy="56" r="3"/><circle cx="45" cy="64" r="3"/><circle cx="73" cy="47" r="2.5"/></g><path d="M17 43c3-17 16-27 33-27s30 10 33 27c-7 5-12-6-20 0-7 5-8 11-15 6-7-5-9-9-17-4-5 4-9 1-14-2z" fill="url(#cream)" stroke="#e7cda4" stroke-width="2"/><path d="M49 20 33 8q-3 12 13 15M51 20 67 8q3 12-13 15" fill="#288d61" stroke="#14583a" stroke-width="2"/><circle cx="50" cy="17" r="5" fill="#d64547"/><circle cx="44" cy="21" r="4" fill="#e45151"/><circle cx="56" cy="21" r="4" fill="#b9233c"/>',g("pudding","#a65e34","#573024")+g("cream","#fffdf1","#e5cda7")]
  ];
  const ART=sweets.map(([b,d])=>svg(b,d));
  // Stripes are clipped to the actual confectionery silhouette, never a floating marker.
  const powers=Object.fromEntries(["row","col","burst"].map(k=>[k,sweets.map(([b,d],i)=>{
    const maskId="sweetMask";
    const mask='<mask id="'+maskId+'" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100" style="mask-type:alpha">'+b+'</mask>';
    const stripes=k==="row"||k==="col";
    let decoration="";
    if(stripes){
      const direction=k==="row"?"rotate(0 50 50)":"rotate(90 50 50)";
      const pattern='<pattern id="icingStripe" width="100" height="23" patternUnits="userSpaceOnUse"><rect width="100" height="10" fill="#fff9df" fill-opacity=".93"/><rect y="10" width="100" height="2" fill="#ffcc60" fill-opacity=".9"/></pattern>';
      decoration='<g mask="url(#'+maskId+')"><rect width="100" height="100" fill="url(#icingStripe)" transform="'+direction+'"/></g>';
      return svg(b+decoration,d+mask+pattern);
    }
    // Explosive confectionery is dipped in hot golden sugar with crystalline sparks.
    const heat='<radialGradient id="heat"><stop stop-color="#fff6b0" stop-opacity=".08"/><stop offset=".72" stop-color="#ff9c25" stop-opacity=".18"/><stop offset="1" stop-color="#ff5e35" stop-opacity=".8"/></radialGradient>';
    decoration='<g mask="url(#'+maskId+')"><rect width="100" height="100" fill="url(#heat)"/><g fill="#fff4a3"><path d="M25 23l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM72 48l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM40 63l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><circle cx="60" cy="26" r="2.5"/><circle cx="29" cy="53" r="2"/></g></g>';
    return svg(b+decoration,d+mask+heat);
  })]));
  const ULTIMATE_ART=svg(
    '<path d="M50 4 65 15 82 20 90 38 96 50 88 65 81 82 65 89 50 96 34 88 18 81 11 65 4 50 11 34 18 18 35 12z" fill="url(#goldShell)" stroke="#fff4bb" stroke-width="2.5" stroke-linejoin="round"/>'+
    '<path d="M50 12 79 29 88 50 73 77 50 88 23 75 12 50 24 25z" fill="url(#rainbow)" stroke="#fff7e0" stroke-width="2"/>'+
    '<g stroke="#fff8da" stroke-width="1.5" stroke-opacity=".85"><path d="M50 12 35 36 24 25 12 50 35 64 23 75 50 88 64 65 73 77 88 50 64 36 79 29 50 12Z" fill="none"/><path d="M35 36 64 36 75 50 64 65 35 64 25 50z" fill="url(#core)"/><path d="M50 12 50 36M12 50 25 50M50 88 50 65M88 50 75 50" fill="none"/></g>'+
    '<path d="M50 23 55 43 76 50 55 56 50 77 44 56 24 50 44 43z" fill="#fffef3" opacity=".95"/><path d="M24 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM77 66l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff"/><circle cx="73" cy="22" r="3" fill="#fff"/>',
    '<linearGradient id="goldShell" x2="80%" y2="100%"><stop stop-color="#fff7bc"/><stop offset=".45" stop-color="#ffd25f"/><stop offset="1" stop-color="#bd6d18"/></linearGradient><linearGradient id="rainbow" x2="100%" y2="100%"><stop stop-color="#ff739f"/><stop offset=".25" stop-color="#ffd46a"/><stop offset=".5" stop-color="#8fffc1"/><stop offset=".75" stop-color="#79c4ff"/><stop offset="1" stop-color="#c792ff"/></linearGradient><radialGradient id="core"><stop stop-color="#fff"/><stop offset=".6" stop-color="#c5edff"/><stop offset="1" stop-color="#aa83ff"/></radialGradient>');
  const GLASS=svg('<rect x="3" y="3" width="94" height="94" rx="13" fill="#b8f1ff" fill-opacity=".15" stroke="#eaffff" stroke-width="5"/><path d="M8 31l23-23m-13 69 59-59M69 92l23-23" stroke="#fff" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/><path d="M8 12l15 9-2 13 14 9M93 83l-19-7-8 8" stroke="#77d3f6" stroke-width="2" fill="none"/>');
  const NAMES=["FESTIVE STAR BISCUITS","CANDY CANES","WRAPPED MINTS","GINGERBREAD MEN","PEPPERMINT SWIRLS","CHRISTMAS PUDDINGS"];
  const FX_ART={row:"assets/fx/row.svg",col:"assets/fx/col.svg",burst:"assets/fx/burst.svg"};
  function spriteUrl(piece){return piece.s==="ultimate"?ULTIMATE_ART:piece.s?powers[piece.s][piece.t]:ART[piece.t];}
  const REDUCED_MOTION = !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const LEVELS = [
    {kind:"collect",target:0,goal:8,moves:24},
    {kind:"collect",target:1,goal:12,moves:23},
    {kind:"score",goal:3050,moves:22},
    {kind:"ice",moves:26,pattern:0},
    {kind:"collect",target:2,goal:16,moves:24},
    {kind:"score",goal:4700,moves:22},
    {kind:"ice",moves:30,pattern:1},
    {kind:"collect",target:3,goal:17,moves:22},
    {kind:"score",goal:6600,moves:21},
    {kind:"ice",moves:36,pattern:2},
    {kind:"collect",target:5,goal:20,moves:23},
    {kind:"score",goal:8600,moves:20}
  ];
  const ICE_PATTERNS = [
    [18,19,20,21,34,35],
    [9,14,18,21,27,28,35,36,42,45],
    [9,10,13,14,17,22,25,30,33,38,41,46,49,50,53,54]
  ];
  const $ = (id) => document.getElementById(id);
  const boardEl = $("board");
  // A stable 8×8 DOM and keyed candy nodes replace full-board redraws.
  const spriteEls = new Map();
  const CELL_COUNT = N*N;
  let audioContext = null, touch = null, selected = -1, currentLevel = 0;
  let board = [], ice = [], goal = 0, progress = 0, moves = 0, score = 0;
  let mode = "ready", toastTimer = null, lastFocused = null, generation = 0;
  let settings = {last:0,best:0,sound:true,stars:{},levelBest:{}};
  try {
    const data = JSON.parse(localStorage.getItem("gamebox-snowy-sweets-v1") || "{}");
    if (data && typeof data === "object") settings = Object.assign(settings,data);
  } catch (_) {}
  if (!settings.stars || typeof settings.stars !== "object") settings.stars = {};
  if (!settings.levelBest || typeof settings.levelBest !== "object") settings.levelBest = {};
  const save = () => {if(eventDemo)return;try{localStorage.setItem("gamebox-snowy-sweets-v1",JSON.stringify(settings));}catch(_){}};
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve,ms));
  const rand = (n) => {if(!official&&!eventDemo)return Math.floor(Math.random()*n);seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);};
  let candyIdentity=0;
  const makeSweet = () => ({id:++candyIdentity,t:rand(ART.length),s:null});
  const neighbours = (i) => {
    const x=i%N,y=Math.floor(i/N),out=[];
    if(x>0)out.push(i-1);if(x<N-1)out.push(i+1);
    if(y>0)out.push(i-N);if(y<N-1)out.push(i+N);
    return out;
  };
  const adjacent = (a,b) => a>=0 && b>=0 && neighbours(a).includes(b);
  const swap = (a,b) => {const t=board[a];board[a]=board[b];board[b]=t;};
  function matches(cells) {
    const groups=[];
    const type=p=>p?.s==="ultimate"?undefined:p?.t;
    for(let y=0;y<N;y++){
      let x=0;
      while(x<N){
        const start=x,kind=type(cells[y*N+x]);
        if(kind===undefined){x++;continue;}
        while(x<N && type(cells[y*N+x])===kind)x++;
        if(x-start>=3)groups.push({axis:"row",indexes:Array.from({length:x-start},(_,k)=>y*N+start+k)});
      }
    }
    for(let x=0;x<N;x++){
      let y=0;
      while(y<N){
        const start=y,kind=type(cells[y*N+x]);
        if(kind===undefined){y++;continue;}
        while(y<N && type(cells[y*N+x])===kind)y++;
        if(y-start>=3)groups.push({axis:"col",indexes:Array.from({length:y-start},(_,k)=>(start+k)*N+x)});
      }
    }
    return groups;
  }
  function findMove(cells) {
    for(let i=0;i<N*N;i++){
      if(cells[i]?.s){const ns=neighbours(i);if(ns.length)return [i,ns[0]];}
      for(const j of [i+1,i+N]){
        if(j>=N*N || !adjacent(i,j))continue;
        const temp=cells[i];cells[i]=cells[j];cells[j]=temp;
        const good=matches(cells).length>0;
        cells[j]=cells[i];cells[i]=temp;
        if(good)return [i,j];
      }
    }
    return null;
  }
  function newBoard() {
    let test=[];
    for(let attempt=0;attempt<100;attempt++){
      test=[];
      for(let i=0;i<N*N;i++){
        const invalid=[];
        if(i%N>=2 && test[i-1].t===test[i-2].t)invalid.push(test[i-1].t);
        if(i>=2*N && test[i-N].t===test[i-2*N].t)invalid.push(test[i-N].t);
        const choices=Array.from({length:ART.length},(_,t)=>t).filter(t=>!invalid.includes(t));
        test.push({id:++candyIdentity,t:choices[rand(choices.length)],s:null});
      }
      if(findMove(test))return test;
    }
    return test;
  }
  function goalAmount(config) {
    if(config.kind!=="ice")return config.goal;
    return ice.reduce((sum,n)=>sum+n,0);
  }
  function startLevel(index,demoLesson=false) {
    if(official&&generation>0)return;
    generation++;
    if(official||eventDemo){seed=2166136261;for(const c of (eventDemo?"demo:"+ (launch.get("demoSeed")||"1234567"):(launch.get("elfRaceDate")||"snowy-sweets")))seed=Math.imul(seed^c.charCodeAt(0),16777619)>>>0;}
    if(eventRules){if(!(eventDemo&&demoLesson))index=official?dailyChallenge(launch.get("elfRaceDate")||"snowy-sweets"):eventDemo?dailyChallenge("demo:"+(launch.get("demoSeed")||"1234567")):Math.floor(Math.random()*LEVELS.length);reported=false;}
    currentLevel=Math.max(0,Math.min(LEVELS.length-1,index));
    settings.last=currentLevel;save();
    const config=LEVELS[currentLevel];
    clearSpriteNodes();
    board=newBoard();
    ice=Array(N*N).fill(0);
    if(config.kind==="ice"){
      for(const cell of ICE_PATTERNS[config.pattern]){
        ice[cell]=config.pattern===2 && cell%3===0 ? 2:1;
      }
    }
    goal=goalAmount(config);
    progress=0;moves=eventRules?RACE_MOVES:config.moves;score=0;selected=-1;touch=null;mode="playing";
    hideAll();render();updateHUD();
  }
  function updateHUD() {
    const level=LEVELS[currentLevel];
    $("levelNumber").textContent=eventRules?"07":String(currentLevel+1).padStart(2,"0");
    $("movesValue").textContent=moves;
    const scoreNode=$("scoreValue");
    const lastScore=Number(scoreNode.dataset.previousScore||0);
    scoreNode.textContent=score.toLocaleString("en-GB");
    scoreNode.dataset.previousScore=String(score);
    if(!REDUCED_MOTION && score>lastScore && mode==="busy"){
      scoreNode.classList.remove("score-tick");
      void scoreNode.offsetWidth;
      scoreNode.classList.add("score-tick");
    }else if(score===0)scoreNode.classList.remove("score-tick");
    $("bestValue").textContent=(settings.levelBest[currentLevel]||0).toLocaleString("en-GB");
    let label="";
    if(level.kind==="collect")label="COLLECT "+NAMES[level.target];
    else if(level.kind==="ice")label="CLEAR FROZEN TILES";
    else label="REACH THE SCORE";
    $("missionLabel").textContent=label;
    $("missionIcon").src=level.kind==="collect"?ART[level.target]:level.kind==="ice"?GLASS:ART[0];
    $("movesValue").classList.toggle("lowMoves",moves<=5);
    $("missionProgress").textContent=eventRules&&progress>=goal?"BONUS EARNED":level.kind==="ice"?Math.max(0,goal-progress)+" ICE HITS LEFT":progress.toLocaleString("en-GB")+" / "+goal.toLocaleString("en-GB");
    $("missionFill").style.width=(Math.min(1,progress/goal)*100)+"%";
    if(eventRules)return;
    const thresholds=[0.35,0.65,0.9];
    thresholds.forEach((ratio,i)=>{
      const star=$("star"+(i+1)),earned=progress>=goal*ratio;
      const justEarned=earned&&!star.classList.contains("earned");
      star.classList.toggle("earned",earned);
      if(!earned)star.classList.remove("star-award");
      else if(justEarned&&!REDUCED_MOTION){
        star.classList.remove("star-award");
        void star.offsetWidth;
        star.classList.add("star-award");
      }
    });
  }
  function cellAt(i){return boardEl.children[i];}
  function ensureCells(){
    if(boardEl.children.length===CELL_COUNT)return;
    const frag=document.createDocumentFragment();
    for(let i=0;i<CELL_COUNT;i++){
      const el=document.createElement("button");
      el.type="button";
      el.className="cell";
      el.dataset.index=i;
      el.tabIndex=i===0?0:-1;
      el.setAttribute("role","gridcell");
      frag.appendChild(el);
    }
    boardEl.replaceChildren(frag);
  }
  function spriteFor(piece){
    let node=spriteEls.get(piece.id);
    if(!node){
      node=document.createElement("span");
      node.className="piece";
      node.dataset.pieceId=String(piece.id);
      const img=document.createElement("img");
      img.className="candy"+((piece.t===1||piece.t===2)?" fullLengthCandy":"");
      img.alt="";img.draggable=false;
      node.appendChild(img);
      spriteEls.set(piece.id,node);
    }
    const img=node.querySelector(".candy");
    node.dataset.power=piece.s||"";
    const src=spriteUrl(piece);
    if(img.getAttribute("src")!==src)img.setAttribute("src",src);
    return node;
  }
  function render(){
    ensureCells();
    for(let i=0;i<CELL_COUNT;i++){
      const cell=cellAt(i),piece=board[i];
      // Move an existing DOM image into its next cell, keeping its identity.
      if(piece){
        const sprite=spriteFor(piece);
        if(sprite.parentElement!==cell)cell.appendChild(sprite);
      }else{
        const old=cell.querySelector(".piece");
        if(old)old.remove();
      }
      cell.classList.toggle("selected",selected===i);
      cell.classList.remove("hint");
      for(const kind of ["row","col","burst","ultimate"])cell.classList.toggle("power-"+kind,piece?.s===kind);
      cell.setAttribute("aria-label","Row "+(1+Math.floor(i/N))+", column "+(1+i%N)+": "+
        (piece?.s==="ultimate"?"ultimate sweet":piece?NAMES[piece.t].toLowerCase():"empty")+(piece?.s?", "+piece.s+" power":"")+(ice[i]?", ice "+ice[i]:""));
      cell.classList.toggle("frozen-tile",ice[i]>0);
      cell.classList.toggle("deep-ice",ice[i]>1);
      cell.querySelector(".iceOverlay")?.remove();
      let badge=cell.querySelector(".iceBadge");
      if(ice[i]>1){
        if(!badge){badge=document.createElement("span");badge.className="iceBadge";cell.appendChild(badge);}
        badge.textContent=String(ice[i]);badge.setAttribute("aria-label",ice[i]+" hits left");
      }else if(badge)badge.remove();
    }
  }
  function clearSpriteNodes(){
    for(const el of spriteEls.values())el.remove();
    spriteEls.clear();
  }
  // A single consumed candy may belong to overlapping horizontal/vertical
  // matches. Assign it to one surviving special so it never flies twice.
  // Merge intersecting runs into one match component, with 5-line > cross > 4-line priority.
  function planSpecials(groups,cells,a=-1,b=-1){
    const components=[];
    for(const group of groups){
      const overlaps=components.filter(c=>group.indexes.some(i=>c.indices.has(i)));
      const merged={groups:[group],indices:new Set(group.indexes)};
      for(const c of overlaps){for(const g of c.groups)merged.groups.push(g);for(const i of c.indices)merged.indices.add(i);components.splice(components.indexOf(c),1);}
      components.push(merged);
    }
    const spawns=new Map(),sources=new Map();
    for(const c of components){
      const long=c.groups.filter(g=>g.indexes.length>=5).sort((x,y)=>y.indexes.length-x.indexes.length);
      const intersections=[...c.indices].filter(i=>c.groups.some(g=>g.axis==="row"&&g.indexes.includes(i))&&c.groups.some(g=>g.axis==="col"&&g.indexes.includes(i)));
      const four=c.groups.filter(g=>g.indexes.length>=4);
      let power,candidates;
      if(long.length){power="ultimate";candidates=long[0].indexes;}
      else if(intersections.length){power="burst";candidates=intersections;}
      else if(four.length){power=four[0].axis;candidates=four[0].indexes;}
      else continue;
      const available=candidates.filter(i=>cells[i]&&!cells[i].s);
      if(!available.length)continue;
      const preferred=[b,a,candidates[Math.floor(candidates.length/2)]].find(i=>available.includes(i));
      const anchor=preferred??available[0];
      spawns.set(anchor,power);sources.set(anchor,c.indices);
    }
    return {spawns,sources};
  }
  function creationSourceTargets(sources,spawns,clear,activated){
    const targets=new Map();
    for(const [anchor,indices] of sources){
      if(!spawns.has(anchor)||clear.has(anchor)||activated.has(anchor))continue;
      for(const i of indices)if(clear.has(i)&&!targets.has(i))targets.set(i,anchor);
    }
    return targets;
  }
  async function clearMatches(indices,converging=new Map()){
    const effects=[],marked=[];
    if(!REDUCED_MOTION){
      for(const i of indices){
        const piece=board[i],node=piece&&spriteEls.get(piece.id);
        if(!node)continue;
        const cell=cellAt(i),target=converging.get(i);
        cell.classList.add("sweet-ping");
        matchSparkle(i,converging.has(i),ice[i]>0);
        marked.push(cell);
        if(!node.animate)continue;
        let frames,duration;
        if(target!==undefined){
          const from=cell.getBoundingClientRect(),to=cellAt(target).getBoundingClientRect();
          const dx=to.left-from.left,dy=to.top-from.top;
          duration=MOTION.merge;
          cell.classList.add("is-merging");
          frames=[
            {transform:"translate3d(0,0,0) scale(1)",opacity:1,offset:0},
            {transform:"translate3d("+dx*.16+"px,"+dy*.16+"px,0) scale(1.07)",opacity:1,offset:.2},
            {transform:"translate3d("+dx*.64+"px,"+dy*.64+"px,0) scale(.74)",opacity:1,offset:.68},
            {transform:"translate3d("+dx+"px,"+dy+"px,0) scale(.08)",opacity:0,offset:1}
          ];
        }else{
          duration=MOTION.clear;
          frames=[
            {transform:"scale(1)",opacity:1,offset:0},
            {transform:"scale(1.19)",opacity:1,offset:.29},
            {transform:"scale(1.25)",opacity:1,offset:.46},
            {transform:"scale(.1)",opacity:0,offset:1}
          ];
        }
        const anim=node.animate(frames,{
          duration,
          easing:target!==undefined?"cubic-bezier(.31,.02,.27,1)":"cubic-bezier(.17,.75,.31,1)",
          fill:"forwards"
        });
        effects.push(anim);
      }
      if(effects.length)await Promise.all(effects.map(a=>a.finished.catch(()=>{})));
    }
    // Remove sprites before dropping the animation's fill-forwards state.
    // Otherwise Safari briefly flashes the sweets at their original position.
    for(const index of indices){
      const piece=board[index];
      if(piece)spriteEls.get(piece.id)?.remove();
    }
    for(const effect of effects)effect.cancel();
    for(const cell of marked)cell.classList.remove("sweet-ping","is-merging");
  }
  // Separate overlay, so sparkles remain visible through gravity and cell clipping.
  function matchSparkle(index,big=false,frozen=false){
    if(REDUCED_MOTION)return;
    const cell=cellAt(index),layer=$("rewardLayer");if(!cell||!layer)return;
    const a=cell.getBoundingClientRect(),b=layer.getBoundingClientRect();
    const spark=document.createElement("span");spark.className="matchBurst"+(big?" bigBurst":"")+(frozen?" frostBurst":"");
    spark.style.left=(a.left-b.left+a.width/2)+"px";spark.style.top=(a.top-b.top+a.height/2)+"px";
    spark.style.setProperty("--burst-size",a.width*(big?1.65:1.2)+"px");
    const ring=document.createElement("i");ring.className="rewardRing";spark.appendChild(ring);
    for(let k=0;k<(big?8:5);k++){
      const star=document.createElement("i");star.className="rewardStar";star.style.setProperty("--angle",(k*360/(big?8:5)+12)+"deg");star.style.setProperty("--reach",(a.width*(big?.78:.54))+"px");spark.appendChild(star);
    }
    layer.appendChild(spark);setTimeout(()=>spark.remove(),620);
  }
  function matchChime(chain,size,power){
    if(!settings.sound)return;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      if(!audioContext)audioContext=new Audio();
      if(audioContext.state==="suspended")audioContext.resume().catch(()=>{});
      const t=audioContext.currentTime,base=659.25*Math.pow(2,Math.min(chain-1,4)/12);
      const steps=power||size>=5?[0,4,7,12]:[0,7,12];
      steps.forEach((semitone,k)=>{
        const start=t+k*.042,f=base*Math.pow(2,semitone/12),o=audioContext.createOscillator(),v=audioContext.createGain();
        o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(.001,start);v.gain.exponentialRampToValueAtTime(.085/(1+k*.25),start+.012);v.gain.exponentialRampToValueAtTime(.001,start+.22);
        o.connect(v);v.connect(audioContext.destination);o.start(start);o.stop(start+.23);
      });
    }catch(_){}
  }
  function toast(message,ms=1100) {
    const el=$("gameToast");clearTimeout(toastTimer);
    el.textContent=message;el.classList.add("show");
    toastTimer=setTimeout(()=>el.classList.remove("show"),ms);
  }
  function tone(freq=500,duration=.09,shape="sine") {
    if(!settings.sound)return;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      if(!audioContext)audioContext=new Audio();
      if(audioContext.state==="suspended")audioContext.resume();
      const start=audioContext.currentTime;
      const osc=audioContext.createOscillator(),gain=audioContext.createGain();
      osc.type=shape;osc.frequency.setValueAtTime(freq,start);
      gain.gain.setValueAtTime(.055,start);
      gain.gain.exponentialRampToValueAtTime(.001,start+duration);
      osc.connect(gain);gain.connect(audioContext.destination);
      osc.start(start);osc.stop(start+duration);
    }catch(_){}
  }
  function vibrate(){try{navigator.vibrate?.(16);}catch(_){}}
  function hideAll() {
    document.querySelectorAll(".sheet").forEach(el=>el.classList.remove("show"));
  }
  function show(id) {
    if(mode==="busy")return;
    hideAll();$(id).classList.add("show");
    lastFocused=document.activeElement;
  }
  function closeSheet(id){
    $(id).classList.remove("show");
    lastFocused?.focus?.({preventScroll:true});
  }
  function hasOverlay(){return !!document.querySelector(".sheet.show");}
  function applyGravity() {
    const fall=new Map(),spawn=new Set();
    for(let x=0;x<N;x++){
      const kept=[];
      for(let y=N-1;y>=0;y--){
        const piece=board[y*N+x];
        if(piece)kept.push({piece,row:y});
      }
      for(let y=N-1;y>=0;y--){
        const index=y*N+x;
        const old=kept[N-1-y];
        if(old){
          board[index]=old.piece;
          if(old.row!==y)fall.set(index,old.row);
        }else{
          board[index]=makeSweet();
          spawn.add(index);
          fall.set(index,y-(N-kept.length)-1);
        }
      }
    }
    return {fall,spawn};
  }
  function cellStride(){
    ensureCells();
    const a=cellAt(0).getBoundingClientRect();
    const right=cellAt(1).getBoundingClientRect();
    const down=cellAt(N).getBoundingClientRect();
    return {x:right.left-a.left,y:down.top-a.top};
  }
  async function animatePositions(movements,spawn){
    if(REDUCED_MOTION)return;
    const step=cellStride(),effects=[],movingCells=[];
    const layer=$("fallLayer"), bounds=layer.getBoundingClientRect(),landed=[];
    for(const [index,originalRow] of movements){
      const sprite=board[index]&&spriteEls.get(board[index].id);
      if(!sprite?.animate)continue;
      const cell=cellAt(index);
      cell.classList.add("is-falling");movingCells.push(cell);
      const rect=cell.getBoundingClientRect();
      Object.assign(sprite.style,{position:"absolute",left:(rect.left-bounds.left)+"px",top:(rect.top-bounds.top)+"px",width:rect.width+"px",height:rect.height+"px"});
      layer.appendChild(sprite);landed.push([sprite,cell]);
      const dist=(originalRow-Math.floor(index/N))*step.y;
      const isNew=spawn.has(index);
      const a=sprite.animate([
        {transform:"translate3d(0,"+dist+"px,0)",opacity:1,offset:0,easing:"cubic-bezier(.45,.04,.75,.65)"},
        {transform:"translate3d(0,0,0)",opacity:1,offset:.83,easing:"ease-out"},
        {transform:"translate3d(0,2px,0) scale(1.04,.96)",offset:.91,easing:"ease-in-out"},
        {transform:"translate3d(0,0,0)",opacity:1,offset:1}
      ],{duration:Math.min(MOTION.fallMaximum,MOTION.fallBase+Math.abs(dist)*MOTION.fallPerPixel),
        delay:isNew?Math.min(60,(index%N)*6):0,easing:"linear",fill:"both"});
      effects.push(a);
    }
    if(effects.length)await Promise.all(effects.map(a=>a.finished.catch(()=>{})));
    for(const [sprite,cell] of landed){cell.appendChild(sprite);for(const key of ["position","left","top","width","height"])sprite.style[key]="";}
    for(const a of effects)a.cancel();
    for(const cell of movingCells)cell.classList.remove("is-falling");
  }
  async function animateSwap(a,b,valid,preview=null){
    const step=cellStride();
    const dx=(b%N-a%N)*step.x,dy=(Math.floor(b/N)-Math.floor(a/N))*step.y;
    const fromA=preview?.b===b?[preview.dx,preview.dy]:[0,0];
    const fromB=preview?.b===b?[-preview.dx*.28,-preview.dy*.28]:[0,0];
    // COMMIT FIRST: both sprites are now physically in their destination
    // cells, so cancelling their completed animations cannot snap them back.
    if(valid){swap(a,b);render();}
    const atB=valid?board[b]:board[a],atA=valid?board[a]:board[b];
    const nodeA=atB&&spriteEls.get(atB.id),nodeB=atA&&spriteEls.get(atA.id);
    if(!nodeA||!nodeB)return;
    const cellA=cellAt(a),cellB=cellAt(b);
    cellA.classList.add("is-dragging");cellB.classList.add("is-dragging");
    if(REDUCED_MOTION){
      nodeA.style.transform="";nodeB.style.transform="";
      cellA.classList.remove("is-dragging");cellB.classList.remove("is-dragging");
      return;
    }
    const effects=[];
    const firstStart=valid?[fromA[0]-dx,fromA[1]-dy]:fromA;
    const secondStart=valid?[fromB[0]+dx,fromB[1]+dy]:fromB;
    for(const [node,start,travel] of [[nodeA,firstStart,[dx,dy]],[nodeB,secondStart,[-dx,-dy]]]){
      const tr=(p)=>"translate3d("+p[0]+"px,"+p[1]+"px,0)";
      const frames=valid?[
        {transform:tr(start)+" scale(1.035)",offset:0},
        {transform:tr([0,0])+" scale(1)",offset:1}
      ]:preview?.b===b?[
        {transform:tr(start),offset:0},
        {transform:tr([0,0]),offset:1}
      ]:[
        {transform:tr([0,0]),offset:0},
        {transform:tr(travel)+" scale(1.035)",offset:.45},
        {transform:tr([0,0]),offset:1}
      ];
      const animation=node.animate(frames,{
        duration:valid?MOTION.swap:(preview?.b===b?MOTION.invalidPreview:MOTION.invalid),
        easing:valid?"cubic-bezier(.18,.8,.26,1)":"cubic-bezier(.2,.65,.32,1)",
        fill:"both"
      });
      effects.push(animation);
    }
    try{await Promise.all(effects.map(effect=>effect.finished.catch(()=>{})));}
    finally{
      nodeA.style.transform="";nodeB.style.transform="";
      // Their current DOM positions ARE the landing positions.
      for(const effect of effects)effect.cancel();
      cellA.classList.remove("is-dragging");cellB.classList.remove("is-dragging");
    }
  }
  function showScoreFloat(index,points,chain){
    if(REDUCED_MOTION)return;
    const cell=boardEl.children[index];
    const root=$("board").parentElement;
    if(!cell || !root || !cell.getBoundingClientRect)return;
    const bounds=cell.getBoundingClientRect(),holder=root.getBoundingClientRect();
    const el=document.createElement("span");
    el.className="scoreFloat";
    el.textContent=chain>1?"×"+chain+"  +"+points.toLocaleString("en-GB"):"+"+points.toLocaleString("en-GB");
    el.style.left=(bounds.left-holder.left+bounds.width/2)+"px";
    el.style.top=(bounds.top-holder.top+bounds.height/2)+"px";
    el.style.color=chain>1?"#ffe873":"#ffffff";
    el.addEventListener("animationend",()=>el.remove(),{once:true});
    root.appendChild(el);
    setTimeout(()=>el.remove(),850);
  }
  function playPowerEffects(activated,targets){
    if(REDUCED_MOTION || !activated.size)return;
    const shell=boardEl.parentElement;
    if(!shell)return;
    const boardRect=boardEl.getBoundingClientRect();
    const shellRect=shell.getBoundingClientRect();
    const cell=cellAt(0).getBoundingClientRect();
    const stride=cellStride();
    for(const index of activated){
      const kind=board[index]?.s;
      if(kind==="ultimate"){
        const type=targets.get(index);matchSparkle(index,true,false);
        for(let i=0;i<board.length;i++)if(type==="all"||board[i]?.t===type)matchSparkle(i,true,false);
        toast(type==="all"?"ULTIMATE BOARD CLEAR!":"ULTIMATE SWEET!",900);continue;
      }
      if(!FX_ART[kind])continue;
      const x=index%N,y=Math.floor(index/N);
      const flash=document.createElement("img");
      flash.className="power-effect power-effect-"+kind;
      flash.src=FX_ART[kind];flash.alt="";
      flash.setAttribute("aria-hidden","true");
      flash.draggable=false;
      const originX=boardRect.left-shellRect.left;
      const originY=boardRect.top-shellRect.top;
      if(kind==="row"){
        flash.style.left=originX+"px";flash.style.top=(originY+y*stride.y+cell.height*.2)+"px";
        flash.style.width=boardRect.width+"px";flash.style.height=(cell.height*.6)+"px";
      }else if(kind==="col"){
        flash.style.left=(originX+x*stride.x+cell.width*.2)+"px";flash.style.top=originY+"px";
        flash.style.width=(cell.width*.6)+"px";flash.style.height=boardRect.height+"px";
      }else{
        flash.style.left=(originX+x*stride.x-cell.width)+"px";
        flash.style.top=(originY+y*stride.y-cell.height)+"px";
        flash.style.width=cell.width*3+"px";flash.style.height=cell.height*3+"px";
      }
      shell.appendChild(flash);
      const anim=flash.animate(kind==="row"?[
        {transform:"scaleX(.02)",opacity:.8},{transform:"scaleX(1)",opacity:1,offset:.55},{transform:"scaleX(1)",opacity:0}
      ]:kind==="col"?[
        {transform:"scaleY(.02)",opacity:.8},{transform:"scaleY(1)",opacity:1,offset:.55},{transform:"scaleY(1)",opacity:0}
      ]:[
        {transform:"scale(.15) rotate(-12deg)",opacity:0},
        {transform:"scale(1.12) rotate(0deg)",opacity:1,offset:.55},
        {transform:"scale(1.5) rotate(12deg)",opacity:0}
      ],{duration:kind==="burst"?MOTION.burst:MOTION.beam,easing:"cubic-bezier(.2,.62,.26,1)",fill:"forwards"});
      anim.finished.catch(()=>{}).then(()=>{anim.cancel();flash.remove()});
    }
  }
  async function playCreatedPowerEffect(indices){
    if(!indices.length)return;
    const running=[],born=[];
    for(const index of indices){
      const piece=board[index],sprite=piece&&spriteEls.get(piece.id);
      if(!piece?.s||!sprite)continue;
      const art=sprite.querySelector(".candy");
      if(!art)continue;
      sprite.classList.add("special-born");
      matchSparkle(index,true,false);
      born.push(sprite);
      if(!REDUCED_MOTION&&art.animate){
        const anim=art.animate([
          {transform:"scale(.72) rotate(-8deg)",filter:"brightness(1.7)",offset:0},
          {transform:"scale(1.18) rotate(4deg)",filter:"brightness(1.45)",offset:.43},
          {transform:"scale(1.08) rotate(-2deg)",filter:"brightness(1.15)",offset:.72},
          {transform:"scale(1) rotate(0deg)",filter:"brightness(1)",offset:1}
        ],{duration:MOTION.form,easing:"cubic-bezier(.19,.73,.25,1)",fill:"both"});
        running.push(anim);
      }
      matchChime(piece.s==="ultimate"?5:2,piece.s==="row"||piece.s==="col"?4:5,true);
      if(piece.s==="ultimate")toast("ULTIMATE SWEET CREATED!",900);
      else if(piece.s==="burst")toast("EXPLOSIVE SWEET!",700);
    }
    if(running.length){
      await Promise.all(running.map(anim=>anim.finished.catch(()=>{})));
      // Finish visibly at rest before gravity moves the special.
      for(const anim of running)anim.cancel();
    }
    for(const sprite of born)sprite.classList.remove("special-born");
  }
  function collectPower(index,cells,queue,activated,targets){
    const piece=cells[index];
    if(!piece?.s||activated.has(index))return;
    activated.add(index);
    const x=index%N,y=Math.floor(index/N),kind=piece.s;
    const enqueue=i=>{
      if(cells[i]?.s==="ultimate"&&!targets.has(i)&&kind!=="ultimate")targets.set(i,piece.t);
      queue.push(i);
    };
    if(kind==="row")for(let col=0;col<N;col++)enqueue(y*N+col);
    else if(kind==="col")for(let row=0;row<N;row++)enqueue(row*N+x);
    else if(kind==="burst"){
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N)enqueue((y+dy)*N+x+dx);
      }
    }else if(kind==="ultimate"){
      let type=targets.get(index);
      // Direct ultimate + ultimate is a full-board clear. A triggered ultimate
      // inherits the triggering sweet's type; otherwise use most numerous type.
      if(type===undefined){
        const counts=Array(6).fill(0);
        for(const p of cells)if(p&&p.s!=="ultimate")counts[p.t]++;
        type=counts.indexOf(Math.max(...counts));targets.set(index,type);
      }
      for(let i=0;i<cells.length;i++)if(cells[i]&&(type==="all"||(cells[i].s!=="ultimate"&&cells[i].t===type)))enqueue(i);
    }
  }
  function powerHits(from,to,cells,targets){
    const p=cells[from],x=from%N,y=Math.floor(from/N),tx=to%N,ty=Math.floor(to/N);
    if(p.s==="row")return y===ty;if(p.s==="col")return x===tx;
    if(p.s==="burst")return Math.abs(x-tx)<=1&&Math.abs(y-ty)<=1;
    if(p.s==="ultimate"){const t=targets.get(from);return t==="all"||cells[to]?.t===t;}
    return false;
  }
  function expandPowers(cells,initial,forced,targets){
    const clear=new Set(initial),queue=[...clear,...forced],activated=new Set();
    for(let q=0;q<queue.length;q++){
      const i=queue[q];if(i<0||i>=cells.length||!cells[i])continue;
      clear.add(i);collectPower(i,cells,queue,activated,targets);
    }
    return {clear,activated,targets};
  }
  async function resolveTurn(a,b,preview=null){
    if(mode!=="playing"||hasOverlay()||!adjacent(a,b))return;
    const currentGeneration=generation;
    mode="busy";selected=-1;
    render();
    swap(a,b);
    const groupsAtSwap=matches(board);
    const forced=[a,b].filter(i=>board[i]?.s);
    const swapTargets=new Map();
    for(const i of forced)if(board[i].s==="ultimate"){const other=board[i===a?b:a];swapTargets.set(i,other.s==="ultimate"?"all":other.t);}
    swap(a,b);
    const valid=groupsAtSwap.length>0||forced.length>0;
    tone(valid?510:230,.06);
    await animateSwap(a,b,valid,preview);
    if(currentGeneration!==generation)return;
    if(!valid){
      mode="playing";render();return;
    }
    // The FLIP animation already swapped the logical pieces and landed them.
    let groups=groupsAtSwap;
    moves--;
    updateHUD();
    let chain=0, clearedTotal=0;
    do{
      chain++;
      const {spawns,sources}=planSpecials(groups,board,chain===1?a:-1,chain===1?b:-1);
      const initial=new Set(groups.flatMap(g=>g.indexes));
      const {clear,activated,targets}=expandPowers(board,initial,chain===1?forced:[],chain===1?new Map(swapTargets):new Map());
      // Specials touched by a blast are consumed; only untouched planned anchors survive.
      for(const index of [...spawns.keys()]){
        if(activated.has(index)||[...activated].some(i=>powerHits(i,index,board,targets)))spawns.delete(index);
        else clear.delete(index);
      }
      const merging=creationSourceTargets(sources,spawns,clear,activated);
      if(!clear.size)break;
      clearedTotal+=clear.size;
      if(chain>2)toast("CHAIN ×"+chain,570);
      const earned=clear.size*(60+Math.min(chain,6)*20)+Math.max(0,clear.size-3)*15+spawns.size*100+activated.size*150;
      showScoreFloat([...clear][Math.floor(clear.size/2)],earned,chain);
      for(const index of clear){
        if(ice[index]>0){
          ice[index]--;
          if(LEVELS[currentLevel].kind==="ice")progress++;
        }
        if(LEVELS[currentLevel].kind==="collect" && board[index]?.t===LEVELS[currentLevel].target)progress++;
        score+=60+Math.min(chain,6)*20;
      }
      score+=Math.max(0,clear.size-3)*15+spawns.size*100+activated.size*150;
      if(LEVELS[currentLevel].kind==="score")progress=score;
      matchChime(chain,clear.size,spawns.size+activated.size>0);
      if(chain===1||activated.size)vibrate();
      playPowerEffects(activated,targets);
      await clearMatches(clear,merging);
      if(currentGeneration!==generation)return;
      for(const index of clear){
        const old=board[index];
        if(old){const sprite=spriteEls.get(old.id);sprite?.remove();spriteEls.delete(old.id);}
        board[index]=null;
      }
      // The consumed pieces have now reached their shared destination.
      // Change the surviving art immediately, before the next gravity pass.
      const created=[];
      for(const [index,power] of spawns){
        if(clear.has(index))continue;
        const piece=board[index];
        if(piece){piece.s=power;created.push(index);}
      }
      render();
      // Formation is a reward moment: let the new special fully transform
      // before the column settles. No detached or overlapping transforms.
      await playCreatedPowerEffect(created);
      if(currentGeneration!==generation)return;
      const falling=applyGravity();
      render();
      updateHUD();
      await animatePositions(falling.fall,falling.spawn);
      if(currentGeneration!==generation)return;
      groups=matches(board);
      // A small visual beat between consecutive chains distinguishes
      // one cascade from the next without stalling ordinary single matches.
      if(groups.length && !REDUCED_MOTION)await sleep(MOTION.settle);
    }while((groups.length>0) && chain<40);
    if(currentGeneration!==generation)return;
    render();updateHUD();
    if(!eventRules&&progress>=goal && !REDUCED_MOTION){
      // Let the winning clear visibly land before opening the result sheet.
      await sleep(MOTION.celebrate);
      if(currentGeneration!==generation)return;
    }
    if(!eventRules&&progress>=goal){
      finish(true);
    }else if(moves<=0){
      finish(eventRules&&progress>=goal);
    }else{
      mode="playing";
      if(!findMove(board)){
        clearSpriteNodes();board=newBoard();render();
        toast("Sweet shuffle!");
      }
    }
  }
  function starsEarned(){
    const original=LEVELS[currentLevel].moves;
    const share=moves/original;
    return share>=.43?3:share>=.18?2:1;
  }
  function finish(won){
    if(eventRules&&reported)return;
    if(eventRules){reported=true;if(progress>=goal)score+=MISSION_BONUS;}
    mode=won?"won":"lost";
    settings.best=Math.max(settings.best,score);
    settings.levelBest[currentLevel]=Math.max(settings.levelBest[currentLevel]||0,score);
    if(won){
      const stars=starsEarned();
      settings.stars[currentLevel]=Math.max(settings.stars[currentLevel]||0,stars);
    }
    save();
    updateHUD();
    $("resultEyebrow").textContent=managed?"EVENT COMPLETE":won?"SWEET SUCCESS":"OUT OF MOVES";
    $("resultTitle").textContent=managed?"Final Score":won?"Level Complete!":"Snowed In!";
    $("resultStars").textContent=won?"★".repeat(starsEarned())+"☆".repeat(3-starsEarned()):"☆☆☆";
    $("resultScore").textContent=score.toLocaleString("en-GB");
    $("resultBest").textContent=settings.levelBest[currentLevel].toLocaleString("en-GB");
    $("resultMessage").textContent=won?"Goal cleared with "+moves+" moves left!":"You were "+Math.max(0,goal-progress).toLocaleString("en-GB")+" away from the goal.";
    if(eventRules)$("resultMessage").textContent=progress>=goal?"Challenge complete: +1,000 bonus points!":"All 24 moves used.";
    $("resultPrimaryLabel").textContent=won?(currentLevel===LEVELS.length-1?"All Levels Complete":"Next Level"):"Try Again";
    if(won){tone(760,.16);setTimeout(()=>tone(960,.22),130);}
    else tone(190,.26,"triangle");
    show("resultSheet");
{const launch=new URLSearchParams(location.search);if(launch.get("elfManaged")==="1"&&launch.get("elfDemo")!=="1"&&window.parent!==window)window.parent.postMessage({type:"elflympics-finish",version:1,game:"snowy-sweets",attemptId:launch.get("elfAttempt"),score:Number(score)},location.origin);}

  }
  function clickCell(i) {
    if(mode!=="playing"||hasOverlay())return;
    if(selected===i){selected=-1;render();return;}
    if(selected>=0 && adjacent(selected,i)){
      const a=selected;selected=-1;resolveTurn(a,i);return;
    }
    selected=i;render();tone(400,.045);
  }
  function clearDrag(drag){
    if(!drag)return;
    const a=cellAt(drag.i)?.querySelector(".piece");
    if(a)a.style.transform="";
    if(drag.b!=null){
      const b=cellAt(drag.b)?.querySelector(".piece");
      if(b)b.style.transform="";
      cellAt(drag.b)?.classList.remove("is-dragging");
    }
    cellAt(drag.i)?.classList.remove("is-dragging");
  }
  boardEl.addEventListener("pointerdown",e=>{
    const button=e.target.closest(".cell");
    if(!button||mode!=="playing"||hasOverlay())return;
    if(e.isPrimary===false)return;
    clearDrag(touch);
    touch={i:Number(button.dataset.index),x:e.clientX,y:e.clientY,pointer:e.pointerId,
      b:null,dx:0,dy:0,didDrag:false,step:cellStride()};
    try{boardEl.setPointerCapture(e.pointerId)}catch(_){}
  });
  boardEl.addEventListener("pointermove",e=>{
    if(!touch||touch.pointer!==e.pointerId||mode!=="playing")return;
    const drag=touch;
    const rawX=e.clientX-drag.x,rawY=e.clientY-drag.y;
    if(Math.max(Math.abs(rawX),Math.abs(rawY))<7&&!drag.didDrag)return;
    drag.didDrag=true;
    const horizontal=Math.abs(rawX)>=Math.abs(rawY);
    const step=drag.step;
    const candidate=drag.i+(horizontal?(rawX>=0?1:-1):(rawY>=0?N:-N));
    const next=adjacent(drag.i,candidate)?candidate:null;
    if(drag.b!==null&&drag.b!==next){
      const old=cellAt(drag.b)?.querySelector(".piece");
      if(old)old.style.transform="";
      cellAt(drag.b)?.classList.remove("is-dragging");
    }
    drag.b=next;
    if(next===null){const current=cellAt(drag.i)?.querySelector(".piece");if(current)current.style.transform="";drag.dx=0;drag.dy=0;return;}
    drag.dx=horizontal?Math.max(-step.x,Math.min(step.x,rawX)):0;
    drag.dy=horizontal?0:Math.max(-step.y,Math.min(step.y,rawY));
    const a=cellAt(drag.i),b=cellAt(next);
    a.classList.add("is-dragging");b.classList.add("is-dragging");
    const current=a.querySelector(".piece"),other=b.querySelector(".piece");
    if(current)current.style.transform="translate3d("+drag.dx+"px,"+drag.dy+"px,0)";
    if(other)other.style.transform="translate3d("+(-drag.dx*.28)+"px,"+(-drag.dy*.28)+"px,0)";
  });
  boardEl.addEventListener("pointerup",e=>{
    if(!touch||touch.pointer!==e.pointerId)return;
    const drag=touch;touch=null;
    const rawX=e.clientX-drag.x,rawY=e.clientY-drag.y;
    const horizontal=Math.abs(rawX)>=Math.abs(rawY);
    const dest=drag.i+(horizontal?(rawX>=0?1:-1):(rawY>=0?N:-N));
    if(Math.max(Math.abs(rawX),Math.abs(rawY))>17&&adjacent(drag.i,dest)){
      // If the finger took another direction at release, discard earlier preview.
      if(drag.b!==dest)clearDrag(drag);
      resolveTurn(drag.i,dest,drag.b===dest?drag:null);
    }else{
      clearDrag(drag);
      if(!drag.didDrag)clickCell(drag.i);
    }
  });
  for(const type of ["pointercancel","lostpointercapture"])boardEl.addEventListener(type,e=>{if(touch?.pointer===e.pointerId){clearDrag(touch);touch=null;}});
  window.addEventListener("blur",()=>{clearDrag(touch);touch=null;});
  boardEl.addEventListener("keydown",e=>{
    const b=e.target.closest(".cell");if(!b)return;
    const i=Number(b.dataset.index),next={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+N,ArrowUp:i-N}[e.key];
    if(e.key==="Enter"||e.key===" "){e.preventDefault();clickCell(i);}
    if(next!==undefined && adjacent(i,next)){
      e.preventDefault();boardEl.querySelectorAll(".cell").forEach(el=>el.tabIndex=-1);
      const target=boardEl.querySelector('[data-index="'+next+'"]');
      target.tabIndex=0;target.focus({preventScroll:true});
    }
  });
  function hint() {
    if(official||mode!=="playing"||hasOverlay())return;
    const possible=findMove(board);
    if(!possible)return toast("Shuffling...");
    selected=-1;render();
    possible.forEach(i=>cellAt(i)?.classList.add("hint"));
    toast("Try these sweets");
    tone(700,.08);
  }
  function showLevels() {
    if(managed||mode==="busy")return;
    $("levelsGrid").replaceChildren();
    LEVELS.forEach((level,i)=>{
      const button=document.createElement("button");button.type="button";
      button.className="levelChoice"+(i===currentLevel?" current":"");
      button.innerHTML="<span>"+String(i+1).padStart(2,"0")+"</span><small>"+("★".repeat(settings.stars[i]||0)||"PLAY")+"</small>";
      button.setAttribute("aria-label","Level "+(i+1)+(settings.stars[i]?", "+settings.stars[i]+" stars":""));
      button.addEventListener("click",()=>startLevel(i));
      $("levelsGrid").appendChild(button);
    });
    show("levelsSheet");
  }
  const bind=(id,fn)=>$(id).addEventListener("click",fn);
  bind("playButton",()=>{closeSheet("startSheet");mode="playing";});
  bind("startLevels",showLevels);
  bind("menuButton",()=>{if(mode==="playing"||mode==="won"||mode==="lost"){ $("menuBest").textContent=settings.best.toLocaleString("en-GB");show("menuSheet");}});
  bind("closeMenu",()=>closeSheet("menuSheet"));
  bind("soundButton",()=>{
    settings.sound=!settings.sound;save();
    $("soundLabel").textContent="Sound "+(settings.sound?"On":"Off");
    $("soundButton").querySelector("img").src="../assets/gamebox/kenney/icons/Game Icons/White/2x/"+(settings.sound?"audioOn":"audioOff")+".png";
    tone(640,.1);
  });
  bind("helpButton",()=>show("helpSheet"));
  bind("closeHelp",()=>closeSheet("helpSheet"));
  bind("levelPicker",showLevels);bind("openLevels",showLevels);
  bind("closeLevels",()=>closeSheet("levelsSheet"));
  bind("restartQuick",()=>{if(mode!=="busy"&&!hasOverlay())startLevel(currentLevel);});
  bind("menuRestart",()=>startLevel(currentLevel));
  bind("hintButton",hint);
  bind("resultPrimary",()=>{
    if(mode==="won" && currentLevel===LEVELS.length-1)showLevels();
    else if(mode==="won")startLevel(currentLevel+1);
    else startLevel(currentLevel);
  });
  bind("resultRetry",()=>startLevel(currentLevel));
  bind("resultLevels",showLevels);
  window.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      if($("helpSheet").classList.contains("show"))show("menuSheet");
      else if($("levelsSheet").classList.contains("show"))closeSheet("levelsSheet");
      else if($("menuSheet").classList.contains("show"))closeSheet("menuSheet");
    }
  });
  startLevel(Math.min(LEVELS.length-1,Math.max(0,Number(settings.last)||0)));
  $("startSheet").classList.add("show");
  $("playButton").textContent=managed?"Start 24-move run":"Play Level "+(currentLevel+1);
  if(eventRules){$("levelPicker").disabled=true;$("levelPicker").querySelector("small").textContent="EVENT";$("startSheet").querySelector("p").textContent="Make as many matches as you can in 24 moves. Complete the challenge shown above the board for a 1,000-point bonus."; }
  document.querySelectorAll(".splashPieces img").forEach((img,i)=>img.src=ART[[0,1,4,5][i]]);
  $("soundLabel").textContent="Sound "+(settings.sound?"On":"Off");
  $("soundButton").querySelector("img").src="../assets/gamebox/kenney/icons/Game Icons/White/2x/"+(settings.sound?"audioOn":"audioOff")+".png";
  for(const artwork of [...ART,...Object.values(powers).flat(),ULTIMATE_ART,GLASS]){const img=new Image();img.src=artwork;}
  for(const artwork of Object.values(FX_ART)){
    const img=new Image();img.src=artwork;
  }


  // The guide deliberately visits all three mission types. These are real game
  // boards and turns, isolated to ElfDemo; normal race selection is untouched.
  function lessonMove(cells,accept){
    for(let a=0;a<N*N;a++)for(const b of [a+1,a+N]){
      if(b>=N*N||!adjacent(a,b))continue;
      const tmp=cells[a];cells[a]=cells[b];cells[b]=tmp;
      const groups=matches(cells),hit=groups.length===1&&groups[0].indexes.length===3?groups[0].indexes:null;
      const target=hit?accept(hit,cells):null;
      cells[b]=cells[a];cells[a]=tmp;
      if(Number.isInteger(target)&&target>=0)return {pair:[a,b],target};
    }
    return null;
  }
  function prepareLesson(index,accept){
    startLevel(index,true);
    for(let tries=0;tries<120;tries++){
      const move=lessonMove(board,accept);
      if(move){render();updateHUD();return move;}
      clearSpriteNodes();board=newBoard();
    }
    throw Error("No challenge demonstration match available");
  }
  if(window.ElfDemo)window.ElfDemo.run(async d=>{
    await d.click("#playButton");await d.wait(180);
    const turn=async pair=>{await d.gesture(cellAt(pair[0]),cellAt(pair[0]),cellAt(pair[1]),330);while(mode==="busy")await d.wait(80);};
    const pair=findMove(board);if(!pair)throw Error("No match available");
    await d.say("Tap a sweet to select it.",cellAt(pair[0]));
    await d.tapAction(cellAt(pair[0]),()=>clickCell(pair[0]));
    await d.say("Tap a neighbouring sweet to swap them and match three or more.",cellAt(pair[1]));
    await d.tapAction(cellAt(pair[1]),()=>clickCell(pair[1]));
    while(mode==="busy")await d.wait(80);
    await d.wait(180);
    await d.say("Matched sweets disappear and new ones fall down.");
    const nextPair=findMove(board);
    if(nextPair&&mode==="playing"){await d.say("You can also swipe a sweet towards its neighbour.",cellAt(nextPair[0]));await turn(nextPair);}
    await d.say("Your bonus challenge is shown above the board. There are three types.",$("missionLabel"));
    const collect=prepareLesson(0,(hit,cells)=>cells[hit[0]].t===LEVELS[0].target?hit[0]:null);
    await d.say("COLLECT: Match the sweet pictured in your challenge to collect it.",$("missionIcon"));
    await d.say("Watch the collection counter increase as these matching sweets disappear.",cellAt(collect.target));
    await turn(collect.pair);
    const frozen=prepareLesson(9,(hit)=>hit.find(i=>ice[i]===2)??null);
    await d.say("BREAK ICE: Clear sweets on frozen squares to break the ice. Dark blue ice needs two hits.",cellAt(frozen.target));
    await turn(frozen.pair);
    await d.say("The ice counter shows how many hits are left. Special sweets can break ice too.",$("missionProgress"));
    const scoreMove=prepareLesson(2,hit=>hit[0]);
    await d.say("REACH A SCORE: Keep matching sweets until you reach the target shown.",$("missionProgress"));
    await turn(scoreMove.pair);
    await d.say("You have 24 moves. Complete your challenge for 1,000 bonus points, and keep matching to build your score.",$("missionProgress"));
  });

})();
