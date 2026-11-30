import {launch,open,sleep} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'dbg4',width:1280,height:820});
const bx=await p.locator('#bIns').boundingBox();console.log(bx,await p.evaluate(({x,y})=>{const e=document.elementFromPoint(x,y);return e.id||e.className?.baseVal||e.className||e.tagName},{x:bx.x+bx.width/2,y:bx.y+bx.height/2}));
await p.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await sleep(200);console.log(await p.evaluate(()=>({m:!menu.hidden,t:menu.textContent.slice(0,80)})),errs);await b.close();
