// syntax-check inline scripts and verify every $("id") exists in the markup
import fs from "fs";import vm from "vm";
const f=process.argv[2]||"$STORE_REPO/apps/mind-map/index.html";const s=fs.readFileSync(f,"utf8");
const re=/<script(?![^>]*src=)(?![^>]*application\/json)[^>]*>([\s\S]*?)<\/script>/g;let m,i=0,all="";
while((m=re.exec(s))){i++;try{new vm.Script(m[1],{filename:"inline"+i})}catch(e){console.log("SYNTAX inline"+i,e.message,e.stack.split("\n").slice(0,4).join("\n"))}all+=m[1]}
const ids=new Set([...s.matchAll(/\bid="([\w-]+)"/g)].map(x=>x[1]));const dyn=new Set([...all.matchAll(/id="([\w-]+)"/g)].map(x=>x[1]));
const used=new Set([...all.matchAll(/\$\("([\w-]+)"\)(\??)/g)].filter(x=>!x[2]).map(x=>x[1]));
const missing=[...used].filter(x=>!ids.has(x));console.log("scripts",i,"missing ids:",missing.join(" ")||"none");
