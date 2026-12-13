import { SPECIES } from './species.js';
import { createFight } from './fight.js';
export function arrangeScene(state, scene) {
  if(!['fight','title','ledger','cast'].includes(scene))return;
  state.demo=true;state.scene=scene;state.time=4.2;
  if(scene==='title')return;
  state.mode=scene==='ledger'?'dayend':scene==='cast'?'charging':'fight';state.day=2;state.clock=155;state.coins=328;state.catches=7;state.spot=1;state.bait=1;state.unlocked=true;
  state.rows=[{name:'Ember Sardine',kg:0.6,coins:14},{name:'Kelp Perch',kg:1.8,coins:32},{name:'Moon Mackerel',kg:2.4,coins:43},{name:'Coral Darter',kg:1.1,coins:25},{name:'Kelp Perch',kg:2,coins:36},{name:'Ember Sardine',kg:0.7,coins:18},{name:'Ember Sardine',kg:0.7,coins:18}];
  for(const row of state.rows){const record=state.records[row.name]||{count:0,best:0};record.count++;record.best=Math.max(record.best,row.kg);state.records[row.name]=record;}
  state.fight=createFight(SPECIES[5]);Object.assign(state.fight,{tension:0.79,stamina:0.48,time:4.6,surge:true,direction:1});state.bobber={x:686,y:475};state.gear.rod=1;
  if(scene==='ledger'){state.clock=235;state.bestDay=186;}
  if(scene==='cast'){state.day=1;state.clock=12;state.spot=0;state.rows=[];state.catches=0;state.coins=40;state.aim={x:780,y:480};state.power=0.76;state.frenzy=0;state.gear.rod=2;}
}
