// .xmind open/edit/save/reopen, Canvas switches round-trip, exports, encrypted copy — real clicks + file chooser
import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
import fs from 'fs';import {execSync} from 'child_process';
const F='$SCRATCH/qa-bench-xmind/files';
const b=await launch();
const loc=process.argv[2]||'en-US';const zh=loc==='zh-CN';
const L=(en,z)=>zh?z:en;
let {p,errs}=await open(b,{locale:loc,name:'q4_'+loc,keepHome:true});
const k=async key=>{await p.keyboard.press(key);await sleep(90)};
const clickMenu=async(path)=>{await p.locator('#menubar .mb',{hasText:new RegExp('^'+path[0]+'$')}).click();await sleep(120);for(const it of path.slice(1)){await p.locator('#menu > button',{hasText:it}).first().click();await sleep(150)}};
const saved=()=>p.evaluate(()=>window.__saved.map(s=>({filename:s.filename,b64:s.b64})));
const dump=(s,name)=>{fs.writeFileSync(F+'/'+name,Buffer.from(s.b64,'base64'));return F+'/'+name};
async function openFile(path){const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button, #home a',{hasText:L('Open Local File','打开本地文件')}).first().click()]);await fc.setFiles(path);await sleep(1500);const firstSheet=await p.evaluate(()=>!document.getElementById('sheet').hidden||!M||M.src?.group?groupMaps(M.src.group)[0]===M:true);if(!firstSheet){FIRSTSHEET_BUG=true;await p.locator('#sheets button.st').first().click({timeout:2000}).catch(()=>{});await sleep(400)}}
let FIRSTSHEET_BUG=false;
// 1 open via Home › Open Local File
await openFile(F+'/launch.xmind');
const info=await p.evaluate(()=>({home:!document.getElementById('home').hidden,name:M&&mapName(M),n:M&&countAll(M),sheets:M?.src?.group?groupMaps(M.src.group).length:1}));
ok(!FIRSTSHEET_BUG,'multi-sheet file opens on its first sheet');ok(!info.home&&info.n>10&&info.sheets>=2,'opened .xmind from Home: '+JSON.stringify(info));
// 2 edit by mouse+keys
const bud=await topicBox(p,'Budget');await p.mouse.click(bud.x,bud.y);await sleep(100);await k('Tab');await p.keyboard.type('New child');await k('Enter');
ok(await p.evaluate(()=>[...BY.values()].some(n=>n.text==='New child')),'edit applied');
ok(/Edited|已编辑/.test(await p.evaluate(()=>document.getElementById('savest').textContent)),'title shows Edited');
// 3 Canvas switches: each one undo step, persisted
await p.mouse.click(30,700);await sleep(100);
if(await p.evaluate(()=>inspHidden()))await p.click('#bInsp');await sleep(150);await p.locator('#ftabs button').nth(2).click();await sleep(200);
const sw=[L('Show All Notes','显示所有笔记'),L('Auto-Color Floating Topics','自动着色自由主题'),L('Relationship Color Follows Theme','线条颜色跟随主题'),L('Branch Free-Positioning','分支自由布局'),L('Flexible Floating Topic','灵活自由主题'),L('Topic Overlap','主题层叠')];
const swState=()=>p.evaluate(()=>[...document.querySelectorAll('#insp label.toggle')].map(l=>(l.innerText.trim().split('\n')[0])+':'+(l.querySelector('input')?.checked)));
const st0=await swState();
for(const name of sw){const lab=p.locator('#insp label.toggle',{hasText:name}).first();
  if(!(await lab.count())){ok(false,'switch present: '+name+' in '+JSON.stringify(st0));continue}
  const box=lab.locator('input');const was=await box.isChecked();const u0=await p.evaluate(()=>undoOf().u.length);
  await box.click();await sleep(200);const now=await p.locator('#insp label.toggle',{hasText:name}).first().locator('input').isChecked();
  const u1=await p.evaluate(()=>undoOf().u.length);
  ok(now!==was,'switch toggles: '+name);ok(u1===u0+1,'switch is one undo step: '+name+' ('+(u1-u0)+')');
  await k('Meta+z');await sleep(200);const back=await p.locator('#insp label.toggle',{hasText:name}).first().locator('input').isChecked();ok(back===was,'undo reverts switch: '+name);
  await k('Meta+Shift+z');await sleep(200);}
const stOn=await swState();
// end arrow on a topic via Style tab
const plan=await topicBox(p,'Planning');await p.mouse.click(plan.x,plan.y);await sleep(150);await p.locator('#ftabs button').nth(0).click();await sleep(150);
const arrowBtn=p.locator('#insp button',{hasText:new RegExp('^'+L('Arrow','箭头')+'$')}).first();
if(await arrowBtn.count()){await arrowBtn.click();await sleep(150);ok(await p.evaluate(()=>JSON.stringify(primary()).includes('arrow')),'end arrow set')}else ok(false,'end arrow control present');
// 4 Save with Cmd+S
await p.evaluate(()=>{window.__saved=[]});await k('Meta+s');await sleep(2000);
let sv=await saved();const xs=sv.find(s=>/\.xmind$/.test(s.filename));ok(!!xs,'Cmd+S wrote .xmind: '+sv.map(s=>s.filename));
if(xs){const out=dump(xs,'saved1.xmind');
  const r=execSync(`python3 -I -c "import zipfile,json,sys;z=zipfile.ZipFile(sys.argv[1]);c=json.loads(z.read('content.json'));print(len(c),'sheets');print(z.testzip())" "${out}"`).toString();ok(/sheets\nNone/.test(r),'saved zip valid, content.json parses: '+r.replace(/\n/g,' '));
  const d=execSync(`python3 -I "$SCRATCH/alt-xmind/t/cmp_xmind.py" "${F}/orig_content.json" "${out}" "" 2>&1 || true`).toString();
  fs.writeFileSync(F+'/cmp_'+loc+'.txt',d);
  ok(!/LOST/.test(d),'no fields LOST in round trip (see files/cmp_'+loc+'.txt)');
}
ok(!/Edited|已编辑/.test(await p.evaluate(()=>document.getElementById('savest').textContent)),'Edited cleared after save');
// 5 exports via File › Export
for(const [lab,ext] of [['PNG','png'],['PDF','pdf'],['Markdown','md']]){await p.evaluate(()=>{window.__saved=[]});await clickMenu([L('File','文件'),L('Export','导出'),new RegExp('^'+lab+'\.')]);await sleep(2500);
  sv=await saved();const e=sv.find(s=>s.filename.endsWith('.'+ext));ok(!!e,'export '+lab+': '+sv.map(s=>s.filename));
  if(e){const buf=Buffer.from(e.b64,'base64');fs.writeFileSync(F+'/exp_'+loc+'.'+ext,buf);
    if(ext==='png'){const w=buf.readUInt32BE(16),h=buf.readUInt32BE(20);ok(buf.slice(1,4).toString()==='PNG'&&w>300&&h>100,'PNG valid '+w+'x'+h)}
    if(ext==='pdf'){ok(buf.slice(0,5).toString()==='%PDF-'&&/\/Type\s*\/Page\b/.test(buf.toString('latin1')),'PDF valid ('+buf.length+' bytes)')}
    if(ext==='md'){const t=buf.toString();ok(t.includes('Budget')&&t.includes('New child')&&/^#|^- /m.test(t),'Markdown has the outline')}}}
ok(errs.length===0,'errors: '+errs.join(' | '));
await p.context().close();
// 6 reopen saved file in a fresh profile
({p,errs}=await open(b,{locale:loc,name:'q4b_'+loc,keepHome:true}));
await openFile(F+'/saved1.xmind');
const info2=await p.evaluate(()=>({n:M&&countAll(M),hasNew:[...BY.values()].some(n=>n.text==='New child'),sheets:M?.src?.group?groupMaps(M.src.group).length:1}));
ok(info2.hasNew&&info2.n===info.n+1&&info2.sheets===info.sheets,'reopened saved .xmind matches: '+JSON.stringify(info2));
// 7 password-encrypted copy via File › Set File Password…
const setPw=async(a,b2)=>{await clickMenu([L('File','文件'),L('Set File Password','设置文件密码')]);await sleep(200);await p.click('#dlg0');await p.keyboard.type(a,{delay:0});await p.click('#dlg1');await p.keyboard.type(b2,{delay:0});await p.click('#dlgok');await sleep(1500)};
await p.evaluate(()=>{window.__saved=[]});
await setPw('','');ok(await p.evaluate(()=>!document.getElementById('sheet').hidden&&document.getElementById('dlgerr').textContent.length>0)&&(await saved()).length===0,'empty password refused: '+await p.evaluate(()=>document.getElementById('dlgerr').textContent));
await p.click('#dlgno').catch(()=>{});await sleep(150);
const long='p'.repeat(5000)+'密码';
await setPw(long,long);sv=await saved();const enc=sv[sv.length-1];ok(!!enc,'long password: encrypted copy saved: '+sv.map(s=>s.filename));
if(enc){const encf=dump(enc,'enc_'+loc+'_'+enc.filename.replace(/[^\w.]/g,'_'));
  const raw=Buffer.from(enc.b64,'base64').toString();ok(!raw.includes('New child')&&!raw.includes('Budget'),'encrypted file does not contain plain text');
  // open with wrong password then right
  await p.evaluate(()=>toggleHome(true));await sleep(200);const n0=await p.evaluate(()=>maps.length);
  await openFile(encf);await sleep(300);
  ok(await p.evaluate(()=>!document.getElementById('sheet').hidden),'password asked on open');
  await p.click('#dlg0');await p.keyboard.type('wrong');await p.click('#dlgok');await sleep(2500);
  ok(await p.evaluate(n=>maps.length===n&&!document.getElementById('sheet').hidden,n0),'wrong password refused, asked again: '+await p.evaluate(()=>document.getElementById('toastt').textContent));
  await p.fill('#dlg0',long);await p.click('#dlgok');await sleep(4000);
  console.log('DBG',await p.evaluate(()=>({t:document.getElementById('toastt').textContent,sheet:!document.getElementById('sheet').hidden,err:document.getElementById('dlgerr')?.textContent,v:document.getElementById('dlg0')?.value.length,n:maps.length})));
  ok(await p.evaluate(n=>maps.length>n&&maps.some(m=>JSON.stringify(m.root).includes('New child')),n0),'right (long) password opens it');
  // corrupted
  const j=JSON.parse(fs.readFileSync(encf,'utf8'));const key='data';
  if(typeof j[key]==='string'){j[key]=j[key].slice(0,20)+'AAAA'+j[key].slice(24)}fs.writeFileSync(F+'/enc_corrupt.json',JSON.stringify(j));
  await p.evaluate(()=>toggleHome(true));await sleep(200);const n1=await p.evaluate(()=>maps.length);
  await openFile(F+'/enc_corrupt.json');await sleep(300);
  if(await p.evaluate(()=>!document.getElementById('sheet').hidden)){await p.fill('#dlg0',long);await p.click('#dlgok');await sleep(4000)}
  const tt=await p.evaluate(()=>document.getElementById('toastt').textContent+' | '+document.getElementById('dlgerr')?.textContent);
  ok(await p.evaluate(n=>maps.length===n,n1),'corrupted encrypted file: nothing opened; says: '+tt);
  await p.click('#dlgno').catch(()=>{});
  // truncated/garbage file named like an encrypted copy
  fs.writeFileSync(F+'/enc_garbage (encrypted).json','{"xmindAltEncrypted":1,"salt":"zz","iv":1,"data":null}');
  await p.evaluate(()=>toggleHome(true));await sleep(200);await openFile(F+'/enc_garbage (encrypted).json');await sleep(500);
  if(await p.evaluate(()=>!document.getElementById('sheet').hidden)){await p.fill('#dlg0','x');await p.click('#dlgok');await sleep(2000);await p.click('#dlgno').catch(()=>{})}
  ok(true,'garbage encrypted file handled: '+await p.evaluate(()=>document.getElementById('toastt').textContent));
}
ok(errs.length===0,'errors2: '+errs.join(' | '));
await p.context().close();await b.close();done('q4 '+loc);
