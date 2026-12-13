import { clamp } from './config.js';
export function createFight(species) { return {species,tension:0.28,stamina:1,distance:1,time:0,redTime:0,direction:1,surge:false,result:null}; }
export function updateFight(fight, input, delta, gear = {line:1,reel:1}, snag = false) {
  if(fight.result) return fight.result;
  fight.time += delta;
  fight.direction = Math.sin(fight.time * 0.9) > 0 ? 1 : -1;
  fight.surge = fight.time % 6 > 3.8 && fight.time % 6 < 5.3;
  const counter = input.lean === -fight.direction ? -0.11 : input.lean === fight.direction ? 0.1 : 0;
  const rise = input.reel ? (fight.surge ? 0.68 : 0.13) * fight.species.strength / gear.line : -0.34;
  fight.tension = clamp(fight.tension + (rise + counter + (snag ? 0.035 : 0)) * delta, 0.04, 1.2);
  if(input.reel && !fight.surge && fight.tension < 0.75) { fight.distance -= delta * 0.075 * gear.reel; fight.stamina -= delta * 0.105 * gear.reel / fight.species.strength; }
  else if(!input.reel) fight.distance = Math.min(1.2,fight.distance + delta * 0.025);
  fight.redTime = fight.tension > 0.94 ? fight.redTime + delta : Math.max(0,fight.redTime-delta*2);
  if(fight.redTime > 0.65) fight.result='snap';
  else if(fight.stamina <= 0) fight.result='land';
  return fight.result;
}
