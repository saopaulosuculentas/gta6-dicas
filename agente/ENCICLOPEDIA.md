# Enciclopédia do GTA 6: como escrever um verbete

A enciclopédia fica em `/enciclopedia/<slug>/` (PT) e `/en/wiki/<slug>/` (EN).
- Verbetes em português: `src/content/enciclopedia/<slug>.md`
- Verbetes em inglês: `src/content/enciclopedia-en/<slug-em-ingles>.md`, com o campo `pt:` apontando o slug em português.
- Modelo pronto: `src/content/enciclopedia/jason-duval.md`.
- O esquema (campos aceitos) está em `src/content.config.ts` (`esquemaVerbete`). O build quebra se algo sair do padrão.

## Campos

- `nome` (2–70 letras), `resumo` (40–220 letras), `titulo_seo` opcional (até 62 letras).
- `tipo`: personagem, lugar, veiculo, arma, missao, empresa, app, atividade, colecionavel, radio, animal, item ou sistema.
- `status`: `confirmado` só com 2 canais diferentes nas fontes ou 1 fonte `oficial`. Senão, `em-verificacao`.
- `apelidos`: outras grafias e nomes (entram na busca e ligam as dicas).
- `ficha`: lista `{ k: "Campo", v: "Valor" }` com 3 a 8 linhas curtas (onde fica, quem é, preço, como liberar...).
- `spoiler: true` quando o texto conta algo da história depois do começo do jogo. Marque a seção com `## Spoiler: ...`.
- `relacionados`: slugs de outros verbetes da mesma língua. Pode citar um que ainda não existe: a página ignora.
- `dicas`: slugs das dicas mais importantes (pasta `src/content/dicas/` no PT, `src/content/dicas-en/` no EN). As outras dicas que citam o nome entram sozinhas.
- `termos`: palavras extras que, numa dica, indicam que ela fala deste verbete. Use só termos específicos, nunca palavras comuns.
- `fontes`: mesmo formato das dicas. Copie as linhas de fonte das dicas do site que sustentam o verbete. A Rockstar entra como `tipo: oficial`.
- `perguntas`: 2 a 4 perguntas que as pessoas buscam no Google ("Quem é X no GTA 6?", "Onde fica X?").
- `descoberto_em` / `atualizado_em` / `historico`: data e hora de Brasília, nunca no futuro.

## Regras do texto

1. **Só fato com fonte.** Tudo sai de uma dica do site, que já tem fonte, ou de fonte oficial. Nada de memória, wiki de fã ou chute.
2. **Texto próprio**, frases curtas, em português do Brasil simples (EN em inglês simples). Nunca copie frase da Rockstar ou de outro site.
3. **Sem spoiler no resumo, na ficha e no começo do texto.** Spoiler só em seção marcada.
4. **Link para as dicas.** De um verbete PT para uma dica: `../../dica/<slug>/`. Para outro verbete: `../<slug>/`. No EN: `../../tip/<slug>/` e `../<slug>/`.
5. **Proibido:** glitch, exploit, duplicação de dinheiro ou carro, trapaça online, hack, trainer, mod, save modificado, pirataria, boato, conteúdo sexual, a palavra "hacker" e a palavra "crack".
6. **EN usa só fonte em inglês** (as fontes das páginas de `dicas-en`, ou a oficial).
7. Estrutura sugerida: um parágrafo de abertura em negrito com quem é ou o que é; `## História` ou `## Onde fica`; `## No jogo` (o que dá para fazer, com links); `## Curiosidades` quando houver.

## A cada rodada

Ao publicar dica nova, veja se ela cria ou muda um verbete:
- personagem, lugar, veículo ou arma novo → verbete novo;
- fato novo → acrescente ao verbete, com a fonte e uma linha no `historico`.
