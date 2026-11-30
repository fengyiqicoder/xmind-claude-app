# Owner decisions (2026-11-30): nothing is shown disabled.
# 1. Settings › General › Launch Quick Entry at Login: removed (a web app can't start with the computer).
# 2. Window › Minimize and Window › Bring All to Front: removed (Window keeps Zoom, Home and the open files).
# 3. Insert › Attachment works locally (CODE): pick a file or drop it on a topic; the file is kept with the map
#    (IndexedDB, in the map's resources), the topic shows Xmind's paperclip, clicking it opens (saves) or removes it,
#    undo/redo exact, kept after reload, and .xmind round trip as Xmind stores it: resources/<file> + the topic's
#    href "xap:resources/<file>". Size limit 10 MB (Xmind's own limit text); nothing is ever executed or rendered.
import lib
s=lib.load();rep=lib.rep

# ---- 1 ----
s=rep(s,'<label class="setrow disabledsw" title="A web app can\'t start when your computer starts."><span>Launch Quick Entry at Login</span><input type="checkbox" disabled></label><div class="small muted" style="margin:-4px 0 6px">A web app can\'t start when your computer starts. Use Xmind AI Alt › Open Quick Entry.</div>\n','')
# ---- 2 ----
s=rep(s,'return [{label:"Minimize",disabled:true,right:tz("use the window\'s own button","用窗口自己的按钮")},{label:"Zoom",fn:()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}}},{label:"Bring All to Front",disabled:true,right:tz("one window here","这里只有一个窗口")},"-",',
        'return [{label:"Zoom",fn:()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}}},"-",')

# ---- 3. attachments ----
# model: n.att={f:<key in map.files>, name:<display/file name>}; bytes in map.files (base64), shared with .xmind resources
s=rep(s,'for(const k of ["note","link","callout","eq"])if(o[k]!=null&&o[k]!=="")n[k]=cStr(o[k],k==="note"?200000:4000);',
        'for(const k of ["note","link","callout","eq"])if(o[k]!=null&&o[k]!=="")n[k]=cStr(o[k],k==="note"?200000:4000);if(o.att&&typeof o.att==="object"&&/^[\\w][\\w .()-]{0,120}$/.test(String(o.att.f??""))){n.att={f:String(o.att.f),name:attSafeName(o.att.name)||String(o.att.f)}}')
# room for attachments in the map's resources (was 12 MB of base64 in all)
s=rep(s,'if(/^[\\w][\\w .()-]{0,120}$/.test(k)&&typeof v==="string"&&/^[A-Za-z0-9+/=]*$/.test(v)&&(tot+=v.length)<12e6)f[k]=v}','if(/^[\\w][\\w .()-]{0,120}$/.test(k)&&typeof v==="string"&&/^[A-Za-z0-9+/=]*$/.test(v)&&(tot+=v.length)<56e6)f[k]=v}')
s=rep(s,'const b=await f.async("base64");if((tot+=b.length)>12e6)break;files[k]=b}','const b=await f.async("base64");if((tot+=b.length)>56e6)break;files[k]=b}')
# .xmind in: a topic whose href points into resources/ (and isn't an image) is an attachment
s=rep(s,'if(typeof t.href==="string"&&t.href&&!/^xap:/.test(t.href))n.link=t.href;',
        'if(typeof t.href==="string"&&t.href&&!/^xap:/.test(t.href))n.link=t.href;else if(typeof t.href==="string"&&/^xap:resources\\//.test(t.href)){let k=t.href.slice(14);try{k=decodeURIComponent(k)}catch{}if(/^[\\w][\\w .()-]{0,120}$/.test(k)){const tt=String(t.title||"");n.att={f:k,name:attSafeName(typeof t["mindmap:att"]==="string"?t["mindmap:att"]:/\\.[A-Za-z0-9]{1,8}$/.test(tt)?tt:k)||k}}}')
s=rep(s,'if(typeof t.href==="string"&&/^xap:/.test(t.href))rest.href=t.href;','if(typeof t.href==="string"&&/^xap:/.test(t.href)&&!n.att)rest.href=t.href;')
# .xmind out: the attachment reference, and its file even when it was copied in from another map
s=rep(s,'if(n.link)t.href=n.link;if(n.labels?.length)t.labels=n.labels;','if(n.link)t.href=n.link;else if(n.att){t.href="xap:resources/"+encodeURI(n.att.f);if(n.att.name!==n.att.f&&n.att.name!==(n.text||""))t["mindmap:att"]=n.att.name;if(!(m.files&&m.files[n.att.f])){const d=attData(n.att.f);if(d)attExtra[n.att.f]=d}}if(n.labels?.length)t.labels=n.labels;')
s=rep(s,'for(const [k,v] of Object.entries(m.files||{}))if(!(k in files)&&!(k in extra))extra[k]=v;','for(const [k,v] of Object.entries(m.files||{}))if(!(k in files)&&!(k in extra))extra[k]=v;for(const [k,v] of Object.entries(attExtra))if(!(k in files)&&!(k in extra))extra[k]=v;')
s=rep(s,'const tj=(n,isRoot)=>{','var attExtra=attExtra||{};const tj=(n,isRoot)=>{')
# topic: the paperclip after the note icon (width counted), click = Open / Remove
s=rep(s,'const trailW=(n.note?18:0)+(n.link?18:0)+(tasks?30:0);','const trailW=(n.note?18:0)+(n.att?18:0)+(n.link?18:0)+(tasks?30:0);')
s=rep(s,'in="round"/></g>`;tx+=18}\n    if(n.link){o+=`<g class="ico-link"',
        'in="round"/></g>`;tx+=18}\n    if(n.att){o+=`<g class="ico-att" transform="translate(${tx},${cy-7})"><title>${esc(n.att.name)}</title><rect x="-2" y="-2" width="18" height="18" fill="transparent"/><path d="M10.5 5.5l-4.6 4.6a1.6 1.6 0 01-2.3-2.3l5.2-5.2a2.7 2.7 0 013.8 3.8l-5.6 5.6a3.8 3.8 0 01-5.4-5.4l4.7-4.7" fill="none" stroke="${mc}" stroke-width="1.3" stroke-linecap="round"/></g>`;tx+=18}\n    if(n.link){o+=`<g class="ico-link"')
s=rep(s,'if(e.target.closest(".ico-link")){const n=BY.get(id);if(n?.link)openLink(n.link)',
        'if(e.target.closest(".ico-att")){setSel(id);attMenu(id,{x:e.clientX,y:e.clientY+8});return}     if(e.target.closest(".ico-link")){const n=BY.get(id);if(n?.link)openLink(n.link)')
# menus: Insert › Attachment (menu bar, topic menu, + ▾)
s=rep(s,'{label:"Attachment",fn:()=>toast(tz("Attachments can\'t be added here (a web page can\'t keep local files). Attachments inside .xmind files are kept and saved back.","这里不能添加附件。.xmind 文件里原有的附件会保留并存回。")),disabled:!has}','{label:"Attachment",fn:pickAttachment,disabled:!has}')
s=rep(s,'{label:"Attachment",fn:attachNote},','{label:"Attachment",fn:pickAttachment},')
s=rep(s,'{label:"Attachment",fn:attachNote,disabled:!has}','{label:"Attachment",fn:pickAttachment,disabled:!has}')
# drop a file on a topic = attach it (images still become the topic image; elsewhere files still open as maps)
s=rep(s,'if(n){setImageFromFile(n,imgs[0]);return}}\n  importFiles(fs.filter(f=>!f.type.startsWith("image/")))});',
        'if(n){setImageFromFile(n,imgs[0]);return}}\n  {const nd=M&&view==="map"?document.elementFromPoint(e.clientX,e.clientY)?.closest?.("#svg .n"):null;const other=fs.filter(f=>!f.type.startsWith("image/"));if(nd&&other.length&&BY.get(nd.dataset.id)){attachFile(BY.get(nd.dataset.id),other[0]);return}}\n  importFiles(fs.filter(f=>!f.type.startsWith("image/")))});')
ATT=r'''
/* ---------- attachments (Insert › Attachment): kept with the map, saved into .xmind resources/ ---------- */
const ATT_MAX=10*1024*1024;
function attSafeName(v){let x=String(v??"").replace(/[\u0000-\u001f\u007f‪-‮⁦-⁩]/g,"").replace(/[\\/:*?"<>|]/g,"_").replace(/^[.\s]+/,"").trim();if(x.length>120){const e=x.lastIndexOf(".");x=e>0&&x.length-e<=10?x.slice(0,120-(x.length-e))+x.slice(e):x.slice(0,120)}return x}
function attData(k){if(M?.files&&typeof M.files[k]==="string")return M.files[k];for(const m of maps)if(m.files&&typeof m.files[k]==="string")return m.files[k];return null}
function pickAttachment(){const n=primary();if(!M||!n)return toast(tz("Select a topic first.","请先选中一个主题。"));const f=document.createElement("input");f.type="file";f.onchange=()=>{if(f.files&&f.files[0])attachFile(BY.get(n.id)||n,f.files[0])};f.click()}
async function attachFile(n,file){if(!M||!n||!file)return;
  if(file.size>ATT_MAX){toast(tz("Attachment size limit: 10MB","附件大小限制：10MB")+" · "+attSafeName(file.name));return}
  let b64;try{const u=new Uint8Array(await file.arrayBuffer());let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));b64=btoa(s)}catch{toast(tz("Insert Attachment Failed","插入附件失败"));return}
  const name=attSafeName(file.name)||tz("Attachment","附件");const ext=((/\.([A-Za-z0-9]{1,8})$/.exec(name)||[])[1]||"bin").toLowerCase();const key=uid()+"."+ext;
  const tot=Object.values(M.files||{}).reduce((a,v)=>a+v.length,0);if(tot+b64.length>56e6){toast(tz("This map already holds too many attachments (40 MB). Remove some first.","这张导图里的附件已经太多（40 MB），请先移除一些。"));return}
  (M.files||(M.files={}))[key]=b64;const id=n.id;commit(()=>{const x=BY.get(id);if(x)x.att={f:key,name}});setSel(id);toast(tz("Attached “"+name+"”","已添加附件“"+name+"”"),tz("Undo","撤销"),undo)}
async function attOpen(id){const n=BY.get(id);if(!n?.att)return;const d=attData(n.att.f);if(!d){toast(tz("This attachment's file isn't in this map any more.","这个附件的文件已经不在导图里了。"));return}
  const bin=atob(d);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const blob=new Blob([u],{type:"application/octet-stream"});let name=attSafeName(n.att.name)||n.att.f;{const ke=(/\.([A-Za-z0-9]{1,8})$/.exec(n.att.f)||[])[1];if(ke&&!/\.[A-Za-z0-9]{1,8}$/.test(name))name+="."+ke}
  if(downloads){await saveTyped(name,blob);return}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.rel="noopener";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function attMenu(id,at){const n=BY.get(id);if(!n?.att)return;showMenu(at,[{head:n.att.name},{label:tz("Open","打开"),fn:()=>attOpen(id)},{label:tz("Remove","移除"),fn:()=>commit(()=>{const x=BY.get(id);if(x)delete x.att})}]);const h=$("menu").querySelector(".ph");if(h){h.style.textTransform="none";h.setAttribute("data-no-i18n","")}}
'''
s=rep(s,'function attachNote(){',ATT+'function attachNote(){')
lib.save(s)
