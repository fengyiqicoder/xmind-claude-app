# Benchmark pass (2026-11-30): Xmind launch window, template sheet, tab bar, Xmind toolbar/menus,
# settings + local profile, AI at the topic (ghost topics), command bar chip, Create with AI streaming.
# Code lives in bench.js / bench.css next to this file.
import lib, os
D=os.path.dirname(os.path.abspath(__file__))
s=lib.load()
rep=lib.rep
FLOWER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><circle cx="12" cy="12" r="2.3"/><circle cx="12" cy="5.6" r="3"/><circle cx="18.1" cy="10" r="3"/><circle cx="15.8" cy="17.2" r="3"/><circle cx="8.2" cy="17.2" r="3"/><circle cx="5.9" cy="10" r="3"/></svg>'

# ---- CSS
css=open(os.path.join(D,"bench.css"),encoding="utf-8").read()
i=s.index("</style>");s=s[:i]+css+s[i:]

# ---- icons
s=rep(s,"const ICONS={","const ICONS={clock:'<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>',openfile:'<path d=\"M6 3h8l4 4v6\"/><path d=\"M14 3v4h4\"/><path d=\"M6 3v18h7\"/><path d=\"M15 18h6M18 15l3 3-3 3\"/>',flower:'"+FLOWER[FLOWER.index('>')+1:FLOWER.rindex('</svg>')].replace("'","\\'")+"',callout:'<path d=\"M4 5h16v10H10l-4 4v-4H4z\"/>',label:'<path d=\"M3 12V5a2 2 0 012-2h7l9 9-9 9-9-9z\"/><circle cx=\"8\" cy=\"8\" r=\"1.4\"/>',todo:'<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/><path d=\"M8.5 12.5l2.5 2.5 4.5-5\"/>',help:'<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M9.6 9.5a2.5 2.5 0 014.8.9c0 1.7-2.4 2-2.4 3.6\"/><circle cx=\"12\" cy=\"17\" r=\".6\" fill=\"currentColor\"/>',")

# ---- editor toolbar: Xmind's centre icons (Relationship, Summary, Boundary, Callout, Label, To-Do, + ▾); smiley + panel at the right;
#      ZEN and Pitch move to the status bar; the AI button takes the slot where Xmind shows its upsell
s=lib.between(s,'<div id="tools">','<div class="sp"></div>\n    <div id="tools2">','''
      <button class="tb gone" id="bSib" title="Topic (After) (Enter)"><span data-ic="sib"></span><b>Topic</b></button>
      <button class="tb gone" id="bChild" title="Subtopic (Tab)"><span data-ic="child"></span><b>Subtopic</b></button>
      <button class="tb" id="bRel" title="Relationship (Shift+Cmd+R)"><span data-ic="rel"></span><b>Relationship</b></button>
      <button class="tb" id="bSum" title="Summary (Cmd+])"><span data-ic="sum"></span><b>Summary</b></button>
      <button class="tb" id="bBound" title="Boundary (Shift+Cmd+B)"><span data-ic="bound"></span><b>Boundary</b></button>
      <button class="tb t2" id="bCallout" title="Callout (Option+Enter)"><span data-ic="callout"></span><b>Callout</b></button>
      <button class="tb t2" id="bLabel" title="Label (Shift+Cmd+L)"><span data-ic="label"></span><b>Label</b></button>
      <button class="tb t3" id="bTodo" title="To-Do"><span data-ic="todo"></span><b>To-Do</b></button>
      <button class="tb" id="bIns" title="Insert"><span data-ic="plusbox"></span><b>Insert</b></button>
    </div>
    ''',keep_a=True)
s=lib.between(s,'<div id="tools2">','</div>\n  </div>\n  <div id="mid">','''
      <button class="tb" id="bMark" title="Marker, Sticker, Illustration"><span data-ic="marker"></span><b>Marker</b></button>
      <button class="tb" id="bInsp" title="Format Panel (Option+Cmd+I)"><span data-ic="panel"></span><b>Format</b></button>
      <button class="aib" id="bAI" title="AI (Cmd+J at a topic, Cmd+K for anything)"><span data-ic="sparkle"></span><b>AI</b></button>
    ''',keep_a=True)
s=rep(s,'<button class="sbt on" id="bView" title="Switch between Mind Map and Outliner">Outliner</button>',
 '<button class="ib" id="bKeys" title="Keyboard Shortcuts" data-ic="help"></button><button class="sbt on" id="bView" title="Switch between Mind Map and Outliner">Outliner</button><button class="ib" id="bZen" title="ZEN Mode (Option+Cmd+F)" data-ic="zen"></button><button class="ib" id="bPresent" title="Pitch Mode (Option+Cmd+P)" data-ic="play"></button>')
# in-window app menu (Xmind's first menu) before File
s=rep(s,'<div id="menubar"><button class="mb" data-m="File">File</button>','<div id="menubar"><button class="mb" data-m="Xmind AI Alt">Xmind AI Alt</button><button class="mb" data-m="File">File</button>')
# floats on the canvas: AI dot, + handle, suggestion bar, command-bar result chip, Create with AI progress
s=rep(s,'<div id="npop" class="float" hidden></div>','<div id="npop" class="float" hidden></div><button id="aidot" title="AI (Cmd+J)" aria-label="AI" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg></button><button id="addh" title="Subtopic (Tab)" aria-label="Subtopic" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg></button><div id="ghbar" class="float" hidden></div><div id="aichip" class="float" hidden></div><div id="genbar" class="float" hidden><span class="dots">●</span><span id="genst">Generating…</span><button class="btn" id="genstop">Stop</button></div>')

# ---- tab bar (outside #app so it stays usable while Home shows)
s=rep(s,'<div id="app">\n  <div id="bar">','<div id="tabbar" hidden><button class="ib" id="tbhome" title="Open Home" data-ic="home"></button><div id="tabs" role="tablist"></div><button class="ib" id="tbnew" title="New Tab" data-ic="plus"></button></div>\n<div id="app">\n  <div id="bar">')

# ---- Home window markup
s=lib.between(s,'<div id="home" hidden>','<div id="pitch" hidden>','''
  <nav class="hnav">
    <button class="hprof" id="hprof" title="Local profile (Settings)"><span class="av" id="hpav">L</span><span id="hpname" data-no-i18n></span></button>
    <button class="hgen" id="hgen">'''+FLOWER+'''<span>Create with AI</span></button>
    <button class="hn on" data-h="recents"><span data-ic="clock"></span><span>Recents</span></button>
    <button class="hn" id="bImport" title="Open .xmind, .opml, .mm, Markdown, Word or text files"><span data-ic="openfile"></span><span>Open Local File</span></button>
    <span class="sp"></span>
    <div id="inst"></div>
    <button class="hn" id="hset"><span data-ic="gear"></span><span>Settings</span></button>
  </nav>
  <section class="hmain">
    <div class="hhead"><h2 id="htitle">Recents</h2><span class="sp"></span><div class="hsearch" id="hsearch"><input id="mapq" placeholder="Search" autocomplete="off" hidden><button class="ib round" id="hsbtn" title="Search" data-ic="search"></button></div></div>
    <div id="hbring" hidden><div><b>Bring your Xmind files</b><span>Open .xmind files here and keep working: topics, notes, markers, labels, links, relationships, boundaries, summaries, images and sheets come along, and Cmd+S saves back to .xmind.</span></div><button class="btn pri" id="hbopen">Open .xmind files</button><button class="btn" id="hbskip">Skip</button></div>
    <div id="maplist"></div>
    <div class="hint" id="hhint">Saved on this computer. Drop files anywhere to open them. <a href="#" id="savehelp" style="color:var(--accent)">Saving back to Xmind</a></div>
  </section>
</div>
<div id="tpls" hidden><div class="tbox" role="dialog" aria-label="Choose a Template">
  <div class="thead"><h2>Choose a Template</h2><span class="sp" style="flex:1"></span><button class="tfbtn" id="tplfbtn"><span id="tplflab">All</span><span data-ic="chev"></span></button><div id="tplfilt" class="pop" hidden></div></div>
  <div id="tplbody"></div>
  <div class="tfoot"><button class="btn" id="tplcancel">Cancel</button><button class="btn pri" id="tplcreate" disabled>Create</button></div>
</div></div>
<div id="gendlg" hidden><div class="gbox" role="dialog" aria-label="Create with AI">
  <div class="ghead"><span class="gico">'''+FLOWER+'''</span><h2>Create with AI</h2><span class="sp" style="flex:1"></span><button class="ib" id="genx" title="Close" data-ic="x"></button></div>
  <textarea id="genin" placeholder="Enter a topic, or paste text such as notes, an article or a transcript…"></textarea>
  <div id="genfile" hidden></div>
  <div class="grow2"><button class="btn" id="genattach" title="Attach a .txt, .md, .docx or .html file, or drop it here">Attach File</button>
    <label class="gsel"><span>Structure</span><select id="genstruct"><option value="auto">Auto</option><option value="map">Mind Map</option><option value="right">Logic Chart</option><option value="org">Org Chart</option><option value="tree">Tree Chart</option><option value="timeline">Timeline</option><option value="fishbone">Fishbone</option></select></label>
    <label class="gsel"><span>Detail</span><select id="gendetail"><option value="light">Brief</option><option value="normal" selected>Standard</option><option value="deep">Detailed</option></select></label>
    <span class="sp"></span><button class="btn gen" id="gengo">Generate</button></div>
  <p class="small muted" id="genai" hidden>Claude isn't available in this window. Open the app in Claude to create maps with AI.</p>
  <p class="small" id="generr" role="alert"></p>
  <p class="small muted">No sign-in and no credits: it uses your Claude plan. Only what you type or attach is sent to Claude.</p>
</div></div>
<div id="aimenu" class="pop" hidden></div>
''',keep_a=True)

# ---- remove the old home / list / template / AI-generate code that bench.js replaces
s=lib.between(s,'/* Home: Xmind\'s launch window (Recents, Templates, Create with AI, Open Local File) */','function inspHidden(){','')
s=lib.between(s,'function renderList(){','function sizeTitle(){','')
s=lib.between(s,'$("mtitle").addEventListener("input",sizeTitle);','async function duplicateMap(m){','')
s=lib.between(s,'async function newBlankMap(){','$("savehelp").onclick=','',keep_b=True)
s=lib.between(s,'function renderTpl(){','/* ---------- version history','',keep_b=True)
s=lib.between(s,'function MENUS(){','document.querySelectorAll("#menubar .mb")','',keep_b=True)
s=rep(s,'$("bMore").onclick=()=>showMenu($("bMore"),MENUS().map(([g,items])=>({label:g,sub:items})));\n','')
s=lib.between(s,'async function aiGenerate(srcText){','async function aiExpand(','',keep_b=True)

# ---- hooks into existing code
s=rep(s,'function pushUndo(){const U=undoOf();','function pushUndo(){if(GH)ghostDiscard();const U=undoOf();')
s=rep(s,'function undo(){if(!M)return;','function undo(){if(GH){ghostDiscard();return}if(!M)return;')
s=rep(s,'if(editing)placeEditor()}','if(editing)placeEditor();placeHandles();if(GH)placeGhostBar()}')
s=rep(s,'const ok=await DB.put(m);','const ok=await DB.put(GH&&GH.mapId===m.id?ghostFree(m):m);')
s=rep(s,'async function recordHistory(m,force=false){try{','async function recordHistory(m,force=false){if(GH&&GH.mapId===m.id)return;try{')
s=rep(s,'function openMap(id){finishEdit();','function openMap(id){if(GH)ghostDiscard();finishEdit();')
s=rep(s,'renderList();renderInsp();renderCrumbs();updateUndoBtns();if(view==="outline")renderOutline();else stage.focus({preventScroll:true})}','renderList();renderInsp();renderCrumbs();updateUndoBtns();syncTabs();if(view==="outline")renderOutline();else stage.focus({preventScroll:true})}')
s=rep(s,'await DB.del(x.id);BC?.postMessage({t:"del",id:x.id})}','await DB.del(x.id);DB.del("thumb:"+x.id);THUMBS.delete(x.id);BC?.postMessage({t:"del",id:x.id})}')
s=rep(s,'async function doExport(kind,list){if(!M)return;','async function doExport(kind,list){if(!M)return;if(GH)ghostDiscard();')
s=rep(s,'async function saveOriginal(){if(!M)return;','async function saveOriginal(){if(!M)return;if(GH)ghostDiscard();')
s=rep(s,'function applyAIVisibility(){$("bAI").hidden=!aiOK;$("hnai").hidden=!aiOK;if(!aiOK&&homeTab==="ai"&&!$("home").hidden){homeTab="recents";renderHome()}','function applyAIVisibility(){$("bAI").hidden=!aiOK;placeHandles();syncNative();')
# node rendering: suggestions are dimmed and dashed; text changes show the old text struck through above
s=rep(s,'o+=`<g class="n${isSel?" sel":""}" data-id=','o+=`<g class="n${isSel?" sel":""}${!exp&&n.ghost?" ghost":""}${!exp&&n.gOld!=null?" gchg":""}${!exp&&GH&&GH.pick.has(n.id)?" gpick":""}" data-id=')
s=rep(s,'''  o+=`<rect width="${w}" height="${h}" rx="${rx}" fill="${fill==="none"?"transparent":fill}" stroke="${stroke}" stroke-width="${sw}"/>`;''','''  o+=`<rect width="${w}" height="${h}" rx="${rx}" fill="${fill==="none"?"transparent":fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  if(!exp&&(n.ghost||n.gOld!=null)){const pk=GH&&GH.pick.has(n.id);o+=`<rect class="gol" x="-3" y="-3" width="${w+6}" height="${h+6}" rx="${rx+2}" fill="${pk?"rgba(123,77,255,.10)":"none"}" stroke="#7b4dff" stroke-width="${pk?2.2:1.5}" stroke-dasharray="${pk?"":"4 3"}"/>`}''')
s=rep(s,'  o+="</g>";\n  // collapse toggle','  if(!exp&&n.gOld!=null)o+=`<text class="gold" x="0" y="-7" font-family=\'${FONT_STACK}\' font-size="11.5" fill="${T.muted}" text-decoration="line-through">${esc(String(n.gOld).slice(0,80))}</text>`;\n  o+="</g>";\n  // collapse toggle')
# Ask Claude runs from the command bar: no docked panel; a one-line verified result chip
s=rep(s,'CHAT.push({role:"u",text},msg);if(CHAT.length>60)CHAT.splice(0,CHAT.length-60);openInsp("ai");','msg.ask=text;CHAT.push({role:"u",text},msg);if(CHAT.length>60)CHAT.splice(0,CHAT.length-60);chipMsg=msg;renderChip();renderAIIfOpen();')
s=rep(s,'  if(d.total)toast(tz("Claude changed the map: ","Claude 修改了导图：")+msg.chg,"Undo",()=>revertAsk(msg))}','  if(chipMsg===msg)renderChip()}')
s=rep(s,'finishEdit();closePop();const before=snap(),mapId=M.id;','if(GH)ghostDiscard();finishEdit();closePop();closeAiMenu();const before=snap(),mapId=M.id;')
s=rep(s,'''msg.reverted=true;renderAIIfOpen();''','''msg.reverted=true;renderAIIfOpen();if(chipMsg===msg)renderChip();''')
s=rep(s,'const pt=insTab==="marker"?"Marker":"Ask Claude"','const pt=insTab==="marker"?"Marker":"AI Conversation"')
# right-click topic menu: Xmind's AI actions
a=s.index('...(aiOK?["-",{label:"✦ Grow Ideas"');b=s.index('])}',a)
s=s[:a]+'...(aiOK?["-",{label:"AI",kbd:"Mod+J",sub:[...AIACTS.filter(x=>x[0]!=="translate").map(([k,l])=>({label:l,fn:()=>runTopicAI(k)})),{label:"Translate",sub:LANGS.map(([nm,en])=>({label:nm,raw:true,fn:()=>runTopicAI("translate",{lang:en})}))},"-",{label:"Ask AI…",kbd:"Mod+K",fn:openPalette}]}]:[])'+s[b:]
s=rep(s,'...(aiOK?["-",{label:"✦ Ask Claude…",kbd:"Mod+K",fn:openPalette}]:[])','...(aiOK?["-",{label:"Map Refine",fn:()=>askClaude(tz("Refine the map: fix typos, make sibling titles parallel and short, without changing the meaning.","润色导图：修正错别字，让同级标题简短并保持一致的句式，不改变意思。"))},{label:"Reorganize",fn:()=>askClaude(tz("Reorganize the map into clearer groups: merge duplicates, move topics under the best parent and keep every idea.","把导图重新整理成更清晰的分组：合并重复项，把主题移到最合适的上级，保留所有想法。"))},{label:"Ask AI…",kbd:"Mod+K",fn:openPalette}]:[])')
# command bar wording
s=rep(s,'placeholder="Search commands, or ask Claude to change the map…"','placeholder="Ask AI anything, or search commands…"')
s=s.replace('if(aiOK)list.push({head:"Ask Claude"},','if(aiOK)list.push({head:"Ask AI"},')
s=rep(s,'list.push({head:"Ask Claude"},{ask:q,typed:true})','list.push({head:"Ask AI"},{ask:q,typed:true})')
s=rep(s,'<span>${x.typed?"Ask Claude to:":"✦"}</span>','<span>${x.typed?"Ask AI to:":"✦"}</span>')
# marker panel: Xmind's three tabs Marker / Sticker / Illustration
s=rep(s,'<button data-v="sticker" class="${markTab==="sticker"?"on":""}">Sticker</button></div>`;','<button data-v="sticker" class="${markTab==="sticker"?"on":""}">Sticker</button><button data-v="illus" class="${markTab==="illus"?"on":""}">Illustration</button></div>`;'+'''
  if(markTab==="illus"){emoMode="sticker";h+=`<p class="small muted" style="margin:0 0 6px">Xmind's illustration library is its own artwork. Here an illustration is a large picture placed in the topic: pick one below.</p>`}''')
# toolbar buttons
s=rep(s,'$("bIns").onclick=()=>showMenu($("bIns"),insertItems(true));','''$("bIns").onclick=()=>{const n=primary(),has=!!n;showMenu($("bIns"),[{label:"Note",kbd:"Mod+Shift+N",fn:()=>fieldPop("note"),disabled:!has},{label:"To-Do",fn:toggleTask,disabled:!has},{label:"Link",disabled:!has,sub:[{label:"Webpage",kbd:"Mod+Shift+K",fn:()=>fieldPop("link")},{label:"Topic",fn:startTopicLink}]},"-",{label:"Attachment",fn:()=>toast(tz("Attachments can't be added here (a web page can't keep local files). Attachments inside .xmind files are kept and saved back.","这里不能添加附件。.xmind 文件里原有的附件会保留并存回。")),disabled:!has},{label:"Audio Note",fn:()=>{if(dictation&&has){fieldPop("note");setTimeout(()=>toggleDictation(n.id),30)}else toast(tz("Audio notes aren't available here. Type a note instead.","这里不能录语音备注，请改为文字笔记。"))},disabled:!has},"-",{label:"Sticker",fn:()=>{markTab="sticker";openInsp("marker")}},{label:"Illustration",fn:()=>{markTab="illus";openInsp("marker")}},{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage(),disabled:!has},{label:"Equation",fn:()=>eqPop(),disabled:!has}])};
$("bCallout").onclick=()=>fieldPop("callout");$("bLabel").onclick=()=>fieldPop("label");$("bTodo").onclick=()=>{if(!primary())return toast("Select a topic first.");toggleTask()};$("bKeys").onclick=showHelp;''')
s=rep(s,'for(const id of ["bSib","bChild","bRel","bSum","bBound","bMark","bIns"])','for(const id of ["bSib","bChild","bRel","bSum","bBound","bCallout","bLabel","bTodo","bMark","bIns"])')
# help: AI keys
s=rep(s,'["Ask Claude / search commands","Mod+K"]','["AI at the topic","Mod+J"],["Ask AI / search commands","Mod+K"],["Settings","Mod+,"],["New (Choose a Template)","Mod+Shift+N"]')
s=rep(s,'["New","Mod+N"]','["Quick New","Mod+N"]')
# welcome map: AI wording
s=rep(s,'const ai=t(tz("Ask Claude (⌘K)","问 Claude（⌘K）"),','const ai=t(tz("AI: ⌘J at a topic, ⌘K for anything","AI：在主题上按 ⌘J，任何事按 ⌘K"),')

# ---- bench.js before the welcome map
js=open(os.path.join(D,"bench.js"),encoding="utf-8").read()
s=rep(s,'/* ---------- welcome map ---------- */',js+'''
function ghostFree(m){const c=JSON.parse(JSON.stringify(m));const f=n=>{if(n.gOld!=null){n.text=n.gOld;delete n.gOld}n.children=(n.children||[]).filter(k=>!k.ghost);n.children.forEach(f)};f(c.root);(c.floats||[]).forEach(f);return c}
function placeHandles(){placeAiDot();const a=$("addh");if(!a)return;const n=M&&primary();const show=n&&view==="map"&&sel.size===1&&!editing&&!GH&&!GEN&&!presenting&&$("home").hidden&&!n.collapsed;if(!show){a.hidden=true;return}const g=G.get(n.id);if(!g){a.hidden=true;return}
  const left=g.dir==="l";a.hidden=false;a.style.left=((left?g.x:g.x+g.w)*V.k+V.x+(left?-26:6))+"px";a.style.top=((g.y+g.h/2)*V.k+V.y-9)+"px"}
$("addh").onclick=e=>{e.stopPropagation();addChild()};for(const id of ["addh","aidot","ghbar","aichip","genbar"]){$(id).addEventListener("pointerdown",e=>e.stopPropagation());$(id).addEventListener("dblclick",e=>e.stopPropagation());$(id).addEventListener("contextmenu",e=>e.stopPropagation())}
/* ---------- welcome map ---------- */''')

# ---- start: seed samples, keep thumbnails, launch on Home with no tabs
s=rep(s,'await DB.open();maps=(await DB.all()).map(m=>{try{return cleanMap(m)}catch{return null}}).filter(Boolean);\n  if(!maps.length){const w=welcomeMap();maps.push(w);await DB.put(w)}',
 '''await DB.open();const all=await DB.all();for(const r of all){try{if(r&&typeof r.id==="string"&&r.id.startsWith("thumb:")&&typeof r.url==="string"&&r.url.startsWith("data:image/svg+xml;charset=utf-8,")&&r.url.length<2e6)THUMBS.set(r.id.slice(6),{u:+r.u||0,url:r.url})}catch{}}
  maps=all.filter(m=>!(m&&typeof m.id==="string"&&/^(thumb|hist):/.test(m.id))).map(m=>{try{return cleanMap(m)}catch{return null}}).filter(Boolean);
  if(!maps.length){const w=welcomeMap();maps.push(w,...sampleMaps());for(const x of maps)await DB.put(x)}
  if(store.get("notool",false))document.body.classList.add("notool");if(store.get("nosheets",false))document.body.classList.add("nosheets");''')
s=rep(s,'openMap(last.id);if(store.get("view","map")==="outline")setView("outline");if(store.get("startup",true))toggleHome(true,"recents");',
 'openMap(last.id);if(store.get("view","map")==="outline")setView("outline");if(store.get("startup",true)){TABS=[];store.set("tabs",TABS);toggleHome(true)}else renderTabs();')
s=rep(s,'aiOK=!!sample;applyAIVisibility();renderInsp();initDesktop();','aiOK=!!sample;applyAIVisibility();renderInsp();await initDesktop();initNativeMenu();')
lib.save(s)
