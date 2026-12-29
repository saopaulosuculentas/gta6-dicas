// Páginas que o Google pode mostrar. As outras continuam no ar para leitores, Bing e ChatGPT,
// mas levam noindex só para o Googlebot e ficam fora do mapa do site (ver agente/google_fica.py).
import lista from '../../dados/google-fica.json';

const FICA = new Set<string>(lista.paginas);
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Recebe o caminho completo (com ou sem a base) e diz se a página está liberada para o Google. */
export const noGoogle = (caminho: string) => FICA.has((base && caminho.startsWith(base) ? caminho.slice(base.length) : caminho).replace(/\/?$/, '/'));
