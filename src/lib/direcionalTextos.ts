// Nomes das direções e avisos do controle, nas três línguas.
import { tr, type Lang } from './i18n';

type Txt = { pt: string; en: string; es: string };
export const nomesDir = (lang: Lang) => {
  const L = (o: Txt) => tr(lang, o);
  return { cima: L({ pt: 'Cima', en: 'Up', es: 'Arriba' }), baixo: L({ pt: 'Baixo', en: 'Down', es: 'Abajo' }), esquerda: L({ pt: 'Esquerda', en: 'Left', es: 'Izquierda' }), direita: L({ pt: 'Direita', en: 'Right', es: 'Derecha' }) };
};
export const textosControle = (lang: Lang) => {
  const L = (o: Txt) => tr(lang, o);
  return {
    semControle: L({ pt: 'Tem controle ligado no computador ou no celular? Aperte qualquer botão nele.', en: 'Got a controller connected to your computer or phone? Press any button on it.', es: '¿Tienes un control conectado a la computadora o al celular? Presiona cualquier botón.' }),
    controleSegura: L({ pt: 'Controle ligado. Segure L1 e R1 (LB e RB no Xbox), como no jogo.', en: 'Controller connected. Hold L1 and R1 (LB and RB on Xbox), just like in the game.', es: 'Control conectado. Mantén L1 y R1 (LB y RB en Xbox), como en el juego.' }),
    controlePronto: L({ pt: 'Agora digite no direcional.', en: 'Now enter it on the D-pad.', es: 'Ahora escríbelo en la cruceta.' }),
  };
};
