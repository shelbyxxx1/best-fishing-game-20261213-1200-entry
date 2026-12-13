import { PALETTE } from './config.js';
import { text, rounded, drawFish } from './render.js';
import { SPOTS, PHASES, dayPhase } from './spots.js';
import { GEAR, BAITS } from './gear.js';
import { SPECIES } from './species.js';
import { dayWorth, summarize } from './ledger.js';

export function drawInterface(context,state) {
  const buttons=[];
  const label=(words,x,y,size=18,color=PALETTE.cream,weight='500',align='left',font='Arial')=>text(context,words,x,y,size,color,weight,align,font);
  const button=(id,words,x,y,width,height,active=false)=>{rounded(context,x,y,width,height,9,active?'#ffd58b':'#28545a',active?null:'#507275');label(words,x+width/2,y+height/2+6,16,active?'#233f42':'#e8e8cf','700','center');buttons.push({id,x,y,width,height});};
  const line=(x,y,width,color='#355d61')=>rounded(context,x,y,width,1,0,color);
  const bar=(x,y,width,height,value,color)=>{rounded(context,x,y,width,height,height/2,'#294e54');rounded(context,x,y,Math.max(height,width*Math.max(0,Math.min(1,value))),height,height/2,color);};
  const worth=dayWorth(state.rows,GEAR.creel[state.gear.creel].value);
  const clockHour=6+Math.floor(state.clock/20);const minutes=Math.floor(state.clock%20*3).toString().padStart(2,'0');
  rounded(context,0,0,1280,85,0,'#12383f');rounded(context,0,83,1280,2,0,'#d6ba76');
  label('EMBER TIDE',30,35,25,'#ffdf9c','bold','left','Georgia');label('T H E   D A Y   L E D G E R',31,59,10,'#8fb2b0','700');
  if(state.mode==='title') {
    label('A HARBOR. A ROD. A DAY TO REMEMBER.',1248,49,12,'#b5c8bb','700','right');
    rounded(context,36,135,513,580,22,'#123b42eb','#739088');label('SLOW DAYS  /  WILD WATER',73,181,13,'#f4b57a','700');
    label('EMBER',68,283,92,'#ffebbd','500','left','Georgia');label('TIDE',69,376,110,'#ffca85','500','left','Georgia');
    line(74,405,417,'#a98461');label('The Day Ledger',76,447,31,'#fff0ca','400','left','Georgia');
    label('Read the water. Feel the pull.',76,490,20,'#c1d5c5');label('Bring home a story worth keeping.',76,520,20,'#c1d5c5');
    button('play','SET SAIL   →',75,556,432,59,true);button('help','HOW TO PLAY   [H]',75,628,260,44);label(`BEST DAY  ${state.bestDay} c`,507,658,14,'#b8cabb','700','right');
    rounded(context,847,652,333,70,14,'#123e47c9','#7da79c');label('GLASS KOI',873,682,21,'#ffe6a4','700');label('A little dawn magic.  ★ ★ ★ ★',873,706,14,'#b7d5cb');
    label('8 SPECIES     •     4 SHORES     •     ONE PERFECT DAY',640,770,13,'#a7c9bf','700','center');
  } else {
    label(`DAY ${state.day.toString().padStart(2,'0')}`,269,34,21,'#ffdf9c','700');label(PHASES[dayPhase(state.clock)].toUpperCase(),269,59,11,'#9ebbb7','700');
    context.beginPath();context.arc(421,54,32,Math.PI,0);context.strokeStyle='#698b83';context.lineWidth=2;context.stroke();const angle=Math.PI+state.clock/240*Math.PI;context.beginPath();context.arc(421+Math.cos(angle)*32,54+Math.sin(angle)*32,5,0,7);context.fillStyle='#ffda88';context.fill();label(`${clockHour}:${minutes}`,471,49,24,'#f5e8c6','700');
    label('COINS',586,29,11,'#9ebbb7','700');label(`◈ ${state.coins}`,584,59,25,'#ffda88','700');
    label('CATCHES',726,29,11,'#9ebbb7','700');label(String(state.catches).padStart(2,'0'),726,59,28,'#f9e8bf','700');
    label('DAY GOAL',849,29,11,'#9ebbb7','700');label(`${worth} / ${state.goal} c`,849,56,19,'#f9e8bf','700');bar(849,65,74,4,worth/state.goal,'#f4cb7c');
    button('shop','SHOP  [B]',970,22,131,42);button('pause','Ⅱ',1113,22,49,42);button('mute',state.muted?'♪ OFF':'♪ ON',1174,22,83,42);
    rounded(context,944,85,336,715,0,'#153b42');rounded(context,944,85,2,715,0,'#59817e');
    label('01 / THE WATER',968,119,11,'#87ada9','700');label(SPOTS[state.spot].name,968,153,29,'#ffedc8','500','left','Georgia');label(SPOTS[state.spot].note,968,179,13,'#adc6bb');
    for(let index=0;index<4;index++)button(`spot${index}`,index===3&&!state.unlocked?'4 · LOCK':`${index+1} ${['SUN','KELP','GULL','DEEP'][index]}`,968+index*73,194,66,34,index===state.spot);
    line(968,246,288);label('02 / BAIT BOX',968,273,11,'#87ada9','700');label('Match the appetite.',1256,273,12,'#adc6bb','400','right');
    for(let index=0;index<4;index++)button(`bait${index}`,`${index>GEAR.lure[state.gear.lure].value?'· ':''}${BAITS[index]}`,968+index%2*148,287+Math.floor(index/2)*41,140,33,index===state.bait);
    line(968,383,288);label('DAY LEDGER',968,415,23,'#ffe6ac','500','left','Georgia');label(`${state.catches} LANDED`,1256,413,11,'#a8c6ba','700','right');
    label('CATCH',968,445,10,'#83a9a6','700');label('KG',1190,445,10,'#83a9a6','700','right');label('COINS',1256,445,10,'#83a9a6','700','right');
    const visible=state.rows.slice(-5);visible.forEach((row,index)=>{const vertical=474+index*32;label(row.name,968,vertical,15,'#e5e9cf');label(row.kg.toFixed(1),1190,vertical,14,'#acccc0','500','right');label(`+${row.coins}`,1256,vertical,16,'#ffda91','700','right');line(968,vertical+12,288,'#285259');});
    if(!visible.length){label('An unwritten morning.',968,484,20,'#d2d8be','400','left','Georgia');label('Your first catch starts the story.',968,514,14,'#92b8b0');}
    if(state.rows.length>5)label(`+ ${state.rows.length-5} earlier catches`,968,643,12,'#85b1a7');
    rounded(context,964,659,296,71,10,'#214e52');label('DAY WORTH',979,681,11,'#b9c9aa','700');label(String(worth),980,716,34,'#ffda8b','bold');label('coins',1061,714,16,'#e6cf99');label(worth>=state.goal?'GOAL MET ✓':'KEEP CASTING',1245,710,11,'#a8d8b6','700','right');
    label('SPACE  reel / give line   •   A D  lean',968,756,13,'#c0d3c6');label('G  field guide     H  help     P  pause',968,780,12,'#8db3ac');
    if(state.frenzy===state.spot){rounded(context,287,101,501,35,17,'#ffe1a3');label('✦  FEEDING FRENZY  /  Gulls have found the shoal',537,124,15,'#36534d','700','center');}
    if(state.mode==='fight') {
      const fight=state.fight;
      rounded(context,536,301,270,68,12,'#183d45e8','#cdb574');label(fight.surge?'SURGE!   →':'STEADY  ·  REEL IN',671,332,25,fight.surge?'#ffce85':'#aee0ba','800','center');label(fight.surge?'RELEASE SPACE · GIVE LINE':'HOLD SPACE · GAIN LINE',671,354,12,'#e1dfbc','700','center');
      rounded(context,381,571,457,44,12,'#123a43db','#648a81');label(fight.species.name.toUpperCase(),402,599,20,'#ffe3a4','700');label('★ ★ ★',817,598,17,'#f7c475','700','right');
      rounded(context,320,636,581,125,14,'#12373fea','#5b837e');label('LINE TENSION',340,662,12,'#bdd2c3','700');label(`${Math.round(fight.tension*100)}%  ${fight.tension>0.74?'STRAINING':'BALANCED'}`,880,663,14,'#ffca8b','700','right');
      rounded(context,340,675,540,13,6,'#78b99a');rounded(context,610,675,162,13,0,'#e5b965');rounded(context,772,675,108,13,6,'#e67961');rounded(context,339+Math.min(1,fight.tension)*533,670,5,23,2,'#fff1ca');
      label('FISH STAMINA',340,713,11,'#bdd2c3','700');bar(457,705,242,8,fight.stamina,'#91c7b1');label(`${Math.round(fight.stamina*100)}%`,717,714,13,'#d7e7c9','700');
      label(`← A   ${fight.direction===1?'LEAN LEFT':'LEAN RIGHT'}   D →`,340,742,13,'#f9d393','700');label('HOLD to reel • RELEASE on surge',880,742,13,'#b9cfc1','500','right');
    } else if(['aim','charging','waiting','bite','casting'].includes(state.mode)) {
      rounded(context,310,651,581,76,13,'#12373fea','#608a80');
      const heading={aim:'MAKE YOUR CAST',charging:'CHARGE YOUR CAST',waiting:'READ THE WATER',bite:'BITE!  HOOK IT NOW',casting:'A LITTLE PATIENCE…'}[state.mode];label(heading,332,679,20,'#ffe1a3','700');
      label(state.mode==='waiting'?'Small dips are nibbles. Wait for the plunge.':state.mode==='bite'?'CLICK / SPACE before it gets away!':state.mode==='casting'?'The tide has your invitation.':'Aim with mouse · Hold SPACE · Release to cast',332,708,15,'#b8d3c6');
      if(state.mode==='charging'){bar(650,668,215,12,state.power,'#f4c77c');label(`${Math.round(state.power*100)}% POWER`,866,701,12,'#ffdda1','700','right');}
      if(state.message)label(state.message,600,774,15,'#f0d2a3','500','center');
    }
  }
  if(state.mode==='catch') {
    rounded(context,330,182,516,399,20,'#fff0ce','#c19d61');label('A FINE ADDITION TO THE LEDGER',588,222,12,'#7d7053','700','center');drawFish(context,state.fight.species,580,325,1.1,-0.05);label(state.lastCatch.name,588,422,34,'#214b4d','500','center','Georgia');label(`${state.lastCatch.kg.toFixed(2)} kg    ${'★'.repeat(state.fight.species.stars)}    +${state.lastCatch.coins} coins`,588,462,22,'#896133','700','center');button('continue','IN THE BOOKS   →   CAST AGAIN',373,500,430,51,true);
  }
  if(state.mode==='dayend') {
    const summary=summarize(state.rows,GEAR.creel[state.gear.creel].value);rounded(context,64,117,820,633,19,'#fff0d0','#d4b77a');
    label(`HARBOR RECORDS   /   DAY ${String(state.day).padStart(2,'0')}`,99,154,12,'#8a7353','700');label('A day worth keeping.',99,202,43,'#234d4e','500','left','Georgia');label('The tide goes out. The stories stay.',99,233,17,'#6c7c6b');
    line(99,254,750,'#d5c49d');label('THE CATCH',99,280,11,'#85765b','700');label('WEIGHT',668,280,11,'#85765b','700','right');label('VALUE',844,280,11,'#85765b','700','right');
    const rows=state.rows;const rowHeight=Math.min(32,230/Math.max(1,rows.length));rows.forEach((row,index)=>{const vertical=305+index*rowHeight;label(String(index+1).padStart(2,'0'),99,vertical,12,'#b18b56');label(row.name,137,vertical,Math.min(17,rowHeight*0.7),'#33584f');label(`${row.kg.toFixed(1)} kg`,668,vertical,15,'#688071','500','right');label(`${row.coins} c`,844,vertical,17,'#8f693c','700','right');});
    line(99,540,750,'#d5c49d');label(`TOTAL HAUL   ${summary.kg.toFixed(1)} kg`,99,566,13,'#657b6c','700');label(`BEST  ${summary.best?.name||'The next one'} ${summary.best?.kg.toFixed(1)||'0'} kg`,844,566,13,'#657b6c','700','right');
    label('DAY WORTH',99,608,12,'#8d7653','700');label(`${summary.worth}`,96,674,66,'#234d4e','500','left','Georgia');label('coins',222,672,24,'#8e744c');label(worth>=state.goal?'★ ★ ★   GOAL MET':'★ ☆ ☆   TOMORROW AWAITS',844,614,23,'#b58a45','700','right');label(`Goal ${state.goal} coins  •  ${state.catches} catches landed`,844,643,15,'#6f806c','500','right');button('next','NEXT DAY   →',610,667,234,49,true);
    label(`GEAR  /  ROD ${state.gear.rod+1}   LINE ${state.gear.line+1}   REEL ${state.gear.reel+1}   CREEL ${state.gear.creel+1}`,99,718,11,'#7f826a','700');
  }
  if(state.overlay) {
    rounded(context,0,85,1280,715,0,'#082d36bc');rounded(context,213,119,854,611,20,'#153d45','#789c8e');
    button('close','×',996,139,45,38);const heading={help:'The harbor handbook',pause:'Take a breath.',shop:'The harbor outfitter',guide:'A field guide to the tide'}[state.overlay];label(heading,252,178,35,'#ffe5ad','500','left','Georgia');
    if(state.overlay==='help') {const lines=['MOUSE  Aim. Hold to charge; release to cast.','SPACE / CLICK  Hook only when the bobber plunges (!).','HOLD SPACE  Reel in calm water. Release during SURGE.','A / D or ← / →  Lean opposite the fish’s run.','1–4  Change shores between casts. Bell Deep unlocks at goal.','B  Buy gear. Rod reaches deep; line forgives; reel gains faster.','G  Species guide. Bait buttons select unlocked baits.','P / ESC  Pause. M  Mute. H  This handbook.','A day lasts four minutes. Land fish to fill the ledger.'];lines.forEach((words,index)=>label(words,254,238+index*43,18,'#d5dfc9'));button('close','BACK TO THE WATER',253,654,315,45,true);}
    if(state.overlay==='pause'){label('The fish can wait. Your day clock is paused.',253,263,23,'#c1d8c7');button('close','BACK TO THE TIDE   →',253,326,350,55,true);}
    if(state.overlay==='shop') {label(`YOUR PURSE   ◈ ${state.coins} coins`,254,215,17,'#e4c78c','700');Object.entries(GEAR).forEach(([key,tiers],index)=>{const vertical=247+index*80;const owned=tiers[state.gear[key]],next=tiers[state.gear[key]+1];label(key.toUpperCase(),254,vertical+19,14,'#f4d393','700');label(`${owned.name}  ·  Tier ${state.gear[key]+1}`,379,vertical+19,18,'#d5dfc9');label({rod:`Cast reach ${owned.value}px`,line:`Tension protection ×${owned.value}`,reel:`Reel speed ×${owned.value}`,lure:`${owned.value+1} available baits`,creel:`Day bonus +${Math.round(owned.value*100)}%`}[key],379,vertical+44,13,'#94b9ac');button(`buy:${key}`,next?`${next.name} · ${next.price} c`:'FULLY UPGRADED',713,vertical,309,51,!!next&&state.coins>=next.price);line(254,vertical+62,768);});label('Upgrades stay with you. Better water awaits.',254,697,14,'#9ebbad');}
    if(state.overlay==='guide') SPECIES.forEach((fish,index)=>{const horizontal=252+index%2*391,vertical=226+Math.floor(index/2)*117;drawFish(context,fish,horizontal+55,vertical+25,0.35,0);label(fish.name,horizontal+110,vertical+12,19,'#ffe2a4','700');const record=state.records[fish.name];label(`${'★'.repeat(fish.stars)}  ${record?.count||0} caught · best ${(record?.best||0).toFixed(1)} kg`,horizontal+110,vertical+37,12,'#b8cebb');label(`${fish.spots.map(spot=>SPOTS[spot].name).join(' / ')}`,horizontal+110,vertical+59,11,'#91b5ac');label(`${fish.phases.map(phase=>PHASES[phase]).join(', ')} · ${fish.baits.map(bait=>BAITS[bait]).join('/')}`,horizontal,vertical+88,11,'#91b5ac');});
  }
  state.buttons=buttons;
}
