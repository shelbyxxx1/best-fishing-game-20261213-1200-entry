export const BAITS = ['Crumb','Shrimp','Glow Moth','Bell Lure'];
export const GEAR = {
  rod: [{name:'Willow',value:620,price:0},{name:'Harbor',value:730,price:60},{name:'Horizon',value:875,price:130}],
  line: [{name:'Cotton',value:1,price:0},{name:'Braided',value:1.3,price:65},{name:'Silksteel',value:1.6,price:140}],
  reel: [{name:'Brass',value:1,price:0},{name:'Quickspool',value:1.3,price:70},{name:'Tidewheel',value:1.6,price:150}],
  lure: [{name:'Crumb + Shrimp',value:1,price:0},{name:'Glow Moth',value:2,price:55},{name:'Bell Lure',value:3,price:120}],
  creel: [{name:'Wicker',value:0,price:0},{name:'Lined',value:0.1,price:80},{name:'Gilded',value:0.2,price:170}]
};
export function buyUpgrade(state, key) { const next = GEAR[key][state.gear[key]+1]; if (!next || state.coins < next.price) return false; state.coins -= next.price; state.gear[key]++; return true; }
