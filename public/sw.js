// Só existe para quem tocou em "Usar sem internet" (src/lib/semInternet.ts).
// Com internet, as páginas vêm da rede como sempre. Sem internet, abre a cópia guardada. Nada é guardado aqui dentro.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const acha = (o) => caches.match(o, { ignoreSearch: true, ignoreVary: true }).catch(() => undefined);
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin) return;
  // a gravação da cópia precisa vir da rede de verdade; o mapa de outros sites fica de fora
  if (q.headers.has('x-guardar') || u.pathname.includes('/embed/')) return;
  e.respondWith((async () => {
    // arquivo de /_astro/ tem código no nome e nunca muda: a cópia vale mesmo se o site novo já apagou o arquivo
    if (u.pathname.startsWith('/_astro/')) return (await acha(q)) ?? fetch(q);
    try {
      const r = await fetch(q);
      return r.status >= 500 ? (await acha(q)) ?? r : r;
    } catch (erro) {
      const guardado = await acha(q);
      if (guardado) return guardado;
      if (q.mode === 'navigate' && q.destination === 'document') {
        const lang = u.pathname.startsWith('/en/') ? '/en/cheats/' : u.pathname.startsWith('/es/') ? '/es/trucos/' : '/codigos/';
        for (const c of [`${u.pathname}/`, lang, '/codigos/', '/en/cheats/', '/es/trucos/']) { const volta = await acha(c); if (volta) return volta; }
      }
      throw erro;
    }
  })());
});
