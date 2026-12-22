// Liga as listas de src/components/Rastreador.astro: marcar, contar, filtrar e salvar no navegador.
import { leMarcas, mudaMarcas, leSalvo, gravaSalvo, aoMudarFora } from './marcas';

const limpo = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function inicia(raiz: HTMLElement) {
  const chave = raiz.dataset.rastreador!;
  const valor = Number(raiz.dataset.valor || 0);
  const q = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s);
  const qq = <E extends HTMLElement>(s: string) => [...raiz.querySelectorAll<E>(s)];
  const marcas = qq<HTMLInputElement>('[data-marca]');
  const esconder = q<HTMLInputElement>('[data-esconder]')!;
  const busca = q<HTMLInputElement>('[data-busca]');
  const botoes = qq<HTMLButtonElement>('[data-filtro]');
  const proximo = q('[data-proximo]')!;
  let feitos = leMarcas(chave);
  let contas = leSalvo<Record<string, number>>(`${chave}-n`, {});
  const numero = new Intl.NumberFormat(raiz.dataset.lang === 'en' ? 'en-US' : raiz.dataset.lang === 'es' ? 'es-MX' : 'pt-BR');
  const textos = new Map(qq('[data-item]').map((li) => [li, limpo(li.textContent || '')]));
  let filtro = '';

  /** Muda só o que a pessoa tocou, em cima do que está salvo agora. */
  const salva = (marca: Record<string, boolean>, conta: Record<string, number> = {}) => {
    feitos = mudaMarcas(chave, (s) => Object.entries(marca).forEach(([id, sim]) => { sim ? s.add(id) : s.delete(id); }));
    if (Object.keys(conta).length) { contas = { ...leSalvo<Record<string, number>>(`${chave}-n`, {}), ...conta }; gravaSalvo(`${chave}-n`, contas); }
    sincroniza();
  };
  /** Põe na tela o que está salvo. */
  const sincroniza = () => {
    marcas.forEach((c) => (c.checked = feitos.has(c.dataset.marca!)));
    qq('[data-contador]').forEach((k) => {
      const id = k.dataset.contador!;
      k.querySelector('input')!.value = String(feitos.has(id) ? Number(k.dataset.alvo) : contas[id] || 0);
    });
    pinta();
  };
  const contador = (id: string) => q(`[data-contador="${CSS.escape(id)}"]`);

  const pinta = () => {
    let n = 0;
    qq('[data-grupo]').forEach((g) => {
      const cx = [...g.querySelectorAll<HTMLInputElement>('[data-marca]')];
      const f = cx.filter((c) => c.checked).length;
      n += f;
      qq(`[data-conta-grupo="${g.dataset.grupo}"]`).forEach((el) => (el.textContent = `${f}/${cx.length}`));
      g.querySelector<HTMLElement>('[data-barra-grupo]')!.style.width = `${(100 * f) / cx.length}%`;
      g.classList.toggle('progresso__grupo--ok', f === cx.length);
    });
    // não arredonda para 100% antes da hora
    const pct = n === marcas.length ? 100 : Math.floor((100 * n) / marcas.length);
    q('[data-feitos-total]')!.textContent = String(n);
    q('[data-pct-total]')!.textContent = `${pct}%`;
    q('[data-barra-total]')!.style.width = `${pct}%`;
    const v = q('[data-valor-total]');
    if (v) v.textContent = `${raiz.dataset.lang === 'pt' ? 'US$ ' : '$'}${numero.format(n * valor)}`;

    const falta = marcas.find((c) => !c.checked);
    proximo.hidden = n === 0;
    proximo.textContent = '';
    if (falta) {
      const a = document.createElement('a');
      a.href = `#${falta.dataset.marca}`;
      a.textContent = falta.closest('label')!.querySelector('strong')!.textContent;
      proximo.append(`${proximo.dataset.rotulo}: `, a);
    } else proximo.textContent = proximo.dataset.fim || '';
    mostra();
  };

  const mostra = () => {
    const termo = limpo(busca?.value.trim() || '');
    let vistos = 0;
    qq('[data-grupo]').forEach((g) => {
      let nog = 0;
      g.querySelectorAll<HTMLElement>('[data-item]').forEach((li) => {
        const feito = li.querySelector<HTMLInputElement>('[data-marca]')!.checked;
        const ok = (!esconder.checked || !feito) && (!filtro || (li.dataset.filtrosItem || '').split(' ').includes(filtro)) && (!termo || textos.get(li)!.includes(termo));
        li.hidden = !ok;
        if (ok) nog++;
      });
      g.hidden = nog === 0;
      vistos += nog;
    });
    q('[data-vazio]')!.hidden = vistos > 0;
  };

  marcas.forEach((c) => {
    c.addEventListener('change', () => {
      const id = c.dataset.marca!;
      const conta: Record<string, number> = {};
      // marcar completa a contagem; desmarcar volta para o que a pessoa tinha contado
      const k = contador(id);
      if (k) {
        const alvo = Number(k.dataset.alvo);
        if (c.checked) conta[id] = alvo;
        else if ((contas[id] || 0) >= alvo) conta[id] = 0;
      }
      salva({ [id]: c.checked }, conta);
    });
  });

  qq('[data-contador]').forEach((k) => {
    const id = k.dataset.contador!;
    const alvo = Number(k.dataset.alvo);
    const campo = k.querySelector('input')!;
    k.hidden = false;
    const poe = (v: number) => {
      const n = Math.max(0, Math.min(alvo, Math.round(v) || 0));
      salva({ [id]: n >= alvo }, { [id]: n });
    };
    k.querySelector('[data-menos]')!.addEventListener('click', () => poe(Number(campo.value) - 1));
    k.querySelector('[data-mais]')!.addEventListener('click', () => poe(Number(campo.value) + 1));
    campo.addEventListener('change', () => poe(Number(campo.value)));
  });

  qq<HTMLButtonElement>('[data-ate]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', () => {
      // "cheguei até aqui": marca tudo antes desta e não mexe no resto
      const i = marcas.findIndex((c) => c.dataset.marca === b.dataset.ate);
      salva(Object.fromEntries(marcas.slice(0, i).map((c) => [c.dataset.marca!, true])));
    });
  });

  botoes.forEach((b) => b.addEventListener('click', () => {
    filtro = b.dataset.filtro || '';
    botoes.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    mostra();
  }));
  busca?.addEventListener('input', mostra);
  esconder.addEventListener('change', mostra);
  const limpar = q<HTMLButtonElement>('[data-limpar]')!;
  limpar.addEventListener('click', () => {
    if ((!feitos.size && !Object.keys(contas).length) || !confirm(limpar.dataset.pergunta || '')) return;
    feitos = mudaMarcas(chave, (s) => s.clear());
    contas = {}; gravaSalvo(`${chave}-n`, contas);
    sincroniza();
  });
  q('[data-acoes]')!.hidden = false;
  if (botoes.length || busca) q('[data-filtros]')!.hidden = false;
  sincroniza();
  aoMudarFora([chave, `${chave}-n`], () => { feitos = leMarcas(chave); contas = leSalvo(`${chave}-n`, {}); sincroniza(); });
}

export const iniciaRastreadores = () => document.querySelectorAll<HTMLElement>('[data-rastreador]').forEach(inicia);
