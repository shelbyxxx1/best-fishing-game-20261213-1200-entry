export function attachInput(canvas, actions) {
  const held={reel:false,lean:0}; const keys=new Set();
  const point=event=>{const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*1280/rect.width,y:(event.clientY-rect.top)*800/rect.height};};
  canvas.addEventListener('pointermove',event=>actions.move(point(event)));
  canvas.addEventListener('pointerdown',event=>{canvas.setPointerCapture(event.pointerId);held.reel=true;actions.down(point(event));});
  canvas.addEventListener('pointerup',()=>{held.reel=false;actions.up();});
  window.addEventListener('keydown',event=>{if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.code))event.preventDefault();keys.add(event.code);held.lean=keys.has('KeyA')||keys.has('ArrowLeft')?-1:keys.has('KeyD')||keys.has('ArrowRight')?1:0;if(event.repeat)return;if(event.code==='Space'){held.reel=true;actions.down(null);}else actions.key(event.code);});
  window.addEventListener('keyup',event=>{keys.delete(event.code);held.lean=keys.has('KeyA')||keys.has('ArrowLeft')?-1:keys.has('KeyD')||keys.has('ArrowRight')?1:0;if(event.code==='Space'){held.reel=false;actions.up();}});
  window.addEventListener('blur',()=>{held.reel=false;held.lean=0;keys.clear();actions.blur();});
  return held;
}
