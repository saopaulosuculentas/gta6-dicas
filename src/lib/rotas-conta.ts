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
