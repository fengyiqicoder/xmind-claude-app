from lib import *
s=load()
s=rep(s,'''$("askin").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();sendAsk()}''','''$("askin").addEventListener("keydown",e=>{if(mod(e)&&(e.key==="z"||e.key==="Z")&&!$("askin").value){e.preventDefault();e.shiftKey?redo():undo();return}if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();sendAsk()}''')
save(s)
