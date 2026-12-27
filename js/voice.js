// Głosy postaci (nagrane w ElevenLabs, pliki w assets/voice/).
// Gdy czegoś nie da się zagrać, gra działa dalej bez głosu - napisy zawsze zostają.
(function () {
  const manifest = window.MLP_VOICE_MANIFEST || {};
  const audio = () => window.labAudio;
  const cache = new Map();
  let source = null;
  let timer = null;
  let ticket = 0;
  let last = null;

  const fileFor = (speaker, text) => manifest[`${speaker}|${text}`];

  function stop() {
    ticket += 1;
    clearTimeout(timer);
    timer = null;
    if (source) {
      try { source.stop(); } catch (_) {}
      source = null;
    }
    if (audio()) audio().ducked = false;
  }

  function load(file) {
    if (!cache.has(file)) {
      const p = fetch(`assets/voice/${file}.mp3`)
        .then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then(data => new Promise((ok, fail) => audio().ctx.decodeAudioData(data, ok, fail)));
      p.catch(() => cache.delete(file));
      cache.set(file, p);
      if (cache.size > 40) cache.delete(cache.keys().next().value);
    }
    return cache.get(file);
  }

  function playFile(file, delay = 0) {
    stop();
    last = file;
    if (!file || !audio() || audio().muted) return;
    const mine = ticket;
    timer = setTimeout(() => {
      try {
        audio().init();
        if (!audio().ctx) return;
        load(file).then(buffer => {
          if (mine !== ticket || audio().muted) return;
          const node = audio().ctx.createBufferSource();
          node.buffer = buffer;
          node.connect(audio().ctx.destination);
          node.onended = () => {
            if (source !== node) return;
            source = null;
            audio().ducked = false;
          };
          source = node;
          audio().ducked = true;
          node.start();
          api.playCount += 1;
          api.lastPlayed = file;
        }).catch(() => {});
      } catch (_) {}
    }, delay);
  }

  // Kwestia gościa przy okienku. Super-Eksperyment mówi własnym głosem.
  function say(visitor, text, delay) {
    if (!visitor || !visitor.pony) return;
    const file = (visitor.isSuperExperiment && fileFor('villain', text)) || fileFor(visitor.pony.id, text);
    playFile(file, delay);
  }

  function cutscene(text) {
    // chwila przerwy, żeby najpierw wybrzmiał efekt dźwiękowy kadru
    playFile(fileFor('cs', text), 550);
  }

  // Dotknięcie dymka: przerywa mówienie, a drugie dotknięcie odtwarza od nowa.
  function tap() {
    if (source) stop();
    else if (last) playFile(last);
  }

  // Losowe warianty kwestii zawężamy do tych, które mają nagranie, żeby nikt nie był „niemy”.
  function preferVoiced(visitor) {
    if (!visitor || !Object.keys(manifest).length) return visitor;
    const who = visitor.isSuperExperiment ? 'villain' : visitor.pony.id;
    const has = t => !!(fileFor(who, t) || fileFor(visitor.pony.id, t));
    const pools = [
      visitor.pony.normalGreetings, visitor.pony.workAnswers, visitor.pony.chatLines,
      visitor.pony.exitLines, visitor.pony.pokeLines,
      BADGE_HANDOVER_NORMAL, SCANNER_REACTION_NORMAL, SCANNER_REACTION_EXPERIMENT,
      SHUTTER_REACTION_NORMAL, SHUTTER_REACTION_EXPERIMENT, WEIRD_POKE_LINES, WEIRD_CHAT_LINES,
      SUPER_BOSS_CHAT_LINES, REFUSE_ID_LINES, WEIRD_GREETINGS, WEIRD_WORK_ANSWERS, ALREADY_LEFT_ANSWERS
    ];
    const swap = (text, taken = []) => {
      if (!text || has(text)) return text;
      const pool = pools.find(p => p && p.includes(text));
      const options = (pool || []).filter(t => has(t) && !taken.includes(t));
      return options.length ? options[Math.floor(Math.random() * options.length)] : text;
    };
    ['greeting', 'workAnswer', 'pokeLine', 'exitLine', 'badgeHandoverLine', 'scannerReaction',
      'shutterReaction', 'refuseBadgeLine'].forEach(k => { visitor[k] = swap(visitor[k]); });
    ['pokePool', 'chatPool'].forEach(k => {
      const original = visitor[k] || [];
      const out = [];
      original.forEach(t => {
        const picked = swap(t, out.concat(original));
        if (has(picked) && !out.includes(picked)) out.push(picked);
      });
      if (out.length) visitor[k] = out;
    });
    return visitor;
  }

  const api = { say, cutscene, stop, tap, playCount: 0, lastPlayed: null };
  window.haniaVoice = api;

  const generate = window.MLP_LAB.generateVisitor;
  window.MLP_LAB.generateVisitor = (...args) => preferVoiced(generate(...args));

  // Telefony i tablety puszczają dźwięk dopiero po pierwszym dotknięciu.
  const unlock = () => { try { audio().init(); } catch (_) {} };
  ['pointerdown', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.cutscene-dialogue, #cutscene-art, .dialogue-area').forEach(el => el.addEventListener('click', tap));

    // Telefon: czytamy to, co w cudzysłowie (odliczanie nie ma nagrań i niczego nie przerywa).
    const phone = document.getElementById('phone-log');
    if (phone) {
      new MutationObserver(() => {
        const match = phone.textContent.match(/„([\s\S]*)”/);
        if (!match) return;
        const who = phone.textContent.includes('Ekipa Przeczyszczająca:') ? 'commander' : 'assistant';
        const file = fileFor(who, match[1]);
        if (file) playFile(file);
      }).observe(phone, { childList: true, subtree: true, characterData: true });
    }
  });
})();
