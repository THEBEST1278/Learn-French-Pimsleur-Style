// Songs for the Song tab. Only songs whose words are free to use: traditional French songs (domaine
// public) and a Bible verse from the Louis Segond Bible of 1910. (A modern song needs its writer's
// permission; one without it can still be "words only", with sections: [], teaching its vocabulary while
// the lyrics are read at the source.)
//   sections: lines of th (French; spaces mark the pieces used for reverse building), rom
//             (pronunciation guide, one per word), en (meaning), gloss: [English, French] pairs in
//             English order, so the meaning lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// Traditional songs are sung with small differences from place to place; these are common versions.
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'frere-jacques',
    title: 'frère Jacques',
    titleEn: 'Frère Jacques',
    artist: 'Traditional · a children\'s round',
    source: yt('Frère Jacques chanson'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Brother John, are you sleeping? You already know the tune: this is the original, in French. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        { th: 'frère Jacques, frère Jacques', rom: 'frehr zhahk, frehr zhahk', en: 'Brother John, Brother John',
          gloss: [['Brother', 'frère'], ['John', 'Jacques']] },
        { th: 'dormez-vous? dormez-vous?', rom: 'dor-may-VOO? dor-may-VOO?', en: 'are you sleeping? are you sleeping?',
          gloss: [['are you sleeping', 'dormez-vous']] },
        { th: 'sonnez les matines, sonnez les matines', rom: 'so-NAY lay ma-TEEN, so-NAY lay ma-TEEN', en: 'ring the morning bells, ring the morning bells',
          gloss: [['ring', 'sonnez'], ['the', 'les'], ['morning bells', 'matines']] },
        { th: 'ding, dang, dong, ding, dang, dong', rom: 'ding, dahng, dohng, ding, dahng, dohng', en: 'ding, dang, dong',
          gloss: [['ding', 'ding'], ['dang', 'dang'], ['dong', 'dong']] },
      ] },
    ],
    words: [
      { id: 'song-frere', en: 'brother', th: 'frère', rom: 'frehr' },
      { id: 'song-dormez-vous', en: 'are you sleeping? (polite)', th: 'dormez-vous?', rom: 'dor-may-VOO?' },
      { id: 'song-sonnez', en: 'ring! (polite)', th: 'sonnez', rom: 'so-NAY' },
      { id: 'song-matines', en: 'the morning prayers, the morning bells', th: 'les matines', rom: 'lay ma-TEEN' },
    ],
  },
  {
    id: 'clair-de-la-lune',
    title: 'au clair de la lune',
    titleEn: 'Au Clair de la Lune',
    artist: 'Traditional · 18th century',
    source: yt('Au clair de la lune chanson'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'By the light of the moon, a man knocks on his friend Pierrot\'s door: his candle has gone out and he needs a pen. One of the first tunes French children learn.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'au clair de la lune', rom: 'oh klehr duh la lewn', en: 'by the light of the moon',
          gloss: [['by', 'au'], ['the light', 'clair'], ['of the', 'de la'], ['moon', 'lune']] },
        { th: 'mon ami Pierrot', rom: 'moh na-MEE pyeh-ROH', en: 'my friend Pierrot',
          gloss: [['my', 'mon'], ['friend', 'ami'], ['Pierrot', 'Pierrot']] },
        { th: 'prête-moi ta plume', rom: 'preh-tuh-MWA ta plewm', en: 'lend me your pen',
          gloss: [['lend me', 'prête-moi'], ['your', 'ta'], ['pen', 'plume']] },
        { th: 'pour écrire un mot', rom: 'poo ray-KREER uhn moh', en: 'to write a word',
          gloss: [['to', 'pour'], ['write', 'écrire'], ['a', 'un'], ['word', 'mot']] },
        { th: 'ma chandelle est morte', rom: 'ma shahn-DEL eh mort', en: 'my candle has gone out',
          gloss: [['my', 'ma'], ['candle', 'chandelle'], ['has gone out', 'est morte']] },
        { th: "je n'ai plus de feu", rom: 'zhuh neh plew duh fuh', en: 'I have no more fire',
          gloss: [['I have no more', "je n'ai plus"], ['fire', 'feu']] },
        { th: 'ouvre-moi ta porte', rom: 'oo-vruh-MWA ta port', en: 'open your door for me',
          gloss: [['open', 'ouvre-moi'], ['your', 'ta'], ['door', 'porte']] },
        { th: "pour l'amour de Dieu", rom: 'poor la-MOOR duh dyuh', en: 'for the love of God',
          gloss: [['for', 'pour'], ['the love', "l'amour"], ['of', 'de'], ['God', 'Dieu']] },
      ] },
    ],
    words: [
      { id: 'song-lune', en: 'the moon', th: 'la lune', rom: 'la lewn' },
      { id: 'song-plume', en: 'a feather; a pen', th: 'une plume', rom: 'ewn plewm' },
      { id: 'song-ecrire', en: 'to write', th: 'écrire', rom: 'ay-KREER' },
      { id: 'song-mot', en: 'a word', th: 'un mot', rom: 'uhn moh' },
      { id: 'song-porte', en: 'the door', th: 'la porte', rom: 'la port' },
    ],
  },
  {
    id: 'pont-avignon',
    title: "sur le pont d'Avignon",
    titleEn: "Sur le Pont d'Avignon",
    artist: 'Traditional · a dancing song',
    source: yt("Sur le pont d'Avignon chanson"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'On the bridge of Avignon, everyone dances in a ring. The medieval bridge still stands, half of it: it ends in the middle of the river Rhône.',
    sections: [
      { name: 'Chorus', lines: [
        { th: "sur le pont d'Avignon", rom: 'sewr luh pohn da-vee-NYOHN', en: 'on the bridge of Avignon',
          gloss: [['on', 'sur'], ['the', 'le'], ['bridge', 'pont'], ['of Avignon', "d'Avignon"]] },
        { th: 'on y danse, on y danse', rom: 'oh nee dahns, oh nee dahns', en: 'we dance there, we dance there',
          gloss: [['we', 'on'], ['dance', 'danse'], ['there', 'y']] },
        { th: "sur le pont d'Avignon", rom: 'sewr luh pohn da-vee-NYOHN', en: 'on the bridge of Avignon',
          gloss: [['on', 'sur'], ['the', 'le'], ['bridge', 'pont'], ['of Avignon', "d'Avignon"]] },
        { th: 'on y danse tous en rond', rom: 'oh nee dahns too sahn rohn', en: 'we all dance there in a ring',
          gloss: [['we', 'on'], ['all', 'tous'], ['dance', 'danse'], ['there', 'y'], ['in a ring', 'en rond']] },
      ] },
    ],
    words: [
      { id: 'song-pont', en: 'the bridge', th: 'le pont', rom: 'luh pohn' },
      { id: 'song-danser', en: 'to dance', th: 'danser', rom: 'dahn-SAY' },
      { id: 'song-en-rond', en: 'in a ring, in a circle', th: 'en rond', rom: 'ahn rohn' },
    ],
  },
  {
    id: 'divin-enfant',
    title: 'il est né le divin enfant',
    titleEn: 'Il Est Né le Divin Enfant',
    artist: 'Traditional Christmas carol · 19th century',
    source: yt('Il est né le divin enfant'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'He is born, the divine child: the best-loved French Christmas carol, sung in every church and around the table at Christmas.',
    sections: [
      { name: 'Chorus', lines: [
        { th: 'il est né le divin enfant', rom: 'ee leh nay luh dee-VEE nahn-FAHN', en: 'he is born, the divine child',
          gloss: [['he', 'il'], ['is born', 'est né'], ['the', 'le'], ['divine', 'divin'], ['child', 'enfant']] },
        { th: 'jouez hautbois, résonnez musettes', rom: 'zhoo-AY oh-BWA, ray-zo-NAY mew-ZET', en: 'play, oboes; ring out, bagpipes',
          gloss: [['play', 'jouez'], ['oboes', 'hautbois'], ['ring out', 'résonnez'], ['bagpipes', 'musettes']] },
        { th: 'il est né le divin enfant', rom: 'ee leh nay luh dee-VEE nahn-FAHN', en: 'he is born, the divine child',
          gloss: [['he', 'il'], ['is born', 'est né'], ['the', 'le'], ['divine', 'divin'], ['child', 'enfant']] },
        { th: 'chantons tous son avènement', rom: 'shahn-TOHN too soh na-ven-MAHN', en: "let's sing, all of us, of his coming",
          gloss: [['sing', 'chantons'], ['all', 'tous'], ['his', 'son'], ['coming', 'avènement']] },
      ] },
    ],
    words: [
      { id: 'song-il-est-ne', en: 'he is born', th: 'il est né', rom: 'ee leh nay' },
      { id: 'song-enfant', en: 'a child', th: 'un enfant', rom: 'uh nahn-FAHN' },
      { id: 'song-chanter', en: 'to sing', th: 'chanter', rom: 'shahn-TAY' },
    ],
  },
  {
    id: 'mon-berger',
    title: "l'Éternel est mon berger",
    titleEn: "L'Éternel Est Mon Berger",
    artist: 'Psalm 23:1 · many melodies',
    source: yt("L'Éternel est mon berger chant"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want, in the words of the Louis Segond Bible.',
    sections: [
      { name: 'Song', lines: [
        { th: "l'Éternel est mon berger", rom: 'lay-tehr-NEL eh mohn behr-ZHAY', en: 'the Lord is my shepherd',
          gloss: [['the Lord', "l'Éternel"], ['is', 'est'], ['my', 'mon'], ['shepherd', 'berger']] },
        { th: 'je ne manquerai de rien', rom: 'zhuh nuh mahn-kuh-RAY duh ryan', en: 'I shall lack nothing',
          gloss: [['I', 'je'], ['shall lack', 'manquerai'], ['nothing', 'rien']] },
      ] },
    ],
    words: [
      { id: 'song-eternel', en: 'the Eternal, the Lord', th: "l'Éternel", rom: 'lay-tehr-NEL' },
      { id: 'song-berger', en: 'the shepherd', th: 'le berger', rom: 'luh behr-ZHAY' },
      { id: 'song-manquer', en: 'to lack; to miss', th: 'manquer', rom: 'mahn-KAY' },
    ],
  },
];

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
