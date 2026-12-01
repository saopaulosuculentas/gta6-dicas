import yaml, glob, os, re, sys
# Confere os verbetes da enciclopédia (campos, fontes, links). Uso: python agente/checar_enciclopedia.py
os.chdir(r'C:\Users\luanp\gta6-dicas')
TIPOS={'personagem','lugar','veiculo','arma','missao','empresa','app','atividade','colecionavel','radio','animal','item','sistema'}
dicas_pt={os.path.basename(f)[:-3] for f in glob.glob('src/content/dicas/*.md')}
dicas_en={os.path.basename(f)[:-3] for f in glob.glob('src/content/dicas-en/*.md')}
enc_pt={os.path.basename(f)[:-3] for f in glob.glob('src/content/enciclopedia/*.md')}
enc_en={os.path.basename(f)[:-3] for f in glob.glob('src/content/enciclopedia-en/*.md')}
ruins=0
for pasta,dicas,enc,pref in (('src/content/enciclopedia',dicas_pt,enc_pt,'dica'),('src/content/enciclopedia-en',dicas_en,enc_en,'tip')):
  for f in sorted(glob.glob(pasta+'/*.md')):
    s=open(f,encoding='utf-8').read(); erros=[]
    m=re.match(r'^---\n(.*?)\n---\n(.*)$',s,re.S)
    if not m: print(f,'SEM FRONTMATTER'); ruins+=1; continue
    try: d=yaml.safe_load(m.group(1))
    except Exception as e: print(f,'YAML',str(e)[:120]); ruins+=1; continue
    corpo=m.group(2)
    for k in ('nome','resumo','tipo','status','fontes','descoberto_em','atualizado_em'):
      if k not in d: erros.append('falta '+k)
    if len(d.get('nome',''))>70: erros.append('nome>70')
    r=d.get('resumo','')
    if not 40<=len(r)<=220: erros.append(f'resumo {len(r)}')
    if len(d.get('titulo_seo','') or '')>62: erros.append('seo>62')
    if d.get('tipo') not in TIPOS: erros.append('tipo '+str(d.get('tipo')))
    if d.get('status') not in ('confirmado','em-verificacao'): erros.append('status '+str(d.get('status')))
    if not isinstance(d.get('fontes'),list) or not d.get('fontes'): erros.append('fontes vazias')
    if re.search(r'^#F',s,re.M): erros.append('marcador #F sobrando')
    fs=d.get('fontes') or []
    if d.get('status')=='confirmado':
      if not any(x.get('tipo')=='oficial' for x in fs) and len({x.get('canal','').strip().lower() for x in fs})<2: erros.append('confirmado sem 2 fontes')
    for x in fs:
      if x.get('tipo') not in ('youtube','oficial','site'): erros.append('fonte tipo')
      if 'minuto' in x and not re.match(r'^(\d{1,2}:)?\d{1,2}:\d{2}$',str(x['minuto'])): erros.append('minuto '+str(x['minuto']))
    for k in d.get('dicas',[]) or []:
      if k not in dicas: erros.append('dica inexistente '+k)
    for l in re.findall(r'\]\(\.\./\.\./'+pref+r'/([^/)]+)/\)',corpo):
      if l not in dicas: erros.append('link dica quebrado '+l)
    for l in re.findall(r'\]\(\.\./([a-z0-9-]+)/\)',corpo):
      if l not in enc: erros.append('link verbete inexistente '+l)
    for p in d.get('perguntas',[]) or []:
      if len(p.get('p',''))<8 or len(p.get('r',''))<20: erros.append('pergunta curta')
    for fk in d.get('ficha',[]) or []:
      if len(str(fk.get('k','')))<2 or len(str(fk.get('v','')))<1: erros.append('ficha')
    if pasta.endswith('-en') and not d.get('pt'): erros.append('sem pt')
    if pasta.endswith('-en') and d.get('pt') and d['pt'] not in enc_pt: erros.append('pt inexistente '+d['pt'])
    if re.search(r'\bhacker|\bcrack',s,re.I): erros.append('palavra proibida')
    if len(corpo.strip())<300: erros.append(f'corpo curto {len(corpo.strip())}')
    if erros: ruins+=1; print(f, '|', '; '.join(erros))
print('arquivos com problema:',ruins)
