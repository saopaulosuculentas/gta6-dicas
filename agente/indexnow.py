"""Avisa os buscadores que usam IndexNow (Bing, Yandex, Seznam, Naver e outros) sobre páginas novas ou atualizadas.

Roda sozinho no fim do publicar.ps1. Manda só o que mudou nas últimas 24 horas, mais a capa e as seções.
O Google não usa IndexNow; para ele vale o mapa do site (sitemap) com as datas de atualização.

Uso:  python agente/indexnow.py            (só o que mudou em 24 horas)
      python agente/indexnow.py --tudo     (o site inteiro, para o Bing e o ChatGPT; usar raramente)
"""
import datetime
import json
import re
import sys
import urllib.request

import yaml

from comum import BRT, DICAS, RAIZ, utf8

CHAVE = "d7b993ead37d2a176722060213d5f832"


def endereco_base():
    cfg = (RAIZ / "site.config.mjs").read_text(encoding="utf-8")
    dominio = re.search(r"^\s*dominio:\s*'([^']*)'", cfg, re.M)
    if dominio and dominio.group(1):
        return dominio.group(1).rstrip("/")
    site = re.search(r"site:\s*'([^']+)'", cfg).group(1)
    base = re.search(r"base:\s*'([^']+)'", cfg).group(1)
    return site.rstrip("/") + base.rstrip("/")


def tudo(base):
    """Todas as páginas do site montado, menos as de conta e as que ninguém pode indexar."""
    urls = []
    for arq in (RAIZ / "dist").rglob("index.html"):
        if 'name="robots" content="noindex' in arq.read_text(encoding="utf-8")[:8000]:
            continue
        rel = arq.parent.relative_to(RAIZ / "dist").as_posix()
        urls.append(f"{base}/" if rel == "." else f"{base}/{rel}/")
    return urls


def main():
    utf8()
    base = endereco_base()
    limite = datetime.datetime.now(BRT) - datetime.timedelta(hours=24)
    urls, categorias = [f"{base}/", f"{base}/novidades/"], set()
    for arq in DICAS.glob("*.md"):
        cab = yaml.safe_load(arq.read_text(encoding="utf-8").split("---", 2)[1])
        data = cab.get("atualizado_em")
        data = data if isinstance(data, datetime.datetime) else datetime.datetime.fromisoformat(str(data))
        if data.tzinfo is None:
            data = data.replace(tzinfo=BRT)
        if data >= limite:
            urls.append(f"{base}/dica/{arq.stem}/")
            categorias.add(cab.get("categoria"))
    urls += [f"{base}/{c}/" for c in sorted(categorias)]
    # versão em inglês
    cat_en = {"codigos": "cheats", "easter-eggs": "easter-eggs", "segredos-e-locais": "secrets-and-locations",
              "dinheiro": "money", "dicas": "tips", "guias": "guides"}
    pasta_en = RAIZ / "src" / "content" / "dicas-en"
    cats_en = set()
    for arq in pasta_en.glob("*.md"):
        cab = yaml.safe_load(arq.read_text(encoding="utf-8").split("---", 2)[1])
        data = cab.get("atualizado_em")
        data = data if isinstance(data, datetime.datetime) else datetime.datetime.fromisoformat(str(data))
        if data.tzinfo is None:
            data = data.replace(tzinfo=BRT)
        if data >= limite:
            urls.append(f"{base}/en/tip/{arq.stem}/")
            cats_en.add(cat_en.get(cab.get("categoria"), ""))
    if cats_en:
        urls += [f"{base}/en/", f"{base}/en/news/"] + [f"{base}/en/{c}/" for c in sorted(cats_en) if c]
    # notícias e rumores, nas três línguas
    for pasta, rota in (("noticias", "noticias-e-rumores"), ("noticias-en", "en/news-and-rumors"), ("noticias-es", "es/noticias-y-rumores")):
        novas = []
        for arq in (RAIZ / "src" / "content" / pasta).glob("*.md"):
            cab = yaml.safe_load(arq.read_text(encoding="utf-8").split("---", 2)[1])
            data = cab.get("atualizado_em")
            data = data if isinstance(data, datetime.datetime) else datetime.datetime.fromisoformat(str(data))
            if (data if data.tzinfo else data.replace(tzinfo=BRT)) >= limite:
                novas.append(f"{base}/{rota}/{arq.stem}/")
        if novas:
            urls += [f"{base}/{rota}/"] + novas
    if "--tudo" in sys.argv:
        urls = tudo(base)
    if "--teste" in sys.argv:
        print(len(urls), "endereços, sem enviar", urls[:3])
        return
    host = re.sub(r"^https?://", "", base).split("/")[0]
    corpo = {"host": host, "key": CHAVE, "keyLocation": f"{base}/{CHAVE}.txt", "urlList": urls}
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=json.dumps(corpo).encode("utf-8"),
                                 headers={"Content-Type": "application/json; charset=utf-8"}, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            print(f"IndexNow: {len(urls)} endereços avisados (resposta {r.status})")
    except Exception as e:
        print(f"IndexNow: não consegui avisar agora ({e}); o mapa do site continua valendo")


if __name__ == "__main__":
    main()
