"""Tira um quadro do jogo para cada peça de roupa, no minuto do vídeo que é a fonte dela.

Uso:  python agente/fotos_pecas.py            (só as peças que ainda não têm quadro)
      python agente/fotos_pecas.py --refaz    (todas de novo)
Sai:  agente/quadros/pecas/<id>.jpg  para conferência (folhas de contato em agente/quadros/pecas/_folha_NN.jpg)
Depois de conferir (sem rosto, câmera, logo ou marca d'água), rode  python agente/fotos_pecas.py --aprova
que grava public/img/roupas/<id>.webp e dados/estilo-fotos.json (crédito: canal, link, minuto).
Recorte por vídeo em CORTE (x, y, largura, altura em fração do quadro) para tirar sobreposições.
"""
import argparse
import json
import re
import subprocess
import unicodedata
from pathlib import Path

from comum import QUADROS, RAIZ, segundos, utf8, ytdlp

ESTILO = RAIZ / 'src/data/estilo.json'
SAIDA = QUADROS / 'pecas'
FOTOS = RAIZ / 'public/img/roupas'
REG = RAIZ / 'dados/estilo-fotos.json'
# recorte por vídeo (fração): ajustado depois de ver as folhas de contato
CORTE: dict[str, tuple[float, float, float, float]] = {}
# quadros recusados na conferência (id da peça): não vão para o site
RECUSADOS: set[str] = {
    'slim-second-hand-cargos-earthy-digital-camo-jason',  # quadro de vitrine com fuzil, a calça quase não aparece
    'regular-fit-jeans-dark-faded-black-jason',  # cena de tiro, a calça não aparece
    'lightweight-tactical-boots-gray-jason',  # a bota não aparece no quadro
}
# conferência de 07/12: marca d'água embaixo (Arekkz Gaming, LaazaGaming) e logo em cima (Mr Lawrence).
# Na aprovação toda foto perde a faixa de cima e a de baixo (fração da altura).
FAIXA_CIMA, FAIXA_BAIXO = 0.12, 0.13
# deslocamento em segundos quando o quadro do minuto exato não mostra a peça
AJUSTE: dict[str, int] = {}


def fonte(p):
    return next((f for f in p['fontes'] if f.get('tipo') == 'youtube' and f.get('minuto')), None)


def palavras(t):
    return re.findall(r"[a-z0-9]+", unicodedata.normalize('NFKD', t.lower()).encode('ascii', 'ignore').decode())


def casa(nome, texto):
    """Nota de 0 a 1: quanto do nome da peça (fora a cor entre parênteses) aparece no texto lido do quadro.
    A cor, quando aparece também, soma um pouco (escolhe o quadro da variação certa)."""
    base = palavras(re.sub(r'\(.*?\)', ' ', nome))
    cor = palavras(' '.join(re.findall(r'\((.*?)\)', nome)))
    if not base:
        return 0.0
    lidas = set(palavras(texto))
    n = sum(w in lidas for w in base) / len(base)
    if cor:
        n += 0.1 * sum(w in lidas for w in cor) / len(cor)
    return n


def vid(url):
    return url.split('v=')[-1][:11]


def tira(stream, seg, destino, corte=None):
    vf = 'scale=1280:-2'
    if corte:
        x, y, w, h = corte
        vf = f'crop=iw*{w}:ih*{h}:iw*{x}:ih*{y},' + vf
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(seg), '-i', stream, '-frames:v', '1',
                        '-vf', vf, '-q:v', '3', str(destino)], capture_output=True, text=True, timeout=120)
    return r.returncode == 0 and destino.exists()


def folhas(ids):
    """Folhas de contato 4x3 com o id escrito, para conferir de olho."""
    arqs = [SAIDA / f'{i}.jpg' for i in ids if (SAIDA / f'{i}.jpg').exists()]
    for n in range(0, len(arqs), 12):
        lote = arqs[n:n + 12]
        lista = SAIDA / '_lista.txt'
        ent = []
        for a in lote:
            ent += ['-i', str(a)]
        filtros = ''.join(f'[{k}:v]scale=480:270,drawtext=text=\'{k}\':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black[v{k}];' for k in range(len(lote)))
        while len(lote) < 12:
            filtros += f'color=black:480x270[v{len(lote)}];'
            lote.append(None)
        lay = '|'.join(f'{(k % 4) * 480}_{(k // 4) * 270}' for k in range(12))
        filtros += ''.join(f'[v{k}]' for k in range(12)) + f'xstack=inputs=12:layout={lay}'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ent, '-filter_complex', filtros, '-frames:v', '1',
                        str(SAIDA / f'_folha_{n // 12:02d}.jpg')], check=False)
        (SAIDA / f'_folha_{n // 12:02d}.txt').write_text('\n'.join(f'{k}: {a.stem}' for k, a in enumerate(arqs[n:n + 12])), encoding='utf-8')
        lista.unlink(missing_ok=True)


def main():
    utf8()
    ap = argparse.ArgumentParser()
    ap.add_argument('--refaz', action='store_true')
    ap.add_argument('--aprova', action='store_true')
    ap.add_argument('--so', help='só estes ids (vírgula)')
    a = ap.parse_args()
    pecas = json.loads(ESTILO.read_text(encoding='utf-8'))['pecas']
    SAIDA.mkdir(parents=True, exist_ok=True)
    so = set(a.so.split(',')) if a.so else None

    if a.aprova:
        FOTOS.mkdir(parents=True, exist_ok=True)
        reg = {}
        for p in pecas:
            f = fonte(p)
            src = SAIDA / f"{p['id']}.jpg"
            if not f or p['id'] in RECUSADOS or not src.exists():
                (FOTOS / f"{p['id']}.webp").unlink(missing_ok=True)
                continue
            dst = FOTOS / f"{p['id']}.webp"
            corte = f'crop=iw:ih*{1 - FAIXA_CIMA - FAIXA_BAIXO:.2f}:0:ih*{FAIXA_CIMA},scale=640:-2'
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(src), '-vf', corte, '-q:v', '72', str(dst)], check=True)
            reg[p['id']] = {'img': f"/img/roupas/{p['id']}.webp", 'canal': f['canal'], 'url': f['url'], 'minuto': f['minuto']}
        REG.write_text(json.dumps(reg, ensure_ascii=False, indent=1), encoding='utf-8')
        print(f'{len(reg)} fotos aprovadas em public/img/roupas/ e dados/estilo-fotos.json')
        return

    # cada momento (vídeo + minuto) vira uma janela de quadros (-4 s a +24 s, um a cada 2 s); a leitura de texto (OCR)
    # acha em qual quadro o nome da peça aparece escrito no menu da loja. Sem nome legível, a peça fica sem foto.
    from rapidocr_onnxruntime import RapidOCR
    ocr = RapidOCR()
    por_momento: dict[tuple[str, int], list] = {}
    for p in pecas:
        f = fonte(p)
        if not f or (so and p['id'] not in so):
            continue
        if not a.refaz and not so and (SAIDA / f"{p['id']}.jpg").exists():
            continue
        por_momento.setdefault((vid(f['url']), segundos(f['minuto']) + AJUSTE.get(p['id'], 0)), []).append(p)
    streams: dict[str, str | None] = {}
    feitos, sem = [], []
    for (v, seg), itens in sorted(por_momento.items()):
        if v not in streams:
            cod, out, err = ytdlp(['-f', 'bv*[height<=720][ext=mp4]/bv*[height<=720]/b[height<=720]/b', '-g', '--no-playlist',
                                   f'https://www.youtube.com/watch?v={v}'], timeout=180)
            streams[v] = out.strip().splitlines()[0] if cod == 0 and out.strip() else None
            if not streams[v]:
                print(f'PULEI {v}: {err.strip()[-200:]}')
        if not streams[v]:
            continue
        jan = SAIDA / '_janela' / f'{v}_{seg}'
        cache = jan / 'ocr.json'
        if not cache.exists():
            jan.mkdir(parents=True, exist_ok=True)
            vf = 'fps=1/2,scale=1280:-2'
            if CORTE.get(v):
                x, y, w, h = CORTE[v]
                vf = f'crop=iw*{w}:ih*{h}:iw*{x}:ih*{y},' + vf
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(max(0, seg - 4)), '-t', '28', '-i', streams[v],
                            '-vf', vf, '-q:v', '3', str(jan / '%02d.jpg')], timeout=300)
            textos = {}
            for q in sorted(jan.glob('*.jpg')):
                r, _ = ocr(str(q))
                textos[q.name] = ' '.join(t[1] for t in (r or []))
            cache.write_text(json.dumps(textos, ensure_ascii=False), encoding='utf-8')
        textos = json.loads(cache.read_text(encoding='utf-8'))
        for p in itens:
            nota, melhor = 0.0, None
            for nome_q, txt in textos.items():
                n = casa(p['nome'], txt)
                if n > nota:
                    nota, melhor = n, nome_q
            if melhor and nota >= 0.75:
                (SAIDA / f"{p['id']}.jpg").write_bytes((jan / melhor).read_bytes())
                feitos.append(p['id'])
                print(f"ok   {nota:.2f} {v} {seg} {p['id']} <- {melhor}")
            else:
                (SAIDA / f"{p['id']}.jpg").unlink(missing_ok=True)
                sem.append(p['id'])
                print(f"SEM  {nota:.2f} {v} {seg} {p['id']}")
    print(f'{len(feitos)} com foto, {len(sem)} sem nome legível')
    todos = [p['id'] for p in pecas if fonte(p)]
    folhas(todos)
    print(f'{len(feitos)} quadros novos; folhas de contato em {SAIDA}')


if __name__ == '__main__':
    main()
