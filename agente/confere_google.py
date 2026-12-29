"""Confere, no site montado, se o corte do Google ficou certo: etiquetas, mapa do site e versões de língua."""
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor

from comum import RAIZ, utf8

utf8()
D = RAIZ / "dist"
FICA = set(json.loads((RAIZ / "dados" / "google-fica.json").read_text(encoding="utf-8"))["paginas"])
SITE = "https://macetesgta6.com.br"


def le(a):
    h = a.read_text(encoding="utf-8")[:14000]
    rel = a.parent.relative_to(D).as_posix()
    p = "/" if rel == "." else f"/{rel}/"
    return p, len(re.findall(r'name="googlebot" content="noindex, follow"', h)), 'name="robots" content="noindex' in h, re.findall(r'hreflang="[^"]+" href="' + SITE + r'([^"]+)"', h), "pagead2.googlesyndication.com" in h


with ThreadPoolExecutor(8) as ex:
    P = {p: r for p, *r in ex.map(le, D.rglob("index.html"))}
erros = [f"liberada que não existe: {p}" for p in FICA - set(P)]
for p, (g, fora, alt, _) in P.items():
    if fora and p in FICA:
        erros.append(f"liberada com noindex geral: {p}")
    if not fora and "/embed/" not in p and (g == 1) == (p in FICA):
        erros.append(f"etiqueta errada: {p} ({g})")
    if p in FICA and p not in alt:
        erros.append(f"sem versão de língua para si mesma: {p}")
    erros += [f"{p} anuncia versão fora do Google: {a}" for a in alt if a not in FICA]
    erros += [f"{p} anuncia {a}, que não anuncia de volta" for a in alt if a in P and p not in P[a][2]]
mapa = set()
for a in D.glob("sitemap-*-0.xml"):
    mapa |= {u.replace(SITE, "") for u in re.findall(r"<loc>([^<]+)</loc>", a.read_text(encoding="utf-8")) if not u.endswith((".webp", ".jpg"))}
erros += [f"no mapa sem liberação: {u}" for u in mapa - FICA] + [f"liberada fora do mapa: {u}" for u in FICA - mapa]
print(f"{len(P)} páginas; {len(FICA)} liberadas; {sum(1 for r in P.values() if r[0])} fora só do Google; {sum(1 for r in P.values() if r[1])} fora de todos; {len(mapa)} no mapa; {sum(1 for r in P.values() if r[3])} com AdSense")
print(f"{len(erros)} erros", *erros[:15], sep="\n")
sys.exit(1 if erros else 0)
