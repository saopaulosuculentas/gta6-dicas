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
