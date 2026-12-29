// Guias por região: o texto é nosso (tirado dos verbetes confirmados da enciclopédia);
// as listas (pontos do mapa, lojas, dicas) são cruzadas no build em src/lib/regioes.ts.
type Txt = { pt: string; en: string; es: string };

export type Regiao = {
  id: string;
  slug: Txt;
  nome: string;
  condado: string; // como aparece em mapa-pontos.json (sem " County")
  /** condado(s) mostrado(s) na página, quando a região passa de um condado */
  condadoTexto?: Txt;
  /** bairros que entram nesta região mesmo vindo sem condado ou de outro condado */
  bairrosExtra?: string[];
  verbete: { pt: string; en: string | null };
  tituloSeo: Txt;
  descricao: Txt;
  intro: Txt[];
  roteiro: { pt: string[]; en: string[]; es: string[] };
  perguntas: { p: Txt; r: Txt }[];
};

export const REGIOES: Regiao[] = [
  {
    id: 'vice-city',
    slug: { pt: 'vice-city', en: 'vice-city', es: 'vice-city' },
    nome: 'Vice City',
    condado: 'Vice-Dale',
    verbete: { pt: 'vice-city', en: 'vice-city' },
    tituloSeo: { pt: 'Vice City no GTA 6: tudo o que fazer, bairro por bairro', en: 'Vice City in GTA 6: What to Do in Every Neighborhood', es: 'Vice City en GTA 6: todo lo que hacer, barrio por barrio' },
    descricao: {
      pt: 'Guia de Vice City no GTA 6: colecionáveis, segredos, receptadores, lojas e missões de cada bairro, com link para o mapa e para a dica de cada um.',
      en: 'GTA 6 Vice City guide: collectibles, secrets, fences, stores and missions in every neighborhood, each linked to the map and its guide.',
      es: 'Guía de Vice City en GTA 6: coleccionables, secretos, peristas, tiendas y misiones de cada barrio, con enlace al mapa y a la guía de cada uno.',
    },
    intro: [
      {
        pt: 'Vice City é a cidade grande do GTA 6, no condado de Vice-Dale. É de longe a parte mais cheia do mapa: aqui está quase metade de tudo o que já confirmamos, de esculturas do WAiNK a receptadores, base jumps e lojas de roupa.',
        en: 'Vice City is the big city of GTA 6, in Vice-Dale County. It is by far the busiest part of the map: almost half of everything we have confirmed is here, from WAiNK sculptures to fences, BASE jumps and clothing stores.',
        es: 'Vice City es la gran ciudad de GTA 6, en el condado de Vice-Dale. Es, de lejos, la parte más llena del mapa: aquí está casi la mitad de todo lo que hemos confirmado, desde esculturas de WAiNK hasta peristas, saltos BASE y tiendas de ropa.',
      },
      {
        pt: 'A história só chega aqui depois do capítulo 2, e o dinheiro vem junto. Antes disso dá para atravessar a ponte e explorar, mas as atividades da cidade (receptadores, murais do 1010, base jump) rendem mais quando você já tem carro rápido e alguma grana.',
        en: 'The story only reaches the city after chapter 2, and your money comes with you. You can cross the bridge and explore before that, but the city’s activities (fences, 1010 murals, BASE jumps) pay off more once you have a fast car and some cash.',
        es: 'La historia solo llega aquí después del capítulo 2, y el dinero viene contigo. Antes puedes cruzar el puente y explorar, pero las actividades de la ciudad (peristas, murales de 1010, saltos BASE) rinden más cuando ya tienes un coche rápido y algo de dinero.',
      },
    ],
    roteiro: {
      pt: [
        'Comece pelos receptadores: Tyrone em La Perle, Yasmani em Little Cuba e Randy em Balsero. Com eles você transforma em dinheiro o que roubar no caminho.',
        'Faça os murais do 1010 com o celular enquanto anda pela cidade: os 5 dão o Grotti Cheetah e uma garagem.',
        'Suba nos arranha-céus de Downtown e Washington Beach para os base jumps, que já ficam perto dos pontos turísticos do WAiNK.',
        'Feche nas ilhas (Starfish, Vespucci e Dalton Island) e no aeroporto VCIA, que dá 3 estrelas se você entrar sem permissão.',
      ],
      en: [
        'Start with the fences: Tyrone in La Perle, Yasmani in Little Cuba and Randy in Balsero. They turn whatever you steal along the way into cash.',
        'Photograph the 1010 murals as you drive around: all 5 unlock the Grotti Cheetah and a garage.',
        'Climb the Downtown and Washington Beach towers for the BASE jumps, close to the WAiNK landmarks.',
        'Finish on the islands (Starfish, Vespucci and Dalton Island) and at VCIA airport, which gives 3 stars if you go in without clearance.',
      ],
      es: [
        'Empieza por los peristas: Tyrone en La Perle, Yasmani en Little Cuba y Randy en Balsero. Con ellos conviertes en dinero lo que robes por el camino.',
        'Fotografía los murales de 1010 mientras recorres la ciudad: los 5 dan el Grotti Cheetah y un garaje.',
        'Sube a los rascacielos de Downtown y Washington Beach para los saltos BASE, cerca de los puntos turísticos de WAiNK.',
        'Termina en las islas (Starfish, Vespucci y Dalton Island) y en el aeropuerto VCIA, que da 3 estrellas si entras sin permiso.',
      ],
    },
    perguntas: [
      { p: { pt: 'Quando a história chega a Vice City?', en: 'When does the story reach Vice City?', es: '¿Cuándo llega la historia a Vice City?' }, r: { pt: 'Depois do capítulo 2. Ao contrário do capítulo 1, o dinheiro que você juntou vai junto.', en: 'After chapter 2. Unlike chapter 1, the money you saved comes with you.', es: 'Después del capítulo 2. A diferencia del capítulo 1, el dinero que juntaste viene contigo.' } },
      { p: { pt: 'Onde vender coisa roubada em Vice City?', en: 'Where do you sell stolen goods in Vice City?', es: '¿Dónde vender cosas robadas en Vice City?' }, r: { pt: 'Com o Tyrone em La Perle, o Yasmani em Little Cuba e o Randy em Balsero, que compra carros de luxo.', en: 'To Tyrone in La Perle, Yasmani in Little Cuba and Randy in Balsero, who buys luxury cars.', es: 'Con Tyrone en La Perle, Yasmani en Little Cuba y Randy en Balsero, que compra coches de lujo.' } },
    ],
  },
  {
    id: 'leonida-keys',
    slug: { pt: 'leonida-keys', en: 'leonida-keys', es: 'leonida-keys' },
    nome: 'Leonida Keys',
    condado: 'Mariana',
    verbete: { pt: 'leonida-keys', en: 'leonida-keys' },
    tituloSeo: { pt: 'Leonida Keys no GTA 6: o que fazer nas ilhas do começo', en: 'Leonida Keys in GTA 6: What to Do on the Starting Islands', es: 'Leonida Keys en GTA 6: qué hacer en las islas del inicio' },
    descricao: {
      pt: 'Guia das Leonida Keys no GTA 6: Key Lento, a casa do Jason, a base militar, o primeiro avião e todos os colecionáveis e segredos confirmados nas ilhas.',
      en: 'GTA 6 Leonida Keys guide: Key Lento, Jason’s house, the military base, your first plane and every confirmed collectible and secret on the islands.',
      es: 'Guía de Leonida Keys en GTA 6: Key Lento, la casa de Jason, la base militar, el primer avión y todos los coleccionables y secretos confirmados en las islas.',
    },
    intro: [
      {
        pt: 'As Leonida Keys são as ilhas do sul do mapa, no condado de Mariana, ligadas por pontes de rodovia. É onde o capítulo 1 acontece: depois do prólogo, o jogo passa para o Jason, que mora em Key Lento.',
        en: 'The Leonida Keys are the islands at the south of the map, in Mariana County, linked by highway bridges. Chapter 1 happens here: after the prologue the game switches to Jason, who lives in Key Lento.',
        es: 'Las Leonida Keys son las islas del sur del mapa, en el condado de Mariana, unidas por puentes de autopista. Aquí pasa el capítulo 1: tras el prólogo, el juego cambia a Jason, que vive en Key Lento.',
      },
      {
        pt: 'Como é a primeira região que você vê, vale limpar o que der antes de seguir a história. Key Lento sozinha tem mais pontos confirmados do que qualquer bairro de Vice City.',
        en: 'Since it is the first region you see, it is worth clearing what you can before moving the story on. Key Lento alone has more confirmed spots than any Vice City neighborhood.',
        es: 'Como es la primera región que ves, conviene limpiar lo que puedas antes de avanzar la historia. Key Lento sola tiene más puntos confirmados que cualquier barrio de Vice City.',
      },
    ],
    roteiro: {
      pt: [
        'Explore a casa do Jason em Key Lento: dá para ler, malhar, pescar e até achar dinheiro na caixa de correio.',
        'Pegue o caiaque da edição Ultimate nos fundos da casa (se tiver) e passe pelas ilhas próximas.',
        'Vá a Southwind: hidroaviões e um helicóptero ficam lá sem ninguém tomando conta.',
        'Deixe a Mile Zero Air Station, em Goose Key, para quando tiver colete e arma: a base militar dá trabalho.',
      ],
      en: [
        'Explore Jason’s house in Key Lento: you can read, work out, fish and even find cash in the mailbox.',
        'Grab the Ultimate Edition kayak behind the house (if you have it) and tour the nearby islands.',
        'Head to Southwind: seaplanes and a helicopter sit there unguarded.',
        'Leave Mile Zero Air Station, on Goose Key, for when you have armor and a gun: the military base is tough.',
      ],
      es: [
        'Explora la casa de Jason en Key Lento: puedes leer, entrenar, pescar y hasta encontrar dinero en el buzón.',
        'Toma el kayak de la edición Ultimate detrás de la casa (si lo tienes) y recorre las islas cercanas.',
        'Ve a Southwind: hay hidroaviones y un helicóptero sin vigilancia.',
        'Deja la Mile Zero Air Station, en Goose Key, para cuando tengas chaleco y arma: la base militar es difícil.',
      ],
    },
    perguntas: [
      { p: { pt: 'Onde começa o GTA 6?', en: 'Where does GTA 6 start?', es: '¿Dónde empieza GTA 6?' }, r: { pt: 'Depois do prólogo com a Lucia, o capítulo 1 começa com o Jason em Key Lento, nas Leonida Keys.', en: 'After the prologue with Lucia, chapter 1 starts with Jason in Key Lento, in the Leonida Keys.', es: 'Tras el prólogo con Lucia, el capítulo 1 empieza con Jason en Key Lento, en las Leonida Keys.' } },
      { p: { pt: 'Onde pegar o primeiro avião?', en: 'Where do you get your first plane?', es: '¿Dónde conseguir el primer avión?' }, r: { pt: 'O mais perto da casa do Jason é um Bottcher Duster na pista da Boundary Road, a 1,4 km. Em Southwind, nas Keys, há hidroaviões e um helicóptero sem ninguém tomando conta.', en: 'The closest to Jason’s house is a Bottcher Duster on the airstrip off Boundary Road, about 1.4 km away. In Southwind, in the Keys, there are unguarded seaplanes and a helicopter.', es: 'El más cercano a la casa de Jason es un Bottcher Duster en la pista de Boundary Road, a 1.4 km. En Southwind, en las Keys, hay hidroaviones y un helicóptero sin vigilancia.' } },
    ],
  },
  {
    id: 'grassrivers',
    slug: { pt: 'grassrivers', en: 'grassrivers', es: 'grassrivers' },
    nome: 'Grassrivers',
    condado: '',
    bairrosExtra: ['Grassrivers', 'Big Pine', 'Pelican Valley', 'Shoeless Keys'],
    verbete: { pt: 'grassrivers', en: 'grassrivers' },
    tituloSeo: { pt: 'Grassrivers no GTA 6: pântanos, Skunk Ape e segredos', en: 'Grassrivers in GTA 6: Swamps, Skunk Ape and Secrets', es: 'Grassrivers en GTA 6: pantanos, Skunk Ape y secretos' },
    descricao: {
      pt: 'Guia de Grassrivers no GTA 6: a missão do Skunk Ape, os snipers escondidos, o bunker do tanque e tudo o que está confirmado nos pântanos.',
      en: 'GTA 6 Grassrivers guide: the Skunk Ape mission, hidden sniper rifles, the tank bunker and everything confirmed in the swamps.',
      es: 'Guía de Grassrivers en GTA 6: la misión del Skunk Ape, los rifles de francotirador escondidos, el búnker del tanque y todo lo confirmado en los pantanos.',
    },
    intro: [
      {
        pt: 'Grassrivers é a região de pântanos e mangue entre as Keys e Vice City, perto de Hamlet, Watson Bay e Pelican Valley. A rodovia que sai das Keys para o norte atravessa a região inteira.',
        en: 'Grassrivers is the swamp and mangrove region between the Keys and Vice City, near Hamlet, Watson Bay and Pelican Valley. The highway north out of the Keys cuts right through it.',
        es: 'Grassrivers es la región de pantanos y manglares entre las Keys y Vice City, cerca de Hamlet, Watson Bay y Pelican Valley. La autopista que sale de las Keys hacia el norte la atraviesa entera.',
      },
      {
        pt: 'Tem pouca coisa marcada no mapa, mas é onde ficam alguns dos melhores itens do começo: dois rifles sniper sem briga, a missão secreta do Skunk Ape e um dos bunkers do tanque grátis.',
        en: 'It has few marked spots on the map, but some of the best early items are here: two sniper rifles with no fight, the secret Skunk Ape mission and one of the free tank bunkers.',
        es: 'Tiene pocos puntos marcados en el mapa, pero aquí están algunos de los mejores objetos del inicio: dos rifles de francotirador sin pelea, la misión secreta del Skunk Ape y uno de los búnkeres del tanque gratis.',
      },
    ],
    roteiro: {
      pt: [
        'Na praia de Grassrivers, a oeste de Watson Bay, pegue o sniper pelo buraco na cerca.',
        'Na rodovia para Hamlet, fique atento a um tiro a oeste: são os caçadores do Todd. Leve os dois ao hospital e ganhe outro sniper.',
        'Procure a efígie de galhos no mato para começar a missão do Skunk Ape, que dá um sniper camuflado.',
        'Termine no bunker a oeste de Big Pine, um dos que guardam o tanque.',
      ],
      en: [
        'On Grassrivers beach, west of Watson Bay, grab the sniper rifle through the hole in the fence.',
        'On the highway to Hamlet, listen for a gunshot to the west: it is Todd and his hunting partner. Take both to the hospital to get another sniper.',
        'Look for the stick effigy in the brush to start the Skunk Ape mission, which rewards a camo sniper.',
        'Finish at the bunker west of Big Pine, one of the ones holding the tank.',
      ],
      es: [
        'En la playa de Grassrivers, al oeste de Watson Bay, toma el rifle de francotirador por el agujero de la valla.',
        'En la autopista a Hamlet, atento a un disparo al oeste: son Todd y su compañero de caza. Llévalos al hospital y gana otro rifle.',
        'Busca la efigie de ramas entre los arbustos para empezar la misión del Skunk Ape, que da un rifle camuflado.',
        'Termina en el búnker al oeste de Big Pine, uno de los que guardan el tanque.',
      ],
    },
    perguntas: [
      { p: { pt: 'O Skunk Ape existe no GTA 6?', en: 'Is the Skunk Ape in GTA 6?', es: '¿Existe el Skunk Ape en GTA 6?' }, r: { pt: 'Sim. Ele vive em Grassrivers, e achar a efígie de galhos começa uma missão secreta que dá um rifle sniper camuflado.', en: 'Yes. It lives in Grassrivers, and finding the stick effigy starts a secret mission that rewards a camo sniper rifle.', es: 'Sí. Vive en Grassrivers, y encontrar la efigie de ramas inicia una misión secreta que da un rifle de francotirador camuflado.' } },
    ],
  },
  {
    id: 'port-gellhorn',
    slug: { pt: 'port-gellhorn', en: 'port-gellhorn', es: 'port-gellhorn' },
    nome: 'Port Gellhorn',
    condado: 'Kelly',
    bairrosExtra: ['Capri'], // é de Mariana County, mas fica logo ao sul de Port Gellhorn
    verbete: { pt: 'port-gellhorn', en: 'port-gellhorn' },
    tituloSeo: { pt: 'Port Gellhorn no GTA 6: cofres, Moses e segredos', en: 'Port Gellhorn in GTA 6: Safes, Moses and Secrets', es: 'Port Gellhorn en GTA 6: cajas fuertes, Moses y secretos' },
    descricao: {
      pt: 'Guia de Port Gellhorn e Kelly County no GTA 6: as senhas dos 3 cofres da Kolt & Associates, o Moses, o Dunk, Capri, a prisão e os easter eggs da região.',
      en: 'GTA 6 Port Gellhorn and Kelly County guide: the 3 Kolt & Associates safe codes, Moses, Dunk, Capri, the prison and the area’s easter eggs.',
      es: 'Guía de Port Gellhorn y Kelly County en GTA 6: las claves de las 3 cajas fuertes de Kolt & Associates, Moses, Dunk, Capri, la prisión y los easter eggs de la zona.',
    },
    intro: [
      {
        pt: 'Port Gellhorn é uma cidade decadente do condado de Kelly: já foi destino de turista e hoje tem shopping abandonado e hotel sujo. É a base do capítulo 2, com o Starlet Motel, que fica lacrado quando o capítulo acaba (a cidade continua aberta).',
        en: 'Port Gellhorn is a run-down town in Kelly County: once a tourist spot, now full of dead malls and grimy hotels. It is the base for chapter 2, with the Starlet Motel, which gets sealed when the chapter ends (the town stays open).',
        es: 'Port Gellhorn es una ciudad decadente del condado de Kelly: antes fue destino turístico y hoy tiene centros comerciales abandonados y hoteles sucios. Es la base del capítulo 2, con el Starlet Motel, que se cierra cuando termina el capítulo (la ciudad sigue abierta).',
      },
      {
        pt: 'No mesmo condado ficam o pântano de Buckskin, o Manifest Canyon e a Penitenciária de Leonida. Logo ao sul, já no condado de Mariana, fica Capri. É a região com mais dinheiro fácil do começo: três cofres com senha conhecida e um receptador.',
        en: 'The same county holds Buckskin Swamp, Manifest Canyon and Leonida State Prison. Just to the south, across the Mariana County line, is Capri. It is the region with the most easy early money: three safes with known codes and a fence.',
        es: 'En el mismo condado están el pantano Buckskin, el Manifest Canyon y la prisión de Leonida. Justo al sur, ya en el condado de Mariana, está Capri. Es la región con más dinero fácil del inicio: tres cajas fuertes con clave conocida y un perista.',
      },
    ],
    roteiro: {
      pt: [
        'Antes de terminar o capítulo 2, faça o que depende do Starlet Motel, como a missão dos turistas desaparecidos (cartazes da recepção).',
        'Abra os três cofres da Kolt & Associates: Motel La Cascara (6969), Brooks Boatworks (6823) e o boliche Kingpin Bowling (0300).',
        'Venda o que pegou ao Dunk e registre os carros na oficina do Moses, que também dá a garagem Port Gellhorn Station.',
        'De madrugada, passe na casa amarela do norte da cidade para o easter egg do Satanás.',
      ],
      en: [
        'Before finishing chapter 2, do what depends on the Starlet Motel, such as the missing tourists mission (posters at the front desk).',
        'Open the three Kolt & Associates safes: Motel La Cascara (6969), Brooks Boatworks (6823) and Kingpin Bowling (0300).',
        'Sell your loot to Dunk and register cars at Moses’s garage, which also gives you the Port Gellhorn Station garage.',
        'Late at night, stop by the yellow house in the north of town for the Satan easter egg.',
      ],
      es: [
        'Antes de terminar el capítulo 2, haz lo que depende del Starlet Motel, como la misión de los turistas desaparecidos (carteles de la recepción).',
        'Abre las tres cajas fuertes de Kolt & Associates: Motel La Cascara (6969), Brooks Boatworks (6823) y la bolera Kingpin Bowling (0300).',
        'Vende el botín a Dunk y registra los coches en el taller de Moses, que también te da el garaje Port Gellhorn Station.',
        'De madrugada, pasa por la casa amarilla del norte de la ciudad para el easter egg de Satanás.',
      ],
    },
    perguntas: [
      { p: { pt: 'Quais são as senhas dos cofres de Port Gellhorn?', en: 'What are the Port Gellhorn safe codes?', es: '¿Cuáles son las claves de las cajas fuertes de Port Gellhorn?' }, r: { pt: 'Motel La Cascara 6969, Brooks Boatworks 6823 e boliche Kingpin Bowling 0300.', en: 'Motel La Cascara 6969, Brooks Boatworks 6823 and Kingpin Bowling 0300.', es: 'Motel La Cascara 6969, Brooks Boatworks 6823 y bolera Kingpin Bowling 0300.' } },
      { p: { pt: 'O Starlet Motel fecha para sempre?', en: 'Does the Starlet Motel close for good?', es: '¿El Starlet Motel cierra para siempre?' }, r: { pt: 'Fica lacrado quando o capítulo 2 acaba. O resto de Port Gellhorn continua aberto.', en: 'It is sealed when chapter 2 ends. The rest of Port Gellhorn stays open.', es: 'Se cierra cuando termina el capítulo 2. El resto de Port Gellhorn sigue abierto.' } },
    ],
  },
  {
    id: 'ambrosia',
    slug: { pt: 'ambrosia', en: 'ambrosia', es: 'ambrosia' },
    nome: 'Ambrosia',
    condado: 'Leonard',
    condadoTexto: { pt: 'condados de Kelly e Leonard', en: 'Kelly and Leonard Counties', es: 'condados de Kelly y Leonard' },
    bairrosExtra: ['Ambrosia', 'Ambrosia Raceway'], // a cidade é de Kelly County
    verbete: { pt: 'ambrosia', en: 'ambrosia' },
    tituloSeo: { pt: 'Ambrosia no GTA 6: derby, garagens e o que fazer', en: 'Ambrosia in GTA 6: Derby, Garages and What to Do', es: 'Ambrosia en GTA 6: derbi, garajes y qué hacer' },
    descricao: {
      pt: 'Guia de Ambrosia e Leonard County no GTA 6: derby de demolição, garagens à venda, a pistola Stoner K17 e tudo o que está confirmado perto do Lake Leonida.',
      en: 'GTA 6 Ambrosia and Leonard County guide: demolition derby, garages for sale, the Stoner K17 pistol and everything confirmed around Lake Leonida.',
      es: 'Guía de Ambrosia y Leonard County en GTA 6: derbi de demolición, garajes en venta, la pistola Stoner K17 y todo lo confirmado junto al Lake Leonida.',
    },
    intro: [
      {
        pt: 'Ambrosia é a cidade do condado de Kelly, ao lado do Lake Leonida, o maior lago do interior do mapa. O nome é bonito, o lugar nem tanto: tem gangue de motoqueiros e uma refinaria de açúcar.',
        en: 'Ambrosia is the Kelly County town next to Lake Leonida, the biggest inland lake on the map. The name is pretty, the place less so: it has a biker gang and a sugar refinery.',
        es: 'Ambrosia es la ciudad del condado de Kelly, junto al Lake Leonida, el mayor lago del interior del mapa. El nombre es bonito, el lugar no tanto: tiene una banda de moteros y una refinería de azúcar.',
      },
      {
        pt: 'É uma boa parada para fazer dinheiro com o derby de demolição e para comprar garagem fora de Vice City.',
        en: 'It is a good stop to make money at the demolition derby and to buy a garage outside Vice City.',
        es: 'Es una buena parada para ganar dinero en el derbi de demolición y para comprar un garaje fuera de Vice City.',
      },
    ],
    roteiro: {
      pt: [
        'Corra o derby de demolição no Ambrosia Raceway: paga de US$ 3.800 a US$ 6.300 por vitória.',
        'Pegue a pistola Stoner K17 no criado-mudo do motel logo acima da cidade.',
        'Se quiser garagem por aqui, veja a Store \'N\' Bolt (norte) e a Wyatt Motors (centro, ao lado da Pay \'n\' Spray).',
        'Use o túnel de trem ao norte para despistar a polícia, que é o caminho indicado para o troféu Hot Together.',
      ],
      en: [
        'Race the demolition derby at Ambrosia Raceway: it pays $3,800 to $6,300 per win.',
        'Grab the Stoner K17 pistol from the nightstand in the motel just above town.',
        'If you want a garage here, check Store \'N\' Bolt (north) and Wyatt Motors (downtown, next to Pay \'n\' Spray).',
        'Use the train tunnel to the north to lose the police, the route suggested for the Hot Together trophy.',
      ],
      es: [
        'Corre el derbi de demolición en el Ambrosia Raceway: paga de 3.800 a 6.300 dólares por victoria.',
        'Toma la pistola Stoner K17 de la mesita de noche del motel justo encima de la ciudad.',
        'Si quieres garaje aquí, mira Store \'N\' Bolt (norte) y Wyatt Motors (centro, al lado de Pay \'n\' Spray).',
        'Usa el túnel de tren al norte para perder a la policía, la ruta indicada para el trofeo Hot Together.',
      ],
    },
    perguntas: [
      { p: { pt: 'Quanto paga o derby de Ambrosia?', en: 'How much does the Ambrosia derby pay?', es: '¿Cuánto paga el derbi de Ambrosia?' }, r: { pt: 'De US$ 3.800 a US$ 6.300 por vitória, segundo o PC Gamer.', en: '$3,800 to $6,300 per win, according to PC Gamer.', es: 'De 3.800 a 6.300 dólares por victoria, según PC Gamer.' } },
    ],
  },
  {
    id: 'mount-kalaga',
    slug: { pt: 'mount-kalaga', en: 'mount-kalaga', es: 'mount-kalaga' },
    nome: 'Mount Kalaga',
    condado: 'Lummox',
    verbete: { pt: 'monte-kalaga', en: 'mount-kalaga' },
    tituloSeo: { pt: 'Mount Kalaga no GTA 6: meteorito, torre com senha e caça', en: 'Mount Kalaga in GTA 6: Meteorite, Code Tower and Hunting', es: 'Mount Kalaga en GTA 6: meteorito, torre con clave y caza' },
    descricao: {
      pt: 'Guia de Mount Kalaga e Lummox County no GTA 6: o meteorito, a torre de vigia com senha 69185, o paraquedas do pico, o Lago Tallaloko e tudo o que está confirmado no norte.',
      en: 'GTA 6 Mount Kalaga and Lummox County guide: the meteorite, the lookout tower code 69185, the summit parachute, Lake Tallaloko and everything confirmed up north.',
      es: 'Guía de Mount Kalaga y Lummox County en GTA 6: el meteorito, la torre de vigilancia con clave 69185, el paracaídas de la cima, el lago Tallaloko y todo lo confirmado en el norte.',
    },
    intro: [
      {
        pt: 'Mount Kalaga é a montanha do parque nacional no norte de Leonida, no condado de Lummox. É a grande área aberta do mapa, com caça, pesca, trilhas e estrada de terra.',
        en: 'Mount Kalaga is the national park mountain in northern Leonida, in Lummox County. It is the map’s big open area, with hunting, fishing, trails and dirt roads.',
        es: 'Mount Kalaga es la montaña del parque nacional en el norte de Leonida, en el condado de Lummox. Es la gran zona abierta del mapa, con caza, pesca, senderos y caminos de tierra.',
      },
      {
        pt: 'Vale a viagem por três coisas que só existem aqui: um meteorito para vender, uma torre de vigia com depósito trancado por senha e um paraquedas grátis no pico.',
        en: 'It is worth the trip for three things you only find here: a meteorite to sell, a lookout tower with a code-locked storage room and a free parachute on the summit.',
        es: 'Vale el viaje por tres cosas que solo existen aquí: un meteorito para vender, una torre de vigilancia con un depósito cerrado con clave y un paracaídas gratis en la cima.',
      },
    ],
    roteiro: {
      pt: [
        'Suba até o pico e pegue o paraquedas grátis.',
        'Na torre de vigia, leia o bilhete com o número 69185 e abra o depósito embaixo da escada.',
        'Desça pela encosta leste até o acampamento destruído e pegue o meteorito. Venda no marketplace do Lifeinvader ou numa loja de penhores.',
        'Na volta, passe na estrada lateral perto da cabana de caça do Bret para fotografar o Junkyard T-Rex do WAiNK.',
      ],
      en: [
        'Climb to the summit and grab the free parachute.',
        'At the lookout tower, read the note with the number 69185 and open the storage room under the stairs.',
        'Go down the east slope to the wrecked campsite and take the meteorite. Sell it on the Lifeinvader marketplace or at a pawn shop.',
        'On the way back, take the side road near Brett’s hunting cabin to photograph WAiNK’s Junkyard T-Rex.',
      ],
      es: [
        'Sube a la cima y toma el paracaídas gratis.',
        'En la torre de vigilancia, lee la nota con el número 69185 y abre el depósito bajo la escalera.',
        'Baja por la ladera este hasta el campamento destruido y toma el meteorito. Véndelo en el marketplace de Lifeinvader o en una casa de empeños.',
        'A la vuelta, pasa por el camino lateral cerca de la cabaña de caza de Bret para fotografiar el Junkyard T-Rex de WAiNK.',
      ],
    },
    perguntas: [
      { p: { pt: 'Qual é a senha da torre de Mount Kalaga?', en: 'What is the Mount Kalaga tower code?', es: '¿Cuál es la clave de la torre de Mount Kalaga?' }, r: { pt: '69185. O número está num bilhete no alto da torre e abre o depósito embaixo da escada.', en: '69185. The number is on a note at the top of the tower and opens the storage room under the stairs.', es: '69185. El número está en una nota en lo alto de la torre y abre el depósito bajo la escalera.' } },
      { p: { pt: 'Onde fica o meteorito?', en: 'Where is the meteorite?', es: '¿Dónde está el meteorito?' }, r: { pt: 'Num acampamento destruído na encosta leste de Mount Kalaga.', en: 'At a wrecked campsite on the east slope of Mount Kalaga.', es: 'En un campamento destruido en la ladera este de Mount Kalaga.' } },
    ],
  },
];
