# Porta o CSS dos quadros (05-recursos/quadros/quadros-aparelho.css, que é o do computador mais o do tablet e do celular)
# pro CSS das peças do app: a medida fica, e toda cor, sombra e raio troca pelo token do papel (lei V1).
# Roda da raiz do repositório: python3 06-prototipo/app/scripts/portar-css.py
import re, sys, collections
SRC='05-recursos/quadros/quadros-aparelho.css'
OUT='06-prototipo/app/src/ds/pecas.css'
# Desde 02/12/2026 o pecas.css é editado à mão (as regras do M2, com os comentários): este script o reescreve do zero e
# apaga essas regras. Só roda com --forcar, e aí o que o M2 mudou no pecas.css precisa voltar à mão (03/12/2026).
if '--forcar' not in sys.argv:
    sys.exit('portar-css.py: o pecas.css é editado à mão desde 02/12/2026, e portar de novo apagaria as regras do M2. Use --forcar só pra portar tudo outra vez.')
css=open(SRC).read()
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
# os @keyframes passam inteiros (o parser de baixo é de regra simples)
KF=re.findall(r'@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', css)
css=re.sub(r'@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', css)
# as regras que o CSS do computador ganhou em 27/11 (C-211 a C-217) e o do aparelho não tem: valem em toda largura
# (a regra ganha do quadro de tablet e celular desenhado antes dela, CHANGELOG); a barra desenhada (.brl) não entra,
# porque o app usa a barra do navegador pintada com os tokens (C-211)
DESK=open('05-recursos/quadros/quadros-desktop.css').read()
DESK=re.sub(r'/\*.*?\*/','',DESK,flags=re.S)
DESK=re.sub(r'@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', DESK)
_ja=set(x.strip() for x in re.findall(r'[^{}]+\{[^{}]*\}', css))
_extra=[x.strip() for x in re.findall(r'[^{}]+\{[^{}]*\}', DESK) if x.strip() not in _ja and not x.strip().startswith('.brl')]
css+='\n'+'\n'.join(_extra)+'\n'

# cor -> token, pelo papel. Valores com mais de um papel decidem pela propriedade e pelo seletor.
C={
 '#e9eaf3':'--foreground','#191c2e':'--surface','#2c3150':'--border','#8b93f5':'--primary','#23264a':'--primary-soft',
 '#414870':'--border-strong','#0b0d1a':'--primary-foreground','#f79d99':'--destructive-fg','#f0605c':'--destructive',
 '#0f1120':'--background','#2fcf74':'--success','#efae43':'--warning','#a6acf8':'--primary-hover','#b4b9fa':'--primary-soft-fg',
 '#f5c97a':'--warning-fg','#3a2a10':'--warning-bg','#0a0c17':'--surface-sunken','#3a1715':'--destructive-bg','#12301f':'--success-bg',
 '#4fb0ee':'--info','#6e77ec':'--primary-active','#f47d7a':'--destructive-hover','#d94b47':'--destructive-active','#0f2c42':'--info-bg',
 '#8fe8b2':'--success-fg','#1f5236':'--success-brd','#5c4419':'--warning-brd','#a5d6f5':'--info-fg','#2a1740':'--accent-soft',
 '#d9b6f2':'--accent-fg','#1d4a6b':'--info-brd','#5e2725':'--destructive-brd','#c08ce8':'--accent','#5b3a78':'--accent-brd',
 'rgba(255,255,255,0.08)':'--glass-brd','rgba(255,255,255,0.12)':'--glass-divider','rgba(139,147,245,0.06)':'--drop-bg','rgba(139,147,245,0.5)':'--link-underline',
 'rgba(25,28,46,0.78)':'--glass-bg','rgba(10,12,23,0.72)':'--veil','rgba(255,255,255,0.14)':'--track','rgba(15,17,32,0.82)':'--photo-tag-bg',
}
SH={
 '0 1px 2px rgba(0,0,0,0.35)':'var(--shadow-sm)',
 '0 4px 12px rgba(0,0,0,0.45),0 1px 3px rgba(0,0,0,0.35)':'var(--shadow-md)',
 '0 4px 12px rgba(0,0,0,0.45)':'var(--shadow-md)',
 '0 12px 32px rgba(0,0,0,0.6),0 4px 8px rgba(0,0,0,0.4)':'var(--shadow-lg)',
 '0 8px 20px rgba(0,0,0,0.5),0 2px 4px rgba(0,0,0,0.35)':'var(--shadow-lift)',
 '0 -8px 24px rgba(0,0,0,0.5)':'var(--shadow-sheet)',
 '-12px 0 32px rgba(0,0,0,0.5)':'var(--shadow-side)',
}
R={'4px':'var(--radius-xs)','6px':'var(--radius-sm)','8px':'var(--radius-md)','10px':'var(--radius-lg)','14px':'var(--radius-xl)','9999px':'var(--radius-full)'}
S={'4px':'var(--space-1)','8px':'var(--space-2)','12px':'var(--space-3)','16px':'var(--space-4)','20px':'var(--space-5)','24px':'var(--space-6)','32px':'var(--space-8)','40px':'var(--space-10)','56px':'var(--space-14)'}
DROP=re.compile(r'^\.(dcf|dcb|dce|fgrid|fcell|flab|alt-hv)\b')
nao=collections.Counter()
def cor(v, prop, sel):
    k=re.sub(r'\s+','',v.lower())
    if k=='#9ba1ba': return 'var(--muted-foreground)'
    if k=='#212540':
        return 'var(--map-land)' if re.search(r'\.map\b|\.mapa\b', sel) and prop.startswith('background') else 'var(--surface-muted)'
    if k=='#6c7291':
        if prop in ('border','border-color','outline','border-top','border-bottom','border-left','border-right') or 'border' in prop: return 'var(--input)'
        if prop.startswith('background') and re.search(r'dot|\.brl|\.sbar|\.lg|\.ring|\.pin|\.mk', sel): return 'var(--neutral-dot)' if 'dot' in sel else 'var(--input)'
        if prop=='background' or prop=='background-color': return 'var(--neutral-dot)'
        return 'var(--subtle-foreground)'
    if k=='rgba(11,13,26,0.18)': return 'color-mix(in srgb, var(--primary-foreground) 18%, transparent)'
    if k=='rgba(25,28,46,0)': return 'transparent'
    if k=='#262a48': return 'var(--surface-muted)'
    if k in C: return f'var({C[k]})'
    nao[k]+=1
    return v
def conv_val(prop, val, sel):
    v=val.strip()
    if prop=='box-shadow':
        k=re.sub(r'\s*,\s*',',',v.strip())
        if k in SH: return SH[k]
    if prop in ('border-radius',) and v in R: return R[v]
    if prop in ('gap','row-gap','column-gap') and v in S: return S[v]
    if prop in ('padding','margin') or prop.startswith('padding-') or prop.startswith('margin-'):
        v=' '.join(S.get(x,x) for x in v.split())
    v=re.sub(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]*\)', lambda m: cor(m.group(0), prop, sel), v)
    v=v.replace('scale(0.97)','scale(var(--press-scale))')
    if prop.startswith('transition') or prop.startswith('animation'):
        v=re.sub(r'cubic-bezier\(\s*0?\.16\s*,\s*1\s*,\s*0?\.3\s*,\s*1\s*\)','var(--ease)',v)
        v=re.sub(r'\b120ms\b','var(--dur-fast)',v); v=re.sub(r'\b180ms\b','var(--dur-base)',v); v=re.sub(r'\b220ms\b','var(--dur-slow)',v)
        v=re.sub(r'\b600ms\b','var(--dur-marker)',v); v=re.sub(r'\b800ms\b','var(--dur-spin)',v); v=re.sub(r'(?<![\w.])0?\.8s\b','var(--dur-spin)',v)
    return v
out=[]
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
    sel=m.group(1).strip(); body=m.group(2).strip()
    if DROP.match(sel): continue
    if sel=='.tela':
        out.append('.tela{position:relative;width:100%;height:100%;display:flex;background:var(--background);overflow:hidden}'); continue
    if sel in ('.tela.dtab','.tela.dmob'): continue
    if sel=='body':
        out.append('body{margin:0;font-family:var(--font);color:var(--foreground);background:var(--background);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}'); continue
    decls=[]
    for d in [x for x in body.split(';') if x.strip()]:
        if ':' not in d: continue
        p,val=d.split(':',1); p=p.strip()
        decls.append(f'{p}:{conv_val(p,val,sel)}')
    out.append(f'{sel}{{{";".join(decls)}}}')
# os estados que os quadros desenham com classe viram o estado de verdade:
# .hv (mouse em cima) vira :hover só com mouse (movimento.md, No código, 6); .fc (foco do teclado) vira :focus-visible;
# .pr (pressionado) vira :active. A classe continua valendo, pro ?ref= abrir o quadro igual.
viv=[]
for linha in list(out):
    m=re.match(r'([^{]+)\{(.*)\}$', linha)
    if not m: continue
    sels=[x.strip() for x in m.group(1).split(',')]
    for cls,pseudo,mq in (('.hv',':hover','hover'),('.fc',':focus-visible',None),('.pr',':active:not([aria-disabled="true"])',None)):
        alvo=[x for x in sels if re.search(re.escape(cls)+r'(?![\w-])', x)]
        if not alvo: continue
        novos=[re.sub(re.escape(cls)+r'(?![\w-])', pseudo, x, count=1) for x in alvo]
        regra=f'{",".join(novos)}{{{m.group(2)}}}'
        viv.append(('@media (hover: hover){'+regra+'}') if mq else regra)
out+= KF
out+= ['/* os estados de verdade, a partir das classes de estado dos quadros */']+viv
hdr='''/* As peças do SGF Logística web: o CSS dos quadros (05-recursos/quadros/quadros-aparelho.css) portado pro app.
   A medida é a do quadro; toda cor, sombra, raio e espaço da escala troca pelo token do papel (lei V1, 03-design-system/tokens.css).
   Gerado por 06-prototipo/app/scripts/portar-css.py: não edite à mão; o que o app acrescenta mora nos outros arquivos de src/ds. */
'''
open(OUT,'w').write(hdr+'\n'.join(out)+'\n')
print('regras',len(out)); print('cores sem token:',dict(nao))
