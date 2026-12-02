# Re-check 2026-12-02 (independent re-check against the real Xmind screenshots and Xmind's own shortcut table).
import lib
s=lib.load();rep=lib.rep

# 1 (P1) Ask Claude shortcut: owner rule "every shortcut of the original keeps its meaning; Ask Claude gets a free key,
#   first candidate Shift+Cmd+Y / Ctrl+Shift+Y". Xmind's shortcut table has no Shift+Cmd+Y; Cmd+J is not Xmind's but
#   Ctrl+J is the browser's Downloads on Windows, so the chat moves to Shift+Cmd+Y in every label and handler.
s=rep(s,'if(m&&!e.shiftKey&&!e.altKey&&c==="KeyJ"&&$("home").hidden&&M)return go(toggleChat);',
        'if(m&&e.shiftKey&&!e.altKey&&c==="KeyY"&&$("home").hidden&&M)return go(toggleChat);')
s=rep(s,'["AI chat about this map","Mod+J"]','["AI chat about this map","Mod+Shift+Y"]')
s=rep(s,'{label:"AI Chat",kbd:"Mod+J",fn:toggleChat','{label:"AI Chat",kbd:"Mod+Shift+Y",fn:toggleChat')
s=rep(s,'${K("Mod+J")} opens AI Chat','${K("Mod+Shift+Y")} opens AI Chat',count=2)
s=rep(s,'${K("Mod+J")} 打开 AI 聊天','${K("Mod+Shift+Y")} 打开 AI 聊天',count=2)
s=rep(s,'title="AI Chat about this map (Cmd+J)"','title="AI Chat about this map (Shift+Cmd+Y)"')
s=rep(s,'<button id="aidot" title="AI (Cmd+J)"','<button id="aidot" title="AI (Shift+Cmd+Y)"')
s=rep(s,'tz("AI: Grow Ideas on a topic, ⌘J to chat","AI：主题上的扩展想法，⌘J 聊天")','tz("AI: Grow Ideas on a topic, ⇧⌘Y to chat","AI：主题上的扩展想法，⇧⌘Y 聊天")')
s=rep(s,'/* ---------- keys: Cmd/Ctrl+J opens AI at the topic;','/* ---------- keys: Shift+Cmd/Ctrl+Y opens AI chat;')
s=rep(s,'selection (Cmd/Ctrl+J) */','selection (Shift+Cmd/Ctrl+Y) */')

# 2 (P1) Shift+Arrow extends the selection (Xmind: selectionNavigate*WithShift). It used to move the selection.
s=rep(s,'if(k.startsWith("Arrow")&&!m){e.preventDefault();navigate(k.slice(5).toLowerCase());return}',
        'if(k.startsWith("Arrow")&&!m){e.preventDefault();navigate(k.slice(5).toLowerCase(),e.shiftKey);return}')
s=rep(s,'function navigate(dir){const n=primary();','function navigate(dir,ext){const n=primary();')
s=rep(s,'  function go(id){setSel(id);ensureVisible(id)}}',
        '  function go(id){if(ext&&sel.size){sel.add(id);selId=id;selObj=null;draw();renderInsp();ensureVisible(id)}else{setSel(id);ensureVisible(id)}}}')

# 3 (P1) Menu shortcuts while a topic's text is being edited (Cmd+S, Shift+Cmd+S, Cmd+O, Cmd+P, Shift+Cmd+M, Cmd+Alt+N,
#   Cmd+Alt+F, Cmd+F, Shift+Cmd+Y ...): the inline editor swallowed them, so Cmd+S did nothing (and the browser could show
#   its own Save Page dialog). Xmind commits the text and runs the command. Text-editing keys stay in the editor.
s=rep(s,'addEventListener("keydown",e=>{if(editor.classList.contains("armed")){if(e.isComposing||e.key==="Process"||e.keyCode===229)beginFromArm();return}e.stopPropagation();',
        'addEventListener("keydown",e=>{if(editor.classList.contains("armed")){if(e.isComposing||e.key==="Process"||e.keyCode===229)beginFromArm();return}'
        'if((e.metaKey||e.ctrlKey)&&!e.isComposing&&e.keyCode!==229&&!["KeyA","KeyC","KeyV","KeyX","KeyZ","KeyY","KeyB","KeyI","KeyU","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Backspace","Delete","Enter","Home","End","ShiftLeft","ShiftRight","AltLeft","AltRight","MetaLeft","MetaRight","ControlLeft","ControlRight"].includes(e.code)){finishEdit();return}'
        'e.stopPropagation();')
s=rep(s,'if(m&&e.shiftKey&&!e.altKey&&c==="KeyM"&&$("home").hidden&&M&&!editing)return go(()=>setView(view==="map"?"outline":"map"));',
        'if(m&&e.shiftKey&&!e.altKey&&c==="KeyM"&&$("home").hidden&&M)return go(()=>{if(editing)finishEdit();setView(view==="map"?"outline":"map")});')

# 4 (P2) Quick New: Xmind opens the default map with the central topic selected, not in text editing.
s=rep(s,'if(view!=="map")setView("map");setSel(m.root.id);startEdit(m.root.id)}','if(view!=="map")setView("map");setSel(m.root.id)}')

# 5 (P2, default view) Balanced map runs clockwise like Xmind: right side top-down, left side bottom-up
#   (Main Topic 4 top-left, 3 bottom-left). Keyboard Up/Down, Alt+Up/Down and drag-reorder follow what is on screen.
s=rep(s,'    side(right,1);side(left,-1);','    side(right,1);side(L==="map"?left.slice().reverse():left,-1);')
s=rep(s,'const vert=g.dir!=="d";const step=vert?(dir==="up"?-1:dir==="down"?1:0):(dir==="left"?-1:dir==="right"?1:0);',
        'const vert=g.dir!=="d";let step=vert?(dir==="up"?-1:dir==="down"?1:0):(dir==="left"?-1:dir==="right"?1:0);if(vert&&p===LROOT&&LROOT===M.root&&M.layout==="map"&&g.dir==="l")step=-step;')
s=rep(s,'function moveSibling(dir){const n=primary();const p=n&&P.get(n.id);if(!p)return;const i=p.children.indexOf(n),j=i+dir;',
        'function moveSibling(dir){const n=primary();const p=n&&P.get(n.id);if(!p)return;const i=p.children.indexOf(n);let j=i+dir;'
        'if(p===M.root&&LROOT===M.root&&M.layout==="map"){freezeSides();const sd=n.side||"right";const st=sd==="left"?-dir:dir;j=i+st;while(j>=0&&j<p.children.length&&(p.children[j].side||"right")!==sd)j+=st}')
s=rep(s,'    if(t.zone==="child"){parent=tg;idx=tg.children.length;delete tg.collapsed}else{parent=P.get(tg.id);idx=parent.children.indexOf(tg)+(t.zone==="after"?1:0)}\n    for(const n of d.nodes)',
        '    if(t.zone==="child"){parent=tg;idx=tg.children.length;delete tg.collapsed}else{parent=P.get(tg.id);const flip=parent===M.root&&LROOT===M.root&&M.layout==="map"&&t.g.dir==="l";idx=parent.children.indexOf(tg)+((t.zone==="after")!==flip?1:0)}\n    for(const n of d.nodes)')
s=rep(s,'for(let i=0;i<R.children.length;i++){const c=R.children[i];const side=c.side||(i<half?"right":"left");const g=G.get(c.id);if(side===t.side&&g&&g.y+g.h/2>t.y){idx=i;break}}',
        'for(let i=0;i<R.children.length;i++){const c=R.children[i];const side=c.side||(i<half?"right":"left");const g=G.get(c.id);if(side===t.side&&g&&(t.side==="left"?g.y+g.h/2<t.y:g.y+g.h/2>t.y)){idx=i;break}}')
# 5b (P1) The floating toolbar above a selected topic covered the neighbouring topic (select Main Topic 2 and Main Topic 1
#   disappears; clicking where it was started Relationship mode). Now it goes above, else below, and hides when both would
#   cover another topic (the same commands stay in the context menu, the toolbar and the panel).
s=rep(s,'let x=(g.x+g.w/2)*V.k+V.x-tw/2,y=g.y*V.k+V.y-th-10-(g.co?g.coH*V.k:0);if(y<6)y=(g.y+g.h)*V.k+V.y+28;t.style.left=clamp(x,6,Math.max(6,r.width-tw-6))+"px";t.style.top=y+"px";',
        'let x=(g.x+g.w/2)*V.k+V.x-tw/2,y=g.y*V.k+V.y-th-10-(g.co?g.coH*V.k:0);const lx=clamp(x,6,Math.max(6,r.width-tw-6));'
        'const ovl=yy=>{const a0=(lx-V.x)/V.k,b0=(yy-V.y)/V.k,a1=a0+tw/V.k,b1=b0+th/V.k;for(const [id,o] of G){if(id===n.id)continue;if(o.x<a1&&o.x+o.w>a0&&o.y<b1&&o.y+o.h>b0)return true}return false};'
        'const yb=(g.y+g.h)*V.k+V.y+28;if(y<6||ovl(y))y=(yb+th<r.height-4&&!ovl(yb))?yb:(y>=6&&!ovl(y)?y:null);'
        'if(y==null)t.hidden=true;else{t.style.left=lx+"px";t.style.top=y+"px"}')

# 5c (P1) Shift+Cmd+, is Xmind's "Decrease Font Size"; the Settings handler (Cmd+,) caught it first and opened Settings.
s=rep(s,'if(mod(e)&&e.code==="Comma"){e.preventDefault();e.stopImmediatePropagation();showSettings();return}',
        'if(mod(e)&&e.code==="Comma"&&!e.shiftKey&&!e.altKey){e.preventDefault();e.stopImmediatePropagation();showSettings();return}')

# 5d (P1) Export clipped boundaries: the map's bounding box ignored boundary frames and their title tab, so a boundary
#   on the outermost branch lost its title in PNG/JPEG/SVG/PDF exports (and fit-to-window cut it off).
s=rep(s,'  for(const zb of ZONEG.values())add(zb.x,zb.y,zb.w,zb.h);\n',
        '  for(const g of G.values()){const nd=g.n;if(nd.collapsed)continue;for(const bd of nd.bounds||[]){const bb=rangeBox(nd,bd.s,bd.e);if(bb)add(bb.x-12,bb.y-12-(bd.label?30:0),bb.w+24,bb.h+24+(bd.label?30:0))}}\n'
        '  for(const zb of ZONEG.values())add(zb.x,zb.y,zb.w,zb.h);\n')

# 5e (P2, default view) Xmind's default map theme keeps a white canvas when the app is in dark appearance (reference
#   02/03/04: dark panel, white canvas, dark topic text; outline view light too). The "Auto" theme used to turn the canvas
#   dark with the system. Now Auto is the light map theme everywhere; dark canvases stay available as themes (Midnight ...).
s=rep(s,'if(t===THEMES.auto){const dark=cssv("--canvas").toLowerCase()!=="#fafafb";return {...t,bg:cssv("--canvas")||"#fafafb",fg:cssv("--fg")||"#17191f",muted:cssv("--muted")||"#6b7280",root:dark?"#eceef2":"#23283a",rootFg:dark?"#15171b":"#ffffff",dots:cssv("--dot"),dark,pal:dark?["#ff6b6b","#ff9b4a","#f2c94c","#4cd08a","#3cc8bb","#5aa9ff","#a28bff","#ff6fbf"]:PAL}}',
        'if(t===THEMES.auto){return {...t,bg:"#ffffff",fg:"#17191f",muted:"#6b7280",root:"#23283a",rootFg:"#ffffff",dots:"#e3e5ea",dark:false,pal:PAL}}')
s=rep(s,'function applyCanvasTheme(){const b=THEMES[M?.theme]||THEMES.auto;',
        'function applyCanvasTheme(){const b=THEMES[M?.theme]||THEMES.auto;{const lt=!M||!themeColors().dark;stage.classList.toggle("lightcanvas",lt);$("outline").classList.toggle("lightcanvas",lt)}')
s=rep(s,'#outline{flex:1;overflow:auto;background:var(--canvas);',
        '#stage.lightcanvas,#outline.lightcanvas{--fg:#17191f;--muted:#6b7280;--line:#e3e5ea;--chip:#eef0f3;--hover:#f1f2f5;--accent:#4f5bd5;--accent-fg:#ffffff;--accent-soft:rgba(79,91,213,.12);--canvas:#ffffff;--dot:#e3e5ea;--panel:#ffffff;--danger:#d93f3f;color-scheme:light;color:var(--fg)}\n#outline{flex:1;overflow:auto;background:var(--canvas);')

# 5f (P0) Typing after adding a boundary renamed the central topic: with the panel on another tab (Marker, Map, Pitch,
#   AI) the boundary title field wasn't there to take focus, the hidden topic editor stayed armed for the old selection,
#   and a Space in the typed title selected the central topic so the rest of the words replaced its text. Now adding or
#   pressing Space/F2 on a boundary always opens Style with the title field focused, and selecting an object disarms
#   the topic editor.
s=rep(s,'selObjSet({t:"bound",pid:r.p.id,i:r.p.bounds.length-1});setTimeout(()=>$("objlabel")?.focus(),30)}',
        'selObjSet({t:"bound",pid:r.p.id,i:r.p.bounds.length-1});openInsp("style");setTimeout(()=>$("objlabel")?.focus(),30)}')
s=rep(s,'function selObjSet(o){sel=new Set();selId=null;selObj=o;draw();renderInsp();',
        'function selObjSet(o){if(typeof disarm==="function")disarm();sel=new Set();selId=null;selObj=o;draw();renderInsp();')
s=rep(s,'if(k==="F2"||k===" "){e.preventDefault();if(selObj&&selObj.t!=="bound")return startEditObj(selObj);',
        'if(k==="F2"||k===" "){e.preventDefault();if(selObj&&selObj.t!=="bound")return startEditObj(selObj);if(selObj?.t==="bound"){openInsp("style");setTimeout(()=>$("objlabel")?.focus(),30);return}')

# 5g (P2) New topics get Xmind's default titles (Main Topic 5 / Subtopic 1 / Floating Topic / Topic; zh 分支主题 5 /
#   细分主题 1 / 自由主题 / 主题), selected in the editor so typing replaces them. Before, they started empty and were
#   thrown away on Esc or a second Tab, so Tab Tab Tab could not build a skeleton the way it does in Xmind.
s=rep(s,'const p=primary()||(focusId&&BY.get(focusId))||M.root;const c=N("");commit(',
        'const p=primary()||(focusId&&BY.get(focusId))||M.root;const c=N(p===M.root?tz("Main Topic ","分支主题 ")+(p.children.length+1):tz("Subtopic ","细分主题 ")+(p.children.length+1));commit(')
s=rep(s,'const i=p.children.indexOf(n);const c=N("");if(n.side)c.side=n.side;commit(',
        'const i=p.children.indexOf(n);const c=N(p===M.root?tz("Main Topic ","分支主题 ")+(p.children.length+1):tz("Subtopic ","细分主题 ")+(p.children.length+1));if(n.side)c.side=n.side;commit(')
s=rep(s,'const i=p.children.indexOf(n);const x=N("");if(n.side)x.side=n.side;','const i=p.children.indexOf(n);const x=N(tz("Topic","主题"));if(n.side)x.side=n.side;')
s=rep(s,'function addFloat(x,y,text=""){','function addFloat(x,y,text=tz("Floating Topic","自由主题")){')

# 6 (P2) Window › Zoom: requestFullscreen() rejects in a window that may not go full screen; the rejection was unhandled.
s=rep(s,'{label:"Zoom",fn:()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}}}',
        '{label:"Zoom",fn:()=>{try{const r=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();r?.catch?.(()=>toast(tz("This window can\'t go full screen here.","这个窗口在这里不能全屏。")))}catch{}}}')
# 7 (P3) Create with AI footnote no longer mentions the vendor's sign-in.
s=rep(s,'<p class="small muted">No sign-in and no credits: it uses your Claude plan. Only what you type or attach is sent to Claude.</p>',
        '<p class="small muted">Uses your Claude plan. Only what you type or attach is sent to Claude.</p>')
lib.save(s)
