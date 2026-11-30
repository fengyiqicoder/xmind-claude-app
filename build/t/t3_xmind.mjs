import {launch,open,ok,done,S,topicBox,sleep} from './h.mjs';
import fs from 'fs';import {execSync} from 'child_process';
const b=await launch();const SRC=`${S}/samples/产品发布 Launch.xmind`;
const {p,errs}=await open(b,{name:'xm',keepHome:true});
// open through Home > Open .xmind files (file picker)
const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.click('#hbopen')]);await fc.setFiles(SRC);await p.waitForFunction(()=>M&&M.src?.fmt==="xmind"&&maps.length>=4,null,{timeout:8000});await sleep(300);
ok(await p.evaluate(()=>home.hidden),'Home closes after opening');
ok(await p.evaluate(()=>document.querySelectorAll('#sheets .st').length===3),'3 sheet tabs');
ok(await p.evaluate(()=>mtitle.value==="产品发布 Launch"),'file title shows the file name: '+await p.evaluate(()=>mtitle.value));
await p.click('#sheets .st >> nth=0');await sleep(200);
const f=t=>p.evaluate(t=>{const n=[...BY.values()].find(n=>n.text===t);return n&&JSON.parse(JSON.stringify({...n,children:n.children.length}))},t);
let n=await f('Planning');ok(n.labels.join()==="Q3,Design"&&n.markers.join()==="priority-1,task-oct,c_symbol_heart"&&n.note==="Line one\nLine two"&&n.link.startsWith("https://example.com")&&n.fill==="#DCF5E3"&&n.bold&&n.num==="1"&&n.callout==="Owner: Li"&&n.bounds.length===1&&n.sums[0].text==="Keep in check",'Planning: labels, markers, note, link, fill, bold, numbering, callout, boundary, summary');
n=await f('Marketing');ok(n.tc==="#D43F9A"&&n.strike&&n.shape==="pill"&&n.color==="#D43F9A"&&n.image&&n.struct==="right",'Marketing: text color, strike, shape, branch color, image, structure');
ok((await f('Risks')).collapsed===true,'folded branch');ok((await f('Delay')).link==="xmind:#t-budget",'topic link kept');ok((await f('Events')).labels?.[0]==="single-string-label",'string label accepted');
ok(await p.evaluate(()=>M.floats[0].text==="Parking lot"&&M.floats[0].fx===-420&&M.rels[0].label==="funds"&&M.bg==="#FFF8E7"&&M.pal.length===6),'floating topic, relationship, theme background and palette');
ok((await f('Social <b>media</b> & "more"'))!=null&&await p.evaluate(()=>!document.querySelector('#vp b')),'markup in titles is text');
ok(await p.evaluate(()=>M.layout==="map"),'structure: mind map');
await p.screenshot({path:`${S}/shots/xmind_open.png`});
// click the topic-link icon -> jumps to Budget
await p.evaluate(()=>{setAllCollapsed(null)});await sleep(300);
await p.evaluate(()=>openLink("xmind:#t-budget"));ok(await p.evaluate(()=>BY.get(selId).text==="Budget"),'topic link jumps to the topic');
// save untouched -> compare
const save=async name=>{await p.evaluate(()=>{window.__saved=[]});await p.keyboard.press('Escape');await p.evaluate(()=>stage.focus());await p.keyboard.press('Meta+s');await p.waitForFunction(()=>window.__saved.length>0,null,{timeout:8000});const s=await p.evaluate(()=>window.__saved[0]);fs.writeFileSync(`${S}/samples/${name}`,Buffer.from(s.b64,'base64'));return s.filename};
await p.evaluate(()=>{for(const m of maps)walkAll(m,x=>{if(x.text==="Risks")x.collapsed=true})});
let fn=await save('out1.xmind');ok(fn==="产品发布 Launch.xmind",'Cmd+S saves under the original name (Chinese kept): '+fn);
let out=execSync(`python3 ${S}/t/cmp_xmind.py "${S}/samples/产品发布 Launch.content.json" ${S}/samples/out1.xmind "/image/src,/mindmap:num,/style/id,/labels,/revisionId"`).toString();console.log(out);
ok(/DIFFS 0 /.test(out),'untouched round trip: content.json keeps every field');
ok(/resources\/brief.pdf/.test(out),'attachment resource kept in the zip');
// edit: rename, add topic, restyle, change theme; save; compare again
await p.click('#sheets .st >> nth=0');await sleep(200);
let g=await topicBox(p,'Budget');await p.mouse.click(g.x,g.y);await p.keyboard.type('预算 Budget');await p.keyboard.press('Enter');await p.keyboard.press('Tab');await p.keyboard.type('New child');await p.keyboard.press('Enter');
fn=await save('out2.xmind');out=execSync(`python3 ${S}/t/cmp_xmind.py "${S}/samples/产品发布 Launch.content.json" ${S}/samples/out2.xmind "/image/src,/mindmap:num,/style/id,/labels,/revisionId"`).toString();console.log(out);
const lines=out.split('\n').filter(l=>/^(LOST|ADDED|CHANGED|LEN)/.test(l));
ok(lines.length===2&&lines.some(l=>l.includes("t-budget]/title"))&&lines.some(l=>l.startsWith("ADDED")&&l.includes("t-budget]/children")),'after an edit only the edit differs: '+lines.length);
// re-open saved file in a fresh profile and compare the app model
const o2=await open(b,{name:'xm2',keepHome:true});const q=o2.p;const [fc2]=await Promise.all([q.waitForEvent('filechooser'),q.click('#bImport')]);await fc2.setFiles(`${S}/samples/out2.xmind`);await q.waitForFunction(()=>M&&M.src?.fmt==="xmind"&&maps.length>=4);await sleep(200);
const strip=`(()=>{const ms=groupMaps(M.src.group);const cl=n=>{const o={...n};delete o.image;delete o.xm;delete o.side;o.children=n.children.map(cl);return o};return JSON.stringify(ms.map(m=>({root:cl(m.root),floats:m.floats.map(cl),rels:m.rels.map(r=>({from:r.from,to:r.to,label:r.label})),layout:m.layout,bg:m.bg,pal:m.pal,sheet:m.sheet,imgs:Object.keys(m.images).length,files:Object.keys(m.files||{})})))})()`;
const a=await p.evaluate(strip),c=await q.evaluate(strip);let di=0;while(di<a.length&&a[di]===c[di])di++;ok(a===c,'reopened file gives the same map model'+(a===c?'':'\n'+a.slice(di-200,di+200)+'\n---\n'+c.slice(di-200,di+200)));
console.log(o2.errs);ok(!o2.errs.length,'no errors on reopen');await q.context().close();
// zip wrapper path when the platform refuses .xmind
const o3=await open(b,{name:'xm3',stub:{tools:true,rejectExt:true}});const r3=o3.p;await r3.evaluate(()=>stage.focus());await r3.keyboard.press('Meta+s');await r3.waitForFunction(()=>window.__saved.length>0);const s3=await r3.evaluate(()=>window.__saved[0]);
ok(/\.xmind\.zip$/.test(s3.filename),'refused extension: saved as .xmind.zip: '+s3.filename);fs.writeFileSync(`${S}/samples/wrapped.xmind.zip`,Buffer.from(s3.b64,'base64'));
ok(await r3.evaluate(()=>!sheet.hidden&&/Saving back to Xmind/.test(sheet.textContent)),'first time explains the zip');await r3.keyboard.press('Escape');
// open the wrapper zip by drag&drop
const dt=await r3.evaluateHandle(async b64=>{const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const d=new DataTransfer();d.items.add(new File([bin],"Welcome.xmind.zip",{type:"application/zip"}));return d},s3.b64);
const before=await r3.evaluate(()=>maps.length);await r3.dispatchEvent('body','dragenter',{dataTransfer:dt});ok(await r3.evaluate(()=>!drop.hidden),'drop overlay shows');await r3.dispatchEvent('body','drop',{dataTransfer:dt});await r3.waitForFunction(n=>maps.length>n,before);ok(await r3.evaluate(()=>M.root.text==="Central Topic"||M.root.text==="中心主题"),'drag & drop opens the wrapped .xmind');
console.log(o3.errs);ok(!o3.errs.length,'no errors (wrapper)');await r3.context().close();
// other formats: export & re-import each
const exp=async(kind)=>{await p.evaluate(()=>{window.__saved=[]});await p.evaluate(k=>doExport(k),kind);await p.waitForFunction(()=>window.__saved.length>0,null,{timeout:15000});const s=await p.evaluate(()=>window.__saved[0]);fs.writeFileSync(`${S}/samples/exp_${kind}_${s.filename.replace(/[^\w.]+/g,'_')}`,Buffer.from(s.b64,'base64'));return {...s,path:`${S}/samples/exp_${kind}_${s.filename.replace(/[^\w.]+/g,'_')}`}};
for(const k of ['png','svg','pdf','md','docx','xlsx','opml','mm','txt','textbundle']){const s=await exp(k);const buf=fs.readFileSync(s.path);let good=buf.length>100;
  if(k==='png')good=buf.slice(1,4).toString()==='PNG';if(k==='pdf')good=buf.slice(0,4).toString()==='%PDF';if(k==='svg')good=buf.toString().startsWith('<svg')&&buf.toString().includes('预算');
  if(k==='md'||k==='txt'||k==='opml'||k==='mm')good=buf.toString().includes('预算 Budget');
  if(k==='docx'){const x=execSync(`unzip -p "${s.path}" word/document.xml`).toString();good=x.includes('预算 Budget')&&x.includes('Heading1')&&x.includes('Line one');execSync(`python3 -c "import zipfile,xml.dom.minidom as m;z=zipfile.ZipFile('${s.path}');[m.parseString(z.read(n)) for n in z.namelist() if not n.endswith('/')]"`)}
  if(k==='xlsx'){const x=execSync(`unzip -p "${s.path}" xl/worksheets/sheet1.xml`).toString();good=x.includes('预算 Budget')&&x.includes('Line one');execSync(`python3 -c "import zipfile,xml.dom.minidom as m;z=zipfile.ZipFile('${s.path}');[m.parseString(z.read(n)) for n in z.namelist() if not n.endswith('/')]"`)}
  ok(good,'export '+k+' ('+s.filename+', '+buf.length+' bytes)');
  if(['md','opml','mm','txt','docx'].includes(k)){const o=await open(b,{name:'imp_'+k,keepHome:true});const n0=await o.p.evaluate(()=>maps.length);const [fc3]=await Promise.all([o.p.waitForEvent('filechooser'),o.p.click('#bImport')]);await fc3.setFiles(s.path);await o.p.waitForFunction(n0=>maps.length>n0,n0,{timeout:8000}).catch(()=>{});
    const res=await o.p.evaluate(()=>({root:M.root.text,has:[...BY.values()].some(n=>n.text.includes("预算 Budget")),n:countAll(M),toast:toastt.textContent}));ok(res.has&&res.n>=15,`re-import ${k}: ${JSON.stringify(res)}`);ok(!o.errs.length,'no errors importing '+k);await o.p.context().close()}}
// damaged / wrong files
const bad=`${S}/samples/bad.xmind`;fs.writeFileSync(bad,'not a zip at all');fs.writeFileSync(`${S}/samples/empty.xmind`,'');fs.writeFileSync(`${S}/samples/x.pdf`,'%PDF-1.4');
for(const fpath of [bad,`${S}/samples/empty.xmind`,`${S}/samples/x.pdf`]){const n0=await p.evaluate(()=>maps.length);await p.evaluate(()=>toggleHome(true));const [fc4]=await Promise.all([p.waitForEvent('filechooser'),p.click('#bImport')]);await fc4.setFiles(fpath);await sleep(500);ok(await p.evaluate(n=>maps.length===n&&/Couldn't import/.test(toastt.textContent),n0),'bad file gives a message: '+fpath.split('/').pop()+' -> '+await p.evaluate(()=>toastt.textContent))}
console.log('errors',errs);ok(!errs.length,'no page errors');
await b.close();done('xmind');
