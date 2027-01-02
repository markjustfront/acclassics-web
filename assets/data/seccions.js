// Seccions de Revolucions: Mercat, Primer clàssic i Llegendes.
//
// COM AFEGIR UNA ENTRADA (per a Piston, a la tirada del dissabte)
// ---------------------------------------------------------------
// 1. Copia un bloc { ... } de la llista window.revolucionsSeccions i enganxa'l a dalt de tot.
// 2. Omple els camps (tots són obligatoris, excepte photo si encara no hi ha foto: posa-hi null).
// 3. Si la foto és nova, afegeix-ne el crèdit a assets/data/credits.js amb la mateixa estructura
//    que les altres entrades (author, license, licenseUrl, source, file). Si reutilitzes una foto
//    que ja és a credits.js (p. ex. una foto del número), no cal tocar res més.
// 4. Per substituir una entrada (p. ex. la de mostra del nº 13), canvia'n el contingut o
//    esborra-la i posa-hi la nova amb el mateix "issue" i "type".
//
// FORMAT DE CADA ENTRADA
//   {
//     issue: 13,                    // número de Revolucions (nombre)
//     type: 'mercat',               // 'mercat' | 'primer-classic' | 'llegendes'
//     title: 'Títol de la peça',
//     intro: 'Entradeta curta (una o dues frases).',
//     body: [                       // 3-4 paràgrafs curts, en català
//       'Primer paràgraf.',
//       'Segon paràgraf.'
//     ],
//     photo: {
//       src: 'images/revista/n13-mercedes-w124/500e.jpg',
//       alt: 'Descripció de la foto',
//       credit: 'Foto: Autor · CC BY-SA 4.0 · Wikimedia Commons',
//       license: 'CC BY-SA 4.0',
//       url: 'https://commons.wikimedia.org/wiki/File:...'
//     },
//     sources: [                    // fonts de les dades (obligatori si hi ha xifres)
//       { label: 'Nom de la font', url: 'https://...' }
//     ]
//   }
//
// COM ES MOSTRA (assets/js/seccions.js)
//   - mercat: surt a CADA número i parla del cotxe de portada d'aquell número. Es mostra just
//     després de la portada, la Banda sonora i La llanta. Es fa servir l'entrada «mercat» amb
//     l'«issue» més alt.
//   - primer-classic («Primer clàssic») i llegendes («Llegendes»): s'alternen cada dues setmanes.
//     Sota «També en aquest número» es mostra la més recent de les dues (l'«issue» més alt;
//     si totes dues tenen el mateix número, es mostren totes dues).
//   - Un tipus sense cap entrada simplement no es mostra.
//   - Només fotos amb llicència lliure i crèdit. No t'inventis xifres: cita-les a «sources».
window.revolucionsSeccions = [
  {
    issue: 13,
    type: 'mercat',
    title: 'Quant val avui un Mercedes-Benz W124?',
    intro: 'La berlina encara és una de les portes d’entrada assequibles al món dels clàssics, però el familiar, el cupè i, sobretot, el 500 E juguen en una altra lliga.',
    body: [
      'Segons la guia de compra de Hagerty UK (desembre del 2025), una berlina W124 en ordre de marxa es pot trobar a partir d’unes 2.000 £, i doblant aquest pressupost ja es troben exemplars macos i bones unitats de sis cilindres. Les millors berlines s’acosten a les 9.000 £. Classic Car Reviews situa les berlines 200 E i 300 E en bon estat (condició 2) entre 4.000 i 7.000 £.',
      'El familiar (S124) és més buscat: Hagerty UK el situa a partir d’unes 7.000 £ en bon estat d’ús, amb els millors exemplars fins a 15.000 £. El cupè (C124) parteix d’unes 4.000 £ per a un E 220 en bon estat, i els millors poden arribar a les 20.000 £.',
      'El 500 E, amb motor V8 i només 10.479 unitats fabricades segons Hagerty UK, és el més cobejat. Les fonts, però, no coincideixen: Hagerty UK parla d’unes 60.000 £ per a un bon exemplar i fins a 100.000 £ per a un de impecable i amb pocs quilòmetres, mentre que The Classic Valuer dona una mediana de 31.055 £ en les vendes que ha registrat, i Classic Car Reviews el situa entre 18.600 i 26.600 £ en condició 2.',
      'En resum, l’estat, el quilometratge i l’historial marquen molt la diferència, i cada guia fa servir criteris propis. Els preus són en lliures esterlines i reflecteixen sobretot el mercat britànic.'
    ],
    photo: {
      src: 'images/revista/n13-mercedes-w124/500e.jpg',
      alt: 'Mercedes-Benz E 500 Limited blau fosc, vist de tres quarts davanters, exposat entre altres cotxes clàssics i visitants a la fira Techno-Classica',
      credit: 'Foto: Matti Blume · CC BY-SA 4.0 · Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Mercedes-Benz_E_500_LTD,_Techno-Classica_2018,_Essen_(IMG_9804).jpg'
    },
    sources: [
      { label: 'Hagerty UK: Buyers Guide, Mercedes W124 (30 de desembre de 2025)', url: 'https://www.hagerty.co.uk/articles/buyers-guide-mercedes-w124/' },
      { label: 'Classic Car Reviews: Mercedes-Benz W124 values', url: 'https://www.classiccarreviews.co.uk/values/mercedes-benz/w124/' },
      { label: 'The Classic Valuer: Mercedes-Benz (W124) 500 E buyer’s guide', url: 'https://www.theclassicvaluer.com/buyers-guide/mercedes-benz/w124-500-e' }
    ]
  },
  {
    issue: 13,
    type: 'llegendes',
    title: 'Bruno Sacco, l’enemic de les modes',
    intro: 'Nascut a Itàlia, va dirigir durant gairebé un quart de segle el disseny de Mercedes-Benz amb una idea fixa: que els cotxes no passessin de moda abans d’hora.',
    body: [
      'Bruno Sacco va néixer a Udine, al nord-est d’Itàlia, el 1933. El 1951, amb disset anys, va quedar fascinat pel Saló de l’Automòbil de Torí. Va estudiar al Politècnic d’aquella ciutat i va passar per la carrosseria Ghia abans d’entrar a Daimler-Benz el 1958. S’hi quedaria fins al 1999. En els primers anys va participar en projectes com el 600 i el 230 SL Pagoda, va donar forma als experimentals C111 i va intervenir en la sèrie W123, de la qual ja va dirigir el familiar, presentat el 1977.',
      'El 1975 havia substituït Friedrich Geiger al capdavant del departament d’estil. Des d’allà coordinava un gran equip de dissenyadors, com un director d’orquestra. La seva partitura es resumia en el lema que recull el comunicat oficial de Mercedes-Benz: «A Mercedes-Benz must always look like a Mercedes-Benz» (un Mercedes-Benz sempre ha de semblar un Mercedes-Benz).',
      'Per aconseguir-ho, Sacco va establir dos principis. L’homogeneïtat horitzontal feia que tots els models d’una mateixa època compartissin trets de família, del més petit al més gran, sense perdre la personalitat de cadascun. L’afinitat vertical mantenia la identitat d’una sèrie al llarg de les generacions, de manera que l’arribada d’un successor no convertís l’anterior en una relíquia.',
      'La Classe S W126, del 1979, va estrenar uns llistons protectors laterals que es van estendre a la resta de la gamma. La sèrie, que també va incloure un cupè, era de les que més enorgullien Sacco: anys després va dir que era el millor que havia fet per a Mercedes-Benz i, ja jubilat, en guardava un 560 SEC blau fosc al garatge. Després van arribar el compacte 190 (W201), que va obrir la marca a nous compradors, i el descapotable SL R129.',
      'Sacco es va jubilar el 1999 i va morir a Sindelfingen el 19 de setembre del 2024, als noranta anys. Però qualsevol que miri el W124 d’aquesta setmana encara hi trobarà la seva mà: va ser ell qui en va escollir el disseny exterior definitiu, i els llistons laterals que compartia amb el W126 i el 190 en són la signatura més discreta.'
    ],
    photo: {
      src: 'images/revolucions/seccions/llegendes-sacco.webp',
      alt: 'Mercedes-Benz 500 SEC (C126) de color blau, vist de tres quarts pel davant i estacionat sobre la gespa entre un cotxe gris i un esportiu vermell, en una trobada de vehicles.',
      credit: 'Foto: Charles, de Port Chester, Nova York · CC0 1.0 · Wikimedia Commons',
      license: 'CC0 1.0',
      url: 'https://commons.wikimedia.org/wiki/File:Mercedes-Benz_500_SEC_(C126,_1983)_(54804326606).jpg'
    },
    sources: [
      { label: 'Mercedes-Benz Media: comunicat oficial', url: 'https://media.mercedes-benz.com/en/article/134a7a16-0667-4284-9d30-1f9daec6823a' },
      { label: 'Wikipedia (EN): Bruno Sacco', url: 'https://en.wikipedia.org/wiki/Bruno_Sacco' },
      { label: 'Wikipedia (DE): Bruno Sacco', url: 'https://de.wikipedia.org/wiki/Bruno_Sacco' },
      { label: 'Wikipedia (IT): Bruno Sacco', url: 'https://it.wikipedia.org/wiki/Bruno_Sacco' },
      { label: 'Hagerty Media: Bruno Sacco’s designs', url: 'https://www.hagerty.com/media/people/bruno-saccos-designs-took-mercedes-benz-to-new-heights/' },
      { label: 'Wikipedia (EN): Mercedes-Benz W124', url: 'https://en.wikipedia.org/wiki/Mercedes-Benz_W124' },
      { label: 'Wikimedia Commons: Mercedes-Benz 500 SEC (C126, 1983)', url: 'https://commons.wikimedia.org/wiki/File:Mercedes-Benz_500_SEC_(C126,_1983)_(54804326606).jpg' }
    ]
  }
];
