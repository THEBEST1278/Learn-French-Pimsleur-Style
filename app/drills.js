// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [French, pronunciation, meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['bonjour, ça va?', 'bohn-ZHOOR, sa va?', 'Hello, how are you?'],
    ['bonsoir, ça va?', 'bohn-SWAR, sa va?', 'Good evening, how are you?'],
    ['ça va, et toi?', 'sa va, ay twa?', "I'm fine, and you?"],
    ['non, merci', 'nohn, mehr-SEE', 'No, thank you.'],
    ["oui, s'il vous plaît", 'wee, seel voo PLEH', 'Yes, please.'],
  ] },
  { unit: 'getting-by', items: [
    ['je ne parle pas français', 'zhuh nuh parl pa frahn-SEH', "I don't speak French."],
    ['vous parlez un peu anglais?', 'voo par-LAY zuhn puh ahn-GLEH?', 'Do you speak a little English?'],
    ['je comprends un peu', 'zhuh kohn-PRAHN uhn puh', 'I understand a little.'],
    ['je ne sais pas, pardon', 'zhuh nuh seh pa, par-DOHN', "I don't know, sorry."],
  ] },
  { unit: 'numbers', items: [
    ["j'ai vingt ans", 'zhay van TAHN', "I'm twenty."],
    ["j'ai cinquante ans", 'zhay san-kahn TAHN', "I'm fifty."],
    ['tu as trente ans?', 'tew a trahn TAHN?', 'Are you thirty?'],
    ['trois, quatre, cinq', 'trwa, katr, sank', 'Three, four, five.'],
  ] },
  { unit: 'money', items: [
    ['ça fait vingt euros', 'sa feh van tuh-ROH', "That's twenty euros."],
    ['ça fait cinquante euros', 'sa feh san-kahn tuh-ROH', "That's fifty euros."],
    ["c'est trop cher pour moi", 'say troh shehr poor mwa', "It's too expensive for me."],
    ['je peux payer en espèces?', 'zhuh puh peh-YAY ahn neh-SPES?', 'Can I pay in cash?'],
  ] },
  { unit: 'want-have-can', items: [
    ['je voudrais un croissant', 'zhuh voo-DREH zuhn krwa-SAHN', "I'd like a croissant."],
    ['je ne veux pas de café', 'zhuh nuh vuh pa duh ka-FAY', "I don't want any coffee."],
    ["tu as faim? moi, j'ai soif", 'tew a fan? mwa, zhay swaf', "Are you hungry? Me, I'm thirsty."],
    ['je peux entrer demain?', 'zhuh puh ahn-TRAY duh-MAN?', 'Can I come in tomorrow?'],
  ] },
  { unit: 'question-words', items: [
    ['où est le café?', 'oo eh luh ka-FAY?', 'Where is the café?'],
    ['le café est ouvert?', 'luh ka-FAY eh too-VEHR?', 'Is the café open?'],
    ['ça ouvre quand?', 'sa oovr kahn?', 'When does it open?'],
    ['pourquoi est-ce fermé?', 'poor-KWA es fehr-MAY?', 'Why is it closed?'],
  ] },
  { unit: 'cafe', items: [
    ["deux cafés, s'il vous plaît", 'duh ka-FAY, seel voo PLEH', 'Two coffees, please.'],
    ["un croissant à emporter", 'uhn krwa-SAHN a ahn-por-TAY', 'A croissant to take away.'],
    ['une table en terrasse?', 'ewn tabl ahn teh-RAS?', 'A table on the terrace?'],
    ['un autre café crème', 'uhn nohtr ka-fay KREM', 'Another coffee with milk.'],
  ] },
  { unit: 'food', items: [
    ["c'est très bon", 'say treh bohn', "It's very good."],
    ["le fromage est délicieux", 'luh fro-MAZH eh day-lee-SYUH', 'The cheese is delicious.'],
    ['un verre de vin blanc', 'uhn vehr duh van blahn', 'A glass of white wine.'],
    ["je n'ai plus soif", 'zhuh neh plew swaf', "I'm not thirsty anymore."],
  ] },
  { unit: 'shopping', items: [
    ["c'est trop petit", 'say troh puh-TEE', "It's too small."],
    ['vous avez un sac?', 'voo za-VAY zuhn sak?', 'Do you have a bag?'],
    ['je prends deux kilos', 'zhuh prahn duh kee-LOH', "I'll take two kilos."],
    ['je regarde les tomates', 'zhuh ruh-GARD lay to-MAT', "I'm looking at the tomatoes."],
  ] },
  { unit: 'directions', items: [
    ['la gare est à gauche', 'la gar eh ta gohsh', 'The station is on the left.'],
    ['le métro est à droite', 'luh may-TROH eh ta drwat', 'The metro is on the right.'],
    ["c'est à dix minutes", 'say ta dee mee-NEWT', "It's ten minutes away."],
    ['tournez à gauche, et tout droit', 'toor-NAY a gohsh, ay too drwa', 'Turn left, and straight ahead.'],
  ] },
  { unit: 'transport', items: [
    ['un billet pour Lyon', 'uhn bee-YEH poor lyohn', 'A ticket to Lyon.'],
    ['le bus a du retard', 'luh bews a dew ruh-TAR', 'The bus is late.'],
    ['je descends au prochain arrêt', 'zhuh deh-SAHN oh pro-SHAN na-REH', "I'm getting off at the next stop."],
    ['le train part à quelle heure?', 'luh tran par a ke LUHR?', 'What time does the train leave?'],
  ] },
  { unit: 'about-you', items: [
    ["j'habite à Paris", 'zha-BEET a pa-REE', 'I live in Paris.'],
    ['tu travailles où?', 'tew tra-VIE oo?', 'Where do you work?'],
    ["tu apprends le français?", 'tew a-PRAHN luh frahn-SEH?', 'Are you learning French?'],
    ['je viens de France', 'zhuh vyan duh frahns', "I'm from France."],
  ] },
  { unit: 'family', items: [
    ["j'ai deux frères", 'zhay duh frehr', 'I have two brothers.'],
    ["j'ai une sœur", 'zhay ewn suhr', 'I have one sister.'],
    ['ma fille a vingt ans', 'ma feey a van TAHN', 'My daughter is twenty.'],
    ['mes parents habitent en France', 'may pa-RAHN za-BEET ahn frahns', 'My parents live in France.'],
  ] },
  { unit: 'free-time', items: [
    ["j'aime le cinéma", 'zhem luh see-nay-MA', 'I like the movies.'],
    ["je n'aime pas le foot", 'zhuh nem pa luh foot', "I don't like soccer."],
    ['on va au musée?', 'ohn va oh mew-ZAY?', 'Shall we go to the museum?'],
    ['tu aimes lire?', 'tew em leer?', 'Do you like reading?'],
  ] },
  { unit: 'days', items: [
    ["aujourd'hui, c'est samedi", 'oh-zhoor-DWEE, say sam-DEE', "Today is Saturday."],
    ["demain, c'est dimanche", 'duh-MAN, say dee-MAHNSH', 'Tomorrow is Sunday.'],
    ['à mardi!', 'a mar-DEE!', 'See you Tuesday!'],
    ["hier, c'était jeudi", 'yehr, say-TEH zhuh-DEE', 'Yesterday was Thursday.'],
  ] },
  { unit: 'telling-time', items: [
    ['il est cinq heures', 'ee leh san KUHR', "It's five o'clock."],
    ['il est six heures et demie', 'ee leh see ZUHR ay duh-MEE', "It's half past six."],
    ['à dix heures, ce matin', 'a dee ZUHR, suh ma-TAN', "At ten o'clock, this morning."],
    ['on se retrouve à midi?', 'ohn suh ruh-TROOV a mee-DEE?', 'Shall we meet at noon?'],
  ] },
  { unit: 'weather', items: [
    ["aujourd'hui, il fait chaud", 'oh-zhoor-DWEE, eel feh shoh', "Today it's hot."],
    ['demain, il fait froid', 'duh-MAN, eel feh frwa', "Tomorrow it's cold."],
    ['il pleut ce matin', 'eel pluh suh ma-TAN', "It's raining this morning."],
    ['il neige à la montagne', 'eel nezh a la mohn-TANY', "It's snowing in the mountains."],
  ] },
  { unit: 'feelings', items: [
    ['je suis très {content|contente}', 'zhuh swee treh {kohn-TAHN|kohn-TAHNT}', "I'm very happy."],
    ['tu es triste?', 'tew eh treest?', 'Are you sad?'],
    ['je ne suis pas {fatigué|fatiguée}', 'zhuh nuh swee pa {fa-tee-GAY|fa-tee-GAY}', "I'm not tired."],
    ['ma mère me manque', 'ma mehr muh mahnk', 'I miss my mother.'],
  ] },
  { unit: 'health', items: [
    ["j'ai mal au pied", 'zhay mal oh pyay', 'My foot hurts.'],
    ['mon fils est malade', 'mohn fees eh ma-LAD', 'My son is sick.'],
    ["ma fille a de la fièvre", 'ma feey a duh la fyevr', 'My daughter has a fever.'],
    ["j'ai besoin d'une pharmacie", 'zhay buh-ZWAN dewn far-ma-SEE', 'I need a pharmacy.'],
  ] },
  { unit: 'past-1', items: [
    ["j'ai mangé un croissant", 'zhay mahn-ZHAY uhn krwa-SAHN', 'I ate a croissant.'],
    ['tu as bien dormi?', 'tew a byan dor-MEE?', 'Did you sleep well?'],
    ["hier, j'ai vu ma mère", 'yehr, zhay vew ma mehr', 'Yesterday I saw my mother.'],
    ['on a mangé au restaurant', 'oh na mahn-ZHAY oh res-to-RAHN', 'We ate at the restaurant.'],
  ] },
  { unit: 'future-1', items: [
    ['ce soir, je vais au cinéma', 'suh swar, zhuh veh oh see-nay-MA', "Tonight I'm going to the movies."],
    ['la semaine prochaine, je vais à Paris', 'la suh-MEN pro-SHEN, zhuh veh a pa-REE', "Next week I'm going to Paris."],
    ["qu'est-ce que tu fais ce soir?", 'kes kuh tew feh suh swar?', 'What are you doing tonight?'],
    ['demain, je vais travailler', 'duh-MAN, zhuh veh tra-va-YAY', "Tomorrow I'm going to work."],
  ] },
];
