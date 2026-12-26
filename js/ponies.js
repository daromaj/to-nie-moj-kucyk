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
    maneStyle: 'loose_logo',
    coat: '#cfd2d8',
    maneMain: '#4d5566',
    maneStreak: '#4c70c4',
    maneAccent: '#90b4ff',
    innerEar: '#ab439c',
    eyeColor: '#eb9eb3',
    eyeTint: '#f7d5d5',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'pencil',
    coatLabel: 'Jasnoszara',
    maneLabel: 'Chabrowa (rozpuszczona)',
    eyeLabel: 'Bladoróżowe',
    note: 'Kucyk z logo! Fioletowe wnętrze ucha i kolczyki. Rysuje na Piętrze 0.',
    funFact: 'Zawsze nosi za uchem zapasowy ołówek i uwielbia zielone kredki!',
    normalGreetings: [
      'Hej! Skończyłam szkicować projekty na Piętrze 0. Mogę wyjść?',
      'Uff, ale dzisiaj było rysowania! Proszę, oto moja karta ID.',
      'Czas do domu! Wszystkie notatki w Szkicowni już zamknięte.',
      'Cześć, Strażniku! Zobacz, ile mam kredy na kopytkach — cały dzień przy tablicy!',
      'Dobry wieczór! Zostawiłam nowy szkic na biurku na Piętrze 0. Wypuścisz mnie?'
    ],
    workAnswers: [
      'Rysowałam nowe schematy bezpieczeństwa na Piętrze 0.',
      'Sprawdzałam szkice kryształów na tablicy w Szkicowni (Piętro 0).',
      'Projektowałam nowe identyfikatory i mapę wyjść na Piętrze 0.',
      'Poprawiałam rysunki techniczne rolety w Szkicowni na Piętrze 0.'
    ],
    chatLines: [
      'Wiesz, że dzisiaj prawie zużyłam całą zieloną kredkę na tło do plakatu laboratorium?',
      'Clover Bloom przyniosła mi herbatkę z rumianku, bo zasiedziałam się nad szkicami!',
      'Czasem jak wieczorem miga światło w korytarzu, mam wrażenie, że coś stuka w windzie z dołu…',
      'Jak już skończysz zmianę, pokażę Ci mój szkicownik z portretami wszystkich kucyków!'
    ],
    exitLines: [
      'Dzięki! Miłej i spokojnej warty, Strażniku!',
      'Pa pa! Do zobaczenia na jutrzejszej zmianie!'
    ],
    pokeLines: [
      'Hehe, nie pukaj w szybkę, bo zaraz narysuję Ci śmieszne wąsy!',
      'O, cześć! Sprawdzasz, czy moje kolczyki są prawdziwe?',
      'Hej, uważaj na mój ołówek za uchem!',
      'Puk, puk — kto tam? To ja, Blue Sketch, i chcę już do domu!'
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
    maneStyle: 'loose_wavy',
    coat: '#f2e6b1',
    maneMain: '#f282ab',
    maneStreak: '#ffd54f',
    maneAccent: '#5ef2b8',
    maneExtra: '#fff3a1',
    innerEar: '#d6a95e',
    eyeColor: '#36b5a5',
    eyeTint: '#d6f5ef',
    accessory: 'bow',
    accessoryLabel: 'Różowa kokardka',
    freckles: true,
    cutieMark: 'butterfly',
    coatLabel: 'Kremowo-żółta',
    maneLabel: 'Różowa (rozpuszczona, falowana)',
    eyeLabel: 'Turkusowe',
    note: 'Pegaz z kokardką i piegami. Opiekuje się roślinami na Piętrze 0.',
    funFact: 'Jej kwiatki w recepcji potrafią nucić melodię, gdy dostaną wody!',
    normalGreetings: [
      'Cześć! Podlałam wszystkie magiczne kwiatki na Piętrze 0. Wypuścisz mnie?',
      'Dzień dobry! Kończę dyżur w recepcji, mogę już wracać?',
      'Motylki już śpią w oranżerii na Piętrze 0! Mogę wyjść?',
      'Hej, Strażniku! Ale dziś pięknie pachnie lawenda przy recepcji!',
      'Dobry wieczór! Zamknęłam księgę gości na Piętrze 0 i biegnę do domu.'
    ],
    workAnswers: [
      'Pielęgnowałam roślinki i wpisywałam gości na Piętrze 0.',
      'Układałam dokumenty w recepcji na Piętrze 0.',
      'Przesadzałam świecące koniczynki w oranżerii na Piętrze 0.',
      'Sprawdzałam pocztę dla wszystkich pięter w recepcji (Piętro 0).'
    ],
    chatLines: [
      'Dzisiaj moje kwiatki w recepcji zanuciły nową kołysankę — aż Blue Sketch przestała rysować, żeby posłuchać!',
      'Trochę się martwię, bo z niższych pięter czasem słychać dziwne trzaski w telefonie…',
      'Zostawiłam Ci na parapecie małą czterolistną koniczynkę na szczęście!',
      'Najbardziej lubię, kiedy po zmianie mogę rozprostować skrzydła nad ogrodem!'
    ],
    exitLines: [
      'Dziękuję pięknie! Uważaj na siebie w nocy!',
      'Do jutra! Niech koniczynka przyniesie Ci szczęście!'
    ],
    pokeLines: [
      'Hihi, łaskocze! Uważaj na moją kokardkę!',
      'A psik! Ktoś zostawił pyłek kwiatowy na szybie!',
      'Ojej, podskoczyłam! Ale masz ciche kopytka!',
      'Wszystko dobrze, motylki bezpieczne — mogę lecieć?'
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
    maneStyle: 'loose_silky',
    coat: '#cda8e3',
    maneMain: '#2d3566',
    maneStreak: '#ff2e93',
    maneAccent: '#a66bff',
    maneExtra: '#ff85c2',
    innerEar: '#ad7ccc',
    eyeColor: '#8854c0',
    eyeTint: '#e7d6fa',
    accessory: 'glasses',
    accessoryLabel: 'Okulary ochronne',
    freckles: false,
    cutieMark: 'star',
    coatLabel: 'Lawendowa',
    maneLabel: 'Granatowa (rozpuszczona)',
    eyeLabel: 'Fioletowe',
    note: 'Jednorożec w okularach z równą grzywką. Pracuje w Skrzydle Magii (-1).',
    funFact: 'Układa listy kontrolne do swoich list kontrolnych. Ma ich już 47!',
    normalGreetings: [
      'Dobry wieczór! Skończyłam katalogować zaklęcia na Piętrze -1.',
      'Wszystkie pomiary magiczne zapisane! Poproszę o otwarcie wyjścia.',
      'Zmiana zakończona co do sekundy. Sprawdzisz moją kartę ID?',
      'Cześć! Lista kontrolna numer 47 odhaczona w całości! Mogę wyjść?',
      'Uff, Piętro -1 dzisiaj iskrzyło od nadmiaru notatek. Pora na odpoczynek!'
    ],
    workAnswers: [
      'Układałam raporty z badań magicznych na Piętrze -1.',
      'Testowałam zaklęcia ochronne w Skrzydle Magii (Piętro -1).',
      'Sprawdzałam księgi zaklęć i porządkowałam regały na Piętrze -1.',
      'Zapisywałam wyniki pomiarów aury w Skrzydle Magii (Piętro -1).'
    ],
    chatLines: [
      'Zrobiłam dzisiaj nową listę kontrolną, żeby pilnować, czy nie zgubiłam poprzedniej listy kontrolnej!',
      'Jeśli w telefonie usłyszysz dziwne trzaski, koniecznie sprawdź papiery dwa razy — to może być ślad Czarnej Łzy.',
      'Velvet Charm znowu zaparzyła herbatę iskrą z rogu i prawie przypaliła mi zakładkę!',
      'Pamiętaj: prawdziwy pracownik zawsze ma idealny kod LAB i właściwe piętro w dokumentach!'
    ],
    exitLines: [
      'Świetna robota, Strażniku! Wszystko zgodnie z procedurą!',
      'Dziękuję! Dobranoc i dokładnych kontroli!'
    ],
    pokeLines: [
      'Hej! Zostawiasz odciski na mojej ulubionej szybie obserwacyjnej!',
      'Tak, tak, okulary wypolerowane i róg na miejscu!',
      'Czy to jakiś nowy punkt w procedurze kontroli? Nie widziałam go na liście!',
      'Hihi, przestań, bo jeszcze przekrzywią mi się okulary!'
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
    maneStyle: 'loose_curly',
    coat: '#e6c9e8',
    maneMain: '#7d45a8',
    maneStreak: '#5ce0d0',
    maneAccent: '#d6a4ff',
    innerEar: '#c793c9',
    eyeColor: '#4c6ef5',
    eyeTint: '#d7dff7',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'comet',
    coatLabel: 'Pastelowo-liliowa',
    maneLabel: 'Fioletowa (rozpuszczone loki)',
    eyeLabel: 'Chabrowe',
    note: 'Jednorożec z kręconą grzywą i kolczykami. Bada iskry na Piętrze -1.',
    funFact: 'Potrafi zaparzyć herbatkę malinową jedną małą iskrą z rogu!',
    normalGreetings: [
      'Hej! Zgasiłam wszystkie magiczne lampiony na Piętrze -1!',
      'Czas na herbatkę w domu! Sprawdzisz moje dokumenty?',
      'Wszystkie księgi zaklęć na Piętrze -1 stoją równo na półkach!',
      'Dobry wieczór, Strażniku! Piętro -1 zamknięte na cztery spusty.',
      'Ależ wieczór! Skończyłam eksperymenty z iskrą i chętnie już wyjdę.'
    ],
    workAnswers: [
      'Sprawdzałam magiczne iskry w komorze zaklęć na Piętrze -1.',
      'Notowałam wyniki doświadczeń z runami na Piętrze -1.',
      'Kalibrowałam kryształowe lampiony ochronne na Piętrze -1.',
      'Porządkowałam fiolki z pyłem księżycowym w Skrzydle Magii (-1).'
    ],
    chatLines: [
      'Wiesz, że jedna malutka iskierka z mojego rogu wystarcza, żeby zagotować wodę na herbatkę malinową?',
      'Twilight Spark dzisiaj trzy razy liczyła te same księgi — uwielbiam jej zapał!',
      'Słyszałam plotkę, że na samym dole laboratorium jest jeszcze jedno, ukryte miejsce… ale to pewnie tylko legendy!',
      'Zawsze sprawdzam, czy moje loki są idealne, zanim podejdę do okienka!'
    ],
    exitLines: [
      'Dziękuję, kochany Strażniku! Spokojnej nocy!',
      'Do zobaczenia! Przyniosę Ci jutro ciepłej herbatki!'
    ],
    pokeLines: [
      'Puk, puk! Podziwiasz moją nową fryzurę?',
      'Spokojnie, dzisiaj żadna iskierka nie uciekła!',
      'Ojej, ależ masz bystre oko — kolczyki błyszczą jak trzeba?',
      'Hihi, ostrożnie, bo jeszcze wywołam magiczną iskrę na szybie!'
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
    maneStyle: 'loose_wavy',
    coat: '#a1dec3',
    maneMain: '#2aa399',
    maneStreak: '#ff74b8',
    maneAccent: '#fff066',
    maneExtra: '#ffffff',
    innerEar: '#6fb599',
    eyeColor: '#e5a93c',
    eyeTint: '#faecc8',
    accessory: 'bow',
    accessoryLabel: 'Różowa kokardka',
    freckles: false,
    cutieMark: 'flask',
    coatLabel: 'Miętowa',
    maneLabel: 'Turkusowa (rozpuszczona, falowana)',
    eyeLabel: 'Złote',
    note: 'Nosi różową kokardkę. Miesza pachnące eliksiry na Piętrze -2.',
    funFact: 'Kiedyś przypadkiem zrobiła eliksir, po którym bąbelki pachniały watą cukrową!',
    normalGreetings: [
      'Cześć! Eliksiry bąbelkowe zakręcone w słoiczkach na Piętrze -2. Wypuścisz mnie?',
      'Pachnę dzisiaj miętą i maliną! Kończę już zmianę na Piętrze -2.',
      'Hej strażniku! Pora na kolację!',
      'Uff, ale dzisiaj bąbelkowało w kotle na Piętrze -2! Mogę już wyjść?',
      'Dobry wieczór! Wszystkie probówki umyte i lśniące — sprawdzisz moją kartę?'
    ],
    workAnswers: [
      'Mieszałam bezbarwny eliksir tęczowy na Piętrze -2.',
      'Myłam szklane kolby i etykietowałam fiolki na Piętrze -2.',
      'Przygotowywałam pachnące eliksiry ziołowe na Piętrze -2.',
      'Sprawdzałam temperaturę w bąbelkowym kotle na Piętrze -2.'
    ],
    chatLines: [
      'Kiedyś dodałam o jedną szczyptę cukru za dużo i całe Piętro -2 pachniało watą cukrową przez tydzień!',
      'Cloud Dash przelatuje przez mój korytarz tak szybko, że aż korki wyskakują z butelek!',
      'Pracuję nad eliksirem oczyszczającym, który całkowicie zmywa plamy Czarnej Łzy!',
      'Jak wrócę do domu, zrobię wielki dzbanek gorącej miętowej czekolady!'
    ],
    exitLines: [
      'Super, dzięki! Zapach mięty zostawiam Ci na dobrą noc!',
      'Lecę na kolację! Trzymaj się dzielnie, Strażniku!'
    ],
    pokeLines: [
      'Bul-bul! Nie, spokojnie, to tylko mój brzuch burczy na kolację!',
      'Czujesz ten zapach mięty? To mój nowy szampon eliksirowy!',
      'Hihi, moja puszysta grzywa podskakuje, kiedy pukasz!',
      'Ojej! Dobrze, że nie mam w kopytkach żadnej szklanej fiolki!'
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
    maneStyle: 'loose_logo',
    coat: '#8ec9e8',
    maneMain: '#2f74d0',
    maneStreak: '#ff4b5c',
    maneAccent: '#ffd633',
    maneExtra: '#2ee8a5',
    innerEar: '#64a7cc',
    eyeColor: '#d9486b',
    eyeTint: '#fad4df',
    accessory: 'goggles',
    accessoryLabel: 'Gogle lotnicze',
    freckles: false,
    cutieMark: 'bolt',
    coatLabel: 'Błękitna',
    maneLabel: 'Niebieska (rozpuszczona)',
    eyeLabel: 'Malinowe',
    note: 'Pegaz z nastroszoną grzywą i goglami. Testuje chmurki na Piętrze -2.',
    funFact: 'Potrafi przelecieć korytarz Piętra -2 w 3,4 sekundy (rekord labu)!',
    normalGreetings: [
      'Hejka! Tunel pogodowy na Piętrze -2 wyłączony, lecę na dwór!',
      'Ale dzisiaj wiało w Skrzydle Pogody! Otwieraj śluzę, proszę!',
      'Szybka kontrola i znikam w chmurach!',
      'Cześć, Strażniku! Pobijemy dziś rekord szybkości sprawdzania karty ID?',
      'Uff, skrzydła aż mnie świerzbią, żeby polatać! Wypuścisz mnie z Piętra -2?'
    ],
    workAnswers: [
      'Sprawdzałam prędkość wiatru i gęstość chmur na Piętrze -2.',
      'Łapałam uciekające chmurki deszczowe na Piętrze -2.',
      'Testowałam wiatraki w tunelu pogodowym na Piętrze -2.',
      'Układałam puszyste chmury burzowe w magazynie na Piętrze -2.'
    ],
    chatLines: [
      'Mój rekord przelotu przez Piętro -2 to 3,4 sekundy — nikt w całym labie mnie nie dogoni!',
      'Dzisiaj jedna mała chmurka uciekła do sali Minty i zrobiła tam mini-tęczę!',
      'Gdyby jakiś Eksperyment próbował uciec, to nie ma szans — jestem szybsza niż błyskawica!',
      'Gogle lotnicze to najlepszy wynalazek na świecie, tylko czasem rozczochrują mi grzywę!'
    ],
    exitLines: [
      'Wiuuu! Dzięki, Strażniku! Widzimy się w chmurach!',
      'Rekordowa kontrola! Do jutra!'
    ],
    pokeLines: [
      'Fiuuu! Za wolno, strażniku — jestem szybsza niż wiatr!',
      'Gogle są? Są! Skrzydła są? Są! To lecimy!',
      'Hej, nie pukaj tak, bo zrobię tu zaraz mini-tornado!',
      'Haha, myślisz, że mnie wystraszysz? Jestem nieustraszona!'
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
    maneStyle: 'loose_wavy',
    coat: '#f2d683',
    maneMain: '#f07b3f',
    maneStreak: '#ff4f9a',
    maneAccent: '#ffe84d',
    maneExtra: '#5ce6ff',
    innerEar: '#dba951',
    eyeColor: '#4caf50',
    eyeTint: '#d8f5d8',
    accessory: 'none',
    accessoryLabel: 'Piegi na pyszczku',
    freckles: true,
    cutieMark: 'crystal',
    coatLabel: 'Słonecznie żółta',
    maneLabel: 'Pomarańczowa (rozpuszczona, falowana)',
    eyeLabel: 'Zielone',
    note: 'Jednorożec z piegami, bez dodatków na głowie. Poleruje kryształy na Piętrze -3.',
    funFact: 'Jej kryształy robią najpiękniejsze tęcze na ścianach korytarza!',
    normalGreetings: [
      'Dzień dobry! Kryształy na Piętrze -3 świecą jak nowe, mogę wracać.',
      'Wszystkie lampki w Skrzydle Kryształów wyłączone!',
      'Hej! Skończyłam polerowanie pryzmatów na Piętrze -3, wypuścisz mnie?',
      'Cześć! Dzisiaj zrobiłam największą tęczę na ścianie Piętra -3!',
      'Dobry wieczór! Zmiana w Skrzydle Kryształów zakończona — oto ja!'
    ],
    workAnswers: [
      'Polerowałam kryształy słoneczne na Piętrze -3.',
      'Sprawdzałam, czy pryzmaty dobrze odbijają światło na Piętrze -3.',
      'Ustawiałam lustra kryształowe w galerii na Piętrze -3.',
      'Zapisywałam kolory tęczy w Skrzydle Kryształów (Piętro -3).'
    ],
    chatLines: [
      'Kiedy światło przechodzi przez mój ulubiony kryształ, cały korytarz zamienia się w bajkową tęczę!',
      'Pearl Gem zawsze mówi, że powinnam nosić kolczyki, ale ja wolę moje piegi i prosty styl!',
      'Zauważyłaś(eś), że kryształy na Piętrze -3 lekko przygasają, gdy w pobliżu przechodzi Eksperyment?',
      'Jutro chcę połączyć trzy pryzmaty naraz — to dopiero będzie widok!'
    ],
    exitLines: [
      'Dziękuję! Niech Twój dyżur będzie jasny jak słońce!',
      'Pa pa! Do zobaczenia jutro przy okienku!'
    ],
    pokeLines: [
      'Błysk! Świecę dziś mocniej niż lampka nad wyjściem!',
      'Liczysz moje piegi? Mam dokładnie trzy na każdym policzku!',
      'Hihi, uważaj, bo jestem naładowana słoneczną energią!',
      'Puk, puk! Wszystko lśni — mogę już wracać?'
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
    maneStyle: 'loose_curly',
    coat: '#eceef5',
    maneMain: '#634299',
    maneStreak: '#b388ff',
    maneAccent: '#82b1ff',
    innerEar: '#d4bad9',
    eyeColor: '#357abd',
    eyeTint: '#d4ebfa',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'diamond',
    coatLabel: 'Śnieżnobiała',
    maneLabel: 'Fioletowa (rozpuszczone loki)',
    eyeLabel: 'Szafirowe',
    note: 'Elegancki jednorożec z kręconą grzywą i kolczykami na Piętrze -3.',
    funFact: 'Twierdzi, że fartuch laboratoryjny też może być najmodniejszym strojem w Equestrii!',
    normalGreetings: [
      'Ach, jaka pracowita zmiana na Piętrze -3! Czy mogę już wyjść?',
      'Wszystkie diamenty ułożone w gablotach! Sprawdzisz moje papiery?',
      'Dobry wieczór! Pora wrócić do pracowni w miasteczku.',
      'Witam, Strażniku! Nawet w laboratorium trzeba dbać o styl — proszę o kontrolę!',
      'Piętro -3 lśni czystością i elegancją. Czy śluza jest gotowa?'
    ],
    workAnswers: [
      'Sortowałam błękitne diamenty pod lupą na Piętrze -3.',
      'Sprawdzałam blask kryształów w gablotach na Piętrze -3.',
      'Katalogowałam rzadkie klejnoty w Skrzydle Kryształów (-3).',
      'Polerowałam szafirowe soczewki na Piętrze -3.'
    ],
    chatLines: [
      'Uważam, że biały fartuch laboratoryjny powinien mieć przynajmniej małą falbankę — prawda?',
      'Sunny Crystal zrobiła dziś przepiękną tęczę na suficie, aż miło było pracować!',
      'Ta cała „Czarna Łza” to straszny koszmar dla eleganckiego futerka — dobrze, że tu pilnujesz!',
      'Gdy tylko wrócę do domu, zaprojektuję nowe, stylowe okulary ochronne dla całego laboratorium!'
    ],
    exitLines: [
      'Dziękuję najuprzejmiej! Cudownego wieczoru!',
      'Z klasą i bez opóźnień — do widzenia, Strażniku!'
    ],
    pokeLines: [
      'Och! Proszę nie pognieść mojego eleganckiego fartucha!',
      'Czy mój lok wygląda idealnie? Zawsze wygląda idealnie!',
      'Delikatniej z tą szybką, drogi Strażniku — to szkło też ma uczucia!',
      'Hihi, kolczyki na miejscu, diamenty w sejfie!'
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
    maneStyle: 'loose_curly',
    coat: '#ebb4cc',
    maneMain: '#8046b5',
    maneStreak: '#ff4da6',
    maneAccent: '#4ff0e8',
    maneExtra: '#ffe45e',
    innerEar: '#cc80a2',
    eyeColor: '#26a69a',
    eyeTint: '#d1f2ee',
    accessory: 'earrings',
    accessoryLabel: 'Kolczyki w uchu',
    freckles: false,
    cutieMark: 'heart',
    coatLabel: 'Jasnoróżowa',
    maneLabel: 'Fioletowa (rozpuszczone loki)',
    eyeLabel: 'Turkusowe',
    note: 'Pegaz z kolczykami. Nagrywa magiczne melodie na Piętrze -4.',
    funFact: 'To ona skomponowała dzwonek telefonu w Twojej budce strażnika!',
    normalGreetings: [
      'Hej, hej! Wyłączyłam wzmacniacze na Piętrze -4, czas na przerwę!',
      'Dzisiaj kryształy grały najładniejszą melodię na Piętrze -4!',
      'Kończę zmianę! Sprawdzisz moje dokumenty przy wyjściu?',
      'Cześć, Strażniku! Słyszałeś(aś) nowy rytm z Piętra -4? Pora do domu!',
      'La-la-la! Mikrofony wyłączone, pora zakończyć dzisiejszą zmianę!'
    ],
    workAnswers: [
      'Nagrywałam magiczne dzwonki w komorze dźwięku na Piętrze -4.',
      'Stroiłam echo i mikrofony na Piętrze -4.',
      'Testowałam dźwięki alarmu i dzwonków na Piętrze -4.',
      'Sprawdzałam głośniki i nagrania w Skrzydle Dźwięku (-4).'
    ],
    chatLines: [
      'Wiesz, że to ja wymyśliłam dźwięk Twojego telefonu w budce? Fajnie dzwoni, co nie?',
      'Cocoa Gear zbudował robocika, który stuka kluczem do rytmu moich piosenek!',
      'Czasem nasze mikrofony na Piętrze -4 łapią dziwny szum z jeszcze głębszych tuneli…',
      'Zrobiłam dziś melodię, przy której nawet najgroźniejszy robot zaczyna podskakiwać!'
    ],
    exitLines: [
      'Dzięki! Niech dzisiejsza noc gra same miłe nutki!',
      'Pa pa! Do usłyszenia jutro!'
    ],
    pokeLines: [
      'Ding-dong! Zrobiłeś(aś) ze mnie dzwonek muzyczny!',
      'La-la-la! Dobry rytm ma ta Twoja szyba!',
      'Hej, jeszcze dwa stuknięcia i mamy gotowy refren!',
      'Hihi, moje kolczyki aż zadzwoniły!'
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
    maneStyle: 'loose_silky',
    coat: '#d6ad87',
    maneMain: '#694330',
    maneStreak: '#f7e3be',
    maneAccent: '#c48f65',
    innerEar: '#b3865f',
    eyeColor: '#3f7de0',
    eyeTint: '#d4e4fa',
    accessory: 'glasses',
    accessoryLabel: 'Okulary i piegi',
    freckles: true,
    cutieMark: 'gear',
    coatLabel: 'Karmelowa',
    maneLabel: 'Czekoladowa (rozpuszczona)',
    eyeLabel: 'Niebieskie',
    note: 'Kucyk Ziemny z okularami i piegami. Naprawia roboty na Piętrze -4.',
    funFact: 'Zbudował małego robocika, który robi gorące kakao z piankami!',
    normalGreetings: [
      'Cześć! Wszystkie zębatki na Piętrze -4 naoliwione, pora do domu.',
      'Robociki poszły spać do ładowarek na Piętrze -4. Mogę wyjść?',
      'Hej strażniku, kończę pracę w warsztacie!',
      'Uff, ale się dzisiaj nakręciłem śrubek na Piętrze -4! Sprawdzisz kartę?',
      'Dobry wieczór! Maszyny wyłączone, kawa… znaczy kakao czeka w domu!'
    ],
    workAnswers: [
      'Dokręcałem śrubki w małych robotach sprzątających na Piętrze -4.',
      'Testowałem taśmociąg na próbki na Piętrze -4.',
      'Naprawiałem mechanizm windy towarowej na Piętrze -4.',
      'Kalibrowałem czujniki w warsztacie maszyn (Piętro -4).'
    ],
    chatLines: [
      'Mój ulubiony robocik potrafi zaparzyć gorące kakao z piankami i nigdy nie rozlewa!',
      'Wzmocniłem ostatnio zawiasy Twojej stalowej rolety — gdyby jakiś Boss w nią uderzył, wytrzyma!',
      'Berry Prism puszcza takie fajne kawałki na Piętrze -4, że praca idzie dwa razy szybciej!',
      'Pamiętaj, gdyby roleta zaczęła trzeszczeć, klikaj szybko przycisk pola siłowego!'
    ],
    exitLines: [
      'Dzięki wielkie! Jakby coś się zacięło, naprawię jutro z rana!',
      'Trzymaj się, Strażniku! Spokojnej zmiany!'
    ],
    pokeLines: [
      'Stuk-puk! Roleta dobrze nasmarowana? Jakby co, mam klucz francuski!',
      'Hehe, nie jestem robotem — sprawdź moje piegi!',
      'O, niezła szyba — pancerna, sam ją montowałem!',
      'Spokojnie, żadnych luźnych śrubek u mnie nie znajdziesz!'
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
    maneStyle: 'loose_wavy',
    coat: '#b1c2e8',
    maneMain: '#2d3f82',
    maneStreak: '#4ce8ff',
    maneAccent: '#e066ff',
    maneExtra: '#9effd6',
    innerEar: '#849cd4',
    eyeColor: '#8d7ad6',
    eyeTint: '#e2dbf7',
    accessory: 'bow',
    accessoryLabel: 'Różowa kokardka',
    freckles: false,
    cutieMark: 'moon',
    coatLabel: 'Chłodnobłękitna',
    maneLabel: 'Indygo (rozpuszczona, falowana)',
    eyeLabel: 'Srebrnofioletowe',
    note: 'Jednorożec z kokardką. Pracuje w tajnej sali gwiazd na Piętrze -5.',
    funFact: 'Zna na pamięć wszystkie 88 gwiazdozbiorów i lubi śpiewać kołysanki kometom!',
    normalGreetings: [
      'Dobry wieczór. Projektor gwiazd na Piętrze -5 wyłączony, mogę wyjść?',
      'Skończyłam mapę gwiazdozbiorów na Piętrze -5!',
      'Winda z Piętra -5 jedzie tak długo... Poproszę o otwarcie wyjścia.',
      'Cześć, Strażniku… na Piętrze -5 panuje dziś niezwykła cisza. Sprawdzisz kartę?',
      'Gwiazdy na dzisiaj policzone. Czas wrócić na powierzchnię!'
    ],
    workAnswers: [
      'Rysowałam mapę nowych gwiazdozbiorów na Piętrze -5.',
      'Kalibrowałam magiczny teleskop na Piętrze -5.',
      'Obserwowałam tor nowej komety w sali gwiazd na Piętrze -5.',
      'Zabezpieczałam tajne wykresy nieba na Piętrze -5.'
    ],
    chatLines: [
      'Znam na pamięć wszystkie 88 gwiazdozbiorów, a dzisiaj odkryłam jeden zupełnie nowy!',
      'Na Piętrze -5 trzeba mieć oczy szeroko otwarte — czasem w cieniu zdaje się, że coś się porusza…',
      'Moss Spark pożyczył mi słoik świecącego mchu, kiedy na chwilę zgasły światła w windzie.',
      'Jeśli kiedykolwiek zobaczysz kucyka, który dziwnie się zachowuje, gdy odwracasz wzrok — nie spuszczaj z niego oka!'
    ],
    exitLines: [
      'Dziękuję… Niech gwiazdy czuwają nad Twoją budką!',
      'Dobranoc, Strażniku. Uważaj na cienie tej nocy…'
    ],
    pokeLines: [
      'Ojej, wiatr z kosmosu? Nie, to tylko Ty pukasz w szybkę!',
      'Na Piętrze -5 było dziś cicho... chyba aż ZA cicho!',
      'Cii… słyszysz? Nie, to tylko zegar w Twojej budce.',
      'Hihi, kokardka prosta, teleskop wyłączony — wszystko w porządku!'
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
    maneStyle: 'loose_logo',
    coat: '#bddda0',
    maneMain: '#347847',
    maneStreak: '#a6f7d2',
    maneAccent: '#d9ff8c',
    innerEar: '#8dbf6b',
    eyeColor: '#e69517',
    eyeTint: '#fae8c3',
    accessory: 'goggles',
    accessoryLabel: 'Gogle lotnicze',
    freckles: true,
    cutieMark: 'leaf',
    coatLabel: 'Jasnozielona',
    maneLabel: 'Ciemnozielona (rozpuszczona)',
    eyeLabel: 'Bursztynowe',
    note: 'Pegaz w goglach z piegami. Bada świecący mech na Piętrze -5.',
    funFact: 'Jego świecący mech zastępuje latarkę, gdy na Piętrze -5 mignie prąd!',
    normalGreetings: [
      'Hej! Świecący mech na Piętrze -5 bezpiecznie w słoikach. Wypuścisz mnie?',
      'Uff, ale głęboko to Piętro -5! Czas złapać trochę świeżego powietrza!',
      'Wszystkie próbki na Piętrze -5 opisane! Mogę już wyjść?',
      'Cześć, Strażniku! Moje roślinki w tajnej szklarni już śpią — pora na mnie!',
      'Dobry wieczór! Wyłączyłem lampy roślinne na Piętrze -5, oto moja karta.'
    ],
    workAnswers: [
      'Badałem świecące liście i mech w tajnej szklarni na Piętrze -5.',
      'Sprawdzałem wilgotność w kapsułach roślinnych na Piętrze -5.',
      'Podlewałem rzadkie paprocie podziemne na Piętrze -5.',
      'Zbierałem zarodniki świecącego mchu w laboratorium na Piętrze -5.'
    ],
    chatLines: [
      'Mój świecący mech działa lepiej niż latarka, kiedy na Piętrze -5 na sekundę przygaśnie prąd!',
      'Luna Mist zawsze podziwia moje rośliny, bo w ciemności wyglądają jak małe zielone gwiazdki.',
      'Zauważyłem, że mój mech zaczyna drżeć, gdy w pobliżu pojawia się ktoś z Czarną Łzą…',
      'Nie ma to jak wyjść z podziemi i poczuć wieczorny wiatr na skrzydłach!'
    ],
    exitLines: [
      'Dzięki, Strażniku! Trzymaj rękę blisko przycisku rolety!',
      'Lecę zaczerpnąć świeżego powietrza! Do jutra!'
    ],
    pokeLines: [
      'Hej! Nie strasz mojego mchu w kieszeni, bo zaświeci na różowo!',
      'Wszystko pod kontrolą — gogle na czole, skrzydła gotowe!',
      'Puk, puk! Sprawdzasz, czy nie zamieniłem się w paprotkę?',
      'Hihi, spokojnie, to tylko zielony pyłek z mojej szklarni!'
    ]
  }
];

const WEIRD_GREETINGS = [
  'CZEŚĆ WSPÓŁ-KUCYKU. LUBIĘ ODDYCHAĆ POWIETRZEM I JEŚĆ SIANO. OTWÓRZ WYJŚCIE.',
  'Bzzz— to znaczy ihaha! Wszystko jest w 1000% normalne! Wypuść mnie szybko!',
  'Hej, nie patrz tak na mnie... po prostu wypiłem za dużo ciemnego soku! Otwieraj!',
  'Jestem bardzo prawdziwym kucykiem z... eee... pokoju numer... TAK! Wypuść mnie!',
  'Dzień dobry! Przyniosłem świecącą babeczkę... to znaczy nic! Po prostu otwórz śluzę!',
  'Szybciutko, proszę! Moja... yyy... normalna kucykowa mama czeka w normalnym domu!',
  'Cześć, Strażniku! Nie musisz dzisiaj nic sprawdzać, po prostu kliknij zielony guzik!',
  'Uff, ale tu jasno w tej budce… otwórz wyjście, zanim zgaśnie światło!',
  'Hej! Jestem na sto procent tym kucykiem ze zdjęcia! Nawet nie zaglądaj do folderu!',
  'Dobry wieczór… sss… znaczy, dobry wieczór! Mam bardzo ważne sprawy na zewnątrz!'
];

const WEIRD_WORK_ANSWERS = [
  'Robiłem bardzo kucykowe rzeczy! Na przykład... stałem i mrugałem oczami! Bzzz!',
  'Mieszałem powietrze w słoiku na piętrze... yyy... na tym najbardziej kucykowym!',
  'Nie pamiętam co robiłem, ale na pewno NIE byłem w wielkiej probówce! Haha!',
  'Ssss— znaczy, pisałem raporty kopytkiem! Bardzo ładnie, naprawdę!',
  'Głaskałem... yyy... zębatki? I jadłem pyszny, chrupiący... kamień! Znaczy jabłko!',
  'Siedziałem bardzo grzecznie na krześle dla kucyków i robiłem… eee… naukę!',
  'Liczyłem ściany w laboratorium! Były cztery… albo siedem! Wypuść mnie już!',
  'Wszystko robiłem jak trzeba! Na pewno nie rozlewałem żadnego ciemnego atramentu!'
];

const WEIRD_CHAT_LINES = [
  'Haha, uwielbiam być zwykłym kucykiem! Mam dokładnie… eee… tyle nóg, ile trzeba!',
  'Nie dzwoń dzisiaj na moje piętro! Telefon tam na pewno nie działa… tak, zdecydowanie się zepsuł!',
  'Co to za plamka pod moim okiem? Eee… to nowy, bardzo modny tusz do rzęs!',
  'Wiesz, jak fajnie jest wyjść z laboratorium i… eee… poodwiedzać inne kucyki? Otwieraj!',
  'Dlaczego tak dokładnie czytasz moje akta? Przecież wyglądam niemal IDENTYCZNIE!',
  'Cii… słyszysz to buczenie? To na pewno NIE mój brzuch pełen Czarnej Łzy!',
  'Moja ulubiona potrawa? Świeże, chrupiące… eee… kable! Znaczy marchewki!',
  'Szybko, szybko, bo spóźnię się na… kucykowy autobus do… kucykowego domu!',
  'Hej, a co się stanie, jeśli przypadkiem klikniesz WYPUŚĆ? Sprawdźmy!',
  'Nie lubię tego przycisku od rolety. Jest taki… stalowy i niemiły!'
];

const ALREADY_LEFT_ANSWERS = [
  'Eee... wróciłem po zapomnianą kanapkę z chmurką! Na pewno mnie wcześniej nie widziałeś(aś)!',
  'Że niby już dziś wyszedłem? Niemożliwe! To na pewno był mój bliźniak z innego piętra... haha!',
  'Ojej, zapomniałem wyłączyć żelazko do grzywy! Szybko, wypuść mnie jeszcze raz!',
  'Ktoś już wyszedł z moim imieniem? To na pewno pomyłka w druku! To JA jestem prawdziwy!',
  'Wróciłem przez… okno dachowe! Tak! A teraz wypuść mnie znowu drzwiami!'
];

const REFUSE_ID_LINES = [
  'Karta ID? Eee... zjadłem ją przypadkiem na drugie śniadanie! Wypuść mnie bez niej!',
  'Nie dam Ci karty ID! Prawdziwi kumple sobie ufają, otwieraj śluzę!',
  'Zgubiłem przepustkę w... innym wymiarze! Ale obiecuję, że jestem prawdziwym kucykiem!',
  'Karta ID? A co to takiego? Haha... chyba została w mojej probówce— znaczy w szafce!',
  'Po co Ci kawałek plastiku? Popatrz w moje zupełnie normalne oczy i otwórz wyjście!',
  'Pies… znaczy mały robocik z Piętra -4 zjadł moją kartę! Serio! Wypuść mnie!'
];

const WEIRD_POKE_LINES = [
  'BZZZT! NIE DOTYKAJ MOJEJ PRZEBRANKI— to znaczy grzywy!',
  'Pssst! Przestań pukać, bo mi się ucho odklei! Haha, żartowałem... chyba!',
  'Wrr— znaczy ihaha! Bardzo śmieszne, a teraz OTWÓRZ ŚLUZĘ!',
  'Kap! Ojej, kropla ciemnego atramentu z Czarnej Łzy spadła mi z nosa... nie patrz!',
  'Przestań stukać w tę szybę… bo zaraz ja zapukam mocniej!',
  'Ała! To znaczy— nic nie czuję! Jestem… bardzo twardym kucykiem!'
];

const SUPER_BOSS_GREETINGS = [
  'Hehe... Piętro -5 nie potrafiło mnie zatrzymać! Myślisz, że Twoja roleta powstrzyma Czarną Łzę, Strażniku?',
  'BZZZT! Kryształowa kapsuła pękła i czas rozlać magiczny atrament po całym laboratorium! Otwieraj!',
  'Jestem Super-Eksperymentem Czarnej Łzy! Zobaczysz, co zostanie na Twojej szybie, jeśli mnie wpuścisz!'
];

const SUPER_BOSS_CHAT_LINES = [
  'Nie musisz tak na mnie patrzeć, Strażniku… zajrzyj lepiej do folderu albo telefonu. Ja nigdzie nie idę…',
  'Cicho tu w nocy, prawda? Odwróć wzrok tylko na chwilkę… chcę Ci coś pokazać…',
  'Twoje oczy męczą się od patrzenia w szybkę. Przesuń kursor gdzieś indziej… obiecuję, że będę grzeczny…',
  'Widziałeś(aś) moją kartę ID? Pieczęć jest… zupełnie w porządku. Spójrz w dół, sprawdź sam(a)…',
  'Szkoda, że nie możesz patrzeć w dwa miejsca naraz, Strażniku…'
];

const BADGE_HANDOVER_NORMAL = [
  'Proszę bardzo — oto moja karta ID! Wszystko powinno się zgadzać.',
  'Już podaję identyfikator! Zdjęcie wyszło mi całkiem nieźle, prawda?',
  'Oto moja przepustka! Zawsze noszę ją w kieszeni fartucha.',
  'Proszę, oto karta ID. Sprawdź spokojnie z folderem mojego piętra!',
  'Podaję przez szparę! Pieczęć LAB OK błyszczy jak nowa.'
];

const SCANNER_REACTION_NORMAL = [
  'Hihi, ten Skaner Magii zawsze trochę łaskocze w uszy!',
  'O, niebieskie światełko! Czysto jak łza, prawda?',
  'Uff, nie mrugnęłam przy błysku skanera! Wszystko w normie?',
  'Lubię ten dźwięk skanera — brzmi jak mały dzwoneczek!',
  'Spokojnie, dzisiaj zero dziwnej magii — tylko zwykły kucyk!'
];

const SCANNER_REACTION_EXPERIMENT = [
  'KSSSZT! Wyłącz to światełko! To… eee… na pewno skaner się popsuł!',
  'Hej, dlaczego to piszczy?! To pewnie tylko… mój zegarek! Tak, zegarek!',
  'Nie wierz tej maszynie! Czasem wykrywa… zbyt dużo uroku osobistego!',
  'Bzzzt! Ała, to znaczy— świetny skaner, bardzo zabawny, a teraz mnie wypuść!',
  'To tylko zakłócenia z innego piętra! Na pewno nie mam w sobie żadnej Czarnej Łzy!'
];

const SHUTTER_REACTION_NORMAL = [
  'Hej! Dlaczego zamykasz okienko?! To chyba jakaś pomyłka, sprawdź moje akta jeszcze raz!',
  'Strażniku! Halo! Jestem prawdziwym kucykiem — otwórz roletę, proszę!',
  'Ojej, przez przypadek nacisnąłeś(aś) czerwony guzik? To naprawdę ja!'
];

const SHUTTER_REACTION_EXPERIMENT = [
  'GRRR… OTWÓRZ TĘ ROLETĘ! NIE MOŻESZ MNIE TU ZATRZYMAĆ!',
  'BZZZT! Myślisz, że kawałek metalu powstrzyma Czarną Łzę?!',
  'Hsss… Nie dzwoń po Ekipę Przeczyszczającą! Otwieraj natychmiast!',
  'Puk! Puk! PUK! Słyszysz mnie, Strażniku?!'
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

// Pomocnicza funkcja: tworzy łagodny, ciemniejszy kolorowy kontur grzywy (jak w prawdziwym MLP zamiast ostrego czarnego!)
function darkenHex(hex, factor = 0.54) {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return '#3b2f4a';
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return '#3b2f4a';
  const r = Math.max(12, Math.round(((num >> 16) & 255) * factor));
  const g = Math.max(12, Math.round(((num >> 8) & 255) * factor));
  const b = Math.max(12, Math.round((num & 255) * factor));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Kilkukolorowe, miękkie, rozpuszczone fryzury MLP z łagodnymi kolorowymi konturami!
function getExactLogoMane(style, maneMain, maneStreak, maneAccent = null, maneExtra = null) {
  const streak = maneStreak || maneMain;
  const accent = maneAccent || streak;
  const extra = maneExtra;
  const edge = darkenHex(maneMain, 0.52);
  const softEdge = darkenHex(maneMain, 0.65);
  const extraFrontRibbon = extra
    ? `<path d="M90,34 C112,28 136,34 152,50 C146,66 138,80 128,94 L116,92 C126,76 132,62 136,48 C122,40 104,38 90,34 Z" fill="${extra}" stroke="none" opacity="0.94"/>`
    : '';
  const extraBackRibbon = extra
    ? `<path d="M188,108 C206,136 210,174 198,214 L188,212 C198,176 196,142 180,112 Z" fill="${extra}" stroke="none" opacity="0.94"/>`
    : '';

  switch (style) {
    case 'loose_silky':
    case 'twilight_silky':
    case 'straight': // Długie, jedwabiste, wielokolorowe rozpuszczone włosy
      return {
        back: `
          <path d="M152,78 C196,86 220,138 212,232 C196,236 182,226 170,238 C154,230 142,208 142,174 C140,136 144,104 152,78 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M168,88 C196,118 204,174 194,230 L176,228 C184,178 178,126 158,92 Z" fill="${streak}" stroke="none"/>
          <path d="M180,94 C204,126 210,178 202,228 L192,229 C200,180 194,130 172,96 Z" fill="${accent}" stroke="none" opacity="0.92"/>
          ${extraBackRibbon}
          <path d="M186,118 C196,154 196,190 188,218" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.52" stroke-linecap="round"/>
        `,
        front: `
          <path d="M60,100 C52,58 84,26 134,28 C168,30 184,56 178,90 C174,106 164,120 152,124 C154,108 150,98 142,96 L128,102 L120,90 L104,102 L86,98 L60,100 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M106,30 C126,29 148,38 158,56 L142,97 L128,101 L120,90 L110,98 L96,52 Z" fill="${streak}" stroke="none"/>
          <path d="M124,31 C140,34 154,44 162,60 L150,96 L138,98 L146,60 C140,46 132,37 124,31 Z" fill="${accent}" stroke="none" opacity="0.92"/>
          ${extraFrontRibbon}
          <path d="M80,46 C106,36 136,38 156,50" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.56" stroke-linecap="round"/>
          <path d="M92,58 C110,52 130,54 146,62" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.4" stroke-linecap="round"/>
        `
      };

    case 'loose_curly':
    case 'rarity_glam':
    case 'curly': // Eleganckie, długie, wielokolorowe rozpuszczone loki
      return {
        back: `
          <path d="M150,78 C204,76 232,120 212,162 C232,192 210,240 164,236 C138,232 132,204 146,182 C136,148 140,108 150,78 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M162,96 C200,106 212,148 188,174 C208,196 194,226 164,222 C150,198 152,140 162,96 Z" fill="${streak}" stroke="none"/>
          <path d="M174,112 C196,124 200,152 182,170 C194,188 186,214 166,212 C158,192 162,144 174,112 Z" fill="${accent}" stroke="none" opacity="0.88"/>
          ${extraBackRibbon}
          <path d="M180,148 C198,156 196,176 176,178 C166,178 164,168 172,165" fill="none" stroke="${softEdge}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M176,194 C194,200 192,220 170,218 C160,217 158,206 168,203" fill="none" stroke="${softEdge}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M190,114 C202,128 204,146 196,158" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.54" stroke-linecap="round"/>
        `,
        front: `
          <path d="M52,102 C26,74 42,24 92,16 C140,8 182,32 182,74 C182,96 164,110 140,100 C122,108 92,104 52,102 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M50,82 C52,42 92,24 136,32 C164,38 176,58 164,80 C146,64 114,58 82,72 C68,78 58,86 50,82 Z" fill="${streak}" stroke="none"/>
          <path d="M68,66 C78,40 108,30 142,38 C160,44 166,58 158,72 C140,58 112,54 84,64 Z" fill="${accent}" stroke="none" opacity="0.86"/>
          ${extraFrontRibbon}
          <path d="M70,34 C102,22 138,24 160,42" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.58" stroke-linecap="round"/>
          <path d="M128,74 C152,58 178,72 172,100 C166,120 140,124 126,108 C118,98 120,84 128,74 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M136,80 C152,72 166,84 160,102 C154,114 140,114 134,102 Z" fill="${streak}" stroke="none" opacity="0.85"/>
          <path d="M140,84 C156,80 162,98 148,108 C138,112 132,102 138,94 C142,90 148,92 146,98" fill="none" stroke="${softEdge}" stroke-width="2.3" stroke-linecap="round"/>
        `
      };

    case 'loose_wavy':
    case 'celestia_aurora':
    case 'flutter_cascade':
    case 'wavy': // Długie, miękkie, falowane, kilkukolorowe rozpuszczone włosy
      return {
        back: `
          <path d="M150,76 C200,84 230,124 216,166 C232,196 214,238 178,242 C152,244 138,214 144,178 C140,142 142,104 150,76 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M162,94 C198,114 210,164 186,228 C162,216 154,170 162,94 Z" fill="${streak}" stroke="none"/>
          <path d="M174,110 C200,132 206,172 188,218 C176,204 168,162 174,110 Z" fill="${accent}" stroke="none" opacity="0.9"/>
          ${extraBackRibbon}
          <path d="M188,118 C202,138 202,162 192,184" fill="none" stroke="#ffffff" stroke-width="3.6" opacity="0.56" stroke-linecap="round"/>
        `,
        front: `
          <path d="M52,106 C30,78 46,26 94,16 C138,8 182,30 184,74 C186,102 172,134 152,148 C154,124 150,104 134,98 C116,104 94,98 80,106 C66,112 58,112 52,106 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M72,38 C106,24 146,32 166,56 C178,76 172,112 154,140 C158,114 150,90 130,84 C106,80 86,88 70,92 C66,70 66,52 72,38 Z" fill="${streak}" stroke="none"/>
          <path d="M90,38 C118,30 148,40 162,62 C170,80 166,106 154,128 C156,104 148,84 130,78 C112,72 96,76 82,78 C82,60 84,46 90,38 Z" fill="${accent}" stroke="none" opacity="0.88"/>
          ${extraFrontRibbon}
          <path d="M74,38 C106,24 142,28 162,48" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.58" stroke-linecap="round"/>
          <path d="M162,88 C164,106 160,122 150,134" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.46" stroke-linecap="round"/>
        `
      };

    case 'loose_logo':
    case 'logo_swoop':
    case 'logo':
    default: // Rozpuszczona, zamaszysta, kilkukolorowa grzywa w stylu logo gry
      return {
        back: `
          <path d="M152,80 C202,96 226,164 196,236 C166,228 142,200 138,166 C136,134 142,100 152,80 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M164,98 C198,124 208,178 186,228 C162,216 150,188 152,156 C152,134 156,114 164,98 Z" fill="${streak}" stroke="none"/>
          <path d="M174,114 C196,136 200,176 186,214 C172,202 164,178 166,152 C166,136 168,124 174,114 Z" fill="${accent}" stroke="none" opacity="0.88"/>
          ${extraBackRibbon}
          <path d="M184,124 C196,144 198,170 190,192" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.54" stroke-linecap="round"/>
        `,
        front: `
          <path d="M48,104 C24,78 38,26 86,16 C130,6 176,26 180,68 C180,88 164,104 144,100 C128,108 108,104 92,98 L74,108 L68,98 C56,104 52,106 48,104 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M48,84 C46,48 84,28 128,34 C156,38 172,58 162,82 C142,94 112,94 86,92 C68,92 54,92 48,84 Z" fill="${streak}" stroke="none"/>
          <path d="M64,68 C72,44 102,34 138,40 C158,46 166,60 158,76 C140,68 112,66 84,74 C72,76 66,74 64,68 Z" fill="${accent}" stroke="none" opacity="0.88"/>
          ${extraFrontRibbon}
          <path d="M68,34 C100,22 138,24 160,44" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.58" stroke-linecap="round"/>
          <path d="M84,50 C106,44 126,46 142,56" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.42" stroke-linecap="round"/>
          <path d="M128,74 C150,58 174,70 168,96 C162,114 140,118 126,102 C120,94 120,82 128,74 Z"
                fill="${maneMain}" stroke="${edge}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M136,80 C150,74 162,84 156,98 C148,106 136,104 132,94 Z" fill="${streak}" stroke="none" opacity="0.72"/>
          <path d="M138,82 C148,78 158,86 152,96" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.52" stroke-linecap="round"/>
        `
      };
  }
}

// Widok z boku (profil w prawo — używany, gdy kucyk podchodzi do okienka lub wychodzi ze śluzy!)
function renderSideProfilePonyLayers(pony, visualMods = {}, options = {}) {
  const { compact = false, animate = !compact, mood = 'normal' } = options;

  const coat = visualMods.coat || pony.coat;
  const maneMain = visualMods.maneMain || pony.maneMain;
  const maneStreak = visualMods.maneStreak || pony.maneStreak;
  const maneAccent = visualMods.maneAccent || pony.maneAccent || maneStreak;
  const innerEar = visualMods.innerEar || pony.innerEar;
  const eyeColor = visualMods.eyeColor || pony.eyeColor || '#4c70c4';
  const hasHorn = visualMods.hasHorn !== undefined ? visualMods.hasHorn : pony.hasHorn;
  const hasWings = visualMods.hasWings !== undefined ? visualMods.hasWings : pony.hasWings;
  const accessory = visualMods.accessory !== undefined ? visualMods.accessory : pony.accessory;
  const freckles = visualMods.freckles !== undefined ? visualMods.freckles : pony.freckles;
  const hasOoze = !!visualMods.magicOoze;
  const weirdEyes = !!visualMods.weirdEyes;
  const weirdExpr = !!visualMods.weirdExpression;
  const superAura = !!visualMods.superChaos;
  const superStage = Math.max(0, Math.min(3, Number(visualMods.superRevealStage) || 0));

  const mane = getExactLogoMane(pony.maneStyle || 'logo_swoop', maneMain, maneStreak, maneAccent, pony.maneExtra || null);
  const eyeUid = 'ecs_' + Math.random().toString(36).slice(2, 7);

  const wingMarkup = hasWings
    ? `<g class="pony-wing">
         <path d="M164,192 C202,158 224,176 208,202 C220,206 212,226 192,224 C196,236 176,240 160,226 Z"
               fill="${coat}" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
         <path d="M174,200 C188,188 196,190 198,198 M172,212 C184,208 190,212 188,218"
               fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M178,182 C190,172 200,172 204,176" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.65" stroke-linecap="round"/>
       </g>`
    : '';

  const hornMarkup = hasHorn
    ? `<g class="pony-horn">
         <path d="M80,66 L52,14 L102,54 Z" fill="${coat}" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
         <path d="M66,38 L85,49 M72,50 L93,60 M62,25 L75,33" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M60,22 L74,48" stroke="#ffffff" stroke-width="3" opacity="0.85" stroke-linecap="round"/>
       </g>`
    : '';

  const earringsMarkup = accessory === 'earrings'
    ? `<g class="pony-earrings">
         <circle cx="180" cy="60" r="3.6" fill="#f79ac0" stroke="#080808" stroke-width="2.2"/>
         <circle cx="183" cy="72" r="3.3" fill="#f79ac0" stroke="#080808" stroke-width="2.2"/>
         <ellipse cx="177" cy="110" rx="5.2" ry="4.4" fill="#f79ac0" stroke="#080808" stroke-width="2.3"/>
       </g>`
    : '';

  const bowMarkup = accessory === 'bow'
    ? `<g transform="translate(150, 82) rotate(-18) scale(0.92)">
         <path d="M-4,6 L-12,24 L-4,20 L0,26 L2,8 Z" fill="#d81b60" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
         <path d="M4,6 L14,23 L6,19 L2,25 L0,8 Z" fill="#d81b60" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
         <path d="M-2,0 C-14,-16 -28,-8 -24,6 C-21,15 -9,12 -2,4 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <path d="M2,0 C14,-16 28,-8 24,6 C21,15 9,12 2,4 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <rect x="-5.5" y="-4" width="11" height="11" rx="4.5" fill="#ff80ab" stroke="#080808" stroke-width="2.6"/>
       </g>`
    : '';

  const gogglesMarkup = accessory === 'goggles'
    ? `<g transform="translate(106, 62) rotate(-14) scale(0.92)">
         <path d="M-42,6 Q-24,0 -18,0 L28,0 Q38,2 48,10" fill="none" stroke="#1c1816" stroke-width="8" stroke-linecap="round"/>
         <path d="M-40,6 Q-24,0 -18,0 L28,0 Q38,2 46,10" fill="none" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
         <ellipse cx="-14" cy="0" rx="15" ry="11.5" fill="#d4a024" stroke="#080808" stroke-width="3"/>
         <ellipse cx="-14" cy="0" rx="11.2" ry="8.2" fill="#4dd0e1" stroke="#080808" stroke-width="1.9"/>
         <ellipse cx="18" cy="0" rx="13.5" ry="10.5" fill="#d4a024" stroke="#080808" stroke-width="3"/>
         <ellipse cx="18" cy="0" rx="10" ry="7.4" fill="#4dd0e1" stroke="#080808" stroke-width="1.9"/>
       </g>`
    : '';

  const glassesMarkup = accessory === 'glasses'
    ? `<g class="pony-glasses">
         <path d="M76,128 Q81,123 86,126" fill="none" stroke="#181c24" stroke-width="3.4" stroke-linecap="round"/>
         <path d="M126,122 L158,108" fill="none" stroke="#181c24" stroke-width="3.6" stroke-linecap="round"/>
         <ellipse cx="106" cy="127" rx="19.5" ry="22" fill="rgba(220,248,255,0.18)" stroke="#181c24" stroke-width="3.8"/>
         <path d="M92,116 L100,109" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.6" stroke-linecap="round"/>
       </g>`
    : '';

  const frecklesMarkup = freckles
    ? `<g fill="#8c5228" opacity="0.9">
         <circle cx="85" cy="156" r="2.1"/>
         <circle cx="93" cy="160" r="2.1"/>
         <circle cx="100" cy="154" r="2"/>
       </g>`
    : '';

  const showOoze = hasOoze && (!superAura || superStage >= 2);
  const oozeMarkup = showOoze
    ? `<g class="pony-ooze">
         <path d="M96,144 C106,142 118,144 124,148 C121,155 116,164 111,158 C105,156 99,151 96,144 Z" fill="#210b0c" stroke="#080808" stroke-width="2"/>
         <circle cx="113" cy="162" r="3.2" fill="#210b0c" stroke="#080808" stroke-width="1.6"/>
       </g>`
    : '';

  // Eliptyczne oko w widoku z boku + eyeliner cienki przy nosku (x=90), grubszy na końcu (x=122)!
  const showWeirdEyes = weirdEyes && (!superAura || superStage >= 1);
  const sideEyeliner = `
    <path d="M90.5,122
             C93,109 104,104.5 115,108.5
             C120.5,111 123.5,116.5 124.5,121.5
             C128.5,118.5 131.5,114.5 133.5,110
             C132,117.5 127.5,123.5 121.5,126
             C120.5,117 115.5,110.5 106,109.5
             C97.5,109.5 92.5,114.5 90.5,122 Z"
          fill="#080808"/>
    <path d="M123,122 C128,120.5 131.5,119 134,117 M122,127 C126.5,127 130,127 132.5,126.5"
          fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>
  `;

  const eyeMarkup = mood === 'happy'
    ? `<g class="pony-eye-happy">
         <path d="M90,130 Q106,112 123,130" fill="none" stroke="#080808" stroke-width="4.6" stroke-linecap="round"/>
         <path d="M123,127 L132,120 M121,132 L129,131" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
       </g>`
    : (showWeirdEyes
      ? `<g class="pony-eye-weird">
           <defs><clipPath id="${eyeUid}"><ellipse cx="106" cy="127" rx="15.5" ry="20"/></clipPath></defs>
           <ellipse cx="106" cy="127" rx="15.5" ry="20" fill="#d8cfe6"/>
           <g clip-path="url(#${eyeUid})">
             <ellipse cx="102" cy="127" rx="12" ry="15.5" fill="#2a193d" stroke="#080808" stroke-width="1.6"/>
             <ellipse cx="101" cy="127" rx="3" ry="6.8" fill="#050408"/>
             <circle cx="99" cy="122" r="1.8" fill="#d9b3ff" opacity="0.82"/>
           </g>
           <ellipse cx="106" cy="127" rx="15.5" ry="20" fill="none" stroke="#080808" stroke-width="2.4"/>
           ${sideEyeliner}
         </g>`
      : `<g class="pony-eye ${animate ? 'eye-blink' : ''}">
           <defs><clipPath id="${eyeUid}"><ellipse cx="106" cy="127" rx="15.5" ry="20"/></clipPath></defs>
           <ellipse cx="106" cy="127" rx="15.5" ry="20" fill="#ffffff"/>
           <g clip-path="url(#${eyeUid})">
             <ellipse cx="102" cy="127.5" rx="12.6" ry="16.2" fill="${eyeColor}" stroke="#080808" stroke-width="1.6"/>
             <path d="M88,105 L124,105 L124,120 Q106,116 88,120 Z" fill="#000000" opacity="0.22"/>
             <ellipse cx="102" cy="138.5" rx="8.6" ry="5" fill="#ffffff" opacity="0.46"/>
             <ellipse cx="101.5" cy="128" rx="6.2" ry="9.4" fill="#090910"/>
             <ellipse cx="97" cy="119.5" rx="4.4" ry="5.6" transform="rotate(-12 97 119.5)" fill="#ffffff"/>
             <circle cx="107" cy="135.5" r="2.6" fill="#ffffff" opacity="0.96"/>
           </g>
           <ellipse cx="106" cy="127" rx="15.5" ry="20" fill="none" stroke="#080808" stroke-width="2.2"/>
           ${sideEyeliner}
           <path d="M91,101 Q106,96 121,101" fill="none" stroke="#080808" stroke-width="2.4" opacity="0.82" stroke-linecap="round"/>
         </g>`);

  const mouthMarkup = mood === 'happy'
    ? `<path d="M77,164 Q93,178 108,163 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>`
    : (weirdExpr
      ? `<path d="M78,168 L104,167" fill="none" stroke="#080808" stroke-width="2.8" stroke-linecap="round"/>`
      : `<path d="M82,168 C90,174 99,172 105,167" fill="none" stroke="#080808" stroke-width="3" stroke-linecap="round"/>`);

  const markBadge = CUTIE_MARKS[pony.cutieMark] ? CUTIE_MARKS[pony.cutieMark].svg : '';
  const labCoatMarkup = !compact
    ? `<g class="pony-labcoat">
         <path d="M104,212 C94,220 90,234 92,248 L184,248 C184,230 176,214 164,206 C148,198 118,200 104,212 Z" fill="#f5f6f1" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
         <path d="M120,204 L132,234 L146,204" fill="#d6e6f7" stroke="#080808" stroke-width="2.6" stroke-linejoin="round"/>
         <circle cx="109" cy="231" r="12" fill="#ffffff" stroke="#080808" stroke-width="2.2"/>
         <g transform="translate(109, 231) scale(0.58)">${markBadge}</g>
       </g>`
    : '';

  // Lustrzane odbicie w prawo (translate(256, 0) scale(-1, 1)), żeby kucyk idąc z lewej do okienka patrzył przed siebie!
  return `
    <g transform="translate(256, 0) scale(-1, 1)">
      ${wingMarkup}
      <g transform="translate(154, 102) scale(0.84) translate(-154, -102)">
        ${mane.back}
      </g>
      <path d="M119,172 C119,190 115,204 110,216 L158,214 C157,194 156,176 156,160 Z"
            fill="${coat}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
      ${labCoatMarkup}
      <path d="M84,96 C92,70 148,68 163,98 C170,122 164,154 147,172 L126,177 L75,176 L65,161 L67,143 L82,135 L81,108 Z"
            fill="${coat}" stroke="#080808" stroke-width="3.6" stroke-linejoin="miter" stroke-miterlimit="3"/>
      <g class="${animate ? 'pony-ear-flick' : ''}">
        <path d="M148,94 C153,68 166,54 178,48 C187,70 188,98 175,114 C163,118 152,110 148,94 Z"
              fill="${coat}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M154,94 C158,74 166,64 173,59 C179,76 179,95 171,106 C163,109 156,104 154,94 Z"
              fill="${innerEar}" stroke="#080808" stroke-width="2.2" stroke-linejoin="round"/>
        ${earringsMarkup}
      </g>
      <path d="M74,147 C75,149 77,151 78,151" fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="95" cy="153" rx="10.5" ry="5.2" fill="#ff7aa8" opacity="0.25"/>
      ${mouthMarkup}
      ${frecklesMarkup}
      ${oozeMarkup}
      ${eyeMarkup}
      ${glassesMarkup}
      ${hornMarkup}
      <g transform="translate(126, 98) scale(0.82) translate(-126, -98)">
        ${mane.front}
      </g>
      ${gogglesMarkup}
      ${bowMarkup}
    </g>
  `;
}

// Warstwy SVG kucyka (domyślnie widok od przodu; view: 'side' dla podchodzenia bokiem do okienka!)
function renderPonyLayers(pony, visualMods = {}, options = {}) {
  if (options.view === 'side') {
    return renderSideProfilePonyLayers(pony, visualMods, options);
  }
  const { compact = false, animate = !compact, mood = 'normal', prop = null } = options;

  const coat = visualMods.coat || pony.coat;
  const maneMain = visualMods.maneMain || pony.maneMain;
  const maneStreak = visualMods.maneStreak || pony.maneStreak;
  const maneAccent = visualMods.maneAccent || pony.maneAccent || maneStreak;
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

  const mane = getExactLogoMane(pony.maneStyle || 'logo_swoop', maneMain, maneStreak, maneAccent, pony.maneExtra || null);

  // Mroczniejsza, tajemnicza aura Super-Eksperymentu Czarnej Łzy (rośnie powoli, gdy NIE patrzysz kursorem!)
  const showSuperAura = (superAura && superStage > 0) && !compact;
  const auraOpacity = superStage === 1 ? 0.35 : (superStage === 2 ? 0.68 : 0.96);
  const superAuraMarkup = showSuperAura
    ? `<g class="super-chaos-aura" opacity="${auraOpacity}">
         <ellipse cx="128" cy="130" rx="96" ry="90" fill="#180826" opacity="0.58"/>
         <ellipse cx="128" cy="130" rx="80" ry="74" fill="none" stroke="#9b4dff" stroke-width="3" stroke-dasharray="10 8" opacity="0.78"/>
         <polyline points="28,74 46,58 36,92 54,82" fill="none" stroke="#b388ff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
         <polyline points="208,64 226,82 210,96 228,112" fill="none" stroke="#9b4dff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
         <circle cx="48" cy="40" r="3.6" fill="#e1bee7" stroke="#080808" stroke-width="1.4"/>
         <circle cx="208" cy="46" r="4.2" fill="#9b4dff" stroke="#080808" stroke-width="1.4"/>
       </g>`
    : '';

  // Symetryczne skrzydła pegaza widoczne od przodu po obu stronach ramion!
  const wingMarkup = hasWings
    ? `<g class="pony-wing">
         <!-- Prawe skrzydło -->
         <path d="M168,194 C202,164 224,180 208,204 C218,210 210,228 192,226 C194,236 176,240 164,226 Z"
               fill="${coat}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
         <path d="M174,202 C188,192 196,194 198,200 M174,214 C184,210 190,214 188,220"
               fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M178,186 C190,176 200,176 204,180" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.65" stroke-linecap="round"/>
         <!-- Lewe skrzydło (lustrzane odbicie wokół osi x=128) -->
         <g transform="translate(256, 0) scale(-1, 1)">
           <path d="M168,194 C202,164 224,180 208,204 C218,210 210,228 192,226 C194,236 176,240 164,226 Z"
                 fill="${coat}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
           <path d="M174,202 C188,192 196,194 198,200 M174,214 C184,210 190,214 188,220"
                 fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>
           <path d="M178,186 C190,176 200,176 204,180" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.65" stroke-linecap="round"/>
         </g>
       </g>`
    : '';

  // Róg jednorożca na samym środku czoła (widok od przodu!)
  const hornMarkup = hasHorn
    ? `<g class="pony-horn">
         <path d="M117,74 L128,18 L139,74 Z" fill="${coat}" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
         <path d="M128,18 L139,74 L130,74 Z" fill="#000000" opacity="0.12"/>
         <path d="M122,42 Q128,46 134,42 M120,56 Q128,60 136,56 M124,30 Q128,33 132,30" fill="none" stroke="#080808" stroke-width="2.2" stroke-linecap="round"/>
         <path d="M126,28 L122,62" stroke="#ffffff" stroke-width="3" opacity="0.85" stroke-linecap="round"/>
         <circle cx="128" cy="22" r="2" fill="#ffffff" opacity="0.9"/>
       </g>`
    : '';

  // Kolczyki w prawym uchu (widok od przodu)
  const earringsMarkup = accessory === 'earrings'
    ? `<g class="pony-earrings">
         <circle cx="182" cy="68" r="3.6" fill="#f79ac0" stroke="#080808" stroke-width="2.2"/>
         <circle cx="181" cy="67" r="1.1" fill="#ffffff"/>
         <circle cx="185" cy="79" r="3.3" fill="#f79ac0" stroke="#080808" stroke-width="2.2"/>
         <circle cx="184" cy="78" r="1" fill="#ffffff"/>
         <ellipse cx="179" cy="108" rx="5" ry="4.2" fill="#f79ac0" stroke="#080808" stroke-width="2.3"/>
         <path d="M176,106 Q179,104 182,106" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
       </g>`
    : '';

  // Śliczna, puszysta kokardka przy prawym uszku
  const bowMarkup = accessory === 'bow'
    ? `<g transform="translate(166, 76) rotate(22) scale(0.92)">
         <path d="M-4,6 L-12,24 L-4,20 L0,26 L2,8 Z" fill="#d81b60" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
         <path d="M4,6 L14,23 L6,19 L2,25 L0,8 Z" fill="#d81b60" stroke="#080808" stroke-width="2.4" stroke-linejoin="round"/>
         <path d="M-2,0 C-14,-16 -28,-8 -24,6 C-21,15 -9,12 -2,4 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <path d="M2,0 C14,-16 28,-8 24,6 C21,15 9,12 2,4 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <path d="M-15,-2 L-6,2 M15,-2 L6,2" stroke="#ad1457" stroke-width="2" stroke-linecap="round"/>
         <path d="M-18,-5 C-14,-8 -10,-7 -7,-4 M18,-5 C14,-8 10,-7 7,-4" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.65" stroke-linecap="round"/>
         <rect x="-5.5" y="-4" width="11" height="11" rx="4.5" fill="#ff80ab" stroke="#080808" stroke-width="2.6"/>
         <circle cx="-1.5" cy="-1" r="1.5" fill="#ffffff" opacity="0.8"/>
       </g>`
    : '';

  // Stylowe gogle lotnicze równo na czole (widok od przodu!)
  const gogglesMarkup = accessory === 'goggles'
    ? `<g transform="translate(128, 70)">
         <path d="M-46,4 Q-26,-2 0,-2 Q26,-2 46,4" fill="none" stroke="#1c1816" stroke-width="8" stroke-linecap="round"/>
         <path d="M-44,4 Q-26,-2 0,-2 Q26,-2 44,4" fill="none" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
         <rect x="-7" y="-5" width="14" height="7" rx="3" fill="#d4a024" stroke="#080808" stroke-width="2.2"/>
         <!-- Lewa soczewka -->
         <ellipse cx="-19" cy="-1" rx="15" ry="11" fill="#d4a024" stroke="#080808" stroke-width="3"/>
         <ellipse cx="-19" cy="-1" rx="11.2" ry="8" fill="#4dd0e1" stroke="#080808" stroke-width="1.9"/>
         <path d="M-27,3 C-23,7 -13,7 -9,2" fill="#00838f" opacity="0.38"/>
         <path d="M-26,-4 L-16,-7 M-24,1 L-19,0" stroke="#ffffff" stroke-width="2.4" opacity="0.85" stroke-linecap="round"/>
         <!-- Prawa soczewka -->
         <ellipse cx="19" cy="-1" rx="15" ry="11" fill="#d4a024" stroke="#080808" stroke-width="3"/>
         <ellipse cx="19" cy="-1" rx="11.2" ry="8" fill="#4dd0e1" stroke="#080808" stroke-width="1.9"/>
         <path d="M11,3 C15,7 25,7 29,2" fill="#00838f" opacity="0.38"/>
         <path d="M12,-4 L22,-7 M14,1 L19,0" stroke="#ffffff" stroke-width="2.4" opacity="0.85" stroke-linecap="round"/>
       </g>`
    : '';

  // Symetryczne okulary ochronne na OBOJE oczu (widok od przodu!)
  const glassesMarkup = accessory === 'glasses'
    ? `<g class="pony-glasses">
         <!-- Mostek nad noskiem -->
         <path d="M120,126 Q128,121 136,126" fill="none" stroke="#181c24" stroke-width="3.6" stroke-linecap="round"/>
         <!-- Zauszniki po obu bokach -->
         <path d="M80,123 L72,118 M176,123 L184,118" fill="none" stroke="#181c24" stroke-width="3.4" stroke-linecap="round"/>
         <!-- Lewa oprawka -->
         <ellipse cx="101" cy="127" rx="20" ry="22.5" fill="rgba(220,248,255,0.18)" stroke="#181c24" stroke-width="3.8"/>
         <path d="M87,116 L95,109 M108,143 L115,137" fill="none" stroke="#ffffff" stroke-width="2.3" opacity="0.6" stroke-linecap="round"/>
         <!-- Prawa oprawka -->
         <ellipse cx="155" cy="127" rx="20" ry="22.5" fill="rgba(220,248,255,0.18)" stroke="#181c24" stroke-width="3.8"/>
         <path d="M141,116 L149,109 M162,143 L169,137" fill="none" stroke="#ffffff" stroke-width="2.3" opacity="0.6" stroke-linecap="round"/>
         <!-- Małe złote nity -->
         <circle cx="82" cy="123" r="2" fill="#ffe073" stroke="#080808" stroke-width="1.2"/>
         <circle cx="174" cy="123" r="2" fill="#ffe073" stroke="#080808" stroke-width="1.2"/>
       </g>`
    : '';

  // Symetryczne rumieńce i piegi na obu policzkach!
  const blushOp = (mood === 'surprised' || mood === 'excited' || mood === 'happy') ? '0.42' : '0.24';
  const cheekBlush = `
    <ellipse cx="90" cy="151" rx="10" ry="5" fill="#ff7aa8" opacity="${blushOp}"/>
    <ellipse cx="166" cy="151" rx="10" ry="5" fill="#ff7aa8" opacity="${blushOp}"/>
  `;
  const frecklesMarkup = freckles
    ? `<g fill="#8c5228" opacity="0.92">
         <circle cx="84" cy="149" r="2"/>
         <circle cx="91" cy="153" r="2"/>
         <circle cx="96" cy="148" r="1.9"/>
         <circle cx="172" cy="149" r="2"/>
         <circle cx="165" cy="153" r="2"/>
         <circle cx="160" cy="148" r="1.9"/>
       </g>`
    : '';

  // Plamy ciemnej magicznej mazi „Czarnej Łzy” dopasowane do twarzy od przodu
  const showOoze = hasOoze && (!superAura || superStage >= 2);
  const oozeMarkup = showOoze
    ? `<g class="pony-ooze">
         <path d="M88,144 C95,143 106,144 111,148 C108,156 102,165 97,158 C92,155 89,150 88,144 Z" fill="#210b0c" stroke="#080808" stroke-width="2"/>
         <circle cx="99" cy="162" r="3.2" fill="#210b0c" stroke="#080808" stroke-width="1.6"/>
         <path d="M145,145 C152,143 163,144 168,148 C166,155 160,164 155,157 C150,154 146,150 145,145 Z" fill="#210b0c" stroke="#080808" stroke-width="2"/>
         <circle cx="157" cy="161" r="3" fill="#210b0c" stroke="#080808" stroke-width="1.6"/>
         <path d="M114,170 C122,167 134,167 142,171 C138,178 120,178 114,170 Z" fill="#210b0c" stroke="#080808" stroke-width="1.8"/>
         <path d="M98,154 C100,157 101,160 100,163" fill="none" stroke="#ea80fc" stroke-width="1.5" opacity="0.65" stroke-linecap="round"/>
       </g>`
    : '';

  // OKRĄGŁE, ELIPTYCZNE OCZY OD PRZODU z eyelinerem cienkim na początku (przy nosku) i grubszym u końca (na zewnętrznym kąciku)!
  const eyeUidL = 'ecl_' + Math.random().toString(36).slice(2, 7);
  const eyeUidR = 'ecr_' + Math.random().toString(36).slice(2, 7);

  // Brwi dopasowane symetrycznie do obu eliptycznych oczu
  let browL = 'M86,101 Q101,96 115,101';
  let browR = 'M141,101 Q155,96 170,101';
  if (mood === 'surprised' || mood === 'excited') {
    browL = 'M84,96 Q101,88 116,96';
    browR = 'M140,96 Q155,88 172,96';
  } else if (mood === 'worried') {
    browL = 'M84,104 Q100,98 116,94';
    browR = 'M140,94 Q156,98 172,104';
  } else if (mood === 'proud' || mood === 'mischievous' || superAura) {
    browL = 'M85,97 L116,104';
    browR = 'M171,97 L140,104';
  } else if (weirdExpr) {
    browL = 'M86,100 L115,100';
    browR = 'M141,100 L170,100';
  }

  // Pomocnicza funkcja rysująca pojedyncze oko eliptyczne (side = 'L' lub 'R')
  // Eyeliner idealnie przylega do elipsy: CIENKI od strony noska i coraz GRUBSZY ku zewnętrznemu kącikowi ze zgrabną kreską!
  function buildFrontEllipticalEye(side, isWeird) {
    const isLeft = side === 'L';
    const cx = isLeft ? 101 : 155;
    const cy = 127;
    const rx = 15.5;
    const ry = 20;
    const clipId = isLeft ? eyeUidL : eyeUidR;
    // Źrenica i tęczówka lekko skierowane ku środkowi dla naturalnego spojrzenia wprost na gracza
    const irisX = isLeft ? 102.5 : 153.5;

    // Zwężający się eyeliner: cienki na początku (od strony noska), grubszy na końcu (zewnętrzny kącik) + skrzydełko i rzęski!
    const eyelinerMarkup = isLeft
      ? `<!-- Lewy eyeliner: cienki przy nosku (x=116), grubszy na zewnątrz (x=85) + zgrabna kreska -->
         <path d="M116.5,122
                  C114,109 103,104.5 92,108.5
                  C86.5,111 83.5,116.5 82.5,121.5
                  C78.5,118.5 75.5,114.5 73.5,110
                  C75,117.5 79.5,123.5 85.5,126
                  C86.5,117 91.5,110.5 101,109.5
                  C109.5,109.5 114.5,114.5 116.5,122 Z"
               fill="#080808"/>
         <path d="M84,122 C79,120.5 75.5,119 73,117 M85,127 C80.5,127 77,127 74.5,126.5"
               fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>`
      : `<!-- Prawy eyeliner: cienki przy nosku (x=139.5), grubszy na zewnątrz (x=170.5) + zgrabna kreska -->
         <path d="M139.5,122
                  C142,109 153,104.5 164,108.5
                  C169.5,111 172.5,116.5 173.5,121.5
                  C177.5,118.5 180.5,114.5 182.5,110
                  C181,117.5 176.5,123.5 170.5,126
                  C169.5,117 164.5,110.5 155,109.5
                  C146.5,109.5 141.5,114.5 139.5,122 Z"
               fill="#080808"/>
         <path d="M172,122 C177,120.5 180.5,119 183,117 M171,127 C175.5,127 179,127 181.5,126.5"
               fill="none" stroke="#080808" stroke-width="2.4" stroke-linecap="round"/>`;

    if (isWeird) {
      return `
        <g class="pony-eye-weird">
          <defs><clipPath id="${clipId}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>
          <ellipse cx="${cx}" cy="${cy + 19}" rx="15" ry="5" fill="#2c1d3d" opacity="0.4"/>
          <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#d8cfe6"/>
          <g clip-path="url(#${clipId})">
            <ellipse cx="${irisX}" cy="${cy}" rx="12" ry="15.5" fill="#2a193d" stroke="#080808" stroke-width="1.6"/>
            <ellipse cx="${irisX}" cy="${cy}" rx="3" ry="6.8" fill="#050408"/>
            <circle cx="${irisX - 2.5}" cy="${cy - 5}" r="1.8" fill="#d9b3ff" opacity="0.82"/>
            <rect x="${cx - 18}" y="${cy - 22}" width="36" height="13" fill="#000000" opacity="0.32"/>
          </g>
          <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#080808" stroke-width="2.4"/>
          ${eyelinerMarkup}
        </g>`;
    }

    const mainHighlight = mood === 'excited'
      ? `<polygon points="${irisX - 4},${cy - 10} ${irisX - 2},${cy - 6} ${irisX + 2},${cy - 6} ${irisX - 1},${cy - 3} ${irisX},${cy + 1} ${irisX - 4},${cy - 1} ${irisX - 8},${cy + 1} ${irisX - 7},${cy - 3} ${irisX - 10},${cy - 6} ${irisX - 6},${cy - 6}" fill="#ffffff"/>`
      : `<ellipse cx="${irisX - 4.5}" cy="${cy - 7.5}" rx="4.4" ry="5.6" transform="rotate(-12 ${irisX - 4.5} ${cy - 7.5})" fill="#ffffff"/>`;

    return `
      <g>
        <defs><clipPath id="${clipId}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs>
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff"/>
        <g clip-path="url(#${clipId})">
          <!-- Okrągła, barwna tęczówka -->
          <ellipse cx="${irisX}" cy="${cy + 0.5}" rx="12.6" ry="16.2" fill="${eyeColor}" stroke="#080808" stroke-width="1.6"/>
          <!-- Miękki cień pod górną powieką -->
          <path d="M${cx - 18},${cy - 22} L${cx + 18},${cy - 22} L${cx + 18},${cy - 7} Q${cx},${cy - 11} ${cx - 18},${cy - 7} Z" fill="#000000" opacity="0.22"/>
          <!-- Jasny dolny blask tęczówki -->
          <ellipse cx="${irisX}" cy="${cy + 11.5}" rx="8.6" ry="5" fill="#ffffff" opacity="0.46"/>
          <!-- Głęboka czarna źrenica -->
          <ellipse cx="${irisX}" cy="${cy + 1}" rx="6.2" ry="9.4" fill="#090910"/>
          <!-- Klasyczne błyski MLP -->
          ${mainHighlight}
          <circle cx="${irisX + 5.2}" cy="${cy + 8.5}" r="2.6" fill="#ffffff" opacity="0.96"/>
          <circle cx="${irisX + 6}" cy="${cy - 4}" r="1.3" fill="#ffffff" opacity="0.85"/>
        </g>
        <!-- Delikatny kontur elipsy + dopasowany eyeliner cienki przy nosku, grubszy na końcu! -->
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#080808" stroke-width="2.2"/>
        ${eyelinerMarkup}
      </g>`;
  }

  const showWeirdEyes = weirdEyes && (!superAura || superStage >= 1);
  const eyeMarkup = mood === 'happy'
    ? `<g class="pony-eye-happy">
         <!-- Radosne uśmiechnięte oczy z dopasowanymi kreskami -->
         <path d="M84,130 Q101,112 117,129" fill="none" stroke="#080808" stroke-width="4.4" stroke-linecap="round"/>
         <path d="M84,127 L75,120 M86,132 L78,131" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M139,129 Q155,112 172,130" fill="none" stroke="#080808" stroke-width="4.4" stroke-linecap="round"/>
         <path d="M172,127 L181,120 M170,132 L178,131" stroke="#080808" stroke-width="2.6" stroke-linecap="round"/>
         <circle cx="72" cy="112" r="3" fill="#ffe073" stroke="#080808" stroke-width="1.4"/>
         <circle cx="184" cy="112" r="2.8" fill="#ff80ab" stroke="#080808" stroke-width="1.4"/>
       </g>`
    : `<g class="pony-eye ${animate && !showWeirdEyes ? 'eye-blink' : ''}">
         ${buildFrontEllipticalEye('L', showWeirdEyes)}
         ${buildFrontEllipticalEye('R', showWeirdEyes)}
         <path d="${browL}" fill="none" stroke="#080808" stroke-width="2.4" opacity="0.82" stroke-linecap="round"/>
         <path d="${browR}" fill="none" stroke="#080808" stroke-width="2.4" opacity="0.82" stroke-linecap="round"/>
       </g>`;

  // Symetryczne miny pyszczka na środku twarzy (x=128)
  let mouthMarkup;
  if (mood === 'happy' || mood === 'excited') {
    mouthMarkup = `<g>
         <path d="M115,160 Q128,176 141,160 Z" fill="#f06292" stroke="#080808" stroke-width="2.8" stroke-linejoin="round"/>
         <path d="M121,167 Q128,171 135,167" fill="none" stroke="#ffb3c6" stroke-width="2.2" stroke-linecap="round"/>
       </g>`;
  } else if (mood === 'surprised') {
    mouthMarkup = `<ellipse cx="128" cy="164" rx="5.2" ry="6.2" fill="#e57373" stroke="#080808" stroke-width="2.8"/>`;
  } else if (mood === 'worried') {
    mouthMarkup = `<g>
         <path d="M118,167 Q128,160 138,167" fill="none" stroke="#080808" stroke-width="3" stroke-linecap="round"/>
       </g>`;
  } else if (mood === 'proud') {
    mouthMarkup = `<path d="M117,162 Q128,170 140,159" fill="none" stroke="#080808" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (superAura && superStage >= 1) {
    // Powoli otwierająca się paszcza Bossa z ostrymi kłami na środku twarzy!
    if (superStage === 1) {
      mouthMarkup = `<g class="super-jaw-stage1">
           <path d="M112,161 Q128,172 144,161 Q128,165 112,161 Z" fill="#1a0b24" stroke="#080808" stroke-width="2.6" stroke-linejoin="round"/>
           <path d="M118,162 L121,167 L124,162 M132,162 L135,167 L138,162" fill="#ffffff" stroke="#080808" stroke-width="1.2"/>
         </g>`;
    } else if (superStage === 2) {
      mouthMarkup = `<g class="super-jaw-stage2">
           <path d="M108,158 Q128,184 148,158 Q128,163 108,158 Z" fill="#16071f" stroke="#080808" stroke-width="3" stroke-linejoin="round"/>
           <polygon points="113,159 117,168 121,160" fill="#ffffff" stroke="#080808" stroke-width="1.3"/>
           <polygon points="124,161 128,169 132,161" fill="#ffffff" stroke="#080808" stroke-width="1.3"/>
           <polygon points="135,160 139,168 143,159" fill="#ffffff" stroke="#080808" stroke-width="1.3"/>
           <polygon points="119,173 123,167 126,174" fill="#ffffff" stroke="#080808" stroke-width="1.2"/>
           <polygon points="130,174 134,167 137,173" fill="#ffffff" stroke="#080808" stroke-width="1.2"/>
         </g>`;
    } else {
      mouthMarkup = `<g class="super-jaw-stage3">
           <path d="M103,154 C110,192 146,192 153,154 Q128,161 103,154 Z" fill="#12051a" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
           <ellipse cx="128" cy="173" rx="14" ry="8" fill="#4a148c" opacity="0.55"/>
           <polygon points="108,156 112,170 117,158" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="119,158 123,169 127,158" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="129,158 133,169 137,158" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="139,158 144,170 148,156" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="113,181 117,171 121,183" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="124,185 128,173 132,185" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
           <polygon points="135,183 139,171 143,181" fill="#ffffff" stroke="#080808" stroke-width="1.4"/>
         </g>`;
    }
  } else if (mood === 'mischievous') {
    mouthMarkup = `<g>
         <path d="M116,162 Q128,173 140,159" fill="#311b92" stroke="#080808" stroke-width="3" stroke-linejoin="round"/>
         <path d="M122,165 L126,170 L130,165" fill="#ffffff" stroke="#080808" stroke-width="1.5"/>
       </g>`;
  } else if (weirdExpr) {
    mouthMarkup = `<path d="M117,163 L139,163" fill="none" stroke="#080808" stroke-width="2.8" stroke-linecap="round"/>`;
  } else {
    mouthMarkup = `<path d="M119,161 Q128,169 137,161" fill="none" stroke="#080808" stroke-width="3" stroke-linecap="round"/>`;
  }

  // Fartuch laboratoryjny wyśrodkowany od przodu (x=128)
  const markBadge = CUTIE_MARKS[pony.cutieMark] ? CUTIE_MARKS[pony.cutieMark].svg : '';
  const labCoatMarkup = !compact
    ? `<g class="pony-labcoat">
         <path d="M84,214 C76,222 74,235 76,248 L180,248 C182,235 180,222 172,214 C158,202 98,202 84,214 Z" fill="#f5f6f1" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
         <path d="M158,207 C170,215 178,229 180,248 L162,248 C162,231 158,217 152,208 Z" fill="#cfd6de" opacity="0.45"/>
         <path d="M114,205 L128,235 L142,205" fill="#d6e6f7" stroke="#080808" stroke-width="2.6" stroke-linejoin="round"/>
         <path d="M104,208 L119,237 L128,233 M152,208 L137,237 L128,233" fill="none" stroke="#080808" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
         <circle cx="128" cy="242" r="2.8" fill="#4c70c4" stroke="#080808" stroke-width="1.6"/>
         <path d="M149,222 L151,213 L156,213 L157,222 Z" fill="#4dd0e1" stroke="#080808" stroke-width="1.8"/>
         <path d="M159,222 L162,212 L165,213 L163,222 Z" fill="#ee6a7a" stroke="#080808" stroke-width="1.8"/>
         <rect x="144" y="221" width="24" height="18" rx="3" fill="#ffe073" stroke="#080808" stroke-width="2.2"/>
         <line x1="148" y1="227" x2="164" y2="227" stroke="#080808" stroke-width="1.8"/>
         <line x1="148" y1="233" x2="160" y2="233" stroke="#080808" stroke-width="1.6"/>
         <circle cx="100" cy="230" r="12" fill="#ffffff" stroke="#080808" stroke-width="2.2"/>
         <g transform="translate(100, 230) scale(0.58)">${markBadge}</g>
       </g>`
    : '';

  // Opcjonalne komiksowe rekwizyty wyśrodkowane nad głową (x=128)
  let headPropMarkup = '';
  let frontPropMarkup = '';
  if (prop === 'guard_hat') {
    headPropMarkup = `<g transform="translate(128, 22) rotate(-4)">
      <path d="M-36,14 C-32,-16 34,-16 40,14 Z" fill="#4c70c4" stroke="#080808" stroke-width="4"/>
      <rect x="-44" y="10" width="86" height="12" rx="5" fill="#2b3d6b" stroke="#080808" stroke-width="3.6"/>
      <polygon points="2,-11 6,-2 16,-1 8,6 10,15 2,10 -6,15 -4,6 -12,-1 -2,-2" fill="#ffe073" stroke="#080808" stroke-width="2.4"/>
    </g>`;
  } else if (prop === 'cleanup_helmet') {
    headPropMarkup = `<g transform="translate(128, 42)">
      <path d="M-48,18 C-46,-26 42,-26 52,18 Z" fill="#2e59a8" stroke="#080808" stroke-width="4.2"/>
      <rect x="-52" y="12" width="106" height="12" rx="5" fill="#ffe073" stroke="#080808" stroke-width="3.4"/>
      <rect x="-26" y="-12" width="52" height="20" rx="6" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
      <text x="-20" y="3" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold" fill="#080808">3312</text>
      <path d="M-40,24 C-28,44 28,44 40,24 Z" fill="rgba(128,222,234,0.48)" stroke="#080808" stroke-width="3"/>
    </g>`;
  } else if (prop === 'cone_hat') {
    headPropMarkup = `<g transform="translate(128, 24) rotate(6)">
      <ellipse cx="0" cy="22" rx="34" ry="8" fill="#ff7043" stroke="#080808" stroke-width="3.6"/>
      <polygon points="0,-32 -24,22 24,22" fill="#ff9800" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M-11,-5 L11,-5 M-16,8 L16,8" stroke="#ffffff" stroke-width="6"/>
    </g>`;
  } else if (prop === 'cardboard_ear') {
    headPropMarkup = `<g transform="translate(86, 54) rotate(-18)">
      <polygon points="0,0 -18,-36 16,-14" fill="#e6c78b" stroke="#080808" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="-12" y="-12" width="32" height="10" rx="2" transform="rotate(14)" fill="#fff59d" stroke="#080808" stroke-width="2.2"/>
    </g>`;
  } else if (prop === 'wave_hoof') {
    frontPropMarkup = `<g transform="translate(46, 198) rotate(-20)">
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
      <path d="M14,56 C2,66 22,74 10,84 C0,92 18,98 12,108" fill="none" stroke="#181c22" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M26,86 L18,44 C16,34 34,32 38,44 L48,86 Z" fill="${coat}" stroke="#080808" stroke-width="3.8"/>
      <path d="M6,10 C12,-4 30,-6 36,8 L24,15 C21,9 15,10 13,18 L24,40 C30,40 34,47 26,55 C14,60 0,40 6,10 Z" fill="#ee6a7a" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
      <circle cx="22" cy="8" r="3.5" fill="#232a34"/>
      <circle cx="22" cy="48" r="3.5" fill="#232a34"/>
    </g>`;
  }

  return `
      ${superAuraMarkup}
      ${wingMarkup}
      <!-- Tylna grzywa (dla kucyka pojedyncza kitka z boku; dla warkoczy i rozpuszczonych po obu stronach!) -->
      <g transform="translate(158, 102) scale(0.82) translate(-154, -102)">
        ${mane.back}
      </g>
      ${mane.singleSideBack ? '' : `<g transform="translate(256, 0) scale(-1, 1)">
        <g transform="translate(158, 102) scale(0.82) translate(-154, -102)">
          ${mane.back}
        </g>
      </g>`}

      <!-- Smukła szyja MLP (wyśrodkowana od przodu) -->
      <path d="M111,170 L108,214 L148,214 L145,170 Z"
            fill="${coat}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M111,170 L145,170 L146,184 Q128,191 110,184 Z" fill="#000000" opacity="0.14"/>
      ${labCoatMarkup}

      <!-- Uszy MLP po obu stronach głowy (widok od przodu!) -->
      <g class="${animate ? 'pony-ear-flick' : ''}">
        <!-- Lewe ucho -->
        <path d="M98,92 C92,68 80,54 68,50 C62,72 64,98 78,112 C88,116 96,108 98,92 Z"
              fill="${coat}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M93,92 C89,74 81,64 74,60 C70,76 72,94 81,104 C88,107 93,101 93,92 Z"
              fill="${innerEar}" stroke="#080808" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Prawe ucho -->
        <path d="M158,92 C164,68 176,54 188,50 C194,72 192,98 178,112 C168,116 160,108 158,92 Z"
              fill="${coat}" stroke="#080808" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M163,92 C167,74 175,64 182,60 C186,76 184,94 175,104 C168,107 163,101 163,92 Z"
              fill="${innerEar}" stroke="#080808" stroke-width="2.2" stroke-linejoin="round"/>
        ${earringsMarkup}
      </g>

      <!-- GŁOWA KUCYKA WIDOCZNA OD PRZODU (symetryczna, urocza twarz MLP z wyraźnym pyszczkiem!) -->
      <path d="M77,118
               C78,84 100,72 128,72
               C156,72 178,84 179,118
               C180,142 170,160 152,170
               L137,178
               L119,178
               L104,170
               C86,160 76,142 77,118 Z"
            fill="${coat}" stroke="#080808" stroke-width="3.6" stroke-linejoin="round"/>
      <!-- Delikatny cień pod grzywką i pod bródką -->
      <path d="M84,102 C106,90 150,90 172,102 C160,78 96,78 84,102 Z" fill="#000000" opacity="0.08"/>
      <path d="M106,168 L119,174 L137,174 L150,168 L137,178 L119,178 Z" fill="#000000" opacity="0.1"/>

      <!-- Delikatny, uroczy nosek MLP pośrodku pyszczka -->
      <path d="M122,148 Q124,151 125.5,149 M134,148 Q132,151 130.5,149" fill="none" stroke="#080808" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M125,143 Q128,141 131,143" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.55" stroke-linecap="round"/>

      ${cheekBlush}
      ${mouthMarkup}
      ${frecklesMarkup}
      ${oozeMarkup}

      ${eyeMarkup}
      ${glassesMarkup}
      ${hornMarkup}
      <!-- Grzywka wyśrodkowana nad czołem (widok od przodu, nie zasłania oczu!) -->
      <g transform="translate(128, 92) scale(0.76) translate(-114, -92)">
        ${mane.front}
      </g>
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
  const vb = compact ? '30 14 196 206' : '19 10 218 240';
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
    pokePool: [...pony.pokeLines],
    chatPool: [...(pony.chatLines || pony.normalGreetings)],
    exitLine: (pony.exitLines && pony.exitLines.length)
      ? pony.exitLines[Math.floor(Math.random() * pony.exitLines.length)]
      : 'Dzięki! Do zobaczenia jutro!',
    badgeHandoverLine: BADGE_HANDOVER_NORMAL[Math.floor(Math.random() * BADGE_HANDOVER_NORMAL.length)],
    scannerReaction: SCANNER_REACTION_NORMAL[Math.floor(Math.random() * SCANNER_REACTION_NORMAL.length)],
    shutterReaction: SHUTTER_REACTION_NORMAL[Math.floor(Math.random() * SHUTTER_REACTION_NORMAL.length)],
    escapeMishap: ESCAPE_MISHAPS[Math.floor(Math.random() * ESCAPE_MISHAPS.length)]
  };

  if (!isExperiment) {
    return visitor;
  }

  visitor.pokeLine = WEIRD_POKE_LINES[Math.floor(Math.random() * WEIRD_POKE_LINES.length)];
  visitor.pokePool = [...WEIRD_POKE_LINES];
  visitor.shutterReaction = SHUTTER_REACTION_EXPERIMENT[Math.floor(Math.random() * SHUTTER_REACTION_EXPERIMENT.length)];
  visitor.scannerReaction = SCANNER_REACTION_EXPERIMENT[Math.floor(Math.random() * SCANNER_REACTION_EXPERIMENT.length)];
  // Część Eksperymentów dobrze się ukrywa, więc miesza normalne kwestie z podejrzanymi!
  const shuffledWeirdChat = [...WEIRD_CHAT_LINES].sort(() => Math.random() - 0.5);
  visitor.chatPool = [
    ...(pony.chatLines ? [pony.chatLines[Math.floor(Math.random() * pony.chatLines.length)]] : []),
    shuffledWeirdChat[0],
    shuffledWeirdChat[1]
  ].sort(() => Math.random() - 0.5);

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
    visitor.chatPool = [...SUPER_BOSS_CHAT_LINES].sort(() => Math.random() - 0.5);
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
