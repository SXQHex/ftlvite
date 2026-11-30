import re,json,sys,hashlib
D=sys.argv[1]; OUTF=sys.argv[2]
M=json.load(open(f'{D}/manifest.json',encoding='utf8'))
rd=lambda p:open(f'{D}/{p}',encoding='utf8',newline='').read()
shells={n:rd(f'shells/{n}.html') for n in M['shells']}
def fill(t):
    def f(m):
        k,n=m.group(1),m.group(2)
        if k=='page': return rd(f'pages/{n}.html')
        if k=='overlay': return rd(f'overlays/{n}.html')
        if k=='shell': return fill(shells[n])
    return re.sub(r'<!--@(page|overlay|shell):([^>]+?)-->',f,t)
body=fill(M['skel'])
css=''.join(M['styletags'][i]+rd(f'css/{c}.css')+'</style>'+(M['gaps'][i] if i<len(M['gaps']) else '') for i,c in enumerate(M['css']))
# css tags originally separated by 'between' only after last; reconstruct: head contains stuff before first style; styles may be separated by text -> stored in manifest? handled by checking equality
js=''.join(rd(f'js/{n}.js') for n in M['js'])
out=M['head']+css+M['between']+M['bodytag']+body+M['scripttag']+js+'</script>'+M['tail']
open(OUTF,'w',encoding='utf8',newline='').write(out)
print(hashlib.md5(out.encode()).hexdigest())
