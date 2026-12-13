import { PALETTE } from './config.js';
import { SPECIES } from './species.js';
import { dayPhase, ZONES, depthZone } from './spots.js';
import { GEAR } from './gear.js';

export function rounded(context,x,y,width,height,radius,fill,stroke) {context.beginPath();context.roundRect(x,y,width,height,radius);if(fill){context.fillStyle=fill;context.fill();}if(stroke){context.strokeStyle=stroke;context.lineWidth=1;context.stroke();}}
export function text(context,words,x,y,size=18,color=PALETTE.cream,weight='500',align='left',font='Arial') {context.font=`${weight} ${size}px ${font}`;context.fillStyle=color;context.textAlign=align;context.fillText(words,x,y);}
function path(context,points,fill,stroke,width=1) {context.beginPath();points.forEach((point,index)=>index?context.lineTo(...point):context.moveTo(...point));context.closePath();if(fill){context.fillStyle=fill;context.fill();}if(stroke){context.strokeStyle=stroke;context.lineWidth=width;context.stroke();}}
function ellipse(context,x,y,rx,ry,fill,stroke,width=1) {context.beginPath();context.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){context.fillStyle=fill;context.fill();}if(stroke){context.strokeStyle=stroke;context.lineWidth=width;context.stroke();}}
function curve(context,from,control,to,color,width=2) {context.beginPath();context.moveTo(...from);context.quadraticCurveTo(...control,...to);context.strokeStyle=color;context.lineWidth=width;context.stroke();}

export function drawFish(context,fish,x,y,scale=1,angle=0,shadow=false) {
  context.save();context.translate(x,y);context.rotate(angle);context.scale(scale,scale);
  const body=shadow?'#073e49':fish.color, accent=shadow?'#073e49':fish.accent;
  const heavy=['grouper','bell'].includes(fish.shape);const tall=fish.shape==='bell'?63:heavy?48:fish.shape==='slim'?24:36;
  context.lineJoin='round';
  if(fish.shape==='eel') {
    context.beginPath();context.moveTo(-100,0);context.bezierCurveTo(-50,-55,15,55,120,-8);context.bezierCurveTo(40,80,-35,-15,-98,22);context.closePath();context.fillStyle=body;context.fill();
    if(!shadow)for(let index=0;index<9;index++)ellipse(context,-75+index*19,10+Math.sin(index)*15,4,4,accent);
  } else {
    path(context,[[65,0],[131,-tall*0.85],[118,0],[131,tall*0.9],[66,9]],body,shadow?null:accent,2);
    path(context,[[-52,-tall*0.65],[-40,-tall-24],[-22,-tall-9],[-7,-tall-30],[7,-tall-12],[23,-tall-21],[44,-tall*0.68]],accent);
    path(context,[[-12,tall*0.7],[13,tall+26],[44,tall*0.6]],accent);
    const gradient=context.createLinearGradient(0,-tall,0,tall);gradient.addColorStop(0,body);gradient.addColorStop(0.62,body);gradient.addColorStop(1,shadow?body:'#f7d59a');
    context.beginPath();context.moveTo(-103,4);context.bezierCurveTo(-98,-tall*0.75,-54,-tall*1.25,-11,-tall);context.bezierCurveTo(32,-tall,68,-tall*0.55,91,0);context.bezierCurveTo(53,tall,0,tall*1.25,-62,tall*0.7);context.quadraticCurveTo(-92,tall*0.6,-103,4);context.closePath();context.fillStyle=gradient;context.fill();
    if(!shadow){context.strokeStyle='#f9d98e';context.lineWidth=2;context.stroke();
      context.save();context.clip();
      if(fish.shape==='grouper')for(let index=0;index<38;index++){const dotX=-54+(index*43%138),dotY=-34+(index*29%70);ellipse(context,dotX,dotY,5+index%4,3+index%3,accent);}
      if(['Kelp Perch','Moon Mackerel'].includes(fish.name))for(let index=0;index<6;index++)curve(context,[-45+index*23,-45],[-58+index*23,-5],[-35+index*23,29],accent,7);
      if(fish.shape==='koi'){path(context,[[-65,-30],[-38,-23],[-42,4],[-62,13]],accent);path(context,[[6,-34],[29,-23],[15,-3],[-10,-8]],accent);ellipse(context,53,10,15,11,accent);}
      if(fish.shape==='bell')for(let index=0;index<7;index++)curve(context,[-50+index*18,-40],[-70+index*25,0],[-40+index*15,55],accent,2);
      context.restore();
      path(context,[[-27,2],[7,6],[-4,30],[-30,14]],accent);curve(context,[-55,-23],[-29,0],[-53,26],accent,2);
      curve(context,[-99,8],[-85,14],[-76,10],'#624c3b',2);
    }
  }
  if(!shadow){ellipse(context,-74,-12,10,10,'#ffe9ab');ellipse(context,-76,-12,5,6,'#133e46');ellipse(context,-78,-15,2,2,'#fff9df');}
  context.restore();
  return {x:x-103*scale*Math.cos(angle),y:y-103*scale*Math.sin(angle)};
}

function drawSky(context,state,width) {
  const phase=dayPhase(state.clock);const palettes=[['#f29b7f','#ffe2b0'],['#77bfc3','#f7e8b8'],['#e98d70','#ffdf9c'],['#736a99','#f6ad8b']];
  const colors=palettes[phase];const sky=context.createLinearGradient(0,85,0,395);sky.addColorStop(0,colors[0]);sky.addColorStop(1,colors[1]);context.fillStyle=sky;context.fillRect(0,85,width,330);
  const sunX=state.mode==='title'?960:665,sunY=phase===3?313:190;
  ellipse(context,sunX,sunY,80,80,'#ffe5ad33');ellipse(context,sunX,sunY,65,65,'#ffe8b533');ellipse(context,sunX,sunY,49,49,'#ffedbd');
  for(let index=0;index<7;index++){const cloudX=(index*211+state.time*1.2)%(width+200)-100;const cloudY=133+index%3*49;rounded(context,cloudX,cloudY,100+index%4*23,5,4,'#fff2d045');rounded(context,cloudX+33,cloudY+12,94,3,2,'#fff2d030');}
  path(context,[[0,339],[92,310],[139,317],[184,281],[226,294],[260,325],[333,339],[411,354],[0,380]],'#6b9290');
  path(context,[[0,356],[70,335],[116,342],[175,320],[240,341],[333,347],[406,366],[0,389]],'#467f82');
  path(context,[[width-410,369],[width-292,347],[width-221,316],[width-175,303],[width-135,326],[width-80,314],[width,345],[width,395]],'#568486');
  path(context,[[width-282,369],[width-223,344],[width-193,331],[width-137,348],[width-73,341],[width,360],[width,390]],'#2c6972');
  const lighthouse=width-165;
  path(context,[[lighthouse-12,324],[lighthouse-8,269],[lighthouse+8,269],[lighthouse+14,324]],'#fff0c2');
  rounded(context,lighthouse-10,291,22,8,0,'#b97766');rounded(context,lighthouse-11,263,22,10,1,'#355963');path(context,[[lighthouse-16,262],[lighthouse,250],[lighthouse+16,262]],'#355963');rounded(context,lighthouse-3,274,6,8,0,'#f9cd7a');
  for(let index=0;index<8;index++){const birdX=(index*131+state.time*6)%(width-80)+30,birdY=204+Math.sin(index*9)*65;curve(context,[birdX-8,birdY],[birdX-3,birdY-6],[birdX,birdY],'#466c73',1.5);curve(context,[birdX,birdY],[birdX+5,birdY-5],[birdX+9,birdY+1],'#466c73',1.5);}
}

function drawWater(context,state,width) {
  const dusk=dayPhase(state.clock)===3;const water=context.createLinearGradient(0,365,0,800);water.addColorStop(0,dusk?'#697e93':'#4c9d98');water.addColorStop(0.3,dusk?'#376b7e':'#218b89');water.addColorStop(0.7,'#126a74');water.addColorStop(1,'#104a5b');context.fillStyle=water;context.fillRect(0,365,width,435);
  for(let band=0;band<24;band++){const waveY=371+band*18;context.beginPath();context.moveTo(0,waveY);for(let horizontal=0;horizontal<=width+40;horizontal+=40)context.lineTo(horizontal,waveY+Math.sin(horizontal*0.013+state.time*(0.2+band*0.02)+band)*5);context.lineTo(width,waveY+7);context.lineTo(0,waveY+9);context.closePath();context.fillStyle=band%2?'#75d4be13':'#a8e5be20';context.fill();}
  for(let index=0;index<140;index++){const horizontal=(index*137.9)%width;const vertical=382+(index*47.7)%405;const length=8+(index*17)%42;const drift=Math.sin(state.time*0.8+index)*6;rounded(context,horizontal+drift,vertical,length,1+(index%3===0),2,index%5===0?'#aee4c75c':'#81c7bb30');}
  for(let index=0;index<43;index++){const vertical=369+index*5;const half=12+index*1.9;const horizontal=665+Math.sin(index*43)*half;rounded(context,horizontal,vertical,5+index%5*4,2,2,'#ffe3a069');}
  for(let index=0;index<8;index++){const baseX=345+index*83;const height=80+(index*37)%100;curve(context,[baseX,815],[baseX-38,760],[baseX+10,815-height],'#164e5580',7);for(let leaf=0;leaf<4;leaf++)ellipse(context,baseX+Math.sin(leaf*3)*15,790-leaf*24,13,5,'#396e5e77');}
  context.save();context.globalAlpha=0.18;drawFish(context,SPECIES[1],430+Math.sin(state.time*0.6)*32,558,0.43,-0.1,true);drawFish(context,SPECIES[3],770-Math.sin(state.time*0.4)*44,635,0.52,0,true);drawFish(context,SPECIES[0],610,706,0.3,0.1,true);drawFish(context,SPECIES[5],827,556,0.6,-0.05,true);context.restore();
  if(state.frenzy===state.spot){for(let index=0;index<6;index++){const horizontal=670+Math.sin(index*4+state.time)*75,vertical=306+Math.cos(index*6+state.time)*30;curve(context,[horizontal-10,vertical],[horizontal-3,vertical-9],[horizontal,vertical],'#fff0c9',3);curve(context,[horizontal,vertical],[horizontal+5,vertical-8],[horizontal+13,vertical-2],'#fff0c9',3);ellipse(context,horizontal,425+index*8,18,4,null,'#d1edbf88',2);}}
}

function drawPierAndFisher(context,state) {
  path(context,[[0,514],[252,495],[309,527],[0,568]],'#b77953','#513e35',3);
  path(context,[[0,568],[309,527],[309,552],[0,596]],'#654d3f');
  for(let index=0;index<12;index++)curve(context,[index*27-10,513-index*1.5],[index*27+8,537],[index*27+21,567-index*3.6],'#694934',2);
  for(let index=0;index<4;index++){const postX=35+index*76;path(context,[[postX,555-index*8],[postX+17,551-index*8],[postX+14,706-index*12],[postX+1,713-index*12]],'#604c40');path(context,[[postX+17,551-index*8],[postX+25,546-index*8],[postX+23,697-index*12],[postX+14,706-index*12]],'#3d4540');curve(context,[postX+3,686-index*10],[postX+14,692-index*10],[postX+25,682-index*10],'#7db3a666',2);}
  rounded(context,19,433,13,104,3,'#846245');rounded(context,76,427,13,104,3,'#846245');path(context,[[0,448],[98,431],[101,441],[0,459]],'#d6a675');
  ellipse(context,164,519,54,9,'#493e3d44');
  path(context,[[140,465],[161,466],[158,508],[139,508]],'#294b52');path(context,[[169,463],[188,460],[196,501],[178,507]],'#26434b');rounded(context,132,503,30,12,5,'#243c41');rounded(context,175,499,32,12,5,'#243c41');
  path(context,[[145,402],[172,398],[188,418],[192,474],[130,477],[133,428]],'#eb7654','#924c3d',2);
  path(context,[[145,408],[159,415],[160,469],[140,472]],'#f89664');curve(context,[156,414],[164,429],[160,468],'#ffe1a0',2);rounded(context,169,446,13,16,2,'#c65c45');
  context.save();context.translate(175,416);context.rotate(-0.28);rounded(context,0,0,35,15,6,'#e67754');rounded(context,28,0,16,11,5,'#ffd19a');context.restore();
  ellipse(context,163,387,18,22,'#edb586');path(context,[[173,380],[186,390],[176,395]],'#edb586');ellipse(context,174,384,2,2,'#24404a');curve(context,[164,401],[174,406],[178,398],'#ad7257',2);
  ellipse(context,154,373,39,9,'#8b633e');path(context,[[132,370],[138,347],[165,347],[181,371]],'#efd18c');rounded(context,135,361,42,8,2,'#bd7850');ellipse(context,156,373,40,6,'#f8daa1');curve(context,[121,377],[149,386],[196,376],'#e9bd7a',2);
  rounded(context,69,494,39,32,5,'#bba16c','#735e47');curve(context,[75,498],[84,480],[101,497],'#674e3a',3);for(let index=0;index<4;index++)curve(context,[73,503+index*6],[85,505+index*6],[104,501+index*6],'#8e754e',1);
  ellipse(context,233,519,19,7,'#7a654b');rounded(context,218,497,28,23,3,'#b9c7b5');ellipse(context,232,497,14,4,'#e8dfb6');
}

function drawRod(context,state,endpoint) {
  const fighting=state.mode==='fight';const tip=fighting?{x:356,y:288}:{x:333,y:229};
  curve(context,[202,419],fighting?[235,150]:[244,217],[tip.x,tip.y],'#1a4247',6);
  curve(context,[202,419],fighting?[235,150]:[244,217],[tip.x,tip.y],'#dfbb75',2);
  curve(context,[202,419],[207,397],[213,381],'#4d5046',8);ellipse(context,210,410,8,10,'#debc78','#3b4b48',2);
  if(endpoint){const tension=state.fight?.tension||0;const color=fighting?(tension>0.9?'#ff9172':'#ffe8a2'):'#f7e5bd';const sag=fighting?15:(state.mode==='casting'?60:98);curve(context,[tip.x,tip.y],[(tip.x+endpoint.x)/2,(tip.y+endpoint.y)/2+sag],[endpoint.x,endpoint.y],'#123c4770',4);curve(context,[tip.x,tip.y],[(tip.x+endpoint.x)/2,(tip.y+endpoint.y)/2+sag],[endpoint.x,endpoint.y],color,1.8);}
  return tip;
}

function drawSpray(context,x,y,time,scale=1) {
  for(let index=0;index<28;index++){const angle=index*2.399;const radius=28+(index*13%90);const horizontal=x+Math.cos(angle)*radius*scale;const vertical=y-Math.abs(Math.sin(angle))*radius*0.9*scale;context.save();context.translate(horizontal,vertical);context.rotate(angle);ellipse(context,0,0,2+index%3,4+index%4,'#e4f6d6bb');context.restore();}
  for(let index=0;index<3;index++)ellipse(context,x,y+7+index*7,44+index*26+Math.sin(time)*4,7+index*4,null,index===0?'#e3efd2':'#c5eacc70',2);
}

export function renderHarbor(context,state) {
  context.save();const width=state.mode==='title'?1280:944;context.beginPath();context.rect(0,85,width,715);context.clip();
  if(state.shake>0&&!state.demo)context.translate(Math.sin(state.time*55)*state.shake*4,Math.cos(state.time*66)*state.shake*3);
  drawSky(context,state,width);drawWater(context,state,width);
  if(state.mode==='title') {context.save();context.translate(405,53);drawPierAndFisher(context,state);drawRod(context,state,{x:423.5,y:361.3});context.restore();drawSpray(context,1010,569,state.time,1.5);drawFish(context,SPECIES[6],994,453,1.65,0.23);context.restore();return;}
  drawPierAndFisher(context,state);
  let endpoint=null;
  if(state.mode==='fight') {
    const fight=state.fight;const fishX=state.demo?685:Math.min(785,410+fight.distance*310)+Math.sin(fight.time*2)*20;const fishY=state.demo?465:466+Math.sin(fight.time*2.1)*12;const scale=state.demo?1.13:0.7+fight.species.strength*0.25;
    ellipse(context,fishX,535,90,13,'#083f4b40');drawSpray(context,fishX+15,532,state.time);const pulse=fight.surge&&!state.demo?Math.sin(state.time*24)*0.045:0;context.save();if(fight.surge&&!state.demo&&Math.sin(state.time*18)>0.7)context.globalAlpha=0.75;endpoint=drawFish(context,fight.species,fishX,fishY,scale,0.13+pulse);context.restore();
    ellipse(context,endpoint.x,endpoint.y+4,5,6,null,'#eae8bb',2);
  } else if(['waiting','bite','casting'].includes(state.mode)) {
    endpoint={...state.bobber};
    if(state.mode==='casting'){const progress=Math.min(1,state.castTime/0.8);endpoint.x=240+(endpoint.x-240)*progress;endpoint.y=390+(endpoint.y-390)*progress-Math.sin(progress*Math.PI)*140;}
    const nibble=state.mode==='waiting'&&state.wait>state.waitTarget*0.55;
    const dip=state.mode==='bite'?10:nibble?Math.sin(state.time*18)*4:Math.sin(state.time*2)*2;endpoint.y+=dip;
    ellipse(context,endpoint.x,endpoint.y+8,22+Math.sin(state.time*4)*4,6,null,'#e6ebbd99',2);rounded(context,endpoint.x-3,endpoint.y-12,6,22,3,'#fff0c5');rounded(context,endpoint.x-3,endpoint.y-12,6,10,3,'#f77c57');
    if(state.mode==='bite'){drawSpray(context,endpoint.x,endpoint.y+12,state.time,0.65);rounded(context,endpoint.x-27,endpoint.y-102,54,65,16,'#ffe19a');text(context,'!',endpoint.x,endpoint.y-53,49,'#b54c3d','900','center');}
    else if(nibble)text(context,'···',endpoint.x,endpoint.y-30,35,'#fff2cd','bold','center');
    if(state.mode!=='casting'){context.save();context.globalAlpha=0.3;drawFish(context,state.target||SPECIES[1],endpoint.x+45,endpoint.y+30,0.5,0,true);context.restore();}
  }
  const tip=drawRod(context,state,endpoint);
  if(['aim','charging'].includes(state.mode)) {
    const maximum=GEAR.rod[state.gear.rod].value;const target={x:Math.max(330,Math.min(maximum,state.aim.x)),y:Math.max(390,Math.min(610,state.aim.y))};
    context.setLineDash([2,11]);context.lineCap='round';curve(context,[tip.x,tip.y],[target.x-40,165],[target.x,target.y],'#fff2c8',2.5);context.setLineDash([]);
    ellipse(context,target.x,target.y,43,14,null,'#ffe6a1',2);ellipse(context,target.x,target.y,32,9,null,'#ffe6a155',1);curve(context,[target.x-8,target.y],[target.x,target.y],[target.x+8,target.y],'#ffe6a1',2);curve(context,[target.x,target.y-6],[target.x,target.y],[target.x,target.y+6],'#ffe6a1',2);
    rounded(context,target.x-84,target.y+27,168,30,15,'#143f47');text(context,ZONES[depthZone(target.x)].toUpperCase(),target.x,target.y+48,12,'#ffe3a4','700','center');
    for(let index=0;index<3;index++)text(context,ZONES[index].toUpperCase(),[366,533,777][index],748,12,'#8dc3b8','700','center');
  }
  if(state.mode==='landing') {const progress=Math.min(1,state.landTime/1.2);const horizontal=670-progress*430,vertical=490-Math.sin(progress*Math.PI)*195;drawFish(context,state.fight.species,horizontal,vertical,0.8,progress*0.7);drawSpray(context,660,520,state.time,1-progress);}
  if(state.mode==='catch') {drawFish(context,state.fight.species,238,514,0.47,-0.1);text(context,`+${state.lastCatch.coins} coins`,268,451-Math.min(state.catchTime,2)*10,27,'#ffe0a0','bold');}
  if(state.mode==='fight'){rounded(context,39,128,171,27,13,'#fff0c738');text(context,'THE GOLDEN HOURS',124,147,12,'#6e5147','700','center');text(context,'One more story',38,187,33,'#674f42','500','left','Georgia');text(context,'before the tide turns.',39,218,23,'#79604d','400','left','Georgia');}
  context.restore();
}
