import { MAP_REGISTER, ENCOUNTER_PLACEMENT } from "./world-register.js";
export { MAP_REGISTER, ENCOUNTER_PLACEMENT };
import {questDialogue,npcDialogue} from "./story.js";
import {SCENIC_ISLANDS} from "./scenery-plan.js";
import {legacyLayout,applyNativeLayout,migrationCandidates} from "./layout-migration.js";
import {PIXEL_NOOK_OUTDOORS} from "./pixel-nook-outdoors.js";
import {PIXEL_NOOK_INTERIORS} from "./pixel-nook-interiors.js";
const id=(prefix,n)=>prefix+String(n).padStart(2,'0');
const step=(map,type,target,label)=>({map,type,target,label});
const I=(m,t,l)=>step(m,'interact',t,l), D=(m,t,l)=>step(m,'duel',t,l), P=(m,t,l)=>step(m,'puzzle',t,l), V=(m,l)=>step(m,'enter',m,l), A=(m,t,l)=>step(m,'action',t,l);
const mains=[
['A Book Worth Keeping',[],[I('I105','mentor','Meet Swinger Sam'),D('I105','C001','Win the introductory lesson'),A('I105','equip:T001','Equip Pokey Slap'),A('I105','use:Quick Sip','Practise using a recovery item')],{flag:'book',coins:100}],
['Smooth Talk, Sharp Looks',[],[I('O02','witness1','Ask the first patron'),I('O02','witness2','Ask the second patron'),I('I101','witness3','Check the booking ledger'),P('I101','E01','Compare the evidence'),D('I102','C012','Challenge Beau Dacious')],{badge:'E01',coins:180}],
["What's Missing from the Market?",[],[I('I106','stall','Inspect the displaced stall'),I('I106','RandySassy','Hear Randy and Sassy explain themselves'),I('I106','ledger','Retrieve the signed ledger'),I('I105','report','Report to Sam')],{flag:'C01',coins:110}],
['It Takes Two',['E01'],[I('O04','guide','Find the garden resident'),P('O05','P02a','Open the first paired route'),P('I202','P02b','Swap sides and unlock the practice hall'),D('I202','C024','Challenge Dee Light')],{badge:'E02',coins:220}],
["Don't Count Your Chickens",[],[P('I205','crateMaze','Find the hidden route through the crates'),I('I205','manuals','Recover the missing manuals'),D('I205','C013','Challenge Randy'),D('I205','C014','Challenge Sassy'),I('I205','specialistList','Recover the specialist list')],{flag:'C02',coins:130}],
['Built to Last',[],[I('I301','rules','Read the endurance rules'),P('I302','endurance','Complete the three endurance stations'),D('I302','C035','Challenge Ivor Longun')],{badge:'E03',coins:260}],
['A Sinking Feeling',[],[P('I306','P04','Operate the hoist and return latch'),D('I306','gang03','Stop the regional commander'),I('I306','permit','Recover the counterfeit permit')],{flag:'C03',coins:150}],
['Between a Rock and a Hard Place',[],[I('I401','rules','Learn the training court rules'),P('I402','P06','Move both blocks using the safety latch'),D('I402','C045','Challenge Max Power')],{badge:'E04',coins:300}],
['No Stone Unturned',[],[I('O15','crateMarks','Follow the crate marks'),I('I406','RandySassy','Confront the smugglers'),D('I406','C013','Rematch Randy'),D('I406','C014','Rematch Sassy'),D('I406','gang04','Stop the Head Banger'),I('I406','blacklist','Retrieve the blacklist and manual parts')],{flag:'C04',coins:180}],
['A Light Touch',[],[P('I502','quietRoute','Pass three token stations in order'),D('I502','C056','Challenge Tess Tickle')],{badge:'E05',coins:340}],
['Hearse Say',[],[I('I505','inscription','Read the archival inscription'),P('I506','P08','Unlock the crypt mechanism'),D('I506','gang05','Stop the Head Banger'),I('I506','specialist','Help the living specialist safely'),I('I506','archiveClue','Find the archive stair clue')],{flag:'C05',coins:200}],
['Perfect Your Form',[],[P('I602','P10','Align the three symbols from shared clues'),P('I602','comboDemo','Demonstrate a learned technique combination'),D('I602','C067','Challenge Hugh Knowhow')],{badge:'E06',coins:380}],
['Confidential Positions',[],[P('I605','P11','Match the archive index and ledger'),D('I605','gang06','Stop the regional Big Banger'),I('I605','instructor','Help the independent instructor'),I('I605','evidence','Recover the stolen records and committee clue')],{flag:'C06',coins:230}],
['Mind Over Matters',[],[I('I701','witness','Interview the reception witness'),P('I702','P12','Compare evidence and identify the counterfeit'),P('I702','statusDemo','Demonstrate a status-counter choice'),D('I702','C079','Challenge Anita Plan')],{badge:'E07',coins:420}],
['Terms and Conditions',[],[I('I705','receipt','Find the conflicting receipts'),D('I705','C013','Rematch Randy'),D('I705','C014','Rematch Sassy'),I('I705','buyerReceipt','Recover the buyer receipt')],{flag:'C07',coins:250}],
['The Full Monty',[],[P('I802','P13a','Operate the paired latch'),P('I802','loadout','Pass the three mastery stations'),D('I802','C090','Challenge Major Demeanour')],{badge:'E08',coins:460}],
['Rigged from the Start',[],[P('I805','P13b','Align the championship control panels'),D('I805','C089','Defeat Big Banger Basil'),I('I805','signedPlan','Recover the signed plan'),I('I803','gateAuthority','Submit the signed plan to the gate authority')],{flag:'C08',coins:290}],
['The Road to Mount Climax',[],[D('O28','C094','Clear the final blockade'),V('O29','Reach Championship Court'),I('I901','registration','Register for the Elite Foreplay')],{flag:'summit',coins:320}],
['Read the Room',[],[D('I902','C096','Win against Lady Forethought')],{flag:'L01',coins:500}],
['Go the Distance',[],[D('I903','C097','Win against Sir Endurance')],{flag:'L02',coins:520}],
["Don't Believe Your Eyes",[],[D('I904','C098','Win against Madame Misdirection')],{flag:'L03',coins:540}],
['Build to a Crescendo',[],[D('I905','C099','Win against Grand Crescendo')],{flag:'L04',coins:560}],
['The Grand Missionary',[],[D('I906','C100','Win the three-phase championship final')],{flag:'champion',coins:1000}],
['An Appointment at the Peak',[],[I('O30','epilogue','Celebrate the completed journey')],{flag:'postgame',coins:100}],
["Gotta Learn ’Em All!",[],[A('*','learned:100','Learn all one hundred signatures')],{flag:'completeRepertoire',coins:0}]
];
const sides=[
['First Impressions','MQ00',[I('O02','shopPatronA','Read a patron clue'),I('O02','shopPatronB','Read a second patron clue'),I('O02','shopPatronC','Read a third patron clue'),P('I103','P01','Match the item with the clue')],{coins:80,item:'Quick Sip'}],
['Poke Around','MQ00',[I('I105','practice','Review the teaching marker'),I('O03','practiceMarker','Follow the route marker'),D('I105','C001','Repeat the lesson')],{coins:80,item:'practice accessory'}],
['A Little Light Reading','MQ02',[I('I106','ledgerSide','Compare ledger names'),I('O02','secondWitness','Interview the second witness')],{coins:100,flag:'C010Rumour'}],
['Returning Customer','E04',[P('O03','boulderCrate','Move the marked boulder'),I('I103','returnCrate','Return the crate')],{flag:'marketStock',item:'Travel Token'}],
["Two's Company",'MQ03',[P('O05','P03a','Read the north and south clues'),P('I202','pairedAdvanced','Repeat with roles swapped')],{item:'accessory'}],
['Ripe for the Picking','MQ04',[P('I205','orchardSort','Sort the orchard crates'),I('O06','orchardClue','Read the uncovered marker')],{coins:100,item:'Quick Sip'}],
['Under the Lanterns','E02',[I('I206','duskClue','Read the lodge clue at dusk'),I('O07','rumourA','Ask first rumour resident'),I('O07','rumourB','Ask second rumour resident'),I('O07','rumourC','Ask third rumour resident')],{flag:'willowRumour'}],
['A Rare Arrangement','SQ07',[P('O07','P03b','Solve the bell order at dusk'),D('I206','C023','Challenge The Whispering Willow')],{coins:180}],
['A Bit of Staying Power','E03',[P('I302','enduranceSide','Plan the extended lap'),P('O11','staminaLap','Complete the longer stamina route')],{item:'endurance accessory'}],
['Taking the Waters','MQ06',[P('I303','P05','Restore the maintenance panels'),I('O09','maintenance','Report the successful repair')],{flag:'recoveryDiscount'}],
['Lost at the Strand','MQ06',[I('O11','clientClue','Follow the itinerary'),I('I305','client','Locate the missing client')],{coins:120,flag:'marathonRumour'}],
['The Long Appointment','SQ09+SQ11+E03',[I('I304','duskAppointment','Ask about the dusk appointment'),D('O11','C034','Challenge Marathon Dame at dusk')],{coins:200}],
['Heavy Going','E04',[P('O14','P07a','Solve the two-block puzzle'),I('I405','toolReturn','Report the result')],{item:'resistance equipment'}],
['A Room with a View','MQ08',[I('O15','crestA','Read the quarry crest'),I('O05','crestB','Read the woodland crest'),P('O14','crestGate','Open the garden shortcut')],{flag:'gardenShortcut',item:'gear'}],
['The Missing Toolkit','MQ08',[I('I403','toolA','Interview the first witness'),I('O14','toolB','Interview the second witness'),I('I403','toolC','Confirm the missing tool')],{flag:'guildStock',coins:150}],
['Strength of Character','SQ13+SQ15+T043',[P('O15','P07b','Move the marked loose blocks'),D('O15','C046','Challenge Mighty Mover')],{coins:220}],
['Quiet as a Mouse','E05',[P('I502','quietAdvanced','Pass the optional quiet route')],{item:'dexterity accessory'}],
['Dead Reckoning','MQ10',[I('I505','memorialA','Read the first historic clue'),I('O17','memorialB','Follow the memorial route'),I('I505','memorialC','Confirm the records')],{coins:140}],
["Sexton's Errand",'MQ10',[I('I504','lostSymbol','Ask about the misplaced symbols'),P('O18','niche','Find the hidden niche')],{flag:'cryptRumour',item:'Quick Sip'}],
['A Delicate Matter','SQ17+SQ18+T056',[P('I506','P09','Solve the midnight bell-and-lantern riddle'),D('I506','C057','Challenge the Midnight Matron')],{coins:240}],
['Lost in Translation','MQ11',[I('I604','glyph','Read the archive glyph'),P('I606','P11b','Match the recovered glyphs')],{flag:'echoClue'}],
['The Honest Chest','MQ12',[P('I605','ledgerSidePuzzle','Identify the altered ledger row'),I('O22','manualReturn','Return the missing manual')],{item:'defence accessory'}],
['Take the Long Way Round','E06',[P('O11','shortcutControl','Activate the marked control'),I('O22','shortcutConfirm','Confirm the opened route')],{flag:'vaultShortcut',item:'Travel Token'}],
['Echoes of Experience','SQ21+SQ22',[D('I606','C068','Challenge Vault Virtuoso')],{coins:260}],
['An Honest Night Out','MQ13',[I('I706','offerA','Compare the first offer'),I('O24','offerB','Check the second offer'),P('I706','honestOffer','Identify the honest receipt')],{item:'resistance accessory'}],
['The Right Company','MQ14',[I('I703','preferenceA','Read the stated preference'),P('I704','P12b','Match the consenting participants')],{flag:'traderDiscount',coins:180}],
['A Return to the Source','MQ14',[I('O25','sourceLedger','Collect the authenticated ledger'),I('I105','sourceReport','Return the ledger to Sam')],{item:'advanced tonic'}],
['Private Performance','SQ25+SQ26',[I('I706','privateAudience','Ask for the late evening audience'),D('I706','C080','Challenge the Unruffled Duchess')],{coins:280}],
['Practice Makes Perfect','E08',[P('I802','advancedDrill','Pass the optional balanced-loadout drill')],{item:'equipment upgrade token'}],
['Stairway Shortcut','E08+T056',[P('O27','stairLatch','Open the marked stair latch'),I('O18','stairConfirm','Confirm the crypt-side stairs')],{flag:'cryptShortcut',item:'Travel Token'}],
['Unfinished Business','MQ16',[P('I805','sabotagePatterns','Decode the remaining sabotage patterns'),I('O26','rankings','Check the preserved rankings')],{coins:230}],
['The Last Invitation','SQ29+SQ31',[I('O27','retiredGuard','Follow the retired guard route'),D('I804','C091','Challenge the Last Knight')],{coins:300}],
['The Best of Four','MQ21',[D('I902','C096','Rematch Lady Forethought'),D('I903','C097','Rematch Sir Endurance'),D('I904','C098','Rematch Madame Misdirection'),D('I905','C099','Rematch Grand Crescendo')],{flag:'eliteStamp'}],
['Together at the Top','MQ23',[P('O30','P14','Set both mirrors to the correct orientations')],{item:'complementary accessory'}],
['Road Home','MQ23',[I('O28','coach','Activate the summit return coach'),...['I101','I201','I301','I401','I501','I601','I701','I801'].map((m,i)=>I(m,'revisit','Revisit establishment '+(i+1)))],{flag:'coachDiscount'}],
['Loose Ends','MQ23',[A('*','side:4','Finish any four side quests'),I('I901','looseEnds','Review the remaining Book clues')],{flag:'loadoutPreset'}]
];
export const QUESTS={};
for(let n=0;n<mains.length;n++){const [title,requires,steps,reward]=mains[n];QUESTS[id('MQ',n)]={id:id('MQ',n),title,main:true,requires:[...(n?[id('MQ',n-1)]:[]),...requires],steps,reward};}
for(let n=0;n<sides.length;n++){const [title,requires,steps,reward]=sides[n];QUESTS[id('SQ',n+1)]={id:id('SQ',n+1),title,main:false,requires:requires.split('+'),steps,reward};}
export const BADGES={E01:'Silver Tongue',E02:'Perfect Pair',E03:'Staying Power',E04:'Iron Grip',E05:'Light Touch',E06:'Finesse',E07:'Clever Cunning',E08:'Full Monty'};
export const HELPERS=['Penny Page','Fern Leaf','Patience Vale','Rocky Rhodes','Vera Vale','Dotty Index','Connie Keyes','Stan D. Firm','Kit Climbor'].map((name,i)=>({id:'helper'+(i+1),name,region:'R0'+(i+1),home:['I105','I203','I305','I405','I504','I604','I703','I804','I901'][i]}));
export function makeQuestState(){return {completed:[],flags:{},badges:[],objectiveProgress:{},learned:[],daypart:'morning',coins:0,items:{},puzzles:{},visit:null,position:{map:'O01',x:17,y:15},helper:null};}
export function hasRequirement(s,r){return !r||s.completed?.includes(r)||s.badges?.includes(r)||s.learned?.includes(r)||!!s.flags?.[r]||(r==='all8'&&s.badges?.length===8);}
export function questAvailable(q,s){return q.requires.every(r=>hasRequirement(s,r))&&!s.completed.includes(q.id);}
export function getActiveObjective(s){const q=Object.values(QUESTS).find(q=>q.main&&questAvailable(q,s));if(!q)return null;const index=s.objectiveProgress[q.id]||0;return {questId:q.id,title:q.title,step:q.steps[index],index,total:q.steps.length};}
export function getQuestJournal(s){return Object.values(QUESTS).filter(q=>q.main||q.requires.every(r=>hasRequirement(s,r))).map(q=>({id:q.id,title:q.title,completed:s.completed.includes(q.id),active:questAvailable(q,s),step:q.steps[s.objectiveProgress[q.id]||0],index:s.objectiveProgress[q.id]||0,total:q.steps.length}));}
function reward(s,r){if(r.flag)s.flags[r.flag]=true;if(r.badge&&!s.badges.includes(r.badge))s.badges.push(r.badge);if(r.coins)s.coins+=r.coins;if(r.item)s.items[r.item]=(s.items[r.item]||0)+1;}
function matchStep(st,e,s){if(!st||st.type!==e.type||(st.map!=='*'&&st.map!==e.map)||st.target!==e.target)return false;
 if(st.target==='learned:100')return s.learned.length===100;
 if(st.target==='side:4')return s.completed.filter(x=>x.startsWith('SQ')).length>=4;
 if(st.target==='duskClue'||st.target==='P03b'||st.target==='C023'||st.target==='duskAppointment'||st.target==='C034')return s.daypart==='dusk'||s.daypart==='evening';
 if(st.target==='P09'||st.target==='C057')return s.daypart==='midnight';
 if(st.target==='privateAudience'||st.target==='C080')return s.daypart==='late evening'||s.daypart==='midnight';
 return true;}
export function questEvent(s,e){const done=[];let accepted=false;for(const q of Object.values(QUESTS)){if(!questAvailable(q,s))continue;const n=s.objectiveProgress[q.id]||0;if(!matchStep(q.steps[n],e,s))continue;accepted=true;s.objectiveProgress[q.id]=n+1;if(n+1===q.steps.length){s.completed.push(q.id);reward(s,q.reward);done.push(q.id);}}
 if(s.completed.includes('MQ16')&&s.badges.length===8&&e.type==='interact'&&e.target==='watchBell'&&e.map==='I803'){if(!s.flags.KEY09){s.flags.KEY09=true;s.items['Watchman’s Bell']=1;accepted=true;}}
 if(e.type==='interact'&&e.target==='watchGate'&&['O10','O27'].includes(e.map)&&s.flags.KEY09&&hasRequirement(s,'MQ16')&&s.badges.length===8){s.flags.watchmansGateOpen=true;accepted=true;}
 return {accepted,completed:done,reward:done.map(q=>QUESTS[q].reward),message:done.length?done.map(q=>QUESTS[q].title+' completed').join(', '):accepted?'Objective updated':'No active objective matches this interaction.'};}

// Authored routes. Every rectangle is solid terrain; sparse path branches remain walkable.
// [x,y,w,h,glyph] uses native tile coordinates. No externally generated art.
const OUTDOOR={
 O01:[[8,7,8,3,'w'],[19,5,6,7,'w'],[3,20,8,3,'w'],[25,20,6,7,'w'],[11,3,2,4,'t'],[23,1,2,4,'t'],[12,15,2,4,'t'],[21,15,2,4,'t'],[4,11,3,3,'f'],[28,11,3,3,'f']],
 O02:[[2,3,8,5,'w'],[19,3,8,5,'w'],[3,13,5,5,'w'],[18,15,9,4,'w'],[10,8,2,4,'c'],[17,9,2,4,'c']],
 O03:[[4,4,12,6,'t'],[20,3,12,4,'t'],[3,15,12,6,'t'],[21,17,15,4,'t'],[26,9,3,7,'f'],[13,11,4,3,'r']],
 O04:[[3,3,10,6,'t'],[21,3,9,8,'w'],[3,18,10,7,'w'],[23,20,8,6,'t'],[14,6,5,2,'f'],[15,17,5,2,'f']],
 O05:[[2,5,14,3,'f'],[19,5,11,3,'f'],[34,5,5,12,'f'],[7,11,3,9,'f'],[13,15,14,3,'f'],[25,20,10,3,'f'],[3,23,15,4,'t'],[29,9,3,6,'t']],
 O06:[[2,3,31,2,'f'],[2,6,2,13,'f'],[30,6,3,12,'f'],[8,6,3,5,'t'],[14,6,3,5,'t'],[20,6,3,5,'t'],[8,16,3,5,'t'],[20,16,3,5,'t'],[26,19,6,4,'w']],
 O07:[[3,3,10,6,'w'],[21,3,6,6,'t'],[4,16,7,5,'f'],[19,15,7,5,'f'],[12,10,2,2,'l'],[16,10,2,2,'l']],
 O08:[[3,3,7,10,'r'],[25,3,7,7,'w'],[3,18,9,6,'w'],[23,17,8,7,'r'],[15,3,3,7,'r'],[13,15,2,3,'o']],
 O09:[[3,3,11,8,'w'],[21,4,7,7,'r'],[3,17,6,6,'r'],[19,17,9,6,'w'],[13,13,5,1,'f']],
 O10:[[4,3,12,5,'r'],[22,2,15,6,'r'],[5,15,12,6,'r'],[24,17,14,4,'r'],[24,9,9,3,'w'],[16,10,2,4,'r']],
 O11:[[3,3,12,6,'r'],[26,3,8,8,'r'],[3,17,5,7,'r'],[14,18,14,3,'r'],[29,14,6,9,'r'],[13,11,2,4,'o']],
 O12:[[3,4,9,6,'w'],[24,3,8,7,'r'],[4,17,8,5,'r'],[24,17,8,5,'w'],[17,3,3,5,'r'],[13,13,2,2,'r']],
 O13:[[3,3,13,10,'r'],[24,3,16,6,'r'],[3,19,13,8,'r'],[23,23,17,4,'r'],[28,11,11,6,'r'],[17,10,3,7,'r']],
 O14:[[3,3,10,7,'w'],[24,3,8,7,'r'],[4,19,7,5,'w'],[24,20,9,5,'r'],[13,4,3,7,'r'],[15,14,5,2,'r']],
 O15:[[3,3,27,4,'r'],[3,8,8,5,'r'],[21,8,9,8,'r'],[3,18,9,8,'r'],[21,21,9,5,'r'],[13,11,3,7,'r']],
 O16:[[3,3,10,6,'w'],[23,3,7,6,'t'],[3,17,8,5,'w'],[24,18,6,5,'f'],[16,3,4,4,'t']],
 O17:[[3,3,15,2,'f'],[23,3,14,2,'f'],[3,7,2,17,'f'],[34,7,3,17,'f'],...[[7,8],[11,8],[15,8],[7,15],[11,15],[15,15],[25,8],[29,8],[25,15],[29,15],[10,23],[26,23]].map(([x,y])=>[x,y,1,1,'l'])],
 O18:[[3,3,9,6,'w'],[20,3,8,6,'w'],[3,11,2,12,'f'],[26,11,2,12,'f'],[10,19,3,4,'l'],[18,19,3,4,'l']],
 O19:[[3,3,10,8,'r'],[24,3,7,8,'r'],[3,16,11,6,'r'],[22,14,9,8,'r'],[15,9,4,3,'r']],
 O20:[[3,3,13,5,'w'],[24,3,13,7,'w'],[3,16,9,10,'w'],[25,18,12,8,'w'],[15,12,3,9,'w'],[22,11,3,3,'w']],
 O21:[[3,3,10,8,'w'],[24,3,9,8,'w'],[3,18,11,7,'w'],[23,18,10,7,'w'],[14,8,3,5,'w'],[19,14,3,6,'w']],
 O22:[[3,3,16,4,'w'],[26,3,17,4,'w'],[3,11,12,4,'w'],[18,11,11,4,'w'],[33,11,10,4,'w'],[3,20,15,3,'w'],[29,20,14,3,'w']],
 O23:[[3,3,9,8,'w'],[25,3,8,8,'w'],[3,19,10,6,'w'],[24,19,9,6,'w'],[14,4,4,3,'t'],[18,15,2,2,'l']],
 O24:[[3,3,10,8,'w'],[20,3,7,8,'w'],[3,15,8,6,'w'],[18,16,9,5,'w'],[15,9,2,4,'c']],
 O25:[[3,3,10,7,'w'],[26,3,9,7,'w'],[3,18,12,7,'w'],[25,18,10,7,'w'],[16,4,6,2,'f'],[17,18,4,2,'t']],
 O26:[[3,3,12,8,'w'],[27,3,12,8,'w'],[4,19,10,8,'w'],[27,19,11,8,'w'],[17,8,2,5,'w'],[23,8,2,5,'w']],
 O27:[[3,3,9,9,'w'],[24,3,9,9,'w'],[3,18,9,7,'w'],[24,18,9,7,'w'],[15,4,5,3,'w'],[15,21,5,3,'w']],
 O28:[[3,3,15,6,'r'],[26,3,15,6,'r'],[3,12,11,5,'r'],[29,12,12,6,'r'],[3,21,13,6,'r'],[25,23,16,4,'r'],[19,7,3,7,'r']],
 O29:[[3,3,10,7,'w'],[26,3,9,7,'w'],[3,20,10,7,'f'],[26,20,9,7,'f'],[14,8,3,4,'l'],[22,8,3,4,'l']],
 O30:[[3,3,9,8,'r'],[23,3,8,8,'r'],[3,18,8,6,'f'],[23,18,8,6,'f'],[13,4,8,4,'w'],[14,18,2,2,'l'],[18,18,2,2,'l']]
};
// Individual road spines, courtyards and branching passages (tile-grid bends).
const ROADS={
 O01:[[[17,26],[17,14],[9,14],[9,10]],[[17,14],[20,14],[20,12]],[[20,14],[29,14]],[[17,14],[17,2]]],
 O02:[[[1,11],[11,11],[11,8],[16,8],[16,12],[28,12]],[[15,20],[15,12],[12,12],[12,2]]],
 O03:[[[1,12],[18,12],[18,3],[37,3]],[[18,12],[18,20],[38,20]],[[18,12],[17,12],[17,22]]],
 O04:[[[1,15],[14,15],[14,10],[29,10],[29,1]],[[14,15],[18,15],[18,26],[32,26]],[[14,15],[7,15],[7,10]]],
 O05:[[[2,17],[5,17],[5,9],[16,9],[16,12],[30,12],[30,24],[40,24]],[[21,12],[21,4],[32,4],[32,2]],[[16,12],[16,20],[20,20],[20,28]]],
 O06:[[[1,13],[28,13],[28,7],[34,7]],[[18,13],[18,23],[34,23]],[[18,13],[18,3]]],
 O07:[[[2,13],[9,13],[9,9],[24,9],[24,13],[28,13]],[[15,9],[15,22]],[[15,9],[15,2]]],
 O08:[[[3,15],[16,15],[16,8],[23,8],[23,15],[34,15]],[[16,15],[16,26]],[[16,8],[16,2]]],
 O09:[[[2,13],[11,13],[11,11],[20,11],[20,15],[30,15]],[[16,11],[16,3]],[[16,11],[16,24]]],
 O10:[[[1,11],[18,11],[18,8],[21,8],[21,14],[40,14]],[[18,11],[18,22]],[[21,8],[21,2]]],
 O11:[[[1,13],[11,13],[11,9],[24,9],[24,15],[36,15]],[[19,9],[19,3]],[[19,9],[19,26]]],
 O12:[[[1,14],[12,14],[12,10],[22,10],[22,14],[34,14]],[[17,10],[17,24]],[[17,10],[17,2]]],
 O13:[[[1,15],[15,15],[15,8],[22,8],[22,20],[42,20]],[[22,8],[22,2]],[[22,20],[22,28]]],
 O14:[[[1,13],[11,13],[11,10],[21,10],[21,16],[34,16]],[[21,10],[21,2]],[[12,13],[12,26]]],
 O15:[[[1,15],[12,15],[12,9],[17,9],[17,17],[32,17]],[[17,9],[17,3]],[[17,17],[17,28]]],
 O16:[[[1,13],[14,13],[14,8],[20,8],[20,13],[32,13]],[[14,13],[14,24]],[[20,8],[20,2]]],
 O17:[[[1,13],[19,13],[19,6],[39-1,6]],[[19,13],[19,27],[34,27]],[[19,6],[19,2]]],
 O18:[[[1,14],[11,14],[11,10],[23,10],[23,14],[30,14]],[[16,10],[16,2]],[[16,10],[16,26]]],
 O19:[[[1,13],[12,13],[12,10],[20,10],[20,13],[32,13]],[[17,10],[17,2]],[[17,13],[17,24]]],
 O20:[[[1,14],[12,14],[12,10],[22,10],[22,15],[38,15]],[[22,10],[22,2]],[[22,15],[22,28]]],
 O21:[[[1,14],[13,14],[13,11],[23,11],[23,15],[34,15]],[[18,11],[18,2]],[[18,15],[18,26]]],
 O22:[[[1,8],[44,8]],[[1,17],[44,17]],[[8,8],[8,17]],[[22,2],[22,8]],[[22,17],[22,24]],[[36,8],[36,17]]],
 O23:[[[1,13],[12,13],[12,10],[22,10],[22,13],[34,13]],[[17,10],[17,2]],[[17,13],[17,26]]],
 O24:[[[1,12],[11,12],[11,10],[18,10],[18,14],[28,14]],[[15,10],[15,2]],[[15,14],[15,22]]],
 O25:[[[1,13],[14,13],[14,10],[24,10],[24,13],[36,13]],[[19,10],[19,2]],[[19,13],[19,26]]],
 O26:[[[1,15],[15,15],[15,12],[26,12],[26,15],[40,15]],[[21,12],[21,2]],[[21,15],[21,28]]],
 O27:[[[1,14],[13,14],[13,10],[23,10],[23,14],[34,14]],[[18,10],[18,2]],[[18,14],[18,26]]],
 O28:[[[1,18],[15,18],[15,12],[24,12],[24,6],[42,6]],[[24,6],[24,2]],[[24,12],[24,22],[42,22]],[[15,18],[15,28]]],
 O29:[[[1,15],[13,15],[13,12],[25,12],[25,15],[36,15]],[[19,12],[19,2]],[[19,15],[19,28]]],
 O30:[[[1,14],[12,14],[12,10],[22,10],[22,14],[32,14]],[[17,10],[17,2]],[[17,14],[17,26]]]
};
const ROOM_STYLES={
 I101:'reception',I102:'arena',I103:'shop',I104:'inn',I105:'study',I106:'store',
 I201:'reception',I202:'dual',I203:'cottage',I204:'inn',I205:'store',I206:'study',
 I301:'reception',I302:'training',I303:'dual',I304:'inn',I305:'study',I306:'relay',
 I401:'reception',I402:'training',I403:'shop',I404:'inn',I405:'cottage',I406:'maze',
 I501:'reception',I502:'quiet',I503:'shop',I504:'cottage',I505:'study',I506:'maze',
 I601:'reception',I602:'symbols',I603:'shop',I604:'study',I605:'maze',I606:'symbols',
 I701:'reception',I702:'symbols',I703:'inn',I704:'shop',I705:'store',I706:'wild',
 I801:'reception',I802:'training',I803:'study',I804:'inn',I805:'relay',
 I901:'lounge',I902:'arena',I903:'training',I904:'quiet',I905:'symbols',I906:'sanctuary'
};
const THEMES=['market','garden','stone','stone','cemetery','castle','market','castle','stone'];
const INTERIOR_THEME={I406:'castle',I506:'castle',I601:'castle',I602:'castle',I603:'castle',I604:'castle',I605:'military',I606:'castle',I706:'garden',I801:'castle',I802:'castle',I803:'castle',I804:'castle',I805:'base',I901:'castle',I902:'castle',I903:'castle',I904:'castle',I905:'castle',I906:'castle'};
const BLOCKED=new Set(['w','f','t','r','o','a','c','l','x']);
const mid=(n)=>Math.floor(n/2);
function paint(grid,x,y,w,h,t){for(let yy=Math.max(1,y);yy<Math.min(grid.length-1,y+h);yy++)for(let xx=Math.max(1,x);xx<Math.min(grid[0].length-1,x+w);xx++)grid[yy][xx]=t;}
function line(grid,a,b,t='p'){let [x,y]=a;while(x!==b[0]){if(x>0&&x<grid[0].length-1&&y>0&&y<grid.length-1)grid[y][x]=t;x+=Math.sign(b[0]-x);}while(y!==b[1]){if(x>0&&x<grid[0].length-1&&y>0&&y<grid.length-1)grid[y][x]=t;y+=Math.sign(b[1]-y);}if(x>0&&y>0&&x<grid[0].length-1&&y<grid.length-1)grid[y][x]=t;}
function room(grid,style,w,h,zones=[]){const mx=mid(w),my=mid(h),r=(x,y,ww,hh,t='w')=>{paint(grid,x,y,ww,hh,t);zones.push([x,y,ww,hh,t]);};
 switch(style){
 case 'reception':r(2,3,mx-3,2,'c');r(w-5,3,2,4,'l');r(2,my+1,3,2,'o');break;
 case 'shop':r(2,2,w-4,1,'c');r(3,5,2,h-8,'c');r(w-5,5,2,h-8,'c');break;
 case 'inn':r(2,2,1,my-1);r(mx-2,2,1,my-2);r(w-5,3,2,3,'c');r(2,my+1,4,2,'c');break;
 case 'study':r(2,2,w-4,1,'c');r(2,4,2,my-3,'c');r(w-5,5,2,3,'c');r(mx-1,my+1,3,1,'o');break;
 case 'cottage':r(2,2,4,2,'c');r(w-5,2,2,2,'c');r(3,h-4,2,1,'o');break;
 case 'store':r(3,3,3,my-4,'o');r(mx-3,4,2,my-3,'o');r(w-6,3,3,my-4,'o');r(3,my+2,mx-4,2,'o');r(mx+2,my+3,4,2,'o');break;
 case 'dual':r(mx,2,1,my-3);r(mx,my+3,1,h-my-5);r(3,3,4,3,'c');r(w-7,3,4,3,'c');r(3,h-6,4,2,'l');r(w-7,h-6,4,2,'l');break;
 case 'relay':r(mx-1,2,2,my-4);r(mx-1,my+3,2,h-my-5);r(3,4,3,2,'c');r(w-6,h-6,3,2,'c');break;
 case 'training':r(3,3,4,3,'l');r(w-7,3,4,3,'l');r(3,my+1,2,4,'o');r(mx-2,5,4,2,'o');r(w-5,my+1,2,4,'o');break;
 case 'quiet':r(3,4,mx-5,1,'f');r(mx+2,4,mx-5,1,'f');r(3,my+1,mx-7,1,'f');r(mx-1,my+4,mx-3,1,'f');r(4,7,2,2,'l');r(w-6,7,2,2,'l');break;
 case 'maze':r(3,4,mx-5,2);r(mx+2,4,mx-5,2);r(3,my-1,2,my-3);r(mx-3,my-1,2,my-4);r(mx+4,my+1,mx-6,2);r(w-5,7,2,my-5);break;
 case 'symbols':r(3,3,4,3,'l');r(w-7,3,4,3,'l');r(mx-2,my+1,4,2,'l');r(3,h-6,3,2,'c');break;
 case 'arena':r(3,3,3,3,'l');r(w-6,3,3,3,'l');r(3,h-6,3,3,'l');r(w-6,h-6,3,3,'l');break;
 case 'lounge':r(2,3,6,2,'c');r(w-8,3,6,2,'c');r(mx-2,my-1,4,2,'l');break;
 case 'sanctuary':r(mx-4,3,8,3,'l');r(3,3,3,5,'w');r(w-6,3,3,5,'w');r(5,my-2,2,6,'l');r(w-7,my-2,2,6,'l');break;
 case 'wild':r(2,3,w-4,2,'c');r(2,10,w-4,1,'f');r(5,14,4,3,'t');r(18,15,4,3,'t');r(30,15,4,3,'t');r(8,24,3,2,'l');r(27,24,3,2,'l');grid[10][mx]='q';break;
 }}
export const WORLD={};
for(const data of Object.values(MAP_REGISTER)){
 const {id,width:w,height:h}=data, outdoor=id[0]==='O', theme=outdoor?THEMES[Number(data.region.slice(-1))-1]:(INTERIOR_THEME[id]||'interior'),grid=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x===0||x===w-1||y===0||y===h-1?(outdoor?'x':'w'):(outdoor?'g':'p')));
 const authoredZones=[];if(outdoor){for(const a of OUTDOOR[id]){paint(grid,...a);authoredZones.push(a);}for(const path of ROADS[id])for(let i=1;i<path.length;i++)line(grid,path[i-1],path[i]);} else room(grid,ROOM_STYLES[id],w,h,authoredZones);
 if(id==='O01')paint(grid,15,12,5,6,'p');
 const spawn={x:mid(w),y:id==='O01'?15:h-3};grid[spawn.y][spawn.x]='p';
 WORLD[id]={...data,theme,spawn,tiles:grid,authoredZones,sceneryZones:[],portals:[],npcs:[],objects:[],kind:outdoor?'route':'interior'};
}
const edge=(a,b,gate=null,label=null)=>link(a,b,gate,label);
function freePosition(m,preferred=null,zone=null){let cand=[];for(let y=2;y<m.height-2;y++)for(let x=2;x<m.width-2;x++){if(zone&&!zone(x,y))continue;if(BLOCKED.has(m.tiles[y][x])||m.tiles[y][x]==='q'||m.portals.some(o=>o.x===x&&o.y===y)||m.npcs.some(o=>o.x===x&&o.y===y)||m.objects.some(o=>o.x===x&&o.y===y)||m.spawn.x===x&&m.spawn.y===y)continue;cand.push({x,y});}
 if(!cand.length)throw Error('No space '+m.id);const p=preferred||[mid(m.width),mid(m.height)];cand.sort((a,b)=>Math.abs(a.x-p[0])+Math.abs(a.y-p[1])-Math.abs(b.x-p[0])-Math.abs(b.y-p[1]));return cand[0];}
function link(a,b,gate,label){
 const A=WORLD[a],B=WORLD[b];if(!A||!B)throw Error('Bad map '+a+' '+b);
 const anchor=m=>[[mid(m.width),1],[m.width-2,mid(m.height)],[1,mid(m.height)],[mid(m.width),m.height-2],[m.width-5,2],[4,2],[m.width-6,m.height-3],[4,m.height-3]][m.portals.length%8];
 const doorPosition=(m,other)=>{
   const preferred=m.id==='O01'&&other.id==='I101'?[20,12]:m.id==='O01'&&other.id==='I104'?[9,10]:anchor(m), zone=m.id==='I706'?(_,y)=>y<9:null;
   const child=other.parent===m.id;const candidates=[];
   for(let y=1;y<m.height-1;y++)for(let x=1;x<m.width-1;x++){
     if(zone&&!zone(x,y)||BLOCKED.has(m.tiles[y][x])||m.tiles[y][x]==='q'||m.portals.some(p=>p.x===x&&p.y===y)||m.spawn.x===x&&m.spawn.y===y) continue;
     let rooted=child?m.tiles[y-1]?.[x]==='w'||m.tiles[y]?.[x-1]==='w'||m.tiles[y]?.[x+1]==='w':x===1||y===1||x===m.width-2||y===m.height-2;
     if(rooted)candidates.push({x,y});
   }
   candidates.sort((a,b)=>Math.abs(a.x-preferred[0])+Math.abs(a.y-preferred[1])-Math.abs(b.x-preferred[0])-Math.abs(b.y-preferred[1]));
   return candidates[0]||freePosition(m,preferred,zone);
 };
 const pa=doorPosition(A,B),pb=doorPosition(B,A);
 const name=label||B.name,reverse=label||A.name, p1={...pa,id:a+'>'+b,to:b,xTo:pb.x,yTo:pb.y,gate,label:name},p2={...pb,id:b+'>'+a,to:a,xTo:pa.x,yTo:pa.y,gate,label:reverse};
 A.portals.push(p1);B.portals.push(p2);A.tiles[pa.y][pa.x]=gate?'q':'d';B.tiles[pb.y][pb.x]=gate?'q':'d';
}
const within=[['O01','O02'],['O02','O03'],['O04','O05'],['O05','O06'],['O04','O07'],['O08','O09'],['O09','O11'],['O08','O10'],['O12','O13'],['O13','O14'],['O14','O15'],['O12','O14'],['O16','O17'],['O17','O18'],['O19','O20'],['O20','O21'],['O21','O22'],['O20','O22'],['O23','O24'],['O24','O25'],['O23','O25'],['O26','O27'],['O28','O29'],['O29','O30']];
within.forEach(a=>edge(...a));
[
 ['O03','O04',['E01','MQ02']],['O03','O08',['E02','MQ04']],['O11','O12',['E03','MQ06']],['O06','O13',['E03','MQ06']],['O13','O16',['E04','MQ08']],['I506','O19',['E05','MQ10']],['O22','O23',['E06','MQ12']],['O10','O25',['E06','MQ12']],['O25','O26',['E07','MQ14']],['O26','O28',['all8','MQ16','C08']],['O05','O14',['gardenShortcut']],['O11','O22',['vaultShortcut']],['O18','O27',['cryptShortcut']],['O10','O27',['watchmansGateOpen'],'Watchman’s Gate'],['O28','O03',['postgame'],'Summit Return Coach']
].forEach(a=>edge(...a));
const doorGates={I102:['MQ00'],I202:['MQ02'],I302:['MQ04'],I402:['MQ06'],I502:['MQ08'],I602:['MQ10'],I702:['MQ12'],I802:['MQ14'],I901:['all8','C08'],I902:['MQ17'],I903:['L01'],I904:['L02'],I905:['L03'],I906:['MQ21','C08']};
for(const m of Object.values(WORLD))if(m.parent)edge(m.parent,m.id,doorGates[m.id]||null);
export function canEnter(portal,s){return !portal.gate||portal.gate.every(g=>hasRequirement(s,g));}
export function tileWalkable(map,x,y,s){const m=typeof map==='string'?WORLD[map]:map;if(!m||!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=m.width||y>=m.height)return false;const t=m.tiles[y][x];if(BLOCKED.has(t))return false; if(t==='q'){const p=m.portals.find(p=>p.x===x&&p.y===y);return p?canEnter(p,s):m.id==='I706'&&!!s.visit&&s.visit.phase==='active';}return true;}
const short=s=>s.split(' — ')[0].split(' – ')[0];
function place(m,kind,id,name,data={},preferred=null,zone=null){const pos=freePosition(m,preferred,zone),o={...pos,id,name,kind,...data};(kind==='npc'?m.npcs:m.objects).push(o);return o;}
const wildIds=new Set(['C075','C076','C078']);
for(const e of ENCOUNTER_PLACEMENT){
 const questDuel=Object.values(QUESTS).flatMap(q=>q.steps).find(s=>s.type==='duel'&&s.target===e.encounter_id);const mId=questDuel?.map||e.map_ids.match(/[OI]\d{2,3}/g)?.[0];if(!mId||!WORLD[mId])throw Error(e.encounter_id+' missing '+mId);
 const m=WORLD[mId],rare=e.rarity,member=wildIds.has(e.encounter_id),i=Number(e.encounter_id.slice(1)),x=3+(i*7)%(m.width-6),y=3+(i*11)%(m.height-6);
 place(m,'npc',e.encounter_id,short(e.character),{encounterId:e.encounter_id,art:e.native_art_slot,rarity:rare,dialogue:npcDialogue(m.id,e.encounter_id),member,challengeRule:e.discovery},member?[6+(i%3)*12,20+(i%2)*6]:[x,y],m.id==='I706'?member?(_,yy)=>yy>11:(_,yy)=>yy<10:null);
}
for(const [map,ids] of Object.entries({I106:['RandySassy'],I406:['C013','C014','gang04','RandySassy'],I705:['C013','C014'],I306:['gang03'],I506:['gang05'],I605:['gang06']}))for(const id of ids){if(id==='RandySassy')continue;const e=ENCOUNTER_PLACEMENT.find(e=>e.encounter_id===id);place(WORLD[map],'npc',id,e?short(e.character):'Gang Banger Commander',{encounterId:id,art:e?.native_art_slot||'P30/V01',dialogue:npcDialogue(map,id),challengeRule:e?.discovery||'Advance the current story to challenge this commander.',rematch:!!e},[mid(WORLD[map].width)+2,mid(WORLD[map].height)]);}
for(const h of HELPERS)place(WORLD[h.home],'npc',h.id,h.name,{helperId:h.id,spriteId:'H'+String(Number(h.region.slice(-1))).padStart(2,'0'),dialogue:'I know these local routes. Ask me to help with the area puzzles.'},[3,3]);
for(const q of Object.values(QUESTS))for(const st of q.steps){if(st.type!=='interact'&&st.type!=='puzzle')continue;const m=WORLD[st.map];if(!m)continue;if(m.objects.some(o=>o.id===st.target))continue;const n=m.objects.length,x=3+(n*5)%Math.max(1,m.width-6),y=3+(n*7)%Math.max(1,m.height-6);
 place(m,'object',st.target,st.label,{questId:q.id,kind:st.type,dialogue:questDialogue(st.map,st.target,st.label)},[x,y],m.id==='I706'?(_,yy)=>yy<10:null);}
for(const [map,id,name,text] of [['I803','watchBell','Watchman’s Bell','The gate officer will issue the bell once all eight badges and evidence are submitted.'],['O10','watchGate','Sleeping Watchman','I am off duty until I hear the proper bell.'],['O27','watchGate','Sleeping Watchman','I am off duty until I hear the proper bell.'],['I706','wildAdmission','The Wild Side reception','Ask for an invitation and choose your visit daypart.'],['O01','intro','Welcome to Little Thrustwick','Find Swinger Sam in his study along Market Lane.']])place(WORLD[map],'object',id,name,{kind:'interact',dialogue:questDialogue(map,id,text)},[mid(WORLD[map].width),4],map==='I706'?(_,y)=>y<10:null);
 export function getInteractions(map,x,y,s){const m=typeof map==='string'?WORLD[map]:map;return [...m.portals.map(p=>({...p,kind:'portal',name:p.label,locked:!canEnter(p,s)})),...m.npcs,...m.objects].filter(p=>Math.abs(p.x-x)+Math.abs(p.y-y)<=1);}
export function encounterAvailable(enc,s,map){const n=enc.encounterId||enc.id;
 if(wildIds.has(n))return map==='I706'&&(s.visit?.phase==='active'||s.visit?.phase==='pendingBattle'&&s.visit.pendingEncounter===n)&&s.visit.daypart===({C075:'morning',C076:'evening',C078:'afternoon'}[n])&&s.flags['wildQualified:'+n];
 const q=Object.values(QUESTS).find(q=>q.main&&q.steps.some(x=>x.type==='duel'&&x.target===n&&x.map===map));
 if(q){const i=s.objectiveProgress[q.id]||0;return s.completed.includes(q.id)||questAvailable(q,s)&&q.steps[i]?.target===n;}
 const condition={C023:['SQ07','T024'],C034:['SQ09','SQ11','E03'],C046:['SQ13','SQ15','T043'],C057:['SQ17','SQ18','T056'],C068:['SQ21','SQ22'],C080:['SQ25','SQ26'],C091:['SQ29','SQ31']};
 if(condition[n]&&!condition[n].every(r=>hasRequirement(s,r)))return false;
 if(['C023','C034'].includes(n))return ['dusk','evening'].includes(s.daypart);
 if(n==='C057')return s.daypart==='midnight';
 if(n==='C080')return ['late evening','midnight'].includes(s.daypart);
 return true;}
export function setDaypart(s,v){if(!['morning','afternoon','dusk','evening','late evening','midnight'].includes(v))return false;s.daypart=v;return true;}
export function recruitHelper(s,id,map){const h=HELPERS.find(h=>h.id===id);if(h?.region!==WORLD[map]?.region)return false;s.helper=id;return true;}
export function transition(s,portal){if(!canEnter(portal,s))return false;if(s.helper&&HELPERS.find(h=>h.id===s.helper)?.region!==WORLD[portal.to]?.region)s.helper=null;s.position={map:portal.to,x:portal.xTo,y:portal.yTo};questEvent(s,{type:'enter',map:portal.to,target:portal.to});return true;}
export function admitWildSide(s,mode,daypart){if(!hasRequirement(s,'MQ13')||!hasRequirement(s,'E07')||s.visit?.phase==='active'||!['morning','afternoon','evening'].includes(daypart))return false;s.flags.wildInvite=true;s.visit={id:(s.visit?.id||0)+1,phase:'active',mode,remaining:mode==='coop'?300:150,daypart,seq:{}};return true;}
export function qualifyWild(s,id,answer){const expected={C075:'courtesy',C076:'2-1-3',C078:'guard'};if(!s.visit||s.visit.phase!=='active'||answer!==expected[id])return false;s.flags['wildQualified:'+id]=true;return true;}
export function wildStep(s,seat,seq,from,to,{battle=false}={}){const v=s.visit;if(!v||v.phase!=='active'||seq<=(v.seq[seat]??-1)||Math.abs(from.x-to.x)+Math.abs(from.y-to.y)!==1||to.y<=10||!tileWalkable('I706',to.x,to.y,s))return false;v.seq[seat]=seq;v.remaining--;if(v.remaining===0){v.phase=battle?'pendingBattle':'closed';if(!battle)s.position={map:'I706',x:mid(WORLD.I706.width),y:7};}return true;}
export function closeWild(s){if(s.visit)s.visit.phase='closed';s.position={map:'I706',x:mid(WORLD.I706.width),y:7};}


// Puzzles: real tile-local stations, ordered choices and cooperative holds.
// The UI should render nodes via this registry; authoritative host passes actual positions.
export const PUZZLES={};
const families={
 E01:['deduction',['booking ledger','guest note','damaged receipt'],[0,2,1]],
 P02a:['plate',['Garden plate A','Garden plate B']],P02b:['plate',['Practice plate B','Practice plate A']],
 P03a:['sequence',['North bell','Centre bell','South bell'],[1,0,2]],P03b:['sequence',['Low bell','High bell','Middle bell'],[0,2,1]],
 endurance:['sequence',['Pace','Rest','Finish'],[0,1,2]],enduranceSide:['sequence',['Steady','Recover','Steady'],[0,1,2]],staminaLap:['sequence',['First marker','Rest marker','Finish marker'],[0,1,2]],
 P04:['relay',['Crank','Return latch']],P05:['sequence',['Pressure','Valve','Release'],[1,0,2]],P06:['blocks',['Block A','Block B','Safety latch'],[2,0,1]],P07a:['blocks',['First block','Second block','Pad latch'],[2,1,0]],P07b:['blocks',['Upper block','Lower block','Rail latch'],[2,0,1]],
 P08:['sequence',['First inscription','Second inscription','Third inscription'],[1,2,0]],P09:['sequence',['Bell','Lantern','Lock'],[0,1,2]],P10:['sequence',['Circle','Square','Triangle'],[2,0,1]],P11:['sequence',['Archive A','Archive B','Archive C'],[0,2,1]],P11b:['sequence',['Glyph A','Glyph B','Glyph C'],[1,0,2]],P12:['deduction',['Offer','Receipt','Ledger'],[1,2,0]],P12b:['deduction',['Explicit agreement','Preference','Confirmation'],[1,0,2]],P13a:['plate',['Latch A','Latch B']],P13b:['relay',['Control lever','Return latch']],P14:['plate',['Mirror A','Mirror B']],
 crateMaze:['sequence',['Crate mark A','Crate mark B','Crate mark C'],[1,2,0]],quietRoute:['sequence',['Token A','Token B','Token C'],[0,2,1]],quietAdvanced:['sequence',['Quiet marker A','Quiet marker B','Quiet marker C'],[2,1,0]],
 comboDemo:['sequence',['Defend','Support','Strike'],[0,1,2]],statusDemo:['sequence',['Read effect','Choose counter','Confirm'],[0,1,2]],loadout:['sequence',['Offence','Defence','Recovery'],[0,1,2]],advancedDrill:['sequence',['Attack','Guard','Recover'],[0,1,2]],
 orchardSort:['sequence',['Circle','Square','Triangle'],[1,2,0]],P01:['deduction',['Stock label','Patron note','Receipt'],[1,0,2]],pairedAdvanced:['plate',['Advanced plate B','Advanced plate A']],boulderCrate:['blocks',['Loose boulder','Crate','Latch'],[2,0,1]],crestGate:['sequence',['Quarry mark','Garden mark','Yard mark'],[0,1,2]],niche:['sequence',['First symbol','Second symbol','Third symbol'],[2,1,0]],ledgerSidePuzzle:['deduction',['Date','Amount','Signature'],[2,0,1]],shortcutControl:['sequence',['Main control','Relay','Confirm'],[1,2,0]],honestOffer:['deduction',['Offer card','Receipt','Witness'],[2,0,1]],stairLatch:['sequence',['First latch','Second latch','Confirm'],[1,0,2]],sabotagePatterns:['sequence',['Pattern I','Pattern II','Pattern III'],[2,0,1]]
};
for(const q of Object.values(QUESTS))for(const st of q.steps.filter(st=>st.type==='puzzle')){
 const [family,names,order]=families[st.target]||['sequence',['Clue A','Clue B','Clue C'],[0,1,2]], m=WORLD[st.map],entry=m.objects.find(o=>o.id===st.target);
 const roomWidth=m.width,center=mid(roomWidth),y=Math.min(m.height-4,Math.max(3,entry.y)), span=['plate','relay'].includes(family)?3:Math.min(5,Math.max(3,Math.floor(roomWidth/4)));
 let nodes=names.map((name,i)=>{const p=place(m,'object',st.target+':'+i,name,{kind:'puzzle-node',puzzleId:st.target,index:i,dialogue:name},[center-span+Math.round(i*span*2/(names.length-1)),y],m.id==='I706'?(_,yy)=>yy<10:null);return {id:p.id,x:p.x,y:p.y,name,index:i};});
 PUZZLES[st.target]={id:st.target,map:st.map,title:st.label,family,nodes,order:order||[0,1],questId:q.id,clue:family==='plate'?'Hold both stations together. In solo, command the local helper to hold one.':family==='relay'?'Keep the first station held while activating the return latch.':family==='blocks'?'Open the safety latch and then align the blocks in this order: '+order.map(i=>names[i]).join(' → '):'Read the stations and enter this order: '+order.map(i=>names[i]).join(' → '),requiresHelper:['plate','relay'].includes(family)};
}
function isActivePuzzle(s,p){const q=QUESTS[p.questId];return questAvailable(q,s)&&q.steps[s.objectiveProgress[q.id]||0]?.target===p.id;}
export function resetPuzzle(s,pid){if(!PUZZLES[pid])return false;delete s.puzzles[pid];return true;}
export function puzzleAction(s,pid,event={}){
 const p=PUZZLES[pid];if(!p||!isActivePuzzle(s,p)||event.map!==p.map)return {accepted:false,message:'This puzzle is not active.'};
 const n=p.nodes.find(n=>n.id===event.node||n.index===event.node);if(!n)return {accepted:false,message:'Choose a marked station.'};
 const actor=String(event.actor||'solo'),isHelper=actor==='helper',holdFamily=['plate','relay'].includes(p.family);
 if(isHelper&&(!s.helper||HELPERS.find(h=>h.id===s.helper)?.region!==WORLD[p.map].region))return {accepted:false,message:'Recruit the local helper first.'};
 if((!isHelper||!holdFamily)&&(!event.position||Math.abs(event.position.x-n.x)+Math.abs(event.position.y-n.y)>1))return {accepted:false,message:'Move next to the marked station.'};
 const ps=s.puzzles[pid]??=( {progress:0,holds:{},solved:false,actors:[]} );
 if(event.kind==='reset'){resetPuzzle(s,pid);return {accepted:true,message:'Reset.'};}
 if(ps.solved)return {accepted:false,message:'Already solved.'};
 if(isHelper&&!holdFamily){
   if(event.kind!=='helper-read')return {accepted:false,message:'The helper can read this station, not activate it for you.'};
   if(p.order[ps.progress]!==n.index)return {accepted:false,message:'The helper checks the clue: a different station is next.'};
   if(!ps.actors.includes('helper'))ps.actors.push('helper');
   ps.helperRead={index:n.index,progress:ps.progress};
   return {accepted:true,message:'Your helper confirms '+n.name+'. Activate the station yourself to proceed.'};
 }
 if(holdFamily){
  if(event.kind==='release'){delete ps.holds[actor];return {accepted:true,message:'Released.'};}
  if(event.kind!=='hold'&&event.kind!=='activate')return {accepted:false,message:'Hold or activate a station.'};
  ps.holds[actor]=n.index;
  // Separate people/helper are required, not a double tap by one actor.
  if(new Set(Object.values(ps.holds)).size<2||Object.keys(ps.holds).length<2)return {accepted:true,message:'One station is ready; activate the other.'};
 }else{
  if(p.order[ps.progress]!==n.index){ps.progress=0;ps.actors=[];delete ps.helperRead;return {accepted:true,message:'Not that order. Read the clue and try again.'};}
  ps.progress++;if(!ps.actors.includes(actor))ps.actors.push(actor);if(ps.progress<p.order.length)return {accepted:true,message:'Correct. Next station.'};
 }
 ps.solved=true;const completed=questEvent(s,{type:'puzzle',target:pid,map:p.map});return {accepted:true,solved:true,...completed,message:'Puzzle solved.'};
}
export function releasePuzzleHolds(s,actor){for(const p of Object.values(s.puzzles||{}))if(!p.solved&&p.holds)delete p.holds[actor];}
export const isWildGarden=(map,x,y)=>(typeof map==='string'?map:map.id)==='I706'&&y>10;
export function getQuestRoute(s,from,destination=getActiveObjective(s)?.step?.map){if(!WORLD[from]||!WORLD[destination])return [];const seen=new Set([from]),queue=[{map:from,path:[]}];while(queue.length){let cur=queue.shift();if(cur.map===destination)return cur.path;for(const p of WORLD[cur.map].portals)if(!seen.has(p.to)&&canEnter(p,s)){seen.add(p.to);queue.push({map:p.to,path:[...cur.path,p]});}}return [];}
export function getObjectiveMarker(s,map){const q=getActiveObjective(s);if(!q)return null;if(q.step.map!==map)return getQuestRoute(s,map,q.step.map)[0]||null;return [...WORLD[map].npcs,...WORLD[map].objects].find(x=>x.id===q.step.target)||WORLD[map].spawn;}
// Rest points and traders are always local to visible, native counters.
for(const m of Object.values(WORLD)){
  const style=ROOM_STYLES[m.id];
  if(style==='shop'||['I204','I303','I403','I603','I704','I901'].includes(m.id))place(m,'object','shop:'+m.id,'Supplies counter',{kind:'shop',dialogue:'Stock up on earned supplies and equipment.'},[mid(m.width),3]);
  if(['inn','lounge'].includes(style)||['I204','I303','I503','I603'].includes(m.id))place(m,'object','rest:'+m.id,'Rest and recover',{kind:'rest',dialogue:'Restore Stamina and Mojo, or choose the next daypart.'},[mid(m.width),4]);
  // The object overlay is native prop art; interaction is permitted from an adjacent tile.
  for(const o of m.objects)o.glyph=o.kind==='puzzle-node'?'s':o.kind==='shop'||o.kind==='rest'?'c':o.kind==='puzzle'?'l':'o';
}
for(const m of Object.values(WORLD)){if(m.id==='I706'){m.tiles[10].fill('f',1,m.width-1);m.tiles[10][mid(m.width)]='q';m.spawn={x:mid(m.width),y:7};}// Add curated native complete motifs only after every original coordinate is fixed.
 m.scenicIslands=(SCENIC_ISLANDS[m.id]||[]).filter(z=>{
   for(let dy=0;dy<z.height;dy++)for(let dx=0;dx<z.width;dx++) {
    const x=z.x+dx,y=z.y+dy,t=m.tiles[y]?.[x];
    if(t!==(m.kind==='route'?'g':'p')||[m.spawn,...m.portals,...m.npcs,...m.objects].some(c=>Math.abs(c.x-x)+Math.abs(c.y-y)<=1))return false;
   }
   for(let dy=0;dy<z.height;dy++)for(let dx=0;dx<z.width;dx++)m.tiles[z.y+dy][z.x+dx]=z.glyph;
   return true;
 });
 // Wider village promenades and junctions. Only exchange walkable grass for walkable path; no collision change.
 const wideMaps=new Set(['O04','O08','O12','O16','O19','O23','O26','O28','O29']);
 if(wideMaps.has(m.id)){
   const path=m.tiles.map(r=>r.slice()),cy=Math.floor(m.height/2);
   for(let y=2;y<m.height-2;y++)for(let x=2;x<m.width-2;x++)if(path[y][x]==='p'&&Math.abs(y-cy)<=6){
     const horizontal=path[y][x-1]==='p'||path[y][x+1]==='p';
     const vertical=path[y-1][x]==='p'||path[y+1][x]==='p';
     const edges=horizontal?[[x,y-1],[x,y+1]]:vertical?[[x-1,y],[x+1,y]]:[];
     for(const [xx,yy] of edges)if(m.tiles[yy][xx]==='g')m.tiles[yy][xx]='p';
   }
 }
 m.sceneryZones=(m.authoredZones||[]).flatMap(([x,y,width,height,glyph])=>{
   const kinds={w:m.kind==='interior'||['O20','O21','O22','O26','O27'].includes(m.id)?'wall':'building',r:'rock',t:'trees',f:'hedge',l:'landmark',c:'counter',o:'prop'};
   let kind=kinds[glyph];if(!kind)return[];
   let artTheme=m.theme;
   if(kind==='building'&&m.theme==='stone'){artTheme=m.id==='O29'||m.id==='O30'?'castle':'market';if(artTheme==='castle')kind='wall';}
   if(kind==='building'&&m.theme==='cemetery'){artTheme=m.id==='O18'?'castle':'market';if(artTheme==='castle')kind='wall';}
   if(kind==='rock'&&m.theme!=='stone')artTheme='stone';
   if(kind==='hedge'&&m.theme==='stone')artTheme='garden';
   if(kind==='landmark'&&m.theme==='garden')artTheme='castle';
   if(kind==='landmark'&&m.theme==='stone'&&m.id!=='O28')artTheme='castle';
   const mask=Array.from({length:height},(_,dy)=>Array.from({length:width},(_,dx)=>m.tiles[y+dy]?.[x+dx]===glyph&&!m.objects.some(o=>o.x===x+dx&&o.y===y+dy)&&!m.npcs.some(o=>o.x===x+dx&&o.y===y+dy)&&!m.portals.some(o=>o.x===x+dx&&o.y===y+dy)?'1':'0').join(''));
   return mask.some(row=>row.includes('1'))?[{x,y,width,height,glyph,kind,mask,artTheme}]:[];
 });m.sceneryZones.push(...m.scenicIslands.map(z=>({...z,mask:Array(z.height).fill('1'.repeat(z.width))})));
 // The entrance of a building lies on its lower wall. I706 has a public
 // reception bounded by the private-garden fence, so use the bottom of that public room.
 if(m.kind==='interior'&&m.parent){
   const p=m.portals.find(p=>p.to===m.parent),y=m.id==='I706'?9:m.height-2,critical=[m.spawn,...m.npcs,...m.objects,...m.portals.filter(o=>o!==p)];
   if(p){const candidates=[];
    for(let x=2;x<m.width-2;x++)if(!BLOCKED.has(m.tiles[y][x])&&!BLOCKED.has(m.tiles[y-1][x])&&!critical.some(o=>o.x===x&&o.y===y)&&!m.npcs.some(o=>o.x===x&&o.y===y-1))candidates.push(x);
    candidates.sort((a,b)=>Math.abs(a-mid(m.width))-Math.abs(b-mid(m.width))||a-b);
    if(candidates.length){const old={x:p.x,y:p.y};if(old.x!==candidates[0]||old.y!==y){m.tiles[old.y][old.x]='p';p.x=candidates[0];p.y=y;m.tiles[y][p.x]=p.gate?'q':'d';}}
   }
 }
 // Sam's study: one composed room with its furniture anchored to actual walls.
 if(m.id==='I105'){
   for(let y=1;y<m.height-1;y++)for(let x=1;x<m.width-1;x++)if(['c','o','w','f','l','r','t'].includes(m.tiles[y][x]))m.tiles[y][x]='p';
   const furniture=[[5,0,11,4,'w','wall','windowWall'],[1,1,4,2,'c','counter','counter'],[16,1,2,2,'c','counter','drawerDouble'],[13,4,4,2,'c','counter','counter'],[17,4,2,2,'c','counter','drawerDouble'],[1,5,2,2,'c','counter','drawerDouble'],[17,6,2,2,'c','counter','drawerDouble']];
   const fixed=[m.spawn,...m.portals,...m.npcs,...m.objects,{x:8,y:5},{x:12,y:5},{x:10,y:5},{x:11,y:6}];
   m.scenicIslands=[];m.sceneryZones=[];
   for(const [x,y,width,height,glyph,kind,motif] of furniture){
     if(fixed.some(o=>o.x>=x&&o.x<x+width&&o.y>=y&&o.y<y+height))throw Error('Study furniture overlaps an interaction: '+motif+' '+x+','+y);
     for(let yy=y;yy<y+height;yy++)for(let xx=x;xx<x+width;xx++)m.tiles[yy][xx]=glyph;
     const z={x,y,width,height,glyph,kind,motif,artTheme:'interior'};m.scenicIslands.push(z);m.sceneryZones.push({...z,mask:Array(height).fill('1'.repeat(width))});
   }
   for(const o of m.objects){o.glyph=null;if(o.id==='practice')o.visualIcon='trailMarker';else o.objectiveVisual='trailMarker';}
 }
 delete m.authoredZones;m.tiles=m.tiles.map(r=>r.join(''));
}
 // Rebind reciprocal destination coordinates once all interior entrance positions are final.
 for(const m of Object.values(WORLD))for(const p of m.portals){
   const dest=WORLD[p.to],back=dest.portals.find(o=>o.to===m.id);
   if(!back)continue;p.xTo=back.x;p.yTo=back.y;
   p.arrivalDir=dest.parent===m.id?'north':m.parent===dest.id?'south':back.x<=1?'east':back.x>=dest.width-2?'west':back.y<=1?'south':back.y>=dest.height-2?'north':(back.y>=Math.floor(dest.height/2)?'north':'south');
 }
 // Snapshot the previous exact world geometry to recover existing solo/co-op
 // saves before re-binding the deliberately realigned native doors.
 export const LEGACY_LAYOUT=Object.fromEntries(Object.values(WORLD).map(m=>[m.id,legacyLayout(m)]));
 for(const m of Object.values(WORLD))applyNativeLayout(m,PIXEL_NOOK_OUTDOORS[m.id]||PIXEL_NOOK_INTERIORS[m.id]);
 for(const m of Object.values(WORLD))for(const p of m.portals){
   const dest=WORLD[p.to],back=dest.portals.find(o=>o.to===m.id);
   if(!back)continue;p.xTo=back.x;p.yTo=back.y;
   p.arrivalDir=dest.parent===m.id?'north':m.parent===dest.id?'south':back.x<=1?'east':back.x>=dest.width-2?'west':back.y<=1?'south':back.y>=dest.height-2?'north':(back.y>=Math.floor(dest.height/2)?'north':'south');
 }
 export function npcOccupant(map,x,y,activeHelper){const m=typeof map==='string'?WORLD[map]:map;return m?.npcs.find(n=>!n.hidden&&!n.gone&&(!n.helperId||n.helperId!==activeHelper)&&n.x===x&&n.y===y)||null;}


// Old saves can be recovered only inside a newly placed scenic island, never through a story gate.
export function recoverWalkablePosition(map,x,y,state,{partner,all=false}={}){
 const m=typeof map==='string'?WORLD[map]:map;if(!m||!Number.isInteger(x)||!Number.isInteger(y))return null;
 if(tileWalkable(m,x,y,state))return all?[{x,y}]:{x,y};
 const island=m.scenicIslands?.find(z=>x>=z.x&&y>=z.y&&x<z.x+z.width&&y<z.y+z.height);
 if(!island){const recovered=migrationCandidates(LEGACY_LAYOUT[m.id],m,x,y,state,canEnter,tileWalkable,npcOccupant,{all:all||!!partner}).filter(p=>!partner||Math.abs(p.x-partner.x)+Math.abs(p.y-partner.y)<=7);return all?recovered:recovered[0]||null;}
 const candidates=[],frontier=[],seen=new Set();
 for(let yy=Math.max(1,island.y-1);yy<=Math.min(m.height-2,island.y+island.height);yy++)for(let xx=Math.max(1,island.x-1);xx<=Math.min(m.width-2,island.x+island.width);xx++){
   if(tileWalkable(m,xx,yy,state)){frontier.push({x:xx,y:yy,depth:0});seen.add(xx+','+yy);}
 }
 // Expand a few legal steps around adjacent scenic islands so a restored pair
 // on opposite sides can keep the shared camera tether, without crossing locked terrain.
 for(let i=0;i<frontier.length;i++){
   const p=frontier[i];if(!partner||Math.abs(p.x-partner.x)+Math.abs(p.y-partner.y)<=7)candidates.push({x:p.x,y:p.y});
   if(p.depth>=((all||partner)?24:0))continue;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=p.x+dx,y=p.y+dy,k=x+','+y;if(!seen.has(k)&&tileWalkable(m,x,y,state)){seen.add(k);frontier.push({x,y,depth:p.depth+1});}}
 }
 candidates.sort((a,b)=>Math.abs(a.x-x)+Math.abs(a.y-y)-Math.abs(b.x-x)-Math.abs(b.y-y)||a.y-b.y||a.x-b.x);
 return all?candidates:(candidates[0]||null);
}
