// Lista única das ferramentas do site: usada na página Ferramentas, na capa e na busca.
import { linkAba } from './estilo';
import { u } from './util';
import { tr, type Lang } from './i18n';
import { ROTAS_REGIAO } from './regioes';
import { ROTAS_COMANDOS, ROTAS_PROGRESSO, ROTAS_SENHAS, ROTAS_ONDE_FICA, ROTAS_DESBLOQUEIOS, ROTAS_ESCOLHAS, ROTAS_ARSENAL, ROTAS_VEICULOS, ROTAS_SEGREDOS, ROTAS_MELHORIAS, ROTAS_TROFEUS, ROTAS_MISSOES, ROTAS_METEORITOS, ROTAS_MEU_JOGO, ROTAS_PLANEJADOR, ROTAS_EDICOES, ROTAS_DESAFIO, ROTAS_INCORPORAR, ROTAS_TREINO, ROTAS_FOLHA, ROTAS_QUE_CODIGO, ROTAS_QUIZ, ROTAS_QUAL_FINAL, ROTAS_MAPAS_IMAGEM, ROTAS_ROTA } from './rotas-conta';
import MAPA from '../data/mapa-pontos.json';

export type Ferramenta = { id: string; href: string; nome: string; texto: string; busca: string[] };

const nPontos = (MAPA as { pontos: { status: string }[] }).pontos.filter((p) => p.status === 'confirmado').length;

export function ferramentas(lang: Lang): Ferramenta[] {
  const L = <V,>(o: { pt: V; en: V; es: V }) => tr(lang, o);
  return [
  {
    id: 'meu-jogo',
    href: u(ROTAS_MEU_JOGO[lang]),
    nome: L({ pt: 'Meu jogo: progresso e o que fazer agora', en: 'My game: progress and what to do next', es: 'Mi partida: progreso y qué hacer ahora' }),
    texto: L({
      pt: 'Junta tudo o que você marcou, sugere o que fazer perto de onde você está e gera uma imagem para mandar aos amigos.',
      en: 'Gathers everything you ticked, suggests what to do near you and makes an image to send to friends.',
      es: 'Reúne todo lo que marcaste, sugiere qué hacer cerca de donde estás y crea una imagen para tus amigos.',
    }),
    busca: L({ pt: ['o que fazer no gta 6', 'meu progresso', 'depois de zerar'], en: ['what to do in gta 6', 'my progress', 'things to do after story'], es: ['que hacer en gta 6', 'mi progreso'] }),
  },
  {
    id: 'trofeus',
    href: u(ROTAS_TROFEUS[lang]),
    nome: L({ pt: 'Rastreador de troféus', en: 'Trophy tracker', es: 'Rastreador de trofeos' }),
    texto: L({
      pt: 'Os 55 troféus com caixinha e contador, para ver quanto falta até a platina.',
      en: 'All 55 trophies with checkboxes and counters, so you can see how far the platinum is.',
      es: 'Los 55 trofeos con casilla y contador, para ver cuánto falta para el platino.',
    }),
    busca: L({ pt: ['trofeus', 'conquistas', 'platina', 'platinar'], en: ['trophies', 'achievements', 'platinum', 'trophy tracker'], es: ['trofeos', 'logros', 'platino'] }),
  },
  {
    id: 'missoes',
    href: u(ROTAS_MISSOES[lang]),
    nome: L({ pt: 'Quanto falta para zerar?', en: 'How many missions are left?', es: '¿Cuánto falta para terminar?' }),
    texto: L({
      pt: 'Diga em que missão você está e veja quantas faltam até o fim, sem spoiler.',
      en: 'Pick the mission you are on and see how many are left, spoiler-free.',
      es: 'Elige en qué misión vas y mira cuántas faltan hasta el final, sin spoilers.',
    }),
    busca: L({ pt: ['missoes', 'quantas missoes tem', 'quanto falta para zerar'], en: ['missions', 'how many missions', 'mission tracker'], es: ['misiones', 'cuantas misiones tiene', 'cuanto falta'] }),
  },
  {
    id: 'meteoritos',
    href: u(ROTAS_METEORITOS[lang]),
    nome: L({ pt: 'Rastreador de meteoritos', en: 'Meteorite tracker', es: 'Rastreador de meteoritos' }),
    texto: L({
      pt: 'Os pontos por região, com caixinha e a conta de quanto você tem para vender.',
      en: 'The spots by region, with checkboxes and a running total of what you can sell.',
      es: 'Los puntos por región, con casilla y la cuenta de cuánto tienes para vender.',
    }),
    busca: L({ pt: ['meteorito', 'meteoritos'], en: ['meteorite', 'meteorites', 'meteorite tracker'], es: ['meteorito', 'meteoritos'] }),
  },
  {
    id: 'desafio',
    href: u(ROTAS_DESAFIO[lang]),
    nome: L({ pt: 'Desafio do mapa', en: 'Map challenge', es: 'Desafío del mapa' }),
    texto: L({
      pt: 'Jogo do dia: leia a pista e marque no mapa onde fica. Cinco lugares novos por dia.',
      en: 'Daily game: read the clue and mark the spot on the map. Five new places every day.',
      es: 'Juego del día: lee la pista y marca en el mapa dónde está. Cinco lugares nuevos por día.',
    }),
    busca: L({ pt: ['desafio', 'jogo', 'quiz'], en: ['challenge', 'daily game', 'quiz', 'geoguessr'], es: ['desafio', 'juego', 'quiz'] }),
  },
  {
    id: 'planejador',
    href: u(ROTAS_PLANEJADOR[lang]),
    nome: L({ pt: 'Planejador de dinheiro', en: 'Money planner', es: 'Planificador de dinero' }),
    texto: L({
      pt: 'Marque o que quer comprar, diga quanto tem e veja quanto falta e como juntar.',
      en: 'Tick what you want to buy, enter your cash and see how much is missing and how to earn it.',
      es: 'Marca lo que quieres comprar, escribe cuánto tienes y mira cuánto falta y cómo juntarlo.',
    }),
    busca: L({ pt: ['o que comprar', 'precos', 'quanto custa', 'planejador'], en: ['what to buy', 'prices', 'how much', 'money planner'], es: ['que comprar', 'precios', 'cuanto cuesta', 'planificador'] }),
  },
  {
    id: 'edicoes',
    href: u(ROTAS_EDICOES[lang]),
    nome: L({ pt: 'Qual GTA 6 comprar?', en: 'Which edition should you buy?', es: '¿Qué edición comprar?' }),
    texto: L({
      pt: 'Standard ou Ultimate, preço de cada uma e como o jogo roda no seu console.',
      en: 'Standard or Ultimate, the price of each and how the game runs on your console.',
      es: 'Standard o Ultimate, el precio de cada una y cómo funciona el juego en tu consola.',
    }),
    busca: L({ pt: ['standard ou ultimate', 'edicao', 'preco do gta 6'], en: ['standard vs ultimate', 'edition', 'gta 6 price'], es: ['standard o ultimate', 'edicion', 'precio de gta 6'] }),
  },
  {
    id: 'mapa',
    href: linkAba('mapa', lang),
    busca: L({ pt: ['mapa'], en: ['map'], es: ['mapa'] }),
    nome: L({ pt: 'Mapa interativo', en: 'Interactive map', es: 'Mapa interactivo' }),
    texto: L({
      pt: `${nPontos} pontos confirmados em Leonida, com filtro por tipo e link direto para cada um.`,
      en: `${nPontos} confirmed spots across Leonida, with type filters and a direct link to each one.`,
      es: `${nPontos} puntos confirmados en Leonida, con filtro por tipo y enlace directo a cada uno.`,
    }),
  },
  {
    id: 'comandos',
    href: u(ROTAS_COMANDOS[lang]),
    nome: L({ pt: 'Ache o botão', en: 'Button finder', es: 'Encuentra el botón' }),
    texto: L({
      pt: 'Escreva o que quer fazer e veja o comando no PS5 ou no Xbox. Ou toque num botão e veja tudo o que ele faz.',
      en: 'Type what you want to do and get the PS5 or Xbox command. Or tap a button to see everything it does.',
      es: 'Escribe lo que quieres hacer y mira el comando en PS5 o Xbox. O toca un botón y mira todo lo que hace.',
    }),
    busca: L({ pt: ['controles', 'comandos', 'botoes', 'qual botao'], en: ['controls', 'buttons', 'button finder', 'controller layout'], es: ['controles', 'comandos', 'botones', 'que boton'] }),
  },
  {
    id: 'rota',
    href: u(ROTAS_ROTA[lang]),
    nome: L({ pt: 'Planejador de rota', en: 'Route planner', es: 'Planificador de ruta' }),
    texto: L({
      pt: 'Escolha os lugares que quer visitar e receba a ordem que anda menos, desenhada no mapa.',
      en: 'Pick the places you want to visit and get the order with the least travel, drawn on the map.',
      es: 'Elige los lugares que quieres visitar y recibe el orden con menos recorrido, dibujado en el mapa.',
    }),
    busca: L({ pt: ['rota', 'roteiro', 'caminho', 'melhor ordem', 'rota de coleta'], en: ['route', 'route planner', 'best order', 'farming route'], es: ['ruta', 'recorrido', 'mejor orden', 'planificador de ruta'] }),
  },
  {
    id: 'onde-fica',
    href: u(ROTAS_ONDE_FICA[lang]),
    busca: L({ pt: ['onde fica'], en: ['where is', 'location finder'], es: ['donde esta'] }),
    nome: L({ pt: 'Onde fica? De A a Z', en: 'Where is it? A to Z', es: '¿Dónde está? De la A a la Z' }),
    texto: L({
      pt: 'Procure um lugar pelo nome e abra o mapa já no ponto certo.',
      en: 'Look up a place by name and open the map right on the spot.',
      es: 'Busca un lugar por su nombre y abre el mapa justo en el punto.',
    }),
  },
  {
    id: 'senhas',
    href: u(ROTAS_SENHAS[lang]),
    busca: L({ pt: ['senhas', 'senha do cofre', 'codigos'], en: ['safe codes', 'passwords', 'all codes'], es: ['claves', 'codigo caja fuerte', 'codigos'] }),
    nome: L({ pt: 'Central de senhas e códigos', en: 'Codes and passwords', es: 'Claves y códigos' }),
    texto: L({
      pt: 'As senhas de cofre, porta e notebook e os códigos de trapaça confirmados numa tabela, com filtro de PS5 e Xbox.',
      en: 'Confirmed safe, door and laptop passwords and cheat codes in one table, with a PS5 and Xbox filter.',
      es: 'Las claves de cajas fuertes, puertas y portátiles y los trucos confirmados en una tabla, con filtro de PS5 y Xbox.',
    }),
  },
  {
    id: 'desbloqueios',
    href: u(ROTAS_DESBLOQUEIOS[lang]),
    busca: L({ pt: ['desbloquear', 'capitulos'], en: ['unlocks', 'chapters'], es: ['desbloquear', 'capitulos'] }),
    nome: L({ pt: 'O que desbloqueia em cada capítulo', en: 'Unlocks by chapter', es: 'Desbloqueos por capítulo' }),
    texto: L({
      pt: 'O que abre e o que você pode perder em cada capítulo, com filtro para não ver spoiler.',
      en: 'What opens up and what you can miss in each chapter, with a filter to avoid spoilers.',
      es: 'Lo que se abre y lo que puedes perder en cada capítulo, con filtro para evitar spoilers.',
    }),
  },
  {
    id: 'escolhas',
    href: u(ROTAS_ESCOLHAS[lang]),
    busca: L({ pt: ['escolhas', 'finais', 'decisoes'], en: ['choices', 'endings'], es: ['decisiones', 'finales'] }),
    nome: L({ pt: 'Escolhas e finais', en: 'Choices and endings', es: 'Decisiones y finales' }),
    texto: L({
      pt: 'As decisões da história, o que cada uma muda e quantos finais existem. Com aviso de spoiler.',
      en: 'The story decisions, what each one changes and how many endings there are. Spoiler warning included.',
      es: 'Las decisiones de la historia, qué cambia cada una y cuántos finales hay. Con aviso de spoiler.',
    }),
  },
  {
    id: 'arsenal',
    href: u(ROTAS_ARSENAL[lang]),
    busca: L({ pt: ['armas unicas', 'arsenal'], en: ['unique weapons', 'arsenal'], es: ['armas unicas', 'arsenal'] }),
    nome: L({ pt: 'Arsenal: armas únicas', en: 'Arsenal: unique weapons', es: 'Arsenal: armas únicas' }),
    texto: L({
      pt: 'As armas únicas confirmadas por tipo, com onde pegar, silenciador, a que dá para perder e o ponto no mapa.',
      en: 'Confirmed unique weapons by type, with where to get them, suppressors, the missable one and the map spot.',
      es: 'Las armas únicas confirmadas por tipo, con dónde conseguirlas, silenciador, la que se puede perder y el punto en el mapa.',
    }),
  },
  {
    id: 'veiculos',
    href: u(ROTAS_VEICULOS[lang]),
    busca: L({ pt: ['carros raros', 'veiculos unicos'], en: ['rare cars', 'unique vehicles'], es: ['coches raros', 'vehiculos unicos'] }),
    nome: L({ pt: 'Veículos únicos', en: 'Unique vehicles', es: 'Vehículos únicos' }),
    texto: L({
      pt: 'Carros raros, barcos, moto, aviões e tanques confirmados, com onde achar, capítulo, o que é perdível e o ponto no mapa.',
      en: 'Confirmed rare cars, boats, a bike, planes and tanks, with where to find them, chapter, what is missable and the map spot.',
      es: 'Coches raros, barcos, moto, aviones y tanques confirmados, con dónde encontrarlos, capítulo, lo que se puede perder y el punto en el mapa.',
    }),
  },
  {
    id: 'segredos',
    href: u(ROTAS_SEGREDOS[lang]),
    busca: L({ pt: ['segredos', 'easter eggs'], en: ['secrets', 'easter eggs'], es: ['secretos', 'easter eggs'] }),
    nome: L({ pt: 'Segredos e easter eggs', en: 'Secrets and easter eggs', es: 'Secretos y easter eggs' }),
    texto: L({
      pt: 'Checklist dos segredos e easter eggs do mapa por região, com "esconder os vistos". Marca junto com o Progresso 100%.',
      en: 'A checklist of the map secrets and easter eggs by region, with "hide what I have seen". Syncs with the 100% tracker.',
      es: 'Checklist de los secretos y easter eggs del mapa por región, con "ocultar lo que ya vi". Marca junto con el Progreso 100%.',
    }),
  },
  {
    id: 'melhorias',
    href: u(ROTAS_MELHORIAS[lang]),
    busca: L({ pt: ['vida maxima', 'folego', 'foco'], en: ['max health', 'stamina', 'focus'], es: ['vida maxima', 'aliento', 'foco'] }),
    nome: L({ pt: 'Melhorias do personagem', en: 'Character upgrades', es: 'Mejoras del personaje' }),
    texto: L({
      pt: 'Tudo o que aumenta vida, fôlego e foco para sempre e as meditações, com caixinha separada para Jason e Lucia.',
      en: 'Everything that raises health, stamina and focus for good, plus the meditations, with separate boxes for Jason and Lucia.',
      es: 'Todo lo que sube la vida, el aliento y el foco para siempre y las meditaciones, con casilla aparte para Jason y Lucia.',
    }),
  },
  {
    id: 'progresso',
    href: u(ROTAS_PROGRESSO[lang]),
    busca: L({ pt: ['100%', 'checklist'], en: ['100%', 'completion', 'checklist'], es: ['100%', 'checklist'] }),
    nome: L({ pt: 'Progresso 100%', en: '100% tracker', es: 'Progreso 100%' }),
    texto: L({
      pt: 'Checklist dos itens confirmados. O que você marca fica salvo no seu navegador.',
      en: 'A checklist of confirmed items. What you tick stays saved in your browser.',
      es: 'Lista de los elementos confirmados. Lo que marcas queda guardado en tu navegador.',
    }),
  },
  {
    id: 'regioes',
    href: u(ROTAS_REGIAO[lang]),
    busca: L({ pt: ['regioes'], en: ['regions'], es: ['regiones'] }),
    nome: L({ pt: 'Guias por região', en: 'Region guides', es: 'Guías por región' }),
    texto: L({
      pt: 'Um roteiro para cada uma das 6 regiões de Leonida, bairro por bairro.',
      en: 'A route for each of the 6 regions of Leonida, neighborhood by neighborhood.',
      es: 'Una ruta para cada una de las 6 regiones de Leonida, barrio por barrio.',
    }),
  },
  {
    id: 'roupas',
    href: linkAba('itens', lang),
    busca: L({ pt: ['roupas', 'lojas'], en: ['clothes', 'stores'], es: ['ropa', 'tiendas'] }),
    nome: L({ pt: 'Roupas e lojas', en: 'Clothes and stores', es: 'Ropa y tiendas' }),
    texto: L({
      pt: 'Peças, lojas e looks prontos, com a loja de cada peça.',
      en: 'Clothing items, stores and ready-made outfits, with the store for each piece.',
      es: 'Prendas, tiendas y conjuntos listos, con la tienda de cada prenda.',
    }),
  },
  {
    id: 'treino',
    href: u(ROTAS_TREINO[lang]),
    nome: L({ pt: 'Treino de códigos', en: 'Cheat trainer', es: 'Práctica de trucos' }),
    texto: L({
      pt: 'Decore os 61 códigos: digite no direcional da tela, no teclado ou no controle, contra o relógio.',
      en: 'Memorize all 61 cheats: enter them on the on-screen D-pad, keyboard or controller, against the clock.',
      es: 'Memoriza los 61 trucos: escríbelos en la cruceta, el teclado o el control, contra el reloj.',
    }),
    busca: L({ pt: ['treinar codigos', 'decorar codigo', 'treino'], en: ['cheat trainer', 'practice cheats', 'memorize'], es: ['practicar trucos', 'memorizar trucos'] }),
  },
  {
    id: 'folha',
    href: u(ROTAS_FOLHA[lang]),
    nome: L({ pt: 'Códigos para imprimir', en: 'Printable cheat sheet', es: 'Trucos para imprimir' }),
    texto: L({
      pt: 'Os 61 códigos e as senhas fixas em até 2 páginas, para imprimir ou salvar em PDF.',
      en: 'All 61 cheats and the fixed codes on up to 2 clean pages, to print or save as a PDF.',
      es: 'Los 61 trucos y las claves fijas en hasta 2 páginas, para imprimir o guardar en PDF.',
    }),
    busca: L({ pt: ['imprimir codigos', 'pdf codigos', 'folha'], en: ['printable cheats', 'cheats pdf', 'cheat sheet'], es: ['imprimir trucos', 'trucos pdf', 'hoja'] }),
  },
  {
    id: 'que-codigo',
    href: u(ROTAS_QUE_CODIGO[lang]),
    nome: L({ pt: 'Que código é este?', en: 'What cheat is this?', es: '¿Qué truco es este?' }),
    texto: L({
      pt: 'Digite as setas que você viu num vídeo e descubra qual código é e como liberar.',
      en: 'Enter the arrows you saw in a video to find out which cheat it is and how to unlock it.',
      es: 'Escribe las flechas que viste en un video y descubre qué truco es y cómo se desbloquea.',
    }),
    busca: L({ pt: ['que codigo e este', 'identificar codigo', 'sequencia'], en: ['identify cheat', 'what cheat', 'sequence'], es: ['que truco es', 'identificar truco', 'secuencia'] }),
  },
  {
    id: 'qual-final',
    href: u(ROTAS_QUAL_FINAL[lang]),
    nome: L({ pt: 'Que final você vai pegar?', en: 'Which ending will you get?', es: '¿Qué final te va a tocar?' }),
    texto: L({
      pt: 'Diga como está o casal, a poupança e o perfil criminal e veja o que falta para o melhor final. Sem spoiler.',
      en: 'Enter your relationship, savings and criminal profiles to see what the best ending still needs. No spoilers.',
      es: 'Indica la relación, los ahorros y el perfil criminal y mira qué falta para el mejor final. Sin spoilers.',
    }),
    busca: L({ pt: ['final', 'finais', 'melhor final', 'final bom'], en: ['ending', 'endings', 'best ending', 'good ending'], es: ['final', 'finales', 'mejor final', 'final bueno'] }),
  },
  {
    id: 'mapas-imagem',
    href: u(ROTAS_MAPAS_IMAGEM[lang]),
    nome: L({ pt: 'Mapas para baixar e imprimir', en: 'Printable maps', es: 'Mapas para descargar e imprimir' }),
    texto: L({
      pt: 'Oito mapas em alta resolução, um por assunto, com os lugares numerados e a legenda.',
      en: 'Eight high-res maps, one per topic, with numbered spots and a legend.',
      es: 'Ocho mapas en alta resolución, uno por tema, con los lugares numerados y la leyenda.',
    }),
    busca: L({ pt: ['mapa para baixar', 'imprimir mapa', 'mapa hd', 'mapa em imagem'], en: ['printable map', 'map download', 'hd map', 'map image'], es: ['mapa para imprimir', 'descargar mapa', 'mapa hd'] }),
  },
  {
    id: 'quiz',
    href: u(ROTAS_QUIZ[lang]),
    nome: L({ pt: 'Quiz do GTA 6', en: 'GTA 6 quiz', es: 'Quiz de GTA 6' }),
    texto: L({
      pt: 'Dez perguntas sobre mapa, senhas e códigos, sem final da história.',
      en: 'Ten questions on the map, safe codes and cheats, with no ending spoilers.',
      es: 'Diez preguntas sobre el mapa, las claves y los trucos, sin spoilers del final.',
    }),
    busca: L({ pt: ['quiz', 'perguntas', 'teste'], en: ['quiz', 'trivia', 'test'], es: ['quiz', 'preguntas', 'trivia'] }),
  },
  {
    id: 'incorporar',
    href: u(ROTAS_INCORPORAR[lang]),
    nome: L({ pt: 'Mapa para o seu site', en: 'Embed the map', es: 'Mapa para tu sitio' }),
    texto: L({
      pt: 'Tem blog, fórum ou wiki? Copie o código e coloque o mapa do GTA 6 nele, de graça.',
      en: 'Have a blog, forum or wiki? Copy the code and add the GTA 6 map to it for free.',
      es: '¿Tienes blog, foro o wiki? Copia el código y pon el mapa de GTA 6 gratis.',
    }),
    busca: L({ pt: ['incorporar mapa', 'mapa no site', 'iframe'], en: ['embed', 'embed map', 'iframe'], es: ['insertar mapa', 'incrustar', 'iframe'] }),
  },
];
}
