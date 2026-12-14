// French has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[French, pronunciation, meaning], ...] }
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const SOUNDS = [
    { key: 'u-1', kind: 'u', title: 'u or ou', words: [['tu', 'tew', 'you'], ['tout', 'too', 'all, everything']] },
    { key: 'u-2', kind: 'u', title: 'u or ou', words: [['rue', 'rew', 'street'], ['roue', 'roo', 'wheel']] },
    { key: 'u-3', kind: 'u', title: 'u or ou', words: [['dessus', 'duh-SEW', 'on top'], ['dessous', 'duh-SOO', 'underneath']] },
    { key: 'u-4', kind: 'u', title: 'u or ou', words: [['vu', 'vew', 'seen'], ['vous', 'voo', 'you (polite)']] },
    { key: 'e-1', kind: 'e', title: 'uh or ay', words: [['le', 'luh', 'the (one)'], ['les', 'lay', 'the (more than one)']] },
    { key: 'e-2', kind: 'e', title: 'uh or ay', words: [['ce', 'suh', 'this'], ['ces', 'say', 'these']] },
    { key: 'e-3', kind: 'e', title: 'uh or ay', words: [['de', 'duh', 'of'], ['des', 'day', 'some']] },
    { key: 'e-4', kind: 'e', title: 'uh or ay', words: [['je', 'zhuh', 'I'], ["j'ai", 'zhay', 'I have']] },
    { key: 'nasal-1', kind: 'nasal', title: 'nasal vowels', words: [['beau', 'boh', 'beautiful'], ['bon', 'bohn', 'good']] },
    { key: 'nasal-2', kind: 'nasal', title: 'nasal vowels', words: [['vin', 'van', 'wine'], ['vent', 'vahn', 'wind']] },
    { key: 'nasal-3', kind: 'nasal', title: 'nasal vowels', words: [['banc', 'bahn', 'bench'], ['bon', 'bohn', 'good']] },
    { key: 'nasal-4', kind: 'nasal', title: 'nasal vowels', words: [['lent', 'lahn', 'slow'], ['long', 'lohn', 'long']] },
  ];
  const KINDS = { u: 'u or ou', e: 'Uh or ay', nasal: 'Nasal vowels' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
