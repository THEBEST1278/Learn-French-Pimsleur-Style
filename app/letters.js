// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how the French
// say it, grouped in the order the sounds are learned. French spelling has many silent letters, but it
// is regular: once these spellings are known, almost any word can be read aloud.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide
//   kind    – 'vowel', 'team' (two or three letters, one vowel sound), 'nasal' (a nasal vowel) or
//             'consonant' (a spelling)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings of the same sound, lit up in words too (eau for au)
//   note    – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('vowel', 'a', 'chat', 'sha', 'a', 'a, as in father, but short', ex('ami', 'a-MEE', 'friend')),
          S('vowel', 'e', 'le', 'luh', 'uh', 'e with no accent is often a soft uh, like the a in about. At the end of a word it is silent', ex('petit', 'puh-TEE', 'small'), { note: 'table is said tabl: the last e is silent' }),
          S('vowel', 'é', 'café', 'ka-FAY', 'ay', 'é, with an accent rising to the right, is ay, short, with no y at the end', ex('été', 'ay-TAY', 'summer')),
          S('vowel', 'è', 'mère', 'mehr', 'eh', 'è, with an accent falling to the right, is eh, as in bed', ex('très', 'treh', 'very'), { note: 'ê sounds the same: fête, party' }),
          S('vowel', 'i', 'midi', 'mee-DEE', 'ee', 'i is ee, as in see, but short', ex('lit', 'lee', 'bed')),
          S('vowel', 'o', 'vélo', 'vay-LOH', 'oh', 'o is oh, with no w at the end', ex('mot', 'moh', 'word')),
          S('vowel', 'u', 'tu', 'tew', 'ew', 'u is a new sound: say ee, then round your lips as if for oo, and keep your tongue where it was', ex('rue', 'rew', 'street')),
        ],
      },
      {
        key: 'teams', title: 'Sounds 2 · Vowel teams',
        items: [
          S('team', 'ou', 'vous', 'voo', 'oo', 'ou is oo, as in food', ex('rouge', 'roozh', 'red')),
          S('team', 'oi', 'moi', 'mwa', 'wa', 'oi is wa', ex('trois', 'trwa', 'three')),
          S('team', 'au', 'beaucoup', 'boh-KOO', 'oh', 'au, and eau, are both oh', ex('eau', 'oh', 'water'), { also: ['eau'] }),
          S('team', 'eu', 'deux', 'duh', 'uh', 'eu, and œu, are uh, with rounded lips', ex('sœur', 'suhr', 'sister'), { also: ['œu'] }),
          S('team', 'ai', 'lait', 'leh', 'eh', 'ai is eh, just like è', ex('mais', 'meh', 'but')),
        ],
      },
      {
        key: 'nasals', title: 'Sounds 3 · Nasal vowels',
        items: [
          S('nasal', 'an', 'France', 'frahns', 'ahn', 'an, and en, are ah said through the nose. The n itself is not said', ex('enfant', 'ahn-FAHN', 'child'), { also: ['en'] }),
          S('nasal', 'on', 'bonjour', 'bohn-ZHOOR', 'ohn', 'on is oh said through the nose, without the n', ex('non', 'nohn', 'no')),
          S('nasal', 'in', 'vin', 'van', 'an', 'in, ain and ein are a said through the nose, like sang without the g', ex('pain', 'pan', 'bread'), { also: ['ain', 'ein'] }),
          S('nasal', 'un', 'lundi', 'luhn-DEE', 'uhn', 'un is uh said through the nose. Many people say it just like in', ex('un', 'uhn', 'one')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 4 · ch, j, gn, qu, ç',
        items: [
          S('consonant', 'ch', 'chat', 'sha', 'sh', 'ch is sh, as in shop', ex('chaud', 'shoh', 'hot')),
          S('consonant', 'j', 'bonjour', 'bohn-ZHOOR', 'zh', 'j sounds like the s in measure. So does g before e or i', ex('rouge', 'roozh', 'red'), { also: ['ge', 'gi'] }),
          S('consonant', 'gn', 'montagne', 'mohn-TANY', 'ny', 'gn is ny, as in canyon', ex('champagne', 'shahn-PANY', 'champagne')),
          S('consonant', 'qu', 'quatre', 'katr', 'k', 'qu is just k, with no w', ex('qui', 'kee', 'who')),
          S('consonant', 'ç', 'ça', 'sa', 's', 'ç, a c with a tail, is always s. So is c before e or i', ex('merci', 'mehr-SEE', 'thank you'), { also: ['ce', 'ci'] }),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 5 · r, h, ill, s',
        items: [
          S('consonant', 'r', 'rouge', 'roozh', 'r', 'the French r is made at the back of the throat, like a soft gargle', ex('Paris', 'pa-REE', 'Paris')),
          S('consonant', 'h', 'hôtel', 'oh-TEL', 'silent', 'h is always silent', ex('hier', 'yehr', 'yesterday'), { note: 'most letters at the end of a word are silent too: petit, trois, grand' }),
          S('consonant', 'ill', 'fille', 'feey', 'y', 'ill is often y, as in yes. After a, e or ou it can be il: travail', ex('travail', 'tra-VIE', 'work'), { also: ['il'] }),
          S('consonant', 's', 'maison', 'meh-ZOHN', 'z', 's between two vowels is z', ex('rose', 'rohz', 'rose; pink')),
        ],
      },
    ],
  };
})();
