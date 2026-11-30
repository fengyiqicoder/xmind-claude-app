from lib import *
s=load()
s=rep(s,"<title>Mind Map</title>","<title>Xmind AI Alt</title>")
html='''<div id="app">
  <div id="bar">
    <button class="ib" id="bSide" title="Home" data-ic="home"></button>
    <div id="menubar"><button class="mb" data-m="File">File</button><button class="mb" data-m="Edit">Edit</button><button class="mb" data-m="Insert">Insert</button><button class="mb" data-m="Tools">Tools</button><button class="mb" data-m="View">View</button><button class="mb" data-m="Help">Help</button></div>
    <button class="ib" id="bMore" title="Menu" data-ic="menu"></button>
    <div id="crumbs"><input id="mtitle" spellcheck="false" aria-label="File name"></div>
    <span id="savest"></span>
    <button class="ib und" id="bUndo" title="Undo (Cmd+Z)" data-ic="undo"></button>
    <button class="ib und" id="bRedo" title="Redo (Shift+Cmd+Z)" data-ic="redo"></button>
    <div class="sp"></div>
    <div id="tools">
      <button class="tb" id="bSib" title="Topic (Enter)"><span data-ic="sib"></span><b>Topic</b></button>
      <button class="tb" id="bChild" title="Subtopic (Tab)"><span data-ic="child"></span><b>Subtopic</b></button>
      <button class="tb" id="bRel" title="Relationship (Shift+Cmd+R)"><span data-ic="rel"></span><b>Relationship</b></button>
      <button class="tb t2" id="bSum" title="Summary"><span data-ic="sum"></span><b>Summary</b></button>
      <button class="tb t2" id="bBound" title="Boundary (Shift+Cmd+B)"><span data-ic="bound"></span><b>Boundary</b></button>
      <button class="tb t3" id="bMark" title="Marker"><span data-ic="marker"></span><b>Marker</b></button>
      <button class="tb" id="bIns" title="Insert"><span data-ic="plusbox"></span><b>Insert</b></button>
    </div>
    <div class="sp"></div>
    <div id="tools2">
      <button class="tb t3" id="bZen" title="ZEN Mode (Option+Cmd+F)"><span data-ic="zen"></span><b>ZEN</b></button>
      <button class="tb" id="bPresent" title="Pitch Mode (Option+Cmd+P)"><span data-ic="play"></span><b>Pitch</b></button>
      <button class="tb" id="bInsp" title="Format panel"><span data-ic="panel"></span><b>Format</b></button>
      <button class="tb ai" id="bAI" title="Ask Claude (Cmd+K)"><span data-ic="sparkle"></span><b>Ask Claude</b></button>
    </div>
  </div>
  <div id="mid">
  <main id="main">
    <div id="stage" class="grid" tabindex="0">
      <svg id="svg" xmlns="http://www.w3.org/2000/svg"><g id="vp"></g></svg>
      <textarea id="editor" hidden spellcheck="false"></textarea>
      <div id="find" class="float" hidden><div class="frow"><input id="findq" placeholder="Find" autocomplete="off"><span id="findc"></span><button class="ib" id="findp" title="Previous (Shift+Enter)" data-ic="up"></button><button class="ib" id="findn" title="Next (Enter)" data-ic="down"></button><button class="ib" id="findr" title="Find &amp; Replace" data-ic="swap"></button><button class="ib" id="findx" title="Close (Esc)" data-ic="x"></button></div><div class="frow" id="replrow" hidden><input id="replq" placeholder="Replace with" autocomplete="off"><button class="btn" id="repl1">Replace</button><button class="btn" id="replall">Replace All</button></div></div>
      <div id="modehint" class="float" hidden><span id="modetext"></span><button class="btn" id="modex">Cancel</button></div>
      <div id="present" class="float" hidden><button class="ib" id="pPrev" title="Previous (Left)" data-ic="left"></button><span id="pCount"></span><button class="ib" id="pNext" title="Next (Right or Space)" data-ic="right"></button><button class="btn" id="pDet" title="Show only main topics, or step into every branch">Main topics</button><button class="btn" id="pExit">Exit</button></div>
      <div id="npop" class="float" hidden></div>
      <div id="zenbar" class="float" hidden><button class="btn" id="zenx">Exit ZEN</button></div>
      <div id="empty" hidden><div class="card"><h2>No map open</h2><p>Create a map, open your Xmind files, or let Claude draft one.</p><div class="row"><button class="btn pri" id="eNew">New</button><button class="btn" id="eTpl">Templates</button><button class="btn" id="eImp">Open Local File</button></div></div></div>
      <div id="drop" hidden>Drop to open .xmind, .opml, .mm, .md, .docx, .txt or .zip</div>
    </div>
    <div id="outline" hidden tabindex="-1"><div class="doc" id="odoc"></div></div>
  </main>
  <aside id="insp">
    <div class="itabs"><span id="ftabs"><button data-t="style" class="on">Style</button><button data-t="pitch">Pitch</button><button data-t="map">Map</button></span><b id="ptitle" hidden></b><span class="sp"></span><button class="ib" id="inspx" title="Close" data-ic="x"></button></div>
    <div class="ibody" id="ibody"></div>
    <div id="askbar" hidden><div class="askbox"><textarea id="askin" rows="1" placeholder="Ask Claude to change the map…"></textarea><button class="ib" id="askgo" title="Send (Enter)" data-ic="send"></button><button class="ib" id="askstop" title="Stop" data-ic="stop" hidden></button></div></div>
  </aside>
  </div>
  <div id="status">
    <div id="sheets"></div>
    <span class="sp"></span>
    <button class="sbt" id="tcount" title="Topic count"></button>
    <div id="zoom"><button class="ib" id="zOut" title="Zoom Out (Cmd+-)" data-ic="minus"></button><button class="zl" id="zLbl" title="Actual Size (Cmd+0)">100%</button><button class="ib" id="zIn" title="Zoom In (Cmd+=)" data-ic="plus"></button><button class="ib" id="zFit" title="Fit Map" data-ic="fit"></button></div>
    <button class="sbt on" id="bView" title="Switch between Mind Map and Outliner">Outliner</button>
  </div>
</div>
<div id="home" hidden>
  <div class="hwin">
    <nav class="hnav">
      <div class="hbrand">Xmind AI Alt</div>
      <button class="hn on" data-h="recents">Recents</button>
      <button class="hn" data-h="templates">Templates</button>
      <button class="hn" data-h="ai" id="hnai" hidden>Create with AI</button>
      <span class="sp"></span>
      <div id="inst"></div>
      <button class="btn" id="bImport" title="Open .xmind, .opml, .mm, Markdown, Word or text files">Open Local File</button>
      <label class="toggle small"><span>Show on Startup</span><input type="checkbox" id="hstart"></label>
    </nav>
    <section class="hmain">
      <div class="hhead"><h2 id="htitle">Recents</h2><span class="sp"></span><div class="sidesearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="mapq" placeholder="Search" autocomplete="off"></div><button class="btn pri" id="bNew">New</button><button class="ib" id="homex" title="Close" data-ic="x"></button></div>
      <div id="hbring" hidden><div><b>Bring your Xmind files</b><span>Open .xmind files here and keep working: topics, notes, markers, labels, links, relationships, boundaries, summaries, images and sheets come along, and Cmd+S saves back to .xmind.</span></div><button class="btn pri" id="hbopen">Open .xmind files</button><button class="btn" id="hbskip">Skip</button></div>
      <div id="maplist"></div>
      <div id="htpl" class="tpl" hidden></div>
      <div id="hai" hidden><p class="muted" style="margin:0 0 8px">Describe an idea, or paste notes, an article or a transcript. Claude drafts the map; you can undo or edit everything.</p><div class="aibox"><textarea id="haiin" placeholder="A topic (“Launch plan for a coffee cart”) or pasted text…"></textarea><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span id="haist" class="small muted" style="flex:1"></span><button class="btn" id="haifile">From a file…</button><button class="btn pri" id="haigo">Create</button></div></div></div>
      <div class="hint" id="hhint">Saved on this computer. Drop files anywhere to open them. <a href="#" id="savehelp" style="color:var(--accent)">Saving back to Xmind</a></div>
    </section>
  </div>
</div>
<div id="pitch" hidden><div id="pwrap"><div id="pslide"></div></div><div id="pbar"><button class="ib" id="ptPrev" title="Previous (Left)" data-ic="left"></button><span id="ptCount"></span><button class="ib" id="ptNext" title="Next (Space or Right)" data-ic="right"></button><button class="ib" id="ptSet" title="Settings" data-ic="gear"></button><button class="btn" id="ptExit">Exit</button></div></div>
<div id="pal" hidden><div class="palin"><div class="palrow"><span data-ic="sparkle"></span><input id="palq" placeholder="Search commands, or ask Claude to change the map…" autocomplete="off"></div><div id="pall"></div></div></div>
<div id="toast" hidden><span id="toastt"></span><button id="toastb" hidden></button></div>
<div id="menu" class="pop" hidden></div>
<div id="sheet" hidden><div class="in" id="sheetin"></div></div>
<input type="file" id="file" multiple accept=".xmind,.opml,.mm,.md,.markdown,.txt,.json,.xml,.zip,.docx,text/plain,text/markdown" hidden>
'''
s=between(s,'<div id="app">','<input type="file" id="imgfile"',html)
css='''
/* ---- Xmind layout: toolbar on top, canvas + Format panel, status bar with sheets ---- */
#app{flex-direction:column}
#mid{flex:1;min-height:0;display:flex;position:relative}
#bar{gap:2px;padding:5px max(10px,env(safe-area-inset-right,0px)) 5px max(10px,env(safe-area-inset-left,0px));min-height:52px}
body.app #bar{padding-left:80px}
#menubar{display:flex;gap:0;flex:none}
.mb{border:0;background:transparent;padding:4px 7px;border-radius:6px;cursor:pointer;color:var(--fg);font-size:12.5px}
.mb:hover,.mb.on{background:var(--hover)}
#bMore{display:none}
#tools,#tools2{display:flex;gap:1px;flex:none;align-items:stretch}
.tb{border:0;background:transparent;border-radius:8px;padding:4px 7px 3px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--fg);min-width:44px}
.tb:hover{background:var(--hover)}
.tb.on{background:var(--accent-soft);color:var(--accent)}
.tb:disabled{opacity:.4;cursor:default}
.tb span{display:grid;place-items:center;height:20px}
.tb span svg{width:19px;height:19px}
.tb b{font-weight:500;font-size:10.5px;white-space:nowrap;color:var(--muted)}
.tb.ai{color:var(--accent)}.tb.ai b{color:var(--accent)}
#status{display:flex;align-items:center;gap:6px;border-top:1px solid var(--line);background:var(--panel);padding:2px max(8px,env(safe-area-inset-right,0px)) max(2px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px));min-height:30px;flex:none}
#status .sp{flex:1}
#sheets{display:flex;align-items:center;gap:2px;min-width:0;overflow-x:auto;flex:0 1 auto;scrollbar-width:none}
#sheets button.st{border:0;background:transparent;border-radius:6px;padding:4px 10px;cursor:pointer;white-space:nowrap;color:var(--muted);font-weight:550;max-width:180px;overflow:hidden;text-overflow:ellipsis;flex:none;font-size:12px}
#sheets input.stin{width:110px;border:1px solid var(--accent);border-radius:6px;padding:3px 6px;font-size:12px;outline:none;background:var(--panel)}
#zoom{display:flex;align-items:center;gap:0;flex:none}
#zoom .ib{width:24px;height:24px}
#zoom .zl{min-width:44px;padding:4px 2px}
.sbt{border:0;background:transparent;border-radius:6px;padding:4px 8px;cursor:pointer;color:var(--muted);font-size:12px;white-space:nowrap;flex:none;font-variant-numeric:tabular-nums}
.sbt:hover{background:var(--hover);color:var(--fg)}
#find{flex-direction:column;align-items:stretch;gap:4px}
#find .frow{display:flex;align-items:center;gap:2px}
#replrow input{border:1px solid var(--line);border-radius:6px;background:var(--bg);outline:none;width:150px;padding:4px 6px;flex:1}
#ptitle{font-size:13px;padding:5px 4px}
#ftabs{display:flex;gap:2px}
#askbar{border-top:1px solid var(--line);padding:8px 10px max(8px,env(safe-area-inset-bottom,0px))}
.askbox{display:flex;align-items:flex-end;gap:4px;border:1px solid var(--line);border-radius:12px;background:var(--bg);padding:4px 4px 4px 10px}
.askbox:focus-within{border-color:var(--accent)}
.askbox textarea{flex:1;border:0;background:transparent;outline:none;resize:none;max-height:120px;line-height:1.4;padding:5px 0}
.askbox .ib{color:var(--accent)}
.chat{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.cm{border-radius:12px;padding:8px 10px;line-height:1.45;white-space:pre-wrap;word-break:break-word;font-size:13px}
.cm.u{align-self:flex-end;background:var(--accent-soft);max-width:92%}
.cm.a{background:var(--bg);border:1px solid var(--line)}
.cm.a .chg{margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);font-size:12px;color:var(--muted);white-space:normal}
.cm.a .chg b{color:var(--fg);font-weight:600}
.cm.a .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.cm.err{border-color:var(--danger);color:var(--danger)}
.cm .dots{display:inline-block;animation:blink 1.2s infinite}@keyframes blink{50%{opacity:.3}}
.sel2{width:100%;border:1px solid var(--line);background:var(--bg);border-radius:8px;padding:6px 8px;outline:none}
.row2{display:flex;gap:6px;align-items:center}.row2>*{flex:1;min-width:0}.row2>.fx{flex:none}
.qs{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.qs button{border:1px solid var(--line);border-radius:8px;padding:6px 4px;cursor:pointer;background:var(--panel);font-size:12px}
.qs button:hover{border-color:var(--accent)}
input[type=color].cpick{width:28px;height:24px;padding:0;border:1px solid var(--line);border-radius:6px;background:none;cursor:pointer;flex:none}
/* popover for note / link / label / callout */
#npop{flex-direction:column;align-items:stretch;gap:6px;padding:10px;width:min(320px,calc(100% - 24px));z-index:6}
#npop h4{margin:0;font-size:12px;display:flex;align-items:center;gap:6px}#npop h4 span{flex:1}
#npop textarea{min-height:110px}
#zenbar{top:10px;right:12px}
/* home / launch window */
#home{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.32);display:grid;place-items:center;padding:max(16px,env(safe-area-inset-top,0px)) 16px 16px}
.hwin{background:var(--panel);border-radius:14px;box-shadow:var(--shadow);width:min(980px,100%);height:min(640px,100%);display:flex;overflow:hidden}
.hnav{width:190px;flex:none;background:var(--bg);border-right:1px solid var(--line);display:flex;flex-direction:column;gap:4px;padding:16px 10px 12px}
.hnav .sp{flex:1}
.hbrand{font-weight:700;font-size:14px;padding:0 8px 12px;letter-spacing:-.01em}
.hn{border:0;background:transparent;text-align:left;padding:7px 10px;border-radius:8px;cursor:pointer;font-weight:550;color:var(--muted)}
.hn:hover{background:var(--hover)}.hn.on{background:var(--accent-soft);color:var(--fg)}
.hnav .btn{justify-content:center}
.hmain{flex:1;min-width:0;display:flex;flex-direction:column;padding:14px 16px 10px}
.hhead{display:flex;align-items:center;gap:8px;margin-bottom:10px}.hhead h2{margin:0;font-size:17px}.hhead .sp{flex:1}
.hhead .sidesearch{margin:0;width:180px}
#hbring{display:flex;align-items:center;gap:10px;border:1px solid var(--accent);background:var(--accent-soft);border-radius:10px;padding:10px 12px;margin-bottom:10px;flex-wrap:wrap}
#hbring div{flex:1;min-width:200px;display:flex;flex-direction:column;gap:2px}#hbring span{font-size:12px;color:var(--muted)}
.hmain #maplist{flex:1;overflow:auto;padding:2px;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;align-content:start}
.hmain .mi{border:1px solid var(--line);border-radius:10px;padding:10px}
.hmain #htpl,.hmain #hai{flex:1;overflow:auto;align-content:start}
#hai textarea{min-height:140px}
.hmain .hint{padding:8px 2px 0;font-size:11.5px;color:var(--muted)}
/* pitch slides */
#pitch{position:fixed;inset:0;z-index:80;background:#0e0f12;display:flex;flex-direction:column}
#pitch.light{background:#f4f4f1}
#pwrap{flex:1;min-height:0;display:grid;place-items:center;padding:24px}
#pslide{--pa:#6cb6ff;color:#f2f3f5;width:min(100%,calc((100vh - 110px)*var(--ar,1.7778)));aspect-ratio:var(--ar,1.7778);max-height:100%;display:flex;flex-direction:column;justify-content:center;padding:5% 7%;overflow:hidden;position:relative;border-radius:10px;background:#16181d}
#pitch.light #pslide{color:#17191f;background:#fff;box-shadow:0 2px 20px rgba(0,0,0,.08)}
#pslide.anim>*{animation:pin .45s cubic-bezier(.2,.7,.2,1) both}#pslide.anim>*:nth-child(2){animation-delay:.06s}#pslide.anim>*:nth-child(3){animation-delay:.12s}
@keyframes pin{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){#pslide.anim>*{animation:none}}
#pslide .pk{font-size:clamp(11px,1.5vw,16px);color:var(--pa);font-weight:600;margin-bottom:.6em;letter-spacing:.02em}
#pslide h1{font-size:clamp(24px,5.2vw,68px);line-height:1.08;margin:0;font-weight:750;letter-spacing:-.02em;white-space:pre-wrap}
#pslide h2{font-size:clamp(20px,3.4vw,44px);line-height:1.12;margin:0 0 .6em;font-weight:700;letter-spacing:-.015em;white-space:pre-wrap}
#pslide h2::after{content:"";display:block;width:64px;height:4px;border-radius:2px;background:var(--pa);margin-top:.45em}
#pslide .pn{font-size:clamp(12px,1.5vw,19px);opacity:.75;white-space:pre-wrap;margin:0 0 1em;max-height:30%;overflow:hidden}
#pslide .pg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:clamp(8px,1.4vw,18px);min-height:0}
#pslide .pc{border:1px solid rgba(127,127,127,.3);border-left:4px solid var(--pa);border-radius:10px;padding:clamp(8px,1.2vw,16px);min-width:0}
#pslide .pc b{display:block;font-size:clamp(13px,1.7vw,22px);font-weight:650;white-space:pre-wrap;word-break:break-word}
#pslide .pc ul{margin:.45em 0 0;padding-left:1.1em;font-size:clamp(11px,1.25vw,16px);opacity:.8;line-height:1.45}
#pslide img{max-height:38%;max-width:60%;object-fit:contain;border-radius:8px;margin-bottom:1em;align-self:flex-start}
#pslide.cover{align-items:center;text-align:center}
#pbar{display:flex;align-items:center;justify-content:center;gap:6px;padding:8px max(10px,env(safe-area-inset-right,0px)) max(10px,env(safe-area-inset-bottom,0px));color:#c9ccd3}
#pitch.light #pbar{color:#444}
#pbar .ib{color:inherit}#pbar span{min-width:64px;text-align:center;font-size:12px;font-variant-numeric:tabular-nums}
#pbar .btn{background:transparent;color:inherit;border-color:rgba(127,127,127,.4)}
/* command palette */
#pal{position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.28);display:flex;justify-content:center;align-items:flex-start;padding:12vh 16px 16px}
.palin{background:var(--panel);border-radius:14px;box-shadow:var(--shadow);width:min(600px,100%);max-height:70vh;display:flex;flex-direction:column;overflow:hidden}
.palrow{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line);color:var(--accent)}
.palrow span svg{width:18px;height:18px;display:block}
#palq{flex:1;border:0;background:transparent;outline:none;font-size:15px}
#pall{overflow:auto;padding:5px}
#pall button{display:flex;width:100%;align-items:center;gap:8px;border:0;background:transparent;padding:7px 10px;border-radius:7px;cursor:pointer;text-align:left}
#pall button.on{background:var(--accent);color:var(--accent-fg)}
#pall button .g{color:var(--muted);font-size:11.5px}#pall button.on .g,#pall button.on kbd{color:inherit;opacity:.85}
#pall button kbd{margin-left:auto;background:transparent;border:0;color:var(--muted);font-weight:500}
#pall button.ask{color:var(--accent);font-weight:600}#pall button.ask.on{color:var(--accent-fg)}
#pall .ph{font-size:11px;color:var(--muted);padding:6px 10px 2px;text-transform:uppercase;letter-spacing:.05em;font-weight:650}
body.presenting #bar,body.presenting #insp,body.presenting #status{display:none!important}
body.zen #bar,body.zen #insp,body.zen #status{display:none!important}
body.zen #zenbar{display:flex!important}
@media (max-width:1240px){#menubar{display:none}#bMore{display:grid}}
@media (max-width:1040px){.tb b{display:none}.tb{min-width:34px;padding:7px 6px}}
@media (max-width:820px){.t3{display:none!important}#mtitle{max-width:110px!important}#savest{display:none}.hwin{flex-direction:column;height:100%}.hnav{width:auto;flex-direction:row;flex-wrap:wrap;align-items:center;border-right:0;border-bottom:1px solid var(--line);padding:8px}.hbrand{padding:0 8px 0 4px}.hnav .sp{display:none}.hnav .toggle{display:none}.hhead .sidesearch{width:110px}}
@media (max-width:600px){.t2{display:none!important}.und{display:none!important}#tcount{display:none}#zFit{display:none}#crumbs{max-width:90px}}
@media (max-width:460px){#bZen,#zoom .ib{display:none!important}#tools,#tools2{gap:0}.tb{min-width:30px;padding:7px 4px}#bar{padding-left:max(6px,env(safe-area-inset-left,0px));padding-right:max(6px,env(safe-area-inset-right,0px))}}
</style>'''
# remove old rules that fight the new layout
s=rep(s,"body.app.noside #bar{padding-left:80px}\n","")
s=rep(s,"#zoom{right:max(12px,env(safe-area-inset-right,0px));bottom:max(12px,env(safe-area-inset-bottom,0px))}\n","")
s=rep(s,"#sheets{left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));max-width:calc(100% - 210px);overflow-x:auto;padding:3px;gap:2px}\n","")
s=rep(s,"#sheets button.st{border:0;background:transparent;border-radius:7px;padding:5px 10px;cursor:pointer;white-space:nowrap;color:var(--muted);font-weight:550;max-width:180px;overflow:hidden;text-overflow:ellipsis}\n","")
s=rep(s,"body.presenting #side,body.presenting #insp,body.presenting #bar,body.presenting #zoom{display:none!important}\nbody.zen #side,body.zen #insp{display:none!important}\n","")
s=rep(s,"  #side{position:fixed;left:0;top:0;bottom:0;z-index:30;box-shadow:var(--shadow);background:var(--panel)}\n","")
s=rep(s,"  .wide{display:none!important}\n  #mtitle{max-width:140px}\n","")
s=rep(s,"@media (max-width:1000px){ #viewseg .wide{display:none!important} }\n","")
s=rep(s,"</style>\n<div id=\"app\">",css+"\n<div id=\"app\">")
s=rep(s,"/* Layout: maps sidebar on the left, the canvas in the middle (dot grid, floating zoom and find), an inspector on the right with Topic / Map / AI tabs. */","/* Layout (follows Xmind): toolbar on top (Topic, Subtopic, Relationship, Summary, Boundary, Marker, Insert | ZEN, Pitch, Format, Ask Claude), canvas, Format panel on the right (Style / Pitch / Map), status bar with sheet tabs, topic count, zoom and the Outliner switch. */")
save(s)
