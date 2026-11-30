# Xmind control inventory pass (bench/xmind/XMIND_LIVE.md Part 2, 2026-11-30):
# floating toolbar above the selected topic (Grow Ideas / AI Work Breakdown: Auto, On Demand), topic / canvas /
# sheet context menus in Xmind's order, Xmind's default shortcuts, template categories, Settings tabs,
# "Edited" subtitle + save-on-close, Help menu, Style/Map/Pitch panel additions, more topic shapes, and the
# top-bar AI chat (Cmd/Ctrl+J) that opens the conversation panel beside the map.
import lib
s=lib.load();rep=lib.rep

# ---------- markup: floating toolbar + sibling handle; save-on-close dialog ----------
s=rep(s,'<div id="ghbar" class="float" hidden></div>','''<div id="ftb" class="float" hidden role="toolbar" aria-label="Topic toolbar"><button class="ftai" id="ftgrow" title="Grow Ideas"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg><span>Grow Ideas</span><svg class="chv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 10l4 4 4-4"/></svg></button><span class="ftsep"></span><button class="ib" id="ftrel" title="Relationship (Shift+Cmd+R)" data-ic="rel"></button><button class="ib" id="ftmark" title="Marker / Sticker" data-ic="marker"></button><button class="ib" id="ftimg" title="Image (Shift+Cmd+I)" data-ic="image"></button><button class="ib" id="ftnote" title="Note (Shift+Cmd+N)" data-ic="note"></button><button class="ib" id="fttodo" title="To-Do (Option+Cmd+T)" data-ic="todo"></button><button class="ib" id="ftpaint" title="Format Painter" data-ic="brush"></button></div><button id="addsib" title="Topic (After) (Enter)" aria-label="Topic (After)" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg></button><div id="ghbar" class="float" hidden></div>''')
s=rep(s,'<div id="aimenu" class="pop" hidden></div>','''<div id="aimenu" class="pop" hidden></div>
<div id="savedlg" hidden><div class="sbox" role="alertdialog" aria-label="Do you want to save the changes?"><h3>Do you want to save the changes?</h3><p class="small muted">If you don't save, the changes are kept only in this app on this computer, not in your .xmind file.</p><button class="btn pri" id="sdsave">Save</button><button class="btn" id="sdno">Don't Save</button><button class="btn" id="sdcancel">Cancel</button></div></div>''')
s=rep(s,"const ICONS={","const ICONS={brush:'<path d=\"M14 4l6 6-7 7-6-6z\"/><path d=\"M7 11l-3 3c-1 1-1 3 0 4s3 1 4 0l3-3\"/>',")

# ---------- CSS ----------
s=rep(s,'</style>','''#ftb{z-index:4;gap:1px;padding:3px;border-radius:9px}
#ftb .ib{width:30px;height:28px}#ftb .ib svg{width:16px;height:16px}
.ftai{display:flex;align-items:center;gap:4px;border:0;border-radius:7px;padding:4px 7px;background:linear-gradient(135deg,#7b4dff,#a64dff);color:#fff;font-weight:600;font-size:12.5px;cursor:pointer;white-space:nowrap}
.ftai svg{width:13px;height:13px}.ftai .chv{width:12px;height:12px;opacity:.85}
.ftsep{width:1px;height:18px;background:var(--line);margin:0 3px}
#addsib{position:absolute;z-index:3;width:18px;height:18px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:var(--accent);color:var(--accent-fg);cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.25)}#addsib svg{width:11px;height:11px}
body.painting #svg .n{cursor:copy}
#savedlg{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.36);display:grid;place-items:center;padding:16px}
.sbox{background:var(--panel);border-radius:14px;box-shadow:var(--shadow);width:min(300px,100%);padding:20px 18px 14px;display:flex;flex-direction:column;gap:8px;text-align:center}
.sbox h3{margin:0;font-size:15px}.sbox p{margin:0 0 6px}.sbox .btn{justify-content:center;width:100%}
#savest.edited{color:var(--muted)}
.settabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin:4px 0 10px;flex-wrap:wrap}.settabs button{border:0;background:transparent;padding:6px 10px;border-radius:7px 7px 0 0;cursor:pointer;color:var(--muted);font-weight:550}.settabs button.on{color:var(--fg);box-shadow:inset 0 -2px 0 var(--accent)}
.keylist{display:grid;grid-template-columns:1fr auto;gap:4px 12px;font-size:12.5px;max-height:46vh;overflow:auto}.keylist kbd{font:12px var(--font);color:var(--muted)}
.disabledsw{opacity:.55}
</style>''')

# ---------- shapes: Xmind's basic shapes ----------
s=rep(s,'const s={box:"fill",pill:"pill",line:"underline",text:"none",solid:"solid",outline:"outline"}[n.shape];','const s={box:"fill",pill:"pill",line:"underline",text:"none",solid:"solid",outline:"outline",rect:"fill",ellipse:"fill",diamond:"fill",para:"fill",hexagon:"fill",octagon:"fill",dline:"underline"}[n.shape];')
s=rep(s,'const NUMV=NUMFMT.map(x=>x[0]),STRV=BRANCH_STRUCTS.map(x=>x[0]),SHAPEV=["","box","pill","outline","line","text","solid"];','const NUMV=NUMFMT.map(x=>x[0]),STRV=BRANCH_STRUCTS.map(x=>x[0]),SHAPEV=["","box","pill","outline","line","text","solid","rect","ellipse","diamond","para","hexagon","octagon","dline"];')
s=rep(s,'if(!["","box","pill","outline","line","text","solid"].includes(v))throw new Error("shape must be one of auto box pill outline line text solid");','if(!["","box","pill","outline","line","text","solid","rect","ellipse","diamond","para","hexagon","octagon","dline"].includes(v))throw new Error("shape must be one of auto box pill outline line text solid rect ellipse diamond para hexagon octagon dline");')
s=rep(s,'shape: auto box pill outline line text solid.','shape: auto box pill outline line text solid rect ellipse diamond para hexagon octagon dline.')
s=rep(s,'''  o+=`<rect width="${w}" height="${h}" rx="${rx}" fill="${fill==="none"?"transparent":fill}" stroke="${stroke}" stroke-width="${sw}"/>`;''','''  if(n.bdash&&!sw&&g.st!=="underline"&&g.st!=="none"){stroke=g.color;sw=1.5}
  const bda=n.bdash?` stroke-dasharray="${n.bdash==="dotted"?"1.5 3.5":"6 4"}"`:"";const SP=shapePath(n.shape,w,h);
  o+=SP?`<path d="${SP}" fill="${fill==="none"?"transparent":fill}" stroke="${stroke}" stroke-width="${sw}"${bda}/>`:`<rect width="${w}" height="${h}" rx="${n.shape==="rect"?2:rx}" fill="${fill==="none"?"transparent":fill}" stroke="${stroke}" stroke-width="${sw}"${bda}/>`;
  if(n.shape==="dline"&&!n.fill)o+=`<path d="M0 ${h+3}H${w}" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/>`;''')
s=rep(s,'function nodeSVG(g,T,exp){','''function shapePath(k,w,h){const r=Math.min(10,h/3);
  if(k==="ellipse")return `M0 ${h/2}A${w/2} ${h/2} 0 1 0 ${w} ${h/2}A${w/2} ${h/2} 0 1 0 0 ${h/2}Z`;
  if(k==="diamond")return `M${w/2} -${h*.25}L${w+w*.08} ${h/2}L${w/2} ${h*1.25}L${-w*.08} ${h/2}Z`;
  if(k==="para"){const o=Math.min(14,w*.12);return `M${o} 0H${w+o/2}L${w-o} ${h}H${-o/2}Z`}
  if(k==="hexagon"){const o=Math.min(14,h/2);return `M${-o/2} ${h/2}L${o/2} 0H${w-o/2}L${w+o/2} ${h/2}L${w-o/2} ${h}H${o/2}Z`}
  if(k==="octagon"){const o=Math.min(10,h/3);return `M${o} 0H${w-o}L${w} ${o}V${h-o}L${w-o} ${h}H${o}L0 ${h-o}V${o}Z`}
  return null}
function nodeSVG(g,T,exp){''')
# text: font family, underline, case, align
s=rep(s,'''function fontFor(n,d){let size=d===0?21:d===1?16:14;''','''const FFS={serif:'Georgia,"Times New Roman","Songti SC",serif',mono:'ui-monospace,Menlo,Consolas,monospace',rounded:'ui-rounded,"SF Pro Rounded","Hiragino Maru Gothic ProN",sans-serif',hand:'"Comic Sans MS","Chalkboard SE","Kaiti SC",cursive'};
const ffOf=n=>FFS[n.ff||M?.ff]||FONT_STACK;
const caseOf=n=>{const t=n.text||"";return n.tcase==="upper"?t.toUpperCase():n.tcase==="lower"?t.toLowerCase():n.tcase==="title"?t.replace(/\\b\\p{L}/gu,c=>c.toUpperCase()):t};
function fontFor(n,d){let size=d===0?21:d===1?16:14;''')
s=rep(s,'css:`${n.italic?"italic ":""}${w} ${size}px ${FONT_STACK}`','css:`${n.italic?"italic ":""}${w} ${size}px ${ffOf(n)}`')
s=rep(s,'const wr=wrap((pre?pre+" ":"")+(n.text||(pre?"":" ")),maxW,f.css);','const wr=wrap((pre?pre+" ":"")+(caseOf(n)||(pre?"":" ")),maxW,f.css);')
s=rep(s,'''  o+=`<text font-family='${FONT_STACK}' font-size="${f.size}" font-weight="${f.weight}"${f.italic?' font-style="italic"':""} fill="${tc}"${done?' opacity=".55"':""}${done||n.strike?' text-decoration="line-through"':""}>`;
  g.lines.forEach((l,i)=>{o+=`<tspan x="${x}"''','''  const dec=[(done||n.strike)?"line-through":"",n.uline?"underline":""].filter(Boolean).join(" ");const av=w-pad[0]-(g.trailW||0);const al=n.align==="center"||n.align==="right"?n.align:"";const ax=al==="center"?(x+av)/2:al==="right"?av:x;
  o+=`<text font-family='${ffOf(n)}' font-size="${f.size}" font-weight="${f.weight}"${f.italic?' font-style="italic"':""} fill="${tc}"${done?' opacity=".55"':""}${dec?` text-decoration="${dec}"`:""}${al?` text-anchor="${al==="center"?"middle":"end"}"`:""}>`;
  g.lines.forEach((l,i)=>{o+=`<tspan x="${ax}"''')
# branch: per-topic line shape and width
s=rep(s,'  const line=M.line||"curve";let d="";','  const line=e.c.bline||M.line||"curve";let d="";')
s=rep(s,'  return `<path d="${d}" fill="none" stroke="${cg.color}" stroke-width="${wdt}"','  const bwk={thin:.6,thick:1.8}[e.c.bw]||{thin:.7,thick:1.5}[M.bw]||1;\n  return `<path d="${d}" fill="none" stroke="${cg.color}" stroke-width="${(wdt*bwk).toFixed(2)}"')
# storage for the new fields
s=rep(s,'const da=cOne(o.dash,["dashed","dotted"]);if(da)n.dash=da;','const da=cOne(o.dash,["dashed","dotted"]);if(da)n.dash=da;{const v=cOne(o.bdash,["dashed","dotted"]);if(v)n.bdash=v}{const v=cOne(o.tcase,["upper","lower","title"]);if(v)n.tcase=v}{const v=cOne(o.align,["center","right"]);if(v)n.align=v}{const v=cOne(o.ff,["serif","mono","rounded","hand"]);if(v)n.ff=v}{const v=cOne(o.bline,["curve","straight","elbow","rounded"]);if(v)n.bline=v}{const v=cOne(o.bw,["thin","thick"]);if(v)n.bw=v}if(o.uline===true)n.uline=true;')
s=rep(s,'out.spacing=Math.max(.5,Math.min(2,cNum(m.spacing,1)));','out.spacing=Math.max(.5,Math.min(2,cNum(m.spacing,1)));{const v=cOne(m.ff,["serif","mono","rounded","hand"]);if(v)out.ff=v;const b=cOne(m.bw,["thin","thick"]);if(b)out.bw=b}')
s=rep(s,'const MAPKEYS=["title","named","sheet","root","floats","zones","rels","layout","theme","line","rainbow","spacing","bg","pal","xm"];','const MAPKEYS=["title","named","sheet","root","floats","zones","rels","layout","theme","line","rainbow","spacing","bg","pal","xm","ff","bw"];')
s=rep(s,'const STYLE_KEYS=["color","fill","shape","bold","italic","size","strike","tc"];','const STYLE_KEYS=["color","fill","shape","bold","italic","size","strike","tc","uline","tcase","align","ff","bdash","bline","bw","dash"];')
s=rep(s,'const sig=n=>JSON.stringify([n.dash,n.w,','const sig=n=>JSON.stringify([n.uline,n.tcase,n.align,n.ff,n.bdash,n.bline,n.bw,n.dash,n.w,')
# AI operations know the new fields
s=rep(s,'''    if("branch_pattern" in f){''','''    for(const [k,p,ok] of [["underline","uline",null],["text_case","tcase",["upper","lower","title"]],["align","align",["center","right"]],["font","ff",["serif","mono","rounded","hand"]],["border_pattern","bdash",["dashed","dotted"]],["branch_shape","bline",["curve","straight","elbow","rounded"]],["branch_width","bw",["thin","thick"]]])if(k in f){const v=f[k];if(!ok){v?n[p]=true:del(p);continue}if(v==null||v===""||v==="none"||v==="auto"||v==="left"||v==="solid"||v==="normal"||v==="default"){del(p);continue}if(!ok.includes(v))throw new Error(`${k} must be one of ${ok.join(" ")}`);n[p]=v}
    if("branch_pattern" in f){''')
s=rep(s,'width (60-800 px text width, or null for automatic).','width (60-800 px text width, or null for automatic), underline (true/false), text_case (none upper lower title), align (left center right), font (default serif mono rounded hand), border_pattern (solid dashed dotted), branch_shape (curve straight elbow rounded), branch_width (thin normal thick).')
s=rep(s,'"background":"#rrggbb|none"?,"title":"…"?}','"background":"#rrggbb|none"?,"title":"…"?,"font":"default|serif|mono|rounded|hand"?,"branch_width":"thin|normal|thick"?}')
s=rep(s,'''if("title" in o){M.title=cStr(o.title,500)||M.title;M.named=true}return {}}''','''if("title" in o){M.title=cStr(o.title,500)||M.title;M.named=true}if("font" in o){if(o.font==="default"||!o.font)delete M.ff;else if(FFS[o.font])M.ff=o.font;else throw new Error("font must be default serif mono rounded or hand")}if("branch_width" in o){if(o.branch_width==="normal"||!o.branch_width)delete M.bw;else if(["thin","thick"].includes(o.branch_width))M.bw=o.branch_width;else throw new Error("branch_width must be thin, normal or thick")}return {}}''')
s=rep(s,'for(const k of ["layout","theme","line","rainbow","spacing","bg","title"])if(JSON.stringify(A[k])','for(const k of ["layout","theme","line","rainbow","spacing","bg","title","ff","bw"])if(JSON.stringify(A[k])')

# ---------- Style tab in Xmind's order of sections ----------
s=rep(s,'''  h+=sec("Shape",`<div class="seg" id="fshape" style="flex-wrap:wrap">${[["","Auto"],["box",tz("Rounded","圆角矩形")],["pill",tz("Capsule","胶囊")],["outline",tz("Outline","描边")],["line",tz("Underline","下划线")],["text",tz("No Border","无边框")],["solid",tz("Solid","实心")]].map''','''  h+=sec("Shape",`<div class="seg" id="fshape" style="flex-wrap:wrap">${[["","Auto"],["rect",tz("Rectangle","矩形")],["box",tz("Rounded Rectangle","圆角矩形")],["line",tz("Underline","下划线")],["dline",tz("Double-Underline","双下划线")],["ellipse",tz("Ellipse","椭圆形")],["diamond",tz("Diamond","菱形")],["para",tz("Parallelogram","平行四边形")],["pill",tz("Stadium","胶囊")],["hexagon",tz("Hexagon","长六边形")],["octagon",tz("Octagon","八边形")],["outline",tz("Outline","描边")],["text",tz("No Border","无边框")],["solid",tz("Solid","实心")]].map''')
s=rep(s,'''  h+=sec("Border and Branch",swatchRow("fcolor",n.color,COLORS));''','''  h+=sec("Border and Branch",swatchRow("fcolor",n.color,COLORS)+`<div class="seg" id="fbdash" style="margin-top:6px">${[["","Solid"],["dashed","Dashed"],["dotted","Dotted"]].map(([v,l])=>`<button data-v="${v}" class="${(n.bdash||"")===v?"on":""}" title="Border pattern">${l}</button>`).join("")}</div>`);''')
s=rep(s,'''<button id="fs" class="${n.strike?"on":""}" style="text-decoration:line-through" title="Strikethrough">S</button></div>''','''<button id="fs" class="${n.strike?"on":""}" style="text-decoration:line-through" title="Strikethrough">S</button><button id="fu" class="${n.uline?"on":""}" style="text-decoration:underline" title="Underline (Cmd+U)">U</button></div><div class="seg" id="fcase" title="Text case">${[["","Aa"],["upper","AA"],["lower","aa"],["title","Tt"]].map(([v,l])=>`<button data-v="${v}" class="${(n.tcase||"")===v?"on":""}" data-no-i18n>${l}</button>`).join("")}</div><div class="seg" id="falign">${[["","Left"],["center","Center"],["right","Right"]].map(([v,l])=>`<button data-v="${v}" class="${(n.align||"")===v?"on":""}">${l}</button>`).join("")}</div><select id="ffont" class="fsel" title="Font">${[["","Default"],["serif","Serif"],["mono","Monospace"],["rounded","Rounded"],["hand","Handwriting"]].map(([v,l])=>`<option value="${v}" ${(n.ff||"")===v?"selected":""}>${l}</option>`).join("")}</select></div>''')
s=rep(s,'''  if(!multi&&n!==LROOT)h+=sec("Branch Line Pattern",`<div class="seg" id="fdash">${[["","Solid"],["dashed","Dashed"],["dotted","Dotted"]].map(([v,l])=>`<button data-v="${v}" class="${(n.dash||"")===v?"on":""}">${l}</button>`).join("")}</div>`);''','''  if(n!==LROOT)h+=sec("Branch",`<div class="seg" id="fbline" style="flex-wrap:wrap;margin-bottom:6px">${[["","Default"],["curve","Curved"],["straight","Straight"],["elbow","Elbow"],["rounded","Rounded"]].map(([v,l])=>`<button data-v="${v}" class="${(n.bline||"")===v?"on":""}">${l}</button>`).join("")}</div><div class="seg" id="fdash" style="margin-bottom:6px">${[["","Solid"],["dashed","Dashed"],["dotted","Dotted"]].map(([v,l])=>`<button data-v="${v}" class="${(n.dash||"")===v?"on":""}">${l}</button>`).join("")}</div><div class="seg" id="fbw">${[["thin","Thin"],["","Normal"],["thick","Thick"]].map(([v,l])=>`<button data-v="${v}" class="${(n.bw||"")===v?"on":""}">${l}</button>`).join("")}</div><button class="btn small" id="farrow" style="margin-top:6px">End Arrow…</button>`);
  h+=sec("Colored Branch",`<label class="toggle"><span>Colored Branch</span><input type="checkbox" id="frain" ${M.rainbow?"checked":""}></label>`);''')
s=rep(s,'''  if(!multi)h+=`<div class="small muted">${countNodes(n)-1} subtopics below</div>`;''','''  h+=`<div style="margin:6px 0 10px"><button class="btn" id="freset">Reset Style</button></div>`;
  if(!multi)h+=`<div class="small muted">${countNodes(n)-1} subtopics below</div>`;''')
s=rep(s,'if($("fdash"))$("fdash").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("dash",b.dataset.v||null));','''if($("fdash"))$("fdash").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("dash",b.dataset.v||null));
  for(const [id,k] of [["fbdash","bdash"],["fcase","tcase"],["falign","align"],["fbline","bline"],["fbw","bw"]])if($(id))$(id).querySelectorAll("button").forEach(b=>b.onclick=()=>setProp(k,b.dataset.v||null));
  if($("fu"))$("fu").onclick=()=>setProp("uline",!n.uline||null);if($("ffont"))$("ffont").onchange=()=>setProp("ff",$("ffont").value||null);
  if($("frain"))$("frain").onchange=()=>commit(()=>{M.rainbow=$("frain").checked});if($("freset"))$("freset").onclick=resetStyle;
  if($("farrow"))$("farrow").onclick=()=>aiControl(tz("Put an arrow at the end of the branch line that leads into the selected topic(s).","在通向选中主题的分支线末端加上箭头。"));''')
# Map (canvas) tab: Xmind's sections
s=rep(s,'''  h+=sec("Options",`<label class="toggle"><span>Colored Branch</span>''','''  h+=sec("Global Font",`<select id="mfont" class="fsel">${[["","Default"],["serif","Serif"],["mono","Monospace"],["rounded","Rounded"],["hand","Handwriting"]].map(([v,l])=>`<option value="${v}" ${(M.ff||"")===v?"selected":""}>${l}</option>`).join("")}</select>`);
  h+=sec("Branch Line Width",`<div class="seg" id="mbw">${[["thin","Thin"],["","Default"],["thick","Thick"]].map(([v,l])=>`<button data-v="${v}" class="${(M.bw||"")===v?"on":""}">${l}</button>`).join("")}</div>`);
  h+=sec("Topic Display",`<button class="btn" id="munify">✦ Unify Sibling Topic Length</button><div class="small muted" style="margin-top:4px">Done by AI: gives each group of sibling topics the same width (one undo step).</div>`);
  h+=sec("Advanced Options",["Branch Free-Positioning","Flexible Floating Topic","Topic Overlap","Show All Notes","Auto-Color Floating Topics","Relationship Color Follows Theme"].map(l=>`<label class="toggle disabledsw" title="Not available in this app yet"><span>${l}</span><input type="checkbox" disabled></label>`).join("")+`<div class="small muted">Not available in this app yet.</div>`);
  h+=sec("Custom Themes",`<button class="btn" id="mcustom">✦ Customize Style…</button>`);
  h+=sec("Options",`<label class="toggle"><span>Colored Branch</span>''')
s=rep(s,'  ibody.querySelectorAll("[data-lay]").forEach(b=>b.onclick=()=>{commit(()=>{M.layout=b.dataset.lay});fit()});','''  ibody.querySelectorAll("[data-lay]").forEach(b=>b.onclick=()=>{commit(()=>{M.layout=b.dataset.lay});fit()});
  $("mfont").onchange=()=>commit(()=>{const v=$("mfont").value;if(v)M.ff=v;else delete M.ff});$("mbw").querySelectorAll("button").forEach(b=>b.onclick=()=>commit(()=>{if(b.dataset.v)M.bw=b.dataset.v;else delete M.bw}));
  $("munify").onclick=()=>aiControl(tz("Unify sibling topic length: for every group of sibling topics, set the same width on all of them (the widest one's natural width, between 120 and 400 px).","统一同级主题长度：每一组同级主题都设成同样的宽度（取其中最宽的自然宽度，介于 120 到 400 像素之间）。"));
  $("mcustom").onclick=()=>{const t=prompt(tz("Describe the style you want (colors, font, branch lines, shapes):","描述你想要的风格（颜色、字体、分支线、形状）："),"");if(t&&t.trim())aiControl(tz("Customize the map's style: ","自定义导图风格：")+t.trim())};''')
s=rep(s,'sec("Theme",seg("ppth",th,[["dark","Dark"],["light","Light"]]))','sec("Change Theme",seg("ppth",th,[["dark","Dark"],["light","Light"]]))')
s=rep(s,'''sec("Topic as a Slide",seg("ppdet",det?"1":"0",[["0","Main topics"],["1","Every branch"]]))''','''sec("Topic as a Slide",seg("ppdet",det?"1":"0",[["0","Main topics"],["1","Every branch"]]))+sec("Subtopics as a Slide",`<div class="small muted">Auto: each slide lists the topic's subtopics.</div>`)''')

# ---------- marker panel: Show Legend ----------
s=rep(s,'''<button data-v="illus" class="${markTab==="illus"?"on":""}">Illustration</button></div>`;''','''<button data-v="illus" class="${markTab==="illus"?"on":""}">Illustration</button></div>`;
  if(markTab==="marker")h+=`<div style="margin:-4px 0 8px"><button class="btn small" id="mklegend">Show Legend</button></div>`;''')
s=rep(s,'$("mktabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{markTab=b.dataset.v;renderInsp()});','$("mktabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{markTab=b.dataset.v;renderInsp()});if($("mklegend"))$("mklegend").onclick=showLegend;')

# ---------- context menus in Xmind's order ----------
a=s.index('function topicMenu(at){');b=s.index('stage.addEventListener("contextmenu",e=>{if(!M||')
s=s[:a]+'''function topicMenu(at){const n=primary();if(!n)return;const isRoot=n===M.root,fl=isFloat(n);
  const exp=[["png","PNG…"],["jpeg","JPEG…"],["svg","SVG…"],["pdf","PDF…"],["md","Markdown…"],["docx","Word…"],["xlsx","Excel…"],["pptx","PowerPoint (Pitch)…"],["opml","OPML…"],["textbundle","TextBundle…"]];
  showMenu(at,[{label:"Insert",sub:[{label:"Note",kbd:"Mod+Shift+N",fn:()=>fieldPop("note")},{label:"Label",kbd:"Mod+Shift+L",fn:()=>fieldPop("label")},{label:"To-Do",kbd:"Mod+Alt+T",fn:toggleTask},{label:"Task",fn:()=>aiControl(tz("Turn the selected topic into a task: add a to-do marker and labels for start date, due date and owner placeholders.","把选中的主题变成任务：加上待办标记，并用标签写上开始日期、截止日期和负责人占位。"))},{label:"Link",sub:[{label:"Webpage",kbd:"Mod+Shift+K",fn:()=>fieldPop("link")},{label:"Topic",fn:startTopicLink}]},"-",{label:"Attachment",fn:attachNote},{label:"Audio Note",fn:audioNote},"-",{label:"Marker",fn:()=>{markTab="marker";openInsp("marker")}},{label:"Sticker",fn:()=>{markTab="sticker";openInsp("marker")}},{label:"Illustration",fn:()=>{markTab="illus";openInsp("marker")}},{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage()},{label:"Equation",fn:()=>eqPop()}]},
   "-",...(aiOK?[{label:"Grow Ideas",sub:[{label:"Auto",fn:()=>runTopicAI("grow")},{label:"On Demand…",fn:()=>aiOnDemand("grow")}]},{label:"AI Work Breakdown",sub:[{label:"Auto",fn:()=>runTopicAI("breakdown")},{label:"On Demand…",fn:()=>aiOnDemand("breakdown")}]},{label:"More AI…",fn:()=>aiTopicMenu(n,at)},"-"]:[]),
   {label:"Cut",kbd:"Mod+X",fn:()=>menuCopy(true),disabled:isRoot},{label:"Copy",kbd:"Mod+C",fn:()=>menuCopy(false)},{label:"Paste",kbd:"Mod+V",fn:menuPaste},{label:"Duplicate",kbd:"Mod+D",fn:duplicate,disabled:isRoot},"-",
   {label:"Delete",kbd:"Backspace",fn:deleteSel,danger:true,disabled:isRoot},{label:"Delete Single Topic",kbd:"Mod+Backspace",fn:deleteSingle,disabled:isRoot},{label:"Clear Text",fn:()=>commit(()=>{for(const id of sel){const x=BY.get(id);if(x)x.text=""}})},"-",
   {label:"Copy Style",kbd:"Mod+Alt+C",fn:copyStyle},{label:"Paste Style",kbd:"Mod+Alt+V",fn:pasteStyle,disabled:!styleClip},{label:"Reset Style",kbd:"Mod+Alt+0",fn:resetStyle},"-",
   {label:"Select",sub:[{label:"All Subtopics",fn:()=>selectWhere("descendants"),disabled:!n.children.length},{label:"All Siblings",fn:()=>selectWhere("siblings")},{label:"All Same Level Topics",fn:()=>selectWhere("level")},"-",{label:"Select All",kbd:"Mod+A",fn:()=>selectWhere("all")}]},"-",
   {label:"Fold Subtopic",kbd:"Mod+/",fn:()=>toggleCollapse(),disabled:!n.children.length},{label:"Fold All Sub-Branches",kbd:"Mod+Alt+/",fn:foldAllSub,disabled:!n.children.length},"-",
   {label:"Export Branch To",sub:exp.map(([k,l])=>({label:l,fn:()=>exportBranch(n.id,k)}))},{label:"Print Branch…",fn:()=>exportBranch(n.id,"pdf")},"-",
   {label:focusId===n.id?"Show All Branches":"Show Branch Only",kbd:"Mod+;",fn:()=>setFocus(focusId===n.id?null:n.id)},"-",
   {label:"Arrange",disabled:isRoot,sub:[{label:"Bring to Front",kbd:"Mod+Alt+↑",fn:()=>arrangeSel("front")},{label:"Send to Back",kbd:"Mod+Alt+↓",fn:()=>arrangeSel("back")},{label:"Move Forward",kbd:"Alt+↑",fn:()=>moveSibling(-1)},{label:"Move Backward",kbd:"Alt+↓",fn:()=>moveSibling(1)}]},{label:"Align Floating Topic",fn:alignFloats,disabled:!fl},{label:"New Sheet From Topic",fn:sheetFromTopic,disabled:isRoot},"-",
   {label:"Reset Position",fn:()=>resetPos(n),disabled:!(fl||n.side)},
   ...(!isRoot&&!fl&&!focusId?[{label:"Detach as Floating Topic",fn:detachSel}]:[]),...(fl&&!focusId?[{label:"Group into Zone",fn:addZone}]:[])])}
'''+s[b:]
a=s.index('stage.addEventListener("contextmenu",e=>{if(!M||');b=s.index('async function copyText')
s=s[:a]+'''stage.addEventListener("contextmenu",e=>{if(!M||e.target.closest(".n")||e.target.closest(".float")||e.target===editor)return;e.preventDefault();const w=toWorld(e.clientX,e.clientY);
  showMenu({x:e.clientX,y:e.clientY},[{label:"Paste",kbd:"Mod+V",fn:menuPaste},"-",{label:"Create Zone",fn:()=>{const f=[...sel].map(i=>BY.get(i)).filter(n=>n&&isFloat(n));if(f.length)addZone();else toast(tz("Select floating topics first, then Create Zone groups them.","请先选中自由主题，再用“创建专区”把它们编成一组。"))}},{label:"Insert Floating Topic",fn:()=>addFloat(w.x,w.y),disabled:!!focusId},{label:"Insert Relationship",kbd:"Mod+Shift+R",fn:startRel,disabled:!primary()},"-",{label:"Fold All Sub-Branches",kbd:"Mod+Alt+/",fn:()=>{setSel(M.root.id);foldAllSub()}},"-",{label:"Go to Central Topic",kbd:"Mod+R",fn:gotoCentral},{label:"Select",sub:[{label:"Select All",kbd:"Mod+A",fn:()=>selectWhere("all")}]},
   ...(aiOK?["-",{label:"Map Refine",fn:()=>aiControl(tz("Refine the map: fix typos, make sibling titles parallel and short, without changing the meaning.","润色导图：修正错别字，让同级标题简短并保持一致的句式，不改变意思。"))},{label:"Reorganize",fn:()=>aiControl(tz("Reorganize the map into clearer groups: merge duplicates, move topics under the best parent and keep every idea.","把导图重新整理成更清晰的分组：合并重复项，把主题移到最合适的上级，保留所有想法。"))}]:[])])});
'''+s[b:]
a=s.index('function sheetMenu(id,at){');b=s.index('function ensureGroup(){')
s=s[:a]+'''var sheetClip=null;
function sheetMenu(id,at){const m=maps.find(x=>x.id===id);if(!m)return;const n=m.src?.group?groupMaps(m.src.group).length:1;
  showMenu(at,[{label:"Rename",fn:()=>renameSheet(id)},"-",{label:"Copy",fn:()=>{sheetClip=JSON.parse(JSON.stringify(m));toast(tz("Sheet copied","画布已拷贝"))}},{label:"Paste",disabled:!sheetClip,fn:()=>pasteSheet()},{label:"Duplicate",fn:()=>duplicateSheet(m)},{label:"Delete",danger:true,disabled:n<2,fn:()=>deleteMap(m)},"-",{label:"New Sheet",kbd:"Mod+Alt+N",fn:addSheet},{label:"Save Sheet As…",fn:async()=>{try{await saveTyped(safeName(sheetName(m))+".xmind",await toXmind([m]))}catch(e){toast("Saving failed: "+(e?.message||"unknown error"))}}}])}
async function pasteSheet(){if(!sheetClip||!M)return;ensureGroup();const list=groupMaps(M.src.group);const c=JSON.parse(JSON.stringify(sheetClip));c.id=uid();c.created=c.updated=Date.now();c.src={...M.src,order:Math.max(...list.map(x=>x.src.order??0))+1};c.sheet=(sheetName(sheetClip)||"")+tz(" copy"," 副本");c.named=true;const cc=cleanMap(c);if(!cc)return;maps.push(cc);await DB.put(cc);openMap(cc.id)}
'''+s[b:]

# ---------- helpers + Xmind default shortcuts ----------
s=rep(s,'/* ---------- welcome map ---------- */','''/* a control the original has, carried out by AI: one prepared request through the same tools (one undo step, verified chip) */
function aiControl(req){if(!M)return;if(!aiOK){toast(tz("This control is done by AI, and Claude isn't available here. Open the app in Claude to use it.","这个功能由 AI 完成，这里用不了 Claude。请在 Claude 里打开这个 app。"));return}askClaude(req)}
function aiOnDemand(kind){const n=primary();if(!n)return;if(!aiOK){toast("Claude isn't available here. Open the app in Claude to use AI.");return}aiTopicMenu(n);const i=$("aimin");if(i){i.placeholder=kind==="grow"?tz("What ideas do you want? e.g. “risks and costs”","想要什么方向的想法？例如“风险和成本”"):tz("How should the work be broken down? e.g. “by week”","想怎么拆分工作？例如“按周”");i.onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){e.preventDefault();const v=i.value.trim();closeAiMenu();runTopicAI(kind,v?{instr:v}:{})}else if(e.key==="Escape"){e.preventDefault();closeAiMenu();stage.focus()}}}}
function resetPos(n){commit(()=>{if(isFloat(n)){const k=M.floats.indexOf(n);n.fx=BBOX.x+BBOX.w/2-80+(k%3)*40;n.fy=BBOX.y+BBOX.h+60}delete n.side})}
function attachNote(){toast(tz("New attachments can't be stored here: a web page can't keep files beside the map. Attachments already inside .xmind files are kept and saved back. Use a link or a note instead.","这里不能新增附件：网页无法把文件存在导图旁边。.xmind 文件里已有的附件会保留并存回。可以改用链接或笔记。"))}
function audioNote(){const n=primary();if(!n)return;if(dictation){fieldPop("note");setTimeout(()=>toggleDictation(n.id),30)}else toast(tz("Audio notes are recorded as text here (dictation into the note), and dictation isn't available in this window.","这里的语音备注会转成笔记文字（听写），但这个窗口里用不了听写。"))}
async function exportBranch(id,kind){if(!M||!BY.get(id))return;const was=focusId;setFocus(id);await new Promise(r=>setTimeout(r,30));try{if(["jpeg","pptx"].includes(kind))await exportExtra(kind);else await doExport(kind)}finally{setFocus(was||null)}}
function showLegend(){if(!M)return;const used=new Map();walkAll(M,n=>{for(const m of n.markers||[])used.set(m,(used.get(m)||0)+1)});
  $("sheetin").innerHTML=`<div class="sethead"><h2>Legend</h2><button class="ib" id="sheetx" title="Close">${ic("x")}</button></div>${used.size?`<div class="keylist">${[...used].map(([m,c])=>`<span style="display:flex;align-items:center;gap:8px"><svg width="18" height="18" viewBox="0 0 18 18">${markerSVG(m,1,1,16)}</svg><span>${esc(markerTitle(m))}</span></span><kbd>${c}</kbd>`).join("")}</div>`:`<p class="muted">No markers in this map yet.</p>`}`;
  $("sheet").hidden=false;$("sheetx").onclick=closeSheet}
/* format painter: copy the selected topic's style, paste it on the next topic clicked */
var painting=false;function startPaint(){if(!primary())return;copyStyle();painting=true;document.body.classList.add("painting");toast(tz("Format Painter: click a topic to apply the style. Esc cancels.","样式刷：点击一个主题应用样式，按 Esc 取消。"))}
function stopPaint(){painting=false;document.body.classList.remove("painting")}
stage.addEventListener("pointerdown",e=>{if(!painting)return;const nd=e.target.closest?.(".n");if(!nd)return;e.preventDefault();e.stopPropagation();setSel(nd.dataset.id);pasteStyle();stopPaint()},true);
/* the floating toolbar above the selected topic, and the round + buttons */
function placeFTB(){const t=$("ftb"),sb=$("addsib");const n=M&&primary();const show=n&&view==="map"&&sel.size===1&&!editing&&!GH&&!GEN&&!presenting&&$("home").hidden&&store.get("ftb",true);
  if(!show){t.hidden=true;sb.hidden=true;return}const g=G.get(n.id);if(!g){t.hidden=true;sb.hidden=true;return}
  t.hidden=false;$("ftgrow").hidden=!aiOK;const r=stage.getBoundingClientRect();const tw=t.offsetWidth,th=t.offsetHeight;let x=(g.x+g.w/2)*V.k+V.x-tw/2,y=g.y*V.k+V.y-th-10-(g.co?g.coH*V.k:0);if(y<6)y=(g.y+g.h)*V.k+V.y+28;t.style.left=clamp(x,6,Math.max(6,r.width-tw-6))+"px";t.style.top=y+"px";
  const canSib=n!==M.root&&!isFloat(n);sb.hidden=!canSib||!store.get("addbtn",true);if(canSib){sb.style.left=((g.x+g.w/2)*V.k+V.x-9)+"px";sb.style.top=((g.y+g.h)*V.k+V.y+5)+"px"}}
$("ftgrow").onclick=e=>{e.stopPropagation();const n=primary();if(!n)return;const r=$("ftgrow").getBoundingClientRect();showMenu({x:r.left,y:r.bottom+4},[{head:"Grow Ideas"},{label:"Auto",fn:()=>runTopicAI("grow")},{label:"On Demand…",fn:()=>aiOnDemand("grow")},"-",{head:"AI Work Breakdown"},{label:"Auto",fn:()=>runTopicAI("breakdown")},{label:"On Demand…",fn:()=>aiOnDemand("breakdown")},"-",{label:"More AI…",kbd:"",fn:()=>aiTopicMenu(n)}])};
$("ftrel").onclick=()=>startRel();$("ftmark").onclick=()=>{markTab="marker";openInsp("marker")};$("ftimg").onclick=()=>pickImage();$("ftnote").onclick=()=>fieldPop("note");$("fttodo").onclick=()=>toggleTask();$("ftpaint").onclick=()=>startPaint();
$("addsib").onclick=e=>{e.stopPropagation();addSibling()};
for(const id of ["ftb","addsib"]){$(id).addEventListener("pointerdown",e=>e.stopPropagation());$(id).addEventListener("dblclick",e=>e.stopPropagation())}
/* "Edited" under the file name, and Save / Don't Save / Cancel when closing an edited file */
var EDITED=new Set();
function markEdited(){if(!M)return;EDITED.add(M.src?.group||M.id);syncEdited()}
function syncEdited(){const st=$("savest");if(!M||!st)return;const ed=EDITED.has(M.src?.group||M.id);st.classList.toggle("edited",ed);st.textContent=ed?tz("Edited","已编辑"):tz("Saved on this device","已存到本机");st.title=tz("Every change is kept on this computer. Press "+K("Mod+S")+" to save the .xmind file.","每次修改都保存在这台电脑上。按 "+K("Mod+S")+" 保存 .xmind 文件。")}
function askSaveThen(m,then){const key=m.src?.group||m.id;if(!EDITED.has(key)||!m.src){then();return}const d=$("savedlg");d.hidden=false;$("sdsave").focus();
  const done=()=>{d.hidden=true};$("sdsave").onclick=async()=>{done();if(M!==m)openMap(m.id);await saveOriginal();EDITED.delete(key);then()};$("sdno").onclick=()=>{done();then()};$("sdcancel").onclick=done}
$("savedlg").addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();$("savedlg").hidden=true}});
/* Xmind's default keys that the existing handlers don't cover (shortcuts.tsv) */
addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(painting&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();stopPaint();return}
  if(GH||GEN||!$("gendlg").hidden||!$("tpls").hidden||!$("sheet").hidden||!$("pal").hidden||!$("savedlg").hidden||presenting||pitching)return;
  const m=mod(e),k=e.key,c=e.code;const go=f=>{e.preventDefault();e.stopImmediatePropagation();f()};
  if(m&&e.shiftKey&&c==="KeyH")return go(()=>toggleHome(true));
  if(m&&!e.shiftKey&&!e.altKey&&c==="KeyJ"&&$("home").hidden&&M)return go(toggleChat);
  if(m&&!e.shiftKey&&c==="KeyT"&&!e.altKey)return go(newTab);
  if(m&&e.shiftKey&&c==="KeyT")return go(()=>{store.set("tabbar",!store.get("tabbar",true));renderTabs()});
  if(m&&!e.shiftKey&&c==="KeyW"&&!e.altKey)return go(closeWindow);
  if(!$("home").hidden||!M||inField(e.target))return;
  if(m&&e.shiftKey&&c==="KeyM")return go(()=>setView(view==="map"?"outline":"map"));
  if(m&&e.shiftKey&&(c==="BracketLeft"||c==="BracketRight")){const g=M.src?.group?groupMaps(M.src.group):[M];const i=g.indexOf(M);const j=i+(c==="BracketRight"?1:-1);if(g[j])return go(()=>openMap(g[j].id));return}
  if(e.ctrlKey&&k==="Tab"&&TABS.length>1){const i=TABS.findIndex(id=>sameFile(tabFile(id),M));const j=(i+(e.shiftKey?-1:1)+TABS.length)%TABS.length;return go(()=>openMap(TABS[j]))}
  if(view!=="map")return;
  if(!isMac&&e.ctrlKey&&!e.shiftKey&&c==="KeyY")return go(redo);
  if(m&&e.altKey&&c==="KeyT")return go(toggleTask);
  if(m&&!e.shiftKey&&!e.altKey&&c==="KeyU"&&primary())return go(()=>setProp("uline",!primary().uline||null));
  if(m&&e.altKey&&c==="KeyU"&&primary())return go(()=>{const n=primary(),d=DEPTH.get(n.id);const st={};for(const x of STYLE_KEYS)if(n[x]!==undefined)st[x]=n[x];commit(()=>walkAll(M,(x,dd)=>{if(x!==n&&DEPTH.get(x.id)===d){for(const y of STYLE_KEYS)delete x[y];Object.assign(x,JSON.parse(JSON.stringify(st)))}}))});
  if(m&&e.shiftKey&&(c==="Period"||c==="Comma")&&primary())return go(()=>{const order=["s","","l","xl"];const cur=order.indexOf(primary().size||"");const nx=order[clamp(cur+(c==="Period"?1:-1),0,3)];setProp("size",nx||null)});
  if(m&&e.shiftKey&&c==="Minus"&&primary())return go(()=>commit(()=>{for(const id of sel){const x=BY.get(id);if(!x)continue;for(const y of [...STYLE_KEYS,"markers","labels","note","link","image","callout","num","struct"])delete x[y]}}));
  if(e.shiftKey&&e.altKey&&!m&&["Digit1","Digit2","Digit3","Digit0"].includes(c))return go(()=>quickStyle({Digit1:"vi",Digit2:"im",Digit3:"co",Digit0:""}[c]));
  if(m&&e.altKey&&(k==="ArrowUp"||k==="ArrowDown")&&primary()&&primary()!==M.root)return go(()=>arrangeSel(k==="ArrowUp"?"front":"back"));
  if(k==="Insert"&&!m)return go(addChild);
},true);
/* the top-bar AI: a chat beside the map that knows the map and the selection (Cmd/Ctrl+J) */
function toggleChat(){if(!aiOK){toast("Claude isn't available here. Open the app in Claude to use AI.");return}if(!inspHidden()&&insTab==="ai")toggleInsp(false);else{openInsp("ai");setTimeout(()=>$("askin")?.focus(),30)}}
/* ---------- welcome map ---------- */''')
# AI button = chat; Cmd+J = chat; topic AI lives on the floating toolbar and the context menu
s=rep(s,'$("bAI").onclick=()=>{const n=primary();if(n&&view==="map"&&M)aiTopicMenu(n);else openPalette()};','$("bAI").onclick=()=>toggleChat();')
s=rep(s,'''  if(mod(e)&&kc(e,"KeyJ")&&!e.shiftKey&&!e.altKey){if(!$("home").hidden||!M||inField(e.target))return;e.preventDefault();e.stopImmediatePropagation();const n=primary();if(n)aiTopicMenu(n);else toast(tz("Select a topic first, or press "+K("Mod+K")+" to ask about the whole map.","请先选中一个主题，或按 "+K("Mod+K")+" 对整张导图提问。"))}''','')
s=rep(s,'<button class="aib" id="bAI" title="AI (Cmd+J at a topic, Cmd+K for anything)">','<button class="aib" id="bAI" title="AI Chat about this map (Cmd+J)">')
s=rep(s,'{label:"AI at the Topic…",kbd:"Mod+J",fn:()=>{if(has)aiTopicMenu(n);else toast("Select a topic first.")},disabled:noMap}','{label:"AI at the Topic…",fn:()=>{if(has)aiTopicMenu(n);else toast("Select a topic first.")},disabled:noMap},{label:"AI Chat",kbd:"Mod+J",fn:toggleChat,disabled:d}')
s=rep(s,'{label:"AI Conversation",fn:()=>openInsp("ai"),disabled:d}','{label:"AI Conversation",fn:()=>openInsp("ai"),disabled:d}')
s=rep(s,'["AI at the topic","Mod+J"],','["AI chat about this map","Mod+J"],["Home","Mod+Shift+H"],["To-Do","Mod+Alt+T"],["Underline","Mod+U"],["Switch Mind Map / Outliner","Mod+Shift+M"],["Quick Style: Very Important / Important / Cross Out / Default","Shift+Alt+1 / 2 / 3 / 0"],["Bring to Front / Send to Back","Mod+Alt+↑ / ↓"],["Bigger / Smaller Text","Mod+Shift+. / ,"],["Keep Text Only","Mod+Shift+-"],["Previous / Next Sheet","Mod+Shift+[ / ]"],')
s=rep(s,'const ai=t(tz("AI: ⌘J at a topic, ⌘K for anything","AI：在主题上按 ⌘J，任何事按 ⌘K"),','const ai=t(tz("AI: Grow Ideas on a topic, ⌘J to chat","AI：主题上的扩展想法，⌘J 聊天"),')
# floating toolbar follows the view; the AI dot gives way to it
s=rep(s,'function placeAiDot(){const d=$("aidot");if(!d)return;','function placeAiDot(){placeFTB();const d=$("aidot");if(!d)return;d.hidden=true;return;')
# selection-wide helpers: descendants
s=rep(s,'else if(kind==="siblings"){','else if(kind==="descendants"){walk(n,x=>{if(x!==n)ids.push(x.id)})}else if(kind==="siblings"){')
# Edited state + Help menu + Settings tabs
s=rep(s,'function scheduleSave(){if(!M)return;$("savest").textContent="Editing…";','function scheduleSave(){if(!M)return;markEdited();')
s=rep(s,'if(m===M){const st=$("savest");st.textContent=ok?"Saved":(DB.db||DB.canLS?"Not saved: storage is full":"Not kept after closing");','if(m===M){const st=$("savest");if(ok)syncEdited();else st.textContent=(DB.db||DB.canLS?"Not saved: storage is full":"Not kept after closing");')
s=rep(s,'$("mtitle").value=fileTitle(M);sizeTitle();$("savest").textContent="Saved";','$("mtitle").value=fileTitle(M);sizeTitle();syncEdited();')
s=rep(s,'if(ok&&!M.src){M.src={name:base+".xmind",fmt:"xmind"};scheduleSave()}','if(ok){EDITED.delete(M.src?.group||M.id);if(!M.src){M.src={name:base+".xmind",fmt:"xmind"};saveMap(M)}syncEdited()}')
s=rep(s,'''   ["Help",[{label:"Keyboard Shortcuts",kbd:"Mod+Shift+/",fn:showHelp},''','''   ["Help",[{label:"Sign In",fn:()=>showSettings("general")},{label:"News",disabled:true,right:tz("needs Xmind's server","需要 Xmind 服务器")},{label:"User Guide",fn:showSaveHelp},{label:"Feedback",disabled:true,right:tz("needs Xmind's server","需要 Xmind 服务器")},{label:"Key Assist",kbd:"Mod+Shift+/",fn:showHelp},{label:"Quick Start",fn:()=>{const w=maps.find(m=>m.title===tz("Welcome","欢迎"));if(w)openFromHome(w.id);else{const x=welcomeMap();maps.push(x);DB.put(x);openFromHome(x.id)}}},"-",{label:"Keyboard Shortcuts",kbd:"Mod+Shift+/",fn:showHelp},''')
s=rep(s,'''function closeTab(id){if(GEN)return;const i=TABS.indexOf(id);if(i<0)return;const m=tabFile(id);''','''function closeTab(id,ok){if(GEN)return;const i=TABS.indexOf(id);if(i<0)return;const m=tabFile(id);if(!ok&&m)return askSaveThen(m,()=>closeTab(id,true));''')
s=rep(s,'function showHelp(){const rows=[','function helpRows(){return [')
s=rep(s,'["Outliner: new topic / indent / outdent","Enter / Tab / Shift+Tab"]];','["Outliner: new topic / indent / outdent","Enter / Tab / Shift+Tab"]]}\nfunction showHelp(){const rows=helpRows();')
s=rep(s,'aiOK=!!sample;applyAIVisibility();','applyAppearance();aiOK=!!sample;applyAIVisibility();')
lib.save(s)
# the chat panel's topic chips use the same reviewable flow as the floating toolbar
s=lib.load()
s=lib.rep(s,'if(n){$("aiexp").onclick=()=>aiExpand(false);$("aideep").onclick=()=>aiExpand(true);$("aisum").onclick=aiSummarize;$("airw").onclick=()=>aiRewrite()}','if(n){$("aiexp").onclick=()=>runTopicAI("grow");$("aideep").onclick=()=>runTopicAI("grow",{instr:"Brainstorm broadly: cover different angles (causes, options, risks, people, examples, next steps); give children where useful."});$("aisum").onclick=()=>runTopicAI("summary");$("airw").onclick=()=>runTopicAI("rephrase")}')
s=lib.rep(s,'const pt=insTab==="marker"?"Marker":"AI Conversation"','const pt=insTab==="marker"?"Marker":"AI Chat"')
lib.save(s)
