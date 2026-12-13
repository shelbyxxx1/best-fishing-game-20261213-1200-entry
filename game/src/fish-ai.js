import { availableSpecies } from './species.js';
import { dayPhase, depthZone } from './spots.js';
export function updateBite(state, delta) {
  if(state.spot===2)state.bobber.x=Math.max(335,Math.min(875,state.bobber.x+Math.sin(state.time*1.7)*delta*14));
  state.wait += delta * (state.frenzy === state.spot ? 1.6 : 1) * (1+state.bait*0.12);
  if(state.wait > state.waitTarget && state.mode==='waiting') {
    const candidates=availableSpecies(state.spot,dayPhase(state.clock),state.bait,depthZone(state.bobber.x));
    if(!candidates.length) {state.wait=0;state.message='No takers. Try another bait or depth.';return;}
    state.target=candidates[Math.floor(state.random()*candidates.length)];state.mode='bite';state.biteTime=0;return 'bite';
  }
  if(state.mode==='bite') {state.biteTime+=delta;if(state.biteTime>1.6) {state.mode='aim';state.message='Too late! The bait slipped away.';}}
}
