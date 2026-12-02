# Interface pass 2026-12-02 (coordinator: "100% layout" from the six reference screenshots of the real Xmind):
# window chrome without an in-window menu row, a floating centre toolbar, canvas card in a window frame, Xmind's default
# map look, the right panel as a segmented control with Xmind's control types, floating bottom groups, home and outline.
# Every function keeps an entry: menus move behind the far-left menu button (native menu bar when installed), Undo/Redo
# into Edit and the shortcuts, Quick Style and Format Painter into the topic context menu and Edit, the floating topic
# toolbar becomes an opt-in (Settings > Editor > Show Floating Toolbar).
import lib, re
s=lib.load();rep=lib.rep

# ---------- default map look (Auto theme = Xmind's default theme) ----------
s=rep(s,'if(t===THEMES.auto){return {...t,bg:"#ffffff",fg:"#17191f",muted:"#6b7280",root:"#23283a",rootFg:"#ffffff",dots:"#e3e5ea",dark:false,pal:PAL}}',
        'if(t===THEMES.auto){return {...t,d1:"pastel",bg:"#ffffff",fg:"#1d1f24",muted:"#6b7280",root:"#ffffff",rootFg:"#1d1f24",rootStroke:"#1d1f24",rootSW:1.6,dots:"#eceef1",dark:false,pal:XPAL}}')
s=rep(s,'const PAL=["#e5484d"','const XPAL=["#ed7470","#f2a373","#a4d1b8","#9de0d7","#93bdf0","#c1aeea","#f3c46d","#ef9fc2"];\nconst PAL=["#e5484d"')
s=rep(s,'  else if(g.st==="solid"){fill=col;tc=onColor(col)}\n',
        '  else if(g.st==="solid"){fill=col;tc=onColor(col)}\n  else if(g.st==="pastel"){fill=col;tc=lum(col)>.18?"#1d1f24":"#ffffff";rx=9}\n')
s=rep(s,'if(g.st==="root"){fill=n.fill||(n.color?n.color:T.root);tc=n.fill||n.color?onColor(fill):T.rootFg;if(T.rootStroke){stroke=T.rootStroke;sw=2}rx=12}',
        'if(g.st==="root"){fill=n.fill||(n.color?n.color:T.root);tc=n.fill||n.color?onColor(fill):T.rootFg;if(T.rootStroke&&!n.fill&&!n.color){stroke=T.rootStroke;sw=T.rootSW||2}rx=T.rootSW?6:12}')
# selection ring: Xmind's light blue, on the topic's edge
s=rep(s,'if(isSel)o+=`<rect x="-4" y="-4" width="${w+8}" height="${h+8}" rx="${rx+3}" fill="none" stroke="${cssv("--accent")||"#4f5bd5"}" stroke-width="2.2"/>`;',
        'if(isSel)o+=`<rect x="-3" y="-3" width="${w+6}" height="${h+6}" rx="${rx+2}" fill="none" stroke="#5ebaf9" stroke-width="2.4"/>`;')
# sizes like Xmind at 100 %: central 30 px extra bold, main topics 18 px, subtopics 14 px
s=rep(s,'function fontFor(n,d){let size=d===0?21:d===1?16:14;','function fontFor(n,d){let size=d===0?30:d===1?18:14;')
s=rep(s,'const w=n.bold===false?400:(n.bold||d===0?650:d===1?560:420);','const w=n.bold===false?400:(n.bold||d===0?800:d===1?600:420);')
s=rep(s,'const pad=st==="root"?[20,13]:st==="underline"?[4,5]:st==="none"?[4,4]:st==="pill"?[16,7]:d===1?[13,8]:[10,6];',
        'const pad=st==="root"?[30,17]:st==="underline"?[4,5]:st==="none"?[4,4]:st==="pill"?[16,7]:d===1?[17,10]:[10,6];')
s=rep(s,'const hgap=d=>(d===0?56:34)*SP();','const hgap=d=>(d===0?50:34)*SP();')
s=rep(s,'tot+=sizeH(ks[i])+t+b+(j?vgap(1):0)});','tot+=sizeH(ks[i])+t+b+(j?(L==="map"?56*SP():vgap(1)):0)});')
s=rep(s,'EDGES.push({p:R,c,k:"h",dir});y+=cg.sh+b+vgap(1)})};','EDGES.push({p:R,c,k:"h",dir});y+=cg.sh+b+(L==="map"?56*SP():vgap(1))})};')

s=rep(s,'const t=k==="auto"?{bg:cssv("--canvas"),root:cssv("--fg"),d1:"fill"}:THEMES[k];','const t=k==="auto"?{bg:"#ffffff",root:"#3b3f46",d1:"solid"}:THEMES[k];')
# ---------- floating topic toolbar: off by default (the original shows none); Settings > Editor turns it on ----------
s=rep(s,'$("setftb").value=store.get("ftb",true)?"1":"0";','$("setftb").value=store.get("ftb",false)?"1":"0";')
s=rep(s,'presenting&&$("home").hidden&&store.get("ftb",true);','presenting&&$("home").hidden&&store.get("ftb",false);')

# ---------- Quick Style and Format Painter: topic context menu and Edit menu ----------
QS='{label:"Quick Style",sub:[{label:"Very Important",kbd:"Shift+Alt+1",fn:()=>quickStyle("vi")},{label:"Important",kbd:"Shift+Alt+2",fn:()=>quickStyle("im")},{label:"Cross Out",kbd:"Shift+Alt+3",fn:()=>quickStyle("co")},{label:"Default",kbd:"Shift+Alt+0",fn:()=>quickStyle("")}]%s},{label:"Format Painter",fn:startPaint%s}'
s=rep(s,'{label:"Reset Style",kbd:"Mod+Alt+0",fn:resetStyle},"-",','{label:"Reset Style",kbd:"Mod+Alt+0",fn:resetStyle},'+QS%('','')+',"-",')
s=rep(s,'{label:"Reset Style",kbd:"Mod+Alt+0",fn:resetStyle,disabled:noMap||!has},','{label:"Reset Style",kbd:"Mod+Alt+0",fn:resetStyle,disabled:noMap||!has},'+QS%(',disabled:noMap||!has',',disabled:noMap||!has')+',')

# ---------- the in-window menu button: hidden when the native menu bar carries the menus ----------
s=rep(s,'body.nativemenu #bMore{display:grid}','body.nativemenu #bMore{display:none!important}')

# ---------- outline view: shows Xmind's map icon in the bottom group ----------
s=rep(s,'view=v;$("bView").textContent=v==="map"?"Outliner":"Mindmap";','view=v;if(typeof xmViewBtn==="function")xmViewBtn();else $("bView").textContent=v==="map"?"Outliner":"Mindmap";')
s=rep(s,'stage.classList.toggle("lightcanvas",lt);$("outline").classList.toggle("lightcanvas",lt)}','stage.classList.toggle("lightcanvas",lt);$("outline").classList.toggle("lightcanvas",lt);$("main").classList.toggle("lightcanvas",lt)}')

CSS=open(lib.__file__.replace('lib.py','p28_xmlayout.css'),encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+'\n'+CSS+'\n'+s[i:]
JS=open(lib.__file__.replace('lib.py','p28_xmlayout.js'),encoding='utf-8').read()
s=s.rstrip()+'\n<script>\n/*XM_LAYOUT*/\n'+JS+'\n</script>\n'
lib.save(s)
# Welcome map: Mac detection missed "macOS" (navigator.userAgentData), so Macs saw Ctrl; Shift+Cmd keys read Ctrl+Shift.
s=lib.load()
s=lib.rep(s,'function welcomeMap(){const mac=/Mac|iPhone|iPad|iPod/.test(','function welcomeMap(){const mac=/mac|iphone|ipad|ipod/i.test(')
s=lib.rep(s,'N(mac?s:String(s).replace(/⌘/g,"Ctrl+"),kids)','N(mac?s:String(s).replace(/⇧⌘/g,"Ctrl+Shift+").replace(/⌘/g,"Ctrl+"),kids)')
lib.save(s)
