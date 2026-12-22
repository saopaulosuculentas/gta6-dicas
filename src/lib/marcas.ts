// Marcas salvas no navegador. Sempre relê o que está salvo antes de gravar: a pessoa pode ter outra aba aberta
// (ou outra página do site que usa a mesma chave), e regravar uma lista antiga apagaria o que foi marcado lá.
const memoria = new Map<string, string>(); // navegador que bloqueia o armazenamento: vale só nesta visita

const cru = (k: string) => { try { return localStorage.getItem(k) ?? memoria.get(k) ?? null; } catch { return memoria.get(k) ?? null; } };
export const leSalvo = <V,>(k: string, vazio: V): V => { try { return (JSON.parse(cru(k) || 'null') as V) ?? vazio; } catch { return vazio; } };
export const gravaSalvo = (k: string, v: unknown) => { const s = JSON.stringify(v); try { localStorage.setItem(k, s); memoria.delete(k); } catch { memoria.set(k, s); } };

export const leMarcas = (k: string): Set<string> => { const v = leSalvo<unknown>(k, []); return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []); };
/** Relê, muda e grava. Devolve a lista já atualizada. */
export const mudaMarcas = (k: string, muda: (s: Set<string>) => void): Set<string> => { const s = leMarcas(k); muda(s); gravaSalvo(k, [...s]); return s; };
export const poeMarca = (k: string, id: string, sim: boolean) => mudaMarcas(k, (s) => { sim ? s.add(id) : s.delete(id); });

/** Outra aba gravou, ou a pessoa voltou pelo botão "voltar": a tela precisa se atualizar. */
export const aoMudarFora = (chaves: string[], atualiza: () => void) => {
  addEventListener('storage', (e) => { if (e.key === null || chaves.includes(e.key)) atualiza(); });
  addEventListener('pageshow', (e) => { if (e.persisted) atualiza(); });
};
