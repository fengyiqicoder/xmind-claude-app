# compares original content.json with the one saved by the app; prints every difference
import json,zipfile,sys
orig=json.load(open(sys.argv[1]));z=zipfile.ZipFile(sys.argv[2]);new=json.loads(z.read("content.json"));names=z.namelist()
allow=set(sys.argv[3].split(",")) if len(sys.argv)>3 and sys.argv[3] else set()
diffs=[]
def cmp(a,b,path):
    if isinstance(a,dict) and isinstance(b,dict):
        for k in a:
            if k not in b:diffs.append(("LOST",path+"/"+k,json.dumps(a[k],ensure_ascii=False)[:90]))
            else:cmp(a[k],b[k],path+"/"+k)
        for k in b:
            if k not in a:diffs.append(("ADDED",path+"/"+k,json.dumps(b[k],ensure_ascii=False)[:90]))
    elif isinstance(a,list) and isinstance(b,list):
        if len(a)!=len(b):diffs.append(("LEN",path,"%d -> %d"%(len(a),len(b))))
        for i,(x,y) in enumerate(zip(a,b)):
            tag=x.get("id",str(i)) if isinstance(x,dict) else str(i)
            cmp(x,y,path+"["+str(tag)+"]")
    elif a!=b:diffs.append(("CHANGED",path,"%r -> %r"%(a,b)))
cmp(orig,new,"")
real=[d for d in diffs if not any(d[1].endswith(x) for x in allow)]
for d in real:print(*d)
print("zip entries:",sorted(names))
print("DIFFS",len(real),"(allowed/ignored:",len(diffs)-len(real),")")
