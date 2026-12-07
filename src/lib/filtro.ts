// Filtros das listas da seção Roupas e Lojas, no navegador, em cima do HTML pronto.
// Marcação:
//   <div data-filtro="lista-x"> ... botões <button data-f="tipo" data-v="casual"> (data-v="" = todos)
//                                   <input data-f-busca>  <select data-f-ordem>
//   <ul id="lista-x"> <li data-item data-tipo="casual" data-busca="texto em minúsculas" data-nome="..."> ...
//   <p data-f-vazio hidden> e <span data-f-conta> (mostra quantos itens aparecem)
export function ligaFiltros(): void {
  document.querySelectorAll<HTMLElement>('[data-filtro]').forEach((painel) => {
    const lista = document.getElementById(painel.dataset.filtro!);
    if (!lista) return;
    const itens = [...lista.querySelectorAll<HTMLElement>('[data-item]')];
    const ativos: Record<string, string> = {};
    const busca = painel.querySelector<HTMLInputElement>('[data-f-busca]');
    const ordem = painel.querySelector<HTMLSelectElement>('[data-f-ordem]');
    const vazio = document.querySelector<HTMLElement>(`[data-f-vazio="${painel.dataset.filtro}"]`);
    const conta = document.querySelectorAll<HTMLElement>(`[data-f-conta="${painel.dataset.filtro}"]`);
    const sem = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

    const aplica = () => {
      const q = sem(busca?.value.trim() ?? '');
      let n = 0;
      itens.forEach((el) => {
        const okFiltros = Object.entries(ativos).every(([k, v]) => !v || (el.dataset[k] ?? '').split(' ').includes(v));
        const ok = okFiltros && (!q || sem(el.dataset.busca ?? '').includes(q));
        el.hidden = !ok;
        if (ok) n++;
      });
      if (vazio) vazio.hidden = n > 0;
      conta.forEach((c) => (c.textContent = String(n)));
    };

    painel.querySelectorAll<HTMLButtonElement>('button[data-f]').forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.f!;
        ativos[k] = b.dataset.v ?? '';
        painel.querySelectorAll<HTMLButtonElement>(`button[data-f="${k}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        aplica();
      }),
    );
    busca?.addEventListener('input', aplica);
    ordem?.addEventListener('change', () => {
      const campo = ordem.value; // nome | loja
      const ordenados = [...itens].sort((a, b) => (a.dataset[campo] ?? '').localeCompare(b.dataset[campo] ?? '') || (a.dataset.nome ?? '').localeCompare(b.dataset.nome ?? ''));
      ordenados.forEach((el) => lista.appendChild(el));
    });
    // filtro vindo do endereço: #tipo=casual ou #loja=ammu-nation
    const h = new URLSearchParams(location.hash.slice(1));
    h.forEach((v, k) => {
      const b = painel.querySelector<HTMLButtonElement>(`button[data-f="${k}"][data-v="${CSS.escape(v)}"]`);
      if (b) b.click();
      else if (k === 'loja') { ativos.lojas = v; aplica(); }
    });
    painel.hidden = false;
    aplica();
  });
}
