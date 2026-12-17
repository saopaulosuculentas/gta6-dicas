// Arsenal: armas únicas do GTA 6 e onde pegar. Cada arma sai de uma dica CONFIRMADA (o slug em `dica`).
// Nada aqui é nosso: nome, tipo, local, capítulo e "perdível" estão escritos na dica indicada. Sem dano/velocidade de outros sites.
// O selo e o link saem da dica no build (src/views/Arsenal.astro); se a dica deixar de ser confirmada, a arma some.
// `ponto` = id em src/data/mapa-pontos.json (só entra no link se o ponto existir e estiver confirmado).
type Txt = { pt: string; en: string; es: string };

export type TipoArma = 'pistola' | 'revolver' | 'submetralhadora' | 'escopeta' | 'fuzil' | 'precisao' | 'corpo-a-corpo';

export const TIPOS_ARMA: { id: TipoArma; nome: Txt }[] = [
  { id: 'pistola', nome: { pt: 'Pistola', en: 'Pistol', es: 'Pistola' } },
  { id: 'revolver', nome: { pt: 'Revólver', en: 'Revolver', es: 'Revólver' } },
  { id: 'submetralhadora', nome: { pt: 'Submetralhadora', en: 'SMG', es: 'Subfusil' } },
  { id: 'escopeta', nome: { pt: 'Escopeta', en: 'Shotgun', es: 'Escopeta' } },
  { id: 'fuzil', nome: { pt: 'Fuzil', en: 'Assault rifle', es: 'Fusil' } },
  { id: 'precisao', nome: { pt: 'Rifle de precisão', en: 'Sniper / hunting rifle', es: 'Rifle de precisión' } },
  { id: 'corpo-a-corpo', nome: { pt: 'Corpo a corpo', en: 'Melee', es: 'Cuerpo a cuerpo' } },
];

export type Arma = {
  id: string;
  nome: Txt;
  tipo: TipoArma;
  dica: string;
  onde: Txt;
  /** só quando a dica fala do capítulo */
  capitulo?: Txt;
  /** só quando a dica diz que dá para perder */
  perdivel?: Txt;
  /** a dica diz que já vem com silenciador */
  silenciador?: true;
  /** a dica não traz o nome oficial: o nome aqui descreve a arma */
  descritivo?: true;
  ponto?: string;
};

const U = 'armas-unicas-onde-achar-gta-6';

export const ARSENAL: Arma[] = [
  // ---------- pistolas ----------
  { id: 'assassin-nipper-38', tipo: 'pistola', dica: 'smuggler-gorse-assassin-nipper-onde-achar-gta-6', ponto: 'assassin-nipper-e-smuggler-gorse', silenciador: true,
    nome: { pt: 'Assassin Nipper .38', en: 'Assassin Nipper .38', es: 'Assassin Nipper .38' },
    onde: { pt: 'Compartimento escondido de um barco naufragado na ilhota pontuda, perto da Mile Zero Air Station. Dá para pegar logo no começo, com o Jason.', en: 'Hidden compartment of a shipwreck on the pointed islet near Mile Zero Air Station. You can grab it early, as Jason.', es: 'Compartimento oculto de un barco hundido en el islote puntiagudo, cerca de Mile Zero Air Station. Se puede coger al principio, con Jason.' } },
  { id: 'turnt-nipper-38', tipo: 'pistola', dica: U, ponto: 'pistola-do-planador-turnt-nipper-38',
    nome: { pt: 'Turnt Nipper .38', en: 'Turnt Nipper .38', es: 'Turnt Nipper .38' },
    onde: { pt: 'Planador preso numa árvore numa ilhota de Bobcat Bight: atire nas cordas e ele cai com a pistola.', en: 'A glider stuck in a tree on a Bobcat Bight islet: shoot the ropes and it drops with the pistol.', es: 'Planeador atrapado en un árbol en un islote de Bobcat Bight: dispara a las cuerdas y cae con la pistola.' } },
  { id: 'low-point-nipper-38', tipo: 'pistola', dica: 'pistola-da-lucia-prologo-gta-6', ponto: 'pistola-da-lucia-payday-loans',
    nome: { pt: 'Low Point Nipper .38 (pistola da Lucia)', en: 'Low Point Nipper .38 (Lucia’s pistol)', es: 'Low Point Nipper .38 (pistola de Lucia)' },
    onde: { pt: 'Telhado da Payday Loans, em Little Cuba, numa saída de ar redonda. Só aparece para a Lucia.', en: 'Payday Loans roof in Little Cuba, inside a round vent. Only Lucia can pick it up.', es: 'Tejado de Payday Loans, en Little Cuba, en una salida de aire redonda. Solo la puede coger Lucia.' },
    capitulo: { pt: 'Mais fácil no capítulo 3, quando você volta a Vice City', en: 'Easiest in chapter 3, back in Vice City', es: 'Más fácil en el capítulo 3, al volver a Vice City' } },
  { id: 'guardian-es-18', tipo: 'pistola', dica: U, ponto: 'guardian-es-18-estaleiro',
    nome: { pt: 'Guardian ES 18 (pistola de rajada)', en: 'Guardian ES 18 (burst pistol)', es: 'Guardian ES 18 (pistola de ráfaga)' },
    onde: { pt: 'Maleta de armas nos fundos do prédio do meio, na oportunidade ilegal do estaleiro de Little Cuba.', en: 'Gun case at the back of the middle building, at the Little Cuba shipyard illegal opportunity.', es: 'Maletín de armas al fondo del edificio central, en la oportunidad ilegal del astillero de Little Cuba.' } },
  { id: 'stoner-k17', tipo: 'pistola', dica: U, ponto: 'stoner-k17-motel',
    nome: { pt: 'Stoner K17 (pistola automática)', en: 'Stoner K17 (automatic pistol)', es: 'Stoner K17 (pistola automática)' },
    onde: { pt: 'Criado-mudo da direita, no quarto com o pessoal apagado, no motel de placa grande logo acima de Ambrosia.', en: 'Right-hand nightstand, in the room with people passed out, at the big-sign motel just north of Ambrosia.', es: 'Mesita de la derecha, en la habitación con gente inconsciente, en el motel de cartel grande al norte de Ambrosia.' } },
  { id: 'convict-kalinga-50', tipo: 'pistola', dica: 'tunel-secreto-prisao-codigo-garagem-gta-6', ponto: 'tunel-da-prisao-convict-kalinga-50',
    nome: { pt: 'Convict Kalinga .50', en: 'Convict Kalinga .50', es: 'Convict Kalinga .50' },
    onde: { pt: 'Fim do túnel de fuga embaixo de uma garagem abandonada ao lado da prisão, junto com o cartão do código 120113.', en: 'End of the escape tunnel under an abandoned garage next to the prison, with the 120113 code card.', es: 'Final del túnel de fuga bajo un garaje abandonado junto a la prisión, con la tarjeta del código 120113.' } },
  { id: 'patriarch-drx', tipo: 'pistola', dica: 'esvaziar-lago-represa-dawson-dam-gta-6', ponto: 'painel-para-esvaziar-o-lago-da-dawson-dam',
    nome: { pt: 'Patriarch DRX', en: 'Patriarch DRX', es: 'Patriarch DRX' },
    onde: { pt: 'Fundo do lago da represa Dawson Dam, no Mount Kalaga, ao lado de um carro afundado perto da ponte. Seque o lago pelo painel da represa ou mergulhe.', en: 'Bottom of the Dawson Dam lake on Mount Kalaga, next to a sunken car near the bridge. Drain the lake from the dam panel to reach it.', es: 'Fondo del lago de la presa Dawson Dam, en el Mount Kalaga, junto a un auto hundido cerca del puente. Vacía el lago desde el panel de la presa para llegar.' } },

  { id: 'black-eagle-kalinga-50', tipo: 'pistola', dica: 'rifle-black-eagle-m306-onde-achar-gta-6', ponto: 'black-eagle-import-m306',
    nome: { pt: 'Black Eagle Import Kalinga .50', en: 'Black Eagle Import Kalinga .50', es: 'Black Eagle Import Kalinga .50' },
    onde: { pt: 'Cofre do escritório do armazém da Black Eagle, em Balsero (porta 789987, cofre 031462).', en: 'Office safe in the Black Eagle warehouse, Balsero (door 789987, safe 031462).', es: 'Caja fuerte de la oficina del almacén de Black Eagle, en Balsero (puerta 789987, caja 031462).' } },

  // ---------- revólveres ----------
  { id: 'hl38-donnie', tipo: 'revolver', dica: U,
    nome: { pt: 'H&L 38 do Donnie', en: 'Donnie’s H&L 38', es: 'H&L 38 de Donnie' },
    onde: { pt: 'Porta-malas do carro do Donnie, que você leva para destruir depois da missão Swamp. Abra antes de destruir.', en: 'Trunk of Donnie’s car, which you take away to destroy after the Swamp mission. Open it first.', es: 'Maletero del coche de Donnie, que llevas a destruir después de la misión Swamp. Ábrelo antes.' },
    capitulo: { pt: 'Fim do capítulo 1', en: 'End of chapter 1', es: 'Final del capítulo 1' },
    perdivel: { pt: 'Se o carro for destruído antes, a arma vai junto', en: 'If the car is destroyed first, the gun goes with it', es: 'Si destruyes el coche antes, el arma se pierde con él' } },
  { id: 'swamp-bait', tipo: 'revolver', dica: U, ponto: 'cabana-do-pantano-swamp-bait-e-cruel-huntsman',
    nome: { pt: 'Swamp Bait', en: 'Swamp Bait', es: 'Swamp Bait' },
    onde: { pt: 'Cabana abandonada no pântano de Pelican Valley, logo ao sul de Hamlet. Não fica à vista: ache com o zoom do foco. Evite ir à noite (jacarés).', en: 'Abandoned swamp cabin in Pelican Valley, just south of Hamlet. Not in plain sight: find it with focus zoom. Avoid going at night (gators).', es: 'Cabaña abandonada en el pantano de Pelican Valley, al sur de Hamlet. No está a la vista: búscalo con el zoom del foco. Evita ir de noche (caimanes).' } },

  { id: 'ride-free-hl38', tipo: 'revolver', dica: U, ponto: 'revolver-ride-free-h-l-38-biker-hideout',
    nome: { pt: 'Ride Free H&L .38', en: 'Ride Free H&L .38', es: 'Ride Free H&L .38' },
    onde: { pt: 'Sala do cofre do Biker Hideout, o bar da Final Chapter a leste de Ambrosia (cofre 1982).', en: 'Safe room of the Biker Hideout, the Final Chapter bar east of Ambrosia (safe 1982).', es: 'Sala de la caja del Biker Hideout, el bar de la Final Chapter al este de Ambrosia (caja 1982).' } },
  { id: 'kingfishers-akulus', tipo: 'revolver', dica: U, ponto: 'revolver-kingfishers-akulus-sunrise-rv-park',
    nome: { pt: 'Kingfishers Akulus', en: 'Kingfishers Akulus', es: 'Kingfishers Akulus' },
    onde: { pt: 'Maleta em cima da cama do trailer laranja e branco do Sunrise RV Park, no Cottonmouth Lake.', en: 'Case on the bed of the orange and white trailer at Sunrise RV Park, Cottonmouth Lake.', es: 'Maletín sobre la cama del tráiler naranja y blanco del Sunrise RV Park, en el Cottonmouth Lake.' } },

  // ---------- submetralhadoras ----------
  { id: 'conspiracist-type-9', tipo: 'submetralhadora', dica: U, ponto: 'lanca-foguetes-do-trailer',
    nome: { pt: 'Conspiracist Type 9', en: 'Conspiracist Type 9', es: 'Conspiracist Type 9' },
    onde: { pt: 'Porão de um trailer cheio de antenas, no estacionamento de trailers em frente ao Griffin Shooting Range, em Balsero.', en: 'Basement of an antenna-covered trailer, in the trailer lot across from Griffin Shooting Range, in Balsero.', es: 'Sótano de un tráiler lleno de antenas, en el aparcamiento de tráileres frente al Griffin Shooting Range, en Balsero.' },
    capitulo: { pt: 'Recomendado a partir do capítulo 2', en: 'Recommended from chapter 2', es: 'Recomendado a partir del capítulo 2' } },
  { id: 'crabshack-vf5', tipo: 'submetralhadora', dica: 'caranguejo-gigante-senhas-gta-6', ponto: 'laboratorio-do-caranguejo-gigante',
    nome: { pt: 'Crabshack VF5', en: 'Crabshack VF5', es: 'Crabshack VF5' },
    onde: { pt: 'Recompensa do mistério do caranguejo gigante: no chão, na entrada da casa de barcos, em Mariana County.', en: 'Reward for the giant crab mystery: on the floor at the boathouse entrance, in Mariana County.', es: 'Recompensa del misterio del cangrejo gigante: en el suelo, en la entrada de la casa de botes, en Mariana County.' } },
  { id: 'scrapper-vf5c', tipo: 'submetralhadora', dica: U, ponto: 'cofre-do-motel-la-cascara-6969',
    nome: { pt: 'Scrapper VF5C', en: 'Scrapper VF5C', es: 'Scrapper VF5C' },
    onde: { pt: 'Mesa da casinha do terraço do La Cascara Motel, em Port Gellhorn, perto do cofre.', en: 'Table in the rooftop hut of La Cascara Motel, in Port Gellhorn, near the safe.', es: 'Mesa de la caseta de la azotea del La Cascara Motel, en Port Gellhorn, cerca de la caja fuerte.' },
    capitulo: { pt: 'Capítulo 2', en: 'Chapter 2', es: 'Capítulo 2' } },

  // ---------- escopetas ----------
  { id: 'smuggler-gorse-425', tipo: 'escopeta', dica: 'smuggler-gorse-assassin-nipper-onde-achar-gta-6', ponto: 'assassin-nipper-e-smuggler-gorse',
    nome: { pt: 'Smuggler Gorse 425', en: 'Smuggler Gorse 425', es: 'Smuggler Gorse 425' },
    onde: { pt: 'No chão, ao lado de um barquinho naufragado no lado norte da ilha com faixa de areia, perto da Mile Zero Air Station.', en: 'On the ground next to a small shipwreck on the north side of the sandy island near Mile Zero Air Station.', es: 'En el suelo, junto a un barquito hundido en el lado norte de la isla con franja de arena, cerca de Mile Zero Air Station.' } },
  { id: 'marabunta-grand-hobo', tipo: 'escopeta', dica: U, ponto: 'marabunta-grand-hobo',
    nome: { pt: 'Marabunta Grand Hobo', en: 'Marabunta Grand Hobo', es: 'Marabunta Grand Hobo' },
    onde: { pt: 'Caixa de armas no armazém atrás da loja de penhores de Hamlet, seguindo o rastro de sangue, à noite.', en: 'Gun crate in the warehouse behind the Hamlet pawn shop, following the blood trail, at night.', es: 'Caja de armas en el almacén detrás de la casa de empeños de Hamlet, siguiendo el rastro de sangre, de noche.' } },
  { id: 'escopeta-leao-marinho', tipo: 'escopeta', descritivo: true, dica: U, ponto: 'escopeta-da-casa-do-leao-marinho',
    nome: { pt: 'Escopeta da casa do leão-marinho', en: 'Sea lion house shotgun', es: 'Escopeta de la casa del león marino' },
    onde: { pt: 'Banheiro da casa verde à direita da estátua do leão-marinho, no fim da rua da Nifty Threads Islandwear, em Key Lento. Há gente armada.', en: 'Bathroom of the green house right of the sea lion statue, at the end of the Nifty Threads Islandwear street, in Key Lento. Armed people inside.', es: 'Baño de la casa verde a la derecha de la estatua del león marino, al final de la calle de Nifty Threads Islandwear, en Key Lento. Hay gente armada.' } },
  { id: 'dirty-drifter', tipo: 'escopeta', dica: U, ponto: 'dirty-drifter-mirante',
    nome: { pt: 'Dirty Drifter', en: 'Dirty Drifter', es: 'Dirty Drifter' },
    onde: { pt: 'Porta-malas do carro abaixo do acampamento do mirante, em Bonanza, no extremo norte.', en: 'Trunk of the car below the lookout camp, in Bonanza, in the far north.', es: 'Maletero del coche bajo el campamento del mirador, en Bonanza, en el extremo norte.' } },
  { id: 'gutterland-moreland-850', tipo: 'escopeta', dica: U, ponto: 'cofre-do-kingpin-bowling-0300',
    nome: { pt: 'Gutterland Moreland 850', en: 'Gutterland Moreland 850', es: 'Gutterland Moreland 850' },
    onde: { pt: 'Mesa de sinuca do salão principal do Kingpin Bowling, em Port Gellhorn.', en: 'Pool table in the main hall of Kingpin Bowling, in Port Gellhorn.', es: 'Mesa de billar del salón principal del Kingpin Bowling, en Port Gellhorn.' } },
  { id: 'final-chapter-shortstraw', tipo: 'escopeta', dica: 'carros-a-prova-de-bala-gta-6', ponto: 'devil-s-rope-gauntlet-hog-stars-garage',
    nome: { pt: 'Final Chapter Shortstraw', en: 'Final Chapter Shortstraw', es: 'Final Chapter Shortstraw' },
    onde: { pt: 'Atrás do Devil\'s Rope Gauntlet, na garagem do esconderijo da Final Chapter, em Ambrosia.', en: 'Behind the Devil\'s Rope Gauntlet, in the garage of the Final Chapter hideout, in Ambrosia.', es: 'Detrás del Devil\'s Rope Gauntlet, en el garaje del escondite de Final Chapter, en Ambrosia.' } },

  // ---------- fuzis ----------
  { id: 'cockroach-extreme', tipo: 'fuzil', dica: U, ponto: 'deposito-acima-de-tequesta',
    nome: { pt: 'Cockroach Extreme (carabina)', en: 'Cockroach Extreme (carbine)', es: 'Cockroach Extreme (carabina)' },
    onde: { pt: 'Depósito logo acima de Tequesta, com porta que parece pintada na parede: derrube a pilha de papel higiênico.', en: 'Stockroom just north of Tequesta, behind a door that looks painted on: knock down the toilet paper stack.', es: 'Depósito al norte de Tequesta, tras una puerta que parece pintada: derriba la pila de papel higiénico.' } },
  { id: 'marabunta-grande-kz59', tipo: 'fuzil', dica: U, ponto: 'marabunta-grande-kz59-nova-auto',
    nome: { pt: 'Marabunta Grande KZ59', en: 'Marabunta Grande KZ59', es: 'Marabunta Grande KZ59' },
    onde: { pt: 'Caixa na bancada embaixo do galpão do ferro-velho Nova Auto, em Hamlet, guardado pela gangue M7.', en: 'Case on the workbench under the shed at the Nova Auto junkyard, Hamlet, guarded by the M7 gang.', es: 'Caja en el banco bajo el cobertizo del desguace Nova Auto, en Hamlet, vigilado por la banda M7.' } },
  { id: 'kz59-dourado-palmer', tipo: 'fuzil', descritivo: true, dica: U, ponto: 'kz59-dourado-palmer-fishing',
    nome: { pt: 'KZ59 dourado (Palmer Fishing)', en: 'Gold KZ59 (Palmer Fishing)', es: 'KZ59 dorado (Palmer Fishing)' },
    onde: { pt: 'Estojo no escritório do andar de cima do Palmer Fishing Warehouse, em Bobcat Key.', en: 'Case in the upstairs office of Palmer Fishing Warehouse, in Bobcat Key.', es: 'Estuche en la oficina de arriba del Palmer Fishing Warehouse, en Bobcat Key.' } },
  { id: 'fuzil-casarao', tipo: 'fuzil', descritivo: true, dica: U, ponto: 'fuzil-do-casarao-vigiado', silenciador: true,
    nome: { pt: 'Fuzil preto e dourado (casarão vigiado)', en: 'Black-and-gold rifle (guarded mansion)', es: 'Fusil negro y dorado (mansión vigilada)' },
    onde: { pt: 'Quarto do canto dos fundos, no andar de cima do casarão na beira do pântano, logo ao sul de Grassrivers.', en: 'Back corner bedroom, upstairs in the swamp-side mansion just south of Grassrivers.', es: 'Habitación de la esquina trasera, arriba en la mansión junto al pantano, al sur de Grassrivers.' } },
  { id: 'fuzil-watson-bay', tipo: 'fuzil', descritivo: true, dica: U, ponto: 'fuzil-do-esconderijo-watson-bay', silenciador: true,
    nome: { pt: 'Fuzil do esconderijo Watson Bay', en: 'Watson Bay hideout rifle', es: 'Fusil del escondite Watson Bay' },
    onde: { pt: 'Andar de cima da operação ilegal Watson Bay, de segurança alta. Entre pela lona azul dos fundos.', en: 'Upstairs at the high-security Watson Bay illegal operation. Get in through the blue tarp at the back.', es: 'Planta de arriba de la operación ilegal Watson Bay, de seguridad alta. Entra por la lona azul de atrás.' } },
  { id: 'drug-mule-kz59', tipo: 'fuzil', dica: U, ponto: 'drug-mule-kz-59-naufragio',
    nome: { pt: 'Drug Mule KZ-59', en: 'Drug Mule KZ-59', es: 'Drug Mule KZ-59' },
    onde: { pt: 'Embaixo do casco de um barco afundado no mar ao sul de Key Lento. Use o foco para achar.', en: 'Under the hull of a sunken boat off southern Key Lento. Use focus to spot it.', es: 'Bajo el casco de un barco hundido al sur de Key Lento. Usa el foco para encontrarlo.' } },
  { id: 'clunker-556', tipo: 'fuzil', dica: U, ponto: 'cofre-do-brooks-boatworks-6823',
    nome: { pt: 'Clunker 556', en: 'Clunker 556', es: 'Clunker 556' },
    onde: { pt: 'Mesa do escritório no alto da escada externa do prédio pequeno do Brooks Boatworks, em Port Gellhorn. Dá para pegar sem briga.', en: 'Desk in the office at the top of the outside stairs of the small Brooks Boatworks building, Port Gellhorn. No fight needed.', es: 'Mesa de la oficina en lo alto de la escalera exterior del edificio pequeño de Brooks Boatworks, en Port Gellhorn. Sin pelea.' },
    capitulo: { pt: 'Fácil no começo do capítulo 2', en: 'Easy early in chapter 2', es: 'Fácil al principio del capítulo 2' } },

  // ---------- rifles de precisão ----------
  { id: 'hunters-laird-350', tipo: 'precisao', dica: U, ponto: 'hunter-s-laird-350-evento-do-todd',
    nome: { pt: 'Hunter’s Laird 350', en: 'Hunter’s Laird 350', es: 'Hunter’s Laird 350' },
    onde: { pt: 'Evento aleatório a oeste da rodovia para Hamlet: leve os dois caçadores (um é o Todd) ao hospital e ganhe o rifle.', en: 'Random event west of the highway to Hamlet: drive the two hunters (one is Todd) to hospital to get the rifle.', es: 'Evento aleatorio al oeste de la autopista a Hamlet: lleva a los dos cazadores (uno es Todd) al hospital y recibe el rifle.' } },
  { id: 'kingfishers-w22', tipo: 'precisao', dica: U, ponto: 'kingfishers-w-22', silenciador: true,
    nome: { pt: 'Kingfishers W-22 (rifle de caça)', en: 'Kingfishers W-22 (small game rifle)', es: 'Kingfishers W-22 (rifle de caza)' },
    onde: { pt: 'Caixa de armas na cabana principal dos Kingfishers, na ilhota de Wetman Bay. Mais de 20 inimigos: vá de barco.', en: 'Gun case in the main Kingfishers cabin on the Wetman Bay islet. 20+ enemies: go by boat.', es: 'Caja de armas en la cabaña principal de los Kingfishers, en el islote de Wetman Bay. Más de 20 enemigos: ve en barco.' } },
  { id: 'black-eagle-m306', tipo: 'precisao', dica: 'rifle-black-eagle-m306-onde-achar-gta-6', ponto: 'black-eagle-import-m306', silenciador: true,
    nome: { pt: 'Black Eagle Import M306', en: 'Black Eagle Import M306', es: 'Black Eagle Import M306' },
    onde: { pt: 'Sala escondida do armazém ao lado da loja Black Eagle, em Balsero: tire os paletes com a empilhadeira ou passe pela fresta com a Lucia.', en: 'Hidden room in the warehouse next to the Black Eagle store, Balsero: move the pallets with the forklift or squeeze through the gap as Lucia.', es: 'Sala oculta del almacén junto a la tienda Black Eagle, en Balsero: quita los palés con la carretilla o pasa por la rendija con Lucia.' } },
  { id: 'cruel-huntsman-sm69', tipo: 'precisao', dica: U, ponto: 'cabana-do-pantano-swamp-bait-e-cruel-huntsman',
    nome: { pt: 'Cruel Huntsman SM69', en: 'Cruel Huntsman SM69', es: 'Cruel Huntsman SM69' },
    onde: { pt: 'No chão da cabana abandonada do pântano de Pelican Valley, a mesma do Swamp Bait.', en: 'On the floor of the abandoned Pelican Valley swamp cabin, same as the Swamp Bait.', es: 'En el suelo de la cabaña abandonada del pantano de Pelican Valley, la misma del Swamp Bait.' } },
  { id: 'kingfishers-laird-350', tipo: 'precisao', dica: U, ponto: 'manatee-motel-kingfishers-laird-350',
    nome: { pt: 'Kingfishers Laird 350', en: 'Kingfishers Laird 350', es: 'Kingfishers Laird 350' },
    onde: { pt: 'Caixa de armas no quarto ao lado, no Manatee Motel (norte de Pelican Valley), depois do ataque do tigre.', en: 'Gun crate in the next room at Manatee Motel (north Pelican Valley), after the tiger attack.', es: 'Caja de armas en la habitación de al lado del Manatee Motel (norte de Pelican Valley), tras el ataque del tigre.' } },
  { id: 'sniper-colecionador', tipo: 'precisao', descritivo: true, dica: U, ponto: 'sniper-do-colecionador',
    nome: { pt: 'Sniper do colecionador (pintura patriótica)', en: 'Gun collector’s sniper (patriotic paint)', es: 'Francotirador del coleccionista (pintura patriótica)' },
    onde: { pt: 'Estojo no balcão da cozinha da casa sobre palafitas do colecionador, em Key Lento. O dono está armado.', en: 'Case on the kitchen counter of the collector’s stilt house in Key Lento. The owner is armed.', es: 'Estuche en la encimera de la cocina de la casa sobre pilotes del coleccionista, en Key Lento. El dueño va armado.' } },
  { id: 'sniper-skunk-ape', tipo: 'precisao', descritivo: true, dica: 'missao-skunk-ape-rifle-sniper-gta-6', ponto: 'cacada-ao-skunk-ape',
    nome: { pt: 'Rifle sniper camuflado (Skunk Ape)', en: 'Camo sniper rifle (Skunk Ape)', es: 'Rifle francotirador camuflado (Skunk Ape)' },
    onde: { pt: 'Prêmio da missão secreta Skunk Apeology 101: ache um cartaz do Kirk, ligue para ele e cace o Skunk Ape à noite, no pântano.', en: 'Reward for the secret mission Skunk Apeology 101: find one of Kirk’s posters, call him and hunt the Skunk Ape at night in the swamp.', es: 'Premio de la misión secreta Skunk Apeology 101: encuentra un cartel de Kirk, llámalo y caza al Skunk Ape de noche en el pantano.' } },
  { id: 'internal-affairs-ff-sr', tipo: 'precisao', dica: 'rifles-lendarios-atirador-ovni-gta-6', ponto: 'atirador-e-ovni-3-rifles-unicos', silenciador: true,
    nome: { pt: 'Internal Affairs FF-SR', en: 'Internal Affairs FF-SR', es: 'Internal Affairs FF-SR' },
    onde: { pt: 'Terraço de um dos prédios em volta do estacionamento de Washington Beach, depois da cena do atirador e do OVNI, à noite.', en: 'Rooftop of one of the buildings around the Washington Beach parking lot, after the shooter and UFO scene, at night.', es: 'Azotea de uno de los edificios alrededor del aparcamiento de Washington Beach, tras la escena del tirador y el OVNI, de noche.' } },
  { id: 'iaa-sms-01', tipo: 'precisao', dica: 'rifles-lendarios-atirador-ovni-gta-6', ponto: 'atirador-e-ovni-3-rifles-unicos',
    nome: { pt: 'IAA SMS-01', en: 'IAA SMS-01', es: 'IAA SMS-01' },
    onde: { pt: 'Outro terraço em volta do estacionamento de Washington Beach, na mesma cena do OVNI.', en: 'Another rooftop around the Washington Beach parking lot, same UFO scene.', es: 'Otra azotea alrededor del aparcamiento de Washington Beach, en la misma escena del OVNI.' } },
  { id: 'fib-sm-69', tipo: 'precisao', dica: 'rifles-lendarios-atirador-ovni-gta-6', ponto: 'atirador-e-ovni-3-rifles-unicos',
    nome: { pt: 'FIB SM-69', en: 'FIB SM-69', es: 'FIB SM-69' },
    onde: { pt: 'Terceiro terraço em volta do estacionamento de Washington Beach, na mesma cena do OVNI.', en: 'Third rooftop around the Washington Beach parking lot, same UFO scene.', es: 'Tercera azotea alrededor del aparcamiento de Washington Beach, en la misma escena del OVNI.' } },

  // ---------- corpo a corpo ----------
  { id: 'faca-combate-planador', tipo: 'corpo-a-corpo', descritivo: true, dica: U, ponto: 'pistola-do-planador-turnt-nipper-38',
    nome: { pt: 'Faca de combate única (ilha do planador)', en: 'Unique combat knife (glider island)', es: 'Cuchillo de combate único (isla del planeador)' },
    onde: { pt: 'Na outra ponta da ilha da Turnt Nipper .38: gire a tampa à esquerda da pequena divisão de terra. Dá para arremessar.', en: 'At the far end of the Turnt Nipper .38 island: turn the lid left of the small land split. It can be thrown.', es: 'En el otro extremo de la isla de la Turnt Nipper .38: gira la tapa a la izquierda de la pequeña división de tierra. Se puede lanzar.' } },
  { id: 'faca-talaloco', tipo: 'corpo-a-corpo', dica: 'misterio-quatro-cavaleiros-faca-gta-6', ponto: 'cabana-do-lago-talaloco-7304',
    nome: { pt: 'Faca Talaloco', en: 'Talaloco knife', es: 'Cuchillo Talaloco' },
    onde: { pt: 'Quarto secreto da cabana do lago Talaloco, no fim do mistério dos Quatro Cavaleiros (teclado 7304).', en: 'Secret room in the Lake Talaloco cabin, at the end of the Four Horsemen mystery (keypad 7304).', es: 'Cuarto secreto de la cabaña del lago Talaloco, al final del misterio de los Cuatro Jinetes (teclado 7304).' } },
  { id: 'explorers-knife', tipo: 'corpo-a-corpo', dica: 'selkie-hole-caverna-submersa-faca-gta-6', ponto: 'selkie-hole-explorer-s-knife',
    nome: { pt: "Explorer's Knife", en: "Explorer's Knife", es: "Explorer's Knife" },
    onde: { pt: 'No chão da caverna submersa Selkie Hole, em Emerald Springs, ao lado da corda-guia amarela. Dá para arremessar.', en: 'On the floor of the flooded Selkie Hole cave in Emerald Springs, next to the yellow guide rope. It can be thrown.', es: 'En el suelo de la cueva inundada Selkie Hole, en Emerald Springs, junto a la cuerda guía amarilla. Se puede lanzar.' } },
];
