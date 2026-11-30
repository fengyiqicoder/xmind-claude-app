import {launch,open,sleep,topicBox} from './h.mjs';
import fs from 'fs';
const b=await launch();const out={};
const loc=process.argv[2]||'zh-CN';
const {p,errs}=await open(b,{locale:loc,name:'d2_'+loc});
const txt=async sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;return [...e.querySelectorAll('h3,h4,.sec,.lbl,label,button,select,summary,.ph,b,.t')].filter(x=>x.offsetParent).map(x=>(x.tagName+':'+(x.title||x.getAttribute('aria-label')||x.textContent.trim()).slice(0,40)))},sel);
// quick new map so default map
await p.keyboard.press('Meta+n');await sleep(600);await p.keyboard.press('Escape');await sleep(200);
const t=await p.evaluate(()=>M.root.children[0].text);
const bx=await topicBox(p,t);await p.mouse.click(bx.x,bx.y);await sleep(300);
await p.screenshot({path:`../ed_sel_${loc}.png`});
out.style=await txt('#insp');
// tabs
const tabs=await p.$$('#ftabs button');out.tabs=[];for(const tb of tabs)out.tabs.push((await tb.textContent()).trim());
if(tabs[1]){await tabs[1].click();await sleep(300);out.pitch=await txt('#insp');await p.screenshot({path:`../ed_pitch_${loc}.png`})}
// click blank canvas
const r=await p.evaluate(()=>{const s=stage.getBoundingClientRect();return {x:s.left+30,y:s.bottom-60}});
await p.mouse.click(r.x,r.y);await sleep(300);
out.activeTabAfterBlank=await p.evaluate(()=>[...document.querySelectorAll('#ftabs button')].find(b=>b.classList.contains('on'))?.textContent);
if(tabs[2]){await tabs[2].click();await sleep(300);out.canvas=await txt('#insp');await p.screenshot({path:`../ed_canvas_${loc}.png`,fullPage:false})}
// marker panel
await p.click('#bMark');await sleep(300);out.marker=await txt('#insp');await p.screenshot({path:`../ed_marker_${loc}.png`});
// settings
await p.keyboard.press('Meta+Comma');await sleep(400);out.settings=await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open], .dlg:not([hidden]), [role=dialog]')].filter(x=>x.offsetParent);return d.map(x=>x.innerText.slice(0,1500))});
await p.screenshot({path:`../settings_${loc}.png`});
out.errs=errs;
fs.writeFileSync(`../dump2_${loc}.json`,JSON.stringify(out,null,1));
console.log(JSON.stringify(out,null,0));
await p.context().close();await b.close();
