import { clamp } from './config.js';
import { GEAR } from './gear.js';
export function updateCharge(state, delta) { state.power = Math.min(1,state.power + delta * 0.65); }
export function launchCast(state) { const maximum=GEAR.rod[state.gear.rod].value; state.bobber={x:clamp(state.aim.x,330,maximum),y:clamp(state.aim.y,390,610)}; state.bobber.x=330+(state.bobber.x-330)*(0.4+state.power*0.6); state.castTime=0; state.mode='casting'; }
export function updateCast(state, delta) { state.castTime+=delta; if(state.castTime>0.8) {state.mode='waiting';state.wait=0;state.waitTarget=2+state.random()*3;return true;} return false; }
