# Ideias de páginas e ferramentas com valor próprio (12/12/2026)

Por que: em 11/12 o AdSense recusou o site por "conteúdo de baixo valor". Este arquivo junta o que os sites grandes de GTA 6 têm de **ferramenta** (não de texto) e cruza com as buscas ✘ de `dados/buscas.md` (gerado em 12/12, 468 buscas sem página).
Regra: os sites abaixo servem **só como referência de formato**. Nunca copiar texto, tabela ou números deles. A GTABase avisa no próprio site que proíbe copiar ou raspar o banco de dados.

## 1. O que os outros sites têm (tipos de página e ferramenta)

| Site | Ferramentas e formatos que dão valor próprio |
|---|---|
| GTABase (gtabase.com, tem versão PT) | Mapa interativo com camadas que ligam e desligam; checklist 100% interativo que usa os mesmos pesos do jogo (a % bate com a do jogo); comparador de veículos lado a lado; comparador de armas; banco de veículos com filtro por classe, marca e "novo ou que voltou"; guias de missão. |
| GTABoss (gtaboss.gg) | Banco de veículos com abas (carro, moto, barco, avião, serviço, polícia, "únicos"), filtros (rastreador, registrável, segurança, tração, lugares, porta-malas, marca), ordenação por velocidade, aceleração, custo de registro e valor de venda, vista em cartão ou tabela e imagem para compartilhar; listas "mais rápido" e "melhor off-road"; FAQ no pé da página. |
| Dexerto wiki | Tier lists separadas (veículos: velocidade, aceleração, controle, off-road; armas: dano, precisão, controle, alcance); páginas-lista curtas e úteis ("carros para vender", "registro mais caro", "mais lugares", "mais porta-malas", "no que gastar dinheiro"). |
| PowerPyx | Roteiro da platina: quadro-resumo (dificuldade, horas, perdíveis, se código desativa troféu), etapas numeradas com tempo estimado, cada troféu com tipo e explicação, links para guias de coleta. |
| Zap-Hosting (mapa GTA 6) | Mapa com busca, filtro de missões por capítulo, marcar como achado (salvo no navegador, sem conta), "esconder achados", contador por tipo, link para compartilhar um ponto; lista de códigos pesquisável com sequência de botões PS e Xbox. |
| GTABoom | Hub de ferramentas: planejador de história, planejador de meta de dinheiro, ranking de métodos de dinheiro, mapa com checklist, quiz "qual personagem você é", cartão do jogador para compartilhar. |
| Critical Hits (BR) | Detonado organizado por capítulo (prólogo, 1 a 5, final), com índice numerado, listas de missões secundárias, assaltos opcionais, guia da platina e "como buscar 100%". Quase não usa tabela nem mapa. |
| TecMundo/Voxel, Tecnoblog, Insider Gaming BR, Noping (BR) | Listas de troféus traduzidas, edições e bônus de pré-venda, elenco, curiosidades. Formato texto, sem ferramenta. GameVicio não apareceu nas buscas. |
| VidaExtra, Vandal (ES) | Guia-hub com mapa interativo de tudo (carros, colecionáveis, corridas, armas) para os 100%. |

**Conclusão:** quem se destaca não tem mais texto, tem **dado organizado**: filtro, checklist que salva, comparação, calculadora e mapa com link direto. Os sites BR quase não têm ferramenta, e aí está o nosso espaço: ferramenta em PT-BR, com nome do jogo em português e selo de verificação.

## 2. Buscas ✘ que dariam ferramenta (resumo do cruzamento)

- **Troféus/platina** (13 buscas): platina ps5, como platinar, troféus perdíveis, troféu no início, troféu strike, "azar eu acho", "estranhos e doidos", "melhor fazer do que falar", "mais leve", platina sem spoiler, platina powerpyx, trophy/platinum guide.
- **"Onde fica / como achar"** (cerca de 30): academia, boate, hamlet, zoológico, nine1nine, sapatinho/loja de sapato, casa da Mandy, Halifax, guincho, nutria, cangamba, efígies, esfinges, pessoas desaparecidas, mapa segredos, easter egg map.
- **Missões e escolhas** (15): missão Kirk, esgoto, boate, estátua, piscina, palavra de segurança, procedência duvidosa, missão final, final bom, how many endings, salvar Nicole, pegar a Mandy, desbloquear o Randy.
- **Veículos** (25): carros reais, blindado/bulletproof, carro do Toretto, do Brian, Porsche rosa, localização de carros, Infernus, Sultan, Schafter, Dubsta, Jubilee, Ocelot Jugular, Thrax, Growler, Impaler policial, salvar/guardar/registrar carro, rastreador.
- **Armas** (10): arma de choque, com silenciador, brasileira, salvar e vender armas, "macete arma".
- **Desbloqueios** (10): chuva, tempestade, furacão, tornados, garagem, lockpick, academia, aeroporto.
- **Plataforma e edição** (cerca de 80): preço PS5/Xbox, Ultimate vale a pena/diferença, mídia física, tamanho Series S, roda no PS4/Xbox One/PC, cloud gaming, quais consoles.
- **Macetes** (cerca de 40): "macete gta 6" e variações, cheats ps5/xbox, cheat code list, código dinheiro/arma/helicóptero, tirar polícia.

**Ficam de fora** (não viram página): leaks, vazamento, "lucia sem blusa/banho/biquini", hacker, github, recomp/port/vodka, "código grátis/25 dígitos/resgate/promocional", "ps4 desbloqueado", Eneba/Nuuvem/Mercado Livre (é loja, não dica).

**Ganho rápido sem página nova:** muitas ✘ já têm resposta no site e só faltam sinônimos no `agente/buscas.py`: "macete" → `todos-os-codigos-gta-6-lista-completa`; "platina" → `guia-platina-gta-6`; "ultimate edition / preço ps5" → `gta-6-preco-edicoes-brasil`; "roda no ps4 / pc" → `gta-6-roda-no-ps4-xbox-one-pc`; "tamanho / quantos gigas" → `gta-6-tamanho-download`; "quantas horas" → `quanto-tempo-para-zerar-gta-6`; "how many endings" → `quantos-finais-gta-6`; "modo foco" → enciclopédia `modo-foco`. Isso não cria valor novo, mas mostra onde reforçar título e links.

## 3. Ideias em ordem de prioridade

### 1. Rastreador da platina em PT-BR (troféus com checkbox)
- **O que é:** página `/trofeus/` com os 55 troféus, nome **em português como aparece no PS5 BR** ao lado do nome em inglês, tipo (bronze/prata/ouro), Gamerscore, capítulo em que costuma sair, selo "pode perder" e "sem spoiler" (texto escondido até clicar). Checkbox salvo no navegador (igual ao Progresso 100%), filtros por tipo, capítulo e "ainda falta", contador "você tem X de 55". Cada troféu com âncora própria (`/trofeus/#strike`) e link para a dica que resolve.
- **Referência de formato:** PowerPyx (quadro-resumo + roteiro), checklist interativo da GTABase.
- **Buscas:** platina ps5, como platinar, troféus perdíveis, troféu no início, troféu strike, troféu mais leve, azar eu acho, estranhos e doidos, melhor fazer do que falar, platina sem spoiler, platina powerpyx, trophy guide, platinum guide.
- **Dados que já temos:** tabela dos 55 em `src/content/dicas/trofeus-conquistas-gta-6.md` (troféu, o que fazer, tipo, G; já tem `checklist: true`); `guia-platina-gta-6.md` (cita perdível); `antes-de-terminar-capitulo-1..5-gta-6.md`; `checklist-100-por-cento-gta-6.md`; dicas ligadas (esculturas WAiNK, cartas, meditação, base jump, saltos). **Falta:** os nomes oficiais em PT-BR (conferir com 2 fontes BR, ex. Insider Gaming BR + Tecnoblog/Noping).
- **Esforço:** médio (os dados viram JSON; a parte de checkbox já existe no Progresso 100%).

### 2. "Onde fica?" — índice A–Z de lugares com link direto para o mapa
- **O que é:** página `/onde-fica/` com busca instantânea e lista A–Z de todo lugar nomeado (lojas, bairros, academias, boates, receptadores, esconderijos, missões de estranhos), cada um com região, bairro, o que tem lá, e botão "ver no mapa" que abre o mapa já no ponto (`?ponto=id`) e "copiar link". Agrupa por região e por tipo.
- **Referência de formato:** busca + "Share view" do mapa da Zap-Hosting; páginas de local da GTABase.
- **Buscas:** onde fica boate/academia/zoológico/nine1nine/sapatinho/hamlet, como achar academia/halifax/guincho/nutria/cangamba, casa da Mandy (mapa/localização), localização das efígies/esfinges/pessoas desaparecidas, mapa segredos, gta 6 map, map genie, onde fica (genérico), qual cidade.
- **Dados que já temos:** `src/data/mapa-pontos.json` (251 pontos com bairro, condado, x/y, link da dica, PT/EN/ES); `src/data/estilo.json` (85 lojas com bairros e condado); `src/data/regioes.ts`; 26 verbetes `tipo: lugar` na enciclopédia (hamlet, academia etc.); `indice-do-mapa-como-achar-missoes-gta-6.md`. Nutria, cangamba e esfinges ainda não aparecem nos nossos dados: só entram com fonte.
- **Esforço:** pequeno a médio (tudo é cruzamento no build; precisa do parâmetro `?ponto=` no mapa, se ainda não houver).

### 3. Linha do tempo de desbloqueios por capítulo
- **O que é:** uma linha do tempo do capítulo 1 ao final: o que **abre** em cada capítulo (Vice City, garagens, receptadores, academia, aeroporto, clima/furacão, Randy, lojas, armas) e o que **fecha** (o que dá para perder). Filtro "estou no capítulo X" que mostra só o que já está liberado, sem spoiler do resto.
- **Referência de formato:** etapas do roteiro da PowerPyx; "Story Planner" da GTABoom; detonado por capítulo da Critical Hits.
- **Buscas:** como desbloquear chuva, tempestade, furacão/furacões, tornados, garagem, lockpick, academia, o Randy, como desbloquear mapa, como entrar no aeroporto, dicas início, dicas cap 2.
- **Dados que já temos:** `antes-de-terminar-capitulo-1..5-gta-6.md`; `lista-de-missoes-gta-6.md` (tabela por capítulo, 114 linhas); tabela de receptadores com "libera na missão" em `onde-vender-itens-roubados-gta-6.md`; `garagens-gta-6-locais-e-precos.md`; `bunker-freddie-furacao-gta-6.md`; `codigo-mudar-clima-gta-6.md`; `carros-raros-lista-do-randy-gta-6.md`; `regioes.ts` (texto "a história chega aqui depois do capítulo 2"). Tornado e lockpick: sem dado nosso, não inventar.
- **Esforço:** médio.

### 4. Escolhas e finais: árvore de decisões
- **O que é:** página única com todas as escolhas da história em ordem (missão, opções, o que cada uma muda, se dá dinheiro, se afeta o final), em formato de árvore/cartões com "esconder spoiler". No fim, "qual final você vai ter" com base nas escolhas marcadas.
- **Referência de formato:** guias de escolha do PC Gamer/GamesRadar+ (texto) e o "Story Planner" da GTABoom; ninguém junta tudo numa ferramenta em PT.
- **Buscas:** como ter o final bom, mission final, how many endings, endings, como salvar a Nicole, como pegar a Mandy, missão palavra de segurança, procedência duvidosa, missão da boate/estátua/piscina/Kirk/esgoto (as que tiverem escolha).
- **Dados que já temos:** `quantos-finais-gta-6.md`, `ajudar-mattia-vc-baby-gta-6.md`, `matar-ou-poupar-arnold-gta-6.md`, `ligar-para-valentina-ou-esperar-gta-6.md`, `trair-lucia-namorar-mandy-gta-6.md`, `relacionamento-jason-lucia-gta-6.md`, `perfil-criminal-honra-gta-6.md`, `missao-delights-ajudar-frankie-gta-6.md` (em verificação), `gta-6-continuar-jogando-depois-do-final.md`; enciclopédia `relacionamento-jason-lucia`, `perfil-criminal`. Nicole e as missões citadas ainda precisam de fonte.
- **Esforço:** médio.

### 5. Garagem dos únicos: veículos filtráveis (sem copiar ficha técnica)
- **O que é:** tabela/cartões de **veículos especiais e raros** que já confirmamos: onde achar (link para o mapa), região, se tem rastreador, se dá para registrar/guardar, se é da lista do Randy ou do Wyman, se é referência a filme (Toretto/Brian, Scarface, Bonnie e Clyde), se é blindado. Filtros e ordenação. Velocidade e notas **só** se medirmos nós mesmos ou vier de 2 fontes; nunca tirar da GTABase/GTABoss.
- **Referência de formato:** filtros da GTABoss (rastreador, registrável, "standout"), listas curtas da Dexerto ("carros para vender").
- **Buscas:** carros reais, carro blindado, bulletproof cars, carro do Toretto, localização do carro do Brian, localização porsche rosa, localização carros, Infernus (location), Sultan, Schafter, Dubsta, Jubilee, Ocelot Jugular (location), Thrax location, Growler, Impaler policial, como salvar/guardar carros, como registrar veículo, rastreador avançado.
- **Dados que já temos:** 27 pontos `veiculo` em `mapa-pontos.json`; 7 verbetes `tipo: veiculo` (Grotti Cheetah, Itali RSX, Mamba GT, Truffade Thrax, Penumbra FF...); `carros-raros-lista-do-randy-gta-6.md`, `carros-classicos-wyman-gta-6.md`, `carro-paul-walker-eclipse-gta-6.md`, `emerus-roxo-gratis-chatfield-gta-6.md`, `melhores-carros-gta-6.md`, `carros-gta-6-lista.md`, `rastreador-e-registro-de-carro` (enciclopédia), `como-vender-carro-gta-6.md`, `recuperar-carro-patio-gta-6.md`. Carros blindados estão em `proxima-rodada.md` (rodada 07/12) esperando 2ª fonte.
- **Esforço:** médio.

### 6. Arsenal: armas únicas e onde pegar, com filtro
- **O que é:** tabela filtrável das armas: tipo, se é única/lendária, onde achar (link para o ponto), se **some** (perdível), se tem silenciador, como guardar no carro. Sem números de dano copiados.
- **Referência de formato:** comparador de armas da GTABase e tier lists da Dexerto (só o formato de filtro).
- **Buscas:** arma de choque, arma com silenciador, arma brasileira, macete gta 6 arma, macete de armas, como salvar armas, como vender armas.
- **Dados que já temos:** 23 pontos `arma`; 11 verbetes `tipo: arma` (Assassin Nipper .38, Black Eagle M306, Snap Gun, lança-foguetes...); `armas-unicas-onde-achar-gta-6.md`, `armas-lendarias-que-somem-gta-6.md`, `armas-unicas-lojas-de-armas-gta-6.md`, `melhores-armas-gta-6.md`, `armas-gta-6-lista.md`, `como-guardar-armas-no-carro-gta-6.md`, `armas-gratis-viatura-policia-gta-6.md`, `codigo-municao-*`.
- **Esforço:** pequeno a médio.

### 7. Qual versão comprar: comparador de edição e plataforma
- **O que é:** tabela que cruza Standard × Ultimate (preço BR, bônus, como pegar o bônus) e PS5 × PS5 Pro × Series S × Series X (fps, resolução, tamanho do download, mídia física, Game Pass/cloud), mais um "monte sua resposta": escolho console + edição → preço, espaço livre necessário e o que vem junto. Caixa fixa "não roda em PS4, Xbox One nem PC (até hoje)".
- **Referência de formato:** tabelas de edições do TecMundo/Voxel (pré-venda); GTABase tem páginas de edição. O valor nosso é o preço em real e a soma com tamanho/fps.
- **Buscas:** cerca de 80 da seção "Plataforma, preço e lançamento" (preço ps5/xbox/psn, valor, ultimate edition diferença/vale a pena/mídia física, deluxe edition, mídia física ps5/xbox, tamanho series s, quantos gigas, roda no ps4/xbox one/pc, xbox cloud gaming, quais consoles, qual versão comprar).
- **Dados que já temos:** `gta-6-preco-edicoes-brasil.md`, `bonus-edicao-ultimate-como-pegar-gta-6.md`, `gta-6-fps-ps5-pro-series-s.md`, `gta-6-tamanho-download.md`, `gta-6-roda-no-ps4-xbox-one-pc.md`, `gta-6-game-pass.md`, `gta-plus-gta-6-o-que-libera.md`, `gta-6-tem-modo-online.md`, `gta-6-dublado-em-portugues.md`.
- **Esforço:** pequeno. Não pôr preço de loja (Mercado Livre, Casas Bahia, Eneba, Nuuvem): muda todo dia e é assunto de loja.

### 8. Macetes: códigos filtráveis por console
- **O que é:** evoluir a `TabelaCodigos` para ferramenta: escolher PS5 ou Xbox e ver os botões em ícone, busca por efeito ("dinheiro", "polícia", "helicóptero", "arma"), botão copiar, aviso "código desativa troféu e save" em cada linha, e a palavra **macete** no título e no texto (é como o brasileiro procura). Só códigos oficiais do modo história.
- **Referência de formato:** lista de códigos pesquisável da Zap-Hosting.
- **Buscas:** macete gta 6 (e mais de 30 variações com ps5/xbox/series s/arma/dinheiro), gta 6 cheats ps5/xbox, cheat code list, codigo arma ps5, codigo dinheiro, codigo helicóptero, macete tirar polícia, códigos de trapaça.
- **Dados que já temos:** `todos-os-codigos-gta-6-lista-completa.md`, `codigos-gta-6-como-usar.md`, as 14 dicas `categoria: codigos`, `src/components/TabelaCodigos.astro`, enciclopédia `codigos-de-trapaca`, `lista-supostos-codigos-gta-6-redes-sociais.md` (para avisar o que é falso). Não responder "código grátis/resgate/25 dígitos".
- **Esforço:** pequeno.

### 9. Mapa de segredos e easter eggs com checklist
- **O que é:** visão pronta do mapa só com easter eggs + segredos (40 pontos), cada um com "marcar como visto", contador, "esconder os já vistos" e filtro "de noite / de madrugada / precisa de missão". Página própria indexável com a lista ao lado do mapa.
- **Referência de formato:** camadas e "hide found" da Zap-Hosting; mapa da GTABase.
- **Buscas:** gta 6 easter egg map, easter eggs map, mapa gta 6 segredos, alien location, como achar alien, missão do alien, localização do alien, easter egg alien, easter egg Davy Jones, easter egg band, mandy segredo, localização das efígies, pessoas desaparecidas, easter eggs reddit.
- **Dados que já temos:** 29 pontos `easter-egg` + 11 `segredo` em `mapa-pontos.json`; `easter-eggs-gta-6-lista.md`; 29 dicas de easter-eggs (sonho do alien, laboratório alienígena, disco voador, casa do OVNI, farol/navio fantasma etc.); `turistas-desaparecidos-assassino-gta-6.md`; o checkbox do Progresso 100%.
- **Esforço:** pequeno (o mapa e o checkbox já existem; é uma visão filtrada com texto próprio).

### 10. Planejador de dinheiro: "o que comprar primeiro"
- **O que é:** juntar a calculadora que já existe a uma lista de **gastos** (garagens, registro de carro, poupança da família, armas, roupas): o jogador marca o que quer comprar, vê o total e a calculadora diz quantos roubos/laboratórios/derbys faltam. Ordem sugerida por capítulo, e lembrete "guarde no banco/em casa para não perder ao morrer".
- **Referência de formato:** "Money Goal Planner" e "Money Methods Ranked" da GTABoom; página "best things to spend money on" da Dexerto.
- **Buscas:** como conseguir dinheiro, como ganhar dinheiro sem roubar, macete/cheat/código dinheiro, dinheiro pendente, dinheiro investido, como aumentar o limite do banco/da conta, dinheiro arara (papagaio).
- **Dados que já temos:** `src/components/CalculadoraDinheiro.astro` + `calculadora-de-dinheiro-gta-6.md`; preços em `garagens-gta-6-locais-e-precos.md`; `como-ganhar-dinheiro-gta-6.md`, `banco-caixa-eletronico-gta-6.md`, `dinheiro-ao-morrer-guardar-em-casa-gta-6.md`, `quando-vender-moeda-dacity-gta-6.md`, `dinheiro-do-papagaio-loja-de-bebidas-gta-6.md`; enciclopédia `poupanca-da-familia`, `receptadores`; 4 pontos `dinheiro` no mapa. "Limite do banco" e "dinheiro pendente" precisam de fonte.
- **Esforço:** pequeno a médio.

### 11. Melhorias do personagem: foco, vida, fôlego, corpo e relação
- **O que é:** um checklist das melhorias permanentes (onde aumenta foco, vida, fôlego; meditação; academia; peso e cabelo; relacionamento Jason–Lucia) com barra de progresso e link para o ponto no mapa. Um "simulador" simples: marque o que já fez e veja o que falta para o máximo.
- **Referência de formato:** checklist 100% da GTABase; guias de "upgrade" da Dexerto.
- **Buscas:** como melhorar o foco, foco infinito, como usar o foco, modo foco, como aumentar/melhorar o relacionamento, como ganhar peso, como prender o cabelo, hairstyles, ficar musculoso (já ✔, reforça).
- **Dados que já temos:** `como-aumentar-o-foco-gta-6.md`, `aumentar-vida-folego-foco-gta-6.md`, `pontos-de-meditacao-gta-6.md`, `cabelo-cresce-peso-corpo-gta-6.md`, `como-ficar-musculoso-gta-6.md`, `relacionamento-jason-lucia-gta-6.md`; enciclopédia `modo-foco`, `meditacao`, `academia`, `corpo-cabelo-e-peso`, `app-de-fitness`; pontos de meditação no mapa; `estilo.json` para cabelo (sistema).
- **Esforço:** pequeno a médio.

### 12. Quem é quem: personagens e elenco filtráveis
- **O que é:** cartões dos 30 personagens com filtro (protagonista, família, receptador, missão de estranho), ator/atriz e dublador, onde aparece no mapa, missões ligadas e link para o verbete. Opcional depois: quiz "qual personagem você é" (atrai interesse e compartilhamento, mas vale menos para o AdSense que as ferramentas acima).
- **Referência de formato:** "Explore GTA 6" e quiz de personagem da GTABoom.
- **Buscas:** personagem principal/feminina/masculino, personagem brasileiro/italiano/negro, personagem Mandy, Jason ator/actor, Lucia atriz/actress, Jason Duval, Lucia Caminos, cast, actors, Billy.
- **Dados que já temos:** 30 verbetes `tipo: personagem` em `src/content/enciclopedia`; `personagens-gta-6.md`; `atores-dublagem-elenco-gta-6.md`; `mandy-gta-6-casa-aluguel.md`; pontos de serviço (receptadores) no mapa. Evitar as buscas sobre a vida pessoal dos atores e as de conteúdo sexual.
- **Esforço:** pequeno.

## 4. Ordem sugerida
Fazer 1, 2 e 8 primeiro (dados prontos, muitas buscas, formato que os sites BR não têm). Depois 3 e 4 (precisam de mais conferência de fonte). 9 e 7 são rápidos. Toda ferramenta nova precisa de texto nosso em volta (como usar, de onde vêm os dados, selo de verificação), em PT, EN e ES.

## Fontes consultadas (só formato)
- GTABase: https://www.gtabase.com/gta-6/vehicles/comparison/ , https://www.gtabase.com/gta-6/weapons/comparison/ , https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist (403 na leitura automática; formato visto pela busca)
- GTABoss: https://www.gtaboss.gg/gta-6/vehicles
- Dexerto wiki: https://www.dexerto.com/wikis/gta-6/best-vehicles/
- PowerPyx: https://powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap
- Zap-Hosting: https://zap-hosting.com/en/tools/gta-6/map
- GTABoom: https://www.gtaboom.com/tools-96d6
- Critical Hits: https://criticalhits.com.br/detonados/gta-6-detonado/ , https://criticalhits.com.br/dicas/gta-6-guia-da-platina/
- Tecnoblog: https://tecnoblog.net/responde/trofeus-e-conquistas-de-gta-6-veja-lista-de-desafios-para-platinar-o-jogo
- Insider Gaming BR: https://insider-gaming.com/br/gta-6-lista-completa-de-trofeus-e-conquistas/
- VidaExtra: https://www.vidaextra.com/guias-y-trucos/guia-completa-gta-6-todas-misiones-coleccionables-armas-vehiculos-trucos-secretos-consejos-para-100
