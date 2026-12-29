"""Monta dados/google-fica.json: a lista das páginas que o Google pode mostrar.

Desde 29/12/2026 (queda do índice em 25/12), só entra no Google a página com prova de uso.
As outras continuam no ar para leitores, Bing e ChatGPT; só levam <meta name="googlebot" content="noindex, follow">
(Base.astro) e saem do mapa do site. Página nova nasce FORA do Google até entrar aqui.

Uso:  python agente/google_fica.py entra /en/tip/slug/ [/dica/slug/ ...]
      python agente/google_fica.py sai /en/tip/slug/
      python agente/google_fica.py lista
"""
import json
import sys

from comum import RAIZ, utf8

ARQ = RAIZ / "dados" / "google-fica.json"


def main():
    utf8()
    d = json.loads(ARQ.read_text(encoding="utf-8"))
    paginas = set(d["paginas"])
    acao, alvos = (sys.argv[1:2] or ["lista"])[0], sys.argv[2:]
    if acao in ("entra", "sai"):
        for a in alvos:
            if not (a.startswith("/") and a.endswith("/")):
                sys.exit(f"endereço precisa começar e terminar com barra: {a}")
            if acao == "entra" and not (RAIZ / "dist" / a.strip("/") / "index.html").exists():
                sys.exit(f"página não existe no site montado: {a}")
        paginas = paginas | set(alvos) if acao == "entra" else paginas - set(alvos)
        d["paginas"] = sorted(paginas)
        ARQ.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    elif acao != "lista":
        sys.exit(__doc__)
    print(f"{len(paginas)} páginas liberadas para o Google")


if __name__ == "__main__":
    main()
