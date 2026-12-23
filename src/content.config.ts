import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Botões aceitos em cada console. O agente só pode usar estes nomes.
export const BOTOES_PS5 = ['cima', 'baixo', 'esquerda', 'direita', 'x', 'circulo', 'quadrado', 'triangulo', 'l1', 'l2', 'r1', 'r2', 'l3', 'r3'] as const;
export const BOTOES_XBOX = ['cima', 'baixo', 'esquerda', 'direita', 'a', 'b', 'x', 'y', 'lb', 'lt', 'rb', 'rt', 'ls', 'rs'] as const;

const fonte = z.object({
  // youtube = vídeo ou live; oficial = Rockstar (site, suporte, canal oficial); site = imprensa
  tipo: z.enum(['youtube', 'oficial', 'site']).default('youtube'),
  canal: z.string().min(2),
  url: z.string().url(),
  titulo: z.string().optional(),
  // minuto do vídeo em que a dica aparece: m:ss ou h:mm:ss
  minuto: z.string().regex(/^(\d{1,2}:)?\d{1,2}:\d{2}$/).optional(),
  data: z.coerce.date(),
});

const esquema = (_lang: 'pt' | 'en' | 'es') =>
  z
    .object({
      titulo: z.string().min(10).max(95),
      // título que aparece no Google (até 60 letras). Vazio = usa o título da página.
      titulo_seo: z.string().max(62).optional(),
      // descrição que aparece no Google (até 160 letras). Vazio = usa o resumo.
      descricao_seo: z.string().min(70).max(160).optional(),
      resumo: z.string().min(40).max(220),
      categoria: z.enum(['codigos', 'easter-eggs', 'segredos-e-locais', 'dinheiro', 'dicas', 'guias']),
      status: z.enum(['confirmado', 'em-verificacao']),
      plataformas: z.array(z.enum(['ps5', 'xbox'])).min(1).default(['ps5', 'xbox']),
      codigo: z
        .object({
          ps5: z.array(z.enum(BOTOES_PS5)).min(2).optional(),
          xbox: z.array(z.enum(BOTOES_XBOX)).min(2).optional(),
          telefone: z.string().optional(),
          texto: z.string().optional(),
        })
        .optional(),
      efeito: z.string().max(140).optional(),
      fontes: z.array(fonte).min(1),
      descoberto_em: z.coerce.date(),
      atualizado_em: z.coerce.date(),
      historico: z.array(z.object({ data: z.coerce.date(), nota: z.string() })).default([]),
      destaque: z.boolean().default(false),
      // liga a checklist: cada linha das tabelas ganha uma caixa para marcar, salva no aparelho do leitor
      checklist: z.boolean().default(false),
      // perguntas e respostas curtas no fim da página (aparecem também para o Google)
      perguntas: z.array(z.object({ p: z.string().min(8), r: z.string().min(20) })).default([]),
      // cortes curtos do nosso canal que mostram a dica (links do YouTube)
      cortes: z.array(z.object({ url: z.string().url(), titulo: z.string(), canal: z.string().optional() })).default([]),
      // quadros do vídeo (só imagem do jogo, sem rosto nem marca do criador), com crédito. Arquivo em public/img/.
      imagens: z
        .array(z.object({ arquivo: z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+\.(webp|jpg)$/), legenda: z.string().min(10), canal: z.string(), url: z.string().url(), minuto: z.string().regex(/^(\d{1,2}:)?\d{1,2}:\d{2}$/).optional() }))
        .max(3)
        .default([]),
      // só nas dicas em inglês e espanhol: nome do arquivo da versão em português (liga as duas versões para o Google)
      pt: z.string().optional(),
    })
    .refine(
      (d) => {
        if (d.status !== 'confirmado') return true;
        const oficial = d.fontes.some((f) => f.tipo === 'oficial');
        const canais = new Set(d.fontes.map((f) => f.canal.trim().toLowerCase()));
        return oficial || canais.size >= 2;
      },
      { message: 'status "confirmado" exige 2 canais diferentes nas fontes (ou 1 fonte oficial)' },
    )
    .refine((d) => d.categoria !== 'codigos' || d.codigo, {
      message: 'dica da categoria "codigos" precisa do campo "codigo"',
    });

const dicas = defineCollection({
  // As dicas da pasta exemplos/ só aparecem no modo de teste (npm run dev). Nunca vão ao ar.
  loader: glob({ pattern: import.meta.env.DEV ? '**/*.md' : ['**/*.md', '!exemplos/**'], base: './src/content/dicas' }),
  schema: esquema('pt'),
});

// Versão em inglês: texto escrito em inglês, com fontes em inglês. Campo "pt" aponta a versão em português.
const dicasEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dicas-en' }),
  schema: esquema('en'),
});

// Versão em espanhol: texto escrito em espanhol. Campo "pt" aponta a versão em português.
const dicasEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dicas-es' }),
  schema: esquema('es'),
});

// ---------- Enciclopédia do GTA 6: um verbete por personagem, lugar, veículo, arma, missão, empresa, app...
export const TIPOS_VERBETE = ['personagem', 'lugar', 'veiculo', 'arma', 'missao', 'empresa', 'app', 'atividade', 'colecionavel', 'radio', 'animal', 'item', 'sistema'] as const;

const esquemaVerbete = z
  .object({
    nome: z.string().min(2).max(70),
    // título que aparece no Google (até 62 letras). Vazio = "<nome> no GTA 6: ..."
    titulo_seo: z.string().max(62).optional(),
    resumo: z.string().min(40).max(220),
    tipo: z.enum(TIPOS_VERBETE),
    status: z.enum(['confirmado', 'em-verificacao']),
    // outros nomes e grafias (entram na busca)
    apelidos: z.array(z.string()).default([]),
    // ficha rápida (caixa ao lado): campo e valor
    ficha: z.array(z.object({ k: z.string().min(2), v: z.string().min(1) })).default([]),
    // o texto tem spoiler da história: a página mostra um aviso antes
    spoiler: z.boolean().default(false),
    // votação "quanto você gosta" (vale por padrão para personagens)
    votacao: z.boolean().optional(),
    // outros verbetes ligados (nome do arquivo, sem .md)
    relacionados: z.array(z.string()).default([]),
    // dicas ligadas à mão (nome do arquivo da dica, sem .md); as outras são achadas pelos termos
    dicas: z.array(z.string()).default([]),
    // palavras que, se aparecerem numa dica, ligam a dica a este verbete (o nome já conta)
    termos: z.array(z.string()).default([]),
    fontes: z.array(fonte).min(1),
    imagens: z
      .array(z.object({ arquivo: z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+\.(webp|jpg)$/), legenda: z.string().min(10), canal: z.string(), url: z.string().url(), minuto: z.string().regex(/^(\d{1,2}:)?\d{1,2}:\d{2}$/).optional() }))
      .max(3)
      .default([]),
    perguntas: z.array(z.object({ p: z.string().min(8), r: z.string().min(20) })).default([]),
    descoberto_em: z.coerce.date(),
    atualizado_em: z.coerce.date(),
    historico: z.array(z.object({ data: z.coerce.date(), nota: z.string() })).default([]),
    // só nos verbetes em inglês: nome do arquivo da versão em português
    pt: z.string().optional(),
  })
  .refine(
    (d) => {
      if (d.status !== 'confirmado') return true;
      const oficial = d.fontes.some((f) => f.tipo === 'oficial');
      const canais = new Set(d.fontes.map((f) => f.canal.trim().toLowerCase()));
      return oficial || canais.size >= 2;
    },
    { message: 'status "confirmado" exige 2 canais diferentes nas fontes (ou 1 fonte oficial)' },
  );

const verbetes = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/enciclopedia' }), schema: esquemaVerbete });
const verbetesEn = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/enciclopedia-en' }), schema: esquemaVerbete });

// ---------- Notícias e rumores: seção à parte das dicas. Aqui uma fonte basta (pedido do Luan, 23/12/2026),
// por isso não existe selo "confirmado": o campo "tipo" diz o que é, e a página sempre mostra de quem veio.
export const TIPOS_NOTICIA = ['oficial', 'noticia', 'rumor'] as const;
export const ASSUNTOS_NOTICIA = ['gta-6', 'gta-online', 'ports', 'rockstar', 'take-two'] as const;

const esquemaNoticia = z.object({
  titulo: z.string().min(10).max(95),
  titulo_seo: z.string().max(62).optional(),
  descricao_seo: z.string().min(70).max(160).optional(),
  resumo: z.string().min(40).max(220),
  // oficial = a Rockstar ou a Take-Two disse; noticia = fato apurado por um veículo; rumor = ninguém confirmou
  tipo: z.enum(TIPOS_NOTICIA),
  assunto: z.enum(ASSUNTOS_NOTICIA),
  // o que aconteceu depois com o rumor (troca a etiqueta sem apagar a página)
  desfecho: z.enum(['confirmado', 'desmentido']).optional(),
  fontes: z.array(fonte).min(1),
  publicado_em: z.coerce.date(),
  atualizado_em: z.coerce.date(),
  historico: z.array(z.object({ data: z.coerce.date(), nota: z.string() })).default([]),
  perguntas: z.array(z.object({ p: z.string().min(8), r: z.string().min(20) })).default([]),
  // só em inglês e espanhol: nome do arquivo da versão em português
  pt: z.string().optional(),
});

const pastaNoticias = (base: string) => defineCollection({ loader: glob({ pattern: '**/*.md', base }), schema: esquemaNoticia });
const noticias = pastaNoticias('./src/content/noticias');
const noticiasEn = pastaNoticias('./src/content/noticias-en');
const noticiasEs = pastaNoticias('./src/content/noticias-es');

export const collections = { dicas, dicasEn, dicasEs, verbetes, verbetesEn, noticias, noticiasEn, noticiasEs };
