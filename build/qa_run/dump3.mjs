import {launch,open,sleep,topicBox} from './h.mjs';
const b=await launch();
const loc=process.argv[2]||'zh-CN';
const {p,errs}=await open(b,{locale:loc,name:'d3_'+loc,keepHome:true});
await p.keyboard.press('Meta+Comma');await sleep(400);
const tabs=await p.$$('#settabs button');
for(const t of tabs){await t.click();await sleep(250);
  const txt=await p.evaluate(()=>{const d=document.getElementById('settabs').closest('dialog,.dlg,.sheet,div[role=dialog]')||document.getElementById('settabs').parentElement.parentElement;return d.innerText});
  console.log('==== TAB',(await t.textContent()).trim());console.log(txt.replace(/\n+/g,' | ').slice(0,1500));}
await p.keyboard.press('Escape');await sleep(200);
// template sheet
await p.click('#hstart, .tile, #hk').catch(()=>{});
const newTile=await p.$('text='+(loc==='zh-CN'?'新建导图':'New Map'));if(newTile){await newTile.click();await sleep(500)}
await p.screenshot({path:`../tpl_${loc}.png`});
console.log('==== TPL',(await p.evaluate(()=>document.getElementById('tpls').innerText)).replace(/\n+/g,' | ').slice(0,1500));
await p.click('#tplfbtn');await sleep(200);console.log('filter:',await p.evaluate(()=>document.getElementById('tplfilt')?.innerText.replace(/\n+/g,' | ')));
await p.screenshot({path:`../tplf_${loc}.png`});
console.log(errs);
await p.context().close();await b.close();
