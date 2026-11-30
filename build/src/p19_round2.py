# Round 2 (coordinator, 2026-11-30): GAP = 0.
# Xmind's exact keys (Cmd+K = Link, command bar on Shift+Cmd+K with a visible button), the six Canvas switches
# working, branch end arrows, custom marker groups, Pitch slide layouts, Xmind-style colour-scheme popover,
# Set File Password as a real WebCrypto encrypted copy, Settings/any sheet makes the window behind inert.
import lib
s=lib.load();rep=lib.rep

# ---------- 1. keys ----------
s=rep(s,'if(m&&kc(e,"KeyK")&&!e.shiftKey&&!e.altKey){e.preventDefault();openPalette();return}','if(m&&kc(e,"KeyK")&&e.shiftKey&&!e.altKey){e.preventDefault();openPalette();return}')
s=rep(s,'if(m&&e.shiftKey&&kc(e,"KeyK")){e.preventDefault();if(primary())fieldPop("link");return}','if(m&&!e.shiftKey&&!e.altKey&&kc(e,"KeyK")){e.preventDefault();if(primary())fieldPop("link");else toast("Select a topic first.");return}')
s=s.replace('kbd:"Mod+Shift+K"','kbd:"@@LINK@@"').replace('["Link › Webpage","Mod+Shift+K"]','["Link › Webpage","@@LINK@@"]')
s=rep(s,'["Ask AI / search commands","Mod+K"]','["Ask AI / search commands","Mod+Shift+K"]')
s=rep(s,'{label:"Ask AI…",kbd:"Mod+K",fn:openPalette},{label:"Create with AI…"','{label:"Ask AI…",kbd:"Mod+Shift+K",fn:openPalette},{label:"Create with AI…"')
s=rep(s,'<span>Ask AI About the Map…</span><kbd>${esc(K("Mod+K"))}</kbd>','<span>Ask AI About the Map…</span><kbd>${esc(K("Mod+Shift+K"))}</kbd>')
s=s.replace('@@LINK@@','Mod+K')
a=s.index('<p class="muted small" style="margin:0 0 12px">The same keys as Xmind. Two differences: ');b=s.index('</p>',a)
s=s[:a]+'<p class="muted small" style="margin:0 0 12px">${esc(tz(`The same keys as Xmind. Added: ${K("Mod+Shift+K")} opens the AI command bar and ${K("Mod+J")} opens AI Chat. Drag a topic onto another to move it; drop on its top or bottom edge to reorder; drag one into empty space (or hold ${isMac?"⌥":"Alt"}) to make it a floating topic.`,`快捷键和 Xmind 一样。另外：${K("Mod+Shift+K")} 打开 AI 命令栏，${K("Mod+J")} 打开 AI 聊天。把主题拖到另一个主题上可以移动；拖到它的上边缘或下边缘可以调整顺序；拖到空白处（或按住 ${isMac?"⌥":"Alt"}）会变成自由主题。`))}'+s[b:]
a=s.index('<p class="small muted" style="margin:0 0 8px">The same keys as Xmind. Two differences: ');b=s.index('</p>',a)
s=s[:a]+'<p class="small muted" style="margin:0 0 8px">${esc(tz(`The same keys as Xmind. Added: ${K("Mod+Shift+K")} opens the AI command bar and ${K("Mod+J")} opens AI Chat.`,`快捷键和 Xmind 一样。另外：${K("Mod+Shift+K")} 打开 AI 命令栏，${K("Mod+J")} 打开 AI 聊天。`))}'+s[b:]
# a visible entry for the command bar, next to the AI button
s=rep(s,'<button class="aib" id="bAI"','<button class="ib" id="bCmd" title="Search Commands / Ask AI (Shift+Cmd+K)" data-ic="search"></button><button class="aib" id="bAI"')
s=rep(s,'$("bAI").onclick=()=>toggleChat();','$("bAI").onclick=()=>toggleChat();$("bCmd").onclick=()=>openPalette();')

# ---------- 2. Canvas switches ----------
s=rep(s,'''h+=sec("Advanced Options",["Branch Free-Positioning","Flexible Floating Topic","Topic Overlap","Show All Notes","Auto-Color Floating Topics","Relationship Color Follows Theme"].map(l=>`<label class="toggle disabledsw" title="Not available in this app yet"><span>${l}</span><input type="checkbox" disabled></label>`).join("")+`<div class="small muted">Not available in this app yet.</div>`);''',
 '''h=h.replace(`<div class="small muted" style="margin-top:4px">Done by AI: gives each group of sibling topics the same width (one undo step).</div>`,`<div class="small muted" style="margin-top:4px">Done by AI: gives each group of sibling topics the same width (one undo step).</div>`+[["notesAll","Show All Notes",false],["floatPlain","Auto-Color Floating Topics",true],].map(([k,l,inv])=>`<label class="toggle"><span>${l}</span><input type="checkbox" data-msw="${k}" data-inv="${inv?1:0}" ${(inv?!M[k]:!!M[k])?"checked":""}></label>`).join(""));
  h+=sec("Relationship",`<label class="toggle"><span>Relationship Color Follows Theme</span><input type="checkbox" data-msw="relPlain" data-inv="1" ${!M.relPlain?"checked":""}></label>`);
  h+=sec("Advanced Options",[["freePos","Branch Free-Positioning",false,"Drag an attached topic to place it freely; Reset Position puts it back."],["flexFloat","Flexible Floating Topic",false,"Floating topics stay floating when dropped on a topic (hold Alt to attach)."],["noOverlap","Topic Overlap",true,"Off: freely placed branches are nudged so they don't cover other topics."]].map(([k,l,inv,tip])=>`<label class="toggle" title="${tip}"><span>${l}</span><input type="checkbox" data-msw="${k}" data-inv="${inv?1:0}" ${(inv?!M[k]:!!M[k])?"checked":""}></label>`).join(""));''')
s=rep(s,'''  $("munify").onclick=''','''  ibody.querySelectorAll("[data-msw]").forEach(c=>c.onchange=()=>{const k=c.dataset.msw,inv=c.dataset.inv==="1";const v=inv?!c.checked:c.checked;commit(()=>{if(v)M[k]=true;else delete M[k]})});
  $("munify").onclick=''')
s=rep(s,'const MAPKEYS=["title","named","sheet","root","floats","zones","rels","layout","theme","line","rainbow","spacing","bg","pal","xm","ff","bw"];','const MAPKEYS=["title","named","sheet","root","floats","zones","rels","layout","theme","line","rainbow","spacing","bg","pal","xm","ff","bw","notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap"];')
s=rep(s,'{const v=cOne(m.ff,["serif","mono","rounded","hand"]);if(v)out.ff=v;const b=cOne(m.bw,["thin","thick"]);if(b)out.bw=b}','{const v=cOne(m.ff,["serif","mono","rounded","hand"]);if(v)out.ff=v;const b=cOne(m.bw,["thin","thick"]);if(b)out.bw=b;for(const k of ["notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap"])if(m[k]===true)out[k]=true}')
s=rep(s,'for(const k of ["layout","theme","line","rainbow","spacing","bg","title","ff","bw"])if(JSON.stringify(A[k])','for(const k of ["layout","theme","line","rainbow","spacing","bg","title","ff","bw","notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap"])if(JSON.stringify(A[k])')
# Show All Notes: the note under the topic text
s=rep(s,'  const g={id:n.id,n,d,st,f,lines:wr.lines,w:Math.ceil(cw+pad[0]*2),h:Math.ceil(h),','''  let nt=null,cwN=cw,hN=h;if(M?.notesAll&&n.note){const nf=`400 12px ${ffOf(n)}`;const nw=wrap(n.note.replace(/\\s+\\n/g,"\\n").slice(0,600),Math.max(150,Math.min(maxW,Math.max(cw,150))),nf);const ls=nw.lines.slice(0,8);if(nw.lines.length>8)ls[7]=ls[7]+" …";nt={lines:ls,h:ls.length*16+10};cwN=Math.max(cw,nw.w);hN=h+nt.h}
  const g={id:n.id,n,d,st,f,lines:wr.lines,w:Math.ceil(cwN+pad[0]*2),h:Math.ceil(hN),nt,''')
s=rep(s,'if(g.lbl.length){let lx=pad[0],ly=h-pad[1]-18;','''if(g.nt){const y0=h-pad[1]-g.nt.h+6;o+=`<path d="M${pad[0]} ${y0-3}H${w-pad[0]}" stroke="${tc}" stroke-opacity=".18" stroke-width="1"/><text class="ntx" font-family='${ffOf(n)}' font-size="12" fill="${tc}" fill-opacity=".72">${g.nt.lines.map((l,i)=>`<tspan x="${pad[0]}" y="${(y0+8+i*16).toFixed(1)}" dominant-baseline="central">${esc(l)}</tspan>`).join("")}</text>`}
  if(g.lbl.length){let lx=pad[0],ly=h-pad[1]-18-(g.nt?g.nt.h:0);''')
# Auto-Color Floating Topics (on by default, as in Xmind)
s=rep(s,'M.floats.forEach((f,i)=>{measureAll(f,T,1,M.root.children.length+i);sizeH(f)});','M.floats.forEach((f,i)=>{measureAll(f,M.floatPlain?{...T,pal:[T.line||T.muted]}:T,1,M.root.children.length+i);sizeH(f)});')
# Relationship Color Follows Theme (on by default): the line takes the colour of the topic it starts from
s=rep(s,'(M.rels||[]).forEach((rl,i)=>{const q=relGeom(rl);if(!q)return;const col=rl.color||T.muted;','(M.rels||[]).forEach((rl,i)=>{const q=relGeom(rl);if(!q)return;const col=rl.color||(!M.relPlain&&G.get(rl.from)?.color)||T.muted;')
# Branch Free-Positioning + Topic Overlap: per-topic offsets applied after layout
s=rep(s,'  {let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(const g of G.values()){x0=Math.min(x0,g.x);','''  if(M.freePos)applyFreePos(R);
  {let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(const g of G.values()){x0=Math.min(x0,g.x);''')
s=rep(s,'function shapePath(k,w,h){','''function applyFreePos(R){const shift=(n,dx,dy)=>walk(n,x=>{const g=G.get(x.id);if(g){g.x+=dx;g.y+=dy}});const subtree=n=>{const s=new Set();walk(n,x=>{s.add(x.id)});return s};
  walk(R,n=>{if(n===R||!n.off||!G.get(n.id))return;shift(n,n.off.x,n.off.y);
    if(M.noOverlap){const own=subtree(n);const box=()=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const id of own){const g=G.get(id);if(!g)continue;a=Math.min(a,g.x);b=Math.min(b,g.y);c=Math.max(c,g.x+g.w);d=Math.max(d,g.y+g.h)}return {a,b,c,d}};
      for(let k=0;k<80;k++){const q=box();let hit=false;for(const g of G.values()){if(own.has(g.id))continue;if(g.x<q.c+6&&g.x+g.w>q.a-6&&g.y<q.d+6&&g.y+g.h>q.b-6){hit=true;break}}if(!hit)break;shift(n,0,14)}}})}
function endMark(e,cg,tip,fr){const k=e.c.earrow;if(!tip||!k)return "";if(k==="dot")return `<circle cx="${tip.x.toFixed(1)}" cy="${tip.y.toFixed(1)}" r="3.4" fill="${cg.color}"/>`;return arrowHead(tip,fr,cg.color)}
function shapePath(k,w,h){''')
s=rep(s,'if(!tgt&&!drag.float&&!focusId&&drag.nodes.length===1&&(e.altKey||!nearMain))tgt={float:true};','''if(!tgt&&!drag.float&&M.freePos&&!e.altKey&&!focusId&&drag.nodes.every(n=>P.get(n.id)))tgt={free:true};
  if(!tgt&&!drag.float&&!focusId&&drag.nodes.length===1&&(e.altKey||!nearMain))tgt={float:true};''')
s=rep(s,'  if(drag.float&&!tgt){$("ov").innerHTML="";return}','''  if(drag.float&&!tgt){$("ov").innerHTML="";return}
  if(tgt?.free){for(const n of drag.nodes){const g=G.get(n.id);if(g)o+=`<rect x="${g.x+w.x-drag.w0.x}" y="${g.y+w.y-drag.w0.y}" width="${g.w}" height="${g.h}" rx="8" fill="${acc}" fill-opacity=".08" stroke="${acc}" stroke-width="1.5" stroke-dasharray="5 4"/>`}}''')
s=rep(s,'nodes.forEach(n=>walk(n,x=>{ex.add(x.id)}));drag={nodes,ex};','nodes.forEach(n=>walk(n,x=>{ex.add(x.id)}));drag={nodes,ex,w0:ptr?toWorld(ptr.sx,ptr.sy):w};')
s=rep(s,'  if(t.float){const n=d.nodes[0];commit(()=>detachFloat(n,d.w.x+6,d.w.y+20));setSel(n.id);return}','''  if(t.free){const dx=d.w.x-d.w0.x,dy=d.w.y-d.w0.y;commit(()=>{for(const n of d.nodes){const o=n.off||{x:0,y:0};n.off={x:Math.round(o.x+dx),y:Math.round(o.y+dy)}}});return}
  if(t.float){const n=d.nodes[0];commit(()=>detachFloat(n,d.w.x+6,d.w.y+20));setSel(n.id);return}''')
# Flexible Floating Topic: a dragged floating topic doesn't attach (Alt attaches)
s=rep(s,'  if(drag.float&&!tgt){const f=drag.float.n;','  if(drag.float&&M.flexFloat&&!e.altKey)tgt=null;\n  if(drag.float&&!tgt){const f=drag.float.n;')
s=rep(s,'if(o.uline===true)n.uline=true;','if(o.uline===true)n.uline=true;if(o.off&&typeof o.off==="object"){const x=cNum(o.off.x,0),y=cNum(o.off.y,0);if(x||y)n.off={x:Math.max(-20000,Math.min(20000,x)),y:Math.max(-20000,Math.min(20000,y))}}{const v=cOne(o.earrow,["arrow","dot"]);if(v)n.earrow=v}')
s=rep(s,'function resetPos(n){commit(()=>{','function resetPos(n){commit(()=>{delete n.off;')
s=rep(s,'{label:"Reset Position",fn:()=>resetPos(n),disabled:!(fl||n.side)}','{label:"Reset Position",fn:()=>resetPos(n),disabled:!(fl||n.side||n.off)}')
s=rep(s,'const sig=n=>JSON.stringify([n.uline,','const sig=n=>JSON.stringify([n.off,n.earrow,n.uline,')

# ---------- 3. end arrows ----------
s=rep(s,'  const line=e.c.bline||M.line||"curve";let d="";','  const line=e.c.bline||M.line||"curve";let d="";let tip=null,fr=null;')
s=rep(s,'    const x2=r?cg.x:cg.x+cg.w,y2=anchorY(cg);','    const x2=r?cg.x:cg.x+cg.w,y2=anchorY(cg);tip={x:x2,y:y2};fr={x:x2-(r?10:-10),y:y2};')
s=rep(s,'x2=cg.x+cg.w/2,y2=up?cg.y+cg.h:cg.y;','x2=cg.x+cg.w/2,y2=up?cg.y+cg.h:cg.y;tip={x:x2,y:y2};fr={x:x2,y:y2-sy*10};')
s=rep(s,'const x1=pg.x+pg.w-14,y1=pg.y+pg.h,x2=cg.x+cg.w,y2=anchorY(cg);','const x1=pg.x+pg.w-14,y1=pg.y+pg.h,x2=cg.x+cg.w,y2=anchorY(cg);tip={x:x2,y:y2};fr={x:x2+10,y:y2};')
s=rep(s,'const x1=pg.x+14,y1=pg.y+pg.h,x2=cg.x,y2=anchorY(cg);','const x1=pg.x+14,y1=pg.y+pg.h,x2=cg.x,y2=anchorY(cg);tip={x:x2,y:y2};fr={x:x2-10,y:y2};')
s=rep(s,'else if(e.k==="fish"){const y=anchorY(cg);','else if(e.k==="fish"){const y=anchorY(cg);tip={x:e.m?cg.x+cg.w:cg.x,y};fr={x:tip.x+(e.m?10:-10),y};')
s=rep(s,'''${e.c.dash?` stroke-dasharray="${e.c.dash==="dotted"?"1.5 4.5":"7 5"}"`:""}/>`;''','''${e.c.dash?` stroke-dasharray="${e.c.dash==="dotted"?"1.5 4.5":"7 5"}"`:""}/>`+endMark(e,cg,tip,fr);''')
s=rep(s,'<button class="btn small" id="farrow" style="margin-top:6px">End Arrow…</button>','<div class="small muted" style="margin:6px 0 3px">End</div><div class="seg" id="fearrow">${[["","None"],["arrow","Arrow"],["dot","Dot"]].map(([v,l])=>`<button data-v="${v}" class="${(n.earrow||"")===v?"on":""}">${l}</button>`).join("")}</div>')
a=s.index('if($("farrow"))$("farrow").onclick=');b=s.index(');',s.index('aiControl(',a))+2
s=s[:a]+'if($("fearrow"))$("fearrow").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("earrow",b.dataset.v||null));'+s[b:]
s=rep(s,'["branch_width","bw",["thin","thick"]]]','["branch_width","bw",["thin","thick"]],["end_arrow","earrow",["arrow","dot"]]]')
s=rep(s,'branch_width (thin normal thick).','branch_width (thin normal thick), end_arrow (none arrow dot: the end of the line into this topic).')
s=rep(s,'const STYLE_KEYS=["color","fill","shape","bold","italic","size","strike","tc","uline","tcase","align","ff","bdash","bline","bw","dash"];','const STYLE_KEYS=["color","fill","shape","bold","italic","size","strike","tc","uline","tcase","align","ff","bdash","bline","bw","dash","earrow"];')

# ---------- 4a. custom marker groups ----------
s=rep(s,'''SVG(id,1,1,16)}</svg></button>`).join("")}</div>`).join("")+`<div style="margin-top:12px"><button class="chipb${n&&taskState(n)?" on":""}" id="ftask">''','''SVG(id,1,1,16)}</svg></button>`).join("")}</div>`).join("")+customGroupsHTML(has)+`<div style="margin-top:12px"><button class="chipb${n&&taskState(n)?" on":""}" id="ftask">''')
s=rep(s,'if($("mklegend"))$("mklegend").onclick=showLegend;','if($("mklegend"))$("mklegend").onclick=showLegend;if($("mknew"))$("mknew").onclick=newMarkerGroup;ibody.querySelectorAll("[data-mkdel]").forEach(b=>b.onclick=()=>{const g=store.get("mkgroups",[]);g.splice(+b.dataset.mkdel,1);store.set("mkgroups",g);renderInsp()});')
# ---------- 4b. Pitch slide layouts ----------
s=rep(s,'sec("Delivery",seg("ppmode"','sec("Layout",seg("pplay",store.get("playout","cards"),[["cards","Cards"],["list","List"],["columns","Two Columns"],["center","Centered"],["title","Title Only"]]))+sec("Delivery",seg("ppmode"')
s=rep(s,'bind("ppmode","pmode");','bind("ppmode","pmode");bind("pplay","playout");')
s=rep(s,'el.className=cover?"cover":"";','el.className=(cover?"cover":"")+" lay-"+(["cards","list","columns","center","title"].includes(store.get("playout","cards"))?store.get("playout","cards"):"cards");')

# ---------- 5. colour schemes ----------
a=s.index('h+=sec("Color Theme",`<div class="grid2">');b=s.index('\n',a)
s=s[:a]+'''h+=sec("Color Theme",`<div class="csrow"><button class="csbtn" id="csbtn"><span class="csstrip">${curPal().map(c=>`<i style="background:${c}"></i>`).join("")}</span><span class="csname">${esc(curPalName())}</span>${ic("chev")}</button><button class="ib csplus" id="csplus" title="Custom Themes">${ic("plus")}</button></div><div id="cspop" class="pop" hidden></div><div class="csvars">${VARIANTS.map(k=>`<button class="csv${(M.theme||"auto")===k?" on":""}" data-th="${k}" title="${esc(THEMES[k].name)}">${variantSVG(k)}</button>`).join("")}</div>`);'''+s[b:]
s=rep(s,'  ibody.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{commit(()=>{M.theme=b.dataset.th;delete M.bg;delete M.pal;dropXmTheme()});applyCanvasTheme()});','''  ibody.querySelectorAll(".csvars [data-th]").forEach(b=>b.onclick=()=>{commit(()=>{M.theme=b.dataset.th;delete M.bg;dropXmTheme()});applyCanvasTheme()});
  $("csbtn").onclick=e=>{e.stopPropagation();const p=$("cspop");p.hidden=!p.hidden;if(!p.hidden)renderCsPop()};$("csplus").onclick=()=>customizeStyle();''')
s=rep(s,'  $("mcustom").onclick=()=>{const t=prompt(tz("Describe the style you want (colors, font, branch lines, shapes):","描述你想要的风格（颜色、字体、分支线、形状）："),"");if(t&&t.trim())aiControl(tz("Customize the map\'s style: ","自定义导图风格：")+t.trim())};','  $("mcustom").onclick=()=>customizeStyle();')

# ---------- 6. Set File Password: encrypted copy ----------
s=rep(s,'''{label:"Set File Password…",fn:NOTHERE(tz("File passwords aren't available: files are saved without encryption. Keep private .xmind files in an encrypted folder.","这里不能设置文件密码：文件不加密保存。私密的 .xmind 文件请放在加密的文件夹里。")),disabled:d}''','{label:"Set File Password…",fn:setFilePassword,disabled:d}')
s=rep(s,'async function importFiles(files){','async function importFiles(files){files=await unlockFiles(files);if(!files.length)return;return importFiles0(files)}\nasync function importFiles0(files){')

# ---------- helpers ----------
s=rep(s,'/* ---------- welcome map ---------- */','''/* a small text / password dialog (window.prompt is not available in every Claude window) */
function askDialog({title,text="",fields,ok}){return new Promise(res=>{const prev=document.activeElement;$("sheetin").innerHTML=`<div class="sethead"><h2>${esc(title)}</h2><button class="ib" id="sheetx" title="Close">${ic("x")}</button></div>${text?`<p class="small muted" style="margin:0 0 10px">${esc(text)}</p>`:""}${fields.map((f,i)=>`<label class="dlgf"><span>${esc(f.label)}</span><input id="dlg${i}" type="${f.type||"text"}" autocomplete="${f.type==="password"?"new-password":"off"}" placeholder="${esc(f.ph||"")}" value="${esc(f.value||"")}"></label>`).join("")}<p class="small" id="dlgerr" style="color:var(--danger);margin:4px 0 0"></p><div class="rowb" style="justify-content:flex-end;margin-top:10px"><button class="btn" id="dlgno">Cancel</button><button class="btn pri" id="dlgok">${esc(ok||"OK")}</button></div>`;
  $("sheet").hidden=false;const done=v=>{$("sheet").hidden=true;res(v);try{prev?.focus?.()}catch{}};$("sheetx").onclick=$("dlgno").onclick=()=>done(null);
  const go=()=>{const v=fields.map((f,i)=>$("dlg"+i).value);const err=fields.map((f,i)=>f.check?f.check(v[i],v):"").find(Boolean);if(err){$("dlgerr").textContent=err;return}done(v)};$("dlgok").onclick=go;
  fields.forEach((f,i)=>{$("dlg"+i).onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){e.preventDefault();go()}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();done(null)}}});setTimeout(()=>$("dlg0")?.focus(),20)})}
async function customizeStyle(){const v=await askDialog({title:tz("Custom Themes","自定义风格"),text:tz("Describe the style you want. AI restyles the map (colors, font, branch lines, shapes) in one undo step.","描述你想要的风格，AI 会一步改好导图的颜色、字体、分支线和形状（一步撤销）。"),fields:[{label:tz("Style","风格"),ph:tz("e.g. calm blues, rounded shapes, thin lines","例如：沉稳的蓝色、圆角形状、细线条")}],ok:tz("Apply with AI","用 AI 应用")});if(v&&v[0].trim())aiControl(tz("Customize the map's style: ","自定义导图风格：")+v[0].trim())}
/* custom marker groups (Xmind: 新建分组) — emoji markers, kept on this computer */
function customGroupsHTML(has){const gs=store.get("mkgroups",[]).filter(g=>g&&typeof g.name==="string"&&Array.isArray(g.items));return gs.map((g,i)=>`<div class="small muted mkgh" style="margin:8px 0 3px"><span data-no-i18n>${esc(g.name.slice(0,40))}</span><button class="ib" data-mkdel="${i}" title="Delete Group">${ic("x")}</button></div><div class="mkgrid">${g.items.slice(0,40).filter(x=>/^emoji:[^<>"'&]{1,12}$/.test(x)).map(id=>`<button class="mkb${has.has(id)?" on":""}" data-mk="${esc(id)}" title="${esc(id.slice(6))}"><svg width="18" height="18" viewBox="0 0 18 18">${markerSVG(id,1,1,16)}</svg></button>`).join("")}</div>`).join("")+`<div style="margin-top:8px"><button class="btn small" id="mknew">New Group</button></div>`}
async function newMarkerGroup(){const v=await askDialog({title:tz("New Group","新建分组"),text:tz("A marker group of your own: give it a name and type or paste the emoji to use as markers.","自定义一个标记分组：起个名字，输入或粘贴要当作标记的表情。"),fields:[{label:tz("Name","名称"),ph:tz("e.g. Mood","例如：心情"),check:x=>x.trim()?"":tz("Type a name.","请输入名称。")},{label:tz("Markers","标记"),ph:"🙂 😐 🙁 🔥 ✅",check:x=>emojiList(x).length?"":tz("Type at least one emoji.","请至少输入一个表情。")}],ok:tz("Create","创建")});if(!v)return;
  const g=store.get("mkgroups",[]);g.push({name:v[0].trim().slice(0,40),items:emojiList(v[1]).map(e=>"emoji:"+e)});store.set("mkgroups",g.slice(-12));renderInsp()}
function emojiList(t){const seg=typeof Intl!=="undefined"&&Intl.Segmenter?[...new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(String(t||""))].map(x=>x.segment):[...String(t||"")];return [...new Set(seg.filter(x=>/\\p{Extended_Pictographic}/u.test(x)&&!/[<>"'&]/.test(x)))].slice(0,24)}
/* colour schemes: Colorful / Classic palettes (our own), six style variants of the chosen palette */
const PALETTES={colorful:[["Sunrise",["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#4dabf7","#9775fa"]],["Rainbow",["#e5484d","#f2771a","#d9a400","#2f9e62","#1a7fe0","#6e56cf","#d43f9a"]],["Lagoon",["#0b7fab","#16a3a3","#2f6fd0","#5a56c8","#0f9a6c","#e08a2c"]],["Orchard",["#3f8f4f","#7a9a2e","#b8892a","#c8553d","#2f7f7a","#5a6fa8"]],["Candy",["#f28b82","#fbbc6a","#f6d860","#9ad59c","#7fd1c7","#8ab4f8","#c3a6f0"]],["Ember",["#e2572b","#f08a24","#f2b632","#d8457e","#9b4fc4","#4f6fd8"]],["Neon",["#ff4fd8","#7c5cff","#22d3ee","#a3e635","#facc15","#fb7185"]],["Meadow",["#5fb36f","#94c356","#e0b84e","#e07a5f","#3d9a9b","#6c8ebf"]],["Berry",["#b5179e","#7209b7","#560bad","#3a0ca3","#4361ee","#4cc9f0"]],["Citrus",["#f77f00","#fcbf49","#a7c957","#2a9d8f","#e76f51","#f4a261"]]],
  classic:[["Graphite",["#344054","#475467","#667085","#3b6fb6","#2f8f83","#a15c2f"]],["Ink",["#1b1f2a","#3a4256","#5a6478","#7b8497"]],["Sepia",["#8a5a3c","#a9714b","#c08a5d","#6e5b48","#9c7a5a"]],["Navy",["#1d3557","#457b9d","#2a6f97","#3d5a80","#98c1d9"]],["Forest",["#2f5d3a","#3f8f4f","#6a994e","#386641","#a7c957"]],["Wine",["#6d213c","#946846","#9b2335","#5c374c","#b56576"]],["Mono",["#111111","#444444","#777777","#999999"]],["Slate",["#334155","#475569","#64748b","#0f766e","#b45309"]]]};
const VARIANTS=["auto","classic","pastel","slate","midnight","neon"];
let csTab="colorful";
const curPal=()=>(M?.pal?.length?M.pal:(THEMES[M?.theme]||THEMES.auto).pal||PAL).slice(0,7);
function curPalName(){const p=JSON.stringify(M?.pal||null);for(const k of ["colorful","classic"])for(const [n,c] of PALETTES[k])if(JSON.stringify(c)===p)return tz(n,{Sunrise:"晨光",Rainbow:"彩虹",Lagoon:"泻湖",Orchard:"果园",Candy:"糖果",Ember:"余烬",Neon:"霓虹",Meadow:"草地",Berry:"浆果",Citrus:"柑橘",Graphite:"石墨",Ink:"墨色",Sepia:"复古",Navy:"海军蓝",Forest:"森林",Wine:"酒红",Mono:"黑白",Slate:"石板"}[n]||n);return (THEMES[M?.theme]||THEMES.auto).name}
function variantSVG(k){const t=k==="auto"?{bg:cssv("--canvas"),root:cssv("--fg"),d1:"fill"}:THEMES[k];const pal=curPal();const st=t.d1;const bars=[0,1,2,3].map(i=>{const c=pal[i%pal.length],y=6+i*9,x=i<2?38:4;const f=st==="outline"?"none":st==="solid"?c:c+"55";return `<rect x="${x}" y="${y}" width="22" height="6" rx="2" fill="${f}" stroke="${c}" stroke-width="${st==="outline"?1.2:0}"/>`}).join("");return `<svg viewBox="0 0 64 44" width="64" height="44"><rect width="64" height="44" rx="5" fill="${t.bg||"#fff"}"/><rect x="24" y="18" width="16" height="8" rx="3" fill="${t.root||"#333"}"/>${bars}</svg>`}
function renderCsPop(){const p=$("cspop");p.innerHTML=`<div class="cstabs"><button data-ct="colorful" class="${csTab==="colorful"?"on":""}">Colorful</button><button data-ct="classic" class="${csTab==="classic"?"on":""}">Classic</button></div><div class="cslist">${PALETTES[csTab].map(([n,c])=>`<button data-pal="${esc(n)}" class="${JSON.stringify(M.pal||null)===JSON.stringify(c)?"on":""}"><span class="csstrip">${c.map(x=>`<i style="background:${x}"></i>`).join("")}</span><span>${esc(tz(n,{Sunrise:"晨光",Rainbow:"彩虹",Lagoon:"泻湖",Orchard:"果园",Candy:"糖果",Ember:"余烬",Neon:"霓虹",Meadow:"草地",Berry:"浆果",Citrus:"柑橘",Graphite:"石墨",Ink:"墨色",Sepia:"复古",Navy:"海军蓝",Forest:"森林",Wine:"酒红",Mono:"黑白",Slate:"石板"}[n]||n))}</span></button>`).join("")}</div>`;
  p.querySelectorAll("[data-ct]").forEach(b=>b.onclick=e=>{e.stopPropagation();csTab=b.dataset.ct;renderCsPop()});
  p.querySelectorAll("[data-pal]").forEach(b=>b.onclick=()=>{const c=PALETTES[csTab].find(x=>x[0]===b.dataset.pal)[1];p.hidden=true;commit(()=>{M.pal=[...c];M.rainbow=true;dropXmTheme()});applyCanvasTheme()})}
document.addEventListener("pointerdown",e=>{const p=$("cspop");if(p&&!p.hidden&&!e.target.closest("#cspop,#csbtn"))p.hidden=true},true);
/* Set File Password: an encrypted copy (AES-GCM 256, key from the password with PBKDF2-SHA256); only this app opens it */
const ENC_FMT="xmind-ai-alt-encrypted";
const b64e=u=>{let s="";const a=new Uint8Array(u);for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
const b64d=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function encKey(pw,salt,iter){const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:iter,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function encryptBytes(buf,pw,hint){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),iter=310000;const key=await encKey(pw,salt,iter);const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,buf);return JSON.stringify({format:ENC_FMT,v:1,note:"Encrypted by Xmind AI Alt. Xmind cannot open this file; open it in Xmind AI Alt with its password.",kdf:"PBKDF2-SHA256",iter,cipher:"AES-256-GCM",salt:b64e(salt),iv:b64e(iv),hint:String(hint||"").slice(0,200),data:b64e(ct)})}
async function decryptBytes(o,pw){const it=Math.max(1000,Math.min(5e6,+o.iter||310000));const key=await encKey(pw,b64d(o.salt),it);return crypto.subtle.decrypt({name:"AES-GCM",iv:b64d(o.iv)},key,b64d(o.data))}
async function setFilePassword(){if(!M)return;if(!crypto?.subtle){toast(tz("Encryption isn't available in this window.","这个窗口里用不了加密。"));return}
  const v=await askDialog({title:tz("Set File Password","设置文件密码"),text:tz("Saves an encrypted copy of this file (AES-256). Only Xmind AI Alt can open it, with this password; Xmind can't read it. There is no way to recover a forgotten password.","保存这个文件的加密副本（AES-256）。只有 Xmind AI 替代能用这个密码打开，Xmind 读不了。忘记密码就无法找回。"),fields:[{label:tz("Password","密码"),type:"password",check:x=>x.length>=6?"":tz("Use at least 6 characters.","至少 6 个字符。")},{label:tz("Confirm Password","确认密码"),type:"password",check:(x,all)=>x===all[0]?"":tz("The passwords don't match.","两次输入的密码不一致。")},{label:tz("Password Hint","密码提示"),ph:tz("Optional","可选")}],ok:tz("Save Encrypted Copy","保存加密副本")});
  if(!v)return;try{const list=M.src?.group?groupMaps(M.src.group):[M];const blob=await toXmind(list);const txt=await encryptBytes(await blob.arrayBuffer(),v[0],v[2]);const base=M.src?baseName(M.src.name):safeName(mapName(M));await saveFile(base+" (encrypted).json",txt)}catch(e){toast(tz("Encryption failed: ","加密失败：")+(e?.message||"error"))}}
async function unlockFiles(files){const out=[];for(const f of files){if(/\\.json$/i.test(f.name)&&f.size<200e6){let o=null;try{o=JSON.parse(await f.text())}catch{}if(o&&o.format===ENC_FMT&&typeof o.data==="string"){let ok=false;for(let tries=0;tries<3&&!ok;tries++){const v=await askDialog({title:tz("Enter File Password","输入文件密码"),text:(o.hint?tz("Hint: ","提示：")+o.hint+" · ":"")+f.name,fields:[{label:tz("Password","密码"),type:"password"}],ok:tz("Open","打开")});if(!v)break;try{const buf=await decryptBytes(o,v[0]);out.push(new File([buf],f.name.replace(/( \\(encrypted\\))?\\.json$/i,"")+".xmind"));ok=true}catch{toast(tz("Wrong password.","密码不对。"))}}continue}}out.push(f)}return out}
/* every sheet (Settings, help, dialogs) is modal: the window behind it is inert */
new MutationObserver(()=>{const open=!$("sheet").hidden;$("home").inert=open||!$("tpls").hidden||!$("gendlg").hidden;$("tabbar").inert=open;$("app").inert=open||!$("home").hidden||!$("gendlg").hidden}).observe($("sheet"),{attributes:true,attributeFilter:["hidden"]});
/* ---------- welcome map ---------- */''')
s=rep(s,'</style>','''.csrow{display:flex;gap:6px;align-items:center}.csbtn{flex:1;display:flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--panel);border-radius:8px;padding:5px 8px;cursor:pointer;color:var(--fg);min-width:0}.csbtn svg{width:14px;height:14px;margin-left:auto}
.csstrip{display:inline-flex;height:10px;border-radius:5px;overflow:hidden;width:70px;flex:none}.csstrip i{flex:1}.csname{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cspop{position:absolute;z-index:6;min-width:250px;max-width:300px}.cstabs{display:flex;gap:2px;margin-bottom:6px}.cstabs button{flex:1;justify-content:center;border-radius:6px}.cstabs button.on{background:var(--accent-soft);color:var(--fg)}
.cslist{display:grid;grid-template-columns:1fr 1fr;gap:2px}.cslist button{flex-direction:column;align-items:flex-start;gap:4px;padding:6px 8px}.cslist button.on{outline:2px solid var(--accent)}
.csvars{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.csv{border:1px solid var(--line);border-radius:7px;padding:2px;background:transparent;cursor:pointer;display:grid;place-items:center}.csv.on{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}.csv svg{width:100%;height:auto}
.mkgh{display:flex;align-items:center;justify-content:space-between}.mkgh .ib{width:20px;height:20px}
.dlgf{display:flex;flex-direction:column;gap:3px;margin:6px 0}.dlgf input{border:1px solid var(--line);border-radius:7px;padding:6px 9px;background:var(--bg)}
#pslide.lay-list .pg{display:block}#pslide.lay-list .pc{border:0;padding:.15em 0;background:none}#pslide.lay-list .pc b::before{content:"•  ";color:var(--pa)}
#pslide.lay-columns .pg{grid-template-columns:1fr 1fr}
#pslide.lay-center{text-align:center;align-items:center}#pslide.lay-center h2::after{margin-left:auto;margin-right:auto}#pslide.lay-center .pg{justify-items:center;width:100%}
#pslide.lay-title .pg{display:none}#pslide.lay-title h2{font-size:clamp(28px,5.4vw,72px);margin-top:auto;margin-bottom:auto}
</style>''')
lib.save(s)
s=lib.load();s=lib.rep(s,'</style>','#ibody{position:relative}\n</style>');lib.save(s)
# ---------- editor parity with the live captures ----------
s=lib.load()
# no separate tab strip by default (View › Show Tab Bar turns it on)
s=s.replace('store.get("tabbar",true)','store.get("tabbar",false)')
# icon-only centre toolbar, as in Xmind
s=lib.rep(s,'</style>','.tb b{display:none!important}.tb{min-width:34px}\n.skcard{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--line);border-radius:9px;background:var(--panel);padding:6px 10px;cursor:pointer;color:var(--fg)}.skcard svg.g{width:56px;height:34px;color:var(--accent);flex:none}.skcard .chv{width:14px;height:14px;margin-left:auto}\n</style>')
# skeleton name: Mind Map (the Canvas tab itself is "Map" / 画布)
s=lib.rep(s,'const LAYOUTS=[["map","Map"],','const LAYOUTS=[["map","Mind Map"],')
# Canvas tab: Xmind's order, structure as a card that opens the skeleton grid
s=lib.rep(s,'''  ibody.querySelectorAll("[data-msw]").forEach(c=>''','''  {const order=["Skeleton","Color Theme","Background Color","Global Font","Branch Line Width","Options","Branch Line","Map Style","Topic Display","Relationship","Advanced Options","Custom Themes"];const orderT=order.map(trOf);const secs=[...ibody.querySelectorAll(":scope > .sec")];const rank=e=>{const t=(e.querySelector("h3")?.textContent||"").trim();let i=order.indexOf(t);if(i<0)i=orderT.indexOf(t);return i<0?99:i};secs.sort((a,b)=>rank(a)-rank(b)).forEach(e=>ibody.appendChild(e));
    const sk=secs.find(e=>rank(e)===0);if(sk){const grid=sk.querySelector(".grid2");const cur=LAYOUTS.find(x=>x[0]===M.layout)||LAYOUTS[0];const card=document.createElement("button");card.className="skcard";card.id="skcard";card.innerHTML=`<svg class="g" viewBox="0 0 56 34">${LGLYPH[cur[0]]||""}</svg><span>${esc(trOf(cur[1]))}</span>${ic("chev")}`;card.querySelector("svg:last-child").classList.add("chv");grid.before(card);grid.hidden=!store.get("skopen",false);card.onclick=()=>{grid.hidden=!grid.hidden;store.set("skopen",!grid.hidden)}}}
  ibody.querySelectorAll("[data-msw]").forEach(c=>''')
lib.save(s)
# zooming while a pan animation runs (e.g. right after Go to Central Topic) must not be undone by the animation
s=lib.load();s=lib.rep(s,'function zoomAt(k,cx,cy){k=clamp(k,.08,4);','function zoomAt(k,cx,cy){cancelAnimationFrame(tw);k=clamp(k,.08,4);');lib.save(s)
