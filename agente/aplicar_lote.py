"""Aplica um lote já conferido: copia os guias novos, faz os ajustes e refaz dados/es-mapa.json.
Uso: python -X utf8 agente/aplicar_lote.py agente/trabalho/novos9 [--teste]"""
import glob, io, json, os, re, sys

pasta, teste = sys.argv[1].rstrip('/\\'), '--teste' in sys.argv
rd = lambda p: io.open(p, encoding='utf-8', newline='').read().replace('\r\n', '\n')


def wr(p, s):
    if not teste:
        io.open(p, 'w', encoding='utf-8', newline='\n').write(s)


CATEGORIAS = {'codigos', 'easter-eggs', 'segredos-e-locais', 'dinheiro', 'dicas', 'guias'}
LIMITES = {'titulo': 95, 'titulo_seo': 60, 'descricao_seo': 160, 'resumo': 220}


def limites(texto, onde):
    # Limites que o build recusa ou que o Google corta (desde 28/12/2026).
    for campo, teto in LIMITES.items():
        for v in re.findall(rf'^{campo}: "(.*)"\s*$', texto, re.M):
            if len(v.replace('\\"', '"')) > teto:
                erros.append(f'{campo} com {len(v)} letras (máx. {teto}): {onde}')
    for v in re.findall(r'^categoria: "?([^"\s]+)"?\s*$', texto, re.M):
        if v not in CATEGORIAS:
            erros.append(f'categoria "{v}" não existe: {onde}')
        elif v == 'codigos' and onde.endswith('.md') and not re.search(r'^codigo:', texto, re.M):
            erros.append(f'categoria codigos sem o campo codigo: {onde}')


erros, guias = [], 0
for lingua, destino in (('pt', 'dicas'), ('en', 'dicas-en'), ('es', 'dicas-es')):
    for f in sorted(glob.glob(f'{pasta}/{lingua}/*.md')):
        alvo = f'src/content/{destino}/{os.path.basename(f)}'
        s = rd(f)
        if os.path.exists(alvo):
            erros.append(f'já existe: {alvo}')
        elif re.search('[—–]', s):
            erros.append(f'travessão: {f}')
        else:
            limites(s, f)
            wr(alvo, s)
            guias += 1

mudados, n = {}, 0
for c in json.loads(rd(f'{pasta}/ajustes.json')) if os.path.exists(f'{pasta}/ajustes.json') else []:
    arq, de, para = c['arquivo'], c['de'].replace('\r\n', '\n'), c['para']
    s = mudados.get(arq) or rd(arq)
    if s.count(de) != 1:
        erros.append(f'"de" aparece {s.count(de)}x em {arq}: {de[:70]}')
    elif re.search('[—–]', para):
        erros.append(f'travessão no ajuste de {arq}')
    else:
        limites(para, f'ajuste de {arq}')
        mudados[arq] = s.replace(de, para)
        n += 1
for arq, s in mudados.items():
    wr(arq, s)

pt = lambda f: (re.search(r'^pt: "([^"]+)"', rd(f), re.M) or [0, None])[1]
nome = lambda f: os.path.basename(f)[:-3]
es = {pt(f): nome(f) for f in glob.glob('src/content/dicas-es/*.md')}
m = json.loads(rd('dados/es-mapa.json'))
for f in glob.glob('src/content/dicas-en/*.md'):
    if pt(f) in es:
        m['mapa'][nome(f)] = es[pt(f)]
wr('dados/es-mapa.json', json.dumps(m, ensure_ascii=False, indent=1) + '\n')

print(f'{"TESTE: " if teste else ""}{guias} guias, {n} ajustes em {len(mudados)} arquivos, {len(erros)} erro(s)')
print('\n'.join(erros))
