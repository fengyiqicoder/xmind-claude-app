# Owner rule 2026-11-30 (ALT_GUIDE split rule, REMOVED): controls that need the network, a server or other people
# are deleted from the interface (no disabled item, no tooltip, no empty slot). Local equivalents stay.
# Removed here: Help › Sign In (Xmind account; the local profile stays in the Home account slot and Settings ›
# General), Help › News, Help › Feedback, Settings › General › Send Usage Statistics, Settings › Share › Evernote.
# Kept, disabled for a non-network reason (left for the owner to decide): Settings › General › Launch Quick Entry at
# Login, Window › Minimize, Window › Bring All to Front.
import lib
s=lib.load();rep=lib.rep
s=rep(s,'["Help",[{label:"Sign In",fn:()=>showSettings("general")},{label:"News",disabled:true,right:tz("needs Xmind\'s server","需要 Xmind 服务器")},{label:"User Guide",fn:showSaveHelp},{label:"Feedback",disabled:true,right:tz("needs Xmind\'s server","需要 Xmind 服务器")},{label:"Key Assist"',
        '["Help",[{label:"User Guide",fn:showSaveHelp},{label:"Key Assist"')
s=rep(s,'<label class="setrow disabledsw" title="Nothing is sent from this app."><span>Send Usage Statistics</span><input type="checkbox" disabled></label><div class="small muted" style="margin:-4px 0 6px">Off: nothing is sent from this app.</div>\n','')
s=rep(s,'\n    <section class="setsec"><h3>Evernote</h3><label class="setrow disabledsw"><span>Connect to Evernote</span><button class="btn" disabled>Connect</button></label><p class="small muted">Needs an online account connection, which this app doesn\'t make.</p></section>`;','`;')
lib.save(s)
