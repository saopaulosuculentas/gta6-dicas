// Linha do tempo de desbloqueios por capítulo: cada item sai de uma dica CONFIRMADA (o slug em `dica`).
// Nada aqui é nosso: capítulo, missão e efeito estão escritos na dica indicada. Se a dica não diz o capítulo, o item não entra.
// O selo e o link saem da dica no build (src/views/Desbloqueios.astro); se a dica deixar de ser confirmada, o item some.
// `cap` 6 = depois de zerar a história.
type Txt = { pt: string; en: string; es: string };

export type ItemDesbloqueio = {
  id: string;
  cap: 1 | 2 | 3 | 4 | 5 | 6;
  /** abre = passa a existir; perde = some ao avançar (perdível) */
  tipo: 'abre' | 'perde';
  dica: string;
  oQue: Txt;
  /** missão ou momento em que acontece, como a dica escreve */
  quando?: Txt;
};

export const DESBLOQUEIOS: ItemDesbloqueio[] = [
  // ---------- capítulo 1 ----------
  { id: 'conta-banco', cap: 1, tipo: 'abre', dica: 'banco-caixa-eletronico-gta-6',
    oQue: { pt: 'Conta no banco (BuckMe) e poupança da família: depósito em qualquer caixa eletrônico', en: 'Bank account (BuckMe) and Family Savings: deposit at any ATM', es: 'Cuenta bancaria (BuckMe) y ahorro familiar: depósitos en cualquier cajero' },
    quando: { pt: 'Missão Buck Me', en: 'Buck Me mission', es: 'Misión Buck Me' } },
  { id: 'rydeme', cap: 1, tipo: 'abre', dica: 'viagem-rapida-gta-6',
    oQue: { pt: 'App RydeMe de viagem rápida, pago pela conta BuckMe', en: 'RydeMe fast-travel app, paid from your BuckMe account', es: 'App RydeMe de viaje rápido, pagada con la cuenta BuckMe' },
    quando: { pt: 'Depois da missão Buck Me (alguns guias dizem capítulo 2)', en: 'After the Buck Me mission (some guides say chapter 2)', es: 'Después de la misión Buck Me (algunas guías dicen capítulo 2)' } },
  { id: 'waink-it', cap: 1, tipo: 'abre', dica: 'como-roubar-carro-gta-6',
    oQue: { pt: 'App Waink It, que escaneia carros (tranca, alarme, rastreador, valor)', en: 'Waink It app, which scans cars (lock, alarm, tracker, value)', es: 'App Waink It, que escanea coches (cierre, alarma, rastreador, valor)' },
    quando: { pt: 'Missão Unwanted Attention, com o Cal', en: 'Unwanted Attention, with Cal', es: 'Misión Unwanted Attention, con Cal' } },
  { id: 'binoculo-lanterna', cap: 1, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Binóculo e lanterna', en: 'Binoculars and flashlight', es: 'Prismáticos y linterna' },
    quando: { pt: 'Missão Gone Fishing', en: 'Gone Fishing mission', es: 'Misión Gone Fishing' } },
  { id: 'bolsa', cap: 1, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Bolsa (Duffel Bag) para carregar bens roubados', en: 'Duffel bag to carry stolen goods', es: 'Bolsa (Duffel Bag) para llevar objetos robados' },
    quando: { pt: 'Missão Lab Fees', en: 'Lab Fees mission', es: 'Misión Lab Fees' } },
  { id: 'detector-metais', cap: 1, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Detector de metais, para achar tesouros no fundo do mar', en: 'Metal detector, to find underwater treasure', es: 'Detector de metales, para encontrar tesoros en el fondo del mar' },
    quando: { pt: 'Missão Island Dreams (Kenton)', en: 'Island Dreams mission (Kenton)', es: 'Misión Island Dreams (Kenton)' } },
  { id: 'receptadores-cap1', cap: 1, tipo: 'abre', dica: 'onde-vender-itens-roubados-gta-6',
    oQue: { pt: 'Receptadores Brian e Donnie, em Key Lento', en: 'Fences Brian and Donnie, in Key Lento', es: 'Peristas Brian y Donnie, en Key Lento' },
    quando: { pt: 'Missões Lab Fees e Clean Up After Donnie', en: 'Lab Fees and Clean Up After Donnie', es: 'Misiones Lab Fees y Clean Up After Donnie' } },
  { id: 'paradise-taxi', cap: 1, tipo: 'abre', dica: 'viagem-rapida-gta-6',
    oQue: { pt: 'Paradise Taxi, a primeira viagem rápida (fica nos contatos do celular)', en: 'Paradise Taxi, the first fast travel (saved in phone contacts)', es: 'Paradise Taxi, el primer viaje rápido (queda en los contactos del teléfono)' } },
  { id: 'lojas-ultimate', cap: 1, tipo: 'abre', dica: 'lojas-mascara-roupa-tatuagem-cabelo-gta-6',
    oQue: { pt: 'Três lojas de estilo da edição Ultimate (só quem tem a Ultimate)', en: 'Three Ultimate Edition style shops (Ultimate owners only)', es: 'Tres tiendas de estilo de la edición Ultimate (solo con la Ultimate)' } },
  { id: 'dinheiro-cap1', cap: 1, tipo: 'perde', dica: 'antes-de-terminar-capitulo-1-gta-6',
    oQue: { pt: 'Dinheiro no bolso, o escondido no piso e o saldo comum do BuckMe: só a poupança passa para o capítulo 2', en: 'Cash on hand, the floor stash and the regular BuckMe balance: only Family Savings carries into chapter 2', es: 'Dinero en mano, el escondido bajo el suelo y el saldo normal de BuckMe: solo el ahorro familiar pasa al capítulo 2' } },
  { id: 'hl38-donnie', cap: 1, tipo: 'perde', dica: 'antes-de-terminar-capitulo-1-gta-6',
    oQue: { pt: 'Revólver único H&L 38, no porta-malas do carro do Donnie (abra antes de destruir o carro)', en: 'Unique H&L 38 revolver, in the trunk of Donnie’s car (open it before the car is destroyed)', es: 'Revólver único H&L 38, en el maletero del coche de Donnie (ábrelo antes de destruir el coche)' },
    quando: { pt: 'Missão do trailer do Donnie', en: 'Donnie’s trailer mission', es: 'Misión de la caravana de Donnie' } },
  { id: 'shirley', cap: 1, tipo: 'perde', dica: 'antes-de-terminar-capitulo-1-gta-6',
    oQue: { pt: 'Os dois favores da Shirley (rum e scooter)', en: 'Shirley’s two favors (rum and scooter)', es: 'Los dos favores de Shirley (ron y scooter)' } },
  { id: 'meditacao-cap1', cap: 1, tipo: 'perde', dica: 'antes-de-terminar-capitulo-1-gta-6',
    oQue: { pt: 'Meditação com a Lucia: o ponto é só do capítulo 1 (não faz falta para o troféu)', en: 'Meditating with Lucia: that spot is chapter 1 only (not needed for the trophy)', es: 'Meditar con Lucia: ese punto es solo del capítulo 1 (no hace falta para el trofeo)' } },
  { id: 'picape-jason', cap: 1, tipo: 'perde', dica: 'antes-de-terminar-capitulo-1-gta-6',
    oQue: { pt: 'A picape do Jason não vai junto para o capítulo 2 (não gaste tunando)', en: 'Jason’s pickup does not come with you to chapter 2 (don’t spend on upgrades)', es: 'La camioneta de Jason no pasa al capítulo 2 (no gastes en mejorarla)' } },

  // ---------- capítulo 2 ----------
  { id: 'slim-jim', cap: 2, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Slim jim: abre carros sem disparar o alarme', en: 'Slim jim: opens cars without setting off the alarm', es: 'Slim jim: abre coches sin que salte la alarma' },
    quando: { pt: 'Missão do Moses', en: 'Moses mission', es: 'Misión de Moses' } },
  { id: 'registro-carro', cap: 2, tipo: 'abre', dica: 'como-roubar-carro-gta-6',
    oQue: { pt: 'Registrar carro para ficar com ele (no capítulo 1 não dá)', en: 'Registering a car to keep it (not possible in chapter 1)', es: 'Registrar un coche para quedártelo (en el capítulo 1 no se puede)' },
    quando: { pt: 'Depois da missão Moses, em Port Gellhorn', en: 'After the Moses mission, in Port Gellhorn', es: 'Después de la misión Moses, en Port Gellhorn' } },
  { id: 'moses', cap: 2, tipo: 'abre', dica: 'onde-vender-itens-roubados-gta-6',
    oQue: { pt: 'Moses, comprador de carros, em Port Gellhorn', en: 'Moses, the car buyer, in Port Gellhorn', es: 'Moses, comprador de coches, en Port Gellhorn' },
    quando: { pt: 'Missão Moses', en: 'Moses mission', es: 'Misión Moses' } },
  { id: 'dunk', cap: 2, tipo: 'abre', dica: 'onde-vender-itens-roubados-gta-6',
    oQue: { pt: 'Receptador Dunk, em Port Gellhorn', en: 'Fence Dunk, in Port Gellhorn', es: 'Perista Dunk, en Port Gellhorn' },
    quando: { pt: 'Missão Slam Dunk', en: 'Slam Dunk mission', es: 'Misión Slam Dunk' } },
  { id: 'poupanca-prata', cap: 2, tipo: 'abre', dica: 'antes-de-terminar-capitulo-2-gta-6',
    oQue: { pt: 'Meta de US$ 5 mil na poupança: o banco deposita uns US$ 2 mil, a conta vira prata e o limite sobe para US$ 100 mil', en: '$5,000 savings goal: the bank adds about $2,000, the account turns silver and the limit rises to $100,000', es: 'Meta de 5.000 $ de ahorro: el banco deposita unos 2.000 $, la cuenta pasa a plata y el límite sube a 100.000 $' } },
  { id: 'aliens-kyle', cap: 2, tipo: 'abre', dica: 'aumentar-vida-folego-foco-gta-6',
    oQue: { pt: 'Aliens de madrugada (vida, fôlego e foco) e o morango do Kyle (fôlego máximo)', en: 'Late-night aliens (health, stamina and focus) and Kyle’s strawberry (max stamina)', es: 'Alienígenas de madrugada (vida, aliento y foco) y la fresa de Kyle (aliento máximo)' } },
  { id: 'starlet-motel', cap: 2, tipo: 'perde', dica: 'antes-de-terminar-capitulo-2-gta-6',
    oQue: { pt: 'Starlet Motel lacrado: pague a Linda antes para recuperar o colar da Lucia', en: 'Starlet Motel boarded up: pay Linda first to get Lucia’s necklace back', es: 'Starlet Motel tapiado: paga a Linda antes para recuperar el collar de Lucia' },
    quando: { pt: 'Ao pegar a mala no quarto do motel', en: 'When you take the suitcase in the motel room', es: 'Al coger la maleta en la habitación del motel' } },
  { id: 'cartas-motel', cap: 2, tipo: 'perde', dica: 'antes-de-terminar-capitulo-2-gta-6',
    oQue: { pt: 'Duas cartas colecionáveis do motel: Vicky (banheiro da recepção) e Victor Maravillas (geladeira da cozinha)', en: 'Two motel collectible cards: Vicky (reception bathroom) and Victor Maravillas (kitchen fridge)', es: 'Dos cartas coleccionables del motel: Vicky (baño de recepción) y Victor Maravillas (nevera de la cocina)' } },
  { id: 'folhetos-motel', cap: 2, tipo: 'perde', dica: 'antes-de-terminar-capitulo-2-gta-6',
    oQue: { pt: 'Folhetos e mapa da recepção do motel, que marcam pontos novos no mapa', en: 'Motel reception flyers and wall map, which add new spots to the map', es: 'Folletos y mapa de la recepción del motel, que marcan puntos nuevos en el mapa' } },

  // ---------- capítulo 3 ----------
  { id: 'ferramenta-corte', cap: 3, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Ferramenta de corte (cadeados, contêineres e caixas eletrônicos) e pé de cabra', en: 'Cutting tool (padlocks, containers and ATMs) and crowbar', es: 'Herramienta de corte (candados, contenedores y cajeros) y palanca' },
    quando: { pt: 'Missão Meet the Heders', en: 'Meet the Heders mission', es: 'Misión Meet the Heders' } },
  { id: 'snap-gun', cap: 3, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Snap gun: abre portas trancadas sem alarme', en: 'Snap gun: opens locked doors without an alarm', es: 'Snap gun: abre puertas cerradas sin alarma' },
    quando: { pt: 'Yasmani’s Jewelry Jobs', en: 'Yasmani’s Jewelry Jobs', es: 'Yasmani’s Jewelry Jobs' } },
  { id: 'clonador', cap: 3, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Clonador de chave, para carros esportivos com rastreador avançado', en: 'Key cloner, for sports cars with an advanced tracker', es: 'Clonador de llaves, para deportivos con rastreador avanzado' } },
  { id: 'bloqueador-tinta', cap: 3, tipo: 'abre', dica: 'equipamentos-gta-6',
    oQue: { pt: 'Bloqueador de tinta, que impede o pacote de tinta de estragar o dinheiro roubado', en: 'Dye pack blocker, which stops the dye pack ruining stolen cash', es: 'Bloqueador de tinta, que evita que el paquete de tinta estropee el dinero robado' },
    quando: { pt: 'Missão Credit Check', en: 'Credit Check mission', es: 'Misión Credit Check' } },
  { id: 'randy', cap: 3, tipo: 'abre', dica: 'carros-raros-lista-do-randy-gta-6',
    oQue: { pt: 'Randy, comprador de carros de luxo na Leonida Auto World, em Balsero, com a lista de carros raros', en: 'Randy, the luxury car buyer at Leonida Auto World in Balsero, with his rare car list', es: 'Randy, comprador de coches de lujo en Leonida Auto World, en Balsero, con su lista de coches raros' } },
  { id: 'receptadores-cap3', cap: 3, tipo: 'abre', dica: 'onde-vender-itens-roubados-gta-6',
    oQue: { pt: 'Receptadores Tyrone (La Perle) e Yasmani (Little Cuba), em Vice City', en: 'Fences Tyrone (La Perle) and Yasmani (Little Cuba), in Vice City', es: 'Peristas Tyrone (La Perle) y Yasmani (Little Cuba), en Vice City' },
    quando: { pt: 'Missões Here, Kitty Kitty e Boobie Time', en: 'Here, Kitty Kitty and Boobie Time', es: 'Misiones Here, Kitty Kitty y Boobie Time' } },
  { id: 'desconto-poupanca', cap: 3, tipo: 'abre', dica: 'antes-de-terminar-capitulo-3-gta-6',
    oQue: { pt: 'US$ 100 mil na poupança da família dão 20% de desconto', en: '$100,000 in Family Savings gives a 20% discount', es: '100.000 $ en el ahorro familiar dan un 20 % de descuento' } },
  { id: 'garagem-la-perle', cap: 3, tipo: 'perde', dica: 'senha-notebook-capitulo-3-gta-6',
    oQue: { pt: 'Garagem grátis em La Perle com o Growler rosa (código 92665, do notebook do apartamento)', en: 'Free garage in La Perle with the pink Growler (code 92665, from the apartment laptop)', es: 'Garaje gratis en La Perle con el Growler rosa (código 92665, del portátil del apartamento)' },
    quando: { pt: 'Antes do fim do capítulo 3', en: 'Before chapter 3 ends', es: 'Antes del final del capítulo 3' } },
  { id: 'monty-1922', cap: 3, tipo: 'perde', dica: 'antes-de-terminar-capitulo-3-gta-6',
    oQue: { pt: 'Pistola dourada Monty’s 1922, no chão da sala da sessão de fotos', en: 'Gold Monty’s 1922 pistol, on the floor of the photo shoot room', es: 'Pistola dorada Monty’s 1922, en el suelo de la sala de la sesión de fotos' } },
  { id: 'halifax', cap: 3, tipo: 'perde', dica: 'antes-de-terminar-capitulo-3-gta-6',
    oQue: { pt: 'Missão do Halifax (estátua, relógio e hot rod): se recusou, ligue de volta antes do capítulo acabar', en: 'Halifax’s mission (statue, watch and hot rod): if you refused, call him back before the chapter ends', es: 'Misión de Halifax (estatua, reloj y hot rod): si la rechazaste, vuelve a llamarle antes de que acabe el capítulo' },
    quando: { pt: 'Missão Dubious Provenance', en: 'Dubious Provenance mission', es: 'Misión Dubious Provenance' } },
  { id: 'yago', cap: 3, tipo: 'perde', dica: 'antes-de-terminar-capitulo-3-gta-6',
    oQue: { pt: 'Race Against Yago tem ampulheta e some se o tempo acabar', en: 'Race Against Yago has an hourglass and disappears when time runs out', es: 'Race Against Yago tiene reloj de arena y desaparece si se acaba el tiempo' } },

  // ---------- capítulo 4 ----------
  { id: 'carro-gratis', cap: 4, tipo: 'abre', dica: 'antes-de-terminar-capitulo-4-gta-6',
    oQue: { pt: 'Um carro grátis para o Jason e outro para a Lucia, numa concessionária', en: 'A free car each for Jason and Lucia, at a dealership', es: 'Un coche gratis para Jason y otro para Lucia, en un concesionario' } },
  { id: 'motorista-y-hotel', cap: 4, tipo: 'abre', dica: 'antes-de-terminar-capitulo-4-gta-6',
    oQue: { pt: 'Motorista grátis no Y Hotel (os carros antigos ficam numa garagem em Ocean Beach)', en: 'Free valet at the Y Hotel (your older cars go to a garage in Ocean Beach)', es: 'Chófer gratis en el Y Hotel (los coches antiguos quedan en un garaje de Ocean Beach)' } },
  { id: 'bad-driver', cap: 4, tipo: 'perde', dica: 'antes-de-terminar-capitulo-4-gta-6',
    oQue: { pt: 'Trabalho Bad Driver, da Andrea, em Millport', en: 'Andrea’s Bad Driver job, in Millport', es: 'Trabajo Bad Driver, de Andrea, en Millport' },
    quando: { pt: 'Some ao começar a missão Power Play', en: 'Gone once you start Power Play', es: 'Desaparece al empezar la misión Power Play' } },
  { id: 'conta-congelada', cap: 4, tipo: 'perde', dica: 'antes-de-terminar-capitulo-4-gta-6',
    oQue: { pt: 'Saldo da conta corrente congelado: passe o dinheiro para a poupança antes', en: 'Checking balance frozen: move your money to savings first', es: 'Saldo de la cuenta corriente congelado: pasa el dinero al ahorro antes' },
    quando: { pt: 'Ao buscar o recado na recepção do Y Hotel', en: 'When you pick up the message at the Y Hotel front desk', es: 'Al recoger el recado en la recepción del Y Hotel' } },

  // ---------- capítulo 5 ----------
  { id: 'save-future', cap: 5, tipo: 'abre', dica: 'antes-de-terminar-capitulo-5-gta-6',
    oQue: { pt: 'Meta Save for the Future na poupança: US$ 500 mil, US$ 1 milhão e US$ 2 milhões', en: 'Save for the Future savings goal: $500,000, $1 million and $2 million', es: 'Meta Save for the Future en el ahorro: 500.000 $, 1 millón y 2 millones' } },
  { id: 'elevador', cap: 5, tipo: 'perde', dica: 'antes-de-terminar-capitulo-5-gta-6',
    oQue: { pt: 'Cena extra de quem pede socorro no elevador: recusar acaba ali e você a perde', en: 'Bonus scene with the person calling for help in the elevator: refusing ends it there', es: 'Escena extra de quien pide ayuda en el ascensor: si te niegas, se pierde' } },

  // ---------- depois da história ----------
  { id: 'codigos', cap: 6, tipo: 'abre', dica: 'codigos-gta-6-como-usar',
    oQue: { pt: 'Códigos de trapaça: cada um ainda pede um desafio próprio', en: 'Cheat codes: each one still needs its own challenge', es: 'Trucos: cada uno pide además su propio reto' } },
  { id: 'codigo-clima', cap: 6, tipo: 'abre', dica: 'codigo-mudar-clima-gta-6',
    oQue: { pt: 'Código de mudar o clima (pede revelar o mapa inteiro)', en: 'Change weather cheat (requires revealing the whole map)', es: 'Truco de cambiar el clima (pide revelar todo el mapa)' } },
  { id: 'volta-abe', cap: 6, tipo: 'abre', dica: 'antes-de-terminar-capitulo-5-gta-6',
    oQue: { pt: 'O jogo volta para antes do final, com Meet with Abe no mapa: dá para completar a poupança e jogar o final de novo', en: 'The game returns to before the ending, with Meet with Abe on the map: you can finish your savings and replay the ending', es: 'El juego vuelve a antes del final, con Meet with Abe en el mapa: puedes completar el ahorro y jugar el final otra vez' } },
];
