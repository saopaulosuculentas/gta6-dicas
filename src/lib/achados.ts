// O mapa e o Progresso 100% marcam os mesmos itens (mesmos ids). Até 22/12/2026 o mapa salvava numa chave própria:
// aqui as marcações antigas do mapa entram na chave única e a antiga some.
export const CHAVE_ACHADOS = 'macetes-progresso';
const ANTIGA = 'macetes-mapa-achados';

export function juntaMarcasDoMapa() {
  try {
    const velhas = JSON.parse(localStorage.getItem(ANTIGA) || 'null');
    if (!Array.isArray(velhas)) return;
    const atuais = JSON.parse(localStorage.getItem(CHAVE_ACHADOS) || '[]');
    localStorage.setItem(CHAVE_ACHADOS, JSON.stringify([...new Set([...(Array.isArray(atuais) ? atuais : []), ...velhas])]));
    localStorage.removeItem(ANTIGA);
  } catch {}
}
