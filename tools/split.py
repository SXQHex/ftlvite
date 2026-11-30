import re,os,sys,json,hashlib
SRC=sys.argv[1]; OUT=sys.argv[2]
H=open(SRC,encoding='utf8',newline='').read()
for d in('css','pages','shells','overlays','js'): os.makedirs(f'{OUT}/{d}',exist_ok=True)
# --- css
styles=[(m.start(),m.end(),m.group(0)) for m in re.finditer(r'<style\b[^>]*>[\s\S]*?</style>',H)]
sc=re.search(r'<script\b[^>]*>([\s\S]*?)</script>',H)
VOID={'input','br','img','hr','meta','link','path','circle','rect','line','polyline','use','source','col','area','base','embed','track','wbr'}
b0=H.find('<body'); b1=H.find('>',b0)+1
# markup region = body open .. script start, excluding style tags inside? styles are before body
mk_start=styles[-1][1]; mk_end=sc.start()
MK=H[mk_start:mk_end]
# tokenise
tok=re.compile(r'<!--[\s\S]*?-->|<(/?)([a-zA-Z][a-zA-Z0-9]*)\b((?:"[^"]*"|\'[^\']*\'|[^>"\'])*)>')
def spans(pred):
    st=[];out=[]
    for m in tok.finditer(MK):
        if m.group(0).startswith('<!--'): continue
        close,tag,attrs=m.group(1),m.group(2).lower(),m.group(3)
        if tag in VOID or attrs.rstrip().endswith('/'): continue
        if not close:
            st.append((tag,m.start(),attrs,len(st)))
        else:
            while st:
                t=st.pop()
                if t[0]==tag:
                    out.append((t[1],m.end(),tag,t[2],t[3])); break
    return out
S=spans(None)
S.sort()
# pages: section with data-view
pages=[]
for s,e,tag,a,dep in S:
    if tag=='section':
        m=re.search(r'data-view="([^"]+)"',a)
        if m: pages.append((s,e,m.group(1),dep))
# nested sections check
pages.sort()
for i in range(1,len(pages)):
    assert pages[i][0]>=pages[i-1][1], ('nested',pages[i-1][2],pages[i][2])
# top-level children of body (depth 0)
top=[(s,e,tag,a) for s,e,tag,a,dep in S if dep==0]
top.sort()
names={}
def tid(a,tag,i):
    m=re.search(r'\bid="([^"]+)"',a); 
    if m: return m.group(1)
    m=re.search(r'class="([^"]+)"',a)
    c=(m.group(1).split()[0] if m else tag)
    return c if c=='app' else c+f'-{i}'
# Build skeleton: replace pages with placeholders, then top-level non-shell elements with overlay placeholders
SHELLS={'app','mshell','opshell','authshell','pubshell'}
repl=[]  # (s,e,placeholder,filepath)
for s,e,n,dep in pages:
    repl.append((s,e,f'<!--@page:{n}-->',f'pages/{n}.html'))
for i,(s,e,tag,a) in enumerate(top):
    if tag in('title',): continue
    n=tid(a,tag,i)
    if n in SHELLS: continue
    # skip if contains a page (shouldn't for overlays)
    if any(p[0]>=s and p[1]<=e for p in pages): 
        continue
    repl.append((s,e,f'<!--@overlay:{n}-->',f'overlays/{n}.html'))
repl.sort()
# shell files: top-level shells containing pages: store with page placeholders
shell_ranges=[(s,e,tid(a,tag,i)) for i,(s,e,tag,a) in enumerate(top) if tid(a,tag,i) in SHELLS]
files={}
def piece(s,e):
    # text of MK[s:e] with nested page repls applied
    out=[];p=s
    for rs,re_,ph,fp in repl:
        if rs>=s and re_<=e and rs>=p:
            out.append(MK[p:rs]); out.append(ph); p=re_
    out.append(MK[p:e]); return ''.join(out)
for rs,re_,ph,fp in repl:
    files[fp]=MK[rs:re_]
# skeleton with shells replaced too
shell_repl=[(s,e,f'<!--@shell:{n}-->',f'shells/{n}.html') for s,e,n in shell_ranges]
allr=sorted(repl+shell_repl)
# shells content (with page placeholders inside)
for s,e,ph,fp in shell_repl: files[fp]=piece(s,e)
# skeleton
out=[];p=0
for rs,re_,ph,fp in allr:
    if rs<p: continue   # nested inside a shell
    out.append(MK[p:rs]); out.append(ph); p=re_
out.append(MK[p:]); skel=''.join(out)
# --- JS
js=sc.group(1)
marks=[m.start() for m in re.finditer(r'/\* -{3,} .+? -{3,} \*/',js)]
cuts=[0]+marks+[len(js)]
jsfiles=[]
for i in range(len(cuts)-1):
    seg=js[cuts[i]:cuts[i+1]]
    if i==0: name='00-prelude'
    else:
        t=re.match(r'/\* -{3,} (.+?) -{3,} \*/',seg).group(1)
        slug=re.sub(r'[^a-z0-9]+','-',t.lower().replace('ı','i').replace('ğ','g').replace('ü','u').replace('ş','s').replace('ö','o').replace('ç','c'))[:40].strip('-')
        name=f'{i:02d}-{slug}'
    jsfiles.append(name); files[f'js/{name}.js']=seg
# css
cssn=[]
for i,(s,e,t) in enumerate(styles):
    inner=re.match(r'<style\b[^>]*>([\s\S]*)</style>',t).group(1)
    files[f'css/style{i+1}.css']=inner; cssn.append(f'style{i+1}')
# head = everything before body-open, body tag, tail after script
head=H[:styles[0][0]]; gaps=[H[styles[i][1]:styles[i+1][0]] for i in range(len(styles)-1)]; between=''; bodytag=''; tail=H[sc.end():]
# write
for fp,txt in files.items():
    open(f'{OUT}/{fp}','w',encoding='utf8',newline='').write(txt)
manifest=dict(gaps=gaps,head=head,between=between,bodytag=bodytag,tail=tail,skel=skel,css=cssn,js=jsfiles,scripttag=H[sc.start():H.find('>',sc.start())+1],
 pages=[p[2] for p in pages],shells=[n for _,_,n in shell_ranges],overlays=[r[3][9:-5] for r in repl if r[3].startswith('overlays/')],
 styletags=[re.match(r'<style\b[^>]*>',t).group(0) for _,_,t in styles])
json.dump(manifest,open(f'{OUT}/manifest.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('pages',len(pages),'shells',len(shell_ranges),'overlays',sum(1 for r in repl if r[3].startswith('overlays/')),'js',len(jsfiles),'css',len(cssn))
