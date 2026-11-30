// screenshots + section lists of every round-3 screen, en light and zh dark, reached with real clicks/keys
import {launch,open,sleep,topicBox} from './h.mjs';
import fs from 'fs';
const b=await launch();const out={};
for(const [loc,dark] of [['en-US',false],['zh-CN',true]]){
 const zh=loc==='zh-CN';const tag=zh?'zh':'en';const o=out[tag]={};
 const {p,errs}=await open(b,{locale:loc,dark,name:'r3s_'+tag,height:900});
 const k=async c=>{await p.keyboard.press(c);await sleep(120)};
 const secs=()=>p.evaluate(()=>[...document.querySelectorAll('#insp h3')].filter(h=>h.offsetParent).map(h=>h.textContent.trim()));
 await k('Meta+n');await sleep(400);await k('Enter');
 const id=await p.evaluate(()=>M.root.children[0].id);const bb=await topicBox(p,id);await p.mouse.click(bb.x,bb.y);await sleep(200);
 if(await p.evaluate(()=>inspHidden()))await p.click('#bInsp');
 const tabs=p.locator('#ftabs button');await tabs.nth(0).click();await sleep(200);o.style=await secs();await p.screenshot({path:`../r3_style_${tag}.png`,clip:{x:980,y:50,width:300,height:850}});
 await tabs.nth(1).click();await sleep(250);o.pitch=await secs();await p.screenshot({path:`../r3_pitch_${tag}.png`,clip:{x:980,y:50,width:300,height:850}});
 await p.mouse.click(40,800);await sleep(150);await tabs.nth(2).click();await sleep(250);o.canvas=await secs();
 await p.screenshot({path:`../r3_canvas_${tag}.png`,clip:{x:980,y:50,width:300,height:850}});
 await p.evaluate(()=>{const s=document.querySelector('#insp .ibody, #ibody, #insp');s.scrollTop=9999;document.querySelectorAll('#insp *').forEach(e=>{if(e.scrollHeight>e.clientHeight+20)e.scrollTop=9999})});await sleep(150);
 await p.screenshot({path:`../r3_canvas2_${tag}.png`,clip:{x:980,y:50,width:300,height:850}});
 await p.mouse.click(bb.x,bb.y);await p.click('#bMark');await sleep(250);o.marker=(await p.evaluate(()=>document.getElementById('insp').innerText)).split('\n').slice(0,12);
 await p.screenshot({path:`../r3_marker_${tag}.png`,clip:{x:980,y:50,width:300,height:500}});
 // status pill + zoom menu
 await p.click('#zLbl');await sleep(200);o.zoommenu=await p.evaluate(()=>document.getElementById('menu').innerText.split('\n'));await p.screenshot({path:`../r3_zoom_${tag}.png`,clip:{x:700,y:500,width:580,height:400}});await k('Escape');
 o.status=await p.evaluate(()=>[...document.querySelectorAll('#status button, #status span')].filter(e=>e.offsetParent&&(e.textContent.trim()||e.title)).map(e=>(e.id||'')+':'+(e.textContent.trim()||e.title)));
 // settings tabs
 await k('Meta+Comma');await sleep(300);
 const names=zh?['常规','编辑器','日历','分享','快捷键']:['General','Editor','Calendar','Share','Shortcuts'];
 for(const n of names){await p.locator('#sheet button',{hasText:new RegExp('^'+n+'$')}).first().click();await sleep(250);o['set_'+n]=(await p.evaluate(()=>document.getElementById('sheetin').innerText)).replace(/\n+/g,' | ').slice(0,900);await p.screenshot({path:`../r3_set_${n}_${tag}.png`})}
 await k('Escape');await sleep(200);
 // Pitch
 await k('Meta+Alt+p');await sleep(800);await p.screenshot({path:`../r3_pitchmode_${tag}.png`});
 o.pitchmode=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().top<120).map(e=>(e.id||'')+':'+(e.title||e.textContent.trim())));
 await k('ArrowRight');await sleep(400);await p.screenshot({path:`../r3_pitchmode2_${tag}.png`});await k('Escape');await sleep(300);
 // Home menu button in browser tab
 await k('Meta+Shift+h');await sleep(300);o.home=await p.evaluate(()=>[...document.querySelectorAll('#home button')].filter(e=>e.offsetParent).map(e=>(e.id||'')+':'+(e.title||e.textContent.trim())).slice(0,12));
 await p.screenshot({path:`../r3_home_${tag}.png`});
 o.errs=errs;await p.context().close();
}
fs.writeFileSync('../r3_shots.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));await b.close();
