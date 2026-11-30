from lib import *
s=load()
gen=r'''async function aiGenerate(srcText){const src=String(srcText||"").trim();if(!src){toast("Type a topic or paste some text first.");$("haiin")?.focus();return}if(!aiOK||!sample)return toast("Claude isn't available here. Open the app in Claude to use it.");if(AI.busy)return toast("Claude is still working. Wait for it to finish or press Stop.");
  const detail=store.get("aidetail","normal");const long=src.length>400;const my=aiStart("gen");const hs=$("haist"),hb=$("haigo");hs.textContent="Thinking…";hb.disabled=true;if(src.length>120000)toast("That's a long text: Claude reads the first 120,000 characters.");
  const prompt=`Build a mind map from the input below.
${long?"The input is a document or notes: organize ITS content faithfully into a clear hierarchy. Do not invent facts that are not in it. Put key specifics (numbers, names, dates) in short notes.":"The input is a topic or question: brainstorm a useful, well-organized map for someone thinking it through."}
- ${detail==="light"?"4-6 main branches, 2-4 subtopics each, at most 3 levels deep":"5-8 main branches, 3-5 subtopics each, up to 4 levels deep where it helps"}.
- Labels are short phrases (1-6 words), parallel in form, no trailing punctuation. ${tz("Use the same language as the input.","Write in Simplified Chinese (for Chinese, labels are about 2-12 characters) unless the input is clearly written in another language; then use the input's language.")}
- "note" is optional; use it only for a key detail worth keeping.
Reply with only JSON in this exact shape:
${TREE_SHAPE}

Input:
${src.slice(0,120000)}`;
  try{const o=await sample.json(prompt,{signal:my.signal,modelTier:"default",cache:false});if(aiCtl!==my)return;const root=jsonToNodes(o);if(!root||!root.text)throw {code:"invalid_json"};
    const m=await createMap(root,{layout:"map"});$("haiin").value="";store.set("aidraft","");toggleHome(false);if(view!=="map")setView("map");aiDone(my,`Created “${root.text}” with ${countNodes(root)} topics.`);hs.textContent="";
    toast(`Created a map with ${countNodes(root)} topics`,"Undo",()=>deleteMap(m))}
  catch(e){aiFail(my,e);hs.textContent=AI.status}finally{hb.disabled=false}}
$("haigo").onclick=()=>aiGenerate($("haiin").value);
$("haiin").addEventListener("input",()=>store.set("aidraft",$("haiin").value.slice(0,20000)));$("haiin").value=store.get("aidraft","");
$("haiin").addEventListener("keydown",e=>{if(e.key==="Enter"&&mod(e)&&!e.isComposing){e.preventDefault();aiGenerate($("haiin").value)}});
$("haifile").onclick=()=>{const f=document.createElement("input");f.type="file";f.accept=".txt,.md,.markdown,.docx,.csv,.json,.html,.htm,text/*";f.onchange=async()=>{const file=f.files[0];if(!file)return;try{let t;if(/\.docx$/i.test(file.name))t=(await docxParas(await file.arrayBuffer())).map(p=>"#".repeat(p.level)+(p.level?" ":"")+p.text).join("\n");else if(/\.html?$/i.test(file.name))t=stripHTML(await file.text());else t=await file.text();$("haiin").value=t.slice(0,200000);store.set("aidraft",t.slice(0,20000));$("haist").textContent=file.name}catch{toast("That file couldn't be read. Try a .txt, .md or .docx file.")}};f.click()};
'''
s=between(s,'async function aiGenerate(){','async function aiExpand(',gen)
ai=r'''/* ---------- Ask Claude: plain words in, typed operations on the map out ---------- */
const CHAT=[];
const MAP_STRUCTS=LAYOUTS.map(x=>x[0]);
function askOutline(max=110000){let s="",cut=false;const line=(n,d)=>{if(s.length>max){cut=true;return false}let l=`${n.id}\t${d}\t${(n.text||"(empty)").replace(/\s+/g," ").slice(0,300)}`;const x=[];if(n.note)x.push("note: "+n.note.replace(/\s+/g," ").slice(0,200));if(n.labels?.length)x.push("labels: "+n.labels.join(", "));if(n.markers?.length)x.push("markers: "+n.markers.join(" "));if(n.link)x.push("link");if(n.collapsed)x.push("folded");if(n.fill)x.push("fill "+n.fill);if(n.color)x.push("color "+n.color);if(x.length)l+="\t["+x.join("; ")+"]";s+=l+"\n"};
  walk(M.root,line);for(const f of M.floats||[]){s+="(floating topic)\n";walk(f,(n,d)=>line(n,d+1))}return s+(cut?"…(the map continues; use read_map or find_topics to see the rest)\n":"")}
const OPS_DOC=`Operations (each is a JSON object with "op"):
- {"op":"add_topic","parent_id":ID,"title":"…","index":0?,"ref":"$a"?,"children":[{"title":"…","note":"…"?,"children":[…]}]?, …fields} — adds a subtopic; "ref" names it so later operations in the same request can use "$a" as an id.
- {"op":"add_floating_topic","title":"…","children":[…]?}
- {"op":"update_topics","ids":[ID,…],"set":{…fields}} — fields: title, note, link, labels[], markers[], add_markers[], remove_markers[], fill, color (border and branch), text_color, shape, bold, italic, strike, size, folded, callout, numbering, structure, todo, side.
- {"op":"rename_topics","items":[{"id":ID,"title":"…"}]} — for many renames or a translation.
- {"op":"set_where","where":{"depth":2?,"min_depth":1?,"max_depth":3?,"is_leaf":true?,"text_contains":"…"?,"has_marker":"priority-1"?,"has_label":"…"?,"has_note":true?,"todo":"todo|done"?,"under_id":ID?},"set":{…fields}} — the same change on every matching topic (depth 0 = central topic, 1 = main topics).
- {"op":"move_topics","ids":[ID,…],"parent_id":ID,"index":0?}
- {"op":"delete_topics","ids":[ID,…],"keep_children":false?}
- {"op":"sort_children","id":ID,"by":"title|length|priority|reverse","descending":false?,"recursive":false?}
- {"op":"add_relationship","from_id":ID,"to_id":ID,"title":"…"?} · {"op":"delete_relationships","ids":[…]|"all":true}
- {"op":"add_boundary","ids":[sibling IDs],"title":"…"?} · {"op":"add_summary","ids":[sibling IDs],"title":"…"}
- {"op":"set_map","structure":"…"?,"theme":"…"?,"branch_line":"curve|straight|elbow|rounded"?,"colored_branch":true?,"spacing":"compact|normal|roomy"?,"background":"#rrggbb|none"?,"title":"…"?}
- {"op":"select","ids":[ID,…]}
Values: ids are the ids in the outline; "root" is the central topic and "selected" the selected topic. Colors are "#rrggbb" (or null to clear). shape: auto box pill outline line text solid. size: s m l xl. todo: todo | done | none. numbering: none 1 a A i I 1.1. side: left | right | auto (main topics of a mind map).
markers: priority-1…priority-7, task-start task-quarter task-half task-3quar task-done, flag-/star-/people- + red orange yellow green blue purple gray dark-blue, arrow-left/right/up/down, symbol-question symbol-exclam symbol-info symbol-wrong symbol-right symbol-pin, smiley-smile smiley-laugh smiley-cry smiley-surprise smiley-angry, month-jan…month-dec, week-mon…week-sun, or "emoji:😀".
map structure: ${MAP_STRUCTS.join(" ")}. A topic's own "structure": auto right left brace org orgup tree. theme: ${Object.keys(THEMES).join(" ")}.`;
function askPrompt(text,withTools){const n=primary();const selTxt=sel.size?[...sel].map(i=>BY.get(i)).filter(Boolean).slice(0,30).map(x=>`${x.id} “${(x.text||"").slice(0,80)}”`).join(", "):"none";
  const hist=CHAT.filter(m=>!m.busy).slice(-6).map(m=>(m.role==="u"?"Person: ":"You: ")+String(m.text||m.err||"").slice(0,500)+(m.chg?` [map: ${m.chg}]`:"")).join("\n");
  return `You are the assistant built into a mind-mapping app that works like Xmind. The person asks for something in plain words. You carry it out ON THE MAP${withTools?" by calling apply_operations":""}, then answer in one or two short sentences.
Rules:
- Change the map only through operations. Put all operations for one request in as few batches as possible (ideally one).
- If the request asks for text to read (an article, an explanation, a summary), write it in your answer. If they want it on the map, also add it with operations (as a note or as topics).
- If something can't be done with these operations, say so plainly and offer the closest thing you can do. Never claim a change unless its operation result is ok.
- Don't delete or rewrite anything the person didn't ask about. Keep topic titles in the map's language unless asked to translate.
- ${tz("Answer in the person's language.","Answer in Simplified Chinese unless the person writes in another language.")}
Document model: one central topic, topics nested under it, and optional floating topics. A topic has a title, note, labels, markers, link, fill, border/branch color, text color, shape, text style, folded state, numbering for its subtopics and an optional structure for its branch. The map has a structure, a color theme, a branch line style, colored branches and a background.
${OPS_DOC}
${withTools?"Tools: apply_operations runs a batch and returns one result per operation ({ok:true,id} or {ok:false,error}). read_map returns the outline of a branch (use it only if the outline below was cut off). find_topics searches titles, notes and labels.":'Reply with ONLY JSON in this shape: {"operations":[…],"reply":"one or two sentences, or the text they asked for"}. Use an empty operations array when nothing on the map should change.'}

Map “${mapName(M)}” · structure ${M.layout} · theme ${M.theme||"auto"} · ${countAll(M)} topics${focusId?" · showing one branch only":""}
Selected: ${selTxt}
Outline (id, depth, title, [details]):
${askOutline()}${(M.rels||[]).length?"Relationships: "+M.rels.slice(0,60).map(r=>`${r.id}: ${r.from} → ${r.to}${r.label?` “${r.label}”`:""}`).join("; ")+"\n":""}${hist?"\nEarlier in this conversation:\n"+hist+"\n":""}
Request: ${text}`}
function applyOps(ops,tx,mapId){if(!M||M.id!==mapId)throw new Error("The map is no longer open; nothing was changed.");if(!Array.isArray(ops))throw new Error('"operations" must be an array of operation objects');if(editing)finishEdit();
  if(!tx.pushed){pushUndo();if(M.layout==="map")freezeSides();tx.pushed=true;tx.refs={}}reindex();
  const R=id=>{id=String(id??"");if(id==="root")return M.root;if(id==="selected")return primary()||null;if(id[0]==="$"&&tx.refs[id])id=tx.refs[id];return BY.get(id)||null};
  const need=id=>{const n=R(id);if(!n)throw new Error(`topic "${id}" not found`);return n};const ids=o=>{const a=Array.isArray(o.ids)?o.ids:o.id!=null?[o.id]:[];if(!a.length)throw new Error("ids missing");return a.map(need)};
  const col=(v,k)=>{if(v==null||v===""||v==="none"||v==="auto")return null;const c=cCol(String(v));if(!c)throw new Error(`${k} must be a color like #1a7fe0`);return c};
  const mkOK=m=>typeof m==="string"&&/^(?:[a-z][\w-]{1,40}|emoji:[^<>"'&]{1,12})$/.test(m);
  const setF=(n,f)=>{if(!f||typeof f!=="object")return;const del=k=>{delete n[k]};
    if("title" in f)n.text=cStr(f.title,2000);if("note" in f){const v=cStr(f.note,200000);v?n.note=v:del("note")}
    if("link" in f){const v=cStr(f.link,4000).trim();if(/^\s*(javascript|data|vbscript|blob):/i.test(v))throw new Error("links must start with https://, http:// or mailto:");v?n.link=v:del("link")}
    if("labels" in f){const a=(Array.isArray(f.labels)?f.labels:[f.labels]).map(x=>cStr(x,200).trim()).filter(Boolean).slice(0,50);a.length?n.labels=a:del("labels")}
    let mk=n.markers?[...n.markers]:[];if("markers" in f)mk=(Array.isArray(f.markers)?f.markers:[]).filter(mkOK);
    for(const m of Array.isArray(f.add_markers)?f.add_markers:[]){if(!mkOK(m))throw new Error(`unknown marker "${m}"`);mk=mk.filter(x=>MK_PREFIX(x)!==MK_PREFIX(m)||(MK_PREFIX(m)===m&&x!==m));mk.push(m)}
    if(Array.isArray(f.remove_markers))mk=mk.filter(x=>!f.remove_markers.some(r=>x===r||x.startsWith(String(r))));
    if("todo" in f){mk=mk.filter(x=>!x.startsWith("task-"));if(f.todo==="todo")mk.unshift("task-start");else if(f.todo==="done")mk.unshift("task-done")}
    if("markers" in f||"add_markers" in f||"remove_markers" in f||"todo" in f){mk=[...new Set(mk)].sort((x,y)=>mkOrder(x)-mkOrder(y)).slice(0,20);mk.length?n.markers=mk:del("markers")}
    for(const [k,p] of [["fill","fill"],["color","color"],["text_color","tc"]])if(k in f){const c=col(f[k],k);c?n[p]=c:del(p)}
    if("shape" in f){const v=f.shape==="auto"||!f.shape?"":String(f.shape);if(!["","box","pill","outline","line","text","solid"].includes(v))throw new Error("shape must be one of auto box pill outline line text solid");v?n.shape=v:del("shape")}
    if("bold" in f){if(f.bold==null)del("bold");else n.bold=!!f.bold}if("italic" in f){f.italic?n.italic=true:del("italic")}if("strike" in f){f.strike?n.strike=true:del("strike")}
    if("size" in f){const v=f.size==="m"||!f.size?"":String(f.size);if(!["","s","l","xl"].includes(v))throw new Error("size must be s, m, l or xl");v?n.size=v:del("size")}
    if("folded" in f){f.folded&&n.children.length?n.collapsed=true:del("collapsed")}if("callout" in f){const v=cStr(f.callout,4000);v?n.callout=v:del("callout")}
    if("numbering" in f){const v=f.numbering==="none"||!f.numbering?"":String(f.numbering);if(!NUMFMT.some(x=>x[0]===v))throw new Error("numbering must be one of none 1 a A i I 1.1");v?n.num=v:del("num")}
    if("structure" in f){const v=f.structure==="auto"||!f.structure?"":String(f.structure);if(v&&!BRANCH_OK.has(v))throw new Error("a topic's structure must be one of auto right left brace org orgup tree");v?n.struct=v:del("struct")}
    if("side" in f){f.side==="left"||f.side==="right"?n.side=f.side:del("side")}};
  const build=(o,d=0)=>{if(d>12)throw new Error("too deep");const src=typeof o==="string"?{title:o}:o||{};const n=N(cStr(src.title??src.text??"",2000));setF(n,src);delete n.collapsed;for(const c of (Array.isArray(src.children)?src.children:[]).slice(0,200))n.children.push(build(c,d+1));if(src.folded&&n.children.length)n.collapsed=true;return n};
  const match=(n,d,w)=>{if(w.depth!=null&&d!==+w.depth)return false;if(w.min_depth!=null&&d<+w.min_depth)return false;if(w.max_depth!=null&&d>+w.max_depth)return false;if(w.is_leaf!=null&&(n.children.length===0)!==!!w.is_leaf)return false;
    if(w.text_contains!=null&&!(n.text||"").toLowerCase().includes(String(w.text_contains).toLowerCase()))return false;if(w.has_marker!=null&&!(n.markers||[]).some(m=>m===w.has_marker||m.startsWith(String(w.has_marker))))return false;
    if(w.has_label!=null&&!(n.labels||[]).some(l=>l.toLowerCase()===String(w.has_label).toLowerCase()))return false;if(w.has_note!=null&&!!n.note!==!!w.has_note)return false;if(w.todo!=null&&taskState(n)!==(w.todo==="none"?null:w.todo))return false;return true};
  const sibRange=ns=>{const p=P.get(ns[0].id);if(!p||ns.some(n=>P.get(n.id)!==p))throw new Error("the topics must share the same parent");const ix=ns.map(n=>p.children.indexOf(n));return {p,s:Math.min(...ix),e:Math.max(...ix)}};
  const doOp=o=>{if(!o||typeof o!=="object")throw new Error("not an operation object");const op=String(o.op||"");
    if(op==="add_topic"){const p=need(o.parent_id??"selected");const c=build(o);delete p.collapsed;if(p===M.root&&M.layout==="map"){if(o.side!=="left"&&o.side!=="right")c.side=lighterSideCount()}insertChild(p,c,o.index==null?p.children.length:+o.index||0);if(typeof o.ref==="string"&&o.ref[0]==="$")tx.refs[o.ref]=c.id;return {id:c.id}}
    if(op==="add_floating_topic"){const c=build(o);const k=(M.floats||[]).length;c.fx=BBOX.x+BBOX.w/2-80+(k%3)*40;c.fy=BBOX.y+BBOX.h+80+k*70;(M.floats||(M.floats=[])).push(c);if(typeof o.ref==="string"&&o.ref[0]==="$")tx.refs[o.ref]=c.id;return {id:c.id}}
    if(op==="update_topics"||op==="update_topic"){const ns=ids(o);const f=o.set&&typeof o.set==="object"?o.set:o;ns.forEach(n=>setF(n,f));return {count:ns.length}}
    if(op==="rename_topics"){let k=0;for(const it of Array.isArray(o.items)?o.items:[]){const n=need(it.id);n.text=cStr(it.title,2000);if("note" in it){const v=cStr(it.note,200000);v?n.note=v:delete n.note}k++}if(!k)throw new Error("items missing");return {count:k}}
    if(op==="set_where"){const w=o.where&&typeof o.where==="object"?o.where:{};if(!o.set||typeof o.set!=="object")throw new Error("set missing");const base=w.under_id!=null?need(w.under_id):null;const hit=[];const d0=base?DEPTH.get(base.id):0;if(base)walk(base,(n,d)=>{if(n!==base&&match(n,d+d0,w))hit.push(n)});else walkAll(M,(n,d)=>{if(match(n,d,w))hit.push(n)});hit.forEach(n=>setF(n,o.set));return {count:hit.length}}
    if(op==="move_topics"||op==="move_topic"){const ns=ids(o);const p=need(o.parent_id);let idx=o.index==null?null:+o.index||0;for(const n of ns){if(n===M.root)throw new Error("the central topic can't be moved");if(isAnc(n,p))throw new Error("a topic can't move into its own branch")}
      for(const n of ns){const q=P.get(n.id);if(q)removeChild(q,q.children.indexOf(n));else{M.floats=(M.floats||[]).filter(f=>f!==n);delete n.fx;delete n.fy}delete n.side;reindex()}
      delete p.collapsed;ns.forEach((n,j)=>{if(p===M.root&&M.layout==="map")n.side=lighterSideCount();insertChild(p,n,idx==null?p.children.length:idx+j)});return {count:ns.length}}
    if(op==="delete_topics"||op==="delete_topic"){const ns=ids(o).filter(n=>BY.has(n.id));if(ns.includes(M.root))throw new Error("the central topic can't be deleted");const top=ns.filter(n=>!ns.some(x=>x!==n&&isAnc(x,n)));const gone=new Set();
      for(const n of top){const p=P.get(n.id);if(o.keep_children){const kids=n.children.splice(0);if(p){const i=p.children.indexOf(n);removeChild(p,i);kids.forEach((c,j)=>insertChild(p,c,i+j))}else{M.floats=M.floats.filter(f=>f!==n);kids.forEach((c,j)=>{c.fx=(n.fx||0)+j*30;c.fy=(n.fy||0)+j*50;M.floats.push(c)})}gone.add(n.id)}else{walk(n,x=>{gone.add(x.id)});if(p)removeChild(p,p.children.indexOf(n));else M.floats=(M.floats||[]).filter(f=>f!==n)}reindex()}
      dropRelsFor(gone);for(const z of M.zones||[])z.ids=z.ids.filter(i=>!gone.has(i));M.zones=(M.zones||[]).filter(z=>z.ids.length);return {count:top.length}}
    if(op==="sort_children"){const n=need(o.id??"root");const by=String(o.by||"title");const pri=x=>{const m=(x.markers||[]).find(k=>k.startsWith("priority-"));return m?+m.slice(9):99};const cmp={title:(a,b)=>(a.text||"").localeCompare(b.text||"",undefined,{numeric:true,sensitivity:"base"}),length:(a,b)=>(a.text||"").length-(b.text||"").length,priority:(a,b)=>pri(a)-pri(b)}[by];if(!cmp&&by!=="reverse")throw new Error("by must be title, length, priority or reverse");
      const run=x=>{if(x.bounds||x.sums){delete x.bounds;delete x.sums}if(by==="reverse")x.children.reverse();else{x.children.sort(cmp);if(o.descending)x.children.reverse()}if(o.recursive)x.children.forEach(run)};run(n);return {count:n.children.length}}
    if(op==="add_relationship"){const a=need(o.from_id),b=need(o.to_id);if(a===b)throw new Error("a relationship needs two different topics");const r={id:uid(),from:a.id,to:b.id,label:cStr(o.title,500)};(M.rels||(M.rels=[])).push(r);return {id:r.id}}
    if(op==="delete_relationships"){const k=(M.rels||[]).length;if(o.all)M.rels=[];else{const set=new Set((o.ids||[]).map(String));M.rels=(M.rels||[]).filter(r=>!set.has(r.id))}return {count:k-M.rels.length}}
    if(op==="add_boundary"||op==="add_summary"){const r=sibRange(ids(o));if(r.p===undefined)throw new Error("no parent");const x={id:uid(),s:r.s,e:r.e};if(op==="add_boundary"){x.label=cStr(o.title,500);(r.p.bounds||(r.p.bounds=[])).push(x)}else{x.text=cStr(o.title,2000)||tz("Summary","概要");(r.p.sums||(r.p.sums=[])).push(x)}return {id:x.id}}
    if(op==="set_map"){if("structure" in o){if(!MAP_STRUCTS.includes(o.structure))throw new Error("structure must be one of "+MAP_STRUCTS.join(" "));M.layout=o.structure}if("theme" in o){if(!THEMES[o.theme])throw new Error("theme must be one of "+Object.keys(THEMES).join(" "));M.theme=o.theme;delete M.bg;delete M.pal;dropXmTheme()}
      if("branch_line" in o){if(!["curve","straight","elbow","rounded"].includes(o.branch_line))throw new Error("branch_line must be curve, straight, elbow or rounded");M.line=o.branch_line}if("colored_branch" in o)M.rainbow=!!o.colored_branch;
      if("spacing" in o){const v={compact:.75,normal:1,roomy:1.35}[o.spacing];if(!v)throw new Error("spacing must be compact, normal or roomy");M.spacing=v}if("background" in o){const c=col(o.background,"background");if(c)M.bg=c;else delete M.bg;dropXmTheme()}if("title" in o){M.title=cStr(o.title,500)||M.title;M.named=true}return {}}
    if(op==="select"){const ns=ids(o);tx.select=ns.map(n=>n.id);return {count:ns.length}}
    throw new Error(`unknown op "${op}"`)};
  const res=[];for(const o of ops.slice(0,600)){try{res.push({ok:true,...doOp(o)});tx.n++}catch(e){res.push({ok:false,error:String(e?.message||e).slice(0,200)});tx.fail=(tx.fail||0)+1}reindex()}
  for(const id of [...sel])if(!BY.has(id))sel.delete(id);if(tx.select){sel=new Set(tx.select.filter(i=>BY.has(i)));selId=[...sel][0]||null}if(selId&&!BY.has(selId))selId=[...sel][0]||null;selObj=null;if(focusId&&!BY.has(focusId))focusId=null;
  changed();applyCanvasTheme();return res}
function lighterSideCount(){let l=0,r=0;for(const k of M.root.children){if(k.side==="left")l++;else r++}return l<r?"left":"right"}
/* what really changed, computed from the map before and after (never from what Claude says) */
function diffMaps(a,b){const A=JSON.parse(a),B=JSON.parse(b);const ix=o=>{const m=new Map();const w=(n,p,i)=>{m.set(n.id,{n,p,i});n.children.forEach((c,j)=>w(c,n.id,j))};w(o.root,null,0);(o.floats||[]).forEach((f,j)=>w(f,"~float",j));return m};const x=ix(A),y=ix(B);
  const sig=n=>JSON.stringify([n.note,n.link,n.labels,n.markers,n.color,n.fill,n.tc,n.shape,n.bold,n.italic,n.strike,n.size,n.collapsed,n.callout,n.num,n.struct,n.side,n.bounds,n.sums,n.image]);
  const d={added:0,removed:0,renamed:0,moved:0,edited:0,rels:0,map:0};for(const [id,v] of y){const o=x.get(id);if(!o){d.added++;continue}if((o.n.text||"")!==(v.n.text||""))d.renamed++;if(o.p!==v.p)d.moved++;else if(o.i!==v.i&&JSON.stringify(x.get(o.p)?.n.children.map(c=>c.id).filter(i=>y.has(i)))!==JSON.stringify(y.get(v.p)?.n.children.map(c=>c.id).filter(i=>x.has(i)))&&!d._ord?.has(v.p)){(d._ord||(d._ord=new Set())).add(v.p);d.moved++}if(sig(o.n)!==sig(v.n))d.edited++}
  for(const id of x.keys())if(!y.has(id))d.removed++;d.rels=Math.abs((A.rels||[]).length-(B.rels||[]).length)||(JSON.stringify(A.rels||[])!==JSON.stringify(B.rels||[])?1:0);for(const k of ["layout","theme","line","rainbow","spacing","bg","title"])if(JSON.stringify(A[k])!==JSON.stringify(B[k]))d.map++;delete d._ord;d.total=d.added+d.removed+d.renamed+d.moved+d.edited+d.rels+d.map;return d}
function diffText(d){const p=[];const f=(k,en,zh)=>{if(d[k])p.push(tz(en.replace("#",d[k]),zh.replace("#",d[k])))};f("added","# added","新增 # 个");f("removed","# deleted","删除 # 个");f("renamed","# renamed","改名 # 个");f("moved","# moved","移动 # 个");f("edited","# restyled or edited","修改 # 个");f("rels","relationships changed","联系有变化");f("map","map settings changed","导图设置有变化");return p.join(" · ")}
function askTools(tx,mapId){return [
  {name:"apply_operations",description:"Applies a batch of operations to the open mind map, in order. Returns an array with one result per operation: {ok:true,id?,count?} or {ok:false,error}. Use it for every change to the map.",inputSchema:{type:"object",properties:{operations:{type:"array",items:{type:"object"},description:"Operation objects as described in the prompt"}},required:["operations"]},execute:async(input,ctx)=>{if(ctx?.signal?.aborted)throw new Error("stopped");let ops=input?.operations;if(typeof ops==="string"){try{ops=JSON.parse(ops)}catch{throw new Error("operations must be a JSON array")}}return applyOps(ops,tx,mapId)}},
  {name:"read_map",description:"Returns the current outline of the map or of one branch as text lines: id, depth, title, [details]. Use it only when the outline in the prompt was cut off or after large changes.",inputSchema:{type:"object",properties:{root_id:{type:"string",description:"Topic id to start from; omit for the whole map"},max_depth:{type:"number"}}},execute:async input=>{if(!M||M.id!==mapId)throw new Error("The map is no longer open.");reindex();const r=input?.root_id?BY.get(String(input.root_id))||(String(input.root_id)==="root"?M.root:null):M.root;if(!r)throw new Error("topic not found");const md=Number(input?.max_depth)||99;let s="";walk(r,(n,d)=>{if(d>md||s.length>28000)return false;s+=`${n.id}\t${d}\t${(n.text||"").replace(/\s+/g," ").slice(0,200)}${n.note?"\t[note: "+n.note.replace(/\s+/g," ").slice(0,300)+"]":""}\n`});return s}},
  {name:"find_topics",description:"Searches topic titles, notes and labels (case-insensitive substring). Returns up to 50 matches as {id,title,path,depth}.",inputSchema:{type:"object",properties:{query:{type:"string"}},required:["query"]},execute:async input=>{if(!M||M.id!==mapId)throw new Error("The map is no longer open.");reindex();const q=String(input?.query||"").toLowerCase();const out=[];walkAll(M,n=>{if(out.length<50&&q&&((n.text||"").toLowerCase().includes(q)||(n.note||"").toLowerCase().includes(q)||(n.labels||[]).some(l=>l.toLowerCase().includes(q))))out.push({id:n.id,title:(n.text||"").slice(0,120),path:pathOf(n).slice(0,-1).map(x=>(x.text||"").slice(0,30)).join(" > "),depth:DEPTH.get(n.id)})});return out}}]}
async function askClaude(text){text=String(text||"").trim();if(!text)return;if(!M)return toast("Open a map first.");if(!aiOK||!sample)return toast("Claude isn't available here. Open the app in Claude to use Ask Claude.");if(AI.busy)return toast("Claude is still working. Wait for it to finish or press Stop.");
  finishEdit();closePop();const before=snap(),mapId=M.id;const prompt0=text;const my=aiStart("ask");AI.status="";const msg={role:"a",text:"",busy:true,mapId};CHAT.push({role:"u",text},msg);if(CHAT.length>60)CHAT.splice(0,CHAT.length-60);openInsp("ai");
  const tx={n:0,pushed:false};let err=null,reply="",trunc=false;
  try{const lim=sample.limits?await sample.limits().catch(()=>null):null;const withTools=!!lim?.tools;const prompt=askPrompt(prompt0,withTools);
    if(new Blob([prompt]).size>(lim?.maxPromptBytes||262144))throw {code:"prompt_too_large"};
    if(withTools){const r=await sample(prompt,{signal:my.signal,modelTier:"default",tools:askTools(tx,mapId),onText:({text:t})=>{if(aiCtl!==my)return;msg.text=t;const el=document.querySelector(".cm.live .ct");if(el){el.textContent=t;ibody.scrollTop=ibody.scrollHeight}}});reply=r?.text||"";trunc=!!r?.truncated}
    else{const o=await sample.json(prompt,{signal:my.signal,modelTier:"default",cache:false});if(aiCtl!==my)return;if(!o||typeof o!=="object"||Array.isArray(o)||(o.operations!=null&&!Array.isArray(o.operations)))throw {code:"invalid_json"};if(o.operations?.length)applyOps(o.operations,tx,mapId);reply=typeof o.reply==="string"?o.reply:""}
  }catch(e){err=e&&typeof e==="object"?e:{code:"error"}}
  const same=M&&M.id===mapId;const after=same?snap():null;const d=same?diffMaps(before,after):{total:0};
  if(same&&tx.pushed&&!d.total){const U=undoOf();if(U.u[U.u.length-1]===before)U.u.pop();updateUndoBtns()}
  msg.busy=false;msg.d=d;msg.chg=d.total?diffText(d):"";msg.before=before;msg.after=after;msg.fail=tx.fail||0;
  if(err){if(err.code==="cancelled"){msg.text=(err.text||msg.text||"").trim();msg.note=tz("Stopped.","已停止。")}else{msg.text=(err.text||msg.text||"").trim();msg.err=AIERR[err.code]||(err.code==="tools_unavailable"?"Claude can't edit the map from this window. Try again in the Claude app.":"Something went wrong. Try again.");if(err.code==="not_granted"||err.code==="sampling_disabled"){aiOK=false;applyAIVisibility();toast(msg.err)}}}
  else{msg.text=String(reply||"").trim();if(trunc)msg.note=tz("The answer was cut short.","回答被截断了。")}
  if(aiCtl===my){AI.busy=false;aiCtl=null;AI.status=""}renderAIIfOpen();syncAskBar();
  if(d.total)toast(tz("Claude changed the map: ","Claude 修改了导图：")+msg.chg,"Undo",()=>revertAsk(msg))}
function revertAsk(msg){if(!M||M.id!==msg.mapId)return toast("Open the map this change was made in, then revert.");if(msg.reverted)return;if(snap()!==msg.after)return toast("The map has changed since then. Use Undo ("+K("Mod+Z")+") to step back instead.");pushUndo();restore(msg.before);changed();applyCanvasTheme();msg.reverted=true;renderAIIfOpen();toast("Reverted Claude's change","Redo it",undo)}
function syncAskBar(){$("askgo").hidden=AI.busy;$("askstop").hidden=!AI.busy}
function sendAsk(){const t=$("askin");const v=t.value.trim();if(!v||AI.busy)return;t.value="";t.style.height="";store.set("askdraft","");askClaude(v)}
$("askgo").onclick=sendAsk;$("askstop").onclick=()=>aiCtl?.abort();
$("askin").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();sendAsk()}else if(e.key==="Escape"){e.preventDefault();if(M&&view==="map")stage.focus()}});
$("askin").addEventListener("input",()=>{const t=$("askin");t.style.height="auto";t.style.height=Math.min(120,t.scrollHeight)+"px";store.set("askdraft",t.value.slice(0,4000))});$("askin").value=store.get("askdraft","");
function renderAI(){syncAskBar();if(!aiOK){ibody.innerHTML=`<p class="muted">Ask Claude works when this app is open in Claude. Everything else keeps working here.</p>`;return}
  const n=primary();
  let h=sec(n?"Selected topic":"Selected topic",n?`<div class="small muted" data-no-i18n style="margin:-4px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc((n.text||tz("Topic","主题")).slice(0,60))}</div><div class="rowb"><button class="chipb" id="aiexp">Grow Ideas</button><button class="chipb" id="aideep">Brainstorm Deeper</button><button class="chipb" id="aisum">Summarize Branch</button><button class="chipb" id="airw">Rewrite Labels</button><button class="chipb" data-ask="${esc(tz("Explain the selected topic in a short note attached to it.","用一段简短的备注解释选中的主题，并写进它的备注里。"))}">Explain</button><button class="chipb" data-ask="${esc(tz("Break the selected topic down into concrete steps as subtopics, each marked as a to-do.","把选中的主题拆成具体步骤作为子主题，并都标记为待办。"))}">Work Breakdown</button></div>`:`<p class="small muted" style="margin:0">Select a topic to grow ideas, summarize, explain or break it down.</p>`);
  h+=sec(`Whole ${focusId?"branch":"map"}`,`<div class="rowb"><button class="chipb" data-cv="article">Article</button><button class="chipb" data-cv="actions">To-Do List</button><button class="chipb" data-cv="brief">Executive Summary</button><button class="chipb" data-cv="slides">Slide Outline</button><button class="chipb" data-pre="${esc(tz("Translate every topic in the map into ","把导图里的所有主题翻译成"))}">Translate…</button><button class="chipb" data-ask="${esc(tz("Reorganize the map into clearer groups: merge duplicates, move topics under the best parent and keep every idea.","把导图重新整理成更清晰的分组：合并重复项，把主题移到最合适的上级，保留所有想法。"))}">Reorganize</button><button class="chipb" data-ask="${esc(tz("Refine the map: fix typos, make sibling titles parallel and short, without changing the meaning.","润色导图：修正错别字，让同级标题简短并保持一致的句式，不改变意思。"))}">Map Refine</button><button class="chipb" id="aiol">Outline (instant)</button></div>`);
  h+=`<div id="aist">${esc(AI.status)}</div>`;
  if(AI.busy&&AI.kind!=="ask")h+=`<div style="margin-bottom:8px"><button class="btn" id="aistop">Stop</button></div>`;
  if(AI.review){h+=`<div id="airev">${AI.review.map((r,i)=>`<label class="rv"><input type="checkbox" data-rv="${i}" ${r.on?"checked":""}><span><del>${esc(r.old)}</del><br>${esc(r.text)}</span></label>`).join("")}</div><div class="rowb" style="margin-top:8px"><button class="btn pri" id="rvok">Apply changes</button><button class="btn" id="rvno">Discard</button></div>`}
  h+=`<div id="aiout" ${AI.out?"":"hidden"}>${esc(AI.out)}</div>`;
  if(AI.out&&!AI.busy){h+=`<div class="rowb" style="margin-top:8px"><button class="btn" id="aicopy">Copy</button><button class="btn" id="aisave">Save .md</button>${AI.kind==="summary"&&AI.src&&BY.get(AI.src)?`<button class="btn" id="ainote">Add to note</button><button class="btn" id="aichild">Add as subtopic</button>`:""}${AI.kind==="convert"?`<button class="btn" id="aimap">Open as new map</button>`:""}</div>`}
  h+=`<div class="chat" id="chat">${CHAT.length?"":`<p class="small muted" style="margin:6px 0 0;line-height:1.6">Tell Claude what to do with the map in your own words, for example “make every main topic blue and number them”, “move the risks under Planning”, “add three pros and cons to each option”. Each request is one undo step.</p>`}${CHAT.map((m,i)=>m.role==="u"?`<div class="cm u" data-no-i18n>${esc(m.text)}</div>`:`<div class="cm a${m.busy?" live":""}${m.err&&!m.text?" err":""}"><div class="ct" data-no-i18n>${esc(m.text)}</div>${m.busy?`<span class="small muted"><span class="dots">●</span> <span>Working…</span></span>`:""}${m.err?`<div class="${m.text?"small":""}" style="color:var(--danger)">${esc(m.err)}</div>`:""}${m.note?`<div class="small muted" data-no-i18n>${esc(m.note)}</div>`:""}${m.busy?"":`<div class="chg">${m.chg?`<b>${m.reverted?"Reverted":"Changed"}:</b> <span data-no-i18n>${esc(m.chg)}</span>`:(m.err?"":"<span>No changes were made to the map.</span>")}${m.fail?` <span data-no-i18n>· ${m.fail} ${tz("operation(s) could not be applied","个操作未能执行")}</span>`:""}</div><div class="acts">${m.chg&&!m.reverted?`<button class="btn" data-rev="${i}">Revert</button>`:""}${m.text?`<button class="btn" data-cp="${i}">Copy</button>`:""}${m.text&&m.text.length>240?`<button class="btn" data-sv="${i}">Save .md</button><button class="btn" data-nm="${i}">Open as new map</button>`:""}${m.err&&m.err!==AIERR.not_granted?`<button class="btn" data-rt="${i}">Try again</button>`:""}</div>`}</div>`).join("")}</div>`;
  ibody.innerHTML=h;
  if(n){$("aiexp").onclick=()=>aiExpand(false);$("aideep").onclick=()=>aiExpand(true);$("aisum").onclick=aiSummarize;$("airw").onclick=()=>aiRewrite()}
  ibody.querySelectorAll("[data-ask]").forEach(b=>b.onclick=()=>askClaude(b.dataset.ask));
  ibody.querySelectorAll("[data-pre]").forEach(b=>b.onclick=()=>{const t=$("askin");t.value=b.dataset.pre;t.focus();t.setSelectionRange(t.value.length,t.value.length)});
  ibody.querySelectorAll("[data-cv]").forEach(b=>b.onclick=()=>aiConvert(b.dataset.cv));
  $("aiol").onclick=()=>{AI.out=toMarkdown(M);AI.kind="convert";AI.status="Outline of the map as Markdown.";AI.review=null;renderAI()};
  if($("aistop"))$("aistop").onclick=()=>aiCtl?.abort();
  if(AI.review){ibody.querySelectorAll("[data-rv]").forEach(c=>c.onchange=()=>{AI.review[+c.dataset.rv].on=c.checked});
    $("rvok").onclick=()=>{const rv=AI.review.filter(r=>r.on&&BY.get(r.id));AI.review=null;if(rv.length){commit(()=>rv.forEach(r=>{BY.get(r.id).text=r.text}));AI.status=`Changed ${rv.length} labels.`;toast(`Changed ${rv.length} labels`,"Undo",undo)}else AI.status="";renderAI()};
    $("rvno").onclick=()=>{AI.review=null;AI.status="Discarded.";renderAI()}}
  if($("aicopy"))$("aicopy").onclick=()=>copyText(AI.out);
  if($("aisave"))$("aisave").onclick=()=>saveFile(safeName(mapName(M))+(AI.kind==="summary"?" summary":"")+".md",AI.out);
  if($("ainote"))$("ainote").onclick=()=>{const t=BY.get(AI.src);if(!t)return;commit(()=>{t.note=(t.note?t.note+"\n\n":"")+AI.out.trim()});toast("Added to the note","Undo",undo)};
  if($("aichild"))$("aichild").onclick=()=>{const t=BY.get(AI.src);if(!t)return;const c=N(AI.out.trim());c.w=320;commit(()=>{delete t.collapsed;insertChild(t,c,t.children.length)});setSel(c.id);ensureVisible(c.id)};
  if($("aimap"))$("aimap").onclick=async()=>{const t=parseTextTree(AI.out,tz("From Claude","来自 Claude"));await createMap(t.root);toast("Opened as a new map")};
  ibody.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>revertAsk(CHAT[+b.dataset.rev]));
  ibody.querySelectorAll("[data-cp]").forEach(b=>b.onclick=()=>copyText(CHAT[+b.dataset.cp].text));
  ibody.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>saveFile(safeName(mapName(M))+" - Claude.md",CHAT[+b.dataset.sv].text));
  ibody.querySelectorAll("[data-nm]").forEach(b=>b.onclick=async()=>{const t=parseTextTree(CHAT[+b.dataset.nm].text,tz("From Claude","来自 Claude"));await createMap(t.root);toast("Opened as a new map")});
  ibody.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{const u=CHAT[+b.dataset.rt-1];if(u?.role==="u")askClaude(u.text)});
  if(CHAT.length)ibody.scrollTop=ibody.scrollHeight;
}
function applyAIVisibility(){$("bAI").hidden=!aiOK;$("hnai").hidden=!aiOK;if(!aiOK&&homeTab==="ai"&&!$("home").hidden){homeTab="recents";renderHome()}if(!aiOK&&insTab==="ai"){insTab="style";renderInsp()}}
'''
s=between(s,'function renderAI(){','/* ---------- voice notes',ai+"\n")
s=rep(s,'function aiFail(my,e){if(aiCtl!==my)return;AI.busy=false;aiCtl=null;if(e?.code==="cancelled"){AI.status="Stopped";if(e.text)AI.out=e.text}else{AI.status=AIERR[e?.code]||"Something went wrong. Try again.";','function aiFail(my,e){if(aiCtl!==my)return;AI.busy=false;aiCtl=null;if(e?.code==="cancelled"){AI.status="Stopped";if(e.text)AI.out=e.text}else{if(e?.text&&(AI.kind==="summary"||AI.kind==="convert"))AI.out=e.text;AI.status=AIERR[e?.code]||"Something went wrong. Try again.";')
s=rep(s,'function aiStart(kind){aiCtl?.abort();aiCtl=new AbortController();','function aiStart(kind){aiCtl?.abort();aiCtl=new AbortController();if(typeof syncAskBar==="function")setTimeout(syncAskBar,0);')
save(s)
