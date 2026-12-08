"""Monta src/data/estilo.json (seção Roupas e Lojas) a partir da pesquisa.

Entradas:
  agente/trabalho/lojas/lojas.json   lojas + fatos gerais (texto de "vende" em inglês)
  agente/trabalho/looks/looks.json   looks, peças e fatos do sistema (opcional)
  dados/estilo-traducoes.json        traduções de "vende", "exclusivo" e dos fatos
  dados/estilo-posicoes.json         posição de cada endereço no mapa (opcional)
Regras:
  - status "confirmado" só com 2 canais diferentes ou 1 fonte oficial (igual às dicas);
  - o que não tiver tradução é listado e o script para (nada vai ao ar em inglês por engano).
Uso: python agente/estilo_montar.py            (tudo)
     python agente/estilo_montar.py --so-lojas  (ignora looks.json, enquanto a pesquisa de looks não fecha)
"""
import json, re, sys, unicodedata
from datetime import datetime, timezone, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ler = lambda p: json.loads(Path(p).read_text(encoding='utf-8')) if Path(p).exists() else None

def slug(s: str) -> str:
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def status(fontes, pedido):
    oficial = any(f.get('tipo') == 'oficial' for f in fontes)
    canais = {f['canal'].strip().lower() for f in fontes}
    ok = oficial or len(canais) >= 2
    return 'confirmado' if (pedido == 'confirmado' and ok) else 'em-verificacao'

def fontes_limpas(fontes):
    out = []
    for f in fontes:
        g = {k: f[k] for k in ('tipo', 'canal', 'url', 'titulo', 'minuto', 'data') if f.get(k)}
        g.setdefault('tipo', 'site')
        out.append(g)
    return out

def nome_loja(s) -> str:
    """'This/That (Ocean Beach)' -> 'this/that' (para achar a loja pelo nome)."""
    return re.split(r'\s*[(,]', (s or '').strip())[0].strip().lower()

# looks que não entram: combinação criada por usuário de outro site (não copiamos conteúdo de terceiros)
FORA = {'Tommy Vercetti (Vice City)'}

def cap(s: str) -> str:
    return s[:1].upper() + s[1:]

def main() -> None:
    lojas_in = ler(RAIZ / 'agente/trabalho/lojas/lojas.json') or {'lojas': [], 'fatos_gerais': []}
    looks_in = {} if '--so-lojas' in sys.argv else (ler(RAIZ / 'agente/trabalho/looks/looks.json') or {})
    tr = ler(RAIZ / 'dados/estilo-traducoes.json') or {}
    posicoes = ler(RAIZ / 'dados/estilo-posicoes.json') or {}
    falta = []

    lojas = []
    for l in lojas_in['lojas']:
        v = l['vende']
        t = tr.get('vende', {}).get(v)
        if not t:
            falta.append(f'vende: {v}')
            continue
        ex = None
        if l.get('exclusivo'):
            ex = tr.get('exclusivo', {}).get(l['exclusivo'])
            if not ex:
                falta.append(f"exclusivo: {l['exclusivo']}")
        fontes = fontes_limpas(l['fontes'])
        ident = slug(l['nome'])
        lojas.append({
            'id': ident, 'nome': l['nome'], 'tipo': l['tipo'], 'bairros': l.get('bairros', []), 'condado': l.get('condado'),
            'vende': {'pt': t['pt'], 'en': cap(v), 'es': t['es']},
            'personagem': l.get('personagem') or 'desconhecido', 'exclusivo': ex,
            'status': status(fontes, l.get('status')), 'fontes': fontes,
            'pos': posicoes.get(ident, []),
        })

    sistema = []
    for f in lojas_in.get('fatos_gerais', []):
        t = tr.get('fatos', {}).get(f['fato'][:60])
        if not t:
            falta.append(f"fato: {f['fato'][:60]}")
            continue
        fontes = fontes_limpas(f['fontes'])
        sistema.append({'tema': 'geral', 'texto': t, 'status': status(fontes, f.get('status')), 'fontes': fontes})

    # peças e looks: só entram com tradução pronta em dados/estilo-traducoes.json ("pecas_tipo" não precisa: nome fica como no jogo)
    ids = {x['id'] for x in lojas}
    por_nome = {x['nome'].lower(): x['id'] for x in lojas}
    fotos = json.loads((RAIZ / 'dados/estilo-fotos.json').read_text(encoding='utf-8')) if (RAIZ / 'dados/estilo-fotos.json').exists() else {}
    pecas = []
    for p in looks_in.get('pecas', []):
        if not p.get('nome') or not p.get('fontes'):
            continue
        loja = por_nome.get(nome_loja(p.get('loja')))
        fontes = fontes_limpas(p['fontes'])
        pecas.append({
            'id': slug(f"{p['nome']}-{p.get('personagem', '')}"), 'nome': p['nome'], 'tipo': p.get('tipo', 'acessorio'),
            'personagem': p.get('personagem') if p.get('personagem') in ('jason', 'lucia', 'ambos') else 'ambos',
            'lojas': [loja] if loja in ids else [], 'preco': p.get('preco'),
            'status': status(fontes, p.get('status', 'confirmado')), 'fontes': fontes,  # sem status pedido: vale a regra dos 2 canais
        })
        foto = fotos.get(pecas[-1]['id'])  # quadro do jogo conferido (agente/fotos_pecas.py)
        if foto:
            pecas[-1]['foto'] = foto
    looks = []
    for k in looks_in.get('looks', []):
        if k['nome'] in FORA:
            continue
        t = tr.get('looks', {}).get(k['nome'])
        if not t:
            falta.append(f"look: {k['nome']}")
            continue
        fontes = fontes_limpas(k['fontes'])
        looks.append({
            'id': slug(k['nome']), 'nome': t['nome'], 'personagem': k.get('personagem', 'jason'),
            'pecas': [{'peca': pt, 'loja': por_nome.get(nome_loja(x.get('loja')))} for x, pt in zip(k['pecas'], t['pecas'])],
            'dica': t['dica'], 'status': status(fontes, k.get('status')), 'fontes': fontes,
        })
    for f in looks_in.get('sistema', []):
        t = tr.get('fatos', {}).get(f['fato'][:60])
        if not t:
            falta.append(f"fato (looks): {f['fato'][:60]}")
            continue
        fontes = fontes_limpas(f['fontes'])
        sistema.append({'tema': f.get('tema', 'geral'), 'texto': t, 'status': status(fontes, f.get('status')), 'fontes': fontes})

    exclusivos = []
    for x in looks_in.get('exclusivos', []):
        t = tr.get('exclusivos', {}).get(x['item'])
        if not t:
            falta.append(f"exclusivo (looks): {x['item'][:60]}")
            continue
        fontes = fontes_limpas(x['fontes'])
        exclusivos.append({'id': slug(t['item']['en'])[:60], 'item': t['item'], 'como': t['como_pegar'], 'status': status(fontes, x.get('status')), 'fontes': fontes})

    if falta:
        print('FALTA TRADUÇÃO (nada foi gravado):')
        print('\n'.join(f'  - {x}' for x in falta))
        sys.exit(1)

    agora = datetime.now(timezone(timedelta(hours=-3))).isoformat(timespec='seconds')
    saida = {'atualizado': agora, 'lojas': lojas, 'pecas': pecas, 'looks': looks, 'exclusivos': exclusivos, 'sistema': sistema}
    (RAIZ / 'src/data/estilo.json').write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')
    conf = sum(1 for x in lojas if x['status'] == 'confirmado')
    print(f"{len(lojas)} lojas ({conf} confirmadas), {sum(len(x['pos']) for x in lojas)} pinos, {len(pecas)} peças, {len(looks)} looks, {len(exclusivos)} exclusivos, {len(sistema)} fatos")

if __name__ == '__main__':
    main()
