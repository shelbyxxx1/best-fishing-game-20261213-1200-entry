import { DAY_SECONDS } from './config.js';
import { seededRandom } from './rng.js';
import { GEAR, buyUpgrade } from './gear.js';
import { dayWorth, recordCatch } from './ledger.js';
import { createFight, updateFight } from './fight.js';
import { launchCast, updateCast, updateCharge } from './cast.js';
import { updateBite } from './fish-ai.js';
import { attachInput } from './input.js';
import { HarborAudio } from './audio.js';
import { renderHarbor } from './render.js';
import { drawInterface } from './ui.js';
import { arrangeScene } from './scenes.js';

const canvas=document.getElementById('game');
const context=canvas.getContext('2d');
const audio=new HarborAudio();
const state={mode:'title',overlay:null,day:1,clock:0,time:0,coins:40,catches:0,rows:[],records:{},bestDay:0,goal:100,spot:0,bait:0,gear:{rod:0,line:0,reel:0,lure:0,creel:0},aim:{x:610,y:490},power:0,bobber:{x:600,y:480},random:seededRandom(),unlocked:false,frenzy:-1,message:'',demo:false,shake:0,buttons:[],muted:false};
arrangeScene(state,new URLSearchParams(location.search).get('scene'));
Object.defineProperty(window,'__ember',{get:()=>Object.freeze({mode:state.mode,catches:state.catches,dayWorth:dayWorth(state.rows,GEAR.creel[state.gear.creel].value),day:state.day,coins:state.coins,overlay:state.overlay}),configurable:false});
function worth(){return dayWorth(state.rows,GEAR.creel[state.gear.creel].value);}
function betweenCasts(){return ['aim','catch','dayend'].includes(state.mode);}
function closeDay(){if(state.mode==='dayend')return;const bonus=worth()-dayWorth(state.rows);state.coins+=bonus;state.bestDay=Math.max(state.bestDay,worth());state.unlocked ||= worth()>=state.goal;state.mode='dayend';state.overlay=null;}
function nextDay(){state.day++;state.clock=0;state.rows=[];state.catches=0;state.goal+=50;state.mode='aim';state.message='A new tide. A fresh page.';state.frenzy=-1;}
function selectSpot(index){if(!betweenCasts())return;if(index===3&&!state.unlocked){state.message='Meet your day goal to open Bell Deep.';return;}state.spot=index;state.mode='aim';}
function activate(id){
  if(id==='play'){state.mode='aim';state.clock=0;}
  else if(id==='help')state.overlay='help';
  else if(id==='pause')state.overlay=state.overlay==='pause'?null:'pause';
  else if(id==='close')state.overlay=null;
  else if(id==='mute'){audio.toggle();state.muted=audio.muted;}
  else if(id==='shop'&&betweenCasts())state.overlay='shop';
  else if(id==='guide')state.overlay='guide';
  else if(id==='next'&&state.mode==='dayend')nextDay();
  else if(id==='continue'){state.mode='aim';state.message='In the books. Aim for the next story.';}
  else if(id.startsWith('spot'))selectSpot(Number(id.slice(4)));
  else if(id.startsWith('bait')&&betweenCasts()){const bait=Number(id.slice(4));if(bait<=GEAR.lure[state.gear.lure].value)state.bait=bait;else{state.overlay='shop';}}
  else if(id.startsWith('buy:')){if(buyUpgrade(state,id.slice(4)))audio.play('coin');}
}
function wake(){audio.start();if(state.demo){state.demo=false;state.scene=null;}}
const input=attachInput(canvas,{
  move(point){if(point.x<930)state.aim=point;},
  down(point){wake();if(point){const button=[...state.buttons].reverse().find(button=>point.x>=button.x&&point.x<=button.x+button.width&&point.y>=button.y&&point.y<=button.y+button.height);if(button){activate(button.id);return;}if(point.x>=944&&state.mode!=='title')return;}
    if(state.overlay)return;
    if(state.mode==='title'){activate('play');return;}
    if(state.mode==='aim'){state.mode='charging';state.power=0;}
    else if(state.mode==='bite'){state.fight=createFight(state.target);state.mode='fight';audio.play('bite');}
    else if(state.mode==='waiting'){state.mode='aim';state.message='Too soon! The shadow slips away.';audio.play('splash');}
    else if(state.mode==='catch')activate('continue');
    else if(state.mode==='dayend')activate('next');
  },
  up(){if(state.overlay)return;if(state.mode==='charging'){launchCast(state);audio.play('cast');}},
  key(code){wake();if(code==='KeyM')activate('mute');else if(['Escape','KeyP'].includes(code)){if(state.overlay)state.overlay=null;else activate('pause');}else if(code==='KeyH')state.overlay=state.overlay==='help'?null:'help';else if(code==='KeyG')state.overlay=state.overlay==='guide'?null:'guide';else if(code==='KeyB')activate('shop');else if(/^Digit[1-4]$/.test(code))selectSpot(Number(code.slice(-1))-1);else if(code==='Enter'){if(state.mode==='title')activate('play');else if(state.mode==='dayend')activate('next');else if(state.mode==='catch')activate('continue');}},
  blur(){if(!state.demo&&state.mode!=='title')state.overlay='pause';}
});
function update(delta){
  if(state.demo||state.overlay)return;
  state.time+=delta;state.shake=Math.max(0,state.shake-delta*2);
  if(state.mode==='title'||state.mode==='dayend')return;
  state.clock=Math.min(DAY_SECONDS,state.clock+delta);
  if(state.clock>=DAY_SECONDS&&!['fight','landing','catch'].includes(state.mode)){closeDay();return;}
  if(state.clock>48&&state.clock<70){if(state.frenzy<0)state.frenzy=Math.floor(state.random()*3);}else state.frenzy=-1;
  if(state.mode==='charging')updateCharge(state,delta);
  if(state.mode==='casting'&&updateCast(state,delta))audio.play('splash');
  if(['waiting','bite'].includes(state.mode)){const previous=state.wait;if(updateBite(state,delta)==='bite')audio.play('bite');else if(previous<state.waitTarget*0.55&&state.wait>=state.waitTarget*0.55)audio.play('nibble');}
  if(state.mode==='fight'){
    const result=updateFight(state.fight,input,delta,{line:GEAR.line[state.gear.line].value,reel:GEAR.reel[state.gear.reel].value},state.spot===1&&state.bobber.x<650);
    if(input.reel&&Math.floor(state.time*7)!==Math.floor((state.time-delta)*7))audio.play('reel',state.fight.tension);
    if(result==='snap'){state.mode='aim';state.shake=1;state.message='SNAP! Give line when the fish surges.';audio.play('snap');}
    if(result==='land'){state.mode='landing';state.landTime=0;audio.play('splash');}
  }
  if(state.mode==='landing'){state.landTime+=delta;if(state.landTime>1.2){const fish=state.fight.species;const kg=Math.round((fish.kg[0]+state.random()*(fish.kg[1]-fish.kg[0]))*100)/100;state.lastCatch=recordCatch(state,fish,kg);state.mode='catch';state.catchTime=0;state.shake=0.9;audio.play('land');setTimeout(()=>audio.play('coin'),200);state.unlocked ||= worth()>=state.goal;}}
  if(state.mode==='catch'){state.catchTime+=delta;if(state.clock>=DAY_SECONDS&&state.catchTime>3)closeDay();}
}
let previousTime=0;
function frame(timestamp){const delta=Math.min(0.04,(timestamp-previousTime)/1000||0);previousTime=timestamp;update(delta);context.clearRect(0,0,1280,800);renderHarbor(context,state);drawInterface(context,state);document.getElementById('status').textContent=`EMBER TIDE · DAY ${state.day} · CATCHES ${state.catches} · DAY WORTH ${worth()} coins · ${state.mode}`;document.body.dataset.ember=JSON.stringify(window.__ember);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
