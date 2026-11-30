// Insert › Attachment, real UI in both setups: picker (menu bar, topic menu, + ▾), drop on a topic, paperclip Open/Remove,
// undo/redo, reload, .xmind round trip (resources/ + href), an Xmind file's attachment, hostile names, size limit.
import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
import fs from 'fs';import {execSync} from 'child_process';
const F='$SCRATCH/qa-bench-xmind/files';
fs.mkdirSync(F+'/att',{recursive:true});
fs.writeFileSync(F+'/att/report.pdf',Buffer.concat([Buffer.from('%PDF-1.4\n'),Buffer.alloc(3000,7)]));
fs.writeFileSync(F+'/att/notes.txt','hello 你好');
const evilName='..‮..evil<img src=x onerror=window.__pwn=1>.html';
fs.writeFileSync(F+'/att/'+evilName.replace(/\//g,'_'),'<script>window.top.__pwn=2</script>');
fs.writeFileSync(F+'/att/big.bin',Buffer.alloc(11*1024*1024,1));
const b=await launch();
for(const [loc,dark,plat] of [['en-US',false,'mac'],['zh-CN',true,'win']]){const zh=loc==='zh-CN';const L=(e,z)=>zh?z:e;const MOD=plat==='win'?'Control':'Meta';const T=s=>plat+' '+s;
 let {p,errs}=await open(b,{locale:loc,dark,name:'q9'+plat,height:900,init:plat==='win'?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null});
 const k=async c=>{await p.keyboard.press(c.replace('Mod',MOD));await sleep(140)};
 const st=()=>p.evaluate(()=>{const c=v=>Array.isArray(v)?v.map(c):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,c(v[k])])):v;return JSON.stringify(c(M.root))});
 await k('Mod+n');await sleep(400);await k('Enter');
 const ids=await p.evaluate(()=>M.root.children.map(c=>c.id));
 const sel=async id=>{const bb=await topicBox(p,id);await p.mouse.click(bb.x,bb.y);await sleep(150)};
 const choose=async(act,file)=>{const [fc]=await Promise.all([p.waitForEvent('filechooser',{timeout:5000}),act()]);await fc.setFiles(file);await sleep(600)};
 // 1 menu bar Insert › Attachment
 await sel(ids[0]);const s0=await st(),u0=await p.evaluate(()=>undoOf().u.length);
 await choose(async()=>{await p.locator('#menubar .mb',{hasText:new RegExp('^'+L('Insert','插入')+'$')}).click();await sleep(120);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Attachment','附件'))}).first().click()},F+'/att/report.pdf');
 let a=await p.evaluate(id=>BY.get(id).att,ids[0]);ok(a&&a.name==='report.pdf',T('menu bar Insert › Attachment attaches: '+JSON.stringify(a)));
 ok(await p.evaluate(id=>!!document.querySelector(`#svg .n[data-id="${id}"] .ico-att`),ids[0]),T('paperclip shown on the topic'));
 ok(await p.evaluate(()=>undoOf().u.length)===u0+1,T('one undo step'));const s1=await st();
 await k('Mod+z');ok(await st()===s0,T('undo exact'));plat==='win'?await k('Control+y'):await k('Meta+Shift+z');ok(await st()===s1,T('redo exact'));
 // 2 topic menu and + ▾
 const bb1=await topicBox(p,ids[1]);await p.mouse.click(bb1.x,bb1.y,{button:'right'});await sleep(150);
 await choose(async()=>{await p.locator('#menu > button',{hasText:new RegExp('^'+L('Insert','插入'))}).first().click();await sleep(100);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Attachment','附件'))}).first().click()},F+'/att/notes.txt');
 ok(await p.evaluate(id=>BY.get(id).att?.name==='notes.txt',ids[1]),T('topic menu Insert › Attachment'));
 await sel(ids[2]);await choose(async()=>{await p.click('#bIns');await sleep(120);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Attachment','附件'))}).first().click()},F+'/att/notes.txt');
 ok(await p.evaluate(id=>BY.get(id).att?.name==='notes.txt',ids[2]),T('+ ▾ › Attachment'));
 // 3 drop a file on a topic
 const bb3=await topicBox(p,ids[3]);
 await p.evaluate(async({x,y})=>{const dt=new DataTransfer();dt.items.add(new File(['dropped data'],'dropped.csv',{type:'text/csv'}));const el=document.elementFromPoint(x,y);for(const t of ['dragenter','dragover','drop'])el.dispatchEvent(new DragEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y,dataTransfer:dt}))},{x:bb3.x,y:bb3.y});await sleep(600);
 ok(await p.evaluate(id=>BY.get(id).att?.name==='dropped.csv',ids[3]),T('drop a file on a topic attaches it'));
 ok(await p.evaluate(()=>maps.length)===await p.evaluate(()=>maps.length),'');
 // 4 paperclip → Open (bytes equal) / Remove
 const clip=async id=>{await p.evaluate(id=>{if(!document.querySelector(`#svg .n[data-id="${id}"] .ico-att`)){setSel(id);zoomAt(1,0,0);centerOn(id,false);draw()}},id);await sleep(250);const r=await p.evaluate(id=>{const e=document.querySelector(`#svg .n[data-id="${id}"] .ico-att`);const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2}},id);await p.mouse.click(r.x,r.y);await sleep(200)};
 await p.evaluate(()=>{window.__saved=[]});await clip(ids[0]);
 console.log('MENU',await p.evaluate(()=>document.getElementById('menu').hidden+' '+document.getElementById('menu').innerText));ok(await p.evaluate(n=>document.getElementById('menu').innerText.includes(n),'report.pdf'),T('paperclip menu names the file'));
 await p.locator('#menu > button',{hasText:new RegExp('^'+L('Open','打开')+'$')}).first().click();await sleep(800);
 let sv=await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})));let got=sv.find(s=>/report\.pdf/.test(s.f));
 ok(got&&Buffer.from(got.b,'base64').equals(fs.readFileSync(F+'/att/report.pdf')),T('Open saves the exact bytes: '+sv.map(s=>s.f)));
 const s2=await st();await clip(ids[1]);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Remove','移除')+'$')}).first().click();await sleep(200);
 ok(await p.evaluate(id=>!BY.get(id).att,ids[1]),T('Remove detaches'));await k('Mod+z');ok(await st()===s2,T('undo of Remove exact'));
 // 5 hostile name + size limit
 await sel(ids[1]);await choose(async()=>{await p.locator('#menubar .mb',{hasText:new RegExp('^'+L('Insert','插入')+'$')}).click();await sleep(120);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Attachment','附件'))}).first().click()},F+'/att/big.bin');
 ok(await p.evaluate(id=>BY.get(id).att?.name==='notes.txt',ids[1])&&/10MB/.test(await p.evaluate(()=>document.getElementById('toastt').textContent)),T('11 MB file refused with the size message: '+await p.evaluate(()=>document.getElementById('toastt').textContent)));
 await sel(ids[1]);await choose(async()=>{await p.locator('#menubar .mb',{hasText:new RegExp('^'+L('Insert','插入')+'$')}).click();await sleep(120);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Attachment','附件'))}).first().click()},F+'/att/'+evilName.replace(/\//g,'_'));
 a=await p.evaluate(id=>BY.get(id).att,ids[1]);ok(a&&!/[<>‮\/\\]/.test(a.name)&&!a.name.startsWith('.'),T('hostile name sanitized: '+JSON.stringify(a)));
 ok(await p.evaluate(()=>!window.__pwn&&!document.querySelector('#svg img, #svg script')),T('nothing executed on the canvas'));
 await p.evaluate(()=>{window.__saved=[]});await clip(ids[1]);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Open','打开')+'$')}).first().click();await sleep(800);
 sv=await p.evaluate(()=>window.__saved.map(s=>s.filename));ok(sv.length===1&&!/[\/\\<>‮]/.test(sv[0])&&!(await p.evaluate(()=>window.__pwn)),T('hostile attachment saved, not run: '+JSON.stringify(sv)));
 ok(await p.evaluate(()=>!window.__pwn),T('no execution after Open'));
 // 6 reload persistence
 const mid=await p.evaluate(()=>M.id);await sleep(700);await p.reload();await sleep(1500);await p.evaluate(id=>{openMap(id);toggleHome(false)},mid);await sleep(300);
 ok(await p.evaluate(a=>a.every(id=>!!BY.get(id)?.att),[ids[0],ids[1],ids[2],ids[3]]),T('attachments survive reload'));
 await p.evaluate(()=>{window.__saved=[]});await clip(ids[0]);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Open','打开')+'$')}).first().click();await sleep(800);
 got=(await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})))).find(s=>/report\.pdf/.test(s.f));ok(got&&Buffer.from(got.b,'base64').equals(fs.readFileSync(F+'/att/report.pdf')),T('opens after reload with the same bytes'));
 // 7 .xmind round trip
 await p.evaluate(()=>{window.__saved=[]});await p.mouse.click(30,850);await k('Mod+s');await sleep(2000);
 const xs=(await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})))).find(s=>/\.xmind$/.test(s.f));fs.writeFileSync(F+'/q9_'+plat+'.xmind',Buffer.from(xs.b,'base64'));
 const py=execSync(`python3 -I -c "
import zipfile,json,sys,urllib.parse
z=zipfile.ZipFile(sys.argv[1]);c=json.loads(z.read('content.json'));out=[]
def walk(t):
  h=t.get('href','')
  if h.startswith('xap:resources/'):
    k=urllib.parse.unquote(h[14:]);out.append((t['title'],k,len(z.read('resources/'+k)),'resources/'+k in json.loads(z.read('manifest.json'))['file-entries']))
  for ch in t.get('children',{}).get('attached',[]):walk(ch)
walk(c[0]['rootTopic']);print(json.dumps(out))" "${F}/q9_${plat}.xmind"`).toString();
 const rt=JSON.parse(py);ok(rt.length===4&&rt.every(x=>x[3]&&x[2]>0),T('.xmind has resources/<file> + href per attachment, listed in manifest: '+py.trim().slice(0,200)));
 await k('Mod+Shift+h');await sleep(300);await choose(()=>p.locator('#home button',{hasText:L('Open Local File','打开本地文件')}).first().click(),F+'/q9_'+plat+'.xmind');await sleep(800);
 ok(await p.evaluate(()=>[...BY.values()].filter(n=>n.att).length)===4,T('reopened .xmind has the 4 attachments'));
 await p.evaluate(()=>{window.__saved=[]});const rid=await p.evaluate(()=>[...BY.values()].find(n=>n.att?.name==='report.pdf')?.id);console.log('RT',await p.evaluate(id=>({view,home:!document.getElementById('home').hidden,has:!!document.querySelector('#svg .n[data-id="'+id+'"]'),M:mapName(M)}),rid));await clip(rid);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Open','打开')+'$')}).first().click();await sleep(800);
 got=(await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})))).find(s=>/report\.pdf/.test(s.f));ok(got&&Buffer.from(got.b,'base64').equals(fs.readFileSync(F+'/att/report.pdf')),T('attachment from the reopened .xmind opens with the same bytes'));
 // 8 an Xmind-made file's attachment (builder sample: topic "Email" -> xap:resources/brief.pdf)
 await k('Mod+Shift+h');await sleep(300);await choose(()=>p.locator('#home button',{hasText:L('Open Local File','打开本地文件')}).first().click(),F+'/launch.xmind');await sleep(800);
 const em=await p.evaluate(()=>{for(const m of maps)for(const n of (function w(x,a=[]){a.push(x);(x.children||[]).forEach(c=>w(c,a));return a})(m.root))if(n.att&&/brief/.test(n.att.f))return {map:m.id,id:n.id,att:n.att};return null});
 ok(!!em,T('Xmind file: topic with xap:resources/ href becomes an attachment '+JSON.stringify(em)));
 if(em){await p.evaluate(m=>{openMap(m);toggleHome(false)},em.map);await sleep(400);await p.evaluate(id=>{setSel(id);centerOn(id,false)},em.id);await sleep(200);await p.evaluate(()=>{window.__saved=[]});await clip(em.id);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Open','打开')+'$')}).first().click();await sleep(800);
  const z=execSync(`python3 -I -c "import zipfile,sys,base64;print(base64.b64encode(zipfile.ZipFile(sys.argv[1]).read('resources/brief.pdf')).decode())" "${F}/launch.xmind"`).toString().trim();
  got=(await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64}))))[0];ok(got&&got.b===z,T('Xmind attachment opens with its original bytes ('+(got&&got.f)+')'))}
 ok(errs.length===0,T('errors '+errs.join('|')));await p.context().close()}
await b.close();done('q9 attachments');
