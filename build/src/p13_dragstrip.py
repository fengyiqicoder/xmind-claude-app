from lib import *
s=load()
# installed window: keep every toolbar button below the 8px drag strip (labelled buttons were at y=5)
s=rep(s,'</style>','#bar{padding-top:9px;padding-bottom:3px}\n</style>')
save(s)
