// controls FEATURES.md marks AI: real clicks, stubbed sample returning plausible tool calls
import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
const b=await launch();
const loc=process.argv[2]||'en-US';const zh=loc==='zh-CN';
const {p,errs}=await open(b,{locale:loc,name:'q3_'+loc});
const k=async key=>{await p.keyboard.press(key);await sleep(90)};
const next=o=>p.evaluate(o=>{window.__next=o;window.__toolLog=[];window.__prompts=[]},o);
const snapM=()=>p.evaluate(()=>JSON.stringify(M.root)+JSON.stringify(M.rels||[])+M.theme+M.layout);
const ucount=()=>p.evaluate(()=>undoOf().u.length);
const waitIdle=async(ms=8000)=>{const t0=Date.now();await sleep(200);while(Date.now()-t0<ms){if(await p.evaluate(()=>!AI.busy&&!(window.GH&&GH.busy)&&!window.GEN))return;await sleep(100)}};
const msg=()=>p.evaluate(()=>[document.getElementById('aichip'),document.getElementById('toast'),document.getElementById('ghbar')].filter(e=>e&&!e.hidden).map(e=>e.innerText).join(' | '));
const clickMenu=async(path)=>{ // path: [top, item, sub]
  await p.locator('#menubar .mb',{hasText:new RegExp('^'+path[0]+'$')}).click();await sleep(120);
  for(const it of path.slice(1)){await p.locator('#menu > button',{hasText:it}).first().click();await sleep(150)}};
await k('Meta+n');await sleep(400);await k('Enter');
const ids=await p.evaluate(()=>M.root.children.map(c=>c.id));
const sel=async id=>{const bb=await topicBox(p,id);await p.mouse.click(bb.x,bb.y);await sleep(120)};
async function check(name,act,calls,expect,{json=null,nx=null}={}){
  const s0=await snapM(),u0=await ucount();
  await next(nx||{calls,json:json||{operations:calls?.[0]?.input?.operations||[],reply:'Done.'},text:'Done.'});
  await act();await sleep(300);
  // some controls show an options dialog first: press the primary button if a dialog is open
  const dlg=await p.evaluate(()=>{const d=[...document.querySelectorAll('#sheet:not([hidden]) button.pri, #sheet:not([hidden]) #shok')].filter(e=>e.offsetParent);return d.length});
  if(await p.evaluate(()=>!document.getElementById('sheet').hidden)){const inp=p.locator('#sheet input, #sheet textarea').first();if(await inp.count()){await inp.click();await p.keyboard.type('calm blues, serif font, straight lines')}await p.click((await p.$('#dlgok'))?'#dlgok':'#shok');await sleep(200)}
  else if(dlg){await p.locator('#sheet:not([hidden]) #shok').click().catch(async()=>{await p.locator('#sheet:not([hidden]) button.pri').first().click()});await sleep(200)}
  await waitIdle();await sleep(200);
  // ghost-style results need Enter to keep
  if(await p.evaluate(()=>!!window.GH)){await k('Enter');await sleep(200)}
  const s1=await snapM(),u1=await ucount();const m=await msg();
  const r=await p.evaluate(expect);
  ok(s1!==s0&&r,name+': map changed as asked ('+m.replace(/\n/g,' ').slice(0,140)+')');
  ok(u1===u0+1,name+': one undo step ('+(u1-u0)+')');
  ok(await p.evaluate(()=>window.__prompts.length)>=1,name+': Claude was asked');
  await k('Meta+z');await sleep(200);ok(await snapM()===s0,name+': undo restores');
}
// Insert › Task
await sel(ids[0]);
await check('Insert › Task',()=>clickMenu([zh?'插入':'Insert',zh?/^任务$/:/^Task$/]),
 [{name:'apply_operations',input:{operations:[{op:'update_topics',ids:['selected'],set:{todo:'todo',add_markers:['task-start'],labels:['Due 2026-12-15','Owner: Sam']}}]}}],
 ()=>{const n=primary();return n&&(n.labels||[]).some(l=>/Due|Owner/.test(l))});
// Canvas › Unify Sibling Topic Length
await p.mouse.click(400,700);await sleep(100);
const openCanvasTab=async()=>{if(await p.evaluate(()=>inspHidden()))await p.click('#bInsp');await sleep(150);await p.locator('#ftabs button').nth(2).click();await sleep(200)};
await openCanvasTab();
await check('Canvas › Unify Sibling Topic Length',()=>p.locator('#insp button',{hasText:zh?/统一同级主题长度/:/Unify Sibling Topic Length/}).first().click(),
 [{name:'apply_operations',input:{operations:[{op:'set_where',where:{depth:1},set:{width:160}}]}}],
 ()=>M.root.children.every(c=>c.width===160||c.w===160||JSON.stringify(c).includes('160')));
// Custom style
await openCanvasTab();
await check('Canvas › Customize Style',()=>p.locator('#insp button',{hasText:zh?/自定义风格…/:/Customize Style…|Custom Themes/}).first().click(),
 [{name:'apply_operations',input:{operations:[{op:'set_map',theme:'ocean',branch_line:'straight',font:'serif'}]}}],
 ()=>M.theme==='ocean'||JSON.stringify(M).includes('serif'));
// Map Refine (canvas right-click)
const ctx=async label=>{await p.mouse.click(60,700,{button:'right'});await sleep(150);await p.locator('#menu > button',{hasText:label}).first().click();await sleep(150)};
await check('Canvas menu › Map Refine',()=>ctx(zh?'优化导图':'Map Refine'),
 [{name:'apply_operations',input:{operations:[{op:'rename_topics',items:[{id:ids[0],title:'Goals'},{id:ids[1],title:'Plan'}]}]}}],
 ()=>M.root.children[0].text==='Goals');
await check('Canvas menu › Reorganize',()=>ctx(zh?'重新组织':'Reorganize'),
 [{name:'apply_operations',input:{operations:[{op:'add_topic',parent_id:'root',title:'Group A',ref:'$a'},{op:'move_topics',ids:[ids[0],ids[1]],parent_id:'$a'}]}}],
 ()=>M.root.children.some(c=>c.text==='Group A'&&c.children.length===2));
// AI Work Breakdown ▸ Auto from topic right-click
await sel(ids[2]);
await next({});await p.evaluate(()=>0);
await check('Topic menu › AI Work Breakdown › Auto',async()=>{const bb=await topicBox(p,ids[2]);await p.mouse.click(bb.x,bb.y,{button:'right'});await sleep(150);await p.locator('#menu > button',{hasText:zh?'AI 工作分解':'AI Work Breakdown'}).click();await sleep(120);await p.locator('#menu > button',{hasText:zh?/^自动$/:/^Auto$/}).click()},
 null,()=>M.root.children[2].children.length>0,{nx:{chunks:['Draft scope\n','  Interview users\n','Build\n','Ship\n'],text:'Draft scope\n  Interview users\nBuild\nShip\n'}});
// note: Work Breakdown streams a list; give it a chunk stream
// More AI › Translate
// Home › Create with AI
await k('Meta+Shift+h');await sleep(300);
await next({chunks:['{"title":"Garden plan","children":[{"title":"Soil"},','{"title":"Seeds"},{"title":"Water"}]}'],text:'{"title":"Garden plan","children":[{"title":"Soil"},{"title":"Seeds"},{"title":"Water"}]}',json:{title:'Garden plan',children:[{title:'Soil'},{title:'Seeds'},{title:'Water'}]}});
const nMaps=await p.evaluate(()=>maps.length);
await p.click('#hgen');await sleep(300);await p.click('#genin');await p.keyboard.type('plan my vegetable garden');
await p.click('#gengo');await sleep(2500);await waitIdle(10000);await sleep(500);
const gm=await p.evaluate(()=>({n:maps.length,name:M&&mapName(M),tree:M&&JSON.stringify(M.root).slice(0,200),home:!document.getElementById('home').hidden,bar:document.getElementById('genbar')?.innerText}));
ok(gm.n===nMaps+1&&/Garden|Soil/.test(gm.tree||''),'Create with AI made a new map: '+JSON.stringify(gm));
ok(errs.length===0,'errors: '+errs.join(' | '));
await p.context().close();
// claude.use null: AI controls say so
{const {p,errs}=await open(b,{locale:loc,name:'q3n_'+loc,stub:{noai:true}});
 await p.keyboard.press('Meta+n');await sleep(400);await p.keyboard.press('Enter');
 const vis=await p.evaluate(()=>({ai:document.getElementById('bAI').offsetParent!==null,title:document.getElementById('bAI').title,disabled:document.getElementById('bAI').disabled}));
 if(vis.ai){await p.click('#bAI');await sleep(300)}
 const t=await p.evaluate(()=>(document.getElementById('toast').hidden?'':document.getElementById('toast').innerText)+' | '+document.getElementById('insp').innerText.slice(0,200));
 ok(/isn.t available|not available|不可用|无法使用/.test(t)||(!vis.ai),'no-Claude: AI entry explains ('+JSON.stringify(vis)+') '+t.replace(/\n/g,' ').slice(0,160));
 ok(errs.length===0,'noai errors '+errs.join('|'));await p.context().close()}
await b.close();done('q3 '+loc);
