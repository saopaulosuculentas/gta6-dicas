// Planejador de dinheiro (src/views/Planejador.astro): soma o que a pessoa quer comprar e diz quanto falta.
import { aoMudarFora } from './marcas';
const CHAVE = 'macetes-compras';
const CHAVE_SALDO = 'macetes-compras-saldo';
type Metodo = { id: string; n: string; v: number; r: boolean; o?: string; h?: string };

export function iniciaPlanejador() {
  const raiz = document.querySelector<HTMLElement>('[data-planejador]');
  if (!raiz) return;
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const metodos = JSON.parse(document.getElementById('planejador-metodos')!.textContent!) as Metodo[];
  const $ = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s)!;
  const nf = new Intl.NumberFormat(raiz.dataset.formato);
  const dinheiro = (n: number) => raiz.dataset.simbolo + nf.format(Math.round(n));
  const caixas = [...raiz.querySelectorAll<HTMLInputElement>('input[data-item]')];
  const saldo = $<HTMLInputElement>('[data-saldo]');
  const gold = $<HTMLInputElement>('[data-gold]');

  const carrega = () => { try {
    const v = JSON.parse(localStorage.getItem(CHAVE) || '[]');
    if (Array.isArray(v)) caixas.forEach((c) => { c.checked = v.includes(c.dataset.item); });
    const s = JSON.parse(localStorage.getItem(CHAVE_SALDO) || '{}');
    if (Number.isFinite(s?.saldo) && s.saldo > 0) saldo.value = String(s.saldo);
    gold.checked = s?.gold === true;
  } catch {} };
  carrega();
  aoMudarFora([CHAVE, CHAVE_SALDO], () => { carrega(); pinta(); });

  const preco = (c: HTMLInputElement) => Number(c.dataset.preco) * (gold.checked && c.dataset.grupo === 'garagens' ? 0.8 : 1);
  const lerSaldo = () => Math.max(0, Math.min(1e9, Math.floor(Number(saldo.value) || 0)));

  const pinta = () => {
    const tem = lerSaldo();
    const escolhidos = caixas.filter((c) => c.checked);
    const total = escolhidos.reduce((n, c) => n + preco(c), 0);
    const falta = Math.max(0, total - tem);
    caixas.forEach((c) => { c.closest('li')!.querySelector('[data-valor]')!.textContent = dinheiro(preco(c)); });
    $('[data-total]').textContent = dinheiro(total);
    $('[data-falta]').textContent = dinheiro(falta);
    $('[data-barra]').style.width = `${total ? Math.min(100, (100 * tem) / total) : 0}%`;

    // do mais barato ao mais caro: o que já cabe no saldo
    let resta = tem;
    const lista = $('[data-lista]');
    lista.replaceChildren(...[...escolhidos].sort((a, b) => preco(a) - preco(b)).map((c) => {
      const li = document.createElement('li');
      const cabe = preco(c) <= resta;
      if (cabe) resta -= preco(c);
      li.className = cabe ? 'cabe' : '';
      const nome = document.createElement('span');
      nome.textContent = c.dataset.nome!;
      const v = document.createElement('b');
      v.textContent = dinheiro(preco(c));
      const e = document.createElement('small');
      e.textContent = cabe ? tx.jaDa : tx.junte;
      li.append(nome, v, e);
      return li;
    }));
    $('[data-vazio]').hidden = escolhidos.length > 0;
    $('[data-como]').hidden = falta === 0;
    $('[data-pronto]').hidden = !(escolhidos.length && falta === 0);

    if (falta > 0) {
      $('[data-metodos]').replaceChildren(...metodos.map((m) => {
        const tr = document.createElement('tr');
        const vezes = Math.ceil(falta / m.v);
        const nome = document.createElement('td');
        if (m.h) { const a = document.createElement('a'); a.href = m.h; a.textContent = m.n; nome.append(a); } else nome.textContent = m.n;
        if (m.o) { const s = document.createElement('small'); s.textContent = m.o; nome.append(s); }
        const v = document.createElement('td');
        v.textContent = dinheiro(m.v);
        const q = document.createElement('td');
        q.textContent = m.r ? (vezes === 1 ? tx.vez : tx.vezes.replace('{n}', nf.format(vezes))) : vezes === 1 ? tx.umaSo : tx.cobre.replace('{n}', String(Math.max(1, Math.floor((100 * m.v) / falta))));
        tr.append(nome, v, q);
        return tr;
      }));
    }
  };
  const guarda = () => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(caixas.filter((c) => c.checked).map((c) => c.dataset.item)));
      localStorage.setItem(CHAVE_SALDO, JSON.stringify({ saldo: lerSaldo(), gold: gold.checked }));
    } catch {}
    pinta();
  };
  raiz.addEventListener('input', guarda);
  $('[data-limpar]').addEventListener('click', () => { caixas.forEach((c) => { c.checked = false; }); guarda(); });
  raiz.querySelectorAll<HTMLButtonElement>('[data-grupo-todo]').forEach((b) => b.addEventListener('click', () => {
    const g = caixas.filter((c) => c.dataset.grupo === b.dataset.grupoTodo);
    const marcar = !g.every((c) => c.checked);
    g.forEach((c) => { c.checked = marcar; });
    guarda();
  }));
  pinta();
}
