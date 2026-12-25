"""Gera src/data/mapa-pontos.json: tudo o que já está confirmado no site e tem lugar no mapa de Leonida
(colecionáveis, easter eggs, segredos, veículos, armas, atividades, serviços, esconderijos, missões, dinheiro).

Fontes:
- dados/mapa-pontos-curadoria.json: a leitura de cada dica (chave = arquivo da dica em português) ou de
  cada verbete da enciclopédia (chave = "verbete:<arquivo>"), com categoria, bairro, título e resumo nas 3 línguas.
- Frontmatter das dicas (src/content/dicas, dicas-en, dicas-es) e dos verbetes (enciclopedia, enciclopedia-en):
  status, títulos e o endereço das versões em inglês e espanhol (ligadas pelo campo "pt").

Só entra ponto de dica/verbete com status "confirmado". Lojas de roupa, salões, tatuagem e lojas de armas
de src/data/estilo.json NÃO entram aqui (já estão no mapa de estilo).

Posição: pixels do pôster oficial (miolo cortado 2609 x 3645). Sem x/y na curadoria, o pino vai no rótulo do
bairro (BAIRROS de estilo_posicoes.py ou LUGARES abaixo), em espiral de ângulo áureo que continua a espiral dos
pinos de estilo (para não cair em cima deles), e fica "aprox": true.

Uso: python agente/mapa_pontos.py
"""
import datetime, json, math, re, sys, unicodedata
from collections import Counter
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
from estilo_posicoes import BAIRROS  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
CURADORIA = RAIZ / 'dados/mapa-pontos-curadoria.json'
SAIDA = RAIZ / 'src/data/mapa-pontos.json'
ESTILO_POS = RAIZ / 'dados/estilo-posicoes.json'
CONTEUDO = RAIZ / 'src/content'

LARGURA, ALTURA = 2609, 3645
PASSO = 26  # mesmo passo da espiral de estilo_posicoes.py

# Lugares medidos no pôster (centro do rótulo, ou do lugar quando não há rótulo). Todos aproximados.
LUGARES = {
    # Vice-Dale County
    'Bayside': (1918, 1715), 'Leaf Links': (2075, 1507), 'Washington Island': (2230, 1565),
    'Penmarch Isle': (2142, 1602), 'Rialto Islands': (2052, 1697), 'Catalan Island': (2000, 1753),
    'Vespucci Island': (2075, 1775), 'Salton Memorial Island': (2098, 1812), 'Starfish Island': (2107, 1876),
    'Waxman Island': (2065, 1948), 'Port Vice City': (2162, 2038), 'Dalton Island': (2330, 2187),
    'Tequesta Retreat': (1946, 2177), 'Catalan Key': (1969, 2285), 'Gloriana Key': (2137, 2305), 'Peacock Estates': (1753, 2437),
    'Fleeca Field': (1685, 1773), 'VCIA': (1450, 2100), 'West Vice-Dale County': (1178, 1960),
    'South Vice-Dale': (1635, 2505), 'Boone Speedway': (1440, 2583),
    # Mariana County
    'Big Pine': (1005, 2294), 'Bobcat Key': (822, 2367), 'Grassrivers': (1165, 2448), 'Pelican Valley': (1365, 2715),
    'South Point Airfield': (1455, 2770), 'Shoeless Keys': (1600, 2815), 'Corsair Key': (1797, 2737),
    'Cottonmouth Lake': (1332, 2847), 'Gambit Bay': (1478, 2925), 'Wetman Bay': (1180, 2790),
    'Goose Key': (683, 3155), 'Mile Zero Air Station': (677, 3243), 'Southwind': (820, 3185),
    'Permit Keys': (923, 3142), 'Maroon Key': (1163, 3207), 'Abismo Key': (1163, 3330),
    'Riquezas Keys': (513, 3088), 'Belpoint': (393, 2010),
    # Kelly County
    'Draper Island': (592, 1052), 'Wild Hog Point': (592, 1397), 'Gellhorn Raceway': (743, 1573),
    'Gellhorn': (890, 1620), 'East Port Gellhorn': (900, 1300), 'Emerald Springs': (1190, 1517),
    'Howe Dairy': (1105, 1347), 'Buckskin Swamp': (1248, 1720), 'Manifest Canyon': (994, 1033),
    'Thrillbilly Mud Club': (1250, 1107), 'Leonida State Prison': (1035, 1673), 'Ambrosia Raceway': (1415, 1077), 'Frogswater': (1145, 1220),
    # Leonard County
    'North Leonard County': (1580, 870), 'Little Hardin Island': (2050, 900), 'Lake Leonida': (1606, 1105),
    'Vinewood Beach': (2118, 1187), 'Richard Barebone State Park': (1908, 920), 'Millport': (1750, 785),
    # Lummox County
    'Lummox County': (1300, 670), 'Mount Kalaga': (1297, 770), 'Grayson': (968, 737), 'Moreau': (1348, 538),
    'Bonanza': (1252, 447), 'MacAlister Gold Mine': (1220, 551), 'Lake Tallaloko': (1640, 680),
    'Hyde Island': (1520, 350), 'Frampton Islands': (1680, 463), 'Featherstone Islands': (971, 503),
    'Oldby Island': (2248, 1660),
}

# Ilhas e faixas compridas (Key Lento e a praia de Vice Beach): os pinos vão espalhados ao longo da terra,
# não em espiral, para não cair no mar.
FAIXAS = {
    'Key Lento': ((1360, 3185), (1595, 2955)),
    'Washington Beach': ((2310, 1575), (2330, 1660)),
    'Vice Beach': ((2255, 1730), (2290, 1805)),
    'Ocean Beach': ((2270, 1850), (2300, 2010)),
}

CONDADO = {
    'Vice-Dale County': ['Downtown', 'Little Cuba', 'Salton', 'Rockridge', 'Crosstown', 'Balsero', 'Sahara Arena',
                         'La Perle', 'Stockyard', 'Decor District', 'Tequesta', 'Southside', 'Peacock Bay', 'Hamlet',
                         'Washington Beach', 'Vice Beach', 'Ocean Beach', 'Bayside', 'Leaf Links',
                         'Washington Island', 'Penmarch Isle', 'Rialto Islands', 'Catalan Island', 'Vespucci Island',
                         'Salton Memorial Island', 'Starfish Island', 'Waxman Island', 'Port Vice City', 'Dalton Island',
                         'Tequesta Retreat', 'Catalan Key', 'Gloriana Key', 'Peacock Estates', 'Fleeca Field', 'VCIA',
                         'West Vice-Dale County', 'South Vice-Dale', 'Boone Speedway', 'Oldby Island'],
    'Mariana County': ['Key Lento', 'Bobcat Key', 'Pelican Valley', 'South Point Airfield', 'Shoeless Keys', 'Corsair Key',
                       'Cottonmouth Lake', 'Gambit Bay', 'Wetman Bay', 'Goose Key', 'Mile Zero Air Station', 'Southwind',
                       'Permit Keys', 'Maroon Key', 'Abismo Key', 'Riquezas Keys', 'Belpoint', 'Capri',
                       'Watson Bay', 'Grassrivers', 'Big Pine'],
    'Kelly County': ['Port Gellhorn', 'Ambrosia', 'Draper Island', 'Wild Hog Point', 'Gellhorn Raceway', 'Gellhorn',
                     'East Port Gellhorn', 'Emerald Springs', 'Howe Dairy', 'Buckskin Swamp', 'Manifest Canyon',
                     'Thrillbilly Mud Club', 'Ambrosia Raceway', 'Leonida State Prison', 'Frogswater'],
    'Leonard County': ['Belville', 'Waning Sands', 'North Leonard County', 'Little Hardin Island',
                       'Lake Leonida', 'Vinewood Beach', 'Millport', 'Richard Barebone State Park'],
    'Lummox County': ['Lummox County', 'Mount Kalaga', 'Grayson', 'Moreau', 'Bonanza', 'MacAlister Gold Mine',
                      'Lake Tallaloko', 'Hyde Island', 'Frampton Islands',
                      'Featherstone Islands'],
}
CONDADO_DE = {b: c for c, bs in CONDADO.items() for b in bs}

CATEGORIAS = [
    ('colecionavel', 'Colecionáveis', 'Collectibles', 'Coleccionables'),
    ('easter-egg', 'Easter eggs', 'Easter eggs', 'Easter eggs'),
    ('segredo', 'Segredos e mistérios', 'Secrets and mysteries', 'Secretos y misterios'),
    ('veiculo', 'Veículos', 'Vehicles', 'Vehículos'),
    ('arma', 'Armas', 'Weapons', 'Armas'),
    ('dinheiro', 'Dinheiro', 'Money', 'Dinero'),
    ('atividade', 'Atividades', 'Activities', 'Actividades'),
    ('servico', 'Serviços e receptadores', 'Services and fences', 'Servicios y peristas'),
    ('propriedade', 'Esconderijos e garagens', 'Safehouses and garages', 'Escondites y garajes'),
    ('missao', 'Missões', 'Missions', 'Misiones'),
]
IDS_CAT = {c[0] for c in CATEGORIAS}
LINGUAS = ('pt', 'en', 'es')


def slug(s: str) -> str:
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def frontmatter(arq: Path) -> dict:
    texto = arq.read_text(encoding='utf-8')
    partes = texto.split('---', 2)
    if len(partes) < 3:
        return {}
    try:
        return yaml.safe_load(partes[1]) or {}
    except yaml.YAMLError:
        return {}


def ler_colecao(pasta: str) -> dict:
    """{arquivo: frontmatter} de uma pasta de conteúdo (sem a subpasta exemplos/)."""
    return {a.stem: frontmatter(a) for a in sorted((CONTEUDO / pasta).glob('*.md'))}


def traducoes(pasta: str) -> dict:
    """{arquivo_pt: (arquivo_traduzido, titulo)} pelo campo "pt" do frontmatter."""
    saida = {}
    for nome, fm in ler_colecao(pasta).items():
        if fm.get('pt'):
            saida[fm['pt']] = (nome, fm.get('titulo') or fm.get('nome'))
    return saida


def ancora(bairro: str):
    if bairro in FAIXAS:
        return FAIXAS[bairro]
    return LUGARES.get(bairro) or BAIRROS.get(bairro)


def main() -> None:
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    cur = json.loads(CURADORIA.read_text(encoding='utf-8'))
    dicas = {k: v for k, v in ler_colecao('dicas').items()}
    dicas_en, dicas_es = traducoes('dicas-en'), traducoes('dicas-es')
    verbetes = ler_colecao('enciclopedia')
    verbetes_en = traducoes('enciclopedia-en')

    # quantos pinos de estilo (aproximados) já ocupam a espiral de cada bairro
    ocupado: Counter = Counter()
    if ESTILO_POS.exists():
        for pinos in json.loads(ESTILO_POS.read_text(encoding='utf-8')).values():
            for p in pinos:
                if p.get('aprox') and p.get('bairro'):
                    ocupado[p['bairro']] += 1

    avisos, brutos = [], []
    for chave in sorted(k for k in cur if not k.startswith('_')):
        if chave.startswith('verbete:'):
            arq = chave.split(':', 1)[1]
            fm = verbetes.get(arq)
            if not fm:
                avisos.append(f'{chave}: verbete não existe')
                continue
            if fm.get('status') != 'confirmado':
                avisos.append(f'{chave}: verbete não está confirmado, pontos ignorados')
                continue
            ligacao = {'dica': {l: None for l in LINGUAS}, 'dica_titulo': None,
                       'verbete': {'pt': arq, 'en': verbetes_en.get(arq, (None,))[0]}}
        else:
            fm = dicas.get(chave)
            if not fm:
                avisos.append(f'{chave}: dica não existe')
                continue
            if fm.get('status') != 'confirmado':
                avisos.append(f'{chave}: dica não está confirmada, pontos ignorados')
                continue
            en, es = dicas_en.get(chave, (None, None)), dicas_es.get(chave, (None, None))
            ligacao = {'dica': {'pt': chave, 'en': en[0], 'es': es[0]},
                       'dica_titulo': {'pt': fm.get('titulo'), 'en': en[1], 'es': es[1]},
                       'verbete': None}
        for p in cur[chave]:
            if p.get('categoria') not in IDS_CAT:
                avisos.append(f'{chave}: categoria desconhecida {p.get("categoria")!r}')
                continue
            if not all(p.get('titulo', {}).get(l) and p.get('resumo', {}).get(l) for l in LINGUAS):
                avisos.append(f'{chave}: ponto sem título/resumo nas 3 línguas ({p.get("titulo")})')
                continue
            bairro = p.get('bairro')
            if 'x' not in p and ancora(bairro) is None:
                avisos.append(f'{chave}: bairro sem posição no pôster: {bairro!r} (ponto fora)')
                continue
            brutos.append((chave, p, ligacao))

    # posições: espiral por bairro (continuando a do estilo) ou faixa ao longo da ilha
    total_faixa = Counter(p.get('bairro') for _, p, _ in brutos if 'x' not in p and p.get('bairro') in FAIXAS)
    vez: Counter = Counter()
    ids: set = set()
    pontos = []
    for chave, p, lig in brutos:
        bairro = p.get('bairro')
        if 'x' in p and 'y' in p:
            x, y = p['x'], p['y']
            aprox = p.get('aprox', True)
        elif bairro in FAIXAS:
            (x1, y1), (x2, y2) = FAIXAS[bairro]
            k, n = vez[bairro], total_faixa[bairro]
            vez[bairro] += 1
            t = (k + 0.5) / n
            lado = 10 if k % 2 else -10  # alterna um pouco para cada lado do eixo da ilha
            dx, dy = x2 - x1, y2 - y1
            comp = math.hypot(dx, dy)
            x = x1 + dx * t + lado * (-dy / comp)
            y = y1 + dy * t + lado * (dx / comp)
            aprox = True
        else:
            k = ocupado[bairro] + vez[bairro]
            vez[bairro] += 1
            r, a = PASSO * math.sqrt(k), k * 2.39996
            bx, by = ancora(bairro)
            x, y = bx + r * math.cos(a), by + r * math.sin(a)
            aprox = True
        x = min(max(round(x), 0), LARGURA - 1)
        y = min(max(round(y), 0), ALTURA - 1)
        base = p.get('id') or slug(p['titulo']['pt'])
        ident, n = base, 2
        while ident in ids:
            ident, n = f'{base}-{n}', n + 1
        ids.add(ident)
        ponto = {
            'id': ident, 'categoria': p['categoria'],
            'titulo': {l: p['titulo'][l] for l in LINGUAS},
            'resumo': {l: p['resumo'][l] for l in LINGUAS},
            'bairro': bairro, 'condado': CONDADO_DE.get(bairro),
            'x': x, 'y': y, 'aprox': bool(aprox),
            'dica': lig['dica'],
        }
        if lig['dica_titulo']:
            ponto['dica_titulo'] = lig['dica_titulo']
        if lig['verbete']:
            ponto['verbete'] = lig['verbete']
        ponto['status'] = 'confirmado'
        pontos.append(ponto)

    ordem = {c[0]: i for i, c in enumerate(CATEGORIAS)}
    pontos.sort(key=lambda q: (ordem[q['categoria']], q['titulo']['pt']))
    saida = {
        'atualizado': datetime.date.today().isoformat(),
        'categorias': [{'id': c[0], 'nome': {'pt': c[1], 'en': c[2], 'es': c[3]}} for c in CATEGORIAS],
        'pontos': pontos,
    }
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')

    print(f'{len(pontos)} pontos gravados em {SAIDA.relative_to(RAIZ)}')
    por_cat = Counter(q['categoria'] for q in pontos)
    for c in CATEGORIAS:
        print(f'  {c[0]:13} {por_cat[c[0]]}')
    confirmadas = {k for k, fm in dicas.items() if fm.get('status') == 'confirmado'}
    com_ponto = {q['dica']['pt'] for q in pontos if q['dica']['pt']}
    revistas = set(cur.get('_sem_ponto', {}))
    sem = sorted(confirmadas - com_ponto - revistas)
    print(f'Dicas confirmadas sem ponto: {len(confirmadas - com_ponto)} '
          f'({len(confirmadas - com_ponto) - len(sem)} já anotadas em _sem_ponto)')
    if sem:
        print('Ainda não lidas para o mapa (acrescente na curadoria ou em _sem_ponto):')
        for s in sem:
            print('  -', s)
    for a in avisos:
        print('AVISO:', a)


if __name__ == '__main__':
    main()
