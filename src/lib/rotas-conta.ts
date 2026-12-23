// Endereços das páginas de conta e do mural nas 3 línguas (sem a base do site).
export const ROTAS_CONTA = {
  entrar: { pt: '/entrar/', en: '/en/sign-in/', es: '/es/entrar/' },
  conta: { pt: '/conta/', en: '/en/account/', es: '/es/cuenta/' },
  perfil: { pt: '/perfil/', en: '/en/profile/', es: '/es/perfil/' },
  mural: { pt: '/mural/', en: '/en/feed/', es: '/es/muro/' },
  muralJson: { pt: '/mural.json', en: '/en/feed.json', es: '/es/muro.json' },
} as const;
export type RotaConta = keyof typeof ROTAS_CONTA;

/** Rastreador Progresso 100% (não é de conta: fica salvo no navegador). */
export const ROTAS_PROGRESSO = { pt: '/progresso-100/', en: '/en/100-percent-tracker/', es: '/es/progreso-100/' } as const;

/** Central de senhas e códigos (tabela que cruza as dicas confirmadas). */
export const ROTAS_SENHAS = { pt: '/senhas-e-codigos/', en: '/en/codes-and-passwords/', es: '/es/claves-y-codigos/' } as const;

/** Índice "Onde fica?": lugares de Leonida de A a Z (pontos do mapa, lojas e verbetes de lugar). */
export const ROTAS_ONDE_FICA = { pt: '/onde-fica/', en: '/en/where-is/', es: '/es/donde-esta/' } as const;

/** Linha do tempo "O que desbloqueia em cada capítulo" (cruza as dicas confirmadas). */
export const ROTAS_DESBLOQUEIOS = { pt: '/desbloqueios-por-capitulo/', en: '/en/unlocks-by-chapter/', es: '/es/desbloqueos-por-capitulo/' } as const;

/** Índice das ferramentas próprias do site. */
export const ROTAS_FERRAMENTAS = { pt: '/ferramentas/', en: '/en/tools/', es: '/es/herramientas/' } as const;

/** "Escolhas e finais": decisões da história e o que cada opção muda (cruza as dicas confirmadas). */
export const ROTAS_ESCOLHAS = { pt: '/escolhas-e-finais/', en: '/en/choices-and-endings/', es: '/es/decisiones-y-finales/' } as const;

/** "Garagem dos únicos": veículos especiais e onde achar cada um (cruza as dicas confirmadas). */
export const ROTAS_VEICULOS = { pt: '/veiculos-unicos/', en: '/en/unique-vehicles/', es: '/es/vehiculos-unicos/' } as const;

/** Arsenal: armas únicas e onde pegar (cruza as dicas confirmadas com os pontos do mapa). */
export const ROTAS_ARSENAL = { pt: '/arsenal/', en: '/en/arsenal/', es: '/es/arsenal/' } as const;

/** Segredos e easter eggs: checklist dos pontos do mapa (marca junto com o Progresso 100%). */
export const ROTAS_SEGREDOS = { pt: '/segredos-e-easter-eggs/', en: '/en/secrets-and-easter-eggs/', es: '/es/secretos-y-easter-eggs/' } as const;

/** Melhorias do personagem: vida, fôlego e foco para sempre, com checklist do Jason e da Lucia. */
export const ROTAS_MELHORIAS = { pt: '/melhorias-do-personagem/', en: '/en/character-upgrades/', es: '/es/mejoras-del-personaje/' } as const;

/** Rastreadores com caixinha (src/components/Rastreador.astro), salvos no navegador. */
export const ROTAS_TROFEUS = { pt: '/trofeus/', en: '/en/trophy-tracker/', es: '/es/trofeos/' } as const;
export const ROTAS_MISSOES = { pt: '/missoes/', en: '/en/mission-tracker/', es: '/es/misiones/' } as const;
export const ROTAS_METEORITOS = { pt: '/meteoritos/', en: '/en/meteorite-tracker/', es: '/es/meteoritos/' } as const;

/** "Meu jogo": painel que junta tudo o que a pessoa marcou nas ferramentas. */
export const ROTAS_MEU_JOGO = { pt: '/meu-jogo/', en: '/en/my-game/', es: '/es/mi-partida/' } as const;

/** Planejador de dinheiro: o que comprar primeiro e quanto falta. */
export const ROTAS_PLANEJADOR = { pt: '/planejador-de-dinheiro/', en: '/en/money-planner/', es: '/es/planificador-de-dinero/' } as const;

/** Qual edição e qual console: comparador antes da compra. */
export const ROTAS_EDICOES = { pt: '/qual-gta-6-comprar/', en: '/en/which-edition/', es: '/es/que-edicion-comprar/' } as const;

/** Desafio do mapa: jogo diário, 5 pistas e um palpite no mapa para cada. */
export const ROTAS_DESAFIO = { pt: '/desafio-do-mapa/', en: '/en/map-challenge/', es: '/es/desafio-del-mapa/' } as const;

/** Mapa para outros sites: página com o código de incorporar e o mapa enxuto que vai dentro do iframe (noindex, sem anúncio). */
export const ROTAS_INCORPORAR = { pt: '/mapa-para-seu-site/', en: '/en/embed-map/', es: '/es/mapa-para-tu-sitio/' } as const;
export const ROTAS_EMBED = { pt: '/embed/mapa/', en: '/en/embed/map/', es: '/es/embed/mapa/' } as const;

/** Treino de códigos: decorar as sequências com toque, teclado ou controle. */
export const ROTAS_TREINO = { pt: '/treinar-codigos/', en: '/en/cheat-trainer/', es: '/es/practicar-trucos/' } as const;

/** Folha para imprimir ou salvar em PDF: códigos e senhas fixas. */
export const ROTAS_FOLHA = { pt: '/codigos-para-imprimir/', en: '/en/printable-cheat-sheet/', es: '/es/trucos-para-imprimir/' } as const;

/** "Que código é este?": busca o código pela sequência de setas. */
export const ROTAS_QUE_CODIGO = { pt: '/que-codigo-e-este/', en: '/en/identify-cheat/', es: '/es/que-truco-es/' } as const;

/** Quiz do GTA 6: 10 perguntas sorteadas. */
export const ROTAS_MAPAS_IMAGEM = { pt: '/mapas-gta-6-para-baixar/', en: '/en/gta-6-printable-maps/', es: '/es/mapas-gta-6-para-imprimir/' } as const;
export const ROTAS_QUAL_FINAL = { pt: '/qual-final-gta-6/', en: '/en/gta-6-ending-checker/', es: '/es/que-final-gta-6/' } as const;
export const ROTAS_QUIZ = { pt: '/quiz-gta-6/', en: '/en/gta-6-quiz/', es: '/es/quiz-gta-6/' } as const;
// Planejador de rota: escolhe os lugares do mapa e calcula a melhor ordem.
export const ROTAS_ROTA = { pt: '/planejador-de-rota/', en: '/en/gta-6-route-planner/', es: '/es/planificador-de-ruta/' } as const;

/** Localizador de botões: busca por ação ou por botão, no PS5 e no Xbox (src/data/controles.json). */
export const ROTAS_COMANDOS = { pt: '/comandos-gta-6/', en: '/en/gta-6-button-finder/', es: '/es/comandos-gta-6/' } as const;
