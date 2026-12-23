// "Que código é este?": filtra a lista (já pronta no HTML) pela sequência digitada.
import { ligaDirecional, SETA, type Dir } from './direcional';

export function iniciaQueCodigo(raiz: HTMLElement) {
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const trilha = raiz.querySelector<HTMLElement>('[data-trilha]')!, conta = document.querySelector<HTMLElement>('[data-conta]')!;
  const itens = [...document.querySelectorAll<HTMLElement>('[data-lista] > li')].map((el) => ({ el, seq: el.dataset.seq! }));
  const maior = Math.max(...itens.map((i) => i.seq.split(' ').length));
  let dig: Dir[] = [];

  const mostra = () => {
    trilha.innerHTML = dig.map((d) => `<li class="bt"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="${SETA[d]}" fill="currentColor"/></svg></li>`).join('');
    trilha.setAttribute('aria-label', dig.map((d) => tx[d]).join(', '));
    const s = dig.join(' ');
    const comeca = itens.filter((i) => `${i.seq} `.startsWith(s ? `${s} ` : ''));
    const lista = comeca.length ? comeca : itens.filter((i) => ` ${i.seq} `.includes(` ${s} `));
    const exato = s ? itens.find((i) => i.seq === s) : undefined;
    itens.forEach((i) => { i.el.hidden = !lista.includes(i); i.el.classList.toggle('certo', i === exato); });
    const n = lista.length;
    conta.textContent = !s ? tx.vazio
      : exato && comeca.length === 1 ? `${tx.achou} ${exato.el.querySelector('a')?.textContent?.trim() ?? ''}`
      : !n ? tx.nada
      : !comeca.length ? (n === 1 ? tx.meio1 : tx.meio.replace('{n}', String(n)))
      : n === 1 ? (lista[0].seq.split(' ').length - dig.length === 1 ? tx.falta1 : tx.faltam.replace('{n}', String(lista[0].seq.split(' ').length - dig.length)))
      : tx.comecam.replace('{n}', String(n));
  };
  ligaDirecional(raiz, tx, (d) => { if (dig.length < maior) { dig.push(d); mostra(); } });
  raiz.querySelector('[data-apaga]')!.addEventListener('click', () => { dig.pop(); mostra(); });
  raiz.querySelector('[data-limpa]')!.addEventListener('click', () => { dig = []; mostra(); });
  mostra();
}
