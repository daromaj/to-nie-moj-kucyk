// Ręcznie rysowane scenki komiksowe — pełnowymiarowe, wyraziste kucyki 1:1 ze stylem logo gry!
// Wszystkie 16 kadrów (8 intro + 2 po Dniu 1 + 2 po Dniu 2 + 2 Finał + Boss Fail + Game Over)
// korzystają z pełnego rysownika kucyków (MLP_LAB.renderPonyLayers), aby postaci dominowały w kadrze!

(function () {
  function getPony(id) {
    const roster = (window.MLP_LAB && window.MLP_LAB.PONY_ROSTER) || [];
    return roster.find(p => p.id === id) || roster[0];
  }

  // Umieszcza pełnowymiarowego kucyka w kadrze (x, y = środek postaci; flip=true patrzy w PRAWO!)
  function placePony(ponyId, x, y, scale = 0.84, opts = {}) {
    if (!window.MLP_LAB || !window.MLP_LAB.renderPonyLayers) return '';
    const pony = typeof ponyId === 'string' ? getPony(ponyId) : ponyId;
    if (!pony) return '';
    const {
      flip = false,
      visualMods = {},
      mood = 'normal',
      prop = null,
      animClass = '',
      rotate = 0
    } = opts;
    const sx = flip ? -scale : scale;
    const layers = window.MLP_LAB.renderPonyLayers(pony, visualMods, {
      compact: false,
      animate: false,
      mood,
      prop
    });
    const inner = `<g transform="translate(${x}, ${y}) rotate(${rotate}) scale(${sx}, ${scale}) translate(-122, -132)">${layers}</g>`;
    return animClass ? `<g class="${animClass}">${inner}</g>` : inner;
  }

  // Specjalny kucyk-dowódca Ekipy Przeczyszczającej (3312) w hełmie z daszkiem!
  const CLEANUP_COMMANDER = {
    id: 'cleanup_commander',
    name: 'Dowódca 3312',
    maneStyle: 'spiky',
    coat: '#dfe8f5',
    maneMain: '#1f3566',
    maneStreak: '#40c4ff',
    innerEar: '#9cb6db',
    eyeTint: '#e3f2fd',
    hasHorn: false,
    hasWings: true,
    accessory: 'none',
    freckles: false,
    cutieMark: 'bolt'
  };

  // Super-Eksperyment Chaosu z Piętra -5 (tajemniczy, wyrazisty boss z elektryczną aurą!)
  const SUPER_CHAOS_PONY = {
    id: 'super_chaos',
    name: 'Super-Eksperyment Chaosu',
    maneStyle: 'logo',
    coat: '#c9b8eb',
    maneMain: '#281642',
    maneStreak: '#c542e8',
    innerEar: '#9a4cc4',
    eyeTint: '#d8ffcb',
    hasHorn: true,
    hasWings: false,
    accessory: 'none',
    freckles: false,
    cutieMark: 'star'
  };

  // === WERSJA PIONOWA NA TELEFON (viewBox="0 0 340 420") — DUŻY KUCYK W CENTRUM, ZERO PRZYCINANIA! ===
  function drawPortraitCutsceneSVG(sceneId, uid) {
    const commonDefs = `<defs>
      <clipPath id="${uid}_clip">
        <rect x="6" y="6" width="328" height="408" rx="12"/>
      </clipPath>
      <filter id="${uid}_sketch" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <linearGradient id="${uid}_scan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#9b4dff" stop-opacity="0.14"/>
        <stop offset="50%" stop-color="#ea80fc" stop-opacity="0.94"/>
        <stop offset="100%" stop-color="#9b4dff" stop-opacity="0.14"/>
      </linearGradient>
    </defs>`;

    const chalkBg = `
      <rect x="0" y="0" width="340" height="420" fill="#2c8a4a"/>
      <path d="M22,0 L34,420 M96,0 L84,420 M176,0 L188,420 M254,0 L242,420 M318,0 L328,420"
            stroke="#3ca85c" stroke-width="26" opacity="0.26"/>
      <circle cx="24" cy="24" r="3" fill="#ffffff" opacity="0.22"/>
      <circle cx="38" cy="24" r="2.2" fill="#ffffff" opacity="0.18"/>
      <circle cx="316" cy="396" r="3" fill="#ffffff" opacity="0.22"/>
      <circle cx="302" cy="396" r="2.2" fill="#ffffff" opacity="0.18"/>
    `;

    const frameBorder = `<rect x="6" y="6" width="328" height="408" rx="12" fill="none" stroke="#080808" stroke-width="5"/>`;

    const wrapPanel = (bg, content) => `<svg viewBox="0 0 340 420" class="cutscene-svg cutscene-svg-portrait" xmlns="http://www.w3.org/2000/svg">
      ${commonDefs}
      <g clip-path="url(#${uid}_clip)">
        ${bg}
        <g filter="url(#${uid}_sketch)">
          ${content}
        </g>
      </g>
      ${frameBorder}
    </svg>`;

    switch (sceneId) {
      /* === PROLOG KADR 1 (PIONOWY): WITAJ, NOWY STRAŻNIKU! === */
      case 'prologue_guard':
        return wrapPanel(chalkBg, `
          <!-- Rury i półki laboratorium wysoko w tle (z dala od głowy!) -->
          <path d="M6,20 L334,20" stroke="#2c333d" stroke-width="6.5"/>
          <path d="M10,28 Q78,44 148,22" fill="none" stroke="#181c22" stroke-width="3.2"/>
          <rect x="16" y="88" width="46" height="6" rx="2" fill="#5e6570" stroke="#080808" stroke-width="2.2"/>
          <path d="M22,88 L26,66 L34,66 L38,88 Z" fill="#4dd0e1" stroke="#080808" stroke-width="2.2"/>
          <rect x="44" y="72" width="11" height="16" rx="3" fill="#ea80fc" stroke="#080808" stroke-width="2"/>

          <!-- Blask za bohaterką -->
          <circle cx="170" cy="176" r="96" fill="#ffe073" opacity="0.18"/>
          <path d="M58,82 L82,110 M282,82 L258,110 M40,174 L68,174 M300,174 L272,174" stroke="#ffe073" stroke-width="4" stroke-linecap="round" opacity="0.65"/>

          <!-- DUŻA, RADOŚNIE MACHAJĄCA BLUE SKETCH W CENTRUM KADRU! -->
          ${placePony('blue_sketch', 164, 178, 1.06, {
            flip: true,
            mood: 'happy',
            prop: 'wave_hoof',
            animClass: 'cs-anim-bob'
          })}

          <!-- Komiksowe DZIŃ-DZIŃ! w prawym górnym rogu -->
          <g transform="translate(218, 22) rotate(6)">
            <rect x="0" y="0" width="98" height="28" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="11" y="19.5" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">DZIŃ-DZIŃ!</text>
          </g>

          <!-- Zgrabna półka z zestawem Strażnika POD postacią (czapka, klucz, kakao) -->
          <g transform="translate(18, 286)">
            <rect x="0" y="0" width="304" height="114" rx="14" fill="#ffffff" stroke="#080808" stroke-width="4"/>
            <!-- Czapka Strażnika -->
            <g transform="translate(18, 16)">
              <path d="M12,30 Q40,2 68,30 Z" fill="#2c5ba8" stroke="#080808" stroke-width="3.2"/>
              <rect x="6" y="28" width="68" height="11" rx="5" fill="#183260" stroke="#080808" stroke-width="3"/>
              <polygon points="40,10 43,17 50,17 44.5,21.5 46.5,28 40,24 33.5,28 35.5,21.5 30,17 37,17" fill="#ffe073" stroke="#080808" stroke-width="1.8"/>
              <text x="40" y="57" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#2b4a8c">CZAPKA</text>
            </g>
            <!-- Złoty klucz -->
            <g transform="translate(114, 20)">
              <circle cx="18" cy="20" r="13" fill="#ffe073" stroke="#080808" stroke-width="3.2"/>
              <circle cx="18" cy="20" r="4.5" fill="#ffffff" stroke="#080808" stroke-width="2.2"/>
              <path d="M31,20 L68,20 L68,31 M58,20 L58,29" fill="none" stroke="#080808" stroke-width="4.2" stroke-linecap="round"/>
              <text x="38" y="53" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#9a6b00">KLUCZ</text>
            </g>
            <!-- Kubek kakao -->
            <g transform="translate(220, 12)">
              <path d="M16,6 Q12,0 16,-4 M28,6 Q24,0 28,-4" fill="none" stroke="#080808" stroke-width="2.2" stroke-linecap="round"/>
              <rect x="6" y="12" width="36" height="32" rx="6" fill="#ffefc7" stroke="#080808" stroke-width="3.2"/>
              <path d="M42,18 C52,18 52,34 42,34" fill="none" stroke="#080808" stroke-width="3.2"/>
              <ellipse cx="24" cy="14" rx="14" ry="4" fill="#6d4c41" stroke="#080808" stroke-width="2"/>
              <circle cx="19" cy="13" r="3" fill="#ffffff"/>
              <circle cx="29" cy="14" r="2.6" fill="#ffffff"/>
              <text x="26" y="61" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#6d4c41">KAKAO</text>
            </g>
            <!-- Etykieta na dole -->
            <rect x="46" y="83" width="212" height="23" rx="8" fill="#ffe073" stroke="#080808" stroke-width="2.6"/>
            <text x="152" y="99" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold">TWÓJ ZESTAW STRAŻNIKA!</text>
          </g>
        `);

      /* === PROLOG KADR 2 (PIONOWY): 6 PIĘTER LABORATORIUM MLP === */
      case 'prologue_lab':
        return wrapPanel(chalkBg, `
          <!-- Rura i znaczek windy w tle -->
          <path d="M6,20 L334,20" stroke="#2c333d" stroke-width="6"/>
          <g transform="translate(18, 28) rotate(-5)">
            <rect x="0" y="0" width="84" height="26" rx="8" fill="#ff80ab" stroke="#080808" stroke-width="2.8"/>
            <text x="11" y="18" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">BZZZT!</text>
          </g>

          <!-- DUŻA BLUE SKETCH u góry w centrum — przedstawia 6 pięter! -->
          ${placePony('blue_sketch', 176, 134, 0.94, {
            flip: false,
            mood: 'proud',
            animClass: 'cs-anim-bob'
          })}

          <!-- Czytelny schemat 6 pięter + szybu windy POD postacią -->
          <g transform="translate(16, 224)">
            <rect x="0" y="0" width="248" height="178" rx="12" fill="#f7f9f7" stroke="#080808" stroke-width="4"/>
            <rect x="0" y="144" width="248" height="34" rx="8" fill="#d9b3f0"/>
            <line x1="0" y1="29" x2="248" y2="29" stroke="#080808" stroke-width="2.4"/>
            <line x1="0" y1="58" x2="248" y2="58" stroke="#080808" stroke-width="2.4"/>
            <line x1="0" y1="87" x2="248" y2="87" stroke="#080808" stroke-width="2.4"/>
            <line x1="0" y1="116" x2="248" y2="116" stroke="#080808" stroke-width="2.4"/>
            <line x1="0" y1="145" x2="248" y2="145" stroke="#080808" stroke-width="2.6"/>
            <text x="12" y="20" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">0 • Wyjście i Szkicownia</text>
            <text x="12" y="49" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">-1 • Magia i Księgi</text>
            <text x="12" y="78" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">-2 • Eliksiry i Chmury</text>
            <text x="12" y="107" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">-3 • Kryształy i Moda</text>
            <text x="12" y="136" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">-4 • Maszyny i Roboty</text>
            <text x="12" y="167" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold" fill="#6d1b7b">-5 • TAJNE! ⚡🔒</text>

            <!-- Szyb windy po prawej -->
            <rect x="256" y="0" width="52" height="178" rx="10" fill="#3a404a" stroke="#080808" stroke-width="4"/>
            <line x1="282" y1="6" x2="282" y2="172" stroke="#808b96" stroke-width="2.5" stroke-dasharray="5 5"/>
            <g class="cs-anim-elevator">
              <rect x="263" y="18" width="38" height="32" rx="6" fill="#ffe073" stroke="#080808" stroke-width="3"/>
              <line x1="282" y1="18" x2="282" y2="50" stroke="#080808" stroke-width="2.5"/>
            </g>
            <text x="282" y="164" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="9.5" font-weight="bold" fill="#ffe073">WINDA</text>
          </g>
        `);

      /* === PROLOG KADR 3 (PIONOWY): SKĄD SIĘ BIORĄ FAŁSZYWE KUCYKI? === */
      case 'prologue_accident':
        return wrapPanel(`<rect x="0" y="0" width="340" height="420" fill="#212948"/>`, `
          <!-- Promienie laboratoryjnego chaosu z tyłu -->
          <circle cx="170" cy="186" r="108" fill="#9c27b0" opacity="0.24"/>
          <circle cx="62" cy="120" r="14" fill="#ea80fc" opacity="0.35" class="cs-anim-float"/>
          <circle cx="288" cy="136" r="16" fill="#9b4dff" opacity="0.32" class="cs-anim-float"/>

          <!-- Komiksowe PLUM! w lewym górnym rogu -->
          <g transform="translate(14, 16) rotate(-7)">
            <polygon points="0,14 14,2 44,6 70,0 84,12 102,10 92,26 100,38 72,34 52,42 30,32 6,36 12,22" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="20" y="26" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">PLUM!</text>
          </g>

          <!-- Chmurka myśli o Czarnej Łzie w prawym górnym rogu -->
          <g transform="translate(184, 14)">
            <g class="cs-anim-float">
              <ellipse cx="68" cy="34" rx="64" ry="26" fill="#ffffff" stroke="#080808" stroke-width="3.2"/>
              <circle cx="16" cy="64" r="5.5" fill="#ffffff" stroke="#080808" stroke-width="2.4"/>
              <circle cx="6" cy="75" r="3.8" fill="#ffffff" stroke="#080808" stroke-width="2"/>
              <path d="M68,14 C77,25 80,33 76,39 C72,44 64,44 60,39 C56,33 59,25 68,14 Z" fill="#180a20" stroke="#080808" stroke-width="2.4"/>
              <circle cx="65" cy="31" r="2.2" fill="#ba68c8"/>
              <text x="68" y="54" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="10.5" font-weight="bold" fill="#2c0e3a">Czarna Łza!</text>
            </g>
          </g>

          <!-- WIELKI PSOTNY EKSPERYMENT (Fałszywa Sunny Crystal z kartonowym uchem i mazią!) W CENTRUM! -->
          ${placePony('sunny_crystal', 178, 210, 0.98, {
            flip: false,
            mood: 'mischievous',
            prop: 'cardboard_ear',
            visualMods: {
              weirdEyes: true,
              magicOoze: true,
              wrongMane: true
            },
            animClass: 'cs-anim-wobble'
          })}

          <!-- Kocioł z galaretką na dole po lewej + bąbelkowa fala przez cały dół -->
          <g transform="translate(18, 294)">
            <ellipse cx="52" cy="24" rx="44" ry="18" fill="#b545a8" stroke="#080808" stroke-width="3.5"/>
            <circle cx="30" cy="6" r="10" fill="#ea80fc" stroke="#080808" stroke-width="2.8" class="cs-anim-float"/>
            <circle cx="72" cy="0" r="12" fill="#9b4dff" stroke="#080808" stroke-width="2.8" class="cs-anim-float"/>
            <rect x="6" y="24" width="92" height="68" rx="10" fill="#6b7380" stroke="#080808" stroke-width="4"/>
            <rect x="14" y="42" width="76" height="24" rx="5" fill="#ffe073" stroke="#080808" stroke-width="2.5"/>
            <text x="52" y="58" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="10.5" font-weight="bold">CZARNA ŁZA -5</text>
          </g>

          <path d="M6,414 C86,356 190,342 334,376 L334,414 Z" fill="#1b0d24" opacity="0.94" stroke="#080808" stroke-width="4"/>
          <circle cx="154" cy="382" r="10" fill="#2f1740" stroke="#080808" stroke-width="2.6"/>
          <circle cx="242" cy="378" r="12" fill="#4a2066" stroke="#080808" stroke-width="2.6"/>
          <circle cx="298" cy="392" r="8" fill="#7c3aa6" stroke="#080808" stroke-width="2.4"/>
        `);

      /* === PROLOG KADR 4 (PIONOWY): WYGLĄD, SKANER I KARTA ID — UKŁAD GÓRA/DÓŁ! === */
      case 'prologue_inspect':
        return wrapPanel(chalkBg, `
          <!-- GÓRNA POŁOWA: PRAWDZIWA TWILIGHT SPARK! -->
          <rect x="14" y="14" width="312" height="186" rx="12" fill="#e8fff0" stroke="#080808" stroke-width="4"/>
          <rect x="22" y="20" width="118" height="24" rx="7" fill="#64d987" stroke="#080808" stroke-width="2.6"/>
          <text x="30" y="37" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold">✅ PRAWDZIWY</text>

          ${placePony('twilight_spark', 116, 134, 0.78, {
            flip: true,
            mood: 'happy',
            animClass: 'cs-anim-bob'
          })}

          <!-- Zgrabna Karta ID + pieczątka LAB OK po prawej -->
          <g transform="translate(210, 48)">
            <rect x="0" y="0" width="102" height="68" rx="8" fill="#ffffff" stroke="#080808" stroke-width="3"/>
            <rect x="0" y="0" width="102" height="18" rx="6" fill="#2c8a4a"/>
            <text x="51" y="13" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">KARTA ID</text>
            <line x1="12" y1="32" x2="90" y2="32" stroke="#080808" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="12" y1="45" x2="72" y2="45" stroke="#5e6570" stroke-width="2.2" stroke-linecap="round"/>
            <text x="51" y="61" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="10.5" font-weight="bold" fill="#2c8a4a">MLP-01 ✓</text>
          </g>
          <g transform="translate(222, 134) rotate(-8)">
            <rect x="0" y="0" width="84" height="30" rx="6" fill="#ffffff" stroke="#2c8a4a" stroke-width="3"/>
            <text x="12" y="21" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold" fill="#2c8a4a">LAB OK</text>
          </g>

          <!-- DOLNA POŁOWA: FAŁSZYWA TWILIGHT SPARK + SKANER MAGII! -->
          <rect x="14" y="214" width="312" height="192" rx="12" fill="#ffeaf0" stroke="#080808" stroke-width="4"/>
          <rect x="22" y="222" width="136" height="24" rx="7" fill="#ff7489" stroke="#080808" stroke-width="2.6"/>
          <text x="30" y="239" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold">⚠️ EKSPERYMENT</text>

          ${placePony('twilight_spark', 224, 334, 0.78, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              weirdEyes: true,
              magicOoze: true,
              wrongMane: true
            },
            animClass: 'cs-anim-wobble'
          })}

          <!-- Wiązka skanera magii nad fałszywką -->
          <rect x="118" y="294" width="194" height="14" rx="7" fill="url(#${uid}_scan)" class="cs-anim-scan"/>

          <!-- Czerwona pieczątka FAŁSZ! po lewej -->
          <g transform="translate(24, 286) rotate(-7)">
            <rect x="0" y="0" width="88" height="34" rx="7" fill="#ffffff" stroke="#c62828" stroke-width="3" stroke-dasharray="6 4"/>
            <text x="13" y="23" font-family="Fredoka, sans-serif" font-size="15.5" font-weight="bold" fill="#c62828">FAŁSZ!</text>
          </g>
          <text x="68" y="346" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#8b1e3f">Dziwne oczy</text>
          <text x="68" y="362" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#8b1e3f">+ maź + grzywa!</text>

          <!-- Komiksowa naklejka BZIUUU! na granicy paneli -->
          <g transform="translate(118, 192) rotate(-4)">
            <rect x="0" y="0" width="104" height="28" rx="8" fill="#ea80fc" stroke="#080808" stroke-width="3.2"/>
            <text x="15" y="19.5" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold">BZIUUU!</text>
          </g>
        `);

      /* === PROLOG KADR 5 (PIONOWY): LISTA, AKTA I TELEFON! === */
      case 'prologue_desk':
        return wrapPanel(chalkBg, `
          <!-- DRYŃ! u góry po lewej + chmurka z telefonu u góry po prawej -->
          <g transform="translate(16, 18) rotate(-7)">
            <rect x="0" y="0" width="76" height="28" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="12" y="19.5" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">DRYŃ!</text>
          </g>

          <g transform="translate(106, 16)">
            <rect x="0" y="0" width="218" height="58" rx="11" fill="#1b262c" stroke="#080808" stroke-width="3.5"/>
            <text x="12" y="23" font-family="Fredoka, sans-serif" font-size="12" font-weight="bold" fill="#81f29a">📞 TELEFON NA PIĘTRO -2:</text>
            <text x="12" y="45" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold" fill="#ffe073">„Ona nadal siedzi obok mnie!!”</text>
          </g>

          <!-- DUŻA MINTY POTION ZE SŁUCHAWKĄ W CENTRUM! -->
          ${placePony('minty_potion', 166, 186, 1.00, {
            flip: true,
            mood: 'worried',
            prop: 'phone_hoof',
            animClass: 'cs-anim-bob'
          })}

          <!-- Dwie czytelne karty narzędzi (LISTA + AKTA) na dole -->
          <g transform="translate(16, 294)">
            <!-- Lista Wyjść -->
            <rect x="0" y="0" width="148" height="106" rx="11" fill="#ffffff" stroke="#080808" stroke-width="3.5"/>
            <text x="12" y="24" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">📋 LISTA</text>
            <rect x="10" y="34" width="128" height="28" rx="6" fill="#e8fff0" stroke="#080808" stroke-width="2.2"/>
            <text x="16" y="53" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold">✓ Minty</text>
            <rect x="76" y="40" width="56" height="16" rx="4" fill="#64d987" stroke="#080808" stroke-width="1.6"/>
            <text x="104" y="52" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="9.5" font-weight="bold">WYSZŁA</text>
            <text x="12" y="80" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#c62828">Każdy wychodzi</text>
            <text x="12" y="96" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#c62828">tylko RAZ!</text>

            <!-- Akta Pięter -->
            <rect x="158" y="0" width="150" height="106" rx="11" fill="#fff8d6" stroke="#080808" stroke-width="3.5"/>
            <text x="170" y="24" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">📁 AKTA</text>
            <rect x="170" y="34" width="32" height="19" rx="5" fill="#ffe073" stroke="#080808" stroke-width="2"/>
            <text x="186" y="47.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="bold">0</text>
            <rect x="208" y="34" width="36" height="19" rx="5" fill="#d9f2ff" stroke="#080808" stroke-width="2"/>
            <text x="226" y="47.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="bold">-2</text>
            <rect x="250" y="34" width="38" height="19" rx="5" fill="#e5c8f7" stroke="#080808" stroke-width="2"/>
            <text x="269" y="47.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="bold">-5</text>
            <text x="170" y="72" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold">• Zdjęcie &amp; ID</text>
            <text x="170" y="88" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold">• Cutie Mark ✨</text>
          </g>
        `);

      /* === PROLOG KADR 6 (PIONOWY): WYPUŚĆ ALBO ROLETĄ + 3312! — UKŁAD GÓRA/DÓŁ! === */
      case 'prologue_shutter':
        return wrapPanel(chalkBg, `
          <!-- GÓRNA POŁOWA: PRAWDZIWA CLOVER BLOOM WYCHODZI BEZPIECZNIE -->
          <rect x="14" y="14" width="312" height="184" rx="12" fill="#e8fff0" stroke="#080808" stroke-width="4"/>
          <rect x="24" y="24" width="122" height="28" rx="8" fill="#64d987" stroke="#080808" stroke-width="2.8"/>
          <text x="36" y="43" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">✅ WYPUŚĆ</text>

          ${placePony('clover_bloom', 136, 134, 0.82, {
            flip: true,
            mood: 'happy',
            animClass: 'cs-anim-bob'
          })}

          <!-- Zielona strzałka wyjścia po prawej (wewnętrzny animowany <g>!) -->
          <g transform="translate(242, 82)">
            <g class="cs-anim-float">
              <path d="M0,18 L34,18 L34,4 L64,28 L34,52 L34,38 L0,38 Z" fill="#64d987" stroke="#080808" stroke-width="3.2" stroke-linejoin="round"/>
              <text x="32" y="72" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#2c8a4a">DO DOMU!</text>
            </g>
          </g>

          <!-- DOLNA POŁOWA: ROLETA + DOWÓDCA EKIPY 3312! -->
          <rect x="14" y="208" width="312" height="198" rx="12" fill="#ffeaf0" stroke="#080808" stroke-width="4"/>

          <!-- Metalowa roleta z nitami po lewej -->
          <g transform="translate(26, 232)">
            <rect x="0" y="0" width="124" height="84" rx="8" fill="#5b626c" stroke="#080808" stroke-width="3.8"/>
            <line x1="0" y1="20" x2="124" y2="20" stroke="#080808" stroke-width="2.6"/>
            <line x1="0" y1="40" x2="124" y2="40" stroke="#080808" stroke-width="2.6"/>
            <line x1="0" y1="60" x2="124" y2="60" stroke="#080808" stroke-width="2.6"/>
            <rect x="0" y="72" width="124" height="12" rx="3" fill="#ffe073" stroke="#080808" stroke-width="2.6"/>
            <path d="M18,92 L12,104 M62,94 L62,108 M106,92 L112,104" stroke="#ffe073" stroke-width="3.4" stroke-linecap="round"/>
          </g>

          <g transform="translate(32, 214) rotate(-5)">
            <rect x="0" y="0" width="90" height="26" rx="7" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
            <text x="11" y="18" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">TRZASK!</text>
          </g>

          <!-- Krok po kroku pod roletą -->
          <rect x="24" y="344" width="130" height="48" rx="9" fill="#ff7489" stroke="#080808" stroke-width="3"/>
          <text x="34" y="364" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff">1. ZAMKNIJ!</text>
          <text x="34" y="383" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#ffe073">2. TEL 3312 📞</text>

          <!-- DUŻY DOWÓDCA EKIPY 3312 po prawej! -->
          ${placePony(CLEANUP_COMMANDER, 240, 326, 0.86, {
            flip: false,
            mood: 'proud',
            prop: 'cleanup_helmet',
            animClass: 'cs-anim-bob'
          })}
        `);

      /* === PROLOG KADR 7 (PIONOWY): 3 TARCZE BEZPIECZEŃSTWA === */
      case 'prologue_shields':
        return wrapPanel(chalkBg, `
          <!-- 3 DUŻE TARCZE U GÓRY KADRU (z bąbelkami na pękającej 3. tarczy) -->
          <g transform="translate(26, 22)">
            <path d="M0,0 L62,0 L62,38 Q31,72 0,38 Z" fill="#4fc3f7" stroke="#080808" stroke-width="4"/>
            <path d="M16,32 L28,44 L48,18" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <g transform="translate(106, 22)">
            <path d="M0,0 L62,0 L62,38 Q31,72 0,38 Z" fill="#4fc3f7" stroke="#080808" stroke-width="4"/>
            <path d="M16,32 L28,44 L48,18" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <g transform="translate(186, 22)">
            <g class="cs-anim-wobble">
              <path d="M0,0 L62,0 L62,38 Q31,72 0,38 Z" fill="#cfd8dc" stroke="#080808" stroke-width="4"/>
              <path d="M32,4 L22,26 L38,38 L26,60" fill="none" stroke="#ff3d57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="6" cy="52" r="9" fill="#9b4dff" stroke="#080808" stroke-width="2.6"/>
              <circle cx="56" cy="50" r="10" fill="#ea80fc" stroke="#080808" stroke-width="2.6"/>
            </g>
          </g>

          <!-- Naklejka BĄBEL-BUM! z boku po prawej, bez nachodzenia na tarczę! -->
          <g transform="translate(254, 24) rotate(7)">
            <rect x="0" y="0" width="76" height="24" rx="7" fill="#ffe073" stroke="#080808" stroke-width="2.6"/>
            <text x="5" y="16" font-family="Fredoka, sans-serif" font-size="10" font-weight="bold">BĄBEL-BUM!</text>
          </g>

          <!-- DUŻA ZMARTWIONA BLUE SKETCH W CENTRUM! -->
          ${placePony('blue_sketch', 176, 224, 1.00, {
            flip: false,
            mood: 'worried',
            animClass: 'cs-anim-bob'
          })}

          <!-- Czytelna tabliczka z zasadą tarcz NA DOLE -->
          <rect x="18" y="330" width="304" height="74" rx="12" fill="#ffffff" stroke="#080808" stroke-width="4"/>
          <text x="170" y="355" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold" fill="#c62828">POMYŁKA = -1 TARCZA 🛡️</text>
          <text x="170" y="376" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold">Wpuścisz fałszywkę LUB zamkniesz</text>
          <text x="170" y="394" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#4a148c">prawdziwego! 0 🛡️ = Czarna Łza! 🖤</text>
        `);

      /* === PROLOG KADR 8 (PIONOWY): CEL ZMIANY: 3 DNI I TAJEMNICA -5! === */
      case 'prologue_goal':
        return wrapPanel(chalkBg, `
          <!-- 3 KARTY DNI KAMPANII U GÓRY -->
          <g transform="translate(16, 20)">
            <rect x="0" y="0" width="94" height="66" rx="10" fill="#a5f0b5" stroke="#080808" stroke-width="3.4"/>
            <text x="47" y="27" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">DZIEŃ 1</text>
            <text x="47" y="49" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#1e5c32">Start! 🚀</text>

            <rect x="106" y="0" width="94" height="66" rx="10" fill="#ffe073" stroke="#080808" stroke-width="3.4"/>
            <text x="153" y="27" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">DZIEŃ 2</text>
            <text x="153" y="49" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12" font-weight="bold" fill="#7a4c00">Sobowtór!</text>

            <rect x="212" y="0" width="96" height="66" rx="10" fill="#d48cf0" stroke="#080808" stroke-width="3.4"/>
            <text x="260" y="27" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold" fill="#ffffff">DZIEŃ 3 ⚡</text>
            <text x="260" y="49" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="12" font-weight="bold" fill="#ffe073">PIĘTRO -5?!</text>
          </g>

          <!-- Złota gwiazda rangi S nad kucykami (wewnętrzny animowany <g>!) -->
          <g transform="translate(170, 134)">
            <g class="cs-anim-float">
              <polygon points="0,-30 9,-9 31,-9 13,5 20,27 0,13 -20,27 -13,5 -31,-9 -9,-9" fill="#ffe073" stroke="#080808" stroke-width="3.5"/>
              <text x="0" y="8" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="bold">S</text>
            </g>
          </g>

          <!-- DUŻY DUET BOHATERÓW NA DOLE: BLUE SKETCH W CZAPCE + CLOUD DASH! -->
          ${placePony('blue_sketch', 94, 294, 0.84, {
            flip: true,
            mood: 'happy',
            prop: 'guard_hat',
            animClass: 'cs-anim-bob'
          })}
          ${placePony('cloud_dash', 248, 294, 0.84, {
            flip: false,
            mood: 'excited',
            animClass: 'cs-anim-bob'
          })}
        `);

      /* === PO DNIU 1 (1/2 PIONOWY): KAMERA CCTV NA PIĘTRZE -2 === */
      case 'cctv_floor2':
        return wrapPanel(`<rect x="0" y="0" width="340" height="420" fill="#0f2318"/>`, `
          <!-- Siatka i linie skanujące kamery CCTV -->
          <g stroke="#2ecc71" stroke-width="1" opacity="0.22">
            <line x1="0" y1="60" x2="340" y2="60"/>
            <line x1="0" y1="120" x2="340" y2="120"/>
            <line x1="0" y1="180" x2="340" y2="180"/>
            <line x1="0" y1="240" x2="340" y2="240"/>
            <line x1="0" y1="300" x2="340" y2="300"/>
            <line x1="85" y1="0" x2="85" y2="420"/>
            <line x1="170" y1="0" x2="170" y2="420"/>
            <line x1="255" y1="0" x2="255" y2="420"/>
          </g>
          <rect x="16" y="16" width="308" height="388" rx="10" fill="none" stroke="#2ecc71" stroke-width="2.5" stroke-dasharray="10 6"/>

          <!-- HUD Kamery u góry -->
          <circle cx="34" cy="36" r="7" fill="#ff3d57" class="cs-anim-blink"/>
          <text x="48" y="42" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold" fill="#81f29a">REC • KAMERA PIĘTRO -2</text>

          <g transform="translate(232, 54) rotate(7)">
            <rect x="0" y="0" width="84" height="25" rx="7" fill="#ffe073" stroke="#080808" stroke-width="2.6"/>
            <text x="10" y="17.5" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold">PIK-PIK!</text>
          </g>

          <!-- DUŻA SKRADAJĄCA SIĘ FAŁSZYWA CLOUD DASH W CENTRUM! -->
          <g opacity="0.95">
            ${placePony('cloud_dash', 178, 198, 1.04, {
              flip: false,
              mood: 'mischievous',
              visualMods: {
                weirdEyes: true,
                magicOoze: true,
                wrongMane: true
              },
              animClass: 'cs-anim-wobble'
            })}
          </g>

          <!-- Półka ze świecącymi eliksirami POD postacią -->
          <rect x="30" y="328" width="128" height="8" rx="3" fill="#5e6570" stroke="#080808" stroke-width="2.5"/>
          <path d="M44,328 L52,294 L68,294 L76,328 Z" fill="#4dd0e1" stroke="#080808" stroke-width="2.8"/>
          <path d="M98,328 L106,298 L122,298 L130,328 Z" fill="#ea80fc" stroke="#080808" stroke-width="2.8"/>
          <circle cx="116" cy="284" r="5" fill="#ea80fc" class="cs-anim-float"/>
          <circle cx="132" cy="272" r="4" fill="#9b4dff" class="cs-anim-float"/>

          <!-- Napis z podsłuchu na dole -->
          <rect x="26" y="352" width="288" height="40" rx="9" fill="#08140d" stroke="#2ecc71" stroke-width="2.4"/>
          <text x="170" y="378" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold" fill="#81f29a">„Hihi… kierunek: WYJŚCIE!”</text>
        `);

      /* === PO DNIU 1 (2/2 PIONOWY): WSKAZÓWKA BLUE SKETCH NA DZIEŃ 2 === */
      case 'after_day1_tip':
        return wrapPanel(chalkBg, `
          <!-- DUŻA DUMNA BLUE SKETCH ZE SŁUCHAWKĄ U GÓRY W CENTRUM -->
          ${placePony('blue_sketch', 166, 138, 0.96, {
            flip: true,
            mood: 'proud',
            prop: 'phone_hoof',
            animClass: 'cs-anim-bob'
          })}

          <!-- 2 DUŻE, SUPER-CZYTELNE KARTY WSKAZÓWEK POD POSTACIĄ -->
          <g transform="translate(18, 236)">
            <rect x="0" y="0" width="304" height="78" rx="12" fill="#e6f2ff" stroke="#080808" stroke-width="3.6"/>
            <text x="14" y="27" font-family="Fredoka, sans-serif" font-size="15.5" font-weight="bold" fill="#2b4a8c">📞 DZWOŃ NA PIĘTRA!</text>
            <text x="14" y="49" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">Sprawdź, czy prawdziwy kucyk</text>
            <text x="14" y="67" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">wciąż nie pracuje na dole!</text>
          </g>

          <g transform="translate(18, 324)">
            <rect x="0" y="0" width="304" height="78" rx="12" fill="#fff8d6" stroke="#080808" stroke-width="3.6"/>
            <text x="14" y="27" font-family="Fredoka, sans-serif" font-size="15.5" font-weight="bold" fill="#c62828">👯 UWAGA NA SOBOWTÓRA!</text>
            <text x="14" y="49" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">Jeśli kucyk już dziś wyszedł,</text>
            <text x="14" y="67" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold">drugi raz to NA PEWNO fałszywka!</text>
          </g>
        `);

      /* === PO DNIU 2 (1/2 PIONOWY): PRZEBUDZENIE SUPER-EKSPERYMENTU NA PIĘTRZE -5 === */
      case 'floor5_wakeup':
        return wrapPanel(`<rect x="0" y="0" width="340" height="420" fill="#21143d"/>`, `
          <!-- Błyskawice i aura chaosu wokół kapsuły -->
          <circle cx="170" cy="196" r="126" fill="#c542e8" opacity="0.22"/>
          <path d="M16,84 L62,118 L34,158 L78,196" fill="none" stroke="#40c4ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="cs-anim-blink"/>
          <path d="M324,84 L278,120 L306,162 L264,202" fill="none" stroke="#ea80fc" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="cs-anim-blink"/>

          <!-- Pękająca kryształowa kapsuła w centrum -->
          <rect x="64" y="42" width="212" height="292" rx="34" fill="#3a2166" stroke="#40c4ff" stroke-width="4.5"/>
          <rect x="74" y="52" width="192" height="272" rx="28" fill="#180d2e" opacity="0.72"/>

          <!-- GIGANTYCZNY SUPER-EKSPERYMENT CHAOSU WYŁANIAJĄCY SIĘ Z KAPSUŁY! -->
          ${placePony(SUPER_CHAOS_PONY, 174, 206, 1.12, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              superChaos: true,
              magicOoze: true,
              weirdEyes: true
            },
            animClass: 'cs-anim-wobble'
          })}

          <!-- Pęknięcia szkła kapsuły -->
          <path d="M126,44 L112,96 L136,120 M240,60 L220,104 L244,128" fill="none" stroke="#80d8ff" stroke-width="3.6" stroke-linecap="round"/>

          <!-- TRZASK! u góry po prawej -->
          <g transform="translate(216, 18) rotate(8)">
            <polygon points="0,14 16,2 50,8 82,0 98,16 112,18 96,32 104,44 68,36 44,44 22,34 4,38 10,24" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="16" y="28" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#c62828">TRZASK!</text>
          </g>

          <!-- Pasek alarmu na dole -->
          <rect x="16" y="346" width="308" height="52" rx="12" fill="#2b0c3b" stroke="#ffe073" stroke-width="3.5"/>
          <text x="170" y="368" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold" fill="#ffe073">⚡ ALARM PIĘTRA -5! ⚡</text>
          <text x="170" y="388" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold" fill="#ffffff">SUPER-EKSPERYMENT WOLNY!</text>
        `);

      /* === PO DNIU 2 (2/2 PIONOWY): OSTRZEŻENIE EKIPY 3312 === */
      case 'after_day2_warn':
        return wrapPanel(`<rect x="0" y="0" width="340" height="420" fill="#172c4d"/>`, `
          <!-- DUŻY DOWÓDCA EKIPY 3312 U GÓRY W CENTRUM -->
          <circle cx="174" cy="146" r="98" fill="#40c4ff" opacity="0.14"/>
          ${placePony(CLEANUP_COMMANDER, 174, 152, 1.06, {
            flip: false,
            mood: 'proud',
            prop: 'cleanup_helmet',
            animClass: 'cs-anim-bob'
          })}

          <!-- POZIOMY ŁUK POLA SIŁOWEGO BRONIĄCY PRZED BŁYSKAWICAMI CHAOSU NA DOLE -->
          <path d="M24,296 Q170,246 316,296" fill="none" stroke="#40c4ff" stroke-width="8" stroke-linecap="round" opacity="0.92"/>
          <path d="M36,304 Q170,260 304,304" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>

          <!-- Błyskawice uderzające od dołu w tarczę -->
          <path d="M74,352 L116,320 L102,302 L144,284" fill="none" stroke="#ea80fc" stroke-width="4.5" stroke-linecap="round" class="cs-anim-blink"/>
          <path d="M266,352 L224,320 L238,302 L196,284" fill="none" stroke="#ea80fc" stroke-width="4.5" stroke-linecap="round" class="cs-anim-blink"/>

          <!-- Etykieta ⚡ POLE SIŁOWE! -->
          <rect x="92" y="256" width="156" height="32" rx="9" fill="#ffe073" stroke="#080808" stroke-width="3.2"/>
          <text x="170" y="278" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold">⚡ POLE SIŁOWE!</text>

          <!-- Przycisk-hasło KLIKAJ SZYBKO! na samym dole -->
          <rect x="64" y="354" width="212" height="44" rx="12" fill="#e040fb" stroke="#080808" stroke-width="3.6"/>
          <text x="170" y="382" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">KLIKAJ SZYBKO! ⚡</text>
        `);

      /* === WIELKI FINAŁ (1/2 PIONOWY): SUPER-EKSPERYMENT SKACZE NA TRAMPOLINIE W BAŃCE! === */
      case 'super_captured':
        return wrapPanel(`<rect x="0" y="0" width="340" height="420" fill="#183059"/>`, `
          <!-- Kolorowe konfetti w rogach (z dala od twarzy!) -->
          <circle cx="34" cy="40" r="6" fill="#ffe073"/>
          <circle cx="308" cy="184" r="6" fill="#ff80ab"/>
          <circle cx="38" cy="240" r="5" fill="#64d987"/>
          <circle cx="302" cy="360" r="6" fill="#40c4ff"/>

          <!-- DUŻA KRYSZTAŁOWA BAŃKA Z TRAMPOLINĄ U GÓRY W CENTRUM -->
          <g class="cs-anim-float">
            <circle cx="170" cy="126" r="104" fill="#80d8ff" fill-opacity="0.24" stroke="#80d8ff" stroke-width="5"/>
            <path d="M98,58 Q126,34 162,36" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>
            <!-- Zadowolony Super-Eksperyment skacze w górze bańki! -->
            ${placePony(SUPER_CHAOS_PONY, 168, 122, 0.72, {
              flip: true,
              mood: 'happy'
            })}
            <!-- Żółta trampolina wyraźnie WIDOCZNA pod nim w środku bańki! -->
            <ellipse cx="170" cy="196" rx="54" ry="10" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <line x1="136" y1="204" x2="132" y2="216" stroke="#080808" stroke-width="3.4" stroke-linecap="round"/>
            <line x1="204" y1="204" x2="208" y2="216" stroke="#080808" stroke-width="3.4" stroke-linecap="round"/>
          </g>

          <!-- HOOOP! w prawym górnym rogu -->
          <g transform="translate(230, 18) rotate(8)">
            <rect x="0" y="0" width="90" height="28" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="12" y="19.5" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">HOOOP!</text>
          </g>

          <!-- DUŻY UŚMIECHNIĘTY DOWÓDCA 3312 NA DOLE W CENTRUM! -->
          ${placePony(CLEANUP_COMMANDER, 174, 344, 0.86, {
            flip: false,
            mood: 'happy',
            prop: 'cleanup_helmet',
            animClass: 'cs-anim-bob'
          })}
        `);

      /* === WIELKI FINAŁ (2/2 PIONOWY): PRZYJĘCIE Z KAKAO — PIRAMIDA 3 BOHATERÓW! === */
      case 'victory_finale':
        return wrapPanel(chalkBg, `
          <!-- Girlanda z kolorowych chorągiewek u góry -->
          <path d="M10,22 Q170,54 330,22" fill="none" stroke="#080808" stroke-width="3.2"/>
          <polygon points="44,29 66,34 52,54" fill="#ff7489" stroke="#080808" stroke-width="2.4"/>
          <polygon points="108,39 130,41 118,62" fill="#ffe073" stroke="#080808" stroke-width="2.4"/>
          <polygon points="178,41 200,39 188,62" fill="#40c4ff" stroke="#080808" stroke-width="2.4"/>
          <polygon points="244,35 266,29 258,54" fill="#ea80fc" stroke="#080808" stroke-width="2.4"/>

          <!-- Złota Odznaka S po lewej (wewnętrzny animowany <g>!) + HUURRA! po prawej -->
          <g transform="translate(52, 86)">
            <g class="cs-anim-float">
              <polygon points="0,-24 7,-7 25,-7 11,4 16,22 0,11 -16,22 -11,4 -25,-7 -7,-7" fill="#ffe073" stroke="#080808" stroke-width="3"/>
              <text x="0" y="6" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="bold">S</text>
            </g>
          </g>

          <g transform="translate(222, 54) rotate(7)">
            <rect x="0" y="0" width="98" height="28" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="10" y="19.5" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold">HUURRA!</text>
          </g>

          <!-- GWIAZDA WIECZORU W CENTRUM: BLUE SKETCH W CZAPCE STRAŻNIKA Z KAKAO! -->
          ${placePony('blue_sketch', 174, 166, 0.90, {
            flip: false,
            mood: 'happy',
            prop: 'guard_hat',
            animClass: 'cs-anim-bob'
          })}
          <!-- Parujący kubek kakao z piankami przed Blue Sketch -->
          <g transform="translate(150, 212)">
            <path d="M12,2 Q8,-4 12,-9 M24,2 Q20,-4 24,-9" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
            <rect x="0" y="6" width="34" height="30" rx="6" fill="#ffefc7" stroke="#080808" stroke-width="3.2"/>
            <path d="M34,13 C44,13 44,27 34,27" fill="none" stroke="#080808" stroke-width="3.2"/>
            <ellipse cx="17" cy="8" rx="13" ry="4" fill="#6d4c41" stroke="#080808" stroke-width="2"/>
            <circle cx="12" cy="7" r="2.8" fill="#ffffff"/>
            <circle cx="22" cy="8" r="2.6" fill="#ffffff"/>
          </g>

          <!-- PRZYJACIÓŁKI NA DOLE PO OBU STRONACH: TWILIGHT SPARK I CLOVER BLOOM! -->
          ${placePony('twilight_spark', 82, 344, 0.76, {
            flip: true,
            mood: 'happy',
            animClass: 'cs-anim-bob'
          })}
          ${placePony('clover_bloom', 260, 344, 0.76, {
            flip: false,
            mood: 'excited',
            animClass: 'cs-anim-bob'
          })}
        `);

      /* === BOSS FAIL (PIONOWY): ROLETA ROZWALONA + PACHOŁEK NA GŁOWIE! === */
      case 'chaos_fail':
        return wrapPanel(chalkBg, `
          <!-- Wygięta metalowa roleta u góry -->
          <path d="M14,12 L326,12 L326,64 L244,44 L170,74 L96,42 L14,68 Z" fill="#565b64" stroke="#080808" stroke-width="4.5" stroke-linejoin="round"/>
          <line x1="14" y1="36" x2="326" y2="36" stroke="#080808" stroke-width="3"/>

          <!-- KABOOM! na środku pod wygiętą roletą -->
          <g transform="translate(114, 20) rotate(-5)">
            <polygon points="0,14 16,2 48,7 78,0 94,13 114,12 100,28 110,40 76,36 54,44 30,34 6,38 12,24" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="15" y="27" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#c62828">KABOOM!</text>
          </g>

          <!-- Magiczny wir lewitacji pod Super-Eksperymentem -->
          <ellipse cx="232" cy="248" rx="64" ry="14" fill="#c542e8" opacity="0.52" stroke="#ea80fc" stroke-width="2.5"/>
          <ellipse cx="232" cy="264" rx="40" ry="9" fill="#40c4ff" opacity="0.38"/>

          <!-- ŚMIEJĄCY SIĘ SUPER-EKSPERYMENT CHAOSU W GÓRNEJ CZĘŚCI PO PRAWEJ -->
          ${placePony(SUPER_CHAOS_PONY, 232, 170, 0.86, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              superChaos: true,
              magicOoze: true,
              weirdEyes: true
            },
            animClass: 'cs-anim-bob'
          })}

          <!-- ZASKOCZONA BLUE SKETCH Z POMARAŃCZOWYM PACHOŁKIEM NA GŁOWIE NA DOLE PO LEWEJ! -->
          ${placePony('blue_sketch', 102, 298, 0.86, {
            flip: true,
            mood: 'surprised',
            prop: 'cone_hat',
            animClass: 'cs-anim-wobble'
          })}

          <!-- Fala skaczącej fioletowej galaretki u dołu -->
          <path d="M10,414 C72,364 150,374 220,382 C276,366 312,372 330,414 Z" fill="#b545a8" opacity="0.9" stroke="#080808" stroke-width="4"/>
          <circle cx="88" cy="392" r="9" fill="#ea80fc" stroke="#080808" stroke-width="2.5"/>
          <circle cx="246" cy="390" r="10" fill="#9b4dff" stroke="#080808" stroke-width="2.5"/>
        `);

      /* === GAME OVER (PIONOWY): GALARETKOWY BASEN W RECEPCJI! === */
      case 'jelly_gameover':
      default:
        return wrapPanel(chalkBg, `
          <!-- Kolorowe bąble w górnej strefie kadru (NIGDY na twarzach!) -->
          <circle cx="286" cy="58" r="28" fill="#40c4ff" opacity="0.82" stroke="#080808" stroke-width="3.6" class="cs-anim-float"/>
          <circle cx="176" cy="64" r="20" fill="#ea80fc" opacity="0.80" stroke="#080808" stroke-width="3.2" class="cs-anim-float"/>
          <circle cx="294" cy="144" r="15" fill="#ffe073" opacity="0.88" stroke="#080808" stroke-width="3"/>
          <circle cx="62" cy="112" r="18" fill="#9b4dff" opacity="0.76" stroke="#080808" stroke-width="3" class="cs-anim-float"/>

          <!-- BUL-BUL! w lewym górnym rogu -->
          <g transform="translate(18, 18) rotate(-7)">
            <rect x="0" y="0" width="96" height="28" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="11" y="19.5" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold">BUL-BUL!</text>
          </g>

          <!-- DUŻA BLUE SKETCH W GALARETKOWYM BASENIE RATUJE KUBEK KAKAO! -->
          ${placePony('blue_sketch', 120, 250, 0.90, {
            flip: false,
            mood: 'worried',
            prop: 'cocoa_mug',
            animClass: 'cs-anim-bob'
          })}

          <!-- ZASKOCZONA MINTY POTION WYGLĄDAJĄCA ZZA FALI PO PRAWEJ -->
          ${placePony('minty_potion', 248, 286, 0.80, {
            flip: false,
            mood: 'surprised',
            animClass: 'cs-anim-wobble'
          })}

          <!-- Bąbelkowa fioletowa fala galaretki u samego dołu (poniżej kubka kakao!) -->
          <path d="M8,414 C64,344 154,352 232,366 C282,350 314,358 332,414 Z" fill="#b545a8" opacity="0.93" stroke="#080808" stroke-width="4"/>
          <circle cx="84" cy="378" r="10" fill="#ea80fc" stroke="#080808" stroke-width="2.6"/>
          <circle cx="176" cy="386" r="11" fill="#ff80ab" stroke="#080808" stroke-width="2.6"/>
          <circle cx="280" cy="378" r="9" fill="#40c4ff" stroke="#080808" stroke-width="2.6"/>
        `);
    }
  }

  function drawCutsceneSVG(sceneId, isPortrait) {
    const uid = 'cs_' + Math.random().toString(36).slice(2, 7);
    const usePortrait = typeof isPortrait === 'boolean'
      ? isPortrait
      : (typeof window !== 'undefined' && window.innerWidth <= 640);
    if (usePortrait) {
      return drawPortraitCutsceneSVG(sceneId, uid);
    }

    const commonDefs = `<defs>
      <clipPath id="${uid}_clip">
        <rect x="6" y="6" width="448" height="208" rx="10"/>
      </clipPath>
      <filter id="${uid}_sketch" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="2" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <linearGradient id="${uid}_scan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#9b4dff" stop-opacity="0.12"/>
        <stop offset="50%" stop-color="#ea80fc" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#9b4dff" stop-opacity="0.12"/>
      </linearGradient>
    </defs>`;

    const chalkBg = `
      <rect x="0" y="0" width="460" height="220" fill="#2c8a4a"/>
      <path d="M22,0 L30,220 M84,0 L74,220 M160,0 L170,220 M246,0 L236,220 M328,0 L338,220 M412,0 L402,220"
            stroke="#3ca85c" stroke-width="26" opacity="0.28"/>
      <circle cx="24" cy="24" r="3" fill="#ffffff" opacity="0.22"/>
      <circle cx="38" cy="24" r="2.2" fill="#ffffff" opacity="0.18"/>
      <circle cx="24" cy="38" r="2.2" fill="#ffffff" opacity="0.18"/>
      <circle cx="436" cy="196" r="3" fill="#ffffff" opacity="0.22"/>
      <circle cx="422" cy="196" r="2.2" fill="#ffffff" opacity="0.18"/>
    `;

    const frameBorder = `<rect x="6" y="6" width="448" height="208" rx="10" fill="none" stroke="#080808" stroke-width="5"/>`;

    const wrapPanel = (bg, content) => `<svg viewBox="0 0 460 220" class="cutscene-svg" xmlns="http://www.w3.org/2000/svg">
      ${commonDefs}
      <g clip-path="url(#${uid}_clip)">
        ${bg}
        <g filter="url(#${uid}_sketch)">
          ${content}
        </g>
      </g>
      ${frameBorder}
    </svg>`;

    switch (sceneId) {
      /* === PROLOG KADR 1: WITAJ, NOWY STRAŻNIKU! === */
      case 'prologue_guard':
        return wrapPanel(chalkBg, `
          <!-- Rury i półeczka laboratorium w tle -->
          <path d="M6,20 L454,20" stroke="#2c333d" stroke-width="6.5"/>
          <path d="M10,28 Q84,48 164,22" fill="none" stroke="#181c22" stroke-width="3.5"/>
          <rect x="14" y="138" width="52" height="7" rx="2" fill="#5e6570" stroke="#080808" stroke-width="2.5"/>
          <path d="M22,138 L27,114 L36,114 L41,138 Z" fill="#4dd0e1" stroke="#080808" stroke-width="2.4"/>
          <rect x="46" y="120" width="12" height="18" rx="4" fill="#ea80fc" stroke="#080808" stroke-width="2.2"/>
          <!-- Złote promienie powitania -->
          <g class="cs-anim-pulse" opacity="0.34" stroke="#ffe073" stroke-width="4.5" stroke-linecap="round">
            <line x1="138" y1="115" x2="48" y2="30"/>
            <line x1="138" y1="115" x2="236" y2="26"/>
            <line x1="138" y1="115" x2="24" y2="112"/>
            <line x1="138" y1="115" x2="242" y2="152"/>
          </g>

          <!-- DUŻA, WYRAZISTA BLUE SKETCH (1:1 styl logo gry!) macha kopytkiem na powitanie! -->
          ${placePony('blue_sketch', 130, 134, 0.84, {
            flip: true,
            mood: 'excited',
            prop: 'wave_hoof',
            animClass: 'cs-anim-bob'
          })}

          <!-- Zestaw Strażnika po prawej: Czapka + Złoty Klucz + Kakao -->
          <g class="cs-anim-float">
            <rect x="242" y="34" width="196" height="130" rx="14" fill="#fdfcf6" stroke="#080808" stroke-width="4.5"/>
            <!-- Czapka strażnika -->
            <path d="M294,86 C298,52 386,52 392,86 Z" fill="#4c70c4" stroke="#080808" stroke-width="4"/>
            <rect x="284" y="84" width="118" height="14" rx="5" fill="#2b3d6b" stroke="#080808" stroke-width="3.5"/>
            <polygon points="343,58 348,68 359,69 351,76 353,86 343,80 333,86 335,76 327,69 338,68" fill="#ffe073" stroke="#080808" stroke-width="2.4"/>
            <!-- Złoty klucz -->
            <circle cx="290" cy="132" r="13" fill="#ffe073" stroke="#080808" stroke-width="3.4"/>
            <circle cx="290" cy="132" r="5" fill="#fdfcf6" stroke="#080808" stroke-width="2.4"/>
            <path d="M303,132 L358,132 M340,132 L340,146 M352,132 L352,143" stroke="#080808" stroke-width="4.4" stroke-linecap="round"/>
            <!-- Mini kubek kakao -->
            <rect x="378" y="114" width="32" height="30" rx="5" fill="#ffe0b2" stroke="#080808" stroke-width="3.2"/>
            <path d="M410,120 C420,120 420,136 410,136" fill="none" stroke="#080808" stroke-width="3.2"/>
            <ellipse cx="394" cy="116" rx="13" ry="4" fill="#6d4c41" stroke="#080808" stroke-width="2"/>
            <circle cx="390" cy="115" r="3" fill="#ffffff"/>
            <circle cx="399" cy="116" r="2.6" fill="#ffffff"/>
            <rect x="246" y="174" width="188" height="28" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="256" y="193" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold" fill="#080808">TWÓJ ZESTAW STRAŻNIKA!</text>
          </g>

          <!-- Naklejka komiksowa -->
          <g transform="translate(212, 16) rotate(-7)">
            <rect x="0" y="0" width="96" height="27" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="10" y="19" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#080808">DZIŃ-DZIŃ!</text>
          </g>
        `);

      /* === PROLOG KADR 2: 6 PIĘTER LABORATORIUM MLP === */
      case 'prologue_1':
      case 'prologue_lab':
        return wrapPanel(chalkBg, `
          <!-- Przekrój 6 pięter laboratorium po lewej -->
          <rect x="18" y="20" width="218" height="182" rx="8" fill="#ecebe4" stroke="#080808" stroke-width="4.5"/>
          <rect x="18" y="170" width="218" height="32" fill="#d8b8ff" opacity="0.72"/>
          <line x1="18" y1="50" x2="236" y2="50" stroke="#080808" stroke-width="2.8"/>
          <line x1="18" y1="80" x2="236" y2="80" stroke="#080808" stroke-width="2.8"/>
          <line x1="18" y1="110" x2="236" y2="110" stroke="#080808" stroke-width="2.8"/>
          <line x1="18" y1="140" x2="236" y2="140" stroke="#080808" stroke-width="2.8"/>
          <line x1="18" y1="170" x2="236" y2="170" stroke="#080808" stroke-width="2.8"/>
          <text x="27" y="41" font-family="Patrick Hand, sans-serif" font-size="15.5" font-weight="bold" fill="#184a28">0  • Wyjście i Szkicownia</text>
          <text x="27" y="71" font-family="Patrick Hand, sans-serif" font-size="15" font-weight="bold">-1 • Magia i Księgi</text>
          <text x="27" y="101" font-family="Patrick Hand, sans-serif" font-size="15" font-weight="bold">-2 • Eliksiry i Chmury</text>
          <text x="27" y="131" font-family="Patrick Hand, sans-serif" font-size="15" font-weight="bold">-3 • Kryształy i Moda</text>
          <text x="27" y="161" font-family="Patrick Hand, sans-serif" font-size="15" font-weight="bold">-4 • Maszyny i Roboty</text>
          <text x="27" y="191" font-family="Patrick Hand, sans-serif" font-size="15.5" font-weight="bold" fill="#6a1b9a">-5 • TAJNE! ⚡🔒</text>

          <!-- Szyb windy z animowaną kabiną! -->
          <rect x="246" y="20" width="38" height="182" rx="6" fill="#2c333d" stroke="#080808" stroke-width="3.8"/>
          <line x1="265" y1="22" x2="265" y2="200" stroke="#808692" stroke-width="2.6" stroke-dasharray="6 5"/>
          <g class="cs-anim-elevator">
            <rect x="251" y="28" width="28" height="28" rx="4" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
            <line x1="265" y1="28" x2="265" y2="56" stroke="#080808" stroke-width="2.2"/>
          </g>

          <!-- DUŻA BLUE SKETCH po prawej wskazująca na mapę 6 pięter! -->
          ${placePony('blue_sketch', 366, 134, 0.84, {
            flip: false,
            mood: 'proud',
            animClass: 'cs-anim-bob'
          })}

          <g transform="translate(294, 16) rotate(5)">
            <rect x="0" y="0" width="90" height="26" rx="8" fill="#ea80fc" stroke="#080808" stroke-width="3"/>
            <text x="12" y="18.5" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#080808">BZZZT!</text>
          </g>
        `);

      /* === PROLOG KADR 3: SKĄD SIĘ BIORĄ FAŁSZYWE KUCYKI? === */
      case 'prologue_accident':
        return wrapPanel(`
          <rect x="0" y="0" width="460" height="220" fill="#21354a"/>
          <path d="M40,0 L48,220 M160,0 L150,220 M310,0 L320,220" stroke="#2c4763" stroke-width="28" opacity="0.45"/>
        `, `
          <!-- Kadź z bulgoczącą magiczną galaretką na Piętrze -5 -->
          <rect x="18" y="130" width="112" height="76" rx="10" fill="#636b78" stroke="#080808" stroke-width="4.2"/>
          <rect x="27" y="142" width="94" height="20" rx="4" fill="#ffe073" stroke="#080808" stroke-width="2.5"/>
          <text x="33" y="157" font-family="Fredoka, sans-serif" font-size="10.5" font-weight="bold" fill="#080808">CZARNA ŁZA -5</text>
          <g class="cs-anim-wobble">
            <path d="M24,130 C30,86 118,86 124,130 Z" fill="#b545a8" stroke="#080808" stroke-width="4"/>
            <circle cx="48" cy="84" r="10" fill="#ea80fc" stroke="#080808" stroke-width="2.8"/>
            <circle cx="96" cy="76" r="12" fill="#9b4dff" stroke="#080808" stroke-width="2.8"/>
          </g>

          <!-- Komiksowy wybuch PLUM! (wyraźnie na lewo od kartonowego ucha!) -->
          <g transform="translate(38, 12) rotate(-7)">
            <polygon points="0,16 14,2 38,8 62,0 76,14 96,12 88,30 98,42 70,38 52,48 34,36 8,42 12,26" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="19" y="30" font-family="Fredoka, sans-serif" font-size="16" font-weight="bold" fill="#080808">PLUM!</text>
          </g>

          <!-- DUŻY FAŁSZYWY KUCYK-EKSPERYMENT (Sunny Crystal sobowtór z mazią, spiralnym okiem i kartonowym uchem!) -->
          ${placePony('sunny_crystal', 246, 134, 0.82, {
            flip: false,
            mood: 'mischievous',
            prop: 'cardboard_ear',
            visualMods: {
              coat: '#e1c4f0',
              maneStreak: '#9b4dff',
              magicOoze: true,
              weirdEyes: true
            },
            animClass: 'cs-anim-bob'
          })}

          <!-- Kałuża ciemnego atramentu Czarnej Łzy u dołu -->
          <path d="M138,214 C166,186 220,192 262,188 C302,184 332,196 346,214 Z" fill="#1b0d24" opacity="0.92" stroke="#080808" stroke-width="3.5"/>

          <!-- Dymek myśli: Czarna Łza! -->
          <g class="cs-anim-float">
            <ellipse cx="390" cy="84" rx="54" ry="44" fill="#fdfcf6" stroke="#080808" stroke-width="3.6"/>
            <circle cx="334" cy="126" r="8" fill="#fdfcf6" stroke="#080808" stroke-width="3"/>
            <circle cx="320" cy="138" r="5" fill="#fdfcf6" stroke="#080808" stroke-width="2.5"/>
            <path d="M390,52 C406,72 411,86 404,97 C398,107 382,107 376,97 C369,86 374,72 390,52 Z" fill="#180a20" stroke="#080808" stroke-width="3"/>
            <circle cx="384" cy="83" r="3.5" fill="#ba68c8"/>
            <text x="352" y="150" font-family="Patrick Hand, sans-serif" font-size="16" font-weight="bold" fill="#ffe073">Czarna Łza! 🖤</text>
          </g>
        `);

      /* === PROLOG KADR 4: WYGLĄD, SKANER I KARTA ID (DWA DUŻE KUCYKI TWARZĄ W TWARZ!) === */
      case 'prologue_inspect':
        return wrapPanel(chalkBg, `
          <!-- LEWA POŁOWA: PRAWDZIWA TWILIGHT SPARK! -->
          <rect x="16" y="16" width="206" height="188" rx="12" fill="#e9f8ed" stroke="#080808" stroke-width="4"/>
          <rect x="26" y="24" width="136" height="24" rx="7" fill="#52c975" stroke="#080808" stroke-width="2.8"/>
          <text x="34" y="41" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold" fill="#080808">✅ PRAWDZIWY</text>

          ${placePony('twilight_spark', 102, 144, 0.65, {
            flip: true,
            mood: 'happy'
          })}

          <!-- Pieczątka LAB OK -->
          <g transform="translate(152, 152) rotate(-8)">
            <rect x="0" y="0" width="60" height="26" rx="6" fill="#ffffff" stroke="#1e8449" stroke-width="3"/>
            <text x="7" y="18" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#1e8449">LAB OK</text>
          </g>

          <!-- PRAWA POŁOWA: FAŁSZYWA TWILIGHT SPARK + SKANER MAGII! -->
          <rect x="238" y="16" width="206" height="188" rx="12" fill="#fce8ef" stroke="#080808" stroke-width="4"/>
          <rect x="248" y="24" width="146" height="24" rx="7" fill="#ee6a7a" stroke="#080808" stroke-width="2.8"/>
          <text x="256" y="41" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold" fill="#080808">⚠️ EKSPERYMENT</text>

          ${placePony('twilight_spark', 356, 144, 0.65, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              magicOoze: true,
              weirdEyes: true,
              hasHorn: false,
              maneStreak: '#9b4dff'
            }
          })}

          <!-- Animowana wiązka Skanera Magii -->
          <rect x="246" y="66" width="190" height="13" rx="6" fill="url(#${uid}_scan)" class="cs-anim-scan"/>

          <!-- Pieczątka FAŁSZ! -->
          <g transform="translate(248, 148) rotate(8)">
            <rect x="0" y="0" width="62" height="26" rx="6" fill="#ffffff" stroke="#c62828" stroke-width="3" stroke-dasharray="5 3"/>
            <text x="8" y="18" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#c62828">FAŁSZ!</text>
          </g>

          <!-- Środkowa naklejka BZIUUU! -->
          <g transform="translate(188, 86) rotate(-5)">
            <rect x="0" y="0" width="84" height="28" rx="8" fill="#ea80fc" stroke="#080808" stroke-width="3"/>
            <text x="12" y="20" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold" fill="#080808">BZIUUU!</text>
          </g>
        `);

      /* === PROLOG KADR 5: LISTA WYJŚĆ, AKTA I TELEFON! === */
      case 'prologue_desk':
        return wrapPanel(chalkBg, `
          <!-- DUŻA MINTY POTION (Piętro -2) dzwoniąca przez czerwony telefon! -->
          ${placePony('minty_potion', 106, 136, 0.80, {
            flip: true,
            mood: 'surprised',
            prop: 'phone_hoof',
            animClass: 'cs-anim-bob'
          })}

          <g transform="translate(18, 14) rotate(-8)">
            <rect x="0" y="0" width="76" height="26" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="12" y="18.5" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold">DRYŃ!</text>
          </g>

          <!-- Dymek z telefonu u góry po prawej -->
          <rect x="218" y="18" width="224" height="58" rx="10" fill="#16291d" stroke="#080808" stroke-width="3.6"/>
          <text x="228" y="40" font-family="Fredoka, sans-serif" font-size="12.5" fill="#9effbe" font-weight="bold">📞 TELEFON NA PIĘTRO -2:</text>
          <text x="228" y="61" font-family="Patrick Hand, sans-serif" font-size="14.5" fill="#ffe073" font-weight="bold">„Ona nadal siedzi obok mnie!!”</text>

          <!-- Karta 1: Lista Wyjść -->
          <rect x="218" y="88" width="108" height="114" rx="10" fill="#fdfcf6" stroke="#080808" stroke-width="3.6"/>
          <text x="226" y="109" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold">📋 LISTA</text>
          <rect x="225" y="118" width="94" height="26" rx="5" fill="#e2e8e4" stroke="#080808" stroke-width="2"/>
          <text x="230" y="135" font-family="Patrick Hand, sans-serif" font-size="12.5" text-decoration="line-through">✔ Minty</text>
          <rect x="278" y="122" width="38" height="17" rx="4" fill="#52c975" stroke="#080808" stroke-width="1.6"/>
          <text x="281" y="134" font-family="Fredoka, sans-serif" font-size="8.5" font-weight="bold">WYSZŁA</text>
          <text x="226" y="168" font-family="Patrick Hand, sans-serif" font-size="13.5" font-weight="bold" fill="#c62828">Każdy wychodzi</text>
          <text x="226" y="186" font-family="Patrick Hand, sans-serif" font-size="14" font-weight="bold" fill="#c62828">tylko RAZ!</text>

          <!-- Karta 2: Akta 0..-5 -->
          <rect x="334" y="88" width="108" height="114" rx="10" fill="#fff6c2" stroke="#080808" stroke-width="3.6"/>
          <text x="342" y="109" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold">📁 AKTA</text>
          <rect x="342" y="118" width="28" height="18" rx="4" fill="#ffe073" stroke="#080808" stroke-width="2"/>
          <text x="351" y="131" font-family="Fredoka, sans-serif" font-size="11" font-weight="bold">0</text>
          <rect x="374" y="118" width="28" height="18" rx="4" fill="#d8d5c8" stroke="#080808" stroke-width="2"/>
          <text x="380" y="131" font-family="Fredoka, sans-serif" font-size="11" font-weight="bold">-2</text>
          <rect x="406" y="118" width="28" height="18" rx="4" fill="#d8d5c8" stroke="#080808" stroke-width="2"/>
          <text x="412" y="131" font-family="Fredoka, sans-serif" font-size="11" font-weight="bold">-5</text>
          <text x="342" y="156" font-family="Patrick Hand, sans-serif" font-size="13" font-weight="bold">• Zdjęcie &amp; ID</text>
          <text x="342" y="173" font-family="Patrick Hand, sans-serif" font-size="13" font-weight="bold">• Piętro (0..-5)</text>
          <text x="342" y="190" font-family="Patrick Hand, sans-serif" font-size="13" font-weight="bold">• Cutie Mark ✨</text>
        `);

      /* === PROLOG KADR 6: WYPUŚĆ ALBO ROLETĄ + EKIPA 3312! === */
      case 'prologue_shutter':
        return wrapPanel(chalkBg, `
          <!-- LEWA: CLOVER BLOOM wychodzi przez zieloną śluzę WYPUŚĆ! -->
          <rect x="16" y="18" width="186" height="186" rx="12" fill="#e9f8ed" stroke="#080808" stroke-width="4"/>
          <rect x="28" y="26" width="136" height="30" rx="8" fill="#52c975" stroke="#080808" stroke-width="3"/>
          <text x="42" y="47" font-family="Fredoka, sans-serif" font-size="16" font-weight="bold" fill="#080808">✅ WYPUŚĆ</text>
          ${placePony('clover_bloom', 108, 138, 0.72, {
            flip: true,
            mood: 'happy',
            animClass: 'cs-anim-bob'
          })}

          <!-- PRAWA: ROLETA Z ISKRAMI + DUŻY DOWÓDCA EKIPY 3312 W HEŁMIE! -->
          <rect x="214" y="18" width="230" height="186" rx="12" fill="#fce8ef" stroke="#080808" stroke-width="4"/>
          <!-- Fragment metalowej rolety za Dowódcą -->
          <rect x="224" y="28" width="96" height="100" rx="8" fill="#565b64" stroke="#080808" stroke-width="3.5"/>
          <line x1="224" y1="52" x2="320" y2="52" stroke="#080808" stroke-width="3"/>
          <line x1="224" y1="76" x2="320" y2="76" stroke="#080808" stroke-width="3"/>
          <line x1="224" y1="100" x2="320" y2="100" stroke="#080808" stroke-width="3"/>
          <rect x="224" y="118" width="96" height="10" fill="#ffe073" stroke="#080808" stroke-width="2"/>
          <g class="cs-anim-pulse" stroke="#ff9800" stroke-width="3.5" stroke-linecap="round">
            <line x1="238" y1="134" x2="228" y2="146"/>
            <line x1="272" y1="134" x2="272" y2="148"/>
            <line x1="306" y1="134" x2="316" y2="146"/>
          </g>
          <rect x="224" y="156" width="96" height="36" rx="8" fill="#ee6a7a" stroke="#080808" stroke-width="3"/>
          <text x="234" y="172" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold" fill="#080808">1. ZAMKNIJ!</text>
          <text x="234" y="187" font-family="Fredoka, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff">2. TEL 3312</text>

          <!-- DUŻY DOWÓDCA EKIPY PRZECZYSZCZAJĄCEJ (3312) patrzy w lewo, więc napis 3312 na hełmie jest czytelny! -->
          ${placePony(CLEANUP_COMMANDER, 372, 138, 0.74, {
            flip: false,
            mood: 'proud',
            prop: 'cleanup_helmet',
            animClass: 'cs-anim-bob'
          })}

          <g transform="translate(226, 10) rotate(-6)">
            <rect x="0" y="0" width="92" height="25" rx="8" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
            <text x="12" y="18" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">TRZASK!</text>
          </g>
        `);

      /* === PROLOG KADR 7: 3 TARCZE BEZPIECZEŃSTWA === */
      case 'prologue_shields':
        return wrapPanel(chalkBg, `
          <!-- DUŻA BLUE SKETCH (zaniepokojona z kropelką potu) wskazująca na 3 Tarcze! -->
          ${placePony('blue_sketch', 102, 134, 0.84, {
            flip: true,
            mood: 'worried',
            animClass: 'cs-anim-bob'
          })}

          <!-- 3 Tarcze Bezpieczeństwa (2 całe + 1 pęknięta z galaretką) -->
          <path d="M188,26 L236,26 L236,70 C236,96 212,112 212,112 C212,112 188,96 188,70 Z" fill="#40c4ff" stroke="#080808" stroke-width="4"/>
          <path d="M201,64 L211,76 L226,52" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>

          <path d="M248,26 L296,26 L296,70 C296,96 272,112 272,112 C272,112 248,96 248,70 Z" fill="#40c4ff" stroke="#080808" stroke-width="4"/>
          <path d="M261,64 L271,76 L286,52" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>

          <g class="cs-anim-wobble">
            <path d="M308,26 L356,26 L356,70 C356,96 332,112 332,112 C332,112 308,96 308,70 Z" fill="#cfd8dc" stroke="#080808" stroke-width="4"/>
            <polyline points="333,28 324,56 339,74 328,102" fill="none" stroke="#c62828" stroke-width="4.2" stroke-linecap="round"/>
            <circle cx="358" cy="88" r="11" fill="#ea80fc" stroke="#080808" stroke-width="2.8"/>
            <circle cx="310" cy="94" r="9" fill="#9b4dff" stroke="#080808" stroke-width="2.6"/>
          </g>

          <!-- Naklejka BĄBEL-BUM! z boku po prawej, bez nachodzenia na tarczę! -->
          <g transform="translate(362, 24) rotate(7)">
            <rect x="0" y="0" width="88" height="24" rx="7" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
            <text x="6" y="16.5" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="bold">BĄBEL-BUM!</text>
          </g>

          <!-- Czytelna tabliczka z zasadą tarcz -->
          <rect x="196" y="128" width="242" height="72" rx="12" fill="#fdfcf6" stroke="#080808" stroke-width="3.8"/>
          <text x="210" y="152" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#c62828">POMYŁKA = -1 TARCZA 🛡️</text>
          <text x="210" y="172" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold">Wpuścisz fałszywkę LUB zamkniesz</text>
          <text x="210" y="190" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold" fill="#4a148c">prawdziwego! 0 🛡️ = Czarna Łza! 🖤</text>
        `);

      /* === PROLOG KADR 8: CEL ZMIANY — 3 DNI I TAJEMNICA -5! === */
      case 'prologue_goal':
        return wrapPanel(chalkBg, `
          <!-- DUŻA BLUE SKETCH w czapce Strażnika po lewej -->
          ${placePony('blue_sketch', 94, 134, 0.78, {
            flip: true,
            mood: 'excited',
            prop: 'guard_hat',
            animClass: 'cs-anim-bob'
          })}

          <!-- DUŻA CLOUD DASH (Pegaz w goglach!) dopingująca po prawej -->
          ${placePony('cloud_dash', 370, 136, 0.76, {
            flip: false,
            mood: 'happy',
            animClass: 'cs-anim-bob'
          })}

          <!-- 3 Kafelki Dni w środku -->
          <rect x="164" y="24" width="66" height="58" rx="9" fill="#52c975" stroke="#080808" stroke-width="3.5"/>
          <text x="172" y="48" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">DZIEŃ 1</text>
          <text x="172" y="69" font-family="Patrick Hand, sans-serif" font-size="13" font-weight="bold">Start!</text>

          <rect x="238" y="24" width="66" height="58" rx="9" fill="#ffe073" stroke="#080808" stroke-width="3.5"/>
          <text x="246" y="48" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">DZIEŃ 2</text>
          <text x="244" y="69" font-family="Patrick Hand, sans-serif" font-size="12.5" font-weight="bold">Sobowtór</text>

          <g class="cs-anim-pulse">
            <rect x="180" y="92" width="110" height="56" rx="11" fill="#c563ba" stroke="#080808" stroke-width="4"/>
            <text x="196" y="116" font-family="Fredoka, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">DZIEŃ 3 ⚡</text>
            <text x="192" y="137" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold" fill="#ffe073">PIĘTRO -5?!</text>
          </g>

          <!-- Złota Gwiazda S -->
          <g class="cs-anim-float">
            <polygon points="235,162 243,178 261,180 247,191 251,208 235,199 219,208 223,191 209,180 227,178"
                     fill="#ffe073" stroke="#080808" stroke-width="3" stroke-linejoin="round"/>
            <text x="230" y="193" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold">S</text>
          </g>
        `);

      /* === PO DNIU 1 — SLIDE 1: KAMERA CCTV NA PIĘTRZE -2 === */
      case 'cctv_floor2':
        return wrapPanel(`
          <rect x="0" y="0" width="460" height="220" fill="#173822"/>
          <path d="M0,40 L460,40 M0,80 L460,80 M0,120 L460,120 M0,160 L460,160 M0,200 L460,200" stroke="#7dff9b" stroke-width="1.5" opacity="0.16"/>
        `, `
          <rect x="16" y="16" width="428" height="188" fill="none" stroke="#7dff9b" stroke-width="3.2" stroke-dasharray="14 8"/>
          <circle cx="36" cy="34" r="7" fill="#ff5252" class="cs-anim-pulse"/>
          <text x="50" y="40" font-family="Fredoka, sans-serif" font-size="14.5" fill="#b8ffcf" font-weight="bold">REC • KAMERA PIĘTRO -2 (ELIKSIRY)</text>

          <!-- Półka ze świecącymi eliksirami -->
          <rect x="30" y="142" width="152" height="11" rx="3" fill="#50545b" stroke="#080808" stroke-width="3.2"/>
          <path d="M52,142 L60,102 L76,102 L84,142 Z" fill="#4dd0e1" stroke="#080808" stroke-width="3.2"/>
          <path d="M108,142 L116,108 L132,108 L140,142 Z" fill="#c764c7" stroke="#080808" stroke-width="3.2"/>
          <circle cx="124" cy="92" r="6" fill="#ea80fc" stroke="#080808" stroke-width="2" class="cs-anim-float"/>
          <circle cx="136" cy="76" r="4.5" fill="#ea80fc" stroke="#080808" stroke-width="2" class="cs-anim-float"/>

          <!-- DUŻY, SKRADAJĄCY SIĘ EKSPERYMENT-SOBOWTÓR (ciemna wersja Cloud Dash z mazią i spiralnymi oczami!) -->
          ${placePony('cloud_dash', 318, 134, 0.86, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              coat: '#5c6b82',
              maneMain: '#1a2030',
              maneStreak: '#9b4dff',
              magicOoze: true,
              weirdEyes: true
            },
            animClass: 'cs-anim-bob'
          })}

          <g transform="translate(362, 22) rotate(6)">
            <rect x="0" y="0" width="78" height="24" rx="7" fill="#ffe073" stroke="#080808" stroke-width="2.6"/>
            <text x="9" y="16.5" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold" fill="#080808">PIK-PIK!</text>
          </g>
          <rect x="28" y="166" width="218" height="28" rx="7" fill="rgba(10,25,14,0.85)" stroke="#7dff9b" stroke-width="2"/>
          <text x="38" y="185" font-family="Patrick Hand, sans-serif" font-size="15" fill="#ffe073" font-weight="bold">„Hihi... kierunek: WYJŚCIE!”</text>
        `);

      /* === PO DNIU 1 — SLIDE 2: WSKAZÓWKA BLUE SKETCH NA DZIEŃ 2 === */
      case 'after_day1_tip':
        return wrapPanel(chalkBg, `
          <!-- DUŻA BLUE SKETCH (pewna siebie, trzyma słuchawkę telefonu!) -->
          ${placePony('blue_sketch', 118, 132, 0.86, {
            flip: true,
            mood: 'proud',
            prop: 'phone_hoof',
            animClass: 'cs-anim-bob'
          })}

          <!-- 2 Wyraźne komiksowe karty taktyczne na Dzień 2 -->
          <rect x="220" y="24" width="222" height="78" rx="12" fill="#dbe6fc" stroke="#080808" stroke-width="4"/>
          <text x="233" y="49" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold" fill="#1a3b7a">📞 DZWOŃ NA PIĘTRA!</text>
          <text x="233" y="71" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold">Sprawdź, czy prawdziwy kucyk</text>
          <text x="233" y="89" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold">wciąż nie pracuje na dole!</text>

          <rect x="220" y="114" width="222" height="84" rx="12" fill="#fff6c2" stroke="#080808" stroke-width="4"/>
          <text x="233" y="139" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#8e1b2a">👯 UWAGA NA SOBOWTÓRA!</text>
          <text x="233" y="161" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold">Jeśli kucyk już dziś wyszedł,</text>
          <text x="233" y="181" font-family="Patrick Hand, sans-serif" font-size="14.5" font-weight="bold">drugi raz to NA PEWNO fałszywka!</text>
        `);

      /* === PO DNIU 2 — SLIDE 1: PRZEBUDZENIE SUPER-EKSPERYMENTU NA PIĘTRZE -5! === */
      case 'floor5_wakeup':
        return wrapPanel(`
          <rect x="0" y="0" width="460" height="220" fill="#191f38"/>
          <ellipse cx="230" cy="110" rx="180" ry="96" fill="#4a148c" opacity="0.34"/>
        `, `
          <rect x="12" y="12" width="436" height="196" rx="10" fill="none" stroke="#ea80fc" stroke-width="3.5"/>
          <!-- Pęknięta kryształowa kapsuła w tle -->
          <rect x="150" y="18" width="160" height="168" rx="28" fill="#324170" stroke="#080808" stroke-width="4.5"/>
          <rect x="164" y="30" width="132" height="142" rx="18" fill="#5e35b1" opacity="0.52" stroke="#080808" stroke-width="3"/>
          <!-- Pęknięcia i błyskawice -->
          <polyline points="42,58 106,82 86,106 146,122" fill="none" stroke="#40c4ff" stroke-width="5" stroke-linecap="round" class="cs-anim-pulse"/>
          <polyline points="418,52 354,80 374,104 316,122" fill="none" stroke="#ea80fc" stroke-width="5" stroke-linecap="round" class="cs-anim-pulse"/>

          <!-- DUŻY, IMPONUJĄCY SUPER-EKSPERYMENT CHAOSU wychodzący z pękniętej kapsuły! -->
          ${placePony(SUPER_CHAOS_PONY, 232, 124, 0.88, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              superChaos: true,
              magicOoze: true,
              weirdEyes: true
            },
            animClass: 'cs-anim-bob'
          })}

          <!-- Naklejka TRZASK! -->
          <g transform="translate(328, 16) rotate(8)">
            <polygon points="0,14 14,2 42,8 68,0 84,12 104,10 94,28 104,38 72,34 52,44 30,34 6,38 12,24" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="16" y="27" font-family="Fredoka, sans-serif" font-size="15" font-weight="bold" fill="#c62828">TRZASK!</text>
          </g>
          <rect x="22" y="178" width="416" height="28" rx="8" fill="rgba(16,10,32,0.9)" stroke="#ffe073" stroke-width="2.5"/>
          <text x="36" y="197.5" font-family="Fredoka, sans-serif" font-size="14" fill="#ffe073" font-weight="bold">⚡ ALARM PIĘTRA -5: SUPER-EKSPERYMENT WOLNY! ⚡</text>
        `);

      /* === PO DNIU 2 — SLIDE 2: OSTRZEŻENIE DOWÓDCY EKIPY 3312 === */
      case 'after_day2_warn':
        return wrapPanel(`
          <rect x="0" y="0" width="460" height="220" fill="#1d354f"/>
          <path d="M26,0 L34,220 M144,0 L134,220 M280,0 L290,220" stroke="#29486b" stroke-width="28" opacity="0.45"/>
        `, `
          <!-- Pole siłowe po lewej odpierające błyskawice chaosu! -->
          <path d="M158,24 C202,68 202,154 158,198" fill="none" stroke="#40c4ff" stroke-width="9" stroke-linecap="round" class="cs-anim-pulse"/>
          <path d="M158,24 C202,68 202,154 158,198" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
          <polyline points="24,62 84,78 66,98 148,108" fill="none" stroke="#ea80fc" stroke-width="5.5" stroke-linecap="round" class="cs-anim-pulse"/>
          <polyline points="32,148 92,136 82,156 150,140" fill="none" stroke="#ea80fc" stroke-width="4.5" stroke-linecap="round" class="cs-anim-pulse"/>

          <rect x="20" y="22" width="134" height="32" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
          <text x="30" y="43" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="bold" fill="#080808">⚡ POLE SIŁOWE!</text>
          <rect x="20" y="166" width="144" height="34" rx="8" fill="#c563ba" stroke="#080808" stroke-width="3"/>
          <text x="30" y="188" font-family="Fredoka, sans-serif" font-size="13" font-weight="bold" fill="#ffffff">KLIKAJ SZYBKO!</text>

          <!-- DUŻY DOWÓDCA EKIPY 3312 (w hełmie 3312, zdeterminowany!) -->
          ${placePony(CLEANUP_COMMANDER, 326, 134, 0.88, {
            flip: false,
            mood: 'proud',
            prop: 'cleanup_helmet',
            animClass: 'cs-anim-bob'
          })}
        `);

      /* === FINAŁ SLIDE 1: SUPER-EKSPERYMENT SZCZĘŚLIWY NA TRAMPOLINIE W BAŃCE! === */
      case 'super_captured':
        return wrapPanel(`
          <rect x="0" y="0" width="460" height="220" fill="#1b2b4a"/>
          <circle cx="80" cy="48" r="4" fill="#ffe073"/>
          <circle cx="390" cy="44" r="5" fill="#ea80fc"/>
          <circle cx="110" cy="170" r="3.5" fill="#40c4ff"/>
        `, `
          <rect x="12" y="12" width="436" height="196" rx="10" fill="none" stroke="#40c4ff" stroke-width="3.5"/>

          <!-- DUŻY DOWÓDCA 3312 po prawej zadowolony z udanej akcji! -->
          ${placePony(CLEANUP_COMMANDER, 378, 136, 0.72, {
            flip: false,
            mood: 'happy',
            prop: 'cleanup_helmet'
          })}

          <!-- Wielka kryształowa bańka po lewej-środku z widoczną trampoliną i PODSKAKUJĄCYM SUPER-EKSPERYMENTEM! -->
          <ellipse cx="176" cy="176" rx="52" ry="10" fill="#ffe073" stroke="#080808" stroke-width="3.5"/>
          <line x1="138" y1="181" x2="134" y2="195" stroke="#080808" stroke-width="4" stroke-linecap="round"/>
          <line x1="214" y1="181" x2="218" y2="195" stroke="#080808" stroke-width="4" stroke-linecap="round"/>
          <!-- Komiksowe linie podskoku nad trampoliną -->
          <path d="M158,162 Q176,168 194,162 M164,154 Q176,158 188,154" fill="none" stroke="#ffe073" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>

          ${placePony(SUPER_CHAOS_PONY, 176, 98, 0.56, {
            flip: true,
            mood: 'happy',
            visualMods: {
              magicOoze: false,
              weirdEyes: false
            },
            animClass: 'cs-anim-bob'
          })}

          <!-- Kryształowa bańka na wierzchu (półprzezroczysta z połyskiem!) -->
          <circle cx="176" cy="108" r="84" fill="rgba(64,196,255,0.22)" stroke="#80d8ff" stroke-width="5"/>
          <path d="M122,58 C140,38 170,32 196,38" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>

          <g transform="translate(238, 22) rotate(5)">
            <rect x="0" y="0" width="94" height="26" rx="8" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
            <text x="12" y="18.5" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">HOOOP!</text>
          </g>
        `);

      /* === FINAŁ SLIDE 2: WIELKIE PRZYJĘCIE Z KAKAO! (3 DUŻE KUCYKI ŚWIĘTUJĄ!) === */
      case 'victory_finale':
        return wrapPanel(chalkBg, `
          <!-- Girlandy i złote promienie zwycięstwa -->
          <path d="M6,26 Q115,58 230,22 Q345,58 454,26" fill="none" stroke="#080808" stroke-width="3.2"/>
          <polygon points="44,34 62,38 50,54" fill="#ff80ab" stroke="#080808" stroke-width="2.2"/>
          <polygon points="104,42 122,40 114,58" fill="#ffe073" stroke="#080808" stroke-width="2.2"/>
          <polygon points="168,36 186,32 178,50" fill="#40c4ff" stroke="#080808" stroke-width="2.2"/>
          <polygon points="274,32 292,36 282,50" fill="#ea80fc" stroke="#080808" stroke-width="2.2"/>
          <polygon points="338,40 356,42 346,58" fill="#ffe073" stroke="#080808" stroke-width="2.2"/>
          <polygon points="398,38 416,34 410,54" fill="#ff80ab" stroke="#080808" stroke-width="2.2"/>

          <!-- Złota Odznaka S po lewej-górze, w pełni widoczna! -->
          <g class="cs-anim-float">
            <polygon points="154,20 163,40 185,42 168,56 173,78 154,66 135,78 140,56 123,42 145,40"
                     fill="#ffe073" stroke="#080808" stroke-width="3.2" stroke-linejoin="round"/>
            <text x="148" y="57" font-family="Fredoka, sans-serif" font-size="18" font-weight="bold" fill="#080808">S</text>
          </g>

          <!-- TWILIGHT SPARK (po lewej) + CLOVER BLOOM (po prawej) + BLUE SKETCH (w centrum z czapką i kakao!) -->
          ${placePony('twilight_spark', 82, 148, 0.72, {
            flip: true,
            mood: 'excited',
            animClass: 'cs-anim-bob'
          })}
          ${placePony('clover_bloom', 378, 148, 0.72, {
            flip: false,
            mood: 'happy',
            animClass: 'cs-anim-bob'
          })}
          ${placePony('blue_sketch', 230, 146, 0.76, {
            flip: false,
            mood: 'happy',
            prop: 'guard_hat',
            animClass: 'cs-anim-bob'
          })}
          <!-- Gorący kubek kakao z piankami na środku stołu -->
          <g transform="translate(212, 174)">
            <rect x="0" y="6" width="34" height="28" rx="6" fill="#fff8e1" stroke="#080808" stroke-width="3.2"/>
            <path d="M34,12 C44,12 44,26 34,26" fill="none" stroke="#080808" stroke-width="3.2"/>
            <ellipse cx="17" cy="8" rx="14" ry="4" fill="#6d4c41" stroke="#080808" stroke-width="2"/>
            <circle cx="13" cy="7" r="3" fill="#ffffff"/>
            <circle cx="22" cy="8" r="2.6" fill="#ffffff"/>
          </g>

          <g transform="translate(332, 48) rotate(8)">
            <rect x="0" y="0" width="98" height="27" rx="8" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="10" y="19" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold">HUURRA!</text>
          </g>
        `);

      /* === BOSS FAIL: ROLETA ROZWALONA + PACHOŁEK NA GŁOWIE! === */
      case 'chaos_fail':
        return wrapPanel(chalkBg, `
          <!-- Wygięta metalowa roleta u góry -->
          <path d="M18,12 L442,12 L442,64 L322,42 L230,74 L138,40 L18,68 Z" fill="#565b64" stroke="#080808" stroke-width="4.5" stroke-linejoin="round"/>
          <line x1="18" y1="36" x2="442" y2="36" stroke="#080808" stroke-width="3"/>

          <!-- Zaskoczona BLUE SKETCH po lewej z POMARAŃCZOWYM PACHOŁKIEM NA GŁOWIE! -->
          ${placePony('blue_sketch', 118, 154, 0.74, {
            flip: true,
            mood: 'surprised',
            prop: 'cone_hat',
            animClass: 'cs-anim-wobble'
          })}

          <!-- Śmiejący się SUPER-EKSPERYMENT CHAOSU po prawej! -->
          ${placePony(SUPER_CHAOS_PONY, 336, 138, 0.80, {
            flip: false,
            mood: 'mischievous',
            visualMods: {
              superChaos: true,
              magicOoze: true,
              weirdEyes: true
            },
            animClass: 'cs-anim-bob'
          })}

          <!-- Fala skaczącej fioletowej galaretki u dołu -->
          <path d="M16,214 C64,174 150,180 230,192 C310,174 396,176 444,214 Z" fill="#b545a8" opacity="0.88" stroke="#080808" stroke-width="4"/>

          <g transform="translate(178, 22) rotate(-6)">
            <polygon points="0,14 14,2 44,7 72,0 88,13 108,12 96,28 106,40 74,36 52,44 30,34 6,38 12,24" fill="#ffe073" stroke="#080808" stroke-width="3"/>
            <text x="14" y="27" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="bold" fill="#c62828">KABOOM!</text>
          </g>
        `);

      /* === GAME OVER: GALARETKOWY BASEN W RECEPCJI! === */
      case 'jelly_gameover':
      default:
        return wrapPanel(chalkBg, `
          <!-- Gigantyczne kolorowe bąble w tle -->
          <circle cx="62" cy="64" r="28" fill="#ea80fc" opacity="0.78" stroke="#080808" stroke-width="3.6" class="cs-anim-float"/>
          <circle cx="400" cy="58" r="30" fill="#40c4ff" opacity="0.78" stroke="#080808" stroke-width="3.6" class="cs-anim-float"/>
          <circle cx="234" cy="40" r="18" fill="#ffe073" opacity="0.85" stroke="#080808" stroke-width="3"/>

          <!-- DUŻA BLUE SKETCH ratuje kubek kakao przed galaretką! -->
          ${placePony('blue_sketch', 152, 134, 0.84, {
            flip: false,
            mood: 'worried',
            prop: 'cocoa_mug',
            animClass: 'cs-anim-bob'
          })}

          <!-- MINTY POTION po prawej wyglądająca wesoło zza fali galaretki! -->
          ${placePony('minty_potion', 332, 146, 0.74, {
            flip: false,
            mood: 'surprised',
            animClass: 'cs-anim-wobble'
          })}

          <!-- Bąbelkowa fioletowa fala galaretki u dołu (poniżej kubka kakao!) -->
          <path d="M8,216 C56,178 146,180 230,192 C314,176 404,178 452,216 Z" fill="#b545a8" opacity="0.92" stroke="#080808" stroke-width="4"/>
          <circle cx="96" cy="194" r="9" fill="#ea80fc" stroke="#080808" stroke-width="2.5"/>
          <circle cx="246" cy="200" r="10" fill="#ff80ab" stroke="#080808" stroke-width="2.5"/>
          <circle cx="380" cy="194" r="8.5" fill="#40c4ff" stroke="#080808" stroke-width="2.5"/>

          <g transform="translate(24, 16) rotate(-7)">
            <rect x="0" y="0" width="92" height="26" rx="8" fill="#ffe073" stroke="#080808" stroke-width="2.8"/>
            <text x="10" y="18" font-family="Fredoka, sans-serif" font-size="14" font-weight="bold">BUL-BUL!</text>
          </g>
        `);
    }
  }

  const CUTSCENES = {
    prologue: [
      {
        title: '🧢 WITAJ, NOWY STRAŻNIKU!',
        art: 'prologue_guard',
        sfx: 'welcome',
        fx: 'sparkles',
        speaker: 'Blue Sketch (Kierowniczka Szkicowni, Piętro 0):',
        text: '„Hurra! Nasz nowy Strażnik Wyjścia właśnie dotarł! Oto Twoja lśniąca czapka i złoty klucz do budki przy głównym wyjściu. Kubek kakao już czeka!”'
      },
      {
        title: '🏢 6 PIĘTER LABORATORIUM MLP',
        art: 'prologue_lab',
        sfx: 'flicker',
        speaker: 'Blue Sketch:',
        text: '„Pod nami kryje się 6 pięter pełnych wynalazków: od Szkicowni (0), przez Magię (-1), Eliksiry (-2), Kryształy (-3) i Maszyny (-4)... aż po tajne Piętro -5! 12 kucyków codziennie wraca tędy do domu.”'
      },
      {
        title: '🧪 SKĄD SIĘ BIORĄ FAŁSZYWE KUCYKI?',
        art: 'prologue_accident',
        sfx: 'jelly',
        fx: 'weirdSparkles',
        speaker: 'Blue Sketch (szeptem):',
        text: '„Wczoraj z tajnej fiolki na Piętrze -5 wydostała się magiczna choroba zwana „Czarną Łzą”! Powstały przebrane Eksperymenty-sobowtóry! Jeśli któryś ucieknie, zarazi inne kucyki na swoim piętrze Czarną Łzą i zostawi ciemne plamy atramentu!”'
      },
      {
        title: '🔍 KROK 1: WYGLĄD, SKANER I\u00A0KARTA\u00A0ID',
        art: 'prologue_inspect',
        sfx: 'scan',
        speaker: 'Szkolenie Strażnika:',
        text: '„Oglądaj każdego gościa! Zauważ maź, dziwne oczy albo złą grzywę. Puknij w szybkę, odpal 🧪 Skaner Magii i poproś o 🪪 Kartę ID — prawdziwy kucyk ZAWSZE ma kartę z poprawną pieczęcią!”'
      },
      {
        title: '📋 KROK 2: LISTA, AKTA I\u00A0TELEFON!',
        art: 'prologue_desk',
        sfx: 'phone',
        speaker: 'Szkolenie Strażnika:',
        text: '„Skaner łapie magiczną maź, ale sprytni sobowtórzy fałszują papiery! Sprawdzaj 📋 Listę Wyjść (każdy wychodzi tylko RAZ!), porównuj zdjęcie i Cutie Mark w 📁 Aktach Pięter i dzwoń 📞 Telefonem na piętro!”'
      },
      {
        title: '🔒 KROK 3: WYPUŚĆ ALBO ROLETĄ\u00A0+\u00A03312!',
        art: 'prologue_shutter',
        sfx: 'shutter',
        fx: 'shutterSparks',
        speaker: 'Dowódca Ekipy Przeczyszczającej:',
        text: '„Prawdziwy kucyk? Kliknij zielone ✅ WYPUŚĆ! Wykryłeś(aś) Eksperyment? Najpierw 🔒 ZAMKNIJ OKIENKO, a potem zadzwoń w 📞 Telefonie pod 3312! W 5 sekund złapiemy psotnika w bańkę!”'
      },
      {
        title: '🛡️ 3 TARCZE BEZPIECZEŃSTWA',
        art: 'prologue_shields',
        sfx: 'shield',
        speaker: 'Blue Sketch:',
        text: '„Budkę chronią 3 Tarcze! Wpuszczenie Eksperymentu ALBO zatrzaśnięcie prawdziwego kucyka pęka 1 Tarczę. Jeśli pękną wszystkie 3, Czarna Łza zaleje recepcję ciemnym atramentem — ale zawsze możesz spróbować ponownie!”'
      },
      {
        title: '🏆 CEL ZMIANY: 3 DNI I\u00A0TAJEMNICA\u00A0-5!',
        art: 'prologue_goal',
        sfx: 'fanfare',
        fx: 'confetti',
        speaker: 'Blue Sketch:',
        text: '„Sprawdź wszystkich gości każdego dnia, zbieraj serie 🔥, 8 Odznak 🏆 i uzupełniaj Księgę Kucyków 📖! Uwaga: w Dniu 3 z Piętra -5 odezwie się coś WIELKIEGO... Gotowy(a) na pierwszą zmianę?!”'
      }
    ],
    afterDay1: [
      {
        title: '📼 NAGRANIE Z\u00A0PIĘTRA\u00A0-2',
        art: 'cctv_floor2',
        sfx: 'flicker',
        speaker: 'Kamera Ochrony (Piętro -2):',
        text: '„Po Twojej pierwszej zmianie kamera na Piętrze -2 nagrała tajemniczy cień przy półce z eliksirami... Śmiał się cicho i poszedł w stronę windy!”'
      },
      {
        title: '📞 WSKAZÓWKA BLUE SKETCH NA\u00A0DZIEŃ\u00A02',
        art: 'after_day1_tip',
        sfx: 'phone',
        speaker: 'Blue Sketch:',
        text: '„Jutro Eksperymenty będą sprytniejsze! Mogą udawać kucyka, który wciąż pracuje na piętrze (sprawdzaj przez 📞 Telefon!), albo próbować wyjść drugi raz jako ktoś, kto już poszedł do domu!”'
      }
    ],
    afterDay2: [
      {
        title: '⚡ ALARM NA\u00A0PIĘTRZE\u00A0-5!',
        art: 'floor5_wakeup',
        sfx: 'chaos',
        speaker: 'Główny Komputer Laboratorium:',
        text: '„UWAGA! Kryształowa kapsuła na najgłębszym Piętrze -5 właśnie pękła! Obudził się SUPER-EKSPERYMENT CHAOSU i jedzie windą prosto na Piętro 0!”'
      },
      {
        title: '⚡ OSTRZEŻENIE EKIPY\u00A03312',
        art: 'after_day2_warn',
        sfx: 'shield',
        speaker: 'Dowódca Ekipy Przeczyszczającej:',
        text: '„Gdy Super-Eksperyment podejdzie do okienka, zamknij roletę i wezwij nas pod 3312! Uwaga: potrafi uwięzić naszą ekipę w bańce i uderzyć w roletę — bądź gotowy(a) szybko klikać ⚡ WZMOCNIJ POLE SIŁOWE!”'
      }
    ],
    afterDay3: [
      {
        title: '🔓 DZIEŃ 4 — ODBLOKOWANO: ???',
        art: 'floor5_wakeup',
        sfx: 'chaos',
        speaker: 'System Laboratorium (Zakłócenia):',
        text: '„Krrrzzt… Wykryto ukryty przycisk w windzie poniżej najniższego poziomu! W Twoich Folderach i Telefonie pojawiło się coś nowego: ???… Przetrwaj Dzień 4, aby zamknąć źródło Czarnej Łzy!”'
      }
    ],
    finale: [
      {
        title: '✨ WIELKI FINAŁ — SUPER-EKSPERYMENT W\u00A0BAŃCE!',
        art: 'super_captured',
        sfx: 'welcome',
        fx: 'sparkles',
        speaker: 'Dowódca Ekipy Przeczyszczającej:',
        text: '„Niesamowite! Super-Eksperyment Chaosu trafił bezpiecznie na Piętro -5! Żeby się nie nudził, wstawiliśmy mu do kryształowej bańki małą trampolinę — jest zachwycony!”'
      },
      {
        title: '🌟 GOOD ENDING — LABORATORIUM OCALONE!',
        art: 'victory_finale',
        sfx: 'fanfare',
        fx: 'confetti',
        speaker: 'Blue Sketch i cała Ekipa Laboratorium:',
        text: '„ODBLOKOWANO GOOD ENDING! Przetrwałeś(aś) wszystkie 4 dni, nie dałeś(aś) się zaskoczyć Super-Eksperymentowi i ocaliłeś(aś) całe laboratorium przed Czarną Łzą! Otrzymujesz Złotą Odznakę Mistrza oraz gorące kakao z piankami!”'
      }
    ],
    badEnding: [
      {
        title: '🖤 BAD ENDING — NIE PATRZYŁEŚ(AŚ) NA OKIENKO!',
        art: 'chaos_fail',
        sfx: 'chaos',
        speaker: 'Super-Eksperyment Czarnej Łzy:',
        text: '„ODBLOKOWANO BAD ENDING! Za długo trzymałeś(aś) kursor z dala od okienka… zdążyłem w pełni odsłonić swoją postać i zalać całą budkę strażnika ciemnym atramentem Czarnej Łzy! Następnym razem nie spuszczaj mnie z oka — albo szybko zamknij roletę!”'
      }
    ],
    chaosFail: [
      {
        title: '💥 ROLETA ROZWALONA — CZARNA ŁZA W\u00A0BUDCE!',
        art: 'chaos_fail',
        sfx: 'chaos',
        speaker: 'Super-Eksperyment Czarnej Łzy:',
        text: '„Hahaha! Za wolno ładowałeś(aś) pole siłowe! Wygiąłem Twoją roletę magicznym impulsem, zalałem biurko ciemnym atramentem Czarnej Łzy i uciekłem na Piętro 0!”'
      }
    ],
    shiftFailed: [
      {
        title: '🖤 CZARNA ŁZA OPANOWAŁA RECEPCJĘ!',
        art: 'jelly_gameover',
        sfx: 'chaos',
        speaker: 'Blue Sketch:',
        text: '„Ojej! Wszystkie 3 Tarcze Bezpieczeństwa pękły i Czarna Łza rozlała się po całej recepcji! Ale bez obaw — Ekipa Przeczyszczająca już podaje eliksir oczyszczający, a Ty możesz spróbować jeszcze raz!”'
      }
    ]
  };

  window.MLP_CUTSCENES = {
    CUTSCENES,
    drawCutsceneSVG
  };
})();
