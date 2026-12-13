export const SPECIES = [
  {name:'Ember Sardine',shape:'slim',color:'#f49a58',accent:'#ffdf94',kg:[0.2,0.8],value:12,strength:0.65,spots:[0,1,2],phases:[0,1,2,3],baits:[0,1],stars:1},
  {name:'Kelp Perch',shape:'oval',color:'#93b86b',accent:'#285b51',kg:[0.7,2.1],value:24,strength:0.85,spots:[0,1],phases:[0,1,2,3],baits:[0,1],stars:1},
  {name:'Coral Darter',shape:'slim',color:'#ed795c',accent:'#ffe3ac',kg:[0.4,1.4],value:21,strength:1.05,spots:[0,2],phases:[1,2],baits:[1],stars:2},
  {name:'Moon Mackerel',shape:'slim',color:'#75b6ca',accent:'#244e72',kg:[1.2,3.2],value:35,strength:1.1,spots:[0,2],phases:[0,2,3],baits:[0,1,2],stars:2},
  {name:'Lantern Eel',shape:'eel',color:'#426c84',accent:'#f8e68b',kg:[1.1,3.8],value:48,strength:1.2,spots:[1],phases:[3],baits:[2],stars:3},
  {name:'Crown Grouper',shape:'grouper',color:'#e0a052',accent:'#764e40',kg:[3.2,8.6],value:64,strength:1.4,spots:[1,3],phases:[1,2,3],baits:[1,3],stars:3},
  {name:'Glass Koi',shape:'koi',color:'#fff2d8',accent:'#e4b85e',kg:[1.4,4.5],value:80,strength:1.1,spots:[0],phases:[0],baits:[0,2],stars:4},
  {name:'Old Bellfish',shape:'bell',color:'#9b9ac4',accent:'#f1d18a',kg:[8,15],value:180,strength:1.75,spots:[3],phases:[3],baits:[3],stars:5}
];
export function availableSpecies(spot, phase, bait, depth = 2) { return SPECIES.filter(fish => fish.spots.includes(spot) && fish.phases.includes(phase) && fish.baits.includes(bait) && (depth === 2 || !['grouper','bell'].includes(fish.shape))); }
