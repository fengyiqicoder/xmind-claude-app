# Independent QA (2026-11-30): fixes found by the acceptance tester.
# P1: Shift+Cmd+M did not switch back from the Outliner (focus in an outline row); menubar Insert › Task was a dead
#     "not available" toast although FEATURES.md (and the topic menu) make it an AI control.
# P2/P3 layout and naming: Window menu, Xmind's en names (New Blank Map, All Subtopics…, Move Forward/Backward,
#     Topic After/Before), View › Outliner shows ⇧⌘M, Create Zone ⌥⌘Z, Windows Ctrl+H = Home, a multi-sheet file
#     opens on its first sheet, menubar Insert items behave like the topic menu's Insert.
import lib
s=lib.load();rep=lib.rep

# --- 1. Shift+Mod+M works from the Outliner too (outline rows are contenteditable, so it must run before inField) ---
s=rep(s,'''  if(!$("home").hidden||!M||inField(e.target))return;
  if(m&&e.shiftKey&&c==="KeyM")return go(()=>setView(view==="map"?"outline":"map"));''','''  if(m&&e.shiftKey&&!e.altKey&&c==="KeyM"&&$("home").hidden&&M&&!editing)return go(()=>setView(view==="map"?"outline":"map"));
  if(!isMac&&e.ctrlKey&&!e.shiftKey&&!e.altKey&&c==="KeyH"&&!inField(e.target))return go(()=>toggleHome(true));
  if(m&&e.altKey&&!e.shiftKey&&c==="KeyZ"&&$("home").hidden&&M&&view==="map"&&!inField(e.target))return go(createZoneSel);
  if(!$("home").hidden||!M||inField(e.target))return;''')

# --- 2. menu bar Insert › Task / Attachment / Audio Note / Illustration = the topic menu's behaviour ---
s=rep(s,'''{label:"Task",fn:NOTHERE(tz("Task dates, assignees and the Gantt chart aren't available. Use To-Do and labels instead, or ask AI.","这里没有任务日期、负责人和甘特图。可以用待办事项和标签，或者让 AI 帮忙。")),disabled:!has}''',
 '''{label:"Task",fn:insertTaskAI,disabled:!has}''')
a=s.index('{label:"Attachment",fn:NOTHERE(');b=s.index('{label:"Audio Note",fn:()=>{if(dictation&&has){',a)
s=s[:a]+'{label:"Attachment",fn:attachNote,disabled:!has},'+s[b:]
a=s.index('{label:"Audio Note",fn:()=>{if(dictation&&has){');b=s.index(',"-",',a)
s=s[:a]+'{label:"Audio Note",fn:audioNote,disabled:!has}'+s[b:]
s=rep(s,'{label:"Illustration",fn:()=>{markTab="sticker";openInsp("marker")}},{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage(),disabled:!has}',
        '{label:"Illustration",fn:()=>{markTab="illus";openInsp("marker")}},{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage(),disabled:!has}')
s=rep(s,'''{label:"Task",fn:()=>aiControl(tz("Turn the selected topic into a task: add a to-do marker and labels for start date, due date and owner placeholders.","把选中的主题变成任务：加上待办标记，并用标签写上开始日期、截止日期和负责人占位。"))}''','''{label:"Task",fn:insertTaskAI}''')
s=rep(s,'function attachNote(){','''function insertTaskAI(){aiControl(tz("Turn the selected topic into a task: add a to-do marker and labels for start date, due date and owner placeholders.","把选中的主题变成任务：加上待办标记，并用标签写上开始日期、截止日期和负责人占位。"))}
function createZoneSel(){const f=[...sel].map(i=>BY.get(i)).filter(n=>n&&isFloat(n));if(f.length)addZone();else toast(tz("Select floating topics first, then Create Zone groups them.","请先选中自由主题，再用“创建专区”把它们编成一组。"))}
function windowMenu(){const open=TABS.map(tabFile).filter(Boolean);if(M&&!open.some(m=>sameFile(m,M)))open.unshift(M);
  return [{label:"Minimize",disabled:true,right:tz("use the window's own button","用窗口自己的按钮")},{label:"Zoom",fn:()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}}},{label:"Bring All to Front",disabled:true,right:tz("one window here","这里只有一个窗口")},"-",
    {label:"Home",kbd:"Mod+Shift+H",fn:()=>toggleHome(true)},...(open.length?["-"]:[]),...open.slice(0,20).map(m=>({label:m.src?.name?baseName(m.src.name):mapName(m),raw:true,right:sameFile(m,M)&&$("home").hidden?"✓":"",fn:()=>{openMap(m.id);toggleHome(false)}}))]}
function attachNote(){''')

# --- 3. names and shortcut labels as in Xmind (terms.tsv) ---
s=rep(s,'{label:"Quick New",kbd:"Mod+N",fn:quickNew}','{label:"New Blank Map",kbd:"Mod+N",fn:quickNew}')
s=rep(s,'{label:"Select Siblings",fn:()=>selectWhere("siblings"),disabled:!has},{label:"Select Subtopics",fn:()=>selectWhere("children"),disabled:!has},{label:"Select Same Level",fn:()=>selectWhere("level"),disabled:!has}]}',
        '{label:"All Subtopics",fn:()=>selectWhere("descendants"),disabled:!has},{label:"All Siblings",fn:()=>selectWhere("siblings"),disabled:!has},{label:"All Same Level Topics",fn:()=>selectWhere("level"),disabled:!has}]}')
# Select All first in Edit › Select is kept; Xmind lists the three, a separator, then Select All
s=rep(s,'{label:"Select",disabled:noMap,sub:[{label:"Select All",kbd:"Mod+A",fn:()=>selectWhere("all")},{label:"All Subtopics"',
        '{label:"Select",disabled:noMap,sub:[{label:"All Subtopics"')
s=rep(s,'{label:"All Same Level Topics",fn:()=>selectWhere("level"),disabled:!has}]}',
        '{label:"All Same Level Topics",fn:()=>selectWhere("level"),disabled:!has},"-",{label:"Select All",kbd:"Mod+A",fn:()=>selectWhere("all")}]}')
s=rep(s,'{label:"Bring Forward",kbd:"Alt+↑",fn:()=>moveSibling(-1),disabled:isRoot},{label:"Send Backward",kbd:"Alt+↓",fn:()=>moveSibling(1),disabled:isRoot}',
        '{label:"Move Forward",kbd:"Alt+↑",fn:()=>moveSibling(-1),disabled:isRoot},{label:"Move Backward",kbd:"Alt+↓",fn:()=>moveSibling(1),disabled:isRoot}')
s=rep(s,'{label:"Topic (After)",kbd:"Enter"','{label:"Topic After",kbd:"Enter"')
s=rep(s,'{label:"Topic (Before)",kbd:"Shift+Enter"','{label:"Topic Before",kbd:"Shift+Enter"')
s=rep(s,'{label:"Outliner",kbd:"Mod+Shift+O",fn:()=>setView("outline"),disabled:d}','{label:"Outliner",kbd:"Mod+Shift+M",fn:()=>setView("outline"),disabled:d}')
a=s.index('{label:"Create Zone",fn:()=>{const f=');b=s.index('}},{label:"Insert Floating Topic"',a)
s=s[:a]+'{label:"Create Zone",kbd:"Mod+Alt+Z",fn:createZoneSel'+s[b+1:]
s=rep(s,'["pptx","PowerPoint (Pitch)…"],["opml","OPML…"]','["pptx",tz("PowerPoint (Pitch)…","PowerPoint (演说)…")],["opml","OPML…"]')

# --- 4. Window menu (Xmind's menu bar: … View, Window, Help) ---
s=rep(s,'<button class="mb" data-m="View">View</button><button class="mb" data-m="Help">Help</button>','<button class="mb" data-m="View">View</button><button class="mb" data-m="Window">Window</button><button class="mb" data-m="Help">Help</button>')
s=rep(s,'''   ["Help",[{label:"Sign In"''','''   ["Window",windowMenu()],
   ["Help",[{label:"Sign In"''')

# --- 5. a multi-sheet file opens on its first sheet (Xmind does) ---
s=rep(s,'async function addMaps(list){list=list.map(cleanMap).filter(Boolean);let last=null;for(const m of list){maps.push(m);await DB.put(m);last=m}if(last)openMap(last.id);return last}',
        'async function addMaps(list){list=list.map(cleanMap).filter(Boolean);let last=null;for(const m of list){maps.push(m);await DB.put(m);last=m}if(last){const g=last.src?.group?list.filter(m=>m.src?.group===last.src.group).sort((a,b)=>(a.src.order??0)-(b.src.order??0)):[];openMap((g[0]||last).id)}return last}')

# --- 6. imported links: javascript:/data:/vbscript:/blob: never enter the model (they were blocked on open but kept and exported) ---
s=rep(s,'for(const k of ["note","link","callout","eq"])if(o[k]!=null&&o[k]!=="")n[k]=cStr(o[k],k==="note"?200000:4000);',
        'for(const k of ["note","link","callout","eq"])if(o[k]!=null&&o[k]!=="")n[k]=cStr(o[k],k==="note"?200000:4000);if(n.link&&/^\\s*(javascript|data|vbscript|blob):/i.test(n.link))delete n.link;')
# --- 7. absurdly deep files: say so in plain words instead of "Maximum call stack size exceeded" ---
s=rep(s,'const friendlyErr=e=>{const m=String(e?.message||"");','const friendlyErr=e=>{const m=String(e?.message||"");if(e instanceof RangeError||/call stack/i.test(m))return tz("The map is nested too deeply to open (more than a few hundred levels).","这张导图嵌套层级太深（超过几百层），打不开。");')

# --- 8. fold toggle reachable by mouse (Xmind: hovering a topic with subtopics shows its fold button; the + sits beside it, not on it) ---
s=rep(s,'const left=g.dir==="l";a.hidden=false;a.style.left=((left?g.x:g.x+g.w)*V.k+V.x+(left?-26:6))+"px";',
        'const left=g.dir==="l";const sh=n!==M.root&&n.children.some(k=>!k.ghost)&&!["d","u","t","tl"].includes(g.dir)?20:0;a.hidden=false;a.style.left=((left?g.x-sh:g.x+g.w+sh)*V.k+V.x+(left?-26:6))+"px";')
s=rep(s,'#svg .tog{cursor:pointer}','#svg .tog{cursor:pointer} #svg .tog.hov:hover,#svg .tog.hov.show{opacity:1}')
HOV="""var togHov=null;function togShow(id,on){if(!id)return;const t=document.querySelector('#svg [data-tog="'+CSS.escape(id)+'"]');if(t)t.classList.toggle("show",on)}
stage.addEventListener("pointerover",e=>{const nd=e.target.closest?.(".n,.tog");const id=nd?(nd.dataset.id||nd.dataset.tog||null):null;if(id===togHov)return;togShow(togHov,false);togHov=id;togShow(id,true)});
stage.addEventListener("pointerleave",()=>{togShow(togHov,false);togHov=null});
function placeHandles(){"""
s=rep(s,'function placeHandles(){',HOV)

# --- 9. dark mode: the map open at launch was drawn before the appearance was applied, so plain (underline) topics kept
#        dark text on the dark canvas until the first edit. Redraw once the appearance is known. ---
s=rep(s,'applyAppearance();aiOK=!!sample;','applyAppearance();if(M)relayout();aiOK=!!sample;')
s=rep(s,'if(show){renderHome()}else if(M&&view==="map"){stage.focus({preventScroll:true});','if(show){renderHome()}else if(M&&view==="map"){relayout();stage.focus({preventScroll:true});')

# --- 10. double-clicking a sheet tab that isn't the current one renames it (the first click re-rendered the tabs, so the dblclick was lost) ---
s=rep(s,'b.onclick=()=>{if(b.dataset.sh!==M.id)openMap(b.dataset.sh)};b.ondblclick=()=>renameSheet(b.dataset.sh);',
        'b.onclick=()=>{const id=b.dataset.sh,t=performance.now(),again=window.__shTap&&__shTap.id===id&&t-__shTap.t<500;window.__shTap={id,t};if(again){window.__shTap=null;renameSheet(id);return}if(id!==M.id)openMap(id)};b.ondblclick=()=>{if($("sheets").querySelector("input.stin"))return;renameSheet(b.dataset.sh)};')

s=rep(s,'function renderSheets(){const el=$("sheets");if(!M){el.innerHTML="";return}','function renderSheets(){const el=$("sheets");if(!M){el.innerHTML="";return}if(window.__shRen&&el.querySelector("input.stin"))return;')
s=rep(s,'inp.value=sheetName(m);b.replaceWith(inp);inp.focus();inp.select();let done=false;\n  const fin=ok=>{if(done)return;done=true;','inp.value=sheetName(m);b.replaceWith(inp);inp.focus();inp.select();let done=false;window.__shRen=true;\n  const fin=ok=>{if(done)return;done=true;window.__shRen=false;')

# --- 11. .xmind round trip lost the newer topic shapes (rectangle, ellipse, diamond, parallelogram, hexagon, octagon,
#         double underline): they had no shape-class on save, so the file came back with default shapes. ---
s=rep(s,'SHAPE_OUT={box:"org.xmind.topicShape.roundedRect",','SHAPE_OUT={rect:"org.xmind.topicShape.rect",ellipse:"org.xmind.topicShape.ellipse",diamond:"org.xmind.topicShape.diamond",para:"org.xmind.topicShape.parallelogram",hexagon:"org.xmind.topicShape.hexagon",octagon:"org.xmind.topicShape.octagon",dline:"org.xmind.topicShape.doubleUnderline",box:"org.xmind.topicShape.roundedRect",')
s=rep(s,'SHAPE_IN={"org.xmind.topicShape.roundedRect":"box",','SHAPE_IN={"org.xmind.topicShape.rect":"rect","org.xmind.topicShape.ellipse":"ellipse","org.xmind.topicShape.circle":"ellipse","org.xmind.topicShape.diamond":"diamond","org.xmind.topicShape.parallelogram":"para","org.xmind.topicShape.hexagon":"hexagon","org.xmind.topicShape.octagon":"octagon","org.xmind.topicShape.doubleUnderline":"dline","org.xmind.topicShape.roundedRect":"box",')

# --- 12. an edit made less than ~0.45 s before the window closes/reloads was lost (save is debounced, nothing flushed it) ---
FLUSH='addEventListener("pagehide",()=>{try{if(editing)finishEdit();flushSave()}catch{}});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){try{flushSave()}catch{}}});'
s=rep(s,'function flushSave(){if(M&&savePending){clearTimeout(saveT);saveMap(M)}}','function flushSave(){if(M&&savePending){clearTimeout(saveT);saveMap(M)}}\n'+FLUSH)

# the IndexedDB write started in pagehide may not commit before the page goes away: keep a synchronous rescue copy
# of the open map in localStorage and take it back at the next start when it is newer than the stored map.
s=rep(s,'addEventListener("pagehide",()=>{try{if(editing)finishEdit();flushSave()}catch{}});','addEventListener("pagehide",()=>{try{if(editing)finishEdit();const p=savePending&&M;flushSave();if(p){try{localStorage.setItem("mindmap.rescue",JSON.stringify(M))}catch{}}}catch{}});')
RESCUE='  try{const raw=localStorage.getItem("mindmap.rescue");if(raw){localStorage.removeItem("mindmap.rescue");const r=cleanMap(JSON.parse(raw));const i=r?maps.findIndex(m=>m.id===r.id):-1;if(r&&(i<0||(+r.updated||0)>=(+maps[i].updated||0))){if(i<0)maps.push(r);else maps[i]=r;await DB.put(r)}}}catch{}\n'
s=rep(s,'  if(!maps.length){const w=welcomeMap();maps.push(w,...sampleMaps());for(const x of maps)await DB.put(x)}',RESCUE+'  if(!maps.length){const w=welcomeMap();maps.push(w,...sampleMaps());for(const x of maps)await DB.put(x)}')

# --- 14. Esc closes Choose a Template (it hid Home instead and left the sheet open over the editor, blocking the menus) ---
s=rep(s,'$("tplcancel").onclick=closeTplSheet;$("tplcreate").onclick=tplCreate;','$("tplcancel").onclick=closeTplSheet;$("tplcreate").onclick=tplCreate;\naddEventListener("keydown",e=>{if(e.key==="Escape"&&!$("tpls").hidden&&!e.isComposing&&e.keyCode!==229){if(!$("tplfilt").hidden){$("tplfilt").hidden=true}else closeTplSheet();e.preventDefault();e.stopImmediatePropagation()}},true);')
lib.save(s)
