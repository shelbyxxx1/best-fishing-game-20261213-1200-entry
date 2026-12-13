export const SPOTS = [{name:'Sun Pier',note:'Warm shallows • gentle current'}, {name:'Kelp Garden',note:'Rich beds • watch for snags'}, {name:'Gull Rocks',note:'Open water • shifting winds'}, {name:'Bell Deep',note:'Heavy water • trophy fish'}];
export const PHASES = ['Dawn','Noon','Golden','Dusk'];
export const ZONES = ['Shallows','Kelp Bed','Deep Channel'];
export function dayPhase(clock) { return Math.min(3, Math.floor(clock / 60)); }
export function depthZone(horizontal) { return horizontal < 440 ? 0 : horizontal < 650 ? 1 : 2; }
