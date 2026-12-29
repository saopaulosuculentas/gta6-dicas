// Central de senhas e códigos: cada linha sai de uma dica CONFIRMADA (o slug em `dica`).
// Nenhum valor é nosso: senha, sequência e lugar estão escritos na dica indicada.
// O selo e o link de cada linha são lidos da dica no build (src/views/Senhas.astro);
// se a dica deixar de ser confirmada, a linha some sozinha.
// `ponto` é o id em mapa-pontos.json: dele saem o bairro e a região. Sem ponto, `regiao` diz a região (se o texto da dica disser).
import EXTRAS from './codigos.json';

type Txt = { pt: string; en: string; es: string };

export type TipoSenha = 'cofre' | 'porta' | 'notebook' | 'codigo';

export type LinhaSenha = {
  id: string;
  tipo: TipoSenha;
  dica: string;
  oQue: Txt;
  /** senha (cofre, porta, notebook) */
  valor?: Txt | string;
  /** sequência no direcional (códigos de trapaça) */
  seq?: string[];
  ponto?: string;
  regiao?: string;
  onde: Txt;
  nota?: Txt;
};

const LIBERA = { pt: 'Libera:', en: 'Unlock:', es: 'Se desbloquea:' };
const cel = (o: Txt): Txt => ({ pt: `${LIBERA.pt} ${o.pt}`, en: `${LIBERA.en} ${o.en}`, es: `${LIBERA.es} ${o.es}` });
const ZERAR: Txt = { pt: 'zerar a história', en: 'beat the story', es: 'termina la historia' };

export const SENHAS: LinhaSenha[] = [
  // ---------- cofres ----------
  {
    id: 'kingpin-bowling', tipo: 'cofre', dica: 'senha-cofre-boliche-gta-6', valor: '0300', ponto: 'cofre-do-kingpin-bowling-0300',
    oQue: { pt: 'Cofre do boliche Kingpin Bowling (missão Hit Kingpin Bowling, capítulo 2)', en: 'Kingpin Bowling safe (Hit Kingpin Bowling, chapter 2)', es: 'Caja fuerte de la bolera Kingpin Bowling (Hit Kingpin Bowling, capítulo 2)' },
    onde: { pt: 'Port Gellhorn, ao lado da oficina do Moses (símbolo KX no mapa). A senha está anotada no mapa da parede do Brooks Boatworks', en: 'Port Gellhorn, next to the garage run by Moses (KX logo on the map). The code is written on the wall map at Brooks Boatworks', es: 'Port Gellhorn, junto al taller de Moses (símbolo KX en el mapa). La clave está escrita en el mapa de la pared de Brooks Boatworks' },
  },
  {
    id: 'la-cascara', tipo: 'cofre', dica: 'senha-cofre-motel-la-cascara-gta-6', valor: '6969', ponto: 'cofre-do-motel-la-cascara-6969',
    oQue: { pt: 'Cofre do Motel La Cascara (roubo do capítulo 2)', en: 'La Cascara Motel safe (chapter 2 robbery)', es: 'Caja fuerte del Motel La Cascara (robo del capítulo 2)' },
    onde: { pt: 'Port Gellhorn, na casinha do terraço do motel', en: 'Port Gellhorn, in the rooftop shack of the motel', es: 'Port Gellhorn, en la caseta de la azotea del motel' },
  },
  {
    id: 'brooks-boatworks', tipo: 'cofre', dica: 'senha-cofre-brooks-boatworks-gta-6', valor: '6823', ponto: 'cofre-do-brooks-boatworks-6823',
    oQue: { pt: 'Cofre grande do Brooks Boatworks (Manutenção de barcos Brooks)', en: 'Large safe at Brooks Boatworks', es: 'Caja fuerte grande de Brooks Boatworks' },
    onde: { pt: 'Port Gellhorn, no andar de cima do galpão grande do estaleiro', en: 'Port Gellhorn, upstairs in the boatyard’s large shed', es: 'Port Gellhorn, en el piso de arriba del galpón grande del astillero' },
  },
  {
    id: 'casa-de-empeno', tipo: 'cofre', dica: 'senhas-joalherias-yasmani-gta-6', valor: '1680', regiao: 'vice-city',
    oQue: { pt: 'Cofre da Casa de Empeño (Yasmani’s Jewelry Jobs, capítulo 3)', en: 'Casa de Empeño safe (Yasmani’s Jewelry Jobs, chapter 3)', es: 'Caja fuerte de Casa de Empeño (Yasmani’s Jewelry Jobs, capítulo 3)' },
    onde: { pt: 'Vice City, no escritório pequeno dos fundos', en: 'Vice City, in the small back office', es: 'Vice City, en la oficina pequeña del fondo' },
  },
  {
    id: 'richardson-jewelry', tipo: 'cofre', dica: 'senhas-joalherias-yasmani-gta-6', valor: '6815', regiao: 'vice-city',
    oQue: { pt: 'Cofre da Richardson Jewelry (Yasmani’s Jewelry Jobs, capítulo 3)', en: 'Richardson Jewelry safe (Yasmani’s Jewelry Jobs, chapter 3)', es: 'Caja fuerte de Richardson Jewelry (Yasmani’s Jewelry Jobs, capítulo 3)' },
    onde: { pt: 'Vice City, no canto nordeste da sala do meio', en: 'Vice City, in the northeast corner of the middle room', es: 'Vice City, en la esquina noreste de la sala del medio' },
  },
  {
    id: 'donovan-banks', tipo: 'cofre', dica: 'senhas-joalherias-yasmani-gta-6', valor: '0104', regiao: 'vice-city',
    oQue: { pt: 'Cofre da Donovan Banks & Co. (Yasmani’s Jewelry Jobs, capítulo 3)', en: 'Donovan Banks & Co. safe (Yasmani’s Jewelry Jobs, chapter 3)', es: 'Caja fuerte de Donovan Banks & Co. (Yasmani’s Jewelry Jobs, capítulo 3)' },
    onde: { pt: 'Vice City, no meio do corredor comprido dos fundos', en: 'Vice City, halfway down the long back corridor', es: 'Vice City, a mitad del pasillo largo del fondo' },
    nota: { pt: 'Digite o zero da frente.', en: 'Type the leading zero.', es: 'Escribe el cero inicial.' },
  },
  {
    id: 'icegem-colar', tipo: 'cofre', dica: 'senhas-joalherias-yasmani-gta-6', valor: '2532', regiao: 'vice-city',
    oQue: { pt: 'Cofre da ICEGEM (só no Yasmani’s Necklace Job)', en: 'ICEGEM safe (Yasmani’s Necklace Job only)', es: 'Caja fuerte de ICEGEM (solo en Yasmani’s Necklace Job)' },
    onde: { pt: 'Downtown, Vice City, no escritório, ao lado do arquivo de metal. A senha está no cartão do trabalho no mapa', en: 'Downtown, Vice City, in the office next to the metal filing cabinet. The code is on the job card on the map', es: 'Downtown, Vice City, en la oficina, junto al archivero de metal. La clave está en la ficha del trabajo en el mapa' },
    nota: { pt: 'No roubo livre a senha é sorteada: já saíram 8005 e 8495.', en: 'In a regular robbery the code is random: 8005 and 8495 have both come up.', es: 'En un atraco libre la clave es aleatoria: ya salieron 8005 y 8495.' },
  },
  {
    id: 'mall-rats-cofre', tipo: 'cofre', dica: 'senha-do-cofre-gta-6', valor: '4207', regiao: 'vice-city',
    oQue: { pt: 'Cofre da Legendary Custom Jewelry (missão Mall Rats, capítulo 3)', en: 'Legendary Custom Jewelry safe (Mall Rats mission, chapter 3)', es: 'Caja fuerte de Legendary Custom Jewelry (misión Mall Rats, capítulo 3)' },
    onde: { pt: 'Joalheria do shopping, em Vice City. O Billy arranca o código do dono', en: 'Jewelry store at the mall, in Vice City. Billy gets the code out of the owner', es: 'Joyería del centro comercial, en Vice City. Billy le saca la clave al dueño' },
    nota: { pt: 'Só vale na missão. No roubo livre a senha é sorteada.', en: 'Mission only. In a regular robbery the code is random.', es: 'Solo sirve en la misión. En un atraco libre la clave es aleatoria.' },
  },
  {
    id: 'payline-loans-247', tipo: 'cofre', dica: 'lojas-payday-loans-gta-6-locais', valor: '1046',
    oQue: { pt: 'Cofre da Payline Loans 247 (loja de empréstimo)', en: 'Payline Loans 247 safe (loan store)', es: 'Caja fuerte de Payline Loans 247 (tienda de préstamos)' },
    onde: { pt: 'Hamlet. A pista são os números destacados nos quadros da sala roxa dos fundos', en: 'Hamlet. The clue is the highlighted numbers on the boards in the purple back room', es: 'Hamlet. La pista son los números resaltados en los tableros del cuarto morado de atrás' },
  },
  {
    id: 'uncle-jacks-liquor', tipo: 'cofre', dica: 'senha-do-cofre-gta-6', valor: '7869', ponto: 'cofre-da-uncle-jack-s-liquor-7869',
    oQue: { pt: 'Cofre da loja de bebidas Uncle Jack’s Liquor', en: 'Uncle Jack’s Liquor store safe', es: 'Caja fuerte de la licorería Uncle Jack’s Liquor' },
    onde: { pt: 'Bayside, Vice City, na sala dos fundos. A senha está num e-mail no notebook', en: 'Bayside, Vice City, in the back office. The code is in an email on the laptop', es: 'Bayside, Vice City, en la oficina del fondo. La clave está en un correo en el portátil' },
  },
  {
    id: 'delights-cofre', tipo: 'cofre', dica: 'missao-delights-ajudar-frankie-gta-6', valor: '2008', regiao: 'port-gellhorn',
    oQue: { pt: 'Cofre do Delights (missão Afternoon Delight, capítulo 2)', en: 'Delights safe (Afternoon Delight, chapter 2)', es: 'Caja fuerte del Delights (misión Afternoon Delight, capítulo 2)' },
    onde: { pt: 'Port Gellhorn, no escritório dos fundos, atrás do palco. A senha aparece anotada na tela', en: 'Port Gellhorn, in the back office behind the stage. The code shows up as an on-screen note', es: 'Port Gellhorn, en la oficina del fondo, detrás del escenario. La clave aparece anotada en la pantalla' },
  },
  {
    id: 'mount-hailes-cofre', tipo: 'cofre', dica: 'senha-cofre-mount-hailes-club-1818-gta-6', valor: '1818', regiao: 'ambrosia',
    oQue: { pt: 'Cofre da loja de golfe do Mount Hailes Club', en: 'Mount Hailes Club Pro Shop safe', es: 'Caja fuerte de la tienda de golf del Mount Hailes Club' },
    onde: { pt: 'North Leonard County, no escritório da Pro Shop. A pista são os quadros com o 18', en: 'North Leonard County, in the Pro Shop office. The clue is the frames with the number 18', es: 'North Leonard County, en la oficina de la Pro Shop. La pista son los cuadros con el 18' },
  },
  {
    id: 'casa-abandonada-cofre', tipo: 'cofre', dica: 'senha-cofre-casa-abandonada-23554-gta-6', valor: '23554', regiao: 'port-gellhorn',
    oQue: { pt: 'Cofre da casa abandonada (Deserted Home)', en: 'Deserted Home safe', es: 'Caja fuerte de la casa abandonada (Deserted Home)' },
    onde: { pt: 'Emerald Springs, Kelly County. A senha está pintada no telhado do banheiro externo', en: 'Emerald Springs, Kelly County. The code is painted on the outhouse roof', es: 'Emerald Springs, Kelly County. La clave está pintada en el techo de la letrina' },
  },
  {
    id: 'aviao-do-pete-cofre', tipo: 'cofre', dica: 'missao-aviao-do-pete-cofre-3718-gta-6', valor: '3718', regiao: 'ambrosia',
    oQue: { pt: 'Cofre do hangar do Pete (missão Recover Pete’s Plane)', en: 'Pete’s hangar safe (Recover Pete’s Plane mission)', es: 'Caja fuerte del hangar de Pete (misión Recover Pete’s Plane)' },
    onde: { pt: 'Sundown Private Airfield, Leonard County. O Pete diz a senha na ligação', en: 'Sundown Private Airfield, Leonard County. Pete says the code on the phone', es: 'Sundown Private Airfield, Leonard County. Pete dice la clave por teléfono' },
  },
  {
    id: 'lavanderia-belville', tipo: 'cofre', dica: 'lavanderia-belville-cachorro-preso-senha-62412-gta-6', valor: '62412', regiao: 'ambrosia',
    oQue: { pt: 'Cofre da lavanderia abandonada (Wash House)', en: 'Abandoned laundromat safe (Wash House)', es: 'Caja fuerte de la lavandería abandonada (Wash House)' },
    onde: { pt: 'Belville, Leonard County. Entre pelo telhado; a senha está riscada na prateleira, embaixo da carta', en: 'Belville, Leonard County. Get in through the roof; the code is scratched into the shelf, under the card', es: 'Belville, Leonard County. Entra por el techo; la clave está rayada en el estante, debajo de la carta' },
  },
  {
    id: 'navio-leonida-bay', tipo: 'cofre', dica: 'navio-naufragado-leonida-bay-cofre-0521-gta-6', valor: '0521', regiao: 'leonida-keys',
    oQue: { pt: 'Cofre do navio naufragado da Leonida Bay', en: 'Leonida Bay shipwreck safe', es: 'Caja fuerte del barco hundido de Leonida Bay' },
    onde: { pt: 'No mar a oeste de Mariana County, na ponte de comando, ao lado dos mapas', en: 'At sea west of Mariana County, on the bridge next to the charts', es: 'En el mar al oeste de Mariana County, en el puente de mando, junto a los mapas' },
    nota: { pt: 'Digite o zero da frente.', en: 'Type the leading zero.', es: 'Escribe el cero inicial.' },
  },
  {
    id: 'galpao-vamos', tipo: 'porta', dica: 'senha-garagem-declasse-vamos-2727-gta-6', valor: '2727',
    oQue: { pt: 'Porta do galpão do Declasse Vamos (carro do Moses)', en: 'Declasse Vamos shed door (Moses car)', es: 'Puerta del cobertizo del Declasse Vamos (auto de Moses)' },
    onde: { pt: 'Grayson, Lummox County. A senha está nas placas da parede do trailer ao lado', en: 'Grayson, Lummox County. The code is on the plaques inside the trailer next door', es: 'Grayson, Lummox County. La clave está en las placas de la pared del tráiler de al lado' },
  },
  {
    id: 'spiderweb-coquette-garagem', tipo: 'porta', dica: 'spiderweb-coquette-senha-garagem-092319-gta-6', valor: '092319', regiao: 'leonida-keys',
    oQue: { pt: 'Garagem da Spiderweb Coquette', en: 'Spiderweb Coquette garage', es: 'Garaje del Spiderweb Coquette' },
    onde: { pt: 'Dolphin Drive, nordeste de Key Lento, embaixo da casa de festas. A senha é a data da foto do carro', en: 'Dolphin Drive, northeast Key Lento, under the party house. The code is the date on the car photo', es: 'Dolphin Drive, noreste de Key Lento, debajo de la casa de fiestas. La clave es la fecha de la foto del auto' },
  },
  {
    id: 'chatfield-storage', tipo: 'cofre', dica: 'emerus-roxo-gratis-chatfield-gta-6', valor: '5800', ponto: 'emerus-roxo-chatfield-storage',
    oQue: { pt: 'Cofre da Chatfield Storage (a do Emerus roxo)', en: 'Chatfield Storage safe (where the purple Emerus is)', es: 'Caja fuerte de Chatfield Storage (la del Emerus morado)' },
    onde: { pt: 'Waxman Island, no escritório principal. A senha está num notebook dentro de um contêiner', en: 'Waxman Island, in the main office. The code is on a laptop inside a container', es: 'Waxman Island, en la oficina principal. La clave está en un portátil dentro de un contenedor' },
  },
  {
    id: 'marbelle-hotel', tipo: 'cofre', dica: 'hotel-assombrado-silent-hill-gta-6', valor: '955214', ponto: 'marbelle-hotel-assombrado',
    oQue: { pt: 'Cofre do térreo do Marbelle Hotel (hotel assombrado)', en: 'Ground-floor safe at the Marbelle Hotel (haunted hotel)', es: 'Caja fuerte de la planta baja del Marbelle Hotel (hotel embrujado)' },
    onde: { pt: 'Vice City. O número vem circulado no caderno do telhado', en: 'Vice City. The number is circled in the notebook on the roof', es: 'Vice City. El número está marcado en el cuaderno de la azotea' },
    nota: { pt: 'Se o seu caderno mostrar outro número, use o do caderno.', en: 'If your notebook shows a different number, use that one.', es: 'Si tu cuaderno muestra otro número, usa el del cuaderno.' },
  },
  {
    id: 'black-eagle-cofre', tipo: 'cofre', dica: 'rifle-black-eagle-m306-onde-achar-gta-6', valor: '031462', ponto: 'black-eagle-import-m306',
    oQue: { pt: 'Cofre do escritório da Black Eagle', en: 'Black Eagle office safe', es: 'Caja fuerte de la oficina de Black Eagle' },
    onde: { pt: 'Armazém ao lado da loja Black Eagle, dentro do escritório. Guarda a pistola Kalinga .50', en: 'Warehouse next to the Black Eagle store, inside the office. Holds the Kalinga .50 pistol', es: 'Almacén junto a la tienda Black Eagle, dentro de la oficina. Guarda la pistola Kalinga .50' },
  },
  {
    id: 'iate-belpoint', tipo: 'cofre', dica: 'senha-cofre-iate-belpoint-gta-6', valor: '731997', ponto: 'cofre-do-iate-de-belpoint-731997',
    oQue: { pt: 'Cofre do iate virado de Belpoint', en: 'Belpoint capsized yacht safe', es: 'Caja fuerte del yate volcado de Belpoint' },
    onde: { pt: 'Iate encalhado em Capri Sound; a senha está escrita na parede, ao lado de um quadro', en: 'Yacht stranded in Capri Sound; the code is written on the wall next to a painting', es: 'Yate encallado en Capri Sound; el código está escrito en la pared, junto a un cuadro' },
  },
  {
    id: 'caranguejo-cofre', tipo: 'cofre', dica: 'caranguejo-gigante-senhas-gta-6', valor: '0072', ponto: 'laboratorio-do-caranguejo-gigante',
    oQue: { pt: 'Cofre do laboratório do caranguejo gigante', en: 'Giant crab lab safe', es: 'Caja fuerte del laboratorio del cangrejo gigante' },
    onde: { pt: 'No laboratório do caranguejo. O bilhete diz “sucesso em dobro”: 36 × 2', en: 'In the crab lab. The note says “double the success”: 36 × 2', es: 'En el laboratorio del cangrejo. La nota dice “el doble del éxito”: 36 × 2' },
  },
  {
    id: 'moonstone-boutique', tipo: 'porta', dica: 'detonado-capitulo-1-gta-6', valor: '0420', regiao: 'leonida-keys',
    oQue: { pt: 'Porta do laboratório da Moonstone Boutique (missão Lab Fees, capítulo 1)', en: 'Moonstone Boutique lab door (Lab Fees mission, chapter 1)', es: 'Puerta del laboratorio de Moonstone Boutique (misión Lab Fees, capítulo 1)' },
    onde: { pt: 'Key Lento, na sala dos fundos da loja', en: 'Key Lento, in the shop’s back room', es: 'Key Lento, en la sala del fondo de la tienda' },
  },
  {
    id: 'bunker-cofre-2975', tipo: 'cofre', dica: 'tanque-gratis-bunker-secreto-gta-6', valor: '2975', ponto: 'bunker-da-shark-tooth-island',
    oQue: { pt: 'Cofre do bunker da ilha (pistola Russo’s 1922)', en: 'Island bunker safe (Russo’s 1922 pistol)', es: 'Caja fuerte del búnker de la isla (pistola Russo’s 1922)' },
    onde: { pt: 'A gravação diz 5-2-9-7; o Protocolo 2 muda a ordem para 2975', en: 'The recording says 5-2-9-7; Protocol 2 reorders it to 2975', es: 'La grabación dice 5-2-9-7; el Protocolo 2 cambia el orden a 2975' },
  },
  {
    id: 'burg-facility-1', tipo: 'cofre', dica: 'bases-submarinas-burg-cofre-80085-gta-6', valor: '80085', ponto: 'burg-facility-1-cofre-80085',
    oQue: { pt: 'Cofre da base submarina BURG Facility 1 (tem um meteorito)', en: 'BURG Facility 1 underwater lab safe (holds a meteorite)', es: 'Caja fuerte de la base submarina BURG Facility 1 (tiene un meteorito)' },
    onde: { pt: 'No fundo do mar a oeste da Mile Zero Air Station, embaixo de uma boia amarela, ao lado do notebook', en: 'On the seabed west of Mile Zero Air Station, under a yellow buoy, next to the laptop', es: 'En el fondo del mar al oeste de Mile Zero Air Station, bajo una boya amarilla, junto a la laptop' },
  },

  // ---------- portas, garagens e teclados ----------
  {
    id: 'black-eagle-porta', tipo: 'porta', dica: 'rifle-black-eagle-m306-onde-achar-gta-6', valor: '789987', ponto: 'black-eagle-import-m306',
    oQue: { pt: 'Porta do escritório da Black Eagle', en: 'Black Eagle office door', es: 'Puerta de la oficina de Black Eagle' },
    onde: { pt: 'Armazém ao lado da loja Black Eagle; a pista é um alvo de tiro da loja', en: 'Warehouse next to the Black Eagle store; the clue is a shooting target in the store', es: 'Almacén junto a la tienda Black Eagle; la pista es un blanco de tiro de la tienda' },
  },
  {
    id: 'red-apple-orchard', tipo: 'porta', dica: 'senha-garagem-red-apple-orchard-gta-6', valor: '360782', ponto: 'garagem-do-red-apple-orchard-360782',
    oQue: { pt: 'Garagem do Red Apple Orchard', en: 'Red Apple Orchard garage', es: 'Garaje del Red Apple Orchard' },
    onde: { pt: 'Garagem vermelha do pomar, a oeste de Manifest Canyon. Dentro está a picape Applesauce Bobcat', en: 'Red orchard garage west of Manifest Canyon. The Applesauce Bobcat pickup is inside', es: 'Garaje rojo del huerto, al oeste de Manifest Canyon. Adentro está la camioneta Applesauce Bobcat' },
  },
  {
    id: 'caranguejo-casa-de-barcos', tipo: 'porta', dica: 'caranguejo-gigante-senhas-gta-6', valor: '0212', ponto: 'laboratorio-do-caranguejo-gigante',
    oQue: { pt: 'Porta da casa de barcos do caranguejo (Crabshack VF5)', en: 'Crab lab boathouse door (Crabshack VF5)', es: 'Puerta de la casa de botes del cangrejo (Crabshack VF5)' },
    onde: { pt: 'Ao lado do laboratório. O número está no bilhete do cofre', en: 'Next to the lab. The number is on the note in the safe', es: 'Junto al laboratorio. El número está en la nota de la caja fuerte' },
  },
  {
    id: 'nancy-garagem', tipo: 'porta', dica: 'garagem-da-nancy-canis-crawler-gta-6', valor: '6156', regiao: 'mount-kalaga',
    oQue: { pt: 'Garagem da Nancy (Canis Crawler)', en: 'Nancy’s garage (Canis Crawler)', es: 'Garaje de Nancy (Canis Crawler)' },
    onde: { pt: 'Casa verde dos Moreau, Lummox County. A senha está no computador da cabine da torre de Manifest Canyon', en: 'The Moreaus’ green house, Lummox County. The code is on the computer in the Manifest Canyon tower hut', es: 'Casa verde de los Moreau, Lummox County. La clave está en la computadora de la caseta de la torre de Manifest Canyon' },
    nota: { pt: 'Abra a cabine da torre antes, ou o carro não aparece.', en: 'Open the tower hut first, or the car won’t be there.', es: 'Abre antes la caseta de la torre, o el auto no aparece.' },
  },
  {
    id: 'palmis-liquor-porta', tipo: 'porta', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '1426', regiao: 'vice-city',
    oQue: { pt: 'Porta Staff Only da Palmis Liquor (Cigar Import Front)', en: 'Palmis Liquor Staff Only door (Cigar Import Front)', es: 'Puerta Staff Only de Palmis Liquor (Cigar Import Front)' },
    onde: { pt: 'La Perle, Vice City, atrás da loja de bebidas. O balconista entrega o número', en: 'La Perle, Vice City, at the back of the liquor store. The clerk gives up the number', es: 'La Perle, Vice City, atrás de la licorería. El empleado entrega el número' },
    nota: { pt: 'Não é a senha do cofre: ele abre girando o analógico.', en: 'It isn’t the safe code: you open the safe by turning the stick.', es: 'No es la clave de la caja fuerte: esa se abre girando el stick.' },
  },
  {
    id: 'first-impressions-garagem', tipo: 'porta', dica: 'senha-do-cofre-gta-6', valor: '2404', regiao: 'vice-city',
    oQue: { pt: 'Garagem da missão First Impressions (capítulo 3)', en: 'First Impressions mission garage (chapter 3)', es: 'Garaje de la misión First Impressions (capítulo 3)' },
    onde: { pt: 'Savannah Storage, Waxman Island, no painel da parede. Dentro está o carro para buscar o Raul', en: 'Savannah Storage, Waxman Island, on the wall panel. The car for picking up Raul is inside', es: 'Savannah Storage, Waxman Island, en el panel de la pared. Adentro está el auto para recoger a Raul' },
  },
  {
    id: 'bunker-frampton', tipo: 'porta', dica: 'senha-do-cofre-gta-6', valor: '3612',
    oQue: { pt: 'Bunker escondido de Frampton Island', en: 'Hidden bunker on Frampton Island', es: 'Búnker escondido de Frampton Island' },
    onde: { pt: 'Frampton Island, na porta de metal coberta de plantas. Leve uma lanterna', en: 'Frampton Island, at the metal door covered in plants. Bring a light', es: 'Frampton Island, en la puerta de metal cubierta de plantas. Lleva una linterna' },
  },
  {
    id: 'nova-auto-junkyard', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '7777', ponto: 'cofre-do-nova-auto-junkyard-7777',
    oQue: { pt: 'Cofre do Nova Auto Junkyard (operação ilegal da M7)', en: 'Nova Auto Junkyard safe (M7 illegal operation)', es: 'Caja fuerte del Nova Auto Junkyard (operación ilegal de la M7)' },
    onde: { pt: 'Hamlet, no ferro-velho', en: 'Hamlet, at the junkyard', es: 'Hamlet, en el deshuesadero' },
  },
  {
    id: 'janjaks-garage', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '4444',
    oQue: { pt: 'Cofre do Janjak\'s Garage (operação ilegal da San4San)', en: 'Janjak\'s Garage safe (San4San illegal operation)', es: 'Caja fuerte del Janjak\'s Garage (operación ilegal de la San4San)' },
    onde: { pt: 'Vice City, no escritório da garagem', en: 'Vice City, in the garage office', es: 'Vice City, en la oficina del taller' },
  },
  {
    id: 'illegal-sneaker-trade', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '4124',
    oQue: { pt: 'Cofre da Illegal Sneaker Trade (San4San)', en: 'Illegal Sneaker Trade safe (San4San)', es: 'Caja fuerte de la Illegal Sneaker Trade (San4San)' },
    onde: { pt: 'La Perle, quarto 12 do prédio amarelo atrás da loja Drip Drops', en: 'La Perle, room 12 in the yellow building behind the Drip Drops store', es: 'La Perle, habitación 12 del edificio amarillo detrás de la tienda Drip Drops' },
  },
  {
    id: 'leonida-carrier', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '9256',
    oQue: { pt: 'Cofre do Leonida Carrier Warehouse', en: 'Leonida Carrier Warehouse safe', es: 'Caja fuerte del Leonida Carrier Warehouse' },
    onde: { pt: 'Vice-Dale County, na salinha dos cartazes de armas', en: 'Vice-Dale County, in the small room with gun posters', es: 'Vice-Dale County, en el cuarto de los carteles de armas' },
  },
  {
    id: 'casa-guardia', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '1965',
    oQue: { pt: 'Cofre da Casa Guardia', en: 'Casa Guardia safe', es: 'Caja fuerte de Casa Guardia' },
    onde: { pt: 'Vice-Dale County, ao lado da janela', en: 'Vice-Dale County, next to the window', es: 'Vice-Dale County, junto a la ventana' },
  },
  {
    id: 'saber-shipping-facility', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '1122',
    oQue: { pt: 'Cofre do Saber Shipping Facility', en: 'Saber Shipping Facility safe', es: 'Caja fuerte del Saber Shipping Facility' },
    onde: { pt: 'No escritório, ao lado do vaso de planta', en: 'In the office, next to the potted plant', es: 'En la oficina, junto a la planta' },
  },
  {
    id: 'saber-shipping-yard', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '8046',
    oQue: { pt: 'Cofre do Saber Shipping Yard', en: 'Saber Shipping Yard safe', es: 'Caja fuerte del Saber Shipping Yard' },
    onde: { pt: 'No escritório de madeira do pátio', en: 'In the wooden office in the yard', es: 'En la oficina de madera del patio' },
  },
  {
    id: 'watson-bay-safehouse', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '1819', ponto: 'cofre-do-watson-bay-safehouse-1819',
    oQue: { pt: 'Cofre do Watson Bay Safehouse', en: 'Watson Bay Safehouse safe', es: 'Caja fuerte del Watson Bay Safehouse' },
    onde: { pt: 'Perto de Watson Bay e Grassrivers, na cozinha', en: 'Near Watson Bay and Grassrivers, in the kitchen', es: 'Cerca de Watson Bay y Grassrivers, en la cocina' },
  },
  {
    id: 'palmer-fishing', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '1886', ponto: 'cofre-do-palmer-fishing-warehouse-1886',
    oQue: { pt: 'Cofre do Palmer Fishing Warehouse (La Polilla Negra)', en: 'Palmer Fishing Warehouse safe (La Polilla Negra)', es: 'Caja fuerte del Palmer Fishing Warehouse (La Polilla Negra)' },
    onde: { pt: 'Litoral perto de Grassrivers', en: 'On the coast near Grassrivers', es: 'En la costa cerca de Grassrivers' },
  },
  {
    id: 'sunrise-rv-park', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '6769', ponto: 'cofre-do-sunrise-rv-park-6769',
    oQue: { pt: 'Cofre do Sunrise RV Park (Kingfishers)', en: 'Sunrise RV Park safe (Kingfishers)', es: 'Caja fuerte del Sunrise RV Park (Kingfishers)' },
    onde: { pt: 'No galpão do píer, ao lado da placa Live Bait & Tackle', en: 'In the dock shed, next to the Live Bait & Tackle sign', es: 'En el galpón del muelle, junto al cartel Live Bait & Tackle' },
  },
  {
    id: 'biker-hideout', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '1982', ponto: 'cofre-do-biker-hideout-1982',
    oQue: { pt: 'Cofre do Biker Hideout (Final Chapter)', en: 'Biker Hideout safe (Final Chapter)', es: 'Caja fuerte del Biker Hideout (Final Chapter)' },
    onde: { pt: 'Bar dos motoqueiros da Final Chapter, perto de Ambrosia', en: 'Final Chapter biker bar near Ambrosia', es: 'Bar de los motociclistas de la Final Chapter, cerca de Ambrosia' },
  },
  {
    id: 'big-day-motel-115', tipo: 'cofre', dica: 'armas-unicas-onde-achar-gta-6', valor: '4242',
    oQue: { pt: 'Cofre do quarto 115 do Big Day Motel', en: 'Big Day Motel Room 115 safe', es: 'Caja fuerte de la habitación 115 del Big Day Motel' },
    onde: { pt: 'Armário ao lado do banheiro, junto da Stoner K17', en: 'Closet next to the bathroom, by the Stoner K17', es: 'Armario junto al baño, al lado de la Stoner K17' },
  },
  {
    id: 'trailer-cottonmouth', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '44017', ponto: 'cofre-do-trailer-do-cottonmouth-lake-44017',
    oQue: { pt: 'Cofre do trailer perto do Cottonmouth Lake', en: 'Trailer safe near Cottonmouth Lake', es: 'Caja fuerte del tráiler cerca del Cottonmouth Lake' },
    onde: { pt: 'Ao sul de Grassrivers, embaixo do micro-ondas', en: 'South of Grassrivers, under the microwave', es: 'Al sur de Grassrivers, debajo del microondas' },
  },
  {
    id: 'farm-fix', tipo: 'cofre', dica: 'senhas-cofres-operacoes-ilegais-gta-6', valor: '2121',
    oQue: { pt: 'Cofre do laboratório Farm Fix', en: 'Farm Fix Meth Lab safe', es: 'Caja fuerte del laboratorio Farm Fix' },
    onde: { pt: 'Fazenda em Leonard County', en: 'Farm in Leonard County', es: 'Granja en Leonard County' },
  },
  {
    id: 'cabana-talaloco', tipo: 'porta', dica: 'misterio-quatro-cavaleiros-faca-gta-6', valor: '7304', ponto: 'cabana-do-lago-talaloco-7304',
    oQue: { pt: 'Quarto secreto da cabana do lago Tallaloko (Quatro Cavaleiros)', en: 'Secret room in the Lake Tallaloko cabin (Four Horsemen)', es: 'Cuarto secreto de la cabaña del lago Tallaloko (Cuatro Jinetes)' },
    onde: { pt: 'Andar de cima da cabana, no lado oeste do lago', en: 'Upstairs in the cabin, on the west side of the lake', es: 'Piso de arriba de la cabaña, en el lado oeste del lago' },
    nota: { pt: 'Antes, fotografe os dois e-mails: o da base no fundo do mar e o da loja Popper\'s.', en: 'First, photograph both emails: the one in the underwater base and the one at Popper\'s.', es: 'Antes, fotografía los dos correos: el de la base submarina y el de Popper\'s.' },
  },
  {
    id: 'garagem-1010', tipo: 'porta', dica: 'murais-1010-grotti-cheetah-gta-6', valor: '1010', ponto: 'garagem-do-1010-senha-1010',
    oQue: { pt: 'Garagem do 1010 (Grotti Cheetah), depois dos 5 murais', en: '1010 garage (Grotti Cheetah), after the 5 murals', es: 'Garaje de 1010 (Grotti Cheetah), después de los 5 murales' },
    onde: { pt: 'Southside Storage, no sul de Salton', en: 'Southside Storage, southern Salton', es: 'Southside Storage, en el sur de Salton' },
  },
  {
    id: 'deposito-brian', tipo: 'porta', dica: 'onde-vender-itens-roubados-gta-6', valor: '7700', ponto: 'deposito-do-brian-7700',
    oQue: { pt: 'Depósito do Brian (receptador)', en: 'Brian’s storage unit (fence)', es: 'Depósito de Brian (comprador de objetos robados)' },
    onde: { pt: 'South Key Lento, teclado na porta', en: 'South Key Lento, keypad on the door', es: 'South Key Lento, teclado en la puerta' },
  },
  {
    id: 'garagem-la-perle', tipo: 'porta', dica: 'senha-notebook-capitulo-3-gta-6', valor: '92665', ponto: 'growler-rosa-da-vanessa-92665',
    oQue: { pt: 'Garagem do Growler rosa da Vanessa (capítulo 3)', en: 'Garage with Vanessa’s pink Growler (chapter 3)', es: 'Garaje del Growler rosa de Vanessa (capítulo 3)' },
    onde: { pt: 'La Perle, ao lado do Auntie’s Place (porta com laço rosa)', en: 'La Perle, next to Auntie’s Place (door with a pink bow)', es: 'La Perle, al lado de Auntie’s Place (puerta con lazo rosa)' },
    nota: { pt: 'Conteúdo perdível: faça antes do capítulo 4.', en: 'Missable: do it before chapter 4.', es: 'Contenido perdible: hazlo antes del capítulo 4.' },
  },
  {
    id: 'bunker-ilha', tipo: 'porta', dica: 'tanque-gratis-bunker-secreto-gta-6', valor: '010317', ponto: 'bunker-da-shark-tooth-island',
    oQue: { pt: 'Porta do bunker da ilha (pistola Russo’s 1922)', en: 'Island bunker door (Russo’s 1922 pistol)', es: 'Puerta del búnker de la isla (pistola Russo’s 1922)' },
    onde: { pt: 'Shark Tooth Island', en: 'Shark Tooth Island', es: 'Shark Tooth Island' },
  },
  {
    id: 'bunker-arvore', tipo: 'porta', dica: 'tanque-gratis-bunker-secreto-gta-6', valor: '085355', ponto: 'bunker-do-tanque-085355',
    oQue: { pt: 'Alçapão do segundo bunker (o do tanque)', en: 'Second bunker hatch (the tank one)', es: 'Trampilla del segundo búnker (el del tanque)' },
    onde: { pt: 'Teclado preso a uma árvore, a oeste de Big Pine', en: 'Keypad on a tree, west of Big Pine', es: 'Teclado sujeto a un árbol, al oeste de Big Pine' },
  },
  {
    id: 'kitty-litter-balsero', tipo: 'porta', dica: 'laboratorios-kitty-litter-gta-6', valor: '1999', ponto: 'laboratorio-de-kitty-litter-1999',
    oQue: { pt: 'Garagem do laboratório de Kitty Litter (missões do Tyrone)', en: 'Kitty Litter lab garage (Tyrone’s missions)', es: 'Garaje del laboratorio de Kitty Litter (misiones de Tyrone)' },
    onde: { pt: 'Balsero, ao sul do Ron’s Car Wash and Gas. O número está num outdoor', en: 'Balsero, south of Ron’s Car Wash and Gas. The number is on a billboard', es: 'Balsero, al sur de Ron’s Car Wash and Gas. El número está en una valla' },
  },
  {
    id: 'galpao-ambrosia', tipo: 'porta', dica: 'tunel-secreto-prisao-codigo-garagem-gta-6', valor: '120113', regiao: 'ambrosia',
    oQue: { pt: 'Galpão do Emancipator Stallion (código do túnel da prisão)', en: 'Emancipator Stallion shed (prison tunnel code)', es: 'Galpón del Emancipator Stallion (código del túnel de la prisión)' },
    onde: { pt: 'Lugarejo à esquerda de Ambrosia. O cartão fica no fim do túnel da prisão', en: 'Small settlement left of Ambrosia. The card is at the end of the prison tunnel', es: 'Caserío a la izquierda de Ambrosia. La tarjeta está al final del túnel de la prisión' },
  },
  {
    id: 'project-rumba-teclado', tipo: 'porta', dica: 'project-rumba-gta-6', valor: '09-06-07',
    oQue: { pt: 'Sala de controle do Project Rumba', en: 'Project Rumba control room', es: 'Sala de control de Project Rumba' },
    onde: { pt: 'Teclado à direita da recepção da instalação (pela cadeira do 2º bunker do Russo)', en: 'Keypad right of the facility’s reception (via the chair in Russo’s 2nd bunker)', es: 'Teclado a la derecha de la recepción (por la silla del 2.º búnker de Russo)' },
  },
  {
    id: 'torre-de-vigia', tipo: 'porta', dica: 'easter-eggs-gta-6-lista', valor: '69185', ponto: 'deposito-da-torre-de-vigia-69185',
    oQue: { pt: 'Depósito da torre de vigia (coisas de caçador de OVNI)', en: 'Watchtower shed (UFO hunter’s stuff)', es: 'Depósito de la torre de vigilancia (cosas de cazador de ovnis)' },
    onde: { pt: 'Mount Kalaga, embaixo da escada da torre. O bilhete fica no topo', en: 'Mount Kalaga, under the tower stairs. The note is at the top', es: 'Mount Kalaga, bajo la escalera de la torre. La nota está arriba' },
    nota: { pt: 'Confira o bilhete no seu jogo: não se sabe se o número é igual para todos.', en: 'Check the note in your game: it is not known if the number is the same for everyone.', es: 'Revisa la nota en tu partida: no se sabe si el número es igual para todos.' },
  },
  {
    id: 'garagem-no-flusher', tipo: 'porta', dica: 'marcas-no-flusher-onde-ficam-gta-6', valor: '8554013', ponto: 'galpao-das-marcas-no-flusher-8554013', regiao: 'vice-city',
    oQue: { pt: 'Garagem das marcas No Flusher, com o Truffade Thrax', en: 'No Flusher garage, with the Truffade Thrax', es: 'Garaje de las marcas No Flusher, con el Truffade Thrax' },
    onde: { pt: 'Ocean Beach. O número está no verso do papel colado ao lado do teclado', en: 'Ocean Beach. The number is on the back of the note taped next to the keypad', es: 'Ocean Beach. El número está al dorso del papel pegado junto al teclado' },
  },
  {
    id: 'laboratorio-alien', tipo: 'porta', dica: 'laboratorio-alienigena-codigo-2314-gta-6', ponto: 'laboratorio-alienigena',
    valor: { pt: 'Muda a cada jogo (já saíram 2134, 3124 e 2314)', en: 'Changes per game (2134, 3124 and 2314 seen so far)', es: 'Cambia en cada partida (ya salieron 2134, 3124 y 2314)' },
    oQue: { pt: 'Porta do laboratório alienígena', en: 'Alien lab door', es: 'Puerta del laboratorio alienígena' },
    onde: { pt: 'South Point Airfield. A senha aparece no sonho do alien', en: 'South Point Airfield. The code shows up in the alien dream', es: 'South Point Airfield. La clave aparece en el sueño del alien' },
  },

  // ---------- notebooks e computadores ----------
  {
    id: 'notebook-capitulo-3', tipo: 'notebook', dica: 'senha-notebook-capitulo-3-gta-6', valor: 'Muffins, Queen, 15', ponto: 'apartamento-201-capitulo-3',
    oQue: { pt: 'Notebook do apartamento 201 (dá o código 92665)', en: 'Apartment 201 laptop (gives code 92665)', es: 'Laptop del apartamento 201 (da el código 92665)' },
    onde: { pt: 'Bayside, no quarto do apartamento do capítulo 3', en: 'Bayside, in the bedroom of the chapter 3 apartment', es: 'Bayside, en el dormitorio del apartamento del capítulo 3' },
    nota: { pt: 'Escolha as três partes nessa ordem no direcional.', en: 'Pick the three parts in this order on the D-pad.', es: 'Elige las tres partes en este orden con la cruceta.' },
  },
  {
    id: 'caranguejo-computador', tipo: 'notebook', dica: 'caranguejo-gigante-senhas-gta-6', valor: 'CLEAVES', ponto: 'laboratorio-do-caranguejo-gigante',
    oQue: { pt: 'Computador do laboratório do caranguejo', en: 'Crab lab computer', es: 'Computadora del laboratorio del cangrejo' },
    onde: { pt: 'No laboratório. As palavras estão entalhadas na madeira do quarto dos fundos', en: 'In the lab. The words are carved into the wood in the back room', es: 'En el laboratorio. Las palabras están talladas en la madera del cuarto del fondo' },
  },
  {
    id: 'project-rumba-computador', tipo: 'notebook', dica: 'project-rumba-gta-6', valor: 'President, Russo, 0612',
    oQue: { pt: 'Computador da sala de controle do Project Rumba', en: 'Project Rumba control room computer', es: 'Computadora de la sala de control de Project Rumba' },
    onde: { pt: 'Ao lado do telefone da sala de controle', en: 'Next to the phone in the control room', es: 'Junto al teléfono de la sala de control' },
  },

  // ---------- códigos de trapaça (modo história) ----------
  { id: 'cheat-dinheiro', tipo: 'codigo', dica: 'codigo-dinheiro-gta-6', seq: ['cima', 'direita', 'baixo', 'esquerda', 'cima', 'esquerda', 'baixo', 'direita'], oQue: { pt: 'US$ 250 mil na hora', en: '$250,000 instantly', es: '$250,000 al instante' }, onde: cel(ZERAR) },
  { id: 'cheat-heat', tipo: 'codigo', dica: 'codigo-nivel-de-heat-gta-6', seq: ['esquerda', 'baixo', 'direita', 'baixo', 'cima', 'baixo', 'cima'], oQue: { pt: 'Aumentar o heat (pressão da polícia)', en: 'Raise heat level', es: 'Subir el nivel de heat' }, onde: cel({ pt: 'perder 3 estrelas de procurado 25 vezes', en: 'lose a 3-star wanted level 25 times', es: 'escapa de 3 estrellas de búsqueda 25 veces' }) },
  { id: 'cheat-procurado', tipo: 'codigo', dica: 'codigo-nivel-de-procurado-gta-6', seq: ['esquerda', 'baixo', 'direita', 'baixo', 'cima', 'direita', 'cima'], oQue: { pt: 'Aumentar o nível de procurado', en: 'Raise wanted level', es: 'Subir el nivel de búsqueda' }, onde: cel({ pt: 'perder 3 estrelas de procurado 50 vezes', en: 'lose a 3-star wanted level 50 times', es: 'escapa de 3 estrellas de búsqueda 50 veces' }) },
  { id: 'cheat-foco', tipo: 'codigo', dica: 'codigo-foco-ilimitado-gta-6', seq: ['baixo', 'cima', 'cima', 'baixo', 'cima', 'baixo', 'cima', 'baixo', 'cima', 'direita'], oQue: { pt: 'Foco ilimitado', en: 'Unlimited focus', es: 'Foco ilimitado' }, onde: cel(ZERAR) },
  { id: 'cheat-colete', tipo: 'codigo', dica: 'codigo-colete-gta-6', seq: ['baixo', 'cima', 'esquerda', 'cima', 'cima', 'cima', 'cima', 'cima', 'baixo', 'baixo'], oQue: { pt: 'Colete à prova de balas', en: 'Body armor', es: 'Chaleco antibalas' }, onde: cel({ pt: 'completar 100 treinos', en: 'complete 100 workouts', es: 'completa 100 entrenamientos' }) },
  { id: 'cheat-municao-maxima', tipo: 'codigo', dica: 'codigo-municao-maxima-gta-6', seq: ['baixo', 'cima', 'direita', 'baixo', 'esquerda', 'esquerda', 'cima', 'cima', 'baixo', 'esquerda'], oQue: { pt: 'Munição máxima', en: 'Max ammo', es: 'Munición máxima' }, onde: cel({ pt: '25 medalhas de bronze nos campos de tiro', en: '25 bronze medals at shooting ranges', es: '25 medallas de bronce en campos de tiro' }) },
  { id: 'cheat-municao-infinita', tipo: 'codigo', dica: 'codigo-municao-infinita-gta-6', seq: ['baixo', 'cima', 'direita', 'baixo', 'esquerda', 'esquerda', 'cima', 'baixo', 'baixo', 'baixo'], oQue: { pt: 'Munição infinita', en: 'Infinite ammo', es: 'Munición infinita' }, onde: cel({ pt: '25 medalhas de prata nos campos de tiro', en: '25 silver medals at shooting ranges', es: '25 medallas de plata en campos de tiro' }) },
  { id: 'cheat-sem-recarga', tipo: 'codigo', dica: 'codigo-sem-recarga-gta-6', seq: ['baixo', 'cima', 'direita', 'baixo', 'esquerda', 'esquerda', 'cima', 'baixo', 'baixo', 'cima'], oQue: { pt: 'Tiro sem recarga', en: 'No reload', es: 'Sin recarga' }, onde: cel({ pt: '25 medalhas de ouro nos campos de tiro', en: '25 gold medals at shooting ranges', es: '25 medallas de oro en campos de tiro' }) },
  { id: 'cheat-forca-ataque', tipo: 'codigo', dica: 'codigo-forca-de-ataque-gta-6', seq: ['baixo', 'cima', 'esquerda', 'esquerda', 'direita', 'baixo', 'baixo', 'cima', 'baixo'], oQue: { pt: 'Força de ataque (tiros e socos arremessam)', en: 'Attack force (shots and punches send people flying)', es: 'Fuerza de ataque (disparos y golpes lanzan lejos)' }, onde: cel(ZERAR) },
  { id: 'cheat-bolas-explosivas', tipo: 'codigo', dica: 'codigo-bolas-explosivas-gta-6', seq: ['baixo', 'cima', 'esquerda', 'esquerda', 'direita', 'baixo', 'baixo', 'cima', 'direita'], oQue: { pt: 'Bolas explosivas', en: 'Exploding balls', es: 'Pelotas explosivas' }, onde: cel({ pt: 'acertar 20 inimigos com explosão', en: 'hit 20 enemies with explosive damage', es: 'golpea a 20 enemigos con daño explosivo' }) },
  { id: 'cheat-forca-veiculo', tipo: 'codigo', dica: 'codigo-forca-de-veiculo-gta-6', seq: ['baixo', 'cima', 'esquerda', 'esquerda', 'direita', 'baixo', 'esquerda', 'cima', 'baixo'], oQue: { pt: 'Força de veículo (batidas arremessam)', en: 'Vehicle force (crashes send people flying)', es: 'Fuerza de vehículo (los choques lanzan lejos)' }, onde: cel({ pt: 'matar 25 pessoas com um veículo', en: 'kill 25 people with a vehicle', es: 'mata a 25 personas con un vehículo' }) },
  { id: 'cheat-clima', tipo: 'codigo', dica: 'codigo-mudar-clima-gta-6', seq: ['baixo', 'direita', 'cima', 'baixo', 'direita', 'cima', 'direita'], oQue: { pt: 'Mudar o clima', en: 'Cycle weather', es: 'Cambiar el clima' }, onde: cel({ pt: 'revelar o mapa inteiro', en: 'reveal the entire map', es: 'revela todo el mapa' }) },
  { id: 'cheat-boomazoom', tipo: 'codigo', dica: 'todos-os-codigos-gta-6-lista-completa', seq: ['esquerda', 'cima', 'direita', 'baixo', 'esquerda', 'esquerda', 'cima', 'esquerda'], oQue: { pt: 'Carro Maibatsu Boomazoom', en: 'Maibatsu Boomazoom car', es: 'Auto Maibatsu Boomazoom' }, onde: cel({ pt: '5 desafios de compras', en: '5 shopping challenges', es: '5 retos de compras' }) },
  { id: 'cheat-mtl-pumper', tipo: 'codigo', dica: 'todos-os-codigos-gta-6-lista-completa', seq: ['esquerda', 'cima', 'direita', 'baixo', 'esquerda', 'direita', 'direita', 'cima'], oQue: { pt: 'Caminhão MTL Pumper', en: 'MTL Pumper truck', es: 'Camión MTL Pumper' }, onde: cel({ pt: 'encontrar o caminhão (registro no Progresso)', en: 'find it so it is logged in Progress', es: 'encuéntralo para que quede en Progress' }) },
  { id: 'cheat-escavadeira', tipo: 'codigo', dica: 'codigo-escavadeira-gta-6', seq: ['esquerda', 'cima', 'direita', 'baixo', 'esquerda', 'direita', 'direita', 'baixo'], oQue: { pt: 'Escavadeira HVY Bulldozer', en: 'HVY Bulldozer', es: 'Excavadora HVY Bulldozer' }, onde: cel({ pt: 'encontrar a escavadeira (registro no Progresso)', en: 'find it so it is logged in Progress', es: 'encuéntrala para que quede en Progress' }) },
  { id: 'cheat-cataclysm', tipo: 'codigo', dica: 'todos-os-codigos-gta-6-lista-completa', seq: ['baixo', 'baixo', 'cima', 'direita', 'direita', 'cima', 'esquerda', 'esquerda', 'direita', 'direita'], oQue: { pt: 'Filtro Cataclysm (fumaça escura)', en: 'Cataclysm filter (murky smoke)', es: 'Filtro Cataclysm (humo turbio)' }, onde: cel({ pt: 'encontrar o Vamos da Martha', en: 'discover Martha’s Vamos', es: 'descubre el Vamos de Martha' }) },
  { id: 'cheat-dollhouse', tipo: 'codigo', dica: 'codigo-filtro-dollhouse-gta-6', seq: ['baixo', 'baixo', 'cima', 'direita', 'direita', 'cima', 'esquerda', 'esquerda', 'baixo', 'direita'], oQue: { pt: 'Filtro Dollhouse (cores vivas)', en: 'Dollhouse filter (vivid colors)', es: 'Filtro Dollhouse (colores vivos)' }, onde: cel({ pt: 'passar 8 horas com o parceiro', en: 'spend 8 hours with your partner', es: 'pasa 8 horas con tu pareja' }) },
  { id: 'cheat-faded-glory', tipo: 'codigo', dica: 'todos-os-codigos-gta-6-lista-completa', seq: ['baixo', 'baixo', 'cima', 'direita', 'direita', 'cima', 'esquerda', 'esquerda', 'esquerda', 'direita'], oQue: { pt: 'Filtro Faded Glory (TV antiga colorida)', en: 'Faded Glory filter (color CRT TV)', es: 'Filtro Faded Glory (TV antigua a color)' }, onde: cel({ pt: 'roubar 50 lojas com o parceiro', en: 'rob 50 stores with your partner', es: 'roba 50 tiendas con tu pareja' }) },
  // os códigos sem página própria (src/data/codigos.json); os que já estão acima ficam de fora
];
const JA = new Set(SENHAS.filter((s) => s.seq).map((s) => s.seq!.join()));
const pequeno = (s: string) => (/^[A-ZÁÉÍÓÚ1-9][a-záàâãéêíóôõúüçñ]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
EXTRAS.filter((c) => !JA.has(c.seq.join())).forEach((c) => {
  const filtro = c.grupo === 'filtros';
  SENHAS.push({
    id: `cheat-${c.seq.map((s) => s[0]).join('')}`, tipo: 'codigo', dica: c.pagina ?? 'todos-os-codigos-gta-6-lista-completa', seq: c.seq,
    oQue: filtro ? { pt: `Filtro ${c.nome.pt} (${pequeno(c.efeito.pt)})`, en: `${c.nome.en} filter (${pequeno(c.efeito.en)})`, es: `Filtro ${c.nome.es} (${pequeno(c.efeito.es)})` } : c.nome,
    onde: cel({ pt: pequeno(c.liberar.pt), en: pequeno(c.liberar.en), es: pequeno(c.liberar.es) }),
  });
});
