"""Gera dados/estilo-posicoes.json: um pino por endereço de loja no mapa de Leonida.

Enquanto o ponto exato de cada loja não é conferido em vídeo, o pino vai no rótulo do bairro
(medido no pôster oficial, em pixels do miolo cortado 2609 x 3645), espalhado em espiral para
não empilhar, e marcado "aprox": true (o mapa avisa "posição aproximada").
Pinos já conferidos (sem "aprox") ficam como estão.
Uso: python agente/estilo_posicoes.py  (depois rode agente/estilo_montar.py)
"""
import json, math, re, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ARQ = RAIZ / 'dados/estilo-posicoes.json'

# centro do rótulo de cada bairro no pôster (x, y)
BAIRROS = {
    'Downtown': (1870, 1955), 'Little Cuba': (1755, 1950), 'Salton': (1645, 1978), 'Rockridge': (1732, 1813),
    'Crosstown': (1860, 1810), 'Balsero': (1545, 1822), 'Sahara Arena': (1925, 1882), 'La Perle': (1810, 1685),
    'Stockyard': (1932, 1630), 'Decor District': (1945, 1565), 'Tequesta': (1790, 2188), 'Southside': (1653, 2397),
    'Peacock Bay': (1767, 2358), 'Hamlet': (1475, 2537), 'Watson Bay': (1113, 2603), 'Big Pine': (1005, 2292),
    'Key Lento': (1497, 3100), 'Washington Beach': (2328, 1610), 'Vice Beach': (2290, 1780), 'Ocean Beach': (2320, 1908),
    'Waning Sands': (1976, 1140), 'Ambrosia': (1458, 1273), 'Belville': (1747, 1424), 'Port Gellhorn': (760, 1268),
    'Capri': (703, 1922),
}

def slug(s: str) -> str:
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def main() -> None:
    lojas = json.loads((RAIZ / 'agente/trabalho/lojas/lojas.json').read_text(encoding='utf-8'))['lojas']
    antigo = json.loads(ARQ.read_text(encoding='utf-8')) if ARQ.exists() else {}
    vez: dict[str, int] = {}
    saida, sem = {}, set()
    for l in sorted(lojas, key=lambda x: x['nome']):
        ident = slug(l['nome'])
        conferidos = [p for p in antigo.get(ident, []) if not p.get('aprox')]
        feitos = {p.get('bairro') for p in conferidos}
        pos = list(conferidos)
        for b in l.get('bairros', []):
            if b in feitos:
                continue
            if b not in BAIRROS:
                sem.add(b)
                continue
            k = vez.get(b, 0)
            vez[b] = k + 1
            # espiral de ângulo áureo: 1º pino no rótulo, os outros em volta
            r = 26 * math.sqrt(k)
            a = k * 2.39996
            x, y = BAIRROS[b]
            pos.append({'x': round(x + r * math.cos(a)), 'y': round(y + r * math.sin(a)), 'bairro': b, 'aprox': True})
        if pos:
            saida[ident] = pos
    ARQ.write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{sum(len(v) for v in saida.values())} pinos em {len(saida)} lojas')
    if sem:
        print('Bairros sem posição no pôster:', ', '.join(sorted(sem)))

if __name__ == '__main__':
    main()
