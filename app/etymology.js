// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [French, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'bonjour': { en: 'hello, good morning', parts: [['bon', 'bohn', 'good'], ['jour', 'zhoor', 'day']], note: 'Good day. Bonsoir is good evening, bonne nuit good night.' },
  'bonsoir': { en: 'good evening', parts: [['bon', 'bohn', 'good'], ['soir', 'swar', 'evening']] },
  'merci': { en: 'thank you', parts: [['merci', 'mehr-SEE', 'from Latin mercedem, a reward, a favor']], note: 'The same word as English mercy: thanks for the favor.' },
  'revoir': { en: 'to see again', parts: [['re', 'ruh', 'again'], ['voir', 'vwar', 'to see']], note: 'Au revoir: until seeing (you) again.' },
  'bienvenue': { en: 'welcome (to a woman)', parts: [['bien', 'byan', 'well'], ['venue', 'vuh-NEW', 'come']], note: 'Well come, just like English welcome. To a man: bienvenu.' },
  'bienvenu': { en: 'welcome (to a man)', parts: [['bien', 'byan', 'well'], ['venu', 'vuh-NEW', 'come']] },
  "aujourd'hui": { en: 'today', parts: [['au', 'oh', 'on the'], ['jour', 'zhoor', 'day'], ["d'hui", 'dwee', 'of today (from Latin hodie)']], note: 'Hui alone once meant today. Over the centuries the French added on the day of, so today is literally: on the day of today.' },
  'dimanche': { en: 'Sunday', parts: [['dimanche', 'dee-MAHNSH', "from Latin dies dominicus, the Lord's day"]], note: 'Samedi comes from Sabbath day. Monday to Friday are named after the moon (lundi), Mars (mardi), Mercury (mercredi), Jupiter (jeudi) and Venus (vendredi).' },
  'lundi': { en: 'Monday', parts: [['lune', 'lewn', 'moon'], ['di', 'dee', 'day']], note: 'Moon day, like English Monday.' },
  'croissant': { en: 'croissant', parts: [['croissant', 'krwa-SAHN', 'growing: a crescent moon']], note: 'Named for its shape: the crescent of a growing moon. It came to Paris from Vienna in the 1800s.' },
  'restaurant': { en: 'restaurant', parts: [['restaurant', 'res-to-RAHN', 'restoring']], note: 'In 1760s Paris, a restaurant was a strong broth that restored your strength. Then the shops that served it took its name.' },
  'petit-déjeuner': { en: 'breakfast', parts: [['petit', 'puh-TEE', 'small'], ['dé', 'day', 'un-, stop'], ['jeûner', 'zhuh-NAY', 'to fast']], note: 'Déjeuner, to un-fast, is lunch; the small un-fast is breakfast. English breakfast is built the same way: break-fast.' },
  'allô': { en: 'hello? (on the phone)', parts: [['allô', 'a-LOH', 'from English hallo']], note: 'Borrowed from English when the telephone arrived, and used only on the phone.' },
  'week-end': { en: 'the weekend', parts: [['week-end', 'wee-KEND', 'English weekend']], note: 'Borrowed from English. In Quebec they say la fin de semaine.' },
  "l'apéro": { en: 'a drink before dinner', parts: [['apéritif', 'a-pay-ree-TEEF', 'from Latin aperire, to open']], note: 'It opens the appetite. L\'apéro is the everyday short form.' },
  'santé': { en: 'health; cheers!', parts: [['santé', 'sahn-TAY', 'health']], note: 'Short for à votre santé, to your health. Same root as English sane.' },
  'baguette': { en: 'a baguette', parts: [['baguette', 'ba-GET', 'a little stick, a wand']], note: 'From Italian bacchetta, a little stick. Since 2022 the baguette is on UNESCO\'s list of world heritage.' },
  'boulangerie': { en: 'bakery', parts: [['boulanger', 'boo-lahn-ZHAY', 'baker'], ['-ie', 'ee', 'the place of']], note: 'Boulanger comes from boule, a ball: bakers once shaped their bread in balls.' },
  'parapluie': { en: 'umbrella', parts: [['para', 'pa-RA', 'against'], ['pluie', 'plwee', 'rain']], note: 'Against rain. A parasol is against the sun, and a parachute against a fall.' },
  'portefeuille': { en: 'wallet', parts: [['porte', 'port', 'carries'], ['feuille', 'fuhy', 'leaves, sheets of paper']], note: 'It carries the sheets: papers and bank notes. A portemanteau carries coats.' },
  'Noël': { en: 'Christmas', parts: [['Noël', 'no-EL', 'from Latin natalis, (day) of birth']], note: 'The day of birth. The English Noel comes from the French.' },
  'quatre-vingts': { en: 'eighty', parts: [['quatre', 'katr', 'four'], ['vingts', 'van', 'twenties']], note: 'Four twenties, counting in twenties as the Celts did. Ninety is quatre-vingt-dix, four twenties and ten. In Belgium and Switzerland they say septante and nonante.' },
  'soixante-dix': { en: 'seventy', parts: [['soixante', 'swa-SAHNT', 'sixty'], ['dix', 'dees', 'ten']], note: 'Sixty-ten. Seventy-one is soixante-et-onze, sixty and eleven.' },
  'aller-retour': { en: 'round trip', parts: [['aller', 'a-LAY', 'to go'], ['retour', 'ruh-TOOR', 'return']] },
  'au-dessus': { en: 'above; the next size up', parts: [['au', 'oh', 'at the'], ['dessus', 'duh-SEW', 'top']] },
  'pourquoi': { en: 'why?', parts: [['pour', 'poor', 'for'], ['quoi', 'kwa', 'what']], note: 'For what? The answer, parce que, is by this that.' },
};

// Word patterns: French and English share thousands of words, many of them brought to England by the
// Normans in 1066. Their endings change in regular ways. The word card shows a tapped word's pattern and
// other words that follow it, and Words › Patterns lists them all. (The engine calls them roots, from
// the Hebrew course.)
window.ROOTS = [
  { root: '-tion', en: 'English -tion', note: 'Spelled the same, said -SYOHN.', words: [['réservation', 'ray-zehr-va-SYOHN', 'reservation'], ['information', 'an-for-ma-SYOHN', 'information'], ['addition', 'a-dee-SYOHN', 'addition; the check'], ['question', 'kes-TYOHN', 'question'], ['nation', 'na-SYOHN', 'nation']] },
  { root: '-té', en: 'English -ty', words: [['université', 'ew-nee-vehr-see-TAY', 'university'], ['liberté', 'lee-behr-TAY', 'liberty, freedom'], ['qualité', 'ka-lee-TAY', 'quality'], ['société', 'so-syay-TAY', 'society'], ['santé', 'sahn-TAY', 'health']] },
  { root: '-ment', en: 'English -ly', words: [['lentement', 'lahnt-MAHN', 'slowly'], ['exactement', 'eg-zak-tuh-MAHN', 'exactly'], ['finalement', 'fee-nal-MAHN', 'finally'], ['seulement', 'suhl-MAHN', 'only'], ['vraiment', 'vreh-MAHN', 'really, truly']] },
  { root: '-eux', en: 'English -ous', note: 'For a woman: -euse.', words: [['délicieux', 'day-lee-SYUH', 'delicious'], ['dangereux', 'dahn-zhuh-RUH', 'dangerous'], ['nerveux', 'nehr-VUH', 'nervous'], ['curieux', 'kew-RYUH', 'curious'], ['sérieux', 'say-RYUH', 'serious']] },
  { root: '-ique', en: 'English -ic', words: [['magnifique', 'ma-nyee-FEEK', 'magnificent'], ['musique', 'mew-ZEEK', 'music'], ['fantastique', 'fahn-tas-TEEK', 'fantastic'], ['allergique', 'a-lehr-ZHEEK', 'allergic'], ['politique', 'po-lee-TEEK', 'politics; political']] },
  { root: '-aire', en: 'English -ary', words: [['anniversaire', 'a-nee-vehr-SEHR', 'birthday; anniversary'], ['nécessaire', 'nay-seh-SEHR', 'necessary'], ['dictionnaire', 'deek-syo-NEHR', 'dictionary'], ['vocabulaire', 'vo-ka-bew-LEHR', 'vocabulary']] },
  { root: '-iste', en: 'English -ist', words: [['touriste', 'too-REEST', 'tourist'], ['artiste', 'ar-TEEST', 'artist'], ['dentiste', 'dahn-TEEST', 'dentist']] },
  { root: '-eur', en: 'English -or, -er', words: [['docteur', 'dok-TUHR', 'doctor'], ['acteur', 'ak-TUHR', 'actor'], ['moteur', 'mo-TUHR', 'motor'], ['distributeur', 'dee-stree-bew-TUHR', 'distributor; ATM']] },
  { root: '-ie', en: 'English -y', words: [['pharmacie', 'far-ma-SEE', 'pharmacy'], ['batterie', 'ba-TREE', 'battery'], ['énergie', 'ay-nehr-ZHEE', 'energy'], ['géographie', 'zhay-o-gra-FEE', 'geography']] },
  { root: '-ble', en: 'English -ble', words: [['possible', 'po-SEEBL', 'possible'], ['impossible', 'an-po-SEEBL', 'impossible'], ['terrible', 'teh-REEBL', 'terrible'], ['table', 'tabl', 'table']] },
  { root: 'ê, ô, â', en: 'English s', note: 'A hat on a vowel often marks an s that French lost long ago, and English kept.', words: [['hôpital', 'o-pee-TAL', 'hospital'], ['fête', 'fet', 'feast, party'], ['forêt', 'fo-REH', 'forest'], ['hôtel', 'oh-TEL', 'hotel (hostel)'], ['île', 'eel', 'isle, island'], ['côte', 'koht', 'coast']] },
  { root: 'é-', en: 'English s-', note: 'Many words that start with s plus a consonant in English start with é in French.', words: [['étudiant', 'ay-tew-DYAHN', 'student'], ['école', 'ay-KOL', 'school'], ['état', 'ay-TA', 'state'], ['épice', 'ay-PEES', 'spice'], ['éponge', 'ay-POHNZH', 'sponge']] },
];
