import {launch,open,sleep} from './h.mjs';
const b=await launch();
const loc=process.argv[2]||'zh-CN';
const {p,errs}=await open(b,{locale:loc,name:'d3b_'+loc,keepHome:true});
await p.keyboard.press('Meta+Comma');await sleep(400);
const names=loc==='zh-CN'?['常规','编辑器','日历','分享','快捷键']:['General','Editor','Calendar','Share','Shortcuts'];
for(const n of names){const el=p.locator('button',{hasText:new RegExp('^'+n+'$')}).first();await el.click();await sleep(250);
 const txt=await el.evaluate(e=>{let d=e;for(let i=0;i<6&&d.parentElement;i++){d=d.parentElement;if(d.innerText.length>200)break}return d.innerText});
 console.log('==== TAB',n);console.log(txt.replace(/\n+/g,' | ').slice(0,1200));}
console.log(errs);await p.context().close();await b.close();
