// Localizador de botões: tipos, dados e o filtro que roda no navegador (src/views/Comandos.astro).
import DADOS from '../data/controles.json';

type Tres = { pt: string; en: string; es: string };
export type Passo = { modo: 'toque' | 'segurar' | 'repetir' | 'mover'; botoes: string[]; direcao?: 'cima' | 'baixo' | 'esquerda' | 'direita' };
export type Comando = {
  id: string; grupo: string; acao: Tres; passos: Passo[]; xbox_passos?: Passo[]; classico: Passo[] | null; xbox_classico?: Passo[];
  /** nenhuma fonte diz se o esquema Clássico muda este comando */
  classico_incerto?: boolean;
  nota: Tres | null; busca: { pt: string[]; en: string[]; es: string[] }; guia: string | null; fontes: string[]; status: 'confirmado' | 'em-verificacao';
};
export const COMANDOS = DADOS as unknown as Comando[];
export const botoesDe = (p: Passo[]) => [...new Set(p.flatMap((x) => x.botoes))].join(' ');
/** minúsculas, sem acento e sem pontuação, para "analogico" achar "analógico" */
export const limpa = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** nomes dos botões do PS5 numa nota, trocados pelos do Xbox */
const NO_XBOX: Record<string, string> = { L1: 'LB', R1: 'RB', L2: 'LT', R2: 'RT', L3: 'LS', R3: 'RS' };
export const notaXbox = (s: string) => s.replace(/\b[LR][123]\b/g, (b) => NO_XBOX[b]);
