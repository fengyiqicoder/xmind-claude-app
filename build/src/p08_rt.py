from lib import *
s=load()
# keep numbering + callout originals for an exact round trip
s=rep(s,'''          if(t.image&&typeof t.image==="object"){const im=restOf(t.image,["src","width","height"]);if(Object.keys(im).length)rest._img=im}''','''          if(t.image&&typeof t.image==="object"){const im=restOf(t.image,["src","width","height"]);if(Object.keys(im).length)rest._img=im}
          if(t.numbering&&typeof t.numbering==="object"){rest._numbering=t.numbering;rest._num=n.num||""}
          if(Array.isArray(ch.callout)&&ch.callout.length){rest._callout=ch.callout;rest._calloutText=n.callout||""}
          {const kx=restOf(ch,["attached","detached","summary","callout"]);if(Object.keys(kx).length)rest._kids=kx}''')
s=rep(s,'''        if(X._notes&&X._plain===(n.note||""))t.notes=X._notes;''','''        if(X._notes&&X._plain===(n.note||""))t.notes=X._notes;
        if(X._numbering&&X._num===(n.num||"")){t.numbering=X._numbering}
        if(Array.isArray(X._callout)&&X._callout.length&&n.callout&&t.children){t.children.callout=X._calloutText===n.callout?X._callout:[{...X._callout[0],title:n.callout},...X._callout.slice(1)]}
        if(X._kids&&typeof X._kids==="object"){t.children={...X._kids,...(t.children||{})}}''')
s=rep(s,'{const xm=packXm({...restOf(sh,["id","class","title","rootTopic","relationships","mindmap:zones"]),_id:sh.id},400000);','{const xm=packXm({...restOf(sh,["id","class","title","rootTopic","relationships","mindmap:zones"]),_id:sh.id,_rels:Array.isArray(sh.relationships)},400000);')
s=rep(s,'const SX=pj(m.xm)||{};const sheetId=','const SX=pj(m.xm)||{};const hadRels=SX._rels!==false;delete SX._rels;const sheetId=')
s=rep(s,'rootTopic:tj(root,true),relationships:(m.rels||[]).map(r=>({...(pj(r.xm)||{}),id:r.id,class:"relationship",end1Id:r.from,end2Id:r.to,...(r.label?{title:r.label}:{})}))});\n    for(const [k,v] of Object.entries(m.files||{}))if(!(k in files))files[k]=v;',
 'rootTopic:tj(root,true),...((m.rels||[]).length||hadRels?{relationships:(m.rels||[]).map(r=>({...(pj(r.xm)||{}),id:r.id,class:"relationship",end1Id:r.from,end2Id:r.to,...(r.label?{title:r.label}:{})}))}:{})});\n    for(const [k,v] of Object.entries(m.files||{}))if(!(k in files)&&!(k in extra))extra[k]=v;')
s=rep(s,'async function toXmind(list){if(typeof JSZip==="undefined")throw new Error("zip");const zip=new JSZip();const sheets=[];let xml="";const files={};','async function toXmind(list){if(typeof JSZip==="undefined")throw new Error("zip");const zip=new JSZip();const sheets=[];let xml="";const files={},extra={};')
s=rep(s,'zip.file("manifest.json",JSON.stringify({"file-entries":entries}));','for(const [fn,b64] of Object.entries(extra)){zip.file("resources/"+fn,b64,{base64:true});entries["resources/"+fn]={}}\n  zip.file("manifest.json",JSON.stringify({"file-entries":entries}));')
save(s)
