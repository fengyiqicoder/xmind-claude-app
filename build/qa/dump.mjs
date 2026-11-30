import {launch,open,sleep,topicBox} from './h.mjs';
import fs from 'fs';
const b=await launch();const out={};
async function readMenu(p){return p.evaluate(()=>[...document.querySelectorAll('#menu > *')].map(e=>e.tagName==='HR'?'-':(e.querySelector('span')?.textContent||e.textContent).trim()+(e.querySelector('kbd')?' ['+e.querySelector('kbd').textContent+']':'')+(e.disabled?' (dis)':'')+([...e.querySelectorAll('.r')].some(x=>x.textContent==='›')?' ▸':'')))}
async function walk(p,depth=0){const items=await readMenu(p);const res=[];
 for(let i=0;i<items.length;i++){res.push(items[i]);if(typeof items[i]==='string'&&items[i].endsWith('▸')&&!items[i].includes('(dis)')&&depth<2){
   const tags=await p.evaluate(()=>[...document.querySelectorAll('#menu > *')].map(e=>e.tagName));
   const idx=tags.slice(0,i+1).filter(t=>t==='BUTTON').length-1;
   const btns=await p.$$('#menu > button');
   await btns[idx].click();await sleep(80);const sub=await walk(p,depth+1);res.push(sub.slice(2));
   const back=await p.$('#menu > button');await back.click();await sleep(80);}}
 return res}
for(const loc of ['en-US','zh-CN']){
 const {p,errs}=await open(b,{locale:loc,name:'d_'+loc});
 const o={};
 const t=await p.evaluate(()=>M.root.children[0].text);
 const bx=await topicBox(p,t);await p.mouse.click(bx.x,bx.y);await sleep(200);
 const mbs=await p.$$('#menubar .mb');
 for(const mb of mbs){const name=(await mb.textContent()).trim();await mb.click();await sleep(150);o[name]=await walk(p);await p.evaluate(()=>closeMenu());await sleep(80)}
 await p.mouse.click(bx.x,bx.y,{button:'right'});await sleep(200);o.topicCtx=await walk(p);await p.evaluate(()=>closeMenu());
 const r=await p.evaluate(()=>{const s=stage.getBoundingClientRect();return {x:s.left+30,y:s.bottom-60}});
 await p.mouse.click(r.x,r.y,{button:'right'});await sleep(200);o.canvasCtx=await walk(p);await p.evaluate(()=>closeMenu());
 o.sheetsHtml=await p.evaluate(()=>document.getElementById('sheets').outerHTML.slice(0,600));
 const st=await p.$('#sheets button');if(st){const bb=await st.boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2,{button:'right'});await sleep(200);o.sheetCtx=await walk(p);await p.evaluate(()=>closeMenu())}
 o.topbar=await p.evaluate(()=>[...document.querySelectorAll('#bar button')].filter(e=>e.offsetParent).map(e=>(e.id||'')+':'+(e.getAttribute('aria-label')||e.title||e.textContent.trim())));
 const plus=await p.$('#bIns');if(plus&&await plus.isVisible()){await plus.click();await sleep(150);o.plusMenu=await walk(p);await p.evaluate(()=>closeMenu())}
 o.status=await p.evaluate(()=>[...document.querySelectorAll('#status button, #status span, #status div')].filter(e=>e.offsetParent&&(e.tagName==='BUTTON'||e.children.length===0)&&(e.textContent.trim()||e.title)).map(e=>(e.id||e.tagName)+':'+(e.title||e.textContent.trim())));
 await p.mouse.click(bx.x,bx.y);await sleep(200);
 o.ftb=await p.evaluate(()=>[...document.querySelectorAll('#ftb button')].filter(e=>e.offsetParent).map(e=>(e.id||'')+':'+(e.title||e.getAttribute('aria-label')||e.textContent.trim())));
 o.errs=errs;out[loc]=o;await p.context().close();
}
fs.writeFileSync('../dump.json',JSON.stringify(out,null,1));await b.close();
