import {launch,open,sleep,topicBox} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'dbg5',width:1280,height:860});
await p.evaluate(async()=>{await quickNew();finishEdit()});
await p.evaluate(()=>startPresent());await sleep(500);
console.log(await p.evaluate(()=>{const r=pNext.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);const cs=getComputedStyle(prcard);let chain=[];for(let x=prcard;x;x=x.parentElement)chain.push(x.id||x.tagName);return {r:[r.left,r.top],hit:e.id||e.tagName,z:cs.zIndex,pos:cs.position,chain:chain.join('>'),stage:getComputedStyle(stage).transform+' '+getComputedStyle(stage).zIndex+' '+getComputedStyle($("main")).zIndex,svgz:getComputedStyle(svg).zIndex+getComputedStyle(svg).position}}));
await b.close();
