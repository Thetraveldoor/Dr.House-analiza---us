export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  specialty: string;
  quotes: string[];
}

export interface Relationship {
  source: string;
  target: string;
  type: 'friend' | 'romantic' | 'colleague' | 'family' | 'rival';
  description: string;
}

export const characters: Character[] = [
  {
    id: 'house',
    name: 'Gregory House',
    role: 'Središnji čvor - Voditelj dijagnostike',
    description: "Analiziran kao 'moderni Sherlock Holmes' televizijske medicine. Njegova ovisnost o Vicodinu nije samo napor za ublažavanje fizičke boli nakon infarkta mišića noge, već ključni alat za upravljanje emocionalnom boli i mehanizam dobrovoljne socijalne izolacije. Njegov genij proizlazi iz cinizma i uvjerenja da 'svi lažu', što mu omogućuje da vidi istinu tamo gdje drugi vide samo simptome.",
    specialty: 'Infektologija i nefrologija',
    quotes: [
      "Svi lažu.",
      "Istina počinje u lažima.",
      "Nemaš ovisnost dok ne počneš gubiti stvari koje voliš. Što je kod mene bio... rad.",
      "Bol se događa. Nije bitno kako je dobiješ, nego što učiniš s njom."
    ]
  },
  {
    id: 'wilson',
    name: 'James Wilson',
    role: 'Konstanta - Voditelj onkologije',
    description: "Wilson predstavlja 'kucajuće srce' serije. On je jedina osoba koja se može istinski suprotstaviti Houseovim manipulacijama bez trajnog prekida odnosa. Njihova dinamika je simbiotska; Wilson Houseu daje ljudskost, dok House Wilsonu daje bijeg od vlastite potrebe da bude 'spašavatelj'. Ostaje uz Housea do samog kraja, žrtvujući vlastiti mir za njihovo nekonvencionalno prijateljstvo.",
    specialty: 'Onkologija',
    quotes: [
      "Ja nisam tvoja savjest. Ja sam tvoj prijatelj.",
      "Budi ono što jesi. Hladan, neosjetljiv, distanciran.",
      "Ti ne moliš za oprost, ti samo tražiš dopuštenje da ponovno zabrljaš."
    ]
  },
  {
    id: 'cuddy',
    name: 'Lisa Cuddy',
    role: 'Konstanta - Dekanica medicine',
    description: "Odnosi s Houseom definirani su kroz stalnu napetost između profesionalnog autoriteta i duboke osobne privlačnosti ('Huddy'). Veza seže do Sveučilišta u Michiganu, a kroz seriju se razvija od toleriranja Houseovih legalnih prijestupa do kompleksne romanse koja završava dramatičnim i finalnim razlazom, ostavljajući trajne ožiljke na oboma.",
    specialty: 'Endokrinologija',
    quotes: [
      "House, ti si genij, ali si i prava napast.",
      "Bolnica nije tvoj osobni laboratorij za testiranje granica zakona.",
      "Ponekad je jedini način da te kontroliram taj da te pustim da padneš."
    ]
  },
  {
    id: 'foreman',
    name: 'Eric Foreman',
    role: 'Intelektualni jednakopravnik / Dekan',
    description: "Foreman je jedini član tima koji Houseu parira intelektualnom strogošću i hladnokrvnošću. Kroz seriju se bori protiv činjenice da postaje 'drugi House', što kulminira njegovim preuzimanjem uloge Dekana medicine u 8. sezoni. On je Houseovo moralno ogledalo koje reflektira cijenu koju genij plaća za uspjeh.",
    specialty: 'Neurologija',
    quotes: [
      "Ja nisam House.",
      "Pacijent umire, a tebi je bitno tko ide na kavu.",
      "Naučio sam od najboljeg - i to je ono što me najviše plaši."
    ]
  },
  {
    id: 'chase',
    name: 'Robert Chase',
    role: 'Nasljednik - Voditelj dijagnostike',
    description: "Započeo kao 'poslušnik' iz originalnog trija (S1-3), Chase prolazi najveću transformaciju. Houseova manipulacija ga je prisilila da donosi teške moralne odluke (uključujući ubojstvo diktatora Dibale), što ga je na kraju transformiralo u Houseovog legitimnog nasljednika koji u finalu preuzima Odjel za dijagnostičku medicinu.",
    specialty: 'Intenzivna njega i kirurgija',
    quotes: [
      "Radio sam za Housea. Znam kad me netko laže.",
      "Ponekad je ispravna stvar najgora stvar koju možeš učiniti.",
      "Odjel je sada moj."
    ]
  },
  {
    id: 'cameron',
    name: 'Allison Cameron',
    role: 'Moralni kompas (Originalni trio)',
    description: "Njen odnos s Houseom bio je baziran na njenoj potrebi da ga 'popravi'. Houseova manipulacija trajno je promijenila njen moralni kompas, prisiljavajući je da prepozna tamu u sebi. Na kraju napušta bolnicu shvativši da je atmosfera Odjela toksična za njenu potragu za apsolutnim moralom.",
    specialty: 'Imunologija',
    quotes: [
      "Ljudi ne dobivaju ono što zaslužuju, nego ono što dobiju.",
      "Mislila sam da te mogu spasiti. Zapravo sam samo postala dio tvojih igara."
    ]
  },
  {
    id: 'thirteen',
    name: 'Remy Hadley (Thirteen)',
    role: 'Psihološki utjecaj (S4-S8)',
    description: "Pripadnica 'novog tima' (S4), Thirteen s Houseom dijeli mračni cinizam i fatalistički pogled na život zbog Huntingtonove bolesti. House ju je potaknuo da prihvati vlastitu smrtnost bez samosažaljenja, koristeći njenu tajnovitost kao polugu za dijagnostičke uvide.",
    specialty: 'Interna medicina',
    quotes: [
      "Svi umiremo. Neki samo imaju precizniji kalendar.",
      "Pustio si me da budem ono što jesam jer te zabavljalo gledati kako se raspadam."
    ]
  },
  {
    id: 'taub',
    name: 'Chris Taub',
    role: 'Pragmatični suradnik',
    description: "Bivši plastični kirurg koji je Houseu posružio kao primjer kako ambicija i tajne mogu uništiti osobni život. House ga je stalno podsjećao na njegove prevare, prisiljavajući ga da balansira između pragmatizma i gubitka vlastitog integriteta.",
    specialty: 'Plastična kirurgija',
    quotes: [
      "Pokušavam samo raditi svoj posao i imati život.",
      "House te ne mijenja. On samo osvjetljava dijelove tebe koje si pokušao sakriti."
    ]
  }
];

export const relationships: Relationship[] = [
  { source: 'house', target: 'wilson', type: 'friend', description: 'Simbiotska konstanta i kucajuće srce serije.' },
  { source: 'house', target: 'cuddy', type: 'romantic', description: 'Tenzija autoriteta i romantike - "Huddy" saga.' },
  { source: 'house', target: 'foreman', type: 'colleague', description: 'Intelektualni rival i moralno ogledalo.' },
  { source: 'house', target: 'chase', type: 'colleague', description: 'Odnos mentora i nasljednika odjela.' },
  { source: 'house', target: 'cameron', type: 'colleague', description: 'Pokušaj moralnog spašavanja i romantične tenzije.' },
  { source: 'house', target: 'thirteen', type: 'colleague', description: 'Zajednički fatalizam i prihvaćanje smrtnosti.' },
  { source: 'house', target: 'taub', type: 'colleague', description: 'Pragmatična suradnja uz stalno preispitivanje integriteta.' },
  { source: 'cuddy', target: 'wilson', type: 'friend', description: 'Saveznici u pokušaju obuzdavanja Houseovog kaosa.' },
  { source: 'chase', target: 'cameron', type: 'romantic', description: 'Propali brak kao žrtva rada pod Houseom.' }
];
