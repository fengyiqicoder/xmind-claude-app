# QA (2026-11-30): Canvas tab exactly as Xmind (XMIND_LIVE.md §3): ... Branch Line Width, Colored Branch, Color
# (no heading), Map Style, Topic Display, Relationship, Advanced Options, CJK Font, Custom Themes.
# Relocated, not removed: the map-wide branch line shape goes to the Style tab's Branch section when the central
# topic is selected (as in Xmind); the dot grid stays in Settings › Editor (Dot Grid on Canvas).
# Also: Balanced Map off is written to / read from .xmind (unbalanced map, right-number = all main topics on the
# right), and Calendar exceptions say so when the date isn't valid.
import lib
s=lib.load();rep=lib.rep

# 1. Colored Branch + Color rows without the "Options" heading (kept as a hidden heading so the section ordering works)
s=rep(s,'<label class="toggle"><span>Dot grid on canvas</span><input type="checkbox" id="mgrid" ${store.get("grid",true)?"checked":""}></label>`);\n  ibody.innerHTML=h;',
        '`).replace(\'<div class="sec">\',\'<div class="sec nohead">\');\n  ibody.innerHTML=h;')
s=rep(s,'$("mgrid").onchange=()=>{store.set("grid",$("mgrid").checked);applyCanvasTheme()};','if($("mgrid"))$("mgrid").onchange=()=>{store.set("grid",$("mgrid").checked);applyCanvasTheme()};')
s=rep(s,'#savest{font-size:11.5px;','.sec.nohead>h3,.sec:has(>#skcard)>h3,.sec:has(#skcard)>h3{display:none}\n#savest{font-size:11.5px;')
# 2. Branch Line leaves the Canvas tab ...
a=s.index('h+=sec("Branch Line",`<div class="seg" id="mline"');b=s.index('`);',a)+3
s=s[:a]+s[b:]
s=rep(s,'$("mline").querySelectorAll("button").forEach(b=>b.onclick=()=>commit(()=>{M.line=b.dataset.v}));','if($("mline"))$("mline").querySelectorAll("button").forEach(b=>b.onclick=()=>commit(()=>{M.line=b.dataset.v}));')
s=rep(s,'"Advanced Options","CJK Font","Branch Line","Custom Themes"]','"Advanced Options","CJK Font","Custom Themes"]')
# ... and appears in the Style tab's Branch section when the central topic is selected
s=rep(s,'if(n!==LROOT)h+=sec("Branch",`<div class="seg" id="fbline"',
        'if(n===LROOT&&n===M.root)h+=sec("Branch",`<div class="seg" id="mline" style="flex-wrap:wrap">${[["curve","Curved"],["straight","Straight"],["elbow","Elbow"],["rounded","Rounded"]].map(([v,l])=>`<button data-v="${v}" class="${(M.line||"curve")===v?"on":""}">${l}</button>`).join("")}</div><div class="small muted" style="margin-top:4px">Line shape of every branch of the map.</div>`);\n  if(n!==LROOT)h+=sec("Branch",`<div class="seg" id="fbline"')
s=rep(s,'for(const [id,k] of [["fbdash","bdash"],["fcase","tcase"],["falign","align"],["fbline","bline"],["fbw","bw"]])',
        'if($("mline"))$("mline").querySelectorAll("button").forEach(b=>b.onclick=()=>commit(()=>{M.line=b.dataset.v}));\n  for(const [id,k] of [["fbdash","bdash"],["fcase","tcase"],["falign","align"],["fbline","bline"],["fbw","bw"]])')

# 3. Balanced Map off <-> Xmind's unbalanced map with every main topic on the right
s=rep(s,'const tj=(n,isRoot)=>{const t={id:n.id,class:"topic",title:n.text||""};const X=pj(n.xm);',
        'const tj=(n,isRoot)=>{const t={id:n.id,class:"topic",title:n.text||""};const X=pj(n.xm);const UB="org.xmind.ui.map.unbalanced",ubx={provider:UB,content:[{name:"right-number",content:String(n.children.length)}]};if(isRoot&&m.layout==="map"&&m.unbal){if(X&&Array.isArray(X.extensions)&&X.extensions.some(x=>x&&x.provider===UB))X.extensions=X.extensions.map(x=>x&&x.provider===UB?ubx:x)}')
s=rep(s,'if(isRoot&&isM)t.extensions=[{provider:"org.xmind.ui.spreadsheet"',
        'if(isRoot&&m.layout==="map"&&m.unbal&&!(X&&Array.isArray(X.extensions)&&X.extensions.some(x=>x&&x.provider==="org.xmind.ui.map.unbalanced")))t.extensions=[{provider:"org.xmind.ui.map.unbalanced",content:[{name:"right-number",content:String(n.children.length)}]}];\n      if(isRoot&&isM)t.extensions=[{provider:"org.xmind.ui.spreadsheet"')
s=rep(s,'if(Number.isInteger(rn)&&rn>=0&&rn<=m.root.children.length&&m.root.children.length>1)m.root.children.forEach((c,i)=>{c.side=i<rn?"right":"left"})}',
        'if(Number.isInteger(rn)&&rn>=0&&rn<=m.root.children.length&&m.root.children.length>1)m.root.children.forEach((c,i)=>{c.side=i<rn?"right":"left"});if(Number.isInteger(rn)&&rn>0&&rn===m.root.children.length&&m.root.children.length>1){m.unbal=true;m.root.children.forEach(c=>{delete c.side})}}')

# 4. Calendar exception: say so when the date isn't valid
s=rep(s,'$("calexadd").onclick=()=>{const v=$("calexd").value;if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(v))return;',
        '$("calexadd").onclick=()=>{const v=$("calexd").value;if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(v)||isNaN(Date.parse(v))||+v.slice(0,4)<1900||+v.slice(0,4)>2200){toast(tz("Enter a valid date for the exception (for example 2026-12-25).","请为例外输入一个有效日期（例如 2026-12-25）。"));$("calexd").focus();return}')

# 5. Spacing (Compact / Normal / Roomy) is not a Map Style row in Xmind: it moves to Advanced Options; Custom Themes has no heading
s=rep(s,'.sec.nohead>h3,','.sec:has(#mcustom)>h3,.sec.nohead>h3,')
s=rep(s,'  ibody.innerHTML=h;\n  ibody.querySelectorAll("[data-lay]")','  ibody.innerHTML=h;\n  {const sp=$("mspace");if(sp){const lb=sp.previousElementSibling;const adv=[...ibody.querySelectorAll(":scope > .sec")].find(e=>/^(Advanced Options|高级选项)$/.test((e.querySelector("h3")?.textContent||"").trim()));if(adv){if(lb&&lb.classList.contains("sublbl"))adv.append(lb);adv.append(sp)}}}\n  ibody.querySelectorAll("[data-lay]")')
lib.save(s)

