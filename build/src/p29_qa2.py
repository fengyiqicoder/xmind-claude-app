# Independent QA r2 after the interface pass (2026-12-02).
import lib
s=lib.load();rep=lib.rep

# 2. Installed app: Edit > Undo / Redo / Select All in the system menu run the map's own undo, redo and select all
#    (the menu roles only reach text fields, so with the Undo button gone there was no working mouse path to undo).
s=rep(s,'if(g==="Edit")sub.unshift({role:"undo"},{role:"redo"},{type:"separator"},{role:"cut"},{role:"copy"},{role:"paste"},{role:"selectAll"},{type:"separator"});',
        'if(g==="Edit")sub.unshift({label:tr0("Undo"),click:()=>nativeEdit("undo")},{label:tr0("Redo"),click:()=>nativeEdit("redo")},{type:"separator"},{role:"cut"},{role:"copy"},{role:"paste"},{label:tr0("Select All"),click:()=>nativeEdit("selectAll")},{type:"separator"});')
s=rep(s,'function tr0(s){return window.__tr?window.__tr(s):s}',
        'function tr0(s){return window.__tr?window.__tr(s):s}\nfunction nativeEdit(k){const a=document.activeElement;if(a&&inField(a)&&a!==editor){try{document.execCommand(k)}catch{}return}if(editing&&k!=="selectAll"){try{document.execCommand(k)}catch{}return}if(!M)return;if(k==="undo")undo();else if(k==="redo")redo();else if(view==="map")selectWhere("all");else{try{document.execCommand("selectAll")}catch{}}}')

# 3. Relationships are written with Xmind's control points (offsets from each end topic's centre), so the real Xmind draws
#    our curve and its label beside it instead of a straight line through the central topic with the label hidden behind it.
s=rep(s,'async function toXmind(list){',
        'function relCPs(m){const out={};if(!m||!(m.rels||[]).length)return out;const sv=M,sf=focusId;let sw=false;\n'
        '  try{if(m!==M||focusId){M=m;focusId=null;M.floats=M.floats||[];reindex();layout();sw=true}const R=v=>Math.round(v*100)/100;\n'
        '    for(const r of m.rels){const a=G.get(r.from),b=G.get(r.to);const q=relGeom(r);if(!q||!a||!b)continue;const ac={x:a.x+a.w/2,y:a.y+a.h/2},bc={x:b.x+b.w/2,y:b.y+b.h/2};\n'
        '      out[r.id]={0:{x:R(q.c1.x-ac.x),y:R(q.c1.y-ac.y)},1:{x:R(q.c2.x-bc.x),y:R(q.c2.y-bc.y)}}}}catch{}\n'
        '  finally{if(sw){M=sv;focusId=sf;reindex();if(M)layout()}}return out}\n'
        'async function toXmind(list){')
s=rep(s,'sheets.push({...SX,id:sheetId,class:"sheet"','const CPS=relCPs(m);const cpOf=r=>{const x=pj(r.xm)||{};return CPS[r.id]&&(r.bend!=null||!x.controlPoints)?CPS[r.id]:x.controlPoints||null};\n    sheets.push({...SX,id:sheetId,class:"sheet"')
s=rep(s,'relationships:(m.rels||[]).map(r=>({...(pj(r.xm)||{}),id:r.id,class:"relationship",end1Id:r.from,end2Id:r.to,...(r.label?{title:r.label}:{})}))',
        'relationships:(m.rels||[]).map(r=>{const cp=cpOf(r);return {...(pj(r.xm)||{}),id:r.id,class:"relationship",end1Id:r.from,end2Id:r.to,...(r.label?{title:r.label}:{}),...(cp?{controlPoints:cp}:{})}})')
s=rep(s,'`<relationship id="${xa(r.id)}" end1="${xa(r.from)}" end2="${xa(r.to)}">${r.label?`<title>${xt(r.label)}</title>`:""}</relationship>`',
        '`<relationship id="${xa(r.id)}" end1="${xa(r.from)}" end2="${xa(r.to)}">${r.label?`<title>${xt(r.label)}</title>`:""}${(cp=>cp&&cp[0]&&cp[1]?`<control-points>${[0,1].map(i=>`<control-point index="${i}"><position svg:x="${+cp[i].x||0}" svg:y="${+cp[i].y||0}"/></control-point>`).join("")}</control-points>`:"")(cpOf(r))}</relationship>`')

lib.save(s)

# 5. .xmind keeps every Style-panel and Canvas-panel setting. Before, a Save to .xmind dropped border pattern, width, font,
#    size, underline, text case, alignment, branch line / pattern / end / width and the map's line shape, line width, font,
#    spacing, Colored Branch off, CJK font and the canvas switches; the central topic's fill, colour and shape were not read
#    back. Written as Xmind's own style properties where Xmind has one (customWidth, border-line-pattern, fo:*, line-*,
#    arrow-end-class) plus our exact values in "mindmap:fmt" / "mindmap:map" (Xmind keeps unknown keys).
s=lib.load()
s=rep(s,'const TKNOWN=new Set(["id","class","title","children","branch","notes","labels","markers","image","boundaries","summaries","numbering","position","mindmap:num","mindmap:emoji","structureClass","href","style","extensions"]);',
        'const TKNOWN=new Set(["id","class","title","children","branch","notes","labels","markers","image","boundaries","summaries","numbering","position","mindmap:num","mindmap:emoji","structureClass","href","style","extensions","mindmap:fmt","customWidth"]);')
# reader: central topic too; own exact values first, then Xmind's properties
s=rep(s,'const pr={...(t.style?.properties||{})};const fill=okColor(pr["svg:fill"]);if(fill&&!isRoot){',
        'const pr={...(t.style?.properties||{})};xmFmtIn(t,n,pr);const fill=okColor(pr["svg:fill"]);if(fill&&(!isRoot||t["mindmap:fmt"])){')
s=rep(s,'const lc=okColor(pr["line-color"])||okColor(pr["border-line-color"]);if(lc&&!isRoot){',
        'const lc=okColor(pr["line-color"])||okColor(pr["border-line-color"]);if(lc&&(!isRoot||t["mindmap:fmt"])){')
s=rep(s,'{const c=okColor(pr["fo:color"]);if(c&&!isRoot){n.tc=c;delete pr["fo:color"]}',
        '{const c=okColor(pr["fo:color"]);if(c&&(!isRoot||t["mindmap:fmt"])){n.tc=c;delete pr["fo:color"]}')
s=rep(s,'const sh=SHAPE_IN[pr["shape-class"]];if(sh&&!isRoot){',
        'const sh=SHAPE_IN[pr["shape-class"]];if(sh&&(!isRoot||t["mindmap:fmt"])){')
# sheet: map settings
s=rep(s,'{const xm=packXm({...restOf(sh,["id","class","title","rootTopic","relationships","mindmap:zones"]),',
        'xmMapIn(sh["mindmap:map"],m);{const xm=packXm({...restOf(sh,["id","class","title","rootTopic","relationships","mindmap:zones","mindmap:map"]),')
# writer
s=rep(s,'const pr={};if(n.fill)pr["svg:fill"]=n.fill;',
        'const pr={};xmFmtOut(n,t,pr,DPT.get(n.id)??1);if(n.fill)pr["svg:fill"]=n.fill;')
s=rep(s,'if(n.strike)pr["fo:text-decoration"]="line-through";','if(n.strike)pr["fo:text-decoration"]=n.uline?"underline line-through":"line-through";')
s=rep(s,'const SX=pj(m.xm)||{};','const DPT=new Map();{const w=(x,d)=>{DPT.set(x.id,d);for(const c of x.children||[])w(c,d+1)};w(m.root,0);for(const f of m.floats||[])w(f,1)}\n    const SX=pj(m.xm)||{};delete SX["mindmap:map"];')
s=rep(s,'sheets.push({...SX,id:sheetId,class:"sheet",title:sheetName(m),','sheets.push({...SX,id:sheetId,class:"sheet",title:sheetName(m),...xmMapOut(m),')
s=rep(s,'async function toXmind(list){',r'''const XF={bdash:{dashed:"dash",dotted:"dot"},tcase:{upper:"uppercase",lower:"lowercase",title:"capitalize"},align:{center:"center",right:"right"},bline:{curve:"org.xmind.branchConnection.curve",straight:"org.xmind.branchConnection.straight",elbow:"org.xmind.branchConnection.elbow",rounded:"org.xmind.branchConnection.roundedElbow"},dash:{dashed:"dash",dotted:"dot"},earrow:{arrow:"org.xmind.arrowShape.triangle",dot:"org.xmind.arrowShape.dot"},bw:{thin:"1pt",thick:"4pt"}};
const XFP={bdash:"border-line-pattern",tcase:"fo:text-transform",align:"fo:text-align",bline:"line-class",dash:"line-pattern",earrow:"arrow-end-class",bw:"line-width"};
const XFK={bdash:["dashed","dotted"],tcase:["upper","lower","title"],align:["center","right"],bline:["curve","straight","elbow","rounded"],dash:["dashed","dotted"],earrow:["arrow","dot"],bw:["thin","thick"],size:["s","l","xl"],ff:["serif","mono","rounded","hand"],side:["left","right"]};
function xmFmtOut(n,t,pr,d){const f={};for(const k of Object.keys(XFK))if(n[k]&&XFK[k].includes(n[k]))f[k]=n[k];if(n.uline)f.uline=true;if(isFinite(n.w)&&n.w>=40)t.customWidth=Math.round(n.w);
  for(const k in XF)if(f[k]&&XF[k][f[k]])pr[XFP[k]]=XF[k][f[k]];if(n.uline&&!n.strike)pr["fo:text-decoration"]="underline";
  if(f.size){const b=d===0?30:d===1?18:14;f.pt=pr["fo:font-size"]=(b+({s:-2,l:4,xl:9}[f.size]||0))+"pt"}if(f.ff)pr["fo:font-family"]=XFF[f.ff];
  if(Object.keys(f).length||n.fill||n.color||n.tc||n.shape)t["mindmap:fmt"]=f}
const XFF={serif:"Georgia",mono:"Menlo",rounded:"SF Pro Rounded",hand:"Comic Sans MS"};
function xmFmtIn(t,n,pr){const inv=(k,v)=>Object.keys(XF[k]).find(x=>XF[k][x]===v);for(const k in XFP){const v=pr[XFP[k]];const o=v!=null&&inv(k,String(v));if(o){n[k]=o;delete pr[XFP[k]]}}
  if(pr["fo:text-align"]==="left")delete pr["fo:text-align"];if(pr["fo:text-transform"]==="manual")delete pr["fo:text-transform"];
  if(/underline/.test(pr["fo:text-decoration"]||"")){n.uline=true;if(String(pr["fo:text-decoration"]).trim()==="underline")delete pr["fo:text-decoration"]}
  const w=+t.customWidth;if(isFinite(w)&&w>=40)n.w=Math.min(1200,Math.round(w));
  const f=t&&t["mindmap:fmt"];if(!f||typeof f!=="object"||Array.isArray(f))return;
  if(XFK.size.includes(f.size)&&typeof f.pt==="string"&&pr["fo:font-size"]===f.pt){n.size=f.size;delete pr["fo:font-size"]}
  if(XFK.ff.includes(f.ff)&&pr["fo:font-family"]===XFF[f.ff]){n.ff=f.ff;delete pr["fo:font-family"]}
  if(XFK.side.includes(f.side))n.side=f.side}
const XMK={line:["curve","straight","elbow","rounded"],bw:["thin","thick"],ff:["serif","mono","rounded","hand"],cjk:["sans","serif","kai"],spacing:[.75,1.35]};const XMB=["rainbow","notesAll","floatPlain","relPlain","freePos","flexFloat","noOverlap"];
function xmMapOut(m){const o={};for(const k in XMK)if(XMK[k].includes(m[k]))o[k]=m[k];for(const k of XMB)if(typeof m[k]==="boolean")o[k]=m[k];return Object.keys(o).length?{"mindmap:map":o}:{}}
function xmMapIn(o,m){if(!o||typeof o!=="object"||Array.isArray(o))return;for(const k in XMK)if(XMK[k].includes(o[k]))m[k]=o[k];for(const k of XMB)if(typeof o[k]==="boolean"){if(o[k])m[k]=true;else if(k==="rainbow")m.rainbow=false;else delete m[k]}}
async function toXmind(list){''')
lib.save(s)

# 6. Shift+Cmd+Y / Ctrl+Shift+Y opens Ask Claude also while a dialog (keyboard shortcuts, templates, command bar, save
#    dialog) is open: the dialog closes and the chat opens with its field focused.
s=lib.load()
s=rep(s,'/*XM_LAYOUT*/\n','/*XM_LAYOUT*/\naddEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229||!(mod(e)&&e.shiftKey&&!e.altKey&&e.code==="KeyY"))return;const dl=["sheet","tpls","pal","savedlg"].filter(id=>$(id)&&!$(id).hidden);if(!dl.length||!M||!$("home").hidden||presenting||pitching||GH||GEN)return;e.preventDefault();e.stopImmediatePropagation();dl.forEach(id=>$(id).hidden=true);if(!inspHidden()&&insTab==="ai")setTimeout(()=>$("askin")?.focus(),30);else toggleChat()},true);\n')
lib.save(s)
