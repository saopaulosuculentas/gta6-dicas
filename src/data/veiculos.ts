// Garagem dos únicos: veículos especiais e raros, cada um saído de uma dica CONFIRMADA (o slug em `dica`).
// Nada aqui é nosso: local, horário, capítulo e "perdível" estão escritos na dica indicada. Sem ficha técnica de outros sites.
// Pontos que a dica marca como "em verificação" (ex.: os que vieram só do TechTudo) ficam de fora.
// O selo e o link saem da dica no build (src/views/Veiculos.astro); se a dica deixar de ser confirmada, o veículo some.
// `mapa` = id do ponto em src/data/mapa-pontos.json (categoria veiculo); só vira link se o ponto existir e estiver confirmado.
type Txt = { pt: string; en: string; es: string };

export type TipoVeiculo = 'carro' | 'moto' | 'barco' | 'aviao' | 'helicoptero' | 'militar';

export type Veiculo = {
  id: string;
  nome: Txt;
  tipo: TipoVeiculo;
  dica: string;
  /** onde fica e como pegar, como a dica escreve */
  onde: Txt;
  /** capítulo em que libera, só se a dica disser */
  cap?: 1 | 2 | 3 | 4 | 5;
  /** aviso de perdível, só se a dica disser */
  perdivel?: Txt;
  mapa?: string;
  /** origem: lista do Randy, bônus da Ultimate, pré-venda, homenagem a filme */
  grupo?: 'randy' | 'ultimate' | 'prevenda' | 'filme';
};

const mesmo = (s: string): Txt => ({ pt: s, en: s, es: s });
const RANDY = 'carros-raros-lista-do-randy-gta-6';
const ULTIMATE = 'bonus-edicao-ultimate-como-pegar-gta-6';

export const VEICULOS: Veiculo[] = [
  // ---------- lista do Randy (abre no capítulo 3) ----------
  { id: 'banshee', nome: mesmo('Bravado Banshee'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'bravado-banshee-sweet-bay-inn',
    onde: { pt: 'Na frente do Sweet Bay Inn, East Buckley Drive, Capri, entre 3h e 4h. Abre com o clonador de chave.', en: 'In front of the Sweet Bay Inn, East Buckley Drive, Capri, between 3 and 4 AM. Opens with the key cloner.', es: 'Frente al Sweet Bay Inn, East Buckley Drive, Capri, entre las 3 y las 4 h. Se abre con el clonador de llave.' } },
  { id: 'tempesta-guincho', nome: mesmo('Pegassi Tempesta'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy',
    onde: { pt: 'Evento aleatório de guincho na NE 3rd Street, Vice City, por volta das 13h: ameace o dono e solte o carro.', en: 'Random tow truck event on NE 3rd Street, Vice City, around 1 PM: threaten the owner and free the car.', es: 'Evento aleatorio de grúa en NE 3rd Street, Vice City, hacia las 13 h: amenaza al dueño y suelta el coche.' } },
  { id: 'infernus', nome: mesmo('Pegassi Infernus'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'pegassi-infernus-delegacia',
    onde: { pt: '7º andar do estacionamento da delegacia de Crosstown (NW 9th Street), a qualquer hora. Tem rastreador: fuja pelo salto do último andar.', en: '7th floor of the Crosstown police parking garage (NW 9th Street), any time. It has a tracker: escape via the stunt jump on the top floor.', es: '7.º piso del aparcamiento de la comisaría de Crosstown (NW 9th Street), a cualquier hora. Tiene rastreador: huye por el salto del último piso.' } },
  { id: 'vitello', nome: { pt: 'Pegassi Vitello (ou Vacca)', en: 'Pegassi Vitello (or Vacca)', es: 'Pegassi Vitello (o Vacca)' }, tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'pegassi-vitello-mansao',
    onde: { pt: 'Garagem de uma mansão na Flamingo Parkway, Waning Sands, a leste de Bellville. Pule a cerca e use o clonador.', en: 'Garage of a mansion on Flamingo Parkway, Waning Sands, east of Bellville. Jump the fence and use the key cloner.', es: 'Garaje de una mansión en Flamingo Parkway, Waning Sands, al este de Bellville. Salta la valla y usa el clonador.' } },
  { id: 'gauntlet-hellfire', nome: mesmo('Bravado Gauntlet Hellfire'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'bravado-gauntlet-hellfire-m7',
    onde: { pt: 'Fundo do ferro-velho da gangue M7, a leste do Boone Speedway (Hamlet). Abra os portões antes de entrar.', en: 'Back of the M7 gang junkyard, east of the Boone Speedway (Hamlet). Open the gates before going in.', es: 'Fondo del desguace de la banda M7, al este del Boone Speedway (Hamlet). Abre las puertas antes de entrar.' } },
  { id: 'mamba-gt', nome: mesmo('Mamba GT'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'mamba-gt-mansao-de-leaf-links',
    onde: { pt: 'Mansão vigiada em Leaf Links. O clonador não funciona: a chave fica numa tigela atrás do sofá (entre com a snap gun).', en: 'Guarded mansion in Leaf Links. The key cloner does not work: the key is in a bowl behind the sofa (get in with the snap gun).', es: 'Mansión vigilada en Leaf Links. El clonador no funciona: la llave está en un cuenco tras el sofá (entra con la snap gun).' } },
  { id: 'paragon', nome: mesmo('Ascot Paragon'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'ascot-paragon-banana-hole',
    onde: { pt: 'Na frente do bar Banana Hole, Shore Drive, Ocean Beach, por volta das 18h. Tem rastreador.', en: 'In front of the Banana Hole bar, Shore Drive, Ocean Beach, around 6 PM. It has a tracker.', es: 'Frente al bar Banana Hole, Shore Drive, Ocean Beach, hacia las 18 h. Tiene rastreador.' } },
  { id: 'furia', nome: mesmo('Furia'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'furia-palomino-lane',
    onde: { pt: 'Garagem de uma mansão na Palomino Lane, Peacock Estates, a qualquer hora. Entre pela cerca viva à esquerda.', en: 'Garage of a mansion on Palomino Lane, Peacock Estates, any time. Go in over the hedge on the left.', es: 'Garaje de una mansión en Palomino Lane, Peacock Estates, a cualquier hora. Entra por el seto de la izquierda.' } },
  { id: 'toros', nome: mesmo('Pegassi Toros'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'pegassi-toros-pegassi-residence',
    onde: { pt: 'Entrada do Pegassi Residence, Bayside Drive, Tequesta Retreat, entre 18h30 e 19h30. Há seguranças.', en: 'Pegassi Residence entrance, Bayside Drive, Tequesta Retreat, 6:30-7:30 PM. There are guards.', es: 'Entrada del Pegassi Residence, Bayside Drive, Tequesta Retreat, entre las 18:30 y las 19:30. Hay guardias.' } },
  { id: 'growler-fig', nome: mesmo('Pfister Growler'), tipo: 'carro', dica: RANDY, cap: 3, grupo: 'randy', mapa: 'pfister-growler-fig-street',
    onde: { pt: 'Último andar do estacionamento da Fig Street, Ocean Beach, por volta das 17h.', en: 'Top floor of the Fig Street parking garage, Ocean Beach, around 5 PM.', es: 'Último piso del aparcamiento de Fig Street, Ocean Beach, hacia las 17 h.' } },
  { id: 'thrax-randy', nome: { pt: 'Truffade Thrax do Randy', en: 'Randy’s Truffade Thrax', es: 'Truffade Thrax de Randy' }, tipo: 'carro', dica: 'truffade-thrax-onde-achar-gta-6', grupo: 'randy', mapa: 'thrax-do-randy-dalton-island-club',
    onde: { pt: 'Thrax para entregar ao Randy, no clube do sul de Dalton Island.', en: 'A Thrax to deliver to Randy, at the club in the south of Dalton Island.', es: 'Un Thrax para entregar a Randy, en el club del sur de Dalton Island.' } },
  { id: 'tempesta-raul', nome: { pt: 'Pegassi Tempesta do Raul', en: 'Raul’s Pegassi Tempesta', es: 'Pegassi Tempesta de Raul' }, tipo: 'carro', dica: RANDY, cap: 4, grupo: 'randy',
    onde: { pt: 'Recompensa final do Randy: termine a lista e a entrega no porto; um dia depois ele aparece numa garagem em Balsero, já registrado, junto com a garagem Domestic Timbers.', en: 'Randy’s final reward: finish the list and the port delivery; a day later it shows up in a garage in Balsero, already registered, along with the Domestic Timbers garage.', es: 'Recompensa final de Randy: termina la lista y la entrega en el puerto; un día después aparece en un garaje de Balsero, ya registrado, junto con el garaje Domestic Timbers.' } },
  { id: 'mojito-tempesta', nome: mesmo('Mojito Tempesta'), tipo: 'carro', dica: RANDY, mapa: 'mojito-tempesta-hotel',
    onde: { pt: 'Verde e já com melhorias, na frente do hotel de Tequesta Retreat (se não estiver, volte perto das 19h). Tem rastreador avançado.', en: 'Green and already upgraded, in front of the Tequesta Retreat hotel (if it is not there, come back around 7 PM). It has an advanced tracker.', es: 'Verde y ya mejorado, frente al hotel de Tequesta Retreat (si no está, vuelve hacia las 19 h). Tiene rastreador avanzado.' } },
  { id: 'dubsta-freddie', nome: { pt: 'Dubsta dourado do Freddie', en: 'Freddie’s gold Dubsta', es: 'Dubsta dorado de Freddie' }, tipo: 'carro', dica: 'bunker-freddie-furacao-gta-6', grupo: 'randy',
    onde: { pt: 'Prêmio da festa no bunker do Freddie, no norte de Leonard County. O Randy pagou US$ 14.500 mais US$ 5.000 de bônus por ele inteiro.', en: 'Prize from the party at Freddie’s bunker, in northern Leonard County. Randy paid $14,500 plus a $5,000 bonus for it undamaged.', es: 'Premio de la fiesta en el búnker de Freddie, en el norte de Leonard County. Randy pagó 14.500 $ más 5.000 $ de bonificación por él intacto.' } },

  // ---------- carros únicos espalhados ----------
  { id: 'thrax-node', nome: { pt: 'Truffade Thrax do Andrew Node', en: 'Andrew Node’s Truffade Thrax', es: 'Truffade Thrax de Andrew Node' }, tipo: 'carro', dica: 'truffade-thrax-onde-achar-gta-6', mapa: 'truffade-thrax-do-andrew-node',
    onde: { pt: 'Garagem de uma mansão em Starfish Island. Destrancado, sem rastreador; registro de US$ 70 mil.', en: 'Garage of a mansion on Starfish Island. Unlocked, no tracker; $70K to register.', es: 'Garaje de una mansión en Starfish Island. Sin cerrar, sin rastreador; registro de 70.000 $.' } },
  { id: 'thrax-autodromo', nome: { pt: 'Truffade Thrax do autódromo', en: 'Speedway Truffade Thrax', es: 'Truffade Thrax del autódromo' }, tipo: 'carro', dica: 'truffade-thrax-onde-achar-gta-6', mapa: 'thrax-do-autodromo',
    onde: { pt: 'Carro exposto perto da placa do Boone Speedway: muda a cada carregamento e às vezes é um Thrax.', en: 'Display car by the Boone Speedway sign: it changes on each load and is sometimes a Thrax.', es: 'Coche expuesto junto al cartel del Boone Speedway: cambia al cargar y a veces es un Thrax.' } },
  { id: 'itali-rsx', nome: mesmo('Grotti Itali RSX'), tipo: 'carro', dica: 'grotti-itali-rsx-onde-achar-gta-6', mapa: 'grotti-itali-rsx',
    onde: { pt: 'Garagem na ponta norte de Vespucci Island. Tem alarme e rastreador avançado, e só abre com o clonador de chave.', en: 'Garage on the north tip of Vespucci Island. It has an alarm and an advanced tracker, and only the key cloner opens it.', es: 'Garaje en la punta norte de Vespucci Island. Tiene alarma y rastreador avanzado, y solo se abre con el clonador de llave.' } },
  { id: 'emerus-roxo', nome: { pt: 'Progen Emerus roxo (Purple Drank)', en: 'Progen Purple Drank Emerus', es: 'Progen Emerus morado (Purple Drank)' }, tipo: 'carro', dica: 'emerus-roxo-gratis-chatfield-gta-6', mapa: 'emerus-roxo-chatfield-storage',
    onde: { pt: 'Chatfield Storage, nas docas de Waxman Island. Destrancado e sem rastreador; no local há uma pistola lendária e o cofre 5800.', en: 'Chatfield Storage, at the Waxman Island docks. Unlocked and tracker-free; the site also has a legendary pistol and safe 5800.', es: 'Chatfield Storage, en los muelles de Waxman Island. Sin cerrar y sin rastreador; allí hay una pistola legendaria y la caja 5800.' } },
  { id: 'black-widow', nome: mesmo('Progen Black Widow'), tipo: 'carro', dica: 'conteineres-amarelos-ferramenta-de-corte-gta-6', cap: 3, mapa: 'progen-black-widow-conteiner',
    onde: { pt: 'Contêiner amarelo no porto de Vice City, o mais vigiado. Abre com a ferramenta de corte (missão Meet the Heders). Destrancado e sem rastreador.', en: 'Yellow container at the Port of Vice City, the most guarded one. Opens with the cutting tool (Meet the Heders mission). Unlocked, no tracker.', es: 'Contenedor amarillo en el puerto de Vice City, el más vigilado. Se abre con la herramienta de corte (misión Meet the Heders). Sin cerrar ni rastreador.' } },
  { id: 'cuban-hermes', nome: mesmo('Cuban Hermes'), tipo: 'carro', dica: 'conteineres-amarelos-ferramenta-de-corte-gta-6', mapa: 'cuban-hermes-conteiner',
    onde: { pt: 'Contêiner no sudoeste de Draper Island: tire o contêiner vermelho da frente com a empilhadeira.', en: 'Container in the southwest of Draper Island: move the red container out of the way with the forklift.', es: 'Contenedor al suroeste de Draper Island: aparta el contenedor rojo con la carretilla.' } },
  { id: 'growler-rosa', nome: { pt: 'Growler rosa da Vanessa', en: 'Vanessa’s pink Growler', es: 'Growler rosa de Vanessa' }, tipo: 'carro', dica: 'senha-notebook-capitulo-3-gta-6', cap: 3, mapa: 'growler-rosa-da-vanessa-92665',
    onde: { pt: 'Garagem ao lado do Auntie’s Place, em La Perle, código 92665 (sai do notebook do apartamento: Muffins, Queen, 15). A garagem fica sua.', en: 'Garage next to Auntie’s Place, in La Perle, code 92665 (from the apartment laptop: Muffins, Queen, 15). The garage becomes yours.', es: 'Garaje junto a Auntie’s Place, en La Perle, código 92665 (sale del portátil del apartamento: Muffins, Queen, 15). El garaje pasa a ser tuyo.' },
    perdivel: { pt: 'Faça antes de sair do capítulo 3', en: 'Do it before leaving chapter 3', es: 'Hazlo antes de salir del capítulo 3' } },

  // ---------- homenagens a filmes ----------
  { id: 'penumbra-ff', nome: { pt: 'Penumbra FF (carro do Paul Walker)', en: 'Penumbra FF (Paul Walker’s car)', es: 'Penumbra FF (coche de Paul Walker)' }, tipo: 'carro', dica: 'carro-paul-walker-eclipse-gta-6', grupo: 'filme', mapa: 'carro-do-paul-walker-penumbra-ff',
    onde: { pt: 'O Eclipse verde de Velozes e Furiosos numa garagem dupla em Vespucci Island, placa HAD YOU. Pegue depois de liberar o Moses (capítulo 2) para poder registrar.', en: 'The green Fast & Furious Eclipse in a double garage on Vespucci Island, plate HAD YOU. Take it after unlocking Moses (chapter 2) so you can register it.', es: 'El Eclipse verde de Rápidos y Furiosos en un garaje doble de Vespucci Island, matrícula HAD YOU. Cógelo después de desbloquear a Moses (capítulo 2) para poder registrarlo.' } },
  { id: 'martha-vamos', nome: { pt: 'Martha’s Vamos (Bonnie e Clyde)', en: 'Martha’s Vamos (Bonnie and Clyde)', es: 'Martha’s Vamos (Bonnie y Clyde)' }, tipo: 'carro', dica: 'martha-lyle-bonnie-clyde-gta-6', grupo: 'filme', mapa: 'bonnie-e-clyde-o-carro-no-celeiro',
    onde: { pt: 'Celeiro perto de Bonanza, Lummox County, com o revólver Lyle’s H&L .38 no porta-malas. Pode ser registrado.', en: 'Barn near Bonanza, Lummox County, with the Lyle’s H&L .38 revolver in the trunk. It can be registered.', es: 'Granero cerca de Bonanza, Lummox County, con el revólver Lyle’s H&L .38 en el maletero. Se puede registrar.' } },
  { id: 'cereza-montana', nome: { pt: 'Albany Cereza Manana (Tony Montana)', en: 'Albany Cereza Manana (Tony Montana)', es: 'Albany Cereza Manana (Tony Montana)' }, tipo: 'carro', dica: 'scarface-tony-montana-gta-6', grupo: 'filme', mapa: 'carro-do-tony-montana',
    onde: { pt: 'Ao lado de uma rampa de barcos em Waxman Island, com a camisa havaiana do Scarface no porta-malas.', en: 'Next to a boat ramp on Waxman Island, with the Scarface Hawaiian shirt in the trunk.', es: 'Junto a una rampa de barcos en Waxman Island, con la camisa hawaiana de Scarface en el maletero.' } },

  // ---------- bônus de edição ----------
  { id: 'dinka-enduro', nome: mesmo('Dinka Enduro'), tipo: 'moto', dica: ULTIMATE, cap: 1, grupo: 'ultimate',
    onde: { pt: 'Moto com pintura militar, embaixo da casa do Jason, na entrada. Só quem tem a Ultimate.', en: 'Military-paint motorcycle, under Jason’s house, at the entrance. Ultimate owners only.', es: 'Moto con pintura militar, bajo la casa de Jason, en la entrada. Solo con la Ultimate.' },
    perdivel: { pt: 'As fontes marcam como só do capítulo 1', en: 'Sources list it as chapter 1 only', es: 'Las fuentes la marcan como solo del capítulo 1' } },
  { id: 'crest-kayak', nome: mesmo('Crest Kayak'), tipo: 'barco', dica: ULTIMATE, cap: 1, grupo: 'ultimate',
    onde: { pt: 'Caiaque nos fundos da casa do Jason. Só quem tem a Ultimate.', en: 'Kayak behind Jason’s house. Ultimate owners only.', es: 'Kayak en la parte trasera de la casa de Jason. Solo con la Ultimate.' },
    perdivel: { pt: 'As fontes marcam como só do capítulo 1', en: 'Sources list it as chapter 1 only', es: 'Las fuentes lo marcan como solo del capítulo 1' } },
  { id: 'dominator-buggy', nome: mesmo('’67 Vapid Dominator Buggy'), tipo: 'carro', dica: ULTIMATE, cap: 2, grupo: 'ultimate',
    onde: { pt: 'Depois de conhecer o Wyman e fazer a corrida de terra no Thrillbilly Mud Club, surge a tarefa no índice (Exploration). Vem com a garagem Paradise, em Watson Bay.', en: 'After meeting Wyman and the dirt race at the Thrillbilly Mud Club, a task appears in the index (Exploration). Comes with the Paradise garage in Watson Bay.', es: 'Tras conocer a Wyman y la carrera de tierra en el Thrillbilly Mud Club, aparece la tarea en el índice (Exploration). Viene con el garaje Paradise, en Watson Bay.' } },
  { id: 'stanier-55', nome: mesmo('’55 Vapid Stanier'), tipo: 'carro', dica: ULTIMATE, cap: 3, grupo: 'prevenda',
    onde: { pt: 'Bônus de pré-venda (Standard ou Ultimate): na frente do Ocean View Hotel. Libera também a garagem Bonita Court.', en: 'Pre-order bonus (Standard or Ultimate): in front of the Ocean View Hotel. Also unlocks the Bonita Court garage.', es: 'Bonificación de reserva (Standard o Ultimate): frente al Ocean View Hotel. También desbloquea el garaje Bonita Court.' } },
  { id: 'shitzu-squalo', nome: mesmo('Shitzu Squalo'), tipo: 'barco', dica: ULTIMATE, cap: 4, grupo: 'ultimate', mapa: 'lancha-shitzu-squalo-ultimate',
    onde: { pt: 'Lancha com caixa de armas e explosivos, num canal ao sul de Washington Beach, perto do Y Hotel.', en: 'Speedboat with a weapons and explosives crate, in a canal south of Washington Beach, near the Y Hotel.', es: 'Lancha con caja de armas y explosivos, en un canal al sur de Washington Beach, cerca del Y Hotel.' } },
  { id: 'cheetah-95', nome: mesmo('’95 Grotti Cheetah'), tipo: 'carro', dica: ULTIMATE, cap: 5, grupo: 'ultimate',
    onde: { pt: 'Garagem embaixo do prédio Pegassi Residences; há uma tarefa na seção Exploration do índice.', en: 'Garage under the Pegassi Residences building; there is a task in the Exploration section of the index.', es: 'Garaje bajo el edificio Pegassi Residences; hay una tarea en la sección Exploration del índice.' } },

  // ---------- à prova de bala ----------
  { id: 'bourbon-windsor-blindado', nome: mesmo('Buckingham Bourbon Windsor'), tipo: 'carro', dica: 'carros-a-prova-de-bala-gta-6', mapa: 'bourbon-windsor-a-prova-de-bala-sound4sound',
    onde: { pt: 'Estúdio de fotos do Sound4Sound, em Stockyard (Vice City); entre pelos fundos. Vidros à prova de bala com a capota fechada; sem rastreador, registro de US$ 9.500.', en: 'Photo studio at Sound4Sound, Stockyard (Vice City); go in through the back. Bulletproof windows with the roof closed; no tracker, $9,500 to register.', es: 'Estudio de fotos de Sound4Sound, en Stockyard (Vice City); entra por atrás. Ventanas blindadas con el techo cerrado; sin rastreador, registro de 9.500 $.' } },
  { id: 'tsunami-zorrusso', nome: mesmo('Granforma Tsunami Zorrusso'), tipo: 'carro', dica: 'carros-a-prova-de-bala-gta-6', cap: 4, mapa: 'tsunami-zorrusso-paladia-lane',
    onde: { pt: 'Garagem da esquerda da mansão amarela na Paladia Lane, Peacock Estates. Pneus que aguentam tiro; precisa do clonador e tem rastreador avançado (registro de US$ 87.400 a partir do capítulo 4).', en: 'Left garage of the yellow mansion on Paladia Lane, Peacock Estates. Tires that take gunfire; needs the key cloner and has an advanced tracker ($87,400 to register from chapter 4).', es: 'Garaje izquierdo de la mansión amarilla de Paladia Lane, Peacock Estates. Llantas que aguantan disparos; necesita el clonador y tiene rastreador avanzado (registro de 87.400 $ desde el capítulo 4).' } },
  { id: 'devils-rope-gauntlet', nome: mesmo("Bravado Devil's Rope Gauntlet"), tipo: 'carro', dica: 'carros-a-prova-de-bala-gta-6', mapa: 'devil-s-rope-gauntlet-hog-stars-garage',
    onde: { pt: 'Hog Stars Garage, esconderijo da Final Chapter atrás do Big Joe\'s Car Wash, em Ambrosia; entre pela claraboia. Lataria e vidros aguentam tiro, os pneus não; registro de US$ 8.500. Não entregue ao Randy: ele não volta.', en: 'Hog Stars Garage, the Final Chapter hideout behind Big Joe\'s Car Wash in Ambrosia; drop in through the skylight. Body and glass take bullets, the tires don\'t; $8,500 to register. Don\'t give it to Randy: it never respawns.', es: 'Hog Stars Garage, escondite de Final Chapter detrás de Big Joe\'s Car Wash, en Ambrosia; entra por el tragaluz. Carrocería y vidrios aguantan balas, las llantas no; registro de 8.500 $. No se lo entregues a Randy: no vuelve a aparecer.' } },
  { id: 'gold-rush-tempesta', nome: mesmo('Pegassi Gold Rush Tempesta'), tipo: 'carro', dica: 'tempesta-lamborghini-gta-6-onde-achar', mapa: 'gold-rush-tempesta-cirque-de-cuisine',
    onde: { pt: 'Na rua em frente ao Cirque de Cuisine, Shore Drive, Ocean Beach. Clonador de chave e rastreador avançado; registro de US$ 38.750.', en: 'On the street outside Cirque de Cuisine, Shore Drive, Ocean Beach. Key cloner and advanced tracker; $38,750 to register.', es: 'En la calle frente a Cirque de Cuisine, Shore Drive, Ocean Beach. Clonador de llave y rastreador avanzado; registro de 38.750 $.' } },

  // ---------- coleção Law & Order (não podem ser registrados) ----------
  { id: 'enforcer-coquette', nome: mesmo('Invetero Enforcer Coquette'), tipo: 'carro', dica: 'viaturas-secretas-law-and-order-gta-6', mapa: 'enforcer-coquette-delegacia-de-capri',
    onde: { pt: 'Pedestal em frente à delegacia de Capri. Clonador de chave; não pode ser registrado.', en: 'Display pedestal outside the Capri police station. Key cloner; can\'t be registered.', es: 'Pedestal frente a la comisaría de Capri. Clonador de llave; no se puede registrar.' } },
  { id: 'cold-case-l35p', nome: mesmo('Lampedusa Predator Cold Case L35P'), tipo: 'barco', dica: 'viaturas-secretas-law-and-order-gta-6', mapa: 'barco-de-policia-cold-case-l35p',
    onde: { pt: 'Pântanos de Grassrivers, ao sul de Watson Bay. Clonador de chave, sem rastreador; colete e pistola na proa.', en: 'Grassrivers swamps, south of Watson Bay. Key cloner, no tracker; body armor and a pistol in the front hatch.', es: 'Pantanos de Grassrivers, al sur de Watson Bay. Clonador de llave, sin rastreador; chaleco y pistola en la proa.' } },
  { id: 'alpha-bison-policia', nome: mesmo('Bravado Alpha Bison'), tipo: 'carro', dica: 'viaturas-secretas-law-and-order-gta-6', mapa: 'alpha-bison-da-policia',
    onde: { pt: 'Garagem trancada da polícia em Moreau, no extremo norte. Não é a picape de faixa dourada do lado de fora.', en: 'Locked police garage in Moreau, far north. Not the gold-striped trucks parked outside.', es: 'Garaje cerrado de la policía en Moreau, en el extremo norte. No es la pickup de franja dorada de afuera.' } },
  { id: 'valiant-tempesta', nome: mesmo('Pegassi Valiant Tempesta'), tipo: 'carro', dica: 'viaturas-secretas-law-and-order-gta-6', mapa: 'valiant-tempesta-evento-da-policia',
    onde: { pt: 'Evento da polícia com viaturas expostas em Washington Beach. Clonador de chave; salve antes, a polícia está em volta.', en: 'Police event with cruisers on display in Washington Beach. Key cloner; save first, cops are all around.', es: 'Evento de la policía con patrullas en exhibición en Washington Beach. Clonador de llave; guarda antes, hay policías alrededor.' } },
  { id: 'lacewing-maverick', nome: mesmo('Lacewing Maverick'), tipo: 'helicoptero', dica: 'viaturas-secretas-law-and-order-gta-6', mapa: 'lacewing-maverick-telhado-da-delegacia',
    onde: { pt: 'Telhado da delegacia de Crosstown, Vice City. Só dá para chegar pousando outro helicóptero.', en: 'Roof of the Crosstown police station, Vice City. You can only reach it by landing another helicopter.', es: 'Azotea de la comisaría de Crosstown, Vice City. Solo se llega aterrizando otro helicóptero.' } },

  // ---------- aviões, helicópteros e militares ----------
  { id: 'hidroavioes-southwind', nome: { pt: 'Hidroaviões e helicóptero livres', en: 'Free seaplanes and helicopter', es: 'Hidroaviones y helicóptero libres' }, tipo: 'aviao', dica: 'primeiro-aviao-e-helicoptero-gta-6', mapa: 'hidroavioes-e-helicoptero-livres',
    onde: { pt: 'Em Southwind, perto da Sherwin Boatworks e do Chicki’s Tiki Bar, a uns 4 km da casa do Jason. Dá para levar sem estrela.', en: 'In Southwind, near Sherwin Boatworks and Chicki’s Tiki Bar, about 4 km from Jason’s house. You can take them with no stars.', es: 'En Southwind, cerca de Sherwin Boatworks y Chicki’s Tiki Bar, a unos 4 km de la casa de Jason. Se pueden llevar sin estrellas.' } },
  { id: 'jatos-vcia', nome: { pt: 'Jatos do aeroporto VCIA', en: 'VCIA airport jets', es: 'Aviones del aeropuerto VCIA' }, tipo: 'aviao', dica: 'como-invadir-aeroporto-roubar-aviao-gta-6', mapa: 'aeroporto-vcia-jatos',
    onde: { pt: 'Dá para roubar um avião, mas entrar já rende 3 estrelas: decole rápido e voe baixo.', en: 'You can steal a plane, but entering gives 3 stars: take off fast and fly low.', es: 'Puedes robar un avión, pero entrar da 3 estrellas: despega rápido y vuela bajo.' } },
  { id: 'base-mile-zero', nome: { pt: 'Jatos e helicópteros da base militar', en: 'Military base jets and helicopters', es: 'Cazas y helicópteros de la base militar' }, tipo: 'helicoptero', dica: 'base-militar-gta-6-como-entrar', mapa: 'base-militar-mile-zero',
    onde: { pt: 'Mile Zero Air Station: a entrada mais fácil é a rampa do salto no canto sudeste.', en: 'Mile Zero Air Station: the easiest way in is the stunt ramp in the southeast corner.', es: 'Mile Zero Air Station: la entrada más fácil es la rampa del salto en la esquina sureste.' } },
  { id: 'tanque-rhino', nome: { pt: 'Tanque Rhino', en: 'Rhino tank', es: 'Tanque Rhino' }, tipo: 'militar', dica: 'como-pegar-tanque-gta-6', mapa: 'tanque-rhino',
    onde: { pt: 'Fileira de tanques na base Mile Zero: depois da rampa, vire à esquerda. Entrar num dá o troféu Challenging Tank.', en: 'A row of tanks at Mile Zero base: after the ramp, turn left. Getting in one gives the Challenging Tank trophy.', es: 'Fila de tanques en la base Mile Zero: después de la rampa, gira a la izquierda. Subir a uno da el trofeo Challenging Tank.' } },
  { id: 'tanque-bunker', nome: { pt: 'Tanque do bunker secreto', en: 'Secret bunker tank', es: 'Tanque del búnker secreto' }, tipo: 'militar', dica: 'tanque-gratis-bunker-secreto-gta-6', mapa: 'bunker-do-tanque-085355',
    onde: { pt: 'Fim da missão escondida dos bunkers (senhas 010317 e 085355), a oeste de Big Pine. Volta sempre, mas não pode ser registrado nem cabe na garagem.', en: 'End of the hidden bunker mission (codes 010317 and 085355), west of Big Pine. It always comes back, but cannot be registered or stored in a garage.', es: 'Final de la misión oculta de los búnkeres (claves 010317 y 085355), al oeste de Big Pine. Siempre vuelve, pero no se puede registrar ni guardar en el garaje.' } },
];
