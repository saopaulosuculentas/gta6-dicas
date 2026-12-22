// "Tela cheia" dos códigos de botões: a pessoa apoia o celular ao lado da TV e segue um botão por vez.
// Entra sozinho em toda sequência desenhada por src/components/Botoes.astro.
type Txt = { abrir: string; fechar: string; passo: (n: number, t: number) => string; proximo: string; voltar: string; deNovo: string; pronto: string; segure: string };
const TXT: Record<string, Txt> = {
  pt: { abrir: 'Tela cheia', fechar: 'Fechar', passo: (n, t) => `Botão ${n} de ${t}`, proximo: 'Próximo', voltar: 'Voltar', deNovo: 'De novo', pronto: 'Pronto!', segure: 'Toque na tela para passar ao próximo botão' },
  en: { abrir: 'Full screen', fechar: 'Close', passo: (n, t) => `Button ${n} of ${t}`, proximo: 'Next', voltar: 'Back', deNovo: 'Again', pronto: 'Done!', segure: 'Tap the screen to go to the next button' },
  es: { abrir: 'Pantalla completa', fechar: 'Cerrar', passo: (n, t) => `Botón ${n} de ${t}`, proximo: 'Siguiente', voltar: 'Atrás', deNovo: 'Otra vez', pronto: '¡Listo!', segure: 'Toca la pantalla para pasar al siguiente botón' },
};

let janela: HTMLDialogElement | undefined;
let abre: (seq: HTMLElement, titulo: string) => void;

function monta(tx: Txt) {
  janela = document.createElement('dialog');
  janela.className = 'telacheia';
  janela.innerHTML = `
    <div class="telacheia__topo"><p data-t></p><button type="button" data-x>×</button></div>
    <button type="button" class="telacheia__atual" data-atual><span data-icone></span><b data-passo aria-live="assertive"></b><small></small></button>
    <div class="telacheia__fila" data-fila></div>
    <div class="telacheia__pe"><button type="button" data-volta></button><button type="button" data-vai></button></div>`;
  document.body.append(janela);
  const $ = (s: string) => janela!.querySelector<HTMLElement>(s)!;
  $('[data-x]').setAttribute('aria-label', tx.fechar);
  $('.telacheia__atual small').textContent = tx.segure;
  $('[data-volta]').textContent = tx.voltar;
  let bts: HTMLElement[] = [];
  let i = 0;
  let trava: { release: () => Promise<void> } | null = null;
  const acorda = async () => { try { trava = await (navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } }).wakeLock?.request('screen') ?? null; } catch {} };

  const pinta = () => {
    const fim = i >= bts.length;
    const icone = $('[data-icone]');
    icone.replaceChildren();
    if (fim) icone.textContent = '✓';
    else {
      const c = document.createElement('i');
      c.className = bts[i].className;
      c.innerHTML = bts[i].innerHTML;
      icone.append(c);
    }
    $('[data-passo]').textContent = fim ? tx.pronto : `${bts[i].title} · ${tx.passo(i + 1, bts.length)}`;
    $('[data-vai]').textContent = fim ? tx.deNovo : tx.proximo;
    ($('[data-volta]') as HTMLButtonElement).disabled = i === 0;
    [...$('[data-fila]').children].forEach((e, j) => { e.classList.toggle('feito', j < i); e.classList.toggle('atual', j === i); });
  };
  const anda = (d: number) => { i = i >= bts.length && d > 0 ? 0 : Math.max(0, Math.min(bts.length, i + d)); pinta(); };
  $('[data-atual]').addEventListener('click', () => anda(1));
  $('[data-vai]').addEventListener('click', () => anda(1));
  $('[data-volta]').addEventListener('click', () => anda(-1));
  $('[data-x]').addEventListener('click', () => janela!.close());
  janela.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') anda(1); if (e.key === 'ArrowLeft') anda(-1); });
  janela.addEventListener('close', () => { trava?.release().catch(() => {}); trava = null; });
  document.addEventListener('visibilitychange', () => { if (janela!.open && document.visibilityState === 'visible') acorda(); });

  abre = (seq, titulo) => {
    bts = [...seq.querySelectorAll<HTMLElement>('.bt')];
    i = 0;
    $('[data-t]').textContent = titulo;
    $('[data-fila]').replaceChildren(...bts.map((b) => { const c = document.createElement('i'); c.className = b.className; c.innerHTML = b.innerHTML; return c; }));
    pinta();
    janela!.showModal();
    $('[data-vai]').focus();
    acorda();
  };
}

export function iniciaTelaCheia() {
  if (!('showModal' in HTMLDialogElement.prototype)) return;
  const tx = TXT[document.documentElement.lang.slice(0, 2)] ?? TXT.pt;
  document.querySelectorAll<HTMLElement>('ol.botoes').forEach((seq) => {
    if (seq.dataset.tela || seq.children.length < 3) return;
    seq.dataset.tela = '1';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'botoes__tela';
    b.textContent = tx.abrir;
    b.addEventListener('click', () => {
      const caixa = seq.closest('.codigo-linha, tr, article, main');
      const titulo = (caixa?.querySelector('h3, strong, h1')?.textContent || document.title).trim();
      if (!janela) monta(tx);
      abre(seq, titulo);
    });
    seq.after(b);
  });
}
