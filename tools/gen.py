import json,os,re,shutil,sys
S='/home/claude/ftk-vite/split'; A='/home/claude/ftk-vite/app'
E=json.load(open('/home/claude/ftk-vite/analyze/edges.json'))
M=json.load(open(f'{S}/manifest.json',encoding='utf8'))
rd=lambda p:open(f'{S}/{p}',encoding='utf8',newline='').read()
for d in('src/modules','src/html/pages','src/html/overlays','src/html/shells','src/css'):
    shutil.rmtree(f'{A}/{d}',ignore_errors=True); os.makedirs(f'{A}/{d}')
js=M['js']; core=''.join(rd(f'js/{n}.js') for n in js[:9])
i=core.index('(function () {'); pre=core[:i]; core=core[i+len('(function () {'):]
# names the independent sections take from core
need={}
for k,names in E.items():
    a,b=map(int,k.split('>'))
    if a>=9 and b<=8: need.setdefault(a,set()).update(names)
allnames=sorted(set().union(*need.values()))
# also sections 1..8 inside core are in same module, so no import needed
core=pre+'/* çekirdek: parça 00-08 (kabuk, Seans, Üyeler, Profil, İşlem). Tek modül; ortak değişkenler burada. */\n'+core+'\nexport { '+', '.join(allnames)+' };\n'
open(f'{A}/src/modules/core.js','w',encoding='utf8',newline='').write(core)
mods=['core']
for idx in range(9,len(js)):
    t=rd(f'js/{js[idx]}.js')
    if idx==len(js)-1:
        j=t.rstrip().rfind('})();'); assert t[j:].strip()=='})();'; t=t[:j]
    nm=sorted(need.get(idx,[]))
    head=(f"import {{ {', '.join(nm)} }} from './core.js';\n" if nm else '')
    name=js[idx]; open(f'{A}/src/modules/{name}.js','w',encoding='utf8',newline='').write(head+t); mods.append(name)
open(f'{A}/src/main.js','w').write(''.join(f"import './modules/{m}.js';\n" for m in mods))
# html parts
for k in('pages','overlays','shells'):
    for f in os.listdir(f'{S}/{k}'): shutil.copy(f'{S}/{k}/{f}',f'{A}/src/html/{k}/{f}')
for c in M['css']: shutil.copy(f'{S}/css/{c}.css',f'{A}/src/css/{c}.css')
shutil.copy(f'{S}/manifest.json',f'{A}/src/html/manifest.json')
print('modules',len(mods),'core exports',len(allnames),allnames)
