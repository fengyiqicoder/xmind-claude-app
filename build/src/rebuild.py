# rebuild: orig -> patches in order -> OUT (default: a scratch copy). usage: python3 rebuild.py [out]
import sys,shutil,runpy,glob,os
import lib
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),"rebuilt.html")
shutil.copy(os.path.join(os.path.dirname(__file__),"index.orig.html"),out)
lib.APP=out
for p in sorted(glob.glob(os.path.join(os.path.dirname(__file__),"p[0-9][0-9]_*.py"))):
    runpy.run_path(p,run_name="__main__")
print("built",out)
