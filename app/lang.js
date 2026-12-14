// The language this app teaches. Everything the engine (app.js) needs to know about French is here.
(function () {
  const api = {
    code: 'fr',
    bcp47: 'fr-FR',           // browser speech and speech recognition
    name: 'French',
    dir: 'ltr',
    // The two people in every conversation (the voices are Microsoft's Henri and Denise, from France; the app calls them Lucas and Camille).
    speakers: { male: 'Lucas', female: 'Camille' },
    testPhrase: 'bonjour, comment ça va?',
    // Anything that is not part of a word: letters with their accents stay, and so do the apostrophe and
    // the hyphen, so c'est, aujourd'hui, qu'est-ce and parlez-vous are one word each (the voices say them
    // as one word too).
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿŒœ'-]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿŒœ]/,
    // The pronunciation guide has one guide word per French word, syllables split by hyphens, the last
    // syllable in capitals: bohn-ZHOOR. A whole word is one unit when lighting it up.
    romUnit: /[^\s]+/g,
    // French has no vowel points: what you read is what is printed.
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without accents, capitals, apostrophes, hyphens or punctuation.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"«»-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-french-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false per
    // character), so they can stand out and light up: the ou in vous, the gn in montagne.
    //   a vowel: its first place in the word, the same letter with the same accent
    //   a spelling: everywhere it is, and everywhere its other spellings are (it.also: eau for au…)
    //   a nasal vowel: only where it is nasal (not followed by a vowel, or by another n or m)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const VOWEL = 'aeiouyàâéèêëîïôûùüœ';
      if (it.kind === 'vowel') {
        const v = it.th.toLowerCase();
        // a plain vowel letter: not when it is part of a team (ou, au, eu, ai, oi) or a nasal (an, on…)
        const free = i => !VOWEL.includes(low[i + 1] || '-') && !VOWEL.includes(low[i - 1] || '-') && !('nm'.includes(low[i + 1] || '-') && !VOWEL.includes(low[i + 2] || '-'));
        let i = low.findIndex((c, k) => c === v && free(k));
        if (i < 0) i = low.indexOf(v);
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(s => [...s.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          const next = low[i + sp.length] || '-';
          if (it.kind === 'nasal' && (VOWEL.includes(next) || 'nm'.includes(next))) continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', team: 'vowel team', nasal: 'nasal vowel', consonant: 'spelling' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the vowels, the vowel teams, the nasal vowels and the spellings that sound different from English, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Gendered words, written inline in the course text:
    //   {fatigué|fatiguée}        the speaker's form: male | female
    //   {>bienvenu|bienvenue}     the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
