// Contas e mural (Supabase, projeto macetesgta6-votos). Só roda no navegador.
// O cliente do Supabase só é baixado quando alguma página precisa dele (import dinâmico).
// As tabelas ficam fora da API: tudo passa pelas funções public.mural_* (ver migração mural_contas_reacoes).
import type { SupabaseClient, Session } from '@supabase/supabase-js';
import { ROTAS_CONTA, type RotaConta } from './rotas-conta';

type Cfg = { url: string; chave: string; turnstile?: string; google?: boolean; email?: boolean; smtp?: boolean };
let cfg: Cfg | null = null;
let cli: Promise<SupabaseClient> | null = null;

/** Lê a configuração gravada no <body data-contas> pelo Base.astro. Sem ela, contas estão desligadas. */
export function configuracao(): Cfg | null {
  if (cfg) return cfg;
  const raw = document.body.dataset.contas;
  if (!raw) return null;
  try { cfg = JSON.parse(raw); } catch { cfg = null; }
  return cfg;
}

export function cliente(): Promise<SupabaseClient> {
  const c = configuracao();
  if (!c) return Promise.reject(new Error('contas_desligadas'));
  cli ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(c.url, c.chave, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'macetes-conta' } }),
  );
  return cli;
}

/** Tem sessão guardada? Responde sem baixar o cliente (olha o localStorage). */
export const talvezLogado = () => { try { return Boolean(localStorage.getItem('macetes-conta')); } catch { return false; } };

export async function sessao(): Promise<Session | null> {
  if (!talvezLogado() && !location.search.includes('code=')) return null;
  const s = await cliente();
  return (await s.auth.getSession()).data.session;
}

export async function rpc<T = unknown>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
  const s = await cliente();
  const { data, error } = await s.rpc(fn, args);
  if (error) throw new Error(error.message);
  return data as T;
}

export const langPagina = (): 'pt' | 'en' | 'es' => {
  const l = document.documentElement.lang;
  return l.startsWith('en') ? 'en' : l.startsWith('es') ? 'es' : 'pt';
};

/** Endereço de uma página de conta na língua da página atual. */
export const rota = (r: RotaConta, lang = langPagina()) => `${document.body.dataset.base || ''}${ROTAS_CONTA[r][lang]}`;

/** Endereço da página de entrar, com volta para onde a pessoa estava. */
export function linkEntrar(): string {
  return `${rota('entrar')}?volta=${encodeURIComponent(location.pathname + location.hash)}`;
}

/** Só aceita voltar para um endereço do próprio site (evita redirecionamento para fora). */
export function voltaSegura(v: string | null, padrao: string): string {
  return v && /^\/(?!\/)/.test(v) && !v.includes('\\') ? v : padrao;
}

/** Mensagens de erro das funções do banco, em linguagem de gente. */
export function erroLegivel(msg: string, lang: 'pt' | 'en' | 'es'): string {
  const M: Record<string, Record<string, string>> = {
    entre_primeiro: { pt: 'Entre na sua conta primeiro.', en: 'Sign in first.', es: 'Inicia sesión primero.' },
    muitas_acoes: { pt: 'Calma! Muitas ações seguidas. Espere um minuto.', en: 'Slow down! Too many actions. Wait a minute.', es: '¡Calma! Demasiadas acciones seguidas. Espera un minuto.' },
    comentario_recusado: { pt: 'Comentário recusado: sem palavrão, ofensa ou link.', en: 'Comment rejected: no swearing, slurs or links.', es: 'Comentario rechazado: sin groserías, insultos ni enlaces.' },
    usuario_em_uso: { pt: 'Esse nome de usuário já existe.', en: 'That username is taken.', es: 'Ese nombre de usuario ya existe.' },
    usuario_invalido: { pt: 'Usuário: 3 a 20 letras minúsculas, números ou _.', en: 'Username: 3 to 20 lowercase letters, numbers or _.', es: 'Usuario: de 3 a 20 letras minúsculas, números o _.' },
    nome_recusado: { pt: 'Esse nome não pode ser usado.', en: 'That name is not allowed.', es: 'Ese nombre no se puede usar.' },
    // erros do login (Supabase Auth, em inglês)
    'Invalid login credentials': { pt: 'E-mail ou senha errados.', en: 'Wrong email or password.', es: 'Correo o contraseña incorrectos.' },
    'Email not confirmed': { pt: 'Confirme o e-mail primeiro: abra a mensagem que mandamos.', en: 'Confirm your email first: open the message we sent.', es: 'Confirma tu correo primero: abre el mensaje que te enviamos.' },
    'already registered': { pt: 'Esse e-mail já tem conta. Use Entrar.', en: 'That email already has an account. Use Sign in.', es: 'Ese correo ya tiene cuenta. Usa Entrar.' },
    'Password should be': { pt: 'Senha fraca: use 8 ou mais caracteres, com letras e números.', en: 'Weak password: use 8+ characters with letters and numbers.', es: 'Contraseña débil: usa 8 o más caracteres, con letras y números.' },
    'weak_password': { pt: 'Senha fraca: use 8 ou mais caracteres, com letras e números.', en: 'Weak password: use 8+ characters with letters and numbers.', es: 'Contraseña débil: usa 8 o más caracteres, con letras y números.' },
    'captcha': { pt: 'A verificação anti-robô falhou. Espere ela terminar e tente de novo.', en: 'The bot check failed. Wait for it to finish and try again.', es: 'La verificación anti-bots falló. Espera a que termine e inténtalo de nuevo.' },
    'rate limit': { pt: 'Muitas tentativas. Espere alguns minutos.', en: 'Too many attempts. Wait a few minutes.', es: 'Demasiados intentos. Espera unos minutos.' },
    'For security purposes': { pt: 'Por segurança, espere um minuto antes de pedir de novo.', en: 'For security, wait a minute before asking again.', es: 'Por seguridad, espera un minuto antes de pedirlo de nuevo.' },
    'same_password': { pt: 'A senha nova tem que ser diferente da antiga.', en: 'The new password must differ from the old one.', es: 'La nueva contraseña debe ser distinta de la anterior.' },
  };
  const k = Object.keys(M).find((x) => msg.toLowerCase().includes(x.toLowerCase()));
  return k ? M[k][lang] : { pt: 'Não deu certo. Tente de novo daqui a pouco.', en: 'Something went wrong. Try again in a moment.', es: 'Algo salió mal. Inténtalo de nuevo en un momento.' }[lang];
}
