"""Confere os links internos do dist/ depois do build. Uso: python -X utf8 agente/links.py"""
import glob,re,os,io
D='dist'; r={}
def ok(p): return os.path.isfile(p) or os.path.isfile(p.rstrip('/')+'/index.html')
for f in glob.glob(D+'/**/*.html',recursive=True):
    base='/'+os.path.relpath(os.path.dirname(f),D).replace('\\','/')+'/'
    for a in set(re.findall(r'(?:href|src)="([^"]+)"',io.open(f,encoding='utf-8').read())):
        if '${' in a or re.match(r'[a-z]+:|//|#|\?',a): continue
        a=re.split('[#?]',a)[0]
        a=a if a.startswith('/') else os.path.normpath(base+a).replace('\\','/')
        if not ok(D+a): r.setdefault(a,f)
print('quebrados',len(r),list(r.items())[:8])
