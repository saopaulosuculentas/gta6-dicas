// Guarda códigos e senhas no aparelho, a pedido da pessoa, para abrir sem internet (public/sw.js entrega a cópia).
// Cada língua tem a sua cópia. Ela é refeita em outra visita a estas páginas, uma vez por dia, para não ficar velha.
import { leSalvo, gravaSalvo } from './marcas';
const CAIXA = 'macetes-sem-internet-';
const DIA = 864e5;
// o aviso no cabeçalho faz o sw.js deixar passar: a cópia nova nunca pode sair da cópia velha
const daRede = (e: string, cache: RequestCache = 'default') => fetch(e, { cache, headers: { 'x-guardar': '1' } });

/** Baixa tudo para uma caixa nova e devolve o nome dela. Se algo falhar, apaga a caixa e avisa quem chamou. */
async function guarda(paginas: string[], prefixo: string) {
  const nome = prefixo + Date.now();
  const caixa = await caches.open(nome);
  try {
    const extras = new Set<string>();
    for (const p of paginas) {
      const r = await daRede(p, 'no-cache');
      if (!r.ok) throw new Error(p);
      const html = await r.clone().text();
      await caixa.put(p, r);
      for (const [, a] of html.matchAll(/(?:href|src)="(\/[^"]+\.(?:css|js|woff2|svg|webmanifest))"/g)) extras.add(a);
    }
    // o CSS chama as fontes, e um script chama outro
    const vistos = new Set<string>();
    while (extras.size > vistos.size) {
      for (const a of [...extras].filter((x) => !vistos.has(x))) {
        vistos.add(a);
        const r = await daRede(a);
        // sem CSS ou script a página não presta (acontece logo depois de publicar): melhor ficar com a cópia anterior
        if (!r.ok) { if (/\.(css|js)$/.test(a)) throw new Error(a); continue; }
        if (/\.(css|js)$/.test(a)) {
          const t = await r.clone().text();
          for (const [, b] of t.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) extras.add(new URL(b, location.origin + a).pathname);
          for (const [, b] of t.matchAll(/["'](\.\/[^"']+\.js)["']/g)) extras.add(new URL(b, location.origin + a).pathname);
        }
        await caixa.put(a, r);
      }
    }
  } catch (e) { await caches.delete(nome); throw e; }
  return nome;
}

export async function iniciaSemInternet(raiz: HTMLElement) {
  if (!('serviceWorker' in navigator) || !('caches' in window)) return;
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const paginas = JSON.parse(raiz.dataset.paginas!) as string[];
  const prefixo = `${CAIXA}${raiz.dataset.lingua}-`, chave = `macetes-sem-internet-${raiz.dataset.lingua}`;
  const botao = raiz.querySelector<HTMLButtonElement>('[data-guarda]')!, tira = raiz.querySelector<HTMLButtonElement>('[data-tira]')!, aviso = raiz.querySelector<HTMLElement>('[data-aviso-offline]')!;
  const ligado = () => leSalvo<number>(chave, 0);
  const caixas = async (p: string) => (await caches.keys()).filter((k) => k.startsWith(p));
  const pinta = () => { botao.hidden = Boolean(ligado()); tira.hidden = !ligado(); };
  let vez = 0; // quem apaga no meio de uma gravação cancela a gravação

  const apaga = async () => {
    gravaSalvo(chave, 0);
    for (const k of await caixas(prefixo)) await caches.delete(k);
    // outra língua ainda guardada: o sw.js continua
    if (!(await caixas(CAIXA)).length) await (await navigator.serviceWorker.getRegistration('/'))?.unregister();
  };
  const faz = async () => {
    const minha = ++vez;
    const nome = await guarda(paginas, prefixo);
    if (minha !== vez) { await caches.delete(nome); return; }
    try { await navigator.serviceWorker.register('/sw.js'); } catch (e) { await caches.delete(nome); throw e; }
    if (minha !== vez) { await apaga(); return; }
    gravaSalvo(chave, Date.now());
    for (const k of await caixas(prefixo)) if (k !== nome) await caches.delete(k);
  };

  // o navegador pode ter apagado a cópia sozinho
  if (ligado() && !(await caixas(prefixo).catch(() => [])).length) gravaSalvo(chave, 0);
  raiz.classList.remove('espera');
  pinta();
  if (ligado()) {
    aviso.textContent = tx.pronto;
    if (navigator.onLine && Date.now() - ligado() > DIA) faz().catch(() => {});
  }
  botao.addEventListener('click', async () => {
    botao.disabled = true; aviso.textContent = tx.guardando;
    try { await faz(); aviso.textContent = tx.pronto; } catch { aviso.textContent = tx.falhou; }
    botao.disabled = false; pinta();
    if (!tira.hidden) tira.focus();
  });
  tira.addEventListener('click', async () => {
    vez++;
    try { await apaga(); } catch {}
    aviso.textContent = tx.tirado; pinta(); botao.focus();
  });
}
