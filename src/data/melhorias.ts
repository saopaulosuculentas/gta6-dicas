// Melhorias permanentes do personagem (vida, fôlego e foco) e os pontos de meditação.
// Cada item sai de uma dica do site (o slug em `dica`); nada aqui é dado de outro site.
// O selo e o link saem da dica no build (src/views/Melhorias.astro): se a dica estiver em verificação, a página mostra o selo dela.
// `ponto` = id em src/data/mapa-pontos.json (só vira link se o ponto existir e estiver confirmado).
type Txt = { pt: string; en: string; es: string };

export type Atributo = 'vida' | 'folego' | 'foco';

export const ATRIBUTOS: { id: Atributo; nome: Txt }[] = [
  { id: 'vida', nome: { pt: 'Vida', en: 'Health', es: 'Vida' } },
  { id: 'folego', nome: { pt: 'Fôlego', en: 'Stamina', es: 'Aliento' } },
  { id: 'foco', nome: { pt: 'Foco', en: 'Focus', es: 'Foco' } },
];

export type Melhoria = {
  id: string;
  nome: Txt;
  atributos: Atributo[];
  como: Txt;
  /** só quando a dica fala de horário ou capítulo */
  quando?: Txt;
  /** a dica diz que só um canal mostrou */
  relato?: true;
  dica: string;
  ponto?: string;
};

export const MELHORIAS: Melhoria[] = [
  {
    id: 'aliens',
    nome: { pt: 'Aliens: abdução, sonho e laboratório', en: 'Aliens: abduction, dream and lab', es: 'Alienígenas: abducción, sueño y laboratorio' },
    atributos: ['vida', 'folego', 'foco'],
    como: {
      pt: 'Siga a trilha do carro com luzes piscando até o disco voador, durma até sonhar com o código e use o código no laboratório escondido perto de Hamlet. Ao sair, os três atributos sobem.',
      en: 'Follow the trail from the car with flashing lights to the flying saucer, sleep until you dream the code, and use it at the hidden lab near Hamlet. When you leave, all three stats go up.',
      es: 'Sigue el rastro del coche con luces parpadeantes hasta el platillo volante, duerme hasta soñar el código y úsalo en el laboratorio escondido cerca de Hamlet. Al salir, suben los tres atributos.',
    },
    quando: { pt: 'Do capítulo 2 em diante, de madrugada', en: 'From chapter 2 on, late at night', es: 'Desde el capítulo 2, de madrugada' },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'laboratorio-alienigena',
  },
  {
    id: 'inferno',
    nome: { pt: 'Inferno (ritual em Port Gellhorn)', en: 'Hell (ritual in Port Gellhorn)', es: 'Infierno (ritual en Port Gellhorn)' },
    atributos: ['vida'],
    como: {
      pt: 'De noite, numa garagem de Port Gellhorn: fale com os dois homens, entre na van, olhe para a fogueira e vença o chefe. Dá vida máxima, a escopeta Hell Spawn, tatuagens e uma camiseta.',
      en: 'At night, at a garage in Port Gellhorn: talk to the two men, get in the van, look into the bonfire and beat the boss. You get max health, the Hell Spawn shotgun, tattoos and a T-shirt.',
      es: 'De noche, en un garaje de Port Gellhorn: habla con los dos hombres, sube a la furgoneta, mira la hoguera y vence al jefe. Da vida máxima, la escopeta Hell Spawn, tatuajes y una camiseta.',
    },
    quando: { pt: 'De noite', en: 'At night', es: 'De noche' },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'ritual-do-inferno-satanas',
  },
  {
    id: 'mill-station',
    nome: { pt: 'Laboratório da Mill Station Radar Base', en: 'Mill Station Radar Base lab', es: 'Laboratorio de Mill Station Radar Base' },
    atributos: ['vida'],
    como: {
      pt: 'Entre pelo buraco na cerca, leve colete e munição, e use a droga experimental (a seringa) na salinha com uma cadeira grande. Na base também ficam o lança-granadas Boomer e uma escopeta Super 400 com luneta.',
      en: 'Get in through the hole in the fence, bring armor and ammo, and use the experimental drug (the syringe) in the small room with a big chair. The base also has the Boomer grenade launcher and a scoped Super 400 shotgun.',
      es: 'Entra por el agujero de la valla, lleva chaleco y munición, y usa la droga experimental (la jeringa) en la salita con una silla grande. En la base también están el lanzagranadas Boomer y una escopeta Super 400 con mira.',
    },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'mill-station-radar-base',
  },
  {
    id: 'morango-kyle',
    nome: { pt: 'Morango do Kyle', en: 'Kyle’s strawberry', es: 'La fresa de Kyle' },
    atributos: ['folego'],
    como: {
      pt: 'Pegue o panfleto de piloto no motel, faça a pulverização da plantação, busque a van do Kyle e leve com cuidado até o celeiro. Lá, coma o morango.',
      en: 'Take the pilot flyer at the motel, do the crop dusting job, pick up Kyle’s van and drive it carefully to the barn. There, eat the strawberry.',
      es: 'Coge el folleto de piloto en el motel, haz la fumigación de la plantación, recoge la furgoneta de Kyle y llévala con cuidado al granero. Allí, cómete la fresa.',
    },
    quando: { pt: 'Capítulo 2 (às vezes antes)', en: 'Chapter 2 (sometimes earlier)', es: 'Capítulo 2 (a veces antes)' },
    dica: 'aumentar-vida-folego-foco-gta-6',
  },
  {
    id: 'cogumelo',
    nome: { pt: 'Parkour do cogumelo (Rushwood)', en: 'Mushroom parkour (Rushwood)', es: 'Parkour del hongo (Rushwood)' },
    atributos: ['folego'],
    como: {
      pt: 'Na madeireira Rushwood, coma o cogumelo da caixa com olhos no contêiner amarelo, siga a luz roxa e termine o parkour. No fim, pule em você mesmo.',
      en: 'At Rushwood Logging, eat the mushroom from the box with eyes in the yellow container, follow the purple light and finish the parkour. At the end, jump into yourself.',
      es: 'En la maderera Rushwood, come el hongo de la caja con ojos del contenedor amarillo, sigue la luz morada y termina el parkour. Al final, salta sobre ti mismo.',
    },
    quando: { pt: 'A qualquer momento', en: 'Any time', es: 'En cualquier momento' },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'parkour-do-cogumelo-rushwood',
  },
  {
    id: 'no-flushers',
    nome: { pt: 'Esgoto dos No Flushers (The Final Flush)', en: 'No Flushers sewer (The Final Flush)', es: 'Alcantarilla de los No Flushers (The Final Flush)' },
    atributos: ['folego'],
    como: {
      pt: 'Escaneie o QR do banheiro público de Corsair Key, responda "verdade", leve a van até a estação de esgoto e entre pela porta lateral iluminada. Deixe os três botões verdes e entre no casulo.',
      en: 'Scan the QR code in the Corsair Key public restroom, answer "truth", drive the van to the sewage plant and go in through the lit side door. Leave the three buttons green and get into the pod.',
      es: 'Escanea el QR del baño público de Corsair Key, responde "verdad", lleva la furgoneta a la depuradora y entra por la puerta lateral iluminada. Deja los tres botones en verde y entra en la cápsula.',
    },
    quando: { pt: 'A qualquer momento', en: 'Any time', es: 'En cualquier momento' },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'banheiro-dos-no-flushers-dr-merle',
  },
  {
    id: 'project-rumba',
    nome: { pt: 'Project Rumba', en: 'Project Rumba', es: 'Project Rumba' },
    atributos: ['foco'],
    como: {
      pt: 'Depois dos bunkers do presidente Russo, uma cadeira leva a uma instalação secreta em loop. No fim, o foco sobe para sempre e libera a tatuagem Brainwash.',
      en: 'After President Russo’s bunkers, a chair takes you to a looping secret facility. At the end, focus goes up for good and the Brainwash tattoo unlocks.',
      es: 'Después de los búnkeres del presidente Russo, una silla te lleva a una instalación secreta en bucle. Al final, el foco sube para siempre y se desbloquea el tatuaje Brainwash.',
    },
    dica: 'project-rumba-gta-6',
  },
  {
    id: 'estande-griffin',
    nome: { pt: 'Ouro no estande Griffin', en: 'Gold at Griffin range', es: 'Oro en el campo Griffin' },
    atributos: ['foco'],
    como: {
      pt: 'Tire ouro nos 18 níveis dos desafios do estande a noroeste de Vice City. O foco máximo sobe e a Pocketblast DSG entra à venda.',
      en: 'Get gold in all 18 challenge levels at the range northwest of Vice City. Max focus goes up and the Pocketblast DSG goes on sale.',
      es: 'Saca oro en los 18 niveles de los desafíos del campo al noroeste de Vice City. El foco máximo sube y la Pocketblast DSG sale a la venta.',
    },
    quando: { pt: 'A qualquer momento', en: 'Any time', es: 'En cualquier momento' },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'griffin-shooting-range',
  },
  {
    id: 'estande-rogers',
    nome: { pt: 'Ouro no estande Rodgers Ranch', en: 'Gold at Rodgers Ranch range', es: 'Oro en el campo Rodgers Ranch' },
    atributos: ['foco'],
    como: {
      pt: 'Tire ouro nos 24 níveis do estande a nordeste de Port Gellhorn. O foco máximo sobe e libera o fuzil Nightmare KZ-59. Com os dois estandes no ouro, sai o Hillinger M306 TMR.',
      en: 'Get gold in all 24 levels at the range northeast of Port Gellhorn. Max focus goes up and the Nightmare KZ-59 rifle unlocks. With gold at both ranges you get the Hillinger M306 TMR.',
      es: 'Saca oro en los 24 niveles del campo al noreste de Port Gellhorn. El foco máximo sube y se desbloquea el fusil Nightmare KZ-59. Con oro en los dos campos sale el Hillinger M306 TMR.',
    },
    quando: { pt: 'A qualquer momento', en: 'Any time', es: 'En cualquier momento' },
    dica: 'aumentar-vida-folego-foco-gta-6',
    ponto: 'rogers-ranch',
  },
  {
    id: 'shirley',
    nome: { pt: 'Favor da vizinha Shirley (rum)', en: 'Neighbor Shirley’s favor (rum)', es: 'Favor de la vecina Shirley (ron)' },
    atributos: ['foco'],
    como: {
      pt: 'Pare e fale com a Shirley, na esquina da casa do Jason, e busque o rum que ela pede. Depois da entrega, o foco padrão sobe.',
      en: 'Stop and talk to Shirley, at the corner by Jason’s house, and fetch the rum she asks for. After you deliver it, your base focus goes up.',
      es: 'Para y habla con Shirley, en la esquina de la casa de Jason, y busca el ron que te pide. Tras la entrega, el foco base sube.',
    },
    quando: { pt: 'Começo da história', en: 'Early in the story', es: 'Al principio de la historia' },
    dica: 'casa-do-jason-o-que-fazer-gta-6',
  },
  {
    id: 'iguanas',
    nome: { pt: 'Aposta das iguanas', en: 'Iguana bet', es: 'Apuesta de las iguanas' },
    atributos: ['foco'],
    como: {
      pt: 'Perto de Port Gellhorn, acerte os alvos fixos no estande dos caipiras e aceite a aposta de US$ 250 de quem mata mais iguanas. Ganhando, o foco máximo sobe.',
      en: 'Near Port Gellhorn, hit the fixed targets at the locals’ shooting stand and take the US$ 250 bet on who kills more iguanas. If you win, max focus goes up.',
      es: 'Cerca de Port Gellhorn, acierta los blancos fijos en el puesto de tiro de los lugareños y acepta la apuesta de 250 US$ de quién mata más iguanas. Si ganas, el foco máximo sube.',
    },
    relato: true,
    dica: 'aumentar-vida-folego-foco-gta-6',
  },
];

/** Pontos de meditação: cada um dá foco a quem medita. `conta` = quantas meditações vale no total (dica de origem). */
export type Meditacao = { id: string; nome: string; onde: Txt; conta: 1 | 2; ponto: string; perdivel?: true; ultimo?: true };

export const MEDITACAO_DICA = 'pontos-de-meditacao-gta-6';

export const MEDITACOES: Meditacao[] = [
  { id: 'jason-s-house', nome: "Jason's House", conta: 1, perdivel: true, ponto: 'meditacao-jason-s-house', onde: { pt: 'Varanda da casa, só no capítulo 1', en: 'The house porch, chapter 1 only', es: 'El porche de la casa, solo en el capítulo 1' } },
  { id: 'smooth-sand', nome: 'Smooth Sand', conta: 2, ponto: 'meditacao-smooth-sand', onde: { pt: 'Ilhota de areia na costa oeste de Capri', en: 'Sandbar off the west coast of Capri', es: 'Islote de arena en la costa oeste de Capri' } },
  { id: 'swamp', nome: 'Swamp', conta: 2, ponto: 'meditacao-swamp', onde: { pt: 'Deque ao lado de uma torre de observação em Buckskin Swamp', en: 'Wooden deck by an observation tower in Buckskin Swamp', es: 'Muelle junto a una torre de observación en Buckskin Swamp' } },
  { id: 'worn-stone', nome: 'Worn Stone', conta: 2, ponto: 'meditacao-worn-stone', onde: { pt: 'Margem do rio Emerald, no Camp Moonflower', en: 'Emerald River bank, at Camp Moonflower', es: 'Orilla del río Emerald, en Camp Moonflower' } },
  { id: 'red-rocks', nome: 'Red Rocks', conta: 2, ponto: 'meditacao-red-rocks', onde: { pt: 'Manifest Canyon, onde os trilhos cruzam a estrada', en: 'Manifest Canyon, where the tracks cross the road', es: 'Manifest Canyon, donde las vías cruzan la carretera' } },
  { id: 'water-wheel', nome: 'Water Wheel', conta: 2, ponto: 'meditacao-water-wheel', onde: { pt: 'Roda d’água da fábrica de papel abandonada, sul de Moreau', en: 'Water wheel of the abandoned paper mill, south Moreau', es: 'Rueda de agua de la fábrica de papel abandonada, sur de Moreau' } },
  { id: 'jutting-cliff', nome: 'Jutting Cliff', conta: 2, ponto: 'meditacao-jutting-cliff', onde: { pt: 'Torre de frente para uma mina no Mount Kalaga National Park', en: 'Tower facing a mine in Mount Kalaga National Park', es: 'Torre frente a una mina en Mount Kalaga National Park' } },
  { id: 'waterfall', nome: 'Waterfall', conta: 2, ponto: 'meditacao-waterfall', onde: { pt: 'A noroeste de Tallaloko, de frente para uma cachoeira', en: 'Northwest of Tallaloko, facing a waterfall', es: 'Al noroeste de Tallaloko, frente a una cascada' } },
  { id: 'seaside', nome: 'Seaside', conta: 2, ponto: 'meditacao-seaside', onde: { pt: 'Pedras na praia a leste de Waning Sands', en: 'Rocks on the beach east of Waning Sands', es: 'Rocas en la playa al este de Waning Sands' } },
  { id: 'ascent', nome: 'Ascent', conta: 1, ultimo: true, ponto: 'meditacao-ascent', onde: { pt: 'Círculo de pedras no topo do Mount Kalaga (aparece por último)', en: 'Stone circle on top of Mount Kalaga (shows up last)', es: 'Círculo de piedras en la cima del Mount Kalaga (aparece al final)' } },
];
