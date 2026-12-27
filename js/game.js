// Pełna gra: To Nie Mój Kucyk! — Laboratorium MLP
// 6 pięter (0..-5), Skaner Magii, Telefon i Ekipa Przeczyszczająca (3312),
// obrona rolety przed Super-Eksperymentem, scenki komiksowe, Księga Kucyków i 8 odznak!

(function () {
  const { FLOORS, PONY_ROSTER, CUTIE_MARKS, renderPonySVG, renderCutieMarkSVG, generateVisitor } = window.MLP_LAB;
  const { CUTSCENES, drawCutsceneSVG } = window.MLP_CUTSCENES;
  const audio = window.labAudio;
  const fx = window.labFX;

  // Elementy DOM
  const titleScreen = document.getElementById('title-screen');
  const gameScreen = document.getElementById('game-screen');
  const toastContainer = document.getElementById('toast-container');
  const fxLayer = document.getElementById('fx-layer');

  const bestScoreVal = document.getElementById('best-score-val');
  const bestWaveVal = document.getElementById('best-wave-val');
  const achCountVal = document.getElementById('ach-count-val');
  const bestScoreMobile = document.getElementById('best-score-mobile');
  const bestWaveMobile = document.getElementById('best-wave-mobile');
  const achCountMobile = document.getElementById('ach-count-mobile');
  const badgesRow = document.getElementById('badges-row');
  const nickModal = document.getElementById('nick-modal');
  const startNickInput = document.getElementById('start-nick-input');
  const btnNickConfirm = document.getElementById('btn-nick-confirm');
  const btnNickCancel = document.getElementById('btn-nick-cancel');

  const btnOpenRanking = document.getElementById('btn-open-ranking');
  const rankingModal = document.getElementById('ranking-modal');
  const rankingListEl = document.getElementById('ranking-list');
  const btnCloseRanking = document.getElementById('btn-close-ranking');
  const btnCloseRankingBottom = document.getElementById('btn-close-ranking-bottom');
  const dayRankName = document.getElementById('day-rank-name');
  const btnDaySaveRank = document.getElementById('btn-day-save-rank');
  const gameoverRankName = document.getElementById('gameover-rank-name');
  const btnGameoverSaveRank = document.getElementById('btn-gameover-save-rank');

  const trophiesModal = document.getElementById('trophies-modal');
  const trophiesModalRecords = document.getElementById('trophies-modal-records');
  const trophiesModalList = document.getElementById('trophies-modal-list');

  const deskColumn = document.getElementById('desk-column');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const mobileDrawerTitle = document.getElementById('mobile-drawer-title');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');
  const dockButtons = document.querySelectorAll('.dock-btn');
  const dockPhoneBtn = document.querySelector('.dock-btn[data-drawer="phone"]');
  const dockBadgeDot = document.getElementById('dock-badge-dot');
  const btnHelpMusic = document.getElementById('btn-help-music');

  const hudMode = document.getElementById('hud-mode');
  const hudProgress = document.getElementById('hud-progress');
  const hudShields = document.getElementById('hud-shields');
  const hudScore = document.getElementById('hud-score');
  const hudStreakPill = document.getElementById('hud-streak-pill');
  const hudStreak = document.getElementById('hud-streak');
  const hudCaught = document.getElementById('hud-caught');
  const hudSafe = document.getElementById('hud-safe');

  const windowViewport = document.getElementById('window-viewport');
  const labCorridorBg = document.getElementById('lab-corridor-bg');
  const labWindowFrame = document.querySelector('.lab-window-frame');
  const inkSplatters = document.getElementById('ink-splatters');
  const visitorTag = document.getElementById('visitor-tag');
  const btnMysteryNote = document.getElementById('btn-mystery-note');
  const mysteryNoteBox = document.getElementById('mystery-note-box');
  const mysteryNoteText = document.getElementById('mystery-note-text');
  const ponyStage = document.getElementById('pony-stage');
  const scannerBeam = document.getElementById('scanner-beam');
  const scannerResultPill = document.getElementById('scanner-result-pill');
  const pokeBubble = document.getElementById('poke-bubble');

  const shutterOverlay = document.getElementById('shutter-overlay');
  const shutterCracks = document.getElementById('shutter-cracks');
  const shutterTitle = document.getElementById('shutter-title');
  const shutterSub = document.getElementById('shutter-sub');
  const shutterTimer = document.getElementById('shutter-timer');
  const btnShutterGotoPhone = document.getElementById('btn-shutter-goto-phone');
  const bossDefenseBox = document.getElementById('boss-defense-box');
  const shieldBarFill = document.getElementById('shield-bar-fill');
  const btnBoostShield = document.getElementById('btn-boost-shield');
  const boostCountSpan = document.getElementById('boost-count');
  const boostNeededSpan = document.getElementById('boost-needed');

  const exitOverlay = document.getElementById('exit-overlay');
  const comboPill = document.getElementById('combo-pill');
  const glassStamp = document.getElementById('glass-stamp');
  const dialogueText = document.getElementById('dialogue-text');

  const btnAskBadge = document.getElementById('btn-ask-badge');
  const btnAskWork = document.getElementById('btn-ask-work');
  const btnAskChat = document.getElementById('btn-ask-chat');
  const btnScanPony = document.getElementById('btn-scan-pony');
  const btnAllow = document.getElementById('btn-allow');
  const btnShutter = document.getElementById('btn-shutter');
  const shutterBtnLabel = document.getElementById('shutter-btn-label');
  const shutterBtnSub = document.getElementById('shutter-btn-sub');

  const badgeStatusHint = document.getElementById('badge-status-hint');
  const badgeContent = document.getElementById('badge-content');
  const deskTools = document.getElementById('desk-tools');
  const exitListUl = document.getElementById('exit-list-ul');

  const floorFolderTabs = document.getElementById('floor-folder-tabs');
  const floorFolderHeader = document.getElementById('floor-folder-header');
  const dossierNames = document.getElementById('dossier-names');
  const dossierCard = document.getElementById('dossier-card');

  const btnCallCleanup = document.getElementById('btn-call-cleanup');
  const phoneSectors = document.getElementById('phone-sectors');
  const phoneLog = document.getElementById('phone-log');
  const phoneTabBtn = document.querySelector('.tool-tab[data-tab="phone"]');

  const resultModal = document.getElementById('result-modal');
  const resultIcon = document.getElementById('result-icon');
  const resultTitle = document.getElementById('result-title');
  const resultMessage = document.getElementById('result-message');
  const resultClues = document.getElementById('result-clues');
  const btnNextVisitor = document.getElementById('btn-next-visitor');

  const dayModal = document.getElementById('day-modal');
  const dayGrade = document.getElementById('day-grade');
  const dayTitle = document.getElementById('day-title');
  const dayRankTitle = document.getElementById('day-rank-title');
  const daySummary = document.getElementById('day-summary');
  const dayStatsBox = document.getElementById('day-stats-box');
  const btnNextDay = document.getElementById('btn-next-day');
  const btnBackMenu = document.getElementById('btn-back-menu');

  const gameoverModal = document.getElementById('gameover-modal');
  const gameoverTitle = document.getElementById('gameover-title');
  const gameoverSummary = document.getElementById('gameover-summary');
  const gameoverStats = document.getElementById('gameover-stats');
  const btnRetryShift = document.getElementById('btn-retry-shift');
  const btnGameoverMenu = document.getElementById('btn-gameover-menu');

  const almanachModal = document.getElementById('almanach-modal');
  const almanachSummary = document.getElementById('almanach-summary');
  const almanachGrid = document.getElementById('almanach-grid');

  const cutsceneModal = document.getElementById('cutscene-modal');
  const cutsceneTitle = document.getElementById('cutscene-title');
  const cutsceneCounter = document.getElementById('cutscene-counter');
  const cutsceneDots = document.getElementById('cutscene-dots');
  const cutsceneArt = document.getElementById('cutscene-art');
  const cutsceneSpeaker = document.getElementById('cutscene-speaker');
  const cutsceneText = document.getElementById('cutscene-text');
  const cutsceneActions = document.querySelector('.cutscene-actions');
  const btnCutscenePrev = document.getElementById('btn-cutscene-prev');
  const btnCutsceneNext = document.getElementById('btn-cutscene-next');
  const btnCutsceneSkip = document.getElementById('btn-cutscene-skip');

  const helpModal = document.getElementById('help-modal');
  const btnMusic = document.getElementById('btn-music');
  const btnMute = document.getElementById('btn-mute');

  // 8 Odznak Strażnika (localStorage)
  const ACH_LIST = [
    { id: 'day1', label: '🏅 Pierwsza Zmiana', desc: 'Ukończ Dzień 1 Kampanii' },
    { id: 'hunter5', label: '🧹 Łowca (5 Eksperymentów)', desc: 'Złap łącznie 5 Eksperymentów' },
    { id: 'boss_win', label: '⚡ Pogromca Super-Eksperymentu', desc: 'Obroń roletę przed Super-Eksperymentem' },
    { id: 'master', label: '🏆 Mistrz 4 Dni', desc: 'Ukończ całą Kampanię (4 dni)' },
    { id: 'good_ending', label: '🌟 Good Ending', desc: 'Przetrwaj i ocal laboratorium przed Czarną Łzą!' },
    { id: 'bad_ending', label: '🖤 Bad Ending', desc: 'Nie patrzyłeś(aś) kursorem na Super-Eksperyment…' },
    { id: 'perfect_s', label: '🌟 Perfekcyjna Zmiana', desc: 'Zdobądź ocenę S na koniec zmiany' },
    { id: 'streak5', label: '🔥 Seria Mistrza (x5)', desc: '5 poprawnych decyzji pod rząd' },
    { id: 'phone_sleuth', label: '📞 Czujny Detektyw', desc: 'Złap Eksperyment wykryty przez telefon' },
    { id: 'endless3', label: '∞ Weteran (Fala 3)', desc: 'Ukończ Falę 3 w Trybie Nieskończonym' }
  ];

  const SAVE_KEY = 'mlp_lab_save_v2';
  const LEGACY_KEY = 'mlp_lab_save_v1';
  let saveData = loadSave();

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bestScore: parsed.bestScore || 0,
          bestEndlessWave: parsed.bestEndlessWave || 0,
          totalCaught: parsed.totalCaught || 0,
          totalSafe: parsed.totalSafe || 0,
          achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
          ponyStats: parsed.ponyStats && typeof parsed.ponyStats === 'object' ? parsed.ponyStats : {},
          floor6Unlocked: !!parsed.floor6Unlocked || (Array.isArray(parsed.achievements) && parsed.achievements.includes('master'))
        };
      }
    } catch (_) {}
    return {
      bestScore: 0,
      bestEndlessWave: 0,
      totalCaught: 0,
      totalSafe: 0,
      achievements: [],
      ponyStats: {},
      floor6Unlocked: false
    };
  }

  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (_) {}
    renderTrophyShelf();
  }

  function recordPonyEncounter(ponyId, kind) {
    if (!saveData.ponyStats[ponyId]) {
      saveData.ponyStats[ponyId] = { safe: 0, caughtFake: 0 };
    }
    if (kind === 'safe') saveData.ponyStats[ponyId].safe += 1;
    if (kind === 'caughtFake') saveData.ponyStats[ponyId].caughtFake += 1;
    persistSave();
  }

  function showToast(text, type = 'normal') {
    const pill = document.createElement('div');
    pill.className = `toast-pill ${type === 'alert' ? 'toast-alert' : ''}`;
    pill.textContent = text;
    toastContainer.appendChild(pill);
    setTimeout(() => {
      pill.remove();
    }, 3000);
  }

  function unlockAchievement(id) {
    if (!saveData.achievements.includes(id)) {
      saveData.achievements.push(id);
      persistSave();
      const info = ACH_LIST.find(a => a.id === id);
      if (info) {
        audio.badgeUnlock();
        showToast(`🏆 Nowa Odznaka: ${info.label}!`);
      }
    }
  }

  function renderTrophyShelf() {
    const scoreStr = String(saveData.bestScore);
    const waveStr = String(saveData.bestEndlessWave);
    const achStr = `${saveData.achievements.length}/${ACH_LIST.length}`;

    bestScoreVal.textContent = scoreStr;
    bestWaveVal.textContent = waveStr;
    achCountVal.textContent = achStr;

    if (bestScoreMobile) bestScoreMobile.textContent = scoreStr;
    if (bestWaveMobile) bestWaveMobile.textContent = waveStr;
    if (achCountMobile) achCountMobile.textContent = achStr;

    badgesRow.innerHTML = '';
    ACH_LIST.forEach(a => {
      const span = document.createElement('span');
      const unlocked = saveData.achievements.includes(a.id);
      span.className = `ach-pill ${unlocked ? 'unlocked' : ''}`;
      span.textContent = unlocked ? a.label : `🔒 ${a.label.replace(/^[^ ]+ /, '')}`;
      span.title = a.desc;
      badgesRow.appendChild(span);
    });
  }

  function openTrophiesModal() {
    audio.paper();
    trophiesModalRecords.textContent = `Odblokowano: ${saveData.achievements.length}/${ACH_LIST.length} • Rekord: ${saveData.bestScore} pkt • Najlepsza fala: ${saveData.bestEndlessWave}`;
    trophiesModalList.innerHTML = '';
    ACH_LIST.forEach(a => {
      const unlocked = saveData.achievements.includes(a.id);
      const row = document.createElement('div');
      row.className = `trophy-row-item ${unlocked ? 'unlocked' : ''}`;
      row.innerHTML = `<strong>${unlocked ? a.label : `🔒 ${a.label.replace(/^[^ ]+ /, '')}`}</strong><small>${a.desc}</small>`;
      trophiesModalList.appendChild(row);
    });
    trophiesModal.classList.remove('hidden');
  }

  // Efekty cząsteczkowe: latające punkty i konfetti!
  function spawnFloatText(text, isNegative = false) {
    const el = document.createElement('div');
    el.className = `float-score ${isNegative ? 'neg' : ''}`;
    el.textContent = text;
    const rect = windowViewport.getBoundingClientRect();
    el.style.left = `${rect.left + rect.width * 0.5}px`;
    el.style.top = `${Math.max(80, rect.top + rect.height * 0.35)}px`;
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function spawnConfetti(count = 26, originX = window.innerWidth * 0.5, originY = window.innerHeight * 0.35) {
    if (fx) {
      fx.confetti(originX, originY, count);
    }
  }

  function showGlassStamp(text, variant = 'approved') {
    if (!glassStamp) return;
    glassStamp.textContent = text;
    glassStamp.classList.remove('hidden', 'stamp-approved', 'stamp-caught', 'stamp-slam');
    glassStamp.classList.add(variant === 'caught' ? 'stamp-caught' : 'stamp-approved');
    void glassStamp.offsetWidth;
    glassStamp.classList.add('stamp-slam');
    if (audio.stamp) audio.stamp();
  }

  function hideGlassStamp() {
    if (!glassStamp) return;
    glassStamp.classList.add('hidden');
    glassStamp.classList.remove('stamp-slam', 'stamp-approved', 'stamp-caught');
  }

  // Stan gry
  const state = {
    mode: 'story',
    pendingStartMode: 'story',
    playerName: 'Strażnik',
    day: 1,
    shields: 3,
    maxShields: 3,
    score: 0,
    streak: 0,
    bestRunStreak: 0,
    caughtTotal: 0,
    safeTotal: 0,
    dayCorrect: 0,
    dayMistakes: 0,
    dayCaught: 0,
    dayEscaped: 0,
    queue: [],
    queueIndex: 0,
    exitListIds: [],
    checkedExitIds: new Set(),
    actuallyLeftIds: new Set(),
    infectedFloors: new Set(),
    flickerInterval: null,
    superWatchInterval: null,
    cursorOnWindow: false,
    superRevealStage: 0,
    currentVisitor: null,
    badgeRequested: false,
    workAsked: false,
    scanned: false,
    calledFloorThisVisitor: false,
    shutterClosed: false,
    cleanupRunning: false,
    bossActive: false,
    bossClicks: 0,
    bossNeeded: 6,
    lastBoostAt: 0,
    cleanupInterval: null,
    bossInterval: null,
    pendingResultTimeout: null,
    scanTimeout: null,
    pokeTimeout: null,
    phoneTimeout: null,
    decided: false,
    selectedFloor: 0,
    selectedDossierId: PONY_ROSTER[0].id,
    cutsceneSlides: [],
    cutsceneIdx: 0,
    cutsceneKey: null,
    cutsceneReplay: false,
    cutsceneDoneCb: null
  };

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(screenEl) {
    titleScreen.classList.remove('active');
    gameScreen.classList.remove('active');
    screenEl.classList.add('active');
    if (screenEl === titleScreen) {
      window.haniaVoice?.stop();
      audio.stopMusic();
      renderTrophyShelf();
    }
  }

  function isMobileLayout() {
    return window.innerWidth <= 900;
  }

  const DRAWER_TITLES = {
    badge: '🪪 Karta ID z okienka',
    list: '📋 Dzisiejsza Lista Wyjść',
    dossier: '📁 Foldery Pięter (0..-5)',
    phone: '📞 Telefon i Ekipa (3312)',
    notes: '📝 Notatnik Strażnika'
  };

  let activeDrawerView = null;

  function openMobileDrawer(view) {
    if (!isMobileLayout()) {
      if (view !== 'badge') switchToolTab(view);
      return;
    }
    activeDrawerView = view;
    deskColumn.dataset.drawerView = view;
    mobileDrawerTitle.textContent = DRAWER_TITLES[view] || 'Narzędzia';
    if (view !== 'badge') {
      switchToolTab(view);
    }
    deskColumn.classList.add('drawer-open');
    drawerBackdrop.classList.remove('hidden');
    dockButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.drawer === view);
    });
  }

  function closeMobileDrawer() {
    activeDrawerView = null;
    deskColumn.classList.remove('drawer-open');
    drawerBackdrop.classList.add('hidden');
    dockButtons.forEach(btn => btn.classList.remove('active'));
  }

  function toggleMobileDrawer(view) {
    if (activeDrawerView === view && deskColumn.classList.contains('drawer-open')) {
      closeMobileDrawer();
    } else {
      openMobileDrawer(view);
    }
  }

  function syncMusicButtons() {
    const enabled = audio.musicEnabled;
    btnMusic.classList.toggle('btn-muted-off', !enabled);
    btnMusic.textContent = enabled ? '🎵' : '🔇🎵';
    if (btnHelpMusic) {
      btnHelpMusic.textContent = enabled ? '🎵 Muzyczka: WŁĄCZONA' : '🔇 Muzyczka: WYŁĄCZONA';
    }
  }

  function switchToolTab(tabName) {
    document.querySelectorAll('.tool-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === tabName);
    });
    document.querySelectorAll('.tool-panel').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
  }

  // Odtwarzacz scenek komiksowych (prolog + scenki poboczne)
  function playCutscene(sceneKey, onComplete, opts = {}) {
    const slides = CUTSCENES[sceneKey];
    if (!slides || !slides.length) {
      if (onComplete) onComplete();
      return;
    }
    state.cutsceneKey = sceneKey;
    state.cutsceneReplay = !!opts.replay;
    state.cutsceneSlides = slides;
    state.cutsceneIdx = 0;
    state.cutsceneDoneCb = onComplete || null;
    cutsceneModal.classList.remove('hidden');
    renderCutsceneSlide(1);
  }

  function playCutsceneSlideEffects(slide) {
    if (!slide) return;
    switch (slide.sfx) {
      case 'welcome': audio.areaClear(); break;
      case 'flicker': audio.powerFlicker(); break;
      case 'jelly': audio.jellyBoing(); break;
      case 'scan': audio.scannerBeam(); break;
      case 'phone': audio.phoneRing(); break;
      case 'shutter': audio.shutterClose(); break;
      case 'shield': audio.shieldBreak(); break;
      case 'fanfare': audio.victoryFanfare(); break;
      case 'chaos': audio.chaosAlert(); break;
      default: break;
    }
    if (!fx) return;
    const rect = cutsceneArt.getBoundingClientRect();
    // Efekty odpalamy w górnych narożnikach ramki, żeby NIGDY nie zasłaniały twarzy kucyków!
    const leftX = rect.width ? rect.left + 8 : window.innerWidth * 0.08;
    const rightX = rect.width ? rect.right - 8 : window.innerWidth * 0.92;
    const topY = rect.height ? Math.max(14, rect.top - 4) : window.innerHeight * 0.08;
    if (slide.fx === 'sparkles') {
      fx.sparkleBurst(leftX, topY, false, 4);
      fx.sparkleBurst(rightX, topY, false, 4);
    } else if (slide.fx === 'weirdSparkles') {
      fx.sparkleBurst(leftX, topY, true, 4);
      fx.sparkleBurst(rightX, topY, true, 4);
    } else if (slide.fx === 'shutterSparks') {
      fx.shutterSparks(rect);
    } else if (slide.fx === 'confetti') {
      fx.confetti(leftX, topY, 8);
      fx.confetti(rightX, topY, 8);
    }
  }

  function isPortraitCutscene() {
    return window.innerWidth <= 640;
  }

  let lastCutscenePortrait = isPortraitCutscene();
  window.addEventListener('resize', () => {
    const nowPortrait = isPortraitCutscene();
    if (nowPortrait === lastCutscenePortrait) return;
    lastCutscenePortrait = nowPortrait;
    if (cutsceneModal && !cutsceneModal.classList.contains('hidden')) {
      const slide = state.cutsceneSlides[state.cutsceneIdx];
      if (slide) {
        cutsceneArt.innerHTML = drawCutsceneSVG(slide.art, nowPortrait);
      }
    }
  });

  function renderCutsceneSlide(dir = 1) {
    const slide = state.cutsceneSlides[state.cutsceneIdx];
    if (!slide) return;
    const total = state.cutsceneSlides.length;
    const isFirst = state.cutsceneIdx === 0;
    const isLast = state.cutsceneIdx >= total - 1;

    cutsceneTitle.textContent = slide.title;
    cutsceneCounter.textContent = `${state.cutsceneIdx + 1}/${total}`;
    cutsceneArt.innerHTML = drawCutsceneSVG(slide.art, isPortraitCutscene());
    cutsceneSpeaker.textContent = slide.speaker;
    cutsceneText.textContent = slide.text;

    // Pasek kropek postępu komiksu
    if (cutsceneDots) {
      cutsceneDots.classList.toggle('hidden', total <= 1);
      cutsceneDots.setAttribute('aria-valuemax', String(total));
      cutsceneDots.setAttribute('aria-valuenow', String(state.cutsceneIdx + 1));
      cutsceneDots.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('span');
        dot.className = 'cutscene-dot' + (i === state.cutsceneIdx ? ' active' : i < state.cutsceneIdx ? ' done' : '');
        cutsceneDots.appendChild(dot);
      }
    }

    // Przyciski Wstecz / Dalej / Pomiń
    if (btnCutscenePrev) {
      const showPrev = total > 1;
      btnCutscenePrev.classList.toggle('hidden', !showPrev);
      btnCutscenePrev.disabled = isFirst;
      if (cutsceneActions) {
        cutsceneActions.classList.toggle('single-slide', !showPrev);
      }
    }
    if (btnCutsceneSkip) {
      btnCutsceneSkip.textContent = state.cutsceneReplay ? 'Zamknij' : 'Pomiń';
    }
    if (isLast) {
      if (state.cutsceneReplay) {
        btnCutsceneNext.textContent = 'Gotowe! 👍';
      } else if (state.cutsceneKey === 'prologue') {
        btnCutsceneNext.textContent = 'Zaczynamy! ▶';
      } else {
        btnCutsceneNext.textContent = 'Kontynuuj ▶';
      }
    } else {
      btnCutsceneNext.textContent = 'Dalej ➡';
    }

    // Komiksowe wjechanie kadru (kierunkowe!) i wyskoczenie dymka!
    const dialogueBox = cutsceneSpeaker.closest('.cutscene-dialogue');
    cutsceneArt.classList.remove('panel-enter', 'panel-enter-back');
    void cutsceneArt.offsetWidth;
    cutsceneArt.classList.add(dir < 0 ? 'panel-enter-back' : 'panel-enter');
    if (dialogueBox) {
      dialogueBox.classList.remove('bubble-enter');
      void dialogueBox.offsetWidth;
      dialogueBox.classList.add('bubble-enter');
    }

    playCutsceneSlideEffects(slide);
    window.haniaVoice?.cutscene(slide.text);
  }

  function finishCutscene() {
    window.haniaVoice?.stop();
    cutsceneModal.classList.add('hidden');
    state.cutsceneReplay = false;
    state.cutsceneKey = null;
    const cb = state.cutsceneDoneCb;
    state.cutsceneDoneCb = null;
    if (cb) cb();
  }

  // Księga Kucyków (Almanach)
  function openAlmanach() {
    audio.paper();
    const metCount = PONY_ROSTER.filter(p => {
      const s = saveData.ponyStats[p.id];
      return s && (s.safe > 0 || s.caughtFake > 0);
    }).length;

    almanachSummary.textContent = `Poznane kucyki: ${metCount}/${PONY_ROSTER.length} • Łącznie bezpiecznych wyjść: ${saveData.totalSafe} • Złapanych Eksperymentów: ${saveData.totalCaught}`;
    almanachGrid.innerHTML = '';

    PONY_ROSTER.forEach(pony => {
      const stats = saveData.ponyStats[pony.id] || { safe: 0, caughtFake: 0 };
      const met = stats.safe > 0 || stats.caughtFake > 0;
      const cutieInfo = CUTIE_MARKS[pony.cutieMark];
      const card = document.createElement('div');
      card.className = `almanach-item ${met ? 'met' : ''}`;
      card.innerHTML = `
        <div class="almanach-top">
          <div class="almanach-portrait">${renderPonySVG(pony, {}, { compact: true, animate: false })}</div>
          <div>
            <strong style="font-size:1.08rem;">${pony.name}</strong>
            <div class="almanach-pills">
              <span class="id-code-pill">${pony.idCode}</span>
              <span class="floor-pill">Piętro ${pony.floor}</span>
            </div>
          </div>
        </div>
        <div style="font-size:0.9rem;">
          <strong>${pony.species}</strong> • ${renderCutieMarkSVG(pony.cutieMark)} ${cutieInfo.label}
        </div>
        <p class="almanach-fact">💡 ${pony.funFact}</p>
        <div class="almanach-stats">
          <span class="almanach-chip">🦄 Wypuszczono: ${stats.safe}</span>
          <span class="almanach-chip">🧹 Złapane sobowtóry: ${stats.caughtFake}</span>
        </div>
      `;
      almanachGrid.appendChild(card);
    });

    almanachModal.classList.remove('hidden');
  }

  // Inicjalizacja folderów 6 pięter (0, -1, -2, -3, -4, -5) oraz przycisków telefonu
  const SECRET_FLOOR_6 = { id: -6, code: '???', label: '???', name: '???' };

  function initStaticTools() {
    const visibleFloors = saveData.floor6Unlocked ? [...FLOORS, SECRET_FLOOR_6] : FLOORS;

    floorFolderTabs.innerHTML = '';
    visibleFloors.forEach(floor => {
      const btn = document.createElement('button');
      btn.className = 'floor-tab-btn' + (floor.id === -6 ? ' secret-floor-btn' : '');
      btn.textContent = floor.id === -6 ? '📁 ???' : `📁 ${floor.code}`;
      btn.dataset.floor = String(floor.id);
      btn.addEventListener('click', () => {
        audio.paper();
        selectFloorFolder(floor.id);
      });
      floorFolderTabs.appendChild(btn);
    });

    phoneSectors.innerHTML = '';
    visibleFloors.forEach(floor => {
      const btn = document.createElement('button');
      btn.className = 'sector-btn' + (floor.id === -6 ? ' secret-floor-phone' : '');
      btn.innerHTML = `<span class="sector-led" aria-hidden="true"></span><span>${floor.id === -6 ? '???' : `Piętro ${floor.code}`}</span>`;
      btn.title = floor.name;
      btn.addEventListener('click', () => callFloor(floor));
      phoneSectors.appendChild(btn);
    });

    selectFloorFolder(0);
    renderTrophyShelf();
  }

  function selectFloorFolder(floorId, preferredPonyId = null) {
    state.selectedFloor = floorId;

    document.querySelectorAll('.floor-tab-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.floor) === floorId);
    });

    // Tajny poziom ??? odblokowany po przejściu Dnia 3!
    if (floorId === -6) {
      floorFolderHeader.textContent = '📂 ???';
      dossierNames.innerHTML = '';
      const btn = document.createElement('button');
      btn.className = 'dossier-name-btn active secret-floor-btn';
      btn.textContent = '???';
      dossierNames.appendChild(btn);

      dossierCard.innerHTML = `
        <div class="dossier-top">
          <div class="dossier-portrait secret-portrait">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
              <rect width="100" height="100" fill="#160a21"/>
              <path d="M50,18 C64,34 69,48 63,60 C57,70 43,70 37,60 C31,48 36,34 50,18 Z" fill="#08040c" stroke="#9b4dff" stroke-width="3"/>
              <text x="50" y="54" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="bold" fill="#ea80fc">???</text>
            </svg>
          </div>
          <div>
            <strong style="font-size:1.25rem;color:#5b198a;">???</strong><br/>
            <span class="id-code-pill">LAB-???</span>
            <span class="floor-pill">???</span>
          </div>
        </div>
        <ul class="dossier-details">
          <li><strong>Poziom:</strong> ???</li>
          <li><strong>Status:</strong> [DANE UTAJNIONE]</li>
          <li><strong>Zjawisko:</strong> Źródło magicznej „Czarnej Łzy”</li>
          <li><strong>Linia telefoniczna:</strong> ?!@#$$@#$$??&amp;*((%#</li>
        </ul>
        <p style="margin:6px 0 0; font-size:0.95rem; color:#4a148c;">🖤 <em>„Ktoś zostawił zamknięte drzwi poniżej najniższego poziomu. Gdy tam dzwonisz, słychać tylko zakłócenia…”</em></p>
      `;
      return;
    }

    const floorObj = FLOORS.find(f => f.id === floorId) || FLOORS[0];
    floorFolderHeader.textContent = `📂 ${floorObj.label}: ${floorObj.name}`;

    const floorPonies = PONY_ROSTER.filter(p => p.floor === floorId);
    dossierNames.innerHTML = '';

    floorPonies.forEach(pony => {
      const btn = document.createElement('button');
      btn.className = 'dossier-name-btn';
      btn.textContent = pony.name;
      btn.dataset.id = pony.id;
      btn.addEventListener('click', () => {
        audio.paper();
        renderDossier(pony.id);
      });
      dossierNames.appendChild(btn);
    });

    const targetId = preferredPonyId && floorPonies.some(p => p.id === preferredPonyId)
      ? preferredPonyId
      : (floorPonies[0] ? floorPonies[0].id : PONY_ROSTER[0].id);

    renderDossier(targetId);
  }

  function renderDossier(ponyId) {
    state.selectedDossierId = ponyId;
    const pony = PONY_ROSTER.find(p => p.id === ponyId) || PONY_ROSTER[0];

    document.querySelectorAll('.dossier-name-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.id === pony.id);
    });

    const cutieInfo = CUTIE_MARKS[pony.cutieMark];
    const paperclipSVG = `<svg class="dossier-paperclip" viewBox="0 0 26 36" aria-hidden="true">
      <path d="M9,26 L9,9 C9,4 17,4 17,9 L17,27 C17,33 6,33 6,26 L6,12" fill="none" stroke="#080808" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M9,26 L9,9 C9,4 17,4 17,9 L17,27 C17,33 6,33 6,26 L6,12" fill="none" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
    dossierCard.innerHTML = `
      <span class="dossier-stamp-tag">AKTA OSOBOWE</span>
      <div class="dossier-top">
        <div class="dossier-portrait">
          ${paperclipSVG}
          ${renderPonySVG(pony, {}, { compact: true, animate: false })}
        </div>
        <div>
          <strong style="font-size:1.18rem;">${pony.name}</strong><br/>
          <span class="id-code-pill">${pony.idCode}</span>
          <span class="floor-pill">Piętro ${pony.floor}</span>
        </div>
      </div>
      <ul class="dossier-details">
        <li><strong>Gatunek:</strong> ${pony.species}</li>
        <li><strong>Sierść:</strong> ${pony.coatLabel}</li>
        <li><strong>Grzywa:</strong> ${pony.maneLabel}</li>
        <li><strong>Oczy:</strong> ${pony.eyeLabel}</li>
        <li><strong>Znaki szczególne:</strong> ${pony.accessoryLabel}</li>
        <li><strong>Cutie Mark:</strong> ${renderCutieMarkSVG(pony.cutieMark)} ${cutieInfo.label}</li>
      </ul>
      <p style="margin:6px 0 0; font-size:0.94rem; color:#333;">📝 ${pony.note}</p>
    `;
  }

  function renderExitList() {
    exitListUl.innerHTML = '';
    state.exitListIds.forEach(id => {
      const pony = PONY_ROSTER.find(p => p.id === id);
      if (!pony) return;
      const li = document.createElement('li');
      const isChecked = state.checkedExitIds.has(id);
      const hasLeft = state.actuallyLeftIds.has(id);
      if (isChecked) li.classList.add('done');
      li.innerHTML = `
        <label>
          <input type="checkbox" ${isChecked ? 'checked' : ''} />
          <span><strong>${pony.name}</strong> <small>(${pony.idCode})</small></span>
        </label>
        <div style="display:flex;align-items:center;gap:5px;">
          ${hasLeft ? '<span class="exit-left-tag">Wyszedł(a)</span>' : ''}
          <span class="floor-pill">Piętro ${pony.floor}</span>
        </div>
      `;
      const cb = li.querySelector('input');
      cb.addEventListener('change', () => {
        audio.click();
        if (cb.checked) {
          state.checkedExitIds.add(id);
          li.classList.add('done');
        } else {
          state.checkedExitIds.delete(id);
          li.classList.remove('done');
        }
      });
      exitListUl.appendChild(li);
    });
  }

  function callFloor(floorObj) {
    if (!state.currentVisitor || state.cleanupRunning || state.bossActive || state.decided) return;
    audio.phoneRing();
    phoneLog.textContent = `📡 Dzwonię na ${floorObj.label} (${floorObj.name})...`;

    const current = state.currentVisitor;
    if (state.phoneTimeout) clearTimeout(state.phoneTimeout);
    state.phoneTimeout = setTimeout(() => {
      state.phoneTimeout = null;
      if (state.currentVisitor !== current || state.cleanupRunning || state.bossActive) return;

      // Tajne Piętro -6 (???): tylko tajemnicze zakłócenia i krzaczki!
      if (floorObj.id === -6) {
        audio.radioStatic();
        audio.weirdGlitch();
        triggerNightFlicker();
        phoneLog.classList.remove('phone-static');
        void phoneLog.offsetWidth;
        phoneLog.classList.add('phone-static');
        const garbledLines = [
          '?!@#$$@#$$??&amp;*((%#}{+_(&amp;^?$##%^&amp;*()(*&amp;^%$#!!#$+{+{+_{{&amp;%#?',
          '??!!@#$$%^*(({{+_+_@#$$??&amp;*((%#}{+_(&amp;^?$##%^&amp;*()(*&amp;^%$#!!',
          '?!@#$$@#$$??&amp;*((%#}{+_(&amp;^?…???…$##%^&amp;*()(*&amp;^%$#!!#$+{+{+_{{&amp;%#?'
        ];
        const garbled = garbledLines[Math.floor(Math.random() * garbledLines.length)];
        phoneLog.innerHTML = `<span class="static-tag">📻 *KRRRZTT… BZZZT…*</span> <strong>???:</strong> „${garbled}”`;
        return;
      }

      const isFloorInfected = state.infectedFloors && state.infectedFloors.has(floorObj.id);
      // Dla zwykłych eksperymentów (bez stillInLab/alreadyLeft) dialog „pomocy…” pojawia się tylko raz na jakiś czas (~30%)!
      const isForcedAlert = floorObj.id === current.pony.floor && (current.stillInLab || (current.alreadyLeft && state.actuallyLeftIds.has(current.pony.id)));
      const rareHelpCall = floorObj.id === current.pony.floor && current.isExperiment && !isForcedAlert && Math.random() < 0.3;

      if (floorObj.id === -5 || isFloorInfected || isForcedAlert || rareHelpCall) {
        audio.radioStatic();
        phoneLog.classList.remove('phone-static');
        void phoneLog.offsetWidth;
        phoneLog.classList.add('phone-static');
      }

      if (isFloorInfected && !isForcedAlert && !rareHelpCall) {
        phoneLog.innerHTML = `<span class="static-tag">📻 *krrrzzt… trrrzask…*</span> <strong>${floorObj.label}:</strong> „…p-pomocy… *szum* …ten uciekinier zaraził inne kucyki <u>Czarną Łzą</u>! Ekipa już niesie eliksir ratunkowy… *trrrzask* …pilnuj wyjścia!!” 🖤`;
        return;
      }

      if (floorObj.id === current.pony.floor) {
        if (current.stillInLab) {
          state.calledFloorThisVisitor = true;
          phoneLog.innerHTML = `<span class="static-tag">📻 *krrrzzt… trrrzask…*</span> <strong>Asystent (${floorObj.label}):</strong> „Halo?! *szum* …coś uciekło z naszego piętra! Przecież <u>${current.pony.name}</u> stoi tutaj obok mnie! *trrrzask* …p-pomocy, nie otwieraj śluzy!!” 🚨`;
        } else if (current.alreadyLeft && state.actuallyLeftIds.has(current.pony.id)) {
          state.calledFloorThisVisitor = true;
          phoneLog.innerHTML = `<span class="static-tag">📻 *krrrzzt… trrrzask…*</span> <strong>Asystent (${floorObj.label}):</strong> „*szum* …coś uciekło w przebraniu <u>${current.pony.name}</u>! Przecież oryginał już dawno wyszedł! *trrrzask* …zamknij okienko!!” 🚨`;
        } else if (rareHelpCall) {
          state.calledFloorThisVisitor = true;
          const weirdCalls = [
            `„…h-halo?! *szum* …coś uciekło w stronę wyjścia… *trrrzask* …p-pomocy… to nie jest prawdziwy kucyk!!” 🚨`,
            `„*trrrzask* …tu ${floorObj.label}… coś uciekło z sali badań! *szum* …wszędzie czarny atrament… NIE OTWIERAJ ŚLUZY!!” 🚨`,
            `„…p-pomocy… *szum* …Czarna Łza rozlała się na korytarzu… *trrrzask* …coś uciekło w przebraniu <u>${current.pony.name}</u>!!” 🚨`
          ];
          const pickCall = weirdCalls[Math.floor(Math.random() * weirdCalls.length)];
          phoneLog.innerHTML = `<span class="static-tag">📻 *krrrzzt… trrrzask…*</span> <strong>Sygnał (${floorObj.label}):</strong> ${pickCall}`;
        } else {
          const staticPrefix = floorObj.id === -5
            ? '<span class="static-tag">📻 *krrrzzt… szum z głębiny*</span> '
            : '';
          phoneLog.innerHTML = `${staticPrefix}<strong>Asystent (${floorObj.label}):</strong> „Sprawdzam... Tak, <u>${current.pony.name}</u> właśnie zjechał(a) ze stanowiska do wyjścia.”`;
        }
      } else {
        const staticPrefix = floorObj.id === -5
          ? '<span class="static-tag">📻 *krrrzzt… szum z głębiny*</span> '
          : '';
        phoneLog.innerHTML = `${staticPrefix}<strong>Asystent (${floorObj.label}):</strong> „Tu ${floorObj.label}. Wszystko spokojnie, kucyki z tego piętra są na swoich miejscach.”`;
      }
    }, 360);
  }

  function scanPony() {
    if (!state.currentVisitor || state.scanned || state.shutterClosed || state.decided) return;
    state.scanned = true;
    btnScanPony.disabled = true;
    btnScanPony.classList.add('btn-done-check');
    const current = state.currentVisitor;

    audio.scannerBeam();
    scannerBeam.classList.remove('hidden');
    void scannerBeam.offsetWidth;
    if (fx) fx.scannerParticles(windowViewport.getBoundingClientRect(), current.hasMagicalAnomaly);

    if (state.scanTimeout) clearTimeout(state.scanTimeout);
    state.scanTimeout = setTimeout(() => {
      state.scanTimeout = null;
      scannerBeam.classList.add('hidden');
      if (state.currentVisitor !== current || state.shutterClosed) return;

      scannerResultPill.classList.remove('hidden', 'warn');
      if (current.hasMagicalAnomaly) {
        audio.scannerAlert();
        scannerResultPill.classList.add('warn');
        scannerResultPill.textContent = '⚠️ SKAN: Wykryto dziwną magię! Przyjrzyj się!';
        if (current.scannerReaction) {
          dialogueText.textContent = `„${current.scannerReaction}”`;
          window.haniaVoice?.say(current, current.scannerReaction);
        }
        ponyStage.classList.remove('fake-glitch');
        void ponyStage.offsetWidth;
        ponyStage.classList.add('fake-glitch');
        if (fx) fx.flashWindow('rgba(234, 128, 252, 0.42)');
      } else {
        audio.scannerClean();
        scannerResultPill.textContent = '✅ SKAN: Czysty (sprawdź ID, Listę i Tel!)';
        if (current.scannerReaction) {
          dialogueText.textContent = `„${current.scannerReaction}”`;
          window.haniaVoice?.say(current, current.scannerReaction);
        }
      }
    }, 680);
  }

  function pokePony() {
    if (!state.currentVisitor || state.shutterClosed || state.decided) return;
    const v = state.currentVisitor;
    const isWeird = v.isExperiment && (v.visualMods.weirdExpression || v.isSuperExperiment);

    if (isWeird) {
      audio.weirdGlitch();
    } else {
      audio.poke();
    }

    if (fx) {
      fx.ponyBounce(ponyStage, isWeird);
      const rect = windowViewport.getBoundingClientRect();
      fx.sparkleBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.45, isWeird, 12);
    }

    const pokePool = (v.pokePool && v.pokePool.length) ? v.pokePool : [v.pokeLine];
    const line = pokePool[state.pokeIndex % pokePool.length];
    state.pokeIndex = (state.pokeIndex || 0) + 1;

    pokeBubble.textContent = `💬 „${line}”`;
    window.haniaVoice?.say(v, line);
    pokeBubble.classList.remove('hidden');

    // Krótka zaskoczona mina po puknięciu w szybkę!
    if (!v.isSuperExperiment) {
      ponyStage.innerHTML = renderPonySVG(v.pony, v.visualMods, { compact: false, animate: true, mood: 'surprised' });
    }

    if (state.pokeTimeout) clearTimeout(state.pokeTimeout);
    state.pokeTimeout = setTimeout(() => {
      state.pokeTimeout = null;
      pokeBubble.classList.add('hidden');
      if (state.currentVisitor === v && !state.decided && !v.isSuperExperiment) {
        ponyStage.innerHTML = renderPonySVG(v.pony, v.visualMods, { compact: false, animate: true, mood: 'normal' });
      }
    }, 2400);
  }

  function toggleShutter() {
    if (!state.currentVisitor || state.decided || state.cleanupRunning || state.bossActive) return;

    state.shutterClosed = !state.shutterClosed;

    if (state.shutterClosed) {
      audio.shutterClose();
      shutterOverlay.classList.remove('hidden', 'shutter-shaking');
      shutterCracks.classList.add('hidden');
      bossDefenseBox.classList.add('hidden');
      btnShutterGotoPhone.classList.remove('hidden');
      shutterTitle.textContent = '🔒 OKIENKO ZAMKNIĘTE';
      shutterSub.innerHTML = 'Zadzwoń przez <strong>📞 Telefon</strong> po <strong>Ekipę Przeczyszczającą (3312)</strong>!';
      shutterTimer.classList.add('hidden');

      if (fx) {
        setTimeout(() => {
          fx.shutterSparks(windowViewport.getBoundingClientRect());
          fx.shake(labWindowFrame, 4, 220);
        }, 170);
      }

      visitorTag.textContent = 'Roleta zamknięta';
      shutterBtnLabel.textContent = '🔓 OTWÓRZ OKIENKO';
      shutterBtnSub.textContent = 'Jeśli to jednak pomyłka';
      btnShutter.classList.remove('btn-red');
      btnShutter.classList.add('btn-orange');

      btnAllow.disabled = true;
      btnAskBadge.disabled = true;
      btnAskWork.disabled = true;
      if (btnAskChat) btnAskChat.disabled = true;
      btnScanPony.disabled = true;
      if (state.currentVisitor && state.currentVisitor.shutterReaction) {
        dialogueText.textContent = `(zza rolety) „${state.currentVisitor.shutterReaction}”`;
      window.haniaVoice?.say(state.currentVisitor, state.currentVisitor.shutterReaction);
      }
      phoneTabBtn.classList.add('pulse-tab');
      if (dockPhoneBtn) dockPhoneBtn.classList.add('pulse-tab');
      closeMobileDrawer();
    } else {
      audio.shutterOpen();
      shutterOverlay.classList.add('hidden');
      visitorTag.textContent = 'Przy okienku';
      shutterBtnLabel.textContent = '🔒 ZAMKNIJ OKIENKO';
      shutterBtnSub.textContent = 'Gdy to Eksperyment!';
      btnShutter.classList.remove('btn-orange');
      btnShutter.classList.add('btn-red');

      btnAllow.disabled = false;
      btnAskBadge.disabled = state.badgeRequested;
      btnAskWork.disabled = state.workAsked;
      if (btnAskChat) btnAskChat.disabled = state.chatIndex >= 3;
      btnScanPony.disabled = state.scanned;
      phoneTabBtn.classList.remove('pulse-tab');
      if (dockPhoneBtn) dockPhoneBtn.classList.remove('pulse-tab');
    }
  }

  // Mini-gra obrony rolety przed Super-Eksperymentem Chaosu!
  function startBossShutterDefense(current) {
    state.bossActive = true;
    state.bossClicks = 0;
    // Z każdym dniem Boss wymaga więcej kliknięć, żeby wzmocnić pole siłowe! (Dzień 1: 5, Dzień 2: 7, Dzień 3: 9, Dzień 4: 11)
    state.bossNeeded = Math.min(12, 3 + state.day * 2);
    let timeLeft = state.day === 1 ? 7 : 6;

    audio.setMusicMood('boss');
    audio.chaosAlert();
    audio.shutterBang();
    if (fx) {
      fx.shake(labWindowFrame, 9, 380);
      fx.flashWindow('rgba(234, 128, 252, 0.55)');
      fx.bossShockwave(windowViewport.getBoundingClientRect(), false);
    }

    shutterOverlay.classList.add('shutter-shaking');
    shutterCracks.classList.remove('hidden');
    btnShutterGotoPhone.classList.add('hidden');
    bossDefenseBox.classList.remove('hidden');
    shieldBarFill.style.width = '0%';
    boostCountSpan.textContent = '0';
    boostNeededSpan.textContent = String(state.bossNeeded);
    btnBoostShield.disabled = false;

    shutterTitle.textContent = '⚡ SUPER-EKSPERYMENT UDERZA W ROLETĘ!';
    shutterSub.textContent = 'Uwięził ekipę w magicznej bańce! Klikaj szybko, żeby wzmocnić pole siłowe!';
    shutterTimer.textContent = `${timeLeft}s`;
    shutterTimer.classList.remove('hidden');
    visitorTag.textContent = '⚡ OBRONA ROLETY!';
    visitorTag.classList.add('tag-danger');
    phoneLog.innerHTML = `<strong>🚨 Ekipa Przeczyszczająca:</strong> „O nie! Zamknął nas w gigantycznej fioletowej bańce! Biegnie na Twoją roletę — <u>KLIKAJ WZMOCNIJ POLE SIŁOWE!</u>”`;

    // Na telefonie przewiń płynnie z powrotem do okienka, żeby gracz od razu widział przycisk tarczy!
    if (window.innerWidth <= 900) {
      windowViewport.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    state.bossInterval = setInterval(() => {
      timeLeft -= 1;
      if (timeLeft > 0) {
        audio.shutterBang();
        shutterTimer.textContent = `${timeLeft}s`;
        if (fx) {
          fx.shake(labWindowFrame, 7, 280);
          fx.bossShockwave(windowViewport.getBoundingClientRect(), false);
          fx.flashWindow('rgba(234, 128, 252, 0.32)');
        }
      } else {
        clearInterval(state.bossInterval);
        state.bossInterval = null;
        state.bossActive = false;
        btnBoostShield.disabled = true;
        audio.setMusicMood('normal');

        // Przegrana obrona rolety — scenka rozwalonej rolety i Czarnej Łzy!
        if (state.infectedFloors) state.infectedFloors.add(current.pony.floor);
        addInkSplatter(4);
        audio.jellyBoing();
        audio.shieldBreak();
        shutterOverlay.classList.remove('shutter-shaking');
        shutterOverlay.classList.add('hidden');
        shutterCracks.classList.add('hidden');
        bossDefenseBox.classList.add('hidden');

        state.score = Math.max(0, state.score - 100);
        state.streak = 0;
        state.dayMistakes += 1;
        state.dayEscaped += 1;
        loseShield();
        updateHUD();

        playCutscene('chaosFail', () => {
          if (state.shields <= 0) {
            triggerGameOver();
          } else {
            state.queueIndex += 1;
            loadNextVisitor();
          }
        });
      }
    }, 1000);
  }

  function triggerBoostShield() {
    if (!state.bossActive || !state.currentVisitor) return;
    // Ochrona przed podwójnym kliknięciem pointerdown + click
    const now = Date.now();
    if (now - state.lastBoostAt < 45) return;
    state.lastBoostAt = now;

    state.bossClicks += 1;
    const pct = Math.min(100, Math.round((state.bossClicks / state.bossNeeded) * 100));
    shieldBarFill.style.width = `${pct}%`;
    boostCountSpan.textContent = String(state.bossClicks);
    audio.shieldCharge(state.bossClicks);

    const rect = btnBoostShield.getBoundingClientRect();
    if (fx) {
      fx.bossShockwave(windowViewport.getBoundingClientRect(), true);
      fx.confetti(rect.left + rect.width * 0.5, rect.top, 8);
    }

    if (state.bossClicks >= state.bossNeeded) {
      clearInterval(state.bossInterval);
      state.bossInterval = null;
      state.bossActive = false;
      btnBoostShield.disabled = true;
      audio.setMusicMood('normal');

      audio.shieldBurst();
      showGlassStamp('⚡ ZŁAPANY!', 'caught');
      windowViewport.classList.remove('alert-beacon');
      if (fx) {
        fx.flashWindow('rgba(64, 196, 255, 0.72)');
        fx.bossShockwave(windowViewport.getBoundingClientRect(), true);
        fx.fireworks(3);
      }
      shutterOverlay.classList.remove('shutter-shaking');
      shutterCracks.classList.add('hidden');
      bossDefenseBox.classList.add('hidden');
      shutterTitle.textContent = '✨ POLE SIŁOWE WYTRZYMAŁO!';
      shutterSub.textContent = 'Super-Eksperyment złapany w kryształową kulę! Ekipa wolna — teren czysty!';
      shutterTimer.textContent = '⚡';
      visitorTag.textContent = 'Super-Eksperyment złapany!';
      visitorTag.classList.remove('tag-danger');
      phoneLog.innerHTML = `<strong>✅ Ekipa Przeczyszczająca:</strong> „UFF! Bańka pękła, a Super-Eksperyment trafił bezpiecznie na Piętro -5! Teren jest czysty!”`;

      unlockAchievement('boss_win');
      const current = state.currentVisitor;
      state.pendingResultTimeout = setTimeout(() => {
        state.pendingResultTimeout = null;
        if (state.currentVisitor === current) {
          evaluateDecision(current, false, true);
        }
      }, 950);
    }
  }

  // Telefon do Ekipy Przeczyszczającej (5 sekund — a przy Super-Eksperymencie zwrot akcji w 3. sekundzie!)
  function callCleanupTeam() {
    if (!state.currentVisitor || state.decided || state.cleanupRunning || state.bossActive) return;

    if (!state.shutterClosed) {
      audio.mistake();
      phoneLog.innerHTML = `<strong>🚨 Ekipa Przeczyszczająca:</strong> „Najpierw kliknij <u>🔒 ZAMKNIJ OKIENKO</u>! Nie możemy wejść do korytarza, dopóki szyba nie jest zasłonięta roletą!”`;
      showToast('🔒 Najpierw zamknij okienko roletą!', 'alert');
      return;
    }

    state.cleanupRunning = true;
    state.decided = true;
    windowViewport.classList.add('alert-beacon');
    phoneTabBtn.classList.remove('pulse-tab');
    if (dockPhoneBtn) dockPhoneBtn.classList.remove('pulse-tab');
    closeMobileDrawer();
    btnShutterGotoPhone.classList.add('hidden');
    btnShutter.disabled = true;
    btnAllow.disabled = true;
    btnCallCleanup.disabled = true;

    audio.cleanupDispatch();
    let secondsLeft = 5;

    shutterTitle.textContent = '🧹 EKIPA PRZECZYSZCZAJĄCA W AKCJI...';
    shutterSub.textContent = 'Proszę czekać — oczyszczanie korytarza wyjściowego!';
    shutterTimer.textContent = String(secondsLeft);
    shutterTimer.classList.remove('hidden');
    visitorTag.textContent = `Oczyszczanie (${secondsLeft}s)...`;
    phoneLog.innerHTML = `<strong>🚨 Ekipa Przeczyszczająca:</strong> „Przyjęto zgłoszenie! Wchodzimy do śluzy... Proszę czekać <strong>${secondsLeft} s</strong>.”`;

    const current = state.currentVisitor;

    state.cleanupInterval = setInterval(() => {
      secondsLeft -= 1;

      if (current.isSuperExperiment && secondsLeft === 3) {
        clearInterval(state.cleanupInterval);
        state.cleanupInterval = null;
        state.cleanupRunning = false;
        startBossShutterDefense(current);
        return;
      }

      if (secondsLeft > 0) {
        audio.tick();
        shutterTimer.textContent = String(secondsLeft);
        visitorTag.textContent = `Oczyszczanie (${secondsLeft}s)...`;
        phoneLog.innerHTML = `<strong>🚨 Ekipa Przeczyszczająca:</strong> „Oczyszczanie w toku... Zostało <strong>${secondsLeft} s</strong>.”`;
      } else {
        clearInterval(state.cleanupInterval);
        state.cleanupInterval = null;
        state.cleanupRunning = false;

        audio.areaClear();
        windowViewport.classList.remove('alert-beacon');
        showGlassStamp('🫧 ZŁAPANY!', 'caught');
        shutterTitle.textContent = '✨ TEREN JEST CZYSTY!';
        shutterSub.textContent = 'Możesz kontynuować pracę, Strażniku!';
        shutterTimer.textContent = '✓';
        visitorTag.textContent = 'Teren czysty!';
        phoneLog.innerHTML = `<strong>✅ Ekipa Przeczyszczająca:</strong> „Teren jest czysty! Możesz otworzyć okienko i kontynuować pracę!”`;

        state.pendingResultTimeout = setTimeout(() => {
          state.pendingResultTimeout = null;
          if (state.currentVisitor === current) {
            evaluateDecision(current, false, false);
          }
        }, 700);
      }
    }, 1000);
  }

  function clearPendingTimers() {
    if (state.cleanupInterval) {
      clearInterval(state.cleanupInterval);
      state.cleanupInterval = null;
    }
    if (state.bossInterval) {
      clearInterval(state.bossInterval);
      state.bossInterval = null;
    }
    if (state.pendingResultTimeout) {
      clearTimeout(state.pendingResultTimeout);
      state.pendingResultTimeout = null;
    }
    if (state.scanTimeout) {
      clearTimeout(state.scanTimeout);
      state.scanTimeout = null;
    }
    if (state.pokeTimeout) {
      clearTimeout(state.pokeTimeout);
      state.pokeTimeout = null;
    }
    if (state.phoneTimeout) {
      clearTimeout(state.phoneTimeout);
      state.phoneTimeout = null;
    }
    if (state.flickerInterval) {
      clearInterval(state.flickerInterval);
      state.flickerInterval = null;
    }
    if (state.superWatchInterval) {
      clearInterval(state.superWatchInterval);
      state.superWatchInterval = null;
    }
    state.cleanupRunning = false;
    state.bossActive = false;
    audio.setMusicMood('normal');
  }

  function loseShield() {
    state.shields = Math.max(0, state.shields - 1);
    hudShields.classList.remove('shields-hit');
    void hudShields.offsetWidth;
    hudShields.classList.add('shields-hit');
  }

  function setupDay(dayNum) {
    clearPendingTimers();
    state.day = dayNum;
    state.dayCorrect = 0;
    state.dayMistakes = 0;
    state.dayCaught = 0;
    state.dayEscaped = 0;
    state.queueIndex = 0;
    state.checkedExitIds.clear();
    state.actuallyLeftIds.clear();
    state.infectedFloors = new Set();
    if (inkSplatters) inkSplatters.innerHTML = '';

    if (state.mode === 'story') {
      state.shields = state.maxShields;
    }

    // Starannie zaprojektowana progresja trudności:
    // Na końcu KAŻDEGO dnia pojawia się Boss (coraz trudniejszy z każdym dniem!)
    const visitorsCount = state.mode === 'endless'
      ? Math.min(6, 4 + dayNum)
      : (dayNum === 1 ? 4 : dayNum === 2 ? 5 : 6);

    const hasSuperBoss = true;
    const includeClone = dayNum >= 2;

    if (state.mode === 'story' && dayNum >= 4 && !saveData.floor6Unlocked) {
      saveData.floor6Unlocked = true;
      persistSave();
      initStaticTools();
    }

    const shuffled = shuffle(PONY_ROSTER);
    const listCount = Math.min(5 + (dayNum > 1 ? 1 : 0), PONY_ROSTER.length - 3);
    const scheduledPonies = shuffled.slice(0, listCount);
    const unscheduledPonies = shuffled.slice(listCount);
    state.exitListIds = scheduledPonies.map(p => p.id);

    const normalCount = dayNum === 1 ? 2 : 2;
    const experimentCount = visitorsCount - normalCount;

    const normalVisitors = [];
    for (let i = 0; i < normalCount; i++) {
      normalVisitors.push(generateVisitor(scheduledPonies[i], false, true, dayNum, false));
    }

    // Rezerwujemy unikalne kucyki na eksperymenty (bez przypadkowych duplikatów!)
    const usedIds = new Set(normalVisitors.map(v => v.pony.id));
    const remainingScheduled = scheduledPonies.filter(p => !usedIds.has(p.id));
    const remainingUnscheduled = unscheduledPonies.filter(p => !usedIds.has(p.id));

    const regularExperiments = [];
    let bossVisitor = null;
    let cloneVisitor = null;

    let remSchedIdx = 0;
    let remUnschedIdx = 0;

    for (let i = 0; i < experimentCount; i++) {
      const isBossSlot = hasSuperBoss && i === experimentCount - 1;

      if (isBossSlot) {
        const bossPony = remainingScheduled[remSchedIdx++] || remainingUnscheduled[remUnschedIdx++] || shuffled[shuffled.length - 1];
        bossVisitor = generateVisitor(bossPony, true, state.exitListIds.includes(bossPony.id), dayNum, true);
        if (state.mode === 'story' && dayNum >= 4) {
          bossVisitor.badge.floor = '???';
          bossVisitor.badge.sector = '???';
          bossVisitor.badge.stamp = '???';
          bossVisitor.greeting = '?!@#… Ukryte drzwi zostały otwarte! Zobaczmy, czy Twoja roleta powstrzyma samo źródło Czarnej Łzy!';
        }
        continue;
      }

      if (includeClone && !cloneVisitor && i === 0 && normalVisitors.length > 0) {
        // Celowy, zabawny sobowtór pierwszego prawdziwego kucyka — zawsze pojawia się PO oryginale!
        const originalPony = normalVisitors[0].pony;
        cloneVisitor = generateVisitor(originalPony, true, true, dayNum, false, { alreadyLeft: true });
        continue;
      }

      const pickUnscheduled = (i % 2 === 1) && remUnschedIdx < remainingUnscheduled.length;
      const pony = pickUnscheduled
        ? remainingUnscheduled[remUnschedIdx++]
        : (remainingScheduled[remSchedIdx++] || remainingUnscheduled[remUnschedIdx++] || shuffled[i]);
      const onList = state.exitListIds.includes(pony.id);
      regularExperiments.push(generateVisitor(pony, true, onList, dayNum, false));
    }

    // Budujemy kolejkę tak, by oryginał był ZAWSZE przed swoim sobowtórem, a Super-Boss na samym końcu!
    const middlePool = shuffle([...normalVisitors.slice(1), ...regularExperiments]);
    const finalQueue = [];
    if (normalVisitors.length > 0) finalQueue.push(normalVisitors[0]);
    middlePool.forEach(v => finalQueue.push(v));
    if (cloneVisitor) {
      // Wstaw klona bliżej końca (za oryginałem!)
      const insertPos = Math.max(2, Math.min(finalQueue.length, Math.floor(finalQueue.length * 0.75) + 1));
      finalQueue.splice(insertPos, 0, cloneVisitor);
    }
    if (bossVisitor) finalQueue.push(bossVisitor);

    state.queue = finalQueue;

    // Generuje tajemniczą notatkę zostawioną na biurku z prawdziwą wskazówką na dzisiejszą zmianę!
    buildDailyMysteryNote(finalQueue);

    // Okresowe tajemnicze migotanie nocnej lampy w korytarzu (dreszczyk emocji bez straszenia!)
    state.flickerInterval = setInterval(() => {
      if (!gameScreen.classList.contains('active') || state.shutterClosed || state.bossActive) return;
      if (Math.random() < 0.55) {
        triggerNightFlicker();
      }
    }, 11500);

    renderExitList();
    updateHUD();
    audio.startMusic('normal');
    if (fx) {
      const subMap = {
        1: 'Pierwsza zmiana przy wyjściu!',
        2: 'Uwaga na telefony i sobowtóry!',
        3: '⚡ ALARM PIĘTRA -5!',
        4: '🔓 ODBLOKOWANO: ??? — WIELKI FINAŁ!'
      };
      fx.showDayBanner(
        state.mode === 'endless' ? `∞ FALA ${dayNum}` : `DZIEŃ ${dayNum} / 4`,
        state.mode === 'endless' ? 'Coraz sprytniejsze Eksperymenty!' : (subMap[dayNum] || 'Pilnuj wyjścia!')
      );
    }
    loadNextVisitor();
  }

  function updateHUD() {
    const compact = window.innerWidth <= 640;
    if (compact) {
      hudMode.textContent = state.mode === 'endless' ? `FALA ${state.day}` : `DZIEŃ ${state.day}/4`;
      hudProgress.textContent = `${Math.min(state.queueIndex + 1, state.queue.length)} z ${state.queue.length}`;
    } else {
      hudMode.textContent = state.mode === 'endless' ? `NIESKOŃCZONY (Fala ${state.day})` : `DZIEŃ ${state.day} / 4`;
      hudProgress.textContent = `Kucyk ${Math.min(state.queueIndex + 1, state.queue.length)} z ${state.queue.length}`;
    }
    hudScore.textContent = String(state.score);
    hudCaught.textContent = String(state.caughtTotal);
    hudSafe.textContent = String(state.safeTotal);

    hudShields.textContent = '🛡️'.repeat(state.shields) + '🤍'.repeat(Math.max(0, state.maxShields - state.shields));

    if (state.streak >= 2) {
      hudStreakPill.classList.remove('hidden');
      hudStreak.textContent = String(state.streak);
      if (comboPill) {
        const wasHidden = comboPill.classList.contains('hidden');
        comboPill.textContent = `🔥 SERIA x${state.streak}`;
        comboPill.classList.remove('hidden');
        if (wasHidden) {
          comboPill.style.animation = 'none';
          void comboPill.offsetWidth;
          comboPill.style.animation = '';
        }
      }
    } else {
      hudStreakPill.classList.add('hidden');
      if (comboPill) comboPill.classList.add('hidden');
    }

    if (!state.bossActive && gameScreen.classList.contains('active')) {
      audio.setMusicMood(state.shields === 1 ? 'tense' : 'normal');
    }

    if (state.score > saveData.bestScore) {
      saveData.bestScore = state.score;
      persistSave();
    }
  }

  function resetChecklist() {
    document.querySelectorAll('.note-check').forEach(cb => {
      cb.checked = false;
    });
  }

  function loadNextVisitor() {
    if (state.queueIndex >= state.queue.length) {
      showDaySummary();
      return;
    }

    let visitor = state.queue[state.queueIndex];

    // Bezpiecznik logiczny: jeśli gracz wcześniej nie wypuścił oryginału, klon `alreadyLeft` dostaje wyraźną wadę `still_in_lab` zamiast mylącego opisu!
    if (visitor.alreadyLeft && !state.actuallyLeftIds.has(visitor.pony.id)) {
      visitor = generateVisitor(visitor.pony, true, state.exitListIds.includes(visitor.pony.id), state.day, false);
      visitor.stillInLab = true;
      visitor.visualMods.weirdExpression = true;
      visitor.hasMagicalAnomaly = true;
      visitor.anomalies = [{
        type: 'still_in_lab',
        reason: `Po telefonie na Piętro ${visitor.pony.floor} okazało się, że prawdziwy kucyk wciąż tam pracuje!`
      }];
      state.queue[state.queueIndex] = visitor;
    }

    state.currentVisitor = visitor;
    state.badgeRequested = false;
    state.workAsked = false;
    state.chatIndex = 0;
    state.pokeIndex = 0;
    state.scanned = false;
    state.calledFloorThisVisitor = false;
    state.shutterClosed = false;
    state.cleanupRunning = false;
    state.bossActive = false;
    state.decided = false;

    updateHUD();
    resetChecklist();
    closeMobileDrawer();

    shutterOverlay.classList.add('hidden');
    shutterOverlay.classList.remove('shutter-shaking');
    shutterCracks.classList.add('hidden');
    bossDefenseBox.classList.add('hidden');
    btnShutterGotoPhone.classList.remove('hidden');
    exitOverlay.classList.add('hidden');
    hideGlassStamp();
    scannerBeam.classList.add('hidden');
    scannerResultPill.classList.add('hidden');
    pokeBubble.classList.add('hidden');
    phoneTabBtn.classList.remove('pulse-tab');
    if (dockPhoneBtn) dockPhoneBtn.classList.remove('pulse-tab');
    if (dockBadgeDot) dockBadgeDot.classList.add('hidden');
    windowViewport.classList.remove('power-flicker', 'alert-beacon', 'super-creep-dark');
    btnAskBadge.classList.remove('btn-done-check');
    btnAskWork.classList.remove('btn-done-check');
    if (btnAskChat) btnAskChat.classList.remove('btn-done-check');
    btnScanPony.classList.remove('btn-done-check');

    shutterBtnLabel.textContent = '🔒 ZAMKNIJ OKIENKO';
    shutterBtnSub.textContent = 'Gdy to Eksperyment!';
    btnShutter.classList.remove('btn-orange');
    btnShutter.classList.add('btn-red');

    visitorTag.classList.remove('tag-danger');
    visitorTag.textContent = 'Przy okienku';
    dialogueText.textContent = `„${visitor.greeting}”`;
    window.haniaVoice?.say(visitor, visitor.greeting, 650);

    badgeStatusHint.textContent = 'Poproś kucyka o kartę';
    badgeContent.className = 'badge-empty';
    badgeContent.innerHTML = 'Kliknij <strong>„Poproś o kartę ID”</strong>, żeby kucyk podał swój identyfikator przez szparę w szybie!';

    phoneLog.textContent = 'Wybierz numer powyżej, aby zadzwonić...';

    btnAskBadge.disabled = false;
    btnAskWork.disabled = false;
    if (btnAskChat) {
      btnAskChat.disabled = false;
      const fullLbl = btnAskChat.querySelector('.lbl-full');
      const shortLbl = btnAskChat.querySelector('.lbl-short');
      if (fullLbl) fullLbl.textContent = '🗣️ Porozmawiaj';
      if (shortLbl) shortLbl.textContent = '🗣️ Pogadaj';
    }
    btnScanPony.disabled = false;
    btnAllow.disabled = false;
    btnShutter.disabled = false;
    btnCallCleanup.disabled = false;

    // Delikatna podpowiedź na samym początku Dnia 1
    btnAskBadge.classList.toggle('hint-glow', state.mode === 'story' && state.day === 1 && state.queueIndex === 0);

    ponyStage.classList.remove('exiting', 'trot-in', 'turn-to-front', 'fake-glitch');
    if (state.turnTimeout) {
      clearTimeout(state.turnTimeout);
      state.turnTimeout = null;
    }
    // Kucyk podchodzi do okienka BOKIEM, a gdy już dojdzie, obraca się do Ciebie przodem!
    ponyStage.innerHTML = renderPonySVG(visitor.pony, visitor.visualMods, { compact: false, animate: true, view: 'side' });
    void ponyStage.offsetWidth;
    ponyStage.classList.add('trot-in');

    if (state.superWatchInterval) {
      clearInterval(state.superWatchInterval);
      state.superWatchInterval = null;
    }
    state.superRevealStage = 0;

    if (visitor.isSuperExperiment) {
      // Super-Eksperyment zaczyna CAŁKIEM NORMALNIE — dopiero gdy NIE wskazujesz go kursorem, powoli odsłania prawdziwą postać!
      visitor.visualMods.superRevealStage = 0;
      ponyStage.innerHTML = renderPonySVG(visitor.pony, visitor.visualMods, { compact: false, animate: true, view: 'side' });
      audio.knock();
      startSuperWatchLoop(visitor);
    } else {
      audio.knock();
    }

    state.turnTimeout = setTimeout(() => {
      state.turnTimeout = null;
      if (state.currentVisitor !== visitor || state.decided || state.shutterClosed) return;
      ponyStage.classList.remove('trot-in');
      ponyStage.innerHTML = renderPonySVG(visitor.pony, visitor.visualMods, { compact: false, animate: true, view: 'front' });
      void ponyStage.offsetWidth;
      ponyStage.classList.add('turn-to-front');
    }, 560);
  }

  function requestBadge() {
    if (!state.currentVisitor || state.badgeRequested || state.shutterClosed) return;
    state.badgeRequested = true;
    btnAskBadge.disabled = true;
    btnAskBadge.classList.remove('hint-glow');
    btnAskBadge.classList.add('btn-done-check');

    const v = state.currentVisitor;

    if (v.refusesBadge) {
      audio.weirdGlitch();
      dialogueText.textContent = `„${v.refuseBadgeLine}”`;
      window.haniaVoice?.say(v, v.refuseBadgeLine);
      badgeStatusHint.textContent = '⚠️ Brak dokumentu!';
      badgeContent.className = 'badge-refused';
      badgeContent.innerHTML = '🚨 <strong>Kucyk NIE CHCE podać karty ID!</strong><br/><small>Prawdziwi pracownicy zawsze mają przy sobie kartę ID!</small>';
      if (dockBadgeDot) {
        dockBadgeDot.classList.remove('hidden');
        dockBadgeDot.classList.add('danger');
      }
      if (isMobileLayout()) {
        showToast('🚨 Kucyk odmówił podania Karty ID!', 'alert');
      }
      return;
    }

    audio.paper();
    if (v.badgeHandoverLine) {
      dialogueText.textContent = `„${v.badgeHandoverLine}”`;
      window.haniaVoice?.say(v, v.badgeHandoverLine);
    }
    const cutieInfo = CUTIE_MARKS[v.badge.cutieMark];

    badgeStatusHint.textContent = 'Porównaj z folderem piętra!';
    badgeContent.className = '';
    badgeContent.innerHTML = `
      <div class="id-card">
        <div class="id-card-banner">
          <span>🧪 LAB MLP • ID</span>
          <span class="id-lanyard-slot" aria-hidden="true"></span>
          <span>SEKTOR ${v.badge.floor}</span>
        </div>
        <div class="id-holo-strip" aria-hidden="true"><span>★</span><span>✦</span><span>★</span></div>
        <div class="id-photo-col">
          <div class="id-photo">${renderPonySVG(v.pony, v.badgePhotoMods || {}, { compact: true, animate: false })}</div>
          <div class="id-barcode" aria-hidden="true"></div>
        </div>
        <div class="id-fields">
          <div class="id-name">${v.badge.name}</div>
          <div class="id-meta-row">
            <span class="id-code-pill">${v.badge.idCode}</span>
            <span class="floor-pill">Piętro ${v.badge.floor}</span>
          </div>
          <div class="id-meta-row" style="margin-top:3px;">
            <span class="id-cutie-wrap">
              ${renderCutieMarkSVG(v.badge.cutieMark)}
              <span>${cutieInfo.label}</span>
            </span>
          </div>
          <button type="button" id="btn-badge-open-folder" class="id-open-folder-btn">
            📁 Sprawdź Piętro ${v.badge.floor}
          </button>
        </div>
        <div class="id-stamp ${v.badge.stampValid ? '' : 'suspicious'}">${v.badge.stampValid ? '★ ' : ''}${v.badge.stamp}</div>
      </div>
    `;

    // Przycisk otwierający folder z piętra wpisanego na Karcie ID (nie zdradza fałszywego piętra!)
    const openBtn = document.getElementById('btn-badge-open-folder');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        audio.paper();
        selectFloorFolder(v.badge.floor, v.badge.floor === v.pony.floor ? v.pony.id : null);
        if (isMobileLayout()) {
          openMobileDrawer('dossier');
        } else {
          switchToolTab('dossier');
        }
      });
    }

    // W tle ustawiamy folder na piętro z karty ID (uczciwa praca detektywa!)
    selectFloorFolder(v.badge.floor, v.badge.floor === v.pony.floor ? v.pony.id : null);

    if (dockBadgeDot) {
      dockBadgeDot.classList.remove('hidden', 'danger');
    }
    if (isMobileLayout()) {
      openMobileDrawer('badge');
    }
  }

  function askAboutWork() {
    if (!state.currentVisitor || state.shutterClosed || state.workAsked) return;
    state.workAsked = true;
    if (state.currentVisitor.visualMods.weirdExpression || state.currentVisitor.stillInLab || state.currentVisitor.alreadyLeft) {
      audio.weirdGlitch();
    } else {
      audio.click();
    }
    dialogueText.textContent = `„${state.currentVisitor.workAnswer}”`;
    window.haniaVoice?.say(state.currentVisitor, state.currentVisitor.workAnswer);
    btnAskWork.disabled = true;
    btnAskWork.classList.add('btn-done-check');
  }

  function chatWithPony() {
    if (!state.currentVisitor || state.shutterClosed || state.decided) return;
    const v = state.currentVisitor;
    const pool = (v.chatPool && v.chatPool.length) ? v.chatPool : [v.greeting];
    const maxChats = Math.min(3, pool.length);
    if (state.chatIndex >= maxChats) return;

    const line = pool[state.chatIndex];
    state.chatIndex += 1;

    if (v.isSuperExperiment || (v.isExperiment && state.chatIndex >= 2)) {
      audio.weirdGlitch();
    } else {
      audio.click();
    }

    dialogueText.textContent = `„${line}”`;
    window.haniaVoice?.say(v, line);

    if (btnAskChat) {
      const fullLbl = btnAskChat.querySelector('.lbl-full');
      const shortLbl = btnAskChat.querySelector('.lbl-short');
      if (state.chatIndex >= maxChats) {
        btnAskChat.disabled = true;
        btnAskChat.classList.add('btn-done-check');
        if (fullLbl) fullLbl.textContent = '🗣️ Porozmawiano';
        if (shortLbl) shortLbl.textContent = '🗣️ Koniec';
      } else {
        if (fullLbl) fullLbl.textContent = `🗣️ Porozmawiaj (${state.chatIndex}/${maxChats})`;
        if (shortLbl) shortLbl.textContent = `🗣️ Pogadaj (${state.chatIndex}/${maxChats})`;
      }
    }
  }

  function allowExit() {
    if (!state.currentVisitor || state.decided || state.shutterClosed) return;
    closeMobileDrawer();
    state.decided = true;
    btnAllow.disabled = true;
    btnShutter.disabled = true;
    btnAskBadge.disabled = true;
    btnAskWork.disabled = true;
    if (btnAskChat) btnAskChat.disabled = true;
    btnScanPony.disabled = true;

    const v = state.currentVisitor;
    audio.approve();
    if (!v.isExperiment && v.exitLine) {
      dialogueText.textContent = `„${v.exitLine}”`;
      window.haniaVoice?.say(v, v.exitLine);
    }
    if (state.turnTimeout) {
      clearTimeout(state.turnTimeout);
      state.turnTimeout = null;
    }
    if (!v.isSuperExperiment) {
      ponyStage.innerHTML = renderPonySVG(v.pony, v.visualMods, { compact: false, animate: true, mood: 'happy', view: 'side' });
    }
    showGlassStamp('✓ ZATWIERDZONO!', 'approved');
    exitOverlay.classList.remove('hidden');
    ponyStage.classList.remove('trot-in', 'turn-to-front');
    ponyStage.classList.add('exiting');
    if (fx) {
      fx.shake(labWindowFrame, 3, 160);
      const rect = windowViewport.getBoundingClientRect();
      fx.sparkleBurst(rect.left + rect.width * 0.62, rect.top + rect.height * 0.55, false, 16);
    }
    visitorTag.textContent = 'Wypuszczono';

    state.pendingResultTimeout = setTimeout(() => {
      state.pendingResultTimeout = null;
      if (state.currentVisitor === v) {
        evaluateDecision(v, true, false);
      }
    }, 680);
  }

  function evaluateDecision(v, allowed, bossDefeated = false) {
    const correct = (allowed && !v.isExperiment) || (!allowed && v.isExperiment);

    resultClues.classList.add('hidden');
    resultClues.innerHTML = '';

    if (correct && !v.isExperiment) {
      state.streak += 1;
      state.bestRunStreak = Math.max(state.bestRunStreak, state.streak);
      const streakBonus = state.streak >= 2 ? Math.min(100, (state.streak - 1) * 25) : 0;
      const pts = 100 + streakBonus;

      if (state.streak >= 2) {
        audio.comboUp(state.streak);
      } else {
        audio.success();
      }
      if (state.streak >= 3 && fx) fx.fireworks(2);
      else if (state.streak >= 2) spawnConfetti(20);
      if (state.streak >= 5) unlockAchievement('streak5');

      state.score += pts;
      state.safeTotal += 1;
      state.dayCorrect += 1;
      saveData.totalSafe += 1;
      recordPonyEncounter(v.pony.id, 'safe');

      state.actuallyLeftIds.add(v.pony.id);
      if (state.exitListIds.includes(v.pony.id)) {
        state.checkedExitIds.add(v.pony.id);
        renderExitList();
      }

      spawnFloatText(streakBonus > 0 ? `+${pts} pkt! 🔥 x${state.streak}` : `+${pts} pkt!`);
      resultIcon.textContent = '🦄';
      resultTitle.textContent = 'Brawo! Prawdziwy kucyk!';
      resultMessage.textContent = `${v.pony.name} bezpiecznie wrócił(a) do domu z Piętra ${v.pony.floor}. (+${pts} pkt${streakBonus ? `, w tym +${streakBonus} za serię x${state.streak}!` : ''})`;
    } else if (correct && v.isExperiment) {
      state.streak += 1;
      state.bestRunStreak = Math.max(state.bestRunStreak, state.streak);
      const basePts = bossDefeated ? 300 : 150;
      const streakBonus = state.streak >= 2 ? Math.min(100, (state.streak - 1) * 25) : 0;
      const pts = basePts + streakBonus;

      if (state.streak >= 2) {
        audio.comboUp(state.streak);
      } else {
        audio.success();
      }
      if (fx) {
        fx.jellyDissolve(windowViewport.getBoundingClientRect());
        if (bossDefeated || state.streak >= 3) fx.fireworks(bossDefeated ? 3 : 2);
        else spawnConfetti(22);
      }
      if (state.streak >= 5) unlockAchievement('streak5');
      if (state.calledFloorThisVisitor) unlockAchievement('phone_sleuth');

      state.score += pts;
      state.caughtTotal += 1;
      state.dayCaught += 1;
      state.dayCorrect += 1;

      saveData.totalCaught += 1;
      recordPonyEncounter(v.pony.id, 'caughtFake');
      if (saveData.totalCaught >= 5) unlockAchievement('hunter5');
      persistSave();

      spawnFloatText(streakBonus > 0 ? `+${pts} pkt! 🔥 x${state.streak}` : `+${pts} pkt!`);
      resultIcon.textContent = bossDefeated ? '⚡' : '🧹';
      resultTitle.textContent = bossDefeated
        ? 'SUPER-EKSPERYMENT POKONANY!'
        : 'TEREN CZYSTY — EKSPERYMENT ZŁAPANY!';
      resultMessage.textContent = bossDefeated
        ? `Twoje pole siłowe wytrzymało! Uratowałeś(aś) Ekipę Przeczyszczającą z bańki, a Super-Eksperyment wrócił na Piętro -5! (+${pts} pkt)`
        : `Ekipa Przeczyszczająca bezpiecznie zabrała Eksperyment udający ${v.pony.name} z powrotem do sali! Możesz kontynuować pracę. (+${pts} pkt)`;
      showAnomalyList(v);
    } else if (!allowed && !v.isExperiment) {
      audio.mistake();
      state.streak = 0;
      state.score = Math.max(0, state.score - 50);
      state.dayMistakes += 1;
      if (fx) {
        fx.shake(labWindowFrame, 7, 340);
        fx.flashWindow('rgba(255, 193, 7, 0.35)');
      }

      spawnFloatText('-50 pkt', true);
      resultIcon.textContent = '😅';
      resultTitle.textContent = 'Ups! To był prawdziwy kucyk!';
      resultMessage.textContent = `Ekipa Przeczyszczająca sprawdziła dokumenty: ${v.pony.name} był(a) prawdziwy(a)! Dostał(a) gorącą czekoladę z piankami na przeprosiny. Teren jest czysty. (-50 pkt)`;
    } else {
      audio.mistake();
      audio.shieldBreak();
      state.streak = 0;
      state.score = Math.max(0, state.score - 80);
      state.dayMistakes += 1;
      state.dayEscaped += 1;
      if (state.infectedFloors) state.infectedFloors.add(v.pony.floor);
      addInkSplatter(3);
      loseShield();
      if (fx) {
        fx.shake(gameScreen, 10, 420);
        fx.flashWindow('rgba(46, 16, 62, 0.58)');
      }

      spawnFloatText('-80 pkt • -1 🛡️', true);
      resultIcon.textContent = '🖤';
      resultTitle.textContent = 'Ojej! Eksperyment uciekł — Czarna Łza!';
      resultMessage.textContent = `To był Eksperyment udający ${v.pony.name} (Piętro ${v.pony.floor})! ${v.escapeMishap} (-80 pkt, stracono 1 Tarczę Bezpieczeństwa!)`;
      showAnomalyList(v);
    }

    updateHUD();
    resultModal.classList.remove('hidden');
  }

  function showAnomalyList(v) {
    if (!v.anomalies.length) return;
    resultClues.classList.remove('hidden');
    const items = v.anomalies.map(a => `<li>${a.reason}</li>`).join('');
    resultClues.innerHTML = `<strong>🔍 Co zdradziło Eksperyment?</strong><ul>${items}</ul>`;
  }

  function triggerGameOver() {
    clearPendingTimers();
    closeMobileDrawer();
    audio.stopMusic();
    playCutscene('shiftFailed', () => {
      gameoverTitle.textContent = state.mode === 'endless'
        ? `Koniec Trybu Nieskończonego (Fala ${state.day})!`
        : `Dzień ${state.day} przerwany przez Czarną Łzę!`;
      gameoverSummary.textContent = 'Wszystkie 3 Tarcze Bezpieczeństwa pękły i Czarna Łza rozlała się po recepcji, ale Ekipa Przeczyszczająca już podaje eliksir oczyszczający! Gotowy(a) na rewanż?';
      gameoverStats.innerHTML = `
        <ul>
          <li>⭐ Zdobyty wynik: <strong>${state.score} pkt</strong></li>
          <li>🧹 Złapane Eksperymenty: <strong>${state.caughtTotal}</strong></li>
          <li>🦄 Bezpieczne kucyki: <strong>${state.safeTotal}</strong></li>
          <li>🔥 Najdłuższa seria: <strong>x${state.bestRunStreak}</strong></li>
        </ul>
      `;
      btnRetryShift.textContent = state.mode === 'endless' ? '🔄 Zagraj ponownie (∞)' : `🔄 Powtórz Dzień ${state.day}`;
      resetRankSaveForm(gameoverRankName, btnGameoverSaveRank);
      gameoverModal.classList.remove('hidden');
    });
  }

  function showDaySummary() {
    clearPendingTimers();
    closeMobileDrawer();
    hideGlassStamp();
    audio.dayComplete();
    const total = state.queue.length;
    const ratio = state.dayCorrect / Math.max(1, total);

    if (state.mode === 'story' && state.day >= 1) unlockAchievement('day1');
    if (state.mode === 'story' && state.day >= 3 && !saveData.floor6Unlocked) {
      saveData.floor6Unlocked = true;
      persistSave();
      initStaticTools();
      showToast('🔓 ODBLOKOWANO NOWY POZIOM: ???', 'alert');
    }
    if (state.mode === 'story' && state.day >= 4) {
      unlockAchievement('master');
      unlockAchievement('good_ending');
    }
    if (state.mode === 'endless') {
      if (state.day > saveData.bestEndlessWave) {
        saveData.bestEndlessWave = state.day;
        persistSave();
      }
      if (state.day >= 3) unlockAchievement('endless3');
    }

    let grade = 'C';
    let rankLabel = '☕ Strażnik z Kubkiem Kakao';
    let praise = 'Dobra próba! Następna zmiana pójdzie jeszcze lepiej!';
    if (ratio === 1) {
      grade = 'S';
      rankLabel = '🌟 Arcymistrz Wyjścia S+';
      praise = 'PERFEKCYJNA ZMIANA! Żaden eksperyment nie ma z Tobą szans! 🌟';
      unlockAchievement('perfect_s');
      spawnConfetti(40);
    } else if (ratio >= 0.8) {
      grade = 'A';
      rankLabel = '🔍 Sokole Oko Laboratorium';
      praise = 'Świetna robota, Detektywie Laboratorium! 🎉';
      spawnConfetti(22);
    } else if (ratio >= 0.6) {
      grade = 'B';
      rankLabel = '📋 Czujny Strażnik Zmiany';
      praise = 'Bardzo dobrze! Pamiętaj też o Skanerze Magii i telefonie na piętra. 👍';
    }

    dayGrade.textContent = grade;
    dayGrade.classList.remove('day-grade-slam');
    void dayGrade.offsetWidth;
    dayGrade.classList.add('day-grade-slam');
    dayTitle.textContent = state.mode === 'endless' ? `Fala ${state.day} ukończona!` : `Koniec Dnia ${state.day}!`;
    if (dayRankTitle) dayRankTitle.textContent = rankLabel;
    daySummary.textContent = praise;
    dayStatsBox.innerHTML = `
      <ul>
        <li>✅ Poprawne decyzje: <strong>${state.dayCorrect} / ${total}</strong></li>
        <li>🧹 Złapane Eksperymenty: <strong>${state.dayCaught}</strong></li>
        <li>🧪 Uciekające Eksperymenty: <strong>${state.dayEscaped}</strong></li>
        <li>🛡️ Pozostałe Tarcze: <strong>${state.shields} / ${state.maxShields}</strong></li>
        <li>⭐ Łączny wynik: <strong>${state.score} pkt</strong></li>
      </ul>
    `;

    if (state.mode === 'story' && state.day >= 4) {
      btnNextDay.textContent = '🏆 Zobacz Wielki Finał!';
    } else if (state.mode === 'story' && state.day === 3) {
      btnNextDay.textContent = '🔓 Rozpocznij Dzień 4 (???)';
    } else {
      btnNextDay.textContent = state.mode === 'endless' ? `▶ Fala ${state.day + 1}` : `▶ Rozpocznij Dzień ${state.day + 1}`;
    }

    resetRankSaveForm(dayRankName, btnDaySaveRank);
    dayModal.classList.remove('hidden');
  }

  function openNickPrompt(mode) {
    audio.init();
    audio.click();
    state.pendingStartMode = mode;
    if (startNickInput) {
      try {
        const saved = localStorage.getItem(LAST_NAME_KEY);
        if (saved) startNickInput.value = saved;
      } catch (_) {}
    }
    if (nickModal) {
      nickModal.classList.remove('hidden');
      setTimeout(() => {
        if (startNickInput) {
          startNickInput.focus();
          startNickInput.select();
        }
      }, 40);
    } else {
      startGame(mode);
    }
  }

  function confirmNickAndStart() {
    const chosen = (startNickInput && startNickInput.value ? startNickInput.value : '').trim().slice(0, 20) || 'Strażnik';
    state.playerName = chosen;
    try {
      localStorage.setItem(LAST_NAME_KEY, chosen);
    } catch (_) {}
    if (nickModal) nickModal.classList.add('hidden');
    showToast(`🪪 Powodzenia na zmianie, ${chosen}!`);
    startGame(state.pendingStartMode || 'story');
  }

  function startGame(mode) {
    audio.init();
    audio.click();
    state.mode = mode;
    state.score = 0;
    state.streak = 0;
    state.bestRunStreak = 0;
    state.shields = state.maxShields;
    state.caughtTotal = 0;
    state.safeTotal = 0;
    showScreen(gameScreen);

    if (mode === 'story') {
      playCutscene('prologue', () => setupDay(1));
    } else {
      setupDay(1);
    }
  }

  // Zakładki biurka (desktop) i dolny pasek kciuka (mobile)
  document.querySelectorAll('.tool-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      audio.paper();
      switchToolTab(tab.dataset.tab);
    });
  });

  dockButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      audio.paper();
      toggleMobileDrawer(btn.dataset.drawer);
    });
  });

  if (btnCloseDrawer) {
    btnCloseDrawer.addEventListener('click', () => {
      audio.click();
      closeMobileDrawer();
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => {
      audio.click();
      closeMobileDrawer();
    });
  }

  const btnDismissRotate = document.getElementById('btn-dismiss-rotate');
  if (btnDismissRotate) {
    btnDismissRotate.addEventListener('click', () => {
      audio.click();
      document.body.classList.add('allow-landscape');
    });
  }

  // Zdarzenia przycisków menu i gry
  document.getElementById('btn-start-story').addEventListener('click', () => openNickPrompt('story'));
  document.getElementById('btn-start-endless').addEventListener('click', () => openNickPrompt('endless'));
  if (btnNickConfirm) btnNickConfirm.addEventListener('click', confirmNickAndStart);
  if (btnNickCancel) btnNickCancel.addEventListener('click', () => { audio.click(); if (nickModal) nickModal.classList.add('hidden'); });
  if (startNickInput) {
    startNickInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        confirmNickAndStart();
      }
    });
  }
  document.getElementById('btn-open-almanach').addEventListener('click', openAlmanach);

  const btnReplayPrologue = document.getElementById('btn-replay-prologue');
  if (btnReplayPrologue) {
    btnReplayPrologue.addEventListener('click', () => {
      audio.init();
      audio.paper();
      playCutscene('prologue', null, { replay: true });
    });
  }

  const btnTitleHelp = document.getElementById('btn-title-help');
  if (btnTitleHelp) {
    btnTitleHelp.addEventListener('click', () => {
      audio.click();
      syncMusicButtons();
      helpModal.classList.remove('hidden');
    });
  }

  const btnOpenTrophies = document.getElementById('btn-open-trophies');
  if (btnOpenTrophies) {
    btnOpenTrophies.addEventListener('click', openTrophiesModal);
  }

  const closeTrophies = () => {
    audio.click();
    trophiesModal.classList.add('hidden');
  };
  document.getElementById('btn-close-trophies').addEventListener('click', closeTrophies);
  document.getElementById('btn-close-trophies-bottom').addEventListener('click', closeTrophies);

  document.getElementById('btn-close-almanach').addEventListener('click', () => {
    audio.click();
    almanachModal.classList.add('hidden');
  });
  document.getElementById('btn-close-almanach-bottom').addEventListener('click', () => {
    audio.click();
    almanachModal.classList.add('hidden');
  });

  btnAskBadge.addEventListener('click', requestBadge);
  btnAskWork.addEventListener('click', askAboutWork);
  if (btnAskChat) btnAskChat.addEventListener('click', chatWithPony);
  btnScanPony.addEventListener('click', scanPony);
  btnAllow.addEventListener('click', allowExit);
  btnShutter.addEventListener('click', toggleShutter);
  btnCallCleanup.addEventListener('click', callCleanupTeam);
  ponyStage.addEventListener('click', pokePony);

  // Szybki skok z rolety prosto do Telefonu (na telefonie wysuwa szufladę Telefonu!)
  btnShutterGotoPhone.addEventListener('click', () => {
    audio.paper();
    if (isMobileLayout()) {
      openMobileDrawer('phone');
    } else {
      switchToolTab('phone');
    }
  });

  // Ultraszybka reakcja na dotyk i mysz w walce z Super-Eksperymentem!
  btnBoostShield.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    triggerBoostShield();
  });
  btnBoostShield.addEventListener('click', () => {
    triggerBoostShield();
  });

  btnNextVisitor.addEventListener('click', () => {
    audio.click();
    resultModal.classList.add('hidden');
    if (state.shields <= 0) {
      triggerGameOver();
      return;
    }
    state.queueIndex += 1;
    loadNextVisitor();
  });

  btnNextDay.addEventListener('click', () => {
    audio.click();
    dayModal.classList.add('hidden');

    if (state.mode === 'story') {
      if (state.day === 1) {
        playCutscene('afterDay1', () => setupDay(2));
      } else if (state.day === 2) {
        playCutscene('afterDay2', () => setupDay(3));
      } else if (state.day === 3) {
        playCutscene('afterDay3', () => setupDay(4));
      } else {
        audio.victoryFanfare();
        if (fx) fx.fireworks(5);
        spawnConfetti(55);
        playCutscene('finale', () => showScreen(titleScreen));
      }
    } else {
      // W Trybie Nieskończonym odzyskujesz 1 tarczę po ukończeniu fali!
      state.shields = Math.min(state.maxShields, state.shields + 1);
      setupDay(state.day + 1);
    }
  });

  btnRetryShift.addEventListener('click', () => {
    audio.click();
    gameoverModal.classList.add('hidden');
    if (state.mode === 'endless') {
      startGame('endless');
    } else {
      state.shields = state.maxShields;
      state.streak = 0;
      setupDay(state.day);
    }
  });

  btnGameoverMenu.addEventListener('click', () => {
    audio.click();
    gameoverModal.classList.add('hidden');
    showScreen(titleScreen);
  });

  btnBackMenu.addEventListener('click', () => {
    audio.click();
    clearPendingTimers();
    dayModal.classList.add('hidden');
    showScreen(titleScreen);
  });

  document.getElementById('btn-menu').addEventListener('click', () => {
    audio.click();
    clearPendingTimers();
    closeMobileDrawer();
    resultModal.classList.add('hidden');
    dayModal.classList.add('hidden');
    gameoverModal.classList.add('hidden');
    cutsceneModal.classList.add('hidden');
    state.currentVisitor = null;
    showScreen(titleScreen);
  });

  if (btnCutscenePrev) {
    btnCutscenePrev.addEventListener('click', () => {
      if (state.cutsceneIdx > 0) {
        audio.paper();
        state.cutsceneIdx -= 1;
        renderCutsceneSlide(-1);
      }
    });
  }

  btnCutsceneNext.addEventListener('click', () => {
    audio.cutsceneNext();
    if (state.cutsceneIdx < state.cutsceneSlides.length - 1) {
      state.cutsceneIdx += 1;
      renderCutsceneSlide(1);
    } else {
      finishCutscene();
    }
  });

  btnCutsceneSkip.addEventListener('click', () => {
    audio.click();
    finishCutscene();
  });

  // Przesuwanie palcem (swipe lewo/prawo) po komiksie na telefonie!
  let csTouchStartX = 0;
  let csTouchStartY = 0;
  cutsceneModal.addEventListener('touchstart', (e) => {
    if (!e.touches || !e.touches.length) return;
    csTouchStartX = e.touches[0].clientX;
    csTouchStartY = e.touches[0].clientY;
  }, { passive: true });
  cutsceneModal.addEventListener('touchend', (e) => {
    if (cutsceneModal.classList.contains('hidden') || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - csTouchStartX;
    const dy = e.changedTouches[0].clientY - csTouchStartY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    if (dx < 0) {
      btnCutsceneNext.click();
    } else if (btnCutscenePrev && !btnCutscenePrev.disabled) {
      btnCutscenePrev.click();
    }
  }, { passive: true });

  // Nawigacja klawiaturą po komiksie (Strzałki / Esc na desktopie)
  document.addEventListener('keydown', (e) => {
    if (cutsceneModal.classList.contains('hidden')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      btnCutsceneNext.click();
    } else if (e.key === 'ArrowLeft' && btnCutscenePrev && !btnCutscenePrev.disabled) {
      e.preventDefault();
      btnCutscenePrev.click();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      btnCutsceneSkip.click();
    }
  });

  btnMusic.addEventListener('click', () => {
    const enabled = audio.toggleMusic();
    syncMusicButtons();
    showToast(enabled ? '🎵 Muzyczka włączona!' : '🎵 Muzyczka wyłączona');
  });

  if (btnHelpMusic) {
    btnHelpMusic.addEventListener('click', () => {
      const enabled = audio.toggleMusic();
      syncMusicButtons();
      showToast(enabled ? '🎵 Muzyczka włączona!' : '🎵 Muzyczka wyłączona');
    });
  }

  btnMute.addEventListener('click', () => {
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? '🔇' : '🔊';
    btnMute.classList.toggle('btn-muted-off', muted);
  });

  document.getElementById('btn-help').addEventListener('click', () => {
    audio.click();
    syncMusicButtons();
    helpModal.classList.remove('hidden');
  });

  document.getElementById('btn-close-help').addEventListener('click', () => {
    audio.click();
    helpModal.classList.add('hidden');
  });

  // Skróty klawiszowe na komputerze (wygodne i bezpieczne)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!helpModal.classList.contains('hidden')) helpModal.classList.add('hidden');
      if (!almanachModal.classList.contains('hidden')) almanachModal.classList.add('hidden');
      if (!trophiesModal.classList.contains('hidden')) trophiesModal.classList.add('hidden');
      closeMobileDrawer();
      return;
    }

    if (state.bossActive && (e.code === 'Space' || e.key === 'Enter')) {
      e.preventDefault();
      triggerBoostShield();
      return;
    }

    if (!cutsceneModal.classList.contains('hidden') && (e.code === 'Space' || e.key === 'Enter')) {
      e.preventDefault();
      btnCutsceneNext.click();
      return;
    }

    if (!resultModal.classList.contains('hidden') && (e.code === 'Space' || e.key === 'Enter')) {
      e.preventDefault();
      btnNextVisitor.click();
      return;
    }

    if (gameScreen.classList.contains('active') &&
        resultModal.classList.contains('hidden') &&
        dayModal.classList.contains('hidden') &&
        cutsceneModal.classList.contains('hidden') &&
        helpModal.classList.contains('hidden')) {
      if (e.key === '1') switchToolTab('list');
      else if (e.key === '2') switchToolTab('dossier');
      else if (e.key === '3') switchToolTab('phone');
      else if (e.key === '4') switchToolTab('notes');
    }
  });

  // Rysuje prawdziwe zielone tło kredką/kredą 1:1 jak w logo gry!
  function paintChalkBackground() {
    const canvas = document.getElementById('chalk-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    ctx.fillStyle = '#2c8a4a';
    ctx.fillRect(0, 0, w, h);

    const greens = ['#389c56', '#24783e', '#41a860', '#1f6c37', '#32914f'];
    for (let i = 0; i < 190; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const len = 120 + Math.random() * 280;
      const width = 18 + Math.random() * 44;
      const vertical = Math.random() < 0.72;
      ctx.save();
      ctx.globalAlpha = 0.12 + Math.random() * 0.14;
      ctx.strokeStyle = greens[i % greens.length];
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (vertical) {
        ctx.moveTo(x, y - len * 0.5);
        ctx.lineTo(x + (Math.random() - 0.5) * 35, y + len * 0.5);
      } else {
        ctx.moveTo(x - len * 0.5, y);
        ctx.lineTo(x + len * 0.5, y + (Math.random() - 0.5) * 35);
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.13)';
    const specks = Math.min(4500, Math.floor((w * h) / 280));
    for (let i = 0; i < specks; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const r = 0.7 + Math.random() * 1.8;
      ctx.fillRect(sx, sy, r, r);
    }

    const edgeGrad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.72);
    edgeGrad.addColorStop(0, 'rgba(255,255,255,0)');
    edgeGrad.addColorStop(1, 'rgba(230,250,235,0.22)');
    ctx.fillStyle = edgeGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtelne ręcznie rysowane kredą bazgrołki w tle (gwiazdki, kolby, iskierki — 0% CPU w trakcie gry!)
    const doodleSpots = [
      { rx: 0.06, ry: 0.14, type: 'star', rot: -0.25, s: 1.05 },
      { rx: 0.93, ry: 0.16, type: 'flask', rot: 0.18, s: 1.0 },
      { rx: 0.07, ry: 0.82, type: 'flask', rot: -0.15, s: 0.95 },
      { rx: 0.92, ry: 0.80, type: 'star', rot: 0.28, s: 1.1 },
      { rx: 0.05, ry: 0.48, type: 'bolt', rot: -0.18, s: 0.95 },
      { rx: 0.94, ry: 0.48, type: 'sparkle', rot: 0.15, s: 1.1 },
      { rx: 0.18, ry: 0.08, type: 'sparkle', rot: 0.1, s: 0.85 },
      { rx: 0.82, ry: 0.91, type: 'bolt', rot: 0.22, s: 0.9 }
    ];
    doodleSpots.forEach((d) => {
      ctx.save();
      ctx.translate(w * d.rx, h * d.ry);
      ctx.rotate(d.rot);
      ctx.scale(d.s, d.s);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if (d.type === 'star') {
        for (let i = 0; i < 10; i++) {
          const ang = (i * Math.PI) / 5 - Math.PI / 2;
          const rad = i % 2 === 0 ? 18 : 8;
          if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
      } else if (d.type === 'flask') {
        ctx.moveTo(-6, -18); ctx.lineTo(6, -18);
        ctx.moveTo(-4, -18); ctx.lineTo(-4, -6); ctx.lineTo(-15, 16);
        ctx.lineTo(15, 16); ctx.lineTo(4, -6); ctx.lineTo(4, -18);
        ctx.moveTo(-10, 6); ctx.lineTo(10, 6);
      } else if (d.type === 'bolt') {
        ctx.moveTo(4, -18); ctx.lineTo(-9, 2); ctx.lineTo(1, 2); ctx.lineTo(-5, 19); ctx.lineTo(10, -2); ctx.lineTo(0, -2); ctx.closePath();
      } else {
        ctx.moveTo(0, -16); ctx.quadraticCurveTo(2, -2, 16, 0);
        ctx.quadraticCurveTo(2, 2, 0, 16); ctx.quadraticCurveTo(-2, 2, -16, 0);
        ctx.quadraticCurveTo(-2, -2, 0, -16);
      }
      ctx.stroke();
      ctx.restore();
    });
  }

  paintChalkBackground();
  window.addEventListener('resize', () => {
    clearTimeout(window._chalkResize);
    window._chalkResize = setTimeout(() => {
      paintChalkBackground();
      if (state.queue.length > 0) updateHUD();
      if (!isMobileLayout()) closeMobileDrawer();
    }, 180);
  });

  // Delikatna paralaksa tła korytarza przy ruchu myszą/palcem (100% GPU translate3d, respektuje reduced-motion)
  window.addEventListener('pointermove', (e) => {
    if (!labCorridorBg || (window.prefersReducedMotion && window.prefersReducedMotion())) return;
    if (!gameScreen.classList.contains('active')) return;
    const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 10;
    const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 8;
    labCorridorBg.style.transform = `translate3d(${(-nx).toFixed(1)}px, ${(-ny).toFixed(1)}px, 0)`;
  }, { passive: true });

  // Mechanika „Nie spuszczaj go z oka!” dla Super-Eksperymentu:
  // Pod kursorem udaje normalnego kucyka; gdy odsuniesz kursor, powoli otwiera paszczę z kłami i odsłania Czarną Łzę!
  function setSuperStage(visitor, stage) {
    if (!visitor || !visitor.isSuperExperiment || state.currentVisitor !== visitor) return;
    const clamped = Math.max(0, Math.min(3, stage));
    if (state.superRevealStage === clamped) return;
    state.superRevealStage = clamped;
    visitor.visualMods.superRevealStage = clamped;
    ponyStage.innerHTML = renderPonySVG(visitor.pony, visitor.visualMods, { compact: false, animate: true });

    if (clamped >= 2) {
      windowViewport.classList.add('super-creep-dark');
      audio.setMusicMood('tense');
    } else {
      windowViewport.classList.remove('super-creep-dark');
      if (clamped === 0) audio.setMusicMood('normal');
    }
  }

  function triggerBadEnding() {
    clearPendingTimers();
    closeMobileDrawer();
    audio.stopMusic();
    audio.chaosAlert();
    addInkSplatter(5);
    unlockAchievement('bad_ending');
    state.decided = true;

    playCutscene('badEnding', () => {
      gameoverTitle.textContent = '🖤 BAD ENDING — Czarna Łza przejęła budkę!';
      gameoverSummary.textContent = 'Nie nakierowałeś(aś) kursora na Super-Eksperyment na czas i zdążył w pełni odsłonić swoją postać! Spróbuj jeszcze raz, żeby zdobyć 🌟 Good Ending!';
      gameoverStats.innerHTML = `
        <ul>
          <li>🖤 Zakończenie: <strong>BAD ENDING</strong></li>
          <li>⭐ Zdobyty wynik: <strong>${state.score} pkt</strong></li>
          <li>🧹 Złapane Eksperymenty: <strong>${state.caughtTotal}</strong></li>
          <li>🦄 Bezpieczne kucyki: <strong>${state.safeTotal}</strong></li>
        </ul>
      `;
      btnRetryShift.textContent = state.mode === 'endless' ? '🔄 Zagraj ponownie (∞)' : `🔄 Powtórz Dzień ${state.day}`;
      resetRankSaveForm(gameoverRankName, btnGameoverSaveRank);
      gameoverModal.classList.remove('hidden');
    });
  }

  function startSuperWatchLoop(visitor) {
    if (state.superWatchInterval) clearInterval(state.superWatchInterval);
    let maxStageTicks = 0;
    // Z każdym dniem Boss przemienia się szybciej, gdy nie patrzysz kursorem!
    const stepMs = Math.max(720, 1550 - state.day * 190);
    const graceTicks = state.day === 1 ? 4 : (state.day === 2 ? 3 : 2);

    state.superWatchInterval = setInterval(() => {
      if (state.currentVisitor !== visitor || state.shutterClosed || state.decided || state.bossActive) {
        return;
      }
      if (!state.cursorOnWindow) {
        if (state.superRevealStage < 3) {
          maxStageTicks = 0;
          setSuperStage(visitor, state.superRevealStage + 1);
          if (state.superRevealStage === 2) {
            audio.powerFlicker();
          }
        } else {
          // Na pełnym etapie 3 (szeroko otwarta paszcza z kłami) masz jeszcze chwilę, żeby najechać kursorem lub zamknąć roletę!
          maxStageTicks += 1;
          if (maxStageTicks === 1) {
            audio.shutterBang();
            showToast('⚠️ PATRZ NA OKIENKO KURSOREM ALBO ZAMKNIJ ROLETĘ!', 'alert');
          } else if (maxStageTicks >= graceTicks) {
            triggerBadEnding();
          }
        }
      } else {
        maxStageTicks = 0;
      }
    }, stepMs);
  }

  if (windowViewport) {
    windowViewport.addEventListener('pointerenter', () => {
      state.cursorOnWindow = true;
      if (state.currentVisitor && state.currentVisitor.isSuperExperiment && !state.shutterClosed && !state.decided) {
        setSuperStage(state.currentVisitor, 0);
      }
    });
    windowViewport.addEventListener('pointerleave', () => {
      state.cursorOnWindow = false;
    });
    windowViewport.addEventListener('pointerdown', () => {
      if (state.currentVisitor && state.currentVisitor.isSuperExperiment && !state.shutterClosed && !state.decided) {
        state.cursorOnWindow = true;
        setSuperStage(state.currentVisitor, 0);
      }
    });
  }

  function addInkSplatter(count = 2) {
    if (!inkSplatters) return;
    for (let i = 0; i < count; i++) {
      const spot = document.createElement('div');
      spot.className = 'ink-splat';
      const x = 6 + Math.random() * 82;
      const y = 8 + Math.random() * 76;
      const size = 44 + Math.random() * 44;
      const rot = Math.round((Math.random() - 0.5) * 36);
      spot.style.left = `${x}%`;
      spot.style.top = `${y}%`;
      spot.style.width = `${size}px`;
      spot.style.height = `${size}px`;
      spot.style.transform = `rotate(${rot}deg)`;
      spot.innerHTML = `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path d="M40,12 C52,10 62,22 60,34 C68,40 66,54 54,56 C52,66 44,74 41,76 C37,74 35,64 34,58 C20,62 12,50 18,38 C10,28 22,14 34,18 C36,14 38,12 40,12 Z"
              fill="#14091a" stroke="#080808" stroke-width="2.5"/>
        <circle cx="16" cy="20" r="4.5" fill="#14091a"/>
        <circle cx="67" cy="24" r="3.8" fill="#14091a"/>
        <circle cx="60" cy="67" r="3.4" fill="#14091a"/>
        <path d="M32,26 C38,22 48,24 51,32" fill="none" stroke="#8e44ad" stroke-width="2.4" opacity="0.55" stroke-linecap="round"/>
      </svg>`;
      inkSplatters.appendChild(spot);
    }
  }

  function triggerNightFlicker() {
    if (!windowViewport) return;
    windowViewport.classList.remove('night-flicker');
    void windowViewport.offsetWidth;
    windowViewport.classList.add('night-flicker');
    audio.powerFlicker();
    setTimeout(() => {
      windowViewport.classList.remove('night-flicker');
    }, 950);
  }

  function buildDailyMysteryNote(queue) {
    if (!mysteryNoteBox || !mysteryNoteText || !btnMysteryNote) return;
    const exp = queue.find(v => v.isExperiment && !v.isSuperExperiment) || queue.find(v => v.isExperiment);
    if (!exp) {
      mysteryNoteBox.classList.add('hidden');
      btnMysteryNote.classList.add('hidden');
      return;
    }

    const floorLabel = `Piętra ${exp.pony.floor}`;
    const firstType = exp.anomalies[0] ? exp.anomalies[0].type : '';
    let clue = `Uważaj dziś na kucyka z ${floorLabel}... coś w nim nie pasuje do akt!`;

    if (firstType === 'wrong_eye_color') {
      clue = `Zajrzyj dziś uważnie w oczy kucyka z ${floorLabel} i porównaj je z teczką — ktoś pomylił kolor tęczówek!`;
    } else if (firstType === 'wrong_coat_color') {
      clue = `Sprawdź dokładnie kolor sierści kucyka z ${floorLabel} w porównaniu z teczką — ktoś ma podejrzany odcień!`;
    } else if (firstType === 'wrong_story_floor') {
      clue = `Zapytaj dziś kucyka z ${floorLabel}, co robił w labie — ktoś może przypadkiem podać ZŁY numer piętra!`;
    } else if (firstType === 'missing_freckles') {
      clue = `Ktoś z ${floorLabel} zapomniał dziś domalować sobie piegów przed wyjściem... przyjrzyj się pyszczkowi!`;
    } else if (firstType === 'no_id_card') {
      clue = `Jeśli dziś kucyk z ${floorLabel} powie, że „zgubił” lub „zjadł” kartę ID — NIE WIERZ MU!`;
    } else if (firstType === 'already_left') {
      clue = `Psst! Ktoś spróbuje dziś wyjść DWA RAZY! Odhaczaj na Liście Wyjść każdego, kogo już wypuścisz!`;
    } else if (firstType === 'fake_stamp') {
      clue = `Krąży plotka, że ktoś podrobił pieczątkę na karcie ID dla ${floorLabel}... sprawdź napis „LAB OK”!`;
    } else if (firstType === 'still_in_lab') {
      clue = `Koniecznie zadzwoń dziś na ${floorLabel} — ktoś może stać przy wyjściu, mimo że oryginał wciąż pracuje!`;
    } else if (firstType === 'not_on_list') {
      clue = `Ktoś z ${floorLabel} może dziś udawać, że kończy zmianę, choć NIE MA go na Liście Wyjść!`;
    } else if (exp.isSuperExperiment) {
      clue = `Na Piętrze -5 znów miga prąd... przygotuj palec na przycisk wzmocnienia pola siłowego!`;
    }

    mysteryNoteText.textContent = `„${clue}”`;
    mysteryNoteBox.classList.remove('hidden');
    btnMysteryNote.classList.remove('hidden');
    btnMysteryNote.classList.add('note-pulse');
  }

  if (btnMysteryNote) {
    btnMysteryNote.addEventListener('click', () => {
      audio.paper();
      btnMysteryNote.classList.remove('note-pulse');
      if (isMobileLayout()) {
        openMobileDrawer('notes');
      } else {
        switchToolTab('notes');
      }
    });
  }

  // ================= RANKING GRACZY (SERWER + FALLBACK LOCALSTORAGE) =================
  const LOCAL_RANK_KEY = 'mlp_lab_ranking_local_v1';
  const LAST_NAME_KEY = 'mlp_lab_last_player_name';

  function resetRankSaveForm(inputEl, btnEl) {
    if (!inputEl || !btnEl) return;
    if (state.playerName && state.playerName !== 'Strażnik') {
      inputEl.value = state.playerName;
    } else {
      try {
        const savedName = localStorage.getItem(LAST_NAME_KEY);
        if (savedName && !inputEl.value) inputEl.value = savedName;
      } catch (_) {}
    }
    btnEl.disabled = state.score <= 0;
    btnEl.textContent = state.score > 0 ? '🏅 Zapisz w Rankingu' : '🏅 0 pkt';
  }

  async function fetchRanking() {
    try {
      const res = await fetch('/api/ranking', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.ranking)) return data.ranking;
      }
    } catch (_) {}
    try {
      const local = JSON.parse(localStorage.getItem(LOCAL_RANK_KEY) || '[]');
      if (Array.isArray(local) && local.length) return local;
    } catch (_) {}
    return [
      { name: 'Blue Sketch (Lab)', score: 750, mode: 'Kampania', caught: 5, date: 'Lab MLP' },
      { name: 'Twilight Spark (Lab)', score: 520, mode: 'Kampania', caught: 3, date: 'Lab MLP' }
    ];
  }

  async function submitRankingScore(inputEl, btnEl) {
    if (!inputEl || !btnEl || btnEl.disabled) return;
    const playerName = (inputEl.value || '').trim().slice(0, 20) || 'Strażnik';
    try {
      localStorage.setItem(LAST_NAME_KEY, playerName);
    } catch (_) {}

    const entry = {
      name: playerName,
      score: state.score,
      caught: state.caughtTotal,
      mode: state.mode === 'endless' ? `∞ Fala ${state.day}` : `Dzień ${state.day}/4`
    };

    btnEl.disabled = true;
    btnEl.textContent = '⏳ Zapisuję…';

    let saved = false;
    try {
      const res = await fetch('/api/ranking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
      if (res.ok) saved = true;
    } catch (_) {}

    if (!saved) {
      try {
        const local = JSON.parse(localStorage.getItem(LOCAL_RANK_KEY) || '[]');
        local.push({ ...entry, date: 'Dziś' });
        local.sort((a, b) => (b.score || 0) - (a.score || 0));
        localStorage.setItem(LOCAL_RANK_KEY, JSON.stringify(local.slice(0, 20)));
      } catch (_) {}
    }

    audio.badgeUnlock();
    btnEl.textContent = '✅ Zapisano!';
    showToast(`🏅 Wynik ${entry.score} pkt zapisany dla: ${playerName}!`);
  }

  async function openRankingModal() {
    if (!rankingModal || !rankingListEl) return;
    audio.paper();
    rankingModal.classList.remove('hidden');
    rankingListEl.textContent = 'Ładowanie rankingu…';

    const list = await fetchRanking();
    rankingListEl.innerHTML = '';

    if (!list.length) {
      rankingListEl.textContent = 'Brak wyników — zagraj i bądź pierwszy(a) w rankingu!';
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    list.slice(0, 15).forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = `ranking-row ${idx < 3 ? 'top-three' : ''}`;

      const place = document.createElement('span');
      place.className = 'ranking-place';
      place.textContent = medals[idx] || `${idx + 1}.`;

      const info = document.createElement('div');
      info.className = 'ranking-info';
      const nm = document.createElement('strong');
      nm.textContent = item.name || 'Strażnik';
      const meta = document.createElement('small');
      meta.textContent = `${item.mode || 'Kampania'} • 🧹 ${item.caught || 0}${item.date ? ` • ${item.date}` : ''}`;
      info.appendChild(nm);
      info.appendChild(meta);

      const pts = document.createElement('strong');
      pts.className = 'ranking-score';
      pts.textContent = `${item.score || 0} pkt`;

      row.appendChild(place);
      row.appendChild(info);
      row.appendChild(pts);
      rankingListEl.appendChild(row);
    });
  }

  if (btnOpenRanking) btnOpenRanking.addEventListener('click', openRankingModal);
  if (btnCloseRanking) btnCloseRanking.addEventListener('click', () => { audio.click(); rankingModal.classList.add('hidden'); });
  if (btnCloseRankingBottom) btnCloseRankingBottom.addEventListener('click', () => { audio.click(); rankingModal.classList.add('hidden'); });
  if (btnDaySaveRank) btnDaySaveRank.addEventListener('click', () => submitRankingScore(dayRankName, btnDaySaveRank));
  if (btnGameoverSaveRank) btnGameoverSaveRank.addEventListener('click', () => submitRankingScore(gameoverRankName, btnGameoverSaveRank));

  // ================= EFEKTY SEZONOWE (ŚWIĘTA / LATO / HALLOWEEN) =================
  const seasonOverlay = document.getElementById('season-overlay');
  const btnSeasonHud = document.getElementById('btn-season');
  const btnSeasonTitle = document.getElementById('btn-season-title');
  const SEASON_ORDER = ['auto', 'christmas', 'summer', 'halloween', 'none'];
  let seasonPref = localStorage.getItem('mlp_lab_season_pref') || 'auto';
  if (!SEASON_ORDER.includes(seasonPref)) seasonPref = 'auto';

  function detectDateSeason() {
    const now = new Date();
    const month = now.getMonth() + 1; // 1..12
    const day = now.getDate();
    if (month === 12 || (month === 1 && day <= 10)) return 'christmas';
    if (month === 10 && day >= 15) return 'halloween';
    if ((month === 6 && day >= 21) || month === 7 || month === 8) return 'summer';
    return 'none';
  }

  function applySeasonEffects() {
    if (!seasonOverlay) return;
    const active = seasonPref === 'auto' ? detectDateSeason() : seasonPref;
    seasonOverlay.innerHTML = '';

    const meta = {
      christmas: { icon: '❄️', label: 'Święta' },
      summer: { icon: '☀️', label: 'Lato' },
      halloween: { icon: '🦇', label: 'Halloween' },
      none: { icon: '✨', label: 'Zwykły' }
    }[active] || { icon: '✨', label: 'Zwykły' };

    const suffix = seasonPref === 'auto' ? ' (Auto)' : '';
    if (btnSeasonHud) {
      btnSeasonHud.textContent = meta.icon;
      btnSeasonHud.title = `Pora roku: ${meta.label}${suffix} — kliknij, żeby zmienić!`;
    }
    if (btnSeasonTitle) {
      btnSeasonTitle.textContent = `${meta.icon} ${meta.label}${suffix}`;
    }

    if (active === 'christmas') {
      // Kolorowe świąteczne lampki wzdłuż górnej krawędzi
      const lights = document.createElement('div');
      lights.className = 'holiday-lights';
      const bulbColors = ['#ff5252', '#ffd740', '#69f0ae', '#40c4ff', '#ea80fc'];
      for (let i = 0; i < 16; i += 1) {
        const bulb = document.createElement('span');
        bulb.className = 'holiday-bulb';
        const col = bulbColors[i % bulbColors.length];
        bulb.style.background = col;
        bulb.style.color = col;
        bulb.style.animationDelay = `${(i % 5) * 0.35}s`;
        lights.appendChild(bulb);
      }
      seasonOverlay.appendChild(lights);

      // Puszyste płatki śniegu spadające płynnie przez cały ekran
      const flakes = ['❄', '❅', '✻', '•'];
      for (let i = 0; i < 34; i += 1) {
        const el = document.createElement('span');
        el.className = 'snowflake';
        el.textContent = flakes[i % flakes.length];
        el.style.left = `${(i * 3.1 + Math.random() * 2.5) % 100}%`;
        el.style.fontSize = `${12 + Math.floor(Math.random() * 14)}px`;
        el.style.animationDuration = `${6 + Math.random() * 6}s`;
        el.style.animationDelay = `${-Math.random() * 10}s`;
        el.style.setProperty('--sway', `${(Math.random() > 0.5 ? 1 : -1) * (18 + Math.round(Math.random() * 28))}px`);
        seasonOverlay.appendChild(el);
      }
    } else if (active === 'summer') {
      // Uśmiechnięte, promienne letnie słoneczko z obracającymi się promieniami
      const sun = document.createElement('div');
      sun.className = 'summer-sun';
      sun.innerHTML = `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <g class="summer-sun-rays" stroke="#ff9800" stroke-width="5.5" stroke-linecap="round">
            <line x1="50" y1="4" x2="50" y2="16"/>
            <line x1="50" y1="84" x2="50" y2="96"/>
            <line x1="4" y1="50" x2="16" y2="50"/>
            <line x1="84" y1="50" x2="96" y2="50"/>
            <line x1="17" y1="17" x2="26" y2="26"/>
            <line x1="74" y1="74" x2="83" y2="83"/>
            <line x1="83" y1="17" x2="74" y2="26"/>
            <line x1="26" y1="74" x2="17" y2="83"/>
          </g>
          <circle cx="50" cy="50" r="24" fill="#ffd54f" stroke="#080808" stroke-width="3.2"/>
          <circle cx="42" cy="46" r="2.6" fill="#080808"/>
          <circle cx="58" cy="46" r="2.6" fill="#080808"/>
          <path d="M42,55 Q50,62 58,55" fill="none" stroke="#080808" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="37" cy="52" r="3" fill="#ff8a80" opacity="0.6"/>
          <circle cx="63" cy="52" r="3" fill="#ff8a80" opacity="0.6"/>
        </svg>
      `;
      seasonOverlay.appendChild(sun);

      for (let i = 0; i < 14; i += 1) {
        const mote = document.createElement('span');
        mote.className = 'sun-mote';
        const size = 10 + Math.floor(Math.random() * 14);
        mote.style.width = `${size}px`;
        mote.style.height = `${size}px`;
        mote.style.left = `${8 + Math.random() * 84}%`;
        mote.style.top = `${10 + Math.random() * 75}%`;
        mote.style.animationDuration = `${4 + Math.random() * 5}s`;
        mote.style.animationDelay = `${-Math.random() * 5}s`;
        seasonOverlay.appendChild(mote);
      }
    } else if (active === 'halloween') {
      // Pomarańczowy księżyc i latające nietoperze!
      const moon = document.createElement('div');
      moon.className = 'halloween-moon';
      seasonOverlay.appendChild(moon);

      const batSvg = `
        <svg viewBox="0 0 64 34" xmlns="http://www.w3.org/2000/svg">
          <path d="M32,14 C26,6 14,4 4,14 C10,16 14,22 14,26 C19,21 24,22 28,25 L32,30 L36,25 C40,22 45,21 50,26 C50,22 54,16 60,14 C50,4 38,6 32,14 Z"
                fill="#1d1128" stroke="#080808" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="28,12 26,6 30,10" fill="#1d1128"/>
          <polygon points="36,12 38,6 34,10" fill="#1d1128"/>
          <circle cx="29.5" cy="15.5" r="1.6" fill="#ffca28"/>
          <circle cx="34.5" cy="15.5" r="1.6" fill="#ffca28"/>
        </svg>
      `;
      for (let i = 0; i < 8; i += 1) {
        const bat = document.createElement('div');
        bat.className = 'halloween-bat';
        bat.innerHTML = batSvg;
        bat.style.top = `${6 + i * 9 + Math.random() * 5}%`;
        bat.style.animationDuration = `${7 + Math.random() * 5}s`;
        bat.style.animationDelay = `${-Math.random() * 10}s`;
        bat.style.setProperty('--bat-scale', `${0.75 + Math.random() * 0.55}`);
        seasonOverlay.appendChild(bat);
      }
    }
  }

  function cycleSeasonMode() {
    audio.click();
    const idx = SEASON_ORDER.indexOf(seasonPref);
    seasonPref = SEASON_ORDER[(idx + 1) % SEASON_ORDER.length];
    try { localStorage.setItem('mlp_lab_season_pref', seasonPref); } catch (_) {}
    applySeasonEffects();
  }

  if (btnSeasonHud) btnSeasonHud.addEventListener('click', cycleSeasonMode);
  if (btnSeasonTitle) btnSeasonTitle.addEventListener('click', cycleSeasonMode);

  initStaticTools();
  syncMusicButtons();
  applySeasonEffects();
})();
