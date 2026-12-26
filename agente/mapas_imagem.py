"""Mapas em imagem para baixar: um por assunto, com os pontos numerados.

Uso: python agente/mapas_imagem.py      (rodar depois de agente/mapa_pontos.py)
Saída: public/img/mapas/<assunto>.jpg (2609 x 3645), <assunto>-p.webp (900 de largura, prévia)
e src/data/mapas-imagem.json (a ordem dos números). A legenda sai em src/views/MapasImagem.astro.
Só entra ponto confirmado. Mapa: Rockstar Games.
"""
import hashlib, json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from mini_mapas import base, BORDA, DX, DY, W, H

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / 'public/img/mapas'
INDICE = RAIZ / 'src/data/mapas-imagem.json'
VERSAO = '6'
CONDADOS = ['Lummox County', 'Kelly County', 'Leonard County', 'Vice-Dale County', 'Mariana County']
CORES = {'easter-egg': (255, 62, 150), 'segredo': (150, 84, 255), 'veiculo': (0, 150, 190), 'arma': (214, 48, 49),
         'colecionavel': (214, 110, 0), 'atividade': (0, 140, 90), 'servico': (40, 90, 220), 'propriedade': (120, 90, 40)}


def poster():
    """O pôster sem a margem: base() traz BORDA pixels de mar em volta do quadrado de 4096."""
    x, y = DX + BORDA, DY + BORDA
    im = base().crop((x, y, x + W, y + H))
    r, g, b = im.getpixel((W // 2, H // 3))   # meio de Leonida: se for mar, o corte saiu do lugar
    assert not (b > 180 and r < 60), 'o recorte do pôster saiu do lugar'
    return im


def afasta(ps, dist=37, voltas=220):
    """Empurra os números que ficariam um em cima do outro; cada um fica perto do lugar de origem."""
    q = [[p['x'], p['y']] for p in ps]
    for _ in range(voltas):
        mexeu = False
        for i in range(len(q)):
            for j in range(i):
                dx, dy = q[i][0] - q[j][0], q[i][1] - q[j][1]
                d = (dx * dx + dy * dy) ** .5
                if d < dist:
                    if d < .01:
                        dx, dy, d = 1.0, .3 * (i - j), 1.04
                    f = (dist - d) / d / 2
                    q[i][0] += dx * f; q[i][1] += dy * f; q[j][0] -= dx * f; q[j][1] -= dy * f
                    mexeu = True
        if not mexeu:
            break
    return [(min(max(x, 22), W - 22), min(max(y, 22), H - 22)) for x, y in q]


def numera(im, lugares, escala, r, cor):
    d = ImageDraw.Draw(im)
    fonte = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', round(r * 1.18))
    for n, (x, y) in enumerate(lugares, 1):
        x, y = x * escala, y * escala
        d.ellipse([x - r - 4, y - r - 4, x + r + 4, y + r + 4], fill=(255, 255, 255))
        d.ellipse([x - r, y - r, x + r, y + r], fill=cor)
        d.text((x, y), str(n), font=fonte, fill=(255, 255, 255), anchor='mm')
    return im


def main():
    todos = [p for p in json.loads((RAIZ / 'src/data/mapa-pontos.json').read_text(encoding='utf-8'))['pontos'] if p['status'] == 'confirmado']
    antes = json.loads(INDICE.read_text(encoding='utf-8')) if INDICE.exists() else {}
    SAIDA.mkdir(parents=True, exist_ok=True)
    mapa, saida, feitos = None, {}, 0
    rodape = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 30)
    for cat, cor in CORES.items():
        ps = sorted((p for p in todos if p['categoria'] == cat), key=lambda p: (CONDADOS.index(p['condado']) if p['condado'] in CONDADOS else 9, p['bairro'], p['y'], p['id']))
        marca = hashlib.md5((VERSAO + repr([(p['id'], p['x'], p['y']) for p in ps])).encode()).hexdigest()[:8]
        arq = SAIDA / f'{cat}.jpg'
        if not arq.exists() or antes.get(cat, {}).get('marca') != marca:
            mapa = mapa or poster()
            im = numera(mapa.resize((W * 2, H * 2), Image.LANCZOS), afasta(ps), 2, 34, cor)
            im = im.resize((W, H), Image.LANCZOS)
            d = ImageDraw.Draw(im)
            t = 'Map: Rockstar Games  |  macetesgta6.com.br'
            l = d.textlength(t, font=rodape)
            d.rounded_rectangle([W - l - 60, H - 74, W - 20, H - 20], 12, fill=(13, 9, 22))
            d.text((W - 40 - l, H - 47), t, font=rodape, fill=(255, 255, 255), anchor='lm')
            im.save(arq, 'JPEG', quality=84, optimize=True, progressive=True)
            e = 1800 / W   # prévia: desenha no dobro, com números maiores para ler na tela
            pv = numera(mapa.resize((1800, round(1800 * H / W)), Image.LANCZOS), afasta(ps, 64), e, 21, cor)
            pv.resize((900, round(900 * H / W)), Image.LANCZOS).save(SAIDA / f'{cat}-p.webp', 'WEBP', quality=80, method=6)
            feitos += 1
        saida[cat] = {'marca': marca, 'mb': round(arq.stat().st_size / 1048576, 1), 'pontos': [p['id'] for p in ps]}
    fundo = SAIDA / 'fundo.webp'   # mapa limpo, sem números: usado pelo planejador de rota (src/views/Rota.astro)
    if not fundo.exists():
        mapa = mapa or poster()
        mapa.resize((1600, round(1600 * H / W)), Image.LANCZOS).save(fundo, 'WEBP', quality=72, method=6)
    INDICE.write_text(json.dumps(saida, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    print({c: (len(v['pontos']), v['mb']) for c, v in saida.items()}, feitos, 'refeitos')


if __name__ == '__main__':
    main()
