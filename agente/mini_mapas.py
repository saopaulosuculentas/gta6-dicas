"""Mini mapa de cada guia que tem lugar marcado em src/data/mapa-pontos.json.

Uso: python agente/mini_mapas.py [slug ...]   (sem slug: refaz os que mudaram)
Saída: public/img/mini-mapa/<slug em português>.webp (960 x 540) e src/data/mini-mapas.json,
que diz a ordem dos pontos (os números dos alfinetes). A legenda sai em src/components/MiniMapa.astro.
Rodar depois de agente/mapa_pontos.py. Mapa: Rockstar Games.
"""
import hashlib, json, sys
from collections import OrderedDict
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
LADRILHOS = RAIZ / 'public/mapa/leonida/4'
SAIDA = RAIZ / 'public/img/mini-mapa'
INDICE = RAIZ / 'src/data/mini-mapas.json'
DX, DY, W, H = 743, 225, 2609, 3645   # miolo do pôster dentro do quadrado de 4096
LARG, ALT = 960, 540
PERTO = 760      # largura mínima do recorte: mais perto que isso o mapa perde os nomes em volta
TOPO = 62        # altura do alfinete no mini mapa, em pixels, com folga
BORDA = 1800     # mar em volta do quadrado, para o recorte que passa da borda
MAX_NUM = 12     # até aqui os alfinetes levam número
VERSAO = '1'
# Guia que reúne lugares de outros guias: slug -> guias cujos pontos entram antes dos dele.
JUNTA = {
    'gangue-kx-kolt-associates-esconderijos-senhas-gta-6': [
        'senha-cofre-boliche-gta-6', 'senha-cofre-motel-la-cascara-gta-6', 'senha-cofre-brooks-boatworks-gta-6'],
}
ROSA, TINTA, BRANCO = (255, 62, 150), (13, 9, 22), (255, 255, 255)


def base() -> Image.Image:
    im = Image.new('RGB', (4096, 4096))
    for x in range(16):
        for y in range(16):
            im.paste(Image.open(LADRILHOS / str(x) / f'{y}.webp').convert('RGB'), (x * 256, y * 256))
    fora = Image.new('RGB', (4096 + 2 * BORDA,) * 2, im.getpixel((5, 5)))
    fora.paste(im, (BORDA, BORDA))
    return fora


def recorte(pts):
    xs, ys = [p['x'] + DX for p in pts], [p['y'] + DY for p in pts]
    larg = max(PERTO, (max(xs) - min(xs)) * 1.3 + 160, ((max(ys) - min(ys)) * 1.3 + 160) * LARG / ALT)
    larg = min(larg, 4096)
    alt = larg * ALT / LARG
    cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    x0 = min(max(cx - larg / 2, 0), 4096 - larg)
    y0 = min(max(cy - alt / 2, 0), 4096 - alt)
    # O alfinete tem uns 60 px acima do ponto: se o de cima sairia cortado, sobe o recorte ou abre o mapa.
    if min(ys) - TOPO / ALT * alt < y0:
        alt = max(alt, (max(ys) - min(ys)) / (1 - (TOPO + 12) / ALT))
        larg = alt * LARG / ALT
        x0 = min(max(cx - larg / 2, 0), 4096 - larg) if larg <= 4096 else 2048 - larg / 2
        y0 = min(ys) - TOPO / ALT * alt
    return x0, y0, larg, alt


def desenha(mapa, pts):
    x0, y0, larg, alt = recorte(pts)
    e = 2  # desenha no dobro e reduz, para o alfinete sair liso
    im = mapa.resize((LARG * e, ALT * e), Image.LANCZOS, 
                     box=(x0 + BORDA, y0 + BORDA, x0 + BORDA + larg, y0 + BORDA + alt))
    d = ImageDraw.Draw(im)
    fonte = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 21 * e)
    numera = 1 < len(pts) <= MAX_NUM
    r = (17 if len(pts) <= MAX_NUM else 11) * e
    ordem = sorted(enumerate(pts, 1), key=lambda t: t[1]['y'])
    for n, p in ordem:
        px, py = (p['x'] + DX - x0) / larg * LARG * e, (p['y'] + DY - y0) / alt * ALT * e
        topo = py - r * 2.1
        d.polygon([(px - r * .8, topo + r * .55), (px + r * .8, topo + r * .55), (px, py)], fill=TINTA)
        d.ellipse([px - r - 3 * e, topo - r - 3 * e, px + r + 3 * e, topo + r + 3 * e], fill=TINTA)
        d.ellipse([px - r, topo - r, px + r, topo + r], fill=ROSA)
        if numera:
            d.text((px, topo), str(n), font=fonte, fill=BRANCO, anchor='mm')
        else:
            d.ellipse([px - r * .38, topo - r * .38, px + r * .38, topo + r * .38], fill=BRANCO)
    return im.resize((LARG, ALT), Image.LANCZOS)


def main(so):
    pontos = json.loads((RAIZ / 'src/data/mapa-pontos.json').read_text(encoding='utf-8'))['pontos']
    grupos = OrderedDict()
    for p in pontos:
        if p['status'] != 'confirmado':
            continue
        if p['dica'].get('pt'):
            grupos.setdefault(p['dica']['pt'], []).append(p)
        v = (p.get('verbete') or {}).get('pt')
        if v:
            grupos.setdefault(f'v-{v}', []).append(p)
    for slug, outros in JUNTA.items():
        if slug in grupos:
            grupos[slug] = [p for o in outros for p in grupos.get(o, [])] + grupos[slug]
    antes = json.loads(INDICE.read_text(encoding='utf-8')) if INDICE.exists() else {}
    SAIDA.mkdir(parents=True, exist_ok=True)
    mapa, saida, feitos = None, {}, 0
    for slug, pts in sorted(grupos.items()):
        marca = hashlib.md5((VERSAO + repr([(p['id'], p['x'], p['y']) for p in pts])).encode()).hexdigest()[:8]
        arq = SAIDA / f'{slug}.webp'
        if slug in so or not arq.exists() or antes.get(slug, {}).get('marca') != marca:
            mapa = mapa or base()
            desenha(mapa, pts).save(arq, 'WEBP', quality=80, method=6)
            feitos += 1
        saida[slug] = {'marca': marca, 'pontos': [p['id'] for p in pts]}
    for arq in SAIDA.glob('*.webp'):
        if arq.stem not in saida:
            arq.unlink()
    INDICE.write_text(json.dumps(saida, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    print(f'{len(saida)} mini mapas, {feitos} refeitos agora')


if __name__ == '__main__':
    main(set(sys.argv[1:]))
