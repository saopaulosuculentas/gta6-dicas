// Quiz do GTA 6: sorteia 10 perguntas (5 fatos, 3 senhas, 2 códigos). O melhor resultado fica só neste navegador.
import { leSalvo, gravaSalvo } from './marcas';
import { SETA, type Dir } from './direcional';

type Pergunta = { p: string; o: string[]; certa: string; h: string | null; seq?: string[] };
type Dados = { fatos: { p: string; o: string[]; h: string | null }[]; senhas: { n: string; v: string; h: string }[]; codigos: { n: string; s: string[]; h: string | null }[] };
const CHAVE = 'macetes-quiz';

const mistura = <T,>(a: T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const troca = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w)\}/g, (_, k) => String(v[k]));

/** Três respostas erradas para cada senha: outras senhas do jogo com a mesma quantidade de números. */
export function montaQuiz(d: Dados, tx: Record<string, string>): Pergunta[] {
  const fatos = mistura(d.fatos).slice(0, 5).map((q) => ({ p: q.p, o: q.o, certa: q.o[0], h: q.h }));
  const valores = [...new Set(d.senhas.map((s) => s.v))];
  const senhas = mistura(d.senhas.filter((s) => valores.filter((v) => v.length === s.v.length).length >= 4)).slice(0, 3)
    .map((s) => ({ p: troca(tx.senha, { n: s.n }), certa: s.v, o: [s.v, ...mistura(valores.filter((v) => v !== s.v && v.length === s.v.length)).slice(0, 3)], h: s.h }));
  const codigos = mistura(d.codigos).slice(0, 2)
    .map((c) => ({ p: tx.codigo, certa: c.n, seq: c.s, o: [c.n, ...mistura(d.codigos.filter((x) => x.n !== c.n)).slice(0, 3).map((x) => x.n)], h: c.h }));
  return mistura([...fatos, ...senhas, ...codigos]).map((q) => ({ ...q, o: mistura(q.o) }));
}

export function iniciaQuiz(raiz: HTMLElement) {
  const $ = <E extends HTMLElement>(s: string) => raiz.querySelector<E>(s)!;
  const tx = JSON.parse(raiz.dataset.txt!) as Record<string, string>;
  const dados = JSON.parse(document.getElementById('quiz-dados')!.textContent!) as Dados;
  const jogo = $('[data-jogo]'), fim = $('[data-fim]'), opcoes = $('[data-opcoes]'), resposta = $('[data-resposta]'), segue = $<HTMLButtonElement>('[data-segue]');
  let qs: Pergunta[] = [], n = 0, pontos = 0, erros: Pergunta[] = [];

  const guia = (h: string) => { const a = document.createElement('a'); a.href = h; a.textContent = tx.guia; return a; };
  const mostra = (foca: boolean) => {
    const q = qs[n];
    $('[data-conta]').textContent = troca(tx.de, { a: n + 1, b: qs.length });
    $('[data-barra]').style.width = `${(n / qs.length) * 100}%`;
    $('[data-pergunta]').textContent = q.p;
    const seq = $('[data-seq]');
    seq.hidden = !q.seq;
    seq.innerHTML = (q.seq ?? []).map((d) => `<li class="bt"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="${SETA[d as Dir]}" fill="currentColor"/></svg></li>`).join('');
    seq.setAttribute('aria-label', (q.seq ?? []).map((d) => tx[d]).join(', '));
    resposta.textContent = '';
    segue.hidden = true;
    opcoes.replaceChildren(...q.o.map((o) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o; b.addEventListener('click', () => responde(b, o)); return b; }));
    if (foca) $('[data-pergunta]').focus({ preventScroll: true });
  };
  const responde = (b: HTMLButtonElement, o: string) => {
    const q = qs[n], ok = o === q.certa;
    opcoes.querySelectorAll('button').forEach((x) => { x.disabled = true; if (x.textContent === q.certa) x.classList.add('certa'); });
    if (ok) pontos++; else { b.classList.add('errada'); erros.push(q); }
    resposta.textContent = `${ok ? tx.certo : troca(tx.errado, { r: q.certa })} `;
    if (q.h) { const a = guia(q.h); a.target = '_blank'; a.rel = 'noopener'; resposta.append(a); }
    segue.textContent = n + 1 < qs.length ? tx.proxima : tx.resultado;
    segue.hidden = false;
    segue.focus({ preventScroll: true });
  };
  const acaba = () => {
    jogo.hidden = true; fim.hidden = false;
    const b = qs.length, m = Math.max(pontos, leSalvo<number>(CHAVE, 0));
    gravaSalvo(CHAVE, m);
    $('[data-placar]').textContent = troca(tx.fim, { a: pontos, b });
    $('[data-frase]').textContent = pontos >= 9 ? tx.n3 : pontos >= 6 ? tx.n2 : tx.n1;
    $('[data-melhor]').textContent = troca(tx.melhor, { m, b });
    $('[data-copiado]').textContent = '';
    const lista = $('[data-erros]');
    lista.replaceChildren();
    if (erros.length) {
      const h = document.createElement('h3'); h.textContent = tx.rever;
      const ul = document.createElement('ul');
      erros.forEach((q) => { const li = document.createElement('li'); li.append(`${q.p} ${q.seq ? `(${q.seq.map((d) => tx[d]).join(', ')}) ` : ''}`); const f = document.createElement('b'); f.textContent = q.certa; li.append(f, ' '); if (q.h) li.append(guia(q.h)); ul.append(li); });
      lista.append(h, ul);
    }
    $('[data-placar]').focus({ preventScroll: true });
  };
  const comeca = (foca: boolean) => { qs = montaQuiz(dados, tx); n = 0; pontos = 0; erros = []; fim.hidden = true; jogo.hidden = false; mostra(foca); };

  segue.addEventListener('click', () => { n++; if (n < qs.length) mostra(true); else acaba(); });
  $('[data-outra]').addEventListener('click', () => comeca(true));
  $('[data-partilha]').addEventListener('click', async () => {
    const texto = `${troca(tx.partilha, { a: pontos, b: qs.length })} ${location.origin}${location.pathname}`;
    if (matchMedia('(pointer: coarse)').matches && navigator.share) { try { await navigator.share({ text: texto }); } catch {} return; }
    try { await navigator.clipboard.writeText(texto); $('[data-copiado]').textContent = tx.copiado; } catch { $('[data-copiado]').textContent = texto; }
  });
  comeca(false);
}
