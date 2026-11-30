# QA rg4: Windows/Linux shortcut labels (winlabels.js) appended as the last inline script
import lib, os
s=lib.load()
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"winlabels.js"),encoding="utf-8").read()
i=s.rindex("</script>")
s=s[:i+len("</script>")]+"\n<script>\n"+js.replace("</script","<\\/script")+"\n</script>"+s[i+len("</script>"):]
lib.save(s)
# the Welcome map's own topics name keys too (⌘/, ⌘S, ⌘K): write them for this computer
s=lib.load()
s=lib.rep(s,'function welcomeMap(){const t=(s,kids=[],extra={})=>Object.assign(N(s,kids),extra);','function welcomeMap(){const mac=/Mac|iPhone|iPad|iPod/.test((navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"");const t=(s,kids=[],extra={})=>Object.assign(N(mac?s:String(s).replace(/⌘/g,"Ctrl+"),kids),extra);')
lib.save(s)
