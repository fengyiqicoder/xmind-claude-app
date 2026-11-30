from lib import *
s=load()
# only rewrite right-number when the original root was an unbalanced map
s=rep(s,'if(isRoot&&m.layout==="map"&&n.children.length&&n.children.every(c=>c.side)){','if(isRoot&&m.layout==="map"&&X._rootStruct==="org.xmind.ui.map.unbalanced"&&n.children.length&&n.children.every(c=>c.side)){')
save(s)
