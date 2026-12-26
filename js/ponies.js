// Obsada kucyków z Laboratorium MLP (6 pięter: 0, -1, -2, -3, -4, -5)
// Rysownik 1:1 w stylu logo gry:
// - dokładny kształt pyszczka, oka, ucha i grzywy z logo
// - podwójne/potrójne odręczne pociągnięcia czarnym markerem
// - duże, dynamiczne białe bazgrołowe refleksy na grzywie!

const FLOORS = [
  { id: 0, code: '0', label: 'Piętro 0', name: 'Recepcja i Szkicownia' },
  { id: -1, code: '-1', label: 'Piętro -1', name: 'Skrzydło Magii' },
  { id: -2, code: '-2', label: 'Piętro -2', name: 'Skrzydło Eliksirów i Pogody' },
  { id: -3, code: '-3', label: 'Piętro -3', name: 'Skrzydło Kryształów' },
  { id: -4, code: '-4', label: 'Piętro -4', name: 'Skrzydło Dźwięku i Maszyn' },
  { id: -5, code: '-5', label: 'Piętro -5', name: 'Głębokie Gwiazdy i Tajne Projekty' }
];

const CUTIE_MARKS = {
  pencil: {
    label: 'Ołówek i Iskra',
    svg: `<g>
      <path d="M-10,8 L6,-8 L10,-4 L-6,12 L-12,13 Z" fill="#ffd54f" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M4,-6 L8,-2" stroke="#0b0b0b" stroke-width="2"/>
      <path d="M-12,13 L-9,9 L-6,12 Z" fill="#4b6ec4" stroke="#0b0b0b" stroke-width="1.6"/>
      <path d="M-9,-9 L-7,-5 L-3,-6 L-6,-3 L-5,1 L-9,-2 L-13,1 L-11,-3 L-15,-6 L-10,-5 Z" fill="#b545a8" stroke="#0b0b0b" stroke-width="1.4"/>
    </g>`
  },
  star: {
    label: 'Magiczna Gwiazda',
    svg: `<g>
      <path d="M0,-13 L3.5,-4 L13,-4 L5.5,2 L8.5,11 L0,6 L-8.5,11 L-5.5,2 L-13,-4 L-3.5,-4 Z" fill="#f06292" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="3" fill="#fff59d" stroke="#0b0b0b" stroke-width="1.5"/>
    </g>`
  },
  flask: {
    label: 'Kolba Eliksiru',
    svg: `<g>
      <path d="M-4,-12 L4,-12 L4,-5 L11,9 C12,11 10,13 8,13 L-8,13 C-10,13 -12,11 -11,9 L-4,-5 Z" fill="#ffffff" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-7,3 L7,3 L10,10 C10,11 9,12 8,12 L-8,12 C-9,12 -10,11 -10,10 Z" fill="#4dd0e1" stroke="#0b0b0b" stroke-width="1.6"/>
      <circle cx="-2" cy="8" r="1.8" fill="#fff"/>
      <circle cx="3" cy="6" r="1.4" fill="#fff"/>
    </g>`
  },
  bolt: {
    label: 'Tęczowy Piorun',
    svg: `<g>
      <path d="M2,-13 L-9,1 L-1,1 L-4,13 L9,-2 L1,-2 Z" fill="#ffd54f" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-3,-2 L3,-2" stroke="#e53935" stroke-width="2.2"/>
      <path d="M-4,2 L2,2" stroke="#29b6f6" stroke-width="2.2"/>
    </g>`
  },
  crystal: {
    label: 'Kryształ Słońca',
    svg: `<g>
      <polygon points="0,-14 10,-3 0,14 -10,-3" fill="#ffca28" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <polyline points="-10,-3 0,0 10,-3" fill="none" stroke="#0b0b0b" stroke-width="1.6"/>
      <line x1="0" y1="-14" x2="0" y2="14" stroke="#0b0b0b" stroke-width="1.5"/>
    </g>`
  },
  heart: {
    label: 'Kryształowe Serce',
    svg: `<g>
      <path d="M0,11 C-12,3 -14,-7 -7,-11 C-3,-13 0,-9 0,-6 C0,-9 3,-13 7,-11 C14,-7 12,3 0,11 Z" fill="#ec407a" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-4,-5 C-5,-7 -2,-8 -1,-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>`
  },
  gear: {
    label: 'Złota Zębatka',
    svg: `<g>
      <circle cx="0" cy="0" r="8" fill="#ffb74d" stroke="#0b0b0b" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="3.2" fill="#fff" stroke="#0b0b0b" stroke-width="1.8"/>
      <path d="M0,-12 L0,-8 M0,8 L0,12 M-12,0 L-8,0 M8,0 L12,0 M-8.5,-8.5 L-5.5,-5.5 M5.5,5.5 L8.5,8.5 M8.5,-8.5 L5.5,-5.5 M-5.5,5.5 L-8.5,8.5" stroke="#0b0b0b" stroke-width="3" stroke-linecap="round"/>
    </g>`
  },
  moon: {
    label: 'Srebrny Księżyc',
    svg: `<g>
      <path d="M5,-12 C-6,-11 -12,-1 -8,8 C-4,15 7,15 11,8 C3,11 -3,5 -2,-2 C-1,-7 2,-10 5,-12 Z" fill="#90caf9" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="6" cy="-2" r="2" fill="#fff59d" stroke="#0b0b0b" stroke-width="1.2"/>
    </g>`
  },
  butterfly: {
    label: 'Błękitny Motyl',
    svg: `<g>
      <path d="M0,-2 C-7,-12 -14,-6 -10,2 C-13,7 -6,12 0,4 Z" fill="#f48fb1" stroke="#0b0b0b" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0,-2 C7,-12 14,-6 10,2 C13,7 6,12 0,4 Z" fill="#f48fb1" stroke="#0b0b0b" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="0" cy="1" rx="2" ry="7" fill="#5c6bc0" stroke="#0b0b0b" stroke-width="1.4"/>
    </g>`
  },
  diamond: {
    label: 'Trzy Diamenty',
    svg: `<g>
      <polygon points="0,-13 7,-4 0,5 -7,-4" fill="#4fc3f7" stroke="#0b0b0b" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="-8,1 -3,7 -8,13 -13,7" fill="#81d4fa" stroke="#0b0b0b" stroke-width="1.6" stroke-linejoin="round"/>
      <polygon points="8,1 13,7 8,13 3,7" fill="#81d4fa" stroke="#0b0b0b" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`
  },
  comet: {
    label: 'Różowa Kometa',
    svg: `<g>
      <path d="M-12,10 C-6,2 0,-3 7,-7" stroke="#ce93d8" stroke-width="4" stroke-linecap="round"/>
      <path d="M7,-12 L9,-7 L14,-7 L10,-4 L11,1 L7,-2 L3,1 L4,-4 L0,-7 L5,-7 Z" fill="#ffeb3b" stroke="#0b0b0b" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`
  },
  leaf: {
    label: 'Złoty Listek',
    svg: `<g>
      <path d="M-9,10 C-10,-4 0,-12 11,-11 C11,1 3,11 -9,10 Z" fill="#81c784" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-10,11 L7,-6" stroke="#0b0b0b" stroke-width="1.8" stroke-linecap="round"/>
    </g>`
  }
};

// 12 kucyków — po 2 na każde z 6 pięter (0, -1, -2, -3, -4, -5)
const PONY_ROSTER = [
  // PIĘTRO 0
  {
    id: 'blue_sketch',
    name: 'Blue Sketch',
    typoNames: ['Bloo Sketch', 'Blue Sketsch', 'Blue Sketh'],
    idCode: 'LAB-001',
    fakeIdCodes: ['LAB-009', 'LAB-010', 'EXP-001'],
    floor: 0,
    sector: 'Piętro 0 — Recepcja i Szkicownia',
    species: 'Pegaz',
    hasHorn: false,
    hasWings: true,
    maneStyle: 'logo',
    coat: '#cfd2d8',
    maneMain: '#50545b',
    maneStreak: '#4c70c4',
    innerEar: '#ab439c',
    eyeColor: '#eb9eb3',
    eyeTint: '#f7d5d5',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'pencil',
    coatLabel: 'Jasnoszara',
    maneLabel: 'Ciemnoszara z niebieskim pasmem',
    eyeLabel: 'Bladoróżowe',
    note: 'Kucyk z logo! Fioletowe wnętrze ucha i kolczyki. Rysuje na Piętrze 0.',
    funFact: 'Zawsze nosi za uchem zapasowy ołówek i uwielbia zielone kredki!',
    normalGreetings: [
      'Hej! Skończyłam szkicować projekty na Piętrze 0. Mogę wyjść?',
      'Uff, ale dzisiaj było rysowania! Proszę, oto moja karta ID.',
      'Czas do domu! Wszystkie notatki w Szkicowni już zamknięte.'
    ],
    workAnswers: [
      'Rysowałam nowe schematy bezpieczeństwa na Piętrze 0.',
      'Sprawdzałam szkice kryształów na tablicy w Szkicowni (Piętro 0).'
    ],
    pokeLines: [
      'Hehe, nie pukaj w szybkę, bo zaraz narysuję Ci śmieszne wąsy!',
      'O, cześć! Sprawdzasz, czy moje kolczyki są prawdziwe?'
    ]
  },
  {
    id: 'clover_bloom',
    name: 'Clover Bloom',
    typoNames: ['Klover Bloom', 'Clover Blum', 'Clover Blom'],
    idCode: 'LAB-002',
    fakeIdCodes: ['LAB-020', 'LAB-022', 'LAB-902'],
    floor: 0,
    sector: 'Piętro 0 — Recepcja i Szkicownia',
    species: 'Pegaz',
    hasHorn: false,
    hasWings: true,
    maneStyle: 'wavy',
    coat: '#f2e6b1',
    maneMain: '#db6590',
    maneStreak: '#f0be43',
    innerEar: '#d6a95e',
    eyeColor: '#36b5a5',
    eyeTint: '#d6f5ef',
    accessory: 'bow',
    accessoryLabel: 'Różowa kokardka',
    freckles: true,
    cutieMark: 'butterfly',
    coatLabel: 'Kremowo-żółta',
    maneLabel: 'Różowa ze złotym pasmem',
    eyeLabel: 'Turkusowe',
    note: 'Pegaz z kokardką i piegami. Opiekuje się roślinami na Piętrze 0.',
    funFact: 'Jej kwiatki w recepcji potrafią nucić melodię, gdy dostaną wody!',
    normalGreetings: [
      'Cześć! Podlałam wszystkie magiczne kwiatki na Piętrze 0. Wypuścisz mnie?',
      'Dzień dobry! Kończę dyżur w recepcji, mogę już wracać?',
      'Motylki już śpią w oranżerii na Piętrze 0! Mogę wyjść?'
    ],
    workAnswers: [
      'Pielęgnowałam roślinki i wpisywałam gości na Piętrze 0.',
      'Układałam dokumenty w recepcji na Piętrze 0.'
    ],
    pokeLines: [
      'Hihi, łaskocze! Uważaj na moją kokardkę!',
      'A psik! Ktoś zostawił pyłek kwiatowy na szybie!'
    ]
  },

  // PIĘTRO -1
  {
    id: 'twilight_spark',
    name: 'Twilight Spark',
    typoNames: ['Twilajt Spark', 'Twilight Spork', 'Twylight Spark'],
    idCode: 'LAB-104',
    fakeIdCodes: ['LAB-140', 'LAB-108', 'LAB-904'],
    floor: -1,
    sector: 'Piętro -1 — Skrzydło Magii',
    species: 'Jednorożec',
    hasHorn: true,
    hasWings: false,
    maneStyle: 'straight',
    coat: '#cda8e3',
    maneMain: '#2d3566',
    maneStreak: '#cf428d',
    innerEar: '#ad7ccc',
    eyeColor: '#8854c0',
    eyeTint: '#e7d6fa',
    accessory: 'glasses',
    accessoryLabel: 'Okulary ochronne',
    freckles: false,
    cutieMark: 'star',
    coatLabel: 'Lawendowa',
    maneLabel: 'Granatowa z różowym pasmem',
    eyeLabel: 'Fioletowe',
    note: 'Jednorożec w okularach z równą grzywką. Pracuje w Skrzydle Magii (-1).',
    funFact: 'Układa listy kontrolne do swoich list kontrolnych. Ma ich już 47!',
    normalGreetings: [
      'Dobry wieczór! Skończyłam katalogować zaklęcia na Piętrze -1.',
      'Wszystkie pomiary magiczne zapisane! Poproszę o otwarcie wyjścia.',
      'Zmiana zakończona co do sekundy. Sprawdzisz moją kartę ID?'
    ],
    workAnswers: [
      'Układałam raporty z badań magicznych na Piętrze -1.',
      'Testowałam zaklęcia ochronne w Skrzydle Magii (Piętro -1).'
    ],
    pokeLines: [
      'Hej! Zostawiasz odciski na mojej ulubionej szybie obserwacyjnej!',
      'Tak, tak, okulary wypolerowane i róg na miejscu!'
    ]
  },
  {
    id: 'velvet_charm',
    name: 'Velvet Charm',
    typoNames: ['Welwet Charm', 'Velvet Czarm', 'Velvet Chram'],
    idCode: 'LAB-109',
    fakeIdCodes: ['LAB-190', 'LAB-106', 'LAB-119'],
    floor: -1,
    sector: 'Piętro -1 — Skrzydło Magii',
    species: 'Jednorożec',
    hasHorn: true,
    hasWings: false,
    maneStyle: 'curly',
    coat: '#e6c9e8',
    maneMain: '#703a91',
    maneStreak: '#58c2b6',
    innerEar: '#c793c9',
    eyeColor: '#4c6ef5',
    eyeTint: '#d7dff7',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'comet',
    coatLabel: 'Pastelowo-liliowa',
    maneLabel: 'Fioletowa z miętowym pasmem',
    eyeLabel: 'Chabrowe',
    note: 'Jednorożec z kręconą grzywą i kolczykami. Bada iskry na Piętrze -1.',
    funFact: 'Potrafi zaparzyć herbatkę malinową jedną małą iskrą z rogu!',
    normalGreetings: [
      'Hej! Zgasiłam wszystkie magiczne lampiony na Piętrze -1!',
      'Czas na herbatkę w domu! Sprawdzisz moje dokumenty?',
      'Wszystkie księgi zaklęć na Piętrze -1 stoją równo na półkach!'
    ],
    workAnswers: [
      'Sprawdzałam magiczne iskry w komorze zaklęć na Piętrze -1.',
      'Notowałam wyniki doświadczeń z runami na Piętrze -1.'
    ],
    pokeLines: [
      'Puk, puk! Podziwiasz moją nową fryzurę?',
      'Spokojnie, dzisiaj żadna iskierka nie uciekła!'
    ]
  },

  // PIĘTRO -2
  {
    id: 'minty_potion',
    name: 'Minty Potion',
    typoNames: ['Minty Poszyn', 'Minti Potion', 'Minty Potyon'],
    idCode: 'LAB-209',
    fakeIdCodes: ['LAB-290', 'LAB-206', 'LAB-219'],
    floor: -2,
    sector: 'Piętro -2 — Skrzydło Eliksirów i Pogody',
    species: 'Kucyk Ziemny',
    hasHorn: false,
    hasWings: false,
    maneStyle: 'wavy',
    coat: '#a1dec3',
    maneMain: '#257d76',
    maneStreak: '#e4f2ee',
    innerEar: '#6fb599',
    eyeColor: '#e5a93c',
    eyeTint: '#faecc8',
    accessory: 'bow',
    accessoryLabel: 'Różowa kokardka',
    freckles: false,
    cutieMark: 'flask',
    coatLabel: 'Miętowa',
    maneLabel: 'Turkusowa z białym pasmem',
    eyeLabel: 'Złote',
    note: 'Nosi różową kokardkę. Miesza pachnące eliksiry na Piętrze -2.',
    funFact: 'Kiedyś przypadkiem zrobiła eliksir, po którym bąbelki pachniały watą cukrową!',
    normalGreetings: [
      'Cześć! Eliksiry bąbelkowe zakręcone w słoiczkach na Piętrze -2. Wypuścisz mnie?',
      'Pachnę dzisiaj miętą i maliną! Kończę już zmianę na Piętrze -2.',
      'Hej strażniku! Pora na kolację!'
    ],
    workAnswers: [
      'Mieszałam bezbarwny eliksir tęczowy na Piętrze -2.',
      'Myłam szklane kolby i etykietowałam fiolki na Piętrze -2.'
    ],
    pokeLines: [
      'Bul-bul! Nie, spokojnie, to tylko mój brzuch burczy na kolację!',
      'Czujesz ten zapach mięty? To mój nowy szampon eliksirowy!'
    ]
  },
  {
    id: 'cloud_dash',
    name: 'Cloud Dash',
    typoNames: ['Klaud Dash', 'Cloud Desh', 'Cloud Dasz'],
    idCode: 'LAB-212',
    fakeIdCodes: ['LAB-221', 'LAB-218', 'LAB-202'],
    floor: -2,
    sector: 'Piętro -2 — Skrzydło Eliksirów i Pogody',
    species: 'Pegaz',
    hasHorn: false,
    hasWings: true,
    maneStyle: 'spiky',
    coat: '#8ec9e8',
    maneMain: '#2f67ba',
    maneStreak: '#f0be37',
    innerEar: '#64a7cc',
    eyeColor: '#d9486b',
    eyeTint: '#fad4df',
    accessory: 'goggles',
    accessoryLabel: 'Gogle lotnicze',
    freckles: false,
    cutieMark: 'bolt',
    coatLabel: 'Błękitna',
    maneLabel: 'Niebieska z żółtym pasmem (nastroszona)',
    eyeLabel: 'Malinowe',
    note: 'Pegaz z nastroszoną grzywą i goglami. Testuje chmurki na Piętrze -2.',
    funFact: 'Potrafi przelecieć korytarz Piętra -2 w 3,4 sekundy (rekord labu)!',
    normalGreetings: [
      'Hejka! Tunel pogodowy na Piętrze -2 wyłączony, lecę na dwór!',
      'Ale dzisiaj wiało w Skrzydle Pogody! Otwieraj śluzę, proszę!',
      'Szybka kontrola i znikam w chmurach!'
    ],
    workAnswers: [
      'Sprawdzałam prędkość wiatru i gęstość chmur na Piętrze -2.',
      'Łapałam uciekające chmurki deszczowe na Piętrze -2.'
    ],
    pokeLines: [
      'Fiuuu! Za wolno, strażniku — jestem szybsza niż wiatr!',
      'Gogle są? Są! Skrzydła są? Są! To lecimy!'
    ]
  },

  // PIĘTRO -3
  {
    id: 'sunny_crystal',
    name: 'Sunny Crystal',
    typoNames: ['Sanny Crystal', 'Sunny Krystal', 'Sunny Cristl'],
    idCode: 'LAB-318',
    fakeIdCodes: ['LAB-381', 'LAB-313', 'LAB-308'],
    floor: -3,
    sector: 'Piętro -3 — Skrzydło Kryształów',
    species: 'Jednorożec',
    hasHorn: true,
    hasWings: false,
    maneStyle: 'logo',
    coat: '#f2d683',
    maneMain: '#d96e30',
    maneStreak: '#de5787',
    innerEar: '#dba951',
    eyeColor: '#4caf50',
    eyeTint: '#d8f5d8',
    accessory: 'none',
    accessoryLabel: 'Piegi na pyszczku',
    freckles: true,
    cutieMark: 'crystal',
    coatLabel: 'Słonecznie żółta',
    maneLabel: 'Pomarańczowa z różowym pasmem',
    eyeLabel: 'Zielone',
    note: 'Jednorożec z piegami, bez dodatków na głowie. Poleruje kryształy na Piętrze -3.',
    funFact: 'Jej kryształy robią najpiękniejsze tęcze na ścianach korytarza!',
    normalGreetings: [
      'Dzień dobry! Kryształy na Piętrze -3 świecą jak nowe, mogę wracać.',
      'Wszystkie lampki w Skrzydle Kryształów wyłączone!',
      'Hej! Skończyłam polerowanie pryzmatów na Piętrze -3, wypuścisz mnie?'
    ],
    workAnswers: [
      'Polerowałam kryształy słoneczne na Piętrze -3.',
      'Sprawdzałam, czy pryzmaty dobrze odbijają światło na Piętrze -3.'
    ],
    pokeLines: [
      'Błysk! Świecę dziś mocniej niż lampka nad wyjściem!',
      'Liczysz moje piegi? Mam dokładnie trzy na każdym policzku!'
    ]
  },
  {
    id: 'pearl_gem',
    name: 'Pearl Gem',
    typoNames: ['Perl Gem', 'Pearl Dżem', 'Peral Gem'],
    idCode: 'LAB-325',
    fakeIdCodes: ['LAB-352', 'LAB-329', 'LAB-305'],
    floor: -3,
    sector: 'Piętro -3 — Skrzydło Kryształów',
    species: 'Jednorożec',
    hasHorn: true,
    hasWings: false,
    maneStyle: 'curly',
    coat: '#eceef5',
    maneMain: '#563980',
    maneStreak: '#9c6ec9',
    innerEar: '#d4bad9',
    eyeColor: '#357abd',
    eyeTint: '#d4ebfa',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'diamond',
    coatLabel: 'Śnieżnobiała',
    maneLabel: 'Fioletowa z lawendowym pasmem (kręcona)',
    eyeLabel: 'Szafirowe',
    note: 'Elegancki jednorożec z kręconą grzywą i kolczykami na Piętrze -3.',
    funFact: 'Twierdzi, że fartuch laboratoryjny też może być najmodniejszym strojem w Equestrii!',
    normalGreetings: [
      'Ach, jaka pracowita zmiana na Piętrze -3! Czy mogę już wyjść?',
      'Wszystkie diamenty ułożone w gablotach! Sprawdzisz moje papiery?',
      'Dobry wieczór! Pora wrócić do pracowni w miasteczku.'
    ],
    workAnswers: [
      'Sortowałam błękitne diamenty pod lupą na Piętrze -3.',
      'Sprawdzałam blask kryształów w gablotach na Piętrze -3.'
    ],
    pokeLines: [
      'Och! Proszę nie pognieść mojego eleganckiego fartucha!',
      'Czy mój lok wygląda idealnie? Zawsze wygląda idealnie!'
    ]
  },

  // PIĘTRO -4
  {
    id: 'berry_prism',
    name: 'Berry Prism',
    typoNames: ['Bery Prism', 'Berry Prizm', 'Barri Prism'],
    idCode: 'LAB-423',
    fakeIdCodes: ['LAB-432', 'LAB-429', 'LAB-403'],
    floor: -4,
    sector: 'Piętro -4 — Skrzydło Dźwięku i Maszyn',
    species: 'Pegaz',
    hasHorn: false,
    hasWings: true,
    maneStyle: 'wavy',
    coat: '#ebb4cc',
    maneMain: '#62398f',
    maneStreak: '#d95290',
    innerEar: '#cc80a2',
    eyeColor: '#26a69a',
    eyeTint: '#d1f2ee',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'heart',
    coatLabel: 'Jasnoróżowa',
    maneLabel: 'Fioletowa z malinowym pasmem',
    eyeLabel: 'Turkusowe',
    note: 'Pegaz z kolczykami. Nagrywa magiczne melodie na Piętrze -4.',
    funFact: 'To ona skomponowała dzwonek telefonu w Twojej budce strażnika!',
    normalGreetings: [
      'Hej, hej! Wyłączyłam wzmacniacze na Piętrze -4, czas na przerwę!',
      'Dzisiaj kryształy grały najładniejszą melodię na Piętrze -4!',
      'Kończę zmianę! Sprawdzisz moje dokumenty przy wyjściu?'
    ],
    workAnswers: [
      'Nagrywałam magiczne dzwonki w komorze dźwięku na Piętrze -4.',
      'Stroiłam echo i mikrofony na Piętrze -4.'
    ],
    pokeLines: [
      'Ding-dong! Zrobiłeś(aś) ze mnie dzwonek muzyczny!',
      'La-la-la! Dobry rytm ma ta Twoja szyba!'
    ]
  },
  {
    id: 'cocoa_gear',
    name: 'Cocoa Gear',
    typoNames: ['Kokoa Gear', 'Cocoa Geer', 'Cocao Gear'],
    idCode: 'LAB-431',
    fakeIdCodes: ['LAB-413', 'LAB-437', 'LAB-401'],
    floor: -4,
    sector: 'Piętro -4 — Skrzydło Dźwięku i Maszyn',
    species: 'Kucyk Ziemny',
    hasHorn: false,
    hasWings: false,
    maneStyle: 'spiky',
    coat: '#d6ad87',
    maneMain: '#543525',
    maneStreak: '#ebd7b5',
    innerEar: '#b3865f',
    eyeColor: '#3f7de0',
    eyeTint: '#d4e4fa',
    accessory: 'glasses',
    accessoryLabel: 'Okulary i piegi',
    freckles: true,
    cutieMark: 'gear',
    coatLabel: 'Karmelowa',
    maneLabel: 'Czekoladowa z kremowym pasmem',
    eyeLabel: 'Niebieskie',
    note: 'Kucyk Ziemny z okularami i piegami. Naprawia roboty na Piętrze -4.',
    funFact: 'Zbudował małego robocika, który robi gorące kakao z piankami!',
    normalGreetings: [
      'Cześć! Wszystkie zębatki na Piętrze -4 naoliwione, pora do domu.',
      'Robociki poszły spać do ładowarek na Piętrze -4. Mogę wyjść?',
      'Hej strażniku, kończę pracę w warsztacie!'
    ],
    workAnswers: [
      'Dokręcałem śrubki w małych robotach sprzątających na Piętrze -4.',
      'Testowałem taśmociąg na próbki na Piętrze -4.'
    ],
    pokeLines: [
      'Stuk-puk! Roleta dobrze nasmarowana? Jakby co, mam klucz francuski!',
      'Hehe, nie jestem robotem — sprawdź moje piegi!'
    ]
  },

  // PIĘTRO -5
  {
    id: 'luna_mist',
    name: 'Luna Mist',
    typoNames: ['Luna Myst', 'Loona Mist', 'Luna Misst'],
    idCode: 'LAB-545',
    fakeIdCodes: ['LAB-554', 'LAB-549', 'LAB-505'],
    floor: -5,
    sector: 'Piętro -5 — Głębokie Gwiazdy i Tajne Projekty',
    species: 'Jednorożec',
    hasHorn: true,
    hasWings: false,
    maneStyle: 'curly',
    coat: '#b1c2e8',
    maneMain: '#263466',
    maneStreak: '#70b7eb',
    innerEar: '#849cd4',
    eyeColor: '#8d7ad6',
    eyeTint: '#e2dbf7',
    accessory: 'bow',
    accessoryLabel: 'Różowa kokardka',
    freckles: false,
    cutieMark: 'moon',
    coatLabel: 'Chłodnobłękitna',
    maneLabel: 'Indygo z jasnobłękitnym pasmem',
    eyeLabel: 'Srebrnofioletowe',
    note: 'Jednorożec z kokardką. Pracuje w tajnej sali gwiazd na Piętrze -5.',
    funFact: 'Zna na pamięć wszystkie 88 gwiazdozbiorów i lubi śpiewać kołysanki kometom!',
    normalGreetings: [
      'Dobry wieczór. Projektor gwiazd na Piętrze -5 wyłączony, mogę wyjść?',
      'Skończyłam mapę gwiazdozbiorów na Piętrze -5!',
      'Winda z Piętra -5 jedzie tak długo... Poproszę o otwarcie wyjścia.'
    ],
    workAnswers: [
      'Rysowałam mapę nowych gwiazdozbiorów na Piętrze -5.',
      'Kalibrowałam magiczny teleskop na Piętrze -5.'
    ],
    pokeLines: [
      'Ojej, wiatr z kosmosu? Nie, to tylko Ty pukasz w szybkę!',
      'Na Piętrze -5 było dziś cicho... chyba aż ZA cicho!'
    ]
  },
  {
    id: 'moss_spark',
    name: 'Moss Spark',
    typoNames: ['Mos Spark', 'Moss Spork', 'Moss Szpark'],
    idCode: 'LAB-558',
    fakeIdCodes: ['LAB-585', 'LAB-552', 'LAB-508'],
    floor: -5,
    sector: 'Piętro -5 — Głębokie Gwiazdy i Tajne Projekty',
    species: 'Pegaz',
    hasHorn: false,
    hasWings: true,
    maneStyle: 'straight',
    coat: '#bddda0',
    maneMain: '#2d663d',
    maneStreak: '#99e6c4',
    innerEar: '#8dbf6b',
    eyeColor: '#e69517',
    eyeTint: '#fae8c3',
    accessory: 'goggles',
    accessoryLabel: 'Gogle lotnicze',
    freckles: true,
    cutieMark: 'leaf',
    coatLabel: 'Jasnozielona',
    maneLabel: 'Ciemnozielona z miętowym pasmem',
    eyeLabel: 'Bursztynowe',
    note: 'Pegaz w goglach z piegami. Bada świecący mech na Piętrze -5.',
    funFact: 'Jego świecący mech zastępuje latarkę, gdy na Piętrze -5 mignie prąd!',
    normalGreetings: [
      'Hej! Świecący mech na Piętrze -5 bezpiecznie w słoikach. Wypuścisz mnie?',
      'Uff, ale głęboko to Piętro -5! Czas złapać trochę świeżego powietrza!',
      'Wszystkie próbki na Piętrze -5 opisane! Mogę już wyjść?'
    ],
    workAnswers: [
      'Badałem świecące liście i mech w tajnej szklarni na Piętrze -5.',
      'Sprawdzałem wilgotność w kapsułach roślinnych na Piętrze -5.'
    ],
    pokeLines: [
      'Hej! Nie strasz mojego mchu w kieszeni, bo zaświeci na różowo!',
      'Wszystko pod kontrolą — gogle na czole, skrzydła gotowe!'
    ]
  }
];

const WEIRD_GREETINGS = [
  'CZEŚĆ WSPÓŁ-KUCYKU. LUBIĘ ODDYCHAĆ POWIETRZEM I JEŚĆ SIANO. OTWÓRZ WYJŚCIE.',
  'Bzzz— to znaczy ihaha! Wszystko jest w 1000% normalne! Wypuść mnie szybko!',
  'Hej, nie patrz tak na mnie... po prostu wypiłem za dużo zielonego soku! Otwieraj!',
  'Jestem bardzo prawdziwym kucykiem z... eee... pokoju numer... TAK! Wypuść mnie!',
  'Dzień dobry! Przyniosłem świecącą babeczkę... to znaczy nic! Po prostu otwórz śluzę!',
  'Szybciutko, proszę! Moja... yyy... normalna kucykowa mama czeka w normalnym domu!'
];

const WEIRD_WORK_ANSWERS = [
  'Robiłem bardzo kucykowe rzeczy! Na przykład... stałem i mrugałem oczami! Bzzz!',
  'Mieszałem powietrze w słoiku na piętrze... yyy... na tym najbardziej kucykowym!',
  'Nie pamiętam co robiłem, ale na pewno NIE byłem w wielkiej probówce! Haha!',
  'Ssss— znaczy, pisałem raporty kopytkiem! Bardzo ładnie, naprawdę!',
  'Głaskałem... yyy... zębatki? I jadłem pyszny, chrupiący... kamień! Znaczy jabłko!'
];

const ALREADY_LEFT_ANSWERS = [
  'Eee... wróciłem po zapomnianą kanapkę z chmurką! Na pewno mnie wcześniej nie widziałeś(aś)!',
  'Że niby już dziś wyszedłem? Niemożliwe! To na pewno był mój bliźniak z innego piętra... haha!',
  'Ojej, zapomniałem wyłączyć żelazko do grzywy! Szybko, wypuść mnie jeszcze raz!'
];

const REFUSE_ID_LINES = [
  'Karta ID? Eee... zjadłem ją przypadkiem na drugie śniadanie! Wypuść mnie bez niej!',
  'Nie dam Ci karty ID! Prawdziwi kumple sobie ufają, otwieraj śluzę!',
  'Zgubiłem przepustkę w... innym wymiarze! Ale obiecuję, że jestem prawdziwym kucykiem!',
  'Karta ID? A co to takiego? Haha... chyba została w mojej probówce— znaczy w szafce!'
];

const WEIRD_POKE_LINES = [
  'BZZZT! NIE DOTYKAJ MOJEJ PRZEBRANKI— to znaczy grzywy!',
  'Pssst! Przestań pukać, bo mi się ucho odklei! Haha, żartowałem... chyba!',
  'Wrr— znaczy ihaha! Bardzo śmieszne, a teraz OTWÓRZ ŚLUZĘ!',
  'Kap! Ojej, kropla ciemnego atramentu z Czarnej Łzy spadła mi z nosa... nie patrz!'
];

const SUPER_BOSS_GREETINGS = [
  'Hehe... Piętro -5 nie potrafiło mnie zatrzymać! Myślisz, że Twoja roleta powstrzyma Czarną Łzę, Strażniku?',
  'BZZZT! Kryształowa kapsuła pękła i czas rozlać magiczny atrament po całym laboratorium! Otwieraj!',
  'Jestem Super-Eksperymentem Czarnej Łzy! Zobaczysz, co zostanie na Twojej szybie, jeśli mnie wpuścisz!'
];

const ESCAPE_MISHAPS = [
  'Uciekinier przedostał się dalej i zaraził inne kucyki na swoim piętrze magiczną „Czarną Łzą”! Na szybie zostały plamy ciemnego atramentu…',
  'Rozlał po korytarzu krople „Czarnej Łzy” i zaraził inne kucyki na swoim piętrze! Ekipa musi teraz rozdać eliksir oczyszczający…',
  'Wymknął się ze śluzy i zaraził inne kucyki na swoim piętrze tajemniczą „Czarną Łzą”! Zostawił po sobie ciemne ślady atramentu!',
  'Uciekł przez wyjście awaryjne i rozniósł „Czarną Łzę” wśród kucyków ze swojego piętra! Ciemny atrament chlapnął aż na Twoje okienko!'
];

const EXPERIMENT_QUIRKS = [
  'no_id_card',
  'weird_behavior',
  'magic_ooze',
  'weird_eyes',
  'wrong_eye_color',
  'wrong_coat_color',
  'wrong_story_floor',
  'missing_freckles',
  'wrong_mane',
  'wrong_species',
  'missing_accessory',
  'typo_name',
  'wrong_id',
  'wrong_floor',
  'fake_stamp',
  'wrong_cutie_mark',
  'glitched_photo',
  'still_in_lab'
];

// 5 wyrazistych, warstwowych fryzur MLP — każda z własnym kształtem kosmyków i wstęgą pasemka!
function getExactLogoMane(style, maneMain, maneStreak) {
  switch (style) {
    case 'straight': // Jedwabista, prosta grzywa MLP (jak u Twilight Sparkle!)
      return {
        back: `
          <path d="M156,82 C192,90 212,138 206,232 L182,226 L168,238 L148,208 C144,166 146,116 156,82 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Płynna wstęga pasemka od nasady aż po sam koniec -->
          <path d="M174,90 C196,120 202,174 192,230 L174,226 C182,176 178,128 164,94 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M188,124 C196,158 196,192 188,220" fill="none" stroke="#ffffff" stroke-width="2.8" opacity="0.48" stroke-linecap="round"/>
        `,
        front: `
          <!-- Prosta, ścięta grzywka z wycięciem i kosmykiem przy skroni -->
          <path d="M72,100 C66,64 92,38 134,40 C162,42 174,62 170,88 L158,112 L148,96 L132,100 L124,88 L112,99 L92,98 L72,100 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Ukośna, lśniąca wstęga pasemka przez grzywkę -->
          <path d="M112,40 C128,40 144,46 152,60 L138,99 L124,88 L116,96 L104,58 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M88,54 C110,46 134,48 150,58" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.56" stroke-linecap="round"/>
          <path d="M98,66 C114,62 128,63 140,68" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.4" stroke-linecap="round"/>
        `
      };

    case 'spiky': // Dynamiczna, sportowa, wielowarstwowa grzywa pegaza (jak u Rainbow Dash!)
      return {
        back: `
          <path d="M156,84 L216,104 L190,126 L224,154 L188,174 L212,218 L172,202 L152,218 L148,150 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M168,100 L206,118 L182,144 L204,178 L168,186 L156,142 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M174,114 L196,122 M176,154 L196,164" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.48" stroke-linecap="round"/>
        `,
        front: `
          <!-- Ostre, dynamiczne kosmyki zaczesane do przodu i w górę -->
          <path d="M56,104 L34,80 L68,66 L54,42 L94,42 L116,20 L142,40 L176,48 L158,72 L172,94 L148,104 L134,88 L114,102 L98,90 L76,106 L72,94 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Sportowe pasemko biegnące przez środek kolców -->
          <path d="M96,42 L118,24 L138,42 L156,74 L134,88 L114,100 L98,88 L76,82 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M92,50 L118,34 L140,50" fill="none" stroke="#ffffff" stroke-width="3.2" opacity="0.56" stroke-linecap="round"/>
        `
      };

    case 'curly': // Elegancka, bujna grzywa z wielkim zawiniętym lokiem (jak u Rarity!)
      return {
        back: `
          <path d="M154,84 C202,86 226,126 206,162 C226,188 206,236 164,232 C142,228 136,202 148,182 C140,152 144,114 154,84 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M168,104 C200,116 206,154 184,174 C202,192 192,222 164,218 C154,194 158,142 168,104 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Zawinięte spiralki na końcach loków -->
          <path d="M178,148 C194,156 192,174 174,176 C166,176 164,168 170,165" fill="none" stroke="#080808" stroke-width="2.4" opacity="0.55" stroke-linecap="round"/>
          <path d="M174,192 C190,198 188,216 168,214 C160,213 158,204 166,201" fill="none" stroke="#080808" stroke-width="2.4" opacity="0.55" stroke-linecap="round"/>
          <path d="M188,120 C198,132 198,146 192,156" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.48" stroke-linecap="round"/>
        `,
        front: `
          <!-- Wielki, elegancki, podniesiony lok nad czołem + zwinięty loczek przy policzku -->
          <path d="M62,102 C36,78 48,34 94,26 C136,18 176,38 176,76 C176,94 158,106 138,98 C122,104 94,102 62,102 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M58,82 C62,48 96,34 134,40 C158,44 168,62 158,80 C142,66 112,62 84,74 C72,78 64,84 58,82 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M78,44 C104,34 134,36 154,50" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.56" stroke-linecap="round"/>
          <!-- Zawinięty lok boczny -->
          <path d="M132,76 C152,62 174,74 168,98 C162,116 138,118 128,102 C122,94 124,84 132,76 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M140,84 C154,80 158,96 146,104 C138,108 132,100 137,93 C140,89 146,91 144,96" fill="none" stroke="#080808" stroke-width="2.2" opacity="0.6" stroke-linecap="round"/>
        `
      };

    case 'wavy': // Długa, miękka, kaskadowa grzywa falowana (jak u Fluttershy!)
      return {
        back: `
          <path d="M156,82 C200,96 222,136 206,172 C220,198 206,232 174,238 C152,240 142,210 146,178 C142,144 146,108 156,82 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M168,104 C198,124 202,172 178,224 C158,208 154,166 168,104 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M182,126 C194,142 194,162 186,178" fill="none" stroke="#ffffff" stroke-width="2.8" opacity="0.5" stroke-linecap="round"/>
        `,
        front: `
          <!-- Miękka, długa fala opadająca z boku twarzy -->
          <path d="M62,110 C42,84 54,38 96,28 C134,20 174,38 176,74 C178,94 166,118 152,130 C154,114 150,100 138,96 C120,104 98,98 84,106 C74,112 66,114 62,110 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Falujące pasemko biegnące aż do długiego kosmyka z boku -->
          <path d="M80,46 C108,34 142,40 160,60 C168,74 166,98 154,120 C156,100 148,84 130,82 C108,80 90,88 74,92 C72,72 74,56 80,46 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M84,46 C110,36 138,40 156,56" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.56" stroke-linecap="round"/>
        `
      };

    case 'logo':
    default: // Charakterystyczna, bujna, zamaszysta grzywa z logo gry z płynną wstęgą!
      return {
        back: `
          <path d="M158,84 C204,102 224,166 194,236 C166,226 144,198 140,166 C138,136 146,104 158,84 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M170,104 C202,130 208,182 186,228 C164,214 152,188 154,158 C154,136 160,118 170,104 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M182,126 C194,146 196,170 188,192" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.5" stroke-linecap="round"/>
        `,
        front: `
          <!-- Duża, zamaszysta grzywka opadająca eleganckim łukiem nad czołem -->
          <path d="M52,106 C28,82 40,34 86,22 C128,10 172,30 176,70 C176,88 160,102 142,98 C126,106 108,102 92,98 L76,108 L70,98 C60,104 56,108 52,106 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Płynna wstęga koloru biegnąca przez cały łuk grzywki -->
          <path d="M50,86 C48,54 84,36 126,40 C152,44 166,62 156,82 C138,94 110,94 86,92 C70,92 56,92 50,86 Z"
                fill="${maneStreak}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M72,40 C102,28 136,30 156,48" fill="none" stroke="#ffffff" stroke-width="3.6" opacity="0.56" stroke-linecap="round"/>
          <path d="M84,54 C104,48 124,50 138,58" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.42" stroke-linecap="round"/>
          <!-- Zamaszysty boczny loczek z logo gry -->
          <path d="M130,76 C148,60 172,70 166,94 C162,110 140,114 128,100 C122,92 122,82 130,76 Z"
                fill="${maneMain}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M138,84 C148,80 156,88 150,96" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.48" stroke-linecap="round"/>
        `
      };
  }
}

// Warstwy SVG kucyka (do użycia zarówno w okienku gry, jak i bezpośrednio w dużych kadrach komiksowych!)
function renderPonyLayers(pony, visualMods = {}, options = {}) {
  const { compact = false, animate = !compact, mood = 'normal', prop = null } = options;

  const coat = visualMods.coat || pony.coat;
  const maneMain = visualMods.maneMain || pony.maneMain;
  const maneStreak = visualMods.maneStreak || pony.maneStreak;
  const innerEar = visualMods.innerEar || pony.innerEar;
  const eyeColor = visualMods.eyeColor || pony.eyeColor || '#4c70c4';
  const eyeTint = visualMods.eyeTint || pony.eyeTint || '#fae0e0';
  const hasHorn = visualMods.hasHorn !== undefined ? visualMods.hasHorn : pony.hasHorn;
  const hasWings = visualMods.hasWings !== undefined ? visualMods.hasWings : pony.hasWings;
  const accessory = visualMods.accessory !== undefined ? visualMods.accessory : pony.accessory;
  const freckles = visualMods.freckles !== undefined ? visualMods.freckles : pony.freckles;
  const hasOoze = !!visualMods.magicOoze;
  const weirdEyes = !!visualMods.weirdEyes;
  const weirdExpr = !!visualMods.weirdExpression;
  const superAura = !!visualMods.superChaos;
  const superStage = Math.max(0, Math.min(3, Number(visualMods.superRevealStage) || 0));

  const mane = getExactLogoMane(pony.maneStyle || 'logo', maneMain, maneStreak);

  // Mroczniejsza, tajemnicza aura Super-Eksperymentu Czarnej Łzy (rośnie powoli, gdy NIE patrzysz kursorem!)
  const showSuperAura = (superAura && superStage > 0) && !compact;
  const auraOpacity = superStage === 1 ? 0.35 : (superStage === 2 ? 0.68 : 0.96);
  const superAuraMarkup = showSuperAura
    ? `<g class="super-chaos-aura" opacity="${auraOpacity}">
         <ellipse cx="122" cy="128" rx="96" ry="90" fill="#180826" opacity="0.58"/>
         <ellipse cx="122" cy="128" rx="78" ry="72" fill="none" stroke="#9b4dff" stroke-width="3" stroke-dasharray="10 8" opacity="0.78"/>
         <polyline points="26,74 44,58 34,92 52,82" fill="none" stroke="#b388ff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
         <polyline points="204,64 222,82 206,96 226,112" fill="none" stroke="#9b4dff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
         <circle cx="48" cy="40" r="3.6" fill="#e1bee7" stroke="#080808" stroke-width="1.4"/>
         <circle cx="206" cy="46" r="4.2" fill="#9b4dff" stroke="#080808" stroke-width="1.4"/>
       </g>`
    : '';

  // Skrzydło pegaza z warstwowym cieniowaniem piór
  const wingMarkup = hasWings
    ? `<g class="pony-wing">
         <path d="M164,192 C202,158 224,176 208,202 C220,206 212,226 192,224 C196,236 176,240 160,226 Z"
               fill="${coat}" stroke="#080808" stroke-width="4.2" stroke-linejoin="round"/>
         <path d="M168,214 C184,218 196,216 206,204 C214,214 206,226 192,224 C194,234 176,238 162,224 Z" fill="#000000" opacity="0.12"/>
         <path d="M174,200 C188,188 196,190 198,198 M172,212 C184,208 190,212 188,218 M178,186 C190,176 202,176 204,184"
               fill="none" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M178,182 C190,172 200,172 204,176" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.65" stroke-linecap="round"/>
       </g>`
    : '';

  // Róg jednorożca z perłowym połyskiem i spiralnym cieniowaniem
  const hornMarkup = hasHorn
    ? `<g class="pony-horn">
         <path d="M80,66 L52,10 L102,54 Z" fill="${coat}" stroke="#080808" stroke-width="4.2" stroke-linejoin="round"/>
         <path d="M80,66 L52,10 L76,58 Z" fill="#000000" opacity="0.13"/>
         <path d="M66,38 L85,49 M72,50 L93,60 M62,25 L75,33" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M60,20 L74,48" stroke="#ffffff" stroke-width="3.6" opacity="0.88" stroke-linecap="round"/>
         <circle cx="56" cy="14" r="2.2" fill="#ffffff" opacity="0.9"/>
       </g>`
    : '';

  // Kolczyki w uchu z metalicznym błyskiem (1:1 z logo gry)
  const earringsMarkup = accessory === 'earrings'
    ? `<g class="pony-earrings">
         <circle cx="180" cy="60" r="3.8" fill="#f79ac0" stroke="#080808" stroke-width="2.4"/>
         <circle cx="179" cy="59" r="1.2" fill="#ffffff"/>
         <circle cx="183" cy="72" r="3.5" fill="#f79ac0" stroke="#080808" stroke-width="2.4"/>
         <circle cx="182" cy="71" r="1.1" fill="#ffffff"/>
         <ellipse cx="177" cy="110" rx="5.5" ry="4.6" fill="#f79ac0" stroke="#080808" stroke-width="2.5"/>
         <path d="M174,108 Q177,106 180,108" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
       </g>`
    : '';

  // Śliczna, puszysta kokardka ze wstążeczkami siedząca równo przy nasadzie ucha!
  const bowMarkup = accessory === 'bow'
    ? `<g transform="translate(150, 82) rotate(-18)">
         <!-- Dwie zwisające wstążeczki pod kokardką -->
         <path d="M-4,6 L-12,24 L-4,20 L0,26 L2,8 Z" fill="#d81b60" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
         <path d="M4,6 L14,23 L6,19 L2,25 L0,8 Z" fill="#d81b60" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
         <!-- Puszyste, zaokrąglone pętle kokardki -->
         <path d="M-2,0 C-14,-16 -28,-8 -24,6 C-21,15 -9,12 -2,4 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <path d="M2,0 C14,-16 28,-8 24,6 C21,15 9,12 2,4 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <!-- Fałdki i jasny połysk wstążki -->
         <path d="M-15,-2 L-6,2 M15,-2 L6,2" stroke="#ad1457" stroke-width="2" stroke-linecap="round"/>
         <path d="M-18,-5 C-14,-8 -10,-7 -7,-4 M18,-5 C14,-8 10,-7 7,-4" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.65" stroke-linecap="round"/>
         <!-- Zgrabny supełek w środku -->
         <rect x="-5.5" y="-4" width="11" height="11" rx="4.5" fill="#ff80ab" stroke="#080808" stroke-width="2.6"/>
         <circle cx="-1.5" cy="-1" r="1.5" fill="#ffffff" opacity="0.8"/>
       </g>`
    : '';

  // Stylowe gogle lotnicze z ciemnym paskiem, złotymi oprawkami i błyszczącymi szkłami!
  const gogglesMarkup = accessory === 'goggles'
    ? `<g transform="translate(106, 60) rotate(-14)">
         <!-- Skórzany pasek otaczający grzywę -->
         <path d="M-42,6 Q-24,0 -18,0 L28,0 Q38,2 48,10" fill="none" stroke="#1c1816" stroke-width="8" stroke-linecap="round"/>
         <path d="M-40,6 Q-24,0 -18,0 L28,0 Q38,2 46,10" fill="none" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
         <!-- Mostek między szkłami -->
         <rect x="-3" y="-4" width="12" height="7" rx="3" fill="#d4a024" stroke="#080808" stroke-width="2.2"/>
         <!-- Lewa soczewka w złotej oprawce -->
         <ellipse cx="-14" cy="0" rx="15" ry="11.5" fill="#d4a024" stroke="#080808" stroke-width="3.2"/>
         <ellipse cx="-14" cy="0" rx="11.5" ry="8.5" fill="#4dd0e1" stroke="#080808" stroke-width="2"/>
         <path d="M-22,4 C-18,8 -8,8 -4,3" fill="#00838f" opacity="0.38"/>
         <path d="M-21,-3 L-11,-6 M-19,2 L-14,1" stroke="#ffffff" stroke-width="2.6" opacity="0.85" stroke-linecap="round"/>
         <!-- Prawa soczewka w złotej oprawce -->
         <ellipse cx="18" cy="0" rx="13.5" ry="10.5" fill="#d4a024" stroke="#080808" stroke-width="3.2"/>
         <ellipse cx="18" cy="0" rx="10" ry="7.6" fill="#4dd0e1" stroke="#080808" stroke-width="2"/>
         <path d="M11,4 C15,7 22,7 26,2" fill="#00838f" opacity="0.38"/>
         <path d="M12,-3 L20,-5 M14,2 L18,1" stroke="#ffffff" stroke-width="2.4" opacity="0.85" stroke-linecap="round"/>
       </g>`
    : '';

  // Stylowe, dobrze dopasowane okulary MLP (obejmują całe oko + nosek + zausznik za ucho!)
  const glassesMarkup = accessory === 'glasses'
    ? `<g class="pony-glasses">
         <!-- Mostek opierający się na nosku -->
         <path d="M74,132 Q79,126 85,129" fill="none" stroke="#181c24" stroke-width="3.6" stroke-linecap="round"/>
         <!-- Zausznik idący za ucho -->
         <path d="M136,120 L160,108" fill="none" stroke="#181c24" stroke-width="3.8" stroke-linecap="round"/>
         <!-- Zgrabna, lekko zaokrąglona oprawka idealnie wokół całego oka -->
         <path d="M84,128 C84,104 126,101 136,122 C139,142 122,153 102,151 C88,149 84,140 84,128 Z"
               fill="rgba(220,248,255,0.20)" stroke="#181c24" stroke-width="4.2" stroke-linejoin="round"/>
         <!-- Delikatny błysk na szkle (nie zasłania źrenicy!) -->
         <path d="M90,118 L99,110 M122,144 L130,137" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.65" stroke-linecap="round"/>
         <!-- Mały złoty nit przy zauszniku -->
         <circle cx="134" cy="121" r="2.2" fill="#ffe073" stroke="#080808" stroke-width="1.4"/>
       </g>`
    : '';

  // Piegi + delikatny rumieniec na policzku!
  const blushOp = (mood === 'surprised' || mood === 'excited' || mood === 'happy') ? '0.42' : '0.24';
  const cheekBlush = `<ellipse cx="95" cy="153" rx="11.5" ry="5.8" fill="#ff7aa8" opacity="${blushOp}"/>`;
  const frecklesMarkup = freckles
    ? `<g fill="#8c5228" opacity="0.92">
         <circle cx="85" cy="156" r="2.2"/>
         <circle cx="93" cy="160" r="2.2"/>
         <circle cx="100" cy="154" r="2.1"/>
       </g>`
    : '';

  // Plamy ciemnej magicznej mazi — przy Super-Eksperymencie pojawiają się dopiero przy odsłonięciu postaci!
  const showOoze = hasOoze && (!superAura || superStage >= 2);
  const oozeMarkup = showOoze
    ? `<g class="pony-ooze">
         <path d="M68,150 C76,149 85,158 90,174 C84,179 74,178 70,172 C67,166 66,156 68,150 Z" fill="#210b0c" stroke="#080808" stroke-width="2.6"/>
         <path d="M72,156 C75,158 77,164 76,169" fill="none" stroke="#ea80fc" stroke-width="1.8" opacity="0.65" stroke-linecap="round"/>
         <ellipse cx="110" cy="146" rx="22" ry="8" fill="#5b6068" opacity="0.52"/>
         <path d="M98,144 C108,142 121,144 127,148 C124,155 119,165 114,158 C108,156 101,151 98,144 Z" fill="#210b0c" stroke="#080808" stroke-width="2.2"/>
         <circle cx="116" cy="162" r="3.6" fill="#210b0c" stroke="#080808" stroke-width="1.8"/>
         <path d="M94,104 C108,100 128,102 138,111 C124,118 106,116 94,104 Z" fill="#210b0c" stroke="#080808" stroke-width="2.2"/>
         <path d="M138,162 C144,158 150,164 148,174 L136,175 Z" fill="#210b0c" stroke="#080808" stroke-width="2"/>
       </g>`
    : '';

  // OKO 1:1 Z LOGO GRY z wielowarstwowym połyskiem tęczówki, bliźniaczymi refleksami i bogatymi minami komiksowymi!
  let browPath = 'M92,108 Q112,103 132,108';
  if (mood === 'surprised' || mood === 'excited') browPath = 'M88,103 Q112,94 136,103';
  else if (mood === 'worried') browPath = 'M88,111 Q110,104 134,100';
  else if (mood === 'proud') browPath = 'M90,104 L136,112';
  else if (mood === 'mischievous' || superAura) browPath = 'M88,105 L136,114';
  else if (weirdExpr) browPath = 'M90,107 Q112,102 134,111';

  const excitedStar = mood === 'excited'
    ? `<polygon points="105,119 107,123 111,123 108,126 109,130 105,127 101,130 102,126 99,123 103,123" fill="#ffffff"/>`
    : `<circle cx="105" cy="123" r="3.4" fill="#ffffff"/>`;

  const eyeUid = 'ec_' + Math.random().toString(36).slice(2, 7);
  const eyeContourPath = 'M87,128 C87,108 119,105 130,122 C133,138 119,149 102,147 C90,145 87,138 87,128 Z';

  const showWeirdEyes = weirdEyes && (!superAura || superStage >= 1);
  const eyeMarkup = showWeirdEyes
    ? `<g class="pony-eye-weird">
         <defs><clipPath id="${eyeUid}"><path d="${eyeContourPath}"/></clipPath></defs>
         <!-- Niesamowite, tajemnicze „puste” oko Czarnej Łzy (bez kreskówkowych spiralek!) -->
         <ellipse cx="109" cy="145" rx="20" ry="6.5" fill="#2c1d3d" opacity="0.45"/>
         <path d="${eyeContourPath}" fill="#d8cfe6"/>
         <g clip-path="url(#${eyeUid})">
           <ellipse cx="103" cy="128" rx="14.5" ry="18" fill="#2a193d" stroke="#080808" stroke-width="1.8"/>
           <!-- Maleńka, skupiona źrenica z chłodnym pustym spojrzeniem -->
           <ellipse cx="102" cy="128" rx="3.4" ry="7.2" fill="#050408"/>
           <circle cx="99" cy="123" r="2" fill="#d9b3ff" opacity="0.8"/>
           <path d="M84,106 L136,106 L136,120 C120,115 98,115 84,120 Z" fill="#000000" opacity="0.34"/>
         </g>
         <path d="${eyeContourPath}" fill="none" stroke="#080808" stroke-width="3.2" stroke-linejoin="round"/>
         <path d="M85,123 C91,103 121,101 135,118 C139,115 143,111 145,107 C140,115 136,120 131,123 C121,108 94,109 87,126 Z" fill="#080808"/>
         <path d="M132,120 C138,118 142,117 145,116" fill="none" stroke="#080808" stroke-width="2.8" stroke-linecap="round"/>
         <path d="${browPath}" fill="none" stroke="#080808" stroke-width="3" stroke-linecap="round"/>
       </g>`
    : (mood === 'happy'
      ? `<g class="pony-eye-happy">
           <path d="M89,134 Q111,113 135,131" fill="none" stroke="#080808" stroke-width="5.2" stroke-linecap="round"/>
           <path d="M133,127 L144,120 M131,132 L141,130" stroke="#080808" stroke-width="3.2" stroke-linecap="round"/>
           <circle cx="72" cy="116" r="3.2" fill="#ffe073" stroke="#080808" stroke-width="1.5"/>
           <circle cx="152" cy="116" r="2.8" fill="#ff80ab" stroke="#080808" stroke-width="1.5"/>
         </g>`
      : `<g class="pony-eye ${animate ? 'eye-blink' : ''}">
         <defs><clipPath id="${eyeUid}"><path d="${eyeContourPath}"/></clipPath></defs>
         <!-- Czysta, gładka białkówka oka -->
         <path d="${eyeContourPath}" fill="#ffffff"/>
         <!-- Wnętrze oka idealnie przycięte do konturu (zero wystawania!) -->
         <g clip-path="url(#${eyeUid})">
           <!-- Tęczówka skierowana lekko do przodu (naturalne spojrzenie MLP!) -->
           <ellipse cx="103" cy="128" rx="15" ry="18.5" fill="${eyeColor}" stroke="#080808" stroke-width="1.8"/>
           <!-- Głęboki cień pod górną powieką -->
           <path d="M84,106 L136,106 L136,122 C120,117 98,117 84,122 Z" fill="#000000" opacity="0.22"/>
           <!-- Świetlisty dolny blask tęczówki -->
           <ellipse cx="103" cy="140" rx="10.5" ry="6.5" fill="#ffffff" opacity="0.46"/>
           <!-- Głęboka czarna źrenica -->
           <ellipse cx="102" cy="129" rx="7.6" ry="11.4" fill="#090910"/>
           <!-- Klasyczne, czyste lśniące błyski MLP -->
           ${mood === 'excited'
             ? `<polygon points="96,115 98,120 103,120 99,123 101,128 96,125 91,128 93,123 89,120 94,120" fill="#ffffff"/>`
             : `<ellipse cx="95" cy="119" rx="5.4" ry="6.8" transform="rotate(-12 95 119)" fill="#ffffff"/>`}
           <circle cx="109" cy="138" r="3.1" fill="#ffffff" opacity="0.96"/>
           <circle cx="111" cy="122" r="1.5" fill="#ffffff" opacity="0.85"/>
         </g>
         <!-- Czysty kontur oka + elegancki, zwężający się eyeliner i zgrabne rzęsy -->
         <path d="${eyeContourPath}" fill="none" stroke="#080808" stroke-width="3" stroke-linejoin="round"/>
         <path d="M85,123 C91,103 121,101 134,117 C139,114 143,110 146,105 C142,113 137,119 131,122 C120,108 94,109 87,126 Z" fill="#080808"/>
         <path d="M131,119 C137,118 142,116 145,114 M131,124 C136,124 140,124 143,124" fill="none" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
         <path d="${browPath}" fill="none" stroke="#080808" stroke-width="2.6" opacity="0.82" stroke-linecap="round"/>
       </g>`);

  // Różne miny pyszczka (normal, happy, excited, worried, surprised, proud, mischievous, weird!)
  let mouthMarkup;
  if (mood === 'happy' || mood === 'excited') {
    mouthMarkup = `<g>
         <path d="M77,164 Q93,179 109,163 Z" fill="#f06292" stroke="#080808" stroke-width="3" stroke-linejoin="round"/>
         <path d="M84,170 Q93,175 102,169" fill="none" stroke="#ffb3c6" stroke-width="2.4" stroke-linecap="round"/>
       </g>`;
  } else if (mood === 'surprised') {
    mouthMarkup = `<ellipse cx="90" cy="169" rx="5.8" ry="6.6" fill="#e57373" stroke="#080808" stroke-width="3"/>`;
  } else if (mood === 'worried') {
    mouthMarkup = `<g>
         <path d="M78,172 Q91,164 104,171" fill="none" stroke="#080808" stroke-width="3.2" stroke-linecap="round"/>
         <path d="M144,124 C149,134 150,141 144,142 C138,141 139,134 144,124 Z" fill="#81d4fa" stroke="#080808" stroke-width="2.4"/>
         <circle cx="143" cy="136" r="1.5" fill="#ffffff"/>
       </g>`;
  } else if (mood === 'proud') {
    mouthMarkup = `<path d="M79,166 Q94,175 109,162" fill="none" stroke="#080808" stroke-width="3.5" stroke-linecap="round"/>`;
  } else if (superAura && superStage >= 1) {
    // Powoli otwierająca się paszcza z ostrymi kłami (stylizowany cień podmieńca z MLP — zero krwi!)
    if (superStage === 1) {
      mouthMarkup = `<g class="super-jaw-stage1">
           <path d="M74,165 Q92,175 110,164 Q92,169 74,165 Z" fill="#1a0b24" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
           <path d="M80,166 L83,170 L86,166 M98,166 L101,170 L104,166" fill="#ffffff" stroke="#080808" stroke-width="1.3"/>
         </g>`;
    } else if (superStage === 2) {
      mouthMarkup = `<g class="super-jaw-stage2">
           <path d="M71,162 Q92,188 114,161 Q92,166 71,162 Z" fill="#16071f" stroke="#080808" stroke-width="3.2" stroke-linejoin="round"/>
           <polygon points="77,163 81,172 85,164" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="88,165 92,173 96,165" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="99,164 103,172 107,163" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="84,177 88,171 91,178" fill="#ffffff" stroke="#080808" stroke-width="1.3"/>
           <polygon points="96,178 100,171 103,176" fill="#ffffff" stroke="#080808" stroke-width="1.3"/>
         </g>`;
    } else {
      mouthMarkup = `<g class="super-jaw-stage3">
           <path d="M68,158 C76,196 106,198 118,158 Q93,164 68,158 Z" fill="#12051a" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
           <ellipse cx="93" cy="176" rx="14" ry="8" fill="#4a148c" opacity="0.55"/>
           <!-- Górne ostre kły -->
           <polygon points="73,160 77,174 82,161" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
           <polygon points="84,162 88,173 92,162" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
           <polygon points="94,162 98,173 102,162" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
           <polygon points="104,161 108,174 113,160" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
           <!-- Dolne ostre kły -->
           <polygon points="78,184 82,174 86,186" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
           <polygon points="89,188 93,176 97,188" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
           <polygon points="100,186 104,174 108,183" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
         </g>`;
    }
  } else if (mood === 'mischievous') {
    mouthMarkup = `<g>
         <path d="M77,166 Q91,179 108,162" fill="#311b92" stroke="#080808" stroke-width="3.2" stroke-linejoin="round"/>
         <path d="M84,169 L88,174 L92,169" fill="#ffffff" stroke="#080808" stroke-width="1.6"/>
       </g>`;
  } else if (weirdExpr) {
    // Eksperymenty lepiej się kamuflują — bez zdradzającej kropli potu! Tylko nienaturalnie równy, cichy uśmieszek.
    mouthMarkup = `<path d="M78,168 L104,167" fill="none" stroke="#080808" stroke-width="3" stroke-linecap="round"/>`;
  } else {
    mouthMarkup = `<path d="M82,168 C90,174 99,172 105,167" fill="none" stroke="#080808" stroke-width="3.2" stroke-linecap="round"/>`;
  }

  // Fartuch laboratoryjny dopasowany do kucykowej klatki piersiowej (bez sztywnych „ludzkich” ramion!)
  const markBadge = CUTIE_MARKS[pony.cutieMark] ? CUTIE_MARKS[pony.cutieMark].svg : '';
  const labCoatMarkup = !compact
    ? `<g class="pony-labcoat">
         <path d="M104,212 C94,220 90,234 92,248 L184,248 C184,230 176,214 164,206 C148,198 118,200 104,212 Z" fill="#f5f6f1" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
         <path d="M158,204 C172,212 182,228 184,248 L164,248 C164,230 160,216 152,205 Z" fill="#cfd6de" opacity="0.5"/>
         <path d="M120,204 L132,234 L146,204" fill="#d6e6f7" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <path d="M108,208 L123,237 L132,233 M158,207 L142,237 L132,233" fill="none" stroke="#080808" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
         <circle cx="132" cy="242" r="3" fill="#4c70c4" stroke="#080808" stroke-width="1.8"/>
         <path d="M151,222 L153,213 L158,213 L159,222 Z" fill="#4dd0e1" stroke="#080808" stroke-width="1.8"/>
         <path d="M161,222 L164,212 L167,213 L165,222 Z" fill="#ee6a7a" stroke="#080808" stroke-width="1.8"/>
         <rect x="146" y="221" width="24" height="18" rx="3" fill="#ffe073" stroke="#080808" stroke-width="2.4"/>
         <line x1="150" y1="227" x2="166" y2="227" stroke="#080808" stroke-width="2"/>
         <line x1="150" y1="233" x2="162" y2="233" stroke="#080808" stroke-width="1.8"/>
         <circle cx="109" cy="231" r="12" fill="#ffffff" stroke="#080808" stroke-width="2.4"/>
         <g transform="translate(109, 231) scale(0.58)">${markBadge}</g>
       </g>`
    : '';

  // Opcjonalne komiksowe rekwizyty nakładane na kucyka w scenkach!
  let headPropMarkup = '';
  let frontPropMarkup = '';
  if (prop === 'guard_hat') {
    headPropMarkup = `<g transform="translate(106, 18) rotate(-10)">
      <path d="M-36,14 C-32,-16 34,-16 40,14 Z" fill="#4c70c4" stroke="#080808" stroke-width="4"/>
      <rect x="-44" y="10" width="86" height="12" rx="5" fill="#2b3d6b" stroke="#080808" stroke-width="3.6"/>
      <polygon points="2,-11 6,-2 16,-1 8,6 10,15 2,10 -6,15 -4,6 -12,-1 -2,-2" fill="#ffe073" stroke="#080808" stroke-width="2.4"/>
    </g>`;
  } else if (prop === 'cleanup_helmet') {
    headPropMarkup = `<g transform="translate(106, 40) rotate(-6)">
      <path d="M-48,18 C-46,-26 42,-26 52,18 Z" fill="#2e59a8" stroke="#080808" stroke-width="4.2"/>
      <rect x="-52" y="12" width="106" height="12" rx="5" fill="#ffe073" stroke="#080808" stroke-width="3.4"/>
      <rect x="-26" y="-12" width="52" height="20" rx="6" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
      <text x="-20" y="3" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold" fill="#080808">3312</text>
      <path d="M-44,24 C-32,44 10,44 18,24 Z" fill="rgba(128,222,234,0.52)" stroke="#080808" stroke-width="3"/>
    </g>`;
  } else if (prop === 'cone_hat') {
    headPropMarkup = `<g transform="translate(114, 24) rotate(8)">
      <ellipse cx="0" cy="22" rx="34" ry="8" fill="#ff7043" stroke="#080808" stroke-width="3.6"/>
      <polygon points="0,-32 -24,22 24,22" fill="#ff9800" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M-11,-5 L11,-5 M-16,8 L16,8" stroke="#ffffff" stroke-width="6"/>
    </g>`;
  } else if (prop === 'cardboard_ear') {
    headPropMarkup = `<g transform="translate(72, 48) rotate(-22)">
      <polygon points="0,0 -18,-36 16,-14" fill="#e6c78b" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="-12" y="-12" width="32" height="10" rx="2" transform="rotate(14)" fill="#fff59d" stroke="#080808" stroke-width="2.2"/>
    </g>`;
  } else if (prop === 'wave_hoof') {
    frontPropMarkup = `<g transform="translate(52, 198) rotate(-24)">
      <path d="M0,44 L-6,12 C-8,-2 18,-4 22,10 L26,44 Z" fill="${coat}" stroke="#080808" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-6,14 C2,10 14,10 22,13" fill="none" stroke="#080808" stroke-width="3"/>
      <path d="M-18,2 Q-22,-8 -14,-16 M-26,8 Q-30,0 -24,-8" fill="none" stroke="#ffe073" stroke-width="3.2" stroke-linecap="round"/>
    </g>`;
  } else if (prop === 'cocoa_mug') {
    frontPropMarkup = `<g transform="translate(36, 146)">
      <path d="M18,74 L24,38 C26,28 42,30 42,40 L38,74 Z" fill="${coat}" stroke="#080808" stroke-width="3.8"/>
      <rect x="0" y="10" width="36" height="34" rx="6" fill="#fff8e1" stroke="#080808" stroke-width="3.6"/>
      <path d="M36,16 C47,16 47,34 36,34" fill="none" stroke="#080808" stroke-width="3.6"/>
      <ellipse cx="18" cy="12" rx="15" ry="5" fill="#6d4c41" stroke="#080808" stroke-width="2.4"/>
      <circle cx="13" cy="11" r="3.6" fill="#ffffff" stroke="#080808" stroke-width="1.6"/>
      <circle cx="23" cy="12" r="3.2" fill="#ffffff" stroke="#080808" stroke-width="1.6"/>
      <path d="M10,2 Q14,-8 10,-16 M22,2 Q26,-8 22,-16" fill="none" stroke="#ffffff" stroke-width="3.2" opacity="0.9" stroke-linecap="round"/>
    </g>`;
  } else if (prop === 'phone_hoof') {
    frontPropMarkup = `<g transform="translate(30, 158) rotate(-8)">
      <!-- Kręcony kabelek od słuchawki -->
      <path d="M14,56 C2,66 22,74 10,84 C0,92 18,98 12,108" fill="none" stroke="#181c22" stroke-width="3.4" stroke-linecap="round"/>
      <!-- Kopytko trzymające słuchawkę -->
      <path d="M26,86 L18,44 C16,34 34,32 38,44 L48,86 Z" fill="${coat}" stroke="#080808" stroke-width="3.8"/>
      <!-- Klasyczna czerwona słuchawka telefoniczna -->
      <path d="M6,10 C12,-4 30,-6 36,8 L24,15 C21,9 15,10 13,18 L24,40 C30,40 34,47 26,55 C14,60 0,40 6,10 Z" fill="#ee6a7a" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
      <circle cx="22" cy="8" r="3.5" fill="#232a34"/>
      <circle cx="22" cy="48" r="3.5" fill="#232a34"/>
    </g>`;
  }

  return `
      ${superAuraMarkup}
      ${wingMarkup}
      ${mane.back}

      <!-- Smukła, łagodnie wygięta szyja w stylu My Little Pony -->
      <path d="M119,172 C119,190 115,204 110,216 L158,214 C157,194 156,176 156,160 Z"
            fill="${coat}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M119,172 L156,165 L156,182 C142,188 128,187 119,183 Z" fill="#000000" opacity="0.13"/>
      ${labCoatMarkup}

      <!-- GŁOWA I WYRAZISTY PYSZCZEK MLP O OSTRYCH KĄTACH (czyste, równe kontury!) -->
      <path d="M84,96
               C92,70 148,68 163,98
               C170,122 164,154 147,172
               L126,177
               L75,176
               L65,161
               L67,143
               L82,135
               L81,108 Z"
            fill="${coat}" stroke="#080808" stroke-width="3.8" stroke-linejoin="miter" stroke-miterlimit="3"/>
      <path d="M85,102 C112,92 140,92 161,102 C152,82 114,76 85,102 Z" fill="#000000" opacity="0.09"/>
      <path d="M75,171 L126,172 L147,165 L147,172 L126,177 L75,176 Z" fill="#000000" opacity="0.11"/>
      <path d="M69,145 L80,139" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.62" stroke-linecap="round"/>

      <!-- Urocze, miękko zaokrąglone ucho MLP w kształcie listka -->
      <g class="${animate ? 'pony-ear-flick' : ''}">
        <path d="M148,94 C153,68 166,54 178,48 C187,70 188,98 175,114 C163,118 152,110 148,94 Z"
              fill="${coat}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M154,94 C158,74 166,64 173,59 C179,76 179,95 171,106 C163,109 156,104 154,94 Z"
              fill="${innerEar}" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M156,94 C160,80 165,70 169,66 C165,84 163,96 168,104 C161,106 156,102 156,94 Z" fill="#000000" opacity="0.14"/>
        ${earringsMarkup}
      </g>

      <!-- Delikatny nosek MLP + rumieniec + piegi -->
      <path d="M74,147 C75,149 77,151 78,151" fill="none" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
      ${cheekBlush}
      ${mouthMarkup}
      ${frecklesMarkup}
      ${oozeMarkup}

      ${eyeMarkup}
      ${glassesMarkup}
      ${hornMarkup}
      ${mane.front}
      ${gogglesMarkup}
      ${bowMarkup}
      ${headPropMarkup}
      ${frontPropMarkup}
  `;
}

// Główny rysownik kucyka — 1:1 w stylu rysunku z logo gry + bogate detale, cieniowanie i miny!
function renderPonySVG(pony, visualMods = {}, options = {}) {
  const { compact = false, bgColor = 'transparent', animate = !compact } = options;
  const weirdExpr = !!visualMods.weirdExpression;
  const superAura = !!visualMods.superChaos;

  const uid = 'l_' + Math.random().toString(36).slice(2, 8);
  const vb = compact ? '26 14 196 206' : '20 10 218 240';
  const animClass = superAura ? 'pony-super' : (weirdExpr ? 'pony-twitch' : (animate ? 'pony-breathe' : ''));
  // Czysta, ostra kreska bez rozmywającego filtra zniekształceń!
  const useFilter = false;

  return `<svg viewBox="${vb}" class="pony-svg ${animClass}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${pony.name}">
    ${useFilter ? `<defs>
      <filter id="${uid}_hand" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="2" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>` : ''}
    ${bgColor !== 'transparent' ? `<rect x="0" y="0" width="260" height="260" fill="${bgColor}"/>` : ''}
    <g ${useFilter ? `filter="url(#${uid}_hand)"` : ''}>
      ${renderPonyLayers(pony, visualMods, options)}
    </g>
  </svg>`;
}

function renderCutieMarkSVG(markKey) {
  const mark = CUTIE_MARKS[markKey] || CUTIE_MARKS.star;
  return `<svg viewBox="-18 -18 36 36" class="cutie-svg" xmlns="http://www.w3.org/2000/svg">${mark.svg}</svg>`;
}

// Generuje pojedynczego gościa przy wyjściu (prawdziwy kucyk, eksperyment, sobowtór lub SUPER-EKSPERYMENT Chaosu!)
function generateVisitor(pony, isExperiment, isOnExitList, difficulty = 1, forceSuper = false, options = {}) {
  const alreadyLeft = !!options.alreadyLeft;

  const visitor = {
    pony,
    isExperiment,
    isSuperExperiment: false,
    isOnExitList,
    alreadyLeft,
    anomalies: [],
    visualMods: {},
    badgePhotoMods: {},
    hasMagicalAnomaly: false,
    refusesBadge: false,
    refuseBadgeLine: '',
    badge: {
      name: pony.name,
      idCode: pony.idCode,
      floor: pony.floor,
      sector: pony.sector,
      cutieMark: pony.cutieMark,
      stamp: 'LAB OK',
      stampValid: true
    },
    stillInLab: false,
    greeting: pony.normalGreetings[Math.floor(Math.random() * pony.normalGreetings.length)],
    workAnswer: pony.workAnswers[Math.floor(Math.random() * pony.workAnswers.length)],
    pokeLine: pony.pokeLines[Math.floor(Math.random() * pony.pokeLines.length)],
    escapeMishap: ESCAPE_MISHAPS[Math.floor(Math.random() * ESCAPE_MISHAPS.length)]
  };

  if (!isExperiment) {
    return visitor;
  }

  visitor.pokeLine = WEIRD_POKE_LINES[Math.floor(Math.random() * WEIRD_POKE_LINES.length)];

  // Super-Eksperyment Czarnej Łzy: na początku wygląda NORMALNIE, a gdy nie patrzysz kursorem, powoli odsłania prawdziwą postać!
  if (forceSuper) {
    visitor.isSuperExperiment = true;
    visitor.hasMagicalAnomaly = true;
    visitor.visualMods.superChaos = true;
    visitor.visualMods.superRevealStage = 0; // Startuje w pełni zakamuflowany!
    visitor.visualMods.magicOoze = true;
    visitor.visualMods.weirdEyes = true;
    visitor.visualMods.weirdExpression = false;
    visitor.badgePhotoMods.weirdEyes = true;
    visitor.badgePhotoMods.magicOoze = true;
    visitor.greeting = 'Dobry wieczór, Strażniku… Kończę już zmianę. Sprawdź spokojnie papiery na biurku, poczekam…';
    visitor.workAnswer = 'Wszystko w najlepszym porządku… tylko nie patrz na mnie tak długo, zajrzyj lepiej do akt…';
    visitor.badge.stamp = 'CZARNA ŁZA';
    visitor.badge.stampValid = false;
    visitor.anomalies.push(
      { type: 'super_chaos', reason: 'To był SUPER-EKSPERYMENT CZARNEJ ŁZY! Udawał zwykłego kucyka pod kursorem, a gdy nie patrzyłeś(aś), powoli otwierał paszczę z kłami!' },
      { type: 'magic_ooze', reason: 'Na karcie ID miał fałszywą pieczęć „CZARNA ŁZA” (lub „???”) oraz mroczne zdjęcie!' }
    );
    return visitor;
  }

  // Specjalna zagadka: sobowtór kucyka, który już dzisiaj wyszedł!
  if (alreadyLeft) {
    visitor.workAnswer = ALREADY_LEFT_ANSWERS[Math.floor(Math.random() * ALREADY_LEFT_ANSWERS.length)];
    visitor.visualMods.weirdExpression = true;
    visitor.hasMagicalAnomaly = true;
    visitor.anomalies.push({
      type: 'already_left',
      reason: `Prawdziwy kucyk (${pony.name}) JUŻ WCZEŚNIEJ wyszedł dzisiaj z laboratorium (sprawdź odhaczone pozycje na Liście Wyjść)!`
    });
    return visitor;
  }

  if (!isOnExitList) {
    visitor.anomalies.push({
      type: 'not_on_list',
      reason: 'Tego kucyka NIE MA na dzisiejszej Liście Wyjść!'
    });
  }

  const pool = [...EXPERIMENT_QUIRKS].filter(q => {
    if (q === 'missing_accessory' && pony.accessory === 'none') return false;
    if (q === 'missing_freckles' && !pony.freckles) return false;
    // W Dniu 1 trzymamy się przejrzystych tropów; od Dnia 2 dochodzą trudniejsze zagadki!
    if (difficulty === 1 && (q === 'still_in_lab' || q === 'glitched_photo' || q === 'missing_freckles' || q === 'wrong_story_floor' || q === 'wrong_coat_color')) return false;
    return true;
  });

  // Na wyższych dniach częściej tylko 1 subtelny trop, żeby zagadka była trudniejsza!
  const extraCount = !isOnExitList
    ? (Math.random() < 0.35 ? 1 : 0)
    : (difficulty >= 2 && Math.random() < 0.25 ? 2 : 1);

  for (let i = 0; i < extraCount; i++) {
    if (pool.length === 0) break;
    const idx = Math.floor(Math.random() * pool.length);
    const quirk = pool.splice(idx, 1)[0];

    switch (quirk) {
      case 'no_id_card':
        visitor.refusesBadge = true;
        visitor.refuseBadgeLine = REFUSE_ID_LINES[Math.floor(Math.random() * REFUSE_ID_LINES.length)];
        visitor.visualMods.weirdExpression = true;
        visitor.anomalies.push({
          type: 'no_id_card',
          reason: 'Eksperyment ODMÓWIŁ podania swojej karty ID!'
        });
        break;

      case 'weird_behavior':
        visitor.greeting = WEIRD_GREETINGS[Math.floor(Math.random() * WEIRD_GREETINGS.length)];
        visitor.workAnswer = WEIRD_WORK_ANSWERS[Math.floor(Math.random() * WEIRD_WORK_ANSWERS.length)];
        visitor.visualMods.weirdExpression = true;
        visitor.hasMagicalAnomaly = true;
        visitor.anomalies.push({
          type: 'weird_behavior',
          reason: 'Zachowywał się podejrzanie (nienaturalne odpowiedzi i dziwnie spokojny, płaski wyraz pyszczka).'
        });
        break;

      case 'magic_ooze':
        visitor.visualMods.magicOoze = true;
        visitor.hasMagicalAnomaly = true;
        visitor.anomalies.push({
          type: 'magic_ooze',
          reason: 'Miał na pyszczku i pod okiem plamy ciemnej magicznej mazi z eksperymentu!'
        });
        break;

      case 'weird_eyes':
        visitor.visualMods.weirdEyes = true;
        visitor.hasMagicalAnomaly = true;
        visitor.anomalies.push({
          type: 'weird_eyes',
          reason: 'Miał niesamowite, ciemne, „puste” oczy Czarnej Łzy z maleńką źrenicą i cieniem pod powieką!'
        });
        break;

      case 'wrong_eye_color': {
        const altEyes = [
          { color: '#e53935', tint: '#ffd6d6', name: 'czerwone' },
          { color: '#8e24aa', tint: '#edd6fa', name: 'fioletowe' },
          { color: '#00acc1', tint: '#d1f7fa', name: 'turkusowe' },
          { color: '#f9a825', tint: '#fff1c2', name: 'złote' },
          { color: '#43a047', tint: '#d8f5d8', name: 'zielone' }
        ].filter(e => e.color.toLowerCase() !== (pony.eyeColor || '').toLowerCase() && !pony.eyeLabel.toLowerCase().includes(e.name.slice(0, 4)));
        const pick = altEyes[Math.floor(Math.random() * altEyes.length)] || altEyes[0];
        visitor.visualMods.eyeColor = pick.color;
        visitor.visualMods.eyeTint = pick.tint;
        visitor.anomalies.push({
          type: 'wrong_eye_color',
          reason: `Subtelna różnica! Miał ${pick.name} oczy zamiast: ${pony.eyeLabel} (z akt).`
        });
        break;
      }

      case 'missing_freckles':
        visitor.visualMods.freckles = false;
        visitor.anomalies.push({
          type: 'missing_freckles',
          reason: 'Subtelny szczegół! Według akt ten kucyk ma piegi na pyszczku, a przy okienku ich NIE MIAŁ!'
        });
        break;

      case 'wrong_coat_color': {
        const altCoats = [
          { hex: '#e8d5b7', label: 'beżową' },
          { hex: '#c8d6e5', label: 'szaroniebieską' },
          { hex: '#f5cde0', label: 'różową' },
          { hex: '#d4edbc', label: 'bladozieloną' },
          { hex: '#dfd0f5', label: 'lawendową' }
        ].filter(c => c.hex.toLowerCase() !== (pony.coat || '').toLowerCase());
        const pick = altCoats[Math.floor(Math.random() * altCoats.length)] || altCoats[0];
        visitor.visualMods.coat = pick.hex;
        visitor.anomalies.push({
          type: 'wrong_coat_color',
          reason: `Trudna zagadka! Kolor sierści (${pick.label}) nie zgadzał się z aktami (powinno być: ${pony.coatLabel}).`
        });
        break;
      }

      case 'wrong_story_floor': {
        const wrongFloors = FLOORS.filter(f => f.id !== pony.floor);
        const fakeF = wrongFloors[Math.floor(Math.random() * wrongFloors.length)];
        visitor.workAnswer = `Skończyłem(am) właśnie porządkować próbki na ${fakeF.label} (${fakeF.name})! Wszystko w porządku!`;
        visitor.anomalies.push({
          type: 'wrong_story_floor',
          reason: `Kłamstwo w rozmowie! Powiedział(a), że wraca z ${fakeF.label}, a według akt pracuje na Piętrze ${pony.floor}!`
        });
        break;
      }

      case 'wrong_mane': {
        const fakeStreaks = ['#ff3d00', '#9b4dff', '#ffea00', '#d500f9', '#00b0ff'].filter(c => c !== pony.maneStreak);
        visitor.visualMods.maneStreak = fakeStreaks[Math.floor(Math.random() * fakeStreaks.length)];
        visitor.hasMagicalAnomaly = true;
        visitor.anomalies.push({
          type: 'wrong_mane',
          reason: `Kolor pasma w grzywie nie zgadzał się z teczką (powinno być: ${pony.maneLabel}).`
        });
        break;
      }

      case 'wrong_species':
        visitor.hasMagicalAnomaly = true;
        if (pony.hasHorn) {
          visitor.visualMods.hasHorn = false;
          visitor.anomalies.push({
            type: 'wrong_species',
            reason: 'To jednorożec, a przy okienku NIE MIAŁ rogu!'
          });
        } else if (pony.hasWings) {
          visitor.visualMods.hasWings = false;
          visitor.anomalies.push({
            type: 'wrong_species',
            reason: 'To pegaz, a przy okienku NIE MIAŁ skrzydeł!'
          });
        } else {
          visitor.visualMods.hasHorn = true;
          visitor.anomalies.push({
            type: 'wrong_species',
            reason: `Według teczki to ${pony.species}, a miał róg jednorożca!`
          });
        }
        break;

      case 'missing_accessory':
        visitor.visualMods.accessory = 'none';
        visitor.anomalies.push({
          type: 'missing_accessory',
          reason: `Brakowało znaku szczególnego z teczki: ${pony.accessoryLabel}.`
        });
        break;

      case 'typo_name':
        if (!visitor.refusesBadge) {
          visitor.badge.name = pony.typoNames[Math.floor(Math.random() * pony.typoNames.length)];
          visitor.anomalies.push({
            type: 'typo_name',
            reason: `Literówka w imieniu na karcie ID: „${visitor.badge.name}” zamiast „${pony.name}”.`
          });
        }
        break;

      case 'wrong_id':
        if (!visitor.refusesBadge) {
          visitor.badge.idCode = pony.fakeIdCodes[Math.floor(Math.random() * pony.fakeIdCodes.length)];
          visitor.anomalies.push({
            type: 'wrong_id',
            reason: `Zły numer ID na karcie (${visitor.badge.idCode} zamiast ${pony.idCode}).`
          });
        }
        break;

      case 'wrong_floor':
        if (!visitor.refusesBadge) {
          const otherFloors = FLOORS.filter(f => f.id !== pony.floor);
          const fakeFloor = otherFloors[Math.floor(Math.random() * otherFloors.length)];
          visitor.badge.floor = fakeFloor.id;
          visitor.badge.sector = `${fakeFloor.label} — ${fakeFloor.name}`;
          visitor.anomalies.push({
            type: 'wrong_floor',
            reason: `Złe piętro na karcie ID (${fakeFloor.label} zamiast Piętro ${pony.floor})!`
          });
        }
        break;

      case 'fake_stamp':
        if (!visitor.refusesBadge) {
          const fakeStamps = ['BRAK PIECZĘCI', 'PRÓBKA #99', 'CZARNA ŁZA', 'LAB 0K'];
          visitor.badge.stamp = fakeStamps[Math.floor(Math.random() * fakeStamps.length)];
          visitor.badge.stampValid = false;
          visitor.anomalies.push({
            type: 'fake_stamp',
            reason: `Podejrzana pieczęć na karcie ID: „${visitor.badge.stamp}” zamiast „LAB OK”.`
          });
        }
        break;

      case 'wrong_cutie_mark':
        if (!visitor.refusesBadge) {
          const otherMarks = Object.keys(CUTIE_MARKS).filter(k => k !== pony.cutieMark);
          const wrongMark = otherMarks[Math.floor(Math.random() * otherMarks.length)];
          visitor.badge.cutieMark = wrongMark;
          visitor.anomalies.push({
            type: 'wrong_cutie_mark',
            reason: `Zły Cutie Mark na karcie ID: ${CUTIE_MARKS[wrongMark].label} zamiast ${CUTIE_MARKS[pony.cutieMark].label}.`
          });
        }
        break;

      case 'glitched_photo':
        if (!visitor.refusesBadge) {
          visitor.badgePhotoMods.weirdEyes = true;
          visitor.badgePhotoMods.magicOoze = true;
          visitor.anomalies.push({
            type: 'glitched_photo',
            reason: 'Na zdjęciu w karcie ID widać było ciemny atrament i puste, ciemne oczy Czarnej Łzy!'
          });
        }
        break;

      case 'still_in_lab':
        visitor.stillInLab = true;
        visitor.workAnswer = WEIRD_WORK_ANSWERS[Math.floor(Math.random() * WEIRD_WORK_ANSWERS.length)];
        visitor.anomalies.push({
          type: 'still_in_lab',
          reason: `Po telefonie na Piętro ${pony.floor} okazało się, że prawdziwy kucyk wciąż tam pracuje!`
        });
        break;
    }
  }

  if (visitor.anomalies.length === 0) {
    visitor.refusesBadge = true;
    visitor.refuseBadgeLine = REFUSE_ID_LINES[0];
    visitor.anomalies.push({
      type: 'no_id_card',
      reason: 'Eksperyment ODMÓWIŁ podania swojej karty ID!'
    });
  }

  return visitor;
}

window.MLP_LAB = {
  FLOORS,
  CUTIE_MARKS,
  PONY_ROSTER,
  renderPonyLayers,
  renderPonySVG,
  renderCutieMarkSVG,
  generateVisitor
};
