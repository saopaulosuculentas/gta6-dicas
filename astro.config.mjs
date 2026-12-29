import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { SITE, temDominio } from './site.config.mjs';

// Data da última atualização de cada dica, para o mapa do site (lastmod).
// O Google usa essa data para saber quais páginas mudaram e voltar a ler primeiro.
// Seções em inglês: endereço -> código interno da categoria
const CAT_EN = { cheats: 'codigos', 'easter-eggs': 'easter-eggs', 'secrets-and-locations': 'segredos-e-locais', money: 'dinheiro', tips: 'dicas', guides: 'guias' };
// Seções em espanhol
const CAT_ES = { trucos: 'codigos', 'easter-eggs': 'easter-eggs', 'secretos-y-ubicaciones': 'segredos-e-locais', dinero: 'dinheiro', consejos: 'dicas', guias: 'guias' };
// Só entram no mapa do site as páginas liberadas para o Google (dados/google-fica.json).
const FICA = new Set(JSON.parse(readFileSync(new URL('./dados/google-fica.json', import.meta.url), 'utf8')).paginas);
const atualizacoes = {};
const categoriaDe = {};
// Imagens de cada dica (quadros e mini mapa), para a busca por imagens do Google.
const imagensDe = {};
const miniMapas = JSON.parse(readFileSync(new URL('./src/data/mini-mapas.json', import.meta.url), 'utf8'));
const endImg = (arq) => new URL(`${temDominio ? '' : SITE.provisorio.base}/img/${arq}`, temDominio ? SITE.dominio : SITE.provisorio.site).href;
for (const [pasta, prefixo] of [['./src/content/dicas/', ''], ['./src/content/dicas-en/', 'en:'], ['./src/content/dicas-es/', 'es:']]) {
  const url = new URL(pasta, import.meta.url);
  let arquivos = [];
  try { arquivos = readdirSync(url); } catch { continue; }
  for (const arq of arquivos) {
    if (!arq.endsWith('.md')) continue;
    const texto = readFileSync(new URL(arq, url), 'utf8');
    const data = texto.match(/^atualizado_em:\s*"?([^"\n]+)"?/m)?.[1];
    const cat = texto.match(/^categoria:\s*(\S+)/m)?.[1];
    const slug = prefixo + arq.replace(/\.md$/, '');
    if (data) atualizacoes[slug] = new Date(data);
    if (cat) categoriaDe[slug] = cat;
    const cabeca = texto.split('\n---')[0];
    const slugPt = prefixo ? cabeca.match(/^pt:\s*"([^"]+)"/m)?.[1] : slug;
    const mini = slugPt && miniMapas[slugPt];
    imagensDe[slug] = [
      ...[...cabeca.matchAll(/arquivo:\s*"([^"]+)"/g)].map((m) => endImg(m[1])),
      ...(mini ? [endImg(`mini-mapa/${slugPt}.webp?v=${mini.marca}`)] : []),
    ];
  }
}
// Notícias e rumores: endereço completo -> data da última atualização
const ROTAS_NOTICIAS = { noticias: '/noticias-e-rumores/', 'noticias-en': '/en/news-and-rumors/', 'noticias-es': '/es/noticias-y-rumores/' };
const noticiaEm = {};
for (const [pasta, rota] of Object.entries(ROTAS_NOTICIAS)) {
  const url = new URL(`./src/content/${pasta}/`, import.meta.url);
  let arquivos = [];
  try { arquivos = readdirSync(url); } catch { continue; }
  for (const arq of arquivos.filter((a) => a.endsWith('.md'))) {
    const data = readFileSync(new URL(arq, url), 'utf8').match(/^atualizado_em:\s*"?([^"\n]+)"?/m)?.[1];
    if (!data) continue;
    const quando = new Date(data);
    noticiaEm[`${rota}${arq.replace(/\.md$/, '')}/`] = quando;
    if (!noticiaEm[rota] || noticiaEm[rota] < quando) noticiaEm[rota] = quando;
  }
}
const maisRecente = (lista) => (lista.length ? new Date(Math.max(...lista.map((d) => d.getTime()))) : undefined);
const geral = maisRecente(Object.values(atualizacoes));
const porCategoria = {};
for (const [slug, data] of Object.entries(atualizacoes)) {
  (porCategoria[(slug.match(/^(en|es):/)?.[0] ?? '') + categoriaDe[slug]] ??= []).push(data);
}

export default defineConfig({
  site: temDominio ? SITE.dominio : SITE.provisorio.site,
  base: temDominio ? '/' : SITE.provisorio.base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Um mapa por língua (sitemap-en-0.xml e sitemap-es-0.xml; o português fica em sitemap-pages-0.xml).
      // O índice continua no mesmo endereço e lista os três; assim o Search Console mostra quantas de cada língua entraram.
      chunks: {
        en: (item) => (new URL(item.url).pathname.replace(SITE.provisorio.base, '').startsWith('/en/') ? item : undefined),
        es: (item) => (new URL(item.url).pathname.replace(SITE.provisorio.base, '').startsWith('/es/') ? item : undefined),
      },
      filter: (url) => FICA.has(new URL(url).pathname.replace(temDominio ? '' : SITE.provisorio.base, '')) && !url.includes('/dica/exemplo') && !url.includes('/embed/') && !url.includes('/salvas/') && !url.includes('/en/saved/') && !url.includes('/es/guardados/') && !/\/(entrar|sign-in|conta|account|cuenta|perfil|profile)\/$/.test(url) && !/\/(mural|feed|muro)\/$/.test(url),
      serialize(item) {
        const caminho = new URL(item.url).pathname.replace(SITE.provisorio.base, '');
        const ingles = caminho.startsWith('/en/');
        const espanhol = caminho.startsWith('/es/');
        const pasta = ingles ? 'tip' : espanhol ? 'guia' : 'dica';
        const pre = ingles ? 'en:' : espanhol ? 'es:' : '';
        const slugDica = caminho.match(new RegExp(`^${ingles ? '/en' : espanhol ? '/es' : ''}/${pasta}/([^/]+)/`))?.[1];
        const dica = slugDica && pre + slugDica;
        const secao = caminho.match(ingles || espanhol ? /^\/e[ns]\/([^/]+)\/$/ : /^\/([^/]+)\/$/)?.[1];
        const categoria = secao && (ingles ? CAT_EN[secao] && 'en:' + CAT_EN[secao] : espanhol ? CAT_ES[secao] && 'es:' + CAT_ES[secao] : secao);
        if (noticiaEm[caminho]) {
          item.lastmod = noticiaEm[caminho].toISOString();
          item.priority = Object.values(ROTAS_NOTICIAS).includes(caminho) ? 0.9 : 0.7;
          item.changefreq = 'hourly';
        } else if (dica && atualizacoes[dica]) {
          item.lastmod = atualizacoes[dica].toISOString();
          item.priority = 0.8;
          item.changefreq = 'daily';
          if (imagensDe[dica]?.length) item.img = imagensDe[dica].map((url) => ({ url }));
        } else if (categoria && porCategoria[categoria]) {
          item.lastmod = maisRecente(porCategoria[categoria]).toISOString();
          item.priority = 0.9;
          item.changefreq = 'hourly';
        } else if (caminho === '/' || caminho === '' || caminho === '/en/' || caminho === '/es/') {
          if (geral) item.lastmod = geral.toISOString();
          item.priority = 1.0;
          item.changefreq = 'hourly';
        } else if (caminho === '/novidades/' || caminho === '/en/news/' || caminho === '/es/novedades/') {
          if (geral) item.lastmod = geral.toISOString();
          item.changefreq = 'hourly';
        }
        return item;
      },
    }),
  ],
  // Só na cópia local (dev e preview): bloqueia anúncio e contador de visitas, para os nossos
  // testes não entrarem nos números do AdSense. Não muda nada no site publicado.
  server: { port: 4326, headers: { 'Content-Security-Policy': "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://challenges.cloudflare.com" } },
});
