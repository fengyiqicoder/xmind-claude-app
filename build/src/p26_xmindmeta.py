# Real-Xmind check (maintainer, Xmind 26.05): saving our file made Xmind warn "created with an older version".
# Our content.json already has the current structure (Xmind 26.05 reads it and writes the same shape), so a new file now
# declares Xmind's current structure: metadata {dataStructureVersion "3", layoutEngineVersion "5"} with our own creator,
# a fresh sheet revisionId per save (as Xmind does) and Thumbnails/thumbnail.png. A file that came from Xmind keeps its own
# metadata values on re-save; its sheet fields (theme, zones, arrangeableLayerOrder, revisionId…) were already kept.
import lib
s=lib.load();rep=lib.rep
# import: remember the file's metadata.json with the first sheet
s=rep(s,'if(Object.keys(files).length)out[0].files=files;return tagXmind(out,name)}}',
        'if(Object.keys(files).length)out[0].files=files;try{const mf=zip.file("metadata.json");const md=mf?JSON.parse(await mf.async("string")):null;if(md&&typeof md==="object"&&!Array.isArray(md)){const keep={};if(typeof md.dataStructureVersion==="string"&&/^\\d{1,3}$/.test(md.dataStructureVersion))keep.dataStructureVersion=md.dataStructureVersion;if(typeof md.layoutEngineVersion==="string"&&/^\\d{1,3}$/.test(md.layoutEngineVersion))keep.layoutEngineVersion=md.layoutEngineVersion;if(md.creator&&typeof md.creator==="object"){const c={};if(typeof md.creator.name==="string")c.name=md.creator.name.slice(0,80);if(typeof md.creator.version==="string")c.version=md.creator.version.slice(0,40);if(Object.keys(c).length)keep.creator=c}if(Object.keys(keep).length){const x=JSON.parse(out[0].xm||"{}");x._meta=keep;out[0].xm=JSON.stringify(x)}}}catch{}return tagXmind(out,name)}}')
# export: _meta is not a sheet field; every save gets a new revisionId like Xmind
s=rep(s,'const sheetId=typeof SX._id==="string"&&/^[\\w-]{1,64}$/.test(SX._id)?SX._id:uid();delete SX._id;',
        'const sheetId=typeof SX._id==="string"&&/^[\\w-]{1,64}$/.test(SX._id)?SX._id:uid();delete SX._id;if(SX._meta&&!xMeta)xMeta=SX._meta;delete SX._meta;SX.revisionId=(crypto.randomUUID?crypto.randomUUID():uid());')
s=rep(s,'async function toXmind(list){if(typeof JSZip==="undefined")throw new Error("zip");const zip=new JSZip();',
        'async function toXmind(list){if(typeof JSZip==="undefined")throw new Error("zip");const zip=new JSZip();let xMeta=null;')
s=rep(s,'zip.file("metadata.json",JSON.stringify({creator:{name:"Xmind AI Alt",version:"1.0.0"},dataStructureVersion:"2"}));',
        'zip.file("metadata.json",JSON.stringify(xMeta&&xMeta.dataStructureVersion?xMeta:{dataStructureVersion:"3",creator:{name:"Xmind AI Alt",version:"1.0.0"},layoutEngineVersion:"5"}));')
s=rep(s,'zip.file("manifest.json",JSON.stringify({"file-entries":entries}));',
        'try{if(M&&list.includes(M)&&view==="map"&&typeof mapCanvas==="function"){const {c}=await mapCanvas(.5);const blob=await new Promise(r=>c.toBlob(r,"image/png"));if(blob&&blob.size<4e6){zip.file("Thumbnails/thumbnail.png",await blob.arrayBuffer());entries["Thumbnails/thumbnail.png"]={}}}}catch{}\n  zip.file("manifest.json",JSON.stringify({"file-entries":entries}));')
lib.save(s)
