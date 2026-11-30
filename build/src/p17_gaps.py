# Split rule (2026-11-30): former NO rows that need no server get GUI / AI / a local equivalent.
# Branch line pattern and topic width (Xmind's Style tab), a task-progress Gantt view, localized "ago".
import lib
s=lib.load();rep=lib.rep
# model: branch dash kept through storage
s=rep(s,'const sd=cOne(o.side,["left","right"]);if(sd)n.side=sd;','const sd=cOne(o.side,["left","right"]);if(sd)n.side=sd;const da=cOne(o.dash,["dashed","dotted"]);if(da)n.dash=da;')
# renderer: dashed / dotted branch to this topic
s=rep(s,'return `<path d="${d}" fill="none" stroke="${cg.color}" stroke-width="${wdt}" stroke-linecap="round" stroke-linejoin="round"/>`;','return `<path d="${d}" fill="none" stroke="${cg.color}" stroke-width="${wdt}" stroke-linecap="round" stroke-linejoin="round"${e.c.dash?` stroke-dasharray="${e.c.dash==="dotted"?"1.5 4.5":"7 5"}"`:""}/>`;')
# Style tab: Branch line pattern and Width (Xmind's 样式 › 分支 线条 / 宽度)
s=rep(s,'''  if(n.children.length)h+=sec("Numbering",''','''  if(!multi&&n!==LROOT)h+=sec("Branch Line Pattern",`<div class="seg" id="fdash">${[["","Solid"],["dashed","Dashed"],["dotted","Dotted"]].map(([v,l])=>`<button data-v="${v}" class="${(n.dash||"")===v?"on":""}">${l}</button>`).join("")}</div>`);
  h+=sec("Width",`<div class="seg" id="fwid">${[[0,"Auto"],[140,"140"],[220,"220"],[320,"320"],[480,"480"]].map(([v,l])=>`<button data-v="${v}" class="${(n.w||0)===v?"on":""}">${l}</button>`).join("")}</div>`);
  if(n.children.length)h+=sec("Numbering",''')
s=rep(s,'if($("fnum"))$("fnum").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("num",b.dataset.v||null));','if($("fnum"))$("fnum").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("num",b.dataset.v||null));if($("fdash"))$("fdash").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("dash",b.dataset.v||null));if($("fwid"))$("fwid").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("w",+b.dataset.v||null));')
# AI operations: same two fields
s=rep(s,'    if("side" in f){f.side==="left"||f.side==="right"?n.side=f.side:del("side")}};','''    if("side" in f){f.side==="left"||f.side==="right"?n.side=f.side:del("side")}
    if("branch_pattern" in f){const v=f.branch_pattern==="solid"||!f.branch_pattern?"":String(f.branch_pattern);if(!["","dashed","dotted"].includes(v))throw new Error("branch_pattern must be solid, dashed or dotted");v?n.dash=v:del("dash")}
    if("width" in f){if(f.width==null||f.width==="auto"||f.width===0)del("w");else{const v=Number(f.width);if(!Number.isFinite(v))throw new Error("width must be a number of pixels or null");n.w=Math.max(60,Math.min(800,Math.round(v)))}}};''')
s=rep(s,'numbering, structure, todo, side.','numbering, structure, todo, side, branch_pattern (solid | dashed | dotted: the line from its parent), width (60-800 px text width, or null for automatic).')
s=rep(s,'const sig=n=>JSON.stringify([n.note,','const sig=n=>JSON.stringify([n.dash,n.w,n.note,')
# Gantt Chart: no dates in this model, so the local equivalent plots every to-do's progress by branch
s=rep(s,'/* ---------- welcome map ---------- */','''function taskPct(n){const m=(n.markers||[]).find(k=>k.startsWith("task-"));return m?({"task-start":0,"task-oct":12.5,"task-quarter":25,"task-3oct":37.5,"task-half":50,"task-5oct":62.5,"task-3quar":75,"task-7oct":87.5,"task-done":100}[m]??0):null}
function showGantt(){if(!M)return;const rows=[];const w=(n,path)=>{const p=taskPct(n);if(p!=null)rows.push({n,p,path});n.children.forEach(c=>w(c,[...path,n.text||""]))};w(M.root,[]);(M.floats||[]).forEach(f=>w(f,[]));
  const done=rows.filter(r=>r.p===100).length;
  $("sheetin").innerHTML=`<div class="sethead"><h2>Gantt Chart</h2><button class="ib" id="sheetx" title="Close">${ic("x")}</button></div>
  <p class="small muted" style="margin:0 0 10px">Topics here carry no task dates, so this chart shows each to-do's progress, grouped by branch. Set progress with the task markers (Marker panel), or ask AI to plan dates as labels.</p>
  ${rows.length?`<div class="small" style="margin-bottom:8px"><b>${done} / ${rows.length}</b> <span>done</span></div><div class="gantt">${rows.map(r=>`<div class="grow3" data-gt="${r.n.id}"><span class="gtn"><span data-no-i18n>${esc(r.n.text||"")}</span><span class="small muted" data-no-i18n>${esc(r.path.slice(1).join(" › "))}</span></span><span class="gbar"><i style="width:${r.p}%"></i></span><span class="gpct">${Math.round(r.p)}%</span></div>`).join("")}</div>`:`<p class="muted">No to-dos in this map yet. Add them with Insert › To-Do.</p>`}`;
  $("sheet").hidden=false;$("sheetx").onclick=closeSheet;$("sheetin").querySelectorAll("[data-gt]").forEach(el=>el.onclick=()=>{closeSheet();if(view!=="map")setView("map");setSel(el.dataset.gt);ensureVisible(el.dataset.gt)})}
/* ---------- welcome map ---------- */''')
s=rep(s,'{label:"Gantt Chart",fn:NOTHERE(tz("The Gantt chart isn\'t available here. Export to-dos with File › Export › Excel (Task).","这里没有甘特图。可以用 文件 › 导出 › Excel（任务）导出待办事项。")),disabled:d}','{label:"Gantt Chart",fn:showGantt,disabled:d}')
s=rep(s,'</style>','.gantt{display:flex;flex-direction:column;gap:4px}.grow3{display:grid;grid-template-columns:minmax(0,1.4fr) 1fr 42px;align-items:center;gap:10px;padding:5px 6px;border-radius:7px;cursor:pointer}.grow3:hover{background:var(--hover)}.gtn{display:flex;flex-direction:column;min-width:0}.gtn span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gbar{height:10px;border-radius:5px;background:var(--chip);overflow:hidden}.gbar i{display:block;height:100%;background:#2f9e62;border-radius:5px}.gpct{font-size:12px;color:var(--muted);text-align:right}\n</style>')
# relative times in both languages
s=rep(s,'function ago(t){const s=(Date.now()-t)/1000;if(s<60)return "just now";if(s<3600)return Math.floor(s/60)+"m ago";if(s<86400)return Math.floor(s/3600)+"h ago";if(s<86400*7)return Math.floor(s/86400)+"d ago";return new Date(t).toLocaleDateString()}',
 'function ago(t){const s=(Date.now()-t)/1000;if(s<60)return tz("just now","刚刚");if(s<3600)return tz(Math.floor(s/60)+"m ago",Math.floor(s/60)+" 分钟前");if(s<86400)return tz(Math.floor(s/3600)+"h ago",Math.floor(s/3600)+" 小时前");if(s<86400*7)return tz(Math.floor(s/86400)+"d ago",Math.floor(s/86400)+" 天前");return new Date(t).toLocaleDateString()}')
lib.save(s)
