import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
const F='$SCRATCH/qa-bench-xmind/files';
const b=await launch();const {p,errs}=await open(b,{locale:'zh-CN',name:'q7'});
const k=async c=>{await p.keyboard.press(c);await sleep(150)};
await k('Meta+n');await sleep(300);await k('Escape');
await k('Meta+Alt+p');await sleep(500);ok(await p.evaluate(()=>!document.getElementById("pitch").hidden||!document.getElementById("present").hidden),'Pitch starts with Cmd+Alt+P');
const s0=await p.evaluate(()=>document.body.innerText.slice(0,0));await k('ArrowRight');await k('ArrowRight');await k('ArrowLeft');
await p.screenshot({path:'../pitch_zh.png'});
await k('Escape');await sleep(300);ok(await p.evaluate(()=>document.getElementById("pitch").hidden&&document.getElementById("present").hidden),'Esc exits Pitch');
await p.click('#bPresent');await sleep(500);ok(await p.evaluate(()=>!document.getElementById("pitch").hidden||!document.getElementById("present").hidden),'status Pitch button starts');await k('Escape');await sleep(300);
await k('Meta+Alt+f');await sleep(300);ok(await p.evaluate(()=>document.body.classList.contains('zen')||!document.getElementById('zenbar').hidden),'ZEN on');await k('Meta+Alt+f');await sleep(300);ok(await p.evaluate(()=>!document.body.classList.contains('zen')),'ZEN off');
// save-on-close dialog for a file-backed map
await k('Meta+Shift+h');await sleep(200);const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button',{hasText:'打开本地文件'}).first().click()]);await fc.setFiles(F+'/launch.xmind');await sleep(1500);
const id=await p.evaluate(()=>M.root.id);const bb=await topicBox(p,id);await p.mouse.click(bb.x,bb.y);await k('Tab');await p.keyboard.type('x');await k('Enter');
await p.evaluate(()=>{store.set('tabbar',true);renderTabs()});await sleep(200);
await p.evaluate(()=>closeWindow());await sleep(300);const dlg=await p.evaluate(()=>!document.getElementById('savedlg').hidden?document.getElementById('savedlg').innerText:'');
ok(/保存当前修改|保存/.test(dlg),'save-on-close dialog: '+dlg.replace(/\n/g,' / '));
await p.click('#sdcancel');await sleep(200);ok(await p.evaluate(()=>document.getElementById('home').hidden),'Cancel keeps the file open');
ok(errs.length===0,'errors '+errs.join('|'));await b.close();done('q7');
