import sys,re
APP="$STORE_REPO/apps/mind-map/index.html"
def load(): return open(APP,encoding="utf-8").read()
def save(s): open(APP,"w",encoding="utf-8").write(s)
def rep(s,a,b,count=1):
    n=s.count(a)
    if n<1: raise SystemExit("ANCHOR NOT FOUND: "+a[:120])
    if count and n!=count: raise SystemExit("ANCHOR COUNT %d!=%d: %s"%(n,count,a[:120]))
    return s.replace(a,b)
def between(s,a,b,new,keep_a=False,keep_b=True):
    i=s.index(a); j=s.index(b,i+len(a))
    return s[:i]+(a if keep_a else "")+new+(b if keep_b else "")+s[j+len(b):]
