from lib import *
s=load()
# ---- themes: more color themes, background color and custom palette
s=rep(s,' blueprint:{name:"Blueprint"',''' ocean:{name:"Ocean",bg:"#f3f8fb",fg:"#12303f",muted:"#5d7d8c",root:"#0b5d7a",rootFg:"#ffffff",d1:"solid",d2:"underline",pal:["#0b7fab","#16a3a3","#2f6fd0","#5a56c8","#0f9a6c","#e08a2c"],dots:"#dfeaf0"},
 forest:{name:"Forest",bg:"#f6f7f1",fg:"#23301f",muted:"#6d7a66",root:"#2f5d3a",rootFg:"#ffffff",d1:"fill",d2:"underline",pal:["#3f8f4f","#7a9a2e","#b8892a","#8a5a3c","#2f7f7a","#5a6fa8"],dots:"#e6e9dc"},
 sunset:{name:"Sunset",bg:"#fff7f0",fg:"#3a2420",muted:"#8c6f66",root:"#d9482b",rootFg:"#ffffff",d1:"solidsoft",d2:"underline",pal:["#e2572b","#f08a24","#f2b632","#d8457e","#9b4fc4","#4f6fd8"],dots:"#f3e6da"},
 slate:{name:"Slate",bg:"#f4f5f7",fg:"#1f2733",muted:"#667085",root:"#344054",rootFg:"#ffffff",d1:"outline",d2:"underline",pal:["#344054","#475467","#3b6fb6","#2f8f83","#a15c2f","#7a5af8"],dots:"#e1e4ea"},
 neon:{name:"Neon",bg:"#101018",fg:"#f1f1ff",muted:"#8f8fb0",root:"#f1f1ff",rootFg:"#101018",d1:"outline",d2:"underline",pal:["#ff4fd8","#7c5cff","#22d3ee","#a3e635","#facc15","#fb7185"],dots:"#1e1e2c",dark:true},
 blueprint:{name:"Blueprint"''')
s=rep(s,'function themeColors(){const t=THEMES[M?.theme]||THEMES.auto;','function themeColors(){let t=themeBase();if(M?.bg||M?.pal?.length){t={...t};if(M.bg){const dk=lum(M.bg)<.2;t.bg=M.bg;t.dark=dk;t.fg=dk?"#eceef2":"#17191f";t.muted=dk?"#9aa1ad":"#6b7280";t.dots=mix(t.fg,M.bg,.1);if(lum(t.root)<.2===dk&&Math.abs(lum(t.root)-lum(M.bg))<.12){t.root=dk?"#eceef2":"#23283a";t.rootFg=dk?"#15171b":"#ffffff"}}if(M.pal?.length)t.pal=M.pal}return t}\nfunction themeBase(){const t=THEMES[M?.theme]||THEMES.auto;')
s=rep(s,'function applyCanvasTheme(){const t=THEMES[M?.theme]||THEMES.auto;stage.classList.toggle("grid",store.get("grid",true));if(!M||t===THEMES.auto){stage.style.backgroundColor="";stage.style.removeProperty("--dot");$("outline").style.backgroundColor=""}else{stage.style.backgroundColor=t.bg;stage.style.setProperty("--dot",t.dots||"#e5e5e5")}}',
 'function applyCanvasTheme(){const b=THEMES[M?.theme]||THEMES.auto;stage.classList.toggle("grid",store.get("grid",true));if(!M||(b===THEMES.auto&&!M.bg)){stage.style.backgroundColor="";stage.style.removeProperty("--dot");$("outline").style.backgroundColor=""}else{const t=themeColors();stage.style.backgroundColor=t.bg;stage.style.setProperty("--dot",t.dots||"#e5e5e5")}}')
# ---- markers: Xmind's groups, drawn here from scratch
s=between(s,'const MK_GROUPS=[','const MKC=','''const MK_GROUPS=[
 ["Priority",["priority-1","priority-2","priority-3","priority-4","priority-5","priority-6","priority-7"]],
 ["Task",["task-start","task-oct","task-quarter","task-3oct","task-half","task-5oct","task-3quar","task-7oct","task-done","task-pause"]],
 ["Flag",["flag-red","flag-orange","flag-yellow","flag-dark-blue","flag-purple","flag-green","flag-blue","flag-gray"]],
 ["Star",["star-red","star-orange","star-yellow","star-dark-blue","star-purple","star-green","star-blue","star-gray"]],
 ["People",["people-red","people-orange","people-yellow","people-dark-blue","people-purple","people-green","people-blue","people-gray"]],
 ["Arrow",["arrow-left","arrow-right","arrow-up","arrow-down","arrow-left-right","arrow-up-down","arrow-refresh"]],
 ["Symbol",["symbol-question","symbol-exclam","symbol-attention","symbol-info","symbol-wrong","symbol-right","symbol-plus","symbol-minus","symbol-pause","symbol-pin","c_symbol_like","c_symbol_dislike","c_symbol_heart","c_symbol_money","c_symbol_telephone","c_symbol_pen","c_symbol_lock","c_symbol_trophy","c_symbol_music","c_symbol_hourglass"]],
 ["Emotion",["smiley-laugh","smiley-smile","smiley-cry","smiley-surprise","smiley-boring","smiley-angry","smiley-embarrass"]],
 ["Month",["month-jan","month-feb","month-mar","month-apr","month-may","month-jun","month-jul","month-aug","month-sep","month-oct","month-nov","month-dec"]],
 ["Week",["week-sun","week-mon","week-tue","week-wed","week-thu","week-fri","week-sat"]],
];
''')
s=rep(s,'const MKC={red:"#e5484d",orange:"#f2771a",yellow:"#e8b500",green:"#2f9e62",blue:"#1a7fe0",purple:"#7c5bd6",gray:"#8b8f98"};','const MKC={red:"#e5484d",orange:"#f2771a",yellow:"#e8b500",green:"#2f9e62",blue:"#1a9be0",purple:"#7c5bd6",gray:"#8b8f98","dark-blue":"#2456c4","dark-green":"#1f7a4c","dark-gray":"#555a64"};')
s=rep(s,'"symbol-people":"👥"};','"symbol-people":"👥","smiley-boring":"😑","smiley-embarrass":"😳","symbol-attention":"⚠️","symbol-pause":"⏸️","symbol-no-entry":"⛔","c_symbol_like":"👍","c_symbol_dislike":"👎","c_symbol_heart":"❤️","c_symbol_broken_heart":"💔","c_symbol_money":"💰","c_symbol_telephone":"📞","c_symbol_pen":"✏️","c_symbol_lock":"🔒","c_symbol_trophy":"🏆","c_symbol_medals":"🏅","c_symbol_music":"🎵","c_symbol_hourglass":"⏳","c_symbol_contact":"👤","c_symbol_bar_chart":"📊","c_symbol_pie_chart":"🥧","c_symbol_line_graph":"📈","c_symbol_shopping_cart":"🛒","c_symbol_flight":"✈️","c_symbol_exercise":"🏃","c_symbol_quote":"❝","symbol-image":"🖼️","symbol-code":"⌨️"};')
s=rep(s,'const PRI_COL=["#e5484d","#f2771a","#2f9e62","#1a7fe0","#7c5bd6","#8b8f98","#8b8f98","#8b8f98","#8b8f98"];','const PRI_COL=["#e5484d","#f2771a","#2f9e62","#1a7fe0","#7c5bd6","#0f9a8f","#8b8f98","#8b8f98","#8b8f98"];')
s=rep(s,'''    if(f>=1)return `<circle''','''    if(id==="task-pause")return `<circle cx="${cx}" cy="${cy}" r="${r-1}" fill="none" stroke="#8b8f98" stroke-width="1.6"/><path d="M${cx-2.2} ${cy-3}v6M${cx+2.2} ${cy-3}v6" stroke="#8b8f98" stroke-width="1.8" stroke-linecap="round"/>`;
    if(f>=1)return `<circle''')
s=rep(s,'if((m=/^(flag|star|c_simbol|people)-(\\w+)/.exec(id))){const col=MKC[m[2]]||"#8b8f98";','''if((m=/^arrow-([\\w-]+)/.exec(id))){const P2={left:"M4.5 0H-4.5M-1 -3.5L-4.5 0L-1 3.5",right:"M-4.5 0H4.5M1 -3.5L4.5 0L1 3.5",up:"M0 4.5V-4.5M-3.5 -1L0 -4.5L3.5 -1",down:"M0 -4.5V4.5M-3.5 1L0 4.5L3.5 1","left-right":"M-4.5 0H4.5M-2.5 -2.5L-5 0L-2.5 2.5M2.5 -2.5L5 0L2.5 2.5","up-down":"M0 -4.5V4.5M-2.5 -2.5L0 -5L2.5 -2.5M-2.5 2.5L0 5L2.5 2.5",refresh:"M4 -1.5A4.3 4.3 0 1 0 4.2 1.5M4.6 -4.6V-1.2H1.2","up-right":"M-3.5 3.5L3.5 -3.5M-0.5 -3.5H3.5V0.5","down-right":"M-3.5 -3.5L3.5 3.5M3.5 -0.5V3.5H-0.5","down-left":"M3.5 -3.5L-3.5 3.5M-3.5 -0.5V3.5H0.5","up-left":"M3.5 3.5L-3.5 -3.5M0.5 -3.5H-3.5V0.5"}[m[1]];if(P2)return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1a9be0"/><path transform="translate(${cx},${cy}) scale(${(s/16).toFixed(3)})" d="${P2}" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`}
  if((m=/^(month|week)-(\\w{3})$/.exec(id))){const col=m[1]==="month"?"#e5484d":"#2f9e62";const lab=m[2][0].toUpperCase()+m[2].slice(1);return `<rect x="${x}" y="${y+1}" width="${s}" height="${s-2}" rx="${s*.2}" fill="#fff" stroke="${col}" stroke-width="1"/><rect x="${x}" y="${y+1}" width="${s}" height="${s*.3}" rx="${s*.2}" fill="${col}"/><text x="${cx}" y="${cy+s*.16}" font-size="${s*.42}" font-weight="700" fill="#333" text-anchor="middle" dominant-baseline="central" font-family="-apple-system,Segoe UI,sans-serif">${lab}</text>`}
  if((m=/^(flag|star|c_simbol|people)-([\\w-]+)/.exec(id))){const col=MKC[m[2]]||"#8b8f98";
    if(m[1]==="people")return `<circle cx="${cx}" cy="${y+s*.3}" r="${s*.21}" fill="${col}"/><path d="M${x+s*.12} ${y+s-1}a${s*.38} ${s*.36} 0 01${s*.76} 0z" fill="${col}"/>`;''')
s=rep(s,'const MK_PREFIX=m=>m.startsWith("priority-")?"priority-":m.startsWith("task-")?"task-":m.startsWith("flag-")?"flag-":m.startsWith("star-")?"star-":m.startsWith("smiley-")?"smiley-":m;','const MK_PREFIX=m=>{for(const p of ["priority-","task-","flag-","star-","people-","arrow-","smiley-","month-","week-"])if(m.startsWith(p))return p;return m};')
s=rep(s,'function mkOrder(m){const o=["priority-","task-","flag-","star-","smiley-","symbol-"];','function mkOrder(m){const o=["priority-","task-","flag-","star-","people-","arrow-","smiley-","symbol-","c_symbol","month-","week-"];')
s=rep(s,'const markerTitle=id=>id.replace(/^symbol-|^smiley-/,"").replace(/-/g," ");','const markerTitle=id=>id.replace(/^symbol-|^smiley-|^c_symbol_/,"").replace(/[-_]/g," ");')
s=rep(s,"typeof x===\"string\"&&/^(?:[a-z_]+-[\\w-]{1,20}|emoji:[^<>\"'&]{1,12})$/.test(x)","typeof x===\"string\"&&/^(?:[a-z][\\w-]{1,40}|fm:[\\w-]{1,40}|emoji:[^<>\"'&]{1,12})$/.test(x)")
# ---- node look: text colour, strike-through
s=rep(s,"  if(g.st===\"solidsoft\")rx=10;\n","  if(g.st===\"solidsoft\")rx=10;\n  if(n.tc)tc=n.tc;\n")
s=rep(s,'''fill="${tc}"${done?' opacity=".55" text-decoration="line-through"':""}>`;''','''fill="${tc}"${done?' opacity=".55"':""}${done||n.strike?' text-decoration="line-through"':""}>`;''')
# ---- cleanMap: new fields
s=rep(s,'if(typeof o.bold==="boolean")n.bold=o.bold;if(o.italic===true)n.italic=true;if(o.collapsed===true)n.collapsed=true;','if(typeof o.bold==="boolean")n.bold=o.bold;if(o.italic===true)n.italic=true;if(o.collapsed===true)n.collapsed=true;if(o.strike===true)n.strike=true;{const c=cCol(o.tc);if(c)n.tc=c}{const x=cXm(o.xm,30000);if(x)n.xm=x}')
s=rep(s,'const cOne=(v,list)=>list.includes(v)?v:undefined;','const cOne=(v,list)=>list.includes(v)?v:undefined;\n/* pass-through of Xmind fields this app does not model: kept as a JSON string, never rendered, only written back on save */\nconst cXm=(v,max)=>{if(typeof v!=="string"||!v||v.length>max)return undefined;try{const o=JSON.parse(v);return o&&typeof o==="object"&&!Array.isArray(o)?v:undefined}catch{return undefined}};')
s=rep(s,'x.label=cStr(r.label,500);const c=cCol(r.color);if(c)x.color=c;return x});if(a.length)n.bounds=a}','x.label=cStr(r.label,500);const c=cCol(r.color);if(c)x.color=c;const q=cXm(r.xm,8000);if(q)x.xm=q;return x});if(a.length)n.bounds=a}')
s=rep(s,'x.text=cStr(r.text,2000)||tz("Summary","概要");return x});if(a.length)n.sums=a}','x.text=cStr(r.text,2000)||tz("Summary","概要");const q=cXm(r.xm,8000);if(q)x.xm=q;const q2=cXm(r.xt,60000);if(q2)x.xt=q2;return x});if(a.length)n.sums=a}')
s=rep(s,'const b=cNum(r.bend,NaN);if(Number.isFinite(b))x.bend=Math.max(-2,Math.min(2,b));return x})','const b=cNum(r.bend,NaN);if(Number.isFinite(b))x.bend=Math.max(-2,Math.min(2,b));const q=cXm(r.xm,8000);if(q)x.xm=q;return x})')
s=rep(s,'out.spacing=Math.max(.5,Math.min(2,cNum(m.spacing,1)));out.rainbow=m.rainbow!==false;','out.spacing=Math.max(.5,Math.min(2,cNum(m.spacing,1)));out.rainbow=m.rainbow!==false;{const c=cCol(m.bg);if(c)out.bg=c;if(Array.isArray(m.pal)){const a=m.pal.map(cCol).filter(Boolean).slice(0,12);if(a.length)out.pal=a}const x=cXm(m.xm,400000);if(x)out.xm=x;if(m.files&&typeof m.files==="object"){const f={};let tot=0;for(const [k,v] of Object.entries(m.files)){if(/^[\\w][\\w .()-]{0,120}$/.test(k)&&typeof v==="string"&&/^[A-Za-z0-9+/=]*$/.test(v)&&(tot+=v.length)<12e6)f[k]=v}if(Object.keys(f).length)out.files=f}}')
# ---- inspector shell
s=rep(s,'let insTab=store.get("tab","topic");','let insTab=store.get("tab","style");if(!["style","pitch","map","marker","ai"].includes(insTab))insTab="style";let markTab="marker";')
s=rep(s,'function openInsp(t){insTab=t;if(inspHidden())toggleInsp(true);else renderInsp()}','function openInsp(t){if(t==="topic")t="style";insTab=t;store.set("tab",t);if(inspHidden())toggleInsp(true);else renderInsp()}')
s=between(s,'function renderInsp(){','function swatchRow(','''function renderInsp(){const side=insTab==="marker"||insTab==="ai";$("ftabs").hidden=side;$("ptitle").hidden=!side;const pt=insTab==="marker"?"Marker":"Ask Claude";if($("ptitle").textContent!==pt)$("ptitle").textContent=pt;$("askbar").hidden=!(insTab==="ai"&&aiOK&&M);syncPanelBtns();
  document.querySelectorAll(".itabs [data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===insTab));if(inspHidden()||!M){if(!M)ibody.innerHTML=`<p class="muted">No map open.</p>`;return}
  const ae=document.activeElement;const keep=ae&&ibody.contains(ae)&&ae.id?ae.id:null;const selStart=keep&&ae.selectionStart;const sc=ibody.scrollTop;
  if(insTab==="map")renderMapTab();else if(insTab==="ai")renderAI();else if(insTab==="pitch")renderPitchTab();else if(insTab==="marker")renderMarkerTab();else renderTopicTab();
  if(insTab!=="ai")ibody.scrollTop=sc;
  if(keep&&$(keep)){$(keep).focus();try{$(keep).setSelectionRange(selStart,selStart)}catch{}}}
''')
style=r'''function renderTopicTab(){
  if(selObj){renderObjTab();return}
  const n=primary();
  if(!n){ibody.innerHTML=`<p class="muted" style="margin-top:4px">Select a topic to change its shape, fill, text, structure and numbering.</p>`+sec("Quick start",`<div class="small muted" style="line-height:1.9">Select a topic and press <kbd>Tab</kbd> for a subtopic or <kbd>Enter</kbd> for a topic after it. Double-click the canvas for a floating topic. Drag a topic onto another to move it, or Shift+drag the canvas to select several.</div><div style="margin-top:10px"><button class="btn" id="hk">All shortcuts</button></div>`);$("hk").onclick=showHelp;return}
  const multi=sel.size>1;const d=DEPTH.get(n.id);
  const path=pathOf(n).slice(0,-1).map(x=>esc((x.text||tz("Topic","主题")).slice(0,24))).join(" › ");const where=isFloat(n)?"Floating topic":d===0?"Central topic":"";
  let h=`<div class="small muted" style="margin:-2px 0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"${!multi&&path?" data-no-i18n":""}>${multi?`${sel.size} topics selected`:(path||where)}</div>`;
  h+=sec("Quick Style",`<div class="qs" id="fqs"><button data-v="vi" style="background:#feff00;color:#111;font-weight:700">Very Important</button><button data-v="im" style="background:#00eeff;color:#111;font-weight:700">Important</button><button data-v="co" style="font-style:italic;text-decoration:line-through">Cross Out</button><button data-v="">Default</button></div>`);
  const shp=n.shape||"";
  h+=sec("Shape",`<div class="seg" id="fshape" style="flex-wrap:wrap">${[["","Auto"],["box",tz("Rounded","圆角矩形")],["pill",tz("Capsule","胶囊")],["outline",tz("Outline","描边")],["line",tz("Underline","下划线")],["text",tz("No Border","无边框")],["solid",tz("Solid","实心")]].map(([v,l])=>`<button data-v="${v}" class="${shp===v?"on":""}">${l}</button>`).join("")}</div>`);
  h+=sec("Fill",`<div class="row2">${swatchRow("ffill",n.fill,FILLS,"None")}<input type="color" class="cpick fx" id="ffillc" value="${n.fill&&/^#[0-9a-f]{6}$/i.test(n.fill)?n.fill:"#ffe1e1"}" title="Custom color"></div>`);
  h+=sec("Border and Branch",swatchRow("fcolor",n.color,COLORS));
  const bold=n.bold??(d===0);
  h+=sec("Text",`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><div class="seg"><button id="fb" class="${bold?"on":""}" style="font-weight:800" title="Bold">B</button><button id="fi" class="${n.italic?"on":""}" style="font-style:italic;font-family:Georgia,serif" title="Italic">I</button><button id="fs" class="${n.strike?"on":""}" style="text-decoration:line-through" title="Strikethrough">S</button></div><div class="seg" id="fsize">${[["s","S"],["","M"],["l","L"],["xl","XL"]].map(([v,l])=>`<button data-v="${v}" class="${(n.size||"")===v?"on":""}">${l}</button>`).join("")}</div></div>${swatchRow("ftc",n.tc,COLORS)}`);
  if(!multi&&n!==LROOT&&!isFloat(n)&&CURL!=="treetable"&&!isMx())h+=sec("Structure",`<div class="seg" id="fstruct" style="flex-wrap:wrap">${BRANCH_STRUCTS.map(([v,l])=>`<button data-v="${v}" class="${(n.struct||"")===v?"on":""}">${l}</button>`).join("")}</div><div class="small muted" style="margin-top:4px">Lays out this topic's subtopics in their own structure.</div>`);
  else if(n===LROOT)h+=sec("Structure",`<button class="btn" id="fgomap">Choose in the Map tab</button>`);
  if(M.layout==="map"&&P.get(n.id)===M.root&&!focusId){h+=sec("Side",`<div class="seg" id="fside">${[["","Auto"],["left","Left"],["right","Right"]].map(([v,l])=>`<button data-v="${v}" class="${(n.side||"")===v?"on":""}">${l}</button>`).join("")}</div>`)}
  if(n.children.length)h+=sec("Numbering",`<div class="seg" id="fnum" style="flex-wrap:wrap">${NUMFMT.map(([v,l])=>`<button data-v="${v}" class="${(n.num||"")===v?"on":""}">${l}</button>`).join("")}</div>`);
  if(!multi){const src=n.image?(M.images?.[n.image.id]||n.image.src):null;
    if(src)h+=sec("Image",`<img class="imgprev" src="${esc(src)}" alt=""><div class="rowb"><button class="btn" id="fimg">Replace</button><button class="btn" id="fimgx">Remove</button></div>`)}
  if(!multi&&isMx()&&P.get(n.id)&&P.get(P.get(n.id).id)===LROOT){const cols=matrixCols(LROOT),cur=colOf(n,cols);h+=sec("Matrix column",`<div class="seg" id="fcol" style="flex-wrap:wrap">${cols.map(c=>`<button data-v="${esc(c)}" class="${cur===c?"on":""}">${esc(c||"—")}</button>`).join("")}</div>`)}
  if(!multi)h+=`<div class="small muted">${countNodes(n)-1} subtopics below</div>`;
  ibody.innerHTML=h;
  $("fqs").querySelectorAll("button").forEach(b=>b.onclick=()=>quickStyle(b.dataset.v));
  bindSw("fcolor",v=>setProp("color",v));bindSw("ffill",v=>setProp("fill",v));bindSw("ftc",v=>setProp("tc",v));
  $("ffillc").onchange=()=>setProp("fill",$("ffillc").value);
  $("fshape").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("shape",b.dataset.v||null));
  $("fb").onclick=()=>setProp("bold",!bold);$("fi").onclick=()=>setProp("italic",!n.italic||null);$("fs").onclick=()=>setProp("strike",!n.strike||null);
  $("fsize").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("size",b.dataset.v||null));
  if($("fimg"))$("fimg").onclick=()=>pickImage();if($("fimgx"))$("fimgx").onclick=()=>setProp("image",null,[n.id]);
  if($("fside"))$("fside").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("side",b.dataset.v||null,[n.id]));
  if($("fgomap"))$("fgomap").onclick=()=>openInsp("map");
  if($("fstruct"))$("fstruct").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("struct",b.dataset.v||null,[n.id]));
  if($("fcol")){const cols=matrixCols(LROOT);$("fcol").querySelectorAll("button").forEach(b=>b.onclick=()=>commit(()=>{const v=b.dataset.v;let a=(n.labels||[]).slice();if(a.length&&cols.includes(a[0]))a.shift();if(v)a.unshift(v);if(a.length)n.labels=a;else delete n.labels}))}
  if($("fnum"))$("fnum").querySelectorAll("button").forEach(b=>b.onclick=()=>setProp("num",b.dataset.v||null));
}
function renderMarkerTab(){const n=primary();const has=new Set(n?.markers||[]);
  let h=`<div class="seg" id="mktabs" style="margin-bottom:10px"><button data-v="marker" class="${markTab==="marker"?"on":""}">Marker</button><button data-v="sticker" class="${markTab==="sticker"?"on":""}">Sticker</button></div>`;
  if(!n)h+=`<p class="muted small" style="margin:0 0 10px">Select a topic, then click a marker to add it. Click it again to remove it.</p>`;
  if(markTab==="marker")h+=MK_GROUPS.map(([g,ids])=>`<div class="small muted" style="margin:8px 0 3px">${g}</div><div class="mkgrid">${ids.map(id=>`<button class="mkb${has.has(id)?" on":""}" data-mk="${id}" title="${esc(markerTitle(id))}"><svg width="18" height="18" viewBox="0 0 18 18">${markerSVG(id,1,1,16)}</svg></button>`).join("")}</div>`).join("")+`<div style="margin-top:12px"><button class="chipb${n&&taskState(n)?" on":""}" id="ftask">${ic("check",2)} To-Do</button></div>`;
  else h+=`<div class="seg" id="femode" style="margin-bottom:6px"><button data-v="icon" class="${emoMode==="icon"?"on":""}">Add as icon</button><button data-v="sticker" class="${emoMode==="sticker"?"on":""}">Add as sticker</button></div><div class="emo" id="femo">${EMOJI.map(x=>`<button data-e="${x}" title="${emoMode==="sticker"?"Add as a large sticker":"Add as an icon before the text"}">${x}</button>`).join("")}</div><p class="small muted">Stickers are large emoji pictures placed in the topic; they are saved as images, so they show in every export.</p>`;
  ibody.innerHTML=h;
  $("mktabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{markTab=b.dataset.v;renderInsp()});
  const need=()=>{if(primary())return true;toast("Select a topic first.");return false};
  ibody.querySelectorAll("[data-mk]").forEach(b=>b.onclick=()=>{if(need())toggleMarker(b.dataset.mk)});
  if($("ftask"))$("ftask").onclick=()=>{if(need())toggleTask()};
  if($("femode")){$("femode").querySelectorAll("button").forEach(b=>b.onclick=()=>{emoMode=b.dataset.v;store.set("emomode",emoMode);renderInsp()});
    $("femo").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(!need())return;emoMode==="sticker"?addSticker(b.dataset.e):toggleMarker("emoji:"+b.dataset.e)})}
}
function renderPitchTab(){const mode=store.get("pmode","slides"),det=store.get("pdetail",false),th=store.get("ptheme","dark"),ar=store.get("par","16:9"),an=store.get("panim",true);
  const seg=(id,cur,opts)=>`<div class="seg" id="${id}" style="flex-wrap:wrap">${opts.map(([v,l])=>`<button data-v="${v}" class="${String(cur)===String(v)?"on":""}">${l}</button>`).join("")}</div>`;
  ibody.innerHTML=sec("Pitch Mode",`<p class="small muted" style="margin:0 0 10px">Turns the map into slides: the central topic is the cover, then one slide per topic with its subtopics.</p><button class="btn pri" id="ppgo">${ic("play")} Present</button>`)+
   sec("Delivery",seg("ppmode",mode,[["slides","Slides"],["tour","Walk through the map"]]))+sec("Topic as a Slide",seg("ppdet",det?"1":"0",[["0","Main topics"],["1","Every branch"]]))+
   sec("Theme",seg("ppth",th,[["dark","Dark"],["light","Light"]]))+sec("Aspect Ratio",seg("ppar",ar,[["auto","Auto"],["16:9","16:9"],["4:3","4:3"],["9:16","9:16"],["3:4","3:4"]]))+
   `<label class="toggle"><span>Animation</span><input type="checkbox" id="ppan" ${an?"checked":""}></label><p class="small muted" style="line-height:1.7">Space or → next · ← previous · Shift+→ skip branch · Shift+← back to parent · A animation · Esc or Q exit</p>`;
  $("ppgo").onclick=()=>startPresent();const bind=(id,key,conv=x=>x)=>$(id).querySelectorAll("button").forEach(b=>b.onclick=()=>{store.set(key,conv(b.dataset.v));renderInsp()});
  bind("ppmode","pmode");bind("ppdet","pdetail",v=>v==="1");bind("ppth","ptheme");bind("ppar","par");$("ppan").onchange=()=>store.set("panim",$("ppan").checked)}
/* Pitch Mode as slides */
let pitching=null;
function startPitch(){pitching={i:0,slides:presentSlides().filter(x=>!x.end)};$("pitch").hidden=false;pitchLook();pitchShow();try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}
function pitchLook(){$("pitch").classList.toggle("light",store.get("ptheme","dark")==="light");const ar=store.get("par","16:9");const v={"16:9":16/9,"4:3":4/3,"9:16":9/16,"3:4":3/4}[ar]||Math.max(.5,innerWidth/Math.max(200,innerHeight-70));$("pslide").style.setProperty("--ar",v.toFixed(4))}
function pitchShow(){const p=pitching;if(!p)return;const s=p.slides[p.i];const el=$("pslide");$("ptCount").textContent=`${p.i+1} / ${p.slides.length}`;let h="",cover=false;const T=themeColors();
  const n=s.id?BY.get(s.id):LROOT;
  if(!s.id||!n){cover=true;const R=LROOT;const src=R.image&&M.images?.[R.image.id];h=`${src?`<img src="${esc(src)}" alt="" style="align-self:center">`:""}<h1>${esc(R.text||tz("Central Topic","中心主题"))}</h1>${R.note?`<p class="pn" style="margin-top:1.2em">${esc(R.note.slice(0,400))}</p>`:""}`;el.style.setProperty("--pa",T.pal[0])}
  else{let c=n,col=null;while(c&&!col){col=c.color||G.get(c.id)?.color;c=P.get(c.id)}el.style.setProperty("--pa",col||T.pal[0]);const path=pathOf(n).slice(0,-1).map(x=>x.text||"").filter(Boolean).join("  ›  ");const src=n.image&&M.images?.[n.image.id];const kids=n.children;
    h=`<div class="pk">${esc(path)}</div><h2>${esc(n.text||tz("Topic","主题"))}</h2>${src?`<img src="${esc(src)}" alt="">`:""}${n.note?`<p class="pn">${esc(n.note.slice(0,600))}</p>`:""}${kids.length?`<div class="pg">${kids.slice(0,12).map(k=>`<div class="pc"><b>${esc(k.text||"")}</b>${k.children.length?`<ul>${k.children.slice(0,5).map(g=>`<li>${esc(g.text||"")}</li>`).join("")}${k.children.length>5?`<li>+${k.children.length-5}</li>`:""}</ul>`:""}</div>`).join("")}</div>`:""}`}
  el.className=cover?"cover":"";el.innerHTML=h;if(store.get("panim",true)){void el.offsetWidth;el.classList.add("anim")}}
function pitchGo(d){const p=pitching;if(!p)return;p.i=clamp(p.i+d,0,p.slides.length-1);pitchShow()}
function pitchKey(e){const k=e.key;const p=pitching;const cur=p.slides[p.i]?.id&&BY.get(p.slides[p.i].id);
  if(e.shiftKey&&k==="ArrowRight"){e.preventDefault();let j=p.i+1;if(cur){let top=cur;while(P.get(top.id)&&P.get(top.id)!==LROOT)top=P.get(top.id);while(j<p.slides.length&&p.slides[j].id&&isAnc(top,BY.get(p.slides[j].id)))j++}p.i=clamp(j,0,p.slides.length-1);pitchShow();return}
  if(e.shiftKey&&k==="ArrowLeft"){e.preventDefault();const par=cur&&P.get(cur.id);const j=par?p.slides.findIndex(x=>x.id===(par===LROOT?null:par.id)):0;p.i=j<0?0:j;pitchShow();return}
  if(["ArrowRight","ArrowDown"," ","PageDown","Enter"].includes(k)){e.preventDefault();pitchGo(1)}else if(["ArrowLeft","ArrowUp","PageUp","Backspace"].includes(k)){e.preventDefault();pitchGo(-1)}
  else if(k==="Escape"||k==="q"||k==="Q"){e.preventDefault();stopPitch()}else if(k==="a"||k==="A"){const v=!store.get("panim",true);store.set("panim",v);toast(v?"Animation on":"Animation off")}
  else if(k==="?"){toast("Space or → next · ← previous · Shift+→ skip branch · Shift+← back to parent · A animation · Esc or Q exit",null,null,7000)}else if(k==="Home"){p.i=0;pitchShow()}else if(k==="End"){p.i=p.slides.length-1;pitchShow()}}
function stopPitch(){if(!pitching)return;pitching=null;$("pitch").hidden=true;try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch{}if(M&&view==="map")stage.focus()}
$("ptPrev").onclick=()=>pitchGo(-1);$("ptNext").onclick=()=>pitchGo(1);$("ptExit").onclick=stopPitch;$("pslide").onclick=()=>pitchGo(1);
$("ptSet").onclick=()=>showMenu($("ptSet"),[{head:"Theme"},{label:"Dark",fn:()=>{store.set("ptheme","dark");pitchLook()}},{label:"Light",fn:()=>{store.set("ptheme","light");pitchLook()}},{head:"Aspect Ratio"},...["auto","16:9","4:3","9:16","3:4"].map(a=>({label:a==="auto"?"Auto":a,raw:a!=="auto",fn:()=>{store.set("par",a);pitchLook()}})),"-",{label:store.get("panim",true)?"Turn Animation Off":"Turn Animation On",fn:()=>store.set("panim",!store.get("panim",true))}]);
addEventListener("resize",()=>{if(pitching)pitchLook()});
'''
s=between(s,'function renderTopicTab(){','let emoMode=store.get("emomode","icon");',style)
# object tab keeps working; map tab sections renamed to Xmind's words
s=rep(s,'let h=sec("Structure",`<div class="grid2">${LAYOUTS.map(','let h=sec("Skeleton",`<div class="grid2">${LAYOUTS.map(')
s=rep(s,'h+=sec("Theme",`<div class="grid2">${Object.entries(THEMES)','h+=sec("Color Theme",`<div class="grid2">${Object.entries(THEMES)')
s=rep(s,'h+=sec("Branch lines",`<div class="seg" id="mline">','h+=sec("Background Color",`<div class="row2">${swatchRow("mbg",M.bg,["#ffffff","#fbf8f1","#f3f8fb","#f6f7f1","#fff7f0","#eef0f3","#14161c","#123a6b","#101018"])}<input type="color" class="cpick fx" id="mbgc" value="${M.bg&&/^#[0-9a-f]{6}$/i.test(M.bg)?M.bg:"#ffffff"}" title="Custom color"></div>`);\n  h+=sec("Branch Line",`<div class="seg" id="mline" style="flex-wrap:wrap">')
s=rep(s,'h+=sec("Spacing",`<div class="seg" id="mspace">${[[.75,"Compact"],[1,"Normal"],[1.35,"Roomy"]]','h+=sec("Map Style",`<div class="seg" id="mspace">${[[.75,"Compact Map"],[1,"Normal"],[1.35,"Roomy"]]')
s=rep(s,'h+=sec("Options",`<label class="toggle"><span>Rainbow branches</span><input type="checkbox" id="mrain" ${M.rainbow?"checked":""}></label><label class="toggle"><span>Dot grid on canvas</span>','h+=sec("Options",`<label class="toggle"><span>Colored Branch</span><input type="checkbox" id="mrain" ${M.rainbow?"checked":""}></label>${M.layout==="map"?`<div style="margin:4px 0"><button class="btn" id="mbal">Auto Balance Map</button></div>`:""}<label class="toggle"><span>Dot grid on canvas</span>')
s=rep(s,'''  h+=sec("Folding",`<div class="rowb"><button class="btn" id="mun">Unfold all</button><button class="btn" id="mf1">Main topics only</button><button class="btn" id="mf2">Two levels</button></div>`);
  h+=sec("This map",`<div class="small muted" style="line-height:1.8">${cnt} topics · ${words} words · ${notes} notes · ${(M.rels||[]).length} relationships<br>Created ${new Date(M.created).toLocaleString()}</div>`);
''','')
s=rep(s,'ibody.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{commit(()=>{M.theme=b.dataset.th});applyCanvasTheme()});','ibody.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{commit(()=>{M.theme=b.dataset.th;delete M.bg;delete M.pal;dropXmTheme()});applyCanvasTheme()});\n  bindSw("mbg",v=>{commit(()=>{if(v)M.bg=v;else delete M.bg;dropXmTheme()});applyCanvasTheme()});$("mbgc").onchange=()=>{commit(()=>{M.bg=$("mbgc").value;dropXmTheme()});applyCanvasTheme()};\n  if($("mbal"))$("mbal").onclick=()=>commit(()=>{for(const c of M.root.children)delete c.side});')
s=rep(s,'  $("mun").onclick=()=>setAllCollapsed(null);$("mf1").onclick=()=>setAllCollapsed(1);$("mf2").onclick=()=>setAllCollapsed(2);\n','')
s=rep(s,'function applyCanvasTheme(){','function dropXmTheme(){if(!M.xm)return;try{const o=JSON.parse(M.xm);delete o.theme;delete o.style;M.xm=Object.keys(o).length?JSON.stringify(o):undefined;if(!M.xm)delete M.xm}catch{delete M.xm}}\nfunction applyCanvasTheme(){')
save(s)
