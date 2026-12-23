// Escolhas da história e o que cada opção muda: cada decisão sai de uma dica CONFIRMADA (o slug em `dica`).
// Nada aqui é nosso: missão, opções e efeitos estão escritos na dica indicada. Quando a dica não diz o efeito, o texto diz isso.
// O selo e o link saem da dica no build (src/views/Escolhas.astro); se a dica deixar de ser confirmada, a decisão some.
// Ficaram de fora: Nicole (depende de fazer o Cartel Heist perfeito, não é uma opção na tela), Gustavo em Child's Play (só o GamesRadar+ fala da escolha), Frankie/Delights (dica em verificação) e a escolha do carro grátis do cap. 4 (não é decisão de história).
type Txt = { pt: string; en: string; es: string };

export type Opcao = {
  nome: Txt;
  efeito: Txt;
  /** a dica de origem recomenda esta opção */
  sugerida?: boolean;
};

export type Decisao = {
  id: string;
  cap: 1 | 2 | 3 | 4 | 5;
  dica: string;
  /** missão ou momento, como a dica escreve */
  missao: Txt;
  pergunta: Txt;
  opcoes: Opcao[];
  /** o que a dica diz sobre o efeito no final */
  final: Txt;
};

const NAO_DIZ_FINAL: Txt = { pt: 'A dica não diz o efeito no final.', en: 'The guide does not say how it affects the ending.', es: 'La guía no dice el efecto en el final.' };

export const ESCOLHAS: Decisao[] = [
  // ---------- capítulo 1 ----------
  { id: 'arnold', cap: 1, dica: 'matar-ou-poupar-arnold-gta-6',
    missao: { pt: 'Missão Hey Arnold! (depois de Pipework)', en: 'Hey Arnold! mission (after Pipework)', es: 'Misión Hey Arnold! (después de Pipework)' },
    pergunta: { pt: 'Matar ou poupar o Arnold no fim do píer?', en: 'Kill or spare Arnold at the end of the pier?', es: '¿Matar o perdonar a Arnold al final del muelle?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Poupar (Spare)', en: 'Spare', es: 'Perdonar (Spare)' },
        efeito: { pt: 'O Jason ameaça e solta o Arnold. Puxa o perfil criminal para o lado limpo. Na festa, o Jason garante ao Brian que o Arnold vai ficar de boca fechada. O PC Gamer fala numa aparição mais adiante, que ainda não foi mostrada.', en: 'Jason threatens Arnold and lets him go. Pushes your criminal profile toward the clean side. At the party, Jason tells Brian that Arnold will keep quiet. PC Gamer mentions a later appearance that nobody has shown yet.', es: 'Jason amenaza a Arnold y lo suelta. Empuja el perfil criminal hacia el lado limpio. En la fiesta, Jason le asegura a Brian que Arnold no dirá nada. PC Gamer habla de una aparición más adelante que aún no se ha mostrado.' } },
      { nome: { pt: 'Matar (no píer ou na perseguição)', en: 'Kill (on the pier or during the chase)', es: 'Matar (en el muelle o en la persecución)' },
        efeito: { pt: 'Puxa o perfil criminal para o lado violento e não dá nenhuma vantagem. Na festa, o Jason diz ao Brian que já está resolvido.', en: 'Pushes your criminal profile toward the violent side and gives no advantage. At the party, Jason tells Brian it is handled.', es: 'Empuja el perfil criminal hacia el lado violento y no da ninguna ventaja. En la fiesta, Jason le dice a Brian que ya está resuelto.' } },
      { nome: { pt: 'Não fazer nada', en: 'Do nothing', es: 'No hacer nada' },
        efeito: { pt: 'O Arnold vai embora. Conta igual a poupar, segundo o PC Gamer.', en: 'Arnold walks away. Counts the same as sparing him, according to PC Gamer.', es: 'Arnold se va. Cuenta igual que perdonarlo, según PC Gamer.' } },
    ],
    final: { pt: 'A cena seguinte é praticamente a mesma. O efeito no final não foi mostrado.', en: 'The next cutscene is almost the same. No effect on the ending has been shown.', es: 'La escena siguiente es casi la misma. No se ha mostrado efecto en el final.' } },

  // ---------- capítulo 3 ----------
  { id: 'estatua-halifax', cap: 3, dica: 'estatua-benedict-halifax-gta-6',
    missao: { pt: 'Missão Dubious Provenance (4ª do capítulo 3)', en: 'Dubious Provenance mission (4th in chapter 3)', es: 'Misión Dubious Provenance (4.ª del capítulo 3)' },
    pergunta: { pt: 'Dar ou recusar a estátua ao Benedict Halifax?', en: 'Give the statue to Benedict Halifax or refuse?', es: '¿Dar o rechazar la estatua a Benedict Halifax?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Dar (Give)', en: 'Give', es: 'Dar (Give)' },
        efeito: { pt: 'Ganha o relógio Crowex Octane "Bobby Ambrose" como garantia e a missão segue para a parte 2.', en: 'You get the Crowex Octane "Bobby Ambrose" watch as collateral and the mission moves on to part 2.', es: 'Recibes el reloj Crowex Octane "Bobby Ambrose" como garantía y la misión pasa a la parte 2.' } },
      { nome: { pt: 'Recusar (Reject)', en: 'Reject', es: 'Rechazar (Reject)' },
        efeito: { pt: 'A estátua fica com você. Aparece o objetivo de ligar para o Halifax depois. Se nunca ligar, as partes 2 e 3 somem no fim do capítulo 3.', en: 'You keep the statue. An objective appears to call Halifax later. If you never call, parts 2 and 3 disappear when chapter 3 ends.', es: 'Te quedas la estatua. Aparece el objetivo de llamar a Halifax después. Si nunca llamas, las partes 2 y 3 desaparecen al final del capítulo 3.' } },
    ],
    final: { pt: 'Não muda o resultado da história, segundo a PowerPyx: a estátua sempre volta para você.', en: 'Does not change the story outcome, according to PowerPyx: the statue always comes back to you.', es: 'No cambia el resultado de la historia, según PowerPyx: la estatua siempre vuelve a ti.' } },
  { id: 'confiar-halifax', cap: 3, dica: 'estatua-benedict-halifax-gta-6',
    missao: { pt: 'Dubious Provenance, no motel ao lado da loja de antiguidades', en: 'Dubious Provenance, at the motel next to the antique store', es: 'Dubious Provenance, en el motel junto a la tienda de antigüedades' },
    pergunta: { pt: 'Confiar ou não no Halifax?', en: 'Trust Halifax or not?', es: '¿Confiar o no en Halifax?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Confiar', en: 'Trust him', es: 'Confiar' },
        efeito: { pt: 'Ele some de novo. Mais tarde a Evelyn entra em contato, e a missão segue para a perseguição e o saque. O Beebom recomenda, e o PowerPyx diz que é o que libera a parte 3.', en: 'He disappears again. Later Evelyn gets in touch, and the mission leads to the chase and the loot. Beebom recommends it, and PowerPyx says it is what opens part 3.', es: 'Desaparece otra vez. Más tarde Evelyn se pone en contacto, y la misión lleva a la persecución y al botín. Beebom lo recomienda, y PowerPyx dice que es lo que abre la parte 3.' } },
      { nome: { pt: 'Não confiar', en: 'Don’t trust him', es: 'No confiar' },
        efeito: { pt: 'As fontes não concordam: GamesRadar+ e Dexerto recomendam esta, porque o final chega antes; o Beebom diz que a missão acaba ali, sem recompensa.', en: 'Sources split: GamesRadar+ and Dexerto recommend this one, because the ending comes sooner; Beebom says the mission ends there with no reward.', es: 'Las fuentes no coinciden: GamesRadar+ y Dexerto recomiendan esta, porque el final llega antes; Beebom dice que la misión acaba ahí, sin recompensa.' } },
    ],
    final: NAO_DIZ_FINAL },
  { id: 'poupar-halifax', cap: 3, dica: 'estatua-benedict-halifax-gta-6',
    missao: { pt: 'Fim de Dubious Provenance', en: 'End of Dubious Provenance', es: 'Final de Dubious Provenance' },
    pergunta: { pt: 'Atirar ou poupar o Halifax?', en: 'Shoot or spare Halifax?', es: '¿Disparar o perdonar a Halifax?' },
    opcoes: [
      { nome: { pt: 'Atirar', en: 'Shoot', es: 'Disparar' },
        efeito: { pt: 'Piora o seu perfil criminal e atrai a polícia, segundo o GamesRadar+ e o Beebom. A estátua volta para você.', en: 'Hurts your criminal profile and draws the police, according to GamesRadar+ and Beebom. You get the statue back.', es: 'Empeora tu perfil criminal y atrae a la policía, según GamesRadar+ y Beebom. La estatua vuelve a ti.' } },
      { sugerida: true, nome: { pt: 'Poupar', en: 'Spare', es: 'Perdonar' },
        efeito: { pt: 'Não mexe no perfil criminal e sobra tempo para pegar o saque. A estátua volta para você nos dois casos.', en: 'Leaves your criminal profile alone and gives you time to grab the loot. You get the statue back either way.', es: 'No afecta al perfil criminal y te deja tiempo para coger el botín. La estatua vuelve a ti en los dos casos.' } },
    ],
    final: NAO_DIZ_FINAL },
  { id: 'furry', cap: 3, dica: 'resgate-furry-no-paws-clause-gta-6',
    missao: { pt: 'No Paws Clause (missão secreta, de noite em Crosstown, a partir do capítulo 3)', en: 'No Paws Clause (secret mission, at night in Crosstown, from chapter 3)', es: 'No Paws Clause (misión secreta, de noche en Crosstown, desde el capítulo 3)' },
    pergunta: { pt: 'Dinheiro ou a arma do Chase?', en: 'Cash or Chase’s gun?', es: '¿Dinero o el arma de Chase?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Furry DW-9', en: 'Furry DW-9', es: 'Furry DW-9' },
        efeito: { pt: 'Submetralhadora decorada que só é oferecida uma vez.', en: 'A decorated SMG that is only offered once.', es: 'Subfusil decorado que solo se ofrece una vez.' } },
      { nome: { pt: 'Dinheiro', en: 'Cash', es: 'Dinero' },
        efeito: { pt: 'US$ 12.500 na oferta que o MrDalekJD recebeu. O PowerPyx diz que o valor vai até US$ 15.000, conforme o ponto da história.', en: '$12,500 in the offer MrDalekJD got. PowerPyx says it goes up to $15,000 depending on how far into the story you are.', es: '12.500 $ en la oferta que recibió MrDalekJD. PowerPyx dice que llega hasta 15.000 $ según el punto de la historia.' } },
    ],
    final: NAO_DIZ_FINAL },

  // ---------- capítulo 4 ----------
  { id: 'eddie-acosta', cap: 4, dica: 'antes-de-terminar-capitulo-4-gta-6',
    missao: { pt: 'Festa do Eddie Acosta, no terraço do Heathcliff Heights', en: 'Eddie Acosta’s party, on the Heathcliff Heights rooftop', es: 'Fiesta de Eddie Acosta, en la azotea de Heathcliff Heights' },
    pergunta: { pt: 'Investir no negócio do Eddie?', en: 'Invest in Eddie’s scheme?', es: '¿Invertir en el negocio de Eddie?' },
    opcoes: [
      { nome: { pt: 'Pagar', en: 'Pay', es: 'Pagar' },
        efeito: { pt: 'Só dá uma imagem (NFT) no celular. Não vem carro, missão nem dinheiro depois. O valor pedido foi US$ 20 mil nos vídeos (guias escritos falam em US$ 50 mil).', en: 'Only gives you an image (NFT) on your phone. No car, mission or money follows. The price was $20,000 in videos (written guides say $50,000).', es: 'Solo da una imagen (NFT) en el teléfono. No llega coche, misión ni dinero después. El precio fue 20.000 $ en los vídeos (las guías escritas hablan de 50.000 $).' } },
      { nome: { pt: 'Intimidar', en: 'Intimidate', es: 'Intimidar' },
        efeito: { pt: 'Não adianta: a porta continua trancada.', en: 'Does nothing: the door stays locked.', es: 'No sirve: la puerta sigue cerrada.' } },
      { sugerida: true, nome: { pt: 'Recusar', en: 'Refuse', es: 'Rechazar' },
        efeito: { pt: 'Não custa nada.', en: 'Costs nothing.', es: 'No cuesta nada.' } },
    ],
    final: NAO_DIZ_FINAL },
  { id: 'bad-driver', cap: 4, dica: 'antes-de-terminar-capitulo-4-gta-6',
    missao: { pt: 'Trabalho Bad Driver, da Andrea, em Millport (some ao começar Power Play)', en: 'Andrea’s Bad Driver job, in Millport (gone once Power Play starts)', es: 'Trabajo Bad Driver, de Andrea, en Millport (desaparece al empezar Power Play)' },
    pergunta: { pt: 'Qual opção escolher no fim do Bad Driver?', en: 'Which option to pick at the end of Bad Driver?', es: '¿Qué opción elegir al final de Bad Driver?' },
    opcoes: [
      { nome: { pt: 'A opção que paga', en: 'The paying option', es: 'La opción que paga' },
        efeito: { pt: 'US$ 20 mil.', en: '$20,000.', es: '20.000 $.' } },
      { nome: { pt: 'A outra opção', en: 'The other option', es: 'La otra opción' },
        efeito: { pt: 'Libera um trabalho novo. A dica não diz qual.', en: 'Unlocks a new job. The guide does not say which.', es: 'Desbloquea un trabajo nuevo. La guía no dice cuál.' } },
    ],
    final: NAO_DIZ_FINAL },
  { id: 'headliners-convidados', cap: 4, dica: 'headliners-quem-deixar-entrar-gta-6',
    missao: { pt: 'Missão Headliners, na porta do clube VYB', en: 'Headliners mission, at the door of the VYB club', es: 'Misión Headliners, en la puerta del club VYB' },
    pergunta: { pt: 'Quem deixar entrar na boate?', en: 'Who should you let into the club?', es: '¿A quién dejar entrar al club?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Donatello Lambrini, KD e Game Developer', en: 'Donatello Lambrini, KD and Game Developer', es: 'Donatello Lambrini, KD y Game Developer' },
        efeito: { pt: 'O trio que o GamesRadar+ e o PowerPyx recomendam: o Donatello tem de longe mais seguidores, o KD vem em segundo e o Game Developer paga US$ 50.000 na porta.', en: 'The trio GamesRadar+ and PowerPyx recommend: Donatello has by far the most followers, KD is second and the Game Developer pays $50,000 at the door.', es: 'El trío que recomiendan GamesRadar+ y PowerPyx: Donatello tiene de lejos más seguidores, KD es segundo y el Game Developer paga 50.000 $ en la puerta.' } },
      { nome: { pt: 'Jimmy De Santa ou VIP', en: 'Jimmy De Santa or the VIP', es: 'Jimmy De Santa o el VIP' },
        efeito: { pt: 'Oferecem US$ 35.000 e US$ 20.000 na porta, mas têm bem menos seguidores que o Donatello e o KD, e eles contam no dinheiro da noite.', en: 'They offer $35,000 and $20,000 at the door, but have far fewer followers than Donatello and KD, and followers count toward the night’s money.', es: 'Ofrecen 35.000 $ y 20.000 $ en la puerta, pero tienen muchos menos seguidores que Donatello y KD, y eso cuenta para el dinero de la noche.' } },
    ],
    final: { pt: 'Só muda o dinheiro do fim da missão, segundo o GamesRadar+.', en: 'Only changes the money at the end of the mission, according to GamesRadar+.', es: 'Solo cambia el dinero del final de la misión, según GamesRadar+.' } },
  { id: 'headliners-mesa', cap: 4, dica: 'headliners-quem-deixar-entrar-gta-6',
    missao: { pt: 'Headliners, quando a Sexxy Red chega', en: 'Headliners, when Sexxy Red arrives', es: 'Headliners, cuando llega Sexxy Red' },
    pergunta: { pt: 'Quem tirar da mesa VIP?', en: 'Who should you move off the VIP table?', es: '¿A quién sacar de la mesa VIP?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Game Developer', en: 'Game Developer', es: 'Game Developer' },
        efeito: { pt: 'Já pagou na porta, tem poucos seguidores e sai sem reclamar. O Jimmy De Santa também serve, segundo o GamesRadar+.', en: 'Already paid at the door, has few followers and leaves without a fuss. Jimmy De Santa also works, according to GamesRadar+.', es: 'Ya pagó en la puerta, tiene pocos seguidores y se va sin quejarse. Jimmy De Santa también sirve, según GamesRadar+.' } },
      { nome: { pt: 'Donatello Lambrini ou KD', en: 'Donatello Lambrini or KD', es: 'Donatello Lambrini o KD' },
        efeito: { pt: 'São os que trazem mais seguidores, e convidado famoso insatisfeito pesa contra a casa, segundo o GamesRadar+.', en: 'They bring the most followers, and an unhappy famous guest hurts the club, according to GamesRadar+.', es: 'Son los que traen más seguidores, y un famoso descontento perjudica al club, según GamesRadar+.' } },
    ],
    final: { pt: 'Só muda o dinheiro do fim da missão, segundo o GamesRadar+.', en: 'Only changes the money at the end of the mission, according to GamesRadar+.', es: 'Solo cambia el dinero del final de la misión, según GamesRadar+.' } },
  { id: 'valentina', cap: 4, dica: 'ligar-para-valentina-ou-esperar-gta-6',
    missao: { pt: 'Depois de VCIA Takedown (objetivo Call Valentina Back)', en: 'After VCIA Takedown (Call Valentina Back objective)', es: 'Después de VCIA Takedown (objetivo Call Valentina Back)' },
    pergunta: { pt: 'Ligar para a Valentina ou esperar o leilão do HD?', en: 'Call Valentina back or wait on the hard drive auction?', es: '¿Llamar a Valentina o esperar la subasta del disco duro?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Ligar', en: 'Call her', es: 'Llamar' },
        efeito: { pt: 'Ela adianta a venda e logo aparece a próxima missão, Sunset.', en: 'She speeds up the sale and the next mission, Sunset, appears soon after.', es: 'Adelanta la venta y enseguida aparece la siguiente misión, Sunset.' } },
      { nome: { pt: 'Esperar', en: 'Wait', es: 'Esperar' },
        efeito: { pt: 'Nada acontece até ela ligar de novo sozinha. Não rende mais dinheiro pelo HD.', en: 'Nothing happens until she calls again on her own. You do not get more money for the drive.', es: 'No pasa nada hasta que vuelve a llamar sola. No te da más dinero por el disco.' } },
    ],
    final: { pt: 'Não muda a história nem o valor (PC Gamer e PowerPyx).', en: 'Changes neither the story nor the payout (PC Gamer and PowerPyx).', es: 'No cambia la historia ni el valor (PC Gamer y PowerPyx).' } },

  // ---------- capítulo 5 ----------
  { id: 'mattia', cap: 5, dica: 'ajudar-mattia-vc-baby-gta-6',
    missao: { pt: 'Missão VC Baby (depois de Taking Liberties)', en: 'VC Baby mission (after Taking Liberties)', es: 'Misión VC Baby (después de Taking Liberties)' },
    pergunta: { pt: 'Ajudar o Mattia a chegar ao hospital?', en: 'Help Mattia get to the hospital?', es: '¿Ayudar a Mattia a llegar al hospital?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'Ajudar', en: 'Help', es: 'Ayudar' },
        efeito: { pt: 'Corrida de menos de 4 minutos até o hospital. Se for rápido, ele chega a tempo do parto, e dá para fazer as pazes. Chegar a tempo dá, segundo o PC Gamer, uma nota Professional no perfil criminal. É o desfecho mais feliz para o Mattia, a Kat e o bebê.', en: 'A race of under 4 minutes to the hospital. If you are quick he makes it for the birth, and you can make peace. Arriving in time gives, according to PC Gamer, a Professional mark on your criminal profile. The happiest outcome for Mattia, Kat and the baby.', es: 'Carrera de menos de 4 minutos hasta el hospital. Si eres rápido, llega a tiempo al parto, y podéis hacer las paces. Llegar a tiempo da, según PC Gamer, una nota Professional en el perfil criminal. El desenlace más feliz para Mattia, Kat y el bebé.' } },
      { nome: { pt: 'Recusar (duas vezes)', en: 'Refuse (twice)', es: 'Rechazar (dos veces)' },
        efeito: { pt: 'A missão acaba ali. O Mattia pula da sacada e quebra a perna para ser levado ao hospital. Sem reconciliação. Segundo o PowerPyx, isso muda uma cena dos créditos.', en: 'The mission ends there. Mattia jumps off the balcony and breaks his leg so he gets taken to the hospital. No reconciliation. According to PowerPyx, this changes a scene in the credits.', es: 'La misión acaba ahí. Mattia salta del balcón y se rompe la pierna para que lo lleven al hospital. Sin reconciliación. Según PowerPyx, esto cambia una escena de los créditos.' } },
    ],
    final: { pt: 'Nenhuma das duas dá dinheiro. A dica não diz o efeito no final.', en: 'Neither option pays. The guide does not say how it affects the ending.', es: 'Ninguna de las dos da dinero. La guía no dice el efecto en el final.' } },
  { id: 'aperto-mattia', cap: 5, dica: 'ajudar-mattia-vc-baby-gta-6',
    missao: { pt: 'Fim da VC Baby', en: 'End of VC Baby', es: 'Final de VC Baby' },
    pergunta: { pt: 'Apertar a mão do Mattia?', en: 'Shake Mattia’s hand?', es: '¿Dar la mano a Mattia?' },
    opcoes: [
      { nome: { pt: 'Apertar', en: 'Shake', es: 'Dar la mano' },
        efeito: { pt: 'Despedida normal.', en: 'A normal goodbye.', es: 'Despedida normal.' } },
      { nome: { pt: 'Não apertar', en: 'Don’t shake', es: 'No dar la mano' },
        efeito: { pt: 'Você esnoba o Mattia na despedida. Segundo o PC Gamer, é só isso que muda.', en: 'You snub Mattia on the way out. According to PC Gamer, that is all that changes.', es: 'Desprecias a Mattia en la despedida. Según PC Gamer, es lo único que cambia.' } },
    ],
    final: NAO_DIZ_FINAL },
  { id: 'abe', cap: 5, dica: 'antes-de-terminar-capitulo-5-gta-6',
    missao: { pt: 'Porta do escritório do Abe (Meet with Abe), o ponto sem volta', en: 'Abe’s office door (Meet with Abe), the point of no return', es: 'Puerta del despacho de Abe (Meet with Abe), el punto sin retorno' },
    pergunta: { pt: 'Proceed ou Postpone?', en: 'Proceed or Postpone?', es: '¿Proceed o Postpone?' },
    opcoes: [
      { nome: { pt: 'Proceed (seguir)', en: 'Proceed', es: 'Proceed (seguir)' },
        efeito: { pt: 'O final começa: Protective Custody e a última missão, uma atrás da outra, cerca de uma hora sem poder salvar.', en: 'The finale starts: Protective Custody and the last mission back to back, about an hour with no saving.', es: 'Empieza el final: Protective Custody y la última misión seguidas, cerca de una hora sin poder guardar.' } },
      { sugerida: true, nome: { pt: 'Postpone (adiar)', en: 'Postpone', es: 'Postpone (aplazar)' },
        efeito: { pt: 'Você volta ao mundo aberto e o Meet Abe continua no mapa para quando quiser.', en: 'You return to the open world and Meet Abe stays on the map for later.', es: 'Vuelves al mundo abierto y Meet Abe sigue en el mapa para cuando quieras.' } },
    ],
    final: { pt: 'O momento pesa: um dos finais só é possível se você voltar com US$ 2 milhões na poupança (PC Gamer).', en: 'Timing matters: one ending is only possible if you come back with $2 million in savings (PC Gamer).', es: 'El momento cuenta: uno de los finales solo es posible si vuelves con 2 millones de $ en el ahorro (PC Gamer).' } },
  { id: 'botao-final', cap: 5, dica: 'antes-de-terminar-capitulo-5-gta-6',
    missao: { pt: 'Penúltima missão da história', en: 'Second-to-last story mission', es: 'Penúltima misión de la historia' },
    pergunta: { pt: 'O primeiro botão ou o que aparece depois?', en: 'The first button or the one that appears later?', es: '¿El primer botón o el que aparece después?' },
    opcoes: [
      { sugerida: true, nome: { pt: 'O primeiro botão', en: 'The first button', es: 'El primer botón' },
        efeito: { pt: 'Mantém aberto o caminho do melhor final.', en: 'Keeps the path to the best ending open.', es: 'Mantiene abierto el camino al mejor final.' } },
      { nome: { pt: 'A segunda opção (surge depois de alguns segundos)', en: 'The second option (shows up after a few seconds)', es: 'La segunda opción (aparece tras unos segundos)' },
        efeito: { pt: 'Todos os finais por esse caminho são ruins, segundo o Survitt e o Doguinho.', en: 'Every ending down that path is a bad one, according to Survitt and Doguinho.', es: 'Todos los finales por ese camino son malos, según Survitt y Doguinho.' } },
    ],
    final: { pt: 'Decide entre o caminho do melhor final e os finais ruins.', en: 'Decides between the best-ending path and the bad endings.', es: 'Decide entre el camino del mejor final y los finales malos.' } },
];

/** "Quantos finais e o que define cada um": só o que a dica quantos-finais-gta-6 diz. */
export const FINAIS = {
  dica: 'quantos-finais-gta-6',
  quantos: {
    pt: 'A Rockstar confirmou ao GameSpot que há mais de um final. O GameSpot viu 2 e, somando relatos, chega a pelo menos 4. Em 24/11 o TechTudo contou 7 finais descobertos por jogadores, sendo 4 os mais comuns, e avisa que as condições exatas ainda não estão claras.',
    en: 'Rockstar confirmed to GameSpot there is more than one ending. GameSpot saw 2 and, adding player reports, counts at least 4. On Nov 24, TechTudo counted 7 endings found by players, 4 of them the most common, and warns that the exact conditions are not clear yet.',
    es: 'Rockstar confirmó a GameSpot que hay más de un final. GameSpot vio 2 y, sumando relatos, llega a al menos 4. El 24/11 TechTudo contó 7 finales descubiertos por jugadores, 4 de ellos los más comunes, y avisa de que las condiciones exactas aún no están claras.',
  },
  linhas: [
    { final: { pt: 'O melhor', en: 'The best', es: 'El mejor' },
      pede: { pt: 'Relacionamento no máximo (4 de 4), US$ 2 milhões na poupança e Jason e Lucia no perfil Professional', en: 'Relationship maxed (4 of 4), $2 million in savings and Jason and Lucia on the Professional profile', es: 'Relación al máximo (4 de 4), 2 millones de $ en el ahorro y Jason y Lucia en el perfil Professional' } },
    { final: { pt: 'Um final bom', en: 'A good ending', es: 'Un final bueno' },
      pede: { pt: 'Relacionamento no máximo, sem encher a poupança', en: 'Relationship maxed, without filling the savings', es: 'Relación al máximo, sin llenar el ahorro' } },
    { final: { pt: 'Os outros', en: 'The others', es: 'Los demás' },
      pede: { pt: 'Ainda em teste. O TechTudo liga os perfis Psycho e Irredeemable aos finais ruins, e o GameSpot acredita que um deles vem de não cumprir nenhuma das duas metas', en: 'Still being tested. TechTudo ties the Psycho and Irredeemable profiles to the bad endings, and GameSpot believes one of them comes from missing both goals', es: 'Aún en prueba. TechTudo liga los perfiles Psycho e Irredeemable a los finales malos, y GameSpot cree que uno de ellos viene de no cumplir ninguna de las dos metas' } },
  ],
};
