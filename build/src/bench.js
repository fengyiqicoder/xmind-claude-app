/* ===================== Benchmark pass (2026-11-30) =====================
   Xmind's launch window (Recents grid with real thumbnails, Create with AI, Open Local File, Settings,
   local profile), the "Choose a Template" sheet, the editor tab bar, Xmind's menus (in the window, and in
   the installed app's native menu on a Mac), Settings with a language switch, AI at the topic (ghost
   topics you keep or discard), the floating command bar (Cmd/Ctrl+K) with a verified one-line result,
   and Create with AI that streams the map in. Everything is stored on this computer. */
var GH=null;          // open AI suggestion session on the canvas (ghost topics / old -> new text)
var GEN=null;         // running Create with AI
var THUMBS=new Map();   // map id -> {u:updated, url}

/* ---------- local profile (Xmind's account row; there is no sign-in here) ---------- */
var AVCOLS=["#7b5cff","#e5484d","#f2771a","#2f9e62","#1a7fe0","#d43f9a","#5b6472"];
var PROFILE=()=>{const p=store.get("profile",{});return {name:typeof p.name==="string"?p.name.slice(0,40):"",color:AVCOLS.includes(p.color)?p.color:AVCOLS[0]}};
var profName=()=>PROFILE().name||tz("Local profile","本机用户");
var profInitial=()=>{const n=[...profName().trim()];return (n[0]||"L").toUpperCase()};
function renderProfile(){const av=$("hpav");if(!av)return;av.textContent=profInitial();av.style.background=PROFILE().color;$("hpname").textContent=profName()}

/* ---------- Settings (Xmind › Settings; also at the bottom of the home sidebar) ---------- */
function curLang(){try{return localStorage.getItem("appstore.lang")||"auto"}catch{return "auto"}}
function applyAppearance(){const v=store.get("appearance","system");const de=document.documentElement;if(v==="light"||v==="dark")de.setAttribute("data-theme",v);else de.removeAttribute("data-theme");if(M){applyCanvasTheme();relayout()}}
var setTab="general";
function showSettings(tab){closeMenu();if(typeof tab==="string")setTab=tab;const p=PROFILE();const lang=curLang();
  const TABS_=[["general","General"],["editor","Editor"],["calendar","Calendar"],["share","Share"],["shortcuts","Shortcuts"]];
  let body="";
  if(setTab==="general")body=`<section class="setsec"><h3>Profile</h3><p class="small muted">Your name and avatar on this computer. There is no account and no sign-in: your maps stay on this device.</p>
    <div class="profrow"><span class="av" id="setav"></span><input id="setname" maxlength="40" autocomplete="off" placeholder="Your name"></div>
    <div class="avcols">${AVCOLS.map(c=>`<button class="avc${c===p.color?" on":""}" data-c="${c}" style="background:${c}" title="Avatar color" aria-label="Avatar color"></button>`).join("")}</div></section>
  <section class="setsec"><label class="setrow"><span>Appearance</span><select id="setapp"><option value="system">System Default</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
    <label class="setrow"><span>Language</span><select id="setlang"><option value="auto">Automatic</option><option value="en" data-no-i18n>English</option><option value="zh" data-no-i18n>简体中文</option></select></label>
    <label class="setrow"><span>Show Home on Startup</span><input type="checkbox" id="hstart"></label>
    <label class="setrow"><span>Show Tab Bar</span><input type="checkbox" id="settabs"></label></section>
  <section class="setsec"><h3>Storage</h3><p class="small muted">Maps, recents, thumbnails and the file cache are kept on this computer, in this app's storage. Nothing is uploaded. Use File › Save to keep a real .xmind file.</p>
    <div class="rowb"><button class="btn" id="setcache">File Cache…</button><button class="btn" id="setbak">Back Up All Maps (.json)</button></div></section>
  <section class="setsec"><h3>AI</h3><p class="small muted">The AI features are powered by Claude. No Xmind account, sign-in or AI credits: they run on your Claude plan. Only the text you send with an AI action leaves this computer.</p></section>
  <section class="setsec"><h3>About Xmind AI Alt</h3><p class="small muted">An independent mind-mapping app that works like Xmind and opens and saves .xmind files. Not made by or affiliated with Xmind. AI by Claude.</p></section>`;
  else if(setTab==="editor")body=`<section class="setsec"><h3>When a Topic Is Selected</h3><label class="setrow"><span>Show Floating Toolbar</span><input type="checkbox" id="setftb"></label><label class="setrow"><span>Show Add Topic Button</span><input type="checkbox" id="setadd"></label></section>
    <section class="setsec"><label class="setrow"><span>Dot Grid on Canvas</span><input type="checkbox" id="setgrid"></label></section>`;
  else if(setTab==="calendar")body=`<section class="setsec"><p class="small muted">Xmind's calendar settings drive task dates in its Gantt chart. Topics here carry to-do progress, not dates, so there is nothing to set: the Gantt Chart (View menu) shows progress, and File › Export › Calendar (Task) writes your to-dos as calendar tasks.</p></section>`;
  else if(setTab==="share")body=`<section class="setsec"><h3>Email</h3><p class="small muted">File › Share › E-mail opens your own mail app with the map's outline. Nothing is sent from this app.</p><button class="btn" id="setmail">Share by E-mail Now</button></section>
    <section class="setsec"><h3>Evernote</h3><label class="setrow disabledsw"><span>Connect to Evernote</span><button class="btn" disabled>Connect</button></label><p class="small muted">Needs an online account connection, which this app doesn't make.</p></section>`;
  else body=`<p class="small muted" style="margin:0 0 8px">The same keys as Xmind. Two differences: ${esc(K("Mod+K"))} opens the AI command bar (Link › Webpage is ${esc(K("Mod+Shift+K"))}) and ${esc(K("Mod+J"))} opens AI Chat.</p><div class="keylist" id="setkeys"></div>`;
  $("sheetin").innerHTML=`<div class="sethead"><h2>Settings</h2><button class="ib" id="sheetx" title="Close">${ic("x")}</button></div><div class="settabs">${TABS_.map(([k,l])=>`<button data-st="${k}" class="${k===setTab?"on":""}">${l}</button>`).join("")}</div>`+body;
  $("sheet").hidden=false;$("sheet").classList.add("wide");$("sheetx").onclick=closeSheet;$("sheetin").querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>showSettings(b.dataset.st));
  if(setTab==="general"){const nm=$("setname");nm.value=p.name;const av=$("setav");const paint=()=>{av.textContent=profInitial();av.style.background=PROFILE().color};paint();
    nm.oninput=()=>{store.set("profile",{...PROFILE(),name:nm.value.trim().slice(0,40)});paint();renderProfile()};
    nm.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229){e.preventDefault();nm.blur()}};
    $("sheetin").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{store.set("profile",{...PROFILE(),color:b.dataset.c});$("sheetin").querySelectorAll("[data-c]").forEach(x=>x.classList.toggle("on",x===b));paint();renderProfile()});
    $("setapp").value=store.get("appearance","system");$("setapp").onchange=()=>{store.set("appearance",$("setapp").value);applyAppearance()};
    const sl=$("setlang");sl.value=["en","zh"].includes(lang)?lang:"auto";sl.onchange=()=>{try{if(sl.value==="auto")localStorage.removeItem("appstore.lang");else localStorage.setItem("appstore.lang",sl.value)}catch{}flushSave();setTimeout(()=>location.reload(),60)};
    $("hstart").checked=store.get("startup",true);$("hstart").onchange=()=>store.set("startup",$("hstart").checked);
    $("settabs").checked=store.get("tabbar",true);$("settabs").onchange=()=>{store.set("tabbar",$("settabs").checked);renderTabs()};
    $("setcache").onclick=()=>{closeSheet();if(M)showHistory();else toast("Open a map to see its file cache.")};
    $("setbak").onclick=()=>{if(M)doExport("json",maps);else toast("Open a map first.")}}
  if(setTab==="editor"){$("setftb").checked=store.get("ftb",true);$("setftb").onchange=()=>{store.set("ftb",$("setftb").checked);placeHandles()};$("setadd").checked=store.get("addbtn",true);$("setadd").onchange=()=>{store.set("addbtn",$("setadd").checked);placeHandles()};$("setgrid").checked=store.get("grid",true);$("setgrid").onchange=()=>{store.set("grid",$("setgrid").checked);applyCanvasTheme()}}
  if(setTab==="share")$("setmail").onclick=()=>{if(M)shareMail();else toast("Open a map first.")};
  if(setTab==="shortcuts")$("setkeys").innerHTML=helpRows().map(([a,b])=>`<span>${esc(a)}</span><kbd>${esc(K(b))}</kbd>`).join("")}
function closeSheet(){$("sheet").hidden=true;$("sheet").classList.remove("wide")}
function flushSave(){if(M&&savePending){clearTimeout(saveT);saveMap(M)}}

/* ---------- About, Quick Entry ---------- */
function showAbout(){$("sheetin").innerHTML=`<div class="sethead"><h2>About Xmind AI Alt</h2><button class="ib" id="sheetx" title="Close">${ic("x")}</button></div>
  <p>A mind-mapping app that works like Xmind: the same launch window, menus, shortcuts and structures, and it opens and saves .xmind files.</p>
  <p class="small muted">Free, with every feature unlocked. Maps are stored on this computer. AI by Claude. Not made by or affiliated with Xmind.</p>`;
  $("sheet").hidden=false;$("sheetx").onclick=closeSheet}
function showQuickEntry(){closeMenu();$("sheetin").innerHTML=`<div class="sethead"><h2>Quick Entry</h2><button class="ib" id="sheetx" title="Close">${ic("x")}</button></div>
  <p class="small muted" style="margin:0 0 8px">Type an outline: the first line is the central topic, one topic per line, Tab to indent. A new map is made from it.</p>
  <textarea id="qein" class="qein" spellcheck="false" placeholder="${esc(tz("Central Topic\n\tMain Topic 1\n\t\tSubtopic\n\tMain Topic 2","中心主题\n\t分支主题 1\n\t\t细分主题\n\t分支主题 2"))}"></textarea>
  <div class="rowb" style="justify-content:flex-end;margin-top:10px"><button class="btn" id="qex">Cancel</button><button class="btn pri" id="qego">Create</button></div>`;
  $("sheet").hidden=false;$("sheetx").onclick=$("qex").onclick=closeSheet;const ta=$("qein");setTimeout(()=>ta.focus(),20);
  ta.onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Tab"){e.preventDefault();const s=ta.selectionStart,en=ta.selectionEnd;ta.setRangeText("\t",s,en,"end")}else if(e.key==="Enter"&&mod(e)){e.preventDefault();$("qego").click()}};
  $("qego").onclick=async()=>{const v=ta.value.replace(/\r/g,"");if(!v.trim()){ta.focus();return}const t=parseOutlineText(v,true);if(!t){toast("Type at least one topic.");return}closeSheet();const m=await createMap(t.root,{layout:"map"});toggleHome(false);setView("map");toast(`Created “${mapName(m)}” · ${countNodes(m.root)} topics`,"Undo",()=>deleteMap(m))}}

/* ---------- outline text: what the AI streams, and Quick Entry ---------- */
function outlineLines(text,complete){let ls=String(text||"").replace(/\r/g,"").split("\n");if(!complete)ls=ls.slice(0,-1);
  const out=[];for(const raw of ls){if(!raw.trim()||/^\s*```/.test(raw))continue;const exp=raw.replace(/\t/g,"  ");let ind=exp.match(/^ */)[0].length;let t=exp.trim();let h=/^(#{1,6})\s+/.exec(t);let lvl;
    if(h){lvl=h[1].length-1;t=t.slice(h[0].length)}else{const b=/^([-*•+]|\d{1,3}[.)])\s+/.exec(t);lvl=Math.floor(ind/2)+(b?1:0);if(b)t=t.slice(b[0].length)}
    t=t.replace(/^\*\*(.+)\*\*$/,"$1").replace(/\s+/g," ").trim().slice(0,300);if(t)out.push({lvl,t})}return out}
function parseOutlineText(text,complete){const ls=outlineLines(text,complete);if(!ls.length)return null;
  const base=ls[0].lvl;const root={t:ls[0].t,c:[]};const stack=[{lvl:base,n:root}];
  for(const l of ls.slice(1)){let lv=Math.max(l.lvl,base+1);while(stack.length>1&&stack[stack.length-1].lvl>=lv)stack.pop();const p=stack[stack.length-1].n;if(p.c.length>=60)continue;const n={t:l.t,c:[]};p.c.push(n);stack.push({lvl:lv,n})}
  const mk=x=>N(x.t,x.c.map(mk));return {root:mk(root),tree:root}}
/* sync a parsed outline into real nodes, keeping ids by position so streaming doesn't flicker */
function syncTree(parent,kids,keyp,reg,mark){const out=[];kids.forEach((k,i)=>{const key=keyp+"."+i;let n=reg.get(key);if(!n){n=N(k.t);reg.set(key,n)}n.text=k.t;if(mark)mark(n,keyp.split(".").length);n.children=syncTree(n,k.c,key,reg,mark);out.push(n)});return out}

/* ---------- partial JSON (a cut-off answer) ---------- */
function parseLooseJSON(s){s=String(s||"").trim().replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"");try{return {v:JSON.parse(s),cut:false}}catch{}
  for(let end=s.length,tries=0;end>0&&tries<400;tries++){const p=s.slice(0,end);const st=[];let inS=false,esc_=false;for(const ch of p){if(inS){if(esc_)esc_=false;else if(ch==="\\")esc_=true;else if(ch==='"')inS=false;continue}if(ch==='"')inS=true;else if(ch==="{"||ch==="[")st.push(ch);else if(ch==="}"||ch==="]")st.pop()}
    let q=p;if(inS)q+='"';q=q.replace(/,\s*$/,"").replace(/,\s*"[^"]*"\s*:?\s*$/,"").replace(/:\s*$/,':""');const close=st.reverse().map(c=>c==="{"?"}":"]").join("");try{return {v:JSON.parse(q+close),cut:true}}catch{}
    const j=Math.max(p.lastIndexOf("}"),p.lastIndexOf("]"),p.lastIndexOf('"',p.length-2));end=j>0?j+1:0;if(end>=p.length)end=p.length-1}
  return null}

/* ---------- thumbnails of real maps, made with the real renderer and stored on this computer ---------- */
function makeThumb(m){const de=document.documentElement,th0=de.getAttribute("data-theme");de.setAttribute("data-theme","light");try{return makeThumb0(m)}finally{if(th0==null)de.removeAttribute("data-theme");else de.setAttribute("data-theme",th0)}}
function makeThumb0(m){const st={M,V:{...V},views:VIEWS,f:focusId,sel,selId,selObj,hits,dim:dimOthers,hc:hitCur};let svgStr=null;
  try{VIEWS={...VIEWS};M=m;focusId=null;sel=new Set();selId=null;selObj=null;hits=new Set();reindex();const s=exportSVG();svgStr=s.svg;if(svgStr.length>350000)svgStr=svgStr.replace(/<image\b[^>]*>(<\/image>)?/g,"")}catch{svgStr=null}
  finally{M=st.M;V=st.V;VIEWS=st.views;focusId=st.f;sel=st.sel;selId=st.selId;selObj=st.selObj;hits=st.hits;dimOthers=st.dim;hitCur=st.hc;reindex();if(M){layout();vp.innerHTML=renderSVG(false);applyV()}}
  return svgStr?"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgStr):null}
var thumbQ=[],thumbT=0;
function queueThumb(m){if(!thumbQ.includes(m.id))thumbQ.push(m.id);clearTimeout(thumbT);thumbT=setTimeout(runThumbs,40)}
function runThumbs(){if(editing||GH||GEN||presenting||pitching||ptr||drag){thumbT=setTimeout(runThumbs,400);return}const id=thumbQ.shift();if(!id)return;const m=maps.find(x=>x.id===id);
  if(m){const url=makeThumb(m);if(url){const t={u:m.updated||0,url};THUMBS.set(id,t);if(DB.db)DB.put({id:"thumb:"+id,u:t.u,url}).catch?.(()=>{});
      document.querySelectorAll(`#maplist [data-mid="${id}"] .th`).forEach(el=>{el.innerHTML=`<img alt="" src="${esc(url)}">`})}}
  if(thumbQ.length)thumbT=setTimeout(runThumbs,30)}
function thumbHTML(m){const t=THUMBS.get(m.id);if(t&&t.u===(m.updated||0))return `<img alt="" src="${esc(t.url)}">`;queueThumb(m);return t?`<img alt="" src="${esc(t.url)}">`:`<span class="tph"></span>`}

/* ---------- Home: Xmind's launch window ---------- */
var homeTab="recents";
function toggleHome(show,tab){const h=$("home");if(show==null)show=h.hidden;if(show&&GEN)return;if(show){if(GH)ghostDiscard();flushSave();finishEdit();closePop();closeAiMenu()}
  h.hidden=!show;$("app").inert=!!show;if(show)$("app").setAttribute("aria-hidden","true");else $("app").removeAttribute("aria-hidden");
  if(show){renderHome()}else if(M&&view==="map"){stage.focus({preventScroll:true});queueMicrotask(arm)}renderTabs()}
function renderHome(){renderProfile();$("hbring").hidden=store.get("bring",false);renderList()}
var homeIsTab=()=>!$("home").hidden&&TABS.length>0&&store.get("tabbar",true);
$("hprof").onclick=showSettings;$("hset").onclick=showSettings;
$("hgen").onclick=()=>openGen();
$("hsbtn").onclick=()=>{const q=$("mapq");const open=q.hidden;q.hidden=!open;$("hsearch").classList.toggle("on",open);if(open)q.focus();else{q.value="";renderList()}};
$("mapq").addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();$("mapq").value="";$("hsbtn").click()}});
$("hbskip").onclick=()=>{store.set("bring",true);renderHome()};$("hbopen").onclick=()=>{store.set("bring",true);$("bImport").click();renderHome()};
function toggleSide(force){toggleHome(force)}

/* Recents grid: the New Map tile, then one tile per file with its real thumbnail */
function renderList(){const qi=$("mapq");const q=qi.value.trim().toLowerCase();const list=$("maplist");const seen=new Set();
  const arr=maps.filter(m=>!q||mapName(m).toLowerCase().includes(q)||fileTitle(m).toLowerCase().includes(q)||(q.length>2&&JSON.stringify(m.root).toLowerCase().includes(q))).sort((a,b)=>b.updated-a.updated).filter(m=>{const g=m.src?.group;if(!g)return true;if(seen.has(g))return false;seen.add(g);return true});
  if(!$("home").hidden){let h=q?"":`<button class="tile tnew" id="tnew" title="New Map"><span class="th"><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg></span><span class="tn">New Map</span></button>`;
    if(q&&!arr.length)h+=`<div class="emptylist">No maps match “<span data-no-i18n>${esc(qi.value.trim())}</span>”.</div>`;
    h+=arr.map(m=>{const g=m.src?.group?groupMaps(m.src.group):[m];const cnt=g.reduce((a,x)=>a+countAll(x),0);return `<div class="tile" data-mid="${m.id}" tabindex="0" role="button" title="${esc(fileTitle(m))} · ${cnt} ${tz("topics","个主题")} · ${esc(ago(Math.max(...g.map(x=>x.updated))))}"><span class="th">${thumbHTML(m)}</span><span class="tn" data-no-i18n>${esc(fileTitle(m))}</span></div>`}).join("");
    list.innerHTML=h;const tn=$("tnew");if(tn)tn.onclick=()=>openTplSheet()}
  if($("mtitle")!==document.activeElement&&M){$("mtitle").value=fileTitle(M);sizeTitle()}renderSheets();renderTabs()}
$("mtitle").addEventListener("input",sizeTitle);
$("mapq").addEventListener("input",renderList);
$("maplist").addEventListener("click",e=>{const it=e.target.closest("[data-mid]");if(it)openFromHome(it.dataset.mid)});
$("maplist").addEventListener("keydown",e=>{const it=e.target.closest("[data-mid]");if(!it)return;if(e.key==="Enter"||e.key===" "){e.preventDefault();openFromHome(it.dataset.mid)}else if(e.key==="ContextMenu"||(e.shiftKey&&e.key==="F10")){e.preventDefault();mapMenu(it.dataset.mid,it)}});
$("maplist").addEventListener("contextmenu",e=>{const it=e.target.closest("[data-mid]");if(!it)return;e.preventDefault();mapMenu(it.dataset.mid,{x:e.clientX,y:e.clientY})});
function openFromHome(id){openMap(id);toggleHome(false);if(view!=="map"&&store.get("view","map")==="map")setView("map")}
/* right-click on a tile: what Xmind offers on a recent file */
function mapMenu(id,at){const m=maps.find(x=>x.id===id);if(!m)return;showMenu(at,[{label:"Open",fn:()=>openFromHome(id)},{label:"Open in New Tab",fn:()=>openFromHome(id)},"-",{label:"Rename",fn:()=>renameTile(id)},{label:"Duplicate",fn:()=>homeKeep(()=>duplicateMap(m))},"-",{label:"Save As…",right:".xmind",fn:()=>{openMap(id);saveOriginal()}},{label:"Export",sub:[{label:"Markdown",right:".md",fn:()=>{openMap(id);doExport("md")}},{label:"PDF",right:".pdf",fn:()=>{openMap(id);setTimeout(()=>doExport("pdf"),60)}},{label:"PNG",right:".png",fn:()=>{openMap(id);setTimeout(()=>doExport("png"),60)}}]},{label:"File Cache…",fn:()=>{openFromHome(id);showHistory()}},"-",{label:"Remove from Recents and Delete",danger:true,fn:()=>homeKeep(()=>deleteFile(m))}])}
async function homeKeep(fn){const t0=[...TABS],cur=M;await fn();TABS=t0.filter(id=>tabFile(id));store.set("tabs",TABS);if(cur&&maps.includes(cur)&&M!==cur)openMap(cur.id),TABS=t0.filter(id=>tabFile(id));toggleHome(true)}
function renameTile(id){const m=maps.find(x=>x.id===id);const tile=$("maplist").querySelector(`[data-mid="${id}"] .tn`);if(!m||!tile)return;const inp=document.createElement("input");inp.className="tnin";inp.value=fileTitle(m);tile.replaceWith(inp);inp.focus();inp.select();let done=false;
  const fin=ok=>{if(done)return;done=true;const v=inp.value.trim();if(ok&&v&&v!==fileTitle(m)){const g=m.src?.group?groupMaps(m.src.group):[m];for(const x of g){if(x.src?.group)x.src.name=safeName(v)+".xmind";else{x.title=v;x.named=true;if(x.src)x.src.name=safeName(v)+"."+x.src.fmt}x.updated=Date.now();DB.put(x)}if(g.includes(M)){$("mtitle").value=fileTitle(M);sizeTitle()}}renderList()};
  inp.onblur=()=>fin(true);inp.onkeydown=e=>{e.stopPropagation();if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){e.preventDefault();fin(true)}else if(e.key==="Escape"){e.preventDefault();fin(false)}}}

/* ---------- tab bar (View › Show Tab Bar; File › New Tab) ---------- */
var TABS=[];
function tabFile(id){const m=maps.find(x=>x.id===id);return m}
function sameFile(a,b){return a&&b&&(a===b||(a.src?.group&&a.src.group===b.src?.group))}
function syncTabs(){if(!M)return;const i=TABS.findIndex(id=>sameFile(tabFile(id),M));if(i<0)TABS.push(M.id);else TABS[i]=M.id;store.set("tabs",TABS);renderTabs()}
function renderTabs(){const bar=$("tabbar");TABS=TABS.filter(id=>tabFile(id));const show=store.get("tabbar",true)&&TABS.length>0&&!document.body.classList.contains("zen")&&!document.body.classList.contains("presenting")&&!($("home").hidden===false&&!homeIsTab());
  bar.hidden=!show;document.body.classList.toggle("tabs",show);if(!show)return;const homeOn=!$("home").hidden;
  $("tabs").innerHTML=TABS.map(id=>{const m=tabFile(id);const on=!homeOn&&sameFile(m,M);return `<div class="tab${on?" on":""}" data-tab="${id}" title="${esc(fileTitle(m))}" role="tab" aria-selected="${on}"><button class="tabt" data-tt="${id}"><span data-no-i18n>${esc(fileTitle(m))}</span></button><button class="tabx" data-tx="${id}" title="Close Tab" aria-label="Close Tab">${ic("x",2)}</button></div>`}).join("")+(homeOn?`<div class="tab on home"><button class="tabt"><span>Home</span></button></div>`:"")}
$("tabs").addEventListener("click",e=>{const x=e.target.closest("[data-tx]");if(x){e.stopPropagation();closeTab(x.dataset.tx);return}const t=e.target.closest("[data-tt]");if(t){openMap(t.dataset.tt);toggleHome(false)}});
$("tabs").addEventListener("auxclick",e=>{const t=e.target.closest("[data-tab]");if(t&&e.button===1)closeTab(t.dataset.tab)});
$("tbnew").onclick=()=>newTab();$("tbhome").onclick=()=>toggleHome(true);
function newTab(){toggleHome(true)}
function closeTab(id){if(GEN)return;const i=TABS.indexOf(id);if(i<0)return;const m=tabFile(id);const wasCur=sameFile(m,M)&&$("home").hidden;if(wasCur){if(GH)ghostDiscard();flushSave()}TABS.splice(i,1);store.set("tabs",TABS);
  if(wasCur){const next=TABS[Math.min(i,TABS.length-1)];if(next){openMap(next);toggleHome(false)}else toggleHome(true)}else renderTabs()}
function closeWindow(){if(M&&$("home").hidden){const t=TABS.find(id=>sameFile(tabFile(id),M));if(t)return closeTab(t)}toggleHome(true)}

/* ---------- Choose a Template (File › New, the New Map tile) ---------- */
var BASIC=[["map","Mind Map","思维导图"],["right","Logic Chart","逻辑图"],["brace","Brace Map","括号图"],["org","Org Chart","组织结构图"],["tree","Tree Chart","树形图"],["timeline","Timeline","时间轴"],["fishbone","Fishbone","鱼骨图"],["treetable","Tree Table","树形表格"],["matrix","Matrix","矩阵图"]];
var TPL_CAT=["creativity","project","meetings","analysis","meetings","knowledge","analysis","analysis","project","project","learning","analysis","knowledge","life","life","creativity","learning","knowledge"];
TPL.push(...(window.__ZH?[
 ["主题笔记","把一个主题的知识点整理成网","map",()=>["主题",[["定义",["一句话说明"]],["关键概念",["概念 1","概念 2","概念 3"]],["例子",["例子"]],["相关主题",["相关 1"]],["来源",["书或链接"]]]]],
 ["旅行计划","行程、预算、清单","right",()=>["旅行：目的地",[["行程",["第 1 天","第 2 天","第 3 天"]],["交通",["去程","返程"]],["住宿",["酒店"]],["预算",["交通","住宿","吃饭"]],["清单",["[ ] 证件","[ ] 充电器"]]]]],
 ["聚会筹备","嘉宾、吃喝、流程","map",()=>["聚会",[["嘉宾",["名单","邀请"]],["吃喝",["主食","饮料","甜点"]],["流程",["开场","游戏","收尾"]],["采购",["[ ] 装饰","[ ] 餐具"]]]]],
 ["故事大纲","角色、冲突、三幕结构","right",()=>["故事标题",[["角色",["主角","对手","配角"]],["世界",["时间","地点"]],["第一幕",["开端","触发事件"]],["第二幕",["冲突升级","转折"]],["第三幕",["高潮","结局"]]]]],
 ["课程教案","目标、环节、作业","tree",()=>["课题",[["教学目标",["知识","能力"]],["教学环节",["导入","讲解","练习","总结"]],["作业",["作业 1"]],["反思",["哪里可以改进"]]]]],
 ["知识卡片","概念、原理、应用和疑问","brace",()=>["知识点",[["是什么",["定义"]],["为什么",["原理"]],["怎么用",["应用场景"]],["疑问",["还没弄懂的"]]]]],
]:[
 ["Topic notes","Organize what you know about a subject","map",()=>["Subject",[["Definition",["In one sentence"]],["Key concepts",["Concept 1","Concept 2","Concept 3"]],["Examples",["Example"]],["Related topics",["Related 1"]],["Sources",["Book or link"]]]]],
 ["Travel plan","Itinerary, budget and packing list","right",()=>["Trip: destination",[["Itinerary",["Day 1","Day 2","Day 3"]],["Getting there",["Outbound","Return"]],["Stay",["Hotel"]],["Budget",["Transport","Stay","Food"]],["Checklist",["[ ] Passport","[ ] Charger"]]]]],
 ["Party plan","Guests, food and drinks, schedule","map",()=>["Party",[["Guests",["List","Invitations"]],["Food and drinks",["Mains","Drinks","Dessert"]],["Schedule",["Welcome","Games","Wrap-up"]],["Shopping",["[ ] Decorations","[ ] Plates"]]]]],
 ["Story outline","Characters, conflict, three acts","right",()=>["Story title",[["Characters",["Hero","Rival","Sidekick"]],["World",["Time","Place"]],["Act 1",["Setup","Inciting incident"]],["Act 2",["Rising conflict","Turning point"]],["Act 3",["Climax","Resolution"]]]]],
 ["Lesson plan","Objectives, activities and homework","tree",()=>["Lesson topic",[["Objectives",["Knowledge","Skills"]],["Activities",["Warm-up","Teach","Practice","Review"]],["Homework",["Task 1"]],["Reflection",["What to improve"]]]]],
 ["Knowledge card","What, why, how and open questions","brace",()=>["Concept",[["What it is",["Definition"]],["Why it works",["Principle"]],["How to use it",["Use cases"]],["Questions",["Still unclear"]]]]],
]));
var TPL_SECS=[["basic","Basic"],["knowledge","Knowledge Management"],["meetings","Meetings and Planning"],["learning","Learning and Education"],["project","Project Management"],["life","Entertainment and Life"],["analysis","Analysis and Decision"],["creativity","Creativity"]];
function tplSpec(key){if(key.startsWith("b:")){const b=BASIC.find(x=>x[0]===key.slice(2));if(!b)return null;return {key,name:tz(b[1],b[2]),layout:b[0],cat:"basic",root:()=>N(tz("Central Topic","中心主题"),[1,2,3,4].map(i=>N(tz("Main Topic ","分支主题 ")+i)))}}
  const i=+key.slice(2);const t=TPL[i];if(!t)return null;return {key,name:t[0],desc:t[1],layout:t[2],cat:TPL_CAT[i]||"creativity",root:()=>tplNode(t[3]())}}
var allTpl=()=>[...BASIC.map(b=>"b:"+b[0]),...TPL.map((_,i)=>"t:"+i)].map(tplSpec).filter(Boolean);
var TPLTHUMB=new Map();
var tplPick=null,tplFilter="all",tplMore=new Set();
function openTplSheet(){if(GEN)return;if($("home").hidden)toggleHome(true);tplPick=null;$("tpls").hidden=false;$("home").inert=true;renderTplSheet();setTimeout(()=>$("tplcreate").focus(),30)}
function closeTplSheet(){$("tpls").hidden=true;$("tplfilt").hidden=true;$("home").inert=false}
function renderTplSheet(){const all=allTpl();const recent=store.get("tplrecent",[]).map(tplSpec).filter(Boolean).slice(0,4);
  const tile=t=>`<button class="ttile${tplPick===t.key?" on":""}" data-tk="${t.key}" title="${esc(t.desc||t.name)}"><span class="th">${TPLTHUMB.get(t.key)?`<img alt="" src="${esc(TPLTHUMB.get(t.key))}">`:`<span class="tph"></span>`}</span><span class="tn" data-no-i18n>${esc(t.name)}</span></button>`;
  let h="";if(tplFilter==="all"&&recent.length)h+=`<div class="tsec"><div class="tsh"><h3>Recently Used</h3></div><div class="tgrid">${recent.map(tile).join("")}</div></div>`;
  for(const [k,lab] of TPL_SECS){if(tplFilter!=="all"&&tplFilter!==k)continue;const list=all.filter(t=>t.cat===k);const more=tplMore.has(k)||tplFilter===k;
    h+=`<div class="tsec"><div class="tsh"><h3>${esc(lab)}</h3>${list.length>4&&tplFilter==="all"?`<button class="ib" data-more="${k}" title="${more?"Show Less":"See All"}">${ic(more?"down":"right")}</button>`:""}</div><div class="tgrid">${(more?list:list.slice(0,4)).map(tile).join("")}</div></div>`}
  $("tplbody").innerHTML=h;$("tplflab").textContent=tplFilter==="all"?"All":TPL_SECS.find(x=>x[0]===tplFilter)[1];$("tplcreate").disabled=!tplPick;
  $("tplbody").querySelectorAll("[data-tk]").forEach(b=>{b.onclick=()=>{tplPick=b.dataset.tk;$("tplbody").querySelectorAll("[data-tk]").forEach(x=>x.classList.toggle("on",x.dataset.tk===tplPick));$("tplcreate").disabled=false};b.ondblclick=()=>{tplPick=b.dataset.tk;tplCreate()}});
  $("tplbody").querySelectorAll("[data-more]").forEach(b=>b.onclick=()=>{const k=b.dataset.more;tplMore.has(k)?tplMore.delete(k):tplMore.add(k);renderTplSheet()});
  const need=all.filter(t=>!TPLTHUMB.has(t.key));let i=0;const step=()=>{if($("tpls").hidden||i>=need.length)return;const t=need[i++];const m=newMap(t.name,t.root());m.layout=t.layout;const u=makeThumb(m);if(u){TPLTHUMB.set(t.key,u);$("tplbody").querySelectorAll(`[data-tk="${t.key}"] .th`).forEach(el=>el.innerHTML=`<img alt="" src="${esc(u)}">`)}setTimeout(step,10)};setTimeout(step,10)}
async function tplCreate(){const t=tplSpec(tplPick||"");if(!t)return;closeTplSheet();store.set("tplrecent",[t.key,...store.get("tplrecent",[]).filter(k=>k!==t.key)].slice(0,4));
  const m=await createMap(t.root(),{layout:t.layout});toggleHome(false);if(view!=="map")setView("map");setSel(m.root.id);toast(`New map from “${t.name}”`)}
$("tplcancel").onclick=closeTplSheet;$("tplcreate").onclick=tplCreate;
$("tplfbtn").onclick=e=>{e.stopPropagation();const f=$("tplfilt");f.hidden=!f.hidden;if(!f.hidden)f.innerHTML=[["all","All"],...TPL_SECS].map(([k,l])=>`<button data-f="${k}" class="${k===tplFilter?"on":""}">${esc(l)}</button>`).join("");f.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{tplFilter=b.dataset.f;f.hidden=true;renderTplSheet()})};
$("tpls").addEventListener("pointerdown",e=>{if(e.target.id==="tpls")closeTplSheet();else if(!e.target.closest("#tplfilt,#tplfbtn"))$("tplfilt").hidden=true});
$("tpls").addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeTplSheet()}else if(e.key==="Enter"&&tplPick&&e.target.tagName!=="INPUT"){e.preventDefault();e.stopPropagation();tplCreate()}});
function showTemplates(){openTplSheet()}
async function quickNew(){toggleHome(false);const m=await createMap(N(tz("Central Topic","中心主题"),[1,2,3,4].map(i=>N(tz("Main Topic ","分支主题 ")+i))),{layout:"map"});if(view!=="map")setView("map");setSel(m.root.id);startEdit(m.root.id)}
async function newBlankMap(){return quickNew()}

/* ---------- Create with AI (the purple button on Home): prompt, text or a file, the map streams in ---------- */
var genFile=null;
function openGen(){if(GEN){toast("Create with AI is already running. Stop it first.");return}$("gendlg").hidden=false;$("home").inert=true;$("app").inert=true;$("generr").textContent="";$("genin").value=store.get("aidraft","");renderGenFile();$("genai").hidden=aiOK;setTimeout(()=>$("genin").focus(),30)}
function closeGen(){$("gendlg").hidden=true;$("home").inert=false;$("app").inert=!$("home").hidden}
function renderGenFile(){const f=$("genfile");f.hidden=!genFile;if(genFile)f.innerHTML=`<span data-no-i18n>${esc(genFile.name)}</span> <span class="muted">· ${genFile.text.length.toLocaleString()} ${tz("characters","个字符")}</span><button class="ib" id="genfx" title="Remove file">${ic("x")}</button>`;if($("genfx"))$("genfx").onclick=()=>{genFile=null;renderGenFile()}}
async function readGenFile(file){try{let t;if(/\.docx$/i.test(file.name))t=(await docxParas(await file.arrayBuffer())).map(p=>"#".repeat(p.level)+(p.level?" ":"")+p.text).join("\n");else if(/\.html?$/i.test(file.name))t=stripHTML(await file.text());else if(/\.(txt|md|markdown|csv|json|opml|xml|rtf)$/i.test(file.name)||/^text\//.test(file.type))t=await file.text();else{$("generr").textContent=tz("That file type can't be read here. Use .txt, .md, .docx or .html.","这种文件读不了。请用 .txt、.md、.docx 或 .html。");return}
  genFile={name:file.name.slice(0,120),text:String(t).slice(0,200000)};$("generr").textContent="";renderGenFile()}catch{$("generr").textContent=tz("That file couldn't be read.","这个文件读不了。")}}
$("genx").onclick=closeGen;$("gendlg").addEventListener("pointerdown",e=>{if(e.target.id==="gendlg")closeGen()});
$("genattach").onclick=()=>{const f=document.createElement("input");f.type="file";f.accept=".txt,.md,.markdown,.docx,.csv,.json,.html,.htm,.opml,text/*";f.onchange=()=>{if(f.files[0])readGenFile(f.files[0])};f.click()};
$("genin").addEventListener("input",()=>store.set("aidraft",$("genin").value.slice(0,20000)));
$("genin").addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"&&mod(e)){e.preventDefault();genStart()}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeGen()}});
$("gengo").onclick=()=>genStart();
var gbox=$("gendlg").querySelector(".gbox");
gbox.addEventListener("dragover",e=>{e.preventDefault();e.stopPropagation();gbox.classList.add("drop")});gbox.addEventListener("dragleave",()=>gbox.classList.remove("drop"));
gbox.addEventListener("drop",e=>{e.preventDefault();e.stopPropagation();gbox.classList.remove("drop");dragDepth=0;$("drop").hidden=true;const f=e.dataTransfer?.files?.[0];if(f)readGenFile(f)});
function genPrompt(src,detail){const long=src.length>400;
  return `Build a mind map from the input below.
${long?"The input is a document or notes: organize ITS content faithfully into a clear hierarchy. Do not invent facts that are not in it.":"The input is a topic or question: brainstorm a useful, well-organized map for someone thinking it through."}
- ${detail==="light"?"4-6 main branches, 2-3 subtopics each, at most 3 levels":detail==="deep"?"6-9 main branches, 3-5 subtopics each, up to 4 levels deep":"5-7 main branches, 3-4 subtopics each, up to 3 levels deep"}.
- Labels are short phrases (1-6 words), parallel in form, no trailing punctuation. ${tz("Use the same language as the input.","Write in Simplified Chinese (labels about 2-12 characters) unless the input is clearly written in another language; then use the input's language.")}
Reply with ONLY an indented outline, nothing before or after it:
the first line is the central topic (no bullet); every other line is "- " plus a label, indented two spaces per level below the main branches.

Input:
${src.slice(0,120000)}`}
async function genStart(){if(GEN)return;const typed=$("genin").value.trim();const src=[typed,genFile?`${typed?"\n\n":""}${genFile.text}`:""].join("").trim();
  if(!src){$("generr").textContent=tz("Type a topic, paste some text or attach a file first.","请先输入主题、粘贴文字或添加文件。");$("genin").focus();return}
  if(!aiOK||!sample){$("generr").textContent=tz("Claude isn't available here. Open this app in Claude to create maps with AI.","这里用不了 Claude。请在 Claude 里打开这个 app 再用 AI 生成。");return}
  if(AI.busy){$("generr").textContent=tz("AI is still working on something else. Wait for it or press Stop.","AI 还在处理别的请求，请稍候或先停止。");return}
  closeGen();const layoutK=$("genstruct").value==="auto"?"map":$("genstruct").value;const ctl=new AbortController();
  const m=newMap(tz("Generating…","生成中…"));m.layout=layoutK;m.named=false;maps.push(m);openMap(m.id);toggleHome(false);if(view!=="map")setView("map");
  GEN={m,ctl,reg:new Map(),n:0,src,typed};document.body.classList.add("gening");$("genbar").hidden=false;$("genst").textContent=tz("Generating…","生成中…");
  const apply=(text,complete)=>{if(!GEN||GEN.m!==m)return 0;let tree=null;const t=String(text||"").trim();
    if(/^[\[{]/.test(t)||/^```json/i.test(t)){const j=parseLooseJSON(t);if(j){const r=jsonToNodes(Array.isArray(j.v)?{title:typed.slice(0,60)||tz("Central Topic","中心主题"),children:j.v}:j.v);if(r&&r.text){const tt=x=>({t:x.text,c:x.children.map(tt)});tree=tt(r);GEN.cut=j.cut}}}
    else{const p=parseOutlineText(String(text||"").replace(/^\s+/,""),complete);tree=p?.tree}
    if(!tree)return 0;let rt=GEN.reg.get("r");if(!rt){rt=m.root;GEN.reg.set("r",rt)}rt.text=tree.t;rt.children=syncTree(rt,tree.c,"r",GEN.reg);if(M===m){reindex();relayout();if(!GEN.fitT||Date.now()-GEN.fitT>500){fit(false);GEN.fitT=Date.now()}}
    GEN.n=countNodes(rt);$("genst").textContent=tz(`Generating… ${GEN.n} topics`,`生成中… ${GEN.n} 个主题`);return GEN.n};
  let res=null,err=null;
  try{res=await sample(genPrompt(src,$("gendetail").value),{signal:ctl.signal,modelTier:"default",cache:false,onText:({text})=>apply(text,false)})}catch(e){err=e&&typeof e==="object"?e:{code:"error"}}
  const n=apply(err?(err.text||""):(res?.text||""),!err&&!res?.truncated)||GEN.n;
  const cut=!!GEN.cut,ok=GEN.reg.has("r")&&n>0;const finish=()=>{GEN=null;document.body.classList.remove("gening");$("genbar").hidden=true;renderTabs()};
  if(!ok){finish();const i=maps.indexOf(m);if(i>=0)maps.splice(i,1);TABS=TABS.filter(id=>id!==m.id);store.set("tabs",TABS);
    if(M===m){M=null;const next=[...maps].sort((a,b)=>b.updated-a.updated)[0];if(next)openMap(next.id)}toggleHome(true);
    const msg=err?(err.code==="cancelled"?tz("Stopped before any topics arrived.","还没有生成主题就停止了。"):AIERR[err.code]||tz("Something went wrong. Try again.","出了点问题，请重试。")):tz("Claude's answer came back in the wrong shape. Try again.","Claude 返回的格式不对，请重试。");
    openGen();$("generr").textContent=msg;return}
  finish();m.title=m.root.text;m.updated=Date.now();await DB.put(m);if(M===m){reindex();relayout();fit()}renderList();store.set("aidraft","");genFile=null;
  const note=err?.code==="cancelled"?tz(`Stopped. Kept the ${n} topics generated so far.`,`已停止，保留已生成的 ${n} 个主题。`):err?tz(`The answer stopped early (${AIERR[err.code]||"error"}). Kept ${n} topics.`,`回答提前中断，保留了 ${n} 个主题。`):(res?.truncated||cut)?tz(`The answer was cut short. Kept ${n} topics.`,`回答被截断，保留了 ${n} 个主题。`):tz(`Created “${m.root.text}” with ${n} topics.`,`已生成“${m.root.text}”，共 ${n} 个主题。`);
  toast(note,tz("Undo","撤销"),()=>deleteMap(m),9000)}
$("genstop").onclick=()=>GEN?.ctl.abort();

/* ---------- AI at the topic: Grow Ideas, Work Breakdown, Summarize, Rephrase, Translate, Explain, To-Dos ---------- */
var AIACTS=[["grow","Grow Ideas"],["breakdown","AI Work Breakdown"],["todo","Turn into To-Dos"],["summary","Summarize Branch"],["rephrase","Rephrase"],["translate","Translate"],["explain","Explain"]];
var LANGS=[["English","English"],["简体中文","Simplified Chinese"],["日本語","Japanese"],["Español","Spanish"],["Français","French"],["Deutsch","German"],["한국어","Korean"]];
var aiMenuFor=null;
function aiTopicMenu(n,at){if(!M||!n)return;if(!aiOK){toast("Claude isn't available here. Open the app in Claude to use AI.");return}if(GH)ghostDiscard();if(view!=="map")setView("map");closeMenu();closePop();if(editing)finishEdit();
  const el=$("aimenu");aiMenuFor=n.id;el.innerHTML=`<div class="aimq">${ic("sparkle")}<input id="aimin" placeholder="Ask AI to do anything with this topic…" autocomplete="off"></div>`+AIACTS.map(([k,l])=>k==="translate"?`<button data-ak="translate"><span>${esc(l)}</span><span class="r">›</span></button><div class="aisub" id="ailangs" hidden>${LANGS.map(([nm,en])=>`<button data-lang="${esc(en)}"><span data-no-i18n>${esc(nm)}</span></button>`).join("")}</div>`:`<button data-ak="${k}"><span>${esc(l)}</span></button>`).join("")+`<hr><button data-ak="bar"><span>Ask AI About the Map…</span><kbd>${esc(K("Mod+K"))}</kbd></button>`;
  el.hidden=false;const g=G.get(n.id),r=stage.getBoundingClientRect();let x,y;if(at){x=at.x;y=at.y}else{x=r.left+(g?(g.x+g.w)*V.k+V.x+8:40);y=r.top+(g?g.y*V.k+V.y:40)}
  x=clamp(x,8,innerWidth-el.offsetWidth-8);y=clamp(y,8,innerHeight-el.offsetHeight-8);el.style.left=x+"px";el.style.top=y+"px";
  el.querySelectorAll("[data-ak]").forEach(b=>b.onclick=()=>{const k=b.dataset.ak;if(k==="translate"){$("ailangs").hidden=!$("ailangs").hidden;return}if(k==="bar"){closeAiMenu();openPalette();return}closeAiMenu();runTopicAI(k)});
  el.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{closeAiMenu();runTopicAI("translate",{lang:b.dataset.lang})});
  const inp=$("aimin");inp.onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){e.preventDefault();const v=inp.value.trim();if(!v)return;closeAiMenu();askClaude(v)}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeAiMenu();stage.focus()}else if(e.key==="ArrowDown"){e.preventDefault();el.querySelector("button")?.focus()}};
  el.onkeydown=e=>{if(e.target===inp)return;const bs=[...el.querySelectorAll("button")].filter(b=>b.offsetParent);const i=bs.indexOf(document.activeElement);if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const j=clamp(i+(e.key==="ArrowDown"?1:-1),-1,bs.length-1);if(j<0)inp.focus();else bs[j].focus()}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeAiMenu();stage.focus()}};
  setTimeout(()=>inp.focus(),10)}
function closeAiMenu(){$("aimenu").hidden=true;aiMenuFor=null}
document.addEventListener("pointerdown",e=>{if(!$("aimenu").hidden&&!e.target.closest("#aimenu")&&!e.target.closest("#aidot"))closeAiMenu()},true);
$("aidot").onclick=e=>{e.stopPropagation();const n=primary();if(n)aiTopicMenu(n)};
$("bAI").onclick=()=>{const n=primary();if(n&&view==="map"&&M)aiTopicMenu(n);else openPalette()};
function placeAiDot(){const d=$("aidot");if(!d)return;const n=M&&primary();const show=aiOK&&n&&view==="map"&&sel.size===1&&!editing&&!GH&&!GEN&&!presenting&&$("home").hidden;if(!show){d.hidden=true;return}
  const g=G.get(n.id);if(!g){d.hidden=true;return}d.hidden=false;d.style.left=((g.x+g.w)*V.k+V.x+4)+"px";d.style.top=(g.y*V.k+V.y-22)+"px"}

var GHLBL={grow:"Grow Ideas",breakdown:"AI Work Breakdown",todo:"Turn into To-Dos",summary:"Summarize Branch",rephrase:"Rephrase",translate:"Translate",explain:"Explain"};
function topicPrompt(kind,n,o){const path=pathOf(n).map(x=>x.text||"(empty)").join(" > ");const existing=n.children.map(c=>c.text).filter(Boolean);
  const lang=tz("Use the same language as the map.","Write in Simplified Chinese unless the map is clearly in another language; then use the map's language.");
  const outline=`Reply with ONLY an indented outline, nothing before or after: one topic per line, "- " plus a short label (1-6 words), two more spaces of indent for a child.`;
  const ctx=`The whole map for context:\n${mapContext(6000)}\nSelected topic (path from the center): ${path}\n${existing.length?`It already has these subtopics; do not repeat them: ${existing.join("; ")}`:"It has no subtopics yet."}`;
  const instr=o.instr?`\nExtra instruction from the person: ${o.instr}`:"";
  if(kind==="grow")return `You help someone grow a mind map. ${ctx}\nSuggest 5-8 useful new subtopics for the selected topic, each with 0-3 children where it helps. ${lang}${instr}\n${outline}`;
  if(kind==="breakdown")return `Break the selected mind-map topic down into the work needed to do it. ${ctx}\nGive 4-8 concrete steps in order, each starting with a verb, with 0-3 sub-steps where useful. ${lang}${instr}\n${outline}`;
  if(kind==="todo")return `Turn the selected mind-map topic into a to-do list. ${ctx}\nGive 3-8 actionable tasks, each starting with a verb, no children. ${lang}${instr}\n${outline}`;
  if(kind==="summary")return `Summarize this mind-map branch in 2-4 plain sentences that capture its main point and how the parts connect. No preamble, no bullet points. ${lang}${instr}\n\nBranch:\n${branchText(n,40000)}`;
  if(kind==="explain")return `Explain the selected mind-map topic in a short paragraph (2-5 sentences) someone could keep as its note: what it means here and why it matters. No preamble. ${lang}${instr}\n${ctx}`;
  const items=o.items.map((x,i)=>`${i}\t${"  ".repeat(DEPTH.get(x.id)-DEPTH.get(n.id))}${x.text.replace(/\s+/g," ")}`).join("\n");
  if(kind==="translate")return `Translate these mind-map labels into ${o.lang}. Keep them short and natural.${instr}\nReply with ONLY lines of the form: index<TAB>translated label, one per line, for every label.\n\nLabels (index, tab, label; indentation shows the hierarchy):\n${items}`;
  return `Rephrase these mind-map labels: clearer, shorter (1-6 words), parallel with their siblings, same meaning, same language.${instr}\nOnly include labels you actually change. Reply with ONLY lines of the form: index<TAB>new label.\n\nLabels (index, tab, label):\n${items}`}
async function runTopicAI(kind,o={}){const n=primary();if(!M||!n){toast("Select a topic first.");return}if(!aiOK||!sample){toast("Claude isn't available here. Open the app in Claude to use AI.");return}
  if(AI.busy||GEN){toast("AI is still working. Wait for it to finish or press Stop.");return}if(GH)ghostDiscard();if(editing)finishEdit();closePop();
  const textKind=kind==="rephrase"||kind==="translate";const items=[];if(textKind){if(kind==="rephrase"){items.push(n);n.children.forEach(c=>{if(items.length<60)items.push(c)})}else walk(n,x=>{if(items.length<220&&x.text)items.push(x)})}
  const noteKind=kind==="summary"||kind==="explain";
  GH={kind,o,anchor:n.id,mapId:M.id,reg:new Map(),roots:[],chg:new Map(),pick:new Set(),text:"",busy:true,ctl:new AbortController(),status:"",items,noteKind,textKind,wasCollapsed:!!n.collapsed,err:null};
  if(n.collapsed&&!noteKind&&!textKind){delete n.collapsed}
  const my=GH;renderGhostBar();AI.busy=true;
  const onText=({text})=>{if(GH!==my)return;ghostApply(text,false)};
  let res=null,err=null;try{res=await sample(topicPrompt(kind,n,{...o,items}),{signal:my.ctl.signal,modelTier:kind==="grow"||kind==="todo"?"quick":"default",cache:false,onText})}catch(e){err=e&&typeof e==="object"?e:{code:"error"}}
  AI.busy=false;if(GH!==my)return;my.busy=false;
  ghostApply(err?(err.text||my.raw||""):(res?.text||""),!err&&!res?.truncated);
  const have=my.noteKind?!!my.text.trim():my.textKind?my.chg.size>0:my.roots.length>0;
  if(err&&err.code!=="cancelled"){my.err=AIERR[err.code]||tz("Something went wrong. Try again.","出了点问题，请重试。");if(err.code==="not_granted"||err.code==="sampling_disabled"){aiOK=false;applyAIVisibility()}}
  my.status=err?.code==="cancelled"?(have?tz("Stopped. Review what arrived.","已停止，可以查看已生成的内容。"):tz("Stopped.","已停止。")):my.err?my.err:res?.truncated?tz("The answer was cut short; the last line was left out.","回答被截断，最后一行没有采用。"):!have?(my.textKind&&kind==="rephrase"?tz("Nothing to rephrase: the labels already read well.","没有需要改写的标签。"):tz("Claude's answer came back in the wrong shape. Try again.","Claude 返回的格式不对，请重试。")):"";
  renderGhostBar()}
function ghostApply(text,complete){const g=GH;if(!g||!M||M.id!==g.mapId)return;g.raw=String(text||"");const n=BY.get(g.anchor);if(!n)return;
  if(g.noteKind){g.text=g.raw.trim();renderGhostBar();return}
  if(g.textKind){const ls=g.raw.replace(/\r/g,"").split("\n");if(!complete)ls.pop();for(const l of ls){const m=/^\s*(\d+)\s*(?:\t|[:：.)\-–]\s*|\s{2,})(.+)$/.exec(l);if(!m)continue;const it=g.items[+m[1]];const t=m[2].trim().slice(0,2000);if(!it||!t||!BY.get(it.id))continue;
      if(!g.chg.has(it.id)){if(t===it.text)continue;g.chg.set(it.id,{old:it.text,neu:t});it.gOld=it.text}else g.chg.get(it.id).neu=t;it.text=t}
    reindex();relayout();renderGhostBar();return}
  const p=parseOutlineText("ROOT\n"+g.raw.split("\n").map(l=>/^\s*[-*•+]\s|^\s*\d+[.)]\s|^\s*#/.test(l)||!l.trim()?l:l.replace(/^(\s*)/,"$1- ")).join("\n"),complete);const kids=p?p.tree.c:[];
  const mark=(x,d)=>{x.ghost=1;if(g.kind==="todo"&&d===1)x.markers=["task-start"]};
  const roots=syncTree(n,kids,"g",g.reg,mark);for(const r of g.roots)if(!roots.includes(r)){const i=n.children.indexOf(r);if(i>=0)n.children.splice(i,1)}
  for(const r of roots)if(!n.children.includes(r)){if(n===M.root&&M.layout==="map")r.side=lighterSideCount();n.children.push(r)}g.roots=roots;
  reindex();relayout();if(roots.length)ensureVisible(roots[roots.length-1].id);renderGhostBar()}
var isGhostNode=id=>{const n=BY.get(id);return !!(n&&(n.ghost||n.gOld!=null))};
function ghostIds(){const g=GH;if(!g)return [];if(g.textKind)return [...g.chg.keys()];const out=[];for(const r of g.roots)walk(r,x=>{out.push(x.id)});return out}
function ghostRemove(){const g=GH;if(!g||!M||M.id!==g.mapId)return;const n=BY.get(g.anchor);
  if(g.textKind){for(const [id,c] of g.chg){const x=BY.get(id);if(x){x.text=c.old;delete x.gOld}}}
  else if(n){n.children=n.children.filter(c=>!g.roots.includes(c));if(g.wasCollapsed&&n.children.length)n.collapsed=true}
  walkAll(M,x=>{delete x.ghost;delete x.gOld})}
function ghostDiscard(){const g=GH;if(!g)return;if(g.busy){g.ctl.abort();AI.busy=false}ghostRemove();GH=null;$("ghbar").hidden=true;if(M&&M.id===g.mapId){reindex();relayout();renderInsp()}}
function ghostStop(){if(GH?.busy)GH.ctl.abort()}
function ghostKeep(){const g=GH;if(!g||g.busy)return;if(!M||M.id!==g.mapId){ghostDiscard();return}const n=BY.get(g.anchor);if(!n){ghostDiscard();return}
  if(g.noteKind){const t=g.text.trim();GH=null;$("ghbar").hidden=true;if(!t){draw();return}commit(()=>{n.note=(n.note?n.note+"\n\n":"")+t});toast(tz("Added to the note","已加入笔记"),tz("Undo","撤销"),undo);return}
  const picked=g.pick.size?g.pick:null;let kept=0;
  if(g.textKind){const chosen=[...g.chg].filter(([id])=>!picked||picked.has(id));ghostRemove();GH=null;$("ghbar").hidden=true;if(!chosen.length){reindex();relayout();return}
    commit(()=>{for(const [id,c] of chosen){const x=BY.get(id);if(x){x.text=c.neu;kept++}}});toast(tz(`Changed ${kept} topics`,`修改了 ${kept} 个主题`),tz("Undo","撤销"),undo);return}
  const inSub=x=>picked.has(x.id)||x.children.some(inSub);
  const prune=(x,all)=>{const take=all||picked.has(x.id);const c={...x};delete c.ghost;c.children=x.children.filter(y=>take||inSub(y)).map(y=>prune(y,take));return c};
  const add=g.roots.filter(x=>!picked||inSub(x)).map(x=>prune(x,!picked));ghostRemove();GH=null;$("ghbar").hidden=true;
  if(!add.length){reindex();relayout();return}
  commit(()=>{delete n.collapsed;for(const c of add){if(n===M.root&&M.layout==="map")c.side=lighterSideCount();insertChild(n,c,n.children.length);kept+=countNodes(c)}});
  sel=new Set(add.map(c=>c.id));selId=add[0].id;draw();toast(tz(`Added ${kept} topics`,`添加了 ${kept} 个主题`),tz("Undo","撤销"),undo)}
function ghostRetry(instr){const g=GH;if(!g||g.busy)return;const kind=g.kind,o={...g.o};if(typeof instr==="string"&&instr.trim())o.instr=instr.trim();const anchor=g.anchor;ghostDiscard();if(BY.get(anchor)){setSel(anchor);runTopicAI(kind,o)}}
function renderGhostBar(){const g=GH,bar=$("ghbar");if(!g){bar.hidden=true;return}bar.hidden=false;const nG=ghostIds().length;const pk=g.pick.size;
  const what=g.noteKind?(g.kind==="summary"?tz("Summary, to be added to the topic's note","总结，将加入主题的笔记"):tz("Explanation, to be added to the topic's note","解释，将加入主题的笔记")):g.textKind?tz(`${g.chg.size} topics: old → new`,`${g.chg.size} 个主题：原文 → 新文`):tz(`${nG} suggested topics`,`${nG} 个建议主题`);
  bar.innerHTML=`<div class="ghtop">${ic("sparkle")}<b>${esc(GHLBL[g.kind]||"AI")}</b><span class="ghsug">${g.busy?`<span class="dots">●</span> ${tz("Writing…","生成中…")}`:esc(what)}</span>${g.busy?`<button class="btn" id="ghstop">Stop</button>`:""}</div>`+
   (g.noteKind?`<div id="ghprev" data-no-i18n>${esc(g.text)}</div>`:"")+(g.status?`<div class="ghst${g.err?" err":""}">${esc(g.status)}</div>`:"")+
   (g.busy?"":`<div class="ghacts">${(g.noteKind?!!g.text.trim():nG)?`<button class="btn pri" id="ghkeep">${pk?tz(`Keep Selected (${pk})`,`保留所选（${pk}）`):g.noteKind?tz("Add to Note","加入笔记"):tz("Keep All","全部保留")} <kbd>↵</kbd></button>`:""}<button class="btn" id="ghdis">Discard <kbd>esc</kbd></button><button class="btn" id="ghretry">Try Again</button></div>
    <input id="ghin" autocomplete="off" placeholder="Tell AI what to change, then press Enter to try again">${!g.noteKind&&nG?`<div class="small muted">Click suggestions to keep only some.</div>`:""}`);
  if($("ghstop"))$("ghstop").onclick=ghostStop;if($("ghkeep"))$("ghkeep").onclick=ghostKeep;if($("ghdis"))$("ghdis").onclick=ghostDiscard;if($("ghretry"))$("ghretry").onclick=()=>ghostRetry($("ghin")?.value);
  placeGhostBar()}
function placeGhostBar(){const g=GH,bar=$("ghbar");if(!g||bar.hidden||!M)return;const ids=[g.anchor,...ghostIds()];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const id of ids){const q=G.get(id);if(!q)continue;x0=Math.min(x0,q.x);y0=Math.min(y0,q.y);x1=Math.max(x1,q.x+q.w);y1=Math.max(y1,q.y+q.h)}
  const r=stage.getBoundingClientRect();if(x0>1e8){bar.style.left="12px";bar.style.top="12px";return}let x=x0*V.k+V.x,y=y1*V.k+V.y+12;const bw=bar.offsetWidth,bh=bar.offsetHeight;if(y+bh>r.height-8)y=Math.max(8,y0*V.k+V.y-bh-12);if(y<8)y=8;x=clamp(x,8,Math.max(8,r.width-bw-8));bar.style.left=x+"px";bar.style.top=y+"px"}
/* clicking a suggestion picks it (keep only some) */
stage.addEventListener("pointerdown",e=>{if(!GH)return;const nd=e.target.closest?.(".n");if(!nd)return;const id=nd.dataset.id;if(!isGhostNode(id)||GH.busy)return;e.preventDefault();e.stopPropagation();
  const p=GH.pick;if(p.has(id))p.delete(id);else p.add(id);draw();renderGhostBar()},true);
stage.addEventListener("dblclick",e=>{if(GH&&e.target.closest?.(".n")&&isGhostNode(e.target.closest(".n").dataset.id)){e.preventDefault();e.stopPropagation()}},true);

/* ---------- command bar (Cmd/Ctrl+K): anything that is not a built command goes to Claude; one-line verified result ---------- */
var chipMsg=null,chipT=0;
function renderChip(){const c=$("aichip"),m=chipMsg;if(!m){c.hidden=true;return}c.hidden=false;clearTimeout(chipT);
  const claim=!m.busy&&!m.err&&!(m.d&&m.d.total)&&CLAIM_RE.test(m.text||"");
  let h=`${ic(m.busy?"sparkle":m.err?"x":m.d?.total?"check":"sparkle")}`;
  if(m.busy)h+=`<span class="ct"><span class="dots">●</span> <span>Working on</span> <span data-no-i18n>“${esc(String(m.ask||"").slice(0,80))}”</span></span><button class="btn" id="chstop">Stop</button>`;
  else if(m.err)h+=`<span class="ct err">${esc(m.err)}</span><button class="btn" id="chretry">Try Again</button>`;
  else{h+=`<span class="ct">${m.d?.total?`<b>${m.reverted?tz("Undone:","已撤销：")+" ":""}</b><span data-no-i18n>${esc(m.chg)}</span>`:claim?`<b class="warn">${tz("Claude said it was done, but nothing on the map changed.","Claude 说已完成，但导图其实没有变化。")}</b>`:`<span>${tz("No changes were made to the map.","导图没有任何改动。")}</span>`}${m.fail?` <span class="warn" data-no-i18n>· ${m.fail} ${tz("operation(s) could not be applied","个操作未能执行")}</span>`:""}${m.note?` <span class="muted" data-no-i18n>· ${esc(m.note)}</span>`:""}${m.text?` <span class="muted rep" data-no-i18n>· ${esc(m.text.replace(/\s+/g," ").slice(0,160))}</span>`:""}</span>${m.d?.total&&!m.reverted?`<button class="btn" id="chundo">Undo</button>`:""}${m.text&&m.text.length>160?`<button class="btn" id="chmore">Details</button>`:""}`}
  h+=`<button class="ib" id="chx" title="Close">${ic("x")}</button>`;c.innerHTML=h;
  if($("chstop"))$("chstop").onclick=()=>aiCtl?.abort();if($("chundo"))$("chundo").onclick=()=>{revertAsk(m);renderChip()};if($("chretry"))$("chretry").onclick=()=>{const t=m.ask;chipMsg=null;renderChip();askClaude(t)};
  if($("chmore"))$("chmore").onclick=()=>openInsp("ai");$("chx").onclick=()=>{chipMsg=null;renderChip()};
  if(!m.busy&&!m.err&&!claim&&!(m.d?.total))chipT=setTimeout(()=>{if(chipMsg===m){chipMsg=null;renderChip()}},9000)}
var CLAIM_RE=/\b(done|added|changed|updated|moved|renamed|created|deleted|removed|applied|translated|sorted)\b|已(经)?(完成|添加|修改|更新|移动|删除|改名|翻译|排序|创建)/i;

/* ---------- Xmind's menus ---------- */
var NOTHERE=(what)=>()=>toast(what);
async function exportExtra(kind){if(!M)return;if(GH)ghostDiscard();const nm=safeName(mapName(M));try{
  if(kind==="jpeg"){const {c}=await mapCanvas(2);const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.92));await saveFile(nm+".jpg",blob)}
  else if(kind==="pptx"){const blob=await toPptx(M);await saveFile(nm+".pptx",blob)}
  else if(kind==="tasksx"){await saveFile(nm+" - tasks.xlsx",await toTaskXlsx(M))}
  else if(kind==="ics"){const t=taskRows(M);if(!t.length){toast(tz("No to-dos in this map yet. Add some with Insert › To-Do.","这张导图里还没有待办事项。可以用 插入 › 待办事项 添加。"));return}await saveTyped(nm+" - tasks.ics",toIcs(M,t))}
  }catch(e){toast("Export failed: "+(e?.message||"unknown error"))}}
function taskRows(m){const out=[];walkAll(m,n=>{const s=taskState(n);if(s)out.push({t:n.text||"",s,path:"",n})});const P2=new Map();const w=(n,p)=>{P2.set(n,p);n.children.forEach(c=>w(c,n))};w(m.root,null);for(const r of out){const ps=[];let x=P2.get(r.n);while(x){ps.unshift(x.text||"");x=P2.get(x)}r.path=ps.join(" › ")}return out}
async function toTaskXlsx(m){const zip=new JSZip();const rows=[[tz("Task","任务"),tz("Status","状态"),tz("Branch","所在分支"),tz("Note","笔记")],...taskRows(m).map(r=>[r.t,r.s==="done"?tz("Done","已完成"):tz("To do","待办"),r.path,r.n.note||""])];
  const x=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"");const col=i=>String.fromCharCode(65+i);
  const sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${rows.map((r,ri)=>`<row r="${ri+1}">${r.map((v,ci)=>`<c r="${col(ci)}${ri+1}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`).join("")}</row>`).join("")}</sheetData></worksheet>`;
  zip.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`);
  zip.file("_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  zip.file("xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Tasks" sheetId="1" r:id="rId1"/></sheets></workbook>`);
  zip.file("xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`);
  zip.file("xl/worksheets/sheet1.xml",sheet);return zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
function toIcs(m,rows){const e=s=>String(s||"").replace(/\\/g,"\\\\").replace(/[;,]/g,c=>"\\"+c).replace(/\r?\n/g,"\\n");const st=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Xmind AI Alt//EN",...rows.flatMap((r,i)=>["BEGIN:VTODO",`UID:${uid()}-${i}@xmind-ai-alt`,`DTSTAMP:${st}`,`SUMMARY:${e(r.t)}`,`STATUS:${r.s==="done"?"COMPLETED":"NEEDS-ACTION"}`,...(r.path?[`DESCRIPTION:${e(r.path)}`]:[]),"END:VTODO"]),"END:VCALENDAR"].join("\r\n")}
var PPTXP=null;function loadPptx(){if(window.PptxGenJS)return Promise.resolve(window.PptxGenJS);if(PPTXP)return PPTXP;PPTXP=new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js";s.onload=()=>window.PptxGenJS?res(window.PptxGenJS):rej(new Error("load"));s.onerror=()=>{PPTXP=null;rej(new Error(tz("the PowerPoint library couldn't load; check your connection","PowerPoint 组件加载失败，请检查网络")))};document.head.appendChild(s)});return PPTXP}
async function toPptx(m){const P=await loadPptx();const p=new P();p.layout="LAYOUT_WIDE";const R=m.root;let s=p.addSlide();s.addText(R.text||mapName(m),{x:.6,y:2.4,w:12,h:1.4,fontSize:40,bold:true,align:"center"});if(R.note)s.addText(R.note.slice(0,600),{x:1,y:3.9,w:11.3,h:1.6,fontSize:16,align:"center",color:"666666"});
  for(const c of R.children){s=p.addSlide();s.addText(c.text||"",{x:.6,y:.4,w:12,h:.9,fontSize:30,bold:true});const b=[];for(const k of c.children){b.push({text:k.text||"",options:{bullet:true,fontSize:20,indentLevel:0}});for(const kk of k.children.slice(0,8))b.push({text:kk.text||"",options:{bullet:true,fontSize:16,indentLevel:1}})}if(b.length)s.addText(b.slice(0,24),{x:.8,y:1.5,w:11.8,h:5.4,valign:"top"});if(c.note)s.addNotes(c.note)}
  return p.write({outputType:"blob"})}
function shareMail(){if(!M)return;const body=plain(M.root).slice(0,1800);copyText(plain(M.root));try{window.open("mailto:?subject="+encodeURIComponent(mapName(M))+"&body="+encodeURIComponent(body),"_blank")}catch{}}
async function copyImage(){if(!M)return;try{const {c}=await mapCanvas(2);const blob=await new Promise(r=>c.toBlob(r,"image/png"));await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]);toast(tz("Copied the map as an image","已把导图拷贝为图片"))}catch{toast(tz("Copying images isn't allowed here. Use File › Export › PNG.","这里不能拷贝图片。请用 文件 › 导出 › PNG。"))}}
function selectWhere(kind){const n=primary();if(!M||view!=="map")return;let ids=[];if(kind==="all")ids=[...G.keys()];else if(!n){toast("Select a topic first.");return}
  else if(kind==="siblings"){const p=P.get(n.id);ids=p?p.children.map(c=>c.id):[n.id]}else if(kind==="children"){ids=n.children.map(c=>c.id);if(!ids.length){toast(tz("This topic has no subtopics.","这个主题没有子主题。"));return}}else if(kind==="level"){const d=DEPTH.get(n.id);ids=[...G.keys()].filter(id=>DEPTH.get(id)===d)}
  ids=ids.filter(id=>G.has(id));if(!ids.length)return;sel=new Set(ids);selId=ids.includes(n?.id)?n.id:ids[0];selObj=null;draw();renderInsp()}
function sortSel(desc){const n=primary();if(!n||!n.children.length){toast(tz("Select a topic with subtopics to sort them.","请选择有子主题的主题再排序。"));return}commit(()=>{delete n.bounds;delete n.sums;n.children.sort((a,b)=>(a.text||"").localeCompare(b.text||"",undefined,{numeric:true,sensitivity:"base"}));if(desc)n.children.reverse()})}
function arrangeSel(where){const n=primary();if(!n||n===M.root)return;const p=P.get(n.id);if(p){const i=p.children.indexOf(n),j=where==="front"?0:p.children.length-1;if(i===j)return;commit(()=>{removeChild(p,i);insertChild(p,n,where==="front"?0:p.children.length)})}else{const i=M.floats.indexOf(n);if(i<0)return;commit(()=>{M.floats.splice(i,1);if(where==="front")M.floats.unshift(n);else M.floats.push(n)})}setSel(n.id)}
function alignFloats(){const fl=[...sel].map(id=>BY.get(id)).filter(n=>n&&isFloat(n));if(fl.length<2){toast(tz("Select two or more floating topics to align them.","请选择两个或更多自由主题再对齐。"));return}commit(()=>{const x=Math.min(...fl.map(f=>f.fx||0));let y=Math.min(...fl.map(f=>f.fy||0));for(const f of fl.sort((a,b)=>(a.fy||0)-(b.fy||0))){f.fx=x;f.fy=y;const g=G.get(f.id);y+=(g?g.h:40)+28}})}
async function mergeFiles(){if(!M)return;const base=M;const f=$("file");f.value="";f.accept=".xmind";f.onchange=async()=>{const before=new Set(maps.map(m=>m.id));await importFiles([...f.files]);f.accept=".xmind,.opml,.mm,.md,.markdown,.txt,.json,.xml,.zip,.docx,text/plain,text/markdown";const added=maps.filter(m=>!before.has(m.id));if(!added.length)return;
    if(!maps.includes(base))return;openMap(base.id);ensureGroup();let ord=Math.max(...groupMaps(base.src.group).map(x=>x.src.order??0));for(const m of added){m.src={...base.src,order:++ord};m.sheet=(m.sheet||mapName(m)).slice(0,40);m.named=true;await DB.put(m)}
    TABS=TABS.filter(id=>!added.some(m=>m.id===id));renderSheets();renderTabs();toast(tz(`Merged ${added.length} sheets into this file`,`已把 ${added.length} 个画布合并到这个文件`))};f.click()}
function toggleBodyFlag(cls,key){const on=!document.body.classList.contains(cls);document.body.classList.toggle(cls,on);store.set(key,on);setTimeout(()=>{if(M&&view==="map")applyV()},0)}
function MENUS(){const n=M&&primary(),has=!!n,isRoot=has&&n===M.root,d=!M,noMap=!M||view!=="map";const openF=()=>{const f=$("file");f.accept=".xmind,.opml,.mm,.md,.markdown,.txt,.json,.xml,.zip,.docx,text/plain,text/markdown";$("bImport").click()};const ai=aiOK;
  const NA=tz("isn't available in this app","在这个 app 里不可用");
  return [
   ["Xmind AI Alt",[{label:"About Xmind AI Alt",fn:showAbout},"-",{label:"Settings…",kbd:"Mod+,",fn:showSettings},"-",{label:"Open Quick Entry",fn:showQuickEntry}]],
   ["File",[{label:"Quick New",kbd:"Mod+N",fn:quickNew},{label:"New…",kbd:"Mod+Shift+N",fn:openTplSheet},{label:"New Tab",fn:newTab},{label:"Open Home",fn:()=>toggleHome(true)},{label:"Open Local File…",kbd:"Mod+O",fn:openF},"-",
     {label:"Save",kbd:"Mod+S",fn:saveOriginal,disabled:d},{label:"Save As…",kbd:"Mod+Shift+S",fn:()=>doExport("xmind"),disabled:d},{label:"File Cache…",fn:showHistory,disabled:d},{label:"Set File Password…",fn:NOTHERE(tz("File passwords aren't available: files are saved without encryption. Keep private .xmind files in an encrypted folder.","这里不能设置文件密码：文件不加密保存。私密的 .xmind 文件请放在加密的文件夹里。")),disabled:d},"-",
     {label:"Import",sub:[{label:"Other Mind Map Formats (FreeMind .mm)",fn:openF},{label:"Markdown",fn:openF},{label:"OPML",fn:openF},{label:"TextBundle",fn:openF},{label:"Word (DOCX Only)",fn:openF}]},
     {label:"Export",disabled:d,sub:[{label:"PNG",right:".png",fn:()=>doExport("png")},{label:"JPEG",right:".jpg",fn:()=>exportExtra("jpeg")},{label:"SVG",right:".svg",fn:()=>doExport("svg")},{label:"PDF",right:".pdf",fn:()=>doExport("pdf")},{label:"Markdown",right:".md",fn:()=>doExport("md")},{label:"Word",right:".docx",fn:()=>doExport("docx")},{label:"Excel",right:".xlsx",fn:()=>doExport("xlsx")},{label:"PowerPoint (Pitch)",right:".pptx",fn:()=>exportExtra("pptx")},{label:"OPML",right:".opml",fn:()=>doExport("opml")},{label:"TextBundle",right:".textbundle",fn:()=>doExport("textbundle")},{label:"Excel (Task)",right:".xlsx",fn:()=>exportExtra("tasksx")},{label:"Calendar (Task)",right:".ics",fn:()=>exportExtra("ics")},"-",{label:"FreeMind",right:".mm",fn:()=>doExport("mm")},{label:"Plain Text Outline",right:".txt",fn:()=>doExport("txt")},{label:"All Maps as JSON Backup",right:".json",fn:()=>doExport("json",maps)}]},
     {label:"Share",disabled:d,sub:[{label:"E-mail (Outline in Your Mail App)",fn:shareMail},{label:"Copy as Markdown",fn:()=>copyText(toMarkdown(M))},{label:"Copy as Outline Text",fn:()=>copyText(plain(M.root))},{label:"Copy as Image",fn:copyImage}]},"-",
     {label:"Print…",kbd:"Mod+P",fn:()=>doExport("pdf"),disabled:d},"-",{label:"Close Window",fn:closeWindow},"-",{label:"Bring Your Xmind Data…",fn:()=>{store.set("bring",false);toggleHome(true)}}]],
   ["Edit",[{label:"Undo",kbd:"Mod+Z",fn:undo,disabled:d},{label:"Redo",kbd:"Mod+Shift+Z",fn:redo,disabled:d},"-",{label:"Cut",kbd:"Mod+X",fn:()=>menuCopy(true),disabled:noMap||!has},{label:"Copy",kbd:"Mod+C",fn:()=>menuCopy(false),disabled:noMap||!has},{label:"Paste",kbd:"Mod+V",fn:menuPaste,disabled:noMap},{label:"Duplicate",kbd:"Mod+D",fn:duplicate,disabled:noMap||!has||isRoot},{label:"Delete",kbd:"Backspace",fn:deleteSel,disabled:noMap||(!has&&!selObj)},{label:"Delete Single Topic",kbd:"Mod+Backspace",fn:deleteSingle,disabled:noMap||!has||isRoot},"-",
     {label:"Indent",fn:()=>moveLevel(1),disabled:noMap||!has||isRoot},{label:"Outdent",fn:()=>moveLevel(-1),disabled:noMap||!has||isRoot},"-",
     {label:"Copy Style",kbd:"Mod+Alt+C",fn:copyStyle,disabled:noMap||!has},{label:"Paste Style",kbd:"Mod+Alt+V",fn:pasteStyle,disabled:noMap||!has},{label:"Reset Style",kbd:"Mod+Alt+0",fn:resetStyle,disabled:noMap||!has},"-",
     {label:"Go to Central Topic",kbd:"Mod+R",fn:gotoCentral,disabled:d},{label:"Select",disabled:noMap,sub:[{label:"Select All",kbd:"Mod+A",fn:()=>selectWhere("all")},{label:"Select Siblings",fn:()=>selectWhere("siblings"),disabled:!has},{label:"Select Subtopics",fn:()=>selectWhere("children"),disabled:!has},{label:"Select Same Level",fn:()=>selectWhere("level"),disabled:!has}]},
     {label:"Fold Subtopic",kbd:"Mod+/",fn:()=>toggleCollapse(),disabled:noMap||!has},{label:"Fold All Sub-Branches",kbd:"Mod+Alt+/",fn:foldAllSub,disabled:noMap},
     {label:"Arrange",disabled:noMap||!has,sub:[{label:"Bring to Front",fn:()=>arrangeSel("front"),disabled:isRoot},{label:"Send to Back",fn:()=>arrangeSel("back"),disabled:isRoot},{label:"Bring Forward",kbd:"Alt+↑",fn:()=>moveSibling(-1),disabled:isRoot},{label:"Send Backward",kbd:"Alt+↓",fn:()=>moveSibling(1),disabled:isRoot},"-",{label:"Sort Subtopics A → Z",fn:()=>sortSel(false)},{label:"Sort Subtopics Z → A",fn:()=>sortSel(true)}]},
     {label:"Align Floating Topics",fn:alignFloats,disabled:noMap},"-",{label:"Find & Replace",kbd:"Mod+F",fn:()=>{if(view!=="map")setView("map");openFind()},disabled:d}]],
   ["Insert",[{label:"Subtopic",kbd:"Tab",fn:addChild,disabled:noMap},{label:"Topic (After)",kbd:"Enter",fn:()=>addSibling(),disabled:noMap||!has||isRoot},{label:"Topic (Before)",kbd:"Shift+Enter",fn:()=>addSibling(true),disabled:noMap||!has||isRoot},{label:"Parent Topic",kbd:"Mod+Enter",fn:insertParent,disabled:noMap||!has||isRoot||isFloat(n)},{label:"Floating Topic",fn:()=>{const c=centerWorld();addFloat(c.x,c.y)},disabled:noMap||!!focusId},{label:"Callout",kbd:"Alt+Enter",fn:()=>fieldPop("callout"),disabled:!has||noMap},"-",
     {label:"Relationship",kbd:"Mod+Shift+R",fn:startRel,disabled:noMap||!has},{label:"Summary",kbd:"Mod+]",fn:addSummary,disabled:noMap||!has||isRoot||isFloat(n)},{label:"Boundary",kbd:"Mod+Shift+B",fn:addBoundary,disabled:noMap||!has||isRoot||isFloat(n)},"-",
     {label:"Note",kbd:"Mod+Shift+N",fn:()=>fieldPop("note"),disabled:!has},{label:"Label",kbd:"Mod+Shift+L",fn:()=>fieldPop("label"),disabled:!has},{label:"To-Do",fn:toggleTask,disabled:!has},{label:"Task",fn:NOTHERE(tz("Task dates, assignees and the Gantt chart aren't available. Use To-Do and labels instead, or ask AI.","这里没有任务日期、负责人和甘特图。可以用待办事项和标签，或者让 AI 帮忙。")),disabled:!has},
     {label:"Link",disabled:!has,sub:[{label:"Webpage",kbd:"Mod+Shift+K",fn:()=>fieldPop("link")},{label:"Topic",fn:startTopicLink,disabled:noMap}]},{label:"Attachment",fn:NOTHERE(tz("Attachments can't be added here (a web page can't keep local files). Attachments inside .xmind files are kept and saved back.","这里不能添加附件。.xmind 文件里原有的附件会保留并存回。")),disabled:!has},{label:"Audio Note",fn:()=>{if(dictation&&has){fieldPop("note");setTimeout(()=>toggleDictation(n.id),30)}else toast(tz("Audio notes aren't available here. Type a note instead.","这里不能录语音备注，请改为文字笔记。"))},disabled:!has},"-",
     {label:"Marker",fn:()=>{markTab="marker";openInsp("marker")}},{label:"Sticker",fn:()=>{markTab="sticker";openInsp("marker")}},{label:"Illustration",fn:()=>{markTab="sticker";openInsp("marker")}},{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage(),disabled:!has},{label:"Equation",fn:()=>eqPop(),disabled:!has},"-",
     {label:"New Sheet",kbd:"Mod+Alt+N",fn:addSheet,disabled:d},{label:"New Sheet From Topic",fn:sheetFromTopic,disabled:!has||isRoot}]],
   ["Tools",[{label:"Map Shot",kbd:"Mod+Shift+P",fn:mapShot,disabled:d},{label:"Merge Xmind Files…",fn:mergeFiles,disabled:d},{label:"Create / Customize Style…",fn:()=>openInsp("map"),disabled:d},"-",{label:"Group Floating Topics into Zone",fn:addZone,disabled:noMap||!has||!isFloat(n)},{label:"Detach as Floating Topic",fn:detachSel,disabled:noMap||!has||isRoot||isFloat(n)||!!focusId},
     ...(ai?["-",{label:"AI at the Topic…",kbd:"Mod+J",fn:()=>{if(has)aiTopicMenu(n);else toast("Select a topic first.")},disabled:noMap},{label:"Ask AI…",kbd:"Mod+K",fn:openPalette},{label:"Create with AI…",fn:()=>{toggleHome(true);openGen()}},{label:"AI Conversation",fn:()=>openInsp("ai"),disabled:d}]:[])]],
   ["View",[{label:"Mind Map",fn:()=>setView("map"),disabled:d},{label:"Outliner",kbd:"Mod+Shift+O",fn:()=>setView("outline"),disabled:d},"-",{label:"Zoom In",kbd:"Mod+=",fn:()=>zoomBy(1.2),disabled:noMap},{label:"Zoom Out",kbd:"Mod+-",fn:()=>zoomBy(1/1.2),disabled:noMap},{label:"Actual Size",kbd:"Mod+0",fn:()=>$("zLbl").click(),disabled:noMap},{label:"Fit Map",fn:()=>fit(),disabled:noMap},"-",
     {label:"Show Branch Only",kbd:"Mod+;",fn:()=>{if(focusId)setFocus(null);else if(has)setFocus(n.id);else toast("Select a topic first.")},disabled:d},{label:"ZEN Mode",kbd:"Mod+Alt+F",fn:toggleZen,disabled:d},{label:"Gantt Chart",fn:NOTHERE(tz("The Gantt chart isn't available here. Export to-dos with File › Export › Excel (Task).","这里没有甘特图。可以用 文件 › 导出 › Excel（任务）导出待办事项。")),disabled:d},{label:"Pitch Mode",kbd:"Mod+Alt+P",fn:()=>startPresent("slides"),disabled:d},"-",
     {label:"Navigation Panel",fn:()=>setView(view==="outline"?"map":"outline"),disabled:d},{label:"Format Panel",kbd:"Mod+Alt+I",fn:()=>$("bInsp").click()},{label:"Toolbar",right:document.body.classList.contains("notool")?"":"✓",fn:()=>toggleBodyFlag("notool","notool")},{label:"Show Tab Bar",right:store.get("tabbar",true)?"✓":"",fn:()=>{store.set("tabbar",!store.get("tabbar",true));renderTabs()}},{label:"Hide Sheet Bar",right:document.body.classList.contains("nosheets")?"✓":"",fn:()=>toggleBodyFlag("nosheets","nosheets")}]],
   ["Help",[{label:"Keyboard Shortcuts",kbd:"Mod+Shift+/",fn:showHelp},{label:"Saving Back to Xmind",fn:showSaveHelp},{label:"Bring Your Xmind Data…",fn:()=>{store.set("bring",false);toggleHome(true)}}]]];}
$("bMore").onclick=()=>showMenu($("bMore"),MENUS().map(([g,items])=>({label:g,sub:items})));

/* the installed app on a Mac: the same menus in the system menu bar (no accelerators: the page keeps its own keys) */
var nativeOn=false,nativeSig="",nativeT=0;
function nativeTpl(){const conv=it=>{if(it==="-")return {type:"separator"};if(it.head)return null;const o={label:(window.__tr?window.__tr(it.label):it.label)+(it.right&&it.right!=="✓"?"  "+it.right:""),enabled:!it.disabled};if(it.right==="✓"){o.type="checkbox";o.checked=true}if(it.sub){o.submenu=it.sub.map(conv).filter(Boolean)}else o.click=()=>{try{it.fn()}catch{}};return o};
  return MENUS().map(([g,items])=>{const sub=items.map(conv).filter(Boolean);if(g==="Edit")sub.unshift({role:"undo"},{role:"redo"},{type:"separator"},{role:"cut"},{role:"copy"},{role:"paste"},{role:"selectAll"},{type:"separator"});return {label:window.__tr?window.__tr(g):g,submenu:(g==="Edit"?sub.filter((x,i)=>!(i>7&&[tr0("Undo"),tr0("Redo"),tr0("Cut"),tr0("Copy"),tr0("Paste")].includes(x.label))):sub).filter((x,i,a)=>!(x.type==="separator"&&(i===0||a[i-1].type==="separator")))}})}
function tr0(s){return window.__tr?window.__tr(s):s}
function syncNative(){if(!nativeOn)return;clearTimeout(nativeT);nativeT=setTimeout(()=>{try{const t=nativeTpl();const sig=JSON.stringify(t);if(sig===nativeSig)return;nativeSig=sig;desktop.Menu.setApplicationMenu(t).catch(()=>{nativeOn=false;document.body.classList.remove("nativemenu")})}catch{}},250)}
async function initNativeMenu(){try{if(!desktop?.Menu||!desktop.tray)return;const plat=await desktop.os?.platform?.().catch(()=>null);if(plat&&plat!=="darwin")return;if(!plat&&!/Mac/.test(navigator.platform||""))return;
  await desktop.Menu.setApplicationMenu(nativeTpl());nativeOn=true;document.body.classList.add("nativemenu");syncNative()}catch{nativeOn=false}}

/* ---------- keys: Cmd/Ctrl+J opens AI at the topic; suggestions take Enter / Esc ---------- */
addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("aimenu").hidden){e.preventDefault();e.stopImmediatePropagation();closeAiMenu();stage.focus();return}
  if(GEN){if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();GEN.ctl.abort()}else if(!inField(e.target)&&!(mod(e)&&["Equal","Minus","Digit0"].includes(e.code))){e.preventDefault();e.stopImmediatePropagation()}return}
  if(!$("gendlg").hidden||!$("tpls").hidden)return;
  if(mod(e)&&e.code==="Comma"){e.preventDefault();e.stopImmediatePropagation();showSettings();return}
  if(mod(e)&&e.shiftKey&&kc(e,"KeyN")&&!e.altKey&&$("home").hidden===false){e.preventDefault();e.stopImmediatePropagation();openTplSheet();return}
  if(GH){const t=e.target;if(t&&t.id==="ghin"){if(e.key==="Enter"){e.preventDefault();e.stopImmediatePropagation();ghostRetry(t.value)}else if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();ghostDiscard();stage.focus()}return}
    if(inField(t)&&t!==editor)return;
    if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();ghostDiscard();return}
    if(e.key==="Enter"){e.preventDefault();e.stopImmediatePropagation();if(!GH.busy)ghostKeep();return}
    if(mod(e)&&kc(e,"KeyZ")){e.preventDefault();e.stopImmediatePropagation();ghostDiscard();return}
    if(mod(e)&&(kc(e,"KeyK")||["Equal","Minus","Digit0"].includes(e.code)))return;
    if(e.key.length===1||["Tab","Backspace","Delete","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F2"].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();const b=$("ghbar");b.classList.remove("pulse");void b.offsetWidth;b.classList.add("pulse")}return}
  if(mod(e)&&kc(e,"KeyJ")&&!e.shiftKey&&!e.altKey){if(!$("home").hidden||!M||inField(e.target))return;e.preventDefault();e.stopImmediatePropagation();const n=primary();if(n)aiTopicMenu(n);else toast(tz("Select a topic first, or press "+K("Mod+K")+" to ask about the whole map.","请先选中一个主题，或按 "+K("Mod+K")+" 对整张导图提问。"))}
},true);

/* ---------- first-run samples (our own content): a welcome map plus two examples ---------- */
function sampleMaps(){const t=(s,kids=[],extra={})=>Object.assign(N(s,kids),extra);
  const trip=newMap(tz("Weekend Trip Plan","周末出游计划"),t(tz("Weekend Trip Plan","周末出游计划"),[
    t(tz("Where","去哪儿"),[t(tz("Lakeside town","湖边小镇")),t(tz("2 h by train","坐火车 2 小时"))]),
    t(tz("Budget","预算"),[t(tz("Tickets","车票")),t(tz("Room for two nights","住两晚")),t(tz("Food and coffee","吃饭和咖啡"))],{markers:["priority-1"]}),
    t(tz("Pack","要带的东西"),[t(tz("Rain jacket","雨衣"),[],{markers:["task-done"]}),t(tz("Charger","充电器"),[],{markers:["task-start"]}),t(tz("Camera","相机"),[],{markers:["task-start"]})]),
    t(tz("Day 1","第一天"),[t(tz("Morning walk by the lake","上午沿湖散步")),t(tz("Old street market","老街市集"))]),
    t(tz("Day 2","第二天"),[t(tz("Bike ride","骑自行车")),t(tz("Train home at 5 pm","下午 5 点坐车回家"))])]));
  trip.layout="right";trip.named=true;trip.theme="ocean";
  const launch=newMap(tz("Product Launch","产品发布"),t(tz("Product Launch","产品发布"),[
    t(tz("Goals","目标"),[t(tz("1,000 sign-ups","1000 个注册")),t(tz("Press mention","媒体报道"))]),
    t(tz("Team","团队"),[t(tz("Design","设计")),t(tz("Engineering","研发")),t(tz("Marketing","市场"))]),
    t(tz("Timeline","时间安排"),[t(tz("Beta","测试版")),t(tz("Launch day","发布日")),t(tz("Follow-up","后续跟进"))]),
    t(tz("Risks","风险"),[t(tz("Late features","功能延期")),t(tz("Server load","服务器压力"))],{labels:[tz("Watch","关注")]})]));
  launch.layout="org";launch.named=true;launch.theme="sunset";
  const now=Date.now();trip.updated=now-60000;launch.updated=now-120000;return [trip,launch]}
$("eNew").onclick=()=>quickNew();$("eTpl").onclick=()=>openTplSheet();
