// A genuine Xmind 26.05 file (fixture: files/real/edited-in-xmind.xmind) through the real open path; edit, save, reopen;
// nothing of Xmind's lost. Also writes a fresh sample saved by the app (research/filetest/from-alt-v2.xmind) for the
// maintainer's check in the real Xmind, and checks our metadata declares the current structure.
import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
import fs from 'fs';import {execSync} from 'child_process';
const F='$SCRATCH/qa-bench-xmind/files';
const FIX=F+'/real/edited-in-xmind.xmind';const OUTDIR='$STORE_REPO/research/filetest';
const py=(code,...args)=>execSync(`python3 -I -c '${code.replace(/'/g,"'\\''")}' ${args.map(a=>JSON.stringify(a)).join(' ')}`).toString();
const b=await launch();
for(const [loc,dark,plat] of [['en-US',false,'mac'],['zh-CN',true,'win']]){const zh=loc==='zh-CN';const L=(e,z)=>zh?z:e;const MOD=plat==='win'?'Control':'Meta';const T=s=>plat+' '+s;
 let {p,errs}=await open(b,{locale:loc,dark,name:'q10'+plat,height:900,keepHome:true,init:plat==='win'?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null});
 const k=async c=>{await p.keyboard.press(c.replace('Mod',MOD));await sleep(150)};
 const openF=async f=>{await p.evaluate(()=>toggleHome(true));await sleep(200);const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button',{hasText:L('Open Local File','打开本地文件')}).first().click()]);await fc.setFiles(f);await sleep(1500)};
 await openF(FIX);
 const info=await p.evaluate(()=>{const all=[];walkAll(M,n=>all.push(n));const byT=t=>all.find(n=>n.text===t);return {n:all.length,t5:!!byT('分支主题 5'),mk:byT('Main Topic 1')?.markers,lb:byT('Main Topic 1')?.labels,ln:byT('Main Topic 1')?.link,note:byT('Keep child')?.note,shape:byT('Main Topic 3')?.shape,fill:byT('Main Topic 3')?.fill,bold:byT('Main Topic 3')?.bold,bounds:all.reduce((a,n)=>a+(n.bounds||[]).length,0),sums:all.reduce((a,n)=>a+(n.sums||[]).length,0),rels:(M.rels||[]).length}});
 ok(info.n===9&&info.t5&&info.sums===1,T('all 10 topics: 9 in the tree incl. 分支主题 5 + the summary topic (n='+info.n+')'));
 ok(JSON.stringify(info.mk)==='["priority-1"]'&&JSON.stringify(info.lb)==='["KeepLabel"]'&&info.ln==='https://example.org'&&info.note==='Keep note',T('marker, label, link, note: '+JSON.stringify(info)));
 ok(info.shape==='ellipse'&&info.fill&&info.bold,T('ellipse style (fill, bold)'));ok(info.bounds===1&&info.sums===1&&info.rels===1,T('boundary, summary, relationship'));
 // edit: add a subtopic under Main Topic 2, rename 分支主题 5
 const id2=await p.evaluate(()=>{let r;walkAll(M,n=>{if(n.text==='Main Topic 2')r=n.id});return r});const bb=await topicBox(p,id2);await p.mouse.click(bb.x,bb.y);await k('Tab');await p.keyboard.type('Added here');await k('Enter');
 await p.evaluate(()=>{window.__saved=[]});await k('Mod+s');await sleep(2200);
 const sv=(await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})))).find(s=>/\.xmind$/.test(s.f));ok(!!sv,T('saved'));
 const out=F+'/real/q10_'+plat+'.xmind';fs.writeFileSync(out,Buffer.from(sv.b,'base64'));
 const cmp=JSON.parse(py(`
import zipfile,json,sys
a=zipfile.ZipFile(sys.argv[1]);b=zipfile.ZipFile(sys.argv[2])
A=json.loads(a.read("content.json"))[0];B=json.loads(b.read("content.json"))[0]
def topics(t,acc):
  acc[t["id"]]=t
  for ch in t.get("children",{}).get("attached",[])+t.get("children",{}).get("summary",[]):topics(ch,acc)
  return acc
TA=topics(A["rootTopic"],{});TB=topics(B["rootTopic"],{})
r={}
r["sheetkeys_lost"]=[k for k in A if k not in B]
r["theme"]=A.get("theme")==B.get("theme");r["zones"]=A.get("zones")==B.get("zones");r["alo"]=A.get("arrangeableLayerOrder")==B.get("arrangeableLayerOrder")
r["revision_changed"]=A.get("revisionId")!=B.get("revisionId") and bool(B.get("revisionId"))
r["root_ext"]=A["rootTopic"].get("extensions")==B["rootTopic"].get("extensions")
r["topics_lost"]=[i for i in TA if i not in TB];r["added"]=[TB[i]["title"] for i in TB if i not in TA]
lost=[]
for i,t in TA.items():
  if i in TB:
    for k in t:
      if k!="children" and k not in TB[i]:lost.append(t.get("title","")+":"+k)
      elif k not in ("children","style") and t[k]!=TB[i].get(k):lost.append(t.get("title","")+":"+k+" changed")
r["fields_lost"]=lost
r["style3"]=TB["q1ik4v87pe"].get("style",{}).get("properties")
r["meta"]=json.loads(b.read("metadata.json"))
r["thumb"]="Thumbnails/thumbnail.png" in b.namelist() and "Thumbnails/thumbnail.png" in json.loads(b.read("manifest.json"))["file-entries"]
r["xml"]="content.xml" in b.namelist()
print(json.dumps(r))`,FIX,out));
 ok(cmp.sheetkeys_lost.length===0&&cmp.theme&&cmp.zones&&cmp.alo&&cmp.revision_changed,T('sheet fields kept (theme, zones, arrangeableLayerOrder), revisionId renewed: '+JSON.stringify({l:cmp.sheetkeys_lost,t:cmp.theme,z:cmp.zones,a:cmp.alo,r:cmp.revision_changed})));
 ok(cmp.root_ext,T('root extensions (unbalanced right-number) kept'));
 ok(cmp.topics_lost.length===0&&cmp.added.join()==='Added here',T('no topic lost, the edit added: '+JSON.stringify(cmp.added)));
 ok(cmp.fields_lost.length===0,T('no topic field lost or changed (incl. titleUnedited): '+JSON.stringify(cmp.fields_lost)));
 ok(cmp.style3&&cmp.style3['shape-class']==='org.xmind.topicShape.ellipse'&&cmp.style3['svg:fill'],T('ellipse style kept: '+JSON.stringify(cmp.style3)));
 ok(cmp.meta.creator?.name==='Vana'&&cmp.meta.dataStructureVersion==='3'&&cmp.meta.layoutEngineVersion==='5',T("Xmind's metadata kept on re-save: "+JSON.stringify(cmp.meta)));
 ok(cmp.thumb,T('thumbnail written and listed'));
 // reopen our re-save
 await openF(out);ok(await p.evaluate(()=>{let a=0,t=false;walkAll(M,n=>{a++;if(n.text==='Added here')t=true});return a===10&&t}),T('re-saved file reopens with the edit'));
 ok(errs.length===0,T('errors '+errs.join('|')));
 // fresh sample made by the app (mac run only): markers, labels, link, note, shape, boundary, summary, relationship, 2nd sheet, attachment
 if(plat==='mac'){
  await k('Mod+n');await sleep(400);await k('Escape');
  const ids=await p.evaluate(()=>M.root.children.map(c=>c.id));
  await p.evaluate(()=>{const c=M.root.children;commit(()=>{c[0].markers=['priority-1','task-half'];c[0].labels=['Plan','Q3'];c[1].link='https://example.com/docs';c[1].note='A note written in the app\nSecond line';c[2].shape='ellipse';c[2].fill='#dbeafe';c[3].shape='diamond'})});
  const sel=async id=>{const bb=await topicBox(p,id);await p.mouse.click(bb.x,bb.y);await sleep(150)};
  await sel(ids[1]);await p.keyboard.down('Shift');const b2=await topicBox(p,ids[2]);await p.mouse.click(b2.x,b2.y);await p.keyboard.up('Shift');await p.click('#bBound');await sleep(150);await k('Escape');
  await sel(ids[0]);await p.click('#bSum');await sleep(150);await k('Escape');
  await sel(ids[0]);await p.click('#bRel');await sleep(100);const b3=await topicBox(p,ids[3]);await p.mouse.click(b3.x,b3.y);await sleep(150);await k('Escape');
  fs.writeFileSync(F+'/att/brief-for-xmind.pdf',Buffer.concat([Buffer.from('%PDF-1.4\n% test attachment\n'),Buffer.alloc(800,32)]));
  await sel(ids[3]);const [fc]=await Promise.all([p.waitForEvent('filechooser'),(async()=>{await p.locator('#menubar .mb',{hasText:/^Insert$/}).click();await sleep(120);await p.locator('#menu > button',{hasText:/^Attachment/}).first().click()})()]);await fc.setFiles(F+'/att/brief-for-xmind.pdf');await sleep(600);
  await k('Mod+Alt+n');await sleep(400);await k('Escape');await p.evaluate(()=>{commit(()=>{M.root.text='Second sheet';M.root.children.push(N('Item on sheet 2'))})});
  await p.locator('#sheets button.st').first().click();await sleep(300);
  await p.evaluate(()=>{window.__saved=[]});await p.mouse.click(30,850);await k('Mod+s');await sleep(2500);
  const s2=(await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})))).find(s=>/\.xmind$/.test(s.f));
  fs.mkdirSync(OUTDIR,{recursive:true});fs.writeFileSync(OUTDIR+'/from-alt-v2.xmind',Buffer.from(s2.b,'base64'));
  const chk=JSON.parse(py(`
import zipfile,json,sys
z=zipfile.ZipFile(sys.argv[1]);c=json.loads(z.read("content.json"));md=json.loads(z.read("metadata.json"));man=json.loads(z.read("manifest.json"))["file-entries"]
t=c[0]["rootTopic"]["children"]["attached"]
print(json.dumps({"sheets":len(c),"meta":md,"att":[x.get("href") for x in t if str(x.get("href","")).startswith("xap:")],"res":[n for n in z.namelist() if n.startswith("resources/")],"thumb":"Thumbnails/thumbnail.png" in man,"bnd":len(c[0]["rootTopic"].get("boundaries",[])),"sum":len(c[0]["rootTopic"].get("summaries",[])),"rel":len(c[0].get("relationships",[])),"rev":bool(c[0].get("revisionId"))}))`,OUTDIR+'/from-alt-v2.xmind'));
  ok(chk.sheets===2&&chk.meta.dataStructureVersion==='3'&&chk.meta.layoutEngineVersion==='5'&&chk.meta.creator.name==='Xmind AI Alt',T('new file declares the current structure: '+JSON.stringify(chk.meta)));
  ok(chk.att.length===1&&chk.res.some(r=>chk.att[0].endsWith(r.slice(10)))&&chk.bnd===1&&chk.sum===1&&chk.rel===1&&chk.thumb&&chk.rev,T('sample has attachment in resources/, boundary, summary, relationship, thumbnail, revisionId: '+JSON.stringify(chk)));
 }
 await p.context().close()}
await b.close();done('q10 real xmind');
