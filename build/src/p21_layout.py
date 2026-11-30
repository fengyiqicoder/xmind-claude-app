# Round 3 (QA layout misses, 2026-11-30): Style / Pitch / Canvas tab order and rows, marker Tag group, Settings
# General / Editor / Calendar / Shortcuts (rebindable keys), Xmind's "100% ▾" zoom menu, Pitch chrome (top-left pill
# + preview card), menus reachable from Home in a browser tab, a busy note while a large file opens.
import lib
s=lib.load();rep=lib.rep

# ---------- generic: reorder panel sections like Xmind (works before and after the Chinese pass) ----------
s=rep(s,'/* ---------- welcome map ---------- */','''function reorderSecs(order,opt={}){const ord=order,ordT=order.map(trOf);const secs=[...ibody.querySelectorAll(":scope > .sec")];const title=e=>(e.querySelector(":scope > h3")?.textContent||"").trim();
  const rank=e=>{const t=title(e);let i=ord.indexOf(t);if(i<0)i=ordT.indexOf(t);return i<0?99:i};
  if(opt.merge){const host=secs.find(e=>rank(e)===ord.indexOf(opt.merge.into));if(host)for(const nm of opt.merge.from){const sc=secs.find(e=>title(e)===nm||title(e)===trOf(nm));if(!sc)continue;const h=sc.querySelector(":scope > h3");const lab=document.createElement("div");lab.className="sublbl";lab.textContent=h.textContent;h.remove();host.append(lab,...sc.childNodes);sc.remove();secs.splice(secs.indexOf(sc),1)}}
  const tail=opt.tail||null;const sorted=secs.slice().sort((a,b)=>rank(a)-rank(b));for(const e of sorted){if(tail&&tail.parentNode===ibody)ibody.insertBefore(e,tail);else ibody.appendChild(e)}}
/* ---------- welcome map ---------- */''')
s=rep(s,'</style>','''.sublbl{font-size:11.5px;color:var(--muted);margin:10px 0 4px}
.ppreview{border-radius:8px;aspect-ratio:16/9;display:grid;place-items:center;padding:8px;font-weight:700;font-size:13px;text-align:center;margin-bottom:8px;background:#15171b;color:#f2f3f5;overflow:hidden}.ppreview.light{background:#fafafa;color:#17191f;border:1px solid var(--line)}
.calgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin:6px 0;font-size:12px;text-align:center}.calgrid b{font-weight:600;color:var(--muted);font-size:11px;padding:3px 0}.calgrid span{padding:5px 0;border-radius:6px}.calgrid .off{color:var(--muted);background:var(--chip)}.calgrid .ex{background:rgba(229,72,77,.16);color:var(--danger)}.calgrid .today{outline:1.5px solid var(--accent)}.calgrid .pad{visibility:hidden}
.calhead{display:flex;align-items:center;gap:6px}.calhead b{flex:1;text-align:center}.wdays{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0}.wdays label{display:flex;align-items:center;gap:3px;border:1px solid var(--line);border-radius:6px;padding:2px 6px;font-size:12px}
.exlist{display:flex;flex-direction:column;gap:3px;margin-top:4px}.exlist div{display:flex;align-items:center;gap:6px;font-size:12.5px}.exlist .ib{width:22px;height:22px}
.kmtools{display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap}.kmtools input{flex:1;min-width:120px;border:1px solid var(--line);border-radius:7px;padding:5px 8px;background:var(--bg)}
.kmlist{max-height:46vh;overflow:auto;display:flex;flex-direction:column}.kmg{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;margin:10px 0 3px;font-weight:650}
.kmrow{display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12.5px}.kmrow span{flex:1}.kmrow button{min-width:110px;justify-content:center;font:12px var(--font);border:1px solid var(--line);background:var(--bg);border-radius:6px;padding:4px 8px;cursor:pointer;color:var(--fg)}.kmrow button.rec{border-color:var(--accent);color:var(--accent)}.kmrow button.cust{font-weight:650}
.kmerr{color:var(--danger);font-size:12px;min-height:16px}
#zLbl::after{content:" ▾";font-size:10px;opacity:.7}#zOut,#zIn,#zFit{display:none!important}
body.tbfx-blur #bar,body.tbfx-blur #status{background:color-mix(in srgb,var(--panel) 72%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
body.tbfx-glass #bar,body.tbfx-glass #status{background:color-mix(in srgb,var(--panel) 88%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}
#hmenu{margin-right:2px}
/* Pitch chrome as in Xmind: a pill top-left (exit, settings) and a preview card top-right */
#pbar.ppill,#present.ppill{z-index:60!important;position:fixed;left:max(14px,env(safe-area-inset-left,0px));top:max(14px,env(safe-area-inset-top,0px));bottom:auto;right:auto;transform:none;display:flex;gap:2px;padding:4px;border-radius:999px;background:rgba(30,32,38,.88);color:#e9ebef;border:1px solid rgba(255,255,255,.12);box-shadow:0 6px 20px rgba(0,0,0,.3);z-index:6}
#pbar.ppill .ib,#present.ppill .ib{color:inherit;width:30px;height:30px;border-radius:50%}#pbar.ppill .ib:hover,#present.ppill .ib:hover{background:rgba(255,255,255,.12)}
.pcard{z-index:60!important;position:fixed;right:max(14px,env(safe-area-inset-right,0px));top:max(14px,env(safe-area-inset-top,0px));width:min(260px,40vw);background:rgba(24,26,31,.94);color:#e9ebef;border-radius:12px;border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 30px rgba(0,0,0,.35);padding:8px;z-index:6;display:flex;flex-direction:column;gap:6px}
.pcthumb{aspect-ratio:16/9;border-radius:7px;background:#101216;display:flex;flex-direction:column;justify-content:center;padding:8px 10px;overflow:hidden;font-size:11px;line-height:1.35}.pcthumb b{font-size:13px;margin-bottom:4px;display:block}.pcthumb i{font-style:normal;opacity:.75;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pcthumb .pck{font-size:10px;opacity:.6;margin-bottom:2px}
.pcnav{display:flex;align-items:center;gap:2px}.pcnav span{flex:1;text-align:center;font-size:12px;font-variant-numeric:tabular-nums;opacity:.85}.pcnav .ib{color:inherit;width:28px;height:28px}
#pitch .pcard{z-index:3}
</style>''')

# ---------- 1. Style tab: Shape (with Fill and Border) then Width, then Text, Structure, Branch … ----------
s=rep(s,'''  if($("fu"))$("fu").onclick=''','''  reorderSecs(["Quick Style","Shape","Width","Text","Structure","Side","Branch","Colored Branch","Numbering","Image","Matrix column"],{merge:{into:"Shape",from:["Fill","Border and Branch"]},tail:$("freset")?.parentElement||null});
  if($("fu"))$("fu").onclick=''')

# ---------- 2. Pitch tab in Xmind's order, with the preview ----------
s=rep(s,'''  $("ppgo").onclick=()=>startPresent();''','''  {const pm=[...ibody.querySelectorAll(":scope > .sec")][0];const pv=document.createElement("div");pv.className="ppreview"+(store.get("ptheme","dark")==="light"?" light":"");pv.textContent=(LROOT||M.root).text||tz("Central Topic","中心主题");pv.setAttribute("data-no-i18n","");pm.querySelector("p")?.after(pv);
   const dl=[...ibody.querySelectorAll(":scope > .sec")].find(e=>/^(Delivery|演说方式)$/.test(e.querySelector("h3").textContent.trim()));const tg=ibody.querySelector(":scope > label.toggle"),hint=ibody.querySelector(":scope > p");if(dl){if(tg)dl.appendChild(tg);if(hint)dl.appendChild(hint)}
   reorderSecs(["Pitch Mode","Change Theme","Aspect Ratio","Topic as a Slide","Subtopics as a Slide","Delivery","Layout"])}
  $("ppgo").onclick=()=>startPresent();''')

# ---------- 3. Canvas tab: Balanced Map + Compact Map switches under Map Style; Color row; CJK Font ----------
s=rep(s,'''h+=sec("Map Style",`<div class="seg" id="mspace">''','''h+=sec("Map Style",`<label class="toggle"><span>Balanced Map</span><input type="checkbox" id="mbalsw" ${!M.unbal?"checked":""}></label><label class="toggle"><span>Compact Map</span><input type="checkbox" id="mcompact" ${(M.spacing||1)<1?"checked":""}></label><div class="sublbl">Spacing</div><div class="seg" id="mspace">''')
s=rep(s,'''${M.layout==="map"?`<div style="margin:4px 0"><button class="btn" id="mbal">Auto Balance Map</button></div>`:""}''','''<div class="setrow"><span>Color</span><button class="csbtn" id="mraincol" style="flex:0 0 auto;width:auto" title="Rainbow colors"><span class="csstrip">${curPal().map(c=>`<i style="background:${c}"></i>`).join("")}</span>${ic("chev")}</button></div>''')
s=rep(s,'''  h+=sec("Custom Themes",`<button class="btn" id="mcustom">✦ Customize Style…</button>`);''','''  h+=sec("CJK Font",`<select id="mcjk" class="fsel">${CJKF.map(([v,l])=>`<option value="${v}" ${(M.cjk||"")===v?"selected":""}>${l}</option>`).join("")}</select><div class="small muted" style="margin-top:4px">Used for Chinese, Japanese and Korean characters.</div>`);
  h+=sec("Custom Themes",`<button class="btn" id="mcustom">✦ Customize Style…</button>`);''')
s=rep(s,'''  if($("mbal"))$("mbal").onclick=()=>commit(()=>{for(const c of M.root.children)delete c.side});''','''  $("mbalsw").onchange=()=>commit(()=>{if($("mbalsw").checked)delete M.unbal;else M.unbal=true;for(const c of M.root.children)delete c.side});
  $("mcompact").onchange=()=>commit(()=>{M.spacing=$("mcompact").checked?.75:1});
  $("mcjk").onchange=()=>commit(()=>{const v=$("mcjk").value;if(v)M.cjk=v;else delete M.cjk});
  $("mraincol").onclick=e=>{e.stopPropagation();const p=$("cspop");$("mraincol").closest(".setrow").after(p);p.hidden=!p.hidden;if(!p.hidden)renderCsPop()};''')
s=rep(s,'''const order=["Skeleton","Color Theme","Background Color","Global Font","Branch Line Width","Options","Branch Line","Map Style","Topic Display","Relationship","Advanced Options","Custom Themes"];''','''const order=["Skeleton","Color Theme","Background Color","Global Font","Branch Line Width","Options","Map Style","Topic Display","Relationship","Advanced Options","CJK Font","Branch Line","Custom Themes"];''')
# balanced off: unplaced main topics go clockwise on the right
s=rep(s,'ks.forEach((k,i)=>{const s=k.side||(i<half?"right":"left");','ks.forEach((k,i)=>{const s=k.side||(M.unbal?"right":(i<half?"right":"left"));')
s=rep(s,'"notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap"];','"notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap","unbal","cjk"];')
s=rep(s,'for(const k of ["notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap"])if(m[k]===true)out[k]=true}','for(const k of ["notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap","unbal"])if(m[k]===true)out[k]=true;{const c=cOne(m.cjk,["sans","serif","kai"]);if(c)out.cjk=c}}')
# CJK font in every font stack (map setting, else Settings › Editor default)
s=rep(s,'const ffOf=n=>FFS[n.ff||M?.ff]||FONT_STACK;','''const CJKF=[["","Default"],["sans","Sans (Hei)"],["serif","Serif (Song)"],["kai","Kai"]];
const CJKS={sans:'"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC"',serif:'"Songti SC","STSong","SimSun","Noto Serif CJK SC"',kai:'"Kaiti SC","STKaiti","KaiTi"'};
const ffOf=n=>{const b=FFS[n.ff||M?.ff]||FONT_STACK;const c=CJKS[M?.cjk||store.get("cjkdef","")];return c?b.replace(/,(\\s*(?:sans-serif|serif|monospace|cursive))\\s*$/,","+c+",$1"):b};''')
s=rep(s,'for(const k of ["layout","theme","line","rainbow","spacing","bg","title","ff","bw","notesAll"','for(const k of ["layout","theme","line","rainbow","spacing","bg","title","ff","bw","unbal","cjk","notesAll"')

# ---------- 4. Marker panel: the Tag colour dots first ----------
s=rep(s,'const MK_GROUPS=[\n','const MK_GROUPS=[\n ["Tag",["tag-red","tag-orange","tag-yellow","tag-green","tag-blue","tag-purple","tag-gray"]],\n')
s=rep(s,'const MK_PREFIX=m=>{for(const p of ["priority-",','const MK_PREFIX=m=>{for(const p of ["tag-","priority-",')
s=rep(s,'function markerSVG(id,x,y,s=16){ // x,y top-left\n  const cx=x+s/2,cy=y+s/2,r=s/2;\n  let m;','function markerSVG(id,x,y,s=16){ // x,y top-left\n  const cx=x+s/2,cy=y+s/2,r=s/2;\n  let m;\n  if((m=/^tag-(\\w+)$/.exec(id)))return `<circle cx="${cx}" cy="${cy}" r="${r*.62}" fill="${TAGCOL[m[1]]||"#8b8f98"}"/>`;')
s=rep(s,'function markerTitle(id){let m;','const TAGCOL={red:"#e5484d",orange:"#f2771a",yellow:"#e2b000",green:"#2f9e62",blue:"#1a7fe0",purple:"#8e4ec6",gray:"#8b8f98"};\nfunction markerTitle(id){let m;if((m=/^tag-(\\w+)$/.exec(id)))return tz(m[1][0].toUpperCase()+m[1].slice(1)+" tag",(MK_COLZH[m[1]]||m[1])+"标签");')
s=rep(s,'markers: priority-1…priority-7,','markers: tag-red tag-orange tag-yellow tag-green tag-blue tag-purple tag-gray, priority-1…priority-7,')

# ---------- 9. status bar zoom: "100% ▾" menu ----------
a=s.index('$("zLbl").onclick=');b=s.index(';',s.index('zoomAt(1,r.width/2,r.height/2)',a))+1
s=s[:a]+'$("zLbl").onclick=()=>zoomMenu()'+s[b:]
s=rep(s,'/* ---------- welcome map ---------- */','''function zoomMenu(){if(!M||view!=="map")return;const b=$("zLbl"),r=stage.getBoundingClientRect();const at=k=>()=>zoomAt(k,r.width/2,r.height/2);
  showMenu(b,[{label:"Zoom In",kbd:"Mod+=",fn:()=>zoomBy(1.2)},{label:"Zoom Out",kbd:"Mod+-",fn:()=>zoomBy(1/1.2)},"-",...[50,75,100,125,150,200].map(p=>({label:p+"%",raw:true,right:Math.round(V.k*100)===p?"✓":"",fn:at(p/100)})),"-",{label:"Actual Size",kbd:"Mod+0",fn:at(1)},{label:"Fit Map",fn:()=>fit()}]);
  const m=$("menu"),br=b.getBoundingClientRect();m.style.top=Math.max(8,br.top-m.offsetHeight-6)+"px";m.style.left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,br.right-m.offsetWidth))+"px"}
/* ---------- welcome map ---------- */''')

# ---------- 10. Pitch chrome ----------
s=rep(s,'<div id="pbar"><button class="ib" id="ptPrev" title="Previous (Left)" data-ic="left"></button><span id="ptCount"></span><button class="ib" id="ptNext" title="Next (Space or Right)" data-ic="right"></button><button class="ib" id="ptSet" title="Settings" data-ic="gear"></button><button class="btn" id="ptExit">Exit</button></div>',
 '<div id="pbar" class="ppill"><button class="ib" id="ptExit" title="Exit (Esc)" data-ic="x"></button><button class="ib" id="ptSet" title="Settings" data-ic="gear"></button></div><div class="pcard" id="ptcard"><div class="pcthumb" id="ptthumb"></div><div class="pcnav"><button class="ib" id="ptPrev" title="Previous (Left)" data-ic="left"></button><span id="ptCount"></span><button class="ib" id="ptNext" title="Next (Space or Right)" data-ic="right"></button><button class="ib" id="ptMap" title="Back to the Map" data-ic="fit"></button></div></div>')
s=rep(s,'<div id="present" class="float" hidden><button class="ib" id="pPrev" title="Previous (Left)" data-ic="left"></button><span id="pCount"></span><button class="ib" id="pNext" title="Next (Right or Space)" data-ic="right"></button><button class="btn" id="pDet" title="Show only main topics, or step into every branch">Main topics</button><button class="btn" id="pExit">Exit</button></div>',
 '<div id="present" class="ppill" hidden><button class="ib" id="pExit" title="Exit (Esc)" data-ic="x"></button><button class="ib" id="pSet" title="Settings" data-ic="gear"></button><button class="btn" id="pDet" hidden title="Show only main topics, or step into every branch">Main topics</button></div><div class="pcard" id="prcard" hidden><div class="pcthumb" id="prthumb"></div><div class="pcnav"><button class="ib" id="pPrev" title="Previous (Left)" data-ic="left"></button><span id="pCount"></span><button class="ib" id="pNext" title="Next (Right or Space)" data-ic="right"></button><button class="ib" id="pExpand" title="Play Full Screen" data-ic="zen"></button></div></div>')
s=s.replace('store.get("pmode","slides")','store.get("pmode","tour")')
s=rep(s,'$("present").hidden=false;$("find").hidden=true;','$("present").hidden=false;$("prcard").hidden=false;$("find").hidden=true;')
s=rep(s,'document.body.classList.remove("presenting");$("present").hidden=true;','document.body.classList.remove("presenting");$("present").hidden=true;$("prcard").hidden=true;')
s=rep(s,'function presentShow(){const p=presenting;if(!p)return;const s=p.slides[p.i];$("pCount").textContent=`${p.i+1} / ${p.slides.length}`;','function presentShow(){const p=presenting;if(!p)return;const s=p.slides[p.i];$("pCount").textContent=`${p.i+1} / ${p.slides.length}`;$("prthumb").innerHTML=slideThumb(s);')
s=rep(s,'function pitchShow(){const p=pitching;if(!p)return;const s=p.slides[p.i];const el=$("pslide");$("ptCount").textContent=`${p.i+1} / ${p.slides.length}`;','function pitchShow(){const p=pitching;if(!p)return;const s=p.slides[p.i];const el=$("pslide");$("ptCount").textContent=`${p.i+1} / ${p.slides.length}`;$("ptthumb").innerHTML=slideThumb(p.slides[p.i+1],true);')
s=rep(s,'/* ---------- welcome map ---------- */','''function slideThumb(s,next){if(!s||s.end)return `<span class="pck">${esc(next?tz("Next","下一页"):"")}</span><b>${esc(tz("End","结束"))}</b>`;const n=s.id?BY.get(s.id):LROOT;if(!n)return "";const kids=n.children.slice(0,4);
  return `${next?`<span class="pck">${esc(tz("Next","下一页"))}</span>`:""}<b data-no-i18n>${esc((n.text||tz("Topic","主题")).slice(0,60))}</b>${s.id?kids.map(k=>`<i data-no-i18n>${esc((k.text||"").slice(0,40))}</i>`).join(""):""}`}
function pitchSettings(btn){showMenu(btn,[{head:"Pitch"},{label:"Main Topics as Slides",right:store.get("pdetail",false)?"":"✓",fn:()=>{store.set("pdetail",false);if(presenting){presenting.slides=presentSlides();presenting.i=Math.min(presenting.i,presenting.slides.length-1);presentShow()}}},{label:"Every Branch as Slides",right:store.get("pdetail",false)?"✓":"",fn:()=>{store.set("pdetail",true);if(presenting){presenting.slides=presentSlides();presentShow()}}},"-",{label:"Play Full Screen",fn:expandPitch},{label:"Format Panel › Pitch…",fn:()=>{stopPresent();openInsp("pitch")}}])}
function expandPitch(){if(!presenting)return;const id=presenting.slides[presenting.i]?.id??null;stopPresent();startPitch();const j=pitching.slides.findIndex(x=>x.id===id);pitching.i=j<0?0:j;pitchShow()}
function backToMap(){if(!pitching)return;const id=pitching.slides[pitching.i]?.id??null;stopPitch();startPresent("tour");setTimeout(()=>{if(!presenting)return;const j=presenting.slides.findIndex(x=>x.id===id);presenting.i=j<0?0:j;presentShow()},80)}
for(const id of ["present","prcard"]){$(id).addEventListener("pointerdown",e=>e.stopPropagation());$(id).addEventListener("dblclick",e=>e.stopPropagation());$(id).addEventListener("contextmenu",e=>e.stopPropagation())}
$("pExpand").onclick=expandPitch;$("pSet").onclick=()=>pitchSettings($("pSet"));$("ptMap").onclick=backToMap;
/* ---------- welcome map ---------- */''')
s=rep(s,'sec("Delivery",seg("ppmode",mode,[["slides","Slides"],["tour","Walk through the map"]]))','sec("Delivery",seg("ppmode",mode,[["tour","On the Map"],["slides","Full Screen"]]))')

# ---------- menus reachable from Home in a browser tab ----------
s=rep(s,'<div class="hhead"><h2 id="htitle">Recents</h2><span class="sp"></span>','<div class="hhead"><h2 id="htitle">Recents</h2><span class="sp"></span><button class="ib round" id="hmenu" title="Menu" data-ic="menu"></button>')
s=rep(s,'$("hprof").onclick=showSettings;','$("hprof").onclick=showSettings;$("hmenu").onclick=()=>showMenu($("hmenu"),MENUS().map(([g,items])=>({label:g,sub:items})));')
s=rep(s,'</style>','body.nativemenu #hmenu{display:none}\n</style>')
# ---------- a busy note while a large file opens ----------
s=rep(s,'async function importFiles(files){files=await unlockFiles(files);if(!files.length)return;','async function importFiles(files){files=await unlockFiles(files);if(!files.length)return;{const big=files.reduce((a,f)=>a+(f.size||0),0);if(big>3e5){toast(tz("Opening a large file… this can take a few seconds.","正在打开大文件…可能需要几秒钟。"),null,null,60000);await new Promise(r=>setTimeout(r,60))}}')

# ---------- spell check (Settings › General) ----------
s=rep(s,'<textarea id="editor" hidden spellcheck="false"></textarea>','<textarea id="editor" hidden spellcheck="true"></textarea>')
s=rep(s,'/* ---------- welcome map ---------- */','''document.addEventListener("focusin",e=>{const t=e.target;if(t&&(t.id==="editor"||t.closest?.("#npop,#odoc,#genin,#ghin,#askin")))t.spellcheck=store.get("spell",true)});
function applyTbfx(){const v=store.get("tbfx","glass");document.body.classList.toggle("tbfx-blur",v==="blur");document.body.classList.toggle("tbfx-glass",v==="glass")}applyTbfx();
/* ---------- welcome map ---------- */''')

# ---------- default zoom, last skeleton/theme (Settings › Editor) ----------
s=rep(s,'if(VIEWS[id]){V={...VIEWS[id]};draw()}else{draw();fit(false)}','if(VIEWS[id]){V={...VIEWS[id]};draw()}else{draw();const dz=store.get("defzoom","fit");if(dz==="fit")fit(false);else{V.k=clamp(+dz/100||1,.1,4);centerOn(M.root.id,false)}}')
s=rep(s,'async function quickNew(){toggleHome(false);const m=await createMap(N(tz("Central Topic","中心主题"),[1,2,3,4].map(i=>N(tz("Main Topic ","分支主题 ")+i))),{layout:"map"});','async function quickNew(){toggleHome(false);const last=store.get("uselast",false)&&store.get("lastsk",null);const m=await createMap(N(tz("Central Topic","中心主题"),[1,2,3,4].map(i=>N(tz("Main Topic ","分支主题 ")+i))),last&&LAYOUTS.some(x=>x[0]===last.layout)?{layout:last.layout,theme:THEMES[last.theme]?last.theme:"auto",...(Array.isArray(last.pal)?{pal:last.pal.filter(c=>/^#[0-9a-f]{6}$/i.test(c)).slice(0,12)}:{})}:{layout:"map"});')
s=rep(s,'function scheduleSave(){if(!M)return;markEdited();','function scheduleSave(){if(!M)return;markEdited();try{store.set("lastsk",{layout:M.layout,theme:M.theme||"auto",pal:M.pal||null})}catch{}')

# ---------- smart guides while moving a floating topic ----------
s=rep(s,'if(drag.float&&!tgt){const f=drag.float.n;f.fx=w.x-drag.float.ox;f.fy=w.y-drag.float.oy;layout();draw()}','if(drag.float&&!tgt){const f=drag.float.n;f.fx=w.x-drag.float.ox;f.fy=w.y-drag.float.oy;const gl=store.get("guides",true)?snapGuides(f):[];layout();draw();drag.glh=gl.map(g=>g.v?`<path d="M${g.x} ${g.y1}V${g.y2}" stroke="#e5484d" stroke-width="1" stroke-dasharray="4 3"/>`:`<path d="M${g.x1} ${g.y}H${g.x2}" stroke="#e5484d" stroke-width="1" stroke-dasharray="4 3"/>`).join("")}')
s=rep(s,'if(drag.float&&!tgt){$("ov").innerHTML="";return}','if(drag.float&&!tgt){$("ov").innerHTML=drag.glh||"";return}')
s=rep(s,'/* ---------- welcome map ---------- */','''function snapGuides(f){const g=G.get(f.id);if(!g)return [];const T=6,out=[];const dx=f.fx-g.x,h=g.h;let bx=null,by=null;
  for(const o of G.values()){if(o.id===f.id||isAnc(f,o.n))continue;if(bx===null&&Math.abs(o.x-(g.x+dx))<T)bx={v:o.x,o};const oc=o.y+o.h/2,fc=f.fy;if(by===null&&Math.abs(oc-fc)<T)by={v:oc,o}}
  if(bx){f.fx=bx.v;out.push({v:true,x:bx.v,y1:Math.min(bx.o.y,f.fy-h/2)-10,y2:Math.max(bx.o.y+bx.o.h,f.fy+h/2)+10})}
  if(by){f.fy=by.v;out.push({v:false,y:by.v,x1:Math.min(by.o.x,f.fx)-10,x2:Math.max(by.o.x+by.o.w,f.fx+g.w)+10})}return out}
/* ---------- welcome map ---------- */''')

# ---------- rebindable shortcuts (Settings › Shortcuts) ----------
s=rep(s,'${it.kbd?`<kbd>${esc(K(it.kbd))}</kbd>`:""}','${kmKey(it.label,it.kbd)?`<kbd>${esc(K(kmKey(it.label,it.kbd)))}</kbd>`:""}')
s=rep(s,'kbd:it.kbd,fn:it.fn','kbd:kmKey(it.label,it.kbd),fn:it.fn')
s=rep(s,'/* ---------- welcome map ---------- */','''var KM=(()=>{const o=store.get("keymap",{});const out={};if(o&&typeof o==="object")for(const [k,v] of Object.entries(o))if(typeof k==="string"&&k.length<80&&typeof v==="string"&&v.length<40)out[k]=v;return out})();var kmRec=null;
function kmKey(label,def){return label!=null&&Object.prototype.hasOwnProperty.call(KM,label)?KM[label]:(def||"")}
function kmList(){const out=[];for(const [g,items] of MENUS()){const add=it=>{if(it==="-"||it.head||!it.label)return;if(it.sub){it.sub.forEach(add);return}if(it.raw||out.some(x=>x.label===it.label))return;out.push({g,label:it.label,def:it.kbd||"",fn:it.fn,disabled:!!it.disabled})};items.forEach(add)}return out}
const KEYN={ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Equal:"=",Minus:"-",Slash:"/",Semicolon:";",BracketRight:"]",BracketLeft:"[",Comma:",",Period:".",Backquote:"`",Quote:"'",Backslash:"\\\\",Space:"Space",Enter:"Enter",Tab:"Tab",Backspace:"Backspace",Delete:"Delete",Escape:"Esc"};
function comboOf(e){if(["Meta","Control","Alt","Shift"].includes(e.key))return null;const p=[];if(isMac?e.metaKey:e.ctrlKey)p.push("Mod");if(isMac&&e.ctrlKey)p.push("Ctrl");if(e.altKey)p.push("Alt");if(e.shiftKey)p.push("Shift");const c=e.code||"";let k=c.startsWith("Key")?c.slice(3):c.startsWith("Digit")?c.slice(5):(KEYN[c]||KEYN[e.key]||e.key);if(!k)return null;p.push(k.length===1?k.toUpperCase():k);return p.join("+")}
function normCombo(s){if(!s)return "";const p=String(s).split("+");let key=p.pop();if(key===""&&p.length){p.pop();key="+"}key=key.replace(/…$/,"");const mods=["Mod","Ctrl","Alt","Shift"].filter(m=>p.includes(m));return [...mods,key.length===1?key.toUpperCase():key].join("+")}
function kmSave(){store.set("keymap",KM);syncNative()}
addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;
  if(kmRec){e.preventDefault();e.stopImmediatePropagation();const r=kmRec;if(e.key==="Escape"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey){kmRec=null;renderKm();return}
    if((e.key==="Backspace"||e.key==="Delete")&&!e.metaKey&&!e.ctrlKey&&!e.altKey){KM[r]="";kmRec=null;kmSave();renderKm();return}
    const c=comboOf(e);if(!c)return;const other=kmList().find(x=>x.label!==r&&normCombo(kmKey(x.label,x.def))===c);if(other){$("kmerr").textContent=tz(`${K(c)} is already used by “${trOf(other.label)}”. Choose another key, or change that one first.`,`${K(c)} 已被“${trOf(other.label)}”使用。请换一个按键，或先修改那一项。`);return}
    const def=kmList().find(x=>x.label===r)?.def||"";if(normCombo(def)===c)delete KM[r];else KM[r]=c;kmRec=null;kmSave();renderKm();return}
  if(!Object.keys(KM).length)return;const c=comboOf(e);if(!c)return;const tf=inField(e.target);if(tf&&!/Mod|Ctrl/.test(c))return;if(!$("sheet").hidden||!$("pal").hidden||!$("gendlg").hidden||!$("tpls").hidden)return;
  const L=kmList();const hit=L.find(x=>Object.prototype.hasOwnProperty.call(KM,x.label)&&KM[x.label]&&normCombo(KM[x.label])===c);
  if(hit){e.preventDefault();e.stopImmediatePropagation();if(!hit.disabled)hit.fn();return}
  const freed=L.find(x=>Object.prototype.hasOwnProperty.call(KM,x.label)&&x.def&&normCombo(x.def)===c);const owner=L.find(x=>!Object.prototype.hasOwnProperty.call(KM,x.label)&&x.def&&normCombo(x.def)===c);
  if(freed&&!owner){e.preventDefault();e.stopImmediatePropagation()}},true);
var kmFilter="all",kmQuery="";
function renderKm(){const box=$("kmlist");if(!box)return;const L=kmList();const q=kmQuery.trim().toLowerCase();const groups=[...new Set(L.map(x=>x.g))];
  const rows=L.filter(x=>(kmFilter==="all"||x.g===kmFilter)&&(!q||x.label.toLowerCase().includes(q)||trOf(x.label).toLowerCase().includes(q)||K(kmKey(x.label,x.def)).toLowerCase().includes(q)));
  box.innerHTML=groups.filter(g=>rows.some(r=>r.g===g)).map(g=>`<div class="kmg">${esc(g)}</div>`+rows.filter(r=>r.g===g).map(r=>{const k=kmKey(r.label,r.def);const cust=Object.prototype.hasOwnProperty.call(KM,r.label);return `<div class="kmrow"><span>${esc(r.label)}</span><button data-km="${esc(r.label)}" class="${kmRec===r.label?"rec":cust?"cust":""}" title="Click, then press the new keys. Backspace removes the key, Esc cancels.">${kmRec===r.label?esc(tz("Press keys…","请按下新按键…")):k?esc(K(k)):"—"}</button></div>`}).join("")).join("")||`<p class="muted small">No matching commands.</p>`;
  box.querySelectorAll("[data-km]").forEach(b=>b.onclick=()=>{kmRec=b.dataset.km;$("kmerr").textContent="";renderKm()})}
/* Settings › Calendar: base calendar, working days, exceptions (used when AI plans task dates) */
function calGet(){const c=store.get("cal",{});return {base:["standard","six","every"].includes(c.base)?c.base:"standard",work:Array.isArray(c.work)&&c.work.length===7?c.work.map(Boolean):[false,true,true,true,true,true,false],ex:(Array.isArray(c.ex)?c.ex:[]).filter(d=>/^\\d{4}-\\d{2}-\\d{2}$/.test(d)).slice(0,200)}}
var calMonth=null;
function renderCal(){const box=$("calbox");if(!box)return;const c=calGet();const ws=+store.get("weekstart","sys")||(store.get("weekstart","sys")==="sys"?1:0);const w0=store.get("weekstart","sys")==="sys"?1:+store.get("weekstart");
  const now=new Date();if(!calMonth)calMonth=new Date(now.getFullYear(),now.getMonth(),1);const y=calMonth.getFullYear(),mo=calMonth.getMonth();const first=new Date(y,mo,1).getDay();const days=new Date(y,mo+1,0).getDate();
  const dn=[0,1,2,3,4,5,6].map(i=>(w0+i)%7);const wk=tz(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["日","一","二","三","四","五","六"]);
  const lead=(first-w0+7)%7;const iso=d=>`${y}-${String(mo+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  box.innerHTML=`<label class="setrow"><span>Base Calendar</span><select id="calbase"><option value="standard">Standard (Mon–Fri)</option><option value="six">Six-Day Week</option><option value="every">Every Day</option></select></label>
  <div class="calhead"><button class="ib" id="calprev" title="Previous month">${ic("left")}</button><b data-no-i18n>${new Date(y,mo,1).toLocaleDateString(window.__ZH?"zh-CN":"en-US",{year:"numeric",month:"long"})}</b><button class="ib" id="calnext" title="Next month">${ic("right")}</button></div>
  <div class="calgrid">${dn.map(i=>`<b data-no-i18n>${wk[i]}</b>`).join("")}${"<span class='pad'>·</span>".repeat(lead)}${Array.from({length:days},(_,i)=>{const d=i+1,wd=new Date(y,mo,d).getDay();const ex=c.ex.includes(iso(d));const cls=[ex?"ex":!c.work[wd]?"off":"",now.getFullYear()===y&&now.getMonth()===mo&&now.getDate()===d?"today":""].join(" ");return `<span class="${cls}" data-no-i18n title="${ex?"Exception (non-working day)":!c.work[wd]?"Non-working day":"Working day"}">${d}</span>`}).join("")}</div>
  <div class="sublbl">Working Days</div><div class="wdays">${dn.map(i=>`<label><input type="checkbox" data-wd="${i}" ${c.work[i]?"checked":""}><span data-no-i18n>${wk[i]}</span></label>`).join("")}</div>
  <div class="sublbl" style="display:flex;align-items:center;gap:6px">Exceptions <input type="date" id="calexd" style="border:1px solid var(--line);border-radius:6px;padding:2px 4px;background:var(--bg)"><button class="ib" id="calexadd" title="Add Exception">${ic("plus")}</button></div>
  <div class="exlist">${c.ex.map((d,i)=>`<div><span data-no-i18n>${esc(d)}</span><span class="muted small">Non-working day</span><button class="ib" data-exdel="${i}" title="Remove">${ic("x")}</button></div>`).join("")||`<span class="muted small">No exceptions.</span>`}</div>
  <p class="small muted" style="margin-top:8px">When AI plans task dates (Insert › Task), it uses these working days and exceptions. Calendar (Task) export lists your to-dos.</p>`;
  const save=v=>{store.set("cal",{...calGet(),...v});renderCal()};$("calbase").value=c.base;
  $("calbase").onchange=()=>{const b=$("calbase").value;save({base:b,work:b==="every"?[1,1,1,1,1,1,1].map(Boolean):b==="six"?[false,true,true,true,true,true,true]:[false,true,true,true,true,true,false]})};
  box.querySelectorAll("[data-wd]").forEach(x=>x.onchange=()=>{const w=calGet().work;w[+x.dataset.wd]=x.checked;save({work:w})});
  $("calprev").onclick=()=>{calMonth=new Date(y,mo-1,1);renderCal()};$("calnext").onclick=()=>{calMonth=new Date(y,mo+1,1);renderCal()};
  $("calexadd").onclick=()=>{const v=$("calexd").value;if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(v))return;const ex=calGet().ex;if(!ex.includes(v))ex.push(v);ex.sort();save({ex})};
  box.querySelectorAll("[data-exdel]").forEach(b=>b.onclick=()=>{const ex=calGet().ex;ex.splice(+b.dataset.exdel,1);save({ex})})}
function calText(){const c=calGet();const nm=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];return `Working days: ${nm.filter((_,i)=>c.work[i]).join(", ")||"none"}.${c.ex.length?" Non-working dates: "+c.ex.join(", ")+".":""}`}
/* ---------- welcome map ---------- */''')
s=rep(s,'function insertTaskAI(){aiControl(tz("Turn the selected topic into a task: add a to-do marker and labels for start date, due date and owner placeholders.","把选中的主题变成任务：加上待办标记，并用标签写上开始日期、截止日期和负责人占位。"))}',
 'function insertTaskAI(){aiControl(tz("Turn the selected topic into a task: add a to-do marker and labels for start date, due date and owner placeholders. ","把选中的主题变成任务：加上待办标记，并用标签写上开始日期、截止日期和负责人占位。")+calText())}')

# ---------- Settings tabs: General / Editor / Calendar / Shortcuts as in Xmind ----------
s=rep(s,'''    <label class="setrow"><span>Show Home on Startup</span><input type="checkbox" id="hstart"></label>''','''    <label class="setrow"><span>Toolbar Button Effect</span><select id="settbfx"><option value="glass">Glass</option><option value="blur">Blur</option></select></label>
    <label class="setrow"><span>Week Starts On</span><select id="setweek"><option value="sys">Follow System (Monday)</option><option value="1">Monday</option><option value="0">Sunday</option><option value="6">Saturday</option></select></label>
    <label class="setrow"><span>Check Spelling While Typing</span><input type="checkbox" id="setspell"></label>
    <label class="setrow disabledsw" title="A web app can't start when your computer starts."><span>Launch Quick Entry at Login</span><input type="checkbox" disabled></label><div class="small muted" style="margin:-4px 0 6px">A web app can't start when your computer starts. Use Xmind AI Alt › Open Quick Entry.</div>
    <label class="setrow disabledsw" title="Nothing is sent from this app."><span>Send Usage Statistics</span><input type="checkbox" disabled></label><div class="small muted" style="margin:-4px 0 6px">Off: nothing is sent from this app.</div>
    <label class="setrow"><span>Show Home on Startup</span><input type="checkbox" id="hstart"></label>''')
s=rep(s,'''    $("hstart").checked=store.get("startup",true);''','''    $("settbfx").value=store.get("tbfx","glass");$("settbfx").onchange=()=>{store.set("tbfx",$("settbfx").value);applyTbfx()};
    $("setweek").value=String(store.get("weekstart","sys"));$("setweek").onchange=()=>store.set("weekstart",$("setweek").value);
    $("setspell").checked=store.get("spell",true);$("setspell").onchange=()=>{store.set("spell",$("setspell").checked);editor.spellcheck=$("setspell").checked};
    $("hstart").checked=store.get("startup",true);''')
s=rep(s,'''  else if(setTab==="editor")body=`<section class="setsec"><h3>When a Topic Is Selected</h3>''','''  else if(setTab==="editor")body=`<section class="setsec"><label class="setrow"><span>Default Zoom</span><select id="setzoom"><option value="fit">Fit Map</option>${[50,75,100,125,150,200].map(p=>`<option value="${p}">${p}%</option>`).join("")}</select></label>
    <label class="setrow"><span>Use Last Skeleton and Color Theme</span><input type="checkbox" id="setlast"></label>
    <label class="setrow"><span>Always Show Smart Guides</span><input type="checkbox" id="setguides"></label>
    <label class="setrow"><span>Default CJK Font</span><select id="setcjk">${CJKF.map(([v,l])=>`<option value="${v}">${l}</option>`).join("")}</select></label></section>
    <section class="setsec"><h3>When a Topic Is Selected</h3>''')
s=rep(s,'''  if(setTab==="editor"){''','''  if(setTab==="editor"){$("setzoom").value=String(store.get("defzoom","fit"));$("setzoom").onchange=()=>store.set("defzoom",$("setzoom").value);$("setlast").checked=store.get("uselast",false);$("setlast").onchange=()=>store.set("uselast",$("setlast").checked);$("setguides").checked=store.get("guides",true);$("setguides").onchange=()=>store.set("guides",$("setguides").checked);$("setcjk").value=store.get("cjkdef","");$("setcjk").onchange=()=>{store.set("cjkdef",$("setcjk").value);if(M)relayout()};''')
a=s.index('  else if(setTab==="calendar")body=');b=s.index('\n',a)
s=s[:a]+'  else if(setTab==="calendar")body=`<section class="setsec" id="calbox"></section>`;'+s[b:]
a=s.index('  else body=`<p class="small muted" style="margin:0 0 8px">');b=s.index('\n',a)
s=s[:a]+'''  else body=`<p class="small muted" style="margin:0 0 8px">${esc(tz(`Click a key to change it, then press the new keys. Backspace removes a key; Esc cancels. Added in this app: ${K("Mod+Shift+K")} opens the AI command bar and ${K("Mod+J")} opens AI Chat.`,`点击按键即可修改，然后按下新的按键。Backspace 删除按键，Esc 取消。本应用新增：${K("Mod+Shift+K")} 打开 AI 命令栏，${K("Mod+J")} 打开 AI 聊天。`))}</p><div class="kmtools"><select id="kmfilt"><option value="all">All</option>${[...new Set(kmList().map(x=>x.g))].map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join("")}</select><input id="kmq" placeholder="Search Shortcuts" autocomplete="off"><button class="btn" id="kmreset">Reset All</button></div><div class="kmerr" id="kmerr"></div><div class="kmlist" id="kmlist"></div>`;'''+s[b:]
s=rep(s,'''  if(setTab==="shortcuts")$("setkeys").innerHTML=helpRows().map(([a,b])=>`<span>${esc(a)}</span><kbd>${esc(K(b))}</kbd>`).join("")}''','''  if(setTab==="calendar")renderCal();
  if(setTab==="shortcuts"){kmRec=null;$("kmfilt").value=kmFilter;$("kmfilt").onchange=()=>{kmFilter=$("kmfilt").value;renderKm()};$("kmq").value=kmQuery;$("kmq").oninput=()=>{kmQuery=$("kmq").value;renderKm()};$("kmreset").onclick=()=>{KM={};kmSave();$("kmerr").textContent="";renderKm()};renderKm()}}''')
s=rep(s,'''function closeSheet(){$("sheet").hidden=true;$("sheet").classList.remove("wide")}''','''function closeSheet(){kmRec=null;$("sheet").hidden=true;$("sheet").classList.remove("wide")}''')
lib.save(s)
# Grow Ideas etc.: Claude may answer with a JSON list instead of an outline; accept it (also when cut off)
s=lib.load()
s=lib.rep(s,'  const p=parseOutlineText("ROOT\\n"+g.raw.split("\\n")','''  {const t=g.raw.trim().replace(/^```(?:json)?\\s*/i,"");if(/^[\\[{]/.test(t)){const j=parseLooseJSON(t);let arr=j?j.v:null;if(arr&&!Array.isArray(arr))arr=arr.children||arr.ideas||arr.topics||arr.items||[];if(Array.isArray(arr)){const conv=x=>{const n=typeof x==="string"?{t:x}:{t:String(x?.title??x?.text??x?.label??"")};n.t=n.t.replace(/\\s+/g," ").trim().slice(0,300);n.c=(Array.isArray(x?.children)?x.children:[]).slice(0,40).map(conv).filter(y=>y.t);return n};const kids=arr.slice(0,40).map(conv).filter(y=>y.t);
      const mark=(x,d)=>{x.ghost=1;if(g.kind==="todo"&&d===1)x.markers=["task-start"]};const roots=syncTree(n,kids,"g",g.reg,mark);for(const r of g.roots)if(!roots.includes(r)){const i=n.children.indexOf(r);if(i>=0)n.children.splice(i,1)}
      for(const r of roots)if(!n.children.includes(r)){if(n===M.root&&M.layout==="map")r.side=lighterSideCount();n.children.push(r)}g.roots=roots;reindex();relayout();if(roots.length)ensureVisible(roots[roots.length-1].id);renderGhostBar();return}}}
  const p=parseOutlineText("ROOT\\n"+g.raw.split("\\n")''')
lib.save(s)
