"""Recorta o mapa oficial de Leonida (Rockstar, 19/11/2026) em ladrilhos para o Leaflet.

Uso: python agente/mapa_tiles.py <imagem.jpg>
Saída: public/mapa/leonida/{z}/{x}/{y}.webp  (z de 0 a 4, ladrilho de 256 px)
A borda branca e a moldura do pôster são cortadas (CORTE). O miolo é centralizado num quadrado
de 4096 px. As posições das lojas são guardadas em pixels do miolo cortado (2609 x 3645),
e o navegador soma o deslocamento impresso no fim (MAPA_DESLOC em MapaLojas.astro).
"""
import sys, shutil
from pathlib import Path
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / 'public' / 'mapa' / 'leonida'
LADO, TAM, ZMAX = 4096, 256, 4
CORTE = (98, 98, 2707, 3743)  # dentro da moldura escura do pôster

def main(arq: str) -> None:
    im = Image.open(arq).convert('RGB').crop(CORTE)
    w, h = im.size
    cor = im.getpixel((20, h // 2))  # azul do mar, perto da borda
    base = Image.new('RGB', (LADO, LADO), cor)
    ox, oy = (LADO - w) // 2, (LADO - h) // 2
    base.paste(im, (ox, oy))
    if SAIDA.exists():
        shutil.rmtree(SAIDA)
    total = 0
    for z in range(ZMAX + 1):
        lado = TAM * 2 ** z
        img = base if lado == LADO else base.resize((lado, lado), Image.LANCZOS)
        n = 2 ** z
        for x in range(n):
            for y in range(n):
                pasta = SAIDA / str(z) / str(x)
                pasta.mkdir(parents=True, exist_ok=True)
                img.crop((x * TAM, y * TAM, (x + 1) * TAM, (y + 1) * TAM)).save(pasta / f'{y}.webp', 'WEBP', quality=78, method=6)
                total += 1
    print(f'{total} ladrilhos; deslocamento x={ox} y={oy}; cor do mar={cor}')

if __name__ == '__main__':
    main(sys.argv[1])
