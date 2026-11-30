from lib import *
s=load()
# ---- icons
s=rep(s," trash:'<path d=\"M4 7h16",""" home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 marker:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 13.5c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"/><circle cx="9" cy="9.8" r=".6" fill="currentColor"/><circle cx="15" cy="9.8" r=".6" fill="currentColor"/>',
 plusbox:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',zen:'<path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4"/><rect x="9" y="9" width="6" height="6" rx="1.5"/>',
 send:'<path d="M12 19V6M6.5 11.5L12 6l5.5 5.5"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
 trash:'<path d="M4 7h16""")
# ---- map-level keys kept in undo / history
s=rep(s,'const snap=()=>JSON.stringify({title:M.title,named:M.named,sheet:M.sheet,root:M.root,floats:M.floats||[],zones:M.zones||[],rels:M.rels,layout:M.layout,theme:M.theme,line:M.line,rainbow:M.rainbow,spacing:M.spacing});',
 'const MAPKEYS=["title","named","sheet","root","floats","zones","rels","layout","theme","line","rainbow","spacing","bg","pal","xm"];\nconst snapOf=m=>{const o={};for(const k of MAPKEYS)if(m[k]!==undefined)o[k]=m[k];o.floats=m.floats||[];o.zones=m.zones||[];return JSON.stringify(o)};\nconst snap=()=>snapOf(M);')
s=rep(s,'if(c)for(const k of ["title","named","sheet","root","floats","zones","rels","layout","theme","line","rainbow","spacing"]){if(k in c)M[k]=c[k];else delete M[k]}','if(c)for(const k of MAPKEYS){if(k in c)M[k]=c[k];else delete M[k]}')
s=rep(s,'const s=JSON.stringify({root:m.root,floats:m.floats||[],zones:m.zones||[],rels:m.rels,layout:m.layout,theme:m.theme,line:m.line,rainbow:m.rainbow,spacing:m.spacing,title:m.title,named:m.named});if(last&&last.s===s)return;','const s=snapOf(m);if(last&&last.s===s)return;')
s=rep(s,'function restore(s){const o=JSON.parse(s);const c=cleanMap({...M,...o,id:M.id,images:M.images});','function restore(s){const o=JSON.parse(s);const base={...M};for(const k of MAPKEYS)delete base[k];const c=cleanMap({...base,...o,id:M.id,images:M.images});')
# draw -> status
s=rep(s,'function draw(){if(!M){vp.innerHTML="";return}vp.innerHTML=renderSVG(false);applyV()}','function draw(){if(!M){vp.innerHTML="";updateStatus();return}vp.innerHTML=renderSVG(false);applyV();updateStatus()}\nfunction updateStatus(){const t=$("tcount");const s=M?`Topics: ${sel.size} / ${countAll(M)}`:"";if(t.textContent!==s)t.textContent=s;const tb=!M||view!=="map";for(const id of ["bSib","bChild","bRel","bSum","bBound","bMark","bIns"])$(id).disabled=tb&&!(M&&view==="outline"&&(id==="bMark"||id==="bIns"))}')
# selection closes popover
s=rep(s,'function setSel(id,add=false){selObj=null;','function setSel(id,add=false){if(typeof closePop==="function"&&popFor&&popFor!==id)closePop();selObj=null;')
# ---- commands added
s=rep(s,'/* copy / paste style (Xmind: Option+Cmd+C / Option+Cmd+V) */','''/* Xmind: Delete Single Topic keeps the subtopics and moves them up one level */
function deleteSingle(){const ns=[...sel].map(i=>BY.get(i)).filter(n=>n&&n!==M.root&&n.id!==focusId);if(!ns.length)return toast("Select a topic that isn't the central topic.");let keep=null;
  commit(()=>{for(const n of ns){const p=P.get(n.id);const kids=n.children.splice(0);if(p){const i=p.children.indexOf(n);removeChild(p,i);kids.forEach((c,j)=>{if(p===M.root&&n.side)c.side=n.side;insertChild(p,c,i+j)});keep=keep||kids[0]||p}else{const g=G.get(n.id);M.floats=(M.floats||[]).filter(f=>f!==n);kids.forEach((c,j)=>{c.fx=(n.fx??g?.x??0)+j*30;c.fy=(n.fy??0)+j*50;M.floats.push(c)});keep=keep||kids[0]}reindex()}dropRelsFor(new Set(ns.map(n=>n.id)))});setSel(keep?.id||LROOT.id)}
function foldAllSub(){const ns=sel.size?[...sel].map(i=>BY.get(i)).filter(Boolean):[LROOT];let any=false;for(const n of ns)walk(n,(x,d)=>{if(d>0&&x.children.length&&!x.collapsed)any=true});if(!any&&!ns.some(n=>{let c=false;walk(n,x=>{if(x.collapsed)c=true});return c}))return;
  commit(()=>ns.forEach(n=>walk(n,(x,d)=>{if(any){if(d>0&&x.children.length)x.collapsed=true}else delete x.collapsed})))}
function resetStyle(){const ns=[...sel].map(i=>BY.get(i)).filter(Boolean);if(!ns.length)return;commit(()=>ns.forEach(n=>{for(const k of STYLE_KEYS)delete n[k]}))}
function gotoCentral(){if(!M)return;if(view!=="map")setView("map");setSel(LROOT.id);centerOn(LROOT.id)}
function quickStyle(k){const ns=[...sel].map(i=>BY.get(i)).filter(Boolean);if(!ns.length)return toast("Select a topic first.");commit(()=>ns.forEach(n=>{for(const x of ["fill","bold","italic","strike","tc"])delete n[x];if(k==="vi"){n.fill="#feff00";n.bold=true}else if(k==="im"){n.fill="#00eeff";n.bold=true}else if(k==="co"){n.italic=true;n.strike=true}}))}
function moveLevel(dir){const n=primary();const p=n&&P.get(n.id);if(!p)return;if(dir>0){const i=p.children.indexOf(n);const prev=p.children[i-1];if(!prev)return;commit(()=>{removeChild(p,i);delete n.side;delete prev.collapsed;insertChild(prev,n,prev.children.length)})}else{const gp=P.get(p.id);if(!gp)return;commit(()=>{removeChild(p,p.children.indexOf(n));if(gp===M.root&&p.side)n.side=p.side;insertChild(gp,n,gp.children.indexOf(p)+1)})}ensureVisible(n.id)}
/* copy / paste style (Xmind: Option+Cmd+C / Option+Cmd+V) */''')
s=rep(s,'const STYLE_KEYS=["color","fill","shape","bold","italic","size"];','const STYLE_KEYS=["color","fill","shape","bold","italic","size","strike","tc"];')
# relationship start works with link-to-topic picking too
s=rep(s,'function cancelModes(){relFrom=null;stage.classList.remove("relmode");$("modehint").hidden=true}','let linkFrom=null;\nfunction startTopicLink(){const n=primary();if(!n)return toast("Select the topic that should carry the link.");cancelModes();linkFrom=n.id;stage.classList.add("relmode");$("modetext").textContent="Click the topic to link to";$("modehint").hidden=false}\nfunction cancelModes(){relFrom=null;linkFrom=null;stage.classList.remove("relmode");$("modehint").hidden=true}')
s=rep(s,'if(nd){const id=nd.dataset.id;if(relFrom){endRel(id);return}','if(nd){const id=nd.dataset.id;if(linkFrom){const f=linkFrom;cancelModes();if(id!==f)setProp("link","xmind:#"+id,[f]);setSel(f);toast("Linked. Click the link icon on the topic to jump there.");return}if(relFrom){endRel(id);return}')
s=rep(s,'if(relFrom){cancelModes();return}\n  if(e.shiftKey){ptr={t:"marq"','if(relFrom||linkFrom){cancelModes();return}\n  if(popFor)closePop();\n  if(e.shiftKey){ptr={t:"marq"')
s=rep(s,'if(e.target.closest(".ico-note")){setSel(id);openInsp("topic");setTimeout(()=>$("fnote")?.focus(),30);return}','if(e.target.closest(".ico-note")){setSel(id);fieldPop("note",id);return}')
s=rep(s,'function openLink(u){if(','function openLink(u){const tm=/^xmind:#([\\w-]{1,64})$/.exec(String(u||""));if(tm){const t=BY.get(tm[1]);if(!t)return toast("The linked topic no longer exists.");let x=P.get(t.id);let opened=false;while(x){if(x.collapsed){delete x.collapsed;opened=true}x=P.get(x.id)}if(focusId&&!isAnc(BY.get(focusId),t)){focusId=null;renderCrumbs();opened=true}if(opened){layout();scheduleSave()}setSel(t.id);centerOn(t.id);return}if(')
s=rep(s,'if(ob&&ob.dataset.obj==="zone"){openInsp("topic");setTimeout','if(ob&&ob.dataset.obj==="zone"){openInsp("style");setTimeout')
s=rep(s,'if(o.t==="bound"){openInsp("topic");setTimeout','if(o.t==="bound"){openInsp("style");setTimeout')
# ---- keyboard
kb=r'''document.addEventListener("keydown",e=>{
  if(!$("pal").hidden)return;
  if(!$("sheet").hidden&&e.key==="Escape"){$("sheet").hidden=true;return}
  if(!$("menu").hidden&&e.key==="Escape"){closeMenu();return}
  if(pitching){pitchKey(e);return}
  if(presenting){if(["ArrowRight","ArrowDown"," ","PageDown","Enter"].includes(e.key)){e.preventDefault();presentGo(1)}else if(["ArrowLeft","ArrowUp","PageUp","Backspace"].includes(e.key)){e.preventDefault();presentGo(-1)}else if(e.key==="Escape"||e.key==="q"||e.key==="Q"){e.preventDefault();stopPresent()}return}
  const k=e.key,m=mod(e);
  if(!$("home").hidden){if(k==="Escape"&&M){e.preventDefault();toggleHome(false);return}if(!(m&&(kc(e,"KeyO")||kc(e,"KeyN")||kc(e,"KeyK"))))return}
  // global shortcuts (work everywhere)
  if(m&&kc(e,"KeyK")&&!e.shiftKey&&!e.altKey){e.preventDefault();openPalette();return}
  if(m&&e.altKey&&kc(e,"KeyI")){e.preventDefault();toggleInsp();return}
  if(m&&e.shiftKey&&kc(e,"KeyO")){e.preventDefault();setView(view==="map"?"outline":"map");return}
  if(m&&e.altKey&&kc(e,"KeyP")){e.preventDefault();startPresent();return}
  if(m&&e.shiftKey&&kc(e,"KeyP")){e.preventDefault();mapShot();return}
  if(k==="F7"){e.preventDefault();mapShot();return}
  if(m&&e.altKey&&kc(e,"KeyF")){e.preventDefault();toggleZen();return}
  if(m&&e.altKey&&kc(e,"KeyN")){e.preventDefault();addSheet();return}
  if(m&&kc(e,"KeyS")){e.preventDefault();if(editing)finishEdit();if(e.shiftKey)doExport("xmind");else saveOriginal();return}
  if(m&&kc(e,"KeyO")&&!e.shiftKey){e.preventDefault();$("bImport").click();return}
  if(m&&kc(e,"KeyN")&&!e.shiftKey&&!e.altKey&&!inField(e.target)){e.preventDefault();newBlankMap();return}
  if(m&&kc(e,"KeyP")&&!e.shiftKey&&!e.altKey){e.preventDefault();doExport("pdf");return}
  if(m&&e.shiftKey&&kc(e,"Slash")){e.preventDefault();showHelp();return}
  if(m&&kc(e,"KeyF")&&!e.shiftKey&&!e.altKey&&view==="map"){e.preventDefault();openFind();return}
  if(k==="Escape"&&popFor&&!e.isComposing){e.preventDefault();closePop();return}
  if(inField(e.target))return;
  if(!M)return;
  if(view!=="map")return;
  if(e.isComposing)return;
  if(k==="Escape"){if(relFrom||linkFrom)return cancelModes();if(!$("find").hidden)return closeFind();if(focusId){setFocus(null);return}if(sel.size||selObj){sel=new Set();selId=null;selObj=null;draw();renderInsp()}return}
  if(m&&e.altKey&&kc(e,"KeyC")){e.preventDefault();copyStyle();return}
  if(m&&e.altKey&&kc(e,"KeyV")){e.preventDefault();pasteStyle();return}
  if(m&&e.altKey&&kc(e,"Digit0")){e.preventDefault();resetStyle();return}
  if(m&&e.shiftKey&&kc(e,"KeyI")){e.preventDefault();if(primary())pickImage();return}
  if(k==="F6"){e.preventDefault();if(e.shiftKey){const f=focusId&&BY.get(focusId);const p=f&&P.get(f.id);setFocus(p&&p!==M.root?p.id:null)}else{const n=primary();if(n&&n!==M.root)setFocus(n.id)}return}
  if(e.altKey&&k==="Enter"&&!m){e.preventDefault();if(primary())fieldPop("callout");return}
  if(m&&(k==="z"||k==="Z")){e.preventDefault();e.shiftKey?redo():undo();return}
  if(m&&(k==="y")){e.preventDefault();redo();return}
  if(m&&(k==="0")&&!e.altKey){e.preventDefault();const r=stage.getBoundingClientRect();zoomAt(1,r.width/2,r.height/2);return}
  if(m&&(k==="="||k==="+")){e.preventDefault();zoomBy(1.2);return}
  if(m&&(k==="-"||k==="_")){e.preventDefault();zoomBy(1/1.2);return}
  if(m&&!e.altKey&&!e.shiftKey&&/^Digit[1-7]$/.test(e.code||"Digit"+e.key)){e.preventDefault();toggleMarker("priority-"+(e.code||"Digit"+e.key).slice(5));return}
  if(m&&kc(e,"Slash")&&e.altKey){e.preventDefault();foldAllSub();return}
  if(m&&kc(e,"Slash")){e.preventDefault();toggleCollapse();return}
  if(m&&e.shiftKey&&kc(e,"KeyR")){e.preventDefault();startRel();return}
  if(m&&e.shiftKey&&kc(e,"KeyL")){e.preventDefault();if(primary())fieldPop("label");return}
  if(m&&e.shiftKey&&kc(e,"KeyB")){e.preventDefault();addBoundary();return}
  if(m&&kc(e,"BracketRight")){e.preventDefault();addSummary();return}
  if(m&&e.shiftKey&&kc(e,"KeyN")){e.preventDefault();if(primary())fieldPop("note");return}
  if(m&&e.shiftKey&&kc(e,"KeyK")){e.preventDefault();if(primary())fieldPop("link");return}
  if(m&&kc(e,"Semicolon")){e.preventDefault();const n=primary();setFocus(focusId&&(!n||n.id===focusId)?null:n?.id||null);return}
  if(m&&kc(e,"KeyR")&&!e.shiftKey&&!e.altKey){e.preventDefault();gotoCentral();return}
  if(m&&kc(e,"KeyD")){e.preventDefault();duplicate();return}
  if(m&&kc(e,"KeyB")&&!e.shiftKey){e.preventDefault();const n=primary();if(n)setProp("bold",!(n.bold??(DEPTH.get(n.id)===0)));return}
  if(m&&kc(e,"KeyI")&&!e.altKey){e.preventDefault();const n=primary();if(n)setProp("italic",!n.italic);return}
  if(m&&kc(e,"KeyA")){e.preventDefault();sel=new Set([...G.keys()]);selId=LROOT.id;draw();renderInsp();return}
  if(m&&e.key==="Enter"){e.preventDefault();insertParent();return}
  if(m&&(k==="Backspace"||k==="Delete")){e.preventDefault();deleteSingle();return}
  if(k==="Tab"){e.preventDefault();if(!e.shiftKey)addChild();return}
  if(k==="Enter"){e.preventDefault();if(selObj){if(selObj.t!=="bound")startEditObj(selObj);return}e.shiftKey?addSibling(true):addSibling();return}
  if(k==="F2"||k===" "){e.preventDefault();if(selObj&&selObj.t!=="bound")return startEditObj(selObj);const n=primary();if(n)startEdit(n.id);else setSel(LROOT.id);return}
  if(k==="Delete"||k==="Backspace"){e.preventDefault();deleteSel();return}
  if(e.altKey&&(k==="ArrowUp"||k==="ArrowDown")){e.preventDefault();moveSibling(k==="ArrowUp"?-1:1);return}
  if(k.startsWith("Arrow")&&!m){e.preventDefault();navigate(k.slice(5).toLowerCase());return}
  if(k==="Home"){e.preventDefault();gotoCentral();return}
  if(k.length===1&&!m&&!e.altKey&&primary()){e.preventDefault();startEdit(selId,{text:k});return}
});
'''
s=between(s,'document.addEventListener("keydown",e=>{\n  if(!$("sheet").hidden&&e.key==="Escape")','/* clipboard */',kb)
s=rep(s,'const m={Slash:["/","?"],Period:["."," >"],BracketRight:["]","}"]}[c];','const m={Slash:["/","?"],Period:["."," >"],BracketRight:["]","}"],Semicolon:[";",":"]}[c];')
# clipboard helpers for the Edit menu
s=rep(s,'async function setImageFromFile(n,file){','''function menuCopy(cut){if(!M||view!=="map")return;const tops=topSel().filter(n=>!cut||n!==M.root);if(!tops.length)return toast("Select a topic first.");const text=tops.map(n=>plain(n)).join("");clip={text:text.trim(),nodes:tops.map(n=>JSON.parse(JSON.stringify(n))),images:M.images};try{navigator.clipboard?.writeText(text).catch(()=>{})}catch{}if(cut)deleteSel();else toast(tops.length>1?`Copied ${tops.length} topics`:"Copied")}
function menuPaste(){if(!M||view!=="map")return;if(!clip)return toast("Press "+K("Mod+V")+" to paste from the clipboard.");const p=primary()||LROOT;if(clip.images&&clip.images!==M.images){M.images=M.images||{};Object.assign(M.images,clip.images)}const nodes=clip.nodes.map(n=>cleanMap({root:cloneTree(n),images:M.images})?.root).filter(Boolean);if(!nodes.length)return;commit(()=>{delete p.collapsed;for(const n of nodes){delete n.side;delete n.fx;delete n.fy;insertChild(p,n,p.children.length)}});setSel(nodes[0].id);ensureVisible(nodes[0].id);toast(`Pasted ${nodes.reduce((a,n)=>a+countNodes(n),0)} topics`)}
async function setImageFromFile(n,file){''')
# ---- find & replace
s=rep(s,'$("findn").onclick=()=>findStep(1);$("findp").onclick=()=>findStep(-1);$("findx").onclick=closeFind;$("bFind").onclick=()=>view==="map"?openFind():null;','''$("findn").onclick=()=>findStep(1);$("findp").onclick=()=>findStep(-1);$("findx").onclick=closeFind;
$("findr").onclick=()=>{$("replrow").hidden=!$("replrow").hidden;if(!$("replrow").hidden)$("replq").focus()};
function replaceIn(ids){const q=$("findq").value.trim();if(!q)return 0;const re=new RegExp(q.replace(/[.*+?^${}()|[\\]\\\\]/g,"\\\\$&"),"gi");const to=$("replq").value;let k=0;const ns=ids.map(i=>BY.get(i)).filter(n=>n&&re.test(n.text||""));if(!ns.length)return 0;commit(()=>ns.forEach(n=>{n.text=(n.text||"").replace(re,()=>to);k++}));return k}
$("repl1").onclick=()=>{if(!hitList.length)return;if(!hitCur)findStep(1);const k=replaceIn([hitCur]);runFind();if(hitList.length)findStep(1);if(!k)toast("Nothing to replace in this topic's text.")};
$("replall").onclick=()=>{const k=replaceIn(hitList.slice());runFind();toast(k?`Replaced in ${k} topics`:"No topic text matches.",k?"Undo":null,k?undo:null)};
$("replq").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("repl1").click()}else if(e.key==="Escape"){e.preventDefault();closeFind()}});''')
# ---- presentation: Pitch button chooses slides or map tour
s=rep(s,'$("pPrev").onclick=()=>presentGo(-1);$("pNext").onclick=()=>presentGo(1);$("pExit").onclick=stopPresent;$("bPresent").onclick=startPresent;','$("pPrev").onclick=()=>presentGo(-1);$("pNext").onclick=()=>presentGo(1);$("pExit").onclick=stopPresent;$("bPresent").onclick=()=>startPresent();')
s=rep(s,'function startPresent(){if(!M)return;if(view!=="map")setView("map");finishEdit();presenting=','function startPresent(mode){if(!M)return;if(view!=="map")setView("map");finishEdit();closePop();if((mode||store.get("pmode","slides"))==="slides")return startPitch();presenting=')
# ---- toolbar
tb=r'''/* ---------- toolbar ---------- */
$("bUndo").onclick=undo;$("bRedo").onclick=redo;$("bChild").onclick=addChild;$("bSib").onclick=()=>addSibling();$("bRel").onclick=startRel;$("bSum").onclick=addSummary;$("bBound").onclick=addBoundary;
$("bMark").onclick=()=>{if(!inspHidden()&&insTab==="marker")toggleInsp(false);else openInsp("marker")};
$("bIns").onclick=()=>showMenu($("bIns"),insertItems(true));
$("bZen").onclick=()=>toggleZen();$("zenx").onclick=()=>toggleZen();
$("bAI").onclick=()=>{if(!inspHidden()&&insTab==="ai")toggleInsp(false);else{openInsp("ai");setTimeout(()=>$("askin")?.focus(),30)}};
$("bView").onclick=()=>setView(view==="map"?"outline":"map");
$("tcount").onclick=()=>{if(!M)return;let words=0,chars=0,notes=0;walkAll(M,n=>{const t=n.text||"";words+=(t.match(/[⺀-鿿가-힯]|[^\s⺀-鿿가-힯]+/g)||[]).length;chars+=t.length;if(n.note)notes++});toast(`${countAll(M)} topics · ${words} words · ${chars} characters · ${notes} notes · ${(M.rels||[]).length} relationships`)};
$("zIn").onclick=()=>zoomBy(1.2);$("zOut").onclick=()=>zoomBy(1/1.2);$("zFit").onclick=()=>fit();$("zLbl").onclick=()=>{const r=stage.getBoundingClientRect();zoomAt(1,r.width/2,r.height/2)};
$("mtitle").addEventListener("change",()=>{if(!M)return;const v=$("mtitle").value.trim()||tz("Untitled","未命名");commit(()=>{M.title=v;M.named=true;if(M.src?.group){for(const x of groupMaps(M.src.group)){x.src.name=safeName(v)+".xmind";if(x!==M)DB.put(x)}}else if(M.src)M.src.name=safeName(v)+"."+M.src.fmt});renderList()});
$("mtitle").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("mtitle").blur();stage.focus()}});
function setView(v){if(!M)return;finishEdit();closePop();view=v;$("bView").textContent=v==="map"?"Outliner":"Mindmap";$("stage").hidden=v!=="map";$("outline").hidden=v!=="outline";store.set("view",v);updateStatus();
  if(v==="outline"){renderOutline();setTimeout(()=>{const id=selId||LROOT.id;focusRow(id)},20)}else{relayout();if(selId)ensureVisible(selId);stage.focus()}}
/* Home: Xmind's launch window (Recents, Templates, Create with AI, Open Local File) */
let homeTab="recents";
function toggleHome(show,tab){const h=$("home");if(show==null)show=h.hidden;if(tab)homeTab=tab;if(homeTab==="ai"&&!aiOK)homeTab="recents";h.hidden=!show;if(show){finishEdit();closePop();renderHome()}else if(M&&view==="map"){stage.focus({preventScroll:true});queueMicrotask(arm)}}
function renderHome(){document.querySelectorAll(".hn").forEach(b=>b.classList.toggle("on",b.dataset.h===homeTab));$("htitle").textContent={recents:"Recents",templates:"Templates",ai:"Create with AI"}[homeTab];
  $("maplist").hidden=homeTab!=="recents";$("htpl").hidden=homeTab!=="templates";$("hai").hidden=homeTab!=="ai";$("mapq").parentElement.hidden=homeTab!=="recents";$("hbring").hidden=homeTab!=="recents"||store.get("bring",false);
  $("hstart").checked=store.get("startup",true);$("homex").hidden=!M;$("hnai").hidden=!aiOK;if(homeTab==="templates")renderTpl();if(homeTab==="ai")setTimeout(()=>$("haiin").focus(),30);renderList()}
document.querySelectorAll(".hn").forEach(b=>b.onclick=()=>{homeTab=b.dataset.h;renderHome()});
$("homex").onclick=()=>toggleHome(false);$("home").addEventListener("pointerdown",e=>{if(e.target.id==="home"&&M)toggleHome(false)});
$("hstart").onchange=()=>store.set("startup",$("hstart").checked);
$("hbskip").onclick=()=>{store.set("bring",true);renderHome()};$("hbopen").onclick=()=>{store.set("bring",true);$("bImport").click();renderHome()};
function toggleSide(force){toggleHome(force)}
function inspHidden(){return $("insp").hidden}
function toggleInsp(force){const nar=matchMedia("(max-width:820px)").matches;const hide=force!=null?!force:!$("insp").hidden;$("insp").hidden=hide;if(!nar)store.set("insp",!hide);if(!hide)renderInsp();syncPanelBtns();setTimeout(()=>{if(M&&view==="map")applyV()},0)}
function syncPanelBtns(){const open=!inspHidden();$("bInsp").classList.toggle("on",open&&["style","pitch","map"].includes(insTab));$("bMark").classList.toggle("on",open&&insTab==="marker");$("bAI").classList.toggle("on",open&&insTab==="ai")}
function toggleZen(){const z=!document.body.classList.contains("zen");document.body.classList.toggle("zen",z);$("zenbar").hidden=!z;if(z)toast("ZEN Mode. Press "+K("Mod+Alt+F")+" or Exit ZEN to leave.");setTimeout(applyV,0)}
function mapShot(){if(!M)return;doExport("png");}
$("bSide").onclick=()=>toggleHome(true,"recents");$("bInsp").onclick=()=>{if(!inspHidden()&&["style","pitch","map"].includes(insTab))toggleInsp(false);else openInsp(["style","pitch","map"].includes(insTab)?insTab:"style")};$("inspx").onclick=()=>toggleInsp(false);

'''
s=between(s,'/* ---------- toolbar ---------- */','/* ---------- menus, toast, sheet ---------- */',tb)
# ---- menus with submenus
s=rep(s,'b.disabled=!!it.disabled;b.onclick=()=>{closeMenu();it.fn()};m.append(b)}','b.disabled=!!it.disabled;if(it.sub)b.insertAdjacentHTML("beforeend",`<span class="r">›</span>`);b.onclick=()=>{if(it.sub){const at2={x:parseFloat(m.style.left)||0,y:parseFloat(m.style.top)||0};showMenu(at2,[{label:"‹ "+(window.__tr?window.__tr(it.label):it.label),raw:true,fn:()=>showMenu(at2,items),keep:true},"-",...it.sub]);return}if(!it.keep)closeMenu();it.fn()};m.append(b)}')
s=rep(s,'b.innerHTML=`<span>${esc(it.label)}</span>${it.kbd?`<kbd>${esc(it.kbd)}</kbd>`:""}','b.innerHTML=`<span${it.raw?" data-no-i18n":""}>${esc(it.label)}</span>${it.kbd?`<kbd>${esc(K(it.kbd))}</kbd>`:""}')
s=rep(s,'if(at instanceof Element){const r=at.getBoundingClientRect();x=r.right-m.offsetWidth;y=r.bottom+4;if(x<8)x=r.left}','if(at instanceof Element){const r=at.getBoundingClientRect();x=at.classList.contains("mb")||at.id==="bMore"?r.left:r.right-m.offsetWidth;y=r.bottom+4;if(x<8)x=r.left}')
s=rep(s,'const K=s=>isMac?s.replace(/Mod/g,"⌘").replace(/Shift\\+/g,"⇧").replace(/Alt\\+/g,"⌥").replace(/\\+/g,""):s.replace(/Mod/g,"Ctrl");','const K=s=>isMac?s.replace(/Mod/g,"⌘").replace(/Shift\\+/g,"⇧").replace(/Alt\\+/g,"⌥").replace(/Enter/g,"↵").replace(/Backspace/g,"⌫").replace(/Tab/g,"⇥").replace(/\\+(?=.)/g,""):s.replace(/Mod/g,"Ctrl");')
save(s)
